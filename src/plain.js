/* Vienkārša teksta redaktors failam piesaistītai cilnei (textarea): bez formatējuma, tabulācijas un tukšās rindas paliek kā failā.
 * Tāda pati saskarne kā Editor.create objektam, lai app.js abus lieto vienādi.
 * Cilnes html ir viens koda bloks – tā to saprot eksports, rezerves kopijas un vecākas versijas. */
const PlainEditor = (() => {
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // HTML lasītājs <pre> sākumā vienu jaunu rindu izmet, tāpēc to pieliekam
  const wrap = text => `<div class="cblock" data-kind="code" contenteditable="false"><pre contenteditable="true" spellcheck="false">\n${esc(text)}</pre></div>`;
  const unwrap = html => {
    const tp = document.createElement('template');
    tp.innerHTML = html || '';
    const pre = tp.content.querySelector('pre');
    return pre ? pre.textContent : tp.content.textContent;
  };

  /* --- noformēta .txt cilne (Editor): teksts ⇄ html, rinda = <div>, atstarpes paliek (CSS pre-wrap) --- */
  const toRich = text => text.split('\n').map(l => `<div>${esc(l) || '<br>'}</div>`).join('');
  const BLOCKS = 'div,p,ul,ol,table,h1,h2,h3,h4,h5,h6,hr,pre';
  const frag = html => { const tp = document.createElement('template'); tp.innerHTML = html || ''; return tp.content; };
  /** Tikai teksts: parastas rindas precīzi, saraksti un tabulas kā eksportā, attēli netiek iekļauti */
  function richText(html) {
    const root = frag(html), out = [];
    root.querySelectorAll('.img-wrap, .np-simg, img, button').forEach(x => x.remove());
    const walk = el => {
      if (el.nodeType === 3) { out.push(el.data); return; }
      if (el.nodeType !== 1) return;
      const pre = el.matches('.cblock') ? el.querySelector('pre') : null;
      if (!pre && !el.matches('div,p,span,b,i,u,s,code,a,font,br')) { out.push(Exporter.nodesToText([el])); return; }
      if (!pre && [...el.children].some(c => c.matches(BLOCKS))) { [...el.childNodes].forEach(walk); return; }
      const c = (pre || el).cloneNode(true);
      if (c.lastChild && c.lastChild.nodeName === 'BR') c.lastChild.remove();   // <br> rindas beigās neko nepievieno
      c.querySelectorAll('br').forEach(b => b.replaceWith('\n'));
      out.push(c.textContent);
    };
    [...root.childNodes].forEach(walk);
    return out.join('\n');
  }
  const FORMAT = 'b,strong,i,em,u,s,strike,del,code,font,h1,h2,h3,ul,ol,table,hr,img,a,.cblock,span[style]';
  /** Vai ir kas tāds, ko .txt failā saglabāt nevar */
  const hasFormat = html => !!frag(html).querySelector(FORMAT);
  /** html bez attēliem (eksportam uz txt) */
  const noImages = html => { const d = document.createElement('div'); d.append(frag(html)); d.querySelectorAll('.img-wrap, .np-simg, img').forEach(x => x.remove()); return d.innerHTML; };

  function create(html, opts) {
    const page = document.createElement('div');
    page.className = 'page plain';
    page.innerHTML = '<div class="pl-inner"><div class="pl-gutter"></div><div class="pl-box"><div class="pl-cur"></div>' +
      '<pre class="pl-mirror" aria-hidden="true"></pre><textarea class="pl-text" wrap="off" spellcheck="false" autocomplete="off"></textarea></div></div>';
    const gutter = page.querySelector('.pl-gutter');
    const cur = page.querySelector('.pl-cur');
    const mirror = page.querySelector('.pl-mirror');   // nosaka izmēru un rāda meklēšanas iezīmes
    const ta = page.querySelector('textarea');
    const mirrorText = mirror.appendChild(document.createTextNode(''));
    ta.value = unwrap(html);
    ta.setSelectionRange(0, 0);

    let lines = 0, shown = null, raf = 0;
    function draw() {
      raf = 0;
      const v = ta.value;
      if (v !== shown) {
        shown = v;
        mirrorText.nodeValue = v + '\n';
        const n = v.split('\n').length;
        if (n !== lines) { lines = n; gutter.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n'); }
        if (opts.onText) opts.onText();
      }
      paintCur();
    }
    function row() { return ta.value.slice(0, ta.selectionDirection === 'backward' ? ta.selectionStart : ta.selectionEnd).split('\n').length; }
    function paintCur() {
      const cs = getComputedStyle(ta), lh = parseFloat(cs.lineHeight);
      if (lh) { cur.style.height = lh + 'px'; cur.style.top = parseFloat(cs.paddingTop) + (row() - 1) * lh + 'px'; }
      if (opts.onStats) opts.onStats(stats());
    }
    function stats() {
      const v = ta.value;
      return { lines: v.split('\n').length, words: (v.match(/\S+/g) || []).length, chars: v.replace(/\n/g, '').length, cur: row() };
    }
    const refresh = () => { if (!raf) raf = requestAnimationFrame(draw); };

    ta.addEventListener('input', () => { opts.onChange(); refresh(); });
    ['keyup', 'mouseup', 'select', 'focus'].forEach(ev => ta.addEventListener(ev, refresh));
    const images = dt => [...(dt ? dt.files : [])].filter(f => f.type.startsWith('image/'));
    ta.addEventListener('paste', e => {
      const f = images(e.clipboardData);
      if (f.length && !e.clipboardData.getData('text/plain')) { e.preventDefault(); opts.onImages(f); }
    });
    ta.addEventListener('drop', e => {
      const f = images(e.dataTransfer);
      if (f.length) { e.preventDefault(); opts.onImages(f); }
    });
    ta.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey) {
        const cmd = !e.shiftKey ? { KeyB: 'bold', KeyI: 'italic', KeyU: 'underline' }[e.code] : e.code === 'KeyX' ? 'strikeThrough' : null;
        if (cmd) { e.preventDefault(); opts.onFormat(cmd); return; }
      }
      if (e.key !== 'Tab' || e.ctrlKey || e.altKey || e.metaKey) return;
      e.preventDefault();
      const v = ta.value, s = ta.selectionStart, en = ta.selectionEnd;
      if (!e.shiftKey && !v.slice(s, en).includes('\n')) { document.execCommand('insertText', false, '\t'); return; }
      // vairākas rindas (vai Shift+Tab): atkāpe visām iezīmētajām rindām
      const from = v.lastIndexOf('\n', s - 1) + 1;
      const last = en > s && v[en - 1] === '\n' ? en - 1 : en;
      const nl = v.indexOf('\n', last), to = nl < 0 ? v.length : nl;
      const old = v.slice(from, to);
      const neu = old.split('\n').map(l => e.shiftKey ? l.replace(/^(\t| {1,4})/, '') : l && '\t' + l).join('\n');
      if (neu === old) return;
      ta.setSelectionRange(from, to);
      document.execCommand(neu ? 'insertText' : 'delete', false, neu);
      if (s === en) { const p = Math.max(from, s + neu.length - old.length); ta.setSelectionRange(p, p); }
      else ta.setSelectionRange(from, from + neu.length);
    });

    const nop = () => { };
    return {
      page, ed: ta, plain: true, findRoot: mirror, opts,
      html: () => wrap(ta.value),
      text: () => ta.value,
      sel: () => [ta.selectionStart, ta.selectionEnd],
      setText(v) {
        const p = Math.min(ta.selectionStart, v.length), top = page.scrollTop;
        ta.value = v;
        ta.setSelectionRange(p, p);
        draw();
        page.scrollTop = top;
      },
      select(a, b) { ta.focus({ preventScroll: true }); ta.setSelectionRange(a, b); },
      focus() { ta.focus({ preventScroll: true }); },
      refresh, stats,
      updateCurrent: refresh,
      destroy() { cancelAnimationFrame(raf); },
      api: { changed: nop, clearCopied: nop, clearImported: nop, copyRich: () => null, hasInlineImgs: () => false }
    };
  }
  return { create, wrap, unwrap, toRich, richText, hasFormat, noImages };
})();
