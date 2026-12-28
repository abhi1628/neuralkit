// src/lib/drive/make.js: turns a question maker and a seed into a question with four options.
import { rng } from './rng.js';
import { NUMERICAL } from '../../data/drive/numerical.js';
import { REASONING } from '../../data/drive/reasoning.js';
import { MORE } from '../../data/drive/more.js';
import { CORE, ELEC } from './core.js';
/** The topics of the aptitude round. Links of papers count them, so new ones go to the end. */
export const APTITUDE = [...NUMERICAL.map((t) => [t, 'Numerical ability']), ...REASONING.map((t) => [t, 'Logical reasoning'])].map(([t, part]) => ({ ...t, part, q: [...t.q, ...MORE[t.id]] }));
export { CORE, ELEC };
export const TOPICS = [...APTITUDE, ...CORE, ...ELEC];
export const MAKERS = new Map(TOPICS.flatMap((t) => t.q.map(([id, level, make]) => [id, { id, level, make, topic: t.id }])));
export const LETTERS = ['A', 'B', 'C', 'D'];
const clean = (v) => typeof v === 'string' || (Number.isFinite(v) && Math.abs(v * 100 - Math.round(v * 100)) < 1e-6);

/** → { id, topic, level, q, tb, options: [{ t, why, ok }], answer, steps, short, p } */
export function makeQuestion(id, seed) {
  const m = MAKERS.get(id), r = rng(`${id}:${seed}`), x = m.make(r), f = x.f || String, right = f(x.a), pos = typeof x.a === 'number' && x.a > 0;
  if (x.lines) { const why = new Map(x.w), o = x.order.map((t) => (t === right ? { t, ok: true } : { t, why: why.get(t) })); return { id, topic: m.topic, level: m.level, seed, q: x.q, code: x.code, lang: x.lang, lines: true, options: o, answer: o.findIndex((q) => q.ok), steps: x.s, short: x.k, next: x.n, lab: x.lab, fixed: true, p: x.p }; }
  const opts = [{ t: right, ok: true }], add = (v, why) => { if (opts.length > 3 || !clean(v) || (pos && typeof v === 'number' && v <= 0 && x.f !== undefined && !/profit|less|more/.test(right))) return; const t = f(v); if (!opts.some((o) => o.t === t)) opts.push({ t, why }); };
  for (const [v, why] of x.w) add(v, why);
  if (typeof x.a === 'string') for (const o of r.shuffle((x.o || []).filter((o) => o !== right))) if (opts.length < 4 && !opts.some((q) => q.t === o)) opts.push({ t: o, why: '' });
  if (x.o && typeof x.a === 'number') for (const o of r.shuffle(x.o)) if (opts.length < 4 && !opts.some((q) => q.t === o)) opts.push({ t: o, why: '' });
  if (typeof x.a === 'number') { // near values, in steps that look like the answer
    const A = Math.abs(x.a) || 4, e = 10 ** Math.floor(Math.log10(A)), st = Number.isInteger(x.a) ? Math.max(1, x.a % 100 === 0 ? e / 10 || 1 : x.a % 10 === 0 ? Math.max(5, e / 10) : A < 12 ? 1 : A < 60 ? 2 : Math.round(e / 10) || 1) : 0.5;
    for (const k of r.shuffle([-3, -2, -1, 1, 2, 3])) add(Math.round((x.a + k * st) * 100) / 100, '');
    for (let k = 4; opts.length < 4; k++) add(x.a + k * st, '');
  }
  const o = x.fix ? x.fix.map((t) => opts.find((q) => q.t === t)) : r.shuffle(opts);
  return { id, topic: m.topic, level: m.level, seed, q: x.q, tb: x.tb, options: o, answer: o.findIndex((q) => q.ok), steps: x.s, short: x.k, p: x.p, code: x.code, lang: x.lang, mono: x.mono, next: x.n, lab: x.lab, fixed: x.fixed, sql: x.sql };
}
