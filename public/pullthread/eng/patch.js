// Exercises are stored as small changes to a base project.
import { PARTS } from './model.js';
export const KEYS = PARTS.map(p => p[0]);
export const copy = p => ({ name: p?.name || 'My project', about: p?.about || '', statement: p?.statement || '', ...Object.fromEntries(KEYS.map(k => [k, p?.[k] || ''])) });
export function patch(p, d, base) { const o = { ...p }; for (const k in d || {}) { const v = d[k]; if (v === 'keep') continue; if (v === 'base') { o[k] = base[k]; continue; } if (typeof v === 'string') { o[k] = v; continue; } for (const [a, b, all] of v) { if (!o[k].includes(a)) throw new Error(`${k}: "${a.slice(0, 60)}" was not found`); o[k] = all ? o[k].split(a).join(b) : o[k].replace(a, () => b); } } return o; }
const dfd1 = t => t.replace(/level 1\s*\n[\s\S]*?(?=\ndata |$)/, 'level 1\nexternal Customer, Operator\n\n');
/** The project with which an exercise starts */
export function begin(t, base) { let p = patch(copy(base), t.start, base); if (t.id === 'draw-dfd') p.dfd = dfd1(p.dfd); if (t.id === 'draw-seq') p.seq = p.seq.replace(/sequence Take back a book\n[\s\S]*?\n\n/, 'sequence Take back a book\n\n'); if (t.id === 'black-hole') p.dfd = p.dfd.replace('2 -> Cook : order\n', '').replace('process 2 Follow the order\n', 'process 2 Follow the order\nprocess 3 Tell the cook\nOrders -> 3 : order\n').replace('1 -> Menu : dishes', 'Orders -> Menu : dishes'); if (t.only) for (const k of KEYS) if (!t.only.includes(k)) p[k] = ''; return p; }
/** The project after the model answer */
export function solve(t, base) { const p = patch(begin(t, base), t.answer, base); if (t.id === 'black-hole') p.dfd = p.dfd.replace('Orders -> 3 : order\n', 'Orders -> 3 : order\n3 -> Cook : order\n').replace('Orders -> Menu : dishes', '1 -> Menu : dishes'); return p; }
