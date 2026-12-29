// Runs random 8086 instructions in BusStop and writes the results to c.txt and mem.bin in the current folder.
// node scripts/check-8086.mjs 200000 2, then python3 scripts/check-8086.py compares them with Unicorn (pip install unicorn).
import { Cpu } from '../public/busstop/cpu/cpu.js'; import fs from 'fs';
const N = +process.argv[2], seed = +process.argv[3] || 1; let s = seed * 7919 >>> 0;
const rnd = (n) => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) % n; };
const base = new Uint8Array(1 << 20); for (let i = 0; i < base.length; i++) base[i] = rnd(256); base.fill(0, 0, 4); fs.writeFileSync('mem.bin', base);
const skip = new Set([0x0f, 0x9b, 0xf4, 0xcc, 0xcd, 0xce, 0xd6, 0xf0, 0xf1, 0xf2, 0xf3]); for (let i = 0x60; i < 0x70; i++) skip.add(i); for (let i = 0xd8; i < 0xe0; i++) skip.add(i); for (const i of [0xe4, 0xe5, 0xe6, 0xe7, 0xec, 0xed, 0xee, 0xef, 0xc0, 0xc1, 0xc8, 0xc9]) skip.add(i);
const c = new Cpu(); c.quiet = true; c.mem.set(base); const EDGE = [0, 1, 0x7f, 0x80, 0xff, 0x7fff, 0x8000, 0xffff, 0x99, 0x0a]; const val = () => rnd(4) ? rnd(65536) : EDGE[rnd(10)];
const touched = []; const wm = c.wm.bind(c); c.wm = (sr, o, w, v, h) => { const a = c.phys(c.s[sr], o); touched.push(a); if (w) touched.push(c.phys(c.s[sr], o + 1)); if (w && (o & 0xffff) === 0xffff) c.edge = 1; return wm(sr, o, w, v, h); }; const rm = c.rm.bind(c); c.rm = (sr, o, w, y) => { if (w && (o & 0xffff) === 0xffff) c.edge = 1; return rm(sr, o, w, y); };
const out = []; let made = 0, err = 0; const use = {};
while (made < N) {
  let b = []; const pre = rnd(12) === 0 ? [0x26, 0x2e, 0x36, 0x3e][rnd(4)] : 0; if (pre) b.push(pre); let op = rnd(256); if (skip.has(op) || [0x26, 0x2e, 0x36, 0x3e].includes(op)) continue;
  const isStr = op >= 0xa4 && op < 0xb0 && op !== 0xa8 && op !== 0xa9, rep = isStr && rnd(2); if (rep) b.push(rnd(2) ? 0xf3 : 0xf2); b.push(op); for (let i = 0; i < 6; i++) b.push(rnd(3) ? rnd(256) : [0, 1, 0xff, 0x80][rnd(4)]);
  const m = b[b.length - 6], reg = m >> 3 & 7, isR = m >> 6 === 3;
  if (op === 0x8e && (reg & 4 || (reg & 3) === 1)) continue; if (op === 0x8c && reg & 4) continue; if (op === 0x8d && isR || (op === 0xc4 || op === 0xc5) && isR) continue; if ((op === 0x8f || op === 0xc6 || op === 0xc7) && reg) continue; if ((op & 0xfc) === 0xd0 && reg === 6) continue; if (op === 0xfe && reg > 1) continue; if (op === 0xff && (reg === 7 || isR && (reg === 3 || reg === 5))) continue; if ((op === 0xf6 || op === 0xf7) && reg === 1) continue; if (op === 0xd4 && !m) continue; if (op === 0x54 || op === 0xff && reg === 6 && isR && (m & 7) === 4) continue; // PUSH SP is different by design
  const r = Array.from({ length: 8 }, val), sg = Array.from({ length: 4 }, () => 0x1000 + rnd(0x6000)); if (rep) r[1] = rnd(20); if ((op & 0xfe) === 0xd2 && rnd(8)) r[1] = r[1] & 0xff00 | rnd(18); if ((r[1] & 255) > 31 && (op & 0xfe) === 0xd2) continue; const ip = 0x100 + rnd(0xe000), f = 2 | (rnd(65536) & 0xcd5);
  c.r.set(r); c.s.set(sg); c.ip = ip; c.f = f; c.halted = false; c.edge = 0; const at = c.phys(sg[1], ip), old = c.mem.slice(at, at + 9); c.mem.set(b, at); touched.length = 0; let ok = true; try { c.step(); } catch { ok = false; err++; }
  const w = [...new Set(touched)].map((a) => [a, c.mem[a]]); if (!ok && !c.edge) { out.push(JSON.stringify([b, r, sg, ip, f, 0])); made++; } if (ok && !c.edge) { out.push(JSON.stringify([b, r, sg, ip, f, [...c.r], [...c.s], c.ip, c.f, w])); made++; use[op] = (use[op] || 0) + 1; }
  for (const [a] of w) c.mem[a] = base[a]; c.mem.set(base.subarray(at, at + 9), at);
  if (out.length > 20000) { fs.appendFileSync('c.txt', out.join('\n') + '\n'); out.length = 0; }
}
if (out.length) fs.appendFileSync('c.txt', out.join('\n') + '\n'); console.log(made, 'cases', err, 'divide errors and the like', Object.keys(use).length, 'opcodes');
