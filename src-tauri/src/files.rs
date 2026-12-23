//! Cilnes, kas piesaistītas īstam failam (atvērtas no WinXplorer), kā Notepad++.
//! Raksta tikai failos, kas saņemti caur inbox (`open-files.json`), un nemainītajām rindām
//! atstāj oriģinālos baitus – arī rindu beigas un nederīgas rakstzīmes.
//! Kļūdas ir īsi kodi (missing, conflict, denied, …), ko tekstā pārvērš app.js.

use std::fs;
use std::io::Write;
use std::ops::Range;
use std::path::{Path, PathBuf};
use tauri::AppHandle;

const MAX_SIZE: u64 = 5 * 1024 * 1024;
const MAX_KNOWN: usize = 2000;
const BLOCKED: &[&str] = &[
    "exe", "dll", "sys", "com", "scr", "msi", "msp", "cpl", "ocx", "drv", "lnk", "pif", "jar", "cat", "efi",
];

/// Windows-1257 baiti 0x80–0xFF (0xFFFD – nav definēts)
const CP1257: [u16; 128] = [
    0x20ac, 0x0081, 0x201a, 0x0083, 0x201e, 0x2026, 0x2020, 0x2021, 0x0088, 0x2030, 0x008a, 0x2039, 0x008c, 0x00a8, 0x02c7, 0x00b8,
    0x0090, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014, 0x0098, 0x2122, 0x009a, 0x203a, 0x009c, 0x00af, 0x02db, 0x009f,
    0x00a0, 0xfffd, 0x00a2, 0x00a3, 0x00a4, 0xfffd, 0x00a6, 0x00a7, 0x00d8, 0x00a9, 0x0156, 0x00ab, 0x00ac, 0x00ad, 0x00ae, 0x00c6,
    0x00b0, 0x00b1, 0x00b2, 0x00b3, 0x00b4, 0x00b5, 0x00b6, 0x00b7, 0x00f8, 0x00b9, 0x0157, 0x00bb, 0x00bc, 0x00bd, 0x00be, 0x00e6,
    0x0104, 0x012e, 0x0100, 0x0106, 0x00c4, 0x00c5, 0x0118, 0x0112, 0x010c, 0x00c9, 0x0179, 0x0116, 0x0122, 0x0136, 0x012a, 0x013b,
    0x0160, 0x0143, 0x0145, 0x00d3, 0x014c, 0x00d5, 0x00d6, 0x00d7, 0x0172, 0x0141, 0x015a, 0x016a, 0x00dc, 0x017b, 0x017d, 0x00df,
    0x0105, 0x012f, 0x0101, 0x0107, 0x00e4, 0x00e5, 0x0119, 0x0113, 0x010d, 0x00e9, 0x017a, 0x0117, 0x0123, 0x0137, 0x012b, 0x013c,
    0x0161, 0x0144, 0x0146, 0x00f3, 0x014d, 0x00f5, 0x00f6, 0x00f7, 0x0173, 0x0142, 0x015b, 0x016b, 0x00fc, 0x017c, 0x017e, 0x02d9,
];

#[derive(Clone, Copy, PartialEq, Debug)]
enum Enc { Utf8, Utf16Le, Utf16Be, Cp1257 }

