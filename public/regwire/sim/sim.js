// Event-driven, 4-state Verilog simulator. Every value change remembers which statement made it,
// what that statement read, and which conditions let it run. That record is what "Why?" reads.
import { SWITCHES, TRANS, range, join, char, same, pass, strength, Z } from './switch.js'; import { parse as parseV, VErr } from './parser.js'; import { parseVhdl, isVhdl } from './vhdl.js';
export { VErr, isVhdl }; const parse = (src, file, lib) => isVhdl(src) ? parseVhdl(src, file, lib) : parseV(src, file, lib);

// ---------------------------------------------------------------- 4-state values: bit (a,b) 0=(0,0) 1=(1,0) z=(0,1) x=(1,1)
const M = []; export const mask = w => M[w] ??= (1n << BigInt(w)) - 1n;
const X = w => ({ a: mask(w), b: mask(w) });
const B1 = { a: 1n, b: 0n }, B0 = { a: 0n, b: 0n }, BX = { a: 1n, b: 1n };
const sgn = (v, w) => v >> BigInt(w - 1) & 1n ? v - (1n << BigInt(w)) : v;
function ext(v, f, t, s) { if (t === f) return v; if (t < f) { const m = mask(t); return { a: v.a & m, b: v.b & m }; } if (!s) return v; const h = BigInt(f - 1), hi = mask(t) ^ mask(f); return { a: v.a >> h & 1n ? v.a | hi : v.a, b: v.b >> h & 1n ? v.b | hi : v.b }; }
const truth = v => (v.a & ~v.b) !== 0n ? 1 : v.b !== 0n ? 2 : 0; // 0 false, 1 true, 2 unknown
const t2v = t => t === 1 ? B1 : t === 0 ? B0 : BX;
export const bit = (v, i) => { const k = BigInt(i), a = v.a >> k & 1n, b = v.b >> k & 1n; return b ? (a ? 'x' : 'z') : a ? '1' : '0'; };
export function toBin(v, w) { if (v.b === 0n) return v.a.toString(2).padStart(w, '0'); let s = ''; for (let i = w - 1; i >= 0; i--) s += bit(v, i); return s; }
export function toHex(v, w) { const n = Math.ceil(w / 4); if (v.b === 0n) return v.a.toString(16).padStart(n, '0'); let s = ''; for (let i = n - 1; i >= 0; i--) { const k = Math.min(4, w - i * 4), m = mask(k), sh = BigInt(i * 4), a = v.a >> sh & m, b = v.b >> sh & m; s += b === 0n ? a.toString(16) : b === m && a === m ? 'x' : b === m && a === 0n ? 'z' : (a & b) !== 0n ? 'X' : 'Z'; } return s; }
export function toDec(v, w, s) { if (v.b === 0n) return (s ? sgn(v.a, w) : v.a).toString(); const m = mask(w); if (v.b === m) return v.a === m ? 'x' : v.a === 0n ? 'z' : 'X'; return (v.a & v.b) !== 0n ? 'X' : 'Z'; }
export function fmt(v, w, s, radix) { return w === 1 ? bit(v, 0) : radix === 'bin' ? toBin(v, w) : radix === 'dec' ? toDec(v, w, false) : radix === 'sdec' ? toDec(v, w, true) : toHex(v, w); }

class Finish extends Error { } class Disable extends Error { constructor(b) { super(); this.b = b; } } class Jump extends Error { constructor(k) { super(); this.kind = k; } }
const line = e => ({ line: e.line, pos: e.pos, end: e.end, file: e.file });
const isVar = k => ['reg', 'logic', 'bit', 'byte', 'int', 'integer', 'time', 'shortint', 'longint', 'vint'].includes(k); const TWO = ['bit', 'byte', 'int', 'shortint', 'longint', 'vint']; export const isInt = k => ['integer', 'int', 'vint', 'shortint', 'longint'].includes(k);

let trk = null; // reads made by the statement being evaluated

class Scope {
  constructor(name, parent, mod, sim) { this.name = name; this.parent = parent; this.mod = mod; this.sim = sim; this.syms = new Map(); this.kids = new Map(); this.full = parent ? parent.full + '.' + name : name; this.isMod = false; this.nodes = []; this.insts = []; this.decls = []; }
  find(n) { for (let s = this; s; s = s.isMod ? null : s.parent) { const v = s.syms.get(n); if (v) return v; } return null; }
  root() { let s = this; while (!s.isMod) s = s.parent; return s; }
}


export class Sim {
  constructor(files, opt = {}) {
    this.opt = opt; this.mods = new Map(); this.warn = []; this.globals = [];
    const lib = {}; for (const [file, src] of Object.entries(files)) { if (file !== 'design' && !src.trim()) continue; const ms = parse(src, file, lib); this.globals.push(...(ms.globals || [])); for (const m of ms) { if (this.mods.has(m.name)) throw new VErr(`There are two modules called "${m.name}"`, m, 'Rename one of them.'); this.mods.set(m.name, m); } }
    if (!this.mods.size) throw new VErr('There is no module here yet', { line: 1, file: Object.keys(files)[0] }, 'Start with: module name (input a, output y);');
    this.now = 0; this.delta = 0; this.seq = 0; this.sigs = []; this.out = []; this.procs = []; this.conts = []; this.active = []; this.inactive = []; this.nba = []; this.future = new Map(); this.times = []; this.strobes = []; this.monitor = null; this.done = null; this.steps = 0; this.logs = 0; this.cur = { cond: null }; this.inits = []; this.seed = { v: 0 }; this.inFn = 0;
    this.prec = null; for (const m of this.mods.values()) if (m.ts) this.prec = Math.min(this.prec ?? 99, m.ts.prec); this.prec ??= 0;
    const used = new Set(); const walk = is => is.forEach(i => { if (i.k === 'inst') used.add(i.mod); if (i.k === 'genfor') walk(i.body.items); if (i.k === 'genif') { walk(i.t.items); if (i.f) walk(i.f.items); } if (i.k === 'gencase') i.items.forEach(x => walk(x.body.items)); });
    this.low = new Map([...this.mods.keys()].map(k => [k.toLowerCase(), k])); const fix = is => is.forEach(i => { if (i.k === 'inst' && !this.mods.has(i.mod) && (i.vh || this.mods.get(this.low.get(i.mod.toLowerCase()))?.vh)) i.mod = this.low.get(i.mod.toLowerCase()) || i.mod; if (i.k === 'genfor') fix(i.body.items); if (i.k === 'genif') { fix(i.t.items); if (i.f) fix(i.f.items); } if (i.k === 'gencase') i.items.forEach(x => fix(x.body.items)); }); for (const m of this.mods.values()) fix(m.items);
    for (const m of this.mods.values()) walk(m.items);
    this.tops = [...this.mods.values()].filter(m => !used.has(m.name) && !m.iface && !m.items.some(i => i.k === 'ifport'));
    if (opt.top && this.mods.get(opt.top)?.items.some(i => i.k === 'ifport')) throw new VErr(`"${opt.top}" has an interface as a port, so it can't stand alone`, this.mods.get(opt.top), 'Run a module that connects the interface.'); const pick = opt.top ? [this.mods.get(opt.top)].filter(Boolean) : opt.all ? this.tops : this.tops.slice(-1);
    if (!pick.length) throw new VErr(opt.top ? `There is no module called "${opt.top}"` : 'Every module is used inside another one, so there is no top module', { line: 1 });
    this.roots = pick.map(m => this.elab(m, m.name, null, null, null));
    this.top = this.roots[0];
  }

