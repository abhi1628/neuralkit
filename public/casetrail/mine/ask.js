// One kind of sentence for everything: a question, a filter, a rule and one side of a comparison.
import { unit, HOUR, MIN, len } from './log.js';
export const UNIT = { min: MIN, hours: HOUR, get days() { return unit.day; } };
/** what each sentence needs. a, b = activities; w = person; v,u = a number with a unit */
export const KINDS = [
  { k: 'has', t: 'A step happens', f: ['a', 'op'], op: [['some', 'happens'], ['never', 'never happens'], ['twice', 'happens more than once'], ['once', 'happens exactly once']] },
  { k: 'next', t: 'One step right after another', f: ['a', 'op', 'b'], op: [['direct', 'is followed directly by'], ['later', 'is followed, at some point, by'], ['not', 'is never followed by']] },
  { k: 'before', t: 'The order of two steps', f: ['a', 'op', 'b'], op: [['yes', 'always comes before'], ['no', 'comes after']] },
  { k: 'gap', t: 'Time between two steps', f: ['a', 'b', 'op', 'v'], op: [['more', 'more than'], ['less', 'at most']] },
  { k: 'dur', t: 'Time of the whole case', f: ['op', 'v'], op: [['more', 'more than'], ['less', 'at most']] },
  { k: 'edge', t: 'First or last step', f: ['op', 'a'], op: [['ends', 'ends with'], ['starts', 'starts with'], ['notends', "doesn't end with"]] },
  { k: 'same', t: 'One person does two steps', f: ['a', 'b', 'op'], op: [['yes', 'are done by the same person'], ['no', 'are done by different people']], who: 1 },
  { k: 'who', t: 'A person takes part', f: ['w', 'op', 'a'], op: [['any', 'does a step'], ['a', 'does this step:']], who: 1 },
  { k: 'attr', t: 'A detail of the case', f: ['n', 'op', 'x'], attr: 1 },
  { k: 'steps', t: 'Number of steps', f: ['op', 'num'], op: [['more', 'more than'], ['less', 'at most']] },
  { k: 'route', t: '', f: [] }, { k: 'ids', t: '', f: [] }, { k: 'set', t: '', f: [] }];
