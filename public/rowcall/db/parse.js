// Reads the outer shape of a SELECT: sources, joins, conditions, groups. SQLite still evaluates every expression;
// this file only finds where each piece starts and ends, so that the pieces can be run one after another.
export class Unsupported extends Error { }
const STOP = new Set('ON USING NATURAL LEFT RIGHT FULL INNER CROSS JOIN OUTER WHERE GROUP ORDER HAVING LIMIT OFFSET UNION INTERSECT EXCEPT WINDOW INDEXED NOT AS SET VALUES'.split(' '));
const KW = new Set([...STOP, ...'SELECT DISTINCT ALL FROM BY AND OR IN IS NULL LIKE GLOB BETWEEN EXISTS CASE WHEN THEN ELSE END ASC DESC WITH RECURSIVE COLLATE ESCAPE OVER FILTER NULLS CREATE TABLE INSERT INTO UPDATE DELETE'.split(' ')]);

/** Words of the text with their place, the depth of brackets (d) and of CASE (c). Comments are left out. */
export function toks(sql) {
  const out = []; let i = 0, d = 0, c = 0;
  const push = (t, e, v) => { const raw = sql.slice(i, e); out.push({ t, s: i, e, raw, v: v ?? raw, u: t === 'w' ? raw.toUpperCase() : raw, d, c }); i = e; };
  while (i < sql.length) {
    const ch = sql[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (ch === '-' && sql[i + 1] === '-') { const n = sql.indexOf('\n', i); i = n < 0 ? sql.length : n; continue; }
    if (ch === '/' && sql[i + 1] === '*') { const n = sql.indexOf('*/', i + 2); i = n < 0 ? sql.length : n + 2; continue; }
    if (ch === "'" || ch === '"' || ch === '`') { let j = i + 1; for (;;) { j = sql.indexOf(ch, j); if (j < 0) { j = sql.length; break; } if (sql[j + 1] === ch) { j += 2; continue; } j++; break; } push(ch === "'" ? 's' : 'q', j, sql.slice(i + 1, j - 1).replaceAll(ch + ch, ch)); continue; }
    if (ch === '[') { const j = sql.indexOf(']', i); if (j > 0) { push('q', j + 1, sql.slice(i + 1, j)); continue; } }
    let m = /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/.exec(sql.slice(i, i + 60)); if (m) { push('n', i + m[0].length); continue; }
    m = /^[A-Za-z_\u0080-\uffff][\w$\u0080-\uffff]*/.exec(sql.slice(i, i + 200)); if (m) { const u = m[0].toUpperCase(); if (u === 'CASE') { push('w', i + 4); c++; } else if (u === 'END' && c) { c--; push('w', i + 3); } else push('w', i + m[0].length); continue; }
    if (ch === '(') { push('p', i + 1); d++; continue; } if (ch === ')') { d = Math.max(0, d - 1); push('p', i + 1); continue; }
    m = /^(<>|<=|>=|!=|==|\|\||<<|>>|->>?)/.exec(sql.slice(i, i + 3)); push('o', i + (m ? m[0].length : 1));
  }
  return out;
}
export const Q = n => `"${String(n).replaceAll('"', '""')}"`;
const isId = t => t && (t.t === 'q' || t.t === 'w' && !KW.has(t.u));

/** Statements of a script. PL/SQL units and triggers have their own semicolons. A line with only a slash ends a unit, as in SQL*Plus. */
export function statements(sql) {
  sql = sql.replace(/^([ \t]*)\/([ \t]*)$/gm, '$1 $2'); const T = toks(sql), out = []; let a = 0;
  const add = (x, y) => { if (y > x) out.push({ text: sql.slice(T[x].s, T[y - 1].e), s: T[x].s, e: T[y - 1].e }); };
  for (let i = 0; i < T.length; i++) {
    if (i === a) { const u = k => T[a + k]?.u, c = u(0) === 'CREATE' ? (u(1) === 'OR' && u(2) === 'REPLACE' ? 3 : /^TEMP/.test(u(1) || '') ? 2 : 1) : 0, prog = c && ['TRIGGER', 'PROCEDURE', 'FUNCTION', 'PACKAGE'].includes(u(c)), block = u(0) === 'DECLARE' || u(0) === '<<' || u(0) === 'BEGIN' && T.length > a + 1 && !['TRANSACTION', 'DEFERRED', 'IMMEDIATE', 'EXCLUSIVE', 'WORK', ';'].includes(u(1));
      if (prog || block) { let d = 0, subs = 0, seen = false, k = a + (c || (u(0) === 'DECLARE' ? 1 : 0)) + (prog ? 1 : 0); for (; k < T.length; k++) { const t = T[k], p = T[k - 1]?.u; if (t.t === 'w' && p !== '.' && T[k - 1]?.raw !== '%') { if (t.u === 'BEGIN' || ['CASE', 'IF', 'LOOP'].includes(t.u) && p !== 'END') { d++; if (t.u === 'BEGIN') seen = true; } else if (t.u === 'END') d--; else if (['PROCEDURE', 'FUNCTION'].includes(t.u) && !d) subs++; } if (t.raw === ';' && d <= 0 && seen) { if (subs) { subs--; seen = false; continue; } break; } } add(a, Math.min(T.length, k + (u(c) === 'TRIGGER' ? 0 : 1))); i = k; a = k + 1; continue; } }
    if (T[i].raw === ';') { add(a, i); a = i + 1; }
  }
  if (a < T.length) add(a, T.length); return out;
}

/** @returns {{ctes:object[], parts:object[], ops:string[], order:?object, limit:?object}} places are counted in `sql` */
export function parseQuery(sql) {
  let T = toks(sql); while (T.at(-1)?.raw === ';') T.pop();
  const R = (a, b) => a < b ? { a, b, s: T[a].s, e: T[b - 1].e, text: sql.slice(T[a].s, T[b - 1].e) } : null, close = i => { const d = T[i].d; let j = i + 1; while (j < T.length && !(T[j].raw === ')' && T[j].d === d)) j++; if (j >= T.length) throw new Unsupported('A bracket is not closed.'); return j; };
  let i = 0; const ctes = []; let recursive = false;
  if (T[0]?.u === 'WITH') { i = 1; if (T[i]?.u === 'RECURSIVE') { recursive = true; i++; } for (;;) { const c = { name: T[i++]?.v, cols: '' }; if (T[i]?.raw === '(') { const j = close(i); c.cols = sql.slice(T[i].s, T[j].e); i = j + 1; } while (i < T.length && T[i].raw !== '(') i++; if (i >= T.length) throw new Unsupported('WITH is not complete.'); const j = close(i); c.text = sql.slice(T[i].e, T[j].s); ctes.push(c); i = j + 1; if (T[i]?.raw !== ',') break; i++; } }
  const from0 = i, cuts = [], ops = []; for (; i < T.length; i++) if (T[i].d === 0 && ['UNION', 'INTERSECT', 'EXCEPT'].includes(T[i].u)) { const all = T[i + 1]?.u === 'ALL'; ops.push(T[i].u + (all ? ' ALL' : '')); cuts.push([i, i + (all ? 2 : 1)]); }
  const parts = []; let a = from0; for (const [x, y] of [...cuts, [T.length, 0]]) { parts.push(select(a, x)); a = y; }
  let order = null, limit = null, offset = null; if (ops.length) { const l = parts.at(-1); order = l.order; limit = l.limit; offset = l.offset; l.order = l.limit = l.offset = null; }
  return { ctes, recursive, withText: ctes.length ? sql.slice(0, T[from0].s) : '', parts, ops, order, limit, offset, sql, T };

  function select(a, b) {
    if (T[a]?.u !== 'SELECT') throw new Unsupported('Only SELECT can be followed step by step.');
    const at = {}; let k = a + 1, distinct = null; if (T[k]?.u === 'DISTINCT') distinct = R(k, ++k); else if (T[k]?.u === 'ALL') k++;
    const D = T[a].d; let cl = 'items'; at.items = k; const end = {};
    for (let j = k; j < b; j++) { const t = T[j]; if (t.d !== D || t.t !== 'w') continue; const n = T[j + 1]?.u; let c = null; if (t.u === 'FROM' && !(T[j - 1]?.u === 'DISTINCT' && ['IS', 'NOT'].includes(T[j - 2]?.u))) c = 'from'; else if (t.u === 'WHERE') c = 'where'; else if (t.u === 'GROUP' && n === 'BY') c = 'group'; else if (t.u === 'HAVING') c = 'having'; else if (t.u === 'WINDOW' && isId(T[j + 1])) c = 'window'; else if (t.u === 'ORDER' && n === 'BY') c = 'order'; else if (t.u === 'LIMIT') c = 'limit'; else if (t.u === 'OFFSET' && at.limit) c = 'offset'; if (!c || at[c]) continue; end[cl] = j; cl = c; at[c] = j + (c === 'group' || c === 'order' ? 2 : 1); at[c + 'K'] = j; }
    end[cl] = b; const cut = (x, y) => { const o = []; let s = x; for (let j = x; j <= y; j++) if (j === y || T[j].raw === ',' && T[j].d === D) { if (j > s) o.push(R(s, j)); s = j + 1; } return o; }, cl2 = c => at[c] ? R(at[c], end[c]) : null;
    const items = cut(at.items, end.items).map(r => { const z = T[r.b - 1], y = T[r.b - 2], n = r.b - r.a; let alias = null, x = r; if (n > 2 && y.u === 'AS') { alias = z.v; x = R(r.a, r.b - 2); } else if (n > 1 && (isId(z) || z.t === 's') && (y.t !== 'o' && y.raw !== '(' && (y.t !== 'w' || !KW.has(y.u) || ['END', 'NULL'].includes(y.u)))) { alias = z.v; x = R(r.a, r.b - 1); } return { ...r, expr: x.text, ea: x.a, eb: x.b, alias, star: z.raw === '*' && (n === 1 || y.raw === '.'), name: alias ?? (isId(z) ? z.v : r.text) }; });
    const srcs = []; if (at.from) { let j = at.from; const e = end.from; let join = { kind: 'first' }; while (j < e) {
      const s = { ...join, s: T[j].s }; if (T[j].raw === '(') { const c = close(j); if (!['SELECT', 'WITH', 'VALUES'].includes(T[j + 1]?.u)) throw new Unsupported('Brackets around a join can\'t be followed step by step. Write the joins one after another.'); s.sub = sql.slice(T[j].e, T[c].s); s.name = 'subquery'; j = c + 1; } else { if (!isId(T[j]) ) throw new Unsupported(`A table name is expected before "${T[j].raw}".`); if (T[j + 1]?.raw === '.') { s.schema = T[j].v; j += 2; } s.name = T[j].v; j++; if (T[j]?.raw === '(' && j < e) throw new Unsupported('Table functions can\'t be followed step by step.'); }
      s.alias = s.name; if (T[j]?.u === 'AS' && j < e) { s.alias = T[j + 1].v; j += 2; } else if (j < e && isId(T[j])) { s.alias = T[j].v; j++; } s.e = T[j - 1].e;
      const nx = () => { let q = j; while (q < e && !(T[q].d === D && (T[q].raw === ',' || ['JOIN', 'NATURAL', 'INNER', 'CROSS', 'LEFT', 'RIGHT', 'FULL'].includes(T[q].u) && T[q + 1]?.raw !== '('))) q++; return q; };
      if (j < e && T[j].u === 'ON') { const q = nx(); s.on = R(j + 1, q); s.conj = ands(s.on); s.end = T[q - 1].e; j = q; } else if (j < e && T[j].u === 'USING') { const c = close(j + 1); s.using = T.slice(j + 2, c).filter(x => x.raw !== ',').map(x => x.v); s.end = T[c].e; j = c + 1; } s.end ??= s.e; srcs.push(s); if (j >= e) break;
      const js = j; join = { kind: 'inner', js: T[js].s }; if (T[j].raw === ',') { join.kind = 'comma'; join.je = T[j].e; j++; } else { while (j < e && T[j].u !== 'JOIN') { const u = T[j].u; if (u === 'NATURAL') join.natural = true; else if (['LEFT', 'RIGHT', 'FULL', 'CROSS'].includes(u)) join.kind = u.toLowerCase(); else if (!['INNER', 'OUTER'].includes(u)) throw new Unsupported(`"${T[j].raw}" is not expected here.`); j++; } if (j >= e) throw new Unsupported('JOIN is missing.'); join.je = T[j].e; j++; } } }
    const where = cl2('where'), having = cl2('having'), K = c => at[c + 'K'] !== undefined ? T[at[c + 'K']].s : null; let lim = cl2('limit'), off = cl2('offset'); if (lim) { const p = cut(at.limit, end.limit); if (p.length === 2) [off, lim] = p; }
    return { distinct, items, srcs, where, whereAt: K('where'), conj: where ? ands(where) : [], group: at.group ? cut(at.group, end.group) : [], having, havingAt: K('having'), hconj: having ? ands(having) : [], window: cl2('window'), order: cl2('order'), orderList: at.order ? cut(at.order, end.order) : [], limit: lim, offset: off, limitAt: K('limit'), s: T[a].s, e: T[b - 1].e, T, D };
  }
  /** The parts of a condition that are joined by AND */
  function ands(r) { let { a, b } = r; while (T[a].raw === '(' && close(a) === b - 1 && !['SELECT', 'WITH'].includes(T[a + 1]?.u)) { a++; b--; } const D = T[a].d, c0 = T[a].u === 'CASE' ? T[a].c : T[a].c, o = []; let s = a, bt = 0; for (let j = a; j <= b; j++) { const t = T[j]; if (j < b && t.d === D && t.c === c0) { if (t.u === 'BETWEEN') bt++; if (t.u === 'OR') return [R(a, b)]; if (t.u === 'AND' && bt) { bt--; continue; } } if (j === b || t.u === 'AND' && t.d === D && t.c === c0) { if (j > s) { const x = R(s, j); if (T[s].raw === '(' && close(s) === j - 1 && !['SELECT', 'WITH'].includes(T[s + 1]?.u)) { const y = ands(x); if (y.length > 1) { o.push(...y); s = j + 1; continue; } } o.push(x); } s = j + 1; } } return o; }
}

const AGG = new Set('COUNT SUM AVG MIN MAX TOTAL GROUP_CONCAT STRING_AGG STDDEV VARIANCE MEDIAN JSON_GROUP_ARRAY'.split(' '));
/** Aggregate calls in tokens a..b, without those that belong to a subquery or a window */
export function aggs(T, a, b) {
  const out = []; let skip = -1; for (let i = a; i < b; i++) { const t = T[i]; if (skip >= 0) { if (t.raw === ')' && t.d === skip) skip = -1; continue; } if (t.raw === '(' && ['SELECT', 'WITH'].includes(T[i + 1]?.u)) { skip = t.d; continue; }
    if (t.t === 'w' && AGG.has(t.u) && T[i + 1]?.raw === '(') { let j = i + 2, com = 0; const d = T[i + 1].d; while (j < T.length && !(T[j].raw === ')' && T[j].d === d)) { if (T[j].raw === ',' && T[j].d === d + 1) com++; j++; } let n = j + 1; if (T[n]?.u === 'FILTER') { n++; const dd = T[n].d; n++; while (n < T.length && !(T[n].raw === ')' && T[n].d === dd)) n++; n++; } if (T[n]?.u === 'OVER') continue; if ((t.u === 'MIN' || t.u === 'MAX') && com) continue; out.push({ fn: t.u, a: i, b: j + 1, argA: i + 2, argB: j }); } } return out;
}