  // ------------------------------------------------------------ elaboration
  sig(sc, n, o) {
    const s = { name: n.name, full: sc.full + '.' + n.name, scope: sc, w: 1, s: false, msb: 0, lsb: 0, kind: 'wire', arr: null, a: 0n, b: 0n, watch: [], drv: [], log: [], tries: [], line: n.line, pos: n.pos, end: n.end, file: sc.mod?.file, writers: [], readers: 0, ...o };
    if (s.w > 65536) throw new VErr(`"${n.name}" is ${s.w} bits wide, which is too big`, n);
    const two = TWO.includes(s.kind);
    if (s.arr) { if (s.arr.n > 1 << 20) throw new VErr(`The memory "${n.name}" is too big for the browser`, n); s.mem = new Map(); s.two = two; }
    else if (isVar(s.kind)) { if (!two) { s.a = s.b = mask(s.w); } } else if (s.kind === 'supply1') s.a = mask(s.w); else if (s.kind !== 'supply0') s.b = mask(s.w);
    if (sc.syms.has(n.name)) throw new VErr(`"${n.name}" is declared twice`, n, `It is already declared on line ${sc.syms.get(n.name).line}.`);
    sc.syms.set(n.name, s); if (!s.local) { this.sigs.push(s); sc.decls.push(s); } return s;
  }
  range(r, sc) { if (!r) return null; const h = this.constI(r.hi, sc), l = this.constI(r.lo, sc); return { msb: h, lsb: l, w: Math.abs(h - l) + 1 }; }
  shape(t, sc, n) {
    const o = { kind: t.kind || 'wire', s: !!t.signed, w: 1, msb: 0, lsb: 0 }; const r = this.range(t.rng, sc);
    if (o.kind === 'vint') { const lo = t.lim ? this.constB(t.lim.lo, sc) : -2147483648n, hi = t.lim ? this.constB(t.lim.hi, sc) : 2147483647n, neg = lo < 0n, big = [lo, hi].map(v => (v < 0n ? -v - 1n : v).toString(2).length - (v === 0n || v === -1n ? 1 : 0)); const w = Math.max(1, Math.max(...big) + (neg ? 1 : 0)); Object.assign(o, { w, msb: w - 1, lsb: 0, s: neg, lim: t.lim && [lo, hi], num: true }); }
    else if (o.kind === 'shortint' || o.kind === 'longint') { const w = o.kind === 'longint' ? 64 : 16; Object.assign(o, { w, msb: w - 1, lsb: 0, s: t.signed !== false }); }
    else if (t.struct) { const st = this.layout(t, sc); Object.assign(o, { w: st.w, msb: st.w - 1, lsb: 0, st }); }
    else if (['integer', 'int'].includes(o.kind)) Object.assign(o, { w: 32, msb: 31, lsb: 0, s: t.signed !== false }); else if (o.kind === 'time') Object.assign(o, { w: 64, msb: 63, lsb: 0 }); else if (o.kind === 'byte') Object.assign(o, { w: 8, msb: 7, lsb: 0, s: t.signed !== false }); else if (r) Object.assign(o, r);
    if (t.pk) { const d = this.range(t.pk, sc); o.pk = { ...d, ew: o.w }; o.w *= d.w; o.msb = o.w - 1; o.lsb = 0; }
    const dims = [...(n.dims || []), ...(t.dims || [])]; if (dims.length) { const d = dims.map(q => this.range(q, sc)); if (d.length === 1) o.arr = { lo: Math.min(d[0].msb, d[0].lsb), hi: Math.max(d[0].msb, d[0].lsb), n: d[0].w, left: d[0].msb, right: d[0].lsb }; else { const N = d.reduce((a, q) => a * q.w, 1); o.arr = { lo: 0, hi: N - 1, n: N, dims: d }; } }
    if (t.enumNames) o.enums = t.enumNames; o.vec = !!r || !!t.struct; o.ty = t.ty; return o;
  }
  constB(e, sc) { const z = this.size(e, sc), v = this.constV(e, sc); return z.s ? sgn(v.a, z.w) : v.a; }
  enumOf(t, sc) { return t.orig?.enumVals || t.enumVals || t.enumNames?.map(e => [e.name, sc.find(e.name)?.a]); }
  layout(t, sc) { const fs = t.struct.map(f => { const o = this.shape(f.t, sc, { dims: f.dims }); if (o.arr) throw new VErr(`The field "${f.name}" can't be a memory here`, f, 'Use a packed field, or keep the memory outside the struct.'); return { name: f.name, w: o.w, s: o.s, st: o.st, msb: o.msb, lsb: o.lsb, enums: this.enumOf(f.t, sc), ty: f.t.ty }; }); if (t.union) { fs.forEach(f => { f.lo = 0; }); return { w: Math.max(...fs.map(f => f.w)), fields: fs }; } let lo = 0; for (const f of [...fs].reverse()) { f.lo = lo; lo += f.w; } return { w: lo, fields: fs }; }
  // a.b on a struct becomes a slice of a. Paths through the hierarchy stay as they are.
  nz(e, sc) {
    if (e.k === 'id' && e.path) { const h = e.path[0], s = sc.find(h.n); if (!s?.st) return e; let q = { k: 'id', name: h.n, line: e.line, pos: e.pos, end: e.end, file: e.file }; if (h.idx) q = { ...q, k: 'index', base: { ...q }, idx: h.idx }; let st = s.st, lo = 0, f = null; for (const x of e.path.slice(1)) { f = st?.fields.find(y => y.name === x.n || e.vh && y.name.toLowerCase() === x.n.toLowerCase()); if (!f) throw new VErr(`"${e.path[0].n}" has no field called "${x.n}"`, e, st ? `Its fields are: ${st.fields.map(y => y.name).join(', ')}.` : ''); if (x.idx) throw new VErr('An index in the middle of a field name is not supported', e); lo += f.lo; st = f.st; } return { ...q, k: 'slice', e: q, lo, w: f.w, s: f.s, fl: f }; }
    if ((e.k === 'index' || e.k === 'range' || e.k === 'irange') && e.base) { const b = this.nz(e.base, sc); if (b !== e.base) return { ...e, base: b }; } return e;
  }
  // the element that name[i][j] means, for memories with several indexes and for packed arrays
  elem(e, sc) {
    const ix = []; let b = e; while (b.k === 'index') { ix.unshift(b.idx); b = b.base; } if (b.k !== 'id' || !ix.length) return null; const g = this.look(b, sc); if (g.arr?.dims && ix.length === g.arr.dims.length) { const f = ix.map(q => this.self(q, sc)), D = g.arr.dims; return { g, el: () => { let n = 0; for (let i = 0; i < f.length; i++) { const v = f[i].f(); if (v.b) return null; const k = Number(f[i].s ? sgn(v.a, f[i].w) : v.a), d = D[i], o = d.msb >= d.lsb ? k - d.lsb : k - d.msb; if (o < 0 || o >= d.w) return -1; n = n * d.w + o; } return n; } }; }
    if (g.arr?.dims) { if (ix.length < g.arr.dims.length) throw new VErr(`"${b.name}" needs ${g.arr.dims.length} indexes`, e); return null; } if (g.pk && ix.length === 1 && !g.arr) { const f = this.self(ix[0], sc), p = g.pk; return { g, pk: true, ew: p.ew, lo: () => { const v = f.f(); if (v.b) return null; const k = Number(f.s ? sgn(v.a, f.w) : v.a); return (p.msb >= p.lsb ? k - p.lsb : p.lsb - k) * p.ew; } }; } return null;
  }
  enumDef(t, sc) { if (!t.enumDef || t.enumDef.length && sc.syms.get(t.enumDef[0].name)?.of === t.enumDef) return; const w = t.rng ? this.range(t.rng, sc).w : 32; let v = -1n; t.enumVals = []; for (const e of t.enumDef) { v = e.val ? this.constV(e.val, sc).a : v + 1n; sc.syms.set(e.name, { param: true, name: e.name, w, s: false, a: v & mask(w), b: 0n, line: e.line, of: t.enumDef }); t.enumVals.push([e.name, v & mask(w)]); } }
  elab(m, name, parent, inst, ov, bind) {
    const sc = new Scope(name, parent, m, this); sc.isMod = true; sc.def = m; sc.inst = inst; if (parent) parent.kids.set(name, sc);
    if ((sc.depth = (parent?.root().depth ?? 0) + 1) > 60) throw new VErr(`Module "${m.name}" contains itself`, inst);
    const ts = m.ts; sc.mult = ts ? 10 ** (ts.unit - this.prec) : this.prec ? 10 ** Math.max(0, -this.prec) : 1; sc.round = ts ? 10 ** (ts.prec - this.prec) : 1;
    const g = this.globals; for (const it of g) { if (it.k === 'enumdef') this.enumDef(it, sc); } this.collectFns(g, sc); for (const it of g) { if (it.k === 'param') this.param(it, sc); else if (it.k === 'decl') for (const n of it.names) { const x = this.sig(sc, n, { ...this.shape(it, sc, n), local: true, konst: true }); if (n.init) this.initv(x, n, sc); } }
    // ports: merge "output y; reg y;" into one signal
    const pd = new Map(), list = [...m.items], body = new Map(); for (const it of list) if (it.k === 'decl') for (const n of it.names) body.set(n.name, it);
    for (const it of list) if (it.k === 'portdecl') for (const n of it.names) { if (pd.has(n.name)) throw new VErr(`The port "${n.name}" is declared twice`, n); pd.set(n.name, { it, n }); }
    sc.ifs = m.items.filter(i => i.k === 'ifport'); sc.ports = m.order.filter(n => !sc.ifs.some(q => q.name === n)).map(n => { if (!pd.has(n)) throw new VErr(`"${n}" is in the port list of "${m.name}", but it isn't declared as input or output`, m, `Add "input ${n};" or "output ${n};".`); return n; });
    for (const [n, x] of pd) if (!m.order.includes(n)) throw new VErr(`"${n}" is declared as ${x.it.dir}, but it isn't in the port list of "${m.name}"`, x.n, `Add ${n} inside the brackets after "module ${m.name}".`);
    // parameters first, in order, then ports, then the rest
    const pub = list.filter(i => i.k === 'param' && !i.local), over = new Map();
    if (ov) ov.forEach((o, i) => { const nm = o.name ?? pub[i]?.name; if (!nm || !pub.some(q => q.name === nm)) throw new VErr(`"${m.name}" has no parameter called "${o.name ?? '#' + (i + 1)}"`, inst); over.set(nm, o.v); });
    sc.over = over; const late = []; for (const it of list) if (it.k === 'param') { try { this.param(it, sc); } catch (e) { if (!(e instanceof VErr)) throw e; late.push(it); } } else if (it.k === 'enumdef' || (it.k === 'decl' && it.enumDef)) this.enumDef(it, sc);
    this.collectFns(list, sc); for (const it of list) if (it.k === 'portdecl' && it.enumDef) this.enumDef(it, sc); for (const it of late) this.param(it, sc);
    for (const [n, { it, n: node }] of pd) {
      const other = body.get(n); let t = it; if (other) { t = { ...other, rng: it.rng || other.rng, signed: it.signed || other.signed }; const on = other.names.find(q => q.name === n); if (on.init) node.init = on.init; if (it.rng && other.rng) { const a = this.range(it.rng, sc), b = this.range(other.rng, sc); if (a.w !== b.w) throw new VErr(`"${n}" has two different sizes`, on, `The ${it.dir} line says ${a.w} bits and this line says ${b.w}.`); } }
      if (it.dir === 'input' && isVar(t.kind) && t.kind !== 'logic') if (t.kind === 'reg') throw new VErr(`The input "${n}" can't be a ${t.kind}`, node, 'An input is driven from outside the module. Remove "reg".');
      const s = this.sig(sc, node, { ...this.shape(t, sc, node), dir: it.dir }); s.enums = t.enumVals || t.enumNames && t.enumNames.map(e => [e.name, sc.find(e.name)?.a]); if (it.dir === 'input' && s.kind !== 'wire' && !['tri', 'tri0', 'tri1', 'wand', 'wor'].includes(s.kind)) { s.kind = 'wire'; s.a = 0n; s.b = mask(s.w); } if (it.dir === 'input') s.dflt = node.init; else if (node.init && isVar(s.kind)) this.initv(s, node, sc);
      s.merged = !!other;
    }
    bind?.(sc); this.items(list, sc); return sc;
  }
  param(it, sc) {
    if (sc.syms.has(it.name)) { if (it.k === 'param' && sc.syms.get(it.name).node !== it) throw new VErr(`"${it.name}" is declared twice`, it); return; }
    let v = sc.over?.get(it.name); if (!v || it.local) { const z = this.size(it.val, sc); v = { ...this.comp(it.val, sc, z.w, z.s)(), ...z }; if (it.val.k === 'str') v.str = it.val.v; }
    if (it.rng || it.kind === 'integer' || it.kind === 'int') { const r = it.rng ? this.range(it.rng, sc) : { w: 32 }; v = { ...ext(v, v.w, r.w, v.s), w: r.w, s: it.rng ? !!it.signed : true }; }
    sc.syms.set(it.name, { param: true, name: it.name, a: v.a, b: v.b, w: v.w, s: v.s, line: it.line, node: it, msb: v.w - 1, lsb: 0, public: !it.local });
  }
  collectFns(list, sc) { sc.fns ||= new Map(); for (const it of list) if (it.k === 'func' || it.k === 'task') { if (sc.fns.has(it.name) && sc.fns.get(it.name).def !== it && !this.globals.includes(sc.fns.get(it.name).def)) throw new VErr(`"${it.name}" is defined twice`, it); sc.fns.set(it.name, { def: it, sc: null }); } }
  fn(name, sc, kind, at, args) {
    let s = sc, f = null; for (; s; s = s.isMod ? null : s.parent) if ((f = s.fns?.get(name))) break; const F0 = f; if (f && f.def.open && args) { const ws = args.map(a => a.k === 'list' ? 0 : this.isArr(a, sc) ? -1 : this.size(a, sc).w), byRef = f.def.ports.some(q => q.cls === 'signal'), key = ws.join() + (byRef ? '|' + at.pos + sc.full : ''); f.specs ||= new Map(); if (!f.specs.has(key)) f.specs.set(key, { def: f.def, sc: null, ws, args, from: sc }); f = f.specs.get(key); } void F0;
    if (args?.includes(null)) throw new VErr('A value is missing in these brackets', at); if (!f || f.def.k !== kind) { const what = kind === 'func' ? 'function' : 'task'; throw new VErr(`There is no ${what} called "${name}"`, at, kind === 'task' && this.mods.has(name) ? `"${name}" is a module. Place it outside always/initial and give it a name: ${name} u1 (...);` : ''); }
    if (!f.sc) {
      const d = f.def, fs = f.sc = new Scope(name, s, s.mod, this); fs.local = true;
      if (d.k === 'func' && !d.void && !d.ret.open) f.ret = this.sig(fs, { name, line: d.line }, { ...this.shape({ kind: 'reg', ...d.ret, kind: d.ret.kind || 'reg' }, s, {}), local: true });
      f.ports = []; let ai = -1; if (d.enums) d.enums.forEach(x => this.enumDef(x, fs)); const over = new Map(); d.decls.forEach(x => x.names?.forEach(n => over.set(n.name, x)));
      for (const p of d.ports) for (const n of p.names) { ai++; const o = over.get(n.name); if (f.args && (p.cls === 'signal' || this.isArr(f.args[ai], f.from))) { const a = this.nz(f.args[ai], f.from); if (a.k !== 'id') throw new VErr(`"${n.name}" needs a whole signal here`, f.args[ai]); const g = this.look(a, f.from); fs.syms.set(n.name, g); f.ports.push({ dir: 'ref', sig: g }); continue; } if (f.ws && p.open) p.rng = null; f.ports.push({ dir: p.dir, sig: this.sig(fs, n, { ...this.shape({ ...p, ...(o || {}), rng: p.rng || o?.rng, kind: o?.kind || p.kind || 'reg' }, s, n), ...(f.ws && p.open ? { w: f.ws[ai], ...(f.args[ai].k === 'num' && f.args[ai].text?.[0] === '"' ? { msb: 0, lsb: f.ws[ai] - 1 } : { msb: f.ws[ai] - 1, lsb: 0 }), vec: true } : {}), local: true }) }); }
      for (const x of d.decls) { if (x.k === 'param') this.param(x, fs); else for (const n of x.names) if (!fs.syms.has(n.name)) { const g = this.sig(fs, n, { ...this.shape(x, fs, n), local: true }); if (n.init) (f.pre ||= []).push({ k: 'ba', ...line(n), file: s.mod?.file, lhs: { k: 'id', name: n.name, ...line(n) }, rhs: n.init, init: true, vh: d.vh }); void g; } }
      if (d.k === 'func' && d.ret?.open) { const e = firstRet(d.body); if (!e) throw new VErr(`"${name}" never returns a value`, d); f.ret = this.sig(fs, { name, line: d.line }, { kind: 'logic', s: !!d.ret.signed, w: 1, local: true }); const z = this.size(e, fs); Object.assign(f.ret, { w: z.w, msb: z.w - 1, lsb: 0, vec: true, a: mask(z.w), b: mask(z.w) }); }
      f.locals = [...fs.syms.values()].filter(x => !x.param && x.scope === fs); f.body = null;
    }
    return f;
  }
  fnBody(f) { if (!f.body) { f.body = { sync: true, run: () => { throw new VErr(`"${f.def.name}" can't be compiled`, f.def); } }; const self = f; const h = { sync: true, run: () => self.real.run() }; f.body = h; f.real = this.stmt(f.pre ? { ...f.def.body, stmts: [...f.pre, ...f.def.body.stmts] } : f.def.body, f.sc); if (!f.real.sync) { if (f.def.k === 'func') throw new VErr(`The function "${f.def.name}" can't contain delays or waits`, f.def, 'Use a task instead.'); f.body = f.real; } } return f.body; }
  items(list, sc) {
    // signals first, so that order of declaration doesn't matter for use inside always blocks
    if (!sc.isMod) for (const it of list) if (it.k === 'enumdef') this.enumDef(it, sc);
    for (const it of list) if (it.k === 'decl') { if (it.enumDef && !sc.isMod) this.enumDef(it, sc); for (const n of it.names) { const ex = sc.syms.get(n.name); if (ex && ex.dir && sc.isMod && !ex.redecl) { ex.redecl = true; continue; } const s = this.sig(sc, n, { ...this.shape(it, sc, n), ...(it.konst ? { konst: true } : {}), ...(it.vhs === 'variable' ? { variable: true } : {}) }); s.enums = it.enumVals || it.enumNames && it.enumNames.map(e => [e.name, sc.find(e.name)?.a]); s.dt = it; if (n.init && isVar(s.kind)) this.initv(s, n, sc); } }
    for (const it of list) if (it.k === 'genvar') it.names.forEach(n => sc.syms.set(n, { genvar: true, param: true, name: n, a: 0n, b: 0n, w: 32, s: true, line: it.line }));
    if (!sc.isMod) { this.collectFns(list, sc); for (const it of list) if (it.k === 'param') this.param(it, sc); }
    for (const it of list) if (it.k === 'inst') { if (!this.mods.has(it.mod)) { const near = [...this.mods.keys()].find(k => dist(k, it.mod) < 3); throw new VErr(`There is no module called "${it.mod}"`, it, near ? `Did you mean "${near}"?` : 'Add it to the Design tab.'); } for (const c of it.conns) if (c.e && !(c.e.k === 'id' && (list.some(q => q.k === 'inst' && q.name === c.e.name) || sc.kids.has(c.e.name)))) this.implicit(c.e, sc); }
    let gi = 0;
    for (const it of list) switch (it.k) {
      case 'decl': for (const n of it.names) if (n.init && !isVar(sc.syms.get(n.name).kind)) this.cont({ k: 'assign', line: n.line, pos: n.pos, end: n.init.end, file: it.file, lhs: { k: 'id', name: n.name, ...line(n), file: it.file }, rhs: n.init, d: it.delay }, sc); break;
      case 'assign': this.implicit(it.lhs, sc); this.cont(it, sc); break;
      case 'gate': it.args.forEach(a => this.implicit(a, sc)); if (SWITCHES.has(it.type)) this.switch(it, sc); else this.gate(it, sc); break;
      case 'pull': this.lval(it.e, sc, it, 'net').t.forEach(t => { (t.sig.P ||= []).push([it.v, it['s' + it.v] ?? 5]); if (t.sig.P.length > 1) t.sig.sw = true; t.sig.pull = it.v; const k = it['s' + it.v]; if (k !== undefined) { t.sig.sw = true; } }); break;
      case 'always': case 'initial': case 'final': this.proc(it, sc); break; case 'sva': this.sva(it, sc); break; case 'ifport': break;
      case 'inst': this.inst(it, sc); break;
      case 'genfor': { const nm = it.body.name || 'genblk' + ++gi; let v = this.constV(it.init, sc); const tmp = new Scope('', sc, sc.mod, this); for (let n = 0; ; n++) { if (n > 4096) throw new VErr('This generate loop never ends', it); const g = { param: true, genvar: true, name: it.v, a: v.a & mask(32), b: 0n, w: 32, s: true, line: it.line }; tmp.syms.set(it.v, g); if (truth(this.constV(it.c, tmp)) !== 1) break; const s = new Scope(`${nm}[${sgn(g.a, 32)}]`, sc, sc.mod, this); s.mult = sc.mult; s.syms.set(it.v, g); sc.kids.set(s.name, s); this.items(it.body.items, s); v = this.constV(it.step, tmp); } break; }
      case 'genif': { const b = truth(this.constV(it.c, sc)) === 1 ? it.t : it.f; if (b) this.genBlk(b, sc, 'genblk' + ++gi); break; }
      case 'gencase': { const v = this.constV(it.e, sc); const h = it.items.find(x => x.vals?.some(q => this.constV(q, sc).a === v.a)) || it.items.find(x => x.def); if (h) this.genBlk(h.body, sc, 'genblk' + ++gi); break; }
    }
  }
  genBlk(b, sc, auto) { const s = new Scope(b.name || auto, sc, sc.mod, this); sc.kids.set(s.name, s); this.items(b.items, s); }
  implicit(e, sc) { if (e.k === 'id' && !e.path && !sc.find(e.name)) { if (sc.mod.noImplicit) throw this.unknown(e, sc); const s = this.sig(sc, e, { implicit: true }); s.implicit = true; } else if (e.k === 'cat') e.parts.forEach(q => this.implicit(q, sc)); }
  unknown(e, sc) { const all = []; for (let s = sc; s; s = s.isMod ? null : s.parent) all.push(...s.syms.keys()); const near = all.map(n => [dist(n.toLowerCase(), e.name.toLowerCase()), n]).sort((a, b) => a[0] - b[0])[0]; return new VErr(`"${e.name}" is not declared`, e, near && near[0] < 3 && near[0] < e.name.length ? `Did you mean "${near[1]}"?` : `Declare it first, for example: reg ${e.name};`); }
  look(e, sc) {
    if (!e.path) { const s = sc.find(e.name); if (!s) throw this.unknown(e, sc); return s; }
    const mp = e.path.length === 2 && sc.root().mps?.get(e.path[0].n); if (mp && !mp.has(e.path[1].n)) throw new VErr(`This modport doesn't give access to "${e.path[1].n}"`, e, 'Add it to the modport in the interface.');
    let s = null; const [h] = e.path; for (let q = sc; q && !s; q = q.parent) s = q.kids.get(h.n) || (q.name === h.n ? q : null);
    const seg = (sc2, x) => x.idx ? sc2.kids.get(`${x.n}[${this.constI(x.idx, sc)}]`) : sc2.kids.get(x.n);
    if (h.idx) for (let q = sc; q && !s; q = q.parent) s = seg(q, h);
    for (const x of e.path.slice(1, -1)) s = s && seg(s, x); const r = s?.syms.get(e.path.at(-1).n);
    if (!r) throw new VErr(`Can't find "${e.path.map(x => x.n).join('.')}"`, e); return r;
  }
  inst(it, sc) {
    const m = this.mods.get(it.mod), ov = it.ov.map(o => { const z = this.size(o.e, sc); return { name: o.name, v: { ...this.comp(o.e, sc, z.w, z.s)(), ...z } }; });
    if (it.arr) { const r = this.range(it.arr, sc), st = r.msb >= r.lsb ? 1 : -1; for (let i = 0; i < r.w; i++) this.inst1({ ...it, arr: null, name: `${it.name}[${r.lsb + i * st}]` }, sc, m, ov, { i, n: r.w }); } else this.inst1(it, sc, m, ov, null);
  }
  inst1(it, sc, m, ov, ar) {
    if (sc.kids.has(it.name)) throw new VErr(`Two instances are called "${it.name}"`, it, 'Give each copy its own name.');
    const conn = new Map(), ch = this.elab(m, it.name, sc, it, ov, ch => this.bind(it, sc, m, ar, ch, conn, true)); sc.insts.push({ it, ch }); this.bind(it, sc, m, ar, ch, conn, false);
  }
  bind(it, sc, m, ar, ch, conn, first) {
    if (first) {
    const order = m.order; if (it.vh || m.vh) for (const c of it.conns) if (c.name !== undefined && !order.includes(c.name)) c.name = order.find(q => q.toLowerCase() === c.name.toLowerCase()) || c.name;
    if (it.conns.length && it.conns.every(c => c.name === undefined)) { if (it.conns.length > order.length) throw new VErr(`"${m.name}" has ${order.length} ports, but ${it.conns.length} are connected`, it); it.conns.forEach((c, i) => conn.set(order[i], c)); }
    else for (const c of it.conns) { if (c.name === undefined) throw new VErr('Some ports are connected by name and some by order', c, 'Use one style for the whole instance, for example .a(x), .b(y).'); if (!order.includes(c.name)) { const near = ch.ports.find(q => dist(q, c.name) < 3); throw new VErr(`"${m.name}" has no port called "${c.name}"`, c, near ? `Did you mean .${near}(...)?` : `Its ports are: ${ch.ports.join(', ')}.`); } if (conn.has(c.name)) throw new VErr(`The port "${c.name}" is connected twice`, c); conn.set(c.name, c); }
    if (it.star) for (const q of order) if (!conn.has(q)) conn.set(q, { name: q, e: { k: 'id', name: q, ...line(it) }, ...line(it) });
    ch.conn = conn;
    for (const q of ch.ifs) { const c = conn.get(q.name); let t = null; if (c?.e?.k === 'id') for (let x = sc; x && !t; x = x.isMod ? null : x.parent) t = x.kids.get(c.e.path ? c.e.path[0].n : c.e.name); if (!t?.def?.iface) throw new VErr(`The port "${q.name}" of "${m.name}" needs a copy of the interface "${q.type}"`, c || it, `Make one first: ${q.type} bus(); and connect it with .${q.name}(bus).`); if (t.def.name !== q.type) throw new VErr(`"${c.e.name}" is a ${t.def.name}, but the port wants a ${q.type}`, c); if (q.mod && !t.def.modports.has(q.mod)) throw new VErr(`The interface "${q.type}" has no modport called "${q.mod}"`, q); ch.kids.set(q.name, t); if (q.mod) (ch.mps ||= new Map()).set(q.name, t.def.modports.get(q.mod)); }
    }
    for (const pn of ch.ports) {
      const ps = ch.syms.get(pn), c = conn.get(pn); if ((ps.dir !== 'output') !== first) continue; if (!c?.e && ps.dir === 'input' && ps.dflt) { this.cont({ ...line(it), file: ch.def.file, k: 'assign', lhs: { k: 'sig', sig: ps }, rhs: ps.dflt, vh: m.vh }, ch); continue; } if (!c?.e) { this.warn.push({ kind: 'open', ...line(it), sig: ps, inst: it, m }); continue; }
      let e = { ...c.e }; e.file ??= it.file; const z = this.size(e, sc);
      if (ar && z.w === ps.w * ar.n && z.w !== ps.w) { const lo = ar.i * ps.w; e = { k: 'slice', e, lo, w: ps.w, ...line(it) }; z.w = ps.w; }
      if (z.w !== ps.w && it.vh && !z.fill && !ps.num && !z.num) throw new VErr(`The port "${pn}" of "${m.name}" has ${ps.w} bit${ps.w > 1 ? 's' : ''}, but ${z.w} ${z.w > 1 ? 'are' : 'is'} connected`, { ...c, file: it.file }); if (z.w !== ps.w && !it.vh && !(e.k === 'num' && !e.sized)) this.warn.push({ kind: 'portw', line: c.line || it.line, pos: c.pos, end: c.end, file: it.file, port: pn, pw: ps.w, ew: z.w, m, inst: it });
      const at = { ...it, line: c.line || it.line, pos: c.pos ?? it.pos, end: c.end ?? it.end, k: 'port', port: pn, child: ch };
      if (ps.dir === 'input' || ps.dir === 'inout') {
        const t = e.k === 'id' ? this.look(e, sc) : null;
        if (t && !t.param && t.w === ps.w && t.msb === ps.msb && t.lsb === ps.lsb && !t.arr && !ps.drv.length) { const al = Object.create(t, { name: { value: pn }, full: { value: ps.full }, scope: { value: ch }, s: { value: ps.s }, dir: { value: ps.dir }, alias: { value: t.alias || t }, line: { value: ps.line }, pos: { value: ps.pos }, end: { value: ps.end }, file: { value: ps.file }, viaPort: { value: at } }); ch.syms.set(pn, al); this.sigs.splice(this.sigs.indexOf(ps), 1, al); ch.decls[ch.decls.indexOf(ps)] = al; t.readers++; this.realias(ch, ps, al); continue; }
        if (ps.dir === 'inout') throw new VErr(`The inout port "${pn}" must be connected to a plain wire of the same size`, c);
        this.cont({ ...at, lhs: { k: 'sig', sig: ps }, rhs: e }, sc, ch);
      } else { if (e.k === 'conv') e = e.e; if (z.lhsBad || !['id', 'index', 'range', 'irange', 'cat', 'slice'].includes(e.k)) throw new VErr(`The output "${pn}" needs a wire, not a calculation`, c); this.lval(e, sc, at, 'port'); this.cont({ ...at, lhs: e, rhs: { k: 'sig', sig: ps } }, sc); }
    }
  }
  realias(ch, from, to) { (this.aliases ||= new Map()).set(from, to.alias); }

