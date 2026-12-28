// src/lib/drive/defend.js: which answers an interviewer would ask about, and a plain comparison of words. There is no AI in it.
/** Up to 5 of the student's own answers from the technical round: wrong ones, a lucky guess, and right ones. Subjects change where possible. */
export function choose(rows, n = 5) {
  const all = rows.filter((x) => x.q.next && !x.none), wrong = all.filter((x) => !x.ok).sort((a, b) => Number(b.cause === 'sure') - Number(a.cause === 'sure')), luck = all.filter((x) => x.ok && x.g), sure = all.filter((x) => x.ok && !x.g), out = [];
  const take = (l, k) => { for (const pass of [0, 1]) for (const x of l) { if (k <= 0 || out.length >= n) return; if (out.includes(x) || (!pass && out.some((o) => o.q.topic === x.q.topic))) continue; out.push(x); k--; } };
  take(wrong, 2); take(luck, 1); take(sure, n); take([...wrong, ...luck], n);
  return out.sort((a, b) => Number(a.ok) - Number(b.ok) ? (a.i % 2) - (b.i % 2) || a.i - b.i : a.i - b.i); // not all wrong ones first
}
const STOP = new Set('about above after again also always another because been before being below between both came cannot comes could does doing done down each either else even every from gets give gives goes have here into isn itself just keep know like made make makes many more most much must need needs never none nothing often once only other others over same should since some something still such than that their them then there these they thing things this those three through time times under until used uses using very want well were what when where which while will with without would your yours'.split(' '));
const stem = (w) => w.replace(/(ing|ed|es|s)$/, ''), split = (t) => t.toLowerCase().replace(/[’']/g, '').match(/[a-z]{4,}|\d[\d,.]*\d/g) || [];
/** The important words of a good answer, and which of them the student wrote. Words of the question don't count. */
export function compare(text, good, question = '') {
  const said = new Set(split(text).map(stem)), asked = new Set(split(question).map(stem)), seen = new Set(), key = split(good).filter((w) => { const s = stem(w); if (STOP.has(w) || asked.has(s) || seen.has(s)) return false; seen.add(s); return true; }).slice(0, 10);
  return { has: key.filter((w) => said.has(stem(w))), not: key.filter((w) => !said.has(stem(w))) };
}
