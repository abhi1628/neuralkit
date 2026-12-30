// scripts/syllabus.js: the pages /rgpv-labs/ and /ioe-labs/, written at build time from scripts/syllabusData.js.
// Every link is checked against the real labs, so a renamed lab stops the build instead of leaving a dead link.
// `node scripts/syllabus.js` writes the same matching into public/<tool>/syllabus.js, which the tools show above each lab.
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { RGPV, IOE, CBSE, CBSECHEM } from './syllabusData.js';
import { SOLVERS } from './solverText.js';
import { LAB_COUNTS } from '../src/data/labCounts.js';

const SITE = 'https://zeroapi.in';
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const WORD = { yes: 'Ready', part: 'Partly', no: 'Not covered' };
const slug = (c) => c.toLowerCase().replace(/[()]/g, '').split(' ')[0] + (c.includes(' ') && !c.includes('and') ? c.split(' ')[1] : '');
const href = ([t, k, i]) => (k === 'solve' ? `${SITE}/${t}/solve/${i}.html` : `${SITE}/${t}/#run-${i}`);

const PAGES = [
  { dir: 'rgpv-labs', data: RGPV, h1: 'RGPV practicals that students can do in the browser', title: 'RGPV Lab Experiments Online: BT104, BT201, CS304, CS403, CS502, EC303 to EC405 | ZeroAPI',
    desc: 'Free browser labs matched to thirty RGPV subjects and labs: physics, antennas, microwaves, DSP, electrical, digital, DBMS, operating systems, software engineering, devices, networks, signals, communication, control.',
    intro: 'This page matches the experiments of thirty subjects and labs of Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal, with free labs on ZeroAPI. Click a lab and it opens, ready to run. No installation or login is needed, and after the first visit the labs also work offline.',
    after: `<p>Four more subjects are matched topic by topic: <a href="${SITE}/busstop/learn/syllabus.html">Computer Organization and Architecture, CD504 (C)</a> and <a href="${SITE}/patchcord/learn/syllabus.html">Computer Networks, Cyber Security CS-503 (C) and Cyber Security Operations</a>.</p>`,
    who: 'Compared with the syllabus documents of the AICTE-based scheme published by RGPV, December 2026. ZeroAPI is not connected with RGPV. Check the current scheme of your branch before you plan a course.' },
  { dir: 'ioe-labs', data: IOE, h1: 'IOE practicals that students can do in the browser', title: 'IOE Labs Online (BCT, BEI): Digital Logic, Networks, 8085, 8086 | ZeroAPI',
    desc: `Free browser labs matched to the practicals of ${IOE.length} subjects in the IOE (Tribhuvan University) computer and electronics engineering syllabus.`,
    intro: `This page matches the practicals in ${IOE.length} subjects of the Institute of Engineering (Tribhuvan University) syllabus with free labs on ZeroAPI. Click a lab and it opens, ready to run. No installation or login is needed, and after the first visit the labs also work offline.`,
    after: '', who: 'Lab tests and project presentations are left out of the count, except in Computer Networks. Compared with the syllabus documents published by Tribhuvan University, December 2026. ZeroAPI is not connected with Tribhuvan University or the Institute of Engineering.' },
  { dir: 'cbse-chemistry-labs', data: CBSECHEM, h1: 'CBSE chemistry practicals for Classes 10, 11 and 12, in the browser', title: 'CBSE Chemistry Practicals Class 10, 11, 12 Online: Virtual Lab | ZeroAPI',
    desc: 'All experiments of the CBSE chemistry practical lists for Classes 10, 11 and 12, matched with a free virtual lab: titration, salt analysis, pH, kinetics, functional groups.',
    intro: 'This page matches the experiments in the CBSE chemistry syllabus (code 043) and the chemistry part of Class 10 Science (code 086) with LastDrop, a free lab in the browser. Click an experiment and it opens. No installation or login is needed, and after the first visit it also works offline.',
    after: `<p>For physics see <a href="${SITE}/cbse-physics-labs/">CBSE physics practicals</a>. Sample readings with calculation: <a href="${SITE}/lastdrop/programs/titration-practical-readings-calculation.html">titrations</a>, <a href="${SITE}/lastdrop/programs/ph-equilibrium-practical-readings.html">pH and equilibrium</a>, <a href="${SITE}/lastdrop/programs/chemical-kinetics-thiosulphate-clock-reaction-readings.html">reaction rates</a>, <a href="${SITE}/lastdrop/programs/enthalpy-cell-potential-practical-readings.html">enthalpy and cell</a>.</p>`,
    who: 'Compared with the list of experiments in the CBSE syllabus 2026-27. Projects are left out. ZeroAPI is not connected with CBSE. The practicals must be done with real chemicals under a teacher. The lab prepares for them.' },
  { dir: 'cbse-physics-labs', data: CBSE, h1: 'CBSE physics practicals for Classes 10, 11 and 12, in the browser', title: 'CBSE Physics Practicals Class 10, 11, 12 Online: Virtual Lab | ZeroAPI',
    desc: 'All experiments of the CBSE physics practical lists for Classes 10, 11 and 12, matched with a free virtual lab. Read the scales yourself and find out why your result is off.',
    intro: 'This page matches the experiments in the CBSE physics syllabus (code 042) and the physics part of Class 10 Science (code 086) with LeastCount, a free lab in the browser. Click an experiment and it opens. No installation or login is needed, and after the first visit it also works offline.',
    after: `<p>For chemistry see <a href="${SITE}/cbse-chemistry-labs/">CBSE chemistry practicals</a>. Sample readings with calculation: <a href="${SITE}/leastcount/programs/metre-bridge-potentiometer-galvanometer-practical-readings.html">electricity</a>, <a href="${SITE}/leastcount/programs/lens-mirror-prism-practical-readings.html">lenses and mirrors</a>, <a href="${SITE}/leastcount/programs/vernier-screw-gauge-spherometer-practical-readings.html">length, mass and forces</a>, <a href="${SITE}/leastcount/programs/youngs-modulus-viscosity-surface-tension-practical-readings.html">elasticity and liquids</a>, <a href="${SITE}/leastcount/programs/pendulum-sonometer-resonance-tube-heat-practical-readings.html">sound and heat</a>.</p>`,
    who: 'Compared with the list of experiments in the CBSE syllabus 2026-27. Activities and projects are left out. ZeroAPI is not connected with CBSE. The practicals must be done with real instruments. The lab prepares for them.' },
];
/** One line of the list can stand for several practicals: "(practicals 2 to 6)". */
const weight = (t) => { const m = /practicals (\d+) to (\d+)/.exec(t); return m ? m[2] - m[1] + 1 : 1; };
const count = (items) => ['yes', 'part', 'no'].map((k) => items.filter((x) => x[1] === k).reduce((a, x) => a + weight(x[0]), 0));

