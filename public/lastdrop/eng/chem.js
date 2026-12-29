// Chemistry behind the drawings: pH from the balance of charges, colours of indicators, colours of mixtures
export const Kw = 1e-14, log = Math.log10, pow = Math.pow;
/** Charge of one acid with these pK values at this [H+], per mole (n1 for H2A -> HA-, n2 for A2-) */
const neg = (pK, h) => { let p = 1, s = 1, z = 0; pK.forEach((k, i) => { p *= pow(10, -k) / h; s += p; z += (i + 1) * p; }); return z / s; };
/** pH of a mixture. acids = [[concentration, [pK1, pK2 …]]] counted as fully protonated, base = strong base minus strong acid in mol/L */
export function pH(acids, base = 0) { let a = -1, b = 15; for (let i = 0; i < 70; i++) { const m = (a + b) / 2, h = pow(10, -m), q = base + h - Kw / h - acids.reduce((s, [c, k]) => s + c * neg(k, h), 0); if (q > 0) a = m; else b = m; } return (a + b) / 2; }
/** Share of the coloured (basic) form of an indicator */
export const share = (ph, pK) => 1 / (1 + pow(10, pK - ph));
export const IND = { php: 9.4, mo: 3.7 };
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
export const mix = (a, b, t) => { t = Math.max(0, Math.min(1, t)); const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
/** Several colours along a line: [[place, colour], …] */
export const along = (L, x) => { if (x <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (x <= L[i][0]) return mix(L[i - 1][1], L[i][1], (x - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L.at(-1)[1]; };
export const WATER = '#eef8fd';
export const phenol = ph => along([[0, WATER], [.02, '#f8f4f8'], [.05, '#fbdcec'], [.2, '#f8b4d8'], [.6, '#f062ae'], [1, '#e6007e']], share(ph, IND.php)), methyl = ph => along([[0, '#e8352e'], [.35, '#f2622d'], [.65, '#f79a2f'], [1, '#ffd23a']], share(ph, IND.mo));
/** Universal indicator / pH paper, one colour for each pH */
export const UNI = [[0, '#c8102e'], [2, '#e23d28'], [3, '#f06a22'], [4, '#f7941d'], [5, '#fdc82f'], [6, '#e2dc3a'], [7, '#5cb531'], [8, '#1e9e6a'], [9, '#12809c'], [10, '#2560b0'], [11, '#3a48a8'], [12, '#50389c'], [14, '#5f2486']], uni = ph => along(UNI, ph);
/** The volume at which f(V) reaches the value y. f must grow or fall steadily */
export const solve = (f, y, a, b) => { const up = f(b) > f(a); for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if ((f(m) < y) === up) a = m; else b = m; } return (a + b) / 2; };
