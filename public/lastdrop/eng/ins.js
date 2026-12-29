// The instruments. read gives the value that the instrument would show without a zero error
const mk = (kind, name, unit, d, o) => ({ kind, name, unit, d, ...o });
export const V = (name, unit, d, n, read, o = {}) => mk('vernier', name, unit, d, { n, read, ...o }), ARC = (name, read, o = {}) => mk('arc', name, '°', .5, { n: 30, big: 10, mid: 2, read, ...o });
export const SC = (name, unit, pitch, n, read, o = {}) => mk('screw', name, unit, pitch, { pitch, n, read, ...o }), M = (name, unit, d, max, read, o = {}) => mk('meter', name, unit, d, { max, lc: d / 2, read, ...o });
export const RU = (name, unit, d, read, o = {}) => mk('rule', name, unit, d, { read, ...o }), TH = (name, read, o = {}) => mk('tube', name, '°C', o.d || 1, { lc: (o.d || 1) / 2, read, ...o }), DG = (name, unit, lc, read, o = {}) => mk('digit', name, unit, lc, { read, ...o }), W = (name, lc, read, o = {}) => mk('watch', name, 's', lc, { read, ...o });
/** A control: name in the state, text, from, to, start, step */
export const K = (k, label, min, max, v, step, unit = '', o = {}) => ({ k, label, min, max, v, step, unit, ...o }), OPT = (k, label, opts, o = {}) => ({ k, label, opts, v: opts[0][0], ...o });
/** A burette: 0 at the top, numbers grow downwards. top: dark solution, read at the upper edge */
export const BU = (name, read, o = {}) => mk('burette', name, 'mL', .1, { lc: .05, read, dp: 2, ...o });
export const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI, G = 9.81;
