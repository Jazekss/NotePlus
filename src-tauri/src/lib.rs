mod files;
mod sync;

use base64::{engine::general_purpose::STANDARD, Engine};
use serde::Deserialize;
use std::fs;
use std::path::PathBuf;
use tauri::{AppHandle, Manager};
use tauri_plugin_dialog::DialogExt;

/// Visu programmas dati: %LOCALAPPDATA%\JKapps\Note+
fn data_root(app: &AppHandle) -> Result<PathBuf, String> {
    // testiem: NOTEPLUS_DATA=<mape> – īstie dati netiek aiztikti
    if let Some(d) = std::env::var_os("NOTEPLUS_DATA").filter(|d| !d.is_empty()) {
        let dir = PathBuf::from(d);
        fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
        return Ok(dir);
    }
    // testa instalatoram (cits nosaukums): datu mape iebūvēta, jo pēc instalēšanas programma startē bez vides mainīgajiem
    if let Some(d) = option_env!("NOTEPLUS_TEST_ROOT") {
        fs::create_dir_all(d).map_err(|e| e.to_string())?;
        return Ok(PathBuf::from(d));
    }
    let dir = app
        .path()
        .local_data_dir()
        .map_err(|e| e.to_string())?
        .join("JKapps")
        .join("Note+");
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir)
}

/// Mape, kur glabājas piezīmes: %LOCALAPPDATA%\JKapps\Note+\notebooks
fn notebooks_dir(app: &AppHandle) -> Result<PathBuf, String> {
    let dir = data_root(app)?.join("notebooks");
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir)
}

fn safe_id(id: &str) -> Result<&str, String> {
    if !id.is_empty() && id.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_') {
        Ok(id)
    } else {
        Err("Nederīgs ID".into())
    }
}

#[tauri::command]
fn list_notebooks(app: AppHandle) -> Result<Vec<serde_json::Value>, String> {
    let dir = notebooks_dir(&app)?;
    let mut out = Vec::new();
    for entry in fs::read_dir(dir).map_err(|e| e.to_string())? {
        let path = entry.map_err(|e| e.to_string())?.path();
        if path.extension().and_then(|e| e.to_str()) == Some("json") {
            if let Ok(text) = fs::read_to_string(&path) {
                if let Ok(v) = serde_json::from_str::<serde_json::Value>(&text) {
                    out.push(v);
                }
            }
        }
    }
    Ok(out)
}

