//! Sinhronizācija dators ⇄ telefons vienā Wi-Fi tīklā.
//!
//! Dators uz sinhronizācijas laiku atver pagaidu HTTP serveri (0.0.0.0:<nejaušs ports>) un rāda QR kodu:
//! `NPS1:<ip>:<port>:<token>:<key>` (base64url). Katra pieprasījuma un atbildes saturs ir šifrēts ar
//! AES-256-GCM (atslēga tikai QR kodā). Serveris pats nesaprot datus – katru atšifrēto pieprasījumu nodod
//! programmas saskarnei (notikums `sync-req`), tā atbild ar `sync_reply`. Serveris apstājas pēc `sync_stop`,
//! pēc 5 min bez pieprasījumiem vai ja saskarne to aizver (nepareizs skaitlis).
//! Telefons (klients) sūta pieprasījumus ar `sync_call` – arī no Rust, lai nav WebView tīkla ierobežojumu.

use aes_gcm::aead::{Aead, KeyInit, Payload};
use aes_gcm::{Aes256Gcm, Nonce};
use base64::engine::general_purpose::URL_SAFE_NO_PAD as B64;
use base64::Engine;
use serde::Serialize;
use sha2::{Digest, Sha256};
use std::collections::HashMap;
use std::io::{Read, Write};
use std::net::{TcpStream, ToSocketAddrs};
use std::sync::mpsc;
use std::sync::{Arc, Mutex};
use std::time::Duration;

const MAX_BODY: usize = 200 * 1024 * 1024;

fn rand_bytes<const N: usize>() -> Result<[u8; N], String> {
    let mut b = [0u8; N];
    getrandom::getrandom(&mut b).map_err(|e| e.to_string())?;
    Ok(b)
}

fn seal(key: &[u8], aad: &str, plain: &[u8]) -> Result<String, String> {
    let c = Aes256Gcm::new_from_slice(key).map_err(|e| e.to_string())?;
    let n: [u8; 12] = rand_bytes()?;
    let ct = c
        .encrypt(Nonce::from_slice(&n), Payload { msg: plain, aad: aad.as_bytes() })
        .map_err(|_| "šifrēšanas kļūda".to_string())?;
    let mut out = n.to_vec();
    out.extend(ct);
    Ok(B64.encode(out))
}

fn open(key: &[u8], aad: &str, text: &str) -> Result<Vec<u8>, String> {
    let raw = B64.decode(text.trim()).map_err(|_| "bojāti dati".to_string())?;
    if raw.len() < 28 {
        return Err("bojāti dati".into());
    }
    let c = Aes256Gcm::new_from_slice(key).map_err(|e| e.to_string())?;
    c.decrypt(Nonce::from_slice(&raw[..12]), Payload { msg: &raw[12..], aad: aad.as_bytes() })
        .map_err(|_| "nepareiza atslēga".to_string())
}

/// Apstiprinājuma skaitlis 10–99 no abu pušu datiem (QR atslēga + žetons + telefona nejaušais skaitlis).
#[tauri::command]
pub fn sync_code(key: String, token: String, pn: String) -> Result<u32, String> {
    let k = B64.decode(&key).map_err(|e| e.to_string())?;
    let mut h = Sha256::new();
    h.update(b"noteplus-sync-code");
    h.update(&k);
    h.update(token.as_bytes());
    h.update(pn.as_bytes());
    let d = h.finalize();
    Ok(10 + (u32::from_be_bytes([d[0], d[1], d[2], d[3]]) % 90))
}

/* ---------------- HTTP (tikai tas, kas vajadzīgs) ---------------- */

fn read_http(s: &mut TcpStream) -> Result<(String, Vec<u8>), String> {
    let mut buf = Vec::with_capacity(4096);
    let mut tmp = [0u8; 16384];
    let head_end;
    loop {
        let n = s.read(&mut tmp).map_err(|e| e.to_string())?;
        if n == 0 {
            return Err("savienojums pārtrūka".into());
        }
        buf.extend_from_slice(&tmp[..n]);
        if let Some(p) = buf.windows(4).position(|w| w == b"\r\n\r\n") {
            head_end = p + 4;
            break;
        }
        if buf.len() > 64 * 1024 {
            return Err("pārāk gara galvene".into());
        }
    }
    let head = String::from_utf8_lossy(&buf[..head_end]).to_string();
    let first = head.lines().next().unwrap_or("").to_string();
    let len = head
        .lines()
        .find_map(|l| {
            let (k, v) = l.split_once(':')?;
            if k.trim().eq_ignore_ascii_case("content-length") { v.trim().parse::<usize>().ok() } else { None }
        })
        .unwrap_or(0);
    if len > MAX_BODY {
        return Err("pārāk liels".into());
    }
    let mut body = buf[head_end..].to_vec();
    while body.len() < len {
        let n = s.read(&mut tmp).map_err(|e| e.to_string())?;
        if n == 0 {
            break;
        }
        body.extend_from_slice(&tmp[..n]);
    }
    body.truncate(len);
    Ok((first, body))
}