const CSS = `@font-face{font-family:Barlow;src:url(/probetip/fonts/barlow-latin-400-normal.woff2)}@font-face{font-family:Barlow;font-weight:700;src:url(/probetip/fonts/barlow-latin-700-normal.woff2)}@font-face{font-family:"Barlow Semi";font-weight:700;src:url(/probetip/fonts/barlow-semi-condensed-latin-700-normal.woff2)}
*{box-sizing:border-box}body{margin:0;font:16px/1.55 Barlow,Arial,sans-serif;color:#1c2638;background:#fff}main{max-width:960px;margin:0 auto;padding:34px 22px 50px}
h1,h2{font-family:"Barlow Semi",Arial,sans-serif;line-height:1.15}h1{font-size:38px;margin:0 0 12px;max-width:20em}h2{font-size:25px;margin:40px 0 2px}p{margin:8px 0;max-width:44em}a{color:#2459b8}
.top{background:#25324a;color:#fff;padding:13px 22px;border-bottom:4px solid #8ab4ff}.top a{color:#fff;font:700 19px "Barlow Semi",Arial;text-decoration:none}.m{color:#4d5673;margin-bottom:10px}
table{border-collapse:collapse;width:100%;margin:10px 0}th{text-align:left;border-bottom:3px solid #1c2638;padding:7px 10px 7px 0;font-size:15px}td{border-bottom:1px solid #d3d9e8;padding:8px 10px 8px 0;vertical-align:top}section .x td:nth-child(2){width:38%}section .x td:first-child{width:34px;color:#4d5673}section .x td:nth-child(3){width:112px;white-space:nowrap}.n{text-align:center;font-weight:700}
b.yes,b.part,b.no{display:inline-block;padding:1px 9px;border-radius:3px;font-size:14px}b.yes{background:#0a7a4b;color:#fff}b.part{background:#ffcf33;color:#1c2638}b.no{background:#e4e8f0;color:#4d5673}.k{color:#4d5673;font-size:14.5px}.box{background:#eef2fb;border-left:6px solid #2459b8;padding:10px 18px;margin:20px 0}
footer{margin-top:36px;border-top:1px solid #d3d9e8;padding-top:12px;color:#4d5673;font-size:14.5px}
@media(max-width:640px){h1{font-size:29px}section .x td:first-child{width:26px}section .x td:nth-child(3){width:84px;white-space:normal}.sum td:nth-child(3),.sum th:nth-child(3){display:none}.x{table-layout:fixed}.x th:first-child{width:28px}.x th:nth-child(3){width:78px}section .x td:nth-child(2){width:auto}.x td{overflow-wrap:break-word}.sum td,.sum th{padding-right:4px;font-size:13.5px}.sum .n{padding-left:3px}}
@page{size:A4;margin:14mm 13mm}@media print{body{font-size:10.6pt;line-height:1.4}main{padding:0;max-width:none}.top{display:none}h1{font-size:23pt}h2{font-size:15pt;margin-top:20px;break-after:avoid}.m{break-after:avoid}tr{break-inside:avoid}td{padding:4px 8px 4px 0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}a{text-decoration:none}.k{font-size:10pt}}`;