#[tauri::command]
fn save_notebook(app: AppHandle, id: String, data: String) -> Result<(), String> {
    let id = safe_id(&id)?;
    let dir = notebooks_dir(&app)?;
    let tmp = dir.join(format!("{id}.json.tmp"));
    let target = dir.join(format!("{id}.json"));
    // Vispirms pagaidu fails, tad pārsaukšana – lai fails nesabojājas, ja programma aizveras rakstot.
    fs::write(&tmp, data).map_err(|e| e.to_string())?;
    fs::rename(&tmp, &target).map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn delete_notebook(app: AppHandle, id: String) -> Result<(), String> {
    let id = safe_id(&id)?;
    let dir = notebooks_dir(&app)?;
    let trash = dir.join("_trash");
    fs::create_dir_all(&trash).map_err(|e| e.to_string())?;
    let src = dir.join(format!("{id}.json"));
    if src.exists() {
        // Neizdzēšam pavisam – pārvietojam uz _trash
        fs::rename(&src, trash.join(format!("{id}.json"))).map_err(|e| e.to_string())?;
    }
    Ok(())
}

/// Sūtījumi no Brauzer pārlūka: %LOCALAPPDATA%\JKapps\Note+\inbox\<id>.json (+ <id>.<ext> attēlam).
/// Atdod tos (attēlu kā data: URL) un izdzēš no mapes. `.tmp` faili vēl tiek rakstīti – tos neaiztiek.
#[tauri::command]
fn take_inbox(app: AppHandle) -> Result<Vec<serde_json::Value>, String> {
    let dir = data_root(&app)?.join("inbox");
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let mut files: Vec<PathBuf> = fs::read_dir(&dir)
        .map_err(|e| e.to_string())?
        .filter_map(|e| e.ok().map(|e| e.path()))
        .filter(|p| p.is_file() && p.extension().and_then(|e| e.to_str()) == Some("json"))
        .collect();
    files.sort();
    let mut out = Vec::new();
    for p in files.into_iter().take(50) {
        let Ok(text) = fs::read_to_string(&p) else { continue };
        let mut v: serde_json::Value = match serde_json::from_str(&text) {
            Ok(v) => v,
            Err(_) => { let _ = fs::remove_file(&p); continue; }
        };
        if let Some(file) = v.get("file").and_then(|f| f.as_str()).map(String::from) {
            let ok = !file.is_empty() && file.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_' || c == '.') && !file.contains("..");
            if ok {
                let img = dir.join(&file);
                if let Ok(bytes) = fs::read(&img) {
                    let ext = file.rsplit('.').next().unwrap_or("png").to_ascii_lowercase();
                    let mime = match ext.as_str() { "jpg" | "jpeg" => "image/jpeg", "gif" => "image/gif", "webp" => "image/webp", "svg" => "image/svg+xml", "avif" => "image/avif", _ => "image/png" };
                    v["dataUrl"] = serde_json::Value::String(format!("data:{mime};base64,{}", STANDARD.encode(bytes)));
                }
                let _ = fs::remove_file(&img);
            }
        }
        // fails no WinXplorer u.c.: cilne drīkstēs lasīt un saglabāt tikai šo ceļu
        let from_brauzer = v.get("source").and_then(|s| s.as_str()).map_or(true, |s| s.is_empty() || s == "Brauzer");
        if !from_brauzer && v.get("kind").and_then(|k| k.as_str()) != Some("image") {
            if let Some(path) = v.get("path").and_then(|s| s.as_str()).filter(|s| !s.is_empty()) {
                files::allow(&app, path);
            }
        }
        let _ = fs::remove_file(&p);
        out.push(v);
    }
    Ok(out)
}

#[tauri::command]
fn data_dir(app: AppHandle) -> Result<String, String> {
    Ok(notebooks_dir(&app)?.to_string_lossy().to_string())
}

/// Kopīgie iestatījumi (kategorijas, saskarne): %LOCALAPPDATA%\JKapps\Note+\meta.json
fn meta_path(app: &AppHandle) -> Result<PathBuf, String> {
    Ok(data_root(app)?.join("meta.json"))
}

fn copy_dir(src: &PathBuf, dst: &PathBuf) -> std::io::Result<()> {
    fs::create_dir_all(dst)?;
    for e in fs::read_dir(src)? {
        let p = e?.path();
        let t = dst.join(p.file_name().unwrap());
        if p.is_dir() {
            copy_dir(&p, &t)?;
        } else {
            fs::copy(&p, &t)?;
        }
    }
    Ok(())
}

fn has_json(d: &PathBuf) -> bool {
    fs::read_dir(d)
        .map(|rd| {
            rd.filter_map(|e| e.ok())
                .any(|e| e.path().extension().and_then(|x| x.to_str()) == Some("json"))
        })
        .unwrap_or(false)
}

/// Vienreizēja pārnešana no vecās vietas (%APPDATA%\lv.noteplus.app) uz JKapps.
/// Kopē (nevis pārvieto) un tikai tad, ja jaunajā vietā vēl nav nevienas piezīmes.
fn migrate_old_data(app: &AppHandle) {
    if std::env::var_os("NOTEPLUS_DATA").is_some_and(|d| !d.is_empty()) {
        return;
    }
    let Ok(old) = app.path().app_data_dir() else { return };
    let Ok(root) = data_root(app) else { return };
    let old_nb = old.join("notebooks");
    let new_nb = root.join("notebooks");
    if !has_json(&old_nb) || has_json(&new_nb) {
        return;
    }
    if copy_dir(&old_nb, &new_nb).is_ok() {
        let om = old.join("meta.json");
        if om.exists() && !root.join("meta.json").exists() {
            let _ = fs::copy(om, root.join("meta.json"));
        }
        let _ = fs::write(
            old.join("PARNESTS_UZ_JKapps.txt"),
            format!("Dati nokopēti uz {}\r\n", root.to_string_lossy()),
        );
    }
}

#[tauri::command]
fn load_meta(app: AppHandle) -> Result<Option<String>, String> {
    let p = meta_path(&app)?;
    if !p.exists() {
        return Ok(None);
    }
    fs::read_to_string(p).map(Some).map_err(|e| e.to_string())
}

#[tauri::command]
fn save_meta(app: AppHandle, data: String) -> Result<(), String> {
    let p = meta_path(&app)?;
    let tmp = p.with_extension("json.tmp");
    fs::write(&tmp, data).map_err(|e| e.to_string())?;
    fs::rename(&tmp, &p).map_err(|e| e.to_string())
}

/* ================= rezerves kopijas =================
 * Glabājas ārpus programmas datu mapes (Dokumenti\Note+\backups), lai tās
 * neizdzēstu atinstalētājs ar "Delete the application data". */
const BACKUP_PREFIX: &str = "Note+_backup_";
const BACKUP_KEEP: usize = 30;

fn backups_dir(app: &AppHandle) -> Result<PathBuf, String> {
    if std::env::var_os("NOTEPLUS_DATA").is_some_and(|d| !d.is_empty()) {
        let dir = data_root(app)?.join("backups");
        fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
        return Ok(dir);
    }
    let base = app
        .path()
        .document_dir()
        .or_else(|_| app.path().home_dir())
        .map_err(|e| e.to_string())?;
    let dir = base.join("Note+").join("backups");
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir)
}

