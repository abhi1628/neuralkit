// Finite automata: running, subset construction, smallest machine, exact comparison, and what is wrong with a state
import { EPS, Bad, blank, alphabet } from './m.js';
export const by = M => { const m = new Map(M.states.map(q => [q, new Map()])); for (const t of M.T) { const r = m.get(t.a); r.set(t.r, [...(r.get(t.r) || []), t.b]); } return m; };
const order = (M, s) => M.states.filter(q => s.has(q));
export const closure = (M, D, set) => { const s = new Set(set), L = [...s]; while (L.length) for (const b of D.get(L.pop())?.get(EPS) || []) if (!s.has(b)) { s.add(b); L.push(b); } return order(M, s); };
export const move = (M, D, set, c) => { const s = new Set(); for (const q of set) for (const b of D.get(q)?.get(c) || []) s.add(b); return order(M, s); };
/** All sets on the way: [{set, before}] */
export function trace(M, w) { const D = by(M); let s = M.start ? closure(M, D, [M.start]) : []; const o = [s]; for (const c of w) { s = closure(M, D, move(M, D, s, c)); o.push(s); } return o; }
export const accepts = (M, w) => trace(M, w).at(-1).some(q => M.accept.includes(q));
/** One accepted (or longest) path: [state, transition, state, ...] */
export function path(M, w) {
  const C = [...w], K = (q, i) => i + ' ' + q, from = new Map([[K(M.start, 0), null]]), Q = [[M.start, 0]]; let best = Q[0], end = null; const D = new Map(M.states.map(q => [q, M.T.filter(t => t.a === q)]));
  for (let k = 0; k < Q.length; k++) { const [q, i] = Q[k]; if (i > best[1]) best = Q[k]; if (i === C.length && M.accept.includes(q)) { end = Q[k]; break; } for (const t of D.get(q) || []) { const j = t.r === EPS ? i : t.r === C[i] ? i + 1 : -1; if (j < 0 || from.has(K(t.b, j))) continue; from.set(K(t.b, j), [q, i, t]); Q.push([t.b, j]); } }
  let c = end || best; const o = [{ q: c[0], i: c[1] }]; let p; while ((p = from.get(K(c[0], c[1])))) { o.unshift({ q: p[0], i: p[1], t: p[2] }); c = p; } return { ok: !!end, steps: o };
}
/** Numbers instead of names: a complete deterministic machine {n, A, d[state][letter], acc, sets, start: 0} */
export function dfa(M, A = alphabet(M), max = 3000) {
  const D = by(M), s0 = M.start ? closure(M, D, [M.start]) : [], ix = new Map([[s0.join(' '), 0]]), sets = [s0], d = []; for (let i = 0; i < sets.length; i++) { d.push(A.map(c => { const s = closure(M, D, move(M, D, sets[i], c)), k = s.join(' '); if (!ix.has(k)) { if (sets.length >= max) throw new Bad('This machine becomes too large.'); ix.set(k, sets.length); sets.push(s); } return ix.get(k); })); } return { n: sets.length, A, d, acc: sets.map(s => s.some(q => M.accept.includes(q))), sets };
}
/** Smallest machine, states numbered in the order in which strings reach them */
export function minimal(D) { let c = D.acc.map(Number), k = -1; for (; ;) { const m = new Map(), n = c.map((x, i) => { const s = x + '|' + D.d[i].map(j => c[j]).join(); if (!m.has(s)) m.set(s, m.size); return m.get(s); }); c = n; if (m.size === k) break; k = m.size; } const id = new Map([[c[0], 0]]), rep = [0], d = []; for (let i = 0; i < rep.length; i++) d.push(D.d[rep[i]].map(j => { if (!id.has(c[j])) { id.set(c[j], rep.length); rep.push(j); } return id.get(c[j]); })); return { n: rep.length, A: D.A, d, acc: rep.map(i => D.acc[i]), of: c.map(x => id.get(x)), rep }; }
/** Shortest string on which two machines differ, from the states a and b. null: they are equal */
export function differ(X, Y, a = 0, b = 0) { const K = (p, q) => p * Y.n + q, from = new Map([[K(a, b), null]]), Q = [[a, b]]; for (let i = 0; i < Q.length; i++) { const [p, q] = Q[i]; if (X.acc[p] !== Y.acc[q]) { let w = '', k = K(p, q), f; while ((f = from.get(k))) { w = f[1] + w; k = f[0]; } return w; } X.A.forEach((c, j) => { const r = X.d[p][j], s = Y.d[q][j], k = K(r, s); if (!from.has(k)) { from.set(k, [K(p, q), c]); Q.push([r, s]); } }); } return null; }
/** Shortest string to every state */
export function reach(D) { const w = Array(D.n).fill(null); w[0] = ''; const Q = [0]; for (const p of Q) D.A.forEach((c, j) => { const r = D.d[p][j]; if (w[r] === null) { w[r] = w[p] + c; Q.push(r); } }); return w; }
/** The first strings (shortest first) that lead to each state of a complete machine */
export function visitors(D, per = 3, len = 9) { const o = Array.from({ length: D.n }, () => []); let L = [['', 0]]; for (let l = 0; l <= len && L.length < 20000; l++) { const N = []; for (const [w, p] of L) { if (o[p].length < per) o[p].push(w); D.A.forEach((c, j) => N.push([w + c, D.d[p][j]])); } L = N; } return o; }
/** Strings that every deterministic machine must keep apart, and for each pair what follows to tell them apart */
export function mustDiffer(R) { const w = reach(R), P = []; for (let i = 0; i < R.n; i++) for (let j = i + 1; j < R.n; j++) P.push([i, j, differ(R, R, i, j)]); return { w, P }; }
/** Why is a machine wrong? R: the smallest correct machine over the same letters. */
export function diagnose(M, R) {
  const A = R.A, D = dfa(M, A), w = differ(D, R); if (w === null) return null; let p = 0, r = 0; for (const c of w) r = R.d[r][A.indexOf(c)]; const want = R.acc[r], det = M.T.every(t => t.r !== EPS) && D.sets.every(s => s.length <= 1), o = { w, want }; const tr = trace(M, w), k = tr.findIndex(s => !s.length); if (k >= 0) { o.dead = { at: k ? tr[k - 1] : [], sym: w[k - 1], i: k }; }
  if (!det) { o.sets = tr; return o; }
  // one state of the student, several jobs
  const seen = new Map(), Q = [[0, 0, '']], G = Array.from({ length: D.n }, () => []); seen.set('0 0', 1); for (const [a, b, u] of Q) { G[a].push([b, u]); A.forEach((c, j) => { const x = D.d[a][j], y = R.d[b][j]; if (!seen.has(x + ' ' + y)) { seen.set(x + ' ' + y, 1); Q.push([x, y, u + c]); } }); }
  let best = null; G.forEach((g, a) => { if (g.length < 2) return; for (let i = 0; i < Math.min(g.length, 4); i++) for (let j = i + 1; j < Math.min(g.length, 5); j++) { const z = differ(R, R, g[i][0], g[j][0]), cost = g[i][1].length + g[j][1].length + z.length + (D.sets[a].length ? 0 : 4); if (!best || cost < best.cost) best = { cost, q: D.sets[a][0] ?? null, u: g[i][1], v: g[j][1], z, uz: R.acc[end(R, g[i][1] + z)] }; } });
  if (best) o.mixed = best; else { for (const c of w) p = D.d[p][A.indexOf(c)]; o.mark = { q: D.sets[p][0] ?? null, want }; } return o;
}
export const end = (R, w) => { let r = 0; for (const c of w) r = R.d[r][R.A.indexOf(c)]; return r; };
/** Pairs of states that do the same job (deterministic machines) */
export function same(M) { const D = dfa(M); if (D.sets.some(s => s.length > 1)) return []; const m = minimal(D), g = new Map(); D.sets.forEach((s, i) => { if (s.length) g.set(m.of[i], [...(g.get(m.of[i]) || []), s[0]]); }); return [...g.values()].filter(x => x.length > 1); }
/** A numbered machine as a drawing. Dead states can be left out */
export function toM(D, name = i => 'q' + i, dead = true) { const M = blank('fa'), gone = i => !dead && !D.acc[i] && D.d[i].every(j => j === i); M.start = name(0); for (let i = 0; i < D.n; i++) if (!gone(i) || !i) { M.states.push(name(i)); if (D.acc[i]) M.accept.push(name(i)); D.A.forEach((c, j) => { if (!gone(D.d[i][j])) M.T.push({ a: name(i), r: c, b: name(D.d[i][j]) }); }); } return M; }
export function product(X, Y, op) { const f = { and: (a, b) => a && b, or: (a, b) => a || b, minus: (a, b) => a && !b, xor: (a, b) => a !== b }[op], ix = new Map([['0 0', 0]]), P = [[0, 0]], d = []; for (let i = 0; i < P.length; i++) { const [p, q] = P[i]; d.push(X.A.map((_, j) => { const k = X.d[p][j] + ' ' + Y.d[q][j]; if (!ix.has(k)) { ix.set(k, P.length); P.push([X.d[p][j], Y.d[q][j]]); } return ix.get(k); })); } return { n: P.length, A: X.A, d, acc: P.map(([a, b]) => f(X.acc[a], Y.acc[b])), pairs: P }; }
/** Moore and Mealy machines. Returns the path and the output, or where it got stuck */
export function translate(M, w) { let q = M.start, out = M.kind === 'moore' ? M.out[q] || '' : ''; const S = [{ q, i: 0, out }]; let i = 0; for (const c of w) { const t = M.T.find(x => x.a === q && x.r === c); if (!t) return { out, steps: S, stuck: { q, c, i } }; q = t.b; out += M.kind === 'moore' ? M.out[q] || '' : t.o; S.at(-1).t = t; S.push({ q, i: ++i, out }); } return { out, steps: S }; }
export function mooreToMealy(M) { const N = blank('mealy'); Object.assign(N, { start: M.start, states: [...M.states], pos: structuredClone(M.pos), T: M.T.map(t => ({ ...t, o: M.out[t.b] || '' })) }); return N; }
/** A state is split once for every output with which it is entered */
export function mealyToMoore(M) { const N = blank('moore'), outs = new Map(M.states.map(q => [q, []])); for (const t of M.T) if (!outs.get(t.b).includes(t.o)) outs.get(t.b).push(t.o); if (!outs.get(M.start).length) outs.get(M.start).push(''); const nm = (q, o) => outs.get(q).length > 1 ? `${q}.${o || 'ε'}` : q; for (const q of M.states) for (const o of outs.get(q)) { N.states.push(nm(q, o)); N.out[nm(q, o)] = o; for (const t of M.T) if (t.a === q) N.T.push({ a: nm(q, o), r: t.r, b: nm(t.b, t.o) }); } N.start = nm(M.start, outs.get(M.start)[0]); const s = outs.get(M.start)[0]; if (s !== '') { N.states.unshift('start'); N.out.start = ''; for (const t of M.T) if (t.a === M.start) N.T.push({ a: 'start', r: t.r, b: nm(t.b, t.o) }); N.start = 'start'; } return { M: N, outs }; }