  // ------------------------------------------------------------ sizes
  constV(e, sc) { const z = this.size(e, sc); if (!this.isConst(e, sc)) throw new VErr('This must be a fixed number or a parameter', e, 'A signal can\'t be used here, because its value changes while the circuit runs.'); return this.comp(e, sc, z.w, z.s)(); }
  constI(e, sc) { const z = this.size(e, sc), v = this.constV(e, sc); if (v.b) throw new VErr('This number can\'t contain x or z', e); return Number(z.s ? sgn(v.a, z.w) : v.a); }
  isConst(e, sc) { if (!e || typeof e !== 'object') return true; e = this.nz(e, sc); if (e.k === 'id') return !!this.look(e, sc).param; if (e.k === 'sig' || e.k === 'inside') return false; if (e.k === 'attr') return true; if (e.k === 'list') return [...e.items.map(q => q.e), e.others].every(q => !q || this.isConst(q, sc)); if (e.k === 'sys' && ['$time', '$realtime', '$random', '$urandom', '$urandom_range', '$stime', '$vevent', '$now', '$past', '$rose', '$fell', '$stable'].includes(e.name)) return false; for (const v of ['e', 'l', 'r', 'c', 't', 'f', 'n', 'base', 'idx', 'hi', 'lo', 'start', 'width']) if (e[v] && typeof e[v] === 'object' && !this.isConst(e[v], sc)) return false; return [...(e.parts || []), ...(e.args || [])].every(q => this.isConst(q, sc)); }
  size(e, sc) {
    e = this.nz(e, sc);
    switch (e.k) {
      case 'conv': { const z = this.size(e.e, sc); let w = z.w; if (e.w != null) { w = this.constI(e.w, sc); if (w < 1) throw new VErr(`A size of ${w} bits is not possible`, e); } else if (e.like) w = this.size(e.like, sc).w; else if (e.sum) w = this.size(e.sum[0], sc).w + this.size(e.sum[1], sc).w; else if (e.min) w = Math.max(z.w + 1, e.min); else if (e.typ) w = this.shape(e.typ, sc, {}).w; return { w, s: e.s ?? z.s, num: e.num }; }
      case 'two': return this.size(e.e, sc);
      case 'attr': return { w: 32, s: true, num: true };
      case 'list': { if (e.vec && !e.others) { const b = this.vecSpan(e, sc); return { w: b.hi - b.lo + 1, s: false }; } throw new VErr('A list of values can only be given to a memory or a struct', e); }
      case 'num': return { w: e.w, s: e.s }; case 'fill': return { w: 1, s: false, fill: true }; case 'str': return { w: Math.max(8, e.v.length * 8), s: false };
      case 'sig': return { w: e.sig.w, s: e.sig.s }; case 'slice': return { w: e.w, s: !!e.s };
      case 'id': { const s = this.look(e, sc); if (s.arr) throw new VErr(`"${e.name}" is a memory, so it needs an index`, e, `For example ${e.name}[0].`); if (s.kind === 'event') return { w: 1, s: false }; return { w: s.w, s: s.s, num: s.num }; }
      case 'index': { const q = e.base.k === 'index' || e.base.k === 'id' ? this.elem(e, sc) : null; if (q) return q.pk ? { w: q.ew, s: false } : { w: q.g.w, s: q.g.s, num: q.g.num }; if (e.base.k === 'id') { const s = this.look(e.base, sc); if (s.arr) return { w: s.w, s: s.s }; if (!s.param && s.w === 1 && !s.vec) throw new VErr(`"${e.base.name}" is only 1 bit, so it can't have an index`, e, `Declare it with a size, for example [3:0] ${e.base.name}.`); } else this.size(e.base, sc); return { w: 1, s: false }; }
      case 'range': return { w: Math.abs(this.constI(e.hi, sc) - this.constI(e.lo, sc)) + 1, s: false };
      case 'irange': { const w = this.constI(e.width, sc); if (w < 1) throw new VErr('The width must be at least 1', e); return { w, s: false }; }
      case 'un': { const z = this.size(e.e, sc); return ['+', '-', '~'].includes(e.op) ? { w: z.w, s: z.s } : { w: 1, s: false }; }
      case 'bin': { const l = this.size(e.l, sc), r = this.size(e.r, sc); if (['<<', '>>', '<<<', '>>>', '**'].includes(e.op)) return { w: l.w, s: l.s }; if (['+', '-', '*', '/', '%', 'mod', '&', '|', '^', '~^'].includes(e.op)) return { w: Math.max(l.w, r.w), s: l.s && r.s }; return { w: 1, s: false }; }
      case 'cond': { const t = this.size(e.t, sc), f = this.size(e.f, sc); return { w: Math.max(t.w, f.w), s: t.s && f.s }; }
      case 'cat': return { w: e.parts.reduce((n, q) => { if (q.k === 'num' && !q.sized) throw new VErr(`The number ${q.text} needs a size inside { }`, q, `For example 1'b${q.a === 1n ? 1 : 0}.`); return n + this.size(q, sc).w; }, 0), s: false };
      case 'rep': { const n = this.constI(e.n, sc); if (n < 0) throw new VErr('The repeat count can\'t be negative', e); return { w: n * this.size(e.e, sc).w, s: false }; }
      case 'call': { const f = this.fn(e.name, sc, 'func', e, e.args); if (!f.ret) throw new VErr(`"${e.name}" is a void function, so it has no value`, e); return { w: f.ret.w, s: f.ret.s }; }
      case 'sys': switch (e.name) { case '$signed': case '$unsigned': if (e.args.length !== 1) throw new VErr(`${e.name} takes one value`, e); return { w: this.size(e.args[0], sc).w, s: e.name === '$signed' }; case '$time': case '$realtime': return { w: 64, s: false }; case '$stime': return { w: 32, s: false }; case '$now': return { w: 64, s: true }; case '$vevent': case '$onehot': case '$onehot0': case '$isunknown': return { w: 1, s: false }; case '$random': case '$clog2': case '$bits': case '$countones': return { w: 32, s: true }; case '$urandom': case '$urandom_range': return { w: 32, s: false }; case '$past': case '$rose': case '$fell': default: throw new VErr(`${e.name} is not supported here`, e); }
    }
    throw new VErr('This expression is not supported', e);
  }