fn clean_stamp(s: &str) -> String {
    s.chars()
        .filter(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || *c == '-' || *c == '_')
        .take(60)
        .collect()
}

/// Pašreizējais stāvoklis: (piezīmes, meta). Piezīmes sakārtotas pēc faila nosaukuma.
fn current_state(app: &AppHandle) -> Result<(Vec<serde_json::Value>, serde_json::Value), String> {
    let dir = notebooks_dir(app)?;
    let mut files: Vec<PathBuf> = fs::read_dir(&dir)
        .map_err(|e| e.to_string())?
        .filter_map(|e| e.ok().map(|e| e.path()))
        .filter(|p| p.is_file() && p.extension().and_then(|e| e.to_str()) == Some("json"))
        .collect();
    files.sort();
    let notebooks = files
        .iter()
        .filter_map(|p| fs::read_to_string(p).ok())
        .filter_map(|t| serde_json::from_str::<serde_json::Value>(&t).ok())
        .collect();
    let meta = fs::read_to_string(meta_path(app)?)
        .ok()
        .and_then(|t| serde_json::from_str(&t).ok())
        .unwrap_or_else(|| serde_json::json!({}));
    Ok((notebooks, meta))
}

fn hash_of(notebooks: &[serde_json::Value], meta: &serde_json::Value) -> String {
    use std::hash::{Hash, Hasher};
    let mut h = std::collections::hash_map::DefaultHasher::new();
    serde_json::to_string(notebooks).unwrap_or_default().hash(&mut h);
    serde_json::to_string(meta).unwrap_or_default().hash(&mut h);
    format!("{:016x}", h.finish())
}

/// Rezerves kopiju faili, jaunākie pirmie.
fn backup_files(dir: &PathBuf) -> Vec<PathBuf> {
    let mut v: Vec<PathBuf> = fs::read_dir(dir)
        .map(|rd| {
            rd.filter_map(|e| e.ok().map(|e| e.path()))
                .filter(|p| {
                    p.is_file()
                        && p.extension().and_then(|e| e.to_str()) == Some("json")
                        && p.file_name().and_then(|n| n.to_str()).map_or(false, |n| n.starts_with(BACKUP_PREFIX))
                })
                .collect()
        })
        .unwrap_or_default();
    v.sort();
    v.reverse();
    v
}