impl Enc {
    fn name(self) -> &'static str {
        match self { Enc::Utf8 => "utf-8", Enc::Utf16Le => "utf-16le", Enc::Utf16Be => "utf-16be", Enc::Cp1257 => "windows-1257" }
    }
    fn from_name(s: &str) -> Enc {
        match s { "utf-16le" => Enc::Utf16Le, "utf-16be" => Enc::Utf16Be, "windows-1257" => Enc::Cp1257, _ => Enc::Utf8 }
    }
    fn bom(self) -> &'static [u8] {
        match self { Enc::Utf8 => &[0xEF, 0xBB, 0xBF], Enc::Utf16Le => &[0xFF, 0xFE], Enc::Utf16Be => &[0xFE, 0xFF], Enc::Cp1257 => &[] }
    }
    fn decode(self, b: &[u8]) -> String {
        match self {
            Enc::Utf8 => String::from_utf8_lossy(b).into_owned(),
            Enc::Cp1257 => b.iter().map(|&c| if c < 0x80 { c as char } else { char::from_u32(CP1257[c as usize - 128] as u32).unwrap_or('\u{fffd}') }).collect(),
            _ => {
                let units: Vec<u16> = b.chunks(2).map(|c| self.unit(c)).collect();
                String::from_utf16_lossy(&units)
            }
        }
    }
    fn unit(self, c: &[u8]) -> u16 {
        let (a, b) = (c[0], *c.get(1).unwrap_or(&0));
        if self == Enc::Utf16Be { u16::from_be_bytes([a, b]) } else { u16::from_le_bytes([a, b]) }
    }
    /// None – šajā kodējumā tādas rakstzīmes nav
    fn encode(self, s: &str) -> Option<Vec<u8>> {
        match self {
            Enc::Utf8 => Some(s.as_bytes().to_vec()),
            Enc::Utf16Le => Some(s.encode_utf16().flat_map(|u| u.to_le_bytes()).collect()),
            Enc::Utf16Be => Some(s.encode_utf16().flat_map(|u| u.to_be_bytes()).collect()),
            Enc::Cp1257 => s
                .chars()
                .map(|c| {
                    let u = c as u32;
                    if u < 0x80 { return Some(u as u8); }
                    if u == 0xfffd { return None; }
                    CP1257.iter().position(|&x| x as u32 == u).map(|i| (i + 128) as u8)
                })
                .collect(),
        }
    }
}

fn detect(b: &[u8]) -> (Enc, bool) {
    for e in [Enc::Utf8, Enc::Utf16Le, Enc::Utf16Be] {
        if b.starts_with(e.bom()) { return (e, true); }
    }
    (if std::str::from_utf8(b).is_ok() { Enc::Utf8 } else { Enc::Cp1257 }, false)
}

/// Rindas baitu līmenī: (saturs, rindas beigas). Pēdējai rindai beigas ir tukšas.
fn split(b: &[u8], e: Enc) -> Vec<(Range<usize>, Range<usize>)> {
    let w = if matches!(e, Enc::Utf16Le | Enc::Utf16Be) { 2 } else { 1 };
    let at = |i: usize| -> u16 {
        if i >= b.len() { 0 } else if w == 2 { e.unit(&b[i..b.len().min(i + 2)]) } else { b[i] as u16 }
    };
    let (mut out, mut start, mut i) = (Vec::new(), 0, 0);
    while i < b.len() {
        let c = at(i);
        if c == 13 || c == 10 {
            let end = if c == 13 && at(i + w) == 10 { i + 2 * w } else { i + w };
            out.push((start..i, i..end));
            start = end;
            i = end;
        } else {
            i += w;
        }
    }
    out.push((start..b.len(), b.len()..b.len()));
    out
}

/// Biežākās rindu beigas failā (tukšam vai vienas rindas failam – CRLF)
fn main_eol(b: &[u8], e: Enc) -> &'static str {
    let (mut crlf, mut lf, mut cr) = (0, 0, 0);
    for (_, r) in split(b, e) {
        match e.decode(&b[r]).as_str() { "\r\n" => crlf += 1, "\n" => lf += 1, "\r" => cr += 1, _ => {} }
    }
    if lf > crlf && lf >= cr { "lf" } else if cr > crlf && cr > lf { "cr" } else { "crlf" }
}

