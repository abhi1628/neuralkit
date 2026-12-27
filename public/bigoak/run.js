// Runs a C program once from start to end and keeps every step, so that the page can show any moment without waiting
import { build, CErr, BINS } from './eng/cc.js'; import { World } from './eng/vm.js'; import './eng/lib.js'; import { Fs } from './eng/fs.js';
export { CErr }; export const KEEP = 4000, MOST = 3e7;
let empty = null; const files = () => { if (!empty) { empty = new Fs(1766700000); } return empty.clone(); };
export const compile = src => { const P = build(src); if (P.length > 1) throw new CErr(1, 'This lab runs one file at a time'); return P; };
/** A run without the page: only the output and what went wrong */
export function quick(P, input = '', max = MOST) { const w = new World(P, { fs: files(), input, eof: true, log: false }); w.clean = false; const p = w.boot(P[0], ['./main']); const C = { cmp: 0, rd: 0, wr: 0, call: 0, deep: 1 }; w.obs = null; let g = 0; while (p.state === 'live' && w.n < max && g++ < 1e6) { const r = w.exec(p.th[0], 2e5, ''); if (r === 'block' && !w.advance()) break; } return { text: w.text, crash: p.crash || null, endless: w.n >= max, stuck: p.state === 'live' && w.n < max, leak: p.leak || 0, n: w.n, C, code: p.code }; }
/** Counts what a program does: comparisons, reads, writes, calls and the memory it takes */
export function count(P, input = '', max = MOST) {
  const w = new World(P, { fs: files(), input, eof: true, log: false }), p = w.boot(P[0], ['./main']), t = p.th[0], C = { cmp: 0, rd: 0, wr: 0, call: 0, deep: 0, heap: 0, steps: 0 }; const data = a => a < t.lo || a >= t.hi || true;
  w.obs = { r(a) { if (big(a)) C.rd++; }, w(a) { if (big(a)) C.wr++; }, c() { C.cmp++; }, f() { C.call++; if (t.fr.length > C.deep) C.deep = t.fr.length; } }; void data; const arr = P[0].fns.map(F => F.vars.filter(v => v.ty.k === 'arr' || v.ty.k === 'struct').map(v => [v.o, v.o + v.ty.size])), gl = P[0].globs.filter(g => g.ty.k === 'arr' || g.ty.k === 'struct').map(g => [g.a, g.a + g.ty.size]); const big = a => { if (a >= t.fp && a < t.sp + 1e9 && a < t.hi && a >= t.lo) { let fp = t.fp, fn = t.fn, k = t.fr.length - 1; for (; ;) { const o = a - fp; if (o >= 0 && o < P[0].fns[fn].max + 16) return arr[fn].some(([x, y]) => o >= x && o < y); if (k <= 0) return false; fp = t.fr[k].fp; fn = t.fr[k].fn; k--; } } if (a >= 0x1000000) return true; return gl.some(([x, y]) => a >= x && a < y); };
  let g = 0; while (p.state === 'live' && w.n < max && g++ < 1e6) { const r = w.exec(t, 2e5, ''); if (r === 'block' && !w.advance()) break; } C.steps = w.n; C.heap = p.heap.reduce((s, b) => s + b.n, 0); return { ...C, text: w.text, crash: p.crash || null, endless: w.n >= max || p.state === 'live' };
}
export class Run {
  constructor(src, input = '') {
    this.src = src; this.lines = src.split('\n'); const P = this.P = compile(src); this.prog = P[0]; const w = new World(P, { fs: files(), input, eof: true, log: false }); w.clean = true; const p = w.boot(P[0], ['./main']); this.pid = p.pid; this.at = []; this.end = ''; this.total = 0; const C = { cmp: 0, rd: 0, wr: 0, call: 0 };
    this.keep(w, p, { r: [], w: [], c: [] }, C); let guard = 0;
    while (p.state === 'live' && w.n < MOST) { if (this.at.length < KEEP) { const S = { r: [], w: [], c: [], f: null }; w.obs = { r(a, k) { C.rd++; if (S.r.length < 60) S.r.push([a, k]); }, w(a, k) { C.wr++; if (S.w.length < 60) S.w.push([a, k]); }, c(o, x, y, v) { C.cmp++; if (S.c.length < 12) S.c.push([BINS[o], x, y, v]); }, f(ix) { C.call++; S.f = ix; } }; const line = w.lineOf(p.th[0]), r = w.exec(p.th[0], 2e5, 'stmt'); S.line = line; if (r === 'block' && !w.advance()) break; if (r === 'slice') { if (++guard > 200) break; } this.total++; this.keep(w, p, S, C); } else { w.obs = null; const r = w.exec(p.th[0], 2e5, ''); if (r === 'block' && !w.advance()) break; this.cut = true; } }
    this.last = w; this.p = p; this.text = w.text; this.crash = p.crash || null; this.leak = p.leak || 0; this.end = p.crash ? 'crash' : p.state === 'live' ? w.n >= MOST ? 'endless' : 'stuck' : 'done'; if (p.state !== 'live' && !this.cut) this.at.at(-1).last = true;
  }
  keep(w, p, S, C) { const live = p.state === 'live'; this.at.push({ w: live ? w.clone() : null, S, line: live ? w.lineOf(p.th[0]) : 0, out: w.text.length, C: { ...C } }); }
  get n() { return this.at.length; }
  /** The machine after step i. When the program has ended, the last living one is shown. */
  see(i) { let k = Math.min(i, this.n - 1); while (k > 0 && !this.at[k].w) k--; const w = this.at[k].w, p = w.procs[0]; return { w, p, t: p.th[0], k, ended: !this.at[Math.min(i, this.n - 1)].w }; }
}
