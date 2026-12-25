// src/lib/drive/paper.js: the settings of a test, the paper that belongs to them, and what the result says.
// A test is described by a short text such as 30-60-3-75-all-7k2qx (questions, seconds each, problems, minutes, topics, seed).
// The same text gives the same paper on every device. That is how a class link works.
import { rng } from './rng.js';
import { TOPICS, makeQuestion } from './make.js';
export const PATTERNS = [
  { id: 'common', name: 'Aptitude + coding', note: 'The pattern of most campus drives', n: 30, sec: 60, k: 3, min: 75 },
  { id: 'short', name: 'Short test', note: 'When you have half an hour', n: 10, sec: 60, k: 1, min: 25 },
  { id: 'aptitude', name: 'Aptitude only', note: 'Works well on a phone', n: 20, sec: 60, k: 0, min: 0 },
  { id: 'coding', name: 'Coding only', note: 'Three problems, one clock', n: 0, sec: 60, k: 3, min: 75 },
];
export const LIMITS = { n: [0, 60], sec: [0, 180], k: [0, 5], min: [0, 180] };
export const newSeed = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), (x) => 'abcdefghjkmnpqrstuvwxyz23456789'[x % 31]).join('');
const ALL = TOPICS.map((t) => t.id);
export function encode(c) { const m = !c.topics || c.topics.length === ALL.length ? 'all' : ALL.reduce((s, id, i) => s + (c.topics.includes(id) ? 2 ** i : 0), 0).toString(36); return [c.n, c.sec, c.k, c.k ? c.min : 0, m, c.seed].join('-'); }
export function decode(s) {
  const m = /^(\d+)-(\d+)-(\d+)-(\d+)-([a-z0-9]+)-([a-z0-9]{3,12})$/.exec(String(s || '').toLowerCase()); if (!m) return null;
  const c = { n: +m[1], sec: +m[2], k: +m[3], min: +m[4], seed: m[6] }; for (const k in LIMITS) if (c[k] < LIMITS[k][0] || c[k] > LIMITS[k][1]) return null;
  if (!c.n && !c.k) return null; if (c.k && c.min < 5) return null;
  const mask = m[5] === 'all' ? 2 ** ALL.length - 1 : parseInt(m[5], 36); c.topics = ALL.filter((_, i) => Math.floor(mask / 2 ** i) % 2); return c.topics.length || !c.n ? c : null;
}
/** The questions of a test: topics take turns, and no question type comes twice before all have been used. */
export function questions(c) {
  const r = rng(`paper:${c.seed}`), T = r.shuffle(TOPICS.filter((t) => c.topics.includes(t.id))).map((t) => ({ t, left: [] })), out = [];
  for (let i = 0; out.length < c.n; i++) { const x = T[i % T.length]; if (!x.left.length) x.left = r.shuffle(x.t.q.map((q) => q[0])); out.push(makeQuestion(x.left.pop(), `${c.seed}.${i}`)); }
  const at = (q) => ALL.indexOf(q.topic); return out.map((q, i) => [q, i]).sort((a, b) => Number(at(a[0]) >= 10) - Number(at(b[0]) >= 10) || a[1] - b[1]).map((x) => x[0]); // numerical first, then reasoning
}
/** The coding problems: different kinds first */
export function problems(c, all) {
  if (c.only) return all.filter((p) => p.id === c.only);
  const r = rng(`code:${c.seed}`), used = new Set(), l = r.shuffle(all), a = l.filter((p) => !used.has(p.topic) && used.add(p.topic)); return [...a, ...l.filter((p) => !a.includes(p))].slice(0, c.k);
}
export const limitOf = (c, q) => (c.sec ? c.sec * (q.level === 3 ? 1.5 : 1) * 1000 : 0); // puzzles and large tables get half as much time again
export const marksOf = (best) => (best ? Math.round((best.pass / best.n) * 10) : 0);
export const topicName = (id) => TOPICS.find((t) => t.id === id)?.name || id;
export const mmss = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
export const words = (ms) => { const s = Math.round(ms / 1000), m = Math.floor(s / 60); return m ? `${m} min${s % 60 ? ` ${s % 60} s` : ''}` : `${s} s`; };
export const totalMs = (c, qs) => (qs ? qs.reduce((s, q) => s + limitOf(c, q), 0) : c.n * c.sec * 1000) + (c.k ? c.min * 60000 : 0);

/** What the answers show. a: [{ pick, ms }] */
export function analyse(qs, a) {
  const rows = qs.map((q, i) => { const { pick = -1, ms = 0 } = a[i] || {}; return { q, i, pick, ms, ok: pick === q.answer, none: pick < 0 }; });
  const right = rows.filter((x) => x.ok), wrong = rows.filter((x) => !x.ok && !x.none), none = rows.filter((x) => x.none), sum = (l) => l.reduce((s, x) => s + x.ms, 0), all = sum(rows);
  const topics = [...new Set(qs.map((q) => q.topic))].map((id) => { const l = rows.filter((x) => x.q.topic === id); return { id, name: topicName(id), n: l.length, ok: l.filter((x) => x.ok).length, ms: sum(l) }; }).sort((x, y) => x.ok / x.n - y.ok / y.n || y.ms - x.ms);
  const tips = [], fast = wrong.filter((x) => x.ms < 12000), known = wrong.filter((x) => x.q.options[x.pick].why), lost = sum(wrong) + sum(none);
  if (known.length) tips.push([wrong.length === 1 ? 'Your wrong answer has a clear reason' : `${known.length} of your ${wrong.length} wrong answers ${known.length === 1 ? 'has' : 'have'} a clear reason`, `${known.length === 1 ? 'It comes' : 'They come'} from common mistakes. You find ${known.length === 1 ? 'it' : 'each one'} below, next to your answer.`]);
  if (fast.length > 1) tips.push([`${fast.length} wrong answers in less than 12 seconds`, 'You had time left on these. Read the last line of the question once more before you choose.']);
  if (lost > 60000 && lost / all > 0.4 && rows.length > 4) tips.push([`${words(lost)} went into questions that brought no mark`, `That is ${Math.round((lost / all) * 100)}% of your time.`]);
  const weak = topics.find((t) => t.ok / t.n < 0.5); if (weak) tips.push([`Practise ${weak.name.toLowerCase()} first`, `${weak.ok} of ${weak.n} right.`, weak.id]);
  if (none.length && none.length / rows.length > 0.15) tips.push([`${none.length} ${none.length === 1 ? 'question' : 'questions'} without an answer`, 'Many drives take no marks away for a wrong answer. If yours doesn’t, always choose something.']);
  if (!tips.length && rows.length) tips.push([right.length === rows.length ? 'Every answer is right' : 'No clear weak point', 'Try it with less time for each question.']);
  return { rows, right: right.length, wrong: wrong.length, none: none.length, ms: all, topics, tips };
}
