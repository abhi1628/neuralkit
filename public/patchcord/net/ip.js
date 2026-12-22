// Addresses are plain strings ('192.168.1.1', '2001:db8::1'). These helpers do the arithmetic.
export const is6 = a => a.includes(':'), W = a => is6(a) ? 128 : 32; const memo = new Map();
export function v4(s) { const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s); if (!m) return null; const p = m.slice(1).map(Number); return p.some(x => x > 255) ? null : p.join('.'); }
export function v6(s) { s = s.toLowerCase(); if (!/^[0-9a-f:]+$/.test(s) || !s.includes(':') || /:::/.test(s) || s.split('::').length > 2) return null; const [h, t] = s.split('::'), sp = x => x ? x.split(':') : []; let g; if (t === undefined) { g = sp(h); if (g.length !== 8) return null; } else { const a = sp(h), b = sp(t); if (a.length + b.length > 7) return null; g = [...a, ...Array(8 - a.length - b.length).fill('0'), ...b]; } if (g.some(x => !/^[0-9a-f]{1,4}$/.test(x))) return null; return str6(g.reduce((n, x) => n << 16n | BigInt(parseInt(x, 16)), 0n)); }
export const addr = s => v4(s) || v6(s);
export const str4 = n => [24n, 16n, 8n, 0n].map(k => Number(n >> k & 255n)).join('.');
export function str6(n) { const g = Array.from({ length: 8 }, (_, i) => Number(n >> BigInt(112 - 16 * i) & 65535n)); let b = -1, l = 1; for (let i = 0; i < 8; i++) { let j = i; while (j < 8 && !g[j]) j++; if (j - i > l) { b = i; l = j - i; } } const h = g.map(x => x.toString(16)); return b < 0 ? h.join(':') : h.slice(0, b).join(':') + '::' + h.slice(b + l).join(':'); }
export const num = a => { let n = memo.get(a); if (n === undefined) { n = is6(a) ? (() => { const [h, t] = a.split('::'), sp = x => x ? x.split(':') : [], A = sp(h), B = t === undefined ? [] : sp(t); return [...A, ...Array(8 - A.length - B.length).fill('0'), ...B].reduce((q, x) => q << 16n | BigInt(parseInt(x, 16)), 0n); })() : a.split('.').reduce((q, x) => q << 8n | BigInt(x), 0n); memo.set(a, n); } return n; };
const full = w => (1n << BigInt(w)) - 1n, mk = (len, w) => full(w) ^ full(w - len);
export const netOf = (a, len) => { const w = W(a), n = num(a) & mk(len, w); return w === 32 ? str4(n) : str6(n); };
export const inNet = (a, net, len) => W(a) === W(net) && !((num(a) ^ num(net)) & mk(len, W(a)));
export const lastOf = (a, len) => { const w = W(a), n = num(a) | full(w - len); return w === 32 ? str4(n) : str6(n); };
export const maskOf = len => str4(mk(len, 32)), wildOf = len => str4(full(32 - len)), plus = (a, k) => W(a) === 32 ? str4(num(a) + BigInt(k)) : str6(num(a) + BigInt(k));
export const lenOf = m => { if (!v4(m)) return null; const s = num(m).toString(2).padStart(32, '0'); return /^1*0*$/.test(s) ? s.indexOf('0') < 0 ? 32 : s.indexOf('0') : null; };
export const wildHit = (a, b, w) => !((num(a) ^ num(b)) & (full(32) ^ num(w)));
export const klass = a => { const x = +a.split('.')[0]; return x < 128 ? 8 : x < 192 ? 16 : 24; }, isPriv = a => inNet(a, '10.0.0.0', 8) || inNet(a, '172.16.0.0', 12) || inNet(a, '192.168.0.0', 16);
export const BC = 'ffff.ffff.ffff', mac = n => ('0200' + (n >>> 0).toString(16).padStart(8, '0')).replace(/(.{4})(?=.)/g, '$1.'), macWin = m => m.replace(/\./g, '').toUpperCase().replace(/(..)(?=.)/g, '$1-');
export const linkLocal = m => { const h = m.replace(/\./g, ''), b = (parseInt(h.slice(0, 2), 16) ^ 2).toString(16).padStart(2, '0'); return v6(`fe80::${b}${h.slice(2, 4)}:${h.slice(4, 6)}ff:fe${h.slice(6, 8)}:${h.slice(8)}`); };
