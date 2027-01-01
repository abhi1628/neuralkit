import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { VLABS } from '../data/virtualLabs';
import PageFeedback from '../components/PageFeedback';
import './dossier.css';

const principles = [
  ['Learn by doing', 'Students change inputs, build or inspect systems, run programs and examine outcomes instead of only watching a demonstration.'],
  ['Browser-first access', 'The laboratories are designed to run in a modern web browser, without requiring students to install a separate desktop application.'],
  ['Open access', 'The public virtual-lab catalogue is free to use and does not require account registration.'],
  ['Preparation, not replacement', 'Virtual practice can help students prepare, repeat and understand a practical. It does not replace hands-on work with real instruments, materials or laboratory supervision.'],
];
const capabilities = [
  ['Interactive experiments', 'Work directly with subject-specific experiments, exercises and learning activities. The depth and interaction model vary by laboratory.'],
  ['Calculators and guided working', 'Selected laboratories include calculators and worked steps to help learners inspect the reasoning behind a result.'],
  ['Code and system exploration', 'Programming, compiler, database, digital-system and networking labs let learners investigate behaviour through executable or structured tasks.'],
  ['Teacher-facing material', 'Many laboratories include teacher pages and syllabus-oriented explanations to support classroom evaluation and use.'],
  ['Offline use', 'The platform documents offline use after the first visit for supported labs. Offline behaviour can differ by lab and browser.'],
  ['Mobile access', 'The site is responsive and can be opened on phones and tablets; a laptop or desktop may be more suitable for code, diagrams and complex interactions.'],
];
const status = [
  ['Available now', 'The public catalogue of 16 browser-based virtual laboratories, associated learning material and the other tools currently published on ZeroAPI.'],
  ['Under continuing development', 'Content refinement, interface improvements, accessibility, compatibility, reliability and security hardening. These are ongoing engineering activities, not claims of completed certification.'],
  ['Proposed expansion', 'Additional subject coverage and deeper experiment experiences, including the proposed CiviLab and MechBench initiatives. These should be treated as planned work until published and linked from the live catalogue.'],
];

function Section({ number, eyebrow, title, children, id }) {
  return <section className="dos-section" id={id}><div className="dos-index"><span>{number}</span><small>{eyebrow}</small></div><div className="dos-content"><h2>{title}</h2>{children}</div></section>;
}

