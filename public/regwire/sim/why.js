// Answers "why does this signal have this value?" from what the simulator recorded.
import { valueAt, fmt, isVar } from './sim.js'; import { SWITCHES } from './switch.js';

const base = g => g.alias || g;
const RST = /^(n?a?rst|n?reset|clr|clear|init|por)|(rst|reset|clear)(_?[nb]i?)?$/i;
export const isReset = n => RST.test(n);
export const text = (sim, e) => { const s = sim.files?.[e?.file]; return s ? s.slice(e.pos, e.end).replace(/\s+/g, ' ').trim() : ''; };
export function show(g, v, el) { if (g.enums && !v.b) { const e = g.enums.find(q => q[1] === v.a); if (e) return e[0]; } if (g.ty === 'boolean') return v.a ? 'true' : 'false'; if (g.num && !v.b) return fmt(v, g.w, g.s, g.s ? 'sdec' : 'dec'); if (g.w === 1) return fmt(v, 1).toUpperCase(); if (v.b === 0n) return g.w <= 4 ? v.a.toString(2).padStart(g.w, '0') + ` (${v.a})` : g.kind === 'integer' || g.kind === 'int' || g.s ? fmt(v, g.w, true, 'sdec') : `${v.a}`; const m = (1n << BigInt(g.w)) - 1n; return v.b === m && v.a === m ? 'X' : v.b === m && !v.a ? 'Z' : fmt(v, g.w, false, g.w > 16 ? 'hex' : 'bin'); }
const nm = (g, el) => g.name + (el != null ? `[${el}]` : '');

function entry(g, seq, t) { // last change and last attempt at or before a moment
  g = base(g); const ok = e => (seq == null || e.seq <= seq) && (t == null || e.t <= t); let a = null, b = null;
  for (let i = g.log.length - 1; i >= 0; i--) if (ok(g.log[i])) { a = g.log[i]; break; } for (let i = g.tries.length - 1; i >= 0; i--) if (ok(g.tries[i])) { b = g.tries[i]; break; } return { a, b, last: b && (!a || b.seq > a.seq) ? b : a };
}
function entryEl(g, seq, el) { g = base(g); for (let i = g.log.length - 1; i >= 0; i--) if (g.log[i].seq <= seq && g.log[i].el === el) return g.log[i]; for (let i = g.tries.length - 1; i >= 0; i--) if (g.tries[i].seq <= seq && g.tries[i].el === el) return g.tries[i]; return null; }
function uniq(sim, c) { const m = new Map(); for (const [g, el] of c?.reads || []) { const k = base(g).full + '|' + el; if (!m.has(k)) m.set(k, { g, el, v: base(g).arr && el == null ? null : valueAt(g, c.seq, el), seq: c.seq }); } return [...m.values()]; }

