// src/App.jsx
import { useState, useEffect, Suspense } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import { fetchVisitorStats } from './utils';
import appStyles from './appStyles';
import './site.css';

// ── Pages and heavy tools are code-split (see lazyPages.jsx) ──
import {
  BlogList, BlogPost, Privacy, Contact, About, BreakIt, BreakItChallenge, RoadmapList, RoadmapDetail,
  TutorialList, TutorialSeries, TutorialPost, ErrorHub, ErrorPage, DriveDay, DriveTopic, ToolDetailView, CodePlayground, LabPrograms, AnalyticsDashboard,
} from './lazyPages';
import RouteTracker from './components/RouteTracker';
import SiteFooter from './components/SiteFooter';

import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import HomeTop from './components/HomeTop';
import { PlacementLinks, LearnSection, TeachersSection } from './components/HomeGroups';
import DriveDayBox from './components/DriveDayBox';
import ErrorDoctorBox from './components/ErrorDoctorBox';
import AskAuthor from './components/AskAuthor';
import ChatWidget from './components/ChatWidget';
import PageWrapper from './components/PageWrapper';
import UserFeedback from './components/UserFeedback';

// ── Ask the Author section ────────────────────────────────────
// Ask the Author and Feedback share one section: side by side on wide screens, stacked on phones.
function AskAuthorSection() {
  return (
    <section style={{ maxWidth: '1240px', margin: '0 auto', padding: '72px clamp(16px, 4vw, 28px) 40px' }}>
      <div style={{ display: 'grid', gap: '24px', alignItems: 'start', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))' }}>
      <div className="panel" style={{ padding: 'clamp(18px, 5vw, 32px)', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '22px' }}>
          <div aria-hidden="true" style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem', flexShrink: 0 }}>AS</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              Ask Prof. Abhishek Singh
              <span style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.06em', padding: '2px 7px', borderRadius: '999px', background: 'var(--accent-light)', color: 'var(--accent)' }}>AI ASSISTANT</span>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>Programming, AI, exams, placements or anything you are learning</div>
          </div>
        </div>
        <AskAuthor />
      </div>
      <UserFeedback embedded />
      </div>
    </section>
  );
}

// ── About section ─────────────────────────────────────────────
function AboutSection() {
  const navigate = useNavigate();

  return (
    <section id="about" className="about-section" style={{ maxWidth: '1240px', margin: '0 auto', padding: '56px clamp(16px, 4vw, 28px) 56px' }}>
      <div className="section-head">
        <div className="section-kicker">About</div>
        <h2 className="section-title">Who runs ZeroAPI</h2>
      </div>
      {/* Text and buttons on the left, business registration beside them on wide screens (stacked on phones) */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 48px', alignItems: 'flex-start' }}>
      <div style={{ flex: '1 1 420px', minWidth: 0 }}>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '28px', fontSize: '0.98rem', maxWidth: '64ch' }}>
        ZeroAPI is a free platform for engineering students and their teachers. No keys, no accounts, no paywalls: virtual labs, tutorials and tools that open at once. Built by Prof. Abhishek Singh (M.Tech Data Science, M.Tech VLSI Design), CSE faculty at Baderia Global Institute of Engineering &amp; Management, Jabalpur.
      </p>
      <div className="about-buttons" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '36px' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => window.open('https://www.youtube.com/@pyofpython9668', '_blank', 'noopener,noreferrer')}>
          YouTube: pyofpython
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => window.open('https://www.linkedin.com/in/abhishek-singh-170726123', '_blank', 'noopener,noreferrer')}>
          LinkedIn
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => navigate('/privacy')}>
          Terms &amp; Privacy
        </button>
      </div>
      </div>
      {/* Enterprise registration — homepage About section */}
      <div className="panel" style={{ flex: '0 1 380px', marginBottom: '32px', padding: '20px 22px', maxWidth: '560px' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>Business registration</div>
        <p style={{ margin: '0 0 6px', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
          ZeroAPI.in is operated by <strong>CodeWorksPress</strong>.
        </p>
        <p style={{ margin: '0 0 10px', fontSize: '0.85rem', color: 'var(--text-secondary)', overflowWrap: 'anywhere' }}>
          Udyam Registration No.: <strong style={{ whiteSpace: 'nowrap' }}>UDYAM-MP-24-0112722</strong>
        </p>
        <a href="https://udyamregistration.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', fontSize: '0.82rem', textDecoration: 'underline' }}>
          Verify on the official Udyam portal ↗
        </a>
      </div>
      </div>
    </section>
  );
}

// ── Home page (AppInner) ──────────────────────────────────────
function AppInner() {
  const [visitorStats,   setVisitorStats]   = useState(null);

  useEffect(() => { fetchVisitorStats().then(setVisitorStats); }, []);

  // Links like /#tools from other pages: scroll to that section once it has rendered.
  const { hash, search } = useLocation();
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    if (!id) return undefined;
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(id);
      if (el || ++tries > 30) {
        clearInterval(timer);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72 }); // clear the fixed top bar
      }
    }, 100);
    return () => clearInterval(timer);
  }, [hash]);

  // The playground has a page of its own. Old links to /#playground go there with their code.
  if (hash === '#playground') return <Navigate to={`/playground${search}`} replace />;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', overflowX: 'hidden' }}>

      <Navbar fixed />
      <main>
      <HomeTop visitorStats={visitorStats} />
      <DriveDayBox />
      <PlacementLinks />
      <LearnSection />
      <ErrorDoctorBox />
      <TeachersSection />
      <AskAuthorSection />
      <AboutSection />
      </main>

      <ChatWidget />

      <ScrollToTop />
    </div>
  );
}