  // ------------------------------------------------------------ expressions -> closures. w,s = size and sign asked for by the surroundings
  self(e, sc) { const z = this.size(e, sc); return { ...z, f: this.comp(e, sc, z.w, z.s) }; }
  comp(e, sc, w, s) {
    e = this.nz(e, sc);
    switch (e.k) {
      case 'conv': { const z = this.size(e, sc), W = z.w; if (e.ctx) { const f = this.comp(e.e, sc, W, z.s); return W === w ? f : () => ext(f(), W, w, z.s && s); } const q = this.self(e.e, sc), es = e.es ?? q.s; if (e.keep && W < q.w && q.s) return () => { const v = q.f(), h = BigInt(q.w - 1), l = BigInt(W - 1), m = mask(W - 1); return ext({ a: v.a & m | (v.a >> h & 1n) << l, b: v.b & m | (v.b >> h & 1n) << l }, W, w, z.s && s); }; return q.w === W && W === w ? q.f : () => ext(ext(q.f(), q.w, W, es), W, w, z.s && s); }
      case 'list': { const b = this.vecSpan(e, sc), W = b.hi - b.lo + 1; return this.comp(this.bitList({ ...e, items: e.items.map(q => ({ ...q })) }, W, sc, { k: 'span', msb: b.hi, lsb: b.lo }), sc, w, s); }
      case 'two': { const f = this.self(e.e, sc); return () => { const v = f.f(); return ext(v.b ? { a: 0n, b: 0n } : v, f.w, w, s); }; }
      case 'attr': { const v = ext({ a: BigInt.asUintN(32, BigInt(this.attr(e, sc))), b: 0n }, 32, w, s); return () => v; }
      case 'num': { let v = { a: e.a, b: e.b }; if (w > e.w) { if (e.fill && !e.sized) { const hi = mask(w) ^ mask(e.w); v = { a: e.fill === 'x' ? v.a | hi : v.a, b: v.b | hi }; } else v = ext(v, e.w, w, s); } else v = ext(v, e.w, w, s); return () => v; }
      case 'fill': { const m = mask(w), v = { 0: { a: 0n, b: 0n }, 1: { a: m, b: 0n }, x: { a: m, b: m }, z: { a: 0n, b: m } }[e.v]; return () => v; }
      case 'str': { let a = 0n; for (const c of e.v) a = a << 8n | BigInt(c.charCodeAt(0) & 255); const v = ext({ a, b: 0n }, Math.max(8, e.v.length * 8), w, false); return () => v; }
      case 'sig': { const g = e.sig; return () => { if (trk) trk.push([g, null]); return ext({ a: g.a, b: g.b }, g.w, w, s); }; }
      case 'slice': { const z = this.self(e.e, sc), lo = BigInt(e.lo), m = mask(e.w); return () => { const v = z.f(); return ext({ a: v.a >> lo & m, b: v.b >> lo & m }, e.w, w, !!e.s && s); }; }
      case 'id': { const g = this.look(e, sc); this.size(e, sc); if (g.param) { const v = ext(g, g.w, w, s); return () => v; } g.readers++; (g.alias || g).readers++; const gw = g.w; if (gw === w) return g.local ? () => ({ a: g.a, b: g.b }) : () => { if (trk) trk.push([g, null]); return { a: g.a, b: g.b }; }; return () => { if (trk && !g.local) trk.push([g, null]); return ext({ a: g.a, b: g.b }, gw, w, s); }; }
      case 'index': {
        const ql = e.base.k === 'index' || e.base.k === 'id' ? this.elem(e, sc) : null; if (ql) { const g = ql.g; g.readers++; (g.alias || g).readers++; if (ql.pk) return () => { const k = ql.lo(); if (trk && !g.local) trk.push([g, null]); return ext(k === null ? X(ql.ew) : pick(g, g.w, k, ql.ew), ql.ew, w, false); }; return () => { const n = ql.el(); if (trk && !g.local) trk.push([g, n < 0 ? null : n]); return n === null || n < 0 ? X(w) : ext(this.rdMem(g, n), g.w, w, g.s && s); }; }
        const i = this.self(e.idx, sc);
        if (e.base.k === 'id') {
          const g = this.look(e.base, sc);
          if (g.arr) { g.readers++; const { lo, hi } = g.arr; this.size(e.idx, sc); return () => { const v = i.f(); if (v.b) { if (trk) trk.push([g, null]); return X(w); } const n = Number(i.s ? sgn(v.a, i.w) : v.a); if (trk && !g.local) trk.push([g, n]); if (n < lo || n > hi) return X(w); return ext(this.rdMem(g, n), g.w, w, s); }; }
          const g2 = g; if (!g.param) { g.readers++; (g.alias || g).readers++; }
          if (this.isConst(e.idx, sc) && !g.param) { const n = this.constI(e.idx, sc); if (n < Math.min(g.msb, g.lsb) || n > Math.max(g.msb, g.lsb)) this.warn.push({ kind: 'oob', ...line(e), sig: g, n }); }
          return () => { const v = i.f(); if (trk && !g2.local && !g2.param) trk.push([g2, null]); if (v.b) return ext(BX, 1, w, false); const n = Number(i.s ? sgn(v.a, i.w) : v.a), k = off(g2, n); if (k < 0 || k >= g2.w) return ext(BX, 1, w, false); const q = BigInt(k); return { a: g2.a >> q & 1n, b: g2.b >> q & 1n }; };
        }
        const b = this.self(e.base, sc), bf = this.bitsOf(e.base, sc); return () => { const v = i.f(), x = b.f(); if (v.b) return ext(BX, 1, w, false); const k = BigInt(bf ? off(bf, Number(i.s ? sgn(v.a, i.w) : v.a)) : Number(v.a)); if (k < 0n || k >= BigInt(b.w)) return ext(BX, 1, w, false); return { a: x.a >> k & 1n, b: x.b >> k & 1n }; };
      }
      case 'range': case 'irange': {
        const b = this.selBase(e.base, sc), W = this.size(e, sc).w; let start;
        if (e.k === 'range') { const h = this.constI(e.hi, sc), l = this.constI(e.lo, sc); if (b.g && (h < l) !== (b.g.msb < b.g.lsb) && h !== l) throw new VErr(`The bits are in the wrong order`, e, `"${b.g.name}" is declared [${b.g.msb}:${b.g.lsb}], so write the ${b.g.msb < b.g.lsb ? 'smaller' : 'bigger'} number first.`); const k = b.g ? off(b.g, l) : l; if (k < 0 || k + W > b.w) this.warn.push({ kind: 'oobr', ...line(e), sig: b.g, h, l }); start = () => k; }
        else { const i = this.self(e.start, sc); start = () => { const v = i.f(); if (v.b) return null; const n = Number(i.s ? sgn(v.a, i.w) : v.a); if (!b.g) return e.dir === '+' ? n : n - W + 1; const down = b.g.msb >= b.g.lsb; const lowIdx = e.dir === '+' ? n : n - W + 1; return down ? off(b.g, lowIdx) : off(b.g, lowIdx + W - 1); }; }
        return () => { const k = start(), v = b.f(); return ext(k === null ? X(W) : pick(v, b.w, k, W), W, w, false); };
      }
      case 'un': {
        if (['+', '-', '~'].includes(e.op)) { const f = this.comp(e.e, sc, w, s), m = mask(w); if (e.op === '+') return f; if (e.op === '-') return () => { const v = f(); return v.b ? X(w) : { a: -v.a & m, b: 0n }; }; return () => { const v = f(); return { a: ~v.a & m | v.b, b: v.b }; }; }
        const q = this.self(e.e, sc), m = mask(q.w); if (e.op === '!') return () => { const t = truth(q.f()); return t === 2 ? BX : t ? B0 : B1; };
        const inv = e.op[0] === '~', op = e.op.at(-1);
        return () => { const v = q.f(); let r; if (op === '&') r = (~v.a & ~v.b & m) !== 0n ? 0 : v.b ? 2 : 1; else if (op === '|') r = truth(v); else r = v.b ? 2 : parity(v.a); if (inv && r !== 2) r = 1 - r; return t2v(r); };
      }
      case 'bin': return this.binop(e, sc, w, s);
      case 'cond': { const c = this.self(e.c, sc), t = this.comp(e.t, sc, w, s), f = this.comp(e.f, sc, w, s); return () => { const k = truth(c.f()); if (k === 1) return t(); if (k === 0) return f(); const p = t(), q = f(), d = (p.a ^ q.a) | (p.b | q.b); return { a: p.a | d, b: d }; }; }
      case 'cat': { const ps = e.parts.map(q => this.self(q, sc)).filter(q => q.w); const W = ps.reduce((n, q) => n + q.w, 0); return () => { let a = 0n, b = 0n; for (const q of ps) { const v = q.f(), k = BigInt(q.w); a = a << k | v.a; b = b << k | v.b; } return ext({ a, b }, W, w, false); }; }
      case 'rep': { const n = this.constI(e.n, sc), q = this.self(e.e, sc), k = BigInt(q.w); return () => { const v = q.f(); let a = 0n, b = 0n; for (let i = 0; i < n; i++) { a = a << k | v.a; b = b << k | v.b; } return ext({ a, b }, n * q.w, w, false); }; }
      case 'call': {
        const f = this.fn(e.name, sc, 'func', e, e.args); if (e.args.length !== f.ports.length) throw new VErr(`"${e.name}" needs ${f.ports.length} value${f.ports.length === 1 ? '' : 's'}, but got ${e.args.length}`, e);
        const as = e.args.map((q, i) => { if (f.ports[i].dir === 'ref') return null; const g = f.ports[i].sig, z = this.size(q, sc); return this.asg(q, sc, g.w, z); }); this.fnBody(f); const r = f.ret;
        return () => { const vs = as.map(q => q && q()); if (++this.inFn > 400) { this.inFn = 0; throw new VErr(`"${e.name}" keeps calling itself and never stops`, e); } const save = f.def.auto || this.inFn > 1 ? f.locals.map(g => [g.a, g.b]) : null; const c = this.cur.cond; try { f.locals.forEach(g => { if (isVar(g.kind) && f.def.auto && !g.arr) { g.a = mask(g.w); g.b = TWO.includes(g.kind) ? (g.a = g.lim ? BigInt.asUintN(g.w, g.lim[0]) : 0n, 0n) : g.a; } }); r.a = r.b = mask(r.w); vs.forEach((v, i) => { if (!v) return; const g = f.ports[i].sig; g.a = v.a; g.b = v.b; }); try { f.body.run(); } catch (x) { if (!(x instanceof Jump && x.kind === 'return')) throw x; } return ext({ a: r.a, b: r.b }, r.w, w, s); } finally { this.cur.cond = c; this.inFn--; if (save) f.locals.forEach((g, i) => { [g.a, g.b] = save[i]; }); } };
      }
      case 'sys': switch (e.name) {
        case '$signed': case '$unsigned': { const q = this.self(e.args[0], sc); return () => ext(q.f(), q.w, w, s); }
        case '$time': case '$stime': case '$realtime': { const m = sc.root().mult; return () => ext({ a: BigInt(Math.round(this.now / m)), b: 0n }, 64, w, false); }
        case '$random': return () => ext({ a: BigInt.asUintN(32, BigInt(rnd(this.seed))), b: 0n }, 32, w, s);
        case '$urandom': return () => ext({ a: BigInt.asUintN(32, BigInt(rnd(this.seed))), b: 0n }, 32, w, false);
        case '$urandom_range': { const q = e.args.map(x => this.self(x, sc)); return () => { const h = q[0].f().a, l = q[1] ? q[1].f().a : 0n, lo = h < l ? h : l, hi = h < l ? l : h; return ext({ a: lo + BigInt.asUintN(32, BigInt(rnd(this.seed))) % (hi - lo + 1n), b: 0n }, 32, w, false); }; }
        case '$clog2': { const q = this.self(e.args[0], sc); return () => { const v = q.f(); return v.b ? X(w) : ext({ a: BigInt(v.a <= 1n ? 0 : (v.a - 1n).toString(2).length), b: 0n }, 32, w, s); }; }
        case '$bits': { const n = BigInt(this.size(e.args[0], sc).w); return () => ext({ a: n, b: 0n }, 32, w, s); }
        case '$onehot': case '$onehot0': { const q = this.self(e.args[0], sc), z = e.name === '$onehot0'; return () => { const v = q.f(), n = toBin(v, q.w).split('1').length - 1; return ext(v.b ? BX : n === 1 || z && !n ? B1 : B0, 1, w, false); }; }
        case '$isunknown': { const q = this.self(e.args[0], sc); return () => ext(q.f().b ? B1 : B0, 1, w, false); }
        case '$vevent': { const g = this.look(e.args[0], sc); g.readers++; const G = g.alias || g; G.ev = true; return () => { if (trk) trk.push([g, null]); return ext(G.chg === this.delta ? B1 : B0, 1, w, false); }; }
        case '$now': return () => ext({ a: BigInt(Math.round(this.now * 10 ** (this.prec + 12))), b: 0n }, 64, w, false);
        case '$countones': { const q = this.self(e.args[0], sc); return () => ext({ a: BigInt(toBin(q.f(), q.w).split('1').length - 1), b: 0n }, 32, w, s); }
      }
    }
    throw new VErr('This expression is not supported', e);
  }
  selBase(e, sc) { if (e.k === 'id') { const g = this.look(e, sc); this.size(e, sc); if (g.param) return { g: { ...g, msb: g.w - 1, lsb: 0 }, w: g.w, f: () => g }; g.readers++; (g.alias || g).readers++; return { g, w: g.w, f: () => { if (trk && !g.local) trk.push([g, null]); return { a: g.a, b: g.b }; } }; } if (e.k === 'index') { const g = e.base.k === 'id' && this.look(e.base, sc); if (g && g.arr) { const z = this.self(e, sc); return { g: { name: g.name + '[...]', msb: g.msb, lsb: g.lsb, w: g.w }, w: z.w, f: z.f }; } if (!this.elem(e, sc)) throw new VErr('One bit can\'t be split into a range', e); } const z = this.self(e, sc), bf = this.bitsOf(e, sc); return { g: bf && { name: bf.name, msb: bf.msb, lsb: bf.lsb, w: z.w }, w: z.w, f: z.f }; }
  bitsOf(e, sc) { e = this.nz(e, sc); if (e.k === 'slice' && e.fl) return e.fl; if (e.k === 'index') { const q = this.elem(e, sc); if (q && !q.pk) return q.g; if (e.base.k === 'id') { const g = this.look(e.base, sc); if (g.arr && !g.arr.dims) return g; } } return null; }
  rootSig(e, sc) { let b = this.nz(e, sc); while (b.base || b.k === 'slice' || b.k === 'conv') b = this.nz(b.base || b.e, sc); if (b.k !== 'id') return null; const g = this.look(b, sc); return g.alias || g; }
  attr(e, sc) { let r; if (e.typ) { const o = this.shape(e.typ, sc, { dims: e.dims }); r = o.arr ? { l: o.arr.left, r: o.arr.right } : { l: o.msb, r: o.lsb, o }; if (o.lim) r = { l: Number(o.lim[0]), r: Number(o.lim[1]) }; if (e.typ.enumDef || e.typ.enumNames) r = { l: 0, r: (e.typ.enumDef || e.typ.enumNames).length - 1 }; } else { const q = this.nz(e.of, sc); if (q.k === 'id') { const g = this.look(q, sc); r = g.arr ? { l: g.arr.left, r: g.arr.right } : { l: g.msb, r: g.lsb }; } else { const b = this.bitsOf(q, sc); r = b ? { l: b.msb, r: b.lsb } : { l: this.size(q, sc).w - 1, r: 0 }; } } switch (e.a) { case 'length': return Math.abs(r.l - r.r) + 1; case 'left': return r.l; case 'right': return r.r; case 'high': return Math.max(r.l, r.r); case 'low': return Math.min(r.l, r.r); case 'asc': return r.l < r.r ? 1 : 0; } }
  asg(e, sc, w, z) { const W = Math.max(w, z.w); const f = this.comp(e, sc, W, z.s); return W === w ? f : () => ext(f(), W, w, false); }
  binop(e, sc, w, s) {
    const op = e.op, m = mask(w);
    if (op === '&&' || op === '||') { const l = this.self(e.l, sc), r = this.self(e.r, sc); return op === '&&' ? () => { const a = truth(l.f()), b = truth(r.f()); return t2v(a === 0 || b === 0 ? 0 : a === 1 && b === 1 ? 1 : 2); } : () => { const a = truth(l.f()), b = truth(r.f()); return t2v(a === 1 || b === 1 ? 1 : a === 0 && b === 0 ? 0 : 2); }; }
    if (['==', '!=', '===', '!==', '<', '<=', '>', '>=', '==?', '!=?'].includes(op)) {
      const zl = this.size(e.l, sc), zr = this.size(e.r, sc), W = Math.max(zl.w, zr.w), S = zl.s && zr.s, l = this.comp(e.l, sc, W, S), r = this.comp(e.r, sc, W, S);
      if (op === '===' || op === '!==') return () => { const a = l(), b = r(); return (a.a === b.a && a.b === b.b) === (op === '===') ? B1 : B0; };
      if (op === '==' || op === '!=') { const eq = op === '=='; return () => { const a = l(), b = r(), x = a.b | b.b; if (((a.a ^ b.a) & ~x) !== 0n) return eq ? B0 : B1; return x ? BX : eq ? B1 : B0; }; }
      const h = { '<': (a, b) => a < b, '<=': (a, b) => a <= b, '>': (a, b) => a > b, '>=': (a, b) => a >= b }[op];
      return () => { const a = l(), b = r(); if (a.b || b.b) return BX; return (S ? h(sgn(a.a, W), sgn(b.a, W)) : h(a.a, b.a)) ? B1 : B0; };
    }
    if (['<<', '>>', '<<<', '>>>'].includes(op)) {
      const l = this.comp(e.l, sc, w, s), r = this.self(e.r, sc);
      return () => { const v = l(), n = r.f(); if (n.b) return X(w); const k = n.a > BigInt(w) ? BigInt(w) : n.a; if (op[0] === '<') return { a: v.a << k & m, b: v.b << k & m }; if (op === '>>>' && s) { const hi = m ^ (m >> k), t = BigInt(w - 1); return { a: v.a >> k | (v.a >> t & 1n ? hi : 0n), b: v.b >> k | (v.b >> t & 1n ? hi : 0n) }; } return { a: v.a >> k, b: v.b >> k }; };
    }
    if (op === '**') { const l = this.comp(e.l, sc, w, s), r = this.self(e.r, sc); return () => { const x = l(), y = r.f(); if (x.b || y.b) return X(w); const b = s ? sgn(x.a, w) : x.a; let n = r.s ? sgn(y.a, r.w) : y.a; if (n < 0n) return b === 0n ? X(w) : { a: (b === 1n ? 1n : b === -1n ? (n & 1n ? -1n : 1n) : 0n) & m, b: 0n }; let o = 1n, q = b & m; while (n) { if (n & 1n) o = o * q & m; q = q * q & m; n >>= 1n; } return { a: o, b: 0n }; }; }
    const l = this.comp(e.l, sc, w, s), r = this.comp(e.r, sc, w, s);
    switch (op) {
      case 'mod': return () => { const p = l(), q = r(); if (p.b || q.b || !q.a) return X(w); const x = s ? sgn(p.a, w) : p.a, y = s ? sgn(q.a, w) : q.a; let k = x % y; if (k && (k < 0n) !== (y < 0n)) k += y; return { a: k & m, b: 0n }; };
      case '&': return () => { const p = l(), q = r(); if (!p.b && !q.b) return { a: p.a & q.a, b: 0n }; const one = p.a & ~p.b & q.a & ~q.b, zero = (~p.a & ~p.b | ~q.a & ~q.b) & m, x = m & ~(one | zero); return { a: one | x, b: x }; };
      case '|': return () => { const p = l(), q = r(); if (!p.b && !q.b) return { a: p.a | q.a, b: 0n }; const one = (p.a & ~p.b | q.a & ~q.b) & m, zero = ~p.a & ~p.b & ~q.a & ~q.b & m, x = m & ~(one | zero); return { a: one | x, b: x }; };
      case '^': return () => { const p = l(), q = r(), x = p.b | q.b; return { a: p.a ^ q.a | x, b: x }; };
      case '~^': return () => { const p = l(), q = r(), x = p.b | q.b; return { a: ~(p.a ^ q.a) & m | x, b: x }; };
      case '+': return () => { const p = l(), q = r(); return p.b || q.b ? X(w) : { a: p.a + q.a & m, b: 0n }; };
      case '-': return () => { const p = l(), q = r(); return p.b || q.b ? X(w) : { a: p.a - q.a & m, b: 0n }; };
      case '*': return () => { const p = l(), q = r(); return p.b || q.b ? X(w) : { a: p.a * q.a & m, b: 0n }; };
      case '/': case '%': return () => { const p = l(), q = r(); if (p.b || q.b || !q.a) return X(w); const x = s ? sgn(p.a, w) : p.a, y = s ? sgn(q.a, w) : q.a; return { a: (op === '/' ? x / y : x % y) & m, b: 0n }; };
    }
    throw new VErr(`The operator ${op} is not supported`, e);
  }
  rdMem(g, n) { return g.mem.get(n) || (g.two ? B0 : X(g.w)); }

  // ------------------------------------------------------------ assignment targets
  lval(e, sc, st, how) {
    const t = []; const go = q => {
      if (q.k === 'cat') { q.parts.forEach(go); return; }
      if (q.k === 'sig') { t.push({ sig: q.sig, w: q.sig.w, lo: () => 0, whole: true }); q.sig.writers.push(st); return; }
      q = this.nz(q, sc); if (q.k === 'conv') { go(q.e); return; }
      if (q.k === 'slice') { const n = t.length; go(q.e); const x = t[n], l = x.lo(); void l; t[n] = { ...x, w: q.w, lo: () => { const z = x.lo(); return z === null ? null : z + q.lo; }, whole: false }; return; }
      if (['index', 'range', 'irange'].includes(q.k)) { const el0 = q.k === 'index' && ['id', 'index'].includes(q.base.k) ? this.elem(q, sc) : null; if (el0) { const g = el0.g.alias || el0.g; if (!g.writers.includes(st)) g.writers.push(st); if (g.konst) throw new VErr(`"${g.name}" is a constant, so it can't be changed`, q); t.push(el0.pk ? { sig: g, w: el0.ew, lo: el0.lo } : { sig: g, w: g.w, lo: () => 0, el: el0.el, whole: true }); return; }
        if (q.base.k === 'slice' || q.base.k === 'index' && this.elem(q.base, sc) || q.base.k === 'range') { const n = t.length; go(q.base); const x = t[n], bf = this.bitsOf(q.base, sc) || { msb: x.w - 1, lsb: 0 }, W = this.size(q, sc).w; let f; if (q.k === 'range') { const k = off(bf, this.constI(q.lo, sc)); f = () => k; } else { const i = this.self(q.k === 'index' ? q.idx : q.start, sc); f = () => { const v = i.f(); if (v.b) return null; const k = Number(i.s ? sgn(v.a, i.w) : v.a), low = q.k === 'index' || q.dir === '+' ? k : k - W + 1; return bf.msb >= bf.lsb ? off(bf, low) : off(bf, low + W - 1); }; } t[n] = { ...x, w: W, whole: false, lo: () => { const a = x.lo(), b = f(); return a === null || b === null || b < 0 || b + W > x.w ? null : a + b; } }; return; } }
      const b = q.k === 'id' ? q : q.base; if (!b) throw new VErr('This can\'t be assigned a value', q, 'Only a signal name can be here, not a calculation.'); const idn = b.k === 'index' ? b.base : b; if (idn.k !== 'id') throw new VErr('This can\'t be assigned a value', q);
      const g0 = this.look(idn, sc), g = g0.alias || g0;
      if (g.param) throw new VErr(`"${idn.name}" is a ${g.genvar ? 'generate loop number' : 'parameter'}, so it can't be changed`, q);
      if (g0.dir === 'input' && !g.local && how !== 'force' && !(sc.root().syms.get(g0.name) !== g0)) throw new VErr(`"${idn.name}" is an input, so this module can't change it`, q, 'Inputs are set from outside. Should it be an output?');
      if (g.konst) throw new VErr(`"${idn.name}" is a constant, so it can't be changed`, q); if (idn.path && sc.root().mps?.has(idn.path[0].n) && idn.path.length === 2) { const d = sc.root().mps.get(idn.path[0].n).get(idn.path[1].n); if (!d) throw new VErr(`This modport doesn't give access to "${idn.path[1].n}"`, q); if (d === 'input') throw new VErr(`"${idn.path[1].n}" is an input in this modport, so this module can't change it`, q); }
      const net = !isVar(g.kind);
      if (how === 'proc' && net) throw new VErr(`"${idn.name}" is a wire, so it can't be assigned inside always or initial`, q, g.dir === 'output' ? `Write "output reg ${g.vec ? `[${g.msb}:${g.lsb}] ` : ''}${idn.name}".` : `Declare it as reg: reg ${g.vec ? `[${g.msb}:${g.lsb}] ` : ''}${idn.name};`);
      if (how !== 'proc' && !net && !['logic', 'bit', 'vint', 'int', 'byte', 'shortint', 'longint'].includes(g.kind)) throw new VErr(how === 'port' ? `"${idn.name}" is a reg, but a module's output is connected to it` : `"${idn.name}" is a reg, so "assign" can't drive it`, q, how === 'port' ? `Declare it as wire: wire ${g.vec ? `[${g.msb}:${g.lsb}] ` : ''}${idn.name};` : 'Declare it as wire, or remove "reg" from the output.');
      if (g.kind === 'event') throw new VErr(`"${idn.name}" is an event. Use -> ${idn.name};`, q);
      if (!g.writers.includes(st)) g.writers.push(st);
      if (q.k === 'id') { this.size(q, sc); t.push({ sig: g, w: g.w, lo: () => 0, whole: true }); return; }
      let el = null, sel = q;
      if (g.arr) { const ix = q.k === 'index' && q.base.k === 'id' ? q : b; if (ix.k !== 'index') throw new VErr(`"${idn.name}" is a memory, so it needs an index`, q); const i = this.self(ix.idx, sc); el = () => { const v = i.f(); return v.b ? null : Number(i.s ? sgn(v.a, i.w) : v.a); }; if (ix === q) { t.push({ sig: g, w: g.w, lo: () => 0, el, whole: true }); return; } }
      if (sel.k === 'index') { this.size(sel, sc); const i = this.self(sel.idx, sc); t.push({ sig: g, w: 1, el, lo: () => { const v = i.f(); return v.b ? null : off(g, Number(i.s ? sgn(v.a, i.w) : v.a)); } }); if (this.isConst(sel.idx, sc)) { const n = this.constI(sel.idx, sc), k = off(g, n); if (k < 0 || k >= g.w) this.warn.push({ kind: 'oob', ...line(q), sig: g, n }); } return; }
      const W = this.size(sel, sc).w;
      if (sel.k === 'range') { const h = this.constI(sel.hi, sc), l = this.constI(sel.lo, sc); if ((h < l) !== (g.msb < g.lsb) && h !== l) throw new VErr('The bits are in the wrong order', q, `"${g.name}" is declared [${g.msb}:${g.lsb}].`); const k = off(g, l); if (k < 0 || k + W > g.w) this.warn.push({ kind: 'oobr', ...line(q), sig: g, h, l }); t.push({ sig: g, w: W, el, lo: () => k }); return; }
      const i = this.self(sel.start, sc); t.push({ sig: g, w: W, el, lo: () => { const v = i.f(); if (v.b) return null; const n = Number(i.s ? sgn(v.a, i.w) : v.a), low = sel.dir === '+' ? n : n - W + 1; return g.msb >= g.lsb ? off(g, low) : off(g, low + W - 1); } });
    }; go(e);
    return { t, w: t.reduce((n, q) => n + q.w, 0) };
  }
  resolve(lv) { let sh = lv.w; return lv.t.map(q => { sh -= q.w; return { sig: q.sig, el: q.el ? q.el() : undefined, lo: q.lo(), w: q.w, sh, whole: q.whole }; }); }
  apply(r, v, cause) { for (const q of r) { if (q.lo === null || q.el === null) continue; const m = mask(q.w), k = BigInt(q.sh); this.put(q.sig, q.el, q.lo, q.w, v.a >> k & m, v.b >> k & m, cause, q.whole); } }
  put(g, el, lo, w, a, b, cause, whole) {
    if (g.arr) { if (el < g.arr.lo || el > g.arr.hi) return; const o = this.rdMem(g, el); if (!whole) { const m = mask(w) << BigInt(lo) & mask(g.w); a = o.a & ~m | a << BigInt(lo) & m; b = o.b & ~m | b << BigInt(lo) & m; } if (o.a === a && o.b === b) { if (b) this.tried(g, cause, el); return; } g.mem.set(el, { a, b }); this.note(g, a, b, cause, el); for (const q of g.watch) q(g); return; }
    if (!whole) { if (lo + w <= 0 || lo >= g.w) return; let m, s; if (lo < 0) { a >>= BigInt(-lo); b >>= BigInt(-lo); m = mask(w + lo); s = 0n; } else { m = mask(w); s = BigInt(lo); } const mm = m << s & mask(g.w); a = g.a & ~mm | a << s & mm; b = g.b & ~mm | b << s & mm; }
    if (g.two === undefined) g.two = TWO.includes(g.kind); if (g.two && b) { a &= ~b; b = 0n; }
    if (g.a === a && g.b === b) { if (b && !g.local) this.tried(g, cause); return; }
    if (g.local) { if (g.lim) this.inRange(g, a, cause); g.a = a; g.b = b; for (const q of g.watch) q(g); return; }
    if (g.lim) this.inRange(g, a, cause); if (g.ev) g.chg = this.delta; g.a = a; g.b = b; this.note(g, a, b, cause); for (let i = 0; i < g.watch.length; i++) g.watch[i](g);
  }
  inRange(g, a, c) { const v = g.s ? sgn(a, g.w) : a; if (v < g.lim[0] || v > g.lim[1]) throw new VErr(`${g.name} gets ${v}, but its range is ${g.lim[0]} to ${g.lim[1]}`, c?.it || g, 'A VHDL simulator stops here. Make the range bigger, or test for the end first.'); }
  tried(g, cause, el) { const l = g.tries; if (l.length < 400) l.push({ t: this.now, seq: ++this.seq, c: cause, el }); }
  note(g, a, b, c, el) { if (++this.logs > (this.opt.maxLog || 600000)) { this.stop('limit', 'The recording is full, so the run stopped here. Use a shorter run.'); return; } g.log.push({ t: this.now, seq: ++this.seq, a, b, c, el }); }

