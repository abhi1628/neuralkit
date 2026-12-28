// All numbers that one reads from an antenna
import { read, db, swr, cx } from './ant.js'; import { turn } from './why.js';
export const cutOf = (R, plane) => (R['c' + plane] ||= turn(R, plane, R.D.fine ? .25 : R.D.id === 'horn' ? .5 : 1));
export function nums(R) { if (R.num) return R.num; const h = read(cutOf(R, 'h')), v = read(cutOf(R, 'v')), max = Math.max(h.max, v.max), z0 = R.D.z0 || 50, o = { h, v, max, z0, z: R.z }; if (R.z) { o.swr = swr(R.z, z0); o.gam = (o.swr - 1) / (o.swr + 1); } o.area = 10 ** (max / 10) * R.lam ** 2 / 4 / Math.PI; if (R.A) o.eff = 1 - R.A.lost / R.A.pin; else if (R.M.eff) o.eff = R.M.eff; if (R.M.area) o.ae = 10 ** (max / 10) * R.lam ** 2 / 4 / Math.PI / R.M.area; return (R.num = o); }
export { db, swr, cx };
