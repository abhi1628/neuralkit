// src/pages/LabPrograms.jsx — /lab-programs and /lab-programs/:lang
// Every program, its sample input and its real output come from src/data/labPrograms.js.
// scripts/prerender.js writes the same content as static HTML.
import { PROGRAM_PAGES } from '../data/programPages';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTheme } from '../ThemeContext';
import { LAB_LANGUAGES, labLanguage } from '../data/labPrograms';
import CodeBlock from '../components/CodeBlock';
import BackButton from '../components/BackButton';
import PageFeedback from '../components/PageFeedback';

const LAB_META = {
  hub: {
    title: 'Lab Programs with Output: C, C++, Java and Python | ZeroAPI',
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
      <div style={{ fontFamily: mono, fontSize: '0.7rem', color: c.ac, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 12 }}>Practicals</div>
      <h1 style={{ fontSize: 'clamp(1.8rem,5vw,2.6rem)', fontWeight: 800, letterSpacing: '-0.03em', margin: '0 0 14px' }}>Lab programs with output</h1>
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
        <a href="/regwire/#programs" style={{ textDecoration: 'none', color: 'inherit', border: `1px solid ${c.border}`, background: c.card, borderRadius: 14, padding: '18px 20px', display: 'block' }}>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, color: c.fg }}>Verilog lab programs</div>
          <div style={{ fontFamily: mono, fontSize: '0.72rem', color: c.ac, margin: '4px 0 10px' }}>Digital design · 60 programs</div>
          <div style={{ fontSize: '0.86rem', color: c.muted, lineHeight: 1.6 }}>Gates, adders, multiplexers, flip-flops, counters, state machines, memory, a FIFO, a UART transmitter and a tiny processor, each with a testbench. Opens in RegWire.</div>
        </a>
        <a href="/busstop/#programs" style={{ textDecoration: 'none', color: 'inherit', border: `1px solid ${c.border}`, background: c.card, borderRadius: 14, padding: '18px 20px', display: 'block' }}>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, color: c.fg }}>8086 assembly lab programs</div>
          <div style={{ fontFamily: mono, fontSize: '0.72rem', color: c.ac, margin: '4px 0 10px' }}>Computer organization · 53 programs</div>
          <div style={{ fontSize: '0.86rem', color: c.muted, lineHeight: 1.6 }}>Arithmetic, bits, arrays, strings, sorting, searching, keyboard and screen, the stack, procedures and interrupts, plus 17 step-by-step numericals. Opens in BusStop.</div>
        </a>
        <a href="/patchcord/#programs" style={{ textDecoration: 'none', color: 'inherit', border: `1px solid ${c.border}`, background: c.card, borderRadius: 14, padding: '18px 20px', display: 'block' }}>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, color: c.fg }}>Computer networks labs</div>
          <div style={{ fontFamily: mono, fontSize: '0.72rem', color: c.ac, margin: '4px 0 10px' }}>Cisco IOS-style commands · 56 labs</div>
          <div style={{ fontSize: '0.86rem', color: c.muted, lineHeight: 1.6 }}>Switches, VLANs, spanning tree, static routes, RIP, OSPF, EIGRP, DHCP, DNS, NAT, access lists and IPv6, plus 25 step-by-step numericals. Opens in PatchCord.</div>
        </a>
        <a href="/probetip/#programs" style={{ textDecoration: 'none', color: 'inherit', border: `1px solid ${c.border}`, background: c.card, borderRadius: 14, padding: '18px 20px', display: 'block' }}>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, color: c.fg }}>Circuit labs</div>
          <div style={{ fontFamily: mono, fontSize: '0.72rem', color: c.ac, margin: '4px 0 10px' }}>Electrical, electronics, digital, control · 165 labs</div>
          <div style={{ fontSize: '0.86rem', color: c.muted, lineHeight: 1.6 }}>Theorems, resonance, diodes, transistors, op-amps, logic gates, counters, bridges and sensors, plus 37 practicals for signals, control, machines and digital communication. Opens in ProbeTip.</div>
        </a>
      </div>
      <p style={{ fontSize: '0.9rem', color: c.muted, lineHeight: 1.9, marginTop: 24 }}>
        Tutorials: {[['regwire', 'Verilog'], ['busstop', 'Computer organization and 8086'], ['patchcord', 'Computer networks'], ['probetip', 'Circuits, signals and control']].map(([id, label], i) => (
          <span key={id}>{i ? ', ' : ''}<a href={`/${id}/learn/`} style={{ color: c.ac }}>{label}</a></span>
        ))}
      </p>
      <p style={{ fontSize: '0.9rem', color: c.muted, lineHeight: 1.9 }}>
        Calculators with steps: {[['patchcord', 'Computer networks (25)'], ['busstop', 'Computer organization (17)'], ['probetip', 'Signals, control, machines and K-map (37)']].map(([id, label], i) => (
          <span key={id}>{i ? ', ' : ''}<a href={`/${id}/solve/`} style={{ color: c.ac }}>{label}</a></span>
        ))}
      </p>
      <p style={{ fontSize: '0.9rem', color: c.muted, lineHeight: 1.9 }}>
        Labs by syllabus: <a href="/rgpv-labs/" style={{ color: c.ac }}>RGPV, Bhopal</a>, <a href="/ioe-labs/" style={{ color: c.ac }}>IOE, Nepal</a>. For teachers: {[['probetip', 'circuits'], ['regwire', 'Verilog'], ['busstop', '8086'], ['patchcord', 'networks']].map(([id, label], i) => (
          <span key={id}>{i ? ', ' : ''}<a href={`/${id}/for-teachers/`} style={{ color: c.ac }}>{label}</a></span>
        ))}
      </p>
      <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: c.fg, margin: '30px 0 6px' }}>Complete code, topic by topic</h2>
      <ul style={{ fontSize: '0.9rem', lineHeight: 1.9, paddingLeft: 20, margin: 0 }}>
        {PROGRAM_PAGES.map((p) => <li key={p.slug}><a href={`/${p.tool}/${p.dir}/${p.slug}.html`} style={{ color: c.ac }}>{p.label}</a></li>)}
      </ul>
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
      <BackButton to="/lab-programs">← All Lab Programs</BackButton>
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
