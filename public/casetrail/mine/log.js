// From rows to cases, and what is wrong with the rows.
import { when } from './read.js';
const key = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
/** One small mistake apart, such as "Pay fee" and "Pay fees". Words of 6 letters or more only. */
const near = (a, b) => { if (a === b || Math.min(a.length, b.length) < 6 || Math.abs(a.length - b.length) > 1 || /\d/.test(a + b)) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; let x = a.length, y = b.length; while (x > i && y > i && a[x - 1] === b[y - 1]) { x--; y--; } return Math.max(x - i, y - i) <= 1; };
export const FIX = ['noCase', 'noAct', 'badTime', 'dup', 'spell', 'odd', 'same'];
/** Looks for the usual problems. Each: { k, n, rows: [numbers], text, how } */
export function problems({ rows }, m) {
  const out = [], P = { noCase: [], noAct: [], badTime: [], dup: [], odd: [], same: [] }, seen = new Set(), names = new Map(), T = [], ord = new Map(); let i = 0;
  for (const r of rows) { const c = r[m.caze], a = r[m.act], t = when(r[m.time], m.order); if (!c) P.noCase.push(i); if (!a) P.noAct.push(i); if (Number.isNaN(t)) P.badTime.push(i); else T.push(t); if (c && a && !Number.isNaN(t)) { const k = c + '\u0001' + a + '\u0001' + t + '\u0001' + (m.who == null ? '' : r[m.who]); if (seen.has(k)) P.dup.push(i); else { seen.add(k); const q = c + '\u0001' + t, z = ord.get(q); if (z !== undefined && z !== a) P.same.push(i); ord.set(q, a); } } if (a) names.set(a, (names.get(a) || 0) + 1); i++; }
  T.sort((a, b) => a - b); if (T.length > 20) { const q1 = T[Math.floor(T.length * .25)], q3 = T[Math.floor(T.length * .75)], w = Math.max(q3 - q1, 864e5 * 30), lo = q1 - 6 * w, hi = q3 + 6 * w; rows.forEach((r, j) => { const t = when(r[m.time], m.order); if (t < lo || t > hi) P.odd.push(j); }); }
  const N = [...names].sort((a, b) => b[1] - a[1]), ren = new Map(); for (let x = 0; x < N.length; x++) for (let y = 0; y < x; y++) { if (ren.has(N[y][0])) continue; const a = key(N[x][0]), b = key(N[y][0]); if (a === b || near(a, b) && N[x][1] * 5 < N[y][1]) { ren.set(N[x][0], N[y][0]); break; } }
  const add = (k, text, how) => { if (P[k].length) out.push({ k, n: P[k].length, rows: P[k], text, how }); };
  add('noCase', 'have no case ID', 'Nobody can say which case they belong to, so they are left out.'); add('noAct', 'have no activity', 'They are left out.'); add('badTime', 'have a missing or unreadable time', 'Without a time their place in the case is unknown, so they are left out.'); add('dup', 'are exact copies of another row', 'One copy stays.');
  if (ren.size) { const hit = []; rows.forEach((r, j) => ren.has(r[m.act]) && hit.push(j)); out.push({ k: 'spell', n: hit.length, rows: hit, ren, text: 'have an activity written in two ways', how: [...ren].slice(0, 6).map(([a, b]) => `"${a}" becomes "${b}"`).join(', ') + (ren.size > 6 ? ' and more' : '') + '.' }); }
  add('odd', 'have a time far away from all the others', 'Often a typing mistake in the year. They are left out.'); add('same', 'have the same time as another step of their case', 'Their order is a guess. The order in the file is kept.'); return out;
}
const isNum = s => /^-?[\d,]*\.?\d+$/.test(s);
/** fix = set of problem names to repair. Rows that cannot be placed at all are always left out. */
export function build(table, m, fix = new Set(FIX), name = 'Your file') {
  const { head, rows } = table, P = problems(table, m), drop = new Set(); let ren = new Map(); for (const p of P) { if (['noCase', 'noAct', 'badTime'].includes(p.k) || (p.k === 'dup' || p.k === 'odd') && fix.has(p.k)) p.rows.forEach(i => drop.add(i)); if (p.k === 'spell' && fix.has('spell')) ren = p.ren; }
  const acts = [], ai = new Map(), res = [], ri = new Map(), by = new Map(), put = (l, x, s) => { let i = x.get(s); if (i === undefined) { i = l.length; l.push(s); x.set(s, i); } return i; };
  rows.forEach((r, i) => { if (drop.has(i)) return; const a = put(acts, ai, ren.get(r[m.act]) || r[m.act]), t = when(r[m.time], m.order); let s = m.start == null ? NaN : when(r[m.start], m.order); if (Number.isNaN(s) || s > t) s = t; const w = m.who == null || !r[m.who] ? -1 : put(res, ri, r[m.who]); let c = by.get(r[m.caze]); if (!c) by.set(r[m.caze], c = { id: r[m.caze], ev: [] }); c.ev.push([t, i, a, s, w]); });
  const cases = []; for (const c of by.values()) { c.ev.sort((x, y) => x[0] - y[0] || x[1] - y[1]); cases.push({ id: c.id, a: c.ev.map(e => e[2]), t: c.ev.map(e => e[0]), s: c.ev.map(e => e[3]), r: c.ev.map(e => e[4]), row: c.ev.map(e => e[1]), n: cases.length }); }
  const used = [m.caze, m.act, m.time, m.start, m.who], attrs = []; head.forEach((h, k) => { if (used.includes(k)) return; let same = 0; const vals = cases.map(c => { let v = '', ok = true; for (const i of c.row) { const x = rows[i][k]; if (x) { if (!v) v = x; else if (v !== x) ok = false; } } if (ok) same++; return v; }); if (!cases.length || same < cases.length * .98) return; const u = new Set(vals), num = vals.every(v => !v || isNum(v)) && u.size > 8; if (u.size < 2 || !num && u.size > Math.max(40, cases.length * .3)) return; attrs.push({ name: h.replace(/^case:/, ''), num, vals: num ? vals.map(v => v ? +v.replace(/,/g, '') : NaN) : vals }); });
  return { name, acts, res, cases, attrs, timed: m.start != null, table, map: m, problems: P, left: drop.size, events: cases.reduce((n, c) => n + c.a.length, 0) };
}
export const DAY = 864e5, HOUR = 36e5, MIN = 6e4;
export const dur = ms => { const a = Math.abs(ms); if (a < 1000) return '0 min'; const f = (v, u) => { const x = v >= 10 ? Math.round(v) : Math.round(v * 10) / 10; return `${x} ${u}${x === 1 || u === 'min' || u === 'h' ? '' : 's'}`; }; return a < 59.5 * MIN ? a < MIN ? `${Math.round(a / 1000)} s` : f(a / MIN, 'min') : a < 48 * HOUR ? f(a / HOUR, 'h') : f(a / DAY, 'day'); };
export const pct = (a, b) => { const p = b ? a / b * 100 : 0; return p > 0 && p < 1 ? '<1%' : p > 99 && p < 100 ? '>99%' : `${Math.round(p)}%`; };
const p2 = n => String(n).padStart(2, '0'); export const stamp = t => { const d = new Date(t); return `${d.getUTCDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getUTCMonth()]} ${d.getUTCFullYear()}, ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}`; };
export const median = l => { if (!l.length) return 0; const s = Float64Array.from(l).sort(), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
export const quant = (l, q) => { if (!l.length) return 0; const s = Float64Array.from(l).sort(), p = (s.length - 1) * q, i = Math.floor(p); return s[i] + (s[Math.min(i + 1, s.length - 1)] - s[i]) * (p - i); };
export const len = c => c.t[c.t.length - 1] - Math.min(c.s[0], c.t[0]);
