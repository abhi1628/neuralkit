// Working hours. Turns a moment into "working time since 1970", so that differences leave out nights, free days and holidays.
import { unit, DAY, HOUR } from './log.js';
/** cal: { days: [1,2,3,4,5,6] (0 = Sunday), from: 10, to: 17.5, off: ['2026-08-15'] } */
export function clock(cal) {
  const on = new Set(cal.days), L = (cal.to - cal.from) * HOUR, off = [...new Set((cal.off || []).map(d => Math.floor(Date.parse(d + 'T00:00:00Z') / DAY)).filter(d => Number.isFinite(d) && on.has((d + 4) % 7)))].sort((a, b) => a - b), pre = [0]; for (let i = 0; i < 7; i++) pre.push(pre[i] + on.has((i + 4) % 7)); const before = d => { const w = Math.floor(d / 7), r = d - w * 7; let lo = 0, hi = off.length; while (lo < hi) { const m = lo + hi >> 1; off[m] < d ? lo = m + 1 : hi = m; } return w * on.size + pre[r] - lo; }, free = new Set(off);
  return t => { const d = Math.floor(t / DAY); return before(d) * L + (on.has(((d + 4) % 7 + 7) % 7) && !free.has(d) ? Math.min(L, Math.max(0, t - d * DAY - cal.from * HOUR)) : 0); };
}
export const good = c => !!c && Array.isArray(c.days) && c.days.length > 0 && c.days.every(d => d >= 0 && d < 7) && c.from >= 0 && c.to <= 24 && c.to > c.from;
/** Switches a log between calendar time (null) and working hours */
export function apply(log, cal) { if (!good(cal)) cal = null; unit.set(cal ? (cal.to - cal.from) * HOUR : 0); const B = cal && clock(cal); for (const c of log.cases) { c.t = B ? c.T.map(B) : c.T; c.s = B ? c.S.map(B) : c.S; } log.cal = cal; return log; }
