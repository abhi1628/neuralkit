// Finds bugs that compile without any error. Each message says what goes wrong, in plain words, and how to fix it.
import { isVar, isInt, dist } from './sim.js';
import { isReset } from './why.js';

export function lint(sim) {
  const out = [], keys = new Set();
  const add = (kind, at, title, say, fix, level = 'bug') => { const k = kind + at.file + at.line + title; if (keys.has(k)) return; keys.add(k); out.push({ kind, line: at.line, pos: at.pos, end: at.end, file: at.file, title, say, fix, level }); };
  const B = g => g.alias || g, size = g => g.vec ? `[${g.msb}:${g.lsb}] ` : '';
  for (const w of sim.warn) switch (w.kind) {
    case 'trunc': { const t = w.lhs.name || w.lhs.base?.name || 'The left side'; add('trunc', w, `${w.rw} bits go into ${w.lw}`, `${t} has ${w.lw} bit${w.lw > 1 ? 's' : ''}, but the right side has ${w.rw}. The top ${w.rw - w.lw} ${w.rw - w.lw > 1 ? 'are' : 'is'} thrown away.`, `Make ${t} wider, or pick the bits you want.`, 'care'); break; }
    case 'portw': add('portw', w, `Port ${w.port} has the wrong size`, `${w.port} of ${w.m.name} is ${w.pw} bit${w.pw > 1 ? 's' : ''} wide, but ${w.ew} ${w.ew > 1 ? 'are' : 'is'} connected.`, w.ew < w.pw ? 'The missing bits become 0 or Z. Check the size of the wire you connected.' : 'The extra bits are lost. Check the size of the wire you connected.'); break;
    case 'open': if (w.sig.dir === 'input') add('open', w, `Input ${w.sig.name} is not connected`, `${w.inst.name} never gets a value for ${w.sig.name}, so results become X.`, w.inst.vh ? `Add ${w.sig.name} => ... to this port map.` : `Add .${w.sig.name}(...) to this instance.`); break;
    case 'oob': add('oob', w, `${w.sig.name}[${w.n}] doesn't exist`, `${w.sig.name} is declared [${w.sig.msb}:${w.sig.lsb}]. Reading outside it gives X.`, 'Check the index.'); break;
    case 'oobr': add('oob', w, 'These bits don\'t exist', `[${w.h}:${w.l}] goes outside ${w.sig ? `${w.sig.name}, which is [${w.sig.msb}:${w.sig.lsb}]` : 'the value'}.`, 'Check the range.'); break;
    case 'oror': add('oror', w, 'Use "or", not ||', '@(a || b) waits for the result of a || b to change, so it misses most changes.', 'Write @(a or b), or simply @(*).'); break;
  }
  const scopes = []; const walk = s => { scopes.push(s); s.kids.forEach(k => k.isMod !== undefined && walk(k)); }; sim.roots.forEach(walk);
  const done = new Set();
  for (const sc of scopes) {
    const top = !sc.parent, tb = sc.isMod && !sc.ports.length || !!sc.root && !sc.root().ports?.length; if (sc.isMod && done.has(sc.def)) continue; if (sc.isMod) done.add(sc.def);
    const own = new Map(); // reg -> blocks that write it
    for (const p of sc.procs || []) {
      const it = p.it, as = [], reads = new Set(); collect(sim, it.body, sc, as, [], reads); for (const a of as) { const s = own.get(a.g) || new Set(); s.add(it); own.set(a.g, s); }
      if (it.k !== 'always' || tb || it.vtype === 'assert' || it.type === 'vproc' && (!it.list || hasEv(it.body))) continue;
      const V = it.vh, ctl = it.type === 'vproc' ? { k: 'evs', list: it.list, end: it.pos + 8 } : it.body.k === 'event' ? it.body.ctl : null, edges = ctl?.k === 'evs' ? ctl.list.filter(q => q.edge) : [], comb = it.type === 'always_comb' || ctl?.k === 'star' || ctl?.k === 'evs' && !edges.length, body = ctl && it.type !== 'vproc' ? it.body.body : it.body;
      if (edges.length) {
        for (const a of as) if (!a.nb && !a.g.variable && !isInt(a.g.kind) && usedOutside(sim, a.g, it, sc)) add('blk', a.it, `Use <= for ${a.g.name}`, `This block runs on a clock edge. With =, ${a.g.name} changes at once, so other lines that read it on the same edge may see the new value instead of the old one.`, 'Use <= for every flip-flop.');
        let f = body; while (f?.k === 'block' && f.stmts.length) f = f.stmts[0];
        if (f?.k === 'if') for (const q of edges) { if (q.e.k !== 'id') continue; const n = q.e.name, c = pol(f.c, n); if (c === null) continue; if (q.edge === 'posedge' && c === 0 && edges.length > 1) add('pol', { ...f, line: f.line, file: it.file }, `${n} is used the wrong way round`, `The block wakes when ${n} goes to 1, but the test is true when ${n} is 0.`, V ? `Test ${n} = '1' instead.` : `Write "negedge ${n}" with this test, or test "if (${n})".`); if (q.edge === 'negedge' && c === 1 && edges.length > 1) add('pol', { ...f, file: it.file }, `${n} is used the wrong way round`, `The block wakes when ${n} goes to 0, but the test is true when ${n} is 1.`, V ? `Test ${n} = '0' instead.` : `Write "if (!${n})", or use "posedge ${n}".`); }
        for (const g of new Set(as.map(a => a.g))) { const mine = as.filter(a => a.g === g); if (g.initial || g.arr || g.local || isInt(g.kind)) continue; if (mine.every(a => a.rd.has(g) || a.cr.has(g) && ![...a.cr].some(q => isReset(q.name)))) add('rst', mine[0].it, `${g.name} never gets a first value`, `Every line that sets ${g.name} needs its old value, and that starts as X. So it stays X forever.`, V ? `Add a reset, or a starting value: signal ${g.name} : ... := (others => '0');` : `Add a reset: if (rst) ${g.name} <= 0;`); }
      } else if (comb) {
        for (const a of as) if (a.nb && !V) add('nbc', a.it, `Use = for ${a.g.name}`, 'This block has no clock. With <=, the new value arrives late, and lines below still see the old one.', 'Use = in blocks without a clock.', 'care');
        if (ctl?.k === 'evs') { const rs = new Set(), ws = new Set(); sim.stReads(body, sc, rs, ws, true); const have = new Set(); ctl.list.forEach(q => sim.reads(q.e, sc, have)); const miss = [...rs].filter(g => !have.has(B(g)) && !ws.has(g) && !g.local && !g.arr); if (miss.length) add('sens', { ...it, end: ctl.end }, `The ${V ? 'process' : '@(...)'} list is missing ${miss.map(g => g.name).join(', ')}`, `When ${miss[0].name} changes, this block doesn't run, so the output keeps an old value in simulation. The real chip would behave differently.`, V ? 'Add it to the list, or write process(all) in VHDL-2008.' : 'Write @(*) and Verilog will fill in the list.'); }
        if (it.type !== 'always_latch') { const all = new Set(as.map(a => a.g)), sure = full(sim, body, sc); for (const g of all) if (!sure.has(g) && !g.local && !(g.variable && g.initial) && (V || !isInt(g.kind))) { const h = hole(sim, body, sc, g) || body; add('latch', { ...h, file: it.file }, `${g.name} keeps its old value sometimes`, h.k === 'case' ? `Some values of the case don't set ${g.name}, so it remembers the last one. The chip gets a latch you didn't ask for.` : `When this "if" is false, nothing sets ${g.name}, so it remembers the last value. The chip gets a latch you didn't ask for.`, h.k === 'case' ? V ? `Set ${g.name} in every "when", or once at the top of the process.` : `Add "default: ${g.name} = 0;", or set ${g.name} at the top of the block.` : V ? `Add an "else", or set ${g.name} once at the top of the process.` : `Add an "else", or set ${g.name} = 0; at the top of the block.`); } }
      }
    }
    for (const [g, s] of own) if (s.size > 1 && !tb && [...s].filter(i => i.k === 'always').length > 1) { const ls = [...s].filter(i => i.k === 'always').map(i => i.line); add('multi', [...s][1], `${g.name} is set in two ${s.values().next().value.vh ? 'processes' : 'always blocks'}`, `The ${s.values().next().value.vh ? 'processes' : 'blocks'} on lines ${ls.join(' and ')} both write ${g.name}. They will fight, and a real chip can't be built from this.`, s.values().next().value.vh ? 'Set each signal in one process only.' : 'Set each reg in one always block only.'); }
    for (const g of sc.decls) {
      if (g.alias) continue; if (g.implicit) { const near = sc.decls.find(q => q !== g && !q.implicit && q.name.length > 1 && dist(q.name, g.name) < 2); add('impl', g, `${g.name} was never declared`, `Verilog quietly made it a new 1-bit wire. If this is a spelling mistake, nothing useful is connected.`, near ? `Did you mean "${near.name}"?` : 'Declare it, or fix the spelling.'); }
      const isIn = g.dir === 'input'; if (isIn) continue; const used = g.readers > 0;
      if (!isVar(g.kind) && !g.drv.length && !g.tr && g.pull === undefined && !['supply0', 'supply1'].includes(g.kind) && (used || g.dir === 'output')) add('und', g, `Nothing drives ${g.name}`, `${g.name} is ${g.dir === 'output' ? 'an output' : 'used'}, but no line gives it a value. It stays Z.`, sc.def?.vh ? `Add "${g.name} <= ...;", or connect it to an output.` : `Add "assign ${g.name} = ...;", or connect it to a module's output.`);
      if (isVar(g.kind) && !g.writers.length && !g.initial && (used || g.dir === 'output') && !g.arr) add('und', g, `${g.name} never gets a value`, `${g.name} is ${g.dir === 'output' ? 'an output' : 'used'}, but no line sets it. It stays X.`, 'Set it, or check the spelling.');
      if ((!isVar(g.kind) || sc.def?.vh) && g.drv.length > 1) { let seen = 0n; for (const d of g.drv) { if (seen & d.m && !hasZ(d.n.it) && !g.drv.some(q => hasZ(q.n.it)) && (g.kind === 'wire' || sc.def?.vh)) { add('dbl', d.n.it, `${g.name} is driven twice`, `Lines ${[...new Set(g.drv.map(q => q.n.it.line))].join(' and ')} both drive ${g.name}. If they disagree, it becomes X.`, 'Keep only one of them.'); break; } seen |= d.m; } }
    }
    if (sc.isMod) for (const pn of sc.ports) { const g = sc.syms.get(pn); if (g.dir === 'input' && !g.readers) add('unused', g, `Input ${pn} is never used`, `Changing ${pn} does nothing in ${sc.def.name}.`, 'Use it, or remove it.', 'care'); }
  }
  const o = { bug: 0, care: 1 }; return out.sort((a, b) => (a.file === b.file ? 0 : a.file === 'design' ? -1 : 1) || o[a.level] - o[b.level] || a.line - b.line);
}
const hasEv = q => !!q && typeof q === 'object' && (q.k === 'sys' && q.name === '$vevent' || ['c', 'l', 'r', 'e', 't', 'f', 'body'].some(k => hasEv(q[k])) || (q.stmts || []).some(hasEv));
const hasZ = it => { if (it.type?.includes?.('if') || /mos$|^r?tran/.test(it.type || '') || it.s0 !== undefined || it.s1 !== undefined) return true; const f = e => { if (!e || typeof e !== 'object') return false; if (e.k === 'num') return e.b !== 0n && (e.a & e.b) !== e.b; if (e.k === 'fill') return e.v === 'z'; return ['e', 'l', 'r', 'c', 't', 'f'].some(k => f(e[k])) || (e.parts || []).some(f); }; return f(it.rhs) || it.k === 'port' && true; };
const pol = (c, n) => c.k === 'two' ? pol(c.e, n) : c.k === 'id' && c.name === n ? 1 : c.k === 'un' && ['!', '~'].includes(c.op) && c.e.k === 'id' && c.e.name === n ? 0 : c.k === 'bin' && ['==', '==='].includes(c.op) && c.l.k === 'id' && c.l.name === n && c.r.k === 'num' ? Number(c.r.a !== 0n) : null;
function targets(sim, e, sc) { if (e.k === 'cat') return e.parts.flatMap(q => targets(sim, q, sc)); const g = sim.rootSig(e, sc); return g ? [g] : []; }
const inner = (st, sc) => st.name && sc.kids.get(st.name) || (st.decls?.length && sc.kids.get('blk' + st.line)) || sc;
function collect(sim, st, sc, out, conds, reads) {
  if (!st) return; const go = (q, c = conds, s = sc) => collect(sim, q, s, out, c, reads); const R = (e, s = new Set()) => { try { return sim.reads(e, sc, s); } catch { return s; } };
  switch (st.k) {
    case 'block': case 'fork': if (st.decls.length) return; st.stmts.forEach(q => go(q, conds, inner(st, sc))); break;
    case 'ba': case 'nba': { let ts; try { ts = targets(sim, st.lhs, sc); } catch { return; } const cr = new Set(); conds.forEach(c => R(c, cr)); const rd = R(st.rhs); for (const g of ts) out.push({ g, nb: st.k === 'nba', it: st, rd, cr }); break; }
    case 'if': go(st.t, [...conds, st.c]); go(st.f, [...conds, st.c]); break; case 'case': st.items.forEach(i => go(i.body, [...conds, st.e])); break;
    case 'for': if (st.decls.length) return; [...st.init, st.body, ...st.step].forEach(q => go(q)); break; case 'while': case 'repeat': case 'forever': case 'delay': case 'event': case 'wait': case 'foreach': go(st.body); break;
  }
}
function usedOutside(sim, g, it, sc) { if (g.dir === 'output') return true; let n = false; const all = sc.root(); const visit = s => { for (const p of s.procs || []) if (p.it !== it) { const o = new Set(); try { sim.stReads(p.it.body, s, o, new Set(), true); } catch { } if (o.has(g)) n = true; } for (const c of s.nodes) if (c.reads.has(g)) n = true; s.kids.forEach(k => !k.isMod && k.nodes && visit(k)); }; visit(all); return n; }
const join = a => a.reduce((x, y) => new Set([...x].filter(q => y.has(q))));
function covers(sim, st, sc) { if (st.items.some(i => i.def)) return true; let w; try { w = sim.size(st.e, sc).w; } catch { return false; } if (w > 10) return false; const ls = []; for (const i of st.items) for (const v of i.vals) { if (!sim.isConst(v, sc)) return false; const c = sim.constV(v, sc); const dc = st.kind === 'case' ? 0n : st.kind === 'casez' ? ~c.a & c.b : c.b; if (c.b & ~dc) continue; ls.push([c.a, ~dc]); } for (let v = 0n; v < 1n << BigInt(w); v++) if (!ls.some(([a, m]) => ((a ^ v) & m) === 0n)) return false; return true; }
function full(sim, st, sc) { // signals set on every path through a statement
  const none = new Set(); if (!st) return none;
  switch (st.k) { case 'block': { const s2 = inner(st, sc), o = new Set(); for (const q of st.stmts) for (const g of full(sim, q, s2)) o.add(g); return o; } case 'ba': case 'nba': try { return new Set(targets(sim, st.lhs, sc)); } catch { return none; } case 'if': return st.f ? join([full(sim, st.t, sc), full(sim, st.f, sc)]) : none; case 'case': return covers(sim, st, sc) && st.items.length ? join(st.items.map(i => full(sim, i.body, sc))) : none; case 'for': case 'repeat': case 'while': case 'foreach': return full(sim, st.body, sc); } return none;
}
function hole(sim, st, sc, g) { // the innermost if or case where the signal is forgotten
  const has = q => { const o = []; collect(sim, q, sc, o, [], null); return o.some(a => a.g === g); };
  if (!st || !has(st)) return null; switch (st.k) { case 'block': for (const q of st.stmts) { const h = hole(sim, q, sc, g); if (h) return h; } return null; case 'if': { if (full(sim, st, sc).has(g)) return null; for (const q of [st.t, st.f]) if (q && has(q) && !full(sim, q, sc).has(g)) { const h = hole(sim, q, sc, g); if (h) return h; } return st; } case 'case': { if (full(sim, st, sc).has(g)) return null; if (!covers(sim, st, sc)) return st; for (const i of st.items) if (has(i.body)) { const h = hole(sim, i.body, sc, g); if (h) return h; } return st; } case 'for': case 'repeat': return hole(sim, st.body, sc, g); } return null;
}