export default function Dossier() {
  useEffect(() => {
    document.title = 'ZeroAPI Dossier | Platform, Virtual Laboratories and Academic Approach';
    const description = 'An evidence-led overview of ZeroAPI: its mission, 16 browser-based virtual laboratories, learning approach, platform capabilities, limitations and development priorities.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    meta.content = description;
    return () => {};
  }, []);

  return <main className="dos">
    <div className="dos-hero">
      <div className="dos-hero-inner">
        <p className="dos-kicker"><span /> PLATFORM DOSSIER <span className="dos-kicker-line" /></p>
        <h1>Learning should be<br /><em>something you do.</em></h1>
        <p className="dos-lede">A considered record of ZeroAPI: the platform, its virtual laboratories, the educational thinking behind them, and the work still ahead.</p>
        <div className="dos-hero-meta"><span>ZEROAPI / INSTITUTIONAL OVERVIEW</span><span>PUBLIC EDITION · 01 JANUARY 2027</span></div>
      </div>
      <div className="dos-hero-art" aria-hidden="true"><div className="dos-orbit dos-orbit-a" /><div className="dos-orbit dos-orbit-b" /><div className="dos-orbit dos-orbit-c" /><div className="dos-core">Z<span>·</span></div><div className="dos-art-label dos-art-top">OPEN · BROWSER-BASED</div><div className="dos-art-label dos-art-bottom">LEARN / EXPERIMENT / UNDERSTAND</div></div>
    </div>

    <div className="dos-wrap">
      <nav className="dos-toc" aria-label="Dossier contents"><span>IN THIS DOSSIER</span><a href="#overview">Overview</a><a href="#labs">Laboratories</a><a href="#approach">Academic approach</a><a href="#platform">Platform</a><a href="#assurance">Assurance</a><a href="#roadmap">Development</a></nav>

      <Section number="01" eyebrow="AT A GLANCE" title="An open practical-learning platform" id="overview">
        <p className="dos-intro">ZeroAPI is an independently developed educational platform that brings interactive virtual laboratories and learning tools into the browser. It is intended to make practical exploration easier to access, repeat and connect with classroom learning.</p>
        <div className="dos-stats"><div><strong>{VLABS.length}</strong><span>published virtual labs</span></div><div><strong>Free</strong><span>public lab access</span></div><div><strong>Browser</strong><span>no desktop install for the labs</span></div><div><strong>Open</strong><span>no account required for public labs</span></div></div>
        <div className="dos-note"><b>What this is</b><p>A public-facing platform overview for educators, students, institutions and collaborators. It is not a certification, independent accreditation or claim that every simulation reproduces a physical laboratory in full fidelity.</p></div>
      </Section>

      <Section number="02" eyebrow="THE CATALOGUE" title="A set of laboratories across engineering and STEM" id="labs">
        <p>The live catalogue currently presents {VLABS.length} virtual laboratories. Each has its own subject focus, learning activities and interface. Select a laboratory to see its current published scope and practical resources.</p>
        <div className="dos-lab-grid">{VLABS.map((lab) => <a className="dos-lab" href={`/${lab.id}/`} key={lab.id} style={{ '--lab-bg': lab.bg, '--lab-ink': lab.ink }}><span className="dos-lab-tag">VIRTUAL LAB</span><strong>{lab.name}</strong><span>{lab.subject}</span><i aria-hidden="true">↗</i></a>)}</div>
        <p className="dos-small">The catalogue is maintained on the live website. The scope, experiment count and supporting resources can change as individual laboratories are updated.</p>
        <p><Link className="dos-text-link" to="/virtual-labs">Explore the complete virtual-lab catalogue ↗</Link></p>
      </Section>

      <Section number="03" eyebrow="EDUCATIONAL DESIGN" title="Practice with a purpose" id="approach">
        <p>ZeroAPI is built around active exploration. The goal is to give learners a place to test an idea, change a condition, observe a result and connect that result with the underlying concept.</p>
        <div className="dos-principles">{principles.map(([title, body], i) => <article key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>
        <div className="dos-callout"><span>THE ROLE OF A VIRTUAL LAB</span><p>Prepare for the practical. Repeat the reasoning. Explore variations. Then connect the learning to real equipment, measurements and supervised laboratory work.</p></div>
      </Section>

      <Section number="04" eyebrow="PLATFORM CAPABILITIES" title="Designed for access and exploration" id="platform">
        <div className="dos-cap-grid">{capabilities.map(([title, body], i) => <article key={title}><span>CAPABILITY / 0{i + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
        <p className="dos-small">Feature availability is not identical across all laboratories. Consult the individual lab page for its current tools, browser requirements and limitations.</p>
      </Section>

      <Section number="05" eyebrow="QUALITY & RESPONSIBILITY" title="What we can—and cannot—claim" id="assurance">
        <p>Credibility depends on describing the platform accurately. ZeroAPI publishes information about how its laboratories are checked and recognises that a browser-based model has boundaries.</p>
        <div className="dos-assurance"><article><span className="dos-status-dot" /><div><h3>Published checking information</h3><p>ZeroAPI provides a public explanation of its laboratory-checking approach. The methods and degree of comparison are specific to the laboratory; this should not be read as a blanket independent certification.</p><Link to="/virtual-labs/how-they-are-checked">How the laboratories are checked ↗</Link></div></article><article><span className="dos-status-dot dos-status-amber" /><div><h3>Simulation limits</h3><p>Some activities use idealised models, simplified assumptions or software-based representations. They should not be mistaken for direct physical measurements or professional engineering validation.</p></div></article><article><span className="dos-status-dot dos-status-amber" /><div><h3>Security and reliability</h3><p>Security hardening, dependency maintenance, abuse prevention and operational reliability require continuous work. This public dossier does not claim a completed independent penetration test or formal security certification.</p></div></article><article><span className="dos-status-dot dos-status-amber" /><div><h3>Academic adoption</h3><p>Listing a syllabus or making a lab available to an institution does not, by itself, establish formal adoption, endorsement or accreditation. Institutional use and recognition should be reported only when documented.</p></div></article></div>
      </Section>

      <Section number="06" eyebrow="DEVELOPMENT" title="A platform that keeps evolving" id="roadmap">
        <p>The following separates what is publicly available from ongoing engineering work and proposals. It is a direction of travel, not a promise of release dates.</p>
        <div className="dos-roadmap">{status.map(([title, body], i) => <article key={title}><span className={i === 0 ? 'dos-roadmap-mark is-live' : 'dos-roadmap-mark'}>{i === 0 ? 'LIVE' : i === 1 ? 'ONGOING' : 'PROPOSED'}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>
      </Section>

      <section className="dos-origin"><p className="dos-kicker">ORIGIN & STEWARDSHIP</p><h2>Built as an independent educational initiative.</h2><p>ZeroAPI is developed by Prof. Abhishek Singh, Assistant Professor of Computer Science & Engineering at Baderia Global Institute of Engineering and Management, Jabalpur, India. The platform is independently operated and is not the Ministry of Education's Virtual Labs project.</p><div className="dos-origin-links"><Link to="/about">About the developer ↗</Link><Link to="/academic-collaboration">Academic collaboration ↗</Link><Link to="/contact">Contact ZeroAPI ↗</Link></div></section>
      <footer className="dos-footer"><span>ZEROAPI / DOSSIER</span><span>PUBLIC EDITION · INFORMATION MAY CHANGE AS THE PLATFORM DEVELOPS</span></footer>
      <PageFeedback what="page" />
    </div>
  </main>;
}
