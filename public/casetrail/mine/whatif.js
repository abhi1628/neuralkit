// What would change if…? The recorded cases are calculated again with less waiting, no repeats or no step.
import { len, median, quant } from './log.js';
/** changes: { k:'wait', a, b, to } waiting times factor 0..1; { k:'once', a } no repeats; { k:'drop', a } step left out */
export function replay(c, ch) {
  let L = c.a.map((a, i) => ({ a, work: c.t[i] - c.s[i], wait: i ? Math.max(0, c.s[i] - c.t[i - 1]) : 0, prev: i ? c.a[i - 1] : -1 })); const over = c.a.reduce((x, _, i) => x + (i ? Math.min(0, c.s[i] - c.t[i - 1]) : 0), 0);
  for (const q of ch) if (q.k === 'once') { const i = L.findIndex(e => e.a === q.a); let j = -1; L.forEach((e, k) => { if (e.a === q.a) j = k; }); if (i >= 0 && j > i) L = [...L.slice(0, i + 1), ...L.slice(j + 1)]; }
  for (const q of ch) if (q.k === 'drop') L = L.filter(e => e.a !== q.a); let t = over; for (const e of L) { let w = e.wait; for (const q of ch) if (q.k === 'wait' && q.a === e.prev && q.b === e.a) w *= q.to; t += w + e.work; } return Math.max(0, t);
}
export function whatIf(cases, ch, target) { const was = cases.map(len), now = cases.map(c => ch.length ? replay(c, ch) : len(c)), sum = l => l.reduce((a, b) => a + b, 0), s = l => ({ med: median(l), p90: quant(l, .9), mean: l.length ? sum(l) / l.length : 0, ok: target ? l.filter(x => x <= target).length : null }); return { was: s(was), now: s(now), saved: sum(was) - sum(now), touched: was.filter((x, i) => x - now[i] > 1).length, n: cases.length }; }
