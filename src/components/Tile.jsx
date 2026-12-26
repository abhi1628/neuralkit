// src/components/Tile.jsx: one tile of the site. The homepage and the list pages (articles, tutorials, roadmaps, programs) use it.
import { Link } from 'react-router-dom';
import { SUBJECTS } from '../data/subjects';
import LabArt from './LabArt';
import { trackEvent } from '../utils';
import { colorOf, inApp, isNew } from '../lib/siteUi';

export function Go({ u, children, ...rest }) { return inApp(u) ? <Link to={u} {...rest}>{children}</Link> : <a href={u} {...rest}>{children}</a>; }

export default function Tile({ t, foot }) {
  return (
    <li><Go u={t.u} className={`tile k-${t.k}`} style={{ '--bg': t.bg || colorOf(t.s, SUBJECTS), '--ink': t.ink }} onClick={() => t.k !== 'read' && trackEvent('tool_selected', { tool_name: t.t })}>
      <span className="tile-top">{t.k === 'labs' ? <LabArt id={t.id} /> : <span aria-hidden="true">{t.w}</span>}{isNew(t.d) && <em>New</em>}</span>
      <strong>{t.t}</strong>{t.a && <small>{t.a}</small>}<span className="q">{t.q}</span>{foot && <small>{foot}</small>}
    </Go></li>
  );
}