/// Saliek faila baitus: rindām, kas nav mainītas (kopīgs sākums un beigas), paliek oriģinālie baiti.
fn compose(old: &[u8], text: &str, e: Enc, eol: &str) -> Option<Vec<u8>> {
    let eol = e.encode(match eol { "lf" => "\n", "cr" => "\r", _ => "\r\n" })?;
    let text = text.replace("\r\n", "\n").replace('\r', "\n");
    let new: Vec<&str> = text.split('\n').collect();
    let lines = split(old, e);
    let olds: Vec<String> = lines.iter().map(|(c, _)| e.decode(&old[c.clone()])).collect();
    let max = new.len().min(olds.len());
    let pre = (0..max).take_while(|&i| new[i] == olds[i]).count();
    let suf = (0..max - pre).take_while(|&i| new[new.len() - 1 - i] == olds[olds.len() - 1 - i]).count();
    let mut out = Vec::with_capacity(old.len() + 64);
    for (j, line) in new.iter().enumerate() {
        let from = if j < pre { Some(j) } else if j >= new.len() - suf { Some(j + olds.len() - new.len()) } else { None };
        match from {
            Some(k) => out.extend_from_slice(&old[lines[k].0.clone()]),
            None => out.extend(e.encode(line)?),
        }
        if j + 1 < new.len() {
            match from.map(|k| &old[lines[k].1.clone()]).filter(|x| !x.is_empty()) {
                Some(x) => out.extend_from_slice(x),
                None => out.extend_from_slice(&eol),
            }
        }
    }
    Some(out)
}

fn hash(b: &[u8]) -> String {
    use sha2::{Digest, Sha256};
    Sha256::digest(b).iter().map(|x| format!("{x:02x}")).collect()
}

fn code(e: std::io::Error) -> String {
    match e.raw_os_error() {
        Some(32) | Some(33) => "busy".into(),
        Some(3) | Some(53) | Some(67) => "missing".into(),
        _ => match e.kind() {
            std::io::ErrorKind::NotFound => "missing".into(),
            std::io::ErrorKind::PermissionDenied => "denied".into(),
            _ => e.to_string(),
        },
    }
}

fn mtime(p: &Path) -> String {
    fs::metadata(p)
        .ok()
        .and_then(|m| Some((m.modified().ok()?.duration_since(std::time::UNIX_EPOCH).ok()?.as_nanos(), m.len())))
        .map(|(t, n)| format!("{t}-{n}"))
        .unwrap_or_default()
}

/* ---------- atļautie ceļi ---------- */
fn key(p: &str) -> String { p.replace('/', "\\").to_lowercase() }

fn known_path(app: &AppHandle) -> Result<PathBuf, String> { Ok(crate::data_root(app)?.join("open-files.json")) }

fn known(app: &AppHandle) -> Vec<String> {
    known_path(app).ok().and_then(|p| fs::read_to_string(p).ok()).and_then(|t| serde_json::from_str(&t).ok()).unwrap_or_default()
}

/// Izsauc tikai `take_inbox`: ceļš, ko lietotājs atvēris no citas programmas
pub fn allow(app: &AppHandle, path: &str) {
    let mut v = known(app);
    let k = key(path);
    v.retain(|x| *x != k);
    v.push(k);
    if v.len() > MAX_KNOWN { v.drain(..v.len() - MAX_KNOWN); }
    if let (Ok(p), Ok(s)) = (known_path(app), serde_json::to_string(&v)) {
        let tmp = p.with_extension("json.tmp");
        if fs::write(&tmp, s).is_ok() { let _ = fs::rename(&tmp, &p); }
    }
}

fn check(app: &AppHandle, path: &str) -> Result<PathBuf, String> {
    let p = PathBuf::from(path);
    if !p.is_absolute() || !known(app).contains(&key(path)) { return Err("notallowed".into()); }
    // Windows nogriež punktus un atstarpes nosaukuma beigās; “:” – alternatīvā plūsma
    let name = p.file_name().map(|n| n.to_string_lossy().trim_end_matches(['.', ' ']).to_lowercase()).unwrap_or_default();
    let ext = name.rsplit_once('.').map(|(_, e)| e.to_string()).unwrap_or_default();
    if name.is_empty() || name.contains(':') || BLOCKED.contains(&ext.as_str()) { return Err("type".into()); }
    Ok(p)
}

/* ---------- komandas ---------- */
#[derive(serde::Serialize)]
pub struct FileText { text: String, encoding: &'static str, bom: bool, eol: &'static str, mtime: String, hash: String }

