// src/components/GoOn.jsx: four tiles at the end of an article or chapter: the lab of the subject, then other pages of it.
import { TILES } from '../data/catalog';
import Tile from './Tile';
export default function GoOn({ u }) {
  const me = TILES.find((t) => t.u === u), s = me?.s || [];
  const near = (t) => (t.s[0] === s[0] ? 0 : t.s.includes(s[0]) ? 1 : 2), others = TILES.filter((t) => t.u !== u && t.s.some((x) => s.includes(x))).map((t, i) => [near(t), i, t]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
  const own = (k) => others.filter((t) => k.includes(t.k) && t.s[0] === s[0]);
  const pick = [...own(['labs']).slice(0, 1), ...own(['practise', 'tools']).slice(0, 2), ...others.filter((t) => t.k === 'read')].slice(0, 4);
  return pick.length ? <section className="go-on" aria-labelledby="go-on-t"><h2 id="go-on-t">Go on with</h2><ul className="tiles">{pick.map((t) => <Tile key={t.u} t={t} />)}</ul></section> : null;
}
