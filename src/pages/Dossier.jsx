import { useEffect, useState } from 'react';
import { Wordmark, ZeroMark } from '../components/Logo';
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

const architectureViews = [
  { id: 'platform', label: '01 / Platform topology', title: 'A layered web application, not one monolithic lab', summary: 'The public experience combines the React application with separately addressable laboratory experiences under the same site. Shared navigation and content discovery sit alongside lab-specific interfaces and engines.', nodes: [
    ['VISITOR EDGE','Modern browser · HTTPS','Entry point'],['WEB EXPERIENCE','React 19 · React Router · Vite','Site shell, pages, navigation'],['LAB CATALOGUE','VirtualLabs data · static lab paths','Discovery and deep links'],['LAB APPLICATIONS','Independent HTML / CSS / JS bundles','Subject-specific interactions'],['DELIVERY','Vercel project configuration','Build output, routes, headers']
  ], detail: 'The main site is built with React 19, React Router and Vite. Individual laboratory applications are also present as separately addressable public paths. The dossier therefore describes a composed platform: a shared discovery and learning website plus specialised lab experiences, rather than assuming every laboratory is a React route.' },
  { id: 'execution', label: '02 / Execution paths', title: 'Work is placed where its runtime makes sense', summary: 'A laboratory can perform an operation locally, in a worker, or through a server-side service. These are distinct execution paths with different privacy, latency and availability characteristics.', nodes: [
    ['USER ACTION','Inputs · files · code · experiment controls','Browser event'],['LOCAL RUNTIME','JavaScript · DOM · WebAssembly','Immediate interaction'],['ISOLATED WORKER','Web Worker · Pyodide / Python','Background computation'],['REMOTE API','Serverless function · allow-listed provider','Only selected features'],['RESULT CHANNEL','Rendered output · trace · chart · response','Back to learner']
  ], detail: 'The repository includes a dedicated browser-Python client that starts a module worker and loads Pyodide from a configured index URL. It also includes a server-side compiler proxy for selected languages. These are not interchangeable: Python can run locally in a worker, while selected compiler requests go to a remote API and upstream compiler service.' },
  { id: 'services', label: '03 / Service plane', title: 'Optional services support selected platform features', summary: 'Serverless endpoints expose bounded capabilities such as code execution, AI assistance, feedback, subscriptions and usage signals. A lab that does not need one of these services can remain browser-first.', nodes: [
    ['FRONTEND REQUEST','Feature-specific payload','Explicit action'],['API GATEWAY LAYER','Method · origin · input checks','Request boundary'],['FUNCTION HANDLER','AI · compiler · feedback · events','Business logic'],['EXTERNAL SERVICE','Provider API / configured data service','Credentialed call'],['NORMALISED RESPONSE','Status · result · safe error','UI update']
  ], detail: 'The repository contains API handlers including ai.js, run-code.js, feedback.js, subscribe.js, track-event.js, lab-use.js and analytics-stats.js. Each endpoint has its own contract. The public architecture intentionally does not expose secrets, private environment values, internal admin controls or provider credentials.' },
  { id: 'data', label: '04 / Data boundaries', title: 'Data is handled according to the feature', summary: 'There is no single universal data path. Some work remains on the learner’s device; selected events and requests cross an API boundary. The privacy page and each laboratory’s notes remain the authoritative user-facing explanations.', nodes: [
    ['LEARNER INPUT','Code · files · experiment values','Data origin'],['LOCAL PROCESSING','Browser memory · worker context','Local path'],['SELECTED TELEMETRY','Usage / event counters','Minimal event path'],['SERVICE STORAGE','Configured Redis-backed counters','Operational records'],['USER FEEDBACK','Feedback and subscription endpoints','Separate purpose']
  ], detail: 'For example, the browser-Python implementation sends code to a worker, and the process-mining lab includes client-side event-log handling. Server-side usage and analytics handlers use Upstash Redis in the inspected source. Do not infer that every uploaded file, code sample or experiment value is sent to a server; the path must be checked feature by feature.' },
  { id: 'delivery', label: '05 / Delivery & assurance', title: 'A build and deployment path with explicit boundaries', summary: 'The repository describes a Vite build, generated content indexes, static public lab assets, serverless API handlers and Vercel routing configuration. Release confidence still depends on tests and runtime checks.', nodes: [
    ['SOURCE REPOSITORY','React source · public labs · API','Versioned code'],['CONTENT GENERATION','Catalog / post index scripts','Build inputs'],['VITE BUILD','Client bundle + assets','Production output'],['DEPLOYMENT CONFIG','Vercel routes / headers','Hosting contract'],['RUNTIME SERVICES','API functions + Redis / providers','Operational plane']
  ], detail: 'The package scripts run content-generation steps before Vite builds. The production script also performs an SSR build and invokes a prerender step. Vercel configuration and API source define deployment behaviour, but this repository review is not proof of the live project’s exact environment variables, current deployment revision or production health.' }
];