function condSay(sim, c) {
  const rs = uniq(sim, c).filter(r => r.v).map(r => ({ ...r, s: `${nm(r.g, r.el)} was ${show(r.g, r.v)}` })); const why = rs.length ? rs.map(r => r.s).join(', ') : '';
  if (c.k === 'if') return { it: c.it, code: c.it.vh ? `if ${text(sim, c.it.c)}` : `if (${text(sim, c.it.c)})`, say: c.unk ? `The test was unknown, so ${c.it.vh ? 'VHDL' : 'Verilog'} took the "else" side` : c.took ? 'The test was true' : 'The test was false, so it went to "else"', why, reads: rs, unk: c.unk };
  const l = c.item; return { it: c.it, code: c.it.vh ? `case ${text(sim, c.it.e)}` : `${c.it.kind} (${text(sim, c.it.e)})`, say: !l ? 'No choice matched' : l.def ? `No other choice matched, so it used "${c.it.vh ? 'others' : 'default'}"` : `It matched ${l.vals.map(v => text(sim, v)).join(', ')}`, why, reads: rs, line: l?.line };
}
export function explain(sim, g, t, at = null, el) { // at = exact moment inside a time step, used when following a value back
  if (el != null) { const a = entryEl(g, at, el), v = valueAt(g, at, el), r = { g, v, name: nm(g, el), shown: show(g, v), t, since: a ? a.t : 0, unknown: v.b !== 0n }; if (r.unknown) return { ...r, ...trace(sim, g, at, el) }; return a?.c ? { ...r, cause: describe(sim, a.c, base(g)) } : { ...r, start: true }; }
  const { a, last } = entry(g, at, t), seq = last ? last.seq : 0, v = valueAt(g, at ?? (Infinity === t ? Infinity : seqTo(g, t))), G = base(g), r = { g, v, name: g.name, shown: show(g, v), t, since: a ? a.t : 0, unknown: v.b !== 0n };
  if (r.unknown) return { ...r, ...trace(sim, g, last ? last.seq : 0) };
  const c = a?.c; if (!c) return { ...r, start: true }; r.cause = describe(sim, c, G); return r;
}
const seqTo = (g, t) => { let s = 0; for (const e of base(g).log) { if (e.t > t) break; s = e.seq; } return s; };
function describe(sim, c, G) {
  const o = { it: c.it, k: c.k, line: c.it?.line, file: c.it?.file, code: c.it ? text(sim, c.it) : '', reads: uniq(sim, c).filter(r => r.v).map(r => ({ ...r, shown: show(r.g, r.v) })) };
  if (c.k === 'board') { o.say = 'You set it on the board'; return o; } if (c.k === 'init') { o.say = 'This is its starting value'; return o; }
  if (c.k === 'port') { o.say = c.it.child.ports && base(G).scope === c.it.child ? `It comes in through port ${c.it.port}` : `It comes out of ${c.it.child.name} (${c.it.child.def.name}), port ${c.it.port}`; return o; }
  o.say = c.k === 'nba' ? 'This line set it' : c.k === 'gate' ? SWITCHES.has(c.it.type) ? /tran/.test(c.it.type) ? `This ${c.it.type} joins it to another wire` : `This ${/cmos/.test(c.it.type) ? 'transmission gate' : `${c.it.type} transistor`} was the last to change it` : `This ${c.it.type} gate drives it` : c.k === 'assign' ? 'This line always drives it' : 'This line set it';
  if (c.trig) { const { sig, edge } = c.trig; o.trig = { g: sig, edge, line: c.trig.line, say: edge ? `${sig.name} went ${edge === 'posedge' ? 'from 0 to 1' : 'from 1 to 0'}` : `${sig.name} changed` }; }
  o.conds = []; for (let q = c.cond; q; q = q.up) o.conds.unshift(condSay(sim, q)); return o;
}
const literalX = e => { if (!e || typeof e !== 'object') return false; if (e.k === 'num') return e.b !== 0n; if (e.k === 'fill') return 'xz'.includes(e.v); for (const k of ['e', 'l', 'r', 'c', 't', 'f', 'base']) if (literalX(e[k])) return true; return (e.parts || []).some(literalX); };

