// Which part would not survive? The heat is an average over the settled half of the run, so a short pulse does no harm.
import { diode, BJTS, MOSS, JFETS, REGS, SCRS } from './parts.js'; import { num, eng } from './units.js';
/** Sizes in which resistors are sold, in watts */
export const WATTS = [.25, .5, 1, 2, 5, 10, 25, 50, 100, 200, 500, 1000, 2000, 5000], watts = w => w >= 1000 ? `${w / 1000} kW` : w === .25 ? '¼ W' : w === .5 ? '½ W' : `${w} W`;
const TYPES = { D: p => diode(p.v), Q: p => BJTS[p.v], M: p => MOSS[p.v], J: p => JFETS[p.v], REG: p => REGS[p.v], SCR: p => SCRS[p.v] };
/** Average power, average current, average and extreme voltage of a part */
export function load(S, p) {
  const n = S.net.pin[S.parts.indexOf(p)], V = (k, x) => k ? x[k - 1] : 0, duo = { D: [0, 1], R: [0, 1], C: [0, 1], SCR: [0, 1], REG: [0, 1], Q: [1, 2], M: [1, 2], J: [1, 2] }[p.t], d = S.nl.find(q => q.p === p);
  const I = x => p.t === 'R' ? (V(n[0], x) - V(n[1], x)) / S.val[p.n] : p.t === 'C' || !d ? 0 : S.devI(d, { Q: 'C', M: 'D', J: 'D', REG: 'IN' }[p.t] ?? null, x), at = x => { const v = p.t === 'D' ? V(d.a, x) - V(d.b, x) : V(n[duo[0]], x) - V(n[duo[1]], x); return [v, I(x), p.t === 'REG' ? Math.abs(V(n[0], x) - V(n[2], x)) : Math.abs(v)]; };
  if (p.t !== 'R' && p.t !== 'C' && !d) return null; if (!S.X) { const [v, i, m] = at(S.x); return { P: Math.abs(v * i), I: Math.abs(i), v, max: m, dir: v }; }
  const T = S.tt.at(-1), from = T / 2, step = Math.max(1, Math.floor(S.X.length / 12000)); let e = 0, q = 0, a = 0, t = 0, max = 0, l = null; for (let k = 0; k < S.X.length; k += step) { if (S.tt[k] < from) continue; const [v, i, m] = at(S.X[k]), z = [S.tt[k], Math.abs(v * i), Math.abs(i), v]; max = Math.max(max, m); if (l) { const h = z[0] - l[0]; e += (z[1] + l[1]) / 2 * h; q += (z[2] + l[2]) / 2 * h; a += (z[3] + l[3]) / 2 * h; t += h; } l = z; } return t ? { P: e / t, I: q / t, v: a / t, max, dir: a / t } : null;
}
const f = (v, s) => eng(v, s, 2);
/** How far over its limit is it? Above 1 it burns. `size` tells how many watts a resistor stands. */
export function heat(S, p, size) {
  if (p.fault || !(p.t === 'R' || p.t in TYPES || p.t === 'C' && p.el)) return null; const L = load(S, p); if (!L) return null;
  if (p.t === 'R') { const w = size(p); return { x: L.P / (2 * w), P: L.P, why: `It had to turn ${f(L.P, 'W')} into heat. This resistor stands ${watts(w)}.`, fix: 'Take a larger resistance, a lower voltage, or a resistor for more watts.' }; }
  if (p.t === 'C') { const vr = num(p.vr || '25'); return L.v < -1.2 ? { x: 1 - L.v / 5, why: `It sat the wrong way round: ${f(-L.v, 'V')} in the wrong direction. The liquid inside heats up and the can bursts.`, fix: 'The + side must get the higher voltage.' } : { x: L.max / (1.25 * vr), why: `It got ${f(L.max, 'V')} and is made for ${f(vr, 'V')}.`, fix: 'Take a capacitor for a higher voltage.' }; }
  const m = TYPES[p.t](p); if (!m) return null; if (p.t === 'D' && /LED/.test(p.v)) return { x: L.I / (2 * m.im), why: `${f(L.I, 'A')} flowed through it. It is made for about 20 mA and stands ${f(m.im, 'A')} at most.`, fix: 'An LED needs a resistor in series. | R = (supply voltage − LED voltage) / wanted current' };
  const pm = m.pm || (p.t === 'D' && m.im ? m.im * 1.2 : 0), im = p.t === 'REG' ? 0 : m.im || 0, a = pm ? L.P / (1.5 * pm) : 0, b = im ? L.I / (3 * im) : 0, c = p.t === 'REG' && m.vm ? L.max / (1.25 * m.vm) : 0; if (c > a) return { x: c, why: `Its input got ${f(L.max, 'V')} and stands ${f(m.vm, 'V')}.`, fix: 'Take a lower input voltage.' };
  return a >= b ? { x: a, why: `It had to give off ${f(L.P, 'W')} as heat and stands ${f(pm, 'W')}.`, fix: p.t === 'Q' ? 'Limit the current with a resistor in the collector or the base.' : 'Limit the current with a resistor, or take a stronger type.' } : { x: b, why: `${f(L.I, 'A')} flowed through it. It is made for ${f(im, 'A')}.`, fix: 'Limit the current with a resistor, or take a stronger type.' };
}
/** The part that goes first, or null */
export function victim(S, size) { let w = null; for (const p of S.parts) { let q = null; try { q = heat(S, p, size); } catch { /* nothing flows here */ } if (q && q.x > 1 && Number.isFinite(q.x) && q.x > (w?.x || 1)) w = { ...q, p }; } return w; }
/** Resistors of a ready circuit are bought large enough: the next size above twice its own power */
export function sizes(S) { const o = {}; for (const p of S.parts) if (p.t === 'R' && !p.fault) { const P = load(S, p)?.P || 0; o[p.n] = P <= .25 ? .25 : WATTS.find(w => w >= 2 * P) || WATTS.at(-1); } return o; }
