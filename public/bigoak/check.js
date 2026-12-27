// Checks a solution: the program runs with several inputs, and its output is compared
import { compile, quick, count, CErr } from './run.js'; export { CErr };
const norm = s => s.replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
/** answer of a task: the start code with the given parts replaced */
export const answer = t => typeof t.answer === 'string' ? t.answer : t.answer.reduce((s, [a, b]) => { if (!s.includes(a)) throw new Error(t.id + ': part not found: ' + a); return s.replace(a, () => b); }, t.code);
const wants = new Map(); export function expected(t) { if (!wants.has(t.id)) { const P = compile(answer(t)); wants.set(t.id, t.tests.map(i => norm(quick(P, i, 2e7).text))); } return wants.get(t.id); }
export function mark(t, src) {
  const P = compile(src), W = expected(t), o = []; let stop = false;
  t.tests.forEach((inp, k) => { if (stop) return; const r = quick(P, inp, 6e6), got = norm(r.text); let ok = got === W[k] && !r.crash && !r.endless, why = ''; if (r.crash) why = `The program stops in line ${r.crash.line}: ${r.crash.msg}.`; else if (r.endless) { why = 'The program doesn\'t come to an end.'; stop = true; } else if (r.stuck) why = 'The program waits and never ends.'; else if (!ok) why = 'The output is different.'; if (ok && t.free && r.leak) { ok = false; why = `${r.leak} block${r.leak > 1 ? 's' : ''} from malloc() never given back with free().`; } o.push({ ok, why, input: inp, want: W[k], got: r.text.trim().slice(0, 600), crash: !!r.crash }); });
  if (t.must) for (const [re, say] of t.must) o.push({ ok: new RegExp(re).test(src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '')), why: say, rule: say });
  if (t.fast && o.every(x => x.ok)) { const [key, inp, max, say] = t.fast, c = count(P, inp, 2e7); o.push({ ok: !c.crash && !c.endless && c[key] <= max, why: `${say} Yours needs ${c[key].toLocaleString('en-IN')}, at most ${max.toLocaleString('en-IN')} are allowed.`, rule: say }); }
  return o;
}
