// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../ThemeContext';
import { Wordmark } from './Logo';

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

export default function Navbar({ setActiveSection }) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (menuOpen && window.scrollY > 60) setMenuOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  // A section that is still loading (Dev Tools, Playground) is not on the page yet, so look again for up to 3 seconds
  const scrollTo = (id, tries = 30) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else if (tries) setTimeout(() => scrollTo(id, tries - 1), 100);
  };

  // Helper to post view analytics for internal tab navigations
  const trackSectionView = (sectionName) => {
    fetch('/api/track-event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'view', targetId: `section-${sectionName}` }),
    }).catch(() => {});
  };

  const navLinks = [
    { label: 'Labs',       action: () => { scrollTo('labs'); trackSectionView('labs'); } },
    { label: 'AI Tools',   action: () => { setActiveSection?.('ai');  scrollTo('tools');    trackSectionView('ai-tools'); } },
    { label: 'Dev Tools',  action: () => { setActiveSection?.('dev'); scrollTo('devtools'); trackSectionView('dev-tools'); } },
    { label: 'Learn',      action: () => { navigate('/learn');     trackSectionView('blog-list'); } },
    { label: 'Tutorials',  action: () => { navigate('/tutorials'); trackSectionView('tutorials'); } },
    { label: 'Roadmaps',   action: () => { navigate('/roadmaps');  trackSectionView('roadmaps'); } },
    { label: 'BreakIt',    action: () => { navigate('/breakit');   trackSectionView('breakit-dashboard'); } },
    { label: 'Errors',     action: () => { navigate('/errors');    trackSectionView('errors'); } },
    { label: 'Playground', action: () => { setActiveSection?.('ai'); scrollTo('playground'); trackSectionView('playground'); } },
    { label: 'All Labs', action: () => { navigate('/lab-programs'); trackSectionView('lab-programs'); } },
    { label: 'About',      action: () => { scrollTo('about');      trackSectionView('about'); } },
  ];

  const openYouTube = () => window.open(YT_URL, '_blank', 'noopener,noreferrer');

  return (
    <>
      <nav className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
        <button type="button" className="logo" onClick={() => navigate('/')} aria-label="ZeroAPI home">
          <Wordmark style={{ fontSize: '1.3rem' }} />
        </button>

        {/* Desktop nav links (hidden below 1100px — see appStyles.js) */}
        <div className="nav-links">
          {navLinks.map(({ label, action }) => (
            <button key={label} type="button" className="nav-link" onClick={action}>{label}</button>
          ))}
          <button type="button" className="nav-link" onClick={openYouTube} title="YouTube: pyofpython" aria-label="YouTube: pyofpython" style={{ display: 'flex' }}>
            <YouTubeIcon />
          </button>
          <button type="button" className="btn btn-primary btn-sm nav-try-btn" onClick={() => scrollTo('tools')}>
            Open tools
          </button>
        </div>

        {/* Hamburger */}
        <button type="button" className="icon-btn hamburger-btn" onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          <MenuIcon open={menuOpen} />
        </button>

        {/* Theme toggle */}
        <button type="button" className="icon-btn theme-toggle-btn" onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu" onClick={e => { if (e.target === e.currentTarget) setMenuOpen(false); }}>
          <button type="button" className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu"
            style={{ position: 'absolute', top: 14, right: 16 }}>
            <MenuIcon open />
          </button>
          {navLinks.map(({ label, action }) => (
            <button key={label} type="button" className="mobile-link" onClick={() => { setMenuOpen(false); action(); }}>
              {label}
            </button>
          ))}
          <button type="button" className="mobile-link" onClick={openYouTube} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <YouTubeIcon size={22} /> YouTube: pyofpython
          </button>
          <button type="button" className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => { setMenuOpen(false); scrollTo('tools'); }}>
            Open tools
          </button>
        </div>
      )}
    </>
  );
}
