// The process map: which step comes directly after which, how often, and how long it takes.
import { len, median } from './log.js';
export const START = -1, END = -2, ek = (a, b) => a + '>' + b;
/** hide = set of activities that are left out; the steps before and after them are joined. */
export function graph(log, cases = log.cases, hide = null) {
  const N = log.acts.map((name, a) => ({ a, name, n: 0, c: 0, re: 0, work: [] })), E = new Map(), V = new Map(), S = new Map(), F = new Map();
  const edge = (a, b, w, c, i) => { const k = ek(a, b); let e = E.get(k); if (!e) E.set(k, e = { a, b, k, n: 0, c: 0, w: [], last: -1, at: [] }); e.n++; if (e.last !== c.n) { e.c++; e.last = c.n; } if (w != null) e.w.push(w); e.at.push(c.n, i); };
  for (const c of cases) {
    const seen = new Set(); let p = -1, first = -1; const L = c.a.length; for (let i = 0; i < L; i++) { const a = c.a[i]; if (hide?.has(a)) continue; const n = N[a]; n.n++; if (!seen.has(a)) { seen.add(a); n.c++; } else if (seen.has(-a - 5)) { } else { seen.add(-a - 5); n.re++; } if (log.timed) n.work.push(c.t[i] - c.s[i]); if (p < 0) { edge(START, a, null, c, i); S.set(a, (S.get(a) || 0) + 1); first = i; } else edge(c.a[p], a, Math.max(0, c.s[i] - c.t[p]), c, i); p = i; }
    if (p >= 0) { edge(c.a[p], END, null, c, p); F.set(c.a[p], (F.get(c.a[p]) || 0) + 1); } void first; const k = hide ? c.a.filter(a => !hide.has(a)).join() : c.a.join(); let v = V.get(k); if (!v) V.set(k, v = { k, seq: k ? k.split(',').map(Number) : [], cases: [] }); v.cases.push(c);
  }
  for (const e of E.values()) { e.med = median(e.w); e.sum = e.w.reduce((x, y) => x + y, 0); } const variants = [...V.values()].sort((a, b) => b.cases.length - a.cases.length || (a.k < b.k ? -1 : 1)); return { nodes: N.filter(n => n.n), edges: E, variants, starts: S, ends: F, total: cases.length, events: N.reduce((x, n) => x + n.n, 0) };
}
/** The strongest road from the start to every step and from every step to the end always stays, so no step hangs in the air. */
export function choose(g, share = 1) {
  const E = [...g.edges.values()], must = new Set(), road = back => { const W = new Map([[back ? END : START, Infinity]]), via = new Map(), done = new Set(), out = new Map(); for (const e of E) { const f = back ? e.b : e.a; if (!out.has(f)) out.set(f, []); out.get(f).push(e); } for (;;) { let u, w = 0; for (const [k, v] of W) if (!done.has(k) && v > w) { w = v; u = k; } if (u === undefined) break; done.add(u); if (via.has(u)) must.add(via.get(u)); for (const e of out.get(u) || []) { const t = back ? e.a : e.b; if (e.a === e.b || done.has(t)) continue; const v = Math.min(w, e.n); if (v > (W.get(t) || 0)) { W.set(t, v); via.set(t, e.k); } } } }; road(false); road(true);
  const rest = E.filter(e => !must.has(e.k)).sort((a, b) => b.n - a.n || (a.k < b.k ? -1 : 1)); return [...E.filter(e => must.has(e.k)), ...rest.slice(0, Math.round(rest.length * share))];
}
export const hidden = (g, share, log) => { if (share >= 1) return null; const l = [...g.nodes].sort((a, b) => b.c - a.c || b.n - a.n), k = Math.max(2, Math.ceil(l.length * share)); const h = new Set(l.slice(k).map(n => n.a)); void log; return h.size ? h : null; };
/** For one line of the map: the cases that use it, slowest first */
export const users = (log, e) => { const o = []; for (let i = 0; i < e.at.length; i += 2) { const c = log.cases[e.at[i]], j = e.at[i + 1]; o.push({ c, j, w: e.w[i / 2] ?? 0 }); } return o.sort((a, b) => b.w - a.w); };
export const spread = (vals, bins = 12) => { if (!vals.length) return []; const s = Float64Array.from(vals).sort(), hi = s[Math.floor((s.length - 1) * .97)] || s[s.length - 1] || 1, B = Array.from({ length: bins }, (_, i) => ({ lo: hi * i / bins, hi: hi * (i + 1) / bins, n: 0 })); for (const v of s) B[Math.min(bins - 1, Math.floor(v / hi * bins))].n++; B[bins - 1].more = s[s.length - 1] > hi; return B; };
export const lens = cs => cs.map(len);
