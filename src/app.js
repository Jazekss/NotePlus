/* Note+ – augšējā josla, sākuma ekrāns (kategorijas + kartiņas), piezīmes skats, cilnes, rīkjosla, eksports */
(() => {
  const $ = id => document.getElementById(id);
  const CARD_COLORS = ['#664496', '#1c7ed6', '#0c8599', '#2f9e44', '#e8590c', '#d63a4a', '#c2255c', '#5f3dc4', '#495057', '#9c6b30'];
  const FORE = ['#d63a4a', '#e8590c', '#d9a400', '#2f9e44', '#0c8599', '#1c7ed6', '#7048e8', '#c2255c', '#9c6b30', '#868e96', '#5c940d', '#1864ab'];
  const BACK = ['rgba(255,212,0,.45)', 'rgba(255,146,43,.4)', 'rgba(255,99,99,.35)', 'rgba(64,192,87,.35)', 'rgba(32,201,151,.32)', 'rgba(77,171,247,.35)',
    'rgba(151,117,250,.35)', 'rgba(240,101,149,.35)', 'rgba(134,142,150,.3)', 'rgba(250,176,5,.6)', 'rgba(116,192,252,.55)', 'rgba(140,233,154,.55)'];
  const VIEWS = ['list', 'small', 'medium', 'large'];
  const ICON = {
    sync: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="11" height="8" rx="1.5"/><path d="M5 17h5M7.5 13v4"/><rect x="16" y="7" width="6" height="12" rx="1.5"/><path d="M18.5 16.5h1"/></svg>',
    qr: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>',
    imgL: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="8" height="8" rx="1"/><path d="M14 6h7M14 10h7M3 17h18M3 21h12"/></svg>',
    imgR: '<svg viewBox="0 0 24 24"><rect x="13" y="5" width="8" height="8" rx="1"/><path d="M3 6h7M3 10h7M3 17h18M3 21h12"/></svg>',
    paste: '<svg viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6"/></svg>',
    selAll: '<svg viewBox="0 0 24 24"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 9h6v6H9z"/></svg>',
    cut: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    img: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    open: '<svg viewBox="0 0 24 24"><path d="M14 3h7v7M10 14 21 3M21 14v7H3V3h7"/></svg>',
    dots: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6" class="fill"/><circle cx="12" cy="12" r="1.6" class="fill"/><circle cx="19" cy="12" r="1.6" class="fill"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    folder: '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    tabs: '<svg viewBox="0 0 24 24"><path d="M3 20V9a2 2 0 0 1 2-2h4l2-3h8a2 2 0 0 1 2 2v14"/><path d="M3 20h18"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    md: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 15V9l2.5 3L11 9v6M15 9v6M13 13l2 2 2-2"/></svg>',
    txt: '<svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="m18 15-6-6-6 6"/></svg>',
    save: '<svg viewBox="0 0 24 24"><path d="M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M7 3v5h8V3M7 21v-7h10v7"/></svg>',
    importF: '<svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 11v6M9 14l3 3 3-3"/></svg>',
    table: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/></svg>',
    colL: '<svg viewBox="0 0 24 24"><rect x="10" y="4" width="11" height="16" rx="2"/><path d="M6 9v6M3 12h6"/></svg>',
    colR: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="11" height="16" rx="2"/><path d="M18 9v6M15 12h6"/></svg>',
    width: '<svg viewBox="0 0 24 24"><path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/></svg>',
    height: '<svg viewBox="0 0 24 24"><path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/></svg>',
    restoreFile: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    eraser: '<svg viewBox="0 0 24 24"><path d="m7 21-4-4L14 6l7 7-8 8z"/><path d="M22 21H7"/></svg>',
    max: '<svg viewBox="0 0 12 12"><rect x="2" y="2" width="8" height="8" rx="1"/></svg>',
    restore: '<svg viewBox="0 0 12 12"><rect x="2" y="4" width="6" height="6" rx="1"/><path d="M4 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H8"/></svg>'
  };

  let notebooks = [];
  let meta = { categories: [] };
  let current = null;          // atvērtā piezīme
  let editors = new Map();     // tabId -> editor
  let saveTimer = 0;
  let savedRange = null;
  let lastFore = FORE[0], lastBack = BACK[0];

  /* ================= iestatījumi ================= */
  /* Iestatījumi glabājas gan localStorage (ātrai startēšanai), gan meta.json → prefs
   * (lai tie nonāk rezerves kopijās un nepazūd kopā ar WebView datiem). */
  const PREF_KEYS = ['theme', 'font', 'zoom', 'view', 'sort', 'lang', 'updAuto', 'updSeen', 'appMode'];
  let metaReady = false, prefTimer = 0;
  const pref = {
    get(k, d) { try { return localStorage.getItem('np_' + k) ?? d; } catch (e) { return d; } },
    set(k, v) {
      try { localStorage.setItem('np_' + k, v); } catch (e) { }
      if (!metaReady) return;   // līdz meta ielādei neko nepārrakstām
      meta.prefs = meta.prefs || {};
      if (meta.prefs[k] === String(v)) return;
      meta.prefs[k] = String(v);
      clearTimeout(prefTimer);
      prefTimer = setTimeout(saveMeta, 400);
    }
  };
  /** Pēc meta ielādes: iestatījumi no faila → localStorage un pārzīmēšana */
  function syncPrefs() {
    if (meta.prefs && typeof meta.prefs === 'object') {
      for (const k of PREF_KEYS) {
        const v = meta.prefs[k];
        if (typeof v === 'string') { try { localStorage.setItem('np_' + k, v); } catch (e) { } }
      }
      if (meta.prefs.lang && meta.prefs.lang !== I18n.lang) I18n.setLang(meta.prefs.lang);
      applyTheme();
      applyFont();
      zoom = Math.min(2.5, Math.max(0.6, parseFloat(pref.get('zoom', '1')) || 1));
      applyZoom(false);
      view = VIEWS.includes(pref.get('view', 'medium')) ? pref.get('view', 'medium') : 'medium';
      applyView();
      $('sortSel').value = pref.get('sort', 'updated');
      applyLang();
      appMode = pref.get('appMode', 'projects') === 'notes' ? 'notes' : 'projects';
      paintModeSwitch();
    } else {
      // Pirmā reize: esošos iestatījumus ierakstām failā
      meta.prefs = {};
      for (const k of PREF_KEYS) {
        let v = null;
        try { v = localStorage.getItem('np_' + k); } catch (e) { }
        if (v !== null) meta.prefs[k] = v;
      }
      saveMeta();
    }
  }
  function applyTheme() {
    document.documentElement.dataset.theme = pref.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    // telefonā: pulkstenis un ikonas statusa joslā seko Note+ tēmai, nevis sistēmas tēmai
    const A = window.NotePlusAndroid;
    if (A && A.setTheme) A.setTheme(document.documentElement.dataset.theme === 'dark', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim());
  }
  function applyFont() {
    document.documentElement.dataset.font = pref.get('font', 'ui');
    $('fontBtn').classList.toggle('on', pref.get('font', 'ui') === 'mono');
  }
  let zoom = Math.min(2.5, Math.max(0.6, parseFloat(pref.get('zoom', '1')) || 1));
  function applyZoom(show) {
    zoom = Math.round(Math.min(2.5, Math.max(0.6, zoom)) * 10) / 10;
    document.documentElement.style.setProperty('--zoom', zoom);
    if ($('zoomLbl')) $('zoomLbl').textContent = zoom === 1 ? '' : Math.round(zoom * 100) + '%';
    if ($('mZoomVal')) $('mZoomVal').textContent = Math.round(zoom * 100) + '%';
    pref.set('zoom', zoom);
    editors.forEach(e => e.refresh());
    if (show) toast(t('zoomToast', Math.round(zoom * 100)));
  }
  let view = VIEWS.includes(pref.get('view', 'medium')) ? pref.get('view', 'medium') : 'medium';
  function applyView() {
    $('cards').className = 'cards v-' + view;
    document.querySelectorAll('#viewSeg button').forEach(b => b.classList.toggle('on', b.dataset.v === view));
    pref.set('view', view);
  }
  function applyLang() {
    I18n.apply();
    document.body.dataset.drop = t('dropFiles');
    $('langBtn').textContent = I18n.lang.toUpperCase();
    $('search').placeholder = t(current ? 'searchTab' : 'searchHome');
    buildPalette('forePal', FORE, 'fore');
    buildPalette('backPal', BACK, 'back');
    document.querySelectorAll('.cb-copy').forEach(b => { b.title = t('copy'); });
    document.querySelectorAll('.tb-copy').forEach(b => { b.title = t('copyBlock'); });
    if (current) { renderNbHead(); paintUnsaved(); if (Editor.active) showStats(lastStatsFor(Editor.active)); }
    else renderHome();
  }
  applyTheme();
  applyFont();
  applyZoom(false);
  applyView();
  $('themeBtn').onclick = () => {
    pref.set('theme', document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    applyTheme();
  };
  /* --- Par programmu --- */
  const LINKS = { repo: 'https://github.com/Jazekss/NotePlus', profile: 'https://github.com/Jazekss', issues: 'https://github.com/Jazekss/NotePlus/issues', site: 'https://jkdizains.lv', apps: 'https://jkdizains.lv/apps/' };
  async function appVersion() {
    try { return await window.__TAURI__.app.getVersion(); } catch (e) { return '—'; }
  }
  function openUrl(url) {
    if (Store.isTauri) window.__TAURI__.core.invoke('open_url', { url }).catch(e => toast(String(e)));
    else window.open(url, '_blank', 'noopener');
  }
  $('aboutBtn').onclick = async () => {
    const v = await appVersion();
    const p = modal({
      title: t('about'),
      cancel: false,
      body: `<div class="about">
        <img src="logo.svg" alt="" class="about-logo">
        <div class="about-name">Note+ <span>v${esc(v)}</span></div>
        <p class="about-desc">${t('aboutDesc')}</p>
        <dl class="about-list">
          <dt>${t('author')}</dt><dd>Jazekss · JKapps</dd>
          <dt>${t('website')}</dt><dd><a href="#" data-url="site" class="ab-link"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>JKdizains</a></dd>
          <dt>GitHub</dt><dd><a href="#" data-url="profile" class="ab-link"><svg viewBox="0 0 24 24"><path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.4 5.8 2.7 5.8 2.7a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>Jazekss</a></dd>
          <dt>${t('sourceCode')}</dt><dd><a href="#" data-url="repo">github.com/Jazekss/NotePlus</a></dd>
          <dt>${t('feedback')}</dt><dd><a href="#" data-url="issues">${t('reportIssue')}</a></dd>
          <dt>${t('license')}</dt><dd>MIT · © 2026 Jazekss</dd>
        </dl>
        <div class="about-upd">
          <label><input type="checkbox" id="updAutoChk" ${pref.get('updAuto', '1') !== '0' ? 'checked' : ''}> ${t('updAuto')}</label>
          <button class="btn" id="updNowBtn">${t('updCheckNow')}</button>
        </div>
        <p class="about-small">Tauri 2 · Rust · HTML/CSS/JS</p>
      </div>`
    });
    $('updAutoChk').onchange = e => pref.set('updAuto', e.target.checked ? '1' : '0');
    $('updNowBtn').onclick = () => { $('modalOk').click(); setTimeout(() => checkUpdate(true), 50); };
    $('modalBody').querySelectorAll('a[data-url]').forEach(a => {
      a.onclick = e => { e.preventDefault(); openUrl(LINKS[a.dataset.url]); };
    });
    await p;
  };
  $('viewSeg').onclick = e => {
    const b = e.target.closest('button');
    if (b) { view = b.dataset.v; applyView(); }
  };
  $('langBtn').onclick = () => {
    const r = $('langBtn').getBoundingClientRect();
    menu(r.left - 60, r.bottom + 4, Object.entries(I18n.LANGS).map(([code, l]) => ({
      label: `<b class="lang-code${code === I18n.lang ? ' on' : ''}">${code.toUpperCase()}</b>${l.name}`,
      action: () => { I18n.setLang(code); pref.set('lang', code); applyLang(); }
    })));
  };

  /* ================= loga pogas (logs bez rāmja) ================= */
  const win = Store.win;
  async function syncMaxIcon() {
    if (!win) return;
    try { $('wMax').innerHTML = (await win.isMaximized()) ? ICON.restore : ICON.max; } catch (e) { }
  }
  $('wMin').onclick = () => win && win.minimize();
  $('wMax').onclick = () => win && win.toggleMaximize();
  $('wClose').onclick = async () => {
    try { await flushSave(); } catch (e) { }
    try { await Store.backup.now(false); } catch (e) { }
    // “Aizverot”: instalē klusi un vairs nepalaiž; ja lietotājs UAC atsaka, vienkārši aizveram
    if (updOnClose && updReady) { try { await window.__TAURI__.core.invoke('update_install', { restart: false }); return; } catch (e) { } }
    if (win) win.close(); else window.close();
  };
  if (win) { win.onResized(syncMaxIcon); syncMaxIcon(); }

  /* ================= palīgi ================= */
  function toast(msg, act) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.toggle('act', !!act);
    if (act) {
      const b = document.createElement('button');
      b.textContent = act.label;
      b.onmousedown = e => e.preventDefault();
      b.onclick = () => { el.classList.remove('show', 'act'); act.fn(); };
      el.appendChild(b);
    }
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show', 'act'), act ? 6000 : 2200);
  }
  const esc = s => Editor.esc(String(s ?? ''));
  function plainText(html, limit = 400) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html || '';
    tpl.content.querySelectorAll('.cblock-head, .cb-copy, .hover-ring, img').forEach(x => x.remove());
    tpl.content.querySelectorAll('br').forEach(b => b.replaceWith(String.fromCharCode(10)));
    const parts = [];
    const walk = el => {
      for (const ch of el.childNodes) {
        if (ch.nodeType === 1 && ch.matches('div,p,h1,h2,h3,li,pre,ul,ol,.cblock')) {
          if (ch.matches('ul,ol,.cblock')) walk(ch);
          else { const s = ch.textContent.trim(); if (s) parts.push((ch.tagName === 'LI' ? '• ' : '') + s); }
        } else if (ch.textContent.trim()) parts.push(ch.textContent.trim());
        if (parts.join('\n').length > limit) return;
      }
    };
    walk(tpl.content);
    return parts.join('\n').slice(0, limit);
  }
  /** Īss fragments no pēdējās aktīvās cilnes (ja tukša – no pirmās ar tekstu) */
  function nbSnippet(nb) {
    const act = nb.tabs.find(x => x.id === nb.activeTab);
    const s = act && plainText(act.html);
    if (s) return s;
    for (const tb of nb.tabs) { const x = plainText(tb.html); if (x) return x; }
    return '';
  }
  function logoHTML(nb, cls) {
    if (nb.logo) return `<div class="${cls} has-img"><img src="${nb.logo}" alt=""></div>`;
    const letter = esc((nb.title || '?').trim().charAt(0).toUpperCase() || '?');
    return `<div class="${cls}">${letter}</div>`;
  }
  function readLogo(file) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => {
        if (file.type === 'image/svg+xml') return res(fr.result);
        const img = new Image();
        img.onload = () => {
          const S = 200, c = document.createElement('canvas');
          const k = Math.min(1, S / Math.max(img.width, img.height));
          c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          res(c.toDataURL('image/png'));
        };
        img.onerror = rej;
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }
  function pickFile(input) {
    return new Promise(res => {
      input.value = '';
      input.onchange = () => res(input.files[0] || null);
      input.click();
    });
  }
  function pickFiles(input) {
    return new Promise(res => {
      input.value = '';
      input.onchange = () => res([...input.files]);
      input.click();
    });
  }
  const safeName = s => (s || 'note').replace(/[\\/:*?"<>|]+/g, '_').trim().slice(0, 80) || 'note';

  /* ================= modālis ================= */
  function modal({ title, body = '', input = null, ok = t('ok'), danger = false, cancel = true, alt = null, safe = false }) {
    return new Promise(res => {
      $('modalTitle').textContent = title;
      $('modalBody').innerHTML = body;
      let inp = null;
      if (input !== null) {
        inp = document.createElement('input');
        inp.type = 'text';
        inp.value = input;
        $('modalBody').appendChild(inp);
      }
      const okB = $('modalOk'), cB = $('modalCancel');
      okB.textContent = ok;
      cB.textContent = t('cancel');
      okB.className = 'btn ' + (danger ? 'danger' : 'primary');
      cB.style.display = cancel ? '' : 'none';
      // trešā poga: atbilde 'alt'; safe – fokuss uz “Atcelt”, lai nejaušs Enter neko nepārraksta
      const aB = $('modalAlt');
      aB.textContent = alt || '';
      aB.classList.toggle('hidden', !alt);
      $('modal').classList.remove('hidden');
      setTimeout(() => (inp ? (inp.focus(), inp.select()) : (safe ? cB : okB).focus()), 20);
      const done = v => {
        $('modal').classList.add('hidden');
        okB.onclick = cB.onclick = aB.onclick = null;
        document.removeEventListener('keydown', key, true);
        res(v);
      };
      const key = e => {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); done(null); }
        if (e.key === 'Enter' && (alt || safe)) { e.stopPropagation(); return; }   // nospiež fokusēto pogu
        if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); done(inp ? inp.value.trim() : true); }
      };
      document.addEventListener('keydown', key, true);
      okB.onclick = () => done(inp ? inp.value.trim() : true);
      cB.onclick = () => done(null);
      aB.onclick = () => done('alt');
    });
  }

  /* ================= konteksta izvēlne ================= */
  const ctx = $('ctxMenu');
  function menu(x, y, items) {
    ctx.innerHTML = '';
    items.forEach(it => {
      if (!it) return;
      if (it === '-') { ctx.appendChild(document.createElement('hr')); return; }
      if (it.title) { const d = document.createElement('div'); d.className = 'ctx-label'; d.textContent = it.title; ctx.appendChild(d); return; }
      if (it.colors) {
        const row = document.createElement('div');
        row.className = 'colors';
        it.colors.forEach(c => {
          const b = document.createElement('button');
          b.style.background = c;
          if (c === it.current) b.className = 'on';
          b.onclick = () => { hideMenu(); it.pick(c); };
          row.appendChild(b);
        });
        ctx.appendChild(row);
        return;
      }
      const b = document.createElement('button');
      b.innerHTML = (it.icon || '') + `<span>${it.label}</span>`;
      if (it.danger) b.className = 'danger';
      b.onclick = () => { hideMenu(); it.action(); };
      ctx.appendChild(b);
    });
    ctx.classList.remove('hidden');
    const r = ctx.getBoundingClientRect();
    ctx.style.left = Math.max(4, Math.min(x, innerWidth - r.width - 8)) + 'px';
    ctx.style.top = Math.max(4, Math.min(y, innerHeight - r.height - 8)) + 'px';
  }
  function hideMenu() { ctx.classList.add('hidden'); }
  document.addEventListener('mousedown', e => {
    if (!ctx.contains(e.target)) hideMenu();
    if (!e.target.closest('.dd')) document.querySelectorAll('.dd.open').forEach(d => d.classList.remove('open'));
  });

  /* ================= SĀKUMA EKRĀNS ================= */
  async function loadAll() {
    try { notebooks = await Store.list(); }
    catch (e) { notebooks = []; toast(t('loadFailed', e)); }
    meta = await Store.loadMeta();
    if (!Array.isArray(meta.categories)) meta.categories = [];
    // 0.6.0 sinhronizācija telefonā ielika kategoriju sarakstā tikai ID tekstu – tādi ieraksti tiek izmesti
    meta.categories = meta.categories.filter(c => c && typeof c === 'object' && c.id);
    notebooks.forEach(nb => { if (!nb.tabs || !nb.tabs.length) nb.tabs = [{ id: uid(), title: t('defaultTab'), html: '' }]; });
    metaReady = true;
    syncPrefs();
    renderHome();
  }

  /* ================= rezerves kopijas ================= */
  const fmtStamp = s => {
    const m = /^(\d{4})-(\d\d)-(\d\d)_(\d\d)-(\d\d)/.exec(s || '');
    return m ? I18n.full(new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]).getTime()) : s;
  };
  async function autoBackup() {
    try { await Store.backup.now(false); } catch (e) { console.warn('backup', e); }
  }
  async function restoreFrom(b) {
    const ok = await modal({
      title: t('restoreQ'),
      body: `<p>${t('restoreBody', esc(fmtStamp(b.stamp)), t('notes', b.count))}</p>`,
      ok: t('restore'), danger: true
    });
    if (!ok) return;
    try {
      if (current) await closeNotebook(true);
      await flushSave();
      const n = await Store.backup.restore(b.name);
      metaReady = false;
      await loadAll();
      if (appMode === 'notes') setAppMode('notes', true);
      toast(t('restored', t('notes', n)));
    } catch (e) { toast(t('restoreFailed', e)); }
  }
  async function backupMenu(x, y) {
    let list = [];
    try { list = await Store.backup.list(); } catch (e) { toast(String(e)); }
    menu(x, y, [
      { label: t('backupNow'), icon: ICON.save || ICON.copy, action: async () => {
        try {
          const name = await Store.backup.now(true);
          toast(name ? t('backupDone') : t('backupEmpty'));
        } catch (e) { toast(t('saveFailed', e)); }
      } },
      { label: t('backupFolder'), icon: ICON.folder, action: async () => {
        const dir = await Store.backup.openDir();
        if (dir) toast(dir);
      } },
      ...(list.length ? ['-'] : []),
      ...list.slice(0, 12).map(b => ({
        label: `${esc(fmtStamp(b.stamp))} · ${t('notes', b.count)}`,
        icon: ICON.restoreFile,
        action: () => restoreFrom(b)
      }))
    ]);
  }
  /** Ja piezīmju nav, bet ir rezerves kopija – piedāvājam atjaunot */
  async function offerRestoreIfEmpty() {
    if (notebooks.length || !Store.isTauri) return;
    let list = [];
    try { list = await Store.backup.list(); } catch (e) { return; }
    const b = list.find(x => x.count > 0);
    if (!b) return;
    const ok = await modal({
      title: t('emptyFoundBackup'),
      body: `<p>${t('emptyFoundBackupBody', esc(fmtStamp(b.stamp)), t('notes', b.count))}</p>`,
      ok: t('restore')
    });
    if (!ok) return;
    try {
      const n = await Store.backup.restore(b.name);
      metaReady = false;
      await loadAll();
      if (appMode === 'notes') setAppMode('notes', true);
      toast(t('restored', t('notes', n)));
    } catch (e) { toast(t('restoreFailed', e)); }
  }
  function saveMeta() { Store.saveMeta(meta).catch(e => toast(t('saveFailed', e))); }
  /** Pievieno trūkstošās kategorijas (no sinhronizācijas) – vienmēr objekti {id, name} */
  function mergeCats(cats) {
    (cats || []).forEach(c => {
      if (!c || typeof c !== 'object' || !c.id) return;
      const mine = meta.categories.find(x => x.id === c.id);
      if (!mine) meta.categories.push({ id: c.id, name: c.name || '' });
    });
  }
  const catOf = nb => (nb.category && meta.categories.some(c => c.id === nb.category)) ? nb.category : null;

  let dragNb = null, dragCat = null;
  /** Kategorijas pārvilkšana: kur ievietot (pirms/pēc sekcijas) */
  function catDropPos(sec, e) {
    if (!sec.dataset.cat) return 'after';            // nešķirotie vienmēr augšā
    const r = sec.getBoundingClientRect();
    return e.clientY < r.top + r.height / 2 ? 'before' : 'after';
  }
  function clearCatDrop() { document.querySelectorAll('.cat.drop-before, .cat.drop-after, .cat.cat-dragging, .ghost-cat.drop-before').forEach(x => x.classList.remove('drop-before', 'drop-after', 'cat-dragging')); }
  function dropCat(targetId, pos) {
    const cat = dragCat;
    dragCat = null;
    clearCatDrop();
    if (!cat) return;
    const list = meta.categories.filter(c => c !== cat);
    let at = targetId === undefined ? list.length : !targetId ? 0 : list.findIndex(c => c.id === targetId) + (pos === 'after' ? 1 : 0);
    if (at < 0) at = list.length;
    list.splice(at, 0, cat);
    if (list.every((c, i) => c === meta.categories[i])) return;
    meta.categories = list;
    saveMeta();
    renderHome();
  }
  function renderHome() {
    const q = current ? '' : activeQuery().trim().toLowerCase();
    const sort = $('sortSel').value;
    let list = notebooks.filter(nb => !isNotesNb(nb));
    if (q) {
      list = list.filter(nb => (nb.title || '').toLowerCase().includes(q) ||
        nb.tabs.some(tb => (tb.title || '').toLowerCase().includes(q) || plainText(tb.html, 1e6).toLowerCase().includes(q)));
    }
    list.sort((a, b) => sort === 'title' ? (a.title || '').localeCompare(b.title || '', I18n.lang)
      : sort === 'created' ? (b.created || 0) - (a.created || 0)
        : (b.updated || 0) - (a.updated || 0));

    const box = $('cards');
    const scroll = box.scrollTop;
    box.innerHTML = '';
    const sections = [{ id: null, name: '' }, ...meta.categories];
    sections.forEach((cat, i) => {
      const items = list.filter(nb => catOf(nb) === cat.id);
      if (q && !items.length) return;
      const sec = document.createElement('section');
      sec.className = 'cat';
      sec.dataset.cat = cat.id || '';
      if (cat.id) {
        const head = document.createElement('div');
        head.className = 'cat-head';
        head.innerHTML = `<span class="cat-line"></span><button class="cat-name">${esc(cat.name)}<small>${items.length}</small></button><span class="cat-line"></span>`;
        const nameBtn = head.querySelector('.cat-name');
        nameBtn.onclick = () => { const r = nameBtn.getBoundingClientRect(); catMenu(cat, r.left, r.bottom + 4); };
        head.oncontextmenu = e => { e.preventDefault(); catMenu(cat, e.clientX, e.clientY); };
        // visu kategoriju var pārvilkt aiz nosaukuma augšup / lejup
        head.draggable = !q;
        head.ondragstart = e => { dragCat = cat; dragNb = null; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', 'cat:' + cat.id); sec.classList.add('cat-dragging'); };
        head.ondragend = () => { dragCat = null; clearCatDrop(); };
        sec.appendChild(head);
      }
      const grid = document.createElement('div');
      grid.className = 'grid';
      if (!cat.id && !q) {
        const add = document.createElement('div');
        add.className = 'card new';
        add.innerHTML = `<div class="plus">${ICON.plus}</div><div>${t('newNoteCard')}</div>`;
        add.onclick = () => newNotebook(null);
        grid.appendChild(add);
      }
      items.forEach(nb => grid.appendChild(cardEl(nb)));
      if (cat.id && !items.length) grid.innerHTML = `<div class="drop-hint">${t('dropHere')}</div>`;
      sec.appendChild(grid);
      // pārvilkšana uz kategoriju
      sec.ondragover = e => {
        if (dragCat) {
          e.preventDefault();
          const pos = catDropPos(sec, e);
          if (!sec.classList.contains('drop-' + pos)) { clearCatDrop(); sec.classList.add('drop-' + pos); }
          return;
        }
        if (dragNb) { e.preventDefault(); sec.classList.add('drop'); }
      };
      sec.ondragleave = e => { if (!sec.contains(e.relatedTarget)) sec.classList.remove('drop', 'drop-before', 'drop-after'); };
      sec.ondrop = e => {
        e.preventDefault();
        if (dragCat) { dropCat(cat.id, catDropPos(sec, e)); return; }
        sec.classList.remove('drop');
        if (!dragNb) return;
        const nb = dragNb;
        dragNb = null;
        if (catOf(nb) === cat.id) return;
        nb.category = cat.id;
        persist(nb);
        renderHome();
      };
      box.appendChild(sec);
    });
    if (q && !list.length) box.innerHTML = `<div class="empty-state">${t('noResults', esc(q))}</div>`;
    if (!q) {
      // josla pašā apakšā – jauna kategorija (arī vieta, kur nomest kategoriju, lai tā būtu pēdējā)
      const g = document.createElement('button');
      g.className = 'ghost-cat';
      g.title = t('addCategoryTitle');
      g.innerHTML = `<span class="cat-line"></span><span class="gc-name">${ICON.plus || '+'} ${esc(t('addCategory'))}</span><span class="cat-line"></span>`;
      g.onclick = addCategory;
      g.ondragover = e => { if (dragCat) { e.preventDefault(); if (!g.classList.contains('drop-before')) { clearCatDrop(); g.classList.add('drop-before'); } } };
      g.ondragleave = () => g.classList.remove('drop-before');
      g.ondrop = e => { e.preventDefault(); if (dragCat) dropCat(undefined, 'end'); };
      box.appendChild(g);
    }
    box.scrollTop = scroll;
    $('countLbl').textContent = t('notes', notebooks.filter(nb => !isNotesNb(nb)).length);
  }

  function cardEl(nb) {
    const el = document.createElement('div');
    el.className = 'card' + (nb.pcDeleted ? ' pc-del' : '');
    if (nb.pcDeleted) el.title = t('syncPcDeleted');
    el.draggable = true;
    el.style.setProperty('--c', nb.color || CARD_COLORS[0]);
    const prev = nbSnippet(nb);
    const n = nb.tabs.length;
    const tabNames = esc(nb.tabs.map(x => x.title).join(', '));
    const created = nb.created || nb.updated;
    const copiedTip = nb.lastCopied ? esc(t('copiedAgo', I18n.ago(nb.lastCopied))) : '';
    el.innerHTML = `
      <div class="card-head">
        ${logoHTML(nb, 'card-logo')}
        <div class="card-hd">
          <div class="card-title" title="${esc(nb.title)}">${esc(nb.title || t('untitled'))}</div>
          <div class="card-meta">
            <span class="m-tabs" title="${esc(t('tabs', n))}: ${tabNames}">${ICON.tabs}${n}</span>
            <span class="m-created" title="${esc(t('created', I18n.full(created)))}">${ICON.clock}${esc(I18n.short(created))}</span>
            ${nb.lastCopied ? `<span class="m-copied" title="${copiedTip}">${ICON.copy}</span>` : ''}
          </div>
        </div>
      </div>
      <div class="card-preview ${prev ? '' : 'empty'}">${prev ? esc(prev) : esc(t('emptyNote'))}</div>
      <div class="card-side">
        ${nb.lastCopied ? `<span class="s-copied" title="${copiedTip}">${ICON.copy}${esc(I18n.ago(nb.lastCopied))}</span>` : ''}
        <span class="s-created" title="${esc(t('created', I18n.full(created)))}">${esc(I18n.short(created))}</span>
      </div>
      <button class="icon-btn card-menu" title="${esc(t('actions'))}">${ICON.dots}</button>
      ${nb._unsaved ? `<span class="dot" title="${esc(t('unsaved'))}"></span>` : ''}`;
    el.onclick = e => {
      const mb = e.target.closest('.card-menu');
      if (mb) { const r = mb.getBoundingClientRect(); cardMenu(nb, r.left, r.bottom + 4); return; }
      openNotebook(nb);
    };
    el.oncontextmenu = e => { e.preventDefault(); cardMenu(nb, e.clientX, e.clientY); };
    el.ondragstart = e => { dragNb = nb; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', nb.id); el.classList.add('dragging'); };
    el.ondragend = () => { dragNb = null; el.classList.remove('dragging'); document.querySelectorAll('.cat.drop').forEach(s => s.classList.remove('drop')); };
    return el;
  }

  function cardMenu(nb, x, y) {
    const cur = catOf(nb);
    const moves = meta.categories.length ? [
      '-', { title: t('moveTo') },
      ...[{ id: null, name: t('uncategorized') }, ...meta.categories].filter(c => c.id !== cur).map(c => ({
        label: esc(c.name), icon: ICON.arrow, action: () => { nb.category = c.id; persist(nb); renderHome(); }
      }))
    ] : [];
    menu(x, y, [
      { label: t('open'), icon: ICON.open, action: () => openNotebook(nb) },
      { label: t('rename'), icon: ICON.edit, action: () => renameNotebook(nb) },
      { label: t('changeLogo'), icon: ICON.img, action: () => changeLogo(nb) },
      nb.logo ? { label: t('removeLogo'), icon: ICON.x, action: () => { nb.logo = null; persist(nb); renderHome(); } } : null,
      { colors: CARD_COLORS, current: nb.color, pick: c => { nb.color = c; persist(nb); renderHome(); } },
      ...moves,
      '-',
      { label: t('exportMd'), icon: ICON.md, action: () => exportNote(nb, 'all', 'md') },
      { label: t('exportTxt'), icon: ICON.txt, action: () => exportNote(nb, 'all', 'txt') },
      { label: t('duplicate'), icon: ICON.copy, action: () => duplicateNotebook(nb) },
      { label: t('dataFolder'), icon: ICON.folder, action: async () => modal({ title: t('dataHere'), body: `<p style="user-select:all;word-break:break-all">${esc(await Store.dataDir())}</p>`, cancel: false }) },
      '-',
      { label: t('delete'), icon: ICON.trash, danger: true, action: () => deleteNotebook(nb) }
    ]);
  }

  /* --- kategorijas --- */
  async function addCategory() {
    const name = await modal({ title: t('addCategoryTitle'), body: `<p style="margin-bottom:10px">${t('categoryName')}</p>`, input: '', ok: t('create') });
    if (!name) return;
    meta.categories.push({ id: uid(), name });
    saveMeta();
    renderHome();
  }
  function catMenu(cat, x, y) {
    const i = meta.categories.indexOf(cat);
    menu(x, y, [
      { label: t('rename'), icon: ICON.edit, action: async () => {
        const name = await modal({ title: t('renameCategory'), input: cat.name, ok: t('save') });
        if (name) { cat.name = name; saveMeta(); renderHome(); }
      } },
      i > 0 ? { label: t('moveUp'), icon: ICON.up, action: () => { meta.categories.splice(i, 1); meta.categories.splice(i - 1, 0, cat); saveMeta(); renderHome(); } } : null,
      i < meta.categories.length - 1 ? { label: t('moveDown'), icon: ICON.down, action: () => { meta.categories.splice(i, 1); meta.categories.splice(i + 1, 0, cat); saveMeta(); renderHome(); } } : null,
      '-',
      { label: t('deleteCategory'), icon: ICON.trash, danger: true, action: async () => {
        const ok = await modal({ title: t('deleteCategoryQ'), body: `<p>${t('deleteCategoryBody', esc(cat.name))}</p>`, ok: t('delete'), danger: true });
        if (!ok) return;
        meta.categories = meta.categories.filter(c => c !== cat);
        notebooks.filter(nb => nb.category === cat.id).forEach(nb => { nb.category = null; persist(nb); });
        saveMeta();
        renderHome();
      } }
    ]);
  }
  $('addCatBtn').onclick = addCategory;
  $('backupBtn').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); backupMenu(r.left, r.bottom + 4); };
  $('backupBtn').style.display = Store.isTauri ? '' : 'none';

  async function newNotebook(category) {
    const title = await modal({ title: t('newNoteTitle'), body: `<p style="margin-bottom:10px">${t('newNotePrompt')}</p>`, input: '', ok: t('create') });
    if (!title) return;
    if (current) await closeNotebook(true);
    const nb = {
      id: uid(), title, color: CARD_COLORS[notebooks.length % CARD_COLORS.length], logo: null,
      created: Date.now(), updated: Date.now(), lastCopied: 0, category: category || null,
      tabs: [{ id: uid(), title: t('defaultTab'), html: '' }]
    };
    nb.activeTab = nb.tabs[0].id;
    notebooks.push(nb);
    await persist(nb);
    openNotebook(nb);
  }
  async function renameNotebook(nb) {
    const title = await modal({ title: t('renameNote'), input: nb.title, ok: t('save') });
    if (!title) return;
    nb.title = title;
    nb.updated = Date.now();
    await persist(nb);
    if (current === nb) renderNbHead(); else renderHome();
  }
  async function changeLogo(nb) {
    const f = await pickFile($('fileLogo'));
    if (!f) return;
    nb.logo = await readLogo(f);
    await persist(nb);
    if (current === nb) renderNbHead(); else renderHome();
  }
  async function duplicateNotebook(nb) {
    const copy = JSON.parse(JSON.stringify(cleanCopy(nb)));
    copy.id = uid();
    copy.title = nb.title + t('copySuffix');
    copy.created = copy.updated = Date.now();
    copy.tabs.forEach(tb => { tb.id = uid(); delete tb.file; });
    copy.activeTab = copy.tabs[0].id;
    notebooks.push(copy);
    await persist(copy);
    renderHome();
  }
  async function deleteNotebook(nb) {
    const ok = await modal({ title: t('deleteNote'), body: `<p>${t('deleteNoteBody', esc(nb.title))}</p>`, ok: t('delete'), danger: true });
    if (!ok) return;
    await Store.remove(nb.id);
    notebooks = notebooks.filter(n => n !== nb);
    SyncX.deleted(nb);
    saveMeta();
    renderHome();
  }
  function cleanCopy(nb) {
    const data = {};
    Object.keys(nb).forEach(k => { if (!k.startsWith('_')) data[k] = nb[k]; });
    data.tabs = nb.tabs.map(({ id, title, html, lastCopied, file }) => ({ id, title, html, lastCopied: lastCopied || 0, ...(file ? { file } : {}) }));
    return data;
  }
  async function persist(nb) {
    try { await Store.save(cleanCopy(nb)); }
    catch (e) { toast(t('saveFailed', e)); }
  }

  $('newNotebookBtn').onclick = () => newNotebook(null);
  $('sortSel').value = pref.get('sort', 'updated');
  $('sortSel').onchange = () => { pref.set('sort', $('sortSel').value); renderHome(); };

  /* ================= PIEZĪME ================= */
  function setMode(nb) {
    document.body.className = (nb ? 'mode-nb' : 'mode-home') + (appMode === 'notes' ? ' app-notes' : '');
    $('search').value = '';
    $('search').placeholder = t(nb ? 'searchTab' : 'searchHome');
    $('fCount').textContent = '';
    searchOff = false;
    clearFind();
    searchUI();
  }

  function openNotebook(nb) {
    current = nb;
    if (!nb.tabs.find(x => x.id === nb.activeTab)) nb.activeTab = nb.tabs[0].id;
    $('home').classList.add('hidden');
    $('notebook').classList.remove('hidden');
    setMode(nb);
    renderNbHead();
    switchTab(nb.activeTab);
  }

  async function closeNotebook(silent) {
    const nb = current;
    const p = flushSave();
    editors.forEach(ed => ed.destroy());
    editors.clear();
    $('editorWrap').innerHTML = '';
    current = null;
    $('notebook').classList.add('hidden');
    $('home').classList.remove('hidden');
    setMode(null);
    if (!silent) renderHome();
    await p;
    if (!silent && !current) renderHome();
    return nb;
  }
  $('backBtn').onclick = () => goBack();
  function goBack() { if (appMode !== 'notes') closeNotebook(); }

  /* ================= REŽĪMS: Piezīmes ⇄ Projekti ================= */
  const NOTES_ID = 'np-notes';
  const isNotesNb = nb => nb && (nb.kind === 'notes' || nb.id === NOTES_ID);
  let appMode = pref.get('appMode', 'projects') === 'notes' ? 'notes' : 'projects';
  function notesNotebook() {
    let nb = notebooks.find(isNotesNb);
    if (!nb) {
      nb = {
        id: NOTES_ID, kind: 'notes', title: t('modeNotes'), color: CARD_COLORS[0], logo: null,
        created: Date.now(), updated: Date.now(), lastCopied: 0, category: null,
        tabs: [{ id: uid(), title: t('defaultTab'), html: '' }]
      };
      nb.activeTab = nb.tabs[0].id;
      notebooks.push(nb);
      persist(nb);
    }
    return nb;
  }
  function paintModeSwitch() {
    document.querySelectorAll('.mode-sw').forEach(sw => {
      sw.classList.toggle('on', appMode === 'projects');
      sw.querySelector('button').setAttribute('aria-checked', appMode === 'projects');
    });
  }
  async function setAppMode(m, init) {
    if (m !== 'notes') m = 'projects';
    if (!init && m === appMode) return;
    appMode = m;
    pref.set('appMode', m);
    if (metaReady) { clearTimeout(prefTimer); saveMeta(); }   // režīmu saglabājam uzreiz
    paintModeSwitch();
    if (m === 'notes') {
      const nb = notesNotebook();
      if (current && current !== nb) await closeNotebook(true);
      if (current !== nb) openNotebook(nb); else setMode(nb);
    } else if (current) {
      if (isNotesNb(current)) await closeNotebook(); else setMode(current);
    } else setMode(null);
  }
  document.querySelectorAll('.mode-sw').forEach(sw => {
    sw.querySelector('button').onclick = () => setAppMode(appMode === 'notes' ? 'projects' : 'notes');
    sw.querySelectorAll('[data-m]').forEach(l => l.onclick = () => setAppMode(l.dataset.m));
  });
  paintModeSwitch();

  function renderNbHead() {
    const nb = current;
    const head = $('nbTitle');
    head.style.setProperty('--c', nb.color || CARD_COLORS[0]);
    head.innerHTML = logoHTML(nb, 'mini-logo') + `<span>${esc(nb.title)}</span>`;
    head.onclick = () => renameNotebook(nb);
    head.oncontextmenu = e => {
      e.preventDefault();
      menu(e.clientX, e.clientY, [
        { label: t('rename'), icon: ICON.edit, action: () => renameNotebook(nb) },
        { label: t('changeLogo'), icon: ICON.img, action: () => changeLogo(nb) },
        { colors: CARD_COLORS, current: nb.color, pick: c => { nb.color = c; persist(nb); renderNbHead(); } }
      ]);
    };
    renderTabs();
  }

  /* .txt failam var pielikt noformējumu: cilne pāriet uz parasto redaktoru, failā joprojām raksta tikai tekstu */
  const canFormat = tab => /\.(txt|text)$/i.test(tab.file.path);
  const fileText = tab => tab.file.rich ? PlainEditor.richText(tab.html) : PlainEditor.unwrap(tab.html);
  const formatted = tab => !!tab.file.rich && PlainEditor.hasFormat(tab.html);
  function swapEditor(tab, html, rich) {
    const old = editors.get(tab.id);
    if (old) { old.destroy(); old.page.remove(); editors.delete(tab.id); }
    tab.html = html;
    tab.file.rich = rich;
    const ed = editorFor(tab);
    editors.forEach(e => e.page.classList.toggle('active', e === ed));
    Editor.active = ed;
    savedRange = null;
    ed.refresh();
    scheduleSave(true);
    return ed;
  }
  /** Ja aktīvā cilne ir vienkāršs .txt – pārslēdz uz noformējamu, saglabājot atlasi. false – šim failam noformējuma nav */
  function ensureRich() {
    const old = Editor.active, tab = activeFile();
    if (!old || !old.plain || !tab) return true;
    if (!canFormat(tab)) return false;
    const text = old.text(), top = old.page.scrollTop;
    if (text.length > 400000) { toast(t('fileNoFormatBig')); return false; }
    const pos = old.sel().map(p => { const b = text.slice(0, p).split('\n'); return [b.length - 1, b[b.length - 1].length]; });
    const ed = swapEditor(tab, PlainEditor.toRich(text), true);
    const r = document.createRange();
    pos.forEach(([l, c], i) => {
      const row = ed.ed.children[l], n = row.firstChild.nodeType === 3 ? row.firstChild : row;
      r[i ? 'setEnd' : 'setStart'](n, n === row ? 0 : c);
    });
    savedRange = r;
    setRange(r);
    ed.page.scrollTop = top;
    return true;
  }
  /** Noņem noformējumu un attēlus: paliek tas, kas ir .txt failā */
  function makePlain(tab) {
    if (current.activeTab !== tab.id) switchTab(tab.id);
    syncTab(tab);
    const text = fileText(tab);
    swapEditor(tab, PlainEditor.wrap(text), false).focus();
    tab.file.dirty = tab._disk == null || text !== tab._disk;
    paintUnsaved();
  }

  const activeFile = () => current && current.tabs.find(tb => tb.id === current.activeTab && tb.file) || null;
  const tabDot = tb => tb.file ? tb.file.dirty : tb._unsaved;
  function paintFileBar() {
    const tab = activeFile();
    $('notebook').classList.toggle('file-tab', !!tab);
    $('notebook').classList.toggle('file-fmt', !!tab && canFormat(tab));
    if (!tab) return;
    const f = tab.file;
    $('filePath').textContent = '\u200e' + f.path;
    $('filePath').title = f.path;
    $('fileEnc').textContent = `${f.encoding === 'windows-1257' ? 'ANSI (1257)' : f.encoding.toUpperCase() + (f.bom && f.encoding === 'utf-8' ? ' BOM' : '')} · ${f.eol.toUpperCase()}`;
    $('fileSaveBtn').classList.toggle('on', !!f.dirty);
  }
  $('fileSaveBtn').onclick = () => { const f = activeFile(); if (f) saveFile(f); };

  let dragTab = null;
  function renderTabs() {
    const box = $('tabs');
    box.innerHTML = '';
    current.tabs.forEach(tab => {
      const el = document.createElement('div');
      el.className = 'tab' + (tab.id === current.activeTab ? ' active' : '') + (tabDot(tab) ? ' unsaved' : '');
      el.dataset.id = tab.id;
      el.draggable = true;
      el.innerHTML = (tab.lastCopied ? `<span class="tab-copied" title="${esc(t('copiedAgo', I18n.ago(tab.lastCopied)))}">${ICON.copy}</span>` : '') +
        `<span class="tab-name">${esc(tab.title || 'Tab')}</span><button class="tab-x" title="${esc(t('closeTab'))}"><span class="dot"></span>${ICON.x}</button>`;
      el.title = tab.file ? tab.file.path : t('tabRenameHint');
      el.onclick = e => {
        if (e.target.closest('.tab-x')) { deleteTab(tab); return; }
        if (tab.id !== current.activeTab) switchTab(tab.id);
      };
      el.ondblclick = e => { if (!tab.file && !e.target.closest('.tab-x')) renameTabInline(el, tab); };
      el.onauxclick = e => { if (e.button === 1) deleteTab(tab); };
      el.oncontextmenu = e => {
        e.preventDefault();
        const ed = editors.get(tab.id);
        menu(e.clientX, e.clientY, [
          tab.file ? { label: t('fileSaveKey'), icon: ICON.txt, action: () => saveFile(tab) } : { label: t('rename'), icon: ICON.edit, action: () => renameTabInline(el, tab) },
          { label: t('duplicateTab'), icon: ICON.copy, action: () => duplicateTab(tab) },
          tab.file && tab.file.rich ? { label: t('fileMakePlain'), icon: ICON.eraser, action: () => makePlain(tab) } : null,
          { label: t('exportTabMd'), icon: ICON.md, action: () => exportNote(current, tab, 'md') },
          { label: t('exportTabTxt'), icon: ICON.txt, action: () => exportNote(current, tab, 'txt') },
          { label: t('importAsTab'), icon: ICON.importF, action: () => importPicked() },
          ed ? { label: t('clearCopied'), icon: ICON.eraser, action: () => { ed.api.clearCopied(); tab.lastCopied = 0; renderTabs(); } } : null,
          ed && ed.api.hasInlineImgs() ? { label: t('allImgsToSide'), icon: ICON.img, action: () => ed.api.allImgsToSide() } : null,
          ed && /data-(imp|sent)=/.test(ed.html()) ? { label: t(document.documentElement.classList.contains('mobile') ? 'clearSent' : 'clearImport'), icon: ICON.eraser, action: () => ed.api.clearImported() } : null,
          '-',
          tab.file ? { label: t('closeTab'), icon: ICON.x, action: () => deleteTab(tab) } : { label: t('deleteTab'), icon: ICON.trash, danger: true, action: () => deleteTab(tab) }
        ]);
      };
      el.ondragstart = e => { dragTab = tab; e.dataTransfer.effectAllowed = 'move'; };
      el.ondragover = e => { if (dragTab) { e.preventDefault(); el.classList.add('drag-over'); } };
      el.ondragleave = () => el.classList.remove('drag-over');
      el.ondrop = e => {
        e.preventDefault();
        el.classList.remove('drag-over');
        if (!dragTab || dragTab === tab) return;
        const arr = current.tabs;
        arr.splice(arr.indexOf(dragTab), 1);
        arr.splice(arr.indexOf(tab), 0, dragTab);
        dragTab = null;
        scheduleSave();
        renderTabs();
      };
      el.ondragend = () => { dragTab = null; };
      box.appendChild(el);
    });
    const act = box.querySelector('.tab.active');
    if (act) act.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  function paintUnsaved() {
    if (!current) return;
    document.querySelectorAll('#tabs .tab').forEach(el => {
      const tb = current.tabs.find(x => x.id === el.dataset.id);
      el.classList.toggle('unsaved', !!(tb && tabDot(tb)));
    });
    paintFileBar();
    const st = $('stSaved');
    st.classList.toggle('dirty', !!current._unsaved);
    st.innerHTML = current._unsaved ? `<span class="dot"></span>${esc(t('saving'))}` : esc(t('saved'));
    const f = activeFile();
    if (f) {
      st.classList.toggle('dirty', !!f.file.dirty);
      st.innerHTML = f.file.dirty ? `<span class="dot"></span>${esc(t('fileDirty'))}` : esc(t('fileClean'));
    }
  }

  function renameTabInline(el, tab) {
    const name = el.querySelector('.tab-name');
    if (!name) return;
    const inp = document.createElement('input');
    inp.value = tab.title;
    name.replaceWith(inp);
    inp.focus();
    inp.select();
    let done = false;
    const finish = save => {
      if (done) return;
      done = true;
      if (save && inp.value.trim()) { tab.title = inp.value.trim(); scheduleSave(); }
      renderTabs();
    };
    inp.onkeydown = e => {
      e.stopPropagation();
      if (e.key === 'Enter') finish(true);
      if (e.key === 'Escape') finish(false);
    };
    inp.onblur = () => finish(true);
    inp.onclick = e => e.stopPropagation();
    inp.ondblclick = e => e.stopPropagation();
  }

  function addTab() {
    const tab = { id: uid(), title: t('tabN', current.tabs.length + 1), html: '' };
    current.tabs.push(tab);
    switchTab(tab.id);
    scheduleSave();
    const el = [...$('tabs').children].pop();
    if (el) renameTabInline(el, tab);
  }
  $('addTabBtn').onclick = addTab;

  function duplicateTab(tab) {
    syncTab(tab);
    const copy = { id: uid(), title: tab.title + t('copySuffix'), html: tab.html };
    current.tabs.splice(current.tabs.indexOf(tab) + 1, 0, copy);
    switchTab(copy.id);
    scheduleSave();
  }

  async function deleteTab(tab) {
    syncTab(tab);
    if (tab.file) {
      // fails diskā paliek; jautājam tikai par nesaglabātām izmaiņām
      if (tab.file.dirty) {
        const a = await modal({ title: t('fileCloseQ', tab.title), body: `<p>${t('fileCloseBody')}</p>` + (formatted(tab) ? `<p>${t('fileFmtOnlyHere')}</p>` : ''), ok: t('save'), alt: t('fileDontSave') });
        if (!a || (a === true && !await saveFile(tab))) return;
      } else if (formatted(tab)) {
        const a = await modal({ title: t('fileFmtCloseQ', tab.title), body: `<p>${t('fileFmtOnlyHere')}</p>`, ok: t('exportAsMd'), alt: t('fileFmtClose') });
        if (!a || (a === true && !await exportNote(current, tab, 'md'))) return;
      }
      if (!current || !current.tabs.includes(tab)) return;
    } else if (plainText(tab.html) || /<img/.test(tab.html)) {
      const ok = await modal({ title: t('deleteTabQ'), body: `<p>${t('deleteTabBody', esc(tab.title))}</p>`, ok: t('delete'), danger: true });
      if (!ok) return;
    }
    const i = current.tabs.indexOf(tab);
    current.tabs.splice(i, 1);
    const ed = editors.get(tab.id);
    if (ed) { ed.destroy(); ed.page.remove(); editors.delete(tab.id); }
    if (!current.tabs.length) current.tabs.push({ id: uid(), title: t('defaultTab'), html: '' });
    if (current.activeTab === tab.id) switchTab(current.tabs[Math.max(0, i - 1)].id);
    else renderTabs();
    scheduleSave();
  }

  function editorFor(tab) {
    let ed = editors.get(tab.id);
    if (ed) return ed;
    const nb = current;
    if (tab.file && tab.file.rich) {
      ed = Editor.create(tab.html, {
        tab: '\t',
        onChange: () => { tab.file.dirty = tab._disk == null || ed.text() !== tab._disk; tab._dirty = true; scheduleSave(); },
        onCopied: () => { },
        onCopyImages: copyImages,
        onImgRemoved: (n, undo) => toast(t('imgRemoved', n), { label: t('undo'), fn: undo }),
        onStats: s => { if (current && current.activeTab === tab.id) showStats(s); }
      });
      ed.text = () => PlainEditor.richText(ed.ed.innerHTML);
      ed.setText = v => { ed.ed.innerHTML = PlainEditor.toRich(v); ed.refresh(); };
      ed.page.classList.add('rich-file');
      editors.set(tab.id, ed);
      $('editorWrap').appendChild(ed.page);
      return ed;
    }
    if (tab.file) {
      ed = PlainEditor.create(tab.html, {
        onFormat: cmd => { if (canFormat(tab) && ensureRich()) { Editor.exec(cmd); Editor.active.api.changed(); } },
        onImages: files => {
          if (!canFormat(tab)) { toast(t('fileNoImages')); return; }
          if (ensureRich()) files.forEach(f => Editor.active.api.insertImageFile(f));
        },
        onChange: () => { tab.file.dirty = tab._disk == null || ed.text() !== tab._disk; tab._dirty = true; scheduleSave(); },
        onText: () => { if (Editor.active === ed && activeQuery()) runFind(true); },
        onStats: s => { if (current && current.activeTab === tab.id) showStats(s); }
      });
      editors.set(tab.id, ed);
      $('editorWrap').appendChild(ed.page);
      return ed;
    }
    ed = Editor.create(tab.html, {
      onChange: () => { tab._dirty = true; tab._unsaved = true; scheduleSave(); },
      onCopied: () => {
        nb.lastCopied = tab.lastCopied = Date.now();
        if (current === nb) renderTabs();
        scheduleSave(true);
      },
      onCopyImages: copyImages,
      onImgRemoved: (n, undo) => toast(t('imgRemoved', n), { label: t('undo'), fn: undo }),
      onStats: s => { if (current && current.activeTab === tab.id) showStats(s); }
    });
    editors.set(tab.id, ed);
    $('editorWrap').appendChild(ed.page);
    return ed;
  }

  function switchTab(id) {
    const tab = current.tabs.find(x => x.id === id);
    if (!tab) return;
    if (current.activeTab !== id) { current.activeTab = id; scheduleSave(true); }
    const ed = editorFor(tab);
    editors.forEach(e => e.page.classList.toggle('active', e === ed));
    Editor.active = ed;
    renderTabs();
    ed.refresh();
    setTimeout(() => ed.focus(), 0);
    if ($('search').value) runFind();
    paintUnsaved();
    if (tab.file) refreshFile(tab);
  }

  function syncTab(tab) {
    const ed = editors.get(tab.id);
    if (ed) tab.html = ed.html();
    tab._dirty = false;
  }

  /* --- automātiskā saglabāšana; oranžā bumbiņa = izmaiņas vēl nav ierakstītas diskā --- */
  function scheduleSave(quiet) {
    if (!current) return;
    current._rev = (current._rev || 0) + 1;
    if (!quiet) { current._unsaved = true; paintUnsaved(); }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushSave, 600);
  }
  function flushSave() {
    clearTimeout(saveTimer);
    const nb = current;
    if (!nb) return Promise.resolve();
    let content = false;
    nb.tabs.forEach(tb => { if (tb._dirty) content = true; syncTab(tb); });
    if (content) nb.updated = Date.now();
    const rev = nb._rev;
    return Store.save(cleanCopy(nb)).then(() => {
      if (nb._rev === rev) {
        nb._unsaved = false;
        nb.tabs.forEach(tb => { tb._unsaved = false; });
      }
      if (current === nb) paintUnsaved();
    }).catch(e => {
      nb._unsaved = true;
      toast(t('saveFailed', e));
    });
  }
  window.addEventListener('beforeunload', () => { flushSave(); });

  function showStats(s) {
    $('stLines').textContent = t('line', s.cur > 0 ? s.cur : '–', s.lines);
    $('stWords').textContent = t('words', s.words);
    $('stChars').textContent = t('chars', s.chars);
  }

  /* ================= eksports ================= */
  async function exportNote(nb, scope, ext) {
    if (nb === current) nb.tabs.forEach(syncTab);
    const md = ext === 'md';
    const one = scope && scope !== 'all';
    const html = tb => md ? tb.html : PlainEditor.noImages(tb.html);
    // txt nes tikai tekstu: ja ir noformējums vai attēli, brīdinām un piedāvājam Markdown
    if (!md && (one ? [scope] : nb.tabs).some(tb => (!tb.file || tb.file.rich) && PlainEditor.hasFormat(tb.html))) {
      const a = await modal({ title: t('txtWarnQ'), body: `<p>${t('txtWarnBody')}</p>`, ok: t('txtWarnOk'), alt: t('exportAsMd') });
      if (!a) return null;
      if (a === 'alt') return exportNote(nb, scope, 'md');
    }
    const ctxE = { md, images: [] };
    let content = '', name;
    if (scope && scope !== 'all') {
      content = scope.file && !md ? fileText(scope) : Exporter.convert(html(scope), md, ctxE).text;
      name = `${nb.title} - ${scope.title}`;
    } else {
      name = nb.title;
      const multi = nb.tabs.length > 1;
      content = md ? `# ${nb.title}\n\n` : `${nb.title}\n${'='.repeat(Math.min(60, nb.title.length))}\n\n`;
      nb.tabs.forEach(tb => {
        if (multi) content += md ? `## ${tb.title}\n\n` : `--- ${tb.title} ---\n\n`;
        content += Exporter.convert(html(tb), md, ctxE).text.trim() + '\n\n';
      });
    }
    content = content.replace(/\s+$/, '') + '\n';
    try {
      const path = await Store.exportFile(`${safeName(name)}.${ext}`, ext, content, ctxE.images, md ? 'Markdown' : t('txtLabel'), t('imgFolder'));
      if (path) toast(t('exported', path) + (ctxE.images.length ? t('exportedImgs', ctxE.images.length) : ''));
      return path;
    } catch (e) { toast(t('exportFailed', e)); }
  }
  $('exportBtn').onclick = () => {
    const r = $('exportBtn').getBoundingClientRect();
    const tab = current.tabs.find(x => x.id === current.activeTab);
    menu(r.left - 120, r.bottom + 4, [
      { title: t('exportAll', t('tabs', current.tabs.length)) },
      { label: t('markdown'), icon: ICON.md, action: () => exportNote(current, 'all', 'md') },
      { label: t('plainText'), icon: ICON.txt, action: () => exportNote(current, 'all', 'txt') },
      '-',
      { title: t('exportOnlyTab', tab.title) },
      { label: t('markdown'), icon: ICON.md, action: () => exportNote(current, tab, 'md') },
      { label: t('plainText'), icon: ICON.txt, action: () => exportNote(current, tab, 'txt') },
      '-',
      { label: t('importAsTab'), icon: ICON.importF, action: () => importPicked() }
    ]);
  };

  /* ================= rīkjosla ================= */
  document.addEventListener('selectionchange', () => {
    const ed = Editor.active;
    if (!ed || !current) return;
    const r = Editor.rangeIn(ed.ed);
    if (!r) return;
    savedRange = r.cloneRange();
    ed.updateCurrent();
    showStats(lastStatsFor(ed));
    updateToolbarState(r);
  });
  function lastStatsFor(ed) {
    if (ed.plain) return ed.stats();
    const cur = ed.page.querySelector('.gutter .cur');
    const spans = [...ed.page.querySelector('.gutter').children];
    const txt = ed.ed.innerText || '';
    return { lines: spans.length, words: (txt.match(/[^\s]+/g) || []).length, chars: txt.replace(/\n/g, '').length, cur: cur ? spans.indexOf(cur) + 1 : 0 };
  }
  function updateToolbarState(r) {
    document.querySelectorAll('#toolbar [data-cmd]').forEach(b => {
      try { b.classList.toggle('on', document.queryCommandState(b.dataset.cmd)); } catch (e) { }
    });
    const blk = Editor.closest(r.startContainer, 'h1,h2,h3', Editor.active.ed);
    $('blockSel').value = blk ? blk.tagName.toLowerCase() : 'div';
    const list = Editor.closest(r.startContainer, 'ul,ol', Editor.active.ed);
    const kind = !list ? '' : list.tagName === 'OL' ? (list.classList.contains('alpha') || list.classList.contains('alpha-up') ? 'ola' : 'ol') : (list.classList.contains('check') ? 'check' : 'ul');
    document.querySelectorAll('#toolbar [data-act]').forEach(b => {
      if (['ul', 'ol', 'ola', 'check'].includes(b.dataset.act)) b.classList.toggle('on', b.dataset.act === kind);
    });
    document.querySelectorAll('#toolbar .tb-group').forEach(g => g.firstElementChild.classList.toggle('on', !!g.querySelector('.tb-menu .on')));
  }
  function restoreSel() {
    if (!ensureRich()) return false;
    const ed = Editor.active;
    if (!ed) return false;
    if (savedRange && ed.ed.contains(savedRange.commonAncestorContainer)) {
      const node = savedRange.startContainer.nodeType === 3 ? savedRange.startContainer.parentNode : savedRange.startContainer;
      const host = node.closest('[contenteditable="true"]') || ed.ed;
      host.focus({ preventScroll: true });
      const s = getSelection();
      s.removeAllRanges();
      s.addRange(savedRange);
    } else ed.focus();
    return true;
  }

  /** Telefonā izvēlne nedrīkst iziet ārpus ekrāna */
  function placeDd(dd) {
    if (!document.documentElement.classList.contains('mobile')) return;
    const m = dd.querySelector('.dd-menu'), b = dd.getBoundingClientRect();
    m.style.setProperty('--dd-top', Math.round($('toolbar').getBoundingClientRect().bottom + 4) + 'px');
    m.style.left = '0px';   // vecā pozīcija sašaurinātu izvēlni un platums būtu nepareizs
    m.style.left = Math.max(6, Math.min(b.left + b.width / 2 - m.offsetWidth / 2, innerWidth - m.offsetWidth - 6)) - $('toolbar').getBoundingClientRect().left + 'px';
  }
  $('toolbar').addEventListener('mousedown', e => {
    if (e.target.closest('button') && !e.target.closest('input')) e.preventDefault();
  });
  $('toolbar').addEventListener('click', async e => {
    const b = e.target.closest('button');
    if (!b || !Editor.active) return;
    if ((b.dataset.cmd || (b.dataset.act && b.dataset.act !== 'font')) && !ensureRich()) return;
    const ed = Editor.active;
    if (b.closest('.tb-menu')) b.closest('.dd').classList.remove('open');
    if (b.dataset.zoom) {
      b.closest('.dd').classList.add('open');
      zoom = b.dataset.zoom === '0' ? 1 : zoom + (+b.dataset.zoom);
      applyZoom();
      return;
    }
    if (b.dataset.cmd) {
      restoreSel();
      Editor.exec(b.dataset.cmd);
      ed.api.changed();
      return;
    }
    if (b.dataset.dd) {
      const dd = b.parentNode;
      const open = dd.classList.contains('open');
      document.querySelectorAll('.dd.open').forEach(d => d.classList.remove('open'));
      if (!open) { dd.classList.add('open'); placeDd(dd); }
      return;
    }
    const act = b.dataset.act;
    if (!act) return;
    if (act === 'font') {
      pref.set('font', pref.get('font', 'ui') === 'mono' ? 'ui' : 'mono');
      applyFont();
      editors.forEach(x => x.refresh());
      return;
    }
    if (act === 'image') {
      restoreSel();
      const keep = savedRange && savedRange.cloneRange();
      const f = await pickFile($('fileImg'));
      if (!f) return;
      savedRange = keep;
      restoreSel();
      ed.api.insertImageFile(f);
      return;
    }
    restoreSel();
    if (['ul', 'ol', 'ola', 'check'].includes(act)) ed.api.list(act);
    else if (act === 'inlinecode') ed.api.inlineCode();
    else if (act === 'code' || act === 'cmd') ed.api.insertCblock(act);
    else if (act === 'hr') { Editor.exec('insertHorizontalRule'); ed.api.changed(); }
  });

  /* tabulas izvēle (kā Word: pele pāri režģim) */
  (function buildTablePicker() {
    const box = $('tblPick');
    const R = 8, C = 8;
    box.innerHTML = `<div class="tp-grid">${'<i></i>'.repeat(R * C)}</div><div class="tp-lbl"></div>`;
    const cells = [...box.querySelectorAll('i')];
    const lbl = box.querySelector('.tp-lbl');
    let pick = [0, 0];
    const paint = (r, c) => {
      pick = [r, c];
      cells.forEach((el, i) => el.classList.toggle('on', Math.floor(i / C) < r && i % C < c));
      lbl.textContent = r ? `${c} × ${r}` : t('table');
    };
    paint(0, 0);
    box.addEventListener('mousedown', e => e.preventDefault());
    box.addEventListener('mouseover', e => {
      const i = cells.indexOf(e.target);
      if (i >= 0) paint(Math.floor(i / C) + 1, i % C + 1);
    });
    box.addEventListener('mouseleave', () => paint(0, 0));
    box.addEventListener('click', e => {
      e.stopPropagation();
      if (!pick[0] || !Editor.active) return;
      document.querySelectorAll('.dd.open').forEach(d => d.classList.remove('open'));
      restoreSel();
      Editor.active.api.insertTable(pick[0], pick[1]);
      paint(0, 0);
    });
  })();

  /* ================= Kopēt / Kopēt ar attēliem ================= */
  async function copyWithImages() {
    const ed = Editor.active;
    const c = ed && ed.api.copyRich();
    if (!c) return;
    try {
      if (Store.isTauri) {
        await window.__TAURI__.core.invoke('copy_rich', { text: c.text, html: c.mark + c.html, images: c.images });
      } else {
        await navigator.clipboard.write([new ClipboardItem({
          'text/html': new Blob([c.mark + c.html], { type: 'text/html' }),
          'text/plain': new Blob([c.text], { type: 'text/plain' })
        })]);
      }
      toast(c.images.length ? t('copiedWithImages', c.images.length) : t('copiedToast'));
    } catch (err) { toast(t('copyFailed', err)); }
  }
  /** Tikai attēli (bez teksta un HTML): čati tad ielīmē visus failus, nevis tikai tekstu */
  async function copyImages(images) {
    if (!images.length) return;
    try {
      if (Store.isTauri) await window.__TAURI__.core.invoke('copy_rich', { text: '', html: '', images });
      else await navigator.clipboard.write([new ClipboardItem({ 'image/png': dataUrlToPng(images[0]) })]);
      Editor.forgetClip();
      toast(t('imgCopied', images.length));
    } catch (err) { toast(t('copyFailed', err)); }
  }
  /** Izvēlnes punkti, ja ir iezīmēts teksts redaktorā */
  function selectionItems() {
    const ed = Editor.active;
    const s = getSelection();
    if (!ed || !s.rangeCount || s.isCollapsed) return [];
    const r = s.getRangeAt(0);
    const box = ed.el || document.querySelector('.page.active .editor');
    if (!box || !box.contains(r.commonAncestorContainer)) return [];
    return [
      { label: t('copyTextOnly'), icon: ICON.copy, action: () => document.execCommand('copy') },
      { label: t(document.documentElement.classList.contains('mobile') ? 'copyWithImages' : 'copyWithImagesKey'), icon: ICON.img, action: copyWithImages },
      { label: t('cut'), icon: ICON.cut, action: () => document.execCommand('cut') }
    ];
  }

  /* ---- starpliktuve savai konteksta izvēlnei (WebView noklusētā izvēlne – Atpakaļ/Pārlādēt/Drukāt – netiek rādīta) ---- */
  const isMobileUI = () => document.documentElement.classList.contains('mobile');
  async function dataUrlToPng(url) {
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    const c = document.createElement('canvas');
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    c.getContext('2d').drawImage(img, 0, 0);
    const b = await new Promise(r => c.toBlob(r, 'image/png'));
    return new File([b], 'image.png', { type: 'image/png' });
  }
  async function clipSnapshot() {
    const out = { text: '', html: '', files: [] };
    if (Store.isTauri) {
      // Windows starpliktuvi nolasa Rust (navigator.clipboard.read WebView2 parādītu atļaujas logu)
      try {
        const c = await window.__TAURI__.core.invoke('clip_read');
        out.text = c.text || ''; out.html = c.html || '';
        for (const url of c.files.length ? c.files : c.image ? [c.image] : []) { try { out.files.push(await dataUrlToPng(url)); } catch (e) { /* nederīgs attēls */ } }
      } catch (e) { /* nav pieejams (piem., Android) */ }
      return out.text || out.html || out.files.length ? out : null;
    }
    try {
      let items;
      try { items = await navigator.clipboard.read({ unsanitized: ['text/html'] }); } catch (e) { items = await navigator.clipboard.read(); }
      for (const it of items) for (const ty of it.types) {
        const b = await it.getType(ty);
        if (ty === 'text/plain') out.text = await b.text();
        else if (ty === 'text/html') out.html = await b.text();
        else if (ty.startsWith('image/')) out.files.push(new File([b], 'image.' + ty.split('/')[1], { type: ty }));
      }
    } catch (e) {
      try { out.text = await navigator.clipboard.readText(); } catch (e2) { /* nav atļaujas */ }
    }
    return out.text || out.html || out.files.length ? out : null;
  }
  /** Ielīmē redaktorā tāpat kā Ctrl+V (redaktora paste apstrādātājs: attēli -> josla, Note+ saturs ar attēliem) */
  function pasteSnapshot(snap, target) {
    const dt = new DataTransfer();
    if (snap.text) dt.setData('text/plain', snap.text);
    if (snap.html) dt.setData('text/html', snap.html);
    snap.files.forEach(f => dt.items.add(f));
    target.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  }
  function setRange(r) {
    const n = r.startContainer.nodeType === 3 ? r.startContainer.parentNode : r.startContainer;
    const host = n.closest && n.closest('[contenteditable="true"]');
    if (host) host.focus({ preventScroll: true });
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  /** Redaktora izvēlne: ar atlasi – Kopēt / Kopēt ar attēliem / Izgriezt / Dzēst; vienmēr – Ielīmēt (ja ir ko) un Atlasīt visu */
  async function editorMenu(x, y, extra) {
    const ed = Editor.active;
    if (!ed) return;
    const s = getSelection();
    const r0 = s.rangeCount && ed.ed.contains(s.getRangeAt(0).commonAncestorContainer) ? s.getRangeAt(0).cloneRange() : null;
    const has = !!(r0 && !r0.collapsed);
    const snap = await clipSnapshot();
    const keep = fn => () => { if (r0) setRange(r0); fn(); };
    menu(x, y, [
      ...(has ? [
        { label: t('copyPlain'), icon: ICON.copy, action: keep(() => document.execCommand('copy')) },
        { label: t('copyWithImagesKey'), icon: ICON.img, action: keep(copyWithImages) },
        { label: t('cut'), icon: ICON.cut, action: keep(() => document.execCommand('cut')) },
        { label: t('delete'), icon: ICON.trash, action: keep(() => { document.execCommand('delete'); ed.api.changed(); }) }
      ] : []),
      snap ? { label: t('paste'), icon: ICON.paste, action: () => {
        if (r0) setRange(r0); else ed.focus();
        const sr = getSelection().rangeCount ? getSelection().getRangeAt(0) : null;
        const host = sr && (sr.startContainer.nodeType === 3 ? sr.startContainer.parentNode : sr.startContainer);
        pasteSnapshot(snap, (host && host.closest && host.closest('.editor')) || ed.ed);
      } } : null,
      { label: t('selectAll'), icon: ICON.selAll, action: () => { const r = document.createRange(); r.selectNodeContents(ed.ed); setRange(r); ed.ed.focus({ preventScroll: true }); const ss = getSelection(); ss.removeAllRanges(); ss.addRange(r); } },
      ...(extra && extra.length ? ['-', ...extra] : [])
    ]);
  }
  /** Teksta lauku izvēlne (meklēšana, dialogi) */
  async function inputMenu(inp, x, y) {
    const has = inp.selectionStart !== inp.selectionEnd;
    const snap = await clipSnapshot();
    const st = inp.selectionStart, en = inp.selectionEnd;
    const keep = fn => () => { inp.focus(); inp.setSelectionRange(st, en); fn(); };
    menu(x, y, [
      has ? { label: t('copyPlain'), icon: ICON.copy, action: keep(() => document.execCommand('copy')) } : null,
      has ? { label: t('cut'), icon: ICON.cut, action: keep(() => document.execCommand('cut')) } : null,
      snap && snap.text ? { label: t('paste'), icon: ICON.paste, action: keep(() => document.execCommand('insertText', false, inp.tagName === 'TEXTAREA' ? snap.text.replace(/\r\n?/g, '\n') : snap.text.replace(/\r?\n/g, ' '))) } : null,
      { label: t('selectAll'), icon: ICON.selAll, action: () => { inp.focus(); inp.select(); } }
    ]);
  }
  /** Sākuma ekrāns (Projekti): labais klikšķis tukšā vietā – jauns projekts tajā kategorijā, kur klikšķināts */
  function homeMenu(x, y) {
    let cat = null;
    $('cards').querySelectorAll('section.cat').forEach(sec => { if (sec.getBoundingClientRect().top <= y) cat = sec.dataset.cat || null; });
    const c = cat && meta.categories.find(k => k.id === cat);
    menu(x, y, [
      { label: t('newProject') + (c ? ` – ${esc(c.name)}` : ''), icon: ICON.plus, action: () => newNotebook(c ? c.id : null) }
    ]);
  }
  window.addEventListener('contextmenu', e => {
    if (e.defaultPrevented || isMobileUI()) return;
    e.preventDefault();
    const tg = e.target.closest ? e.target : e.target.parentNode;
    const inp = tg.closest('textarea, input:not([type]), input[type=text], input[type=search]');
    if (inp && !inp.disabled && !inp.readOnly) { inputMenu(inp, e.clientX, e.clientY); return; }
    if (document.body.classList.contains('mode-home') && tg.closest('#home') && !tg.closest('.card, .cat-head, button, select, .ghost-cat, .dd') && !document.querySelector('.modal-bg:not(.hidden), .modal:not(.hidden)')) homeMenu(e.clientX, e.clientY);
  });

  /* konteksta izvēlne redaktorā: iezīmētam tekstam – kopēšana; tabulas šūnā – arī tabulas darbības */
  $('editorWrap').addEventListener('contextmenu', e => {
    if (Editor.active && Editor.active.plain) return;   // faila cilnei – teksta lauka izvēlne
    const td = e.target.closest && e.target.closest('.editor td, .editor th');
    const selItems = Editor.active && e.target.closest && e.target.closest('.editor') && !e.target.closest('pre') ? selectionItems() : [];
    const iw = e.target.closest && e.target.closest('.editor .img-wrap');
    const desk = !isMobileUI();
    if (desk) e.preventDefault();
    if (desk && (e.target.closest('.img-strip') || !Editor.active)) return;
    if (iw && Editor.active) {
      e.preventDefault();
      const api = Editor.active.api, cur = iw.classList.contains('fl') ? 'fl' : iw.classList.contains('fr') ? 'fr' : '';
      const mark = m => cur === m ? ' ✓' : '';
      (desk ? (x, y, items) => editorMenu(x, y, items) : menu)(e.clientX, e.clientY, [
        { label: t('imgWrapLeft') + mark('fl'), icon: ICON.imgL, action: () => api.imgWrapMode(iw, 'fl') },
        { label: t('imgWrapRight') + mark('fr'), icon: ICON.imgR, action: () => api.imgWrapMode(iw, 'fr') },
        { label: t('imgWrapNone') + mark(''), icon: ICON.img, action: () => api.imgWrapMode(iw, '') },
        '-',
        { label: t('imgNext'), icon: ICON.down, action: () => api.lineBelowImage(iw) },
        { label: t('imgToSide'), icon: ICON.imgR, action: () => api.imgToSide(iw) }
      ]);
      return;
    }
    if (desk && !td) { editorMenu(e.clientX, e.clientY); return; }
    if (!td && selItems.length) { e.preventDefault(); menu(e.clientX, e.clientY, selItems); return; }
    if (!td || !Editor.active) return;
    e.preventDefault();
    const ed = Editor.active;
    const s = getSelection();
    if (!s.rangeCount || !td.contains(s.getRangeAt(0).startContainer)) {
      const pos = document.caretRangeFromPoint(e.clientX, e.clientY);
      const r = pos && td.contains(pos.startContainer) ? pos : (() => { const x = document.createRange(); x.selectNodeContents(td); x.collapse(false); return x; })();
      s.removeAllRanges(); s.addRange(r);
    }
    const run = a => () => ed.api.tableCmd(a);
    (desk ? (x, y, items) => editorMenu(x, y, items) : menu)(e.clientX, e.clientY, [
      ...(selItems.length && !desk ? [...selItems, '-'] : []),
      { label: t('rowAbove'), icon: ICON.up, action: run('rowAbove') },
      { label: t('rowBelow'), icon: ICON.down, action: run('rowBelow') },
      { label: t('colLeft'), icon: ICON.colL, action: run('colLeft') },
      { label: t('colRight'), icon: ICON.colR, action: run('colRight') },
      '-',
      { label: t('fitWidth'), icon: ICON.width, action: run('fitWidth') },
      { label: t('evenCols'), icon: ICON.table, action: run('evenCols') },
      { label: t('resetHeights'), icon: ICON.height, action: run('resetHeights') },
      '-',
      { label: t('delRow'), icon: ICON.trash, action: run('delRow') },
      { label: t('delCol'), icon: ICON.trash, action: run('delCol') },
      { label: t('delTable'), icon: ICON.trash, danger: true, action: run('delTable') }
    ]);
  });
  $('blockSel').addEventListener('change', () => {
    restoreSel();
    Editor.exec('formatBlock', $('blockSel').value);
    Editor.active && Editor.active.api.changed();
  });

  /* krāsas */
  const SENT_FORE = '#010203';
  function setColor(kind, color) {
    if (!restoreSel()) return;
    Editor.exec('styleWithCSS', true);
    if (kind === 'fore') {
      Editor.exec('foreColor', color || SENT_FORE);
      if (!color) Editor.active.ed.querySelectorAll('[style*="color"]').forEach(el => {
        if (el.style.color === 'rgb(1, 2, 3)') { el.style.removeProperty('color'); unwrapIfBare(el); }
      });
      else { lastFore = color; $('foreSwatch').style.background = color; }
    } else {
      Editor.exec('hiliteColor', color || 'transparent');
      if (!color) Editor.active.ed.querySelectorAll('[style*="background"]').forEach(el => {
        const bg = el.style.backgroundColor;
        if (bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)') { el.style.removeProperty('background-color'); unwrapIfBare(el); }
      });
      else { lastBack = color; $('backSwatch').style.background = color; }
    }
    document.querySelectorAll('.dd.open').forEach(d => d.classList.remove('open'));
    Editor.active.api.changed();
  }
  function unwrapIfBare(el) {
    if (!el.getAttribute('style')) el.removeAttribute('style');
    if (el.tagName === 'SPAN' && !el.attributes.length) el.replaceWith(...el.childNodes);
  }
  function buildPalette(id, colors, kind) {
    const box = $(id);
    box.innerHTML = `<div class="sw-grid"></div><div class="pal-row"><button class="none">${esc(t('noColor'))}</button><input type="color" title="${esc(t('otherColor'))}"></div>`;
    const grid = box.querySelector('.sw-grid');
    colors.forEach(c => {
      const b = document.createElement('button');
      b.className = 'sw';
      b.style.background = c;
      b.title = c;
      b.onclick = () => setColor(kind, c);
      grid.appendChild(b);
    });
    box.querySelector('.none').onclick = () => setColor(kind, null);
    const inp = box.querySelector('input');
    inp.addEventListener('mousedown', e => e.stopPropagation());
    inp.addEventListener('change', () => {
      let c = inp.value;
      if (kind === 'back') { const n = parseInt(c.slice(1), 16); c = `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},.45)`; }
      setColor(kind, c);
    });
  }
  $('foreSwatch').style.background = lastFore;
  $('backSwatch').style.background = lastBack;

  /* ================= meklēšana: sākumā – filtrē kartiņas, piezīmē – meklē cilnē ================= */
  let findRanges = [], findIdx = 0;
  let searchOff = false;   // Esc: teksts paliek laukā, bet nemeklē / neizceļ
  function activeQuery() { return searchOff ? '' : $('search').value; }
  function searchUI() {
    const box = $('search').parentNode;
    box.classList.toggle('has-q', !!$('search').value);
    box.classList.toggle('off', searchOff && !!$('search').value);
  }
  function searchPause() {
    searchOff = true;
    clearFind();
    $('fCount').textContent = '';
    if (!current) renderHome();
    searchUI();
  }
  function clearFind() {
    findRanges = [];
    if (window.CSS && CSS.highlights) { CSS.highlights.delete('np-find'); CSS.highlights.delete('np-find-cur'); }
  }
  function runFind(still) {
    findRanges = [];
    const q = activeQuery().toLowerCase();
    const ed = Editor.active && (Editor.active.findRoot || Editor.active.ed);
    if (q && ed) {
      const w = document.createTreeWalker(ed, NodeFilter.SHOW_TEXT, {
        acceptNode: n => n.parentNode.closest('button') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
      });
      let n;
      while ((n = w.nextNode())) {
        const txt = n.textContent.toLowerCase();
        let i = txt.indexOf(q);
        while (i >= 0) {
          const r = document.createRange();
          r.setStart(n, i); r.setEnd(n, i + q.length);
          findRanges.push(r);
          i = txt.indexOf(q, i + q.length);
        }
      }
    }
    findIdx = Math.min(findIdx, Math.max(0, findRanges.length - 1));
    paintFind(still);
  }
  function paintFind(still) {
    $('fCount').textContent = activeQuery() ? (findRanges.length ? `${findIdx + 1}/${findRanges.length}` : '0') : '';
    if (!(window.CSS && CSS.highlights)) return;
    if (!findRanges.length) { clearFind(); return; }
    CSS.highlights.set('np-find', new Highlight(...findRanges));
    const cur = findRanges[findIdx];
    CSS.highlights.set('np-find-cur', new Highlight(cur));
    if (still) return;
    const page = Editor.active.page;
    const rr = cur.getBoundingClientRect(), pr = page.getBoundingClientRect();
    if (rr.top < pr.top + 30 || rr.bottom > pr.bottom - 30) page.scrollTop += rr.top - pr.top - pr.height / 3;
    if (Editor.active.plain && (rr.left < pr.left + 60 || rr.right > pr.right - 30)) page.scrollLeft += rr.left - pr.left - pr.width / 3;
  }
  function stepFind(d) {
    if (!findRanges.length) return;
    findIdx = (findIdx + d + findRanges.length) % findRanges.length;
    paintFind();
  }
  function selectFound() {
    const r = findRanges[findIdx];
    if (!r || !Editor.active) return;
    if (Editor.active.plain) { Editor.active.select(r.startOffset, r.endOffset); return; }
    (r.startContainer.parentNode.closest('[contenteditable="true"]') || Editor.active.ed).focus();
    getSelection().removeAllRanges();
    getSelection().addRange(r);
  }
  $('search').addEventListener('input', () => {
    searchOff = false;
    searchUI();
    if (current) { findIdx = 0; runFind(); } else renderHome();
  });
  $('search').addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      // teksts paliek, meklēšana apstājas; piezīmē – atrastais tiek iezīmēts redaktorā
      e.preventDefault();
      e.stopPropagation();
      if (current) {
        if (findRanges.length && !searchOff) selectFound();
        else Editor.active && Editor.active.focus();
      } else $('search').blur();
      searchPause();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (searchOff) { searchOff = false; searchUI(); if (current) { findIdx = 0; runFind(); } else renderHome(); }
      else if (current) stepFind(e.shiftKey ? -1 : 1);
    }
  });
  $('fClear').addEventListener('mousedown', e => e.preventDefault());
  $('fClear').onclick = () => {
    $('search').value = '';
    searchOff = false;
    clearFind();
    $('fCount').textContent = '';
    if (!current) renderHome();
    searchUI();
    $('search').focus();
  };
  $('fPrev').onclick = () => stepFind(-1);
  $('fNext').onclick = () => stepFind(1);

  /* ================= Ctrl + peles ritulis ================= */
  document.addEventListener('wheel', e => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    const dir = e.deltaY < 0 ? 1 : -1;
    if (current) { zoom += dir * 0.1; applyZoom(true); }
    else {
      const i = Math.min(VIEWS.length - 1, Math.max(0, VIEWS.indexOf(view) + dir));
      if (VIEWS[i] !== view) { view = VIEWS[i]; applyView(); }
    }
  }, { passive: false });

  /* ================= imports (.txt / .md) ================= */
  async function importFiles(files, catId) {
    const txt = files.filter(f => Importer.isText(f));
    if (!txt.length) { if (files.length) toast(t('importUnsupported')); return; }
    const notes = [];
    for (const f of txt) {
      try { notes.push(await Importer.fileToNote(f)); }
      catch (e) { toast(t('importFailed', e.message || e)); }
    }
    if (!notes.length) return;
    if (current) {
      // piezīmē – katrs fails kļūst par jaunu cilni
      notes.forEach(n => current.tabs.push({ id: uid(), title: n.title, html: n.html }));
      switchTab(current.tabs[current.tabs.length - 1].id);
      scheduleSave();
    } else {
      // sākumā – katrs fails kļūst par jaunu piezīmi
      let last = null;
      for (const n of notes) {
        last = {
          id: uid(), title: n.title, color: CARD_COLORS[notebooks.length % CARD_COLORS.length], logo: null,
          created: Date.now(), updated: Date.now(), lastCopied: 0,
          category: catId && meta.categories.some(c => c.id === catId) ? catId : null,
          tabs: [{ id: uid(), title: t('defaultTab'), html: n.html }]
        };
        last.activeTab = last.tabs[0].id;
        notebooks.push(last);
        await persist(last);
      }
      if (notes.length === 1) openNotebook(last); else renderHome();
    }
    toast(t('imported', notes.length));
  }
  async function importPicked() {
    const files = await pickFiles($('fileImport'));
    if (files.length) importFiles(files, null);
  }
  $('importBtn').onclick = importPicked;

  // faila ievilkšana logā (attēlus redaktorā apstrādā pats redaktors)
  let fileDragDepth = 0;
  const hasFiles = e => !!e.dataTransfer && [...e.dataTransfer.types].includes('Files');
  document.addEventListener('dragenter', e => {
    if (!hasFiles(e)) return;
    fileDragDepth++;
    // norāde tikai, ja velk ne-attēlus (attēlus ievieto redaktorā kā līdz šim)
    const items = [...(e.dataTransfer.items || [])];
    if (!items.length || items.some(it => !it.type.startsWith('image/'))) document.body.classList.add('file-drag');
  });
  document.addEventListener('dragleave', e => {
    if (!hasFiles(e)) return;
    fileDragDepth = Math.max(0, fileDragDepth - 1);
    if (!fileDragDepth) document.body.classList.remove('file-drag');
  });
  document.addEventListener('dragover', e => {
    if (!hasFiles(e)) return;
    e.preventDefault();               // citādi WebView atvērtu failu pats
    e.dataTransfer.dropEffect = 'copy';
  });
  document.addEventListener('drop', e => {
    fileDragDepth = 0;
    document.body.classList.remove('file-drag');
    if (!hasFiles(e)) return;
    e.preventDefault();
    const files = [...e.dataTransfer.files].filter(f => !f.type.startsWith('image/'));
    if (!files.length) return;
    const sec = !current && e.target.closest && e.target.closest('.cat');
    importFiles(files, sec ? sec.dataset.cat || null : null);
  });

  /* ================= jaunas versijas pārbaude (GitHub releases) ================= */
  const REPO = 'Jazekss/NotePlus';
  let update = null;   // { ver, page, url, notes }
  const verCmp = (a, b) => {
    const pa = String(a).replace(/^v/, '').split('.').map(n => parseInt(n, 10) || 0);
    const pb = String(b).replace(/^v/, '').split('.').map(n => parseInt(n, 10) || 0);
    for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
    return 0;
  };
  /* Windows: jaunā versija lejupielādējas fonā, tad burbulis piedāvā pārstartēt; instalē klusi pāri esošajai.
   * Telefonā APK atver pārlūkā – instalēšanu Android vienmēr liek apstiprināt. */
  let updReady = '', updBusy = null, updOnClose = false, bubbleTimer = 0;
  async function checkUpdate(manual, quiet) {
    if (!Store.isTauri) { if (manual) toast(t('updFailed', 'browser')); return; }
    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json();
      const cur = await appVersion();
      const ver = String(j.tag_name || '').replace(/^v/, '');
      if (!ver || verCmp(ver, cur) <= 0) {
        update = null;
        $('updBtn').classList.add('hidden');
        if (manual) toast(t('upToDate', cur));
        return;
      }
      const asset = (j.assets || []).find(a => (isMobileUI() ? /\.apk$/i : /setup\.exe$/i).test(a.name));
      update = { ver, page: j.html_url, url: asset ? asset.browser_download_url : '', sha: asset && asset.digest || '' };
      $('updBtn').classList.remove('hidden');
      if (quiet) return;
      // burbulis tikai VIENREIZ par katru versiju; pēc tam – tikai pulsējoša ikona
      const tell = manual || pref.get('updSeen', '') !== ver;
      if (manual && !isMobileUI() && updReady !== ver) toast(t('updDownloading'));
      let err = '';
      try { await prepareUpdate(); } catch (e) { err = String(e.message || e); }
      if (tell && update) { pref.set('updSeen', ver); updateBubble(err); }
    } catch (e) { if (manual) toast(t('updFailed', e.message || e)); }
  }
  /** Lejupielādē instalatoru (ja vēl nav); vienlaikus tikai viena lejupielāde */
  function prepareUpdate() {
    if (isMobileUI() || !update || !update.url || updReady === update.ver) return Promise.resolve();
    if (updBusy) return updBusy;
    const u = update;
    updReady = '';
    updBusy = window.__TAURI__.core.invoke('update_download', { url: u.url, sha256: u.sha || null })
      .then(() => { updReady = u.ver; }).finally(() => { updBusy = null; });
    return updBusy;
  }
  function hideBubble() { clearTimeout(bubbleTimer); $('updBubble').classList.add('hidden'); }
  async function updateBubble(err) {
    if (!update) return;
    const u = update, cur = await appVersion(), phone = isMobileUI();
    const ready = !phone && updReady === u.ver;
    $('ubTitle').textContent = t(ready ? 'updReady' : 'updNew', u.ver);
    $('ubText').textContent = err ? t('updInstallFailed', err) : t(ready ? 'updReadyText' : 'updNewText', cur);
    $('ubGo').textContent = t(ready ? 'updRestart' : phone && u.url ? 'updDownload' : 'updOpenPage');
    $('ubLater').textContent = t(ready ? 'updAfterClose' : 'updLater');
    $('ubNotes').onclick = () => openUrl(u.page);
    $('ubNotes').classList.toggle('hidden', !ready && !(phone && u.url));
    $('ubLater').onclick = () => {
      hideBubble();
      if (ready) { updOnClose = true; toast(t('updWillInstall')); }
    };
    $('ubGo').onclick = () => { hideBubble(); if (ready) restartToUpdate(); else openUrl(phone && u.url ? u.url : u.page); };
    const el = $('updBubble');
    el.classList.add('hidden'); void el.offsetWidth; el.classList.remove('hidden');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(hideBubble, 20000);
  }
  async function restartToUpdate() {
    try {
      // vienmēr tieši uz JAUNĀKO versiju – pārbaudām vēlreiz; bez tīkla der jau lejupielādētā
      await checkUpdate(false, true);
      if (update && updReady !== update.ver) toast(t('updDownloading'));
      await prepareUpdate();
      await flushSave();
      try { await Store.backup.now(false); } catch (e) { }
      await window.__TAURI__.core.invoke('update_install', { restart: true });
    } catch (e) { toast(t('updInstallFailed', e.message || e)); }
  }
  $('updBtn').onclick = async () => {
    if (!$('updBubble').classList.contains('hidden')) { hideBubble(); return; }
    let err = '';
    if (!isMobileUI() && update && updReady !== update.ver) toast(t('updDownloading'));
    try { await prepareUpdate(); } catch (e) { err = String(e.message || e); }
    updateBubble(err);
  };
  $('syncBtn').onclick = () => SyncX.open();
  if (pref.get('updAuto', '1') !== '0') {
    setTimeout(() => checkUpdate(false), 15000);
    setInterval(() => { if (pref.get('updAuto', '1') !== '0') checkUpdate(false); }, 12 * 3600 * 1000);
  }

  /* ================= globālie īsinājumtaustiņi ================= */
  document.addEventListener('keydown', e => {
    if (!$('modal').classList.contains('hidden')) return;
    const ctrl = (e.ctrlKey || e.metaKey) && !e.altKey;
    if (e.key === 'Escape') {
      hideMenu();
      document.querySelectorAll('.dd.open').forEach(d => d.classList.remove('open'));
      if (e.target !== $('search') && $('search').value && !searchOff) searchPause();
    }
    if (ctrl && e.code === 'KeyF') {
      e.preventDefault();
      searchOff = false; searchUI();
      $('search').focus(); $('search').select();
      if (current) runFind(); else renderHome();
      return;
    }
    if (!current) {
      if (ctrl && e.code === 'KeyN') { e.preventDefault(); newNotebook(null); }
      return;
    }
    if (ctrl && (e.code === 'KeyT' || (appMode === 'notes' && e.code === 'KeyN'))) { e.preventDefault(); addTab(); }
    else if (ctrl && e.code === 'KeyS') { e.preventDefault(); const f = activeFile(); if (f) saveFile(f); else flushSave().then(() => toast(t('saved'))); }
    else if (ctrl && (e.code === 'Equal' || e.code === 'NumpadAdd')) { e.preventDefault(); zoom += 0.1; applyZoom(true); }
    else if (ctrl && (e.code === 'Minus' || e.code === 'NumpadSubtract')) { e.preventDefault(); zoom -= 0.1; applyZoom(true); }
    else if (ctrl && (e.code === 'Digit0' || e.code === 'Numpad0')) { e.preventDefault(); zoom = 1; applyZoom(true); }
    else if (ctrl && e.key === 'Tab') {
      e.preventDefault();
      const i = current.tabs.findIndex(x => x.id === current.activeTab);
      const n = current.tabs.length;
      switchTab(current.tabs[(i + (e.shiftKey ? -1 : 1) + n) % n].id);
    }
    else if (ctrl && e.shiftKey && e.code === 'KeyC' && Editor.active && e.target.closest && e.target.closest('.editor')) { e.preventDefault(); copyWithImages(); }
    else if (ctrl && e.shiftKey && e.code === 'KeyH') { e.preventDefault(); const f = activeFile(); if (!f || canFormat(f)) setColor('back', lastBack); }
    else if (e.altKey && !e.ctrlKey && e.key === 'ArrowLeft') { e.preventDefault(); goBack(); }
    else if (e.key === 'BrowserBack') { e.preventDefault(); goBack(); }
    // Backspace – tikai, ja kursors nav teksta laukā / redaktorā
    else if (e.key === 'Backspace' && !ctrl && !e.altKey && !e.target.closest('input, textarea, select, [contenteditable="true"]')) {
      e.preventDefault(); goBack();
    }
  });

  /* Peles "Atpakaļ" poga (XButton1) → uz sākumu; "Uz priekšu" – neko nedara */
  const isSideBtn = e => e.button === 3 || e.button === 4;
  ['mousedown', 'mouseup', 'auxclick'].forEach(ev => document.addEventListener(ev, e => {
    if (!isSideBtn(e)) return;
    e.preventDefault();   // neļaujam WebView pašam pārvietoties vēsturē
    if (ev === 'mouseup' && e.button === 3 && current && $('modal').classList.contains('hidden')) goBack();
  }));
  /** Telefona “Atpakaļ” (MainActivity.kt izsauc tieši, ne caur WebView vēsturi): aizver to, kas atvērts,
   *  tad projektu; sākumā – otrs spiediens 2 s laikā aizver programmu. Atgriež 'exit', ja jāiziet. */
  let backAt = 0;
  window.__npBack = () => {
    const dd = document.querySelector('.dd.open');
    if (Editor.closeLightbox()) return '';
    if (dd) { dd.classList.remove('open'); return ''; }
    if (SyncX.isOpen() && $('modal').classList.contains('hidden')) SyncX.close();
    else if (!$('modal').classList.contains('hidden')) { $('modalCancel') ? $('modalCancel').click() : $('modal').classList.add('hidden'); }
    else if (!ctx.classList.contains('hidden')) hideMenu();
    else if (!$('mSearch').classList.contains('hidden')) $('mSearchBtn').click();
    else if (current && appMode !== 'notes') closeNotebook();
    else if (Date.now() - backAt < 2000) { backAt = 0; flushSave(); return 'exit'; }
    else { backAt = Date.now(); toast(t('backAgain')); }
    return '';
  };
  window.addEventListener('popstate', () => {
    history.pushState(null, '', location.href);
  });
  history.pushState(null, '', location.href);

  setInterval(() => { if (!current) renderHome(); }, 60e3);

  applyLang();
  /* ================= sūtījumi no Brauzer ================= */
  let inboxBusy = false;
  /** Brauzer sūta tikai p, br, img (data:) un saites – viss pārējais tiek izmests */
  function cleanInboxHtml(html) {
    const doc = new DOMParser().parseFromString(String(html), 'text/html');
    const out = [];
    const walk = (node, into) => {
      for (const n of [...node.childNodes]) {
        if (n.nodeType === 3) { into.push(esc(n.nodeValue)); continue; }
        if (n.nodeType !== 1) continue;
        const tag = n.tagName;
        if (tag === 'BR') into.push('<br>');
        else if (tag === 'IMG') { const src = n.getAttribute('src') || ''; if (/^data:image\/(png|jpe?g|gif|webp|avif|bmp|svg\+xml);base64,/i.test(src)) into.push(`<img src="${src}" alt="">`); }
        else if (tag === 'A') { const href = n.getAttribute('href') || ''; const inner = []; walk(n, inner); into.push(/^https?:/i.test(href) ? `<a href="${esc(href)}">${inner.join('')}</a>` : inner.join('')); }
        else if (tag === 'P') { const inner = []; walk(n, inner); out.push(`<p>${inner.join('')}</p>`); }
        else walk(n, into);
      }
    };
    const loose = [];
    walk(doc.body, loose);
    if (loose.join('').trim()) out.push(`<p>${loose.join('')}</p>`);
    return out.join('');
  }
  async function checkInbox() {
    // atvērts dialogs vai sinhronizācija: sūtījumi pagaida mapē, lai skats nepazustu zem tiem
    if (inboxBusy || !metaReady || !Store.isTauri || SyncX.isOpen() || !$('modal').classList.contains('hidden')) return;
    inboxBusy = true;
    try {
      const all = await Store.takeInbox();
      const forNotes = it => !!it.source && it.source !== 'Brauzer' && (it.source === 'WinXplorer' || it.target === 'notes');
      const items = all.filter(it => !forNotes(it));
      if (items.length) await inboxToBrauzer(items);
      // attēlus cilnē neatver – tos ērtāk ievilkt vai iekopēt piezīmē
      const sent = all.filter(forNotes), files = sent.filter(it => it.kind !== 'image' && !it.dataUrl);
      if (files.length) await openSent(files);
      if (files.length < sent.length) toast(t('imgDragHint'));
    } catch (e) { console.warn('inbox', e); }
    finally { inboxBusy = false; }
  }
  async function inboxToBrauzer(items) {
      let nb = notebooks.find(n => n.fromBrauzer);
      if (!nb) {
        nb = {
          id: uid(), title: 'Brauzer', color: CARD_COLORS[notebooks.length % CARD_COLORS.length], logo: 'brauzer.svg',
          created: Date.now(), updated: Date.now(), lastCopied: 0, category: null, fromBrauzer: true, tabs: []
        };
        notebooks.push(nb);
      }
      if (!nb.logo) nb.logo = 'brauzer.svg';
      const added = [];
      for (const it of items) {
        const parts = [];
        if (it.html) parts.push(cleanInboxHtml(it.html));
        else if (it.text) parts.push(String(it.text).trim().split(/\n{2,}/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join(''));
        if (it.dataUrl) parts.push(`<p><img src="${it.dataUrl}" alt=""></p>`);
        const link = it.url || it.pageUrl;
        if (link && /^https?:/i.test(link)) parts.push(`<p><a href="${esc(link)}">${esc(link)}</a></p>`);
        const title = String(it.title || it.text || link || 'Brauzer').trim().slice(0, 40) || 'Brauzer';
        added.push({ id: uid(), title, html: parts.join(''), lastCopied: 0 });
      }
      // jaunākais vienmēr pirmais
      nb.tabs.unshift(...added.reverse());
      if (current !== nb) nb.activeTab = nb.tabs[0].id; // atvērtā piezīmē neaiztiek redaktora cilni
      nb.updated = Date.now();
      if (current === nb) { renderTabs(); scheduleSave(); }
      else { await persist(nb); if (!current) renderHome(); }
      toast(t('inboxAdded', items.length));
  }

  /* ================= faili no WinXplorer: cilne piesaistīta īstajam failam =================
   * tab.file = { path, encoding, bom, eol, mtime, hash, dirty }; tab._disk – teksts, kāds tas ir diskā.
   * Melnraksts glabājas piezīmē kā parasti, failā raksta tikai Ctrl+S (src-tauri/src/files.rs). */
  const samePath = (a, b) => a.replace(/\//g, '\\').toLowerCase() === b.replace(/\//g, '\\').toLowerCase();
  const fileMeta = i => ({ encoding: i.encoding, bom: i.bom, eol: i.eol, mtime: i.mtime, hash: i.hash, dirty: false });
  function fileErr(e) {
    const c = String(e);
    const known = { missing: 'fileMissing', denied: 'fileDenied', readonly: 'fileReadonly', busy: 'fileBusy', type: 'fileType', binary: 'fileBinary', big: 'fileBig', notallowed: 'fileNotAllowed' }[c];
    return known ? t(known) : c;
  }
  /** Atver saņemtos failus Notes režīmā; aktīvs paliek pēdējais */
  async function openSent(items) {
    const nb = notesNotebook();
    if (appMode !== 'notes' || current !== nb) await setAppMode('notes', true);
    let last = null;
    for (const it of items) last = await openSentItem(nb, it) || last;
    if (!last) return;
    switchTab(last);
    scheduleSave();
    await flushSave();
  }
  async function openSentItem(nb, it) {
    const path = typeof it.path === 'string' ? it.path : '';
    const title = path.split(/[\\/]/).pop() || String(it.title || 'WinXplorer').slice(0, 100);
    const add = tab => { nb.tabs.push(tab); return tab.id; };
    if (path) {
      const open = nb.tabs.find(tb => tb.file && samePath(tb.file.path, path));
      if (open) return open.id;   // switchTab pats pārbauda, vai fails diskā nav mainījies
      try {
        const i = await Store.file.read(path);
        const tab = { id: uid(), title, html: PlainEditor.wrap(i.text), file: { path, ...fileMeta(i) } };
        tab._disk = i.text;
        return add(tab);
      } catch (e) { toast(t('fileOpenFailed', title, fileErr(e))); }
    }
    // vecāks WinXplorer (bez ceļa) vai fails nav pieejams: parasta kopija, atkāpes saglabājas koda blokā
    return typeof it.text === 'string' && it.text ? add({ id: uid(), title, html: PlainEditor.wrap(it.text.replace(/\r\n?/g, '\n')) }) : null;
  }
  /** Salīdzina ar disku: tīra cilne tiek pārlādēta klusi, cilne ar izmaiņām paliek (jautās saglabājot) */
  async function refreshFile(tab) {
    if (tab._busy) return;
    tab._busy = true;
    const f = tab.file;
    try {
      const i = await Store.file.read(f.path, tab._disk == null || tab._gone ? null : f.mtime);
      tab._gone = false;
      if (!i) return;
      if (i.hash === f.hash) {
        const ed = editors.get(tab.id);
        tab._disk = i.text;
        f.mtime = i.mtime;
        f.dirty = (ed ? ed.text() : fileText(tab)) !== i.text;
      } else if (!f.dirty && !(syncTab(tab), formatted(tab))) {
        setFileText(tab, i);
        toast(t('fileReloaded', tab.title));
      } else if (tab._warned !== i.hash) {
        tab._warned = i.hash;
        toast(t('fileChangedNote', tab.title));
      }
    } catch (e) {
      if (String(e) === 'missing') f.dirty = true;   // teksts tagad ir tikai Note+
      if (!tab._gone) toast(t('fileProblem', tab.title, fileErr(e)));
      tab._gone = true;
    } finally { tab._busy = false; paintUnsaved(); }
  }
  function setFileText(tab, i) {
    const ed = editors.get(tab.id);
    Object.assign(tab.file, fileMeta(i));
    tab._disk = i.text;
    if (ed) ed.setText(i.text);
    tab.html = tab.file.rich ? PlainEditor.toRich(i.text) : PlainEditor.wrap(i.text);
    scheduleSave(true);
  }
  /** Ctrl+S: raksta pašā failā. true – saglabāts */
  async function saveFile(tab, force = false) {
    const f = tab.file;
    syncTab(tab);
    const text = fileText(tab);
    const fmt = formatted(tab);
    if (fmt && !f.warned) {
      const a = await modal({ title: t('txtWarnQ'), body: `<p>${t('fileFmtSaveBody', esc(tab.title))}</p>`, ok: t('txtWarnSave'), alt: t('exportAsMd') });
      if (a === 'alt') { await exportNote(current, tab, 'md'); return false; }
      if (!a) return false;
      f.warned = true;   // par šo failu vairs neatkārtojam
    }
    try {
      const r = await Store.file.write({ path: f.path, text, hash: f.hash, encoding: f.encoding, bom: f.bom, eol: f.eol, force });
      const ed = editors.get(tab.id);
      tab._disk = text;
      tab._gone = false;
      Object.assign(f, r, { dirty: !!ed && ed.text() !== text });
      scheduleSave(true);
      paintUnsaved();
      toast(t(fmt ? 'fileSavedText' : 'fileSaved', tab.title));
      return true;
    } catch (e) {
      const c = String(e), name = esc(tab.title);
      if (c === 'conflict') {
        const a = await modal({ title: t('fileConflictQ'), body: `<p>${t('fileConflictBody', name)}</p>`, ok: t('fileOverwrite'), alt: t('fileReload'), danger: true, safe: true });
        if (a === true) return saveFile(tab, true);
        if (a === 'alt') {
          try { setFileText(tab, await Store.file.read(f.path)); paintUnsaved(); } catch (e2) { toast(fileErr(e2)); }
        }
      } else if (c === 'missing') {
        f.dirty = true;
        const a = await modal({ title: t('fileMissing'), body: `<p>${t('fileCreateBody', esc(f.path))}</p>`, ok: t('create'), safe: true });
        if (a) return saveFile(tab, true);
      } else if (c === 'encode') {
        const a = await modal({ title: t('fileEncodeQ'), body: `<p>${t('fileEncodeBody', name)}</p>`, ok: t('fileEncodeOk'), safe: true });
        if (a) { f.encoding = 'utf-8'; f.bom = false; return saveFile(tab, force); }
      } else await modal({ title: t('fileSaveFailed', tab.title), body: `<p>${esc(fileErr(e))}</p><p>${t('fileKept')}</p>`, cancel: false });
      paintUnsaved();
      return false;
    }
  }

  /* ================= SINHRONIZĀCIJA dators ⇄ telefons =================
   * Dators: pagaidu serveris (Rust sync_start) + QR; telefons: skenē QR, izvēlas vienu no 3 skaitļiem.
   * Telefona “Piezīmes” ⇄ datora “Piezīmes”, telefona “Priekš datora” ⇄ datora “Projekti”.
   * Telefonā uzrakstītais tiek PIEVIENOTS datora projektam (pēc apstiprināšanas datorā); datorā dzēsts
   * projekts telefonā tiek atzīmēts kā dzēsts un atpakaļ netiek pievienots. */
  const SyncX = (() => {
    const inv = (c, a) => window.__TAURI__.core.invoke(c, a);
    const isMobile = () => document.documentElement.classList.contains('mobile');
    function st() {
      meta.sync = meta.sync || {};
      const s = meta.sync;
      if (!Array.isArray(s.deleted)) s.deleted = [];
      if (!Array.isArray(s.skip)) s.skip = [];
      return s;
    }
    const hash = str => {   // cyrb53
      let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
      for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
      h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
      h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
      return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
    };
    /** Satura vienības: augšējā līmeņa bloki; sarakstiem – katrs punkts atsevišķi (lai pievienots punkts nedublē visu sarakstu) */
    function units(html) {
      const tp = document.createElement('template');
      tp.innerHTML = html || '';
      const out = unitNodes(tp.content);
      out.forEach(u => { delete u.node; });
      return out;
    }
    const MARKS = '[data-copied],[data-imp],[data-sent]';
    const cleanOuter = el => {
      const c = el.cloneNode(true);
      [c, ...c.querySelectorAll(MARKS)].filter(x => x.matches(MARKS)).forEach(x => { x.removeAttribute('data-copied'); x.removeAttribute('data-imp'); x.removeAttribute('data-sent'); x.removeAttribute('title'); });
      return c.outerHTML;
    };
    /** Vienības ar DOM mezgliem (atzīmes neietekmē salīdzināšanu) */
    function unitNodes(frag) {
      const out = [];
      frag.childNodes.forEach(n => {
        if (n.nodeType === 3) { if (n.textContent.trim()) out.push({ html: esc(n.textContent) }); return; }
        if (n.nodeType !== 1) return;
        if (/^(UL|OL)$/.test(n.tagName) && n.children.length) {
          const wrap = listWrap(n);
          let prev = null;
          [...n.children].forEach(li => { const u = { html: cleanOuter(li), list: wrap, prev, node: li }; out.push(u); prev = u; });
          return;
        }
        if (n.tagName === 'BR' || (n.tagName === 'DIV' && n.innerHTML === '<br>')) return;
        out.push({ html: cleanOuter(n), node: n });
      });
      out.forEach(u => { u.h = hash((u.list || '') + u.html); });
      out.forEach(u => { if (u.list) u.after = u.prev ? u.prev.h : null; delete u.prev; });
      return out;
    }
    /** Telefonā: atzīmē blokus, kas nosūtīti uz datoru (nav vecajā bāzē) */
    function markSent(html, base) {
      const tp = document.createElement('template');
      tp.innerHTML = html || '';
      const seen = new Set(base || []), ts = String(Date.now());
      unitNodes(tp.content).forEach(u => { if (u.node && u.node.nodeType === 1 && !seen.has(u.h)) u.node.setAttribute('data-sent', ts); });
      const d = document.createElement('div');
      d.appendChild(tp.content);
      return d.innerHTML;
    }
    const listWrap = n => `<${n.tagName.toLowerCase()}${n.className ? ` class="${esc(n.className)}"` : ''}>`;
    const baseOf = nb => Object.fromEntries(nb.tabs.map(tb => [tb.id, units(tb.html).map(u => u.h)]));
    /** Jaunās vienības (nav bāzē) → HTML bloki; secīgi saraksta punkti tiek salikti atpakaļ sarakstā */
    function additions(html, base) {
      const seen = new Set(base || []);
      const out = [];
      let list = null;
      let lastH = null;
      units(html).forEach(u => {
        if (seen.has(u.h)) { lastH = u.h; return; }
        if (u.list) {
          if (list && list.wrap === u.list && list.lastH === lastH) list.items.push(u.html);
          else { list = { wrap: u.list, items: [u.html], after: u.after && seen.has(u.after) ? u.after : null }; out.push(list); }
          list.lastH = u.h;
        } else { list = null; out.push(u.html); }
        lastH = u.h;
      });
      // saraksta punkti, kas pievienoti esošam sarakstam: {list, items, after} – datorā tiek ielikti tajā pašā sarakstā
      return out.map(x => typeof x === 'string' ? x : x.after
        ? { list: x.wrap, after: x.after, items: x.items }
        : x.wrap + x.items.join('') + '</' + x.wrap.slice(1, 3) + '>');
    }
    const blockText = b => typeof b === 'string' ? b : b.items.join(' ');
    /** Datorā: telefona bloki → cilnes HTML (saraksta punkti aiz tā paša punkta, pārējais beigās, ar importa atzīmi) */
    function mergeInto(html, blocks) {
      const tp = document.createElement('template');
      tp.innerHTML = html || '';
      const ts = String(Date.now());
      const rest = [];
      blocks.forEach(b => {
        if (typeof b === 'string') { rest.push(b); return; }
        let anchor = null;
        [...tp.content.children].filter(l => /^(UL|OL)$/.test(l.tagName)).forEach(l => {
          if (anchor) return;
          const wrap = listWrap(l);
          [...l.children].forEach(li => {
            if (anchor) return;
            const c = li.cloneNode(true);
            [c, ...c.querySelectorAll(MARKS)].forEach(x => { x.removeAttribute('data-copied'); x.removeAttribute('data-imp'); x.removeAttribute('data-sent'); x.removeAttribute('title'); });
            if (hash(wrap + c.outerHTML) === b.after) anchor = li;
          });
        });
        if (!anchor) { rest.push(b.list + b.items.join('') + '</' + b.list.slice(1, 3) + '>'); return; }
        const t2 = document.createElement('template');
        t2.innerHTML = b.items.join('');
        [...t2.content.children].reverse().forEach(li => { li.setAttribute('data-imp', ts); anchor.after(li); });
      });
      const d = document.createElement('div');
      d.appendChild(tp.content);
      return d.innerHTML + (rest.length ? markImported(rest) : '');
    }
    const textOf = html => { const d = document.createElement('div'); d.innerHTML = String(html).replace(/<\/(div|li|p|h\d|tr|td|th|pre)>/gi, ' $&').replace(/<br\s*\/?>/gi, ' '); return d.textContent.replace(/\s+/g, ' ').trim(); };
    function pack(nb, shell) {
      const c = cleanCopy(nb);
      c.tabs = c.tabs.filter(tb => !tb.file);
      if (!c.tabs.length) c.tabs = [{ id: uid(), title: t('defaultTab'), html: '' }];
      delete c.syncBase; delete c.syncShell; delete c.pcDeleted; delete c.synced;
      if (shell) c.tabs = c.tabs.map(tb => ({ ...tb, html: '' }));
      return c;
    }
    function markImported(blocks) {
      const tp = document.createElement('template');
      tp.innerHTML = blocks.join('');
      const ts = String(Date.now());
      [...tp.content.childNodes].forEach(n => {
        if (n.nodeType === 3) { if (!n.textContent.trim()) { n.remove(); return; } const d = document.createElement('div'); d.textContent = n.textContent; n.replaceWith(d); n = d; }
        if (n.nodeType === 1) n.setAttribute('data-imp', ts);
      });
      const d = document.createElement('div');
      d.appendChild(tp.content);
      return d.innerHTML;
    }

    /* ---------- kopīgais panelis ---------- */
    let panel = null, onClose = null;
    function show(html, closeFn) {
      if (!panel) {
        panel = document.createElement('div');
        panel.className = 'sync-ov';
        panel.innerHTML = '<div class="sync-box"><button class="icon-btn sync-x"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="sync-body"></div></div>';
        document.body.appendChild(panel);
        panel.querySelector('.sync-x').onclick = () => close();
      }
      if (closeFn !== undefined) onClose = closeFn;
      panel.querySelector('.sync-body').innerHTML = html;
      panel.classList.remove('hidden');
      panel.querySelector('.sync-x').title = t('close');
      return panel.querySelector('.sync-body');
    }
    function close() {
      if (!panel || panel.classList.contains('hidden')) return false;
      panel.classList.add('hidden');
      const f = onClose; onClose = null;
      if (f) f();
      return true;
    }
    const isOpen = () => panel && !panel.classList.contains('hidden');
    const head = (title, sub) => `<div class="sync-ic">${ICON.sync}</div><h3>${title}</h3>${sub ? `<p class="sync-sub">${sub}</p>` : ''}`;

    /* ================= DATORS ================= */
    let pc = null;   // aktīvā sesija
    async function pcStart() {
      if (pc) { pcStop(); }
      let info;
      try { info = await inv('sync_start'); } catch (e) { toast(t('syncErr', e)); return; }
      const s = st();
      if (!s.pcId) { s.pcId = uid(); saveMeta(); }
      pc = { info, confirmed: false, pending: null, result: null, phoneName: '' };
      await flushSave();
      show(`${head(t('syncPhone'), t('syncScanHint'))}
        <div class="sync-qr">${info.mods ? '<canvas></canvas>' : info.svg}</div>
        <p class="sync-wait"><span class="spin"></span>${t('syncWaiting')}</p>
        <p class="sync-small">${esc(info.ip)}:${info.port} · ${t('syncFirewall')}</p>`, () => pcStop());
      drawQr(panel.querySelector('.sync-qr canvas'), info);
    }
    /** QR ar veseliem ekrāna pikseļiem katram modulim – bez spraugām, ko rada mērogošana */
    function drawQr(cv, info) {
      if (!cv || !info.mods) return;
      const n = info.size, q = 4, tot = n + q * 2, dpr = window.devicePixelRatio || 1;
      const k = Math.max(2, Math.floor(260 * dpr / tot));
      cv.width = cv.height = tot * k;
      cv.style.width = cv.style.height = (tot * k / dpr) + 'px';
      const g = cv.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
      g.fillStyle = '#000';
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (info.mods[y * n + x] === '1') g.fillRect((x + q) * k, (y + q) * k, k, k);
    }
    function pcStop() {
      if (!pc) return;
      pc = null;
      inv('sync_stop').catch(() => { });
    }
    function reply(id, obj) { return inv('sync_reply', { id, body: JSON.stringify(obj) }); }
    async function pcRequest({ id, path, body }) {
      if (!pc) return reply(id, { ok: false, err: 'closed' });
      let d = {};
      try { d = JSON.parse(body) || {}; } catch (e) { }
      const s = st();
      if (path === 'hello') {
        pc.code = await inv('sync_code', { key: pc.info.key, token: pc.info.token, pn: String(d.pn || '') });
        pc.phoneName = String(d.device || '').slice(0, 40);
        show(`${head(t('syncPhone'))}<div class="sync-code">${pc.code}</div><p class="sync-wait">${t('syncPickOnPhone')}</p>`);
        return reply(id, { ok: true, pcId: s.pcId });
      }
      if (path === 'confirm') {
        if (Number(d.code) !== pc.code) {
          await reply(id, { ok: false });
          const p = pc; pcStop();
          if (!p) return;
          show(`${head(t('syncPhone'))}<p class="sync-bad">${t('syncWrong')}</p>`, null);
          return;
        }
        pc.confirmed = true;
        show(`${head(t('syncPhone'))}<p class="sync-ok">${t('syncConnected')}</p><p class="sync-wait"><span class="spin"></span>${t('syncPrepPhone')}</p>`);
        const manifest = notebooks.map(nb => ({
          id: nb.id, title: nb.title, color: nb.color, logo: nb.logo || null, notes: isNotesNb(nb),
          created: nb.created, updated: nb.updated, tabs: nb.tabs.filter(x => !x.file).length, snippet: textOf(nb.tabs.filter(x => !x.file).map(x => x.html).join(' ')).slice(0, 80)
        }));
        return reply(id, { ok: true, pcId: s.pcId, manifest, deleted: s.deleted });
      }
      if (!pc.confirmed) return reply(id, { ok: false, err: 'not confirmed' });
      if (path === 'push') {
        if (!pc.pending) pcReview(d);
        return reply(id, { ok: true });
      }
      if (path === 'result') return reply(id, pc.result ? { done: true, ...pc.result } : { done: false });
      if (path === 'bye') {
        await reply(id, { ok: true });
        const r = pc.summary;
        pcStop();
        show(`${head(t('syncDone'))}<p class="sync-ok">${t('syncSummaryPc', r ? r.added : 0, r ? r.sent : 0)}</p><div class="sync-btns"><button class="btn primary" data-a="close">${t('close')}</button></div>`, null)
          .querySelector('[data-a=close]').onclick = () => close();
        renderAfterSync();
        return;
      }
      return reply(id, { ok: false, err: 'path' });
    }
    function renderAfterSync() { if (current) reloadOpen(); else renderHome(); }
    function reloadOpen() {
      editors.forEach(ed => ed.destroy());
      editors.clear();
      $('editorWrap').innerHTML = '';
      renderNbHead();
      switchTab(current.activeTab);
    }
    /** Telefona izmaiņu pārskats datorā: apstiprina pa vienai vai visas */
    function pcReview(d) {
      const s = st();
      pc.pending = d;
      const items = [];
      (d.changes || []).forEach(ch => {
        if (s.deleted.includes(ch.id)) { items.push({ ch, status: 'deleted' }); return; }
        const mine = notebooks.find(n => n.id === ch.id) || (ch.notes ? notebooks.find(isNotesNb) : null);
        const blocks = (ch.tabs || []).reduce((a, tb) => a + tb.blocks.length, 0);
        if (!blocks && mine) return;
        items.push({ ch, mine, blocks, status: 'ask' });
      });
      pc.items = items;
      const ask = items.filter(x => x.status === 'ask');
      if (!ask.length) { pcFinish(); return; }
      const row = (x, i) => {
        const prev = textOf(x.ch.tabs.map(tb => tb.blocks.map(blockText).join(' ')).join(' ')).slice(0, 140);
        const what = x.mine ? t('syncAdded', x.blocks) : t('syncNewItem') + ' · ' + t('tabs', x.ch.tabs.length);
        return `<label class="sync-item"><input type="checkbox" data-i="${i}" checked>
          <span class="si-dot" style="background:${esc(x.ch.color || (x.mine && x.mine.color) || CARD_COLORS[0])}"></span>
          <span class="si-main"><b>${esc(x.mine ? x.mine.title : x.ch.title)}</b><small>${what}</small><em>${esc(prev) || '—'}</em></span></label>`;
      };
      const body = show(`${head(t('syncReviewTitle'), pc.phoneName ? esc(pc.phoneName) : '')}
        <div class="sync-list">${items.map((x, i) => x.status === 'ask' ? row(x, i) : '').join('')}</div>
        <div class="sync-btns"><button class="btn" data-a="none">${t('syncRejectAll')}</button>
        <button class="btn" data-a="sel">${t('syncApproveSel')}</button>
        <button class="btn primary" data-a="all">${t('syncApproveAll')}</button></div>`);
      body.querySelector('[data-a=all]').onclick = () => { items.forEach(x => { if (x.status === 'ask') x.status = 'ok'; }); pcFinish(); };
      body.querySelector('[data-a=none]').onclick = () => { items.forEach(x => { if (x.status === 'ask') x.status = 'rejected'; }); pcFinish(); };
      body.querySelector('[data-a=sel]').onclick = () => {
        body.querySelectorAll('input[data-i]').forEach(c => { items[+c.dataset.i].status = c.checked ? 'ok' : 'rejected'; });
        pcFinish();
      };
    }
    async function pcFinish() {
      const d = pc.pending, s = st();
      if (current) { await flushSave(); }
      let added = 0;
      const status = {};
      for (const x of pc.items) {
        status[x.ch.id] = x.status === 'ask' ? 'rejected' : x.status;
        if (x.status !== 'ok') continue;
        added++;
        let nb = x.mine;
        if (!nb) {
          nb = { ...x.ch, tabs: [] };
          if (x.ch.notes) nb.kind = 'notes';
          delete nb.notes; delete nb.isNew; delete nb.n;
          mergeCats(d.cats);
          if (nb.category && !meta.categories.some(c => c.id === nb.category)) nb.category = null;
          notebooks.push(nb);
        }
        x.ch.tabs.forEach(tb => {
          if (!tb.blocks.length) { if (!x.mine) nb.tabs.push({ id: tb.id, title: tb.title, html: '' }); return; }
          const mt = nb.tabs.find(m => m.id === tb.id && !m.file) || nb.tabs.find(m => m.title === tb.title && !m.file);
          if (mt) { mt.html = mergeInto(mt.html, tb.blocks); if (current === nb) mt._dirty = false; }
          else nb.tabs.push({ id: nb.tabs.some(m => m.id === tb.id) ? uid() : tb.id, title: tb.title, html: mergeInto('', tb.blocks) });
        });
        if (!nb.tabs.length) nb.tabs.push({ id: uid(), title: t('defaultTab'), html: '' });
        if (!nb.tabs.find(m => m.id === nb.activeTab)) nb.activeTab = nb.tabs[0].id;
        nb.updated = Date.now();
        await persist(nb);
      }
      // ko telefons saņem: visus projektus, kas jau ir telefonā, + jaunos, ko tas vēlas
      const have = new Map((d.have || []).map(h => [h.id, h]));
      const want = d.want || {};
      const out = [];
      notebooks.forEach(nb => {
        const h = have.get(nb.id) || (isNotesNb(nb) && d.notesId ? have.get(d.notesId) : null);
        if (h) out.push({ nb: pack(nb, false), as: h.id });
        else if (want[nb.id]) out.push({ nb: pack(nb, want[nb.id] === 'shell'), shell: want[nb.id] === 'shell', as: nb.id });
      });
      if (d.dir === 'toPc') out.length = 0;
      pc.summary = { added, sent: out.filter(o => !have.has(o.as)).length };
      pc.result = { items: status, notebooks: out, cats: meta.categories, deleted: s.deleted.filter(id => have.has(id)) };
      show(`${head(t('syncPhone'))}<p class="sync-ok">${t('syncSentWait')}</p><p class="sync-wait"><span class="spin"></span></p>`);
      renderAfterSync();
    }

    /* ================= TELEFONS ================= */
    let ph = null;
    async function call(path, data) {
      try { return await inv('sync_call', { qr: ph.qr, path, data }); }
      catch (e) {
        const m = String(e);
        const err = new Error(m.startsWith('NOCONN') || /refused|timed out|unreachable|os error/i.test(m) ? t('syncNoConn') : m);
        err.detail = m;
        throw err;
      }
    }
    function phStart() {
      ph = null;
      const b = show(`${head(t('sync'), t('syncPhoneHint'))}
        <div class="sync-btns col"><button class="btn primary big" data-a="scan">${ICON.qr}${t('syncScan')}</button>
        <button class="btn link" data-a="code">${t('syncEnterCode')}</button></div>`, () => { ph = null; });
      b.querySelector('[data-a=scan]').onclick = async () => {
        try {
          try { await inv('plugin:barcode-scanner|request_permissions'); } catch (e) { }
          const A = window.NotePlusAndroid;
          if (A && A.scanQr) {   // savs skeneris (CameraX + iebūvētais ML Kit)
            const v = await new Promise(res => { window.__qrResult = x => { window.__qrResult = null; res(x); }; A.scanQr(); });
            if (v) phConnect(v);
            return;
          }
          const r = await inv('plugin:barcode-scanner|scan', { windowed: false, formats: ['QR_CODE'] });
          if (r && r.content) phConnect(r.content);
        } catch (e) { if (!/cancel/i.test(String(e))) toast(t('syncErr', e)); }
      };
      b.querySelector('[data-a=code]').onclick = async () => {
        const v = await modal({ title: t('syncEnterCode'), input: '', ok: t('syncStart') });
        if (v) phConnect(v);
      };
    }
    const fail = (msg, detail) => show(`${head(t('sync'))}<p class="sync-bad">${esc(msg)}</p>${detail && detail !== msg ? `<p class="sync-small">${esc(detail)}</p>` : ''}<div class="sync-btns"><button class="btn primary" data-a="again">${t('syncAgain')}</button></div>`)
      .querySelector('[data-a=again]').onclick = () => phStart();
    async function phConnect(qr) {
      qr = qr.trim();
      if (!/^NPS1:[^:]+:\d+:[\w-]+:[\w-]+$/.test(qr)) { fail(t('syncBadCode')); return; }
      ph = { qr };
      // Android 17+: bez atļaujas “Piekļuve lokālajam tīklam” savienojums tiek klusi bloķēts
      const lan = window.NotePlusAndroid;
      if (lan && !lan.hasLocalNetwork()) {
        show(`${head(t('sync'))}<p class="sync-wait"><span class="spin"></span>${t('syncLanAsk')}</p>`);
        lan.requestLocalNetwork();
        for (let i = 0; i < 120 && ph && !lan.hasLocalNetwork(); i++) await new Promise(r => setTimeout(r, 500));
        if (!ph) return;
        if (!lan.hasLocalNetwork()) { ph = null; fail(t('syncLanDenied')); return; }
      }
      show(`${head(t('sync'))}<p class="sync-wait"><span class="spin"></span>${t('syncConnecting')}</p>`);
      try {
        const pn = uid() + uid();
        const r = await call('hello', { pn, device: /Android/i.test(navigator.userAgent) ? 'Android' : 'Telefons' });
        if (!r.ok) throw new Error(t('syncEnded'));
        const p = qr.split(':');
        const code = await inv('sync_code', { key: p[4], token: p[3], pn });
        const nums = new Set([code]);
        while (nums.size < 3) nums.add(10 + Math.floor(Math.random() * 90));
        const list = [...nums].sort(() => Math.random() - .5);
        const b = show(`${head(t('syncPickTitle'))}<div class="sync-nums">${list.map(n => `<button class="btn" data-n="${n}">${n}</button>`).join('')}</div>`);
        b.querySelectorAll('[data-n]').forEach(x => x.onclick = () => phConfirm(+x.dataset.n));
      } catch (e) { fail(e.message || e, e.detail); }
    }
    async function phConfirm(n) {
      show(`${head(t('sync'))}<p class="sync-wait"><span class="spin"></span>${t('syncConnecting')}</p>`);
      try {
        const r = await call('confirm', { code: n });
        if (!r.ok) { ph = null; fail(t('syncWrong')); return; }
        ph.pcId = r.pcId; ph.manifest = r.manifest || []; ph.deleted = r.deleted || [];
        await flushSave();
        const s = st();
        const mineIds = new Set(notebooks.map(n => n.id));
        const notesPc = ph.manifest.find(m => m.notes);
        const fresh = ph.manifest.filter(m => !m.notes && !mineIds.has(m.id) && !s.skip.includes(m.id) && !ph.deleted.includes(m.id));
        const outgoing = phChanges();
        phDirection(dir => {
          ph.dir = dir;
          s.dir = dir;
          const f = dir === 'toPc' ? [] : fresh, o = dir === 'toPhone' ? [] : outgoing;
          if (s.pcId !== ph.pcId) phFirst(f, o, notesPc);
          else phPush(o, Object.fromEntries(f.map(m => [m.id, 'full'])));
        });
      } catch (e) { fail(e.message || e, e.detail); }
    }
    /** Virziens: abos / tikai telefons → dators / tikai dators → telefons */
    function phDirection(go) {
      const last = st().dir || 'both';
      const opt = (d, ic, title, sub) => `<button class="sync-dir${d === last ? ' on' : ''}" data-d="${d}"><span class="sd-ic">${ic}</span><span class="sd-t"><b>${title}</b><small>${sub}</small></span></button>`;
      const b = show(`${head(t('syncDirTitle'))}<div class="sync-dirs">
        ${opt('both', '⇄', t('syncDirBoth'), t('syncDirBothSub'))}
        ${opt('toPc', '→', t('syncDirToPc'), t('syncDirToPcSub'))}
        ${opt('toPhone', '←', t('syncDirToPhone'), t('syncDirToPhoneSub'))}</div>`);
      b.querySelectorAll('[data-d]').forEach(x => x.onclick = () => go(x.dataset.d));
    }
    /** Telefona izmaiņas kopš pēdējās sinhronizācijas */
    function phChanges() {
      const out = [];
      notebooks.forEach(nb => {
        if (nb.pcDeleted) return;
        const base = nb.synced ? (nb.syncBase || {}) : {};
        const tabs = nb.tabs.map(tb => ({ id: tb.id, title: tb.title, blocks: additions(tb.html, base[tb.id]) }));
        const n = tabs.reduce((a, tb) => a + tb.blocks.length, 0);
        if (nb.synced && !n) return;
        if (!nb.synced && !n && !isNotesNb(nb) && nb.tabs.length <= 1) { /* tukšs jauns projekts – arī sūtām */ }
        if (!nb.synced && isNotesNb(nb) && !n) return;
        out.push({ id: nb.id, title: nb.title, color: nb.color, logo: nb.logo || null, category: nb.category || null,
          created: nb.created, updated: nb.updated, notes: isNotesNb(nb), isNew: !nb.synced, tabs, n });
      });
      return out;
    }
    function phFirst(fresh, outgoing, notesPc) {
      const rowIn = m => `<div class="sync-item"><input type="checkbox" data-in="${esc(m.id)}" checked>
        <span class="si-dot" style="background:${esc(m.color || CARD_COLORS[0])}"></span>
        <span class="si-main"><b>${esc(m.title)}</b><small>${t('tabs', m.tabs)}</small><em>${esc(m.snippet || '')}</em></span>
        <select data-mode="${esc(m.id)}"><option value="full">${t('syncFull')}</option><option value="shell">${t('syncShell')}</option></select></div>`;
      const rowOut = c => `<label class="sync-item"><input type="checkbox" data-out="${esc(c.id)}" checked>
        <span class="si-dot" style="background:${esc(c.color || CARD_COLORS[0])}"></span>
        <span class="si-main"><b>${esc(c.notes ? t('modeNotes') : c.title)}</b><small>${c.isNew ? t('syncNewItem') : t('syncAdded', c.n)}</small></span></label>`;
      const b = show(`${head(t('syncFirstTitle'))}
        ${fresh.length ? `<h4>${t('syncFromPc')}</h4><div class="sync-list">${fresh.map(rowIn).join('')}</div>` : ''}
        ${outgoing.length ? `<h4>${t('syncToPc')}</h4><div class="sync-list">${outgoing.map(rowOut).join('')}</div>` : ''}
        ${!fresh.length && !outgoing.length && !notesPc ? `<p class="sync-sub">${t('syncNothing')}</p>` : ''}
        <div class="sync-btns"><button class="btn primary" data-a="go">${t('syncStart')}</button></div>`);
      b.querySelector('[data-a=go]').onclick = () => {
        const s = st();
        const want = {};
        b.querySelectorAll('input[data-in]').forEach(c => {
          if (c.checked) want[c.dataset.in] = b.querySelector(`select[data-mode="${CSS.escape(c.dataset.in)}"]`).value;
          else if (!s.skip.includes(c.dataset.in)) s.skip.push(c.dataset.in);
        });
        const keep = new Set([...b.querySelectorAll('input[data-out]')].filter(c => c.checked).map(c => c.dataset.out));
        phPush(outgoing.filter(c => keep.has(c.id)), want, true);
      };
    }
    async function phPush(changes, want, first) {
      const s = st();
      const notes = notebooks.find(isNotesNb);
      const have = notebooks.filter(nb => nb.synced && !nb.pcDeleted).map(nb => ({ id: nb.id, shell: !!nb.syncShell }));
      // piezīmes vienmēr savienotas ar datora piezīmēm
      if (notes && !have.some(h => h.id === notes.id)) have.push({ id: notes.id, shell: false });
      show(`${head(t('sync'))}<p class="sync-wait"><span class="spin"></span>${t('syncWaitPc')}</p>`);
      try {
        const dir = ph.dir || 'both';
        // telefona izmaiņas, kas šoreiz NETIEK sūtītas – tās nedrīkst pārrakstīt ar datora versiju
        const sentIds = new Set(changes.map(c => c.id));
        ph.unsent = new Set(phChanges().filter(c => c.n > 0 && !sentIds.has(c.id)).map(c => c.id));
        await call('push', { changes, have: dir === 'toPc' ? [] : have, want: dir === 'toPc' ? {} : want, notesId: notes ? notes.id : null, first: !!first, dir, cats: meta.categories });
        let r;
        for (let i = 0; i < 600; i++) {   // līdz 10 min gaidām apstiprinājumu datorā
          await new Promise(res => setTimeout(res, 1000));
          if (!ph) return;
          r = await call('result', {});
          if (r.done) break;
        }
        if (!r || !r.done) throw new Error(t('syncEnded'));
        const sum = await phApply(r, changes);
        s.pcId = ph.pcId;
        s.last = Date.now();
        saveMeta();
        try { await call('bye', {}); } catch (e) { }
        ph = null;
        show(`${head(t('syncDone'))}<p class="sync-ok">${t('syncSummaryPhone', sum.sent, sum.got)}</p><div class="sync-btns"><button class="btn primary" data-a="close">${t('close')}</button></div>`)
          .querySelector('[data-a=close]').onclick = () => close();
      } catch (e) { fail(e.message || e, e.detail); }
    }
    async function phApply(r, changes) {
      if (current && appMode !== 'notes') await closeNotebook(true);
      else if (current) await flushSave();
      mergeCats(r.cats);   // kategorijas ar nosaukumiem no datora
      const status = r.items || {};
      const unsent = ph.unsent || new Set();
      let got = 0;
      const sent = changes.filter(c => status[c.id] === 'ok').length;
      const byId = new Map(notebooks.map(n => [n.id, n]));
      const handled = new Set();
      for (const o of (r.notebooks || [])) {
        const pcNb = o.nb;
        let nb = byId.get(o.as);
        const st0 = status[o.as];
        if (!nb) {   // jauns no datora
          nb = { ...pcNb, id: o.as, synced: true, syncShell: !!o.shell };
          nb.tabs.forEach(tb => { tb.html = (tb.html || '').replace(/ data-imp="(\d+)"/g, ' data-sent="$1"'); });
          nb.syncBase = o.shell ? Object.fromEntries(nb.tabs.map(tb => [tb.id, []])) : baseOf(nb);
          if (!nb.tabs.length) nb.tabs = [{ id: uid(), title: t('defaultTab'), html: '' }];
          nb.activeTab = nb.tabs[0].id;
          notebooks.push(nb);
          got++;
        } else if (nb.syncShell || st0 === 'rejected' || st0 === 'ok' && nb.syncShell || unsent.has(nb.id)) {
          // telefona saturs paliek: tukšais projekts, noraidītas vai vēl nenosūtītas izmaiņas
          nb.title = pcNb.title; nb.color = pcNb.color; nb.logo = pcNb.logo;
          if (st0 === 'ok') nb.tabs.forEach(tb => { tb.html = markSent(tb.html, (nb.syncBase || {})[tb.id]); });
          if (!unsent.has(nb.id)) { nb.synced = true; nb.syncBase = baseOf(nb); }
          handled.add(nb.id);
        } else {
          // telefonā – datora (apvienotā) versija; no telefona nākušais teksts paliek atzīmēts kā pārnests
          const keep = { activeTab: nb.activeTab, kind: nb.kind };
          Object.keys(nb).forEach(k => delete nb[k]);
          Object.assign(nb, pcNb, { id: o.as, synced: true });
          if (keep.kind) nb.kind = keep.kind;
          nb.tabs.forEach(tb => { tb.html = (tb.html || '').replace(/ data-imp="(\d+)"/g, ' data-sent="$1"'); });
          nb.syncBase = baseOf(nb);
          nb.activeTab = nb.tabs.find(tb => tb.id === keep.activeTab) ? keep.activeTab : nb.tabs[0].id;
          handled.add(nb.id);
        }
        await persist(nb);
      }
      for (const id of (r.deleted || [])) {
        const nb = byId.get(id);
        if (nb && !nb.pcDeleted) { nb.pcDeleted = true; await persist(nb); }
      }
      // nosūtītie, ko dators neatgrieza (režīms “Telefons → Dators”, jauni projekti): telefonā saturs paliek, nosūtītais tiek atzīmēts
      for (const c of changes) {
        const nb = byId.get(c.id);
        if (!nb || handled.has(c.id)) continue;
        const s0 = status[c.id];
        if (s0 === 'deleted') nb.pcDeleted = true;
        else if (s0 === 'ok') {
          const base = nb.synced ? (nb.syncBase || {}) : {};
          nb.tabs.forEach(tb => { tb.html = markSent(tb.html, base[tb.id]); });
          nb.synced = true; nb.syncBase = baseOf(nb);
        } else if (s0) { nb.synced = true; nb.syncBase = baseOf(nb); }
        else continue;
        await persist(nb);
      }
      saveMeta();
      if (current) reloadOpen(); else renderHome();
      return { sent, got };
    }

    /* ---------- notikumi ---------- */
    if (Store.isTauri && window.__TAURI__.event) {
      window.__TAURI__.event.listen('sync-req', e => pcRequest(e.payload).catch(err => console.warn('sync', err)));
      window.__TAURI__.event.listen('sync-end', e => {
        if (!pc) return;
        pc = null;
        show(`${head(t('syncPhone'))}<p class="sync-bad">${e.payload === 'idle' ? t('syncIdle') : t('syncEnded')}</p>`, null);
      });
    }
    return {
      open: () => isMobile() ? phStart() : pcStart(),
      close, isOpen,
      /** datorā dzēsts projekts – telefons to atzīmēs kā dzēstu un vairs nesūtīs */
      deleted(nb) {
        if (isMobile()) { if (nb.synced) { const s = st(); if (!s.skip.includes(nb.id)) s.skip.push(nb.id); } return; }
        const s = st();
        if (!s.deleted.includes(nb.id)) { s.deleted.push(nb.id); }
      }
    };
  })();

  /* ================= TELEFONS ================= */
  const MOBILE = /Android|iPhone|iPad/i.test(navigator.userAgent);
  if (MOBILE) {
    const root = document.documentElement;
    root.classList.add('mobile');
    // statusa joslas augstums (ja WebView nedod env(safe-area-inset-top))
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;left:0;top:0;width:1px;visibility:hidden;height:env(safe-area-inset-top,0px)';
    document.body.appendChild(probe);
    if (!probe.offsetHeight) root.style.setProperty('--sat', '30px');
    probe.style.height = 'env(safe-area-inset-bottom,0px)';
    if (!probe.offsetHeight) root.style.setProperty('--sab', '14px');
    probe.remove();
    // esošās vadīklas pārceļam telefona joslā – loģika paliek tā pati
    document.querySelector('.m-slot').append($('backBtn'), $('nbTitle'));
    document.querySelector('.m-upd-slot').append($('updBtn'));
    $('mSearch').append(document.querySelector('.titlebar .search'));
    /* rīkjosla: retāk lietotās pogas zem grupām, lai viss ietilpst šaurā ekrānā bez bīdīšanas */
    const tb = $('toolbar'), q = s => tb.querySelector(s);
    const group = (icon, title, nodes, cls = '') => {
      const d = document.createElement('div');
      d.className = 'dd tb-group';
      d.innerHTML = `<button data-dd="g" data-i18n-title="${title}">${icon}</button><div class="dd-menu tb-menu ${cls}"></div>`;
      d.lastElementChild.append(...nodes);
      return d;
    };
    const cmds = ['italic', 'underline', 'strikeThrough'].map(c => q(`[data-cmd=${c}]`));
    const lists = ['ul', 'ol', 'ola', 'check'].map(a => q(`[data-act=${a}]`));
    const codes = ['inlinecode', 'code', 'cmd'].map(a => q(`[data-act=${a}]`));
    const col = (key, pal) => {
      const c = document.createElement('div');
      c.className = 'pal-col';
      c.innerHTML = `<b data-i18n="${key}"></b>`;
      pal.classList.remove('dd-menu');
      c.appendChild(pal);
      return c;
    };
    const oldDd = [$('forePal').parentNode, $('backPal').parentNode];
    const colors = document.createElement('div');
    colors.className = 'dd tb-colors';
    colors.innerHTML = '<button data-dd="g" data-i18n-title="gColor" class="color-btn"><span class="a-letter">A</span></button><div class="dd-menu"></div>';
    colors.firstElementChild.append($('foreSwatch'), $('backSwatch'));
    colors.lastElementChild.append(col('colText', $('forePal')), col('colBack', $('backPal')));
    const fontB = $('fontBtn');
    fontB.dataset.i18nTitle = 'monoFont';
    fontB.innerHTML = '<span style="font-family:var(--font-mono)">mono</span>';
    const size = group('Aa', 'gSize', [], 'tb-size');
    size.lastElementChild.innerHTML = '<button data-zoom="-0.1">A−</button><button data-zoom="0" id="mZoomVal"></button><button data-zoom="0.1">A+</button>';
    size.lastElementChild.append(fontB);
    const keep = [$('blockSel'), q('[data-cmd=bold]'),
      group('<span class="g-style">I<u>U</u></span>', 'gStyle', cmds), colors, q('[data-cmd=removeFormat]'),
      group(lists[0].innerHTML, 'gList', lists), group(codes[0].innerHTML, 'gCode', codes),
      q('[data-act=image]'), $('tblPick').parentNode, q('[data-act=hr]'), size];
    oldDd.forEach(d => d.remove());
    tb.replaceChildren(...keep);
    applyLang();
    applyZoom();
    /* attēli: stāvus – ieraksta apakšā, guļus – sānu joslā (screen.orientation, lai tastatūra to nemaina) */
    const orient = () => {
      const so = screen.orientation && screen.orientation.type;
      const land = so ? so.startsWith('landscape') : screen.width > screen.height;
      if (land !== root.classList.contains('land')) document.querySelectorAll('.dd.open').forEach(d => d.classList.remove('open'));
      root.classList.toggle('land', land);
      editors.forEach(x => x.refresh());
      if (root.classList.contains('kb')) requestAnimationFrame(showCaret);
    };
    /* tastatūra (izsauc MainActivity.kt): rinda ar kursoru paliek redzama virs tās */
    const showCaret = () => {
      const ed = Editor.active, s = getSelection();
      if (!current || !ed || !s.rangeCount || !ed.ed.contains(s.focusNode)) return;
      const n = s.focusNode;
      const c = s.getRangeAt(0).getClientRects()[0] || (n.nodeType === 1 ? n : n.parentNode).getBoundingClientRect();
      const p = ed.page.getBoundingClientRect();
      if (c.bottom > p.bottom - 10) ed.page.scrollTop += c.bottom - p.bottom + 24;
      else if (c.top < p.top) ed.page.scrollTop -= p.top - c.top + 10;
    };
    window.__npKb = open => { root.classList.toggle('kb', open); requestAnimationFrame(orient); };
    orient();
    if (screen.orientation) screen.orientation.addEventListener('change', orient);
    window.addEventListener('resize', orient);
    const setSearch = open => {
      $('mSearch').classList.toggle('hidden', !open);
      $('mSearchBtn').classList.toggle('on', open);
      if (open) {
        if ($('search').value) $('search').dispatchEvent(new Event('input'));
        setTimeout(() => $('search').focus(), 30);
      } else { searchPause(); $('search').blur(); }
    };
    $('mSearchBtn').onclick = () => setSearch($('mSearch').classList.contains('hidden'));
    $('mSyncBtn').onclick = () => SyncX.open();
    document.querySelectorAll('.mode-sw [data-m=projects]').forEach(x => { x.dataset.i18n = 'modeForPc'; x.textContent = t('modeForPc'); });
    $('mMenuBtn').onclick = () => {
      const r = $('mMenuBtn').getBoundingClientRect();
      const dark = document.documentElement.dataset.theme === 'dark';
      const items = [
        { label: dark ? t('themeLight') : t('themeDark'), icon: dark ? ICON.sun : ICON.moon, action: () => $('themeBtn').click() },
        { label: t('language') + ` · <b>${I18n.lang.toUpperCase()}</b>`, icon: ICON.globe, action: () => {
          menu(r.right, r.bottom + 4, Object.entries(I18n.LANGS).map(([code, l]) => ({
            label: `<b class="lang-code${code === I18n.lang ? ' on' : ''}">${code.toUpperCase()}</b>${l.name}`,
            action: () => { I18n.setLang(code); pref.set('lang', code); applyLang(); }
          })));
        } }
      ];
      if (current) items.push({ label: t('export'), icon: ICON.md, action: () => $('exportBtn').click() });
      items.push('-', { label: t('about'), icon: ICON.info, action: () => $('aboutBtn').click() });
      menu(r.right, r.bottom + 4, items);
    };
  }

  loadAll().then(async () => {
    const onFocus = () => { checkInbox(); const f = activeFile(); if (f) refreshFile(f); };
    window.addEventListener('focus', onFocus);
    if (win && !isMobileUI()) win.onFocusChanged(e => { if (e.payload) onFocus(); });   // WebView “focus” ne vienmēr atnāk
    await offerRestoreIfEmpty();   // pirms sūtījumiem: atjaunošana aizstāj visas piezīmes
    await checkInbox();
    setInterval(checkInbox, 1500);
    if (appMode === 'notes' && !current) setAppMode('notes', true);
    autoBackup();                              // startā – iepriekšējās sesijas stāvoklis
    setInterval(autoBackup, 20 * 60 * 1000);   // un ik pēc 20 min (tikai, ja kas mainījies)
  });
})();
