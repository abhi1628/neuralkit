// src/pages/LabPrograms.jsx — /lab-programs and /lab-programs/:lang
// Every program, its sample input and its real output come from src/data/labPrograms.js.
// scripts/prerender.js writes the same content as static HTML.
import { PROGRAM_PAGES } from '../data/programPages';
import { LAB_CARDS } from '../data/labTools';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTheme } from '../ThemeContext';
import { LAB_LANGUAGES, labLanguage } from '../data/labPrograms';
import CodeBlock from '../components/CodeBlock';
import BackButton from '../components/BackButton';
import PageFeedback from '../components/PageFeedback';

const LAB_META = {
  hub: {
    title: 'Labs and Lab Programs with Output: C, C++, Java, Python | ZeroAPI',
    description: 'Free lab programs for C, C++ (OOP), Java and Python with aim, code, sample input and real output. Open any program in the online playground and run it.',
  },
  lang: (L) => ({
    title: `${L.label} Lab Programs with Output (${L.programs.length} Programs) | ZeroAPI`,
    description: `${L.programs.length} ${L.label} lab programs for the ${L.course}: ${L.programs.slice(0, 4).map((p) => p.title.toLowerCase()).join(', ')} and more, each with code, sample input and real output.`,
  }),
};

function useColors() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return {
    isDark,
    ac: isDark ? '#34d399' : '#047857',
    bg: isDark ? '#0b1412' : '#ffffff',
    fg: isDark ? '#ffffff' : '#1a1a1a',
    text: isDark ? 'rgba(255,255,255,0.82)' : 'rgba(0,0,0,0.8)',
    muted: isDark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.55)',
    border: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
    card: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
  };
}

const shortLabel = (p) => p.label.replace(/^[^:]*: /, '').replace(/^./, (x) => x.toUpperCase());
const mono = "'IBM Plex Mono',monospace";

function Shell({ c, children }) {
  return (
    <div style={{ minHeight: '100vh', background: c.bg, color: c.fg, fontFamily: "'IBM Plex Sans',sans-serif", padding: 'clamp(84px,12vw,100px) clamp(16px,4vw,32px) 64px' }}>
      <div style={{ maxWidth: 880, margin: '0 auto' }}>{children}</div>
    </div>
  );
}

function Hub() {
  const c = useColors();
  useEffect(() => { document.title = LAB_META.hub.title; }, []);
  return (
    <Shell c={c}>
      <BackButton />
      <div style={{ fontFamily: mono, fontSize: '0.7rem', color: c.ac, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 12 }}>All labs</div>
      <h1 style={{ fontSize: 'clamp(1.8rem,5vw,2.6rem)', fontWeight: 800, letterSpacing: '-0.03em', margin: '0 0 14px' }}>Labs and lab programs with output</h1>
      <p style={{ color: c.text, lineHeight: 1.75, margin: '0 0 8px', maxWidth: 680 }}>
        Programs from typical university lab syllabuses for C, C++ (OOP), Java and Python. Each one has its aim, the full code, the sample input and the output it really prints.
      </p>
      <p style={{ color: c.text, lineHeight: 1.75, margin: '0 0 32px', maxWidth: 680 }}>
        Press <strong>Run in Playground</strong> on any program to open it in the online editor with its input filled in, change it, and run it.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))', gap: 16 }}>
        {LAB_LANGUAGES.map((L) => (
          <Link key={L.lang} to={`/lab-programs/${L.lang}`} style={{ textDecoration: 'none', color: 'inherit', border: `1px solid ${c.border}`, background: c.card, borderRadius: 14, padding: '18px 20px', display: 'block' }}>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: c.fg }}>{L.label} lab programs</div>
            <div style={{ fontFamily: mono, fontSize: '0.72rem', color: c.ac, margin: '4px 0 10px' }}>{L.course} · {L.programs.length} programs</div>
            <div style={{ fontSize: '0.86rem', color: c.muted, lineHeight: 1.6 }}>{L.programs.map((p) => p.title).join(' · ')}</div>
          </Link>
        ))}
        {LAB_CARDS.map((L) => {
          const code = PROGRAM_PAGES.filter((p) => p.tool === L.id);
          return (
            <div key={L.id} style={{ border: `1px solid ${c.border}`, background: c.card, borderRadius: 14, padding: '18px 20px' }}>
              <a href={`/${L.id}/#programs`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: c.fg }}>{L.title}</div>
                <div style={{ fontFamily: mono, fontSize: '0.72rem', color: c.ac, margin: '4px 0 10px' }}>{L.sub} · {L.count}</div>
                <div style={{ fontSize: '0.86rem', color: c.muted, lineHeight: 1.6 }}>{L.desc} Opens in {L.name}.</div>
              </a>
              <div style={{ fontSize: '0.86rem', lineHeight: 1.9, marginTop: 10 }}>
                <a href={`/${L.id}/learn/`} style={{ color: c.ac }}>{L.learn}</a>{L.more ? <>, <a href={`/${L.id}/solve/`} style={{ color: c.ac }}>{L.more} calculators with steps</a></> : null}, <a href={`/${L.id}/for-teachers/`} style={{ color: c.ac }}>for teachers</a>
              </div>
              {code.length > 0 && (
                <details style={{ fontSize: '0.86rem', lineHeight: 1.9, color: c.text }}>
                  <summary style={{ cursor: 'pointer' }}>Read the code without running it</summary>
                  <ul style={{ paddingLeft: 20, margin: 0 }}>
                    {code.map((p) => <li key={p.slug}><a href={`/${p.tool}/${p.dir}/${p.slug}.html`} style={{ color: c.ac }}>{shortLabel(p)}</a></li>)}
                  </ul>
                </details>
              )}
            </div>
          );
        })}
      </div>
      <p style={{ fontSize: '0.9rem', color: c.muted, lineHeight: 1.9, marginTop: 24 }}>
        Labs by syllabus: <a href="/rgpv-labs/" style={{ color: c.ac }}>RGPV, Bhopal</a>, <a href="/ioe-labs/" style={{ color: c.ac }}>IOE, Nepal</a>.
      </p>
    </Shell>
  );
}