function ArchitectureExplorer() {
  const [active, setActive] = useState('platform');
  const view = architectureViews.find((item) => item.id === active) || architectureViews[0];
  return <div className="dos-arch-explorer">
    <div className="dos-arch-topline"><span>REFERENCE ARCHITECTURE / REV 01</span><span>REPOSITORY-DERIVED · PUBLIC VIEW</span></div>
    <div className="dos-arch-tabs" role="tablist" aria-label="Architecture views">
      {architectureViews.map((item) => <button type="button" role="tab" aria-selected={active === item.id} className={active === item.id ? 'is-active' : ''} key={item.id} onClick={() => setActive(item.id)}>{item.label}</button>)}
    </div>
    <div className="dos-arch-panel" role="tabpanel">
      <div className="dos-arch-panel-head"><div><span className="dos-arch-overline">SYSTEM VIEW / {view.id.toUpperCase()}</span><h3>{view.title}</h3><p>{view.summary}</p></div><div className="dos-arch-index">{String(architectureViews.findIndex(x=>x.id===active)+1).padStart(2,'0')}<small> / 05</small></div></div>
      <div className="dos-arch-canvas" aria-label={`${view.label} flow diagram`}>
        <div className="dos-arch-rail"><span>REQUEST / CONTROL FLOW</span><i /></div>
        {view.nodes.map(([name, tech, role], i) => <div className="dos-arch-node-wrap" key={name}>
          <article className={`dos-arch-node ${i===0?'is-entry':''} ${i===view.nodes.length-1?'is-terminal':''}`}><div className="dos-arch-node-no">N{i+1}</div><div className="dos-arch-node-main"><b>{name}</b><strong>{tech}</strong><small>{role}</small></div><div className="dos-arch-node-port"><span /><span /></div></article>
          {i < view.nodes.length-1 && <div className="dos-arch-connector"><span>handoff / boundary</span><i /></div>}
        </div>)}
        <div className="dos-arch-rail dos-arch-rail-bottom"><span>RESULT / OBSERVATION / FEEDBACK</span><i /></div>
      </div>
      <div className="dos-arch-detail"><div className="dos-arch-detail-mark"><ZeroMark size={26}/></div><div><b>ARCHITECTURE NOTE</b><p>{view.detail}</p></div></div>
    </div>
    <div className="dos-arch-legend"><span><i className="local"/> Browser / local execution</span><span><i className="worker"/> Isolated worker</span><span><i className="remote"/> Remote service boundary</span><span><i className="data"/> Data / operational service</span></div>
  </div>;
}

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
    <div className="dos-hero dos-hero-compact">
      <div className="dos-hero-inner">
        <div className="dos-hero-brand"><span className="dos-brand-mark"><ZeroMark size={30}/></span><Wordmark style={{fontSize:'1.2rem',color:'#f4f7fc'}} zeroColor="#8fb4f4"/><span className="dos-brand-divider"/><span>PLATFORM DOSSIER</span></div>
        <div className="dos-hero-copy"><p className="dos-kicker"><span /> INSTITUTIONAL OVERVIEW <span className="dos-kicker-line" /></p>
          <h1>Learning should be <em>something you do.</em></h1>
          <p className="dos-lede">A technical and academic record of ZeroAPI: its laboratories, architecture, learning approach, evidence and development direction.</p>
          <div className="dos-hero-meta"><span>PUBLIC EDITION</span><span>01 JANUARY 2027</span><span>OPEN · BROWSER-BASED</span><a className="dos-pdf-download" href="/dossier/zeroapi-platform-dossier.pdf" download>Download complete dossier <b>PDF ↗</b></a></div>
        </div>
      </div>
      <div className="dos-hero-graphic" aria-hidden="true"><div className="dos-hero-grid"/><div className="dos-hero-orbit orbit-one"/><div className="dos-hero-orbit orbit-two"/><div className="dos-hero-orbit orbit-three"/><div className="dos-hero-logo"><ZeroMark size={76}/></div><span className="dos-hero-coord coord-a">Z0 / 01</span><span className="dos-hero-coord coord-b">LEARN → EXPERIMENT → UNDERSTAND</span></div>
    </div>

    <div className="dos-wrap">
      <nav className="dos-toc" aria-label="Dossier contents"><span>IN THIS DOSSIER</span><a href="#overview">Overview</a><a href="#labs">Laboratories</a><a href="#approach">Academic approach</a><a href="#platform">Platform</a><a href="#assurance">Assurance</a><a href="#architecture">Architecture</a><a href="#inventory">Inventory</a><a href="#alignment">Academic alignment</a><a href="#impact">Evidence</a><a href="#method">Validation</a><a href="#roadmap">Development</a></nav>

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



      <Section number="07" eyebrow="TECHNICAL ARCHITECTURE" title="A system of coordinated execution environments" id="architecture">
        <p>ZeroAPI is best understood as a set of connected planes: the learner-facing web experience, specialised laboratory runtimes, optional serverless capabilities, data services and the delivery pipeline. The diagram below separates these responsibilities and lets readers inspect each path without pretending that every laboratory follows one identical stack.</p>
        <div className="dos-arch-summary"><div><span>01 / EXPERIENCE</span><b>React 19 · Router · Vite</b><small>Shared site and discovery layer</small></div><div><span>02 / EXECUTION</span><b>Browser · Workers · Pyodide</b><small>Local and isolated computation</small></div><div><span>03 / SERVICES</span><b>Serverless API handlers</b><small>Feature-specific remote capabilities</small></div><div><span>04 / OPERATIONS</span><b>Vercel · Upstash Redis</b><small>Delivery and selected operational data</small></div></div>
        <ArchitectureExplorer />
        <h3 className="dos-subhead">Runtime and technology inventory</h3>
        <div className="dos-arch-inventory"><article><span>WEB APPLICATION</span><h3>React 19 / React Router / Vite</h3><p>The main site uses component-based React pages, route-based navigation and Vite for development and production bundling. Content-generation scripts prepare selected indexes before builds.</p><code>src/ · scripts/ · vite.config.js</code></article><article><span>LAB DELIVERY</span><h3>Static, independently addressable lab paths</h3><p>Laboratory applications are published under public paths and include their own HTML, styles, scripts, assets and, where applicable, workers or service workers. Their implementation details differ by subject.</p><code>public/&lt;lab-id&gt;/</code></article><article><span>LOCAL COMPUTE</span><h3>JavaScript / Web Workers / WebAssembly</h3><p>Selected computational tasks run in the browser. The browser-Python client creates a module worker and loads Pyodide; worker isolation keeps long-running work away from the main interface thread.</p><code>src/lib/browserPython.js · public/py-worker.js</code></article><article><span>REMOTE EXECUTION</span><h3>Serverless API and compiler proxy</h3><p>Selected code-playground languages use a server-side proxy that validates the request and forwards it to the configured compiler provider. AI assistance and other selected features have separate API handlers.</p><code>api/run-code.js · api/ai.js</code></article><article><span>OPERATIONAL DATA</span><h3>Upstash Redis-backed counters</h3><p>Repository API handlers use Upstash Redis for selected lab-use and analytics counters and selected rate-limit paths. This is not evidence that all learner content is stored in Redis.</p><code>api/lab-use.js · api/analytics-stats.js</code></article><article><span>DEPLOYMENT</span><h3>Vercel configuration and build pipeline</h3><p>The repository contains Vercel routing and response-header configuration, a Vite production build, an SSR build step and a prerender script. Live deployment settings must be checked separately.</p><code>vercel.json · package.json · scripts/prerender.js</code></article></div>
        <h3 className="dos-subhead">Data-flow boundaries and trust zones</h3>
        <div className="dos-trust-zones"><article><b>ZONE A / LEARNER DEVICE</b><p>Interface state, local calculations, browser storage and supported local file processing. Actual behaviour is lab-specific.</p></article><article><b>ZONE B / WORKER CONTEXT</b><p>Selected compute tasks such as Python execution run in a worker. Worker execution is still on the learner’s device, not a remote server.</p></article><article><b>ZONE C / ZEROAPI API</b><p>Only features that call an API cross this boundary. Handlers apply endpoint-specific method, origin, validation, limits and response rules.</p></article><article><b>ZONE D / EXTERNAL PROVIDERS</b><p>Some API handlers call configured upstream services. Credentials remain server-side; provider availability and configuration affect these features.</p></article></div>
        <div className="dos-note"><b>Architecture qualification</b><p>This is a repository-derived reference architecture, not a live network trace or infrastructure penetration test. It does not disclose secrets, private environment values, administrative endpoints or operational thresholds. Confirm the deployed environment and current provider configuration before using this diagram as a formal system-of-record.</p></div>
      </Section>

      <Section number="08" eyebrow="LABORATORY INVENTORY" title="What each laboratory lets learners practise" id="inventory">
        <p>The inventory below summarises the subject scope and representative practical learning outcomes visible in the current catalogue and laboratory descriptions. It is not a claim that every listed topic is a separate physical experiment.</p>
        <div className="dos-inventory">
          {[
            ['SideLobe','Antennas and microwave engineering','Explore antenna types, radiation patterns, directionality, VSWR and Smith-chart concepts; investigate microwave components such as slotted lines, couplers and waveguide devices.'],
            ['LastDrop','Chemistry and engineering chemistry','Practise titration, standard-solution preparation, qualitative salt analysis, pH, reaction kinetics and selected electrochemistry and material tests; interpret observations and sources of procedural error.'],
            ['LeastCount','Physics and engineering physics','Read vernier, screw-gauge and spectrometer scales; investigate optics, interference, diffraction, semiconductors and selected mechanical experiments; account for zero error, backlash and parallax.'],
            ['ChainStitch','Blockchain, Solidity and cryptography','Construct and inspect blocks, hashes and Merkle trees; compare consensus mechanisms; explore signatures, smart contracts, gas and selected contract vulnerabilities in a simulated setting.'],
            ['ParseTree','Compiler design and language processing','Work through lexical analysis, grammars, FIRST/FOLLOW, LL/LR parsing, syntax trees, intermediate code, optimisation and Lex/Yacc-style exercises.'],
            ['LossCurve','Machine learning, deep learning and NLP','Modify Python ML workflows; explore regression, classification, clustering, dimensionality reduction, neural networks and language-processing tasks; assess model behaviour and evaluation pitfalls.'],
            ['ProbeTip','Circuits, electronics, DSP and communication','Build and inspect circuits, use virtual measurement instruments, study network theorems and electronic devices, and explore modulation, digital communication and signal-processing concepts.'],
            ['RegWire','Digital design and HDL','Write and simulate Verilog, SystemVerilog and VHDL designs; examine gates, combinational logic, sequential circuits, state machines and testbench behaviour.'],
            ['BusStop','Microprocessors and computer organisation','Practise 8086, 8085 and 8051 assembly; trace registers, flags, memory and buses; investigate peripherals, interrupts, arithmetic, cache and pipeline concepts.'],
            ['PatchCord','Computer networks and network security','Configure simulated network topologies with Cisco IOS-style commands; explore switching, VLANs, routing, addressing, services and defensive security scenarios.'],
            ['CaseTrail','Process mining','Load event logs, inspect process maps and case behaviour, identify delays and deviations, and practise process-discovery and conformance concepts.'],
            ['RowCall','Database management systems','Write SQL and PL/SQL-style exercises, query and join tables, inspect missing rows, explore triggers and transactions, and practise relational normalisation.'],
            ['BigOak','Data structures and algorithms','Implement and visualise lists, stacks, queues, trees and graphs; trace memory and program behaviour; compare algorithmic work and complexity.'],
            ['LockStep','Operating systems','Explore processes, threads, scheduling, synchronisation, semaphores, pipes and deadlocks through C-oriented exercises and execution traces.'],
            ['TapeHead','Theory of computation','Construct and test finite automata, pushdown automata and Turing machines; work with regular expressions, grammars and language properties.'],
            ['PullThread','Software engineering','Connect requirements with UML/DFD artefacts, design and code; explore control-flow graphs, test coverage, defects and iterative project work.'],
          ].map(([name, subject, outcome]) => <article key={name}><div><h3>{name}</h3><span>{subject}</span></div><p>{outcome}</p></article>)}
        </div>
        <p className="dos-small">The detailed experiment count and available tools can change as labs are revised. Open each live lab for its current catalogue, instructions and limitations.</p>
      </Section>

      <Section number="09" eyebrow="ACADEMIC ALIGNMENT" title="Connecting virtual practice with course outcomes" id="alignment">
        <p>The current portfolio maps most directly to undergraduate engineering and science subjects, with some activities also relevant to senior-secondary science and introductory professional learning. The mapping below is a subject-level guide, not a claim of formal university approval or complete syllabus equivalence.</p>
        <div className="dos-align-table"><div className="dos-align-row dos-align-head"><span>Discipline / course area</span><span>Relevant labs</span><span>Practical learning objectives</span></div>
          {[
            ['Computer science and engineering','RowCall · BigOak · LockStep · ParseTree · TapeHead · PullThread','Query and model data; implement and analyse algorithms; reason about operating-system behaviour; design parsers; formalise computation; connect requirements, design and tests.'],
            ['Electronics and communication','ProbeTip · RegWire · BusStop · SideLobe','Analyse circuits and signals; simulate digital logic and HDL designs; trace processor operation; interpret antenna and microwave behaviour.'],
            ['Computer networks and security','PatchCord · ChainStitch','Configure and troubleshoot network topologies; explain packet flow and routing; reason about security controls, cryptographic primitives and distributed consensus.'],
            ['AI, data science and process analytics','LossCurve · CaseTrail','Prepare and analyse data; train and evaluate models; recognise overfitting and evaluation errors; discover and assess business processes from event logs.'],
            ['Physics and chemistry','LeastCount · LastDrop','Read instruments and quantify measurement error; interpret optical and electrical observations; conduct virtual titration and qualitative analysis; explain experimental procedure.'],
          ].map(([area, labs, objective]) => <div className="dos-align-row" key={area}><b>{area}</b><span>{labs}</span><p>{objective}</p></div>)}
        </div>
        <div className="dos-note"><b>How to use this mapping</b><p>Teachers should compare each lab's current experiment list, limitations and teacher notes with their own approved syllabus and assessment scheme. The repository includes syllabus-oriented pages, including an RGPV-oriented lab index; that material is a mapping aid, not evidence of endorsement by the university.</p></div>
      </Section>

      <Section number="10" eyebrow="EVIDENCE OF IMPACT" title="What is documented—and what still needs evidence" id="impact">
        <p>A credible institutional dossier should separate platform activity from educational impact. The repository contains instrumentation for selected usage and feedback signals, but the source snapshot alone does not establish current live totals, learning gains or institutional adoption.</p>
        <div className="dos-evidence-grid"><article><span>REPOSITORY EVIDENCE</span><h3>Published platform footprint</h3><p>Sixteen laboratory entries are defined in the current catalogue, with corresponding lab-specific descriptions and subject pages. Their live availability should be checked on the deployed site.</p></article><article><span>INSTRUMENTATION PRESENT</span><h3>Usage and feedback pathways</h3><p>Source code includes lab-use counting, event tracking, visitor statistics and feedback endpoints. These show that measurement pathways exist; they are not themselves proof of a particular number of learners or positive outcomes.</p></article><article><span>NOT ESTABLISHED BY THIS AUDIT</span><h3>Independent impact figures</h3><p>No independently verified current user totals, active institution counts, controlled learning-outcome study or educator-feedback analysis is asserted here.</p></article><article><span>DOCUMENTATION REQUIRED</span><h3>Recognition and dissemination</h3><p>Publications, awards, external listings, educator testimonials and formal institutional adoption should be added only with a verifiable source, date, issuer and exact scope.</p></article></div>
        <h3 className="dos-subhead">Evidence register for future updates</h3><ul className="dos-bullets"><li>Monthly active users and lab sessions, with bot filtering, time window and counting method documented.</li><li>Educator feedback with permission to publish, role and institution verified, and quotations approved by the contributor.</li><li>Institutional use supported by a letter, public course page, documented deployment or other attributable record.</li><li>Publications and external listings linked to the publisher or host record, with dates and authorship clearly stated.</li><li>Learning impact measured through a defined study design, cohort, instrument, baseline and limitations—not inferred from page views.</li></ul>
      </Section>

      <Section number="11" eyebrow="DEVELOPMENT & VALIDATION" title="How laboratories are designed, checked and maintained" id="method">
        <p>Laboratory development is treated as an engineering and educational process. The steps below describe the intended quality workflow; the depth of evidence available varies by laboratory and should be read alongside its individual checking notes.</p>
        <div className="dos-method">
          {[
            ['01','Define the learning task','Identify the course concept, learner action, expected observation and the boundary between a virtual activity and a physical practical.'],
            ['02','Specify the model','Record equations, assumptions, units, input ranges, initial conditions and known simplifications. For software tools, define language or engine behaviour and supported features.'],
            ['03','Build the interaction','Implement the apparatus, visualisation, controls, prompts, feedback and learner workflow. Keep the experiment\'s model and the interface logic distinguishable.'],
            ['04','Check expected behaviour','Use analytical examples, boundary cases, regression checks and repeatable test inputs. Where appropriate, compare numerical outputs with a recognised reference implementation or independently calculated values.'],
            ['05','Review educational clarity','Check instructions, terminology, units, diagrams, worked reasoning, error messages and whether a learner can explain the result—not just obtain it.'],
            ['06','Publish limits and maintain','Document unsupported features and idealisations; monitor reported issues; update dependencies and content; rerun relevant checks after changes.'],
          ].map(([n, title, body]) => <article key={n}><span>{n}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}
        </div>
        <h3 className="dos-subhead">Examples of validation references documented in lab descriptions</h3>
        <ul className="dos-bullets"><li>ProbeTip describes comparisons of its circuit engine with ngspice on randomly generated circuits.</li><li>CaseTrail describes comparisons of process maps, mining and conformance measures with PM4Py on generated event logs.</li><li>Other labs document their own model-specific checks, testbenches, worked examples or known limitations. These should not be generalised into a claim that all 16 labs have undergone the same independent review.</li></ul>
        <div className="dos-note"><b>Validation status</b><p>These are repository-documented methods and claims, not a fresh independent reproduction of every test during this dossier update. A future public validation register should identify the lab, test version, reference, date, sample or test set, result and reviewer.</p></div>
      </Section>


      <Section number="12" eyebrow="TECHNICAL FAQ" title="How the platform is built, runs and stays responsive" id="technical-faq">
        <p>These answers describe implementation patterns visible in the inspected repository. Individual laboratories can use different runtimes and storage models; the platform does not force every lab into one execution or data architecture.</p>
        <div className="dos-faq">
          <details><summary>Which technology is used for which part of ZeroAPI—and why?</summary><div className="dos-faq-answer"><p><b>Main website — React 19, React DOM and React Router.</b> React supports reusable interfaces and state-driven pages; React Router provides client-side navigation and direct routes. This is useful for a broad site with many tools, learning pages and shared components.</p><p><b>Build and development — Vite 8 and the React plugin.</b> Vite provides a fast development server and production bundling. The repository build also runs content-generation scripts and a server-side prerender step, supporting both efficient assets and crawlable page output.</p><p><b>Lab applications — HTML, CSS and JavaScript modules.</b> Many labs are standalone applications under <code>public/</code>. This keeps specialised apparatus, assets and runtime logic close to each lab and avoids forcing every experiment into the main React bundle.</p><p><b>Background computation — Web Workers.</b> Worker scripts move selected CPU-heavy or isolated tasks away from the page's main thread, helping controls and rendering remain responsive while work is in progress.</p><p><b>Python — Pyodide / WebAssembly.</b> Selected labs run Python in the browser using Pyodide, with a worker-based execution path. This can reduce round trips for local computation and keep code on the learner's device for those flows.</p><p><b>Remote execution — Vercel serverless API handlers and an upstream compiler service.</b> Selected code-execution features use a server API rather than pretending every language runs locally. The server boundary can keep provider credentials out of the browser and centralise request limits.</p><p><b>Operational data — Upstash Redis in selected API handlers.</b> Redis is used for selected counters, rate-limiting or operational records where fast shared key-value access is useful. The repository also contains a Supabase-related SQL migration for feedback storage; the precise live usage must be checked against deployed configuration.</p></div></details>
          <details><summary>Which source files are responsible for these technologies?</summary><div className="dos-faq-answer"><ul><li><code>package.json</code> — declared React, React DOM, React Router, Vite, the React plugin, CodeMirror and Upstash Redis dependencies and build scripts.</li><li><code>src/main.jsx</code> — React root and BrowserRouter bootstrap.</li><li><code>src/App.jsx</code> — application routes and page composition.</li><li><code>vite.config.js</code> — Vite and React build configuration.</li><li><code>src/components/</code> — reusable interface components, editors, visualisers, feedback and navigation.</li><li><code>src/lib/browserPython.js</code> and <code>public/py-worker.js</code> — browser Python worker integration.</li><li><code>src/lib/runProgram.js</code> and <code>api/run-code.js</code> — program execution selection and remote compiler API path.</li><li><code>api/</code> — serverless handlers for AI, code execution, feedback, subscription, usage and analytics-related requests.</li><li><code>public/&lt;lab&gt;/</code> — individual laboratory interfaces, workers, assets, data and supporting modules.</li><li><code>scripts/</code> — catalogue/content generation, checks and prerender build work.</li></ul><p>These are representative entry points, not an exhaustive file-by-file dependency graph. Each lab has its own implementation and should be inspected before attributing a specific engine or storage mechanism to it.</p></div></details>
          <details><summary>How can the laboratories contain substantial data without making every interaction lag?</summary><div className="dos-faq-answer"><p>There is no single magic optimisation and no guarantee that every device or lab will always be lag-free. The repository shows several techniques that help:</p><ul><li><b>Separate workloads:</b> selected computation runs in Web Workers, keeping long-running work away from the browser's main UI thread.</li><li><b>Run locally where suitable:</b> many experiment calculations and visual interactions are performed in browser JavaScript instead of sending every small change to a server.</li><li><b>Load specialised runtimes when needed:</b> large engines such as Pyodide or Solidity tooling are loaded for the relevant lab or task rather than making every page carry every runtime.</li><li><b>Reuse expensive results:</b> selected modules keep in-memory caches or memoised results. For example, ChainStitch's compile module memoises compiled outputs and bounds its cache size.</li><li><b>Persist selectively:</b> some labs use IndexedDB for structured local records, while others use localStorage for small preferences, progress or drafts. These are not interchangeable and are not used universally.</li><li><b>Keep assets and data close to the lab:</b> public lab folders contain their own data and runtime assets, so a lab can fetch or initialise what it needs.</li></ul><p>Large data does not automatically mean large work on every interaction. Efficient applications keep only the active working set in memory, avoid repeated expensive computation where possible, and move suitable work off the main thread. Actual performance still depends on dataset size, device memory, browser, network, and the particular lab.</p></div></details>
          <details><summary>Are all experiment inputs and student files uploaded to ZeroAPI servers?</summary><div className="dos-faq-answer"><p>No blanket claim should be made. Some execution paths are browser-local; some selected features call serverless APIs. For example, the browser-Python worker receives code through worker messages, while the remote compiler feature sends a request to the server API. The exact path depends on the lab and feature. Learners should consult the privacy page and the relevant lab's notes before submitting sensitive material.</p></div></details>
          <details><summary>How does ZeroAPI store laboratory work and progress?</summary><div className="dos-faq-answer"><p>Storage is feature-specific. The inspected source includes localStorage for small preferences and progress, sessionStorage for temporary session state, and IndexedDB for structured local data in the RowCall database lab. Selected operational counters and service records use server-side infrastructure. It would be inaccurate to say that all labs share one central student database or that every experiment is saved automatically.</p></div></details>
          <details><summary>Does running in a Web Worker mean a lab can never freeze?</summary><div className="dos-faq-answer"><p>No. Workers protect the main page from some blocking work, but they do not eliminate memory pressure, worker startup costs, large data transfers, inefficient algorithms, browser limits or network delays. Good limits, cancellation, progress feedback and testing on lower-powered devices remain important.</p></div></details>
          <details><summary>Why use both browser execution and serverless APIs?</summary><div className="dos-faq-answer"><p>They solve different problems. Browser execution can reduce latency and server costs for suitable workloads and can keep selected inputs on-device. Serverless APIs are useful when a feature needs a protected credential, a central policy boundary, shared operational state or a service that cannot run in the browser. The architecture chooses a path by feature rather than treating one approach as universally best.</p></div></details>
          <details><summary>Is the architecture diagram a complete security blueprint?</summary><div className="dos-faq-answer"><p>No. It is a public technical overview. It intentionally omits secrets, credentials, private environment values, detailed abuse controls and sensitive deployment information. It is not a penetration-test report or a substitute for a private threat model.</p></div></details>
          <details><summary>Can the complete dossier be shared with a university or collaborator?</summary><div className="dos-faq-answer"><p>Yes. Use the PDF download link at the top of this page. The PDF is a shareable public overview; check that the current web dossier and PDF have the same revision date before sending either as an official institutional attachment.</p></div></details>
        </div>
      </Section>

      <section className="dos-origin"><p className="dos-kicker">ORIGIN & STEWARDSHIP</p><h2>Built as an independent educational initiative.</h2><p>ZeroAPI is developed by Prof. Abhishek Singh, Assistant Professor of Computer Science & Engineering at Baderia Global Institute of Engineering and Management, Jabalpur, India. The platform is independently operated and is not the Ministry of Education's Virtual Labs project.</p><div className="dos-origin-links"><Link to="/about">About the developer ↗</Link><Link to="/academic-collaboration">Academic collaboration ↗</Link><Link to="/contact">Contact ZeroAPI ↗</Link></div></section>
      <footer className="dos-footer"><span>ZEROAPI / DOSSIER</span><span>PUBLIC EDITION · INFORMATION MAY CHANGE AS THE PLATFORM DEVELOPS</span></footer>
      <PageFeedback what="page" />
    </div>
  </main>;
}