  // ------------------------------------------------------------ continuous assignments and gates
  reads(e, sc, out = new Set()) {
    if (!e || typeof e !== 'object') return out; e = this.nz(e, sc); if (e.k === 'attr') return out; if (e.k === 'list') { e.items.forEach(q => { this.reads(q.idx, sc, out); this.reads(q.e, sc, out); }); if (e.others) this.reads(e.others, sc, out); return out; } if (e.k === 'id') { const g = this.look(e, sc); if (!g.param) out.add(g.alias || g); return out; } if (e.k === 'sig') { out.add(e.sig.alias || e.sig); return out; }
    for (const v of ['e', 'l', 'r', 'c', 't', 'f', 'n', 'base', 'idx', 'start']) if (e[v] && typeof e[v] === 'object') this.reads(e[v], sc, out); for (const q of [...(e.parts || []), ...(e.args || [])]) this.reads(q, sc, out);
    if (e.k === 'call') { const f = this.fn(e.name, sc, 'func', e, e.args); if (!f.rs) { f.rs = new Set(); this.stReads(f.def.body, f.sc, f.rs, new Set(), true); } for (const g of f.rs) if (!g.local) out.add(g); } return out;
  }
  strict(it, lv, z) { if (z.w === lv.w || z.fill || lv.t[0]?.sig.num || z.num) return; const n = it.lhs.name || lv.t[0]?.sig.name; throw new VErr(`${n} has ${lv.w} bit${lv.w > 1 ? 's' : ''}, but the right side has ${z.w}`, it, 'VHDL wants the same size on both sides. Use resize(...), or pick the bits you want.'); }
  isArr(e, sc) { return e.k === 'id' && (() => { const q = this.nz(e, sc); return q.k === 'id' && !!this.look(q, sc).arr; })(); }
  // list of [element or bit field, closure] for "memory <= (others => ...)" and '{...}
  spread(lhs, rhs, sc) {
    const q = this.nz(lhs, sc), g = q.k === 'id' ? this.look(q, sc) : null; if (g?.arr) { const { lo, hi } = g.arr, up = g.arr.dims || g.arr.left <= g.arr.right || g.arr.left === undefined, N = hi - lo + 1; if (rhs.k === 'id') { const o = this.look(rhs, sc); if (!o.arr || o.arr.n !== N || o.w !== g.w) throw new VErr(`"${lhs.name}" and "${rhs.name}" don't have the same shape`, rhs); return Array.from({ length: N }, (_, i) => ({ el: lo + i, f: () => { if (trk) trk.push([o, o.arr.lo + i]); return this.rdMem(o, o.arr.lo + i); } })); }
      const flat = []; if (g.arr.dims) { const D = g.arr.dims, rec = (l, d, base) => { const size = D.slice(d + 1).reduce((a, x) => a * x.w, 1); for (let i = 0; i < D[d].w; i++) { const it = l.k === 'list' ? l.items[i]?.e ?? l.others : l; if (!it) throw new VErr(`This list has ${l.items.length} values, but ${D[d].w} are needed`, l); if (d === D.length - 1) flat[base + i] = it; else rec(it, d + 1, base + i * size); } }; rec(rhs, 0, 0); return flat.map((e, i) => ({ el: i, f: this.asg(e, sc, g.w, this.size(e, sc)) })); }
      if (rhs.k !== 'list') throw new VErr(`"${lhs.name}" is a memory, so it needs a list of values`, rhs); const got = new Map(); let p = up ? lo : hi; for (const it of rhs.items) { if (it.idx) { const a = this.constI(it.idx, sc), b = it.to ? this.constI(it.to, sc) : a; for (let i = Math.min(a, b); i <= Math.max(a, b); i++) got.set(i, it.e); } else { got.set(p, it.e); p += up ? 1 : -1; } } for (const k of got.keys()) if (k < lo || k > hi) throw new VErr(`This list is too long: "${lhs.name}" has ${N} places`, rhs); const o = []; for (let i = lo; i <= hi; i++) { const e = got.get(i) ?? rhs.others; if (!e) throw new VErr(`This list has ${got.size} values, but "${lhs.name}" has ${N} places`, rhs, 'Add the missing ones, or a value for the rest.'); if (e.k === 'list' && g.st) { o.push({ el: i, f: this.recList(e, g.st, g.w, sc) }); continue; } const z = this.size(e, sc); if (rhs.vh && z.w !== g.w && !z.fill && !g.num && !z.num) throw new VErr(`Each place of "${lhs.name}" has ${g.w} bits, but this value has ${z.w}`, e); o.push({ el: i, f: this.asg(e, sc, g.w, z) }); } return o; }
    return null;
  }
  vecSpan(e, sc) { let lo = Infinity, hi = -Infinity, n = 0; for (const q of e.items) { if (!q.idx) { n++; continue; } for (const x of [q.idx, q.to]) if (x) { const v = this.constI(x, sc); lo = Math.min(lo, v); hi = Math.max(hi, v); } } return n ? { lo: 0, hi: n - 1 } : { lo, hi }; }
  bitList(l, w, sc, lhs) { let msb = w - 1, lsb = 0; if (lhs?.k === 'span') { msb = lhs.msb; lsb = lhs.lsb; } if (lhs?.k === 'id') { const g = this.look(lhs, sc); msb = g.msb; lsb = g.lsb; } const P = Array(w).fill(null), at = i => msb >= lsb ? msb - i : i - msb; let p = 0; for (const it of l.items) { if (it.idx) { const a = this.constI(it.idx, sc), b = it.to ? this.constI(it.to, sc) : a; for (let i = Math.min(a, b); i <= Math.max(a, b); i++) { if (at(i) < 0 || at(i) >= w) throw new VErr(`There is no bit ${i} here`, l); P[at(i)] = it.e; } } else P[p++] = it.e; } if (p > w) throw new VErr(`This list has ${p} values for ${w} bits`, l); for (let i = 0; i < w; i++) if (!P[i]) { if (!l.others) throw new VErr(`Bit ${msb >= lsb ? msb - i : msb + i} gets no value`, l, 'Add others => \'0\'.'); P[i] = l.others.k === 'fill' ? { k: 'num', w: 1, s: false, sized: true, a: 'x1'.includes(l.others.v) ? 1n : 0n, b: 'xz'.includes(l.others.v) ? 1n : 0n } : l.others; } return { k: 'cat', parts: P, line: l.line, pos: l.pos, end: l.end, file: l.file }; }
  recList(e, st, w, sc) { const fs = st.fields, vals = fs.map((f, i) => { const it = e.items.find(q => q.key?.toLowerCase() === f.name.toLowerCase()) || (e.items.every(q => !q.key) ? e.items[i] : null), x = it?.e ?? e.others; if (!x) throw new VErr(`The field "${f.name}" gets no value`, e); return x.k === 'list' && f.st ? this.recList(x, f.st, f.w, sc) : this.asg(x, sc, f.w, this.size(x, sc)); }); const bad = e.items.find(q => q.key && !fs.some(f => f.name.toLowerCase() === q.key.toLowerCase())); if (bad) throw new VErr(`There is no field called "${bad.key}"`, bad.e); return () => { let a = 0n, b = 0n; fs.forEach((f, i) => { const v = vals[i](); a |= v.a << BigInt(f.lo); b |= v.b << BigInt(f.lo); }); return { a, b }; }; }
  structOf(e, sc) { const q = this.nz(e, sc); if (q.k === 'id') return this.look(q, sc).st; if (q.k === 'slice') return q.fl?.st; if (q.k === 'index' && q.base.k === 'id') return this.look(q.base, sc).st; return null; }
  arrCont(it, sc) { const L = { k: 'always', type: 'always_comb', line: it.line, pos: it.pos, end: it.end, file: it.file, body: { ...it, k: 'ba', d: null } }; this.proc(L, sc); }
  delay(d, sc) { if (!d) return 0; const m = sc.root().mult, r = sc.root().round; const u = q => { if (q.unit) return 10 ** ({ s: 0, ms: -3, us: -6, ns: -9, ps: -12, fs: -15 }[q.unit] - this.prec); return m; }; if (d.k === 'vt') { const q = this.self(d.e, sc), k = 10 ** (-12 - this.prec); return () => { const v = q.f(); return v.b ? 0 : Math.max(0, Math.round(Number(sgn(v.a, q.w)) * k)); }; } if (d.k === 'real') { const v = Math.round(d.v * u(d) / r) * r; return () => v; } if (d.k === 'num') { const v = Math.round(Number(d.a) * u(d)); return () => v; } const q = this.self(d, sc); return () => { const v = q.f(); return v.b ? 0 : Math.round(Number(q.s ? BigInt.asUintN(64, sgn(v.a, q.w)) : v.a) * m); }; }
  cont(it, sc, lsc) {
    if (it.rhs.k === 'list' || this.isArr(it.lhs, sc)) { this.arrCont(it, sc); return; } const lv = this.lval(it.lhs, lsc || sc, it, it.k === 'port' ? 'port' : 'net'), z = this.size(it.rhs, sc); if (it.vh) this.strict(it, lv, z); const f = this.asg(it.rhs, sc, lv.w, z);
    const r = this.resolve(lv); if (lv.t.some(q => q.el)) throw new VErr('"assign" can\'t write to a memory', it);
    this.node(it, sc, r, lv.w, f, this.reads(it.rhs, sc)); if (it.k === 'assign' && !it.vh) this.widthCheck(it.lhs, it.rhs, sc, lv.w, it);
  }
  node(it, sc, r, w, f, reads) {
    for (const q of r) if (q.lo === null) throw new VErr('The index here must be a fixed number', it);
    const d = this.delay(it.d, sc), n = { it, sc, r, reads, q: false, val: null, tok: 0 }; n.drv = r.map(q => { const m = mask(q.w) << BigInt(q.lo) & mask(q.sig.w), o = { a: m, b: mask(q.sig.w), m, n }, g = q.sig; g.drv.push(o); if (it.s0 !== undefined || it.s1 !== undefined) { o.s0 = it.s0 ?? 6; o.s1 = it.s1 ?? 6; g.sw = true; } if (it.k === 'port' && r.length === 1 && it.rhs?.k === 'sig' && it.rhs.sig.w === q.w) o.from = it.rhs.sig.alias || it.rhs.sig; if (g.kind !== 'supply0' && g.kind !== 'supply1') { g.a |= m; g.b |= m; g.x0 = (g.x0 || 0n) | m; } return o; });
    const fire = (v, c) => { r.forEach((q, i) => { const m = mask(q.w), k = BigInt(q.sh), o = n.drv[i], l = BigInt(q.lo), full = mask(q.sig.w); o.a = (v.a >> k & m) << l & full; o.b = (v.b >> k & m) << l & full | full & ~o.m; this.settle(q.sig, c); }); };
    n.run = () => { n.q = false; this.tick(it); const t = trk = []; const v = f(); trk = null; const c = { it, reads: t, seq: this.seq, k: it.k, cond: null }; if (d) { const k = ++n.tok; this.at(d(), () => { if (k === n.tok) fire(v, c); }); } else fire(v, c); };
    for (const g of reads) g.watch.push(() => { if (!n.q) { n.q = true; this.active.push(n.run); } });
    this.conts.push(n); (sc.nodes).push(n); return n;
  }
  // ------------------------------------------------------------ transistors, strengths and stored charge
  bitR(g, i) { if (g.kind === 'supply1') return [7, 7]; if (g.kind === 'supply0') return [-7, -7]; if (g.sw && g.R) return g.R[i]; return range(bit(g, i)); }
  at1(e, sc, it) { const lv = this.lval(e, sc, it, 'net'); if (lv.w !== 1 || lv.t.length !== 1 || lv.t[0].el) throw new VErr(`A ${it.type} joins single wires, one bit each`, it); const lo = lv.t[0].lo(); if (lo === null) throw new VErr('The index here must be a fixed number', it); return { g: lv.t[0].sig, i: lo }; }
  switch(it, sc) {
    const a = it.args, t = it.type, weak = t[0] === 'r', two = TRANS.has(t), need = t.endsWith('cmos') ? 4 : t.endsWith('tran') ? 2 : 3; if (a.length !== need) throw new VErr(`A ${t} needs ${need} connections`, it, two ? `Write ${t} (one side, other side${need === 3 ? ', control' : ''});` : `Write ${t} (output, input, ${need === 4 ? 'gate of the nmos, gate of the pmos' : 'gate'});`);
    const rd = new Set(), ctl = a.slice(2).map(e => { const z = this.self(e, sc); this.reads(e, sc, rd); return () => bit(z.f(), 0); }), on = (c, one) => c === 'x' || c === 'z' ? 'x' : c === one ? '1' : '0', closed = () => { const v = ctl.map(f => f()); if (need === 2) return '1'; if (need === 4) { const n = on(v[0], '1'), p = on(v[1], '0'); return n === '1' || p === '1' ? '1' : n === '0' && p === '0' ? '0' : 'x'; } return on(v[0], /nmos|if1/.test(t) ? '1' : '0'); };
    if (two) {
      if (it.d) throw new VErr(`A delay at a ${t} is not supported here`, it); const A = this.at1(a[0], sc, it), B = this.at1(a[1], sc, it), n = { it, sc, r: [], reads: rd, q: false, A, B, on: 'x' }; for (const [p, q] of [[A, B], [B, A]]) { p.g.sw = true; (p.g.tr ||= []).push({ n, i: p.i, to: q, weak }); }
      n.r = [{ sig: B.g, lo: B.i, w: 1 }]; n.run = () => { n.q = false; this.tick(it); const t0 = trk = []; n.on = closed(); trk = null; for (const e of [A, B]) t0.push([e.g, undefined]); const c = { it, reads: t0, seq: this.seq, k: 'gate', cond: null }; this.settle(A.g, c); this.settle(B.g, c); };
      for (const g of rd) g.watch.push(() => { if (!n.q) { n.q = true; this.active.push(n.run); } }); this.conts.push(n); sc.nodes.push(n); return;
    }
    const O = this.at1(a[0], sc, it), d = this.delay(it.d, sc), z = this.self(a[1], sc); this.reads(a[1], sc, rd); let D = null; const e = this.nz(a[1], sc); if (e.k === 'id' || e.k === 'index' && e.base.k === 'id' && this.isConst(e.idx, sc)) { const g = this.look(e.k === 'id' ? e : e.base, sc); if (!g.param && !g.arr) { const i = e.k === 'id' ? 0 : off(g, this.constI(e.idx, sc)); if (i >= 0 && i < g.w) D = { g: g.alias || g, i }; } }
    const m = 1n << BigInt(O.i), full = mask(O.g.w), n = { it, sc, r: [{ sig: O.g, lo: O.i, w: 1, whole: O.g.w === 1 }], reads: rd, q: false, tok: 0 }, o = it.d ? { a: m, b: full, m, n, R: [-6, 6], i: O.i } : { a: 0n, b: full, m, n, R: Z, i: O.i }; n.drv = [o]; O.g.sw = true; O.g.drv.push(o);
    n.run = () => { n.q = false; this.tick(it); const t0 = trk = []; const v = z.f(), c1 = closed(); trk = null; const r = pass(D ? this.bitR(D.g, D.i) : range(bit(v, 0)), c1, weak), c = { it, reads: t0, seq: this.seq, k: 'gate', cond: null }, fire = () => { o.R = r; const k = char(r); o.a = k === '1' || k === 'x' ? m : 0n; o.b = full & ~m | (k === 'x' || k === 'z' ? m : 0n); this.settle(O.g, c); }; if (d) { const k = ++n.tok; this.at(d(), () => { if (k === n.tok) fire(); }); } else fire(); };
    const wake = () => { if (!n.q) { n.q = true; this.active.push(n.run); } }; for (const g of rd) g.watch.push(wake); if (D) (D.g.swatch ||= []).push(wake); this.conts.push(n); sc.nodes.push(n);
  }
  own(g, i) { // everything that drives this bit, without the switches that go both ways
    let r = Z; for (const d of g.drv) { if (!(d.m >> BigInt(i) & 1n)) continue; r = join(r, d.R ? d.R : d.from?.sw ? this.bitR(d.from, i - Number(d.n.r[0].lo)) : range(bit(d, i), d.s0, d.s1)); }
    if (g.pull !== undefined) for (const [v, k] of g.P || [[g.pull, 5]]) r = join(r, v ? [k, k] : [-k, -k]); if (g.kind === 'tri1') r = join(r, [5, 5]); if (g.kind === 'tri0') r = join(r, [-5, -5]); if (g.Q) r = join(r, range(g.Q[i], g.cs, g.cs)); return r;
  }
  solve(g0, c) {
    const N = [], at = new Map(), add = (g, i) => { let k = at.get(g); if (!k) at.set(g, k = []); if (!k[i]) { k[i] = { g, i, e: [], own: this.own(g, i) }; k[i].R = k[i].own; N.push(k[i]); } return k[i]; }; for (let i = 0; i < g0.w; i++) add(g0, i);
    for (let k = 0; k < N.length; k++) { const n = N[k]; for (const e of n.g.tr || []) if (e.i === n.i && e.n.on !== '0') n.e.push([add(e.to.g, e.to.i), e]); }
    for (let k = 0, ch = true; ch && k < 2 * N.length + 20; k++) { ch = false; for (const n of N) { let r = n.own; for (const [q, e] of n.e) r = join(r, pass(q.g.kind === 'supply1' ? [7, 7] : q.g.kind === 'supply0' ? [-7, -7] : q.R, e.n.on, e.weak)); if (!same(r, n.R)) { n.R = r; ch = true; } } }
    for (const g of at.keys()) { if (g.kind === 'supply0' || g.kind === 'supply1') continue; const l = at.get(g); let a = g.a, b = g.b, ch = !g.R; g.R ||= Array.from({ length: g.w }, () => Z); l.forEach((n, i) => { if (!same(n.R, g.R[i])) ch = true; g.R[i] = n.R; const v = char(n.R), m = 1n << BigInt(i); a = v === '1' || v === 'x' ? a | m : a & ~m; b = v === 'x' || v === 'z' ? b | m : b & ~m; if (g.Q && v !== 'z') g.Q[i] = v; }); this.put(g, undefined, 0, g.w, a, b, c, true); if (ch) for (const f of g.swatch || []) f(); }
  }
  settle(g, c) {
    if (g.kind.startsWith('trireg') && !g.Q) { g.Q = Array(g.w).fill('x'); g.cs = { trireg: 2, 'trireg-small': 1, 'trireg-large': 4 }[g.kind]; g.sw = true; }
    if (g.sw) return this.solve(g, c);
    let a, b; const D = g.drv; if (D.length === 1) { a = D[0].a; b = D[0].b; } else { const m = mask(g.w); a = 0n; b = m; for (const d of D) { const z1 = ~a & b, z2 = ~d.a & d.b & m; const same = ~(a ^ d.a) & ~(b ^ d.b) & m; const x = m & ~(z1 | z2 | same); const na = (z1 & d.a) | (~z1 & z2 & a) | (~z1 & ~z2 & same & a) | x, nb = (z1 & d.b) | (~z1 & z2 & b) | (~z1 & ~z2 & same & b) | x; if (g.kind === 'wand' || g.kind === 'wor') { const w1 = g.kind === 'wor' ? 1n : 0n; for (let i = 0n; i < BigInt(g.w); i++) if (x >> i & 1n) { const p = bit({ a, b }, i), q = bit(d, i); const v = w1 ? (p === '1' || q === '1' ? '1' : 'x') : (p === '0' || q === '0' ? '0' : 'x'); if (v !== 'x') { const k = 1n << i; a = v === '1' ? a | k : a & ~k; b &= ~k; } } else { const k = 1n << i; a = a & ~k | na & k; b = b & ~k | nb & k; } continue; } a = na & m; b = nb & m; } }
    if (g.pull !== undefined || g.kind === 'tri1' || g.kind === 'tri0') { const z = ~a & b; b &= ~z; if (g.pull === 1 || g.kind === 'tri1') a |= z; }
    if (g.kind === 'supply0' || g.kind === 'supply1') return; this.put(g, undefined, 0, g.w, a, b, c, true);
  }
  gate(it, sc) {
    const a = it.args, t = it.type, multi = t === 'not' || t === 'buf', outs = multi ? a.slice(0, -1) : [a[0]], ins = multi ? [a.at(-1)] : a.slice(1); if (!ins.length || !outs.length) throw new VErr(`This ${t} gate needs an output and at least one input`, it);
    if (t.includes('if') && ins.length !== 2) throw new VErr(`A ${t} needs three connections`, it, `Write ${t} (output, input, control);`); const fs = ins.map(q => { const z = this.self(q, sc); return () => { const v = z.f(); return bit(v, 0); }; }); const rd = new Set(); ins.forEach(q => this.reads(q, sc, rd));
    const calc = () => { const v = fs.map(q => q()), u = v.map(q => q === 'z' ? 'x' : q); switch (t) { case 'and': case 'nand': { const r = u.includes('0') ? '0' : u.includes('x') ? 'x' : '1'; return t === 'and' ? r : inv(r); } case 'or': case 'nor': { const r = u.includes('1') ? '1' : u.includes('x') ? 'x' : '0'; return t === 'or' ? r : inv(r); } case 'xor': case 'xnor': { const r = u.includes('x') ? 'x' : String(u.filter(q => q === '1').length % 2); return t === 'xor' ? r : inv(r); } case 'buf': return u[0]; case 'not': return inv(u[0]); default: { const on = t.endsWith('1') ? '1' : '0', d = t[0] === 'n' ? inv(u[0]) : u[0]; return u[1] === on ? d : u[1] === 'x' ? 'x' : 'z'; } } };
    const V = { 0: B0, 1: B1, x: BX, z: { a: 0n, b: 1n } }; for (const o of outs) { const lv = this.lval(o, sc, it, 'net'), z3 = t.includes('if') && !it.d && lv.w === 1; let n = null; n = this.node(it, sc, this.resolve(lv), lv.w, () => { const v = calc(); if (z3) { const q = fs[1](), u = fs[0](), dv = t[0] === 'n' ? inv(u) : u, d = n.drv[0]; d.R = (q === 'x' || q === 'z') ? pass(range(dv === 'z' ? 'x' : dv, d.s0, d.s1), 'x') : range(v, d.s0, d.s1); } return V[v]; }, rd); if (z3) n.r[0].sig.sw = true; }
  }