const time = (v, u) => `${v} ${+v === 1 ? { min: 'min', hours: 'hour', days: 'day' }[u] : u === 'days' && unit.name !== 'day' ? 'working days' : u}`;
/** The sentence after "Cases where …" */
export function words(log, q) {
  const A = i => log.acts[i], op = q.op;
  switch (q.k) {
    case 'has': return `${A(q.a)} ${{ some: 'happens', never: 'never happens', twice: 'happens more than once', once: 'happens exactly once' }[op]}`;
    case 'next': return `${A(q.a)} is ${{ direct: 'followed directly by', later: 'followed at some point by', not: 'never followed by' }[op]} ${A(q.b)}`;
    case 'before': return op === 'yes' ? `${A(q.a)} is done before any ${A(q.b)}` : `${A(q.b)} happens without ${A(q.a)} before it`;
    case 'gap': return `it takes ${op === 'more' ? 'more than' : 'at most'} ${time(q.v, q.u)} from ${A(q.a)} to ${A(q.b)}`;
    case 'dur': return `the whole case takes ${op === 'more' ? 'more than' : 'at most'} ${time(q.v, q.u)}`;
    case 'edge': return `the case ${{ ends: 'ends', starts: 'starts', notends: "doesn't end" }[op]} with ${A(q.a)}`;
    case 'same': return op === 'yes' ? `the same person does ${A(q.a)} and ${A(q.b)}` : `different people do ${A(q.a)} and ${A(q.b)}`;
    case 'who': return op === 'a' ? `${log.res[q.w]} does ${A(q.a)}` : `${log.res[q.w]} does a step`;
    case 'attr': return `${log.attrs[q.n].name} ${{ is: 'is', not: 'is not', more: 'is more than', less: 'is at most' }[op]} ${typeof q.x === 'number' ? q.x.toLocaleString('en-IN') : q.x || 'empty'}`;
    case 'steps': return `there are ${op === 'more' ? 'more than' : 'at most'} ${q.v} steps`;
    case 'route': return `the route is ${q.name || 'this one'}`;
    case 'set': return q.all.map(x => words(log, x)).join(' and ');
    case 'ids': return q.say || 'they were picked by hand';
  }
}
/** A function that says yes or no for one case */
export function test(log, q) {
  if (q.k === 'set') { const f = q.all.map(x => test(log, x)); return c => f.every(t => t(c)); } const { a, b, op } = q, num = q.v * (UNIT[q.u] || 1);
  switch (q.k) {
    case 'has': return c => { let n = 0; for (const x of c.a) if (x === a) n++; return op === 'some' ? n > 0 : op === 'never' ? n === 0 : op === 'twice' ? n > 1 : n === 1; };
    case 'next': return op === 'direct' ? c => { for (let i = 1; i < c.a.length; i++) if (c.a[i - 1] === a && c.a[i] === b) return true; return false; } : op === 'later' ? c => { const i = c.a.indexOf(a); return i >= 0 && c.a.indexOf(b, i + 1) > 0; } : c => { const i = c.a.lastIndexOf(a); return i >= 0 && c.a.indexOf(b, i + 1) < 0; };
    case 'before': return op === 'yes' ? c => { const j = c.a.indexOf(b); return j < 0 || c.a.lastIndexOf(a, j - (j > 0 ? 1 : 0)) >= 0 && c.a.indexOf(a) < j; } : c => { const j = c.a.indexOf(b), i = c.a.indexOf(a); return j >= 0 && (i < 0 || i > j); };
    case 'gap': return c => { const i = c.a.indexOf(a), j = i < 0 ? -1 : c.a.indexOf(b, i + 1); if (j < 0) return false; const w = c.t[j] - c.t[i]; return op === 'more' ? w > num : w <= num; };
    case 'dur': return c => op === 'more' ? len(c) > num : len(c) <= num;
    case 'edge': return c => op === 'starts' ? c.a[0] === a : (c.a[c.a.length - 1] === a) === (op === 'ends');
    case 'same': return c => { const A = new Set(), B = []; c.a.forEach((x, i) => { if (c.r[i] < 0) return; if (x === a) A.add(c.r[i]); if (x === b) B.push(c.r[i]); }); if (!A.size || !B.length) return false; const s = B.some(r => A.has(r)); return op === 'yes' ? s : !s; };
    case 'who': return c => c.r.some((r, i) => r === q.w && (op !== 'a' || c.a[i] === a));
    case 'attr': { const v = log.attrs[q.n].vals; return op === 'is' ? c => v[c.n] === q.x : op === 'not' ? c => v[c.n] !== q.x : op === 'more' ? c => v[c.n] > q.x : c => v[c.n] <= q.x; }
    case 'steps': return c => op === 'more' ? c.a.length > q.v : c.a.length <= q.v;
    case 'route': return c => c.a.join() === q.key;
    case 'ids': { const s = new Set(q.ids); return c => s.has(c.n); }
  }
}
export const pick = (log, qs, cases = log.cases) => { const f = qs.map(q => { const t = test(log, q); return q.no ? c => !t(c) : t; }); return f.length ? cases.filter(c => f.every(t => t(c))) : cases; };

