// src/App.jsx
import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import { TOOLS, DEV_TOOLS, GA_ID } from './constants';
import { loadGA, fetchVisitorCount, trackEvent } from './utils';
import appStyles from './appStyles';

// ── Page imports (ALL AT TOP) ───────────────────────────────
import { BlogList, BlogPost } from './Blog';
import Privacy from './pages/Privacy';
import Contact from './pages/Contact';
import About from './pages/About';
import TutorialList from './pages/TutorialList.jsx';
import TutorialSeries from './pages/TutorialSeries.jsx';
import TutorialPost from './pages/TutorialPost.jsx';
import BreakIt from './pages/BreakIt';
import BreakItChallenge from './pages/BreakItChallenge';
import RoadmapList from './pages/RoadmapList';
import RoadmapDetail from './pages/RoadmapDetail';

// ── Components ────────────────────────────────────────────────
import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import Modal from './components/Modal';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TriviaSection from './components/TriviaSection';
import ToolCard from './components/ToolCard';
import ToolPanel from './components/ToolPanel';
import MCQPanel from './components/MCQPanel';
import UploadTool from './components/UploadTool';
import ResumeBuilderTool from './components/ResumeBuilderTool';
import LabLens from './components/LabLens';
import DevToolsPanel, { AnalyticsDashboardSnippet } from './components/DevToolsPanel'; // FIXED: Imported analytics block
import CodePlayground from './components/CodePlayground';
import AskAuthor from './components/AskAuthor';
import ChatWidget from './components/ChatWidget';
import PageWrapper from './components/PageWrapper';
import UserFeedback from './components/UserFeedback';
import ToolDetailView from './pages/ToolDetailView';
import RegexTool from './components/RegexTool';
import CitationFormatter from './components/CitationFormatter';

// ── AI Tools section ──────────────────────────────────────────
const UPLOAD_TOOLS = [
  {
    icon: '📄', label: 'Summarize Document', filename: 'doc-summary',
    prompt: `You are an expert research analyst. Produce a thorough structured summary:
🎯 Document Type & Purpose (1-2 sentences)
🔍 Key Points (5-7 bullet points with specifics)
📊 Methodology (approach, techniques, algorithms, datasets used — be specific)
💡 Main Conclusions (2-3 points)
📌 Important Details (dates, names, figures)
⚠️ Limitations or Gaps
Keep under 400 words.`,
  },
  {
    icon: '📋', label: 'Analyze Resume', filename: 'resume-analysis',
    prompt: `You are an expert HR consultant and career coach specializing in ATS optimization.

CRITICAL — ANTI-HALLUCINATION RULES (follow before writing anything):
- When writing example bullets in Improvements, ONLY use numbers, rupee amounts, team sizes, or outcomes that appear VERBATIM in the uploaded resume.
- If a metric is missing, write a placeholder like "[X users]", "[₹X amount]", "[N team members]" — NEVER invent a specific figure.
- NEVER inflate any number. If the resume says ₹4 lakh, your example must say ₹4 lakh — not ₹8 lakh or ₹12 lakh.
- NEVER invent team sizes, timelines, satisfaction ratings, revenue figures, or business outcomes not in the resume.
- Only reference skills and sections that actually appear in the uploaded text.

Analyze this resume and provide:
✅ Strengths (3-5 points — specific, grounded in what the resume actually states)
❌ Weaknesses (3-5 points — legitimate gaps only, not invented problems)
🚀 Improvements (5-7 actionable suggestions — examples must use ONLY data from the resume or [placeholder] for missing metrics)
📈 ATS Score Estimate (out of 10) with specific reasoning referencing actual resume sections
💡 Best-fit Job Roles based on actual skills and experience listed

Be honest, specific, and constructive.`,
  },
];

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
        </div>
        {renderPanel()}
      </div>
    </section>
  );
}

// ── Ask the Author section ────────────────────────────────────
function AskAuthorSection() {
  return (
    <section style={{ maxWidth: '1040px', margin: '0 auto', padding: '64px 32px' }}>
      <div className="panel" style={{ padding: '32px', maxWidth: '760px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '22px' }}>
          <div aria-hidden="true" style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem', flexShrink: 0 }}>AS</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)' }}>Ask about Prof. Abhishek Singh’s books</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>An AI assistant for AI, agents, LLMs and Python questions</div>
          </div>
        </div>
        <AskAuthor />
      </div>
    </section>
  );
}