fn write_backup(app: &AppHandle, stamp: &str, force: bool) -> Result<Option<String>, String> {
    let (notebooks, meta) = current_state(app)?;
    // Tukšu stāvokli nekad nesaglabājam – tas nedrīkst izstumt labas kopijas.
    if notebooks.is_empty() {
        return Ok(None);
    }
    let hash = hash_of(&notebooks, &meta);
    let dir = backups_dir(app)?;
    let existing = backup_files(&dir);
    if !force {
        if let Some(last) = existing.first() {
            let same = fs::read_to_string(last)
                .ok()
                .and_then(|t| serde_json::from_str::<serde_json::Value>(&t).ok())
                .and_then(|v| v.get("hash").and_then(|h| h.as_str()).map(|h| h == hash))
                .unwrap_or(false);
            if same {
                return Ok(None);
            }
        }
    }
    let stamp = clean_stamp(stamp);
    let mut name = format!("{BACKUP_PREFIX}{stamp}.json");
    let mut n = 2;
    while dir.join(&name).exists() {
        name = format!("{BACKUP_PREFIX}{stamp}_{n}.json");
        n += 1;
    }
    let body = serde_json::json!({
        "app": "Note+",
        "format": 1,
        "version": env!("CARGO_PKG_VERSION"),
        "stamp": stamp,
        "count": notebooks.len(),
        "hash": hash,
        "meta": meta,
        "notebooks": notebooks,
    });
    let target = dir.join(&name);
    let tmp = dir.join(format!("{name}.tmp"));
    fs::write(&tmp, serde_json::to_string(&body).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
    fs::rename(&tmp, &target).map_err(|e| e.to_string())?;
    // Vecākās kopijas (tikai mūsu pašu faili) nodzēšam
    for old in backup_files(&dir).into_iter().skip(BACKUP_KEEP) {
        let _ = fs::remove_file(old);
    }
    Ok(Some(name))
}

#[tauri::command]
fn backup_now(app: AppHandle, stamp: String, force: bool) -> Result<Option<String>, String> {
    write_backup(&app, &stamp, force)
}

#[derive(serde::Serialize)]
struct BackupInfo {
    name: String,
    stamp: String,
    count: u64,
    size: u64,
}

#[tauri::command]
fn list_backups(app: AppHandle) -> Result<Vec<BackupInfo>, String> {
    let dir = backups_dir(&app)?;
    let mut out = Vec::new();
    for p in backup_files(&dir) {
        let name = p.file_name().unwrap().to_string_lossy().to_string();
        let size = fs::metadata(&p).map(|m| m.len()).unwrap_or(0);
        let v = fs::read_to_string(&p)
            .ok()
            .and_then(|t| serde_json::from_str::<serde_json::Value>(&t).ok());
        let Some(v) = v else { continue };
        out.push(BackupInfo {
            stamp: v.get("stamp").and_then(|s| s.as_str()).unwrap_or("").to_string(),
            count: v.get("count").and_then(|c| c.as_u64()).unwrap_or(0),
            name,
            size,
        });
    }
    Ok(out)
}

#[tauri::command]
fn restore_backup(app: AppHandle, name: String, stamp: String) -> Result<usize, String> {
    if name.contains(['/', '\\']) || !name.starts_with(BACKUP_PREFIX) || !name.ends_with(".json") {
        return Err("Nederīgs kopijas nosaukums".into());
    }
    let dir = backups_dir(&app)?;
    let text = fs::read_to_string(dir.join(&name)).map_err(|e| e.to_string())?;
    let v: serde_json::Value = serde_json::from_str(&text).map_err(|e| e.to_string())?;
    let notebooks = v.get("notebooks").and_then(|n| n.as_array()).ok_or("Kopijā nav piezīmju")?;

    // 1) Pašreizējo stāvokli vispirms saglabājam kā kopiju (ja tas nav tukšs)
    write_backup(&app, &format!("{}_pirms-atjaunosanas", clean_stamp(&stamp)), true)?;

    // 2) Esošos failus pārvietojam uz _trash\restore_<laiks>
    let nb_dir = notebooks_dir(&app)?;
    let parked = nb_dir.join("_trash").join(format!("restore_{}", clean_stamp(&stamp)));
    for entry in fs::read_dir(&nb_dir).map_err(|e| e.to_string())? {
        let p = entry.map_err(|e| e.to_string())?.path();
        if p.is_file() && p.extension().and_then(|e| e.to_str()) == Some("json") {
            fs::create_dir_all(&parked).map_err(|e| e.to_string())?;
            fs::rename(&p, parked.join(p.file_name().unwrap())).map_err(|e| e.to_string())?;
        }
    }

    // 3) Ierakstām piezīmes un meta no kopijas
    let mut n = 0;
    for nb in notebooks {
        let Some(id) = nb.get("id").and_then(|i| i.as_str()) else { continue };
        let Ok(id) = safe_id(id) else { continue };
        fs::write(nb_dir.join(format!("{id}.json")), serde_json::to_string(nb).map_err(|e| e.to_string())?)
            .map_err(|e| e.to_string())?;
        n += 1;
    }
    if let Some(meta) = v.get("meta") {
        fs::write(meta_path(&app)?, serde_json::to_string(meta).map_err(|e| e.to_string())?)
            .map_err(|e| e.to_string())?;
    }
    Ok(n)
}

#[tauri::command]
fn open_backups_dir(app: AppHandle) -> Result<String, String> {
    let dir = backups_dir(&app)?;
    let _ = std::process::Command::new("explorer").arg(&dir).spawn();
    Ok(dir.to_string_lossy().to_string())
}

/// Atver saiti noklusētajā pārlūkā (tikai https://github.com/Jazekss/… un https://jkdizains.lv…)
#[tauri::command]
fn open_url(app: AppHandle, url: String) -> Result<(), String> {
    let ok = (url.starts_with("https://github.com/Jazekss") || url == "https://jkdizains.lv" || url.starts_with("https://jkdizains.lv/"))
        && url.chars().all(|c| c.is_ascii_alphanumeric() || "/:.-_".contains(c));
    if !ok {
        return Err("Neatļauta saite".into());
    }
    #[cfg(mobile)]
    {
        use tauri_plugin_opener::OpenerExt;
        return app.opener().open_url(&url, None::<&str>).map_err(|e| e.to_string());
    }
    #[cfg(desktop)]
    {
        let _ = &app;
        std::process::Command::new("explorer")
            .arg(&url)
            .spawn()
            .map(|_| ())
            .map_err(|e| e.to_string())
    }
}

/// Lejupielādētais atjauninājums: (instalētājs, tā SHA-256)
#[derive(Default)]
struct UpdateFile(std::sync::Mutex<Option<(PathBuf, String)>>);

fn sha256_of(p: &std::path::Path) -> Result<String, String> {
    use sha2::{Digest, Sha256};
    Ok(Sha256::digest(fs::read(p).map_err(|e| e.to_string())?).iter().map(|b| format!("{b:02x}")).collect())
}

/// Jaunās versijas instalētāja lejupielāde fonā uz %TEMP% (ar Windows curl.exe); instalē `update_install`.
/// Atļauts tikai no https://github.com/Jazekss/NotePlus/releases/download/…
#[tauri::command(async)]
fn update_download(state: tauri::State<UpdateFile>, url: String, sha256: Option<String>) -> Result<(), String> {
    const PREFIX: &str = "https://github.com/Jazekss/NotePlus/releases/download/";
    let test = std::env::var("NOTEPLUS_TEST_SETUP").ok().filter(|_| cfg!(debug_assertions));   // tikai izstrādes būvē
    let ok = url.starts_with(PREFIX)
        && url.to_ascii_lowercase().ends_with(".exe")
        && url.chars().all(|c| c.is_ascii_alphanumeric() || "/:.-_%+".contains(c));
    if !ok {
        return Err("Neatļauta saite".into());
    }
    *state.0.lock().unwrap() = None;
    let target = std::env::temp_dir().join("NotePlus-setup.exe");
    let _ = fs::remove_file(&target);
    if let Some(p) = test {
        fs::copy(p, &target).map_err(|e| e.to_string())?;
    } else {
        let mut cmd = std::process::Command::new("curl.exe");
        cmd.args(["-L", "--fail", "--silent", "--show-error", "-o"]).arg(&target).arg(&url);
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            cmd.creation_flags(0x0800_0000); // CREATE_NO_WINDOW
        }
        let out = cmd.output().map_err(|e| format!("curl: {e}"))?;
        if !out.status.success() {
            return Err(String::from_utf8_lossy(&out.stderr).trim().to_string());
        }
    }
    if fs::metadata(&target).map(|m| m.len()).unwrap_or(0) < 100_000 {
        return Err("Lejupielādētais fails ir bojāts".into());
    }
    // SHA-256 pārbaude pret GitHub release “digest”
    let got = sha256_of(&target)?;
    if let Some(want) = sha256.map(|s| s.trim().trim_start_matches("sha256:").to_ascii_lowercase()).filter(|s| s.len() == 64) {
        if got != want {
            let _ = fs::remove_file(&target);
            return Err("SHA-256 nesakrīt – fails netika palaists".into());
        }
    }
    *state.0.lock().unwrap() = Some((target, got));
    Ok(())
}

