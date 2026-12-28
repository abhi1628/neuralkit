// scripts/check-drive.mjs: solves every aptitude question of Drive Day a second time, in another way than the question maker
// (by trying values, by simulating day by day, or by counting all cases), and checks the options and the texts.
// Run: node scripts/check-drive.mjs [seeds per question, default 400]
import { APTITUDE, MAKERS as EVERY, makeQuestion } from '../src/lib/drive/make.js';
const own = new Set(APTITUDE.map((t) => t.id)), MAKERS = new Map([...EVERY].filter(([, m]) => own.has(m.topic))); // the technical round has scripts/check-core.mjs
const N = +process.argv[2] || 400, near = (a, b) => Math.abs(a - b) < 0.006 * Math.max(1, Math.abs(b) / 100);
const find = (lo, hi, ok, step = 1) => { const l = []; for (let x = lo; x <= hi + 1e-9; x = Math.round((x + step) * 1e6) / 1e6) if (ok(x)) l.push(x); return l.length === 1 ? l[0] : `found ${l.length}: ${l.slice(0, 4)}`; };
const eq = (a, b) => Math.abs(a - b) < 1e-7, solve = (f, lo = 0, hi = 1e7) => { const s = f(lo) < 0 ? 1 : -1; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) * s < 0) lo = m; else hi = m; } return (lo + hi) / 2; }; // bisection
const frac = (hit, all) => { let g = 1; for (let i = 2; i <= hit; i++) if (hit % i === 0 && all % i === 0) g = i; return all / g === 1 ? `${hit / g}` : `${hit / g}/${all / g}`; };
const ratio = (a, b) => frac(a, b).includes('/') ? frac(a, b).replace('/', ' : ') : `${frac(a, b)} : 1`;
const subsets = (n, k) => { let c = 0; for (let m = 0; m < 1 << n; m++) { let b = 0; for (let x = m; x; x &= x - 1) b++; if (b === k) c++; } return c; };
const perm = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => perm([...l.slice(0, i), ...l.slice(i + 1)]).map((p) => [x, ...p])));
const D7 = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], DIR = ['north', 'east', 'south', 'west'], V4 = [[0, 1], [1, 0], [0, -1], [-1, 0]];
const race = (rates) => { let done = 0, t = 0; while (done < 1 - 1e-9 && t < 1e6) { const k = rates(t); if (done + k > 1 + 1e-9) return t + (1 - done) / k; done += k; t++; } return t; }; // work, one day at a time
const time = (m) => { const H = Math.floor(m / 60) % 24; return `${H % 12 || 12}:${String(m % 60).padStart(2, '0')} ${H < 12 ? 'a.m.' : 'p.m.'}`; };
const pairs = (R, B) => { const n = R + B; let h = 0, a = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) { a++; if (i < R && j < R) h++; } return frac(h, a); };
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', at = (c) => A.indexOf(c), sh = (c, k) => A[(at(c) + k + 260) % 26];
const learn = (a, b) => [...a].map((c, i) => (at(b[i]) - at(c) + 26) % 26); // the shift of each place, read off the example
/* a clue in words → a test. Written apart from the maker, so a wrong wording shows up here. */
const clue = (t, ring) => {
  let m; const g = (p, x, y) => (p.indexOf(y) - p.indexOf(x) + 6) % 6;
  if (ring) {
    if ((m = /^(\w+) sits just to the right of (\w+)\.$/.exec(t))) return (p) => g(p, m[2], m[1]) === 1;
    if ((m = /^(\w+) sits second to the left of (\w+)\.$/.exec(t))) return (p) => g(p, m[2], m[1]) === 4;
    if ((m = /^(\w+) sits opposite (\w+)\.$/.exec(t))) return (p) => g(p, m[1], m[2]) === 3;
    if ((m = /^(\w+) and (\w+) are not neighbours\.$/.exec(t))) return (p) => g(p, m[1], m[2]) !== 1 && g(p, m[1], m[2]) !== 5;
  } else {
    if ((m = /^(\w+) sits at one end\.$/.exec(t))) return (p) => p[0] === m[1] || p[4] === m[1];
    if ((m = /^(\w+) does not sit at an end\.$/.exec(t))) return (p) => p[0] !== m[1] && p[4] !== m[1];
    if ((m = /^(\w+) sits just to the left of (\w+)\.$/.exec(t))) return (p) => p.some((x, i) => x === m[1] && p[i + 1] === m[2]);
    if ((m = /^(\w+) sits somewhere to the right of (\w+)\.$/.exec(t))) return (p) => p.indexOf(m[1]) > p.indexOf(m[2]);
    if ((m = /^(\w+) and (\w+) are not neighbours\.$/.exec(t))) return (p) => !p.some((x, i) => (x === m[1] && p[i + 1] === m[2]) || (x === m[2] && p[i + 1] === m[1]));
    if ((m = /^Exactly one person sits between (\w+) and (\w+)\.$/.exec(t))) return (p) => p.some((x, i) => (x === m[1] && p[i + 2] === m[2]) || (x === m[2] && p[i + 2] === m[1]));
    if ((m = /^(\w+) is not the tallest\.$/.exec(t))) return (p) => p[0] !== m[1];
    if ((m = /^Exactly two are taller than (\w+)\.$/.exec(t))) return (p) => p[2] === m[1];
    if ((m = /^(\w+) is taller than (\w+)\.$/.exec(t))) return (p) => p.indexOf(m[1]) < p.indexOf(m[2]);
  }
  throw new Error(`unknown clue: ${t}`);
};
const only = (l, f) => { const s = new Set(l.map(f)); return s.size === 1 ? [...s][0] : `${s.size} answers`; };
const next = { // the rule is found from the numbers alone
  gaps: (s) => { const d = s.slice(1).map((x, i) => x - s[i]), e = d[1] - d[0]; if (!d.slice(1).every((x, i) => x - d[i] === e)) return 'no rule'; return s.at(-1) + d.at(-1) + e; },
  mul: (s) => { for (let k = 2; k < 5; k++) { const c = s[1] - s[0] * k; if (s.slice(1).every((x, i) => x === s[i] * k + c)) return s.at(-1) * k + c; } return 'no rule'; },
};
const REL = ['Uncle', 'Grandfather', 'Daughter', 'Sister-in-law', 'Mother-in-law', 'Niece', 'Cousin', 'Brother-in-law', 'Granddaughter', 'Son-in-law'];

