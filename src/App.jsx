// src/App.jsx
import { useState, useEffect, useCallback, Suspense } from 'react';
import { Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import { TOOLS } from './constants';
import { fetchVisitorStats, trackEvent } from './utils';
import appStyles from './appStyles';

// ── Pages and heavy tools are code-split (see lazyPages.jsx) ──
import {
  BlogList, BlogPost, Privacy, Contact, About, BreakIt, BreakItChallenge, RoadmapList, RoadmapDetail,
  TutorialList, TutorialSeries, TutorialPost, ToolDetailView, CodePlayground, LabPrograms, MCQPanel, UploadTool,
  ResumeBuilderTool, LabLens, RegexTool, CitationFormatter, DevToolsPanel, AnalyticsDashboard,
} from './lazyPages';
import { UPLOAD_TOOLS } from './data/uploadTools';
import { slugForCard } from './data/toolPages';
import RouteTracker from './components/RouteTracker';
import SiteFooter from './components/SiteFooter';

import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TriviaSection from './components/TriviaSection';
import ToolCard from './components/ToolCard';
import ToolPanel from './components/ToolPanel';
import AskAuthor from './components/AskAuthor';
import ChatWidget from './components/ChatWidget';
import PageWrapper from './components/PageWrapper';
import UserFeedback from './components/UserFeedback';

// ── AI Tools section ──────────────────────────────────────────
// UPLOAD_TOOLS now lives in ./data/uploadTools.js (shared with the /tools pages).

function AIToolsSection({ activeTool, setActiveTool }) {
  const ALL_TOOL_CARDS = [
    ...TOOLS.map(t => ({ id: t.id, icon: t.icon, name: t.name, tagline: t.tagline })),
    { id: 'summarizer-upload',  icon: '📄', name: 'Document Summarizer',        tagline: 'Upload PDF or Word — instant AI structured summary' },
    { id: 'resume-upload',      icon: '📋', name: 'Resume Analyzer & Enhancer', tagline: 'Upload your resume — expert feedback, ATS score & AI-improved download' },
    { id: 'resume-builder',     icon: '🏗️', name: 'Resume Builder',             tagline: 'Build a professional ATS-optimized resume from scratch — step by step' },
    { id: 'lablens',            icon: '🔬', name: 'LabLens',                    tagline: 'Paste your lab report — AI + fuzzy logic explains every value in plain English' },
    { id: 'regex-tool',         icon: '🔍', name: 'AI Regex Generator',         tagline: 'Describe in English → get regex + live tester with match highlighting' },
    { id: 'citation-formatter', icon: '📖', name: 'Citation Formatter',         tagline: 'Paste a DOI, arXiv link, or raw text → get APA, MLA, IEEE, Chicago instantly' },
  ];

  const activeInfo = ALL_TOOL_CARDS[activeTool] || ALL_TOOL_CARDS[0];

  const renderPanel = useCallback(() => {
    if (activeTool === 0) return <ToolPanel tool={TOOLS[0]} />;
    if (activeTool === 1) return <ToolPanel tool={TOOLS[1]} />;
    if (activeTool === 2) return <MCQPanel  tool={TOOLS[2]} />;
    if (activeTool === 3) return <UploadTool {...UPLOAD_TOOLS[0]} />;
    if (activeTool === 4) return <UploadTool {...UPLOAD_TOOLS[1]} />;
    if (activeTool === 5) return <ResumeBuilderTool />;
    if (activeTool === 6) return <LabLens />;
    if (activeTool === 7) return <RegexTool />;
    if (activeTool === 8) return <CitationFormatter />;
    return <ResumeBuilderTool />;
  }, [activeTool]);

  return (
    <section id="tools" style={{ maxWidth: '1040px', margin: '0 auto', padding: '64px 32px 96px' }} className="tools-section">
      <div className="section-head">
        <div className="section-kicker">AI tools</div>
        <h2 className="section-title">Pick a tool, paste your text, get a structured answer.</h2>
        <p className="section-sub">Nine tools for coursework, research and placements. No login needed.</p>
      </div>

      {/* Tool selector grid */}
      <div className="tool-row" style={{ display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {ALL_TOOL_CARDS.map((t, i) => (
          <ToolCard
            key={t.id}
            icon={t.icon}
            name={t.name}
            tagline={t.tagline}
            active={activeTool === i}
            onClick={() => {
              setActiveTool(i);
              trackEvent('tool_selected', { tool_name: t.name });
            }}
          />
        ))}
      </div>

      {/* Active panel */}
      <div className="tool-panel panel" style={{ padding: '32px' }}>
        <div style={{ marginBottom: '24px', paddingBottom: '18px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>{activeInfo.name}</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>{activeInfo.tagline}</div>
          {slugForCard(activeInfo.id) && (
            <Link to={`/tools/${slugForCard(activeInfo.id)}`} style={{ display: 'inline-block', marginTop: '8px', fontSize: '0.82rem', color: 'var(--accent)' }}>
              Open this tool on its own page (shareable link) →
            </Link>
          )}
        </div>
        <Suspense fallback={<PanelLoading />}>{renderPanel()}</Suspense>
      </div>

      {/* RegWire lives in public/regwire as its own page, so this is a plain link */}
      <a href="/regwire/" className="panel" onClick={() => trackEvent('tool_selected', { tool_name: 'RegWire' })}
        style={{ display: 'block', marginTop: '24px', padding: '24px 32px', textDecoration: 'none' }}>
        <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>RegWire: Verilog lab</div>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.6 }}>
          Write Verilog, flip switches on a board, and click any value to see why it is what it is. With a tutorial and 60 commented programs.
        </div>
      </a>
      {/* BusStop is the same kind of page, in public/busstop */}
      <a href="/busstop/" className="panel" onClick={() => trackEvent('tool_selected', { tool_name: 'BusStop' })}
        style={{ display: 'block', marginTop: '16px', padding: '24px 32px', textDecoration: 'none' }}>
        <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>BusStop: computer organization and 8086 lab</div>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.6 }}>
          Write 8086 assembly, watch every value travel on the bus, and solve Booth, cache and pipeline numericals step by step. With a tutorial and 53 commented programs.
        </div>
      </a>
      {/* PatchCord too, in public/patchcord */}
      <a href="/patchcord/" className="panel" onClick={() => trackEvent('tool_selected', { tool_name: 'PatchCord' })}
        style={{ display: 'block', marginTop: '16px', padding: '24px 32px', textDecoration: 'none' }}>
        <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>PatchCord: computer networks lab</div>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.6 }}>Build a network, type Cisco IOS-style commands, and follow every packet. It tells you why a ping failed. 56 labs.</div>
      </a>
      {/* ProbeTip too, in public/probetip */}
      <a href="/probetip/" className="panel" onClick={() => trackEvent('tool_selected', { tool_name: 'ProbeTip' })}
        style={{ display: 'block', marginTop: '16px', padding: '24px 32px', textDecoration: 'none' }}>
        <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>ProbeTip: circuits, signals and control lab</div>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.6 }}>Draw a circuit, touch it with the probes, and ask why the voltage is what it is. 127 labs with real part numbers, from Ohm’s law to control systems.</div>
      </a>
    </section>
  );
}

