// src/lib/drive/paper.js: the settings of a test, the paper that belongs to them, and what the result says.
// A test is described by a short text such as 30-60-3-75-all-7k2qx (questions, seconds each, problems, minutes, topics, seed),
// and -20-all at the end if there is a technical round (questions, topics).
// The same text gives the same paper on every device. That is how a class link works.
import { rng } from './rng.js';
import { APTITUDE, CORE, ELEC, TOPICS, makeQuestion } from './make.js';
export const PATTERNS = [
  { id: 'common', name: 'Aptitude + coding', note: 'The pattern of most campus drives', n: 30, sec: 60, k: 3, min: 75 },
  { id: 'cs', name: 'Aptitude + technical + coding', note: 'For computer science, and for EC students in CS companies', n: 15, m: 20, sec: 60, k: 2, min: 60 },
  { id: 'ec', name: 'Aptitude + electronics', note: 'For EC students, when a core company comes', n: 15, m: 25, sec: 60, k: 0, min: 0, core: ELEC.map((t) => t.id) },
  { id: 'short', name: 'Short test', note: 'When you have half an hour', n: 10, sec: 60, k: 1, min: 25 },
  { id: 'aptitude', name: 'Aptitude only', note: 'Works well on a phone', n: 20, sec: 60, k: 0, min: 0 },
  { id: 'core', name: 'Technical only', note: 'CS subjects, program output and find the bug', n: 0, m: 30, sec: 60, k: 0, min: 0 },
  { id: 'coding', name: 'Coding only', note: 'Three problems, one clock', n: 0, sec: 60, k: 3, min: 75 },
];
export const LIMITS = { n: [0, 60], m: [0, 60], sec: [0, 180], k: [0, 5], min: [0, 180] };
/** Papers with a number of up to 5 characters are from before 28 December 2026. They use only the questions of that time, so that old links keep giving the same paper. */
const OLD = { kinds: 6, problems: 30 }, old = (c) => c.seed.length < 6;
export const newSeed = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), (x) => 'abcdefghjkmnpqrstuvwxyz23456789'[x % 31]).join('');
const ALL = APTITUDE.map((t) => t.id), CS = CORE.map((t) => t.id), TECH = [...CS, ...ELEC.map((t) => t.id)]; // "all" means the 13 computer science subjects
const mask = (all, l, main = all) => (!l || (l.length === main.length && main.every((id) => l.includes(id))) ? 'all' : all.reduce((s, id, i) => s + (l.includes(id) ? 2 ** i : 0), 0).toString(36)), unmask = (all, t, main = all) => { const m = t === 'all' ? 2 ** main.length - 1 : parseInt(t, 36); return all.filter((_, i) => Math.floor(m / 2 ** i) % 2); };
export function encode(c) { return [c.n, c.sec, c.k, c.k ? c.min : 0, mask(ALL, c.topics), c.seed, ...(c.m ? [c.m, mask(TECH, c.core, CS)] : [])].join('-'); }
export function decode(s) {
  const m = /^(\d+)-(\d+)-(\d+)-(\d+)-([a-z0-9]+)-([a-z0-9]{3,12})(?:-(\d+)-([a-z0-9]+))?$/.exec(String(s || '').toLowerCase()); if (!m) return null;
  const c = { n: +m[1], sec: +m[2], k: +m[3], min: +m[4], seed: m[6], m: +(m[7] || 0) }; for (const k in LIMITS) if (c[k] < LIMITS[k][0] || c[k] > LIMITS[k][1]) return null;
  if (!c.n && !c.k && !c.m) return null; if (c.k && c.min < 5) return null;
  c.topics = unmask(ALL, m[5]); c.core = unmask(TECH, m[8] || 'all', CS); return (c.topics.length || !c.n) && (c.core.length || !c.m) ? c : null;
}
/** The questions of a test: topics take turns, and no question type comes twice before all have been used. */
export const questions = (c) => [...aptitude(c), ...technical(c)];
/** The technical round: the subjects take turns. Those with changing numbers get them from the paper. */
function technical(c) {
  if (!c.m) return []; const r = rng(`core:${c.seed}`), T = r.shuffle([...CORE, ...ELEC].filter((t) => (c.core || CS).includes(t.id))).map((t) => ({ t, left: [] })), out = [];
  for (let i = 0; out.length < c.m; i++) { const x = T[i % T.length]; if (!x.left.length) x.left = r.shuffle(x.t.q.map((q) => q[0])); out.push(makeQuestion(x.left.pop(), `${c.seed}.m${i}`)); }
  const at = (q) => TECH.indexOf(q.topic); return out.map((q, i) => [q, i]).sort((a, b) => at(a[0]) - at(b[0]) || a[1] - b[1]).map((x) => x[0]);
}
function aptitude(c) {
  if (!c.n) return []; const r = rng(`paper:${c.seed}`), T = r.shuffle(APTITUDE.filter((t) => c.topics.includes(t.id))).map((t) => ({ t, left: [] })), out = [];
  for (let i = 0; out.length < c.n; i++) { const x = T[i % T.length]; if (!x.left.length) x.left = r.shuffle(x.t.q.slice(0, old(c) ? OLD.kinds : undefined).map((q) => q[0])); out.push(makeQuestion(x.left.pop(), `${c.seed}.${i}`)); }
  const at = (q) => ALL.indexOf(q.topic); return out.map((q, i) => [q, i]).sort((a, b) => Number(at(a[0]) >= 10) - Number(at(b[0]) >= 10) || a[1] - b[1]).map((x) => x[0]); // numerical first, then reasoning
}
/** How hard the problems of a test are, for one to five of them: the easy one comes first, as in most drives */
const STEPS = [[], [2], [1, 2], [1, 2, 2], [1, 1, 2, 2], [1, 1, 2, 2, 3]];
/** The coding problems: different kinds first */
export function problems(c, all) {
  if (c.only) return all.filter((p) => p.id === c.only);
  if (!old(c)) { const r = rng(`code:${c.seed}`), l = r.shuffle(all), out = []; for (const v of STEPS[c.k]) { const f = l.filter((p) => p.level === v && !out.includes(p)); out.push(f.find((p) => !out.some((o) => o.topic === p.topic)) || f[0]); } return out; }
  const r = rng(`code:${c.seed}`), used = new Set(), l = r.shuffle(old(c) ? all.slice(0, OLD.problems) : all), a = l.filter((p) => !used.has(p.topic) && used.add(p.topic)); return [...a, ...l.filter((p) => !a.includes(p))].slice(0, c.k);
}
export const limitOf = (c, q) => (c.sec ? c.sec * (q.level === 3 || (q.code && !q.sql) ? 1.5 : 1) * 1000 : 0); // puzzles, large tables and programs get half as much time again
export const marksOf = (best) => (best ? Math.round((best.pass / best.n) * 10) : 0);
export const topicName = (id) => TOPICS.find((t) => t.id === id)?.name || id;
export const mmss = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
export const words = (ms) => { const s = Math.round(ms / 1000), m = Math.floor(s / 60); return m ? `${m} min${s % 60 ? ` ${s % 60} s` : ''}` : `${s} s`; };
export const totalMs = (c, qs) => (qs ? qs.reduce((s, q) => s + limitOf(c, q), 0) : (c.n + (c.m || 0)) * c.sec * 1000) + (c.k ? c.min * 60000 : 0);