  // ------------------------------------------------------------ statements -> { sync, run }
  widthCheck(lhs, rhs, sc, lw, st) { const n = this.natural(rhs, sc); if (n > lw) this.warn.push({ kind: 'trunc', ...line(st), lw, rw: n, lhs, sc }); }
  natural(e, sc) { // width a person would expect: ignores the invisible 32 bits of plain numbers
    e = this.nz(e, sc); switch (e.k) { case 'num': return e.sized ? e.w : Math.max(1, e.a.toString(2).length); case 'fill': return 1; case 'id': { const g = this.look(e, sc); return g.param ? (g.w === 32 ? Math.max(1, g.a.toString(2).length) : g.w) : (isInt(g.kind) || g.kind === 'time') ? 1 : g.w; } case 'bin': if (['+', '-', '*', '/', '%', '&', '|', '^', '~^'].includes(e.op)) return e.op === '%' ? this.natural(e.r, sc) : Math.max(this.natural(e.l, sc), this.natural(e.r, sc)); if (e.op[0] === '>' && e.op[1] === '>') return 1; if (['<<', '<<<', '**'].includes(e.op)) return this.natural(e.l, sc); return 1; case 'un': return ['+', '-', '~'].includes(e.op) ? this.natural(e.e, sc) : 1; case 'cond': return Math.max(this.natural(e.t, sc), this.natural(e.f, sc)); case 'sys': return ['$signed', '$unsigned'].includes(e.name) ? this.natural(e.args[0], sc) : 1; default: return this.size(e, sc).w; }
  }
  stmt(st, sc) {
    const sim = this, C = q => this.stmt(q, sc);
    switch (st.k) {
      case 'foreach': { const g = this.look(st.e, sc), ds = g.arr ? g.arr.dims || [{ msb: g.arr.left, lsb: g.arr.right }] : [g.pk || g]; let b = st.body; const N = v => ({ k: 'num', w: 32, s: true, a: BigInt.asUintN(32, BigInt(v)), b: 0n, sized: false }), I = n => ({ k: 'id', name: n, ...line(st) }); for (let i = st.vars.length - 1; i >= 0; i--) { if (!st.vars[i]) continue; const d = ds[i]; if (!d) throw new VErr(`"${st.e.name}" has only ${ds.length} index${ds.length > 1 ? 'es' : ''}`, st); const up = d.msb <= d.lsb, v = st.vars[i]; b = { k: 'for', ...line(st), decls: [{ k: 'decl', kind: 'int', signed: true, rng: null, names: [{ name: v, dims: [], init: null }] }], init: [{ k: 'ba', ...line(st), lhs: I(v), rhs: N(d.msb) }], c: { k: 'bin', op: up ? '<=' : '>=', l: I(v), r: N(d.lsb) }, step: [{ k: 'ba', ...line(st), lhs: I(v), rhs: { k: 'bin', op: up ? '+' : '-', l: I(v), r: N(1) } }], body: b }; } return this.stmt(b, sc); }
      case 'vwait': { const ctl = st.list ? this.evctl({ k: 'evs', list: st.list, line: st.line }, sc, null) : null, c = st.c ? this.self(st.c, sc) : null, d = st.d ? this.delay(st.d, sc) : null; if (!ctl && !d) return { sync: false, run: function* () { for (; ;) yield; } }; if (!ctl) return { sync: false, run: function* () { const me = sim.cur, k = d(); if (k === 0) sim.nba.push(() => sim.step(me)); else sim.at(k, () => sim.step(me)); yield; } }; return { sync: false, run: function* () { const me = sim.cur; let over = false; if (d) { const tok = me.tok = (me.tok || 0) + 1; sim.at(d(), () => { if (me.tok === tok && !over) { over = 'time'; sim.step(me); } }); } do { sim.tick(st); const g = ctl(); g.next(); yield; g.return(); } while (!over && c && truth(c.f()) !== 1); over = over || true; me.tok = (me.tok || 0) + 1; } }; }
      case 'assert': { const c = this.self(st.c, sc), t = st.t ? C(st.t) : null, f = st.f ? C(st.f) : this.stmt({ k: 'systask', name: '$error', args: [{ k: 'str', v: 'Assertion failed' }], ...line(st) }, sc); const go = () => { const k = truth(c.f()); sim.asserts ||= { ok: 0, bad: 0 }; if (k === 1) sim.asserts.ok++; else sim.asserts.bad++; return k === 1 ? t : f; }; const sync = (!t || t.sync) && f.sync; return sync ? { sync, run() { go()?.run(); } } : { sync, run: function* () { const q = go(); if (q) q.sync ? q.run() : yield* q.run(); } }; }
      case 'null': return { sync: true, run() { } };
      case 'block': {
        let s2 = sc; const pre = [];
        if (st.name || st.decls.length) { s2 = new Scope(st.name || 'blk' + st.line, sc, sc.mod, this); s2.local = sc.local; if (st.name) sc.kids.set(st.name, s2); for (const d of st.decls) { if (d.k === 'param') { this.param(d, s2); continue; } if (d.enumDef) this.enumDef(d, s2); for (const n of d.names) { const g = this.sig(s2, n, { ...this.shape(d, s2, n), local: !!sc.local }); if (n.init) pre.push(this.stmt({ k: 'ba', ...line(n), file: st.file, lhs: { k: 'id', name: n.name, ...line(n) }, rhs: n.init }, s2)); } } }
        const ss = [...pre, ...st.stmts.map(q => this.stmt(q, s2))], sync = ss.every(q => q.sync), nm = st.name && s2; let run;
        if (sync) run = () => { for (const q of ss) q.run(); }; else run = function* () { for (const q of ss) if (q.sync) q.run(); else yield* q.run(); };
        if (!nm) return { sync, run }; return sync ? { sync, run() { try { run(); } catch (e) { if (!(e instanceof Disable && e.b === nm)) throw e; } } } : { sync, run: function* () { try { yield* run(); } catch (e) { if (!(e instanceof Disable && e.b === nm)) throw e; } } };
      }
      case 'fork': { const ss = st.stmts.map(C); const need = { join: ss.length, join_any: 1, join_none: 0 }[st.join]; return { sync: false, run: function* () { const me = sim.cur; let left = need, waiting = false; for (const q of ss) { const p = { cond: me.cond, it: st, trig: me.trig, name: me.name }; p.gen = (function* () { if (q.sync) q.run(); else yield* q.run(); if (--left <= 0 && waiting) { waiting = false; sim.active.push(() => sim.step(me)); } })(); sim.active.push(() => sim.step(p)); } if (left > 0) { waiting = true; yield; } } }; }
      case 'ba': case 'nba': {
        if (st.rhs.k === 'list' || this.isArr(st.lhs, sc)) { const nb = st.k === 'nba', st0 = st.rhs.k === 'list' && !this.isArr(st.lhs, sc) ? this.structOf(st.lhs, sc) : null; if (st.rhs.k === 'list' && !this.isArr(st.lhs, sc) && !st0) { const lv = this.lval(st.lhs, sc, st, 'proc'); if (st.rhs.items.every(q => !q.key)) return this.stmt({ ...st, rhs: this.bitList(st.rhs, lv.w, sc, this.nz(st.lhs, sc)) }, sc); throw new VErr('A list of values needs a memory or a struct on the left', st); }
          const cz = t => ({ it: st, k: st.k, reads: t, seq: sim.seq, cond: sim.cur.cond, trig: sim.cur.trig, name: sim.cur.name });
          if (st0) { const lv = this.lval(st.lhs, sc, st, 'proc'), f = this.recList(st.rhs, st0, lv.w, sc); return { sync: true, run() { const t = trk = []; const v = f(); trk = null; const c = cz(t), r = sim.resolve(lv), go = () => sim.apply(r, v, c); if (nb) sim.nba.push(go); else go(); } }; }
          const g0 = this.look(st.lhs, sc), g = g0.alias || g0; if (g.konst && !st.init) throw new VErr(`"${st.lhs.name}" is a constant, so it can't be changed`, st); if (!g.writers.includes(st)) g.writers.push(st); const L = this.spread(st.lhs, st.rhs, sc); return { sync: true, run() { const t = trk = []; const vs = L.map(q => q.f()); trk = null; const c = cz(t), go = () => L.forEach((q, i) => sim.put(g, q.el, 0, g.w, vs[i].a, vs[i].b, c, true)); if (nb) sim.nba.push(go); else go(); } }; }
        const lv = this.lval(st.lhs, sc, st, 'proc'), z = this.size(st.rhs, sc), f = this.asg(st.rhs, sc, lv.w, z), d = st.d ? this.delay(st.d, sc) : null, nb = st.k === 'nba'; if (st.vh) this.strict(st, lv, z); else this.widthCheck(st.lhs, st.rhs, sc, lv.w, st); const ctl = st.ev ? this.evctl(st.ev, sc, null) : null;
        const local = lv.t.every(q => q.sig.local);
        const calc = () => { if (local) return [f(), null]; const t = trk = []; const v = f(); trk = null; return [v, { it: st, k: st.k, reads: t, seq: sim.seq, cond: sim.cur.cond, trig: sim.cur.trig, name: sim.cur.name }]; };
        if (local) return { sync: true, run() { const v = f(); sim.apply(sim.resolve(lv), v, null); } };
        if (nb) { if (ctl) throw new VErr('An event inside <= is not supported', st); return { sync: true, run() { const [v, c] = calc(), r = sim.resolve(lv), go = () => sim.apply(r, v, c); if (d) { const k = d(); if (st.vh && k) sim.at(k, go, 'first'); else sim.at(k, go, 'nba'); } else sim.nba.push(go); } }; }
        if (!d && !ctl) return { sync: true, run() { const [v, c] = calc(); sim.apply(sim.resolve(lv), v, c); } };
        return { sync: false, run: function* () { const [v, c] = calc(), r = sim.resolve(lv), me = sim.cur; if (d) { sim.at(d(), () => sim.step(me)); yield; } else yield* ctl(); sim.apply(r, v, c); } };
      }
      case 'if': { const c = this.self(st.c, sc), t = C(st.t), f = st.f ? C(st.f) : null, sync = t.sync && (!f || f.sync); const test = () => { const o = trk = []; const k = truth(c.f()); trk = null; sim.cur.cond = { it: st, k: 'if', took: k === 1, unk: k === 2, reads: o, seq: sim.seq, up: sim.cur.cond }; return k === 1 ? t : f; }; if (sync) return { sync, run() { const u = sim.cur.cond, me = sim.cur; const b = test(); if (b) b.run(); me.cond = u; } }; return { sync, run: function* () { const me = sim.cur, u = me.cond, b = test(); if (b) { if (b.sync) b.run(); else yield* b.run(); } me.cond = u; } }; }
      case 'case': {
        let W = 0, S = true; const all = [st.e, ...st.items.flatMap(i => i.vals || [])]; for (const q of all) { const z = this.size(q, sc); W = Math.max(W, z.w); S &&= z.s; }
        const e = this.comp(st.e, sc, W, S), its = st.items.map(i => ({ i, v: i.vals?.map(q => this.comp(q, sc, W, S)), b: C(i.body) })), sync = its.every(q => q.b.sync), kz = st.kind === 'casez', kx = st.kind === 'casex', def = its.find(q => q.i.def);
        const pickOne = () => { const o = trk = []; const v = e(); let hit = null; for (const q of its) { if (!q.v) continue; for (const g of q.v) { const u = g(); let d = 0n; if (kz) d = ~v.a & v.b | ~u.a & u.b; else if (kx) d = v.b | u.b; if (((v.a ^ u.a | v.b ^ u.b) & ~d) === 0n) { hit = q; break; } } if (hit) break; } trk = null; hit ||= def; sim.cur.cond = { it: st, k: 'case', item: hit?.i, val: v, w: W, reads: o, seq: sim.seq, up: sim.cur.cond, unk: v.b !== 0n && !kx }; return hit?.b; };
        if (sync) return { sync, run() { const me = sim.cur, u = me.cond, b = pickOne(); if (b) b.run(); me.cond = u; } }; return { sync, run: function* () { const me = sim.cur, u = me.cond, b = pickOne(); if (b) { if (b.sync) b.run(); else yield* b.run(); } me.cond = u; } };
      }
      case 'for': { if (st.decls.length) { const n = { ...st, decls: [] }; return this.stmt({ k: 'block', ...line(st), stmts: [n], decls: st.decls, name: null }, sc); } const i = st.init.map(C), c = this.self(st.c, sc), s = st.step.map(C); return this.loop(st, C(st.body), () => i.forEach(q => q.run()), () => truth(c.f()) === 1, () => s.forEach(q => q.run())); }
      case 'while': { const c = this.self(st.c, sc); let first; return this.loop(st, C(st.body), () => { first = st.first; }, () => { if (first) { first = false; return true; } return truth(c.f()) === 1; }, () => { }); }
      case 'repeat': { const n = this.self(st.n, sc), b = C(st.body); if (b.sync) return { sync: true, run() { const v = n.f(); let k = v.b ? 0n : n.s ? sgn(v.a, n.w) : v.a; for (; k > 0n; k--) { sim.tick(st); b.run(); } } }; return { sync: false, run: function* () { const v = n.f(); let k = v.b ? 0n : n.s ? sgn(v.a, n.w) : v.a; for (; k > 0n; k--) { sim.tick(st); yield* b.run(); } } }; }
      case 'forever': { const b = C(st.body); if (b.sync) throw new VErr('This "forever" has no delay, so it would never let time move', st, 'Add a delay, for example: forever #5 clk = ~clk;'); return { sync: false, run: function* () { for (; ;) { sim.tick(st); yield* b.run(); } } }; }
      case 'break': case 'continue': return { sync: true, run() { throw new Jump(st.k); } };
      case 'return': { if (!st.e) return { sync: true, run() { throw new Jump('return'); } }; let q = sc; while (q && !q.syms.has(q.name)) q = q.parent; if (!q) throw new VErr('"return" with a value only works inside a function', st); const a = this.stmt({ k: 'ba', ...line(st), lhs: { k: 'id', name: q.name, ...line(st) }, rhs: st.e }, sc); return { sync: true, run() { a.run(); throw new Jump('return'); } }; }
      case 'delay': { const d = this.delay(st.d, sc) || (() => 0), b = C(st.body); return { sync: false, run: function* () { const me = sim.cur; sim.at(d(), () => sim.step(me)); yield; if (b.sync) b.run(); else yield* b.run(); } }; }
      case 'event': { const w = this.evctl(st.ctl, sc, st.body), b = C(st.body); return { sync: false, run: function* () { yield* w(); if (b.sync) b.run(); else yield* b.run(); } }; }
      case 'wait': { const c = this.self(st.c, sc), rd = [...this.reads(st.c, sc)], b = C(st.body); return { sync: false, run: function* () { const me = sim.cur; while (truth(c.f()) !== 1) { sim.tick(st); let on = true; const fs = rd.map(g => { const h = () => { if (on) { on = false; sim.active.push(() => sim.step(me)); } }; g.watch.push(h); return [g, h]; }); yield; fs.forEach(([g, h]) => { const i = g.watch.indexOf(h); if (i >= 0) g.watch = g.watch.filter(q => q !== h); }); } if (b.sync) b.run(); else yield* b.run(); } }; }
      case 'trigger': { const g = this.look(st.e, sc); return { sync: true, run() { for (const q of [...g.watch]) q(g, true); } }; }
      case 'disable': { let q = sc, t = null; for (; q; q = q.parent) { if (q.name === st.name) { t = q; break; } } if (!t) throw new VErr(`There is no block called "${st.name}" around this line`, st); return { sync: true, run() { throw new Disable(t); } }; }
      case 'systask': return this.systask(st, sc);
      case 'taskcall': {
        let isF = false; for (let q = sc; q; q = q.parent) if (q.fns?.get(st.name)) { isF = q.fns.get(st.name).def.k === 'func'; break; }
        const f = this.fn(st.name, sc, isF ? 'func' : 'task', st, st.args); if (st.args.length !== f.ports.length) throw new VErr(`"${st.name}" needs ${f.ports.length} value${f.ports.length === 1 ? '' : 's'}, but got ${st.args.length}`, st);
        const ins = [], outs = []; f.ports.forEach((q, i) => { if (q.dir === 'ref') return; if (q.dir !== 'output') { const z = this.size(st.args[i], sc); ins.push([q.sig, this.asg(st.args[i], sc, q.sig.w, z)]); } if (q.dir !== 'input') outs.push([q.sig, this.lval(st.args[i], sc, st, 'proc')]); });
        this.fnBody(f); const pre = () => { const vs = ins.map(([, e]) => e()); ins.forEach(([g], i) => this.put(g, undefined, 0, g.w, vs[i].a, vs[i].b, null, true)); }, post = () => outs.forEach(([g, lv]) => this.apply(this.resolve(lv), ext(g, g.w, lv.w, g.s), { it: st, k: 'ba', reads: [], seq: this.seq, cond: this.cur.cond, trig: this.cur.trig }));
        const body = f.body; if (body.sync && f.real.sync) return { sync: true, run() { pre(); try { body.run(); } catch (e) { if (!(e instanceof Jump && e.kind === 'return')) throw e; } post(); } }; return { sync: false, run: function* () { pre(); try { yield* f.real.run(); } catch (e) { if (!(e instanceof Jump && e.kind === 'return')) throw e; } post(); } };
      }
    }
    throw new VErr('This statement is not supported yet', st);
  }
  loop(st, b, init, test, step) {
    const sim = this; const J = e => { if (e instanceof Jump && e.kind === 'continue') return false; if (e instanceof Jump && e.kind === 'break') return true; throw e; };
    if (b.sync) return { sync: true, run() { init(); while (test()) { sim.tick(st); try { b.run(); } catch (e) { if (J(e)) break; } step(); } } };
    return { sync: false, run: function* () { init(); while (test()) { sim.tick(st); try { yield* b.run(); } catch (e) { if (J(e)) break; } step(); } } };
  }
  stReads(st, sc, out, w, inFn) { // everything a statement reads: what @(*) listens to
    if (!st) return; const R = e => this.reads(e, sc, out), S = q => this.stReads(q, sc, out, w, inFn); const lhs = e => { if (e.k === 'cat') return e.parts.forEach(lhs); if (e.k === 'index') { R(e.idx); if (e.base.k !== 'id') lhs(e.base); } if (e.k === 'irange') R(e.start); const g = this.rootSig(e, sc); if (g) w.add(g); };
    switch (st.k) { case 'block': case 'fork': { let q = sc; if (st.name) q = sc.kids.get(st.name) || sc; if (st.decls.length || (st.name && !sc.kids.get(st.name))) { q = new Scope(st.name || 'tmp', sc, sc.mod, this); for (const d of st.decls) if (d.names) for (const n of d.names) this.sig(q, n, { ...this.shape(d, sc, n), local: true }); else this.param(d, q); } st.stmts.forEach(x => this.stReads(x, q, out, w, inFn)); break; } case 'ba': case 'nba': R(st.rhs); lhs(st.lhs); break; case 'if': R(st.c); S(st.t); S(st.f); break; case 'case': R(st.e); st.items.forEach(i => { i.vals?.forEach(R); S(i.body); }); break; case 'for': { let q = sc; if (st.decls.length) { q = new Scope('tmp', sc, sc.mod, this); for (const n of st.decls[0].names) this.sig(q, n, { ...this.shape(st.decls[0], sc, n), local: true }); } [...st.init, st.body, ...st.step].forEach(x => this.stReads(x, q, out, w, inFn)); this.reads(st.c, q, out); break; } case 'while': case 'wait': R(st.c); S(st.body); break; case 'repeat': R(st.n); S(st.body); break; case 'foreach': { const q = new Scope('tmp', sc, sc.mod, this); for (const v of st.vars) if (v) this.sig(q, { name: v }, { kind: 'int', w: 32, s: true, local: true }); this.stReads(st.body, q, out, w, inFn); break; } case 'assert': R(st.c); S(st.t); S(st.f); break; case 'vwait': if (st.c) R(st.c); break; case 'delay': case 'event': case 'forever': S(st.body); break; case 'systask': case 'taskcall': st.args.forEach(a => a && a.k !== 'str' && R(a.k === 'img' ? a.e : a)); break; }
  }
  evctl(ctl, sc, body) {
    const sim = this; let list; if (ctl.k === 'star') { const o = new Set(), w = new Set(); if (body) this.stReads(body, sc, o, w); ctl.reads = [...o].filter(g => !g.local); list = ctl.reads.map(g => ({ edge: null, g, e: null })); } else list = ctl.list.map(q => ({ edge: q.edge, e: q.e, g: null, vh: q.vh }));
    const W = { on: null }, its = [];
    for (const q of list) {
      let f, rs, ev = false; if (q.g) { rs = [q.g]; f = q.g.arr ? null : () => q.g; } else { if (q.e.k === 'id' && this.look(q.e, sc).kind === 'event') { ev = true; rs = [this.look(q.e, sc)]; } else { if (q.edge === null && q.e.k === 'bin' && q.e.op === '||') this.warn.push({ kind: 'oror', ...line(q.e) }); f = this.self(q.e, sc).f; rs = [...this.reads(q.e, sc)]; } }
      const it = { last: null, f, q }; its.push(it); for (const g of rs) { g.clocked ||= !!q.edge; g.watch.push(() => { if (!W.on) return; if (it.f) { const v = it.f(), l = it.last; it.last = { a: v.a, b: v.b }; if (v.a === l.a && v.b === l.b) return; if (q.edge) { const p = lv1(l), n = lv1(v); const up = q.vh ? n === 1 && (q.vh === 2 ? p !== 1 : p === 0) : (p === 0 && n !== 0) || (p === 2 && n === 1), dn = q.vh ? n === 0 && (q.vh === 2 ? p !== 0 : p === 1) : (p === 1 && n !== 1) || (p === 2 && n === 0); if (!(q.edge === 'posedge' ? up : dn)) return; } } const me = W.on; W.on = null; me.trig = { sig: g, edge: q.edge, seq: sim.seq, t: sim.now, line: ctl.line }; sim.active.push(() => sim.step(me)); }); }
    }
    return function* () { for (const it of its) if (it.f) { const v = it.f(); it.last = { a: v.a, b: v.b }; } W.on = sim.cur; try { yield; } finally { W.on = null; } };
  }
  proc(it, sc) {
    const b = this.stmt(it.body, sc), sim = this, p = { cond: null, trig: null, it, sc, always: it.k === 'always' };
    if (it.k === 'final') { if (!b.sync) throw new VErr('"final" can\'t contain delays or waits', it); (this.finals ||= []).push({ p, b }); return; }
    if (it.k === 'initial') p.gen = (function* () { if (b.sync) b.run(); else yield* b.run(); })();
    else if (it.type === 'always_comb' || it.type === 'always_latch') { if (!b.sync) throw new VErr(`${it.type} can't contain delays or waits`, it); const w = this.evctl(it.star = { k: 'star', line: it.line }, sc, it.body); p.gen = (function* () { for (; ;) { sim.tick(it); b.run(); yield* w(); } })(); }
    else if (it.type === 'vproc') { const w = it.list ? this.evctl({ k: 'evs', list: it.list, line: it.line }, sc, null) : null; if (!w && b.sync) throw new VErr('This process never waits, so it would run forever', it, 'Give it a sensitivity list, such as process(clk), or a wait statement.'); if (w && !b.sync) throw new VErr('A process with a sensitivity list can\'t contain "wait"', it, 'Remove the list after "process", or remove the wait.'); p.gen = (function* () { for (; ;) { sim.tick(it); if (b.sync) b.run(); else yield* b.run(); if (w) yield* w(); } })(); }
    else if (it.first) { const f0 = this.stmt(it.first, sc); p.gen = (function* () { f0.run(); for (; ;) { sim.tick(it); yield* b.run(); } })(); }
    else { if (b.sync) throw new VErr('This always block has no @(...) or delay, so it would run forever', it, 'Use always @(*) for combinational logic, or always @(posedge clk) for flip-flops.'); if (it.type === 'always_ff' && it.body.k !== 'event') throw new VErr('always_ff needs @(posedge clk)', it); p.gen = (function* () { for (; ;) { sim.tick(it); yield* b.run(); } })(); }
    this.procs.push(p); (sc.procs ||= []).push(p);
  }
  // assert property (@(posedge clk) disable iff (rst) a ##1 b |-> ##[1:3] c)
  sva(it, sc) {
    const sim = this, V = e => { const P = {}; const go = (q, d) => { if (!q || typeof q !== 'object') return q; if (q.k === 'sys' && ['$past', '$rose', '$fell', '$stable'].includes(q.name)) return { ...q, hist: true }; return q; }; void go; void P; const h = []; const mk = q => { if (!q || typeof q !== 'object' || q.k === 'num') return q; if (q.k === 'sys' && ['$past', '$rose', '$fell', '$stable'].includes(q.name)) { const x = this.self(q.args[0], sc), n = q.name === '$past' && q.args[1] ? this.constI(q.args[1], sc) : 1, one = q.name !== '$past' && q.name !== '$stable', g = { name: q.name, full: '', w: q.name === '$past' ? x.w : 1, s: false, a: 0n, b: q.name === '$past' ? mask(x.w) : 0n, local: true, kind: 'bit', watch: [] }; g.a = g.b; h.push({ x, n, old: [], g, one, nm: q.name }); return { k: 'sig', sig: g }; } const o = { ...q }; for (const k of ['e', 'l', 'r', 'c', 't', 'f', 'base', 'idx']) if (o[k]) o[k] = mk(o[k]); for (const k of ['parts', 'args']) if (o[k]) o[k] = o[k].map(mk); return o; }; const f = this.self(mk(e), sc); return () => { for (const u of h) { const v = u.x.f(), p = u.old[u.n - 1]; u.old.unshift({ a: v.a, b: v.b }); u.old.length = Math.min(u.old.length, u.n); const lb = z => z && !(z.b & 1n) ? Number(z.a & 1n) : null; if (u.nm === '$past') { u.g.a = p ? p.a : mask(u.g.w); u.g.b = p ? p.b : mask(u.g.w); } else if (u.nm === '$stable') u.g.a = p && p.a === v.a && p.b === v.b ? 1n : 0n; else u.g.a = u.nm === '$rose' ? (lb(v) === 1 && lb(p) !== 1 ? 1n : 0n) : lb(v) === 0 && lb(p) !== 0 ? 1n : 0n; if (u.nm !== '$past') u.g.b = 0n; } return truth(f.f()) === 1; }; };
    const seq = q => q.map(x => ({ lo: x.lo ? this.constI(x.lo, sc) : 0, hi: x.hi === '$' ? Infinity : x.hi ? this.constI(x.hi, sc) : x.lo ? this.constI(x.lo, sc) : 0, v: V(x.e), rep: x.rep ? this.constI(x.rep, sc) : 1 })).flatMap(x => [x, ...Array(x.rep - 1).fill({ lo: 1, hi: 1, v: x.v, same: true })]);
    const A = it.a ? seq(it.a) : null, B = seq(it.b), dis = it.dis ? this.self(it.dis, sc) : null, P = [...new Set([...(A || []), ...B].map(x => x.v))], act = it.t ? this.stmt(it.t, sc) : null, bad = it.f ? this.stmt(it.f, sc) : null; const rec = { name: it.name || `line ${it.line}`, it, ok: 0, bad: 0, cover: it.cover }; (this.svas ||= []).push(rec); let n = 0, th = [];
    // a thread stands before item i and may match it from clock "from" to clock "to"
    const run = t => { const val = new Map(P.map(p => [p, p()])); if (dis && truth(dis.f()) === 1) { th = []; n++; return; } th.push({ s: A || B, i: 0, from: n + (A || B)[0].lo, to: n + (A || B)[0].hi, ante: !!A, t }); let next = []; const fail = q => { if (it.cover) return; rec.bad++; if (bad) bad.run(); else sim.print(`ASSERTION FAILED: ${rec.name}${q.t !== t ? `, started at ${q.t / sc.root().mult}` : ''}`, it.line, false, it.file, 'error'); }, pass = () => { rec.ok++; act?.run(); }; const done = new Set();
      while (th.length) { const q = th.shift(); if (q.id && done.has(q.id)) continue; if (n < q.from) { next.push(q); continue; } const hit = val.get(q.s[q.i].v); if (!hit || q.ante && n < q.to) { if (n < q.to) next.push({ ...q, from: n + 1 }); else if (!hit && !q.ante) { fail(q); continue; } } if (!hit) continue; const j = q.i + 1; if (j < q.s.length) { const z = { ...q, i: j, from: n + q.s[j].lo, to: n + q.s[j].hi }; (z.from === n ? th : next).push(z); if (!q.ante) { const k = next.findIndex(w => w !== z && w.i === q.i && w.s === q.s && w.t === q.t && !w.ante); if (k >= 0) next.splice(k, 1); } } else if (q.ante) { const o = it.op === '|=>' ? 1 : 0; const z = { s: B, i: 0, from: n + o + B[0].lo, to: n + o + B[0].hi, ante: false, t }; (z.from === n ? th : next).push(z); } else pass(); } th = next; n++; };
    const w = this.evctl(it.ctl, sc, null), p = { cond: null, trig: null, it, sc, always: true }; p.gen = (function* () { for (; ;) { yield* w(); run(sim.now); } })(); this.procs.push(p);
  }
  initv(s, n, sc) { s.initial = true; if (s.konst && !s.arr) { const z = this.size(n.init, sc), v = this.asg(n.init, sc, s.w, z)(); s.a = v.a; s.b = v.b; return; } this.inits.push([s, n, sc]); }

