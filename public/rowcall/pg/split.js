// Statements of a PostgreSQL script. Knows '…', E'…', "…", $tag$…$tag$, comments and COPY … FROM stdin of pg_dump.
export function pieces(sql) {
  const out = []; let i = 0, a = 0; const n = sql.length; const add = e => { let s = a; for (;;) { const m = /^(?:\s+|--[^\n]*(?:\n|$))/.exec(sql.slice(s, e)); if (!m || !m[0]) break; s += m[0].length; } const t = sql.slice(s, e).trimEnd(); if (t && !/^\/\*[^]*\*\/$/.test(t)) out.push({ text: t, s, e: s + t.length }); };
  while (i < n) { const c = sql[i]; if (c === "'" ) { const esc = /[eE]/.test(sql[i - 1] || '') && !/\w/.test(sql[i - 2] || ''); i++; while (i < n) { if (esc && sql[i] === '\\') { i += 2; continue; } if (sql[i] === "'") { if (sql[i + 1] === "'") { i += 2; continue; } break; } i++; } i++; continue; }
    if (c === '"') { const j = sql.indexOf('"', i + 1); i = j < 0 ? n : j + 1; continue; } if (c === '-' && sql[i + 1] === '-') { const j = sql.indexOf('\n', i); i = j < 0 ? n : j; continue; } if (c === '/' && sql[i + 1] === '*') { let d = 1; i += 2; while (i < n && d) { if (sql.startsWith('/*', i)) { d++; i += 2; } else if (sql.startsWith('*/', i)) { d--; i += 2; } else i++; } continue; }
    if (c === '$' && !/\w/.test(sql[i - 1] || '')) { const m = /^\$(?:[A-Za-z_]\w*)?\$/.exec(sql.slice(i, i + 70)); if (m) { const j = sql.indexOf(m[0], i + m[0].length); i = j < 0 ? n : j + m[0].length; continue; } }
    if (c === '\\' && !sql.slice(a, i).trim()) { const j = sql.indexOf('\n', i); i = a = j < 0 ? n : j + 1; continue; }
    if (c === ';') { const k = out.length; add(i); a = ++i; const t = out[k]?.text; if (t && /^COPY\s[^]*\sFROM\s+stdin/i.test(t)) { const j = sql.indexOf('\n', i), z = /^\\\.\s*$/m.exec(sql.slice(j)); if (j > 0 && z) { out[k].copy = sql.slice(j + 1, j + z.index).replace(/\n$/, ''); i = a = j + z.index + 2; } } continue; } i++; }
  add(n); return out;
}
/** First words, without comments */
export const verb = t => (/^(?:\s|--[^\n]*\n|\/\*[^]*?\*\/|\()*([A-Za-z]+)/.exec(t)?.[1] || '').toUpperCase();
const lit = v => v === null ? 'NULL' : `'${v.replaceAll("'", "''")}'`;
/** COPY as INSERT */
export function copyRows(p) { const m = /^COPY\s+([^(]+?)\s*(\([^)]*\))?\s+FROM/i.exec(p.text), R = p.copy ? p.copy.split('\n') : [], out = []; for (let i = 0; i < R.length; i += 300) out.push(`INSERT INTO ${m[1]} ${m[2] || ''} VALUES ${R.slice(i, i + 300).map(l => `(${l.split('\t').map(v => v === '\\N' ? 'NULL' : lit(v.replace(/\\(.)/g, (_, c) => ({ t: '\t', n: '\n', r: '\r', '\\': '\\' }[c] ?? c)))).join(', ')})`).join(', ')}`); return out; }