#[derive(serde::Serialize)]
pub struct Saved { encoding: &'static str, bom: bool, mtime: String, hash: String }

/// `known` – pēdējais zināmais mtime; ja fails nav mainījies, atdod None
#[tauri::command(async)]
pub fn file_read(app: AppHandle, path: String, known: Option<String>) -> Result<Option<FileText>, String> {
    let p = check(&app, &path)?;
    let m = fs::metadata(&p).map_err(code)?;
    if !m.is_file() { return Err("missing".into()); }
    if m.len() > MAX_SIZE { return Err("big".into()); }
    let mt = mtime(&p);
    if known.is_some_and(|k| k == mt) { return Ok(None); }
    let bytes = fs::read(&p).map_err(code)?;
    let (e, bom) = detect(&bytes);
    let body = &bytes[if bom { e.bom().len() } else { 0 }..];
    let text = split(body, e).into_iter().map(|(c, _)| e.decode(&body[c])).collect::<Vec<_>>().join("\n");
    if text.contains('\0') { return Err("binary".into()); }
    Ok(Some(FileText { text, encoding: e.name(), bom, eol: main_eol(body, e), mtime: mt, hash: hash(&bytes) }))
}

/// Saglabā failā. Bez `force`: “conflict”, ja saturs diskā vairs nav tas, kas atvērts; “missing”, ja faila nav.
#[tauri::command(async)]
#[allow(clippy::too_many_arguments)]
pub fn file_write(app: AppHandle, path: String, text: String, hash: String, encoding: String, bom: bool, eol: String, force: bool) -> Result<Saved, String> {
    let p = check(&app, &path)?;
    let old = match fs::read(&p) {
        Ok(b) => {
            if !force && self::hash(&b) != hash { return Err("conflict".into()); }
            if fs::metadata(&p).map(|m| m.permissions().readonly()).unwrap_or(false) { return Err("readonly".into()); }
            b
        }
        Err(e) if code_is_missing(&e) => {
            if !force { return Err("missing".into()); }
            Vec::new()
        }
        Err(e) => return Err(code(e)),
    };
    let e = Enc::from_name(&encoding);
    let (oe, obom) = detect(&old);
    // oriģinālos baitus drīkst pārņemt tikai tajā pašā kodējumā (ASCII der arī UTF-8 un 1257)
    let same = oe == e || (e == Enc::Cp1257 && old.is_ascii());
    let body: &[u8] = if same { &old[if obom { oe.bom().len() } else { 0 }..] } else { &[] };
    let mut out = if bom { e.bom().to_vec() } else { Vec::new() };
    out.extend(compose(body, &text, e, &eol).ok_or("encode")?);
    if out != old || !p.exists() { replace(&p, &out)?; }
    Ok(Saved { encoding: e.name(), bom, mtime: mtime(&p), hash: self::hash(&out) })
}

fn code_is_missing(e: &std::io::Error) -> bool {
    e.kind() == std::io::ErrorKind::NotFound
}

/// Pagaidu fails tajā pašā mapē → aizvietošana. ReplaceFileW saglabā faila tiesības un atribūtus.
fn replace(path: &Path, bytes: &[u8]) -> Result<(), String> {
    let target = fs::canonicalize(path).unwrap_or_else(|_| path.to_path_buf());   // saitei – īstais fails
    let dir = target.parent().ok_or("missing")?;
    let tmp = dir.join(format!(".noteplus-{}-{}.tmp", std::process::id(), std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_nanos()).unwrap_or(0)));
    let written = (|| {
        let mut f = fs::OpenOptions::new().write(true).create_new(true).open(&tmp)?;
        f.write_all(bytes)?;
        f.sync_all()
    })();
    let r = written.and_then(|_| if target.exists() { swap(&tmp, &target) } else { fs::rename(&tmp, &target) });
    if let Err(e) = r {
        // ja aizvietošana pārtrūkusi pusceļā un mērķa vairs nav, jaunais saturs nedrīkst pazust
        if !target.exists() && tmp.exists() && fs::rename(&tmp, &target).is_ok() { return Ok(()); }
        let _ = fs::remove_file(&tmp);
        return Err(code(e));
    }
    Ok(())
}

