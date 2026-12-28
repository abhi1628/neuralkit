// "What this result says": rules that point at a piece of the output and say in plain words what it is.
// A key is #2 or #-1 (a line), /pattern/ (the first line that fits), * (the whole output) or a text that must be there. {1.2} is word 2 of line 1, {$1} a part of the pattern: so the words always carry the reader's own numbers.
const word = (L, a, b) => { const l = a < 0 ? L.at(a) : L[a - 1]; if (l === undefined) return undefined; if (b === undefined) return l.trim(); const w = l.trim().split(/\s+/); return b === 'last' ? w.at(-1) : b === 'n' ? String(w.length) : w[+b - 1]; };
/** [piece of the output, words] for each rule that fits. A rule whose numbers are missing is left out. */
export function read(rules, text) {
  const L = text.replace(/\s+$/, '').split('\n').filter(l => l.trim()), R = []; if (!L.length) return R;
  for (const [k, words] of rules || []) {
    let m = null, piece = ''; if (/^#-?\d+$/.test(k)) { piece = word(L, +k.slice(1)); if (piece === undefined) continue; } else if (k[0] === '/' && k.length > 2) { const i = k.lastIndexOf('/'), re = new RegExp(k.slice(1, i), k.slice(i + 1)); const l = L.map(x => x.trim()).find(x => re.test(x)); if (!l) continue; m = l.match(re); piece = l; } else if (k !== '*') { if (!text.includes(k)) continue; piece = k; }
    let ok = true; const s = words.replace(/\{(\$?)(-?\d+)(?:\.(\w+))?\}/g, (_, d, a, b) => { const v = d ? m?.[+a] : word(L, +a, b); if (v === undefined) { ok = false; return ''; } return v; }).replace(/\{#\}/g, String(L.length)); if (ok) R.push([piece.length > 60 ? piece.slice(0, 58) + ' …' : piece, s]);
  } return R;
}
/** Reads content/means.txt: "@ id" and then lines "key => words" */
export const parse = (src, bad = []) => { const M = {}; for (const b of src.split(/^@ /m).slice(1)) { const [id, ...l] = b.trimEnd().split('\n'); if (M[id]) bad.push('twice ' + id); M[id] = l.filter(x => x.trim()).map(x => { const i = x.indexOf('=> '); if (i < 0) bad.push(`${id}: ${x}`); return [x.slice(0, i).trim(), x.slice(i + 3).trim()]; }); } return M; };
/** The number that an int has when nobody gave it a value, as this lab and Visual Studio fill it */
export const GARBAGE = /-85899\d{4}\b|-9\.255959e\+61|-107374176/;
