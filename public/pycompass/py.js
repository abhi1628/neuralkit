// A small Python that runs one line at a time, so that the game can show what every line does.
// It covers the Python of school and the first college years. tests/py.mjs compares it with CPython.

/* ---------- values ---------- */
export class Fl { constructor(v) { this.v = v; } }
export class List { constructor(a) { this.a = a; } }
export class Tup { constructor(a) { this.a = a; } }
export class Dict { constructor() { this.m = new Map(); } get(k) { return this.m.get(hk(k))?.[1]; } has(k) { return this.m.has(hk(k)); } set(k, v) { const h = hk(k), o = this.m.get(h); if (o) o[1] = v; else this.m.set(h, [k, v]); return this; } del(k) { return this.m.delete(hk(k)); } keys() { return [...this.m.values()].map((e) => e[0]); } vals() { return [...this.m.values()].map((e) => e[1]); } get size() { return this.m.size; } }
export class PSet { constructor(a = []) { this.m = new Map(); a.forEach((x) => this.add(x)); } add(x) { const h = hk(x); if (!this.m.has(h)) this.m.set(h, x); } has(x) { return this.m.has(hk(x)); } del(x) { return this.m.delete(hk(x)); } get a() { return [...this.m.values()]; } }
export class Range { constructor(a, b, c) { this.s = a; this.e = b; this.t = c; } get n() { return Math.max(0, Math.ceil((this.e - this.s) / this.t)); } get a() { return Array.from({ length: this.n }, (_, i) => this.s + i * this.t); } }
class It { constructor(next, name = 'iterator') { this.next = next; this.name = name; } } // next is a generator function that returns {v} or null
export class Func { constructor(name, params, body, env, defs, line) { Object.assign(this, { name, params, body, env, defs, line, d: new Map() }); } }
export class Cls { constructor(name, bases, d = new Map()) { this.name = name; this.bases = bases; this.d = d; this.mro = [this, ...merge(bases)]; } look(k) { for (const c of this.mro) if (c.d.has(k)) return c.d.get(k); } is(c) { return this.mro.includes(c); } }
const merge = (bs) => { const out = []; for (const b of bs) for (const c of b.mro) { const i = out.indexOf(c); if (i >= 0) out.splice(i, 1); out.push(c); } return out; };
export class Obj { constructor(cls) { this.cls = cls; this.d = new Map(); } }
class Bound { constructor(f, self) { this.f = f; this.self = self; } }
class Mod { constructor(name, d) { this.name = name; this.d = d; } }
class Bi { constructor(name, f, o = {}) { this.name = name; this.f = f; Object.assign(this, o); } } // a built-in: f*(args, kw)
class Prop { constructor(g) { this.g = g; this.s = null; } }
class Wrap { constructor(k, f) { this.k = k; this.f = f; } }
class File { constructor(io, name, mode) { this.io = io; this.name = name; this.mode = mode; this.p = 0; this.closed = false; } }
class Super { constructor(cls, self) { this.cls = cls; this.self = self; } }
export class PyErr extends Error { constructor(obj, line) { super(); this.obj = obj; this.line = line; } }
class Flow { constructor(k, v) { this.k = k; this.v = v; } }

const isNum = (x) => typeof x === 'number' || typeof x === 'bigint' || typeof x === 'boolean' || x instanceof Fl;
const isInt = (x) => typeof x === 'number' || typeof x === 'bigint' || typeof x === 'boolean';
const nv = (x) => (x instanceof Fl ? x.v : Number(x));
const big = (b) => (b >= -9007199254740991n && b <= 9007199254740991n ? Number(b) : b);
const seq = (x) => x instanceof List || x instanceof Tup;
function hk(x) {
  if (x === null) return 'N'; if (typeof x === 'string') return 's' + x; if (isNum(x)) return 'n' + (typeof x === 'bigint' ? x : nv(x));
  if (x instanceof Tup) return 't(' + x.a.map((y) => { const h = hk(y); return h.length + ':' + h; }).join() + ')';
  if (x instanceof List || x instanceof Dict || x instanceof PSet) { if (!x.fz) err('TypeError', `unhashable type: '${tname(x)}'`); return 'f' + x.a.map(hk).sort().join('|'); }
  if (!ids.has(x)) ids.set(x, ++idn); return 'o' + ids.get(x);
}
const ids = new WeakMap(); let idn = 0;

/* ---------- exceptions ---------- */
const object = new Cls('object', []);
const E = {}; const mk = (n, b) => (E[n] = new Cls(n, [b ? E[b] : object]));
mk('BaseException'); mk('Exception', 'BaseException'); mk('KeyboardInterrupt', 'BaseException');
['ArithmeticError', 'LookupError', 'ValueError', 'TypeError', 'NameError', 'AttributeError', 'RuntimeError', 'OSError', 'StopIteration', 'AssertionError', 'SyntaxError', 'ImportError', 'EOFError'].forEach((n) => mk(n, 'Exception'));
mk('ZeroDivisionError', 'ArithmeticError'); mk('OverflowError', 'ArithmeticError'); mk('IndexError', 'LookupError'); mk('KeyError', 'LookupError'); mk('UnboundLocalError', 'NameError'); mk('RecursionError', 'RuntimeError'); mk('NotImplementedError', 'RuntimeError'); mk('FileNotFoundError', 'OSError'); mk('FileExistsError', 'OSError'); mk('ModuleNotFoundError', 'ImportError'); mk('IndentationError', 'SyntaxError');
function newErr(n, ...a) { const o = new Obj(typeof n === 'string' ? E[n] : n); o.args = a; return o; }
export function err(n, ...a) { throw new PyErr(newErr(n, ...a)); }