function html(p) {
  let total = [0, 0, 0], rows = '', body = '';
  for (const s of p.data) {
    const k = count(s.items); total = total.map((a, i) => a + k[i]); let n = 0;
    const cells = (k) => k.map((x) => `<td class="n">${x}</td>`).join('');
    rows += `<tr><td><a href="#${slug(s.code)}">${e(s.name)}</a></td><td>${e(s.code)}</td><td>${e(s.tool)}</td>${cells(k)}</tr>`;
    body += `<section id="${slug(s.code)}"><h2>${e(s.name)}</h2><p class="m">${e(s.code)}, ${e(s.when)}. Tool: ${e(s.tool)}.${s.url ? ` <a href="${s.url}">Official syllabus</a>` : ''}</p>`
      + (s.units ? `<table><thead><tr><th>Unit</th><th>Topic</th><th>Read</th></tr></thead><tbody>${s.units.map(([u, t, l]) => `<tr><td>${u}</td><td>${e(t)}</td><td>${l.map(([c, name]) => `<a href="${SITE}/${s.learn || 'probetip'}/learn/${c}.html">${e(name)}</a>`).join(', ') || '<span class="k">Not covered</span>'}</td></tr>`).join('')}</tbody></table>` : '')
      + `<table class="x"><thead><tr><th>No.</th><th>${s.topics ? 'Topic' : p.dir !== 'ioe-labs' ? 'Experiment' : 'Practical in the syllabus'}</th><th>Match</th><th>Open the lab</th></tr></thead><tbody>${s.items.map(([t, m, l, note]) => { const w = weight(t), no = w > 1 ? `${n + 1}-${n + w}` : n + 1; n += w; return `<tr><td>${no}</td><td>${e(t.replace(/ \(practicals.*\)/, ''))}</td><td><b class="${m}">${WORD[m]}</b></td><td>${l.map((x) => `<a href="${href(x)}">${e(x[3])}</a>`).join(', ')}${l.length && note ? '<br>' : ''}${note ? `<span class="k">${e(note)}</span>` : ''}</td></tr>`; }).join('')}</tbody></table>${s.more ? `<p class="k">${e(s.more)}</p>` : ''}</section>`;
  }
  const url = `${SITE}/${p.dir}/`, ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: p.h1, description: p.desc, url, inLanguage: 'en', author: { '@type': 'Person', name: 'Prof. Abhishek Singh', url: `${SITE}/about` } };
  return { total, html: `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${e(p.title)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${e(p.desc)}">
<link rel="canonical" href="${url}"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:title" content="${e(p.h1)}"><meta property="og:description" content="${e(p.desc)}"><meta property="og:image" content="${SITE}/images/tools/probetip.jpg"><meta property="og:url" content="${url}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${CSS}</style></head><body><header class="top"><a href="/">ZeroAPI</a></header><main>
<h1>${e(p.h1)}</h1>
<p>${e(p.intro)}</p>
<div class="sum"><table><thead><tr><th>Subject</th><th>Code</th><th>Tool</th><th class="n">Ready</th><th class="n">Partly</th><th class="n">Not covered</th></tr></thead><tbody>${rows}<tr><td><b>Total</b></td><td></td><td></td>${total.map((x) => `<td class="n">${x}</td>`).join('')}</tr></tbody></table></div>${p.after}
<div class="box"><p><b>What the labs add</b></p><p>They explain why a voltage, signal or ping has its result. They can also hide one fault for students to find. BusStop, PatchCord, ProbeTip, RowCall, PullThread, LockStep, TapeHead, BigOak, LossCurve, ParseTree, LeastCount, LastDrop, SideLobe and ChainStitch print a lab record. The labs support practical work, but they don't replace real instruments.</p><p>For teachers: <a href="${SITE}/probetip/for-teachers/">ProbeTip</a>, <a href="${SITE}/regwire/for-teachers/">RegWire</a>, <a href="${SITE}/busstop/for-teachers/">BusStop</a>, <a href="${SITE}/patchcord/for-teachers/">PatchCord</a>, <a href="${SITE}/casetrail/for-teachers/">CaseTrail</a>, <a href="${SITE}/rowcall/for-teachers/">RowCall</a>, <a href="${SITE}/pullthread/for-teachers/">PullThread</a>, <a href="${SITE}/lockstep/for-teachers/">LockStep</a>, <a href="${SITE}/losscurve/for-teachers/">LossCurve</a>, <a href="${SITE}/parsetree/for-teachers/">ParseTree</a>, <a href="${SITE}/leastcount/for-teachers/">LeastCount</a>, <a href="${SITE}/lastdrop/for-teachers/">LastDrop</a>, <a href="${SITE}/sidelobe/for-teachers/">SideLobe</a>, <a href="${SITE}/chainstitch/for-teachers/">ChainStitch</a></p></div>
${body}
<h2>Something missing?</h2><p>Tell me which practical matters most to your class, and I will try to add it: <a href="${SITE}/contact">zeroapi.in/contact</a>.</p>
<footer>Made by Abhishek Singh, Assistant Professor of Computer Science, Jabalpur, India. ${e(p.who)}<br><a href="${SITE}/">ZeroAPI</a> &nbsp; <a href="${SITE}/virtual-labs">All virtual labs</a> &nbsp; <a href="${SITE}/${p.dir === 'rgpv-labs' ? 'ioe-labs/">IOE (Nepal)' : 'rgpv-labs/">RGPV'}</a> &nbsp; <a href="${SITE}/about">About</a> &nbsp; <a href="${SITE}/privacy">Privacy Policy</a></footer>
</main></body></html>` };
}