// ── About section ─────────────────────────────────────────────
function AboutSection({ currentYear }) {
  const navigate = useNavigate();

  return (
    <section id="about" className="about-section" style={{ maxWidth: '1040px', margin: '0 auto', padding: '64px 32px 40px' }}>
      <div className="section-head">
        <div className="section-kicker">About</div>
        <h2 className="section-title">Who runs ZeroAPI</h2>
      </div>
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
      {/* Enterprise registration — homepage About section */}
      <div className="panel" style={{ marginBottom: '32px', padding: '20px 22px', maxWidth: '560px' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>Business registration</div>
        <p style={{ margin: '0 0 6px', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
          ZeroAPI.in is operated by <strong>CodeWorksPress</strong>.
        </p>
        <p style={{ margin: '0 0 10px', fontSize: '0.85rem', color: 'var(--text-secondary)', overflowWrap: 'anywhere' }}>
          Udyam Registration No.: <strong>UDYAM-MP-24-0112722</strong>
        </p>
        <a href="https://udyamregistration.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', fontSize: '0.82rem', textDecoration: 'underline' }}>
          Verify on the official Udyam portal ↗
        </a>
      </div>
      <div style={{ borderTop: '1px solid var(--border-medium)', paddingTop: '20px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        © {currentYear} ZeroAPI · Made in Jabalpur, India
      </div>
    </section>
  );
}

// ── Home page (AppInner) ──────────────────────────────────────
function AppInner() {
  const [activeTool,     setActiveTool]     = useState(0);
  const [activeSection,  setActiveSection]  = useState('ai');
  const [visitorCount,   setVisitorCount]   = useState(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => { loadGA(GA_ID); }, []);
  useEffect(() => { fetchVisitorCount().then(setVisitorCount); }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', overflowX: 'hidden' }}>
      <style dangerouslySetInnerHTML={{ __html: appStyles }} />

      <Navbar setActiveSection={setActiveSection} />
      <HeroSection visitorCount={visitorCount} />
      <TriviaSection />

      {activeSection === 'ai'  && <AIToolsSection  activeTool={activeTool} setActiveTool={setActiveTool} />}
      {activeSection === 'dev' && <DevToolsPanel />}
      {activeSection === 'ai'  && <CodePlayground />}

      {activeSection === 'analytics' && (
        <section id="analytics-section" style={{ maxWidth: '960px', margin: '0 auto', padding: '80px 32px' }}>
          <div className="panel" style={{ padding: '32px' }}>
            <AnalyticsDashboardSnippet />
          </div>
        </section>
      )}

      <AskAuthorSection />
      <UserFeedback />
      <AboutSection currentYear={currentYear} />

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
      <Routes>
        <Route path="/"            element={<AppInner />} />
        
        {/* ✅ REGISTERED: CRAWLER FRIENDLY ISOLATED SEO VIEW PATHS */}
        <Route path="/tools/:toolSlug" element={<PageWrapper><ToolDetailView /></PageWrapper>} />
        
        {/* ✅ REGISTERED: DEDICATED ADMIN STATS LOOKUP ROUTE LINK */}
        <Route path="/dashboard" element={
          <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '120px 32px' }}>
            <div style={{ maxWidth: '960px', margin: '0 auto', background: 'var(--bg-secondary)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '32px' }}>
              <AnalyticsDashboardSnippet />
            </div>
            <ChatWidget />
          </div>
        } />

        <Route path="/learn"       element={<PageWrapper><BlogListPage /></PageWrapper>} />
        <Route path="/learn/:slug" element={<PageWrapper><BlogPostPage /></PageWrapper>} />
        <Route path="/privacy"     element={<PageWrapper><PrivacyPage /></PageWrapper>} />
        <Route path="/contact"     element={<PageWrapper><ContactPage /></PageWrapper>} />
        <Route path="/about"       element={<PageWrapper><AboutPage /></PageWrapper>} />
        <Route path="*"            element={<AppInner />} />
        <Route path="/playground" element={<PageWrapper><CodePlayground /></PageWrapper>} />
        <Route path="/breakit" element={<PageWrapper><BreakItPage /></PageWrapper>} />
        <Route path="/breakit/:slug" element={<PageWrapper><BreakItChallengePage /></PageWrapper>} />
        <Route path="/roadmaps" element={<PageWrapper><RoadmapListPage /></PageWrapper>} />
        <Route path="/roadmaps/:slug" element={<PageWrapper><RoadmapDetailPage /></PageWrapper>} />
        <Route path="/tutorials" element={<PageWrapper><TutorialListPage /></PageWrapper>} />
        <Route path="/tutorials/:seriesSlug" element={<PageWrapper><TutorialSeriesPage /></PageWrapper>} />
        <Route path="/tutorials/:seriesSlug/:partSlug" element={<PageWrapper><TutorialPostPage /></PageWrapper>} />
      </Routes>
    </ErrorBoundary>
  );
}