/* ---------------- dators: serveris ---------------- */

#[derive(Default)]
pub struct SyncState {
    inner: Mutex<Option<Session>>,
}

struct Session {
    stop: Arc<std::sync::atomic::AtomicBool>,
    waiting: Arc<Mutex<HashMap<u64, mpsc::Sender<String>>>>,
}

#[derive(Serialize, Clone)]
struct SyncReq {
    id: u64,
    path: String,
    body: String,
}

#[derive(Serialize)]
pub struct SyncInfo {
    qr: String,
    svg: String,
    mods: String,
    size: usize,
    ip: String,
    port: u16,
    token: String,
    key: String,
}

/// Datora IP adrese lokālajā tīklā (pakete netiek sūtīta – tikai maršruta izvēle).
fn lan_ip() -> String {
    std::net::UdpSocket::bind("0.0.0.0:0")
        .and_then(|s| {
            s.connect("192.168.1.1:9")?;
            s.local_addr()
        })
        .map(|a| a.ip().to_string())
        .unwrap_or_else(|_| "127.0.0.1".into())
}

#[tauri::command]
pub fn sync_start(app: tauri::AppHandle, state: tauri::State<SyncState>) -> Result<SyncInfo, String> {
    use std::net::TcpListener;
    use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
    use std::time::Instant;
    use tauri::Emitter;

    sync_stop_inner(&state);
    let listener = TcpListener::bind("0.0.0.0:0").map_err(|e| e.to_string())?;
    listener.set_nonblocking(true).map_err(|e| e.to_string())?;
    let port = listener.local_addr().map_err(|e| e.to_string())?.port();
    let key: [u8; 32] = rand_bytes()?;
    let tok: [u8; 12] = rand_bytes()?;
    let (key_s, token) = (B64.encode(key), B64.encode(tok));
    let ip = lan_ip();
    let qr = format!("NPS1:{ip}:{port}:{token}:{key_s}");
    let code = qrcode::QrCode::with_error_correction_level(qr.as_bytes(), qrcode::EcLevel::M)
        .map_err(|e| e.to_string())?;
    // moduļu matrica ('1' = tumšs) – JS to zīmē ar veseliem ekrāna pikseļiem (SVG mērogošana radīja spraugas, skeneris nelasīja)
    let size = code.width();
    let mods: String = code.to_colors().iter().map(|c| if *c == qrcode::Color::Dark { '1' } else { '0' }).collect();
    let svg = code.render::<qrcode::render::svg::Color>().min_dimensions(240, 240).quiet_zone(true).build();

    let stop = Arc::new(AtomicBool::new(false));
    let waiting: Arc<Mutex<HashMap<u64, mpsc::Sender<String>>>> = Arc::default();
    *state.inner.lock().unwrap() = Some(Session { stop: stop.clone(), waiting: waiting.clone() });

    let tok_s = token.clone();
    std::thread::spawn(move || {
        let next = AtomicU64::new(1);
        let mut last = Instant::now();
        let mut reason = "stopped";
        loop {
            if stop.load(Ordering::SeqCst) {
                break;
            }
            if last.elapsed() > Duration::from_secs(300) {
                reason = "idle";
                break;
            }
            match listener.accept() {
                Ok((mut s, _)) => {
                    let _ = s.set_nonblocking(false);
                    let _ = s.set_read_timeout(Some(Duration::from_secs(60)));
                    let res: Result<String, String> = (|| {
                        let (first, body) = read_http(&mut s)?;
                        let path = first.split_whitespace().nth(1).unwrap_or("/").to_string();
                        if !path.starts_with("/np/") {
                            return Err("404".into());
                        }
                        let plain = open(&key, &path, &String::from_utf8_lossy(&body))?;
                        let v: serde_json::Value = serde_json::from_slice(&plain).map_err(|e| e.to_string())?;
                        if v.get("t").and_then(|x| x.as_str()) != Some(tok_s.as_str()) {
                            return Err("žetons".into());
                        }
                        let data = v.get("d").cloned().unwrap_or(serde_json::Value::Null).to_string();
                        let id = next.fetch_add(1, Ordering::SeqCst);
                        let (tx, rx) = mpsc::channel();
                        waiting.lock().unwrap().insert(id, tx);
                        let _ = app.emit("sync-req", SyncReq { id, path: path[4..].to_string(), body: data });
                        let r = rx.recv_timeout(Duration::from_secs(60));
                        waiting.lock().unwrap().remove(&id);
                        let reply = r.map_err(|_| "dators neatbildēja".to_string())?;
                        seal(&key, &format!("{path}#r"), reply.as_bytes())
                    })();
                    let (code, body) = match res {
                        Ok(b) => ("200 OK", b),
                        Err(e) => ("400 Bad Request", e),
                    };
                    let _ = write!(
                        s,
                        "HTTP/1.1 {code}\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
                        body.len()
                    );
                    let _ = s.flush();
                    last = Instant::now();
                }
                Err(e) if e.kind() == std::io::ErrorKind::WouldBlock => std::thread::sleep(Duration::from_millis(60)),
                Err(_) => std::thread::sleep(Duration::from_millis(200)),
            }
        }
        let _ = app.emit("sync-end", reason);
    });
    Ok(SyncInfo { qr, svg, mods, size, ip, port, token, key: key_s })
}