/* ── typing a question ── */
const SYN = { twice: 'repeat', again: 'repeat', repeated: 'repeat', repeats: 'repeat', rework: 'repeat', multiple: 'repeat', loop: 'repeat', skip: 'never', skipped: 'never', skips: 'never', missing: 'never', without: 'never', no: 'never', not: 'never', miss: 'never', slow: 'long', late: 'long', delay: 'long', delayed: 'long', longer: 'long', time: 'long', fast: 'quick', quickly: 'quick', faster: 'quick', then: 'after', followed: 'after', follows: 'after', next: 'after', finish: 'end', finished: 'end', ends: 'end', ending: 'end', begin: 'start', starts: 'start', begins: 'start', person: 'same', self: 'same', both: 'same' };
const tok = s => s.toLowerCase().split(/[^\p{L}\p{N}.]+/u).filter(x => x && !['the', 'a', 'an', 'of', 'is', 'are', 'in', 'cases', 'case', 'where', 'which', 'with', 'how', 'many', 'does', 'did', 'do', 'was', 'were', 'to', 'by', 'and', 'or', 'show', 'me', 'all', 'that', 'took', 'take', 'takes', 'what', 'who', 'happens', 'happen', 'step'].includes(x)).map(x => SYN[x] || x);
const like = (w, t) => w === t ? 1 : w.length > 2 && t.startsWith(w) ? .8 : w.length > 4 && t.length > 4 && w.slice(0, 5) === t.slice(0, 5) ? .7 : 0;
/** Sentences that fit the typed words, best first */
export function suggest(log, text, max = 7) {
  const W = tok(text); if (!W.length) return []; const amount = /(\d+(?:\.\d+)?)\s*(min|minute|hour|hr|h\b|day|week|month)?/i.exec(text), u = amount && (/^min/i.test(amount[2] || '') ? 'min' : /^h/i.test(amount[2] || '') ? 'hours' : 'days'), v = amount ? +amount[1] * (/week/i.test(amount[2] || '') ? 7 : /month/i.test(amount[2] || '') ? 30 : 1) : 0;
  const out = [], WW = W.filter(w => !/^\d/.test(w) && !/^(min|minute|hour|hr|day|week|month)s?$/.test(w)), used = (s, extra) => { const T = [...tok(s), ...extra]; let n = 0; for (const w of WW) n += Math.max(0, ...T.map(t => like(w, t))); return n; }, pos = i => { const T = tok(log.acts[i]); let p = 99; WW.forEach((w, j) => { if (T.some(t => like(w, t)) && j < p) p = j; }); return p; };
  const add = (q, s, extra, bonus = 0) => { const n = used(s, extra); if (n > 0) out.push([n / Math.max(1, WW.length) + bonus, q]); }, hit = log.acts.map((s, i) => [i, used(s, [])]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0]), S = i => log.acts[i], after = WW.includes('after') || WW.includes('before');
  for (const a of hit) { add({ k: 'has', a, op: 'twice' }, S(a), ['repeat', 'more', 'than', 'once']); add({ k: 'has', a, op: 'never' }, S(a), ['never']); add({ k: 'has', a, op: 'some' }, S(a), [], .01); add({ k: 'edge', op: 'ends', a }, S(a), ['end', 'last']); add({ k: 'edge', op: 'starts', a }, S(a), ['start', 'first']);
    for (const b of hit) if (a !== b && pos(a) <= pos(b)) { if (amount) { add({ k: 'gap', a, b, op: 'more', v, u }, S(a) + ' ' + S(b), ['long', 'more', 'than', 'from', 'between', 'over'], .3); add({ k: 'gap', a, b, op: 'less', v, u }, S(a) + ' ' + S(b), ['quick', 'less', 'than', 'within', 'under', 'most', 'from', 'between'], .3); } add({ k: 'next', a, b, op: 'direct' }, S(a) + ' ' + S(b), ['after', 'directly'], .02); add({ k: 'before', a, b, op: 'no' }, S(a) + ' ' + S(b), ['before', 'never', 'order', 'wrong']); if (log.res.length) add({ k: 'same', a, b, op: 'yes' }, S(a) + ' ' + S(b), ['same']); } }
  if (amount) { const n = WW.filter(w => like(w, 'long') || ['more', 'over', 'than', 'above'].includes(w)).length, l = WW.filter(w => ['quick', 'less', 'within', 'under', 'most', 'below'].includes(w)).length; out.push([l > n ? .2 : .55, { k: 'dur', op: 'more', v, u }], [l > n ? .55 : .2, { k: 'dur', op: 'less', v, u }]); }
  log.res.forEach((r, w) => { const n = used(r, []); if (n) { out.push([n / Math.max(1, WW.length) + .02, { k: 'who', w, op: 'any' }]); for (const a of hit) add({ k: 'who', w, op: 'a', a }, r + ' ' + S(a), []); } });
  log.attrs.forEach((t, n) => { if (t.num) { if (amount && used(t.name, []) > 0) { add({ k: 'attr', n, op: 'more', x: +amount[1] }, t.name, ['more', 'than', 'over', 'above'], .1); add({ k: 'attr', n, op: 'less', x: +amount[1] }, t.name, ['less', 'than', 'under', 'below', 'most'], .1); } return; } for (const x of new Set(t.vals)) if (x) { const s = used(x, []); if (s || used(t.name, []) && new Set(t.vals).size < 7) add({ k: 'attr', n, op: 'is', x }, t.name + ' ' + x, [], .03); } });
  const seen = new Set(); return out.sort((a, b) => b[0] - a[0]).filter(([, q]) => { const k = JSON.stringify(q); return !seen.has(k) && seen.add(k); }).slice(0, max).map(x => x[1]);
}
/** Is a sentence from a link or from storage still possible with this log? */
export function valid(log, q) { const d = KINDS.find(x => x.k === q?.k); if (!d) return false; const A = i => Number.isInteger(i) && i >= 0 && i < log.acts.length; if (d.f.includes('a') && !(q.k === 'who' && q.op !== 'a') && !A(q.a) || d.f.includes('b') && !A(q.b)) return false; if (d.op && !d.op.some(o => o[0] === q.op)) return false; if (d.f.includes('v') && !(q.v >= 0 && UNIT[q.u]) || d.f.includes('num') && !(q.v >= 0)) return false; if (q.k === 'attr') { const t = log.attrs[q.n]; return !!t && ['is', 'not', 'more', 'less'].includes(q.op) && (t.num ? typeof q.x === 'number' : typeof q.x === 'string'); } if (q.k === 'who' && !log.res[q.w]) return false; if (q.k === 'route') return typeof q.key === 'string'; if (q.k === 'ids') return Array.isArray(q.ids); if (q.k === 'set') return Array.isArray(q.all) && q.all.every(x => valid(log, x)); return true; }