const SOLVE = {
  pct1: ({ x, y }) => (((100 * (100 + x)) / 100) * (100 - y)) / 100 - 100, pct2: ({ g, S }) => solve((o) => o + (o * g) / 100 - S), pct3: ({ w, M }) => solve((T) => (T * w) / 100 - (T * (100 - w)) / 100 - M), pct4: ({ a, b, m, n }) => solve((X) => (X * b) / 100 - n - ((X * a) / 100 + m)), pct5: ({ x }) => solve((c) => (1 + x / 100) * (1 - c / 100) - 1, 0, 100), pct6: ({ m, e, b, N }) => solve((T) => (T * (100 - (m - b) - (e - b) - b)) / 100 - N),
  pl1: ({ g, S }) => solve((c) => c + (c * g) / 100 - S), pl2: ({ x, S }) => { const c = solve((c) => c * (1 + x / 100) - S) + solve((c) => c * (1 - x / 100) - S); return ((2 * S - c) / c) * 100; }, pl3: ({ m, d }) => 100 * (1 + m / 100) * (1 - d / 100) - 100, pl4: ({ w }) => { const cost = w, sale = 1000; return ((sale - cost) / cost) * 100; }, pl5: ({ a, b }) => 100 - 100 * (1 - a / 100) * (1 - b / 100), pl6: ({ x, y }) => { const cp = 1, sp = x / y; return ((sp - cp) / cp) * 100; },
  rat1: ({ a, b, c, d }) => { const one = solve((m) => a * m - c * m - d); return one * a + one * b + one * c; }, rat2: ({ n, l, k }) => { const [a, b] = n.split(' : ').map(Number), [c, d] = l.split(' : ').map(Number); return find(1, 100, (x) => (x * b) % a === 0 && eq((x + k) * d, ((x * b) / a + k) * c)); }, rat3: ({ a, b, c, d, V }) => find(1, 400, (w) => eq(((V * a) / (a + b)) * d, ((V * b) / (a + b) + w) * c)), rat4: ({ x, y, m }) => { for (let s = 2; s < 60; s++) for (let i = 1; i < s; i++) if (i * x + (s - i) * y === m * s) return `${i} : ${s - i}`; }, rat5: ({ V, x }) => { let milk = V; for (let i = 0; i < 2; i++) milk -= (milk * x) / V; return milk; }, rat6: ({ x, m, y, n, P }) => { let a = 0, b = 0; for (let i = 0; i < m; i++) a += x; for (let i = 0; i < n; i++) b += y; return (P * a) / (a + b); },
  avg1: ({ n, d, w }) => solve((v) => (n * 60 - w + v) / n - 60 - d), avg2: ({ n, A: a, d }) => solve((t) => (n * a + t) / (n + 1) - a - d), avg3: ({ n, m, x, y }) => (n * m - x + y) / n, avg4: ({ a, b, x, y }) => { let s = 0; for (let i = 0; i < a; i++) s += x; for (let i = 0; i < b; i++) s += y; return s / (a + b); }, avg5: ({ h, x, y, z }) => solve((m) => (2 * h - 1) * z - (h * x - m) - (h * y - m) - m, -1000, 1000), avg6: ({ k, m }) => find(m, m + 40, (top) => { let s = 0; for (let i = 0; i < k; i++) s += top - 2 * i; return s === k * m; }),
  tw1: ({ a, b }) => race(() => 1 / a + 1 / b), tw2: ({ t, a }) => find(1, 200, (b) => eq(t / a + t / b, 1)), tw3: ({ a, b, x }) => race((t) => (t < x ? 1 / a + 1 / b : 1 / b)) - x, tw4: ({ a, b, c }) => race(() => 1 / a + 1 / b - 1 / c), tw5: ({ m, d, k, x }) => race((t) => (t < k ? m : m + x) / (m * d)) - k, tw6: ({ k, d }) => { const b = solve((b) => b - b / k - d, 0.1, 1e4); return race(() => 1 / b + k / b); },
  sd1: ({ v, L, P }) => (L + P) / 1000 / v * 3600, sd2: ({ v, w, L, M }) => ((L + M) / 1000 / (v + w)) * 3600, sd3: ({ x, y }) => (2 * 840) / (840 / x + 840 / y), sd4: ({ d, a, b }) => { for (let s = 1; s < 60; s++) for (let v = s + 1; v < 200; v++) if (eq(d / (v + s), a) && eq(d / (v - s), b)) return s; return find(0.5, 60, (s) => { const v = d / a - s; return eq(d / (v - s), b); }, 0.5); }, sd5: ({ x, y, a, b }) => solve((d) => (d / x - d / y) * 60 - (a + b), 0, 1000), sd6: ({ D, v, w }) => { const t = solve((t) => (w * 1000 * t) - (D + v * 1000 * t), 0, 1000); return v * 1000 * t; },
  int1: ({ x, t, A: a }) => solve((P) => { let s = P; for (let i = 0; i < t; i++) s += (P * x) / 100; return s - a; }), int2: ({ x, D }) => solve((P) => P * (1 + x / 100) ** 2 - P - (2 * P * x) / 100 - D), int3: ({ P, x }) => { let s = P; for (let i = 0; i < 2; i++) s += (s * x) / 100; return s - P; }, int4: ({ n, k }) => find(1, 100, (y) => eq(1 + y / n, k)), int5: ({ n, k }) => { let s = 1, y = 0; while (s < k) { s *= 2; y += n; } return y; }, int6: ({ a, b, A: x, B }) => find(100, 10000, (P) => eq((x - P) / a, (B - P) / b), 10),
  num1: ({ a, n }) => String(Number(BigInt(a) ** BigInt(n) % 10n)), num2: ({ D, d, m }) => only([1, 2, 5, 9].map((k) => D * k + m), (x) => x % d), num3: ({ a, b, c }) => { let t = 1; while (t % a || t % b || t % c) t++; return time(540 + t); }, num4: ({ L, W }) => { let h = 1; for (let i = 2; i <= W; i++) if (L % i === 0 && W % i === 0) h = i; return (L / h) * (W / h); }, num5: ({ n }) => { let f = 1n; for (let i = 2n; i <= BigInt(n); i++) f *= i; return /0*$/.exec(String(f))[0].length; }, num6: ({ n }) => { let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; return c; },
  cnt1: ({ W }) => { const w = (l) => { if (!l.length) return 1; let c = 0; for (const x of new Set(l)) { const i = l.indexOf(x); c += w([...l.slice(0, i), ...l.slice(i + 1)]); } return c; }; return w([...W]); }, cnt2: ({ m, w, x, y }) => subsets(m, x) * subsets(w, y), cnt3: ({ s }) => { let c = 0; for (let i = 1; i < 7; i++) for (let j = 1; j < 7; j++) if (i + j === s) c++; return frac(c, 36); }, cnt4: ({ R, B }) => pairs(R, B), cnt5: ({ H }) => find(2, 60, (n) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c++; return c === H; }), cnt6: ({ n }) => { let c = 0; for (let m = 0; m < 1 << n; m++) if (m) c++; return frac(c, 1 << n); },
  di1: (p, q) => { const row = q.tb.rows[p.i]; return solve((g) => row[1] * (1 + g / 100) - row[2], 0, 1000); }, di2: (p, q) => ratio(q.tb.rows.reduce((s, r) => s + r[1], 0), q.tb.rows.reduce((s, r) => s + r[2], 0)), di3: (p, q) => { let s = 0; for (const r of q.tb.rows) s += r[1]; return s / q.tb.rows.length; }, di4: (p, q) => [...q.tb.rows].sort((a, b) => b[2] / b[1] - a[2] / a[1])[0][0], di5: (p, q) => { const n = q.tb.rows.map((r) => Number(r[1].replace(/,/g, ''))); return (n[p.i] / n.reduce((a, b) => a + b)) * 100; }, di6: (p, q) => { const s = q.tb.rows.reduce((a, r) => a + r[1], 0); return q.tb.rows.filter((r) => r[1] * 6 > s).length; },
  ser1: ({ s }) => next.gaps(s), ser2: ({ s }) => next.mul(s), ser3: ({ s }) => { const a = s.filter((_, i) => i % 2 === 0); return a[2] - a[1] === a[1] - a[0] ? a[2] + a[2] - a[1] : 'no rule'; }, ser4: ({ s }) => next.gaps(s), ser5: ({ s }) => { const l = []; s.forEach((bad, i) => { for (let k = 2; k < 5; k++) { const f = i ? s[0] : s[1] / k; if (s.every((x, j) => (j === i) !== (x === f * k ** j))) l.push(bad); } }); return l.length === 1 ? l[0] : `found ${l.length}`; }, ser6: ({ s }) => { const p = [...s].map(at), d = p.slice(1).map((x, i) => (x - p[i] + 26) % 26); return A[(p[4] + d[3] + 1) % 26]; },
  cod1: ({ a, A: x, b }) => { const k = learn(a, x)[0]; return [...b].map((c) => sh(c, k)).join(''); }, cod2: ({ b }) => [...b].map((c) => [...A].reverse().join('')[at(c)]).join(''), cod3: ({ b }) => [...b].reduce((n, c) => n + c.charCodeAt(0) - 64, 0), cod4: ({ sent, T }) => { const h = sent.filter((s) => s[0].includes(T)), c = h[0][1].filter((x) => h.every((s) => s[1].includes(x)) && sent.every((s) => h.includes(s) || !s[1].includes(x))); return c.length === 1 ? c[0] : `found ${c.length}`; }, cod5: ({ a, A: x, b }) => { const k = learn([...a].reverse(), x)[0], o = []; for (let i = b.length - 1; i >= 0; i--) o.push(sh(b[i], k)); return o.join(''); }, cod6: ({ a, A: x, b }) => { const k = learn(a, x); return [...b].map((c, i) => sh(c, k[i])).join(''); },
  dir1: ({ d, t, a, b, e }) => { let x = 0, y = 0, k = d; for (const s of [a, b, e]) { x += V4[k][0] * s; y += V4[k][1] * s; k = (k + (t === 'right' ? 1 : 3)) % 4; } return `${Math.hypot(x, y)} km`; }, dir2: ({ d, t }) => { let [x, y] = V4[d]; for (const k of t) [x, y] = k > 0 ? [y, -x] : [-y, x]; return DIR[V4.findIndex((v) => v[0] === x && v[1] === y)]; }, dir3: ({ v, h, a, b, c }) => { const y = V4[v][1] * (a + c) - V4[v][1] * c, x = V4[h][0] * b; return `${y > 0 ? 'north' : 'south'}-${x > 0 ? 'east' : 'west'}`; }, dir4: ({ am, d }) => { const [x, y] = am ? [-1, 0] : [1, 0], [fx, fy] = V4[d], f = x * fx + y * fy, rt = x * fy - y * fx; return f > 0 ? 'In front of her' : f < 0 ? 'Behind her' : rt > 0 ? 'To her right' : 'To her left'; }, dir5: ({ i }) => REL[i], dir6: ({ c }) => { const [x, y] = c; return x === '+' ? { '+': 'Grandfather', '×': 'Father', '−': 'Father-in-law' }[y] : x === '×' ? { '+': 'Uncle', '−': 'Brother-in-law' }[y] : { '+': 'Mother', '×': 'Sister-in-law' }[y]; },
  seat1: ({ a, b }) => find(1, 80, (n) => n - a + 1 === b), seat2: ({ b, c }) => find(1, 90, (n) => n - c + 1 === b), seat3: ({ N: n, a, b }) => { let c = 0; for (let i = a + 1; i < n - b + 1; i++) c++; return c; },
  seat4: ({ n, c, k }) => only(perm(n).filter((p) => c.every((t) => clue(t)(p))), (p) => p[k]), seat5: ({ n, c, X, k }) => only(perm(n.slice(1)).map((p) => [n[0], ...p]).filter((p) => c.every((t) => clue(t, true)(p))), (p) => p[(p.indexOf(X) + k) % 6]), seat6: ({ n, c, k }) => only(perm(n).filter((p) => c.every((t) => clue(t)(p))), (p) => p[k]),
  clk1: ({ h, m }) => { let H = 0, M = 0; for (let i = 0; i < (h % 12) * 60 + m; i++) { H = (H + 0.5) % 360; M = (M + 6) % 360; } const d = Math.abs(H - M); return `${Math.min(d, 360 - d)}°`; }, clk2: ({ d, n }) => { for (let i = 0; i < n; i++) d = d === 6 ? 0 : d + 1; return D7[d]; }, clk3: ({ mi, D, y, n }) => { const a = y + n, t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], Y = mi < 2 ? a - 1 : a; return D7[(Y + Math.floor(Y / 4) - Math.floor(Y / 100) + Math.floor(Y / 400) + t[mi] + D) % 7]; }, clk4: ({ g, sg, h }) => { let s = 480; for (let i = 0; i < h; i++) s += 60 + sg * g; return time(s); },
  clk5: ({ S, c }) => { // tries all ways to put up to 3 things into the three sets
    const T = Array.from({ length: 8 }, (_, i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1]), is = (w, [t, x, y]) => (t === 'All' ? !w.some((e) => e[x] && !e[y]) : t === 'No' ? !w.some((e) => e[x] && e[y]) : w.some((e) => e[x] && e[y])), f = [true, true];
    const go = (i, w) => { if (w.length === 4 || i === 8) { if ([0, 1, 2].every((k) => w.some((e) => e[k])) && S.every((s) => is(w, s))) c.forEach((x, j) => { if (!is(w, x)) f[j] = false; }); return; } go(i + 1, [...w, T[i]]); go(i + 1, w); }; go(1, []);
    return f[0] && f[1] ? 'Both follow' : f[0] ? 'Only conclusion I follows' : f[1] ? 'Only conclusion II follows' : 'Neither follows'; },
  clk6: ({ t }) => { for (let m = 0; m < 720; m++) if ((360 - (m * 0.5) % 360) % 360 === (t * 0.5) % 360 && (360 - (m * 6) % 360) % 360 === (t * 6) % 360) return `${Math.floor(m / 60) || 12}:${String(m % 60).padStart(2, '0')}`; },
};

