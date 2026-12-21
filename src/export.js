/* HTML -> Markdown / vienkāršs teksts (eksportam un teksta bloku kopēšanai).
 * Attēliem: ctx.images saraksts; ceļā ievieto {{IMGDIR}}, ko Rust aizvieto ar īsto mapes nosaukumu. */
const Exporter = (() => {
  const NL = '\n';

  function wrap(s, mk) {
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
    return m[2] ? m[1] + mk + m[2] + mk + m[3] : s;
  }

  function imgRef(wrapEl, ctx) {
    const img = wrapEl.tagName === 'IMG' ? wrapEl : wrapEl.querySelector('img');
    if (!img || !ctx || !ctx.images) return ctx && ctx.md ? '' : '[' + t('image1') + ']';
    const m = (img.getAttribute('src') || '').match(/^data:image\/([a-z+]+);base64,(.*)$/i);
    if (!m) return '';
    const ext = m[1].toLowerCase().replace('jpeg', 'jpg').replace('svg+xml', 'svg');
    const name = `${ctx.images.length + 1}.${ext}`;
    ctx.images.push({ name, data: m[2] });
    const path = `{{IMGDIR}}/${name}`;
    return ctx.md ? `![${name}](<${path}>)` : `[${t('image1')}: ${path}]`;
  }

  /** Rindas sānu joslas attēli (v0.6.2) – eksportā rindas beigās; teksta kopēšanā (bez ctx.images) – izlaižam */
  function sideRefs(el, ctx) {
    if (!ctx || !ctx.images || el.nodeType !== 1) return '';
    const host = el.tagName === 'TR' ? el.cells[0] : el;
    if (!host) return '';
    const refs = [...host.children].filter(c => c.classList.contains('np-simg')).map(sp => imgRef(sp, ctx)).filter(Boolean);
    return refs.length ? ' ' + refs.join(' ') : '';
  }

  function inline(node, ctx) {
    let out = '';
    for (const n of node.childNodes) {
      if (n.nodeType === 3) { out += n.textContent.replace(/ /g, ' '); continue; }
      if (n.nodeType !== 1) continue;
      const tag = n.tagName;
      if (tag === 'BR') { out += NL; continue; }
      if (tag === 'UL' || tag === 'OL' || tag === 'svg' || tag === 'BUTTON' || n.classList.contains('np-simg')) continue;
      if (n.classList.contains('img-wrap') || tag === 'IMG') { out += imgRef(n, ctx); continue; }
      if (tag === 'DIV' || tag === 'P') { if (out && !out.endsWith(NL)) out += NL; out += inline(n, ctx); continue; }
      let inner = inline(n, ctx);
      if (ctx.md) {
        const st = n.style;
        if (tag === 'CODE') inner = '`' + n.textContent + '`';
        else {
          if (tag === 'S' || tag === 'STRIKE' || tag === 'DEL' || /line-through/.test(st.textDecoration || '')) inner = wrap(inner, '~~');
          if (tag === 'I' || tag === 'EM' || st.fontStyle === 'italic') inner = wrap(inner, '*');
          if (tag === 'B' || tag === 'STRONG' || st.fontWeight === 'bold' || +st.fontWeight >= 600) inner = wrap(inner, '**');
        }
      }
      out += inner;
    }
    return out;
  }

  function letter(i, upper) {
    let s = '';
    while (i > 0) { i--; s = String.fromCharCode(97 + (i % 26)) + s; i = Math.floor(i / 26); }
    return upper ? s.toUpperCase() : s;
  }

  function roman(n) {
    let s = '';
    [[10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']].forEach(([v, r]) => { while (n >= v) { s += r; n -= v; } });
    return s;
  }

  function listLines(list, depth, ctx, out) {
    const isOl = list.tagName === 'OL';
    const check = list.classList.contains('check');
    let idx = +(list.getAttribute('start') || 1);
    const pad = '   '.repeat(depth);
    for (const ch of list.children) {
      if (ch.tagName === 'UL' || ch.tagName === 'OL') { listLines(ch, depth + 1, ctx, out); continue; }
      if (ch.tagName !== 'LI') continue;
      let mark;
      if (check) mark = (ctx.md ? '- ' : '') + (ch.classList.contains('done') ? '[x] ' : '[ ] ');
      else if (isOl) {
        const a = list.classList.contains('alpha') ? letter(idx, false) : list.classList.contains('alpha-up') ? letter(idx, true)
          : depth % 3 === 1 ? letter(idx, false) : depth % 3 === 2 ? roman(idx) : idx;
        mark = a + '. ';
      } else mark = '- ';
      idx++;
      const text = (inline(ch, ctx) + sideRefs(ch, ctx)).split(NL).join(NL + pad + ' '.repeat(mark.length));
      out.push({ k: 'list', s: pad + mark + text });
      ch.querySelectorAll(':scope > ul, :scope > ol').forEach(sub => listLines(sub, depth + 1, ctx, out));
    }
  }

  function blocks(nodes, ctx) {
    const out = [];
    for (const el of nodes) {
      if (el.nodeType === 3) { if (el.textContent.trim()) out.push({ k: 'text', s: el.textContent }); continue; }
      if (el.nodeType !== 1) continue;
      const tag = el.tagName;
      if (el.classList.contains('cblock')) {
        const pre = el.querySelector('pre');
        let code = '';
        if (pre) {
          const c = pre.cloneNode(true);
          c.querySelectorAll('br').forEach(b => b.replaceWith(NL));
          c.querySelectorAll('div').forEach(d => d.before(NL));
          code = c.textContent.replace(/^\n/, '').replace(/\n$/, '');
        }
        if (ctx.md) out.push({ k: 'code', s: '```' + (el.dataset.kind === 'cmd' ? 'sh' : '') + NL + code + NL + '```' });
        else out.push({ k: 'code', s: code });
        const sr = sideRefs(el, ctx).trim();
        if (sr) out.push({ k: 'text', s: sr });
      } else if (tag === 'UL' || tag === 'OL') {
        listLines(el, 0, ctx, out);
      } else if (tag === 'TABLE' || tag === 'TBODY' || tag === 'THEAD' || tag === 'TR') {
        const rows = tag === 'TR' ? [el] : [...el.querySelectorAll('tr')];
        const cells = rows.map(tr => [...tr.children].filter(c => /^T[DH]$/.test(c.tagName))
          .map((td, i) => (inline(td, ctx) + (i ? '' : sideRefs(tr, ctx))).replace(/\s*\n\s*/g, ' ').trim()));
        if (!cells.length) continue;
        if (ctx.md) {
          const n = Math.max(...cells.map(r => r.length));
          const line = r => '| ' + Array.from({ length: n }, (_, i) => (r[i] || '').replace(/\|/g, '\\|')).join(' | ') + ' |';
          out.push({ k: 'table', s: [line(cells[0]), '|' + ' --- |'.repeat(n), ...cells.slice(1).map(line)].join(NL) });
        } else cells.forEach(r => out.push({ k: 'table', s: r.join(' | ') }));
      } else if (/^H[1-6]$/.test(tag)) {
        const t = (inline(el, ctx) + sideRefs(el, ctx)).trim();
        out.push({ k: 'head', s: ctx.md ? '#'.repeat(+tag[1]) + ' ' + t : t });
      } else if (tag === 'HR') {
        out.push({ k: 'hr', s: ctx.md ? '---' : '----------' });
      } else {
        const sr = sideRefs(el, ctx);
        const t = sr ? inline(el, ctx).replace(/\s+$/, '') + sr : inline(el, ctx);
        if (!t.trim()) out.push({ k: 'empty', s: '' });
        else t.split(NL).forEach(line => out.push({ k: 'text', s: line }));
      }
    }
    // salīmē rindas
    const lines = [];
    out.forEach((b, i) => {
      const prev = out[i - 1];
      if (ctx.md && prev && prev.k !== 'empty' && b.k !== 'empty' && (prev.k !== b.k || b.k === 'code' || b.k === 'head')) lines.push('');
      if (ctx.md && prev && prev.k === 'text' && b.k === 'text') lines[lines.length - 1] += '  ';
      lines.push(b.s);
    });
    return lines.join(NL).replace(/\n{3,}/g, NL + NL);
  }

  function htmlToNodes(html) {
    const t = document.createElement('template');
    t.innerHTML = html || '';
    return [...t.content.childNodes];
  }

  return {
    /** Teksts no redaktora elementiem (teksta bloka kopēšana) */
    nodesToText(nodes) { return blocks(nodes, { md: false }); },
    /** Viena cilne -> {text, images} */
    convert(html, md, ctx) {
      ctx = ctx || { md, images: [] };
      return { text: blocks(htmlToNodes(html), ctx), images: ctx.images };
    }
  };
})();
