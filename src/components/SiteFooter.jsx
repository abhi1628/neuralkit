// src/components/SiteFooter.jsx — the same footer on every page: main sections plus About,
// Contact and Privacy. AdSense reviewers (and visitors) look for these on every page.
// scripts/prerender.js writes the same links into the static HTML.
import { Link } from 'react-router-dom';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/learn', label: 'Articles' },
  { to: '/tutorials', label: 'Tutorials' },
  { to: '/breakit', label: 'BreakIt' },
  { to: '/roadmaps', label: 'Roadmaps' },
  { to: '/drive-day', label: 'Drive Day' },
  { to: '/errors', label: 'Error Doctor' },
  { to: '/playground', label: 'Code Playground' },
  { to: '/lab-programs', label: 'All Labs' },
  { href: '/regwire/', label: 'Verilog Lab' },
  { href: '/busstop/', label: '8086 Lab' },
  { href: '/patchcord/', label: 'Networks Lab' },
  { href: '/probetip/', label: 'Circuits Lab' },
  { href: '/casetrail/', label: 'Process Mining Lab' },
  { href: '/rowcall/', label: 'SQL and DBMS Lab' },
  { href: '/pullthread/', label: 'Software Engineering Lab' },
  { href: '/rgpv-labs/', label: 'RGPV Labs' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/privacy', label: 'Privacy Policy' },
];

const S = {
  footer: { borderTop: '1px solid var(--border-medium)', background: 'var(--bg-primary)', color: 'var(--text-muted)', padding: '28px 20px 36px', fontSize: '0.85rem' },
  inner: { maxWidth: '1040px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' },
  nav: { display: 'flex', flexWrap: 'wrap', gap: '6px 18px' },
  link: { color: 'var(--text-secondary)', textDecoration: 'none' },
};

export default function SiteFooter() {
  return (
    <footer style={S.footer}>
      <div style={S.inner}>
        <nav aria-label="Site" style={S.nav}>
          {FOOTER_LINKS.map((l) => (l.href
            ? <a key={l.href} href={l.href} style={S.link}>{l.label}</a> // RegWire, BusStop, PatchCord, ProbeTip, CaseTrail, RowCall and PullThread are separate pages, not a React route
            : <Link key={l.to} to={l.to} style={S.link}>{l.label}</Link>))}
        </nav>
        <div>
          © {new Date().getFullYear()} ZeroAPI · Built by Prof. Abhishek Singh, Jabalpur, India ·
          Operated by CodeWorksPress (UDYAM-MP-24-0112722)
        </div>
      </div>
    </footer>
  );
}
