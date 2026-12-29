// Transistors and strengths. A bit on a wire is a range [lo, hi] on a scale from -7 (strong 0) over 0 (z) to 7 (strong 1), as in the Verilog standard.
export const LEVEL = { highz: 0, small: 1, medium: 2, weak: 3, large: 4, pull: 5, strong: 6, supply: 7 }, NAMES = ['Hi', 'Sm', 'Me', 'We', 'La', 'Pu', 'St', 'Su'];
export const SWITCHES = new Set(['nmos', 'pmos', 'cmos', 'rnmos', 'rpmos', 'rcmos', 'tran', 'tranif0', 'tranif1', 'rtran', 'rtranif0', 'rtranif1']), TRANS = new Set(['tran', 'tranif0', 'tranif1', 'rtran', 'rtranif0', 'rtranif1']);
export const Z = [0, 0], memo = new Map();
const one = (u, v) => Math.abs(u) > Math.abs(v) ? [u, u] : Math.abs(v) > Math.abs(u) ? [v, v] : u === v ? [u, u] : [-Math.abs(u), Math.abs(u)];
/** Two drivers on one wire: the stronger wins, equal ones that disagree give x */
export function join(p, q) { if (!p[0] && !p[1]) return q; if (!q[0] && !q[1]) return p; const k = p[0] * 4096 + p[1] * 256 + q[0] * 16 + q[1]; let r = memo.get(k); if (r) return r; let lo = 7, hi = -7; for (let u = p[0]; u <= p[1]; u++) for (let v = q[0]; v <= q[1]; v++) { const [a, b] = one(u, v); lo = Math.min(lo, a); hi = Math.max(hi, b); } r = [lo, hi]; memo.set(k, r); return r; }
export const same = (p, q) => p[0] === q[0] && p[1] === q[1];
export const range = (c, s0 = 6, s1 = 6) => c === '0' ? [-s0, -s0] : c === '1' ? [s1, s1] : c === 'x' ? [-s0, s1] : Z;
export const char = r => !r[0] && !r[1] ? 'z' : r[0] > 0 ? '1' : r[1] < 0 ? '0' : 'x';
const R = [0, 1, 1, 2, 2, 3, 5, 5], lower = (r, f) => r.map(v => Math.sign(v) * f(Math.abs(v)));
/** What comes out of a switch. on: '1' closed, '0' open, 'x' nobody knows */
export function pass(r, on, weak) { if (on === '0') return Z; const v = lower(r, weak ? k => R[k] : k => Math.min(k, 6)); return on === '1' ? v : [Math.min(0, v[0]), Math.max(0, v[1])]; }
/** The two letters and the value that %v prints */
export function strength(r) { const [a, b] = r; if (!a && !b) return 'HiZ'; if (a === b) return NAMES[Math.abs(a)] + (a > 0 ? '1' : '0'); if (!a) return NAMES[b] + 'H'; if (!b) return NAMES[-a] + 'L'; if (a === -b) return NAMES[b] + 'X'; return a < 0 && b > 0 ? `${-a}${b}X` : a > 0 ? `${b}${a}1` : `${-a}${-b}0`; }