/* ───────── checking ───────── */
const DATA = { regwire: 'programs.js', busstop: 'programs.js', patchcord: 'labs.js', probetip: 'labs.js', casetrail: 'labs.js', rowcall: 'labs.js', pullthread: 'labs.js', lockstep: 'labs.js', tapehead: 'labs.js', bigoak: 'labs.js', losscurve: 'labs.js', parsetree: 'labs.js', leastcount: 'labs.js', lastdrop: 'labs.js', sidelobe: 'labs.js', chainstitch: 'labs.js' };
async function known(root) {
  const o = {};
  for (const [t, f] of Object.entries(DATA)) {
    const dir = path.join(root, t), load = (x) => import(pathToFileURL(path.join(dir, x)).href), list = Object.values(await load(f)).find((v) => Array.isArray(v) && v[0]?.id), { lessons } = await load('lessons.js');
    o[t] = { labs: list, lessons, pages: new Set(Object.values(SOLVERS[t] || {}).map((x) => x[0])) };
  }
  return o;
}
function check(k) {
  for (const s of [...RGPV, ...IOE, ...CBSE, ...CBSECHEM]) for (const [t, , l] of s.items) for (const [tool, kind, id] of l) if (kind === 'run' ? !k[tool].labs.some((x) => x.id === id) : !k[tool].pages.has(id)) throw new Error(`syllabus ${s.code}, "${t}": ${tool} has no ${id}`);
  for (const s of [...RGPV, ...CBSE]) for (const u of s.units || []) for (const [c] of u[2]) if (!k[s.learn || 'probetip'].lessons.some((x) => x.id === c)) throw new Error(`syllabus ${s.code}: no chapter ${c}`);
}