/// Klusā instalēšana pāri esošajai versijai: /S – bez logiem, /UPDATE – bez atinstalēšanas, /R – pēc tam palaist Note+.
/// Windows parāda tikai UAC jautājumu; pēc “Jā” programma aizveras, lai failus var nomainīt.
#[tauri::command(async)]
fn update_install(app: AppHandle, state: tauri::State<UpdateFile>, restart: bool) -> Result<(), String> {
    let (path, sha) = state.0.lock().unwrap().clone().ok_or("Atjauninājums nav lejupielādēts")?;
    if sha256_of(&path)? != sha {
        return Err("SHA-256 nesakrīt – fails netika palaists".into());
    }
    run_elevated(&path, if restart { "/S /UPDATE /R" } else { "/S /UPDATE" })?;
    app.exit(0);
    Ok(())
}

#[cfg(windows)]
fn run_elevated(path: &std::path::Path, args: &str) -> Result<(), String> {
    use windows_sys::Win32::UI::Shell::ShellExecuteW;
    let w = |s: &str| s.encode_utf16().chain(std::iter::once(0)).collect::<Vec<u16>>();
    let file = w(&path.to_string_lossy());
    let args = w(args);
    let test = cfg!(debug_assertions) && std::env::var_os("NOTEPLUS_TEST_SETUP").is_some();
    let verb = w(if test { "open" } else { "runas" });
    let r = unsafe { ShellExecuteW(std::ptr::null_mut(), verb.as_ptr(), file.as_ptr(), args.as_ptr(), std::ptr::null(), 1) };
    if (r as isize) <= 32 {
        return Err(if r as isize == 5 { "Instalēšana atcelta".into() } else { format!("Neizdevās palaist instalētāju ({})", r as isize) });
    }
    Ok(())
}
#[cfg(not(windows))]
fn run_elevated(path: &std::path::Path, args: &str) -> Result<(), String> {
    std::process::Command::new(path).args(args.split(' ')).spawn().map(|_| ()).map_err(|e| e.to_string())
}

