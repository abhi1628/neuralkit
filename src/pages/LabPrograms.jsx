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
import PageFeedback from '../components/PageFeedback';
import { TILES } from '../data/catalog';
import LabCount from '../components/LabCount';
import PageHead from '../components/PageHead';
import Tile from '../components/Tile';
import LabArt from '../components/LabArt';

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
    ac: isDark ? '#8ab4ff' : '#2459b8',
    bg: 'var(--bg-primary)',
    fg: 'var(--text-primary)',
    text: 'var(--text-secondary)',
    muted: 'var(--text-secondary)',
    border: 'var(--border-medium)',
    card: 'var(--bg-secondary)',
  };
}

const shortLabel = (p) => p.label.replace(/^[^:]*: /, '').replace(/^./, (x) => x.toUpperCase());
const mono = "'IBM Plex Mono',monospace";

function Shell({ c, children, head }) {
  return (
    <div style={{ minHeight: '100vh', background: c.bg, color: c.fg, fontFamily: 'inherit' }}>
      {head}
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '34px 24px 64px' }}>{children}</div>
    </div>
  );
}

function Hub() {
  useEffect(() => { document.title = LAB_META.hub.title; }, []);
  return (
    <main className="pg">
      <PageHead title="Labs and lab programs with output" wide facts={['No login, nothing to install', 'Work offline', '62 physics experiments', '54 unknown salts', '23 antennas with a solver', '264 finished circuit boards', '572 calculators with steps', '181 machine learning programs with the output explained', <LabCount key="n" />]}>Fifteen virtual labs that run in the browser, and programs for C, C++, Java and Python with their aim, code, input and real output. Every program opens in the Playground with one press.</PageHead>
      <div className="pg-in pg-wide">
        <section><h2>Programs with output</h2><ul className="tiles">
          {LAB_LANGUAGES.map((L) => <Tile key={L.lang} t={{ k: 'practise', u: `/lab-programs/${L.lang}`, t: `${L.label} lab programs`, w: `${L.programs.length} programs`, q: `${L.programs.slice(0, 3).map((p) => p.title).join(', ')} and more`, s: ['programming'] }} foot={L.course} />)}
        </ul></section>
        <section><h2>Virtual labs</h2><ul className="labs">
          {LAB_CARDS.map((L) => {
            const code = PROGRAM_PAGES.filter((p) => p.tool === L.id), t = TILES.find((x) => x.id === L.id);
            return (
              <li key={L.id}>
                <a href={`/${L.id}/`} className="labs-art" style={{ '--bg': t.bg, '--ink': t.ink }} tabIndex={-1} aria-hidden="true"><LabArt id={L.id} /></a>
                <div>
                  <h3><a href={`/${L.id}/#programs`}>{L.title}</a></h3>
                  <p>{L.desc}</p>
                  <p className="labs-links"><span>{L.name}: {L.count}</span><a href={`/${L.id}/learn/`}>{L.learn}</a>{L.more ? <a href={`/${L.id}/solve/`}>{L.more} calculators with steps</a> : null}<a href={`/${L.id}/for-teachers/`}>For teachers</a></p>
                  {code.length > 0 && <details><summary>Read the code without running it</summary><ul>{code.map((p) => <li key={p.slug}><a href={`/${p.tool}/${p.dir}/${p.slug}.html`}>{shortLabel(p)}</a></li>)}</ul></details>}
                </div>
              </li>
            );
          })}
        </ul></section>
        <p className="pg-note">Labs by syllabus: <a href="/ioe-labs/">IOE, Nepal</a>, <a href="/rgpv-labs/">RGPV, Bhopal</a>, <a href="/cbse-physics-labs/">CBSE physics</a> and <a href="/cbse-chemistry-labs/">CBSE chemistry, Classes 10, 11 and 12</a>. At another university the experiments are mostly the same.</p>
      </div>
    </main>
  );
}

function OutputBox({ c, title, children }) {
  return (
    <div style={{ marginTop: 12 }}>
      <div style={{ fontFamily: mono, fontSize: '0.82rem', color: c.muted, letterSpacing: 0, textTransform: 'none', marginBottom: 6 }}>{title}</div>
      <pre tabIndex={0} style={{ margin: 0, padding: '14px 16px', borderRadius: 4, border: `1px solid ${c.border}`, background: c.card, color: c.text, fontFamily: mono, fontSize: '0.86rem', lineHeight: 1.7, overflowX: 'auto', whiteSpace: 'pre' }}>{children}</pre>
    </div>
  );
}

function LanguagePage({ L }) {
  const c = useColors();
  useEffect(() => { document.title = LAB_META.lang(L).title; }, [L]);
  return (
    <Shell c={c} head={<PageHead back={[{ to: '/lab-programs', label: 'All labs' }]} title={`${L.label} lab programs with output`} color="#6c9400" facts={[`${L.programs.length} programs`, L.course]}>The output under each program is what it printed when we ran it with the sample input shown. Prompts appear without your typed input, because the input is read from the Input tab.</PageHead>}>
      <nav aria-label="Programs on this page" style={{ border: `1px solid ${c.border}`, borderRadius: 4, padding: '14px 18px', marginBottom: 12, background: c.card }}>
        <div style={{ fontFamily: 'inherit', fontSize: '0.82rem', color: c.muted, letterSpacing: 0, textTransform: 'none', marginBottom: 8 }}>Programs</div>
        <ol style={{ margin: 0, paddingLeft: 22, lineHeight: 1.9, fontSize: '0.9rem' }}>
          {L.programs.map((p) => <li key={p.id}><a href={`#${p.id}`} style={{ color: c.ac }}>{p.title}</a></li>)}
        </ol>
      </nav>
      <p style={{ fontSize: '0.9rem', color: c.muted, margin: '0 0 8px' }}>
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
      <div style={{ padding: '120px 20px', textAlign: 'center', fontFamily: 'inherit' }}>
        <p>No lab programs for “{lang}”.</p>
        <Link to="/lab-programs">See all lab programs</Link>
      </div>
    );
  }
  return <LanguagePage L={L} />;
}
