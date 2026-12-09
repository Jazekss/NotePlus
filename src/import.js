/* Imports: .txt / .md -> Note+ HTML.
 * Markdown: virsraksti, saraksti (arī ligzdoti, a./1./- / [ ]), koda bloki, tabulas, līnija, **treknraksts** u.c.
 * Teksts: katra rinda = rinda; “1. ”, “- ”, “a. ” rindas sākumā kļūst par sarakstiem (kā rakstot). */
const Importer = (() => {
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TEXT_EXT = /\.(txt|md|markdown|text|log)$/i;

  /** Faila nolasīšana: UTF-8 (ar/bez BOM), UTF-16, citādi Windows-1257 (Notepad++ ANSI latviešu teksts) */
  async function readFile(file) {
    const buf = new Uint8Array(await file.arrayBuffer());
    if (buf[0] === 0xFF && buf[1] === 0xFE) return new TextDecoder('utf-16le').decode(buf);
    if (buf[0] === 0xFE && buf[1] === 0xFF) return new TextDecoder('utf-16be').decode(buf);
    try { return new TextDecoder('utf-8', { fatal: true }).decode(buf).replace(/^﻿/, ''); }
    catch (e) { return new TextDecoder('windows-1257').decode(buf); }
  }

  function inline(s, md) {
    s = esc(s);
    if (!md) return s;
    const codes = [];
    s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
    s = s.replace(/!\[([^\]]*)\]\(<?([^)>]*)>?\)/g, (_, alt, src) => `[${alt || src}]`)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '$1 ($2)')
      .replace(/\*\*([^*]+)\*\*|__([^_]+)__/g, (_, a, b) => `<b>${a || b}</b>`)
      .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<i>$2</i>')
      .replace(/(^|[^_\w])_([^_\s][^_]*?)_(?!\w)/g, '$1<i>$2</i>')
      .replace(/~~([^~]+)~~/g, '<s>$1</s>');
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[+i]}</code>`);
  }

  // saraksta rinda: atkāpe, marķieris, teksts
  function listItem(line) {
    const m = line.match(/^(\s*)([-*+•]|\d{1,5}[.)]|[a-zA-Z][.)])\s+(.*)$/);
    if (!m) return null;
    const indent = m[1].replace(/\t/g, '    ').length;
    let mark = m[2], text = m[3], type, start = 1, cls = '';
    if (/^[-*+•]$/.test(mark)) {
      const c = text.match(/^\[([ xX])\]\s*(.*)$/);
      if (c) return { indent, type: 'ul', cls: 'check', done: c[1] !== ' ', text: c[2] };
      type = 'ul';
    } else if (/^\d/.test(mark)) { type = 'ol'; start = parseInt(mark, 10); }
    else {
      // viens burts + punkts: “a. ” – saraksts; garāks vārds ar punktu nav saraksts
      type = 'ol';
      cls = mark[0] === mark[0].toLowerCase() ? 'alpha' : 'alpha-up';
      start = mark.toLowerCase().charCodeAt(0) - 96;
    }
    return { indent, type, cls, start, text };
  }

  function buildList(items, md) {
    // items: [{indent, type, cls, start, text, done}] -> ligzdots HTML
    let html = '';
    const stack = [];   // {indent, tag}
    const open = it => {
      const tag = it.type === 'ol' ? 'ol' : 'ul';
      const attrs = (it.cls ? ` class="${it.cls}"` : '') + (tag === 'ol' && it.start > 1 ? ` start="${it.start}"` : '');
      html += `<${tag}${attrs}>`;
      stack.push({ indent: it.indent, tag });
    };
    items.forEach((it, i) => {
      if (!stack.length) open(it);
      else {
        const top = stack[stack.length - 1];
        if (it.indent > top.indent) open(it);
        else {
          while (stack.length > 1 && it.indent < stack[stack.length - 1].indent) html += `</li></${stack.pop().tag}>`;
          html += '</li>';
          const cur = stack[stack.length - 1];
          const tag = it.type === 'ol' ? 'ol' : 'ul';
          if (cur.tag !== tag) { html += `</${stack.pop().tag}>`; open(it); }
        }
      }
      html += `<li${it.done ? ' class="done"' : ''}>${inline(it.text, md) || '<br>'}`;
    });
    while (stack.length) html += `</li></${stack.pop().tag}>`;
    return html;
  }

  function tableRow(line) {
    let s = line.trim();
    if (!s.startsWith('|')) return null;
    s = s.replace(/^\|/, '').replace(/\|$/, '');
    return s.split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));
  }

  function toHtml(text, md) {
    const lines = text.replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      // koda bloks ```lang
      let m;
      if (md && (m = line.match(/^\s*```\s*([\w+-]*)\s*$/))) {
        const lang = m[1].toLowerCase();
        const body = [];
        i++;
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) body.push(lines[i++]);
        i++;
        const kind = /^(sh|bash|shell|cmd|powershell|ps1?|bat|console|zsh)$/.test(lang) ? 'cmd' : 'code';
        out.push(`<div class="cblock" data-kind="${kind}" contenteditable="false"><pre contenteditable="true" spellcheck="false">${esc(body.join('\n'))}</pre></div>`);
        continue;
      }
      // tabula | a | b |
      if (md && tableRow(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
        const rows = [tableRow(line)];
        i += 2;
        while (i < lines.length && tableRow(lines[i])) rows.push(tableRow(lines[i++]));
        const n = Math.max(...rows.map(r => r.length));
        out.push('<table class="np-table" style="width:' + n * 140 + 'px"><colgroup>' + '<col style="width:140px">'.repeat(n) + '</colgroup><tbody>' +
          rows.map((r, ri) => '<tr>' + Array.from({ length: n }, (_, k) => {
            const c = inline(r[k] || '', md) || '<br>';
            return `<td>${ri === 0 ? `<b>${c}</b>` : c}</td>`;
          }).join('') + '</tr>').join('') + '</tbody></table>');
        continue;
      }
      // saraksts (vairākas rindas pēc kārtas)
      if (listItem(line)) {
        const items = [];
        while (i < lines.length && listItem(lines[i])) items.push(listItem(lines[i++]));
        out.push(buildList(items, md));
        continue;
      }
      if (md && (m = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/))) {
        const lvl = Math.min(3, m[1].length);
        out.push(`<h${lvl}>${inline(m[2], md)}</h${lvl}>`);
      } else if (md && /^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) {
        out.push('<hr>');
      } else if (md && /^\s*>\s?/.test(line)) {
        out.push(`<div><i>${inline(line.replace(/^\s*>\s?/, ''), md) || '<br>'}</i></div>`);
      } else {
        const t = md ? line.replace(/ {2,}$/, '') : line;
        out.push(`<div>${t.trim() ? inline(t, md).replace(/^ +/, s => '&nbsp;'.repeat(s.length)).replace(/\t/g, '&nbsp;&nbsp;&nbsp;&nbsp;') : '<br>'}</div>`);
      }
      i++;
    }
    // beigu tukšās rindas
    while (out.length > 1 && out[out.length - 1] === '<div><br></div>') out.pop();
    return out.join('');
  }

  return {
    isText: f => TEXT_EXT.test(f.name) || f.type === 'text/plain' || f.type === 'text/markdown',
    async fileToNote(file) {
      if (file.size > 10 * 1024 * 1024) throw new Error(file.name + ': > 10 MB');
      const text = await readFile(file);
      const md = /\.(md|markdown)$/i.test(file.name) || file.type === 'text/markdown';
      return { title: file.name.replace(/\.[^.]+$/, '') || file.name, html: toHtml(text, md) };
    },
    toHtml
  };
})();