/* ================= “Kopēt ar attēliem” ================= */
/// Windows starpliktuvē ieliek: tekstu, HTML (attēli kā file:/// saites) un attēlus kā failus (CF_HDROP),
/// lai tos var ielīmēt Claude Desktop, WhatsApp, e-pastā, Word u.c.
#[tauri::command]
fn copy_rich(text: String, html: String, images: Vec<String>) -> Result<usize, String> {
    let dir = std::env::temp_dir().join("Note+").join("clip");
    let _ = fs::remove_dir_all(&dir);
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let mut html = html;
    let mut files: Vec<PathBuf> = Vec::new();
    for (i, url) in images.iter().enumerate() {
        let Some(rest) = url.strip_prefix("data:") else { continue };
        let Some((head, b64)) = rest.split_once(',') else { continue };
        if !head.ends_with(";base64") { continue; }
        let ext = match head.split(';').next().unwrap_or("") {
            "image/jpeg" => "jpg", "image/gif" => "gif", "image/webp" => "webp", "image/svg+xml" => "svg", "image/bmp" => "bmp", _ => "png",
        };
        let Ok(bytes) = STANDARD.decode(b64) else { continue };
        let path = dir.join(format!("Note+_{:02}.{ext}", i + 1));
        fs::write(&path, bytes).map_err(|e| e.to_string())?;
        let file_url = format!("file:///{}", path.to_string_lossy().replace('\\', "/").replace(' ', "%20"));
        html = html.replace(url.as_str(), &file_url);
        files.push(path);
    }
    clip::set(&text, &html, &files)?;
    Ok(files.len())
}

/// Starpliktuves saturs Note+ konteksta izvēlnes “Ielīmēt” (navigator.clipboard.read WebView2 prasītu atļauju).
/// image – data: URL (PNG vai BMP no CF_DIB), html – CF_HTML sākot no <html>.
#[derive(serde::Serialize, Default)]
struct ClipData { text: String, html: String, image: String, files: Vec<String> }

#[tauri::command]
fn clip_read() -> ClipData { clip::get() }

#[cfg(windows)]
mod clip {
    use std::path::PathBuf;
    use base64::{engine::general_purpose::STANDARD, Engine};
    use windows_sys::Win32::Foundation::{GlobalFree, POINT};
    use windows_sys::Win32::System::DataExchange::{CloseClipboard, EmptyClipboard, GetClipboardData, IsClipboardFormatAvailable, OpenClipboard, RegisterClipboardFormatW, SetClipboardData};
    use windows_sys::Win32::System::Memory::{GlobalAlloc, GlobalLock, GlobalSize, GlobalUnlock, GMEM_MOVEABLE};
    use windows_sys::Win32::System::Ole::{CF_DIB, CF_HDROP, CF_UNICODETEXT};

    unsafe fn grab(fmt: u32) -> Option<Vec<u8>> {
        if IsClipboardFormatAvailable(fmt) == 0 { return None; }
        let h = GetClipboardData(fmt);
        if h.is_null() { return None; }
        let p = GlobalLock(h) as *const u8;
        if p.is_null() { return None; }
        let n = GlobalSize(h);
        let v = std::slice::from_raw_parts(p, n).to_vec();
        GlobalUnlock(h);
        Some(v)
    }