  // ------------------------------------------------------------ $display and friends
  format(args, sc, nl) {
    const ps = []; const val = (e, how, wd, st) => { const z = this.self(e, sc); return () => { const v = z.f(); switch (how) { case 'b': { let s = toBin(v, z.w); if (wd === 0) s = v.b ? s.replace(/^(.)\1+(?=.)/, '$1') && s.replace(/^0+(?=.)/, '') : s.replace(/^0+(?=.)/, ''); return s.padStart(wd || 0); } case 'h': case 'x': { let s = toHex(v, z.w); if (wd === 0) s = s.replace(/^0+(?=.)/, ''); return s.padStart(wd || 0); } case 'o': { let s = octal(v, z.w); if (wd === 0) s = s.replace(/^0+(?=.)/, ''); return s.padStart(wd || 0); } case 'v': { const q = this.nz(e, sc), g0 = q.k === 'id' ? this.look(q, sc) : q.k === 'index' && q.base.k === 'id' ? this.look(q.base, sc) : null; if (!g0 || g0.param) return strength(range(bit(v, 0))); const g = g0.alias || g0, i = q.k === 'id' ? 0 : off(g, Number(this.self(q.idx, sc).f().a)); return strength(g.drv.length || g.sw || isVar(g.kind) ? this.bitR(g, i) : /supply/.test(g.kind) ? this.bitR(g, i) : g.pull !== undefined ? [g.pull ? 5 : -5, g.pull ? 5 : -5] : range(bit(g, i))); } case 'c': return String.fromCharCode(Number(v.a & 255n)); case 's': { let s = '', a = v.a; for (let i = 0; i < Math.ceil(z.w / 8); i++) { const c = Number(a & 255n); s = (c ? String.fromCharCode(c) : ' ') + s; a >>= 8n; } if (wd === 0) return s.trimStart(); return wd ? s.trimStart().padStart(wd) : s; } case 't': return (v.b ? 'x' : (v.a * BigInt(sc.root().mult)).toString()).padStart(wd ?? 20); default: { const s = toDec(v, z.w, z.s); return s.padStart(wd ?? decw(z.w, z.s)); } } }; };
    for (let i = 0; i < args.length; i++) {
      const e = args[i]; if (!e) { ps.push(() => ' '); continue; }
      if (e.k === 'img') { const z = this.self(e.e, sc), T = e.ty, en = () => e.typ?.enumDef?.map(q => q.name) || e.typ?.enumNames?.map(q => q.name); ps.push(() => { const v = z.f(), g = T === 'enum' && !e.typ ? this.nz(e.e, sc) : null; if (g) { const y = g.fl || this.rootSig(g, sc), q = y?.enums; return q?.find(x => x[1] === v.a)?.[0] ?? ''; } switch (T) { case 'enum': return v.b ? 'x' : en()[Number(v.a)] ?? '?'; case 'bool': return v.a && !v.b ? 'true' : 'false'; case 'bit': return `'${bit(v, 0).toUpperCase()}'`; case 'bit0': return bit(v, 0).toUpperCase(); case 'bin': return toBin(v, z.w).toUpperCase(); case 'hex': return toHex(v, z.w).toUpperCase(); case 'text': { let t = '', a = v.a; for (let i = 0; i < z.w / 8; i++) { t = String.fromCharCode(Number(a & 255n)) + t; a >>= 8n; } return t; } case 'time': return `${Number(sgn(v.a, z.w)) / 1000} ns`; default: return toDec(v, z.w, z.s); } }); continue; }
      if (e.k === 'call' && /\.name$/.test(e.name)) { continue; }
      if (e.k !== 'str') { ps.push(val(e, st0(nl), undefined)); continue; }
      if (e.v.includes('%') === false) { ps.push(() => e.v); continue; } const re = /%(-?)(\d*)(?:\.\d+)?([a-zA-Z%])/g; let l = 0, m; while ((m = re.exec(e.v))) { const lit = e.v.slice(l, m.index); if (lit) ps.push(() => lit); l = re.lastIndex; const c = m[3].toLowerCase(); if (c === '%') { ps.push(() => '%'); continue; } if (c === 'm') { ps.push(() => sc.full); continue; } if (!'bdhxoctsuefgv'.includes(c)) throw new VErr(`%${m[3]} is not a known format`, e, 'Use %b, %d, %h, %0d, %t, %s or %c.'); if (c === 'l') continue; const a = args[++i]; if (!a) throw new VErr(`The text has more % signs than values`, e); if (a.k === 'img') { const f1 = this.format([a], sc, 'd'); ps.push(f1); continue; } let wd = m[2] === '' ? undefined : +m[2]; const f0 = val(a, c === 'u' ? 'd' : c, wd), zp = m[2].length > 1 && m[2][0] === '0'; const f = zp ? () => { const s = f0().trimStart(); return (s[0] === '-' ? '-' + s.slice(1).padStart(wd - 1, '0') : s.padStart(wd, '0')); } : f0; ps.push(m[1] ? () => f().trimStart().padEnd(wd || 0) : f); } const lit = e.v.slice(l); if (lit) ps.push(() => lit);
    }
    return () => ps.map(q => q()).join('');
  }
  systask(st, sc) {
    const sim = this, n = st.name, D = /^\$(display|write|strobe|monitor|error|warning|info|fatal)([bho]?)$/.exec(n);
    if (D) { let a = st.args; if (D[1] === 'fatal' && a[0]?.k === 'num') a = a.slice(1); const f = this.format(a, sc, D[2] || 'd'); const say = () => sim.print((['error', 'warning', 'info', 'fatal'].includes(D[1]) ? D[1].toUpperCase() + ': ' : '') + f(), st.line, D[1] === 'write', st.file, D[1]); if (D[1] === 'strobe') return { sync: true, run() { sim.strobes.push(say); } }; if (D[1] === 'monitor') { return { sync: true, run() { sim.monitor = { f, last: null, line: st.line, file: st.file, args: st.args.filter(q => q && q.k !== 'str' && !(q.k === 'sys' && q.name === '$time')).map(q => sim.self(q, sc)), key: null }; } }; } return { sync: true, run() { say(); if (D[1] === 'fatal') sim.stop('finish'); } }; }
    if (n === '$report') { const f = this.format(st.args, sc, 'd'), lv = st.level || 'note'; return { sync: true, run() { sim.print((lv === 'note' ? '' : lv.toUpperCase() + ': ') + f(), st.line, false, st.file, lv === 'note' ? 'info' : lv); if (lv === 'failure') { sim.stop('finish', st.quiet ? '' : `Stopped by a failure on line ${st.line}.`); throw new Finish(); } } }; }
    switch (n) {
      case '$finish': case '$stop': return { sync: true, run() { sim.stop(n === '$stop' ? 'stop' : 'finish'); throw new Finish(); } };
      case '$dumpfile': case '$dumpvars': case '$dumpon': case '$dumpoff': case '$dumpall': case '$timeformat': case '$dumpflush': case '$monitoron': case '$monitoroff': return { sync: true, run() { } };
      case '$readmemh': case '$readmemb': throw new VErr(`${n} can't be used here, as the browser has no files`, st, 'Fill the memory in an initial block instead.');
      case '$random': return { sync: true, run() { rnd(sim.seed); } };
    }
    throw new VErr(`${n} is not supported here`, st);
  }
  print(s, ln, part, file, lvl) { const o = this.out; if (o.length && o.at(-1).open) { o.at(-1).text += s; o.at(-1).open = part; } else { if (o.length > 5000) { this.stop('limit', 'More than 5000 lines were printed, so the run stopped.'); throw new Finish(); } o.push({ t: this.now, text: s, line: ln, open: part, file, lvl }); } }