// ── Ask the Author section ────────────────────────────────────
// Ask the Author and Feedback share one section: side by side on wide screens, stacked on phones.
function AskAuthorSection() {
  return (
    <section style={{ maxWidth: '1040px', margin: '0 auto', padding: '64px clamp(16px, 4vw, 32px)' }}>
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
    <section id="about" className="about-section" style={{ maxWidth: '1040px', margin: '0 auto', padding: '64px 32px 40px' }}>
      <div className="section-head">
        <div className="section-kicker">About</div>
        <h2 className="section-title">Who runs ZeroAPI</h2>
      </div>
      {/* Text and buttons on the left, business registration beside them on wide screens (stacked on phones) */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 48px', alignItems: 'flex-start' }}>
      <div style={{ flex: '1 1 420px', minWidth: 0 }}>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '28px', fontSize: '0.98rem', maxWidth: '64ch' }}>
        ZeroAPI is a free platform for developers, students, and researchers. No keys, no accounts, no paywalls — just AI tools and clear tutorials. Built by Prof. Abhishek Singh (M.Tech Data Science, M.Tech VLSI Design), CSE faculty at Baderia Global Institute of Engineering &amp; Management, Jabalpur.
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
  const [activeTool,     setActiveTool]     = useState(0);
  const [activeSection,  setActiveSection]  = useState('ai');
  const [visitorStats,   setVisitorStats]   = useState(null);

  useEffect(() => { fetchVisitorStats().then(setVisitorStats); }, []);

  // Links like /#tools or /#playground from other pages: scroll to that section once it has rendered.
  const { hash } = useLocation();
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

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', overflowX: 'hidden' }}>

      <Navbar setActiveSection={setActiveSection} />
      <HeroSection visitorStats={visitorStats} />
      <TriviaSection />

      {activeSection === 'ai'  && <AIToolsSection  activeTool={activeTool} setActiveTool={setActiveTool} />}
      <Suspense fallback={<PanelLoading />}>
        {activeSection === 'dev' && <DevToolsPanel />}
        {activeSection === 'ai'  && <CodePlayground />}
      </Suspense>

      {activeSection === 'analytics' && (
        <section id="analytics-section" style={{ maxWidth: '960px', margin: '0 auto', padding: '80px 32px' }}>
          <div className="panel" style={{ padding: '32px' }}>
            <Suspense fallback={<PanelLoading />}><AnalyticsDashboard /></Suspense>
          </div>
        </section>
      )}

      <AskAuthorSection />
      <AboutSection />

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

function PanelLoading() {
  return <div role="status" aria-live="polite" style={{ minHeight: '320px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Loading tool…</div>;
}
