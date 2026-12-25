// src/lib/drive/run.js: runs a student's answer on the tests of a problem. Python runs on the student's device,
// the other languages use the runner of the Code Playground, with all tests in one run.
import { runSmall } from '../runSmall';
import { program, testText, readOutput, fixLines } from './judge.js';
const large = (t) => t.slice(1).some((x) => x && typeof x === 'object' && !Array.isArray(x));

/** → { tests: [{ i, st, v, want, ms, msg, pass }], prints, broken: message when nothing ran } */
export async function judge(p, answers, lang, code, { examples = false, onStatus } = {}) {
  const T = p.tests.map((t, i) => ({ t, i })).filter((x) => !examples || x.i < 2), full = program(lang, p.sig, code);
  const go = async (l, timeout) => { const r = await runSmall(lang, full, testText(p.sig, l.map((x) => x.t.slice(1))), onStatus, { timeout }), o = readOutput(r.out, l.length); return { r, o, l }; };
  const parts = [];
  if (lang === 'python') { // the browser gives nothing back when a program is stopped, so large inputs run on their own
    parts.push(await go(T.filter((x) => !large(x.t)), 8000));
    for (const x of T.filter((y) => large(y.t))) { if (parts[0].r.slow || parts[0].o.tests.every((t) => t.st === 'none')) break; if (parts.some((q) => q !== parts[0] && q.r.slow)) { parts.push({ r: { slow: true }, o: { tests: [{ st: 'slow' }], prints: '' }, l: [x] }); continue; } parts.push(await go([x], 6000)); }
  } else parts.push(await go(T, undefined));
  const res = new Map(), first = parts[0];
  for (const { r, o, l } of parts) l.forEach((x, k) => { let t = o.tests[k]; if (t.st === 'none' && r.slow) t = { st: 'slow' }; res.set(x.i, t); });
  const tests = T.map(({ i }) => { const t = res.get(i) || { st: 'none' }, want = answers[i]; return { i, ...t, want, pass: t.st === 'ok' && same(t.v, want, p.sig.r) }; });
  const broken = first.o.tests.every((t) => t.st === 'none') && !first.r.slow ? fixLines(lang, first.r.text || 'The program gave no result.').split('\n').filter((l) => !/^\s*File "<exec>"|_drive/.test(l)).join('\n').slice(0, 4000) : '';
  return { tests, prints: first.o.prints, broken };
}
const same = (v, want, type) => (type === 'string' ? v === want : String(v).trim().replace(/\s+/g, ' ').toLowerCase() === want);

/** An argument as the student reads it */
export const show = (v) => (typeof v === 'string' ? `"${v}"` : Array.isArray(v) ? (Array.isArray(v[0]) ? `[${v.map((r) => `[${r.join(', ')}]`).join(', ')}]` : `[${v.map((x) => (typeof x === 'string' ? `"${x}"` : x)).join(', ')}]`) : v && typeof v === 'object' ? (v.r ? `a grid of ${v.r} × ${v.c}` : `${v.n.toLocaleString('en-IN')} ${v.abc ? 'letters' : 'numbers'}`) : String(v));
export const showResult = (v, type) => (v === undefined ? '' : type === 'string' ? `"${v}"` : type === 'int[]' ? `[${v.split(' ').join(', ')}]` : v);
export const isLarge = large;