    pub fn get() -> super::ClipData {
        let mut out = super::ClipData::default();
        unsafe {
            let mut open = false;
            for _ in 0..20 {
                if OpenClipboard(std::ptr::null_mut()) != 0 { open = true; break; }
                std::thread::sleep(std::time::Duration::from_millis(25));
            }
            if !open { return out; }
            if let Some(b) = grab(CF_UNICODETEXT as u32) {
                let w: Vec<u16> = b.chunks_exact(2).map(|c| u16::from_le_bytes([c[0], c[1]])).take_while(|&c| c != 0).collect();
                out.text = String::from_utf16_lossy(&w);
            }
            let hf = RegisterClipboardFormatW(wide("HTML Format").as_ptr());
            if hf != 0 {
                if let Some(b) = grab(hf) {
                    let s = String::from_utf8_lossy(&b).trim_end_matches('\0').to_string();
                    out.html = match s.find("<html").or_else(|| s.find("<!--StartFragment")) { Some(i) => s[i..].to_string(), None => s };
                }
            }
            let pf = RegisterClipboardFormatW(wide("PNG").as_ptr());
            if let Some(b) = if pf != 0 { grab(pf) } else { None } {
                out.image = format!("data:image/png;base64,{}", STANDARD.encode(&b));
            } else if let Some(dib) = grab(CF_DIB as u32) {
                // DIB -> BMP fails (14 baitu galvene); pikseļu nobīde = galvene + krāsu tabula
                if dib.len() > 40 {
                    let hsz = u32::from_le_bytes([dib[0], dib[1], dib[2], dib[3]]) as usize;
                    let bits = u16::from_le_bytes([dib[14], dib[15]]) as usize;
                    let comp = u32::from_le_bytes([dib[16], dib[17], dib[18], dib[19]]);
                    let used = u32::from_le_bytes([dib[32], dib[33], dib[34], dib[35]]) as usize;
                    let masks = if comp == 3 && hsz == 40 { 12 } else { 0 };
                    let pal = if used > 0 { used * 4 } else if bits <= 8 { (1usize << bits) * 4 } else { 0 };
                    let off = 14 + hsz + masks + pal;
                    let mut bmp = Vec::with_capacity(dib.len() + 14);
                    bmp.extend_from_slice(b"BM");
                    bmp.extend_from_slice(&((dib.len() + 14) as u32).to_le_bytes());
                    bmp.extend_from_slice(&[0, 0, 0, 0]);
                    bmp.extend_from_slice(&(off as u32).to_le_bytes());
                    bmp.extend_from_slice(&dib);
                    out.image = format!("data:image/bmp;base64,{}", STANDARD.encode(&bmp));
                }
            }
            // nokopēti attēlu faili (Explorer vai Note+ “Kopēt attēlus”)
            let mut paths: Vec<PathBuf> = Vec::new();
            if out.html.is_empty() && IsClipboardFormatAvailable(CF_HDROP as u32) != 0 {
                let h = GetClipboardData(CF_HDROP as u32);
                if !h.is_null() {
                    for i in 0..DragQueryFileW(h, u32::MAX, std::ptr::null_mut(), 0) {
                        let mut buf = vec![0u16; DragQueryFileW(h, i, std::ptr::null_mut(), 0) as usize + 1];
                        let n = DragQueryFileW(h, i, buf.as_mut_ptr(), buf.len() as u32) as usize;
                        paths.push(PathBuf::from(String::from_utf16_lossy(&buf[..n])));
                    }
                }
            }
            CloseClipboard();
            for p in paths {
                let mime = match p.extension().and_then(|e| e.to_str()).unwrap_or("").to_lowercase().as_str() {
                    "png" => "png", "jpg" | "jpeg" => "jpeg", "gif" => "gif", "webp" => "webp", "bmp" => "bmp", _ => continue,
                };
                if std::fs::metadata(&p).map(|m| m.len() > 40_000_000).unwrap_or(true) { continue; }
                if let Ok(b) = std::fs::read(&p) { out.files.push(format!("data:image/{mime};base64,{}", STANDARD.encode(&b))); }
            }
        }
        out
    }
    use windows_sys::Win32::UI::Shell::{DragQueryFileW, DROPFILES};

    fn wide(s: &str) -> Vec<u16> { s.encode_utf16().chain(std::iter::once(0)).collect() }

    unsafe fn put(fmt: u32, bytes: &[u8]) -> Result<(), String> {
        let h = GlobalAlloc(GMEM_MOVEABLE, bytes.len().max(1));
        if h.is_null() { return Err("GlobalAlloc".into()); }
        let p = GlobalLock(h) as *mut u8;
        if p.is_null() { GlobalFree(h); return Err("GlobalLock".into()); }
        std::ptr::copy_nonoverlapping(bytes.as_ptr(), p, bytes.len());
        GlobalUnlock(h);
        if SetClipboardData(fmt, h).is_null() { GlobalFree(h); return Err("SetClipboardData".into()); }
        Ok(())
    }

    /// CF_HTML formāts (baitu nobīdes UTF-8)
    fn cf_html(fragment: &str) -> Vec<u8> {
        let pre = "<html><body><!--StartFragment-->";
        let post = "<!--EndFragment--></body></html>";
        let head_len = "Version:0.9\r\nStartHTML:0000000000\r\nEndHTML:0000000000\r\nStartFragment:0000000000\r\nEndFragment:0000000000\r\n".len();
        let start_frag = head_len + pre.len();
        let end_frag = start_frag + fragment.len();
        let end_html = end_frag + post.len();
        format!("Version:0.9\r\nStartHTML:{head_len:010}\r\nEndHTML:{end_html:010}\r\nStartFragment:{start_frag:010}\r\nEndFragment:{end_frag:010}\r\n{pre}{fragment}{post}").into_bytes()
    }

