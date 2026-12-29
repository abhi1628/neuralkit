// Verilog source text -> syntax tree. Covers the Verilog-2005 used in lab work plus common SystemVerilog
// (logic, always_ff/comb/latch, enum, ++, +=, '0). Anything else gives a plain-language error with a line number.

export class VErr extends Error {
  constructor(msg, at, hint) { super(msg); this.line = at?.line ?? 1; this.pos = at?.pos ?? 0; this.end = at?.end ?? this.pos + 1; this.file = at?.file; this.hint = hint || ''; }
}

const KW = new Set(`module endmodule input output inout wire tri tri0 tri1 supply0 supply1 wand wor reg logic bit byte int integer time real realtime
genvar parameter localparam assign always always_ff always_comb always_latch initial begin end if else case casez casex endcase default for while do repeat forever
wait fork join join_any join_none posedge negedge or and nand nor xor xnor not buf bufif0 bufif1 notif0 notif1 pullup pulldown function endfunction task endtask automatic signed unsigned
generate endgenerate defparam disable event typedef enum struct union unique priority return void specify class interface package import program primitive deassign force release break continue
small medium large strong0 strong1 pull0 pull1 weak0 weak1 highz0 highz1 scalared vectored table endtable endspecify endprimitive specparam cmos nmos pmos rcmos rnmos rpmos tran tranif0 tranif1 rtran rtranif0 rtranif1 triand trior trireg ifnone config endconfig cell design instance liblist library use incdir include edge noshowcancelled showcancelled uwire final var assert assume cover property sequence endproperty endsequence clocking endclocking modport virtual static extends super this new null inside dist rand randc constraint solve with matches tagged foreach first_match throughout within intersect expect wait_order alias bind export extern local protected pure ref shortint longint shortreal string chandle packed const type covergroup endgroup coverpoint bins cross iff context before unique0 checker strong weak until implies let global restrict accept_on`.split(/\s+/));
const OPS = ['<<<=', '>>>=', '|->', '|=>', '##', '[*', '===', '!==', '==?', '!=?', '<<<', '>>>', '<<=', '>>=', '->>', '&&&', '**', '<=', '>=', '==', '!=', '&&', '||', '<<', '>>', '~&', '~|', '~^', '^~', '->', '+:', '-:', '++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '::', '.*'];
const UNSUPPORTED = { class: 'Classes', string: 'Text variables', covergroup: 'Cover groups', virtual: 'Virtual interfaces', rand: 'Random class members', extern: '"extern"', bind: '"bind"', program: 'Program blocks', primitive: 'User-defined primitives', specify: 'Specify blocks', real: 'Real numbers', realtime: 'Real numbers', force: '"force"', release: '"release"', deassign: '"deassign"', defparam: '"defparam"' };

export function parseNumber(text, at) {
  const m = /^(\d[\d_]*)?\s*'\s*([sS]?)([bBoOdDhH])\s*([0-9a-fA-FxXzZ?_]+)$/.exec(text);
  if (!m) { const v = BigInt(text.replace(/_/g, '')); return { w: v >= 1n << 31n ? v.toString(2).length + 1 : 32, s: true, a: v, b: 0n, sized: false }; }
  const base = m[3].toLowerCase(), digits = m[4].replace(/_/g, '').toLowerCase();
  const sized = m[1] !== undefined; let w = sized ? Number(m[1].replace(/_/g, '')) : 32;
  if (w < 1 || w > 65536) throw new VErr(`A number can't be ${w} bits wide`, at);
  let a = 0n, b = 0n, n = 0, fill = '';
  if (base === 'd') {
    if (/^[xz?]$/.test(digits)) { fill = digits; b = (1n << BigInt(w)) - 1n; a = digits === 'x' ? b : 0n; }
    else { if (/[^0-9]/.test(digits)) throw new VErr(`"${digits}" isn't a decimal number`, at, "Use 'h for hex or 'b for binary."); a = BigInt(digits); }
  } else {
    const k = base === 'b' ? 1 : base === 'o' ? 3 : 4, ones = (1n << BigInt(k)) - 1n;
    for (const c of digits) {
      a <<= BigInt(k); b <<= BigInt(k); n += k;
      if (c === 'x') { a |= ones; b |= ones; } else if (c === 'z' || c === '?') b |= ones;
      else { const d = parseInt(c, 16); if (d >= 1 << k) throw new VErr(`The digit ${c} can't be used in a ${k === 1 ? 'binary' : 'octal'} number`, at); a |= BigInt(d); }
    }
    if (/[xz?]/.test(digits[0])) fill = digits[0];
    if (fill && n < w) { const ext = ((1n << BigInt(w - n)) - 1n) << BigInt(n); b |= ext; if (fill === 'x') a |= ext; }
  }
  if (!sized && !fill) w = Math.max(32, a.toString(2).length);
  const mask = (1n << BigInt(w)) - 1n;
  return { w, s: !!m[2], a: a & mask, b: b & mask, sized, fill, cut: (a & ~mask) !== 0n };
}

export function tokenize(src, file) {
  const out = [], macros = new Map(), conds = []; let i = 0, line = 1, ts = null;
  const err = (m, p, h) => { throw new VErr(m, { line, pos: p, end: p + 1, file }, h); };
  const live = () => conds.every(c => c.on);
  const push = (t, v, p, extra) => { if (live()) out.push({ t, v, line, pos: p, end: i, file, ts, ...extra }); };
  function lexRun(stop) {
    while (i < stop) {
      const c = src[i], p = i;
      if (c === '\n') { line++; i++; continue; }
      if (c === ' ' || c === '\t' || c === '\r' || c === '\u00a0') { i++; continue; }
      if (c === '/' && src[i + 1] === '/') { while (i < stop && src[i] !== '\n') i++; continue; }
      if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); if (e < 0) err('This comment is never closed', p, 'Add */ at the end of the comment.'); for (; i < e + 2; i++) if (src[i] === '\n') line++; continue; }
      if (c === '(' && src[i + 1] === '*' && !/^\(\*\s*\)/.test(src.slice(i, i + 20))) { const e = src.indexOf('*)', i + 2); if (e > 0) { for (; i < e + 2; i++) if (src[i] === '\n') line++; continue; } }
      if (c === '`') { directive(p, stop); continue; }
      if (c === '"') { let s = ''; i++; while (src[i] !== '"') { if (i >= stop || src[i] === '\n') err('This text is never closed', p, 'Add a closing " on the same line.'); if (src[i] === '\\') { const n = src[++i]; if (/[0-7]/.test(n)) { let o = n; while (o.length < 3 && /[0-7]/.test(src[i + 1])) o += src[++i]; s += String.fromCharCode(parseInt(o, 8)); } else s += { n: '\n', t: '\t' }[n] ?? n; i++; } else s += src[i++]; } i++; push('str', s, p); continue; }
      let m;
      const rest = /[\w$'\\]/.test(c) ? src.slice(i, Math.min(stop, i + 400)) : '';
      if (/[\d']/.test(c) && (m = /^(?:\d[\d_]*)?\s*'\s*[sS]?[bBoOdDhH]\s*[0-9a-fA-FxXzZ?_]+/.exec(rest))) { i += m[0].length; const at = { line, pos: p, end: i, file }; push('num', m[0], p, live() ? { num: parseNumber(m[0], at) } : {}); continue; }
      if (c === "'" && (m = /^'([01xXzZ])(?!\w)/.exec(rest))) { i += 2; push('fill', m[1].toLowerCase(), p); continue; }
      if (/\d/.test(c)) { m = /^\d[\d_]*(\.\d+)?([eE][-+]?\d+)?/.exec(rest); i += m[0].length; if (m[1] || m[2]) push('real', parseFloat(m[0].replace(/_/g, '')), p); else push('num', m[0], p, { num: parseNumber(m[0], { line, pos: p, end: i, file }) }); m = /^(ns|ps|us|ms|fs|s)\b/.exec(src.slice(i, i + 3)); if (m) { i += m[0].length; if (live()) out[out.length - 1].unit = m[0]; } continue; }
      if (/[A-Za-z_]/.test(c)) { m = /^[A-Za-z_][\w$]*/.exec(rest); i += m[0].length; push(KW.has(m[0]) ? 'kw' : 'id', m[0], p); continue; }
      if (c === '$') { m = /^\$[\w$]*/.exec(rest); i += m[0].length; push('sys', m[0], p); continue; }
      if (c === '\\') { m = /^\\\S+/.exec(rest); i += m[0].length; push('id', m[0].slice(1), p); continue; }
      const op = OPS.find(o => src.startsWith(o, i));
      if (op) { i += op.length; push('op', op, p); continue; }
      if ('()[]{};:,.#@=+-*/%&|^~!<>?'.includes(c)) { i++; push('op', c, p); continue; }
      if ('“”‘’'.includes(c)) err(`${c} is a curly quote`, p, 'Pasted from a document? Replace it with a plain " or \'.');
      if (c === "'" && (src[i + 1] === '(' || src[i + 1] === '{')) { i += 2; push('op', src.slice(p, i), p); continue; }
      if (c === "'") err("A ' must be followed by a base, such as 4'b1010 or 8'hFF", p);
      err(`The character ${JSON.stringify(c)} can't be used here`, p);
    }
  }
  function restOfLine(stop) { let s = ''; while (i < stop && src[i] !== '\n') { if (src[i] === '\\' && /^\\\r?\n/.test(src.slice(i, i + 3))) { i += src[i + 1] === '\r' ? 3 : 2; line++; s += ' '; continue; } if (src[i] === '/' && src[i + 1] === '/') { while (i < stop && src[i] !== '\n') i++; break; } s += src[i++]; } return s.trim(); }
  function directive(p, stop) {
    const m = /^`([A-Za-z_]\w*)/.exec(src.slice(i, i + 200)); if (!m) err('A ` must be followed by a name', p); i += m[0].length; const n = m[1];
    if (n === 'ifdef' || n === 'ifndef') { const x = /^\s*(\w+)/.exec(src.slice(i, i + 200)); i += x[0].length; const on = macros.has(x[1]) === (n === 'ifdef'); conds.push({ on, seen: on }); return; }
    if (n === 'elsif') { const x = /^\s*(\w+)/.exec(src.slice(i, i + 200)); i += x[0].length; const k = conds.at(-1); if (!k) err('`elsif without `ifdef', p); k.on = !k.seen && macros.has(x[1]); k.seen ||= k.on; return; }
    if (n === 'else') { const k = conds.at(-1); if (!k) err('`else without `ifdef', p); k.on = !k.seen; k.seen = true; return; }
    if (n === 'endif') { if (!conds.pop()) err('`endif without `ifdef', p); return; }
    if (!live()) { return; }
    if (n === 'define') { const d = /^\s*([A-Za-z_]\w*)(\(([^)]*)\))?/.exec(src.slice(i, i + 500)); if (!d) err('`define needs a name', p); i += d[0].length; macros.set(d[1], { args: d[2] ? d[3].split(',').map(s => s.trim()) : null, body: restOfLine(stop) }); return; }
    if (n === 'undef') { macros.delete(restOfLine(stop)); return; }
    if (n === 'timescale') { const l = restOfLine(stop), x = /^(1|10|100)\s*(s|ms|us|ns|ps|fs)\s*\/\s*(1|10|100)\s*(s|ms|us|ns|ps|fs)/.exec(l); if (!x) err('`timescale should look like `timescale 1ns/1ps', p); const e = (k, u) => Math.log10(+k) + { s: 0, ms: -3, us: -6, ns: -9, ps: -12, fs: -15 }[u]; ts = { unit: Math.round(e(x[1], x[2])), prec: Math.round(e(x[3], x[4])) }; if (ts.prec > ts.unit) err('The second part of `timescale must not be bigger than the first', p); return; }
    if (['default_nettype', 'resetall', 'celldefine', 'endcelldefine', 'line', 'pragma'].includes(n)) { const r = restOfLine(stop); if (n === 'default_nettype') noImplicit.v = r === 'none'; return; }
    if (n === 'include') { err('`include can\'t be used here, as there is only one design file', p, 'Paste the other file\'s modules into the Design tab.'); }
    const mac = macros.get(n); if (!mac) err(`The macro \`${n} is not defined`, p, `Add \`define ${n} ... above this line.`);
    let body = mac.body;
    if (mac.args) { const o = /^\s*\(/.exec(src.slice(i, i + 50)); if (!o) err(`\`${n} needs its arguments in brackets`, p); i += o[0].length; let d = 0, cur = ''; const args = []; for (; ; i++) { const ch = src[i]; if (ch === undefined) err('Missing )', p); if (ch === '\n') line++; if (ch === ')' && !d) { i++; break; } if (ch === ',' && !d) { args.push(cur); cur = ''; continue; } if ('([{'.includes(ch)) d++; if (')]}'.includes(ch)) d--; cur += ch; } args.push(cur); mac.args.forEach((a, k) => { body = body.replace(new RegExp('\\b' + a + '\\b', 'g'), () => (args[k] ?? '').trim()); }); }
    if (++depth.v > 50) err(`The macro \`${n} refers to itself`, p);
    const sub = tokenizeMacro(body); depth.v--; for (const t of sub) if (live()) out.push({ ...t, line, pos: p, end: i, file, ts });
  }
  const depth = { v: 0 }, noImplicit = { v: false };
  function tokenizeMacro(body) { const save = [src, i, line], n = out.length; src = body; i = 0; lexRun(body.length); const got = out.splice(n); [src, i, line] = save; return got; }
  lexRun(src.length);
  if (conds.length) err('`ifdef is never closed', src.length - 1, 'Add `endif.');
  out.push({ t: 'eof', v: 'the end of the file', line, pos: Math.max(0, src.length - 1), end: src.length, file, ts });
  out.noImplicit = noImplicit.v;
  return out;
}

const BIN = [['||'], ['&&'], ['|'], ['^', '~^', '^~'], ['&'], ['==', '!=', '===', '!=='], ['<', '<=', '>', '>='], ['<<', '>>', '<<<', '>>>'], ['+', '-'], ['*', '/', '%'], ['**']];
const PREC = new Map(BIN.flatMap((ops, i) => ops.map(o => [o, i])));
const TYPES = new Set(['wire', 'tri', 'tri0', 'tri1', 'trireg', 'supply0', 'supply1', 'wand', 'wor', 'reg', 'logic', 'bit', 'byte', 'int', 'integer', 'time', 'event', 'enum', 'shortint', 'longint', 'struct', 'union']);
const GATES = new Set(['and', 'nand', 'or', 'nor', 'xor', 'xnor', 'not', 'buf', 'bufif0', 'bufif1', 'notif0', 'notif1', 'nmos', 'pmos', 'cmos', 'rnmos', 'rpmos', 'rcmos', 'tran', 'tranif0', 'tranif1', 'rtran', 'rtranif0', 'rtranif1']);
const LEVELS = { highz: 0, small: 1, medium: 2, weak: 3, large: 4, pull: 5, strong: 6, supply: 7 }, STR = /^(supply|strong|pull|weak|highz)([01])$/;

export function parse(src, file = 'design', lib = {}) {
  const T = tokenize(src, file); let p = 0; const types = lib.types ||= new Map(), ifaces = lib.ifaces ||= new Set(), packs = lib.packs ||= new Map(), mods = []; for (let i = 0; i < T.length - 1; i++) if (T[i].t === 'kw' && T[i].v === 'interface' && T[i + 1].t === 'id') ifaces.add(T[i + 1].v);
  const tk = () => T[Math.min(p, T.length - 1)], nx = () => T[p + 1] || T[T.length - 1];
  const is = v => { if (p >= T.length) p = T.length - 1; return T[p].v === v && T[p].t !== 'str' && T[p].t !== 'eof'; };
  const show = t => t.t === 'eof' ? t.v : t.t === 'str' ? 'text' : `"${t.v}"`;
  const fail = (m, h, t = tk()) => { throw new VErr(m, t, h); };
  const eat = v => is(v) ? T[p++] : null;
  const need = (v, h) => {
    if (is(v)) return T[p++];
    const prev = T[p - 1] || tk();
    if (v === ';') throw new VErr(`Missing ; at the end of line ${prev.line}`, prev, tk().t === 'eof' ? '' : `Found ${show(tk())} instead.`);
    fail(`Expected "${v}" but found ${show(tk())}`, h);
  };
  const ident = what => { const t = tk(); if (t.t === 'id') { p++; return t; } if (t.t === 'kw') fail(`"${t.v}" is a reserved word in Verilog or SystemVerilog, so it can't be used as ${what}`, 'Pick another name.'); fail(`Expected ${what} but found ${show(t)}`); };
  const mk = (k, t, o) => ({ k, line: t.line, pos: t.pos, end: T[p - 1].end, file, ...o });

  // ---- expressions
  function expr() {
    const s = tk(), c = bin(0);
    if (eat('?')) { const t = expr(); need(':', 'A ? needs a : between its two results.'); const f = expr(); return mk('cond', s, { c, t, f }); }
    return c;
  }
  function bin(min) {
    const s = tk(); let l = unary();
    for (; ;) {
      if (is('inside') && min <= 6) { p++; need('{'); let e = null; do { const v = tk(); let c; if (eat('[')) { const lo = is('$') ? (p++, null) : expr(); need(':'); const hi = is('$') ? (p++, null) : expr(); need(']'); const A = lo && mk('bin', s, { op: '>=', l, r: lo }), Z = hi && mk('bin', s, { op: '<=', l, r: hi }); c = A && Z ? mk('bin', s, { op: '&&', l: A, r: Z }) : A || Z; } else c = mk('bin', v, { op: '==', l, r: expr() }); e = e ? mk('bin', s, { op: '||', l: e, r: c }) : c; } while (eat(',')); need('}'); l = e; continue; }
      const o = tk(); const q = o.t === 'op' ? PREC.get(o.v) : undefined; if (q === undefined || q < min) return l;
      p++; const r = bin(q + 1); l = mk('bin', s, { op: o.v === '^~' ? '~^' : o.v, l, r });
    }
  }
  function unary() {
    const s = tk();
    if (s.t === 'op' && ['+', '-', '!', '~', '&', '|', '^', '~&', '~|', '~^', '^~'].includes(s.v)) { p++; const e = unary(); return mk('un', s, { op: s.v === '^~' ? '~^' : s.v, e }); }
    return primary();
  }
  function selects(e, s) {
    while (is('[')) {
      p++; const a = expr();
      if (eat(':')) { const b = expr(); need(']'); e = mk('range', s, { base: e, hi: a, lo: b }); }
      else if (is('+:') || is('-:')) { const d = T[p++].v[0]; const w = expr(); need(']'); e = mk('irange', s, { base: e, start: a, width: w, dir: d }); }
      else { need(']'); e = mk('index', s, { base: e, idx: a }); }
    }
    return e;
  }
  function name() {
    let s = ident('a name'); if (is('::')) { if (!packs.has(s.v)) fail(`There is no package called "${s.v}"`, '', s); p++; const n = ident('a name'); if (!packs.get(s.v).has(n.v)) fail(`The package "${s.v}" has nothing called "${n.v}"`, '', n); s = n; } const path = [{ n: s.v, idx: null }];
    while (is('.') || (is('[') && hierIndex())) {
      if (is('[')) { p++; path.at(-1).idx = expr(); need(']'); }
      need('.'); path.push({ n: ident('a name').v, idx: null });
    }
    return path.length === 1 ? mk('id', s, { name: s.v }) : mk('id', s, { name: path.at(-1).n, path });
  }
  function hierIndex() { let d = 0, q = p; for (; q < T.length; q++) { if (T[q].v === '[') d++; else if (T[q].v === ']' && !--d) return T[q + 1]?.v === '.' && T[q + 2]?.t === 'id'; else if (T[q].v === ';') return false; } return false; }
  function args() { const a = []; if (eat('(')) { if (!is(')')) do { a.push(is(',') || is(')') ? null : expr()); } while (eat(',')); need(')'); } return a; }
  function primary() {
    const s = tk();
    if (s.t === 'num' && nx().v === "'(") { p += 2; const e = expr(); need(')'); return mk('conv', s, { e, w: { k: 'num', ...s.num, text: s.v } }); }
    if (s.t === 'num') { p++; return mk('num', s, { ...s.num, text: s.v }); }
    if (is("'{")) return pattern();
    if (s.t === 'kw' && nx().v === "'(" && (TYPES.has(s.v) || ['signed', 'unsigned', 'void'].includes(s.v))) { p += 2; const e = expr(); need(')'); if (s.v === 'void') return e; if (s.v === 'signed' || s.v === 'unsigned') return mk('sys', s, { name: '$' + s.v, args: [e] }); const z = { byte: [8, 1], shortint: [16, 1], int: [32, 1], integer: [32, 1], longint: [64, 1], logic: [1, 0], bit: [1, 0], reg: [1, 0] }[s.v]; if (!z) fail(`"${s.v}" can't be used for a cast`); return mk('conv', s, { e, w: num(z[0]), s: !!z[1] }); }
    if (s.t === 'id' && types.has(s.v) && nx().v === "'(") { p += 2; const e = expr(); need(')'); return mk('conv', s, { e, typ: types.get(s.v), s: !!types.get(s.v).signed }); }
    if (s.t === 'fill') { p++; return mk('fill', s, { v: s.v }); }
    if (s.t === 'real') fail('Real numbers can only be used in delays here');
    if (s.t === 'str') { p++; return mk('str', s, { v: s.v }); }
    if (s.t === 'sys') { p++; const a = args(); return mk('sys', s, { name: s.v, args: a }); }
    if (eat('(')) { const e = expr(); need(')', 'A bracket is not closed.'); return selects({ ...e, pos: s.pos, end: T[p - 1].end, paren: true }, s); }
    if (eat('{')) {
      const f = expr();
      if (is('{')) { p++; const parts = [expr()]; while (eat(',')) parts.push(expr()); need('}'); need('}'); return selects(mk('rep', s, { n: f, e: parts.length === 1 ? parts[0] : mk('cat', s, { parts }) }), s); }
      const parts = [f]; while (eat(',')) parts.push(expr()); need('}'); return selects(mk('cat', s, { parts }), s);
    }
    if (s.t === 'id') { const n = name(); if (n.path && is('(')) { const m = n.path.at(-1).n; if (m !== 'name') fail(`.${m}() can't be used here yet`, 'Only .name() of an enum works.'); need('('); need(')'); const q = n.path.slice(0, -1); return mk('img', s, { ty: 'enum', e: q.length > 1 ? { ...n, name: q.at(-1).n, path: q } : mk('id', s, { name: q[0].n }) }); } if (is('(') && !n.path) return mk('call', s, { args: args(), name: n.name }); return selects(n, s); }
    if (s.t === 'kw' && (s.v === 'signed' || s.v === 'unsigned')) fail(`Use $${s.v}(...) here`);
    if (s.t === 'kw' && UNSUPPORTED[s.v]) fail(`${UNSUPPORTED[s.v]} can't be used here yet`);
    fail(`Expected a value but found ${show(s)}`, s.v === ')' || s.v === ';' ? 'Something is missing before it.' : '');
  }
  function pattern() { const s = need("'{"), items = []; let others = null; do { const c = tk(); if (eat('default')) { need(':'); others = is("'{") ? pattern() : expr(); continue; } if (c.t === 'id' && nx().v === ':') { p += 2; items.push({ key: c.v, e: is("'{") ? pattern() : expr() }); continue; } const e = is("'{") ? pattern() : expr(); if (eat(':')) items.push({ idx: e, e: is("'{") ? pattern() : expr() }); else items.push({ e }); } while (eat(',')); need('}'); return mk('list', s, { items, others }); }
  function lvalue() { const s = tk(); if (eat('{')) { const parts = [lvalue()]; while (eat(',')) parts.push(lvalue()); need('}'); return mk('cat', s, { parts }); } if (s.t !== 'id') fail(`Expected a signal name but found ${show(s)}`); return selects(name(), s); }

  // ---- timing
  function strengths() { // (strong1, weak0) in front of an output
    if (!is('(') || !STR.test(T[p + 1]?.v || '')) return {}; p++; const o = {}; do { const m = STR.exec(T[p++].v || ''); if (!m) fail('Two strengths belong here, one for 0 and one for 1', 'For example (strong0, weak1).'); o['s' + m[2]] = LEVELS[m[1]]; } while (eat(',')); need(')'); return o;
  }
  function delayVal() { const s = tk(); if (s.t === 'real') { p++; return { k: 'real', v: s.v, unit: s.unit, line: s.line }; } if (s.t === 'num') { p++; return mk('num', s, { ...s.num, text: s.v, unit: s.unit }); } if (eat('(')) { let e; if (tk().t === 'real') e = delayVal(); else e = expr(); while (eat(':') || eat(',')) expr(); need(')'); return e; } if (s.t === 'id') return name(); if (s.t === 'sys') return primary(); fail(`Expected a delay after # but found ${show(s)}`); }
  function evctl() {
    const s = need('@'); if (eat('*')) return mk('star', s, {});
    if (is('(') && nx().v === '*' ) { p += 2; need(')'); return mk('star', s, {}); }
    if (is('(*)')) { p++; return mk('star', s, {}); }
    if (!is('(')) { const e = name(); return mk('evs', s, { list: [{ edge: null, e }] }); }
    need('('); const list = [];
    do { const edge = eat('posedge') ? 'posedge' : eat('negedge') ? 'negedge' : null; list.push({ edge, e: expr() }); } while (eat('or') || eat(',')); need(')');
    return mk('evs', s, { list });
  }

  // ---- statements
  function stmt() {
    const s = tk();
    if (eat(';')) return mk('null', s, {});
    if (s.t === 'kw') switch (s.v) {
      case 'begin': case 'fork': {
        p++; const o = { stmts: [], decls: [], name: null }; if (eat(':')) o.name = ident('a block name').v;
        const close = s.v === 'begin' ? ['end'] : ['join', 'join_any', 'join_none'];
        while (!close.some(is)) {
          if (tk().t === 'eof' || ['endmodule', 'always', 'initial', 'endcase', 'endfunction', 'endtask', 'endgenerate'].some(is)) fail(`This "${s.v}" is never closed`, `Add "${close[0]}" for the "${s.v}" on line ${s.line}.`, s);
          if ((is('automatic') || is('static')) && nx().t !== 'op') p++; if (isType() && !(tk().t === 'id' && nx().t !== 'id' && nx().v !== '[')) o.decls.push(...decl()); else if (is('localparam') || is('parameter')) o.decls.push(...params()); else o.stmts.push(stmt());
        }
        const j = T[p++].v; if (eat(':')) ident('a block name');
        return mk(s.v === 'begin' ? 'block' : 'fork', s, { ...o, join: j });
      }
      case 'unique': case 'unique0': case 'priority': p++; return stmt();
      case 'foreach': { p++; need('('); const e = ident('the name of an array'); need('['); const vars = []; do { vars.push(tk().t === 'id' ? T[p++].v : null); } while (eat(',')); need(']'); need(')'); const h = mk('foreach', s, { e: mk('id', e, { name: e.v }), vars }); h.body = stmt(); return h; }
      case 'assert': case 'assume': case 'cover': return assertion(true);
      case 'automatic': case 'static': fail('Put this declaration at the top of the block');
      case 'void': { p++; need("'("); const e = expr(); need(')'); need(';'); if (e.k !== 'call') fail("void' needs a function call", '', s); return mk('taskcall', s, { name: e.name, args: e.args }); }
      case 'if': { p++; need('(', 'Put the condition in brackets.'); const c = expr(); if (is('=')) fail('A condition needs ==, not =', 'Use == to compare two values.'); need(')'); const h = { ...mk('x', s, {}) }; const t = stmt(); let f = null; if (eat('else')) f = stmt(); return { ...h, k: 'if', c, t, f }; }
      case 'case': case 'casez': case 'casex': {
        p++; need('('); const e = expr(); need(')'); const h = mk('case', s, { kind: s.v, e, items: [] });
        while (!is('endcase')) {
          if (tk().t === 'eof' || is('endmodule') || is('end')) fail('This case is never closed', `Add "endcase" for the case on line ${s.line}.`, s);
          const it = tk(); if (eat('default')) { eat(':'); h.items.push({ def: true, line: it.line, body: stmt() }); continue; }
          const vals = [expr()]; while (eat(',')) vals.push(expr()); need(':', 'Each case choice needs a : after its value.'); h.items.push({ vals, line: it.line, body: stmt() });
        }
        p++; return h;
      }
      case 'for': {
        p++; need('('); const dl = []; let init;
        if (isType()) { const t = decl(true); dl.push(...t); init = t[0].names.map(n => mk('ba', s, { lhs: mk('id', s, { name: n.name }), rhs: n.init })); need(';'); init.forEach((_, i) => { t[0].names[i].init = null; }); }
        else { init = [assignOnly()]; while (eat(',')) init.push(assignOnly()); need(';'); }
        const c = expr(); need(';'); const step = [assignOnly()]; while (eat(',')) step.push(assignOnly()); need(')'); const h = mk('for', s, { init, c, step, decls: dl }); h.body = stmt(); return h;
      }
      case 'while': { p++; need('('); const c = expr(); need(')'); const h = mk('while', s, { c }); h.body = stmt(); return h; }
      case 'do': { p++; const b = stmt(); need('while'); need('('); const c = expr(); need(')'); need(';'); return mk('while', s, { c, body: b, first: true }); }
      case 'repeat': { p++; need('('); const n = expr(); need(')'); const h = mk('repeat', s, { n }); h.body = stmt(); return h; }
      case 'forever': { p++; const h = mk('forever', s, {}); h.body = stmt(); return h; }
      case 'wait': { p++; need('('); const c = expr(); need(')'); const h = mk('wait', s, { c }); h.body = stmt(); return h; }
      case 'disable': { p++; if (eat('fork')) fail('"disable fork" can\'t be used here yet', '', s); const n = ident('a block name').v; need(';'); return mk('disable', s, { name: n }); }
      case 'break': case 'continue': p++; need(';'); return mk(s.v, s, {});
      case 'return': { p++; const e = is(';') ? null : expr(); need(';'); return mk('return', s, { e }); }
      case 'assign': fail('"assign" inside an always or initial block is not supported here', 'Remove the word "assign". Inside always, just write q = ...; or q <= ...;');
      case 'else': fail('This "else" has no "if"', 'If the "if" part has more than one line, wrap it in begin ... end.');
      case 'always': case 'initial': fail(`"${s.v}" can't start inside another block`, 'An "end" is probably missing above this line.');
      default: if (UNSUPPORTED[s.v]) fail(`${UNSUPPORTED[s.v]} can't be used here yet`); if (['endmodule', 'end', 'endcase'].includes(s.v)) fail(`Expected a statement but found "${s.v}"`, 'A block above is probably closed too early, or a statement is missing.'); if (TYPES.has(s.v)) fail(`Declare "${s.v}" signals outside this block`, 'Move the declaration above the always or initial block.'); fail(`"${s.v}" can't be used here`);
    }
    if (eat('#')) { const d = delayVal(); const h = mk('delay', s, { d }); h.body = stmt(); return h; }
    if (is('@')) { const ctl = evctl(); const h = mk('event', s, { ctl }); h.body = stmt(); return h; }
    if (eat('->')) { const e = name(); need(';'); return mk('trigger', s, { e }); }
    if (s.t === 'sys') { p++; const a = args(); const h = mk('systask', s, { name: s.v, args: a }); need(';'); return h; }
    if (s.t === 'id' && (nx().v === ';' || (nx().v === '(' ))) { p++; const a = args(); const h = mk('taskcall', s, { name: s.v, args: a }); need(';'); return h; }
    const h = assignOnly(true); need(';'); return h;
  }
  function assignOnly(nbOk) {
    const s = tk();
    if (is('++') || is('--')) { const o = T[p++].v[0]; const l = lvalue(); return mk('ba', s, { lhs: l, rhs: incr(l, o, s) }); }
    const lhs = lvalue(), o = tk();
    if (is('++') || is('--')) { p++; return mk('ba', s, { lhs, rhs: incr(lhs, o.v[0], s) }); }
    if (o.t === 'op' && /^(\+|-|\*|\/|%|&|\||\^|<<|>>|<<<|>>>)=$/.test(o.v)) { p++; const r = expr(); return mk('ba', s, { lhs, rhs: mk('bin', s, { op: o.v.slice(0, -1), l: lhs, r }) }); }
    if (!is('=') && !(nbOk && is('<='))) fail(`Expected = or <= after the name but found ${show(o)}`, o.t === 'id' ? 'Is an operator or a ; missing?' : '');
    p++; let d = null, ev = null, rep = null; if (eat('#')) d = delayVal(); else if (is('@')) ev = evctl(); else if (is('repeat')) fail('"repeat" inside an assignment is not supported here');
    const rhs = expr(); return mk(o.v === '=' ? 'ba' : 'nba', s, { lhs, rhs, d, ev });
  }
  const incr = (l, o, s) => mk('bin', s, { op: o, l, r: { k: 'num', w: 32, s: true, a: 1n, b: 0n, sized: false, text: '1', line: s.line, pos: s.pos, end: s.end } });

  // ---- assertions. inside: in a block, where only the immediate form is allowed
  function assertion(inside, label) {
    const s = T[p++], cover = s.v === 'cover'; if (!is('property')) { need('('); const c = expr(); need(')'); let t = null, f = null; if (!is('else') && !eat(';')) t = stmt(); if (eat('else')) f = stmt(); return mk('assert', s, { c, t, f, name: label }); }
    if (inside) fail('Write "assert property" outside always and initial blocks', '', s); p++; need('('); let o; if (tk().t === 'id' && props.has(tk().v)) { o = props.get(T[p++].v); if (eat('(')) need(')'); } else o = prop(); need(')'); let t = null, f = null; if (!is('else') && !eat(';')) t = stmt(); if (eat('else')) f = stmt(); return mk('sva', s, { ...o, t, f, cover, name: label });
  }
  const props = new Map(), seqs = new Map();
  function prop() { let ctl = null, dis = null, a = null, op = null; if (is('@')) ctl = evctl(); else fail('A property needs a clock first', 'For example @(posedge clk).'); if (eat('disable')) { need('iff'); need('('); dis = expr(); need(')'); } let b = sequ(); if (is('|->') || is('|=>')) { op = T[p++].v; a = b; b = sequ(); } return { ctl, dis, a, op, b }; }
  function sequ() { const l = []; let lo = null, hi = null; if (is('##')) [lo, hi] = gapd(); for (; ;) { if (tk().t === 'id' && seqs.has(tk().v)) { const q = seqs.get(T[p++].v); l.push(...q.map((x, i) => i ? x : { ...x, lo: lo || x.lo, hi: lo ? hi : x.hi })); } else if (is('(') && nestedSeq()) { p++; const q = sequ(); need(')'); l.push(...q.map((x, i) => i ? x : { ...x, lo: lo || x.lo, hi: lo ? hi : x.hi })); } else { const e = expr(); let rep = null; if (eat('[*')) { rep = expr(); need(']'); } l.push({ lo, hi, e, rep }); } if (!is('##')) return l; [lo, hi] = gapd(); } }
  function nestedSeq() { let d = 0; for (let q = p; q < T.length; q++) { if (T[q].v === '(') d++; else if (T[q].v === ')') { if (!--d) return false; } else if (T[q].v === '##' && d) return true; } return false; }
  function gapd() { need('##'); if (eat('[')) { const lo = expr(); need(':'); const hi = is('$') || tk().v === '$' ? (p++, '$') : expr(); need(']'); return [lo, hi]; } const n = primary(); return [n, n]; }

  // ---- declarations
  const isType = () => (tk().t === 'kw' && TYPES.has(tk().v)) || (tk().t === 'id' && types.has(tk().v));
  function range() { if (!is('[')) return null; const s = T[p++]; const hi = expr(); if (!is(':')) { need(']'); return { hi: mk('bin', s, { op: '-', l: hi, r: { k: 'num', w: 32, s: true, a: 1n, b: 0n } }), lo: { k: 'num', w: 32, s: true, a: 0n, b: 0n }, size: true }; } p++; const lo = expr(); need(']'); return { hi, lo }; }
  function typeSpec() {
    const s = tk(); let kind = null, signed = null, rng = null, enm = null;
    if (s.t === 'id' && types.has(s.v)) { p++; const t = types.get(s.v), pk = is('[') && !t.pk ? range() : t.pk; return { ...t, pk, enumDef: null, typed: true, ty: s.v, orig: t.orig || t }; }
    if (is('struct') || is('union')) { const union = s.v === 'union'; p++; eat('packed'); eat('tagged'); if (eat('signed')) signed = true; else eat('unsigned'); need('{'); const struct = []; while (!is('}')) { if (tk().t === 'eof') fail(`This ${s.v} is never closed`, 'Add }', s); if (!isType()) fail(`Expected a type but found ${show(tk())}`); const t = typeSpec(); do { const n = ident('a field name'); if (struct.some(q => q.name === n.v)) fail(`The field "${n.v}" is there twice`, '', n); const dims = []; while (is('[')) dims.push(range()); struct.push({ name: n.v, t, dims, line: n.line, pos: n.pos, end: n.end, file }); } while (eat(',')); need(';'); } p++; const pk = is('[') ? range() : null; return { kind: 'logic', signed, rng: null, struct, union, pk }; }
    if (s.t === 'kw' && TYPES.has(s.v)) { kind = s.v; p++; if (kind === 'enum') { const base = isType() ? typeSpec() : { kind: 'int' }; if (is('[')) base.rng = range(); need('{'); enm = []; do { const n = ident('a state name'); enm.push({ name: n.v, line: n.line, val: eat('=') ? expr() : null }); } while (eat(',')); need('}'); return { kind: 'logic', signed: base.signed, rng: base.rng || (base.kind === 'int' ? { hi: num(31), lo: num(0) } : null), enumDef: enm, enumNames: enm }; } if (['wire', 'tri'].includes(kind) && (is('logic') || is('reg'))) p++; if (kind === 'trireg' && eat('(')) { const z = T[p++]; if (!['small', 'medium', 'large'].includes(z.v)) fail('The size of the charge is small, medium or large', '', z); need(')'); if (z.v !== 'medium') kind = 'trireg-' + z.v; } }
    if (eat('signed')) signed = true; else if (eat('unsigned')) signed = false; rng = range(); let pk = null; if (is('[')) { const s2 = tk(); if (kind === 'reg' || kind === 'wire' || !kind) fail('A signal can\'t have two sizes in front of its name', 'For a memory, write the second size after the name: reg [7:0] mem [0:15];', s2); pk = rng; rng = range(); if (is('[')) fail('More than two sizes in front of a name are not supported', '', tk()); }
    return { kind, signed, rng, pk };
  }
  const num = v => ({ k: 'num', w: 32, s: true, a: BigInt(v), b: 0n, sized: false, text: String(v), line: 1 });
  function names(first, noSemi) { const l = []; do { const n = first || ident('a name'); first = null; const dims = []; while (is('[')) dims.push(range()); const o = { name: n.v, line: n.line, pos: n.pos, end: n.end, dims, init: null }; if (eat('=')) o.init = expr(); l.push(o); if (noSemi && (nx().t !== 'id' || !is(','))) break; } while (eat(',')); return l; }
  function decl(noSemi) {
    const s = tk(), t = typeSpec(); let d = null;
    if (eat('#')) d = delayVal();
    const n = names(null, noSemi); if (!noSemi) need(';'); return [mk('decl', s, { ...t, names: n, delay: d })];
  }
  function params(inHead) {
    const s = T[p++], local = s.v === 'localparam', out = []; let t = {};
    if (isType() || is('signed') || is('[')) t = typeSpec();
    do { if (inHead && (is('parameter') || is('localparam'))) { p++; if (isType() || is('signed') || is('[')) t = typeSpec(); } const n = ident('a parameter name'); need('=', 'A parameter needs a value.'); out.push(mk('param', n, { name: n.v, local, val: expr(), rng: t.rng, signed: t.signed, kind: t.kind })); } while (eat(','));
    if (!inHead) need(';'); return out;
  }
  function func(kind) {
    const s = T[p++]; const auto = !!eat('automatic'); const f = mk(kind, s, { auto, ports: [], decls: [], body: null });
    if (kind === 'func') { if (eat('void')) f.void = true; else if (isType() || is('signed') || is('[')) f.ret = typeSpec(); else f.ret = { kind: 'reg', rng: null }; }
    f.name = ident('a name').v; let last = { dir: 'input', t: { kind: 'reg', rng: null } };
    if (eat('(')) { if (!is(')')) do { const at = tk(); if (is('input') || is('output') || is('inout')) last = { dir: T[p++].v, t: { kind: 'reg', rng: null } }; if (isType() || is('signed') || is('[')) last = { dir: last.dir, t: typeSpec() }; const n = ident('an argument name'); f.ports.push(mk('port', at, { dir: last.dir, ...last.t, names: [{ name: n.v, dims: [], line: n.line, pos: n.pos, end: n.end }] })); } while (eat(',')); need(')'); }
    need(';'); const stop = kind === 'func' ? 'endfunction' : 'endtask';
    while (is('input') || is('output') || is('inout') || isType() || is('localparam')) { if (is('localparam')) { f.decls.push(...params()); continue; } const at = tk(); if (is('input') || is('output') || is('inout')) { const dir = T[p++].v; const t = isType() || is('signed') || is('[') ? typeSpec() : { kind: 'reg', rng: null }; f.ports.push(mk('port', at, { dir, ...t, names: names() })); need(';'); } else f.decls.push(...decl()); }
    const st = []; while (!is(stop)) { if (tk().t === 'eof' || is('endmodule')) fail(`This ${kind === 'func' ? 'function' : 'task'} is never closed`, `Add "${stop}".`, s); st.push(stmt()); } p++; if (eat(':')) ident('a name'); f.body = mk('block', s, { stmts: st, decls: [], name: null }); return f;
  }

  // ---- module items
  function item(m) {
    const s = tk();
    if (eat(';')) return [];
    if (s.t === 'kw') switch (s.v) {
      case 'input': case 'output': case 'inout': { p++; const t = isType() || is('signed') || is('[') ? typeSpec() : { kind: null, rng: null, signed: null }; const n = names(); need(';'); return [mk('portdecl', s, { dir: s.v, ...t, names: n })]; }
      case 'parameter': case 'localparam': return params();
      case 'assign': { p++; const str = strengths(); let d = null; if (eat('#')) d = delayVal(); const o = []; do { const q = tk(), lhs = lvalue(); if (is('<=')) fail('"assign" uses =, not <=', '<= belongs inside a clocked always block.'); need('='); const rhs = expr(); o.push(mk('assign', o.length ? q : s, { lhs, rhs, d, ...str })); } while (eat(',')); need(';'); return o; }
      case 'always': case 'always_ff': case 'always_comb': case 'always_latch': { p++; const h = mk('always', s, { type: s.v }); h.body = stmt(); h.stop = T[p - 1].end; return [h]; }
      case 'final': case 'initial': { p++; const h = mk(s.v, s, {}); h.body = stmt(); return [h]; }
      case 'function': return [func('func')];
      case 'task': return [func('task')];
      case 'genvar': { p++; const n = names(); need(';'); return [mk('genvar', s, { names: n.map(x => x.name) })]; }
      case 'generate': { p++; const o = []; while (!is('endgenerate')) { if (tk().t === 'eof' || is('endmodule')) fail('This "generate" is never closed', 'Add "endgenerate".', s); o.push(...item(m)); } p++; return o; }
      case 'for': { p++; need('('); eat('genvar'); if (is('int')) p++; const v = ident('a loop name').v; need('='); const init = expr(); need(';'); const c = expr(); need(';'); const st = assignOnly(); need(')'); return [mk('genfor', s, { v, init, c, step: st.rhs, body: genBody(m) })]; }
      case 'if': { p++; need('('); const c = expr(); need(')'); const t = genBody(m); const f = eat('else') ? genBody(m) : null; return [mk('genif', s, { c, t, f })]; }
      case 'case': { p++; need('('); const e = expr(); need(')'); const items = []; while (!eat('endcase')) { if (eat('default')) { eat(':'); items.push({ def: true, body: genBody(m) }); continue; } const vals = [expr()]; while (eat(',')) vals.push(expr()); need(':'); items.push({ vals, body: genBody(m) }); } return [mk('gencase', s, { e, items })]; }
      case 'begin': { const b = genBody(m); return [mk('genif', s, { c: num(1), t: b, f: null })]; }
      case 'import': imp(); return [];
      case 'assert': case 'cover': case 'assume': { const a = assertion(false); return a.k === 'sva' ? [a] : [mk('always', s, { type: 'always_comb', body: a })]; }
      case 'property': { p++; const n = ident('a name').v; if (eat('(')) need(')', 'Properties with arguments are not supported.'); need(';'); props.set(n, prop()); eat(';'); need('endproperty'); if (eat(':')) ident('a name'); return []; }
      case 'sequence': { p++; const n = ident('a name').v; need(';'); if (is('@')) evctl(); seqs.set(n, sequ()); eat(';'); need('endsequence'); if (eat(':')) ident('a name'); return []; }
      case 'modport': { p++; do { const n = ident('a name').v, mp = new Map(); need('('); let d = null; do { if (is('input') || is('output') || is('inout') || is('ref') || is('import')) d = T[p++].v; mp.set(ident('a signal name').v, d); } while (eat(',')); need(')'); (m.modports ||= new Map()).set(n, mp); } while (eat(',')); need(';'); return []; }
      case 'interface': fail('An interface can\'t start inside a module', 'Write it above the module.');
      case 'typedef': { p++; const t = typeSpec(); const n = ident('a type name'); while (is('[')) (t.dims ||= []).push(range()); need(';'); t.ty = n.v; types.set(n.v, t); return t.enumDef ? [mk('enumdef', s, { ...t })] : []; }
      case 'pullup': case 'pulldown': { p++; const str = strengths(); if (tk().t === 'id') p++; need('('); const e = lvalue(); need(')'); need(';'); return [mk('pull', s, { e, v: s.v === 'pullup' ? 1 : 0, ...str })]; }
      case 'module': fail('A module can\'t start inside another module', `"endmodule" is probably missing for "${m.name}".`);
      case 'end': fail('This "end" doesn\'t match any "begin"', 'Remove it, or check the begin/end pairs above.');
      default:
        if (GATES.has(s.v)) { p++; const str = /mos$|^r?tran/.test(s.v) ? {} : strengths(); let d = null; if (eat('#')) d = delayVal(); const o = []; do { const n = tk().t === 'id' ? T[p++] : null; if (is('[')) range(); need('('); const a = [expr()]; while (eat(',')) a.push(expr()); need(')'); o.push(mk('gate', n || s, { type: s.v, args: a, name: n?.v, d, ...str })); } while (eat(',')); need(';'); return o; }
        if (isType()) return decl();
        if (UNSUPPORTED[s.v]) fail(`${UNSUPPORTED[s.v]} can't be used here yet`);
        if (['begin', 'while', 'repeat', 'else'].includes(s.v)) fail(`"${s.v}" must be inside an always or initial block`);
        fail(`"${s.v}" can't be used here`);
    }
    if (s.t === 'id' && types.has(s.v)) return decl();
    if (s.t === 'id' && nx().v === ':' && ['assert', 'cover', 'assume'].includes(T[p + 2]?.v)) { p += 2; const a = assertion(false, s.v); return a.k === 'sva' ? [a] : [mk('always', s, { type: 'always_comb', body: a })]; }
    if (s.t === 'id' && ['timeunit', 'timeprecision'].includes(s.v)) { while (!eat(';')) p++; return []; }
    if (s.t === 'id') {
      if (nx().v === '=' || nx().v === '<=') fail(`"${s.v}" is assigned outside any block`, `Write "assign ${s.v} = ...;", or put it inside an always block.`);
      if (nx().t !== 'id' && nx().v !== '#' && nx().v !== '(') fail(`"${s.v}" can't start a line here`, `If it's a signal, declare it with wire or reg. If it's a module, give this copy a name: ${s.v} u1 (...);`);
      p++; const ov = []; if (eat('#')) { if (eat('(')) { if (!is(')')) do { if (eat('.')) { const n = ident('a parameter name').v; need('('); ov.push({ name: n, e: expr() }); need(')'); } else ov.push({ e: expr() }); } while (eat(',')); need(')'); } else ov.push({ e: primary() }); }
      const o = [];
      do {
        if (is('(')) fail(`This copy of "${s.v}" needs a name`, `Write it as: ${s.v} u1 (...);`);
        const n = ident('an instance name'); let arr = null; if (is('[')) arr = range(); need('('); const conns = []; let star = false;
        if (!is(')')) do { const c = tk(); if (eat('.*')) { star = true; continue; } if (eat('.')) { const pn = ident('a port name').v; if (eat('(')) { const e = is(')') ? null : expr(); need(')'); conns.push({ name: pn, e, line: c.line, pos: c.pos, end: T[p - 1].end }); } else conns.push({ name: pn, e: mk('id', c, { name: pn }), line: c.line, pos: c.pos, end: c.end }); } else conns.push({ e: is(',') || is(')') ? null : expr(), line: c.line, pos: c.pos, end: T[p - 1].end }); } while (eat(','));
        need(')'); o.push(mk('inst', s, { mod: s.v, name: n.v, ov, conns, star, arr }));
      } while (eat(',')); need(';'); return o;
    }
    if (s.t === 'sys') fail(`${s.v} must be inside an initial or always block`);
    fail(`Didn't expect ${show(s)} here`);
  }
  function genBody(m) { const s = tk(); if (eat('begin')) { let n = null; if (eat(':')) n = ident('a block name').v; const it = []; while (!is('end')) { if (tk().t === 'eof' || is('endmodule')) fail('This "begin" is never closed', 'Add "end".', s); it.push(...item(m)); } p++; if (eat(':')) ident('a name'); return { name: n, items: it }; } return { name: null, items: item(m) }; }

  function imp() { need('import'); do { const q = ident('a package name'); if (!packs.has(q.v)) fail(`There is no package called "${q.v}"`, 'Write it above this line: package name; ... endpackage', q); need('::'); if (!eat('*')) ident('a name'); } while (eat(',')); need(';'); }
  function pack() { const s = need('package'), n = ident('a package name').v; need(';'); const it = [], own = new Set(), t0 = new Set(types.keys()); while (!is('endpackage')) { if (tk().t === 'eof') throw new VErr(`The package "${n}" is never closed`, s, 'Add "endpackage".'); it.push(...item({ name: n })); } p++; if (eat(':')) ident('a name'); it.forEach(i => { if (i.name) own.add(i.name); i.names?.forEach(q => own.add(q.name)); i.enumDef?.forEach(q => own.add(q.name)); }); for (const k of types.keys()) if (!t0.has(k)) own.add(k); packs.set(n, own); (mods.globals ||= []).push(...it); }
  function module(word = 'module') {
    const s = need(word); eat('automatic'); const n = ident('a module name'); const m = { k: 'module', name: n.v, line: s.line, pos: s.pos, file, ports: [], items: [], order: [], ts: s.ts, noImplicit: T.noImplicit };
    if (word === 'interface') m.iface = true; while (is('import')) imp(); if (eat('#')) { need('('); if (!is(')')) { if (!is('parameter') && !is('localparam')) { p--; T[p] = { ...T[p], t: 'kw', v: 'parameter' }; } m.items.push(...params(true)); } need(')'); }
    if (eat('(')) {
      if (!is(')')) {
        let last = null;
        do {
          if (is(')')) fail('There is an extra comma before )', 'Remove the last comma in the port list.', T[p - 1]);
          const at = tk();
          if (at.t === 'id' && ifaces.has(at.v) || is('interface')) { p++; let mod = null; if (eat('.')) mod = ident('a modport name').v; const q = ident('a port name'); m.order.push(q.v); m.items.push(mk('ifport', q, { type: at.v, mod, name: q.v })); last = null; continue; }
          if (is('input') || is('output') || is('inout')) { p++; const t = isType() || is('signed') || is('unsigned') || is('[') ? typeSpec() : { kind: null, rng: null, signed: null }; last = { dir: at.v, ...t }; }
          else if (last && (isType() || is('['))) last = { dir: last.dir, ...typeSpec() };
          const q = ident('a port name'); m.order.push(q.v);
          if (last) { const dims = []; while (is('[')) dims.push(range()); m.items.push(mk('portdecl', q, { ...last, names: [{ name: q.v, line: q.line, pos: q.pos, end: q.end, dims, init: eat('=') ? expr() : null }] })); }
          if (tk().t === 'id' || is('input') || is('output')) fail(`Missing , after "${q.v}" in the port list`, '', T[p - 1]);
        } while (eat(','));
      }
      need(')');
    }
    need(';', 'The module line ends with a ;');
    while (!is('end' + word)) { if (tk().t === 'eof') throw new VErr(`${word === 'module' ? 'Module' : 'Interface'} "${m.name}" is never closed`, s, `Add "end${word}" at the end.`); m.items.push(...item(m)); }
    p++; m.endLine = T[p - 1].line; if (eat(':')) ident('a name'); return m;
  }
  while (tk().t !== 'eof') {
    if (is('module') || is('interface')) mods.push(module(tk().v)); else if (is('package')) pack(); else if (is('import')) imp(); else if (eat(';')) continue;
    else if (['typedef', 'localparam', 'parameter', 'function', 'task'].some(is)) { const it = item({}); (mods.globals ||= []).push(...it); }
    else if (UNSUPPORTED[tk().v]) fail(`${UNSUPPORTED[tk().v]} can't be used here yet`);
    else if (is('endmodule')) fail('This "endmodule" has no "module"', 'Remove it, or check that an earlier module isn\'t closed too soon.');
    else fail(`Code must be inside a module, but found ${show(tk())}`, 'Start with: module name (input a, output y);');
  }
  return mods;
}