function OutputBox({ c, title, children }) {
  return (
    <div style={{ marginTop: 12 }}>
      <div style={{ fontFamily: mono, fontSize: '0.62rem', color: c.muted, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>{title}</div>
      <pre style={{ margin: 0, padding: '14px 16px', borderRadius: 10, border: `1px solid ${c.border}`, background: c.card, color: c.text, fontFamily: mono, fontSize: '0.76rem', lineHeight: 1.7, overflowX: 'auto', whiteSpace: 'pre' }}>{children}</pre>
    </div>
  );
}

function LanguagePage({ L }) {
  const c = useColors();
  useEffect(() => { document.title = LAB_META.lang(L).title; }, [L]);
  return (
    <Shell c={c}>
      <BackButton to="/lab-programs">← All Labs</BackButton>
      <h1 style={{ fontSize: 'clamp(1.7rem,5vw,2.4rem)', fontWeight: 800, letterSpacing: '-0.03em', margin: '0 0 12px' }}>{L.label} lab programs with output</h1>
      <p style={{ color: c.text, lineHeight: 1.75, margin: '0 0 22px' }}>
        {L.programs.length} programs for the {L.course}. The output under each program is what it printed when we ran it with the sample input shown. Prompts appear without your typed input because the input is read from the Input tab, not typed live.
      </p>
      <nav aria-label="Programs on this page" style={{ border: `1px solid ${c.border}`, borderRadius: 12, padding: '14px 18px', marginBottom: 12, background: c.card }}>
        <div style={{ fontFamily: mono, fontSize: '0.65rem', color: c.muted, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Programs</div>
        <ol style={{ margin: 0, paddingLeft: 22, lineHeight: 1.9, fontSize: '0.9rem' }}>
          {L.programs.map((p) => <li key={p.id}><a href={`#${p.id}`} style={{ color: c.ac }}>{p.title}</a></li>)}
        </ol>
      </nav>
      <p style={{ fontSize: '0.85rem', color: c.muted, margin: '0 0 8px' }}>
        Other languages: {LAB_LANGUAGES.filter((x) => x.lang !== L.lang).map((x, i) => <span key={x.lang}>{i ? ' · ' : ''}<Link to={`/lab-programs/${x.lang}`} style={{ color: c.ac }}>{x.label}</Link></span>)}
      </p>
      {L.programs.map((p, i) => (
        <section key={p.id} id={p.id} style={{ borderTop: `1px solid ${c.border}`, marginTop: 36, paddingTop: 28, scrollMarginTop: 80 }}>
          <h2 style={{ fontSize: 'clamp(1.15rem,3vw,1.4rem)', fontWeight: 800, margin: '0 0 8px', letterSpacing: '-0.01em' }}>{i + 1}. {p.title}</h2>
          <p style={{ color: c.text, lineHeight: 1.7, margin: 0 }}><strong>Aim:</strong> {p.aim}</p>
          <CodeBlock code={p.code} label="Program" lang={L.lang} stdin={p.stdin} accent={c.ac} isDark={c.isDark} />
          {p.stdin && <OutputBox c={c} title="Sample input">{p.stdin}</OutputBox>}
          <OutputBox c={c} title="Output">{p.output}</OutputBox>
        </section>
      ))}
      <PageFeedback what="page" />
    </Shell>
  );
}

export default function LabPrograms() {
  const { lang } = useParams();
  if (!lang) return <Hub />;
  const L = labLanguage(lang);
  if (!L) {
    return (
      <div style={{ padding: '120px 20px', textAlign: 'center', fontFamily: "'IBM Plex Sans',sans-serif" }}>
        <p>No lab programs for “{lang}”.</p>
        <Link to="/lab-programs">See all lab programs</Link>
      </div>
    );
  }
  return <LanguagePage L={L} />;
}