    pub fn set(text: &str, html: &str, files: &[PathBuf]) -> Result<(), String> {
        unsafe {
            let mut open = false;
            for _ in 0..20 {
                if OpenClipboard(std::ptr::null_mut()) != 0 { open = true; break; }
                std::thread::sleep(std::time::Duration::from_millis(25));
            }
            if !open { return Err("Starpliktuve ir aizņemta".into()); }
            EmptyClipboard();
            let r = (|| {
                // tikai attēli: teksta formātus neliekam vispār – citādi čati paņem tukšo tekstu un failus ignorē
                if !text.is_empty() {
                let t: Vec<u8> = wide(text).iter().flat_map(|c| c.to_le_bytes()).collect();
                put(CF_UNICODETEXT as u32, &t)?;
                }
                let fmt = RegisterClipboardFormatW(wide("HTML Format").as_ptr());
                if fmt != 0 && !html.is_empty() { put(fmt, &cf_html(html))?; }
                if !files.is_empty() {
                    let mut list: Vec<u16> = Vec::new();
                    for f in files { list.extend(wide(&f.to_string_lossy())); }
                    list.push(0);
                    let df = DROPFILES { pFiles: std::mem::size_of::<DROPFILES>() as u32, pt: POINT { x: 0, y: 0 }, fNC: 0, fWide: 1 };
                    let mut bytes = std::slice::from_raw_parts(&df as *const DROPFILES as *const u8, std::mem::size_of::<DROPFILES>()).to_vec();
                    bytes.extend(list.iter().flat_map(|c| c.to_le_bytes()));
                    put(CF_HDROP as u32, &bytes)?;
                }
                Ok(())
            })();
            CloseClipboard();
            r
        }
    }
}
#[cfg(not(windows))]
mod clip {
    pub fn get() -> super::ClipData { super::ClipData::default() }
    pub fn set(_t: &str, _h: &str, _f: &[std::path::PathBuf]) -> Result<(), String> { Err("Tikai Windows".into()) }
}

#[derive(Deserialize)]
struct ExportImage {
    name: String,
    data: String,
}

/// Saglabāšanas dialogs + fails; attēli tiek ierakstīti mapē "<faila nosaukums>_attēli" blakus.
#[tauri::command]
async fn export_note(
    app: AppHandle,
    default_name: String,
    ext: String,
    content: String,
    images: Vec<ExportImage>,
    label: String,
    img_suffix: String,
) -> Result<Option<String>, String> {
    let picked = app
        .dialog()
        .file()
        .set_file_name(&default_name)
        .add_filter(&label, &[ext.as_str()])
        .blocking_save_file();
    let Some(fp) = picked else { return Ok(None) };
    let path = fp.into_path().map_err(|e| e.to_string())?;
    let stem = path
        .file_stem()
        .map(|s| s.to_string_lossy().to_string())
        .unwrap_or_else(|| "export".into());
    let suffix: String = img_suffix
        .chars()
        .filter(|c| c.is_alphanumeric() || *c == '_' || *c == '-')
        .collect();
    let dir_name = format!("{stem}_{suffix}");
    let content = content.replace("{{IMGDIR}}", &dir_name);
    if !images.is_empty() {
        let dir = path.parent().ok_or("Nederīgs ceļš")?.join(&dir_name);
        fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
        for img in images {
            let name: String = img
                .name
                .chars()
                .filter(|c| c.is_ascii_alphanumeric() || *c == '.' || *c == '_' || *c == '-')
                .collect();
            let bytes = STANDARD.decode(img.data.as_bytes()).map_err(|e| e.to_string())?;
            fs::write(dir.join(name), bytes).map_err(|e| e.to_string())?;
        }
    }
    fs::write(&path, content).map_err(|e| e.to_string())?;
    Ok(Some(path.to_string_lossy().to_string()))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .manage(sync::SyncState::default())
        .manage(UpdateFile::default())
        .setup(|app| {
            #[cfg(mobile)]
            app.handle().plugin(tauri_plugin_barcode_scanner::init())?;
            let handle = app.handle().clone();
            migrate_old_data(&handle);
            // Logu veidojam šeit, lai arī WebView dati glabātos JKapps mapē
            #[cfg(desktop)]
            {
                let webview_dir = data_root(&handle)?.join("WebView");
                tauri::WebviewWindowBuilder::new(app, "main", tauri::WebviewUrl::default())
                    .title("Note+")
                    .inner_size(1280.0, 820.0)
                    .min_inner_size(760.0, 520.0)
                    .decorations(false)
                    .shadow(true)
                    .disable_drag_drop_handler()
                    .data_directory(webview_dir)
                    .center()
                    .build()?;
            }
            #[cfg(mobile)]
            tauri::WebviewWindowBuilder::new(app, "main", tauri::WebviewUrl::default()).build()?;
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            list_notebooks,
            take_inbox,
            save_notebook,
            delete_notebook,
            data_dir,
            load_meta,
            save_meta,
            export_note,
            backup_now,
            list_backups,
            restore_backup,
            open_backups_dir,
            open_url,
            update_download,
            update_install,
            copy_rich,
            clip_read,
            files::file_read,
            files::file_write,
            sync::sync_start,
            sync::sync_code,
            sync::sync_stop,
            sync::sync_reply,
            sync::sync_call
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
