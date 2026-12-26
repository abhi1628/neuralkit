// src/components/Navbar.jsx
// The menu of every page. Its four groups stand in src/data/siteGroups.js.
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../ThemeContext';
import { Wordmark } from './Logo';
import SiteLink from './SiteLink';
import { GROUPS } from '../data/siteGroups';

const YT_URL = 'https://www.youtube.com/@pyofpython9668';

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}
function MenuIcon({ open }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}
function YouTubeIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#ff0000" />
      <polygon points="9.5,7.5 9.5,16.5 17,12" fill="#fff" />
    </svg>
  );
}

/** fixed: the bar stays at the top while scrolling (homepage). On other pages it scrolls away with the text. */
export default function Navbar({ fixed = false }) {
  const { theme, toggleTheme } = useTheme(), { pathname } = useLocation();
  const [open, setOpen] = useState(null), [menu, setMenu] = useState(false), [solid, setSolid] = useState(false);
  const box = useRef(null), isDark = theme === 'dark';

  // Another page: everything closed. (Set during render, so no closed menu flashes.)
  const [at, setAt] = useState(pathname);
  if (at !== pathname) { setAt(pathname); setOpen(null); setMenu(false); }

  useEffect(() => {
    if (!fixed) return undefined;
    const f = () => setSolid(window.scrollY > 24);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, [fixed]);
  useEffect(() => {
    if (!open && !menu) return undefined;
    const key = (e) => { if (e.key !== 'Escape') return; box.current?.querySelector('[aria-expanded="true"]')?.focus(); setOpen(null); setMenu(false); };
    const out = (e) => { if (!box.current?.contains(e.target)) { setOpen(null); setMenu(false); } };
    document.addEventListener('keydown', key); document.addEventListener('pointerdown', out);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', out); };
  }, [open, menu]);
  const close = () => { setOpen(null); setMenu(false); };
  const here = (l) => l.to && (pathname === l.to || pathname.startsWith(`${l.to}/`));
  const columns = (g) => g.cols.map((c) => (
    <div key={c.name}>
      <p className="zn-col">{c.name}</p>
      <ul>{c.links.map((l) => <li key={l.label}><SiteLink link={l} onClick={close} aria-current={l.to === pathname ? 'page' : undefined}>{l.label}{l.note && <small>{l.note}</small>}</SiteLink></li>)}</ul>
    </div>
  ));

  return (
    <header ref={box} className={`zn${fixed ? ' is-fixed' : ''}${solid || open || menu ? ' is-solid' : ''}`}>
      <div className="zn-bar">
        <Link to="/" className="zn-logo" aria-label="ZeroAPI home" onClick={close}><Wordmark style={{ fontSize: '1.35rem' }} /></Link>
        <nav className="zn-groups" aria-label="Main">
          {GROUPS.map((g) => (
            <button key={g.id} type="button" className={g.cols.some((c) => c.links.some(here)) ? 'is-here' : ''} aria-expanded={open === g.id} aria-controls="zn-panel" onClick={() => setOpen(open === g.id ? null : g.id)}>
              {g.name}<svg width="10" height="7" viewBox="0 0 10 7" aria-hidden="true"><path d="M1 1.2 5 5.4 9 1.2" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </button>
          ))}
        </nav>
        <Link to="/playground" className="zn-play" onClick={close} aria-current={pathname === '/playground' ? 'page' : undefined}>Playground</Link>
        <Link to="/about" className="zn-about" onClick={close}>About</Link>
        <a href={YT_URL} target="_blank" rel="noopener noreferrer" className="zn-yt" aria-label="YouTube: pyofpython"><YouTubeIcon /></a>
        <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>{isDark ? <SunIcon /> : <MoonIcon />}</button>
        <button type="button" className="icon-btn zn-burger" onClick={() => { setOpen(null); setMenu(!menu); }} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="zn-menu"><MenuIcon open={menu} /></button>
      </div>
      <div id="zn-panel" className="zn-panel" hidden={!open}>
        {GROUPS.filter((g) => g.id === open).map((g) => <div key={g.id} className="zn-in"><p className="zn-say">{g.say}</p>{columns(g)}</div>)}
      </div>
      <nav id="zn-menu" className="zn-menu" aria-label="Menu" hidden={!menu}>
        {GROUPS.map((g) => <details key={g.id} name="zn"><summary>{g.name}<span>{g.say}</span></summary><div className="zn-in">{columns(g)}</div></details>)}
        <p className="zn-last"><Link to="/about" onClick={close}>About</Link><Link to="/contact" onClick={close}>Contact</Link><a href={YT_URL} target="_blank" rel="noopener noreferrer">YouTube</a></p>
      </nav>
    </header>
  );
}
