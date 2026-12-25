// src/lib/drive/rng.js: random numbers from a seed. The same seed gives the same paper on every device.
export function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
export function rng(seed) {
  let a = typeof seed === 'number' ? seed >>> 0 : hash(String(seed));
  const next = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 4; i++) next();
  const r = {
    next, int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)), pick: (l) => l[Math.floor(next() * l.length)],
    shuffle: (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; },
    some: (l, n) => r.shuffle(l).slice(0, n),
    /** draws until the test passes */
    until: (make, good) => { for (let i = 0; i < 20000; i++) { const x = make(); if (good(x)) return x; } throw new Error('no numbers found'); },
  };
  return r;
}
