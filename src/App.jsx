// src/App.jsx
import { useState, useEffect, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import { fetchVisitorStats } from './utils';
import appStyles from './appStyles';
import './site.css';

// ── Pages and heavy tools are code-split (see lazyPages.jsx) ──
import {
  BlogList, BlogPost, Privacy, Contact, About, BreakIt, BreakItChallenge, RoadmapList, RoadmapDetail,
  TutorialList, TutorialSeries, TutorialPost, AcademicCollaboration, ErrorHub, ErrorPage, DriveDay, DriveTopic, ToolDetailView, CodePlayground, LabPrograms, VirtualLabs, SubjectLab, LabChecks, AnalyticsDashboard, HomeCode,
} from './lazyPages';
import RouteTracker from './components/RouteTracker';
import SiteFooter from './components/SiteFooter';

import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import HomeDirectory from './components/HomeDirectory';
import HomeAbout from './components/HomeAbout';
import AskAuthor from './components/AskAuthor';
import ChatWidget from './components/ChatWidget';
import PageWrapper from './components/PageWrapper';
import Dossier from './pages/Dossier';
import UserFeedback from './components/UserFeedback';

// Start each new page at the top instead of carrying over the previous page's scroll position.
// Leave hash navigation alone; AppInner handles intentional homepage anchor links.
function RouteScrollReset() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// ── Home page (AppInner) ──────────────────────────────────────
function AppInner() {
  const [visitorStats, setVisitorStats] = useState(null), [ask, setAsk] = useState(null); // ask: a question from the search box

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
      <HomeDirectory visitorStats={visitorStats} onAsk={(text) => { setAsk({ text, id: Date.now() }); setTimeout(() => document.getElementById('ask')?.scrollIntoView(), 60); }}>
        <section id="code" className="box hc" aria-labelledby="hc-t"><Suspense fallback={null}><HomeCode /></Suspense></section>
      </HomeDirectory>
      <section id="ask" className="bd"><div className="hd-w bd-in"><div className="bd-ask"><AskAuthor ask={ask} /></div><UserFeedback /></div></section>
      <HomeAbout />
      </main>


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
function AcademicCollaborationPage() { const { theme } = useTheme(); return <AcademicCollaboration theme={theme} />; }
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
      <RouteScrollReset />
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
          <Route path="/dossier"     element={<PageWrapper><Dossier /></PageWrapper>} />
          <Route path="/academic-collaboration" element={<PageWrapper><AcademicCollaborationPage /></PageWrapper>} />
          <Route path="/playground"  element={<PageWrapper><CodePlayground /></PageWrapper>} />
          <Route path="/virtual-labs" element={<PageWrapper><VirtualLabs /></PageWrapper>} />
          <Route path="/virtual-labs/how-they-are-checked" element={<PageWrapper><LabChecks /></PageWrapper>} />
          <Route path="/virtual-labs/:subject" element={<PageWrapper><SubjectLab /></PageWrapper>} />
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
