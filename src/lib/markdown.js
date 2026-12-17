// src/lib/markdown.js — tiny Markdown parser for AI answers (code blocks, tables, headings, lists,
// paragraphs, **bold** and `code`). Shared by the Code Playground and the text tools.
// Produces plain data; components render it with React (no innerHTML, so no XSS).

export function inlineParts(text) {
  const parts = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push({ t: 'text', v: text.slice(last, m.index) });
    parts.push(m[0].startsWith('**') ? { t: 'bold', v: m[0].slice(2, -2) } : { t: 'code', v: m[0].slice(1, -1) });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ t: 'text', v: text.slice(last) });
  return parts;
}

export function parseMarkdown(src) {
  const lines = String(src || '').replace(/\r/g, '').split('\n');
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const ln = lines[i];
    if (/^```/.test(ln)) {
      const buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++; blocks.push({ type: 'code', text: buf.join('\n') }); continue;
    }
    if (/^\s*\|.*\|\s*$/.test(ln)) {
      const rows = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) { rows.push(lines[i].trim().slice(1, -1).split('|').map((c) => c.trim())); i++; }
      const data = rows.filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c)));
      if (data.length) blocks.push({ type: 'table', head: data[0], rows: data.slice(1) });
      continue;
    }
    const h = ln.match(/^(#{1,4})\s+(.*)$/);
    if (h) { blocks.push({ type: 'heading', text: h[2] }); i++; continue; }
    if (/^\s*([-*•]|\d+[.)])\s+/.test(ln)) {
      const items = [];
      while (i < lines.length && /^\s*([-*•]|\d+[.)])\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*([-*•]|\d+[.)])\s+/, '')); i++; }
      blocks.push({ type: 'list', items }); continue;
    }
    if (!ln.trim()) { i++; continue; }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^```|^#{1,4}\s|^\s*\|/.test(lines[i]) && !/^\s*([-*•]|\d+[.)])\s+/.test(lines[i])) para.push(lines[i++]);
    blocks.push({ type: 'para', text: para.join(' ') });
  }
  return blocks;
}