/* ---------- words ---------- */
const KW = new Set('False None True and as assert break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
const OPS = ['**=', '//=', '...', '**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '->', ':=', '|=', '&=', '^=', '<<', '>>', '+', '-', '*', '/', '%', '=', '<', '>', '(', ')', '[', ']', '{', '}', ',', ':', '.', ';', '@', '|', '&', '^', '~'];
const syn = (m, line, n = 'SyntaxError') => { const e = new PyErr(newErr(n, m), line); e.syntax = true; throw e; };
function lex(src) { const T = []; try { lex1(src, T); } catch (e) { if (!(e instanceof PyErr)) throw e; T.push({ t: 'err', e, line: e.line }, { t: 'end', line: e.line }); T.late = /was never closed/.test(e.obj.args[0]) ? e : null; } return T; }
function lex1(src, T) {
  const ind = [0], open = []; let i = 0, line = 1, start = true;
  const put = (t, v, x) => T.push({ t, v, line, ...x });
  src = src.replace(/\r/g, '').replace(/\t/g, '    ') + '\n';
  while (i < src.length) {
    if (start && !open.length) {
      let j = i; while (src[j] === ' ') j++;
      if (src[j] === '\n' || src[j] === '#') { while (src[j] !== '\n') j++; i = j + 1; line++; continue; }
      if (j >= src.length) break;
      const w = j - i; i = j; start = false;
      if (w > ind.at(-1)) { ind.push(w); put('in'); } else { while (w < ind.at(-1)) { ind.pop(); put('out'); } if (w !== ind.at(-1)) syn('unindent does not match any outer indentation level', line, 'IndentationError'); }
    }
    const c = src[i];
    if (c === '\n') { if (!open.length) { put('nl'); start = true; } i++; line++; continue; }
    if (c === ' ') { i++; continue; }
    if (c === '#') { while (src[i] !== '\n') i++; continue; }
    if (c === '\\' && src[i + 1] === '\n') { i += 2; line++; continue; }
    let m = /^([rRbBfFuU]{0,2})("""|'''|"|')/.exec(src.slice(i, i + 5));
    if (m) {
      const pre = m[1].toLowerCase(), q = m[2], raw = pre.includes('r'), l0 = line; i += m[0].length; let s = '', closed = false;
      while (i < src.length) {
        if (src.startsWith(q, i)) { i += q.length; closed = true; break; }
        if (src[i] === '\n') { if (q.length === 1) break; line++; }
        if (src[i] === '\\' && !raw) { const n = src[i + 1], e = { n: '\n', t: '\t', '\\': '\\', "'": "'", '"': '"', '\n': '', r: '\r', 0: '\0' }[n]; if (n === 'u') { s += String.fromCharCode(parseInt(src.slice(i + 2, i + 6), 16)); i += 6; continue; } s += e ?? '\\' + n; i += 2; continue; }
        s += src[i++];
      }
      if (!closed) syn(q.length === 3 ? 'unterminated triple-quoted string literal' : 'unterminated string literal (detected at line ' + l0 + ')', l0);
      T.push({ t: pre.includes('f') ? 'f' : 's', v: s, line: l0 }); continue;
    }
    m = /^(0[xX][\da-fA-F]+|0[bB][01]+|(\d[\d_]*)?\.\d+([eE][+-]?\d+)?|\d[\d_]*\.?([eE][+-]?\d+)?)/.exec(src.slice(i, i + 60));
    if (m) { const s = m[0].replace(/_/g, ''); i += m[0].length; if (/[A-Za-z_]/.test(src[i])) syn('invalid decimal literal', line); if (/^0\d/.test(s) && !/[.e]/.test(s)) syn('leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers', line); put('n', /^0[xXbB]/.test(s) ? Number(s) : /[.eE]/.test(s) ? new Fl(Number(s)) : big(BigInt(s))); continue; }
    m = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(src.slice(i, i + 80));
    if (m) { i += m[0].length; put(KW.has(m[0]) ? 'k' : 'id', m[0]); continue; }
    const o = OPS.find((x) => src.startsWith(x, i));
    if (!o) syn(/[“”‘’]/.test(c) ? `invalid character '${c}' (U+${c.charCodeAt(0).toString(16).toUpperCase()})` : c === '!' || c === '?' || c === '$' ? 'invalid syntax' : `invalid character '${c}'`, line);
    if ('([{'.includes(o)) open.push([o, line]); else if (')]}'.includes(o)) { const p = open.pop(); if (!p) syn(`unmatched '${o}'`, line); if ('([{'.indexOf(p[0]) !== ')]}'.indexOf(o)) syn(`closing parenthesis '${o}' does not match opening parenthesis '${p[0]}'`, line); }
    put('o', o); i += o.length;
  }
  if (open.length) syn(`'${open.at(-1)[0]}' was never closed`, open.at(-1)[1]);
  while (ind.length > 1) { ind.pop(); put('out'); }
  put('end'); return T;
}

/* ---------- grammar ---------- */
export function parse(src) {
  const T = lex(src); let p = 0;
  const pk = () => T[p], is = (v) => (T[p].t === 'o' || T[p].t === 'k') && T[p].v === v, eat = (v) => is(v) && T[p++];
  const bad = (m) => { if (T.late) throw T.late; if (T[p].t === 'err') throw T[p].e; return syn(m || 'invalid syntax', T[p].line); };
  let inF = 0, inL = 0; const body = (what, l, f, lo) => { const a = inF, b = inL; if (f) { inF++; inL = 0; } if (lo) inL++; const r = block(what, l); inF = a; inL = b; return r; };
  const need = (v, m) => eat(v) || (v === ':' ? syn("expected ':'", (T[p].t === 'nl' ? T[p] : T[p]).line) : bad(m));
  const name = () => (T[p].t === 'id' ? T[p++].v : bad());
  const N = (k, line, o) => ({ k, line, ...o });

  function block(what, l0) {
    need(':');
    if (T[p].t !== 'nl') return simple();
    p++; if (T[p].t !== 'in') { if (T[p].t === 'err') throw T[p].e; syn(`expected an indented block after ${what} on line ${l0}`, T[p].t === 'end' || (T[p].t === 'out' && T.slice(p).every((x) => x.t === 'out' || x.t === 'end')) ? T[p - 1].line : T[p].line, 'IndentationError'); };
    p++; const b = []; while (T[p].t !== 'out') b.push(...stmt()); p++; return b;
  }
  function simple() { const out = []; do { if (T[p].t === 'nl') break; out.push(small()); } while (eat(';')); if (T[p].t !== 'nl' && T[p].t !== 'end') { if (T[p].t === 'in') syn('unexpected indent', T[p].line, 'IndentationError'); bad(T[p - 1]?.t === 'id' && T[p - 1].v === 'print' ? "Missing parentheses in call to 'print'. Did you mean print(...)?" : undefined); } if (T[p].t === 'nl') p++; return out; }
  function stmt() {
    const t = T[p], l = t.line; if (t.t === 'err') bad();
    if (t.t === 'in') syn('unexpected indent', l, 'IndentationError');
    if (is('@')) { const ds = []; while (eat('@')) { ds.push(expr()); if (T[p].t === 'nl') p++; } const [d] = stmt(); d.dec = ds; return [d]; }
    if (t.t === 'k') switch (t.v) {
      case 'if': { p++; const c = cond(), b = block(t.el ? "'elif' statement" : "'if' statement", l); let e = null; if (is('elif')) { T[p].v = 'if'; T[p].el = 1; const l2 = T[p].line; e = stmt(); e[0].elif = l2; } else if (is('else')) { const l2 = T[p++].line; e = block("'else' statement", l2); } return [N('if', l, { c, b, e })]; }
      case 'while': { p++; const c = cond(), b = body("'while' statement", l, 0, 1); let e = null; if (eat('else')) e = block("'else' statement", l); return [N('while', l, { c, b, e })]; }
      case 'for': { p++; const v = targets(); need('in'); const it = exprs(), b = body("'for' statement", l, 0, 1); let e = null; if (eat('else')) e = block("'else' statement", l); return [N('for', l, { v, it, b, e })]; }
      case 'def': { p++; const nm = name(); need('('); const ps = params(')'); need(')'); if (eat('->')) expr(); const b = body('function definition', l, 1); return [N('def', l, { nm, ps, b })]; }
      case 'class': { p++; const nm = name(), bs = []; if (eat('(')) { while (!is(')')) { bs.push(expr()); if (!eat(',')) break; } need(')'); } return [N('class', l, { nm, bs, b: body('class definition', l, 0) })]; }
      case 'try': { p++; const b = block("'try' statement", l), h = []; let e = null, f = null; while (is('except')) { const l2 = T[p++].line; let c = null, as = null; if (!is(':')) { c = expr(); if (eat('as')) as = name(); } h.push({ c, as, line: l2, b: block("'except' statement", l2) }); } if (eat('else')) e = block("'else' statement", l); if (eat('finally')) f = block("'finally' statement", l); if (!h.length && !f) syn("expected 'except' or 'finally' block", T[p].line); return [N('try', l, { b, h, e, f })]; }
      case 'with': { p++; const w = []; do { const e = expr(); w.push({ e, as: eat('as') ? target1() : null }); } while (eat(',')); return [N('with', l, { w, b: block("'with' statement", l) })]; }
      case 'elif': case 'else': case 'except': case 'finally': bad();
    }
    return simple();
  }
  function small() {
    const t = T[p], l = t.line;
    if (t.t === 'k') switch (t.v) {
      case 'pass': case 'break': case 'continue': if (t.v !== 'pass' && !inL) syn(t.v === 'break' ? "'break' outside loop" : "'continue' not properly in loop", l); p++; return N(t.v, l);
      case 'return': if (!inF) syn("'return' outside function", l); p++; return N('return', l, { e: T[p].t === 'nl' || is(';') ? null : exprs() });
      case 'raise': { p++; if (T[p].t === 'nl') return N('raise', l, { e: null }); const e = expr(); if (eat('from')) expr(); return N('raise', l, { e }); }
      case 'global': case 'nonlocal': { p++; const ns = [name()]; while (eat(',')) ns.push(name()); return N(t.v, l, { ns }); }
      case 'del': { p++; const ts = [target1()]; while (eat(',')) ts.push(target1()); return N('del', l, { ts }); }
      case 'assert': { p++; const c = expr(); return N('assert', l, { c, m: eat(',') ? expr() : null }); }
      case 'import': { p++; const ms = []; do { let m = name(); while (eat('.')) m += '.' + name(); ms.push([m, eat('as') ? name() : null]); } while (eat(',')); return N('import', l, { ms }); }
      case 'from': { p++; const m = name(); need('import'); const br = eat('('), ns = []; if (eat('*')) ns.push(['*']); else do { const n = name(); ns.push([n, eat('as') ? name() : n]); } while (eat(',')); if (br) need(')'); return N('from', l, { m, ns }); }
    }
    let e = exprs();
    const ao = ['+=', '-=', '*=', '/=', '//=', '%=', '**=', '|=', '&=', '^='].find((x) => is(x));
    if (ao) { p++; tcheck(e, 1); return N('aug', l, { t: e, op: ao.slice(0, -1), e: exprs() }); }
    if (is(':') && ['name', 'attr', 'sub'].includes(e.k)) { p++; expr(); if (!eat('=')) return N('pass', l); return N('assign', l, { ts: [e], e: exprs() }); }
    if (is('=')) { const ts = []; while (eat('=')) { tcheck(e); ts.push(e); e = is('yield') ? expr() : exprs(); } return N('assign', l, { ts, e }); }
    return N('expr', l, { e });
  }
  function tcheck(e, one) {
    if (['name', 'attr', 'sub'].includes(e.k)) return; if (!one && (e.k === 'tuple' || e.k === 'list')) return e.a.forEach((x) => tcheck(x.k === 'star' ? x.e : x));
    syn(e.k === 'call' ? "cannot assign to function call here. Maybe you meant '==' instead of '='?" : e.k === 'const' ? (typeof e.v === 'boolean' || e.v === null ? `cannot assign to ${repr0(e.v)}` : "cannot assign to literal here. Maybe you meant '==' instead of '='?") : "cannot assign to expression here. Maybe you meant '==' instead of '='?", e.line);
  }
  const repr0 = (v) => (v === null ? 'None' : v ? 'True' : 'False');
  function target1() { const e = postfix(); tcheck(e); return e; }
  function targets() { const l = T[p].line, a = []; let c = false; do { if (is('in')) break; const st = eat('*'), e = postfix(); tcheck(e); a.push(st ? N('star', l, { e }) : e); } while (eat(',') && (c = true)); return c ? N('tuple', l, { a }) : a[0] || bad(); }
  function params(end) { const ps = []; let kwo = false; while (!is(end)) { if (eat('*')) { if (is(',')) kwo = true; else { ps.push({ n: name(), star: 1 }); kwo = true; } } else if (eat('**')) ps.push({ n: name(), star: 2 }); else if (eat('/')) { /* positional only */ } else { const n = name(); if (end === ')' && eat(':')) expr(); const d = eat('=') ? expr() : null; if (!d && !kwo && ps.some((q) => q.d)) syn('parameter without a default follows parameter with a default', T[p].line); ps.push({ n, d, kwo }); } if (!eat(',')) break; } return ps; }
  function exprs() { const l = T[p].line, f = starx(); if (!is(',')) return f; const a = [f]; while (eat(',')) { if (['nl', 'end'].includes(T[p].t) || is('=') || is(')') || is(':') || is(']') || is('}') || is(';')) break; a.push(starx()); } return N('tuple', l, { a }); }
  const starx = () => { const l = T[p].line; return eat('*') ? N('star', l, { e: bor() }) : named(); };
  function named() { const l = T[p].line; if (T[p].t === 'id' && T[p + 1].t === 'o' && T[p + 1].v === ':=') { const n = name(); p++; return N('walrus', l, { n, e: expr() }); } const e = expr(); if (is('=') && inCond) syn("invalid syntax. Maybe you meant '==' or ':=' instead of '='?", l); return e; }
  let inCond = 0; const cond = () => { inCond++; const e = named(); inCond--; if (!is(':') && !['nl', 'end', 'err'].includes(T[p].t)) bad(); return e; };
  function expr() {
    const l = T[p].line;
    if (eat('lambda')) { const ps = params(':'); need(':'); return N('lambda', l, { ps, e: expr() }); }
    if (eat('yield')) { if (eat('from')) return N('yfrom', l, { e: expr() }); return N('yield', l, { e: T[p].t === 'nl' || is(')') ? null : exprs() }); }
    const a = or(); if (is('if')) { p++; const c = or(); need('else', "expected 'else' after 'if' expression"); return N('tern', l, { a, c, b: expr() }); } return a;
  }
  function or() { const l = T[p].line; let a = and(); while (eat('or')) a = N('or', l, { a, b: and() }); return a; }
  function and() { const l = T[p].line; let a = not(); while (eat('and')) a = N('and', l, { a, b: not() }); return a; }
  function not() { const l = T[p].line; return eat('not') ? N('not', l, { e: not() }) : cmp(); }
  function cmp() { const l = T[p].line, a = bor(), ops = []; for (;;) { let o = ['==', '!=', '<=', '>=', '<', '>', 'in'].find((x) => is(x)); if (o) p++; else if (is('not') && T[p + 1].v === 'in') { p += 2; o = 'not in'; } else if (is('is')) { p++; o = eat('not') ? 'is not' : 'is'; } else break; ops.push([o, bor()]); } return ops.length ? N('cmp', l, { a, ops }) : a; }
  const lv = (next, ops) => () => { const l = T[p].line; let a = next(); for (;;) { const o = ops.find((x) => is(x)); if (!o) return a; p++; a = N('bin', l, { op: o, a, b: next() }); } };
  const mul = lv(unary, ['*', '//', '/', '%']), add = lv(mul, ['+', '-']), shift = lv(add, ['<<', '>>']), band = lv(shift, ['&']), xor = lv(band, ['^']), bor0 = lv(xor, ['|']); function bor() { return bor0(); }
  function unary() { const l = T[p].line, o = ['-', '+', '~'].find((x) => is(x)); if (o) { p++; return N('un', l, { op: o, e: unary() }); } return pow(); }
  function pow() { const l = T[p].line, a = postfix(); return eat('**') ? N('bin', l, { op: '**', a, b: unary() }) : a; }
  function postfix() {
    let e = atom();
    for (;;) {
      const l = T[p].line;
      if (eat('(')) { const a = [], kw = []; while (!is(')')) { if (eat('*')) a.push(N('star', l, { e: expr() })); else if (eat('**')) kw.push([null, expr()]); else if (T[p].t === 'id' && T[p + 1].t === 'o' && T[p + 1].v === '=') { const n = name(); p++; kw.push([n, expr()]); } else { const x = named(); if (is('for')) a.push(comp('gen', x, null, l)); else { if (kw.length) syn('positional argument follows keyword argument', T[p].line); a.push(x); } } if (!eat(',')) { if (!is(')')) bad(['s', 'n', 'id', 'f'].includes(T[p].t) ? 'invalid syntax. Perhaps you forgot a comma?' : undefined); break; } } need(')'); e = N('call', e.line, { f: e, a, kw }); }
      else if (eat('[')) { const parts = []; let c = false; do { if (is(']')) break; let a = null, b = null, s = null, sl = false; if (!is(':')) a = named(); if (eat(':')) { sl = true; if (!is(']') && !is(':') && !is(',')) b = expr(); if (eat(':') && !is(']')) s = expr(); } parts.push(sl ? N('slice', l, { a, b, s }) : a); } while (eat(',') && (c = true)); need(']'); if (!parts.length) bad(); e = N('sub', e.line, { o: e, i: c ? N('tuple', l, { a: parts }) : parts[0] }); }
      else if (eat('.')) e = N('attr', e.line, { o: e, n: name() }); else return e;
    }
  }
  function comp(k, e, v, l) { const cs = []; while (eat('for')) { const t = targets(); need('in'); const it = or(), ifs = []; while (eat('if')) ifs.push(orx()); cs.push({ t, it, ifs }); } return N('comp', l, { t: k, e, v, cs }); }
  const orx = () => or();
  function atom() {
    const t = T[p], l = t.line;
    if (t.t === 'n') { p++; return N('const', l, { v: t.v }); }
    if (t.t === 's' || t.t === 'f') { const ps = []; while (T[p].t === 's' || T[p].t === 'f') { const x = T[p++]; ps.push(...(x.t === 's' ? [x.v] : fstr(x.v, x.line))); } return ps.every((x) => typeof x === 'string') ? N('const', l, { v: ps.join('') }) : N('fstr', l, { ps }); }
    if (t.t === 'id') { p++; return N('name', l, { n: t.v }); }
    if (t.t === 'k' && ['True', 'False', 'None'].includes(t.v)) { p++; return N('const', l, { v: t.v === 'None' ? null : t.v === 'True' }); }
    if (eat('...')) return N('const', l, { v: null });
    if (eat('(')) { if (eat(')')) return N('tuple', l, { a: [] }); if (is('yield')) { const y = expr(); need(')'); return y; } const f = starx(); if (is('for')) { const c = comp('gen', f, null, l); need(')'); return c; } if (is(',')) { const a = [f]; while (eat(',')) { if (is(')')) break; a.push(starx()); } need(')'); return N('tuple', l, { a }); } need(')', 'invalid syntax. Perhaps you forgot a comma?'); return { ...f, par: 1 }; }
    if (eat('[')) { const a = []; if (!is(']')) { a.push(starx()); if (is('for')) { const c = comp('list', a[0], null, l); need(']'); return c; } while (eat(',')) { if (is(']')) break; a.push(starx()); } } need(']', 'invalid syntax. Perhaps you forgot a comma?'); return N('list', l, { a }); }
    if (eat('{')) { if (eat('}')) return N('dict', l, { es: [] }); if (eat('**')) { const es = [[null, bor()]]; while (eat(',')) { if (is('}')) break; if (eat('**')) es.push([null, bor()]); else { const k = expr(); need(':'); es.push([k, expr()]); } } need('}'); return N('dict', l, { es }); } const k = starx(); if (eat(':')) { const v = expr(); if (is('for')) { const c = comp('dict', k, v, l); need('}'); return c; } const es = [[k, v]]; while (eat(',')) { if (is('}')) break; if (eat('**')) { es.push([null, bor()]); continue; } const a = expr(); need(':', "':' expected after dictionary key"); es.push([a, expr()]); } need('}', 'invalid syntax. Perhaps you forgot a comma?'); return N('dict', l, { es }); } if (is('for')) { const c = comp('set', k, null, l); need('}'); return c; } const a = [k]; while (eat(',')) { if (is('}')) break; a.push(starx()); } need('}'); return N('set', l, { a }); }
    if (t.t === 'k' && KW.has(t.v)) bad(); bad(t.t === 'nl' && T[p - 1]?.t === 'o' && T[p - 1].v === '=' ? 'invalid syntax' : undefined);
  }
  function fstr(s, line) {
    const out = []; let b = '', i = 0; const push = () => { if (b) out.push(b); b = ''; };
    while (i < s.length) {
      if (s.startsWith('{{', i) || s.startsWith('}}', i)) { b += s[i]; i += 2; continue; }
      if (s[i] === '}') syn("f-string: single '}' is not allowed", line);
      if (s[i] !== '{') { b += s[i++]; continue; }
      push(); let d = 0, j = i + 1, q = null; const st = j; for (; j < s.length; j++) { const c = s[j]; if (q) { if (c === q) q = null; continue; } if (c === '"' || c === "'") q = c; else if ('([{'.includes(c)) d++; else if (d && ')]}'.includes(c)) d--; else if (!d && (c === '}' || c === ':' || (c === '!' && s[j + 1] !== '='))) break; }
      if (j >= s.length) syn("f-string: expecting '}'", line);
      let ex = s.slice(st, j), eq = '', cv = '', spec = []; if (/[^=!<>]=\s*$/.test(ex)) { eq = ex; ex = ex.replace(/=\s*$/, ''); }
      if (!ex.trim()) syn("f-string: valid expression required before '}'", line);
      if (s[j] === '!') { cv = s[j + 1]; j += 2; } if (s[j] === ':') { let k = j + 1, dd = 0; for (; k < s.length; k++) { if (s[k] === '{') dd++; else if (s[k] === '}') { if (!dd) break; dd--; } } spec = fstr(s.slice(j + 1, k), line); j = k; }
      const sub = parse('(' + ex.trim() + ')'); if (eq) out.push(eq); out.push({ e: fix(sub.b[0].e, line), cv: cv || (eq && !spec.length ? 'r' : ''), spec }); i = j + 1;
    }
    push(); return out;
  }
  const fix = (n, line) => { if (n && typeof n === 'object') { if (Array.isArray(n)) n.forEach((x) => fix(x, line)); else if (!(n instanceof Fl)) { if ('line' in n) n.line = line; Object.values(n).forEach((x) => fix(x, line)); } } return n; };
  const b = []; while (T[p].t !== 'end') { if (T[p].t === 'nl') { p++; continue; } b.push(...stmt()); } return { k: 'mod', b };
}
// Does this syntax tree contain a kind of node? The game asks it whether the idea of the stop is used.
export function walk(n, f) { if (!n || typeof n !== 'object' || n instanceof Fl) return; if (Array.isArray(n)) return n.forEach((x) => walk(x, f)); if (n.k) f(n); for (const k in n) if (k !== 'line') walk(n[k], f); }

/* ---------- text of values ---------- */
export function tname(x) { return x === null ? 'NoneType' : typeof x === 'boolean' ? 'bool' : typeof x === 'number' || typeof x === 'bigint' ? 'int' : typeof x === 'string' ? 'str' : x instanceof Fl ? 'float' : x instanceof List ? x.view || (x.dq ? 'collections.deque' : 'list') : x instanceof Tup ? x.nt?.name || 'tuple' : x instanceof Dict ? (x.kind || 'dict') : x instanceof PSet ? (x.fz ? 'frozenset' : 'set') : x instanceof Range ? 'range' : x instanceof Obj ? x.cls.name : x instanceof Cls || (x instanceof Bi && x.type) ? 'type' : x instanceof Func ? 'function' : x instanceof Bound ? 'method' : x instanceof Bi ? 'builtin_function_or_method' : x instanceof Mod ? 'module' : x instanceof It ? x.name : x instanceof File ? '_io.TextIOWrapper' : 'object'; }
function fl(v) { if (Number.isNaN(v)) return 'nan'; if (!Number.isFinite(v)) return v > 0 ? 'inf' : '-inf'; if (Object.is(v, -0)) return '-0.0'; const a = Math.abs(v); if (a !== 0 && (a >= 1e16 || a < 1e-4)) { let s = v.toExponential(); s = s.replace(/e([+-])(\d)$/, 'e$10$2'); return s; } const s = String(v); return /[.e]/.test(s) ? s : s + '.0'; }
const qs = (s) => { const q = s.includes("'") && !s.includes('"') ? '"' : "'"; return q + s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t').replace(/\r/g, '\\r').replace(q === "'" ? /'/g : /$^/g, "\\'") + q; };
function* join(a, f, s = ', ') { const o = []; for (const x of a) o.push(yield* f(x)); return o.join(s); }
function* repr(x) {
  if (x === null) return 'None'; if (typeof x === 'boolean') return x ? 'True' : 'False'; if (typeof x === 'string') return qs(x); if (typeof x === 'number' || typeof x === 'bigint') return String(x); if (x instanceof Fl) return fl(x.v);
  if (x instanceof List && x.view) return `${x.view}([${yield* join(x.a, repr)}])`; if (x instanceof List) return x.dq ? `deque([${yield* join(x.a, repr)}])` : `[${yield* join(x.a, repr)}]`;
  if (x instanceof Tup) { if (x.nt) { const o = []; for (let i = 0; i < x.a.length; i++) o.push(x.nt.f[i] + '=' + (yield* repr(x.a[i]))); return `${x.nt.name}(${o.join(', ')})`; } return `(${yield* join(x.a, repr)}${x.a.length === 1 ? ',' : ''})`; }
  if (x instanceof Dict) { const s = `{${yield* join([...(x.kind === 'Counter' ? [...x.m.values()].sort((a, b) => nv(b[1]) - nv(a[1])) : x.m.values())], function* ([k, v]) { return `${yield* repr(k)}: ${yield* repr(v)}`; })}}`; return x.kind === 'Counter' ? (x.size ? `Counter(${s})` : 'Counter()') : x.kind === 'defaultdict' ? `defaultdict(${yield* repr(x.df)}, ${s})` : s; }
  if (x instanceof PSet) return x.m.size ? (x.fz ? `frozenset({${yield* join(x.a, repr)}})` : `{${yield* join(x.a, repr)}}`) : x.fz ? 'frozenset()' : 'set()';
  if (x instanceof Range) return `range(${x.s}, ${x.e}${x.t !== 1 ? ', ' + x.t : ''})`;
  if (x instanceof Obj) { const m = x.cls.look('__repr__'); if (m) return yield* call(m, [x]); if (x.cls.is(E.BaseException)) return `${x.cls.name}(${yield* join(x.args || [], repr)})`; return `<__main__.${x.cls.name} object at 0x7f3a5c1e${(0x1000 + num(x) * 48).toString(16)}>`; }
  if (x instanceof Cls) return x.d.has('__module') || x === object || Object.values(E).includes(x) ? `<class '${x.name}'>` : `<class '__main__.${x.name}'>`;
  if (x instanceof Func) return `<function ${x.name} at 0x7f3a5c1e${(0x1000 + num(x) * 48).toString(16)}>`; if (x instanceof Bound) return x.f instanceof Func ? `<bound method ${x.f.name}>` : `<built-in method ${x.f.name}>`;
  if (x instanceof Bi) return x.type ? `<class '${x.name}'>` : `<built-in function ${x.name}>`; if (x instanceof Mod) return `<module '${x.name}' (built-in)>`; return `<${tname(x)} object at 0x7f3a5c1e${(0x1000 + num(x) * 48).toString(16)}>`;
}
const num = (x) => { if (!ids.has(x)) ids.set(x, ++idn); return ids.get(x); };
function* str(x) { if (typeof x === 'string') return x; if (x instanceof Obj) { const m = x.cls.look('__str__'); if (m) return yield* call(m, [x]); if (x.cls.is(E.BaseException) && !x.cls.look('__repr__')) { const a = x.args || []; return a.length === 1 ? (x.cls.is(E.KeyError) ? yield* repr(a[0]) : yield* str(a[0])) : a.length ? yield* repr(new Tup(a)) : ''; } } return yield* repr(x); }
const run1 = (g) => { let r = g.next(); while (!r.done) r = g.next(); return r.value; };
export const text = (x) => run1(repr(x));

function fmt(x, spec) {
  if (!spec) return run1(str(x));
  const m = /^(?:(.)?([<>=^]))?([+\- ])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([bcdeEfFgGnosxX%])?$/u.exec(spec); if (!m) err('ValueError', `Invalid format specifier '${spec}' for object of type '${tname(x)}'`);
  let [, fill = ' ', al, sg, , zero, w = 0, com, pr, ty] = m, s, neg = false;
  if (isNum(x) && (typeof x !== 'boolean' || ty)) {
    let v = nv(x); neg = v < 0 || Object.is(v, -0); const a = Math.abs(v);
    if (ty === 's') err('ValueError', `Unknown format code 's' for object of type '${tname(x)}'`);
    if (x instanceof Fl && 'dboxX'.includes(ty || '-')) err('ValueError', `Unknown format code '${ty}' for object of type 'float'`);
    if (ty === 'b') s = a.toString(2); else if (ty === 'o') s = a.toString(8); else if (ty === 'x') s = a.toString(16); else if (ty === 'X') s = a.toString(16).toUpperCase();
    else if (ty === 'f' || ty === 'F') s = fixed(a, +(pr ?? 6)); else if (ty === '%') s = fixed(a * 100, +(pr ?? 6)) + '%'; else if (ty === 'e' || ty === 'E') s = a.toExponential(+(pr ?? 6)).replace(/e([+-])(\d)$/, 'e$10$2');
    else if (ty === 'g' || (pr !== undefined && x instanceof Fl)) { s = a === 0 ? '0' : String(Number(a.toPrecision(+(pr ?? 6) || 1))); if (!ty && !/[.e]/.test(s) && +pr > s.length) s += '.0'; } else s = x instanceof Fl ? fl(a) : String(x).replace('-', '');
    if (com) s = s.replace(/^\d+/, (d) => d.replace(/\B(?=(\d{3})+(?!\d))/g, com));
    const pre = neg ? '-' : sg === '+' || sg === ' ' ? sg : ''; if (zero && !al) { al = '='; fill = '0'; } al ||= '>'; if (al === '=') return pre + s.padStart(w - pre.length, fill); s = pre + s;
  } else { if (ty && ty !== 's') err('ValueError', `Unknown format code '${ty}' for object of type '${tname(x)}'`); if (!(typeof x === 'string' || typeof x === 'boolean')) err('TypeError', `unsupported format string passed to ${tname(x)}.__format__`); s = run1(str(x)); if (pr !== undefined) s = s.slice(0, pr); al ||= '<'; }
  const n = Math.max(0, w - [...s].length); return al === '<' ? s + fill.repeat(n) : al === '>' ? fill.repeat(n) + s : fill.repeat(n >> 1) + s + fill.repeat(n - (n >> 1));
}
// Python rounds the exact binary value, half to even. toFixed does the first part; ties are exact only for dyadic numbers.
function fixed(a, p) { if (!Number.isFinite(a)) return String(a).replace('Infinity', 'inf').replace('NaN', 'nan'); const s = a.toFixed(p), k = a * 10 ** p; if (k % 1 === 0.5 && k < 2 ** 52 && Number.isInteger(a * 2 ** 40)) { const f = Math.floor(k); return ((f % 2 ? f + 1 : f) / 10 ** p).toFixed(p); } return s; }

/* ---------- sums, comparisons ---------- */
const DUN = { '+': 'add', '-': 'sub', '*': 'mul', '/': 'truediv', '//': 'floordiv', '%': 'mod', '**': 'pow', '&': 'and', '|': 'or', '^': 'xor' };
function* bin(op, a, b) {
  if (a instanceof Obj || b instanceof Obj) { const d = DUN[op]; let m = a instanceof Obj && a.cls.look(`__${d}__`); if (m) return yield* call(m, [a, b]); m = b instanceof Obj && b.cls.look(`__r${d}__`); if (m) return yield* call(m, [b, a]); }
  if (isNum(a) && isNum(b)) {
    const f = a instanceof Fl || b instanceof Fl, x = nv(a), y = nv(b);
    if (op === '/') { if (y === 0) err('ZeroDivisionError', f ? 'float division by zero' : 'division by zero'); return new Fl(x / y); }
    if ((op === '//' || op === '%') && y === 0) err('ZeroDivisionError', op === '%' ? (f ? 'float modulo' : 'integer modulo by zero') : f ? 'float floor division by zero' : 'integer division or modulo by zero');
    if (f || (op === '**' && y < 0)) { if (op === '**' && x === 0 && y < 0) err('ZeroDivisionError', '0.0 cannot be raised to a negative power'); const r = { '+': x + y, '-': x - y, '*': x * y, '//': Math.floor(x / y), '%': ((r0) => (r0 && r0 < 0 !== y < 0 ? r0 + y : r0))(x % y), '**': x ** y }[op]; if (r === undefined) typ(op, a, b); return new Fl(r); }
    const r = { '+': x + y, '-': x - y, '*': x * y, '//': Math.floor(x / y), '%': x - y * Math.floor(x / y), '**': x ** y, '&': 0, '|': 0, '^': 0, '<<': x * 2 ** y, '>>': Math.floor(x / 2 ** y) }[op];
    if ('&|^'.includes(op)) { const A = BigInt(a), B = BigInt(b), q = op === '&' ? A & B : op === '|' ? A | B : A ^ B; return typeof a === 'boolean' && typeof b === 'boolean' ? !!q : big(q); }
    if (Number.isSafeInteger(r) && typeof a !== 'bigint' && typeof b !== 'bigint') return r === 0 ? 0 : r;
    const A = BigInt(a), B = BigInt(b); if (op === '**' && B > 20000n) err('OverflowError', 'too large for this game'); const q = A / B0(B, op), fd = () => (A % B !== 0n && A < 0n !== B < 0n ? q - 1n : q);
    return big({ '+': () => A + B, '-': () => A - B, '*': () => A * B, '//': fd, '%': () => A - B * fd(), '**': () => A ** B, '<<': () => A << B, '>>': () => A >> B }[op]());
  }
  if (op === '+') { if (typeof a === 'string' && typeof b === 'string') return a + b; if (a instanceof List && b instanceof List) return new List([...a.a, ...b.a]); if (a instanceof Tup && b instanceof Tup) return new Tup([...a.a, ...b.a]); if (a instanceof Dict && a.kind === 'Counter' && b instanceof Dict) { const r = cnt([]); for (const s of [a, b]) for (const [k, v] of s.m.values()) r.set(k, (r.get(k) || 0) + v); return r; } if (typeof a === 'string') err('TypeError', `can only concatenate str (not "${tname(b)}") to str`); if (a instanceof List) err('TypeError', `can only concatenate list (not "${tname(b)}") to list`); if (a instanceof Tup) err('TypeError', `can only concatenate tuple (not "${tname(b)}") to tuple`); }
  if (op === '*') { if (isInt(a) && (typeof b === 'string' || seq(b))) [a, b] = [b, a]; if (isInt(b)) { const n = Math.max(0, Number(b)); if (typeof a === 'string') return a.repeat(n); if (a instanceof List) return new List(Array(n).fill(a.a).flat(1)); if (a instanceof Tup) return new Tup(Array(n).fill(a.a).flat(1)); } if (typeof a === 'string' || seq(a)) err('TypeError', `can't multiply sequence by non-int of type '${tname(b)}'`); }
  if (op === '%' && typeof a === 'string') { const v = b instanceof Tup ? [...b.a] : [b]; const r = a.replace(/%([-0]?\d*(?:\.\d+)?)([sdfr%])/g, (_, s, t) => { if (t === '%') return '%'; if (!v.length) err('TypeError', 'not enough arguments for format string'); const x = v.shift(); return t === 's' ? fmt(run1(str(x)), s ? (s[0] === '-' ? '<' + s.slice(1) : '>' + s) : '') : t === 'r' ? text(x) : fmt(t === 'd' && x instanceof Fl ? Math.trunc(x.v) : x, s + t); }); if (v.length) err('TypeError', 'not all arguments converted during string formatting'); return r; }
  if (a instanceof PSet && b instanceof PSet && '-&|^'.includes(op)) { const r = new PSet(op === '|' ? [...a.a, ...b.a] : op === '&' ? a.a.filter((x) => b.has(x)) : op === '-' ? a.a.filter((x) => !b.has(x)) : [...a.a.filter((x) => !b.has(x)), ...b.a.filter((x) => !a.has(x))]); r.fz = a.fz; return r; }
  if (op === '|' && a instanceof Dict && b instanceof Dict) { const r = new Dict(); for (const s of [a, b]) for (const [k, v] of s.m.values()) r.set(k, v); return r; }
  typ(op, a, b);
}
const B0 = (B, op) => (op === '//' || op === '%' ? B : 1n);
const typ = (op, a, b) => err('TypeError', `unsupported operand type(s) for ${op === '**' ? '** or pow()' : op}: '${tname(a)}' and '${tname(b)}'`);
function* eq(a, b) {
  if (a === b) return true; if (isNum(a) && isNum(b)) return typeof a === 'bigint' || typeof b === 'bigint' ? a == b : nv(a) === nv(b); // eslint-disable-line eqeqeq
  if (a instanceof Obj) { const m = a.cls.look('__eq__'); if (m) return truth0(yield* call(m, [a, b])); return false; } if (b instanceof Obj) return b.cls.look('__eq__') ? yield* eq(b, a) : false;
  if ((a instanceof List && b instanceof List) || (a instanceof Tup && b instanceof Tup)) { if (a.a.length !== b.a.length) return false; for (let i = 0; i < a.a.length; i++) if (!(yield* eq(a.a[i], b.a[i]))) return false; return true; }
  if (a instanceof Dict && b instanceof Dict) { if (a.size !== b.size) return false; for (const [k, v] of a.m.values()) if (!b.has(k) || !(yield* eq(v, b.get(k)))) return false; return true; }
  if (a instanceof PSet && b instanceof PSet) return a.m.size === b.m.size && a.a.every((x) => b.has(x)); if (a instanceof Range && b instanceof Range) return String(a.a) === String(b.a); return false;
}
const OPN = { '<': 'lt', '>': 'gt', '<=': 'le', '>=': 'ge' }, FLIP = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' };
function* cmp2(o, a, b) {
  if (o === '==') return yield* eq(a, b); if (o === '!=') return !(yield* eq(a, b)); if (o === 'is') return a === b || (a instanceof Fl && b instanceof Fl && a === b); if (o === 'is not') return a !== b;
  if (o === 'in') return yield* has(b, a); if (o === 'not in') return !(yield* has(b, a));
  if (isNum(a) && isNum(b)) { const x = typeof a === 'bigint' ? a : nv(a), y = typeof b === 'bigint' ? b : nv(b); return o === '<' ? x < y : o === '>' ? x > y : o === '<=' ? x <= y : x >= y; }
  if (typeof a === 'string' && typeof b === 'string') return o === '<' ? a < b : o === '>' ? a > b : o === '<=' ? a <= b : a >= b;
  if ((a instanceof List && b instanceof List) || (a instanceof Tup && b instanceof Tup)) { for (let i = 0; i < Math.min(a.a.length, b.a.length); i++) if (!(yield* eq(a.a[i], b.a[i]))) return yield* cmp2(o, a.a[i], b.a[i]); return yield* cmp2(o, a.a.length, b.a.length); }
  if (a instanceof PSet && b instanceof PSet) { const s = (p, q) => p.a.every((x) => q.has(x)); return o === '<=' ? s(a, b) : o === '>=' ? s(b, a) : o === '<' ? s(a, b) && a.m.size < b.m.size : s(b, a) && b.m.size < a.m.size; }
  if (a instanceof Obj) { const m = a.cls.look(`__${OPN[o]}__`); if (m) return truth0(yield* call(m, [a, b])); } if (b instanceof Obj) { const m = b.cls.look(`__${OPN[FLIP[o]]}__`); if (m) return truth0(yield* call(m, [b, a])); }
  err('TypeError', `'${o}' not supported between instances of '${tname(a)}' and '${tname(b)}'`);
}
function* has(c, x) { if (typeof c === 'string') { if (typeof x !== 'string') err('TypeError', `'in <string>' requires string as left operand, not ${tname(x)}`); return c.includes(x); } if (c instanceof Dict || c instanceof PSet) return c.has(x); if (c instanceof Range) return isNum(x) && c.a.includes(nv(x)); if (c instanceof Obj && c.cls.look('__contains__')) return yield* truth(yield* call(c.cls.look('__contains__'), [c, x])); if (seq(c)) { for (const y of c.a) if (yield* eq(x, y)) return true; return false; } const it = yield* iter(c, `argument of type '${tname(c)}' is not iterable`); for (let r; (r = yield* it.next()); ) if (yield* eq(x, r.v)) return true; return false; }
const truth0 = (x) => !(x === null || x === false || x === 0 || x === '' || (x instanceof Fl && x.v === 0) || (seq(x) && !x.a.length) || (x instanceof Dict && !x.size) || (x instanceof PSet && !x.m.size) || (x instanceof Range && !x.n));
function* truth(x) { if (x instanceof Obj) { let m = x.cls.look('__bool__'); if (m) return yield* call(m, [x]); m = x.cls.look('__len__'); if (m) return (yield* call(m, [x])) !== 0; return true; } return truth0(x); }

/* ---------- walking through things ---------- */
const arrIt = (a, name) => { let i = 0; return new It(function* () { return i < a.length ? { v: a[i++] } : null; }, name); };
function* iter(x, msg) {
  if (x instanceof It) return x; if (x instanceof List) { let i = 0; return new It(function* () { return i < x.a.length ? { v: x.a[i++] } : null; }, 'list_iterator'); }
  if (x instanceof Tup) return arrIt(x.a, 'tuple_iterator'); if (typeof x === 'string') return arrIt([...x], 'str_iterator'); if (x instanceof Range) return arrIt(x.a, 'range_iterator');
  if (x instanceof Dict) { const n = x.size; let i = 0; const ks = x.keys(); return new It(function* () { if (x.size !== n) err('RuntimeError', 'dictionary changed size during iteration'); return i < ks.length ? { v: ks[i++] } : null; }, 'dict_keyiterator'); } if (x instanceof PSet) return arrIt(x.a, 'set_iterator');
  if (x instanceof File) return new It(function* () { const l = rdline(x); return l === '' ? null : { v: l }; });
  if (x instanceof Obj) { const m = x.cls.look('__iter__'); if (m) { const o = yield* call(m, [x]); if (o instanceof Obj && o.cls.look('__next__')) { const nx = o.cls.look('__next__'); return new It(function* () { try { return { v: yield* call(nx, [o]) }; } catch (e) { if (e instanceof PyErr && e.obj.cls.is(E.StopIteration)) return null; throw e; } }); } return yield* iter(o); } const g = x.cls.look('__getitem__'); if (g) { let i = 0; return new It(function* () { try { return { v: yield* call(g, [x, i++]) }; } catch (e) { if (e instanceof PyErr && e.obj.cls.is(E.IndexError)) return null; throw e; } }); } }
  err('TypeError', msg || `'${tname(x)}' object is not iterable`);
}
function* arr(x, msg) { if (seq(x) || x instanceof PSet || x instanceof Range) return [...x.a]; const it = yield* iter(x, msg), o = []; for (let r; (r = yield* it.next()); ) { o.push(r.v); if (o.length > 200000) err('RuntimeError', 'this list would never end'); } return o; }
const rdline = (f) => { if (f.closed) err('ValueError', 'I/O operation on closed file.'); const s = f.io.files[f.name], i = s.indexOf('\n', f.p), e = i < 0 ? s.length : i + 1, r = s.slice(f.p, e); f.p = e; return r; };
function* msort(a, lt) { if (a.length < 2) return a; const m = a.length >> 1, l = yield* msort(a.slice(0, m), lt), r = yield* msort(a.slice(m), lt), o = []; let i = 0, j = 0; while (i < l.length && j < r.length) o.push((yield* lt(r[j], l[i])) ? r[j++] : l[i++]); return [...o, ...l.slice(i), ...r.slice(j)]; }
function* sorted(a, kw) { const k = kw.key && kw.key !== null ? kw.key : null, ks = []; for (const x of a) ks.push([k ? yield* call(k, [x]) : x, x]); const rev = kw.reverse !== undefined && truth0(kw.reverse); if (rev) ks.reverse(); const r = (yield* msort(ks, function* (p, q) { return yield* cmp2('<', p[0], q[0]); })).map((x) => x[1]); return rev ? r.reverse() : r; }

/* ---------- calling ---------- */
let LIM = null; // the running machine: output, files, step counter, call depth
export function* call(f, a, kw = {}) {
  if (f instanceof Bound) return yield* call(f.f, [f.self, ...a], kw);
  if (f instanceof Bi) { if (f.nokw && Object.keys(kw).length) err('TypeError', `${f.name}() takes no keyword arguments`); return yield* f.f(a, kw); }
  if (f instanceof Wrap) return yield* call(f.f, a, kw);
  if (f instanceof Func) {
    const env = new Env(f.env, f), ps = f.params; let i = 0; const kws = { ...kw }; const pos = ps.filter((p) => !p.star && !p.kwo);
    for (const p of ps) {
      if (p.star === 1) { env.v.set(p.n, new Tup(a.slice(i))); i = a.length; } else if (p.star === 2) { const d = new Dict(); for (const k in kws) { d.set(k, kws[k]); delete kws[k]; } env.v.set(p.n, d); }
      else if (!p.kwo && i < a.length) { if (p.n in kws) err('TypeError', `${f.name}() got multiple values for argument '${p.n}'`); env.v.set(p.n, a[i++]); } else if (p.n in kws) { env.v.set(p.n, kws[p.n]); delete kws[p.n]; } else if (f.defs.has(p.n)) env.v.set(p.n, f.defs.get(p.n));
    }
    if (i < a.length) { const d = pos.filter((p) => p.d).length; err('TypeError', `${f.name}() takes ${d ? `from ${pos.length - d} to ${pos.length}` : pos.length} positional argument${pos.length === 1 && !d ? '' : 's'} but ${a.length} ${a.length === 1 ? 'was' : 'were'} given`); }
    const un = Object.keys(kws)[0]; if (un) err('TypeError', `${f.name}() got an unexpected keyword argument '${un}'`);
    const miss = pos.filter((p) => !env.v.has(p.n)).map((p) => `'${p.n}'`); if (miss.length) err('TypeError', `${f.name}() missing ${miss.length} required positional argument${miss.length > 1 ? 's' : ''}: ${miss.length > 1 ? miss.slice(0, -1).join(', ') + (miss.length > 2 ? ',' : '') + ' and ' + miss.at(-1) : miss[0]}`);
    if (f.expr) return yield* ev(f.expr, env);
    if (f.gen) { const g = body(f, env); let done = false; return new It(function* (send) { if (done) return null; for (;;) { const r = g.next(send); send = undefined; if (r.done) { done = true; return null; } if (r.value && r.value.y) return { v: r.value.v }; yield r.value; } }, 'generator'); }
    return yield* body(f, env);
  }
  if (f instanceof Cls) {
    if (f.is(E.BaseException)) { const o = newErr(f, ...a); const m = f.look('__init__'); if (m) yield* call(m, [o, ...a], kw); return o; }
    if (f.make) return f.make(a, kw);
    const ab = f.mro.flatMap((c) => [...c.d].filter(([k, v]) => v instanceof Func && v.abs && f.look(k) === v).map(([k]) => k)); if (ab.length) err('TypeError', `Can't instantiate abstract class ${f.name} without an implementation for abstract method${ab.length > 1 ? 's' : ''} ${ab.map((x) => `'${x}'`).join(', ')}`);
    const o = new Obj(f), m = f.look('__init__'); if (m) { const r = yield* call(m, [o, ...a], kw); if (r !== null) err('TypeError', `__init__() should return None, not '${tname(r)}'`); } else if (a.length || Object.keys(kw).length) err('TypeError', `${f.name}() takes no arguments`); return o;
  }
  if (f instanceof Obj) { const m = f.cls.look('__call__'); if (m) return yield* call(m, [f, ...a], kw); }
  err('TypeError', `'${tname(f)}' object is not callable`);
}
function* body(f, env) {
  if (++LIM.depth > 400) { LIM.depth = 0; err('RecursionError', 'maximum recursion depth exceeded'); }
  yield { call: f.name, env }; const r = yield* block(f.body, env); LIM.depth--; const v = r instanceof Flow && r.k === 'return' ? r.v : null; yield { ret: f.name, v, env }; return v;
}

export class Env {
  constructor(up, f) { this.up = up; this.f = f; this.v = new Map(); this.glob = up ? up.glob : this; this.loc = f?.loc; this.g = f?.g; this.nl = f?.nl; }
  get(n) { if (this.g?.has(n)) return this.glob.get(n); for (let e = this; e; e = e.up) { if (e.v.has(n)) return e.v.get(n); if (e.loc?.has(n) && e === this) err('UnboundLocalError', `cannot access local variable '${n}' where it is not associated with a value`); } if (BI.has(n)) return BI.get(n); const near = close(n, this); err('NameError', `name '${n}' is not defined${near ? `. Did you mean: '${near}'?` : ''}`); }
  set(n, v) { if (this.g?.has(n)) return this.glob.v.set(n, v); if (this.nl?.has(n)) for (let e = this.up; e; e = e.up) if (e.v.has(n)) return e.v.set(n, v); this.v.set(n, v); }
}
const close = (n, env) => { const all = []; for (let e = env; e; e = e.up) all.push(...e.v.keys()); all.push(...BI.keys()); let best = null, bd = n.length < 4 ? 2 : 3; for (const w of all) { const d = dist(n.toLowerCase(), w.toLowerCase()); if (d < bd) { bd = d; best = w; } } return best; };
const dist = (a, b) => { if (Math.abs(a.length - b.length) > 2) return 9; let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[b.length]; };

/* ---------- attributes ---------- */
function* attr(o, n) {
  if (o instanceof Obj) { if (o.d.has(n)) return o.d.get(n); const m = o.cls.look(n); if (m !== undefined) return m instanceof Prop ? yield* call(m.g, [o]) : m instanceof Wrap ? (m.k === 'c' ? new Bound(m.f, o.cls) : m.f) : m instanceof Func || (m instanceof Bi && !m.type) ? new Bound(m, o) : m; if (n === '__class__') return o.cls; if (n === '__dict__') { const d = new Dict(); o.d.forEach((v, k) => d.set(k, v)); return d; } if (n === 'args' && o.args) return new Tup(o.args); const g = o.cls.look('__getattr__'); if (g) return yield* call(g, [o, n]); err('AttributeError', `'${o.cls.name}' object has no attribute '${n}'${sug(n, [...o.d.keys(), ...o.cls.mro.flatMap((c) => [...c.d.keys()])])}`); }
  if (o instanceof Cls) { if (n === '__name__') return o.name; const m = o.look(n); if (m !== undefined) return m instanceof Wrap ? (m.k === 'c' ? new Bound(m.f, o) : m.f) : m; err('AttributeError', `type object '${o.name}' has no attribute '${n}'`); }
  if (o instanceof Super) { const i = o.self.cls.mro.indexOf(o.cls); for (const c of o.self.cls.mro.slice(i + 1)) if (c.d.has(n)) { const m = c.d.get(n); return m instanceof Prop ? yield* call(m.g, [o.self]) : new Bound(m, o.self); } if (n === '__init__') return new Bi('__init__', function* (a) { if (o.self.args) o.self.args = a; return null; }); err('AttributeError', `'super' object has no attribute '${n}'`); }
  if (o instanceof Mod) { if (o.d[n] !== undefined) return o.d[n]; err('AttributeError', `module '${o.name}' has no attribute '${n}'`); }
  if (o instanceof Func) { if (n === '__name__') return o.name; if (n === '__doc__') return o.body?.[0]?.k === 'expr' && o.body[0].e.k === 'const' ? o.body[0].e.v : null; if (o.d.has(n)) return o.d.get(n); }
  if (o instanceof Bi && n === '__name__') return o.name; if (o instanceof Tup && o.nt) { const i = o.nt.f.indexOf(n); if (i >= 0) return o.a[i]; if (n === '_asdict') return new Bi(n, function* () { const d = new Dict(); o.nt.f.forEach((k, j) => d.set(k, o.a[j])); return d; }); }
  if (o instanceof File && n === 'name') return o.name; if (o instanceof File && n === 'closed') return o.closed;
  if (o instanceof Bi && o.type && M[o.name]?.[n]) return new Bi(n, function* (a, kw) { return yield* M[o.name][n](a[0], a.slice(1), kw); }); if (o instanceof Bi && o.name === 'dict' && n === 'fromkeys') return new Bi(n, function* (a) { const d = new Dict(); for (const k of yield* arr(a[0])) d.set(k, a[1] ?? null); return d; });
  const k = kind(o), m = M[k]?.[n]; if (m) return new Bound(new Bi(n, function* (a, kw) { return yield* m(a[0], a.slice(1), kw); }), o);
  err('AttributeError', `'${tname(o)}' object has no attribute '${n}'${sug(n, Object.keys(M[k] || {}))}`);
}
const sug = (n, l) => { const w = l.find((x) => dist(n.toLowerCase(), x.toLowerCase()) === 1 || (n === 'push' && x === 'append')); return w ? `. Did you mean: '${w}'?` : ''; };
const kind = (o) => (typeof o === 'string' ? 'str' : o instanceof List ? 'list' : o instanceof Dict ? 'dict' : o instanceof PSet ? 'set' : o instanceof Tup ? 'tuple' : o instanceof File ? 'file' : o instanceof It ? 'gen' : o instanceof Fl ? 'float' : '');
const idx = (i, n, what) => { if (!isInt(i)) err('TypeError', `${what} indices must be integers or slices, not ${tname(i)}`); i = Number(i); if (i < 0) i += n; if (i < 0 || i >= n) err('IndexError', `${what === 'string' ? 'string' : what} index out of range`); return i; };
class Sl { constructor(a, b, s) { this.a = a; this.b = b; this.s = s; } ix(n) { for (const x of [this.a, this.b, this.s]) if (x !== null && !isInt(x)) err('TypeError', 'slice indices must be integers or None or have an __index__ method'); const s = this.s === null ? 1 : Number(this.s); if (!s) err('ValueError', 'slice step cannot be zero'); const c = (v, d) => (v === null ? d : ((v = Number(v)), v < 0 ? Math.max(v + n, s < 0 ? -1 : 0) : Math.min(v, s < 0 ? n - 1 : n))), o = []; const a = c(this.a, s < 0 ? n - 1 : 0), b = c(this.b, s < 0 ? -1 : n); for (let i = a; s > 0 ? i < b : i > b; i += s) o.push(i); o.st = a; o.en = Math.max(a, b); return o; } }
function* item(o, i) {
  if (typeof o === 'string') { const a = [...o]; if (i instanceof Sl) return i.ix(a.length).map((j) => a[j]).join(''); if (!isInt(i)) err('TypeError', `string indices must be integers, not '${tname(i)}'`); return a[idx(i, a.length, 'string')]; }
  if (o instanceof List || o instanceof Tup) { if (i instanceof Sl) { const r = i.ix(o.a.length).map((j) => o.a[j]); return o instanceof List ? new List(r) : new Tup(r); } return o.a[idx(i, o.a.length, tname(o).replace('collections.', ''))]; }
  if (o instanceof Dict) { if (o.has(i)) return o.get(i); if (o.kind === 'Counter') return 0; if (o.df) { const v = yield* call(o.df, []); o.set(i, v); return v; } err('KeyError', i); } if (o instanceof Range) return i instanceof Sl ? new List(i.ix(o.n).map((j) => o.a[j])) : o.a[idx(i, o.n, 'range object')];
  if (o instanceof Obj) { const m = o.cls.look('__getitem__'); if (m) return yield* call(m, [o, i]); } err('TypeError', `'${tname(o)}' object is not subscriptable`);
}
function* put(t, v, env) {
  if (t.k === 'name') return env.set(t.n, v);
  if (t.k === 'attr') { const o = yield* ev(t.o, env); if (o instanceof Obj) { const p = o.cls.look(t.n); if (p instanceof Prop) { if (!p.s) err('AttributeError', `property '${t.n}' of '${o.cls.name}' object has no setter`); return yield* call(p.s, [o, v]); } o.d.set(t.n, v); return; } if (o instanceof Cls || o instanceof Func) { o.d.set(t.n, v); return; } err('AttributeError', `'${tname(o)}' object has no attribute '${t.n}'`); }
  if (t.k === 'sub') { const o = yield* ev(t.o, env), i = yield* ev(t.i, env); if (o instanceof List) { if (i instanceof Sl) { const x = i.ix(o.a.length), a = yield* arr(v); if (i.s === null) o.a.splice(x.st, x.length, ...a); else x.forEach((j, k) => (o.a[j] = a[k])); } else { let j = Number(i); if (!isInt(i)) idx(i, 0, 'list'); if (j < 0) j += o.a.length; if (j < 0 || j >= o.a.length) err('IndexError', 'list assignment index out of range'); o.a[j] = v; } return; } if (o instanceof Dict) { o.set(i, v); return; } if (o instanceof Obj && o.cls.look('__setitem__')) { yield* call(o.cls.look('__setitem__'), [o, i, v]); return; } err('TypeError', `'${tname(o)}' object does not support item assignment`); }
  if (t.k === 'tuple' || t.k === 'list') { const a = yield* arr(v, `cannot unpack non-iterable ${tname(v)} object`), n = t.a.length, s = t.a.findIndex((x) => x.k === 'star'); if (s < 0) { if (a.length > n) err('ValueError', `too many values to unpack (expected ${n}${v instanceof It || typeof v === 'string' ? '' : `, got ${a.length}`})`); if (a.length < n) err('ValueError', `not enough values to unpack (expected ${n}, got ${a.length})`); for (let i = 0; i < n; i++) yield* put(t.a[i], a[i], env); return; } const m = a.length - n + 1; if (m < 0) err('ValueError', `not enough values to unpack (expected at least ${n - 1}, got ${a.length})`); for (let i = 0; i < n; i++) yield* put(i === s ? t.a[i].e : t.a[i], i < s ? a[i] : i === s ? new List(a.slice(s, s + m)) : a[i + m - 1], env); }
}

/* ---------- expressions ---------- */
function* args(as, env) { const o = []; for (const x of as) if (x.k === 'star') o.push(...(yield* arr(yield* ev(x.e, env)))); else o.push(yield* ev(x, env)); return o; }
function* ev(n, env) {
  switch (n.k) {
    case 'const': return n.v; case 'name': return env.get(n.n);
    case 'fstr': { let s = ''; for (const p of n.ps) { if (typeof p === 'string') { s += p; continue; } let v = yield* ev(p.e, env), sp = ''; for (const q of p.spec) sp += typeof q === 'string' ? q : yield* str(yield* ev(q.e, env)); if (p.cv === 'r') v = yield* repr(v); else if (p.cv === 's') v = yield* str(v); if (v instanceof Obj) { const m = v.cls.look('__format__'); v = m ? yield* call(m, [v, sp]) : yield* str(v); if (m) sp = ''; } s += sp ? fmt(v, sp) : yield* str(v); } return s; }
    case 'bin': return yield* bin(n.op, yield* ev(n.a, env), yield* ev(n.b, env));
    case 'un': { const v = yield* ev(n.e, env); if (v instanceof Obj && v.cls.look('__neg__')) return yield* call(v.cls.look('__neg__'), [v]); if (!isNum(v)) err('TypeError', `bad operand type for unary ${n.op}: '${tname(v)}'`); return n.op === '-' ? (v instanceof Fl ? new Fl(-v.v) : typeof v === 'bigint' ? big(-v) : 0 - Number(v)) : n.op === '~' ? -Number(v) - 1 : typeof v === 'boolean' ? Number(v) : v; }
    case 'and': { const a = yield* ev(n.a, env); return (yield* truth(a)) ? yield* ev(n.b, env) : a; } case 'or': { const a = yield* ev(n.a, env); return (yield* truth(a)) ? a : yield* ev(n.b, env); } case 'not': return !(yield* truth(yield* ev(n.e, env)));
    case 'cmp': { let a = yield* ev(n.a, env), r = true; for (const [o, x] of n.ops) { const b = yield* ev(x, env); r = yield* cmp2(o, a, b); if (!r) return r; a = b; } return r; }
    case 'tern': return (yield* truth(yield* ev(n.c, env))) ? yield* ev(n.a, env) : yield* ev(n.b, env);
    case 'walrus': { const v = yield* ev(n.e, env); env.set(n.n, v); return v; }
    case 'tuple': return new Tup(yield* args(n.a, env)); case 'list': return new List(yield* args(n.a, env)); case 'set': return new PSet(yield* args(n.a, env));
    case 'dict': { const d = new Dict(); for (const [k, v] of n.es) { if (k === null) { for (const [a, b] of (yield* ev(v, env)).m.values()) d.set(a, b); } else { const a = yield* ev(k, env); d.set(a, yield* ev(v, env)); } } return d; }
    case 'slice': return new Sl(n.a ? yield* ev(n.a, env) : null, n.b ? yield* ev(n.b, env) : null, n.s ? yield* ev(n.s, env) : null);
    case 'sub': return yield* item(yield* ev(n.o, env), yield* ev(n.i, env)); case 'attr': return yield* attr(yield* ev(n.o, env), n.n);
    case 'lambda': { const f = yield* func('<lambda>', n.ps, null, env, n.line); f.expr = n.e; return f; }
    case 'call': {
      const f = yield* ev(n.f, env); if (f instanceof Bi && f.name === 'super' && !n.a.length) { let e = env; while (e && !e.f?.cls) e = e.up; return new Super(e.f.cls, e.v.get(e.f.params[0].n)); }
      if (f instanceof Bi && (f.name === 'locals' || f.name === 'globals')) { const d = new Dict(); env.v.forEach((v, k) => d.set(k, v)); return d; }
      const a = yield* args(n.a, env), kw = {}; for (const [k, x] of n.kw) { const v = yield* ev(x, env); if (k === null) for (const [q, w] of v.m.values()) kw[q] = w; else kw[k] = v; }
      const l = LIM.line, r = yield* call(f, a, kw); LIM.line = l; return r;
    }
    case 'comp': { const e2 = new Env(env, null), out = n.t === 'dict' ? new Dict() : []; const go = function* (i, first) { if (i === n.cs.length) { if (n.t === 'dict') { const k = yield* ev(n.e, e2); out.set(k, yield* ev(n.v, e2)); } else if (n.t === 'gen') yield { y: 1, v: yield* ev(n.e, e2) }; else out.push(yield* ev(n.e, e2)); return; } const c = n.cs[i], it = first || (yield* iter(yield* ev(c.it, i ? e2 : env))); for (let r; (r = yield* it.next()); ) { tick(); yield* put(c.t, r.v, e2); let ok = true; for (const q of c.ifs) if (!(yield* truth(yield* ev(q, e2)))) { ok = false; break; } if (ok) yield* go(i + 1); } }; if (n.t === 'gen') { const src = yield* iter(yield* ev(n.cs[0].it, env)), g = go(0, src); return new It(function* () { for (;;) { const r = g.next(); if (r.done) return null; if (r.value?.y) return { v: r.value.v }; yield r.value; } }, 'generator'); } yield* go(0); return n.t === 'list' ? new List(out) : n.t === 'set' ? new PSet(out) : out; }
    case 'yield': { const v = n.e ? yield* ev(n.e, env) : null, s = yield { y: 1, v }; return s === undefined ? null : s; } case 'yfrom': { const it = yield* iter(yield* ev(n.e, env)); for (let r; (r = yield* it.next()); ) yield { y: 1, v: r.v }; return null; }
    case 'star': err('SyntaxError', "can't use starred expression here");
  }
}
const tick = () => { if (++LIM.steps > LIM.max) { const e = new PyErr(newErr('RuntimeError', 'endless'), LIM.line); e.endless = true; throw e; } };
function* func(name, params, body, env, line) {
  const f = new Func(name, params, body, env, new Map(), line); for (const p of params) if (p.d) f.defs.set(p.n, yield* ev(p.d, env));
  if (body) { const as = new Set(), g = new Set(), nl = new Set(); const names = (t) => { if (t.k === 'name') as.add(t.n); else if (t.k === 'tuple' || t.k === 'list') t.a.forEach((x) => names(x.k === 'star' ? x.e : x)); }; const go = (x) => { if (!x || typeof x !== 'object' || x instanceof Fl) return; if (Array.isArray(x)) return x.forEach(go); if (x.k === 'def' || x.k === 'class') { as.add(x.nm); return; } if (x.k === 'lambda' || x.k === 'comp') { if (x.k === 'comp') x.cs.forEach((c) => go(c.it)); return; } if (x.k === 'yield' || x.k === 'yfrom') f.gen = true; if (x.k === 'assign') x.ts.forEach(names); if (x.k === 'aug') names(x.t); if (x.k === 'for') names(x.v); if (x.k === 'walrus') as.add(x.n); if (x.k === 'with') x.w.forEach((w) => w.as && names(w.as)); if (x.k === 'try') x.h.forEach((h) => h.as && as.add(h.as)); if (x.k === 'import') x.ms.forEach(([m, a]) => as.add(a || m)); if (x.k === 'global') x.ns.forEach((q) => g.add(q)); if (x.k === 'nonlocal') x.ns.forEach((q) => nl.add(q)); for (const k in x) if (k !== 'line') go(x[k]); }; go(body); for (const q of [...g, ...nl]) as.delete(q); f.loc = as; f.g = g; f.nl = nl; }
  return f;
}

/* ---------- statements ---------- */
function* block(b, env) { for (const s of b) { const r = yield* st(s, env); if (r instanceof Flow) return r; } }
function* st(n, env) {
  LIM.line = n.line; tick(); const at = (line = n.line) => { LIM.line = line; return { line, env, n }; };
  try {
    switch (n.k) {
      case 'expr': yield at(); yield* ev(n.e, env); return; case 'pass': yield at(); return;
      case 'assign': { yield at(); const v = yield* ev(n.e, env); for (const t of n.ts) yield* put(t, v, env); return; }
      case 'aug': { yield at(); const a = yield* ev(n.t, env), b = yield* ev(n.e, env); if (a instanceof List && n.op === '+') { a.a.push(...(yield* arr(b))); yield* put(n.t, a, env); return; } if (a instanceof Obj && n.op === '+' && a.cls.look('__iadd__')) { yield* put(n.t, yield* call(a.cls.look('__iadd__'), [a, b]), env); return; } let v; try { v = yield* bin(n.op, a, b); } catch (e) { if (e instanceof PyErr && /^unsupported/.test(e.obj.args[0])) e.obj.args[0] = e.obj.args[0].replace(/for (\S+)( or pow\(\))?:/, 'for $1=:'); throw e; } yield* put(n.t, v, env); return; }
      case 'if': { yield at(); const c = yield* truth(yield* ev(n.c, env)); yield { cond: c, line: n.line }; return yield* block(c ? n.b : n.e || [], env); }
      case 'while': for (;;) { yield at(); tick(); const c = yield* truth(yield* ev(n.c, env)); yield { cond: c, line: n.line }; if (!c) return n.e ? yield* block(n.e, env) : undefined; const r = yield* block(n.b, env); if (r) { if (r.k === 'break') return; if (r.k === 'return') return r; } }
      case 'for': { yield at(); const it = yield* iter(yield* ev(n.it, env)); let i = 0; for (;;) { LIM.line = n.line; const r = yield* it.next(); if (!r) break; if (i++) yield at(); tick(); yield* put(n.v, r.v, env); const q = yield* block(n.b, env); if (q) { if (q.k === 'break') return; if (q.k === 'return') return q; } } return n.e ? yield* block(n.e, env) : undefined; }
      case 'break': case 'continue': yield at(); return new Flow(n.k); case 'return': yield at(); return new Flow('return', n.e ? yield* ev(n.e, env) : null);
      case 'def': { yield at(); let f = yield* func(n.nm, n.ps, n.b, env, n.line); for (const d of (n.dec || []).toReversed()) f = yield* deco(d, f, env); if (f !== undefined) env.set(n.nm, f); return; }
      case 'class': { yield at(); const bs = []; for (const b of n.bs) { const c = yield* ev(b, env); if (!(c instanceof Cls)) err('TypeError', 'the base must be a class'); bs.push(c); } const c = new Cls(n.nm, bs.length ? bs : [object]), e2 = new Env(env, null); yield* block(n.b, e2); for (const [k, v] of e2.v) { c.d.set(k, v); for (const f of [v, v?.g, v?.s, v?.f]) if (f instanceof Func) f.cls ||= c; } if (n.b.some((x) => x.k === 'pass' && 0)) return; let o = c; for (const d of (n.dec || []).toReversed()) o = yield* call(yield* ev(d, env), [o]); c.ann = n.b; env.set(n.nm, o); return; }
      case 'global': case 'nonlocal': return;
      case 'del': yield at(); for (const t of n.ts) { if (t.k === 'name') { if (!env.v.delete(t.n)) env.get(t.n); } else if (t.k === 'attr') (yield* ev(t.o, env)).d.delete(t.n); else { const o = yield* ev(t.o, env), i = yield* ev(t.i, env); if (o instanceof List) { if (i instanceof Sl) { const x = new Set(i.ix(o.a.length)); o.a = o.a.filter((_, j) => !x.has(j)); } else o.a.splice(idx(i, o.a.length, 'list assignment'), 1); } else if (o instanceof Dict) { if (!o.del(i)) err('KeyError', i); } else err('TypeError', `'${tname(o)}' object doesn't support item deletion`); } } return;
      case 'assert': { yield at(); if (!(yield* truth(yield* ev(n.c, env)))) err('AssertionError', ...(n.m ? [yield* ev(n.m, env)] : [])); return; }
      case 'import': yield at(); for (const [m, a] of n.ms) env.set(a || m, mod(m)); return; case 'from': { yield at(); const m = mod(n.m); for (const [a, b] of n.ns) if (a === '*') for (const k in m.d) env.set(k, m.d[k]); else { if (m.d[a] === undefined) err('ImportError', `cannot import name '${a}' from '${n.m}'`); env.set(b, m.d[a]); } return; }
      case 'raise': { yield at(); if (!n.e) { if (LIM.cur) throw LIM.cur; err('RuntimeError', 'No active exception to reraise'); } let e = yield* ev(n.e, env); if (e instanceof Cls && e.is(E.BaseException)) e = yield* call(e, []); if (!(e instanceof Obj && e.cls.is(E.BaseException))) err('TypeError', 'exceptions must derive from BaseException'); throw new PyErr(e, n.line); }
      case 'try': { yield at(); const d0 = LIM.depth; let r, pend; try { try { r = yield* block(n.b, env); } catch (e) { const x = back(e); if (!(x instanceof PyErr) || x.endless) throw x; LIM.depth = d0; x.line ??= LIM.line; let hit = null; for (const h of n.h) { if (!h.c) { hit = h; break; } const c = yield* ev(h.c, env); if ((c instanceof Tup ? c.a : [c]).some((k) => x.obj.cls.is(k))) { hit = h; break; } } if (!hit) throw x; yield { line: hit.line, env, caught: x }; if (hit.as) env.set(hit.as, x.obj); const p = LIM.cur; LIM.cur = x; r = yield* block(hit.b, env); LIM.cur = p; if (hit.as) env.v.delete(hit.as); if (n.f) { const q = yield* block(n.f, env); if (q) return q; } return r; } if (!r && n.e) r = yield* block(n.e, env); } catch (e) { pend = e; } if (n.f) { const q = yield* block(n.f, env); if (q) return q; } if (pend) throw pend; return r; }
      case 'with': { yield at(); const cs = []; for (const w of n.w) { const c = yield* ev(w.e, env); let v = c; if (c instanceof Obj) { const m = c.cls.look('__enter__'); if (!m) err('TypeError', `'${tname(c)}' object does not support the context manager protocol`); v = yield* call(m, [c]); } cs.push(c); if (w.as) yield* put(w.as, v, env); } let r; try { r = yield* block(n.b, env); } catch (e) { let sw = false; for (const c of cs.reverse()) if (c instanceof File) c.closed = true; else if (e instanceof PyErr) sw = truth0(yield* call(c.cls.look('__exit__'), [c, e.obj.cls, e.obj, null])); if (!sw) throw e; return; } for (const c of cs.reverse()) if (c instanceof File) c.closed = true; else yield* call(c.cls.look('__exit__'), [c, null, null, null]); return r; }
    }
  } catch (e) { const x = back(e); if (x instanceof PyErr) x.line ??= LIM.line; throw x; }
}
const back = (e) => (e instanceof RangeError ? new PyErr(newErr('RecursionError', 'maximum recursion depth exceeded'), LIM.line) : e);
function* deco(d, f, env) {
  if (d.k === 'name' && d.n === 'property') return new Prop(f); if (d.k === 'name' && d.n === 'staticmethod') return new Wrap('s', f); if (d.k === 'name' && d.n === 'classmethod') return new Wrap('c', f);
  if (d.k === 'attr' && d.n === 'setter') { const p = env.v.get(d.o.n); const q = new Prop(p.g); q.s = f; env.set(d.o.n, q); return undefined; } return yield* call(yield* ev(d, env), [f]);
}

/* ---------- methods ---------- */
const need1 = (a, n, f) => { if (a.length !== n) err('TypeError', n === 1 ? `${f}() takes exactly one argument (${a.length} given)` : `${f}() takes ${n} arguments (${a.length} given)`); };
const S = (x, f) => (typeof x === 'string' ? x : err('TypeError', `${f}() argument must be str, not ${tname(x)}`));
const pad = (fn) => function* (s, [w, f = ' ']) { return fn(s, Math.max(0, Number(w) - [...s].length), f); };
const strip = (s, c, l, r) => { const t = c == null ? null : new Set(c), h = (x) => (t ? t.has(x) : /\s/.test(x)); let i = 0, j = s.length; if (l) while (i < j && h(s[i])) i++; if (r) while (j > i && h(s[j - 1])) j--; return s.slice(i, j); };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
const M = {
  str: {
    *upper(s) { return s.toUpperCase(); }, *lower(s) { return s.toLowerCase(); }, *casefold(s) { return s.toLowerCase(); }, *capitalize(s) { return cap(s); }, *title(s) { return s.toLowerCase().replace(/\p{L}+/gu, (w) => w[0].toUpperCase() + w.slice(1)); }, *swapcase(s) { return [...s].map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join(''); },
    *strip(s, [c]) { return strip(s, c, 1, 1); }, *lstrip(s, [c]) { return strip(s, c, 1, 0); }, *rstrip(s, [c]) { return strip(s, c, 0, 1); },
    *split(s, [d = null, n = -1], kw = {}) { n = Number(kw.maxsplit ?? n); if (d === null) { const t = s.trim(); if (!t) return new List([]); const p = t.split(/\s+/); return new List(p); } if (d === '') err('ValueError', 'empty separator'); const p = s.split(d); return new List(n >= 0 && p.length > n + 1 ? [...p.slice(0, n), p.slice(n).join(d)] : p); }, *rsplit(s, [d, n = -1]) { const p = s.split(d); return new List(n >= 0 && p.length > n + 1 ? [p.slice(0, p.length - n).join(d), ...p.slice(p.length - n)] : p); }, *splitlines(s) { const p = s.split('\n'); if (p.at(-1) === '') p.pop(); return new List(p); },
    *join(s, a) { need1(a, 1, 'str.join'); const x = yield* arr(a[0], 'can only join an iterable'); x.forEach((v, i) => typeof v === 'string' || err('TypeError', `sequence item ${i}: expected str instance, ${tname(v)} found`)); return x.join(s); },
    *replace(s, [a, b, n = -1]) { S(a, 'replace'); S(b, 'replace'); if (n < 0) return s.split(a).join(b); const p = s.split(a); return p.slice(0, n + 1).join(b) + (p.length > n + 1 ? a + p.slice(n + 1).join(a) : ''); }, *count(s, [x]) { return x ? s.split(x).length - 1 : s.length + 1; }, *find(s, [x, i = 0]) { return s.indexOf(x, i); }, *rfind(s, [x]) { return s.lastIndexOf(x); }, *index(s, [x]) { const i = s.indexOf(x); return i < 0 ? err('ValueError', 'substring not found') : i; },
    *startswith(s, [x]) { return (x instanceof Tup ? x.a : [x]).some((y) => s.startsWith(y)); }, *endswith(s, [x]) { return (x instanceof Tup ? x.a : [x]).some((y) => s.endsWith(y)); }, *removeprefix(s, [x]) { return s.startsWith(x) ? s.slice(x.length) : s; }, *removesuffix(s, [x]) { return x && s.endsWith(x) ? s.slice(0, -x.length) : s; },
    *isdigit(s) { return /^\d+$/.test(s); }, *isnumeric(s) { return /^\d+$/.test(s); }, *isdecimal(s) { return /^\d+$/.test(s); }, *isalpha(s) { return /^\p{L}+$/u.test(s); }, *isalnum(s) { return /^[\p{L}\p{N}]+$/u.test(s); }, *isspace(s) { return /^\s+$/.test(s); }, *isupper(s) { return /\p{Lu}/u.test(s) && s === s.toUpperCase(); }, *islower(s) { return /\p{Ll}/u.test(s) && s === s.toLowerCase(); }, *isidentifier(s) { return /^[\p{L}_][\p{L}\p{N}_]*$/u.test(s); }, *istitle(s) { return s === (yield* M.str.title(s)) && /\p{L}/u.test(s); },
    ljust: pad((s, n, f) => s + f.repeat(n)), rjust: pad((s, n, f) => f.repeat(n) + s), center: pad((s, n, f) => { const l = n >> 1 ? Math.floor(n / 2) + (n & 1 && (s.length + n) & 1 ? 1 : 0) : (n & 1 && (s.length + n) & 1 ? 1 : 0); return f.repeat(l) + s + f.repeat(n - l); }), *zfill(s, [n]) { const g = /^[+-]/.test(s) ? s[0] : ''; return g + s.slice(g.length).padStart(Number(n) - g.length, '0'); },
    *format(s, a, kw) { let i = 0; return s.replace(/\{\{|\}\}|\{([^{}:!]*)(?:!([rs]))?(?::([^{}]*))?\}/g, (m, k, c, f) => { if (m === '{{') return '{'; if (m === '}}') return '}'; let v = k === '' ? a[i++] : /^\d+$/.test(k) ? a[+k] : kw[k]; if (v === undefined) err(k === '' || /^\d+$/.test(k) ? 'IndexError' : 'KeyError', k === '' || /^\d+$/.test(k) ? 'Replacement index out of range for positional args tuple' : k); if (c === 'r') v = text(v); return fmt(v instanceof Obj ? run1(str(v)) : v, f); }); }, *encode(s) { return s; }, *partition(s, [d]) { const i = s.indexOf(d); return new Tup(i < 0 ? [s, '', ''] : [s.slice(0, i), d, s.slice(i + d.length)]); }, *translate(s, [d]) { return [...s].map((c) => { const v = d.get(c.codePointAt(0)); return v === undefined ? c : v ?? ''; }).join(''); },
  },
  list: {
    *append(l, a) { if (a.length !== 1) err('TypeError', `list.append() takes exactly one argument (${a.length} given)`); l.a.push(a[0]); return null; }, *extend(l, [x]) { l.a.push(...(yield* arr(x))); return null; }, *insert(l, [i, x]) { l.a.splice(Number(i) < 0 ? Math.max(0, l.a.length + Number(i)) : Number(i), 0, x); return null; },
    *pop(l, a) { if (!l.a.length) err('IndexError', l.dq ? 'pop from an empty deque' : 'pop from empty list'); if (!a.length) return l.a.pop(); let i = Number(a[0]); if (i < 0) i += l.a.length; if (i < 0 || i >= l.a.length) err('IndexError', 'pop index out of range'); return l.a.splice(i, 1)[0]; },
    *remove(l, [x]) { for (let i = 0; i < l.a.length; i++) if (yield* eq(l.a[i], x)) { l.a.splice(i, 1); return null; } err('ValueError', 'list.remove(x): x not in list'); }, *index(l, [x]) { for (let i = 0; i < l.a.length; i++) if (yield* eq(l.a[i], x)) return i; err('ValueError', `${text(x)} is not in list`); }, *count(l, [x]) { let n = 0; for (const y of l.a) if (yield* eq(x, y)) n++; return n; },
    *sort(l, a, kw) { l.a = yield* sorted(l.a, kw); return null; }, *reverse(l) { l.a.reverse(); return null; }, *copy(l) { return new List([...l.a]); }, *clear(l) { l.a.length = 0; return null; }, *appendleft(l, [x]) { if (!l.dq) err('AttributeError', "'list' object has no attribute 'appendleft'"); l.a.unshift(x); return null; }, *popleft(l) { if (!l.dq) err('AttributeError', "'list' object has no attribute 'popleft'"); if (!l.a.length) err('IndexError', 'pop from an empty deque'); return l.a.shift(); },
  },
  tuple: { *count(t, a) { return yield* M.list.count(t, a); }, *index(t, [x]) { for (let i = 0; i < t.a.length; i++) if (yield* eq(t.a[i], x)) return i; err('ValueError', 'tuple.index(x): x not in tuple'); } },
  dict: {
    *get(d, [k, v = null]) { return d.has(k) ? d.get(k) : v; }, *keys(d) { const l = new List(d.keys()); return view(l, 'dict_keys'); }, *values(d) { return view(new List(d.vals()), 'dict_values'); }, *items(d) { return view(new List([...d.m.values()].map(([k, v]) => new Tup([k, v]))), 'dict_items'); },
    *pop(d, a) { if (d.has(a[0])) { const v = d.get(a[0]); d.del(a[0]); return v; } if (a.length > 1) return a[1]; err('KeyError', a[0]); }, *popitem(d) { const k = d.keys().at(-1); if (k === undefined) err('KeyError', 'popitem(): dictionary is empty'); const v = d.get(k); d.del(k); return new Tup([k, v]); }, *setdefault(d, [k, v = null]) { if (!d.has(k)) d.set(k, v); return d.get(k); }, *copy(d) { const r = new Dict(); d.m.forEach(([k, v]) => r.set(k, v)); return r; }, *clear(d) { d.m.clear(); return null; },
    *update(d, [x], kw = {}) { if (d.kind === 'Counter') { for (const k of yield* arr(x)) d.set(k, (d.get(k) || 0) + 1); return null; } if (x instanceof Dict) x.m.forEach(([k, v]) => d.set(k, v)); else if (x) for (const p of yield* arr(x)) { const [k, v] = yield* arr(p); d.set(k, v); } for (const k in kw) d.set(k, kw[k]); return null; }, *most_common(d, [n]) { const a = [...d.m.values()].map((e, i) => [e, i]).sort((x, y) => nv(y[0][1]) - nv(x[0][1]) || x[1] - y[1]).map(([e]) => new Tup([...e])); return new List(n === undefined ? a : a.slice(0, Number(n))); },
  },
  set: {
    *add(s, [x]) { s.add(x); return null; }, *remove(s, [x]) { if (!s.del(x)) err('KeyError', x); return null; }, *discard(s, [x]) { s.del(x); return null; }, *pop(s) { const x = s.a[0]; if (!s.m.size) err('KeyError', 'pop from an empty set'); s.del(x); return x; }, *clear(s) { s.m.clear(); return null; }, *copy(s) { return new PSet(s.a); }, *update(s, a) { for (const x of a) (yield* arr(x)).forEach((y) => s.add(y)); return null; },
    *union(s, a) { const r = new PSet(s.a); for (const x of a) (yield* arr(x)).forEach((y) => r.add(y)); return r; }, *intersection(s, [x]) { return yield* bin('&', s, new PSet(yield* arr(x))); }, *difference(s, [x]) { return yield* bin('-', s, new PSet(yield* arr(x))); }, *symmetric_difference(s, [x]) { return yield* bin('^', s, new PSet(yield* arr(x))); }, *issubset(s, [x]) { return yield* cmp2('<=', s, new PSet(yield* arr(x))); }, *issuperset(s, [x]) { return yield* cmp2('>=', s, new PSet(yield* arr(x))); }, *isdisjoint(s, [x]) { return !(yield* bin('&', s, new PSet(yield* arr(x)))).m.size; },
  },
  file: {
    *write(f, [s]) { if (f.closed) err('ValueError', 'I/O operation on closed file.'); if (f.mode[0] === 'r') err('OSError', 'not writable'); if (typeof s !== 'string') err('TypeError', `write() argument must be str, not ${tname(s)}`); f.io.files[f.name] += s; return s.length; }, *writelines(f, [l]) { for (const s of yield* arr(l)) yield* M.file.write(f, [s]); return null; },
    *read(f) { if (f.closed) err('ValueError', 'I/O operation on closed file.'); if (f.mode[0] !== 'r') err('OSError', 'not readable'); const s = f.io.files[f.name].slice(f.p); f.p = f.io.files[f.name].length; return s; }, *readline(f) { return rdline(f); }, *readlines(f) { const o = []; for (let l; (l = rdline(f)); ) o.push(l); return new List(o); }, *close(f) { f.closed = true; return null; }, *seek(f, [n]) { f.p = Number(n); return n; },
  },
  gen: { *send(g, [v]) { const r = yield* g.next(v); return r ? r.v : err('StopIteration'); }, *close(g) { g.next = function* () { return null; }; return null; } },
  float: { *is_integer(x) { return Number.isInteger(x.v); } },
};
const view = (l, n) => { l.view = n; return l; };

/* ---------- built-in functions ---------- */
const cnt = (a) => { const d = new Dict(); d.kind = 'Counter'; for (const x of a) d.set(x, (d.get(x) || 0) + 1); return d; };
const BI = new Map(), bi = (n, f, o) => BI.set(n, new Bi(n, f, o));
const toInt = (x, b) => { if (typeof x === 'string') { const t = x.trim().replace(/_/g, ''); if (b !== undefined && Number(b) !== 10) { const v = parseInt(t.replace(/^0[xb]/i, ''), Number(b)); return Number.isNaN(v) ? err('ValueError', `invalid literal for int() with base ${b}: ${qs(x)}`) : v; } return /^[+-]?\d+$/.test(t) ? big(BigInt(t.replace('+', ''))) : err('ValueError', `invalid literal for int() with base 10: ${qs(x)}`); } if (x instanceof Fl) { if (!Number.isFinite(x.v)) err('OverflowError', 'cannot convert float infinity to integer'); return Math.trunc(x.v) + 0; } if (isInt(x)) return typeof x === 'boolean' ? Number(x) : x; err('TypeError', `int() argument must be a string, a bytes-like object or a real number, not '${tname(x)}'`); };
const ext = (name, o) => bi(name, function* (a, kw) { let l = a; if (a.length === 1) l = yield* arr(a[0]); else if (!a.length) err('TypeError', `${name} expected at least 1 argument, got 0`); if (!l.length) { if ('default' in kw) return kw.default; err('ValueError', `${name}() iterable argument is empty`); } let b, bk; for (const x of l) { const k = kw.key ? yield* call(kw.key, [x]) : x; if (b === undefined || (yield* cmp2(o, k, bk))) { b = x; bk = k; } } return b; });
bi('print', function* (a, kw) { const o = []; for (const x of a) o.push(yield* str(x)); const s = o.join(kw.sep === undefined || kw.sep === null ? ' ' : kw.sep) + (kw.end === undefined || kw.end === null ? '\n' : kw.end); if (kw.file instanceof File) { yield* M.file.write(kw.file, [s]); return null; } LIM.out += s; if (LIM.out.length > 60000) err('RuntimeError', 'too much output'); yield { out: s }; return null; });
bi('input', function* (a) { if (a.length) { const s = yield* str(a[0]); LIM.out += s; yield { out: s }; } const v = LIM.inputs.length ? LIM.inputs.shift() : err('EOFError', 'EOF when reading a line'); LIM.out += v + '\n'; yield { out: v + '\n', typed: true }; return v; });
bi('len', function* (a) { need1(a, 1, 'len'); const x = a[0]; if (typeof x === 'string') return [...x].length; if (seq(x)) return x.a.length; if (x instanceof Dict) return x.size; if (x instanceof PSet) return x.m.size; if (x instanceof Range) return x.n; if (x instanceof Obj && x.cls.look('__len__')) return yield* call(x.cls.look('__len__'), [x]); err('TypeError', `object of type '${tname(x)}' has no len()`); });
bi('range', function* (a) { a.forEach((x) => isInt(x) || err('TypeError', `'${tname(x)}' object cannot be interpreted as an integer`)); if (!a.length) err('TypeError', 'range expected at least 1 argument, got 0'); a = a.map(Number); if (a[2] === 0) err('ValueError', 'range() arg 3 must not be zero'); const r = a.length === 1 ? new Range(0, a[0], 1) : new Range(a[0], a[1], a[2] ?? 1); if (r.n > 2e6) err('RuntimeError', 'this range is too long for the game'); return r; }, { type: 1 });
bi('int', function* ([x = 0, b]) { return x instanceof Obj && x.cls.look('__int__') ? yield* call(x.cls.look('__int__'), [x]) : toInt(x, b); }, { type: 1 }); bi('float', function* ([x = 0]) { if (typeof x === 'string') { const t = x.trim(); if (/^[+-]?inf(inity)?$/i.test(t)) return new Fl(t[0] === '-' ? -Infinity : Infinity); if (/^nan$/i.test(t)) return new Fl(NaN); if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t)) err('ValueError', `could not convert string to float: ${qs(x)}`); return new Fl(Number(t)); } if (!isNum(x)) err('TypeError', `float() argument must be a string or a real number, not '${tname(x)}'`); return new Fl(nv(x)); }, { type: 1 });
bi('str', function* ([x = '']) { return yield* str(x); }, { type: 1 }); bi('bool', function* ([x = false]) { return yield* truth(x); }, { type: 1 }); bi('repr', function* ([x]) { return yield* repr(x); });
bi('list', function* ([x]) { return new List(x === undefined ? [] : yield* arr(x)); }, { type: 1 }); bi('tuple', function* ([x]) { return new Tup(x === undefined ? [] : yield* arr(x)); }, { type: 1 }); bi('set', function* ([x]) { return new PSet(x === undefined ? [] : yield* arr(x)); }, { type: 1 }); bi('frozenset', function* ([x]) { const s = new PSet(x === undefined ? [] : yield* arr(x)); s.fz = true; return s; }, { type: 1 });
bi('dict', function* ([x], kw) { const d = new Dict(); yield* M.dict.update(d, [x], kw); return d; }, { type: 1 });
bi('sum', function* ([x, s = 0]) { let t = s; for (const y of yield* arr(x)) t = yield* bin('+', t, y); return t; }); ext('min', '<'); ext('max', '>'); bi('abs', function* ([x]) { if (x instanceof Obj && x.cls.look('__abs__')) return yield* call(x.cls.look('__abs__'), [x]); if (!isNum(x)) err('TypeError', `bad operand type for abs(): '${tname(x)}'`); return x instanceof Fl ? new Fl(Math.abs(x.v)) : x < 0 ? -x : Number(x); });
bi('round', function* ([x, n]) { if (!isNum(x)) err('TypeError', `type ${tname(x)} doesn't define __round__ method`); const v = nv(x); if (n === undefined || n === null) { const f = Math.floor(v), d = v - f; return d < 0.5 ? f : d > 0.5 ? f + 1 : f % 2 ? f + 1 : f; } if (!(x instanceof Fl)) return n >= 0 ? x : Math.round(v / 10 ** -n) * 10 ** -n; const s = Number(fixed(Math.abs(v), Math.max(0, Number(n)))); return new Fl(v < 0 ? -s : s); });
bi('sorted', function* ([x], kw) { return new List(yield* sorted(yield* arr(x), kw)); }); bi('reversed', function* ([x]) { return arrIt((yield* arr(x instanceof Dict ? new List(x.keys()) : x)).reverse(), 'list_reverseiterator'); });
bi('enumerate', function* ([x, s = 0], kw) { let i = Number(kw.start ?? s); const it = yield* iter(x); return new It(function* () { const r = yield* it.next(); return r && { v: new Tup([i++, r.v]) }; }, 'enumerate'); }, { type: 1 });
bi('zip', function* (a) { const its = []; for (const x of a) its.push(yield* iter(x)); return new It(function* () { const o = []; for (const t of its) { const r = yield* t.next(); if (!r) return null; o.push(r.v); } return its.length ? { v: new Tup(o) } : null; }, 'zip'); }, { type: 1 });
bi('map', function* ([f, ...xs]) { const its = []; for (const x of xs) its.push(yield* iter(x)); return new It(function* () { const o = []; for (const t of its) { const r = yield* t.next(); if (!r) return null; o.push(r.v); } return { v: yield* call(f, o) }; }, 'map'); }, { type: 1 });
bi('filter', function* ([f, x]) { const it = yield* iter(x); return new It(function* () { for (let r; (r = yield* it.next()); ) if (yield* truth(f === null ? r.v : yield* call(f, [r.v]))) return r; return null; }, 'filter'); }, { type: 1 });
bi('any', function* ([x]) { const it = yield* iter(x); for (let r; (r = yield* it.next()); ) if (yield* truth(r.v)) return true; return false; }); bi('all', function* ([x]) { const it = yield* iter(x); for (let r; (r = yield* it.next()); ) if (!(yield* truth(r.v))) return false; return true; });
bi('iter', function* ([x]) { return yield* iter(x); }); bi('next', function* (a) { const x = a[0]; if (x instanceof Obj && x.cls.look('__next__')) { try { return yield* call(x.cls.look('__next__'), [x]); } catch (e) { if (a.length > 1 && e instanceof PyErr && e.obj.cls.is(E.StopIteration)) return a[1]; throw e; } } if (!(x instanceof It)) err('TypeError', `'${tname(x)}' object is not an iterator`); const r = yield* x.next(); return r ? r.v : a.length > 1 ? a[1] : err('StopIteration'); });
const TYPES = { int: (x) => isInt(x), float: (x) => x instanceof Fl, str: (x) => typeof x === 'string', bool: (x) => typeof x === 'boolean', list: (x) => x instanceof List, tuple: (x) => x instanceof Tup, dict: (x) => x instanceof Dict, set: (x) => x instanceof PSet, range: (x) => x instanceof Range };
const isinst = (x, t) => (t instanceof Tup ? t.a.some((q) => isinst(x, q)) : t instanceof Bi ? !!TYPES[t.name]?.(x) : t instanceof Cls ? (x instanceof Obj ? x.cls.is(t) : t === object) : err('TypeError', 'isinstance() arg 2 must be a type, a tuple of types, or a union'));
bi('isinstance', function* ([x, t]) { return isinst(x, t); }); bi('issubclass', function* ([a, b]) { return (b instanceof Tup ? b.a : [b]).some((c) => a.is(c)); }); bi('type', function* ([x]) { return x instanceof Obj ? x.cls : BI.get(tname(x)) || (x === null ? new Bi('NoneType', null, { type: 1 }) : new Bi(tname(x), null, { type: 1 })); }, { type: 1 }); bi('callable', function* ([x]) { return x instanceof Func || x instanceof Bi || x instanceof Bound || x instanceof Cls || (x instanceof Obj && !!x.cls.look('__call__')); });
bi('id', function* ([x]) { return 140000000 + (typeof x === 'object' && x ? num(x) * 48 : 16); }); bi('hash', function* ([x]) { const s = hk(x); if (isInt(x)) return x; let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1000000007; return h; }); bi('chr', function* ([x]) { return String.fromCodePoint(Number(x)); }); bi('ord', function* ([x]) { if (typeof x !== 'string' || [...x].length !== 1) err('TypeError', `ord() expected a character, but string of length ${x?.length} found`); return x.codePointAt(0); });
bi('bin', function* ([x]) { return (x < 0 ? '-' : '') + '0b' + Math.abs(Number(x)).toString(2); }); bi('hex', function* ([x]) { return '0x' + Number(x).toString(16); }); bi('oct', function* ([x]) { return '0o' + Number(x).toString(8); }); bi('pow', function* ([a, b, m]) { const r = yield* bin('**', a, b); return m === undefined ? r : yield* bin('%', r, m); }); bi('divmod', function* ([a, b]) { return new Tup([yield* bin('//', a, b), yield* bin('%', a, b)]); }); bi('format', function* ([x, s = '']) { return fmt(x, s); });
bi('hasattr', function* ([o, n]) { try { yield* attr(o, n); return true; } catch (e) { if (e instanceof PyErr) return false; throw e; } }); bi('getattr', function* ([o, n, ...d]) { try { return yield* attr(o, n); } catch (e) { if (e instanceof PyErr && d.length) return d[0]; throw e; } }); bi('setattr', function* ([o, n, v]) { o.d.set(n, v); return null; }); bi('vars', function* ([o]) { return yield* attr(o, '__dict__'); });
bi('open', function* ([name, mode = 'r'], kw) { mode = kw.mode || mode; const io = LIM; if (mode[0] === 'r') { if (!(name in io.files)) { const e = newErr('FileNotFoundError', 2, 'No such file or directory'); e.args = [`[Errno 2] No such file or directory: ${qs(name)}`]; throw new PyErr(e); } } else if (mode[0] === 'x' && name in io.files) err('FileExistsError', `[Errno 17] File exists: ${qs(name)}`); else if (mode[0] === 'w' || mode[0] === 'x' || !(name in io.files)) io.files[name] = ''; return new File(io, name, mode); });
bi('super', function* () { return null; }); bi('locals', function* () { return new Dict(); }); bi('globals', function* () { return new Dict(); }); bi('property', function* ([f]) { return new Prop(f); }); BI.set('object', object); BI.set('NotImplemented', null); for (const k in E) BI.set(k, E[k]); BI.set('IOError', E.OSError); BI.set('__name__', '__main__');

/* ---------- modules ---------- */
const jf = (name, f, i) => new Bi(name, function* (a) { const v = a.map((x) => (isNum(x) ? nv(x) : err('TypeError', `must be real number, not ${tname(x)}`))), r = f(...v); if (Number.isNaN(r)) err('ValueError', 'expected a nonnegative input, got ' + fl(v[0])); return i ? r : new Fl(r); });
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const F = (n, f) => new Bi(n, f); let seed = 1; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const js = (v, ind, lvl = 0) => { const nl = ind ? '\n' + ' '.repeat(ind * (lvl + 1)) : '', en = ind ? '\n' + ' '.repeat(ind * lvl) : '', sp = ind ? ',' : ', '; if (v === null) return 'null'; if (typeof v === 'boolean') return String(v); if (typeof v === 'string') return JSON.stringify(v).replace(/[\u0080-\uffff]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')); if (isNum(v)) return text(v); if (seq(v)) return v.a.length ? `[${nl}${v.a.map((x) => js(x, ind, lvl + 1)).join(sp + nl)}${en}]` : '[]'; if (v instanceof Dict) return v.size ? `{${nl}${[...v.m.values()].map(([k, x]) => `${JSON.stringify(typeof k === 'string' ? k : js(k))}: ${js(x, ind, lvl + 1)}`).join(sp + nl)}${en}}` : '{}'; err('TypeError', `Object of type ${tname(v)} is not JSON serializable`); };
const pj = (v, s) => (v === null || typeof v === 'boolean' || typeof v === 'string' ? v : typeof v === 'number' ? (Number.isInteger(v) && !new RegExp(`(^|[^\\d])${v}\\.0`).test(s) ? v : new Fl(v)) : Array.isArray(v) ? new List(v.map((x) => pj(x, s))) : Object.entries(v).reduce((d, [k, x]) => d.set(k, pj(x, s)), new Dict()));
const csvl = (l) => { const o = []; let c = '', q = false; for (let i = 0; i < l.length; i++) { const x = l[i]; if (q) { if (x === '"') { if (l[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; } else if (x === '"') q = true; else if (x === ',') { o.push(c); c = ''; } else c += x; } o.push(c); return o; };
const MODS = {
  math: () => ({ pi: new Fl(Math.PI), e: new Fl(Math.E), inf: new Fl(Infinity), tau: new Fl(2 * Math.PI), sqrt: jf('sqrt', Math.sqrt), sin: jf('sin', Math.sin), cos: jf('cos', Math.cos), tan: jf('tan', Math.tan), atan2: jf('atan2', Math.atan2), exp: jf('exp', Math.exp), log2: jf('log2', Math.log2), log10: jf('log10', Math.log10), log: jf('log', (x, b) => (x <= 0 ? err('ValueError', 'expected a positive input') : b ? Math.log(x) / Math.log(b) : Math.log(x))), radians: jf('radians', (x) => (x * Math.PI) / 180), degrees: jf('degrees', (x) => (x * 180) / Math.PI), hypot: jf('hypot', Math.hypot), dist: F('dist', function* ([a, b]) { return new Fl(Math.hypot(...a.a.map((x, i) => nv(x) - nv(b.a[i])))); }), pow: jf('pow', Math.pow), fabs: jf('fabs', Math.abs), ceil: jf('ceil', Math.ceil, 1), floor: jf('floor', Math.floor, 1), trunc: jf('trunc', Math.trunc, 1), gcd: jf('gcd', gcd, 1), lcm: jf('lcm', (a, b) => (a * b) / gcd(a, b), 1), isqrt: jf('isqrt', (x) => Math.floor(Math.sqrt(x)), 1), comb: jf('comb', (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); }, 1), factorial: F('factorial', function* ([n]) { if (n < 0) err('ValueError', 'factorial() not defined for negative values'); let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return big(r); }) }),
  random: () => ({ seed: F('seed', function* ([x = 1]) { seed = (Math.abs(Number(x)) * 7919 + 13) % 2147483647 || 1; return null; }), random: F('random', function* () { return new Fl(rnd()); }), randint: F('randint', function* ([a, b]) { if (nv(a) > nv(b)) err('ValueError', `empty range in randrange(${a}, ${nv(b) + 1})`); return nv(a) + Math.floor(rnd() * (nv(b) - nv(a) + 1)); }), randrange: F('randrange', function* ([a, b]) { return b === undefined ? Math.floor(rnd() * a) : a + Math.floor(rnd() * (b - a)); }), choice: F('choice', function* ([l]) { const a = yield* arr(l); if (!a.length) err('IndexError', 'Cannot choose from an empty sequence'); return a[Math.floor(rnd() * a.length)]; }), shuffle: F('shuffle', function* ([l]) { for (let i = l.a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [l.a[i], l.a[j]] = [l.a[j], l.a[i]]; } return null; }), sample: F('sample', function* ([l, k]) { const a = yield* arr(l); return new List(Array.from({ length: Number(k) }, () => a.splice(Math.floor(rnd() * a.length), 1)[0])); }), uniform: F('uniform', function* ([a, b]) { return new Fl(nv(a) + rnd() * (nv(b) - nv(a))); }) }),
  time: () => ({ time: F('time', function* () { return new Fl(Date.now() / 1000); }), sleep: F('sleep', function* () { return null; }), perf_counter: F('perf_counter', function* () { return new Fl(performance.now() / 1000); }) }),
  string: () => ({ ascii_lowercase: 'abcdefghijklmnopqrstuvwxyz', ascii_uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', ascii_letters: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', digits: '0123456789', punctuation: '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~' }),
  statistics: () => ({ mean: F('mean', function* ([l]) { const a = yield* arr(l); if (!a.length) err('ValueError', 'mean requires at least one data point'); const r = yield* bin('/', yield* BI.get('sum').f([new List(a)]), a.length); return a.every(isInt) && Number.isInteger(r.v) ? r.v : r; }), median: F('median', function* ([l]) { const a = yield* sorted(yield* arr(l), {}), n = a.length; return n % 2 ? a[n >> 1] : yield* bin('/', yield* bin('+', a[n / 2 - 1], a[n / 2]), 2); }), mode: F('mode', function* ([l]) { return (yield* M.dict.most_common(cnt(yield* arr(l)), [1])).a[0].a[0]; }) }),
  collections: () => ({ Counter: new Bi('Counter', function* ([x]) { return cnt(x === undefined ? [] : yield* arr(x)); }, { type: 1 }), deque: new Bi('deque', function* ([x]) { const l = new List(x === undefined ? [] : yield* arr(x)); l.dq = true; return l; }, { type: 1 }), defaultdict: new Bi('defaultdict', function* ([f]) { const d = new Dict(); d.kind = 'defaultdict'; d.df = f; return d; }, { type: 1 }), namedtuple: F('namedtuple', function* ([n, f]) { const fs = typeof f === 'string' ? f.split(/[ ,]+/) : yield* arr(f), nt = { name: n, f: fs }; return new Bi(n, function* (a, kw) { const t = new Tup(fs.map((k, i) => a[i] ?? kw[k] ?? err('TypeError', `${n}.__new__() missing 1 required positional argument: '${k}'`))); t.nt = nt; return t; }, { type: 1 }); }) }),
  itertools: () => ({ count: F('count', function* ([s = 0, t = 1]) { let i = s; return new It(function* () { const v = i; i += t; return { v }; }); }), cycle: F('cycle', function* ([x]) { const a = yield* arr(x); let i = 0; return new It(function* () { return a.length ? { v: a[i++ % a.length] } : null; }); }), chain: F('chain', function* (a) { const o = []; for (const x of a) o.push(...(yield* arr(x))); return arrIt(o); }), islice: F('islice', function* ([x, a, b]) { if (b === undefined) [a, b] = [0, a]; const it = yield* iter(x); let i = 0; return new It(function* () { while (i < a) { yield* it.next(); i++; } if (i++ >= b) return null; return yield* it.next(); }); }), permutations: F('permutations', function* ([x, r]) { const a = yield* arr(x), k = r ?? a.length, o = [], go = (c, u) => { if (c.length === k) return o.push(new Tup(c)); a.forEach((v, i) => u.includes(i) || go([...c, v], [...u, i])); }; go([], []); return arrIt(o); }), combinations: F('combinations', function* ([x, k]) { const a = yield* arr(x), o = [], go = (c, s) => { if (c.length === k) return o.push(new Tup(c)); for (let i = s; i < a.length; i++) go([...c, a[i]], i + 1); }; go([], 0); return arrIt(o); }), product: F('product', function* (xs) { let o = [[]]; for (const x of xs) { const a = yield* arr(x); o = o.flatMap((c) => a.map((v) => [...c, v])); } return arrIt(o.map((c) => new Tup(c))); }), accumulate: F('accumulate', function* ([x]) { const a = yield* arr(x), o = []; let t; for (const v of a) o.push((t = t === undefined ? v : yield* bin('+', t, v))); return arrIt(o); }) }),
  functools: () => ({ reduce: F('reduce', function* ([f, x, i]) { const a = yield* arr(x); let t = i === undefined ? (a.length ? a.shift() : err('TypeError', 'reduce() of empty iterable with no initial value')) : i; for (const v of a) t = yield* call(f, [t, v]); return t; }), lru_cache: F('lru_cache', function* ([f]) { const mk1 = (g) => { const m = new Dict(); const w = new Bi(g.name, function* (a) { const k = new Tup(a); if (m.has(k)) return m.get(k); const v = yield* call(g, a); m.set(k, v); return v; }); return w; }; return f instanceof Func ? mk1(f) : new Bi('lru_cache', function* ([g]) { return mk1(g); }); }), wraps: F('wraps', function* ([o]) { return new Bi('wraps', function* ([f]) { f.name = o.name; return f; }); }) }),
  json: () => ({ dumps: F('dumps', function* ([x], kw) { return js(x, kw.indent ? Number(kw.indent) : 0); }), loads: F('loads', function* ([s]) { try { return pj(JSON.parse(s), s); } catch (e) { if (e instanceof PyErr) throw e; err('ValueError', 'Expecting value: line 1 column 1 (char 0)'); } }), dump: F('dump', function* ([x, f], kw) { yield* M.file.write(f, [js(x, kw.indent ? Number(kw.indent) : 0)]); return null; }), load: F('load', function* ([f]) { const s = yield* M.file.read(f); return pj(JSON.parse(s), s); }) }),
  csv: () => ({ reader: F('reader', function* ([f]) { const it = yield* iter(f); return new It(function* () { const r = yield* it.next(); return r && { v: new List(csvl(r.v.replace(/\r?\n$/, ''))) }; }); }), DictReader: F('DictReader', function* ([f]) { const it = yield* iter(f); let h = null; return new It(function* () { h ||= csvl((yield* it.next()).v.replace(/\r?\n$/, '')); const r = yield* it.next(); if (!r) return null; const d = new Dict(); csvl(r.v.replace(/\r?\n$/, '')).forEach((x, i) => d.set(h[i], x)); return { v: d }; }); }), writer: F('writer', function* ([f]) { const o = new Obj(new Cls('writer', [object])); const wr = function* (r) { const c = []; for (const x of yield* arr(r)) { const s = yield* str(x); c.push(/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s); } yield* M.file.write(f, [c.join(',') + '\n']); return null; }; o.d.set('writerow', F('writerow', function* ([r]) { return yield* wr(r); })); o.d.set('writerows', F('writerows', function* ([l]) { for (const r of yield* arr(l)) yield* wr(r); return null; })); return o; }) }),
  heapq: () => ({ heappush: F('heappush', function* ([l, x]) { l.a.push(x); l.a = yield* sorted(l.a, {}); return null; }), heappop: F('heappop', function* ([l]) { return l.a.length ? l.a.shift() : err('IndexError', 'index out of range'); }), heapify: F('heapify', function* ([l]) { l.a = yield* sorted(l.a, {}); return null; }) }),
  abc: () => ({ ABC: new Cls('ABC', [object]), abstractmethod: F('abstractmethod', function* ([f]) { f.abs = true; return f; }) }),
};
const mods = {}; const mod = (n) => { if (!MODS[n]) err('ModuleNotFoundError', `No module named '${n}'`); return (mods[n] ||= new Mod(n, MODS[n]())); };

/* ---------- running ---------- */
// make() returns a machine. step() goes to the next line and tells what happened. Extra functions of the game world come in as `world`.
export function make(src, { world = {}, files = {}, inputs = [], max = 60000 } = {}) {
  const S0 = { out: '', files: { ...files }, inputs: [...inputs], steps: 0, max, depth: 0, line: 1, cur: null };
  const m = { S: S0, env: new Env(null, null), done: false, error: null, line: 0 }; let g;
  try { LIM = S0; const t = parse(src); m.tree = t; g = block(t.b, m.env); } catch (e) { m.error = e instanceof PyErr ? e : crash(e); m.done = true; }
  for (const k in world) m.env.v.set(k, new Bi(k, world[k])); m.hide = new Set(Object.keys(world));
  m.next = () => { if (m.done) return { done: true }; LIM = S0; try { const r = g.next(); if (r.done) { m.done = true; return { done: true }; } if (r.value.line) m.line = r.value.line; return r.value; } catch (e) { m.error = e instanceof PyErr ? e : e instanceof RangeError ? new PyErr(newErr('RecursionError', 'maximum recursion depth exceeded'), S0.line) : crash(e); m.error.line ??= S0.line; m.done = true; return { done: true, error: m.error }; } };
  return m;
}
const crash = (e) => { if (typeof process !== 'undefined' && process.env.PYDEBUG) console.error(e); return new PyErr(newErr('RuntimeError', 'this Python feature is not part of the game: ' + (e?.message || e)), 1); };
export function runAll(src, o) { const m = make(src, o); while (!m.done) m.next(); return { out: m.S.out, error: m.error, files: m.S.files, m }; }
export const errName = (e) => e.obj.cls.name;
export function errText(e) { LIM ||= { steps: 0, max: 1e5, depth: 0 }; try { const s = run1(str(e.obj)); return errName(e) + (s ? ': ' + s : ''); } catch { return errName(e); } }
export { Bi };
