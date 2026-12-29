// The rules of the game world: walking on tiles, drawing with a pen, towers, and actions such as light_lantern().
// It knows nothing about pictures. show.js draws what is written in `st` and in the events.
import { Bi, err, text, parse, walk, runAll, make, tname } from './py.js';

const PEN = { red: '#e8412f', yellow: '#f5b700', blue: '#1f6fd6', green: '#1f9d55', orange: '#f07c1b', pink: '#e9499a', purple: '#7a3fd0', white: '#ffffff', black: '#14213d' };
const DIR = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const n1 = (x, d) => (x === undefined ? d : typeof x === 'number' ? x : x && typeof x.v === 'number' ? x.v : err('TypeError', `a number is needed here, not ${tname(x)}`));

// Names that are called in the program but belong to nobody: these are actions of the scene.
const KNOWN = new Set('print input len range int float str bool repr list tuple set frozenset dict sum min max abs round sorted reversed enumerate zip map filter any all iter next isinstance issubclass type callable id hash chr ord bin hex oct pow divmod format hasattr getattr setattr vars open super locals globals property'.split(' '));
export function actionsOf(src) {
  const called = new Set(), own = new Set(); let t; try { t = parse(src); } catch { return []; }
  walk(t, (n) => { if (n.k === 'call' && n.f.k === 'name') called.add(n.f.n); if (n.k === 'def' || n.k === 'class') { own.add(n.nm); n.ps?.forEach((p) => own.add(p.n)); } if (n.k === 'lambda') n.ps.forEach((p) => own.add(p.n)); if (n.k === 'from') n.ns.forEach(([, b]) => own.add(b)); if (n.k === 'assign') n.ts.forEach((x) => { if (x.k === 'name') own.add(x.n); if (x.k === 'tuple') x.a.forEach((y) => own.add(y.n)); }); if (n.k === 'for') (n.v.a || [n.v]).forEach((x) => own.add(x.n)); });
  return [...called].filter((n) => !own.has(n) && !KNOWN.has(n) && !/Error$|^Exception$/.test(n));
}

export function world(m) {
  const st = { log: [] }, fns = {};
  if (m.map) {
    st.items = new Set(); st.w = Math.max(...m.map.map((r) => r.length)); m.map.forEach((r, y) => [...r].forEach((c, x) => { if (c === 'S') Object.assign(st, { x, y }); if (c === '*') st.items.add(`${x},${y}`); if (c === 'G') st.goal = [x, y]; })); st.d = 0; st.got = 0; st.trail = [[st.x, st.y]];
    const free = (x, y) => { const c = m.map[y]?.[x]; return !!c && c !== '#' && c !== ' '; };
    const ahead = () => [st.x + DIR[st.d][0], st.y + DIR[st.d][1]];
    fns.step = function* ([n]) { n = n1(n, 1); if (!Number.isInteger(n) || n < 0) err('ValueError', 'step() needs a whole number that is not negative'); for (let i = 0; i < n; i++) { const [x, y] = ahead(); if (!free(x, y)) { yield { act: 'bump', x, y }; err('RuntimeError', 'the way is blocked here'); } st.x = x; st.y = y; st.trail.push([x, y]); yield { act: 'step' }; } return null; };
    fns.right = function* () { st.d = (st.d + 1) % 4; yield { act: 'turn' }; return null; }; fns.left = function* () { st.d = (st.d + 3) % 4; yield { act: 'turn' }; return null; };
    fns.pick = function* () { const k = `${st.x},${st.y}`; if (!st.items.delete(k)) { yield { act: 'nothing' }; err('RuntimeError', 'there is nothing to pick up here'); } st.got++; yield { act: 'pick' }; return null; };
    fns.clear = function* () { const r = free(...ahead()); yield { act: 'look', r }; return r; }; fns.here = function* () { return st.items.has(`${st.x},${st.y}`); }; fns.at_goal = function* () { return !!st.goal && st.x === st.goal[0] && st.y === st.goal[1]; };
  } else if (m.pen) {
    Object.assign(st, { px: 0, py: 0, a: 0, on: true, c: PEN.blue, seg: [] });
    fns.move = function* ([n]) { n = n1(n, 20); const x = st.px + Math.cos((st.a * Math.PI) / 180) * n, y = st.py + Math.sin((st.a * Math.PI) / 180) * n; if (st.on) st.seg.push([st.px, st.py, x, y, st.c]); st.px = x; st.py = y; if (st.seg.length > 3000) err('RuntimeError', 'the paper is full'); yield { act: 'line' }; return null; };
    fns.turn = function* ([n]) { st.a += n1(n, 90); yield { act: 'spin' }; return null; }; fns.pen = function* ([c]) { if (!PEN[c]) err('ValueError', `no pen with the colour ${text(c ?? null)}`); st.c = PEN[c]; return null; };
    fns.up = function* () { st.on = false; return null; }; fns.down = function* () { st.on = true; return null; };
  }
  for (const a of m.acts || []) fns[a] = function* (v) { if (st.log.length > 400) err('RuntimeError', 'too many actions'); st.log.push([a, ...v.map((x) => (typeof x === 'string' ? x : text(x)))]); yield { act: 'do', name: a }; return null; };
  return { st, fns };
}

const line = ([a, b, c, d, k]) => { const p = [a, b].map((v) => Math.round(v / 3)).join(), q = [c, d].map((v) => Math.round(v / 3)).join(); return (p < q ? p + '>' + q : q + '>' + p) + k; };
// What counts for being right: words, actions, place, things left, drawing, towers.
export function result(w, mach) {
  const o = { out: mach.S.out.replace(/[ \t]+$/gm, '').trimEnd() }, s = w.st;
  if (s.log.length) o.log = s.log.map((l) => l.join('|')); if (s.trail) { o.at = `${s.x},${s.y}`; o.left = [...s.items].sort().join(' '); } if (s.seg) o.seg = [...new Set(s.seg.map(line))].sort().join(' ');
  if (mach.watch) { const b = mach.env.v.get('bars'); o.bars = b === undefined ? '' : text(b); } return o;
}
export function machine(src, m) { const w = world(m), k = make(src, { world: w.fns, max: m.pen ? 200000 : 40000 }); k.world = w; k.watch = m.bars; return k; }
export function finish(k) { while (!k.done) k.next(); return k; }
export const full = (m, body) => (m.setup ? m.setup + '\n' : '') + body;
export function solve(m) { const k = finish(machine(full(m, m.code), m)); return { r: result(k.world, k), error: k.error, k }; }
export const same = (a, b) => ['out', 'log', 'at', 'left', 'seg', 'bars'].every((x) => String(a[x] ?? '') === String(b[x] ?? ''));