#[cfg(windows)]
fn swap(tmp: &Path, target: &Path) -> std::io::Result<()> {
    use std::os::windows::ffi::OsStrExt;
    use windows_sys::Win32::Storage::FileSystem::{ReplaceFileW, REPLACEFILE_IGNORE_ACL_ERRORS, REPLACEFILE_IGNORE_MERGE_ERRORS};
    let w = |p: &Path| p.as_os_str().encode_wide().chain(std::iter::once(0)).collect::<Vec<u16>>();
    let (t, s) = (w(target), w(tmp));
    let ok = unsafe {
        ReplaceFileW(t.as_ptr(), s.as_ptr(), std::ptr::null(), REPLACEFILE_IGNORE_ACL_ERRORS | REPLACEFILE_IGNORE_MERGE_ERRORS, std::ptr::null(), std::ptr::null())
    };
    if ok != 0 { return Ok(()); }
    let e = std::io::Error::last_os_error();
    match e.raw_os_error() {
        Some(1175) => Err(std::io::Error::from_raw_os_error(32)),   // mērķi tur atvērtu cita programma
        Some(5) | Some(32) | Some(33) => Err(e),
        _ => fs::rename(tmp, target),                               // tīkla diski u.c., kur ReplaceFile nav
    }
}
#[cfg(not(windows))]
fn swap(tmp: &Path, target: &Path) -> std::io::Result<()> { fs::rename(tmp, target) }

#[cfg(test)]
mod tests {
    use super::*;

    fn text_of(b: &[u8], e: Enc) -> String {
        split(b, e).into_iter().map(|(c, _)| e.decode(&b[c])).collect::<Vec<_>>().join("\n")
    }

    #[test]
    fn unchanged_is_identical() {
        for b in [&b"a\r\n\tb\nc\r\r\n\r\n"[..], b"", b"\n", b"x", b"\xe2\xf0\xa1\xff\r\nz"] {
            let (e, _) = detect(b);
            assert_eq!(compose(b, &text_of(b, e), e, main_eol(b, e)).unwrap(), b);
        }
        let u: Vec<u8> = "ā\r\nb\n\u{0a0d}č".encode_utf16().flat_map(|x| x.to_be_bytes()).collect();
        assert_eq!(compose(&u, &text_of(&u, Enc::Utf16Be), Enc::Utf16Be, "crlf").unwrap(), u);
    }

    #[test]
    fn only_changed_line_differs() {
        let b = b"one\r\n\ttwo  \nthree\r\n";
        assert_eq!(compose(b, "one\n\ttwo  !\nthree\n", Enc::Utf8, "crlf").unwrap(), b"one\r\n\ttwo  !\r\nthree\r\n");
        assert_eq!(compose(b, "one\n\ttwo  \nthree\nfour", Enc::Utf8, "crlf").unwrap(), b"one\r\n\ttwo  \nthree\r\nfour");
        assert_eq!(compose(b"a\nb", "a\nb\nc", Enc::Utf8, "lf").unwrap(), b"a\nb\nc");
        assert_eq!(compose(b"a\nb", "a", Enc::Utf8, "lf").unwrap(), b"a");
        assert_eq!(compose(b"a\na\na", "a\na", Enc::Utf8, "lf").unwrap(), b"a\na");
    }

    #[test]
    fn cp1257() {
        let b = Enc::Cp1257.encode("Rīga, šķūnis\nžogs").unwrap();
        assert_eq!(detect(&b), (Enc::Cp1257, false));
        assert_eq!(Enc::Cp1257.decode(&b), "Rīga, šķūnis\nžogs");
        assert!(Enc::Cp1257.encode("Привет").is_none());
        assert!(compose(b"\xe2\n", "ā\nПривет", Enc::Cp1257, "lf").is_none());
    }
}
