// Turns one module into boxes and wires for the circuit view.
const GATE = { '&': 'and', '|': 'or', '^': 'xor', '~^': 'xnor', '&&': 'and', '||': 'or' };
import { SWITCHES, TRANS } from './switch.js';
export function graph(sim, sc) {
  const nodes = [], edges = [], driver = new Map(); let id = 0; const B = g => g.alias || g;
  const node = o => { const n = { id: 'n' + id++, ins: [], outs: [], ...o }; nodes.push(n); return n; }; const pin = (n, side, o) => { const p = { id: `${n.id}_${side}${n[side].length}`, ...o }; n[side].push(p); return p; };
  const drive = (g, n, p, bits) => { const k = B(g).full; if (!driver.has(k)) driver.set(k, []); driver.get(k).push({ n, p, bits }); }; const wants = [];
  const want = (g, n, p, sel) => wants.push({ g, n, p, sel });
  const own = s => { const l = [s]; s.kids.forEach(k => { if (!k.isMod && k.nodes) l.push(...own(k)); }); return l; }; const scopes = own(sc);
  for (const pn of sc.ports) { const g = sc.syms.get(pn); if (g.dir === 'input') { const n = node({ t: 'in', label: pn, g }); drive(g, n, pin(n, 'outs', {})); } else { const n = node({ t: 'out', label: pn, g }); want(g, n, pin(n, 'ins', {}), ''); } }
  const txt = e => { const f = sim.files?.[e.file]; return f ? f.slice(e.pos, e.end).replace(/\s+/g, ' ') : ''; };
  const val = (e, s) => { try { return { f: sim.self(e, s).f, w: sim.size(e, s).w }; } catch { return null; } };
  function feed(e, s, n, p, d) { // connect an expression to an input pin
    e = sim.nz(e, s); if (e.k === 'conv' || e.k === 'two') return feed(e.e, s, n, p, d); if (e.k === 'slice' || e.k === 'index' && e.base.k === 'slice') { const g = sim.rootSig(e, s); if (g) { want(g, n, p, txt(e).slice(txt(e).search(/[.\[]/))); return; } }
    if (e.k === 'id' || ((e.k === 'index' || e.k === 'range' || e.k === 'irange') && e.base.k === 'id')) { const g = sim.look(e.k === 'id' ? e : e.base, s); if (!g.param) { want(g, n, p, e.k === 'id' ? '' : txt(e).slice(txt(e).indexOf('['))); if (e.k !== 'id' && !sim.isConst(e.idx || e.start || e.hi, s)) sim.reads(e.idx || e.start, s).forEach(q => want(q, n, pin(n, 'ins', {}), '')); return; } }
    if (sim.isConst(e, s)) { const c = node({ t: 'const', label: txt(e) || String(e.a ?? '') }); edges.push({ from: c, fp: pin(c, 'outs', {}), to: n, tp: p, v: val(e, s) }); return; }
    const r = expr(e, s, d + 1); edges.push({ from: r.n, fp: r.p, to: n, tp: p, v: val(e, s) });
  }
  function expr(e, s, d) {
    if (e.k === 'conv' || e.k === 'two') return expr(e.e, s, d); let n; if (d > 7) n = null; else if (e.k === 'bin' && GATE[e.op]) { n = node({ t: 'gate', gate: GATE[e.op], line: e.line, file: e.file }); const flat = q => q.k === 'bin' && q.op === e.op && e.op !== '~^' ? [...flat(q.l), ...flat(q.r)] : [q]; for (const q of flat(e)) feed(q, s, n, pin(n, 'ins', {}), d); }
    else if (e.k === 'un' && ['~', '!'].includes(e.op)) { const q = e.e; if (q.k === 'bin' && ['&', '|', '^'].includes(q.op) && e.op === '~') { const r = expr(q, s, d); r.n.gate = { and: 'nand', or: 'nor', xor: 'xnor' }[r.n.gate]; return r; } n = node({ t: 'gate', gate: 'not', line: e.line, file: e.file }); feed(q, s, n, pin(n, 'ins', {}), d); }
    else if (e.k === 'un' && ['&', '|', '^', '~&', '~|', '~^'].includes(e.op)) { n = node({ t: 'gate', gate: { '&': 'and', '|': 'or', '^': 'xor', '~&': 'nand', '~|': 'nor', '~^': 'xnor' }[e.op], line: e.line, file: e.file }); feed(e.e, s, n, pin(n, 'ins', {}), d); }
    else if (e.k === 'cond') { n = node({ t: 'mux', line: e.line, file: e.file }); feed(e.t, s, n, pin(n, 'ins', { label: '1' }), d); feed(e.f, s, n, pin(n, 'ins', { label: '0' }), d); feed(e.c, s, n, pin(n, 'ins', { sel: true }), d); }
    else if (e.k === 'bin') { n = node({ t: 'op', label: { '==': '=', '===': '=', '!=': '≠', '!==': '≠', '<=': '≤', '>=': '≥', '*': '×', '/': '÷' }[e.op] || e.op, line: e.line, file: e.file }); feed(e.l, s, n, pin(n, 'ins', {}), d); feed(e.r, s, n, pin(n, 'ins', {}), d); }
    else if (e.k === 'cat') { n = node({ t: 'join', label: '{ }', line: e.line, file: e.file }); e.parts.forEach(q => feed(q, s, n, pin(n, 'ins', {}), d)); }
    if (!n) { n = node({ t: 'logic', label: txt(e).slice(0, 22) || 'logic', line: e.line, file: e.file }); const rs = [...sim.reads(e, s)]; rs.forEach(g => want(g, n, pin(n, 'ins', { label: g.name }), '')); } return { n, p: pin(n, 'outs', {}) };
  }
  for (const s of scopes) {
    for (const c of s.nodes) {
      const it = c.it; if (it.k === 'port') continue; const tgt = c.r.map(r => [r.sig, r.whole ? '' : `${r.lo}`]);
      if (SWITCHES.has(it.type)) { const n = node({ t: 'gate', gate: it.type, mos: true, label: it.name, line: it.line, file: it.file }), two = TRANS.has(it.type); let [x, y] = two ? [it.args[0], it.args[1]] : [it.args[1], it.args[0]]; if (two && !sim.rootSig(x, s).drv.length && (sim.rootSig(y, s).drv.length || sim.rootSig(y, s).dir === 'input')) [x, y] = [y, x]; feed(x, s, n, pin(n, 'ins', {}), 0); it.args.slice(2).forEach((e, i) => feed(e, s, n, pin(n, 'ins', { ctl: i ? 'top' : 'low' }), 0)); drive(sim.rootSig(y, s), n, pin(n, 'outs', {})); continue; }
      if (it.k === 'gate') { const n = node({ t: 'gate', gate: it.type, label: it.name, line: it.line, file: it.file }); const ins = ['not', 'buf'].includes(it.type) ? [it.args.at(-1)] : it.args.slice(1); ins.forEach(e => feed(e, s, n, pin(n, 'ins', {}), 0)); tgt.forEach(([g]) => drive(g, n, pin(n, 'outs', {}))); continue; }
      const e = it.rhs; let r; if (['id', 'index', 'range', 'irange'].includes(e.k) || sim.isConst(e, s)) { const n = node({ t: 'gate', gate: 'buf', line: it.line, file: it.file, pass: true }); feed(e, s, n, pin(n, 'ins', {}), 0); r = { n, p: pin(n, 'outs', {}) }; } else r = expr(e, s, 0); tgt.forEach(([g]) => drive(g, r.n, r.p));
    }
    for (const p of s.procs || []) {
      const it = p.it; if (it.k !== 'always') continue; const rd = new Set(), wr = new Set(); try { sim.stReads(it.body, s, rd, wr, true); } catch { continue; } const ctl = it.body.k === 'event' && it.body.ctl.k === 'evs' ? it.body.ctl.list : [], ed = ctl.filter(q => q.edge).flatMap(q => [...sim.reads(q.e, s)]);
      const clk = ed.length ? ed[ed.length > 1 ? Math.max(0, ed.findIndex(g => /cl?k|clock/i.test(g.name))) : 0] : null; const n = node({ t: ed.length ? 'reg' : 'logic', label: ed.length ? 'Registers' : 'Logic', line: it.line, file: it.file, lines: [it.line] });
      for (const g of rd) { if (g === clk || g.local || (wr.has(g) && !ed.length) || ['integer', 'int'].includes(g.kind)) continue; want(g, n, pin(n, 'ins', { label: g.name }), ''); } for (const g of ed) if (g !== clk && !rd.has(g)) want(g, n, pin(n, 'ins', { label: g.name }), ''); if (clk) want(clk, n, pin(n, 'ins', { label: clk.name, clk: true }), '');
      for (const g of wr) if (!['integer', 'int'].includes(g.kind)) drive(g, n, pin(n, 'outs', { label: g.name }));
    }
    for (const { it, ch } of s.insts) { const n = node({ t: 'inst', label: ch.def.name, sub: it.name, line: it.line, file: it.file, child: ch }); for (const pn of ch.ports) { const g = ch.syms.get(pn), c = ch.conn.get(pn); if (!c?.e) continue; if (g.dir === 'output') { const p = pin(n, 'outs', { label: pn }); const go = e => { if (e.k === 'cat') return e.parts.forEach(go); const g = sim.rootSig(e, s); if (g) drive(g, n, p); }; go(c.e); } else feed(c.e, s, n, pin(n, 'ins', { label: pn }), 0); } }
  }
  for (const w of wants) { const sup = B(w.g).kind; if (sup === 'supply0' || sup === 'supply1') { const c = node({ t: 'const', label: w.g.name, rail: sup === 'supply1' ? 1 : 0 }); edges.push({ from: c, fp: pin(c, 'outs', {}), to: w.n, tp: w.p, g: w.g, sel: w.sel }); continue; } const ds = driver.get(B(w.g).full); if (!ds) { let n = nodes.find(q => q.t === 'float' && q.g === B(w.g)); if (!n) { n = node({ t: 'float', label: w.g.name, g: B(w.g) }); pin(n, 'outs', {}); } edges.push({ from: n, fp: n.outs[0], to: w.n, tp: w.p, g: w.g, sel: w.sel }); continue; } const seen = new Set(); for (const d of ds) { if (seen.has(d.p.id)) continue; seen.add(d.p.id); edges.push({ from: d.n, fp: d.p, to: w.n, tp: w.p, g: w.g, sel: w.sel }); } }
  return { nodes, edges };
}