fn sync_stop_inner(state: &SyncState) {
    if let Some(s) = state.inner.lock().unwrap().take() {
        s.stop.store(true, std::sync::atomic::Ordering::SeqCst);
        s.waiting.lock().unwrap().clear();
    }
}

#[tauri::command]
pub fn sync_stop(state: tauri::State<SyncState>) {
    sync_stop_inner(&state);
}

/// Saskarnes atbilde uz `sync-req` (JSON teksts).
#[tauri::command]
pub fn sync_reply(state: tauri::State<SyncState>, id: u64, body: String) {
    if let Some(s) = state.inner.lock().unwrap().as_ref() {
        if let Some(tx) = s.waiting.lock().unwrap().remove(&id) {
            let _ = tx.send(body);
        }
    }
}

/* ---------------- telefons: klients ---------------- */

/// Viens šifrēts pieprasījums datoram. `qr` = nolasītais QR teksts, `data` = JSON.
#[tauri::command]
pub async fn sync_call(qr: String, path: String, data: serde_json::Value) -> Result<serde_json::Value, String> {
    tauri::async_runtime::spawn_blocking(move || sync_call_blocking(&qr, &path, data))
        .await
        .map_err(|e| e.to_string())?
}

fn sync_call_blocking(qr: &str, path: &str, data: serde_json::Value) -> Result<serde_json::Value, String> {
    let p: Vec<&str> = qr.trim().split(':').collect();
    if p.len() != 5 || p[0] != "NPS1" || !path.chars().all(|c| c.is_ascii_alphanumeric()) {
        return Err("Nepareizs kods".into());
    }
    let key = B64.decode(p[4]).map_err(|_| "Nepareizs kods".to_string())?;
    let full = format!("/np/{path}");
    let body = seal(&key, &full, serde_json::json!({ "t": p[3], "d": data }).to_string().as_bytes())?;
    let addr = format!("{}:{}", p[1], p[2])
        .to_socket_addrs()
        .map_err(|e| e.to_string())?
        .next()
        .ok_or("Nepareiza adrese")?;
    let mut s = TcpStream::connect_timeout(&addr, Duration::from_secs(6)).map_err(|e| format!("NOCONN {addr}: {e}"))?;
    s.set_read_timeout(Some(Duration::from_secs(90))).ok();
    write!(
        s,
        "POST {full} HTTP/1.1\r\nHost: {}:{}\r\nContent-Type: text/plain\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
        p[1],
        p[2],
        body.len()
    )
    .map_err(|e| e.to_string())?;
    s.flush().ok();
    let mut resp = Vec::new();
    s.read_to_end(&mut resp).map_err(|e| e.to_string())?;
    let at = resp.windows(4).position(|w| w == b"\r\n\r\n").ok_or("bojāta atbilde")? + 4;
    let status = String::from_utf8_lossy(&resp[..at]).to_string();
    let text = String::from_utf8_lossy(&resp[at..]).to_string();
    if !status.starts_with("HTTP/1.1 200") {
        return Err(text);
    }
    let plain = open(&key, &format!("{full}#r"), &text)?;
    serde_json::from_slice(&plain).map_err(|e| e.to_string())
}
