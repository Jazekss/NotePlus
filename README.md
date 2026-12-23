# Note+

A small, fast, offline notebook for keeping project notes on Windows — a mix of **Notepad++** (line numbers, plain-text feel) and a **card dashboard** that shows all your projects at a glance.

Built with [Tauri 2](https://tauri.app) (Rust) and plain HTML/CSS/JS: ~6 MB executable, no account, no cloud, no telemetry.

> **Languages:** English, Latvian and Russian (detected from the system language, switchable with the language button in the title bar). Latvian docs: [README.lv.md](README.lv.md)

<!-- TODO: add screenshots to docs/ and embed them here -->

## What's new

**0.6.5** — **Updates in place:** a new version downloads in the background, then a small bubble offers *Restart now* or *After closing*; Note+ updates itself and starts again – no uninstalling, no wizard, only the Windows permission question. Running a newer setup by hand over an installed Note+ updates it the same way. **Files from WinXplorer** open in *Notes* as tabs linked to the real file, like in Notepad++: Ctrl+S saves back into the file, unchanged lines keep their exact bytes (encoding, BOM, line endings), and Note+ warns if another program changed the file. **Formatting for `.txt` tabs:** bold, colors, lists, tables and images; the file itself gets only the text, so Note+ warns you and offers Markdown instead – the same when exporting a note to `.txt`. **Phone:** the status bar is readable in both themes, and the update notice opens the APK directly.

**0.6.3** — **Phone:** the toolbar is grouped into menus and fits narrow screens without scrolling; images sit at the bottom of the note in portrait and at the side in landscape; the system **Back** button closes what is open, then the project, and on the home screen asks to press again to close; the keyboard no longer covers the text. **PC:** the image strip has **Copy all**, **Copy selected** and **Remove selected** buttons, and every thumbnail has its own select and copy icons – all copied images paste into a chat at once. Fixed: pasting text copied with images back into Note+ could lose the first line's image and detach the others from their lines.

**0.6.2** — **Images in a side strip:** Ctrl+V with an image puts it as a thumbnail in a narrow strip on the right, tied to its line or list item (light line number, bold list number like `1.` / `1.a`). Hover shows ✕ and outlines the row; click opens a large preview, the next click closes it. Images move with their row and never get lost when rows are deleted. **Ctrl+Shift+C / Copy with images** copies the text plus the images of the copied rows. Own **right-click menus** everywhere (no browser menu), interface text is no longer selectable, **New project** on right-click on the home screen, a **+ Category** strip at the bottom and **drag categories** by their title to reorder. Fixed: after phone sync the phone could show extra "New project" cards (categories were stored without names).

**0.6.1** — fixed **QR scanning** on the phone: Note+ now has its own camera scanner (reads the code in under a second), and the PC draws the QR code pixel-sharp. Install 0.6.1 on both the PC and the phone.

**0.6.0** — **Note+ for Android** and **PC ⇄ phone sync**. On the PC press the sync button (computer + phone icon) and scan the QR code with the phone (or type the code); the phone asks you to pick the same number the PC shows, then you choose the direction: **both ways**, **phone → PC** or **PC → phone**. Phone *Notes* go to PC *Notes*, phone *For PC* projects go to PC *Projects*. The PC reviews what the phone sends (approve one by one or all); imported text is marked on the PC, and text already sent is marked green on the phone, so nothing is sent twice. Text deleted on the phone is never deleted on the PC; projects deleted on the PC are marked on the phone. Sync runs only on your local network, encrypted (AES-256-GCM), and the PC server closes when you finish or after 5 minutes idle. Android 17: allow "Nearby devices / local network" when asked.

**0.5.1** — fixed "Download and install": the installer now asks Windows for administrator rights (it failed with error 740), checks the SHA-256 of the download and always takes the newest release.

**0.5.0** — **Notes ⇄ Projects** switch on the home screen: *Notes* is a simple tabbed notepad, *Projects* the card dashboard (the app remembers your choice). Images can sit **left or right with text flowing beside them** (in lists they go to the right), with a button to continue below the image. Ctrl+C now copies **text only**; right-click → **Copy with images** puts text, images and the image files on the clipboard (Claude Desktop, WhatsApp, e-mail, Word). Narrow windows: the search box shrinks, minimum window size 760×520. The project icon in the title bar no longer has a coloured background.

**0.4.2** — notes sent from the **Brauzer** browser (phone or PC) land in a "Brauzer" note: the newest goes to the first tab, text keeps its images, the note gets the Brauzer icon.
**0.4.1** — receive notes from Brauzer (inbox folder).

**0.4.0** — import `.txt` / `.md` (drag & drop or *Import*), resizable tables, Ctrl+D / Ctrl+Shift+↑↓ for lines, search ✕ and Esc to stop highlighting, copying keeps list numbering, in-app "new version available" notice. Fixed mixed-up Latvian texts in the Backups and About dialogs.

**0.3.2** — Back / mouse Back button returns home, About dialog.
**0.3.1** — automatic backups, install to `Program Files\JKapps\Note+`, data in `%LOCALAPPDATA%\JKapps\Note+`.

## Features

**Home screen**
- Each project/note is a card: logo, title in the card's accent color, tab count, creation time and a short preview of the last active tab
- **Categories** (e.g. Work / Personal) shown as labelled divider lines; drag a card to move it between categories
- Four views like Windows folders: list, small, medium, large cards (buttons or **Ctrl + mouse wheel**)
- Search across all notes, sort by last change / title / creation date
- A green copy icon shows when something was last copied from a note (hover for the time)
- Orange dot = changes not yet written to disk

**Editor**
- Tabs per note (rename by double-click, drag to reorder)
- Line numbers and current-line highlight, Notepad++ style
- **Ctrl+B / I / U**, strikethrough, text color, highlight color, headings
- Markdown-like shortcuts at the start of a line: `- ` bullets, `1. ` numbered, `a. ` lettered, `[] ` checklist, ` ``` ` code block, `$$ ` command block
- Code and command blocks in monospace font with a **copy button**
- Every text block (separated by an empty line or a code block) gets a copy button on hover
- **Copied text stays marked** with a faint green background (hover shows when) and the tab gets a copy icon, so you don't copy the same thing twice
- Images: Ctrl+V puts them in a side strip as thumbnails tied to their line or list item (numbered), hover shows ✕ and outlines the row, click opens a large preview; older inline images still work and can be moved to the strip
- Text flows around images: on an empty line the image goes left, in a list item right; right-click an image to change it; the ↵ button on the image continues below it (a new list item in lists)
- **Notes ⇄ Projects** switch: a simple tabbed notepad or the project card dashboard; the choice is remembered
- **Tables**: insert from the toolbar grid; drag a cell's right / bottom border to change a column width / row height, drag the last cell's corner to resize the whole table; right-click for rows, columns, fit to page and delete; Tab moves between cells
- **Ctrl+D** duplicates the line, **Ctrl+Shift+↑/↓** moves it (also list items, table rows and lines in code blocks)
- Copying keeps list **numbering** (`1.`, `a.`, `[x]`) in plain text, so it survives pasting into chats and messengers
- Ctrl+C copies text only (images stay when you paste back into Note+); right-click → **Copy with images** for other apps
- Find in tab (Ctrl+F), zoom text (Ctrl + mouse wheel, Ctrl+0 to reset), light/dark theme
- Autosave (no "Save" needed); deleted notes go to a `_trash` folder
- **Import** `.txt` / `.md` files: drop them on the window or use *Import* (home screen → new notes, inside a note → new tabs); Markdown headings, lists, tables and code blocks are converted, ANSI (Windows-1257) text is detected
- Search box: **✕** clears it, **Esc** keeps the text but stops highlighting (Enter resumes)
- Checks GitHub for a new version (15 s after start, then every 12 h; can be turned off in *About*) and offers to download and install it
- **Export** a whole note or a single tab to **Markdown (.md)** or **plain text (.txt)** — images are saved to a `<name>_images` folder next to the file (folder name follows the UI language)

**Phone app & sync (Android)**
- The same editor on the phone with a compact top bar: Notes / For PC switch, search, QR sync, menu (theme, language, export, about)
- Sync over Wi-Fi with a QR code or a typed code, confirmed by picking the matching number
- Choose the direction each time: both ways, phone → PC, PC → phone
- First sync: tick which PC projects to copy, with content or as empty projects to fill on the phone
- Sent text stays marked on the phone, imported text on the PC (clear marks from the tab menu)

**Window**
- Frameless window with its own title bar: drag anywhere empty, double-click to maximize

## Data location

The installer puts the app in `C:\Program Files\JKapps\Note+` (it asks for admin rights once).

`%LOCALAPPDATA%\JKapps\Note+\notebooks\<id>.json` — one JSON file per note.
`%LOCALAPPDATA%\JKapps\Note+\meta.json` — categories and UI settings (theme, view, language, zoom).

### Backups

Note+ keeps automatic backups in **`Documents\Note+\backups`**, outside the app data folder. They survive an uninstall, even with *"Delete the application data"* ticked.

- A backup is written on start, every 20 minutes and on close, but only when something changed.
- Empty states are never backed up, and the last 30 backups are kept.
- The **Backups** button on the home screen backs up now, opens the folder or restores a backup. Your current notes are backed up before a restore.
- If the app starts with no notes but a backup exists, it offers to restore it.

## Download

Get the Windows installer from [Releases](../../releases). The build is not code-signed, so Windows SmartScreen may show an "unknown publisher" warning (More info → Run anyway).

## Build from source

Requirements: [Node.js](https://nodejs.org) LTS, [pnpm](https://pnpm.io), [Rust](https://rustup.rs) (stable, MSVC) and the [Tauri prerequisites](https://tauri.app/start/prerequisites/) for Windows.

```powershell
pnpm install
pnpm dev      # run in development mode
pnpm build    # release .exe + NSIS installer in src-tauri/target/release
```

The UI lives in `src/` (no bundler): `app.js` (screens, tabs, toolbar, export), `editor.js` (editor), `export.js` (HTML → Markdown/text), `storage.js` (persistence). The Rust side (`src-tauri/src/lib.rs`) only reads/writes files and shows the save dialog.

You can also open `src/index.html` through any static web server to try the UI in a browser — data is then kept in `localStorage`.

## Releasing

Push a tag like `v0.2.0` — the GitHub Actions workflow builds the Windows installer and attaches it to a draft release.

## Ideas / roadmap

- Tags/folders and pinned notes
- Sync through a user-chosen folder (OneDrive, Dropbox…)
- Links between notes
- Global hotkey for a quick note
- Theme and color customization

Contributions and ideas are welcome — open an issue.

## License

[MIT](LICENSE)