let n = 0, bad = 0; const fail = (m) => { bad++; if (bad < 25) console.log('✗', m); };
const value = (t) => { const s = /loss|less/.test(t) && !/^No/.test(t) ? -1 : 1; return /^No (change|profit)/.test(t) ? 0 : s * Number(t.replace('−', '-').replace(/[^\d.-]/g, '')); };
for (const id of MAKERS.keys()) {
  if (!SOLVE[id]) { fail(`${id}: no second solution`); continue; }
  for (let i = 0; i < N; i++) {
    const q = makeQuestion(id, `check${i}`); let v; n++;
    try { v = SOLVE[id](q.p, q); } catch (e) { fail(`${id} ${i}: ${e.message}`); break; }
    const right = q.options[q.answer].t, same = typeof v === 'number' ? near(value(right), v) : v === right;
    if (!same) { fail(`${id} ${i}: marked “${right}”, second solution “${v}”: ${q.q.slice(0, 200)}`); break; }
    if (q.options.length !== 4 || new Set(q.options.map((o) => o.t)).size !== 4) fail(`${id} ${i}: options ${q.options.map((o) => o.t)}`);
    if (/undefined|NaN|Infinity|\$\{|\d\.\d{3,}/.test(JSON.stringify([q.q, q.options, q.steps, q.short]))) fail(`${id} ${i}: a hole in the text`);
    if (typeof v === 'number' && q.options.some((o, k) => k !== q.answer && near(value(o.t), v) && near(value(o.t), value(right)) && Math.abs(value(o.t) - v) < 0.005)) fail(`${id} ${i}: two right options`);
  }
}
console.log(`${MAKERS.size} question makers, ${n} questions solved twice, ${bad} failed`); process.exit(bad ? 1 : 0);