function trace(sim, g0, seq0, el0) { // follow an unknown value back to where it began
  const steps = [], seen = new Set(); let g = g0, seq = seq0, el = el0;
  for (let n = 0; n < 40; n++) {
    const G = base(g), key = G.full + '|' + el; if (seen.has(key)) return { steps, root: rootSelf(sim, g, steps.at(-1)?.c) }; seen.add(key);
    const e = el != null ? entryEl(g, seq, el) : entry(g, seq, null).last, v = valueAt(g, seq, el), allZ = v.a === 0n && v.b === (1n << BigInt(G.w)) - 1n;
    if (!e || !e.c) { steps.push({ g, el, v }); return { steps, root: rootNone(sim, g, el, allZ) }; }
    const c = e.c, d = describe(sim, c, G); steps.push({ g, el, v, c, d, t: e.t });
    if (c.k === 'board') return { steps, root: { say: `${g.name} was left unknown on the board.`, fix: 'Set it to 0 or 1.' } };
    const live = G.drv.filter(q => (~q.a & q.b & q.m) !== q.m), rs = uniq(sim, c).filter(r => !r.v || r.v.b), others = rs.filter(r => !(base(r.g) === G && r.el === el));
    if (live.length > 1 && !allZ) { const ls = [...new Set(live.map(q => q.n.it.line))]; if (!rs.length) return { steps, root: { kind: 'fight', say: ls.length > 1 ? `Lines ${ls.join(' and ')} both drive ${g.name}, and they don't agree.` : `Two things on line ${ls[0]} drive ${g.name}, and they don't agree.`, fix: 'Only one line should drive a wire at a time. For a shared bus, the others must give z.', line: ls.at(-1), file: c.it.file } }; }
    const next = others.find(r => !seen.has(base(r.g).full + '|' + (r.el ?? undefined))) || others[0];
    if (next) { g = next.g; el = next.el ?? undefined; seq = next.seq; continue; }
    if (rs.length) return { steps, root: rootSelf(sim, g, c) };
    if (allZ) return { steps, root: { kind: 'z', say: `Line ${c.it.line} gives ${g.name} the value z, which means "not connected".`, fix: 'Turn on whatever should drive it.', line: c.it.line, file: c.it.file } };
    const L = `Line ${c.it.line}`, at = { line: c.it.line, file: c.it.file }; if (literalX(c.it.rhs)) return { steps, root: { kind: 'lit', say: `${L} gives it x on purpose.`, fix: 'Often this is a "default" that was never meant to run. Check why it did.', ...at } };
    if (c.it.lhs && c.it.lhs.k !== 'id' || G.w > 1 && v.b !== (1n << BigInt(G.w)) - 1n) return { steps, root: { kind: 'part', say: `Only some bits of ${g.name} have been given a value.`, fix: `Give every bit a value, for example ${g.name} = 0; first.`, ...at } };
    return { steps, root: { kind: 'calc', say: `${L} can't work out a value.`, fix: 'Look for a division by zero, or an index that is outside the memory or vector.', ...at } };
  }
  return { steps, root: { say: 'The trail is too long to follow.', fix: '' } };
}
function resetOf(sim, G) { // a line that gives a fixed value, and the reset that turns it on
  for (const w of G.writers) if (w.rhs && ['num', 'fill'].includes(w.rhs.k) || w.rhs?.k === 'id' && G.scope.find?.(w.rhs.name)?.param) { const r = [...G.scope.syms.values()].find(q => !q.param && isReset(q.name)); if (r) return { w, r }; } return null;
}
function rootSelf(sim, g, c) {
  const G = base(g), z = resetOf(sim, G), n = g.name, at = c?.it ? { line: c.it.line, file: c.it.file } : {};
  if (z) return { kind: 'self', say: `${n} is worked out from its own old value, and it never had a first one. ${z.r.name} hasn't been used yet.`, fix: `Turn ${z.r.name} on${/n$|_b$/i.test(z.r.name) ? ' (set it to 0)' : ''}, give one clock pulse, then turn it off.`, line: z.w.line, file: z.w.file };
  return { kind: 'self', say: `${n} is worked out from its own old value, and it never had a first one.`, fix: c?.it?.vh ? `Add a reset, or a starting value: signal ${n} : ... := (others => '0');` : `Add a reset, for example: if (rst) ${n} <= 0; else ...`, ...at };
}
function rootNone(sim, g, el, z) {
  const G = base(g), n = nm(g, el);
  if (!isVar(G.kind)) { if (!G.drv.length && !G.tr) return { kind: 'open', say: G.dir === 'input' ? `Nothing is connected to the input ${n}.` : `Nothing drives the wire ${n}.`, fix: G.dir === 'input' ? 'Connect it where the module is used.' : G.scope?.root?.().def?.vh ? `Add "${g.name} <= ...;", or connect it to an output. Check the spelling too.` : `Add an "assign ${g.name} = ...;", or connect it to a module's output. Check the spelling too.`, line: G.line, file: G.file }; return { say: `${n} has no value yet.`, fix: '' }; }
  if (!G.writers.length) return { kind: 'never', say: `No line in the code ever gives ${n} a value.`, fix: 'Assign it, or check the spelling of the name.', line: G.line, file: G.file };
  const r = resetOf(sim, G), w = G.writers[0]; if (el != null) return { kind: 'mem', say: `${n} is being read, but nothing has been written there yet.`, fix: 'Write to that address first, or fill the memory at the start.', line: w.line, file: w.file };
  if (r) return { kind: 'notyet', say: `${n} has no value yet, because ${r.r.name} hasn't been used.`, fix: `Turn ${r.r.name} on${/n$|_b$/i.test(r.r.name) ? ' (set it to 0)' : ''}, give one clock pulse, then turn it off.`, line: r.w.line, file: r.w.file };
  return { kind: 'notyet', say: `${n} has no value yet. Line ${w.line} would give it one, but it hasn't run.`, fix: `A ${w.vh ? 'signal' : 'reg'} starts as X${w.vh ? ' (VHDL says U)' : ''} until something is written to it. Give a clock pulse, or add a reset.`, line: w.line, file: w.file };
}
