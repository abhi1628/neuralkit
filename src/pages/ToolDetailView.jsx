// src/pages/ToolDetailView.jsx — one page per tool at /tools/<slug>.
//
// Every tool now has its own address (shareable, listable in directories, findable on Google).
// Tool data and the explanatory text come from src/data/toolPages.js; scripts/prerender.js writes the
// same text into static HTML so search engines can read it without running JavaScript.
import { useEffect, Suspense } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import BackButton from '../components/BackButton';
import { TOOLS } from '../constants';
import { TOOL_PAGES, getToolPage } from '../data/toolPages';
import { UPLOAD_TOOLS_BY_KEY } from '../data/uploadTools';
import ToolPanel from '../components/ToolPanel';
import {
  MCQPanel, UploadTool, ResumeBuilderTool, LabLens, RegexTool, CitationFormatter,
  SchemaVisualizer, CsvVisualizer, InterviewCoach,
} from '../lazyPages';
import PageFeedback from '../components/PageFeedback';

const SITE = 'https://zeroapi.in';

function setHead({ title, description, url }) {
  document.title = title;
  const set = (sel, attr, key, value) => {
    let el = document.head.querySelector(sel);
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
    el.setAttribute('content', value);
  };
  set('meta[name="description"]', 'name', 'description', description);
  set('meta[property="og:title"]', 'property', 'og:title', title);
  set('meta[property="og:description"]', 'property', 'og:description', description);
  set('meta[property="og:url"]', 'property', 'og:url', url);
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) { link = document.createElement('link'); link.setAttribute('rel', 'canonical'); document.head.appendChild(link); }
  link.setAttribute('href', url);
}

function ToolBody({ page }) {
  switch (page.kind) {
    case 'text':      return <ToolPanel tool={TOOLS.find((t) => t.id === page.toolId)} />;
    case 'mcq':       return <MCQPanel tool={TOOLS.find((t) => t.id === page.toolId)} />;
    case 'upload':    return <UploadTool {...UPLOAD_TOOLS_BY_KEY[page.uploadKey]} />;
    case 'builder':   return <ResumeBuilderTool />;
    case 'lablens':   return <LabLens />;
    case 'regex':     return <RegexTool />;
    case 'citation':  return <CitationFormatter />;
    case 'schema':    return <SchemaVisualizer />;
    case 'csv':       return <CsvVisualizer />;
    case 'interview': return <InterviewCoach />;
    default:          return null;
  }
}

const S = {
  wrap: { minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', padding: '96px 20px 80px' },
  inner: { maxWidth: '960px', margin: '0 auto' },
  crumb: { fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '18px' },
  h1: { fontSize: 'clamp(1.6rem, 3.6vw, 2.2rem)', lineHeight: 1.2, letterSpacing: '-0.02em', margin: '0 0 10px' },
  lede: { fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '68ch', margin: '0 0 28px' },
  panel: { background: 'var(--bg-secondary)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: 'clamp(18px, 3vw, 32px)' },
  article: { marginTop: '56px', borderTop: '1px solid var(--border-medium)', paddingTop: '36px', lineHeight: 1.75, color: 'var(--text-secondary)', maxWidth: '72ch' },
  h2: { fontSize: '1.25rem', color: 'var(--text-primary)', margin: '32px 0 12px' },
  q: { fontWeight: 600, color: 'var(--text-primary)', margin: '18px 0 4px' },
  related: { display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' },
  chip: { fontSize: '0.85rem', padding: '6px 12px', border: '1px solid var(--border-medium)', borderRadius: '999px', color: 'var(--text-primary)', textDecoration: 'none' },
};

export default function ToolDetailView() {
  const { toolSlug } = useParams();
  const navigate = useNavigate();
  const page = getToolPage(toolSlug);

  // Old addresses (e.g. /tools/regex-tool) move to the new one without a reload.
  useEffect(() => {
    if (page && page.slug !== toolSlug) navigate(`/tools/${page.slug}`, { replace: true });
  }, [page, toolSlug, navigate]);

  useEffect(() => {
    if (!page) return;
    setHead({ title: `${page.seoTitle} | ZeroAPI`, description: page.description, url: `${SITE}/tools/${page.slug}` });
    fetch('/api/track-event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'view', targetId: page.slug }),
    }).catch(() => {});
    window.scrollTo(0, 0);
  }, [page]);

  if (!page) {
    return (
      <div style={{ ...S.wrap, textAlign: 'center' }}>
        <h1 style={S.h1}>Tool not found</h1>
        <p style={S.lede}>This tool may have moved. Here are all of them:</p>
        <div style={{ ...S.related, justifyContent: 'center' }}>
          {TOOL_PAGES.map((t) => <Link key={t.slug} to={`/tools/${t.slug}`} style={S.chip}>{t.name}</Link>)}
        </div>
      </div>
    );
  }

  const others = TOOL_PAGES.filter((t) => t.slug !== page.slug);

  return (
    <div style={S.wrap}>
      <div style={S.inner}>
        <BackButton to="/#tools" style={{ marginBottom: 20 }}>← All Tools</BackButton>
        <nav style={S.crumb} aria-label="Breadcrumb">
          <Link to="/" style={{ color: 'var(--accent)' }}>ZeroAPI</Link> / <Link to="/#tools" style={{ color: 'var(--accent)' }}>Tools</Link> / {page.name}
        </nav>
        <h1 style={S.h1}>{page.name}</h1>
        <p style={S.lede}>{page.intro}</p>

        <div style={S.panel}>
          <Suspense fallback={<div role="status" style={{ minHeight: '320px', color: 'var(--text-muted)' }}>Loading tool…</div>}>
            <ToolBody page={page} />
          </Suspense>
        </div>

        <article style={S.article}>
          <h2 style={S.h2}>How to use it</h2>
          <ol>{page.steps.map((s) => <li key={s} style={{ marginBottom: '6px' }}>{s}</li>)}</ol>

          {page.output && (
            <>
              <h2 style={S.h2}>What you get</h2>
              <ul>{page.output.map((s) => <li key={s} style={{ marginBottom: '6px' }}>{s}</li>)}</ul>
              {page.modes && <p style={{ margin: '0 0 8px' }}>{page.modes}</p>}
            </>
          )}

          {page.example && (
            <>
              <h2 style={S.h2}>Example</h2>
              <p style={{ margin: '0 0 6px' }}><strong>You paste:</strong> {page.example.input}</p>
              <p style={{ margin: 0 }}><strong>What comes back:</strong> {page.example.note}</p>
            </>
          )}

          {page.tips && (
            <>
              <h2 style={S.h2}>Tips for better results</h2>
              <ul>{page.tips.map((s) => <li key={s} style={{ marginBottom: '6px' }}>{s}</li>)}</ul>
            </>
          )}

          <h2 style={S.h2}>Good for</h2>
          <ul>{page.good.map((s) => <li key={s} style={{ marginBottom: '6px' }}>{s}</li>)}</ul>

          <h2 style={S.h2}>Questions</h2>
          {page.faq.map((f) => (
            <div key={f.q}>
              <p style={S.q}>{f.q}</p>
              <p style={{ margin: 0 }}>{f.a}</p>
            </div>
          ))}

          <PageFeedback what="tool" />

          <h2 style={S.h2}>More free tools</h2>
          <div style={S.related}>
            {others.map((t) => <Link key={t.slug} to={`/tools/${t.slug}`} style={S.chip}>{t.name}</Link>)}
            <Link to="/errors" style={S.chip}>Error Doctor</Link>
            <Link to="/playground" style={S.chip}>Code Playground</Link>
          </div>
        </article>
      </div>
    </div>
  );
}