/** How many experiments and calculators each tool has. The website shows these numbers. */
const counts = (k) => Object.fromEntries(Object.entries(k).map(([t, x]) => [t, { labs: x.labs.filter((l) => !/^Find the/.test(l.group)).length, puzzles: x.labs.filter((l) => /^Find the/.test(l.group)).length, more: x.pages.size }]));

/** Writes both pages into dist. @returns their addresses for the sitemap */
export async function publishSyllabus(dist) {
  const k = await known(dist); check(k);
  for (const [t, n] of Object.entries(counts(k))) if (JSON.stringify(n) !== JSON.stringify(LAB_COUNTS[t])) throw new Error(`src/data/labCounts.js is out of date for ${t}. Run: node scripts/syllabus.js`);
  return PAGES.map((p) => { const { html: h, total } = html(p); fs.mkdirSync(path.join(dist, p.dir), { recursive: true }); fs.writeFileSync(path.join(dist, p.dir, 'index.html'), h); console.log(`✓ /${p.dir}/: ${total.join(' ready, ').replace(/ ready, (\d+) ready, /, ' ready, $1 partly, ')} not covered`); return { loc: `${SITE}/${p.dir}/`, lastmod: null, priority: '0.8' }; });
}

/* ───────── the line above each lab in the tools ───────── */
const SUBJECT = {
  probetip: { 'Basic electrical': 'Basic Electrical Engineering', 'Diodes and transistors': 'Electronic Devices and Circuits', 'Op-amps, filters and timers': 'Analog Circuits', 'Digital circuits': 'Digital Electronics', 'Circuits for signals and control': 'Control Systems', 'Circuits for DSP': 'Digital Signal Processing', 'CMOS circuits': 'VLSI Design', 'Real parts and their limits': 'Electronic Devices and Circuits', 'Measurements and sensors': 'Electronic Measurements', 'Communication': 'Communication Systems', 'Power electronics': 'Power Electronics' },
  regwire: 'Digital System Design', busstop: { '8085 programs': 'Microprocessors', '8051 programs': 'Microcontrollers', '8051 timers, serial port and devices': 'Microcontrollers', '*': 'Computer Organization and 8086' }, patchcord: { 'Network security': 'Cyber Security', '*': 'Computer Networks' }, casetrail: 'Process mining', rowcall: 'Database Management Systems', pullthread: 'Software Engineering', lockstep: 'Operating Systems', tapehead: 'Theory of Computation', bigoak: 'Data Structures and Algorithms',
  chainstitch: 'Blockchain',
  sidelobe: 'Antennas and Microwaves',
  leastcount: 'Physics',
  lastdrop: 'Chemistry',
  parsetree: 'Compiler Design',
  losscurve: { Python: 'Python', 'NumPy, pandas and charts': 'Python for data', 'Statistics and probability': 'Statistics', 'Data mining': 'Data Mining', 'Neural networks from scratch': 'Deep Learning', PyTorch: 'Deep Learning', Keras: 'Deep Learning', 'Autoencoders and generative models': 'Deep Learning', 'Text: words and sentences': 'Natural Language Processing', 'Language models': 'Natural Language Processing', 'Spelling and tagging': 'Natural Language Processing', 'Parsing and meaning': 'Natural Language Processing', 'Classify and translate texts': 'Natural Language Processing', '*': 'Machine Learning' },
};
// The topic of each ProbeTip lab. Labs that are not listed show the name of their group.
const TOPIC = Object.fromEntries(Object.entries({
  'DC circuits': 'ohm kvl kcl divider bridge', 'Network theorems': 'superposition thevenin norton maxpower reciprocity stardelta millman', Transients: 'rc rl rlcstep parallelstep discharge', 'AC circuits and resonance': 'acseries resonance parallelres powerfactor', 'Three-phase systems': 'threephase twowattmeter', Transformers: 'transformer octest sctest trafoload noload', 'Two-port networks': 'zparams yparams yparallel hparams abcd',
  'Diodes and wave shaping': 'diode zener clipper clipper2 clamper doubler schottky leds', 'Rectifiers and power supplies': 'halfwave fullwave bridgerect filter zenerreg regulator reg7805 lm317 dualsupply ldo ldoic', 'Bipolar transistors': 'bjtout bjtin cbout cbin divbias switch powerswitch', 'Transistor amplifiers': 'ceamp cefreq follower twostage diffamp mirror ceres directamp trafoamp', 'Power amplifiers': 'classa classb classab', 'Field-effect transistors': 'jfetout mosfet jfetamp mosamp sourcefollower mosswitch', 'Unijunction transistor': 'ujt ujtosc',
  'Op-amp circuits': 'inverting noninverting adder subtractor integrator differentiator comparator schmitt precision slewrate opoffset gbw instamp intfreq difffreq cmrr logamp antilog squarer rmsdc', 'Active filters': 'lowpass highpass sallenkey bandpass uaf ladder towthomas gyrator fdnr leapfrog', 'Oscillators and timers': 'wien phaseshift astable timer555 mono555 bistable555',
  'Amplitude modulation': 'ammod amdemod ampll avc', 'Frequency modulation': 'fmmod fmslope fmpll emphasis fmult', 'Phase-locked loop': 'pll pllrange afc', 'Receivers': 'mixer superhet fmreceiver', 'Pulse modulation': 'pwm ppm', 'Digital modulation': 'ask bfsk bpsk dpsk qpsk', 'Line codes': 'manchester', Multiplexing: 'fdm tdm', Thyristors: 'scrvi scrlatch scrcomm scrcrowbar', 'Phase control': 'scrhalf scrrc scrujt scrsemi scrfull', 'Switching regulators': 'buck boost invert buckreg',
  'Gates and Boolean algebra': 'gates universal noruniversal demorgan', 'Combinational circuits': 'halfadder fulladder halfsub fullsub addsub multiplier parity graycode muxgates mux8 demux decoder decadder encoder sevenseg comparator4', 'Flip-flops': 'srlatch dff jkff tff masterslave jkconvert', 'Counters and registers': 'ripple synccounter decade mod6 shift johnson ring', 'A/D and D/A converters': 'r2r flashadc', 'Logic families': 'cmos ttl families', 'Sampling and reconstruction': 'samplehold aliasing antialias rebuild digsine', 'Switched capacitors': 'scres scfilter', 'FIR and IIR filters': 'movavg firdiff iir1', 'Fourier transform': 'dftbin', 'MOS transistors and inverters': 'nmosout pmostransfer invloads cmosdelay', 'CMOS gates': 'cmosnand2 cmosnand3 cmosnor2 cmosnor3 cmosandor cmosxor cmosxnor aoi21 oai21', 'Pass transistors and transmission gates': 'passgate cmosmux2 cmosmux4 tristate', 'CMOS adders': 'cmosha cmosfa mirroradder', 'Latches and memory cells': 'cmossr cmosdlatch cmosdff sram6t dram1t', 'Dynamic CMOS': 'prechargegate domino chargeshare', 'CMOS timing': 'ringosc bufferchain cmosschmitt', 'Analog CMOS': 'mosmirror mosdiffpair opamp2',
}).flatMap(([t, l]) => l.split(' ').map((i) => [i, t])));
async function tags(root) {
  fs.writeFileSync(path.resolve(root, '../src/data/labCounts.js'), `// Written by scripts/syllabus.js. Do not edit by hand.\nexport const LAB_COUNTS = ${JSON.stringify(counts(await known(root)))};\n`);
  const k = await known(root); check(k);
  if (Object.keys(TOPIC).some((i) => !k.probetip.labs.some((x) => x.id === i))) throw new Error('a topic names a lab that does not exist');
  for (const [t, { labs }] of Object.entries(k)) {
    const o = {};
    for (const x of labs) {
      const s = SUBJECT[t], sub = typeof s === 'string' ? s : s[x.group] || s['*'];
      if (!sub) throw new Error(`${t}: no subject for the group ${x.group}`);
      const r = []; for (const q of RGPV) { if (q.topics) continue; let n = 0; for (const [, , l] of q.items) { n++; if (l.some((z) => z[0] === t && z[1] === 'run' && z[2] === x.id)) { const h = r.find((z) => z[0] === q.code); if (h) h[1].push(n); else r.push([q.code, [n], slug(q.code)]); } } }
      o[x.id] = [`${sub}: ${(t === 'probetip' && TOPIC[x.id]) || x.group}`, r];
    }
    fs.writeFileSync(path.join(root, t, 'syllabus.js'), `// Subject and syllabus of each lab. Written by scripts/syllabus.js in the website, from scripts/syllabusData.js.
const T = ${JSON.stringify(o)};
const A = (h, href, t) => h('a', { href, target: '_blank', rel: 'noopener' }, t), S = 'https://zeroapi.in/rgpv-labs/';
/** "Electronic Devices: diodes. RGPV EC304 experiment 1" */
export const syllabusLine = (h, id) => { const x = T[id]; if (!x) return ''; return h('span', { class: 'syl' }, x[0] + '. ', ...x[1].flatMap(([c, n, s], i) => [i ? ', ' : 'RGPV ', A(h, S + '#' + s, \`\${c.replace('EC302 and ', '')} experiment \${n.join(', ')}\`)])); };
/** For the page with all labs */
export const teachLine = h => h('p', { class: 'teach' }, 'Teaching a class? ', h('a', { href: 'for-teachers/' }, 'Page for teachers')${t === 'casetrail' ? '' : ", ', and labs by syllabus: ', A(h, S, 'RGPV'), ', ', A(h, 'https://zeroapi.in/ioe-labs/', 'IOE Nepal')"}${t === 'leastcount' ? ", ', ', A(h, 'https://zeroapi.in/cbse-physics-labs/', 'CBSE')" : t === 'lastdrop' ? ", ', ', A(h, 'https://zeroapi.in/cbse-chemistry-labs/', 'CBSE')" : ''}, '.');
`);
    console.log(`${t}: ${Object.keys(o).length} labs, ${Object.values(o).filter((x) => x[1].length).length} in the RGPV list`);
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await tags(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public'));
