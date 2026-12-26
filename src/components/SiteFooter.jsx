// src/components/SiteFooter.jsx: the same footer on every page, with the four groups of src/data/siteGroups.js and
// About, Contact and Privacy. AdSense reviewers (and visitors) look for these on every page.
// scripts/prerender.js writes the same links into the static HTML.
import SiteLink from './SiteLink';
import { GROUPS, SITE_LINKS } from '../data/siteGroups';

export default function SiteFooter() {
  return (
    <footer className="zf">
      <nav aria-label="Site" className="zf-in">
        {GROUPS.map((g) => (
          <div key={g.id} className={`zf-g zf-${g.id}`}>
            <h2>{g.name}</h2>
            <ul>{g.cols.flatMap((c) => c.links).filter((l) => !/for-teachers/.test(l.href || '')).map((l) => <li key={l.label}><SiteLink link={l} /></li>)}{g.id === 'teachers' && <li><a href="/probetip/for-teachers/">A lab in your class</a></li>}</ul>
          </div>
        ))}
      </nav>
      <div className="zf-last">
        <p>{SITE_LINKS.map((l) => <SiteLink key={l.label} link={l} />)}</p>
        <p>© {new Date().getFullYear()} ZeroAPI. Built by Prof. Abhishek Singh, Jabalpur, India. Operated by CodeWorksPress (UDYAM-MP-24-0112722).</p>
      </div>
    </footer>
  );
}