  // ------------------------------------------------------------ scheduler
  tick(it) { if (++this.steps > (this.opt.maxSteps || 3e6)) { const s = new VErr(this.steps - this.mark > 1e5 && this.markT === this.now ? 'Time is stuck here: the circuit keeps changing without time moving' : 'The run was too long, so it stopped here', it, this.markT === this.now ? 'Look for a loop with no delay, or a wire that feeds back into itself.' : 'Add $finish; to the testbench, or use fewer clock cycles.'); throw s; } }
  at(d, f, q = 'active') { if (d === 0) { (q === 'nba' ? this.nba : this.inactive).push(f); return; } const t = this.now + d; let e = this.future.get(t); if (!e) { this.future.set(t, e = { first: [], active: [], nba: [] }); this.times.push(t); heapUp(this.times); } e[q].push(f); }
  step(p) { this.cur = p; if (p.dead) return; try { if (p.gen.next().done) p.dead = true; } catch (e) { if (e instanceof Finish) return; if (e instanceof Disable) { p.dead = true; return; } if (e instanceof RangeError) throw new VErr('This keeps calling itself and never stops', p.it); throw e; } finally { trk = null; } }
  stop(k, msg) { if (!this.done) { this.done = { why: k, msg, t: this.now }; for (const { p, b } of this.finals || []) { this.cur = p; try { b.run(); } catch (e) { if (!(e instanceof Finish)) throw e; } } } }
  start() {
    this.begun = true; for (const [s, n, sc] of this.inits) { if (s.arr || n.init.k === 'list') { const o = { it: { k: 'init', ...line(n), file: s.file }, k: 'init', reads: [], seq: 0, cond: null }; if (s.arr) this.spread({ k: 'id', name: n.name, ...line(n) }, n.init, sc).forEach(q => { const v = q.f(); this.put(s, q.el, 0, s.w, v.a, v.b, o, true); }); else { const v = s.st ? this.recList(n.init, s.st, s.w, sc)() : (e => this.asg(e, sc, s.w, this.size(e, sc))())(this.bitList(n.init, s.w, sc, { k: 'id', name: n.name })); this.put(s, undefined, 0, s.w, v.a, v.b, o, true); } continue; } const z = this.size(n.init, sc), v = this.asg(n.init, sc, s.w, z)(); s.initial = true; if (!isVar(s.kind)) continue; if (n.init.vh) this.strict({ ...line(n), lhs: n, file: s.file }, { w: s.w, t: [{ sig: s }] }, z); this.put(s, undefined, 0, s.w, v.a, v.b, { it: { k: 'init', ...line(n), file: s.file }, k: 'init', reads: [], seq: 0, cond: null }, true); }
    this.delta++; // always blocks reach their @ before initial blocks change anything
    const go = p => this.active.push(() => this.step(p)); for (const g of new Set(this.sigs.map(q => q.alias || q))) if (g.sw && !g.arr || g.kind.startsWith('trireg')) this.settle(g, { it: { k: 'init', line: g.line, pos: g.pos, end: g.end, file: g.file }, k: 'init', reads: [], seq: 0, cond: null }); this.procs.filter(q => q.always).forEach(go); for (const n of this.conts) { n.q = true; this.active.push(n.run); } this.procs.filter(q => !q.always).forEach(go); this.region();
  }
  region() {
    this.mark = this.steps; this.markT = this.now;
    while (this.active.length || this.inactive.length || this.nba.length) {
      if (!this.active.length) { if (this.inactive.length) { this.active = this.inactive; this.inactive = []; } else { this.active = this.nba; this.nba = []; this.delta++; } }
      const q = this.active; for (let i = 0; i < q.length; i++) { if (++this.steps - this.mark > 4e5) this.tick0(); q[i](); if (this.done) { this.active = []; return; } if (i > 5000) { q.splice(0, i + 1); i = -1; } } this.active = [];
    }
    try { for (const f of this.strobes.splice(0)) f(); if (this.monitor) { const m = this.monitor, k = m.args.map(q => { const v = q.f(); return v.a + ',' + v.b; }).join(); if (k !== m.key) { m.key = k; this.print(m.f(), m.line, false, m.file); } } } catch (e) { if (!(e instanceof Finish)) throw e; }
  }
  tick0() { const g = this.sigs.map(s => s.alias || s).sort((a, b) => (b.log.at(-1)?.seq || 0) - (a.log.at(-1)?.seq || 0))[0]; throw new VErr(`"${g?.name}" keeps changing without time moving`, g?.log.at(-1)?.c?.it, 'The circuit feeds back into itself with nothing to slow it down. A flip-flop (posedge clk) usually fixes this.'); }
  run(until = Infinity) {
    const t0 = Date.now(), lim = this.opt.ms || 5000; if (!this.begun) this.start();
    while (!this.done && this.times.length && this.times[0] <= until) { const t = heapPop(this.times), e = this.future.get(t); this.future.delete(t); this.now = t; this.active = e.first.length ? [...e.first, ...e.active] : e.active; this.nba = e.nba; this.delta++; this.region(); if (Date.now() - t0 > lim) { this.stop('limit', `The run was stopped after ${Math.round(lim / 1000)} seconds. Add $finish; or use fewer clock cycles.`); } }
    if (!this.done && until !== Infinity) this.now = until; if (!this.done && !this.times.length && until === Infinity) this.stop('quiet'); return this;
  }
  // ------------------------------------------------------------ used by the board
  poke(name, a, b = 0n) { const g = this.top.syms.get(name); this.put(g, undefined, 0, g.w, a & mask(g.w), b, { k: 'board', it: null, reads: [], seq: this.seq, cond: null }, true); this.region(); }
}

function heapUp(h) { let i = h.length - 1; while (i) { const p = i - 1 >> 1; if (h[p] <= h[i]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } }
function heapPop(h) { const r = h[0], l = h.pop(); if (h.length) { h[0] = l; let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= h.length) break; if (c + 1 < h.length && h[c + 1] < h[c]) c++; if (h[i] <= h[c]) break; [h[i], h[c]] = [h[c], h[i]]; i = c; } } return r; }
export const off = (g, i) => g.msb >= g.lsb ? i - g.lsb : g.lsb - i;
function pick(v, w, k, W) { if (k >= 0 && k + W <= w) { const q = BigInt(k), m = mask(W); return { a: v.a >> q & m, b: v.b >> q & m }; } let a = 0n, b = 0n; for (let i = W - 1; i >= 0; i--) { a <<= 1n; b <<= 1n; const j = k + i; if (j < 0 || j >= w) { a |= 1n; b |= 1n; } else { a |= v.a >> BigInt(j) & 1n; b |= v.b >> BigInt(j) & 1n; } } return { a, b }; }
function firstRet(st) { if (!st) return null; if (st.k === 'return') return st.e; for (const k of ['body', 't', 'f']) { const r = st[k] && firstRet(st[k]); if (r) return r; } for (const q of [...(st.stmts || []), ...(st.items || []).map(i => i.body)]) { const r = firstRet(q); if (r) return r; } return null; }
function parity(a) { let p = 0; while (a) { a &= a - 1n; p ^= 1; } return p; }
const inv = c => c === '0' ? '1' : c === '1' ? '0' : 'x';
const lv1 = v => v.b & 1n ? 2 : Number(v.a & 1n);
const st0 = n => n || 'd';
const decw = (w, s) => { const n = s ? (1n << BigInt(w - 1)) : mask(w); return n.toString().length + (s ? 1 : 0); };
function octal(v, w) { const n = Math.ceil(w / 3); let s = ''; for (let i = n - 1; i >= 0; i--) { const k = Math.min(3, w - i * 3), m = mask(k), h = BigInt(i * 3), a = v.a >> h & m, b = v.b >> h & m; s += b === 0n ? a.toString(8) : b === m && a === m ? 'x' : b === m && !a ? 'z' : a & b ? 'X' : 'Z'; } return s; }
export function dist(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 0; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); return d[a.length][b.length]; }
// the $random generator given in the Verilog standard, so results match other simulators
const f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer);
function rnd(s) { let x = s.v | 0; if (x === 0) x = 259341593; x = Math.imul(69069, x) + 1 | 0; s.v = x; u32[0] = (x >>> 9) | 0x3f800000; let c = f32[0]; c += c * 0.00000011920928955078125; const a = -2147483648, b = 2147483647; let r = (b - a) * (c - 1) + a; r = (r + 2147483648) / 4294967295 * 4294967296 - 2147483648; return r >= 0 ? Math.trunc(r) : Math.trunc(r - 1); }

export function lastBefore(g, seq, el) { g = g.alias || g; const l = g.log; let lo = 0, hi = l.length - 1, r = -1; while (lo <= hi) { const m = lo + hi >> 1; if (l[m].seq <= seq) { r = m; lo = m + 1; } else hi = m - 1; } while (r >= 0 && el != null && l[r].el !== el) r--; return r < 0 ? null : l[r]; }
export function valueAt(g, seq, el) { const e = lastBefore(g, seq, el); if (e) return { a: e.a, b: e.b }; const q = g.alias || g; if (q.arr) return q.two ? B0 : X(q.w); if (q.kind === 'supply1') return { a: mask(q.w), b: 0n }; if (q.kind === 'supply0' || TWO.includes(q.kind)) return { a: 0n, b: 0n }; return isVar(q.kind) ? X(q.w) : { a: q.x0 || 0n, b: mask(q.w) }; }
export function seqAt(g, t) { g = g.alias || g; const l = g.log; let r = 0; for (let i = l.length - 1; i >= 0; i--) if (l[i].t <= t) { r = l[i].seq; break; } for (let i = g.tries.length - 1; i >= 0; i--) if (g.tries[i].t <= t) { r = Math.max(r, g.tries[i].seq); break; } return r; }
export { isVar };