// ── Page wrappers (pass theme prop cleanly) ───────────────────
function BlogListPage()  { const { theme } = useTheme(); return <BlogList  theme={theme} />; }
function BlogPostPage()  { const { theme } = useTheme(); return <BlogPost  theme={theme} />; }
function PrivacyPage()   { const { theme } = useTheme(); return <Privacy   theme={theme} />; }
function ContactPage()   { const { theme } = useTheme(); return <Contact   theme={theme} />; }
function AboutPage()     { const { theme } = useTheme(); return <About     theme={theme} />; }
function BreakItPage()   { const { theme } = useTheme(); return <BreakIt theme={theme} />; }
function BreakItChallengePage() { const { theme } = useTheme(); return <BreakItChallenge theme={theme} />; }
function RoadmapListPage() { const { theme } = useTheme(); return <RoadmapList theme={theme} />; }
function RoadmapDetailPage() { const { theme } = useTheme(); return <RoadmapDetail theme={theme} />; }
function TutorialListPage() { const { theme } = useTheme(); return <TutorialList theme={theme} />; }
function TutorialSeriesPage() { const { theme } = useTheme(); return <TutorialSeries theme={theme} />; }
function TutorialPostPage() { const { theme } = useTheme(); return <TutorialPost theme={theme} />; }

// ── Root App ──────────────────────────────────────────────────
export default function App() {
  return (
    <ErrorBoundary>
      {/* Site-wide CSS variables + classes. Was only on the homepage, so pages opened directly
          (tool pages, playground) had no colours defined. */}
      <style dangerouslySetInnerHTML={{ __html: appStyles }} />
      <RouteTracker />
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/"            element={<AppInner />} />

          {/* Each tool has its own page (prerendered for search engines, see scripts/prerender.js) */}
          <Route path="/tools/:toolSlug" element={<PageWrapper><ToolDetailView /></PageWrapper>} />

          {/* Admin stats (protected by the admin secret on the API) */}
          <Route path="/dashboard" element={
            <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '120px 32px' }}>
              <div style={{ maxWidth: '960px', margin: '0 auto', background: 'var(--bg-secondary)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '32px' }}>
                <AnalyticsDashboard />
              </div>
              <ChatWidget />
            </div>
          } />

          <Route path="/learn"       element={<PageWrapper><BlogListPage /></PageWrapper>} />
          <Route path="/learn/:slug" element={<PageWrapper><BlogPostPage /></PageWrapper>} />
          <Route path="/privacy"     element={<PageWrapper><PrivacyPage /></PageWrapper>} />
          <Route path="/contact"     element={<PageWrapper><ContactPage /></PageWrapper>} />
          <Route path="/about"       element={<PageWrapper><AboutPage /></PageWrapper>} />
          <Route path="/playground"  element={<PageWrapper><CodePlayground /></PageWrapper>} />
          <Route path="/lab-programs" element={<PageWrapper><LabPrograms /></PageWrapper>} />
          <Route path="/lab-programs/:lang" element={<PageWrapper><LabPrograms /></PageWrapper>} />
          <Route path="/drive-day"   element={<PageWrapper><DriveDay /></PageWrapper>} />
          <Route path="/drive-day/:topic" element={<PageWrapper><DriveTopic /></PageWrapper>} />
          <Route path="/errors"      element={<PageWrapper><ErrorHub /></PageWrapper>} />
          <Route path="/errors/:slug" element={<PageWrapper><ErrorPage /></PageWrapper>} />
          <Route path="/breakit"     element={<PageWrapper><BreakItPage /></PageWrapper>} />
          <Route path="/breakit/:slug" element={<PageWrapper><BreakItChallengePage /></PageWrapper>} />
          <Route path="/roadmaps"    element={<PageWrapper><RoadmapListPage /></PageWrapper>} />
          <Route path="/roadmaps/:slug" element={<PageWrapper><RoadmapDetailPage /></PageWrapper>} />
          <Route path="/tutorials"   element={<PageWrapper><TutorialListPage /></PageWrapper>} />
          <Route path="/tutorials/:seriesSlug" element={<PageWrapper><TutorialSeriesPage /></PageWrapper>} />
          <Route path="/tutorials/:seriesSlug/:partSlug" element={<PageWrapper><TutorialPostPage /></PageWrapper>} />
          <Route path="*"            element={<AppInner />} />
        </Routes>
      </Suspense>
      <SiteFooter />
    </ErrorBoundary>
  );
}

// Shown only while a page's code downloads after an in-app click (never on first load: main.jsx preloads it).
function PageLoading() {
  return <div role="status" aria-live="polite" style={{ minHeight: '100vh', background: 'var(--bg-primary)' }} />;
}