/** Why a mark was lost. A wrong answer that the student was sure of weighs most, because he would say the same in an interview. */
export const CAUSES = [
  ['sure', 'Sure, but wrong', 'You believed something that isn’t right. In an interview you would say it with confidence, so repair these first.'],
  ['guess', 'Guessed', 'You don’t know these yet. Read the rules of the topic before you practise.'],
  ['quick', 'Too quick', 'Wrong in less than 10 seconds. You had time left: read the last line of the question once more.'],
  ['late', 'Out of time', 'The clock ended before you chose. Learn the short way, and practise until it goes faster.'],
  ['skip', 'Left out', 'Many drives take no marks away for a wrong answer. If yours doesn’t, always choose something.'],
];
const causeOf = (q, x, c) => { if (x.pick === q.answer) return ''; const lim = c ? limitOf(c, q) : 0; if (x.pick < 0) return lim && x.ms >= lim - 400 ? 'late' : 'skip'; return x.g ? 'guess' : x.ms < 10000 ? 'quick' : 'sure'; };
/** What the answers show. a: [{ pick, ms, g: guessed }] */
export function analyse(qs, a, c) {
  const rows = qs.map((q, i) => { const { pick = -1, ms = 0, g = false } = a[i] || {}; return { q, i, pick, ms, g, ok: pick === q.answer, none: pick < 0, cause: causeOf(q, { pick, ms, g }, c) }; });
  const right = rows.filter((x) => x.ok), wrong = rows.filter((x) => !x.ok && !x.none), none = rows.filter((x) => x.none), sum = (l) => l.reduce((s, x) => s + x.ms, 0), all = sum(rows);
  const topics = [...new Set(qs.map((q) => q.topic))].map((id) => { const l = rows.filter((x) => x.q.topic === id); return { id, name: topicName(id), n: l.length, ok: l.filter((x) => x.ok).length, ms: sum(l) }; }).sort((x, y) => x.ok / x.n - y.ok / y.n || y.ms - x.ms);
  const causes = CAUSES.map(([id, name, todo]) => ({ id, name, todo, n: rows.filter((x) => x.cause === id).length })).filter((x) => x.n), lucky = right.filter((x) => x.g).length;
  const tips = [], known = wrong.filter((x) => x.q.options[x.pick].why), lost = sum(wrong) + sum(none);
  if (known.length) tips.push([wrong.length === 1 ? 'Your wrong answer has a clear reason' : `${known.length} of your ${wrong.length} wrong answers ${known.length === 1 ? 'has' : 'have'} a clear reason`, `${known.length === 1 ? 'It comes' : 'They come'} from common mistakes. You find ${known.length === 1 ? 'it' : 'each one'} below, next to your answer.`]);
  if (lucky) tips.push([lucky === 1 ? 'One right answer was a guess' : `${lucky} right answers were guesses`, 'They brought marks today, but an interviewer will ask why. Read the explanation of these too.']);
  if (lost > 60000 && lost / all > 0.4 && rows.length > 4) tips.push([`${words(lost)} went into questions that brought no mark`, `That is ${Math.round((lost / all) * 100)}% of your time.`]);
  const weak = topics.find((t) => t.ok / t.n < 0.5); if (weak) tips.push([`Practise ${TECH.includes(weak.id) ? weak.name : weak.name.toLowerCase()} first`, `${weak.ok} of ${weak.n} right.`, weak.id]);
  if (!tips.length && rows.length) tips.push([right.length === rows.length ? 'Every answer is right' : 'No clear weak point', 'Try it with less time for each question.']);
  return { rows, right: right.length, wrong: wrong.length, none: none.length, ms: all, topics, tips, causes, lucky };
}
