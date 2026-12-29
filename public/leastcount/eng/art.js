// Pieces for the drawings of the apparatus. The colours come from styles.css: one bench colour for each area, night for light.
export const f1 = v => (Math.round(v * 10) / 10).toString();
export const t = (x, y, s, c = '', a = 'middle') => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${c}">${s}</text>`;
export const l = (a, b, c, d, k = 'st', o = '') => `<path d="M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}" class="${k}" ${o}/>`;
export const r = (x, y, w, h, k = 'mt', o = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" class="${k}" ${o}/>`;
export const c = (x, y, q, k = 'mt', o = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(q)}" class="${k}" ${o}/>`;
export const p = (d, k = 'st', o = '') => `<path d="${d}" class="${k}" ${o}/>`;
export const room = (b, o = {}) => `<svg viewBox="0 0 640 ${o.h || 280}" class="room" role="img" aria-label="${o.label || 'The apparatus'}">${b}</svg>`;
export const table = y => r(-900, y, 2440, 8, 'wd') + r(-900, y + 8, 2440, 90, 'wd2');
/** The colour of light with this wavelength in nm */
export function wl(n) { const g = (a, b) => (n - a) / (b - a); let R = 0, G = 0, B = 0; if (n < 440) { R = Math.max(0, .55 * (1 - g(380, 440)) + .15); B = 1; } else if (n < 490) { G = g(440, 490); B = 1; } else if (n < 510) { G = 1; B = 1 - g(490, 510); } else if (n < 580) { R = g(510, 580); G = 1; } else if (n < 645) { R = 1; G = 1 - g(580, 645); } else R = 1; const q = v => Math.round(255 * Math.min(1, .1 + .92 * v) ** .8); return `rgb(${q(R)},${q(G)},${q(B)})`; }
export const ray = (a, b, x, y, col, w = 2.4, o = 1) => `<path d="M${f1(a)} ${f1(b)}L${f1(x)} ${f1(y)}" stroke="${col}" stroke-width="${w}" opacity="${o.toFixed ? o.toFixed(2) : o}" fill="none" stroke-linecap="round"/><path d="M${f1(a)} ${f1(b)}L${f1(x)} ${f1(y)}" class="flow" stroke-width="${Math.max(1.4, w)}" opacity="${o.toFixed ? o.toFixed(2) : o}"/>`;
/** Dots that run along a wire, in the direction of the current: from plus to minus. on = is there a current? */
export const amps = (d, on = true) => on ? `<path d="${d}" class="amp"/>` : '';
/** What the eye sees in an eyepiece. I(x) from 0 to 1 over the width, x from -1 to 1 */
export function field(b, o = {}) { const id = 'ey' + (o.id || ''); return `<svg viewBox="-150 -150 300 300" class="eye" role="img" aria-label="${o.label || 'View through the eyepiece'}"><defs><clipPath id="${id}"><circle r="142"/></clipPath></defs><circle r="146" class="rim"/><g clip-path="url(#${id})"><rect x="-150" y="-150" width="300" height="300" fill="${o.bg || '#050507'}"/>${b}</g>${o.cross === false ? '' : l(0, -142, 0, 142, 'cw') + l(-142, 0, 142, 0, 'cw')}</svg>`; }
export function strips(I, col, o = {}) { const n = o.n || 150, a = o.x0 ?? -150, w = o.w ?? 300, y = o.y ?? -150, h = o.h ?? 300; let s = ''; for (let i = 0; i < n; i++) { const v = Math.max(0, Math.min(1, I((i + .5) / n * 2 - 1))); if (v > .012) s += `<rect x="${f1(a + i * w / n)}" y="${y}" width="${f1(w / n + .6)}" height="${h}" fill="${col}" opacity="${v.toFixed(2)}"/>`; } return s; }
export function rings(I, col, cx, cy, R = 340, st = 2) { let s = ''; for (let q = st / 2; q < R; q += st) { const v = I(q); if (v > .02) s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(q)}" fill="none" stroke="${col}" stroke-width="${st + .5}" opacity="${Math.min(1, v).toFixed(2)}"/>`; } return s; }
/** Parts of circuits */
export const wire = d => p(d, 'cu'), dot = (x, y) => c(x, y, 3.4, 'jn');
export const res = (x, y, s, v) => r(x - 32, y - 9, 64, 18, 'cmp') + t(x, y - 16, s, 'lb') + (v ? t(x, y + 26, v, 'sm') : ''), resv = (x, y, s, v) => r(x - 9, y - 32, 18, 64, 'cmp') + t(x + 16, y - 2, s, 'lb', 'start') + (v ? t(x + 16, y + 16, v, 'sm', 'start') : '');
export const met = (x, y, s, o = '') => c(x, y, 19, 'cmp', o) + t(x, y + 6, s, 'lb');
export const cellh = (x, y, s) => r(x - 7, y - 3, 14, 6, 'bgc') + l(x - 6, y - 15, x - 6, y + 15, 'cu') + l(x + 6, y - 8, x + 6, y + 8, 'cu2') + (s ? t(x, y - 22, s, 'lb') : '');
export const diode = (x, y, s) => p(`M${x - 11} ${y - 11}V${y + 11}L${x + 9} ${y}Z`, 'cmpf') + l(x + 10, y - 12, x + 10, y + 12, 'cu') + (s ? t(x, y - 20, s, 'lb') : '');
export const varr = (x, y, s) => res(x, y, '') + (s ? t(x, y - 28, s, 'lb') : '') + p(`M${x - 26} ${y + 20}L${x + 26} ${y - 20}M${x + 26} ${y - 20}l-9 1M${x + 26} ${y - 20}l-3 9`, 'cu');
/** Lamp, telescope and other optical things */
export const lamp = (x, y, col, s) => `<circle cx="${x}" cy="${y}" r="46" fill="${col}" class="glow"/>` + r(x - 17, y - 34, 34, 62, 'mt') + `<rect x="${x + 3}" y="${y - 12}" width="14" height="24" fill="${col}"/>` + r(x - 5, y + 28, 10, 40, 'mt2') + (s ? t(x, y - 44, s, 'lb') : '');
export const laser = (x, y, s = 'laser') => r(x, y - 14, 84, 28, 'mt') + r(x + 84, y - 5, 8, 10, 'mt2') + r(x + 34, y + 14, 12, 50, 'mt2') + t(x + 42, y - 22, s, 'lb');
export const needle = (x, y, k = 'nd', h = 60) => p(`M${f1(x)} ${y}V${y - h + 14}l-3 0 3 -14 3 14 -3 0`, k), stand = (x, y, h) => r(x - 3, y - h, 6, h, 'mt2') + r(x - 16, y - 6, 32, 8, 'mt');
