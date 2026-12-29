// src/data/virtualLabs.js: the texts of /virtual-labs, for the page (src/pages/VirtualLabs.jsx) and its static version (scripts/prerender.js).
// The labs, their numbers and links come from labTools.js and subjects.js, so a new lab appears here by itself.
import { LABS } from './subjects.js';
import { SUBJECT_LABS } from './subjectLabs.js';
import { LAB_COUNTS } from './labCounts.js';
import { LAB_CARDS, LAB_TOOLS } from './labTools.js';

export const FIELDS = [['cs', 'Computer science'], ['electronics', 'Electronics'], ['physics', 'Physics and chemistry'], ['data', 'AI and data']];
const FIELD = { circuits: 'electronics', digital: 'electronics', processors: 'electronics', physics: 'physics', chemistry: 'physics', data: 'data' };
export const VLABS = Object.entries(LABS).map(([id, x]) => { const c = LAB_CARDS.find((l) => l.id === id), t = LAB_TOOLS.find((l) => l.id === id); return { ...c, short: x.b, subject: t.subject, about: t.desc, bg: x.bg, ink: x.ink, field: FIELD[x.s[0]] || 'cs' }; });
const fill = (id, t) => t.replaceAll('{labs}', LAB_COUNTS[id].labs + (LAB_COUNTS[id].puzzles || 0)).replaceAll('{more}', LAB_COUNTS[id].more), short = (t) => (t.length > 172 ? t.replace(/ [^.]*\.$/, '') : t);
/** The pages /virtual-labs/<subject>. A lab without a text in subjectLabs.js stops the build. */
export const SUBJECT_PAGES = VLABS.map((l) => { const p = SUBJECT_LABS[l.id]; if (!p) throw new Error(`${l.id} has no text in src/data/subjectLabs.js`); return { ...l, lab: l.name, name: p.name, slug: p.slug, title: p.title, desc: short(fill(l.id, p.desc)), lede: l.about, about: p.about.map((t) => fill(l.id, t)), start: p.start, not: p.not, faq: p.faq }; });
const N = VLABS.length;
export const TEXT = {
  title: 'Virtual Labs for Engineering Students: DBMS, Circuits, 8086, Networks, Compiler | ZeroAPI',
  description: `${N} free virtual labs with their experiments: DBMS, data structures, operating systems, networks, compiler design, circuits, Verilog, 8086, machine learning, physics. No login.`,
  h1: 'Virtual labs for engineering and science students',
  lede: `${N} free labs with their experiments. They run in your browser, without login, and offline after the first visit.`,
  sylLede: 'The practicals of your syllabus, each with the lab that covers it.',
  syl: [['/rgpv-labs/', 'RGPV, Bhopal', 'B.Tech'], ['/ioe-labs/', 'IOE, Nepal', 'Computer and electronics engineering'], ['/cbse-physics-labs/', 'CBSE physics', 'Classes 10, 11 and 12'], ['/cbse-chemistry-labs/', 'CBSE chemistry', 'Classes 10, 11 and 12'], ['/contact', 'Another university?', 'Ask me to match your syllabus']],
  college: 'Give your class a link. There is nothing to install on the lab computers, and students need no accounts. Each lab has a page for teachers with a first class of 20 minutes, the syllabus it covers and what it can’t do.',
  faq: [
    ['Are these virtual labs free?', 'Yes. All labs, experiments and calculators are free, without login and without a trial period.'],
    ['Do they work on a phone, and without internet?', 'They open in any current browser. A laptop is better for drawing and for code. After the first visit a lab also works offline.'],
    ['How are they different from a video or an animation?', 'You change the circuit, the query or the program yourself. The lab works out the result and says why it happened.'],
    ['Do they replace the real laboratory?', 'No. They prepare for it and help you to repeat it. Real instruments must be used in the laboratory.'],
  ],
  own: 'ZeroAPI is an independent project by Prof. Abhishek Singh, computer science faculty in Jabalpur. It is not part of the Virtual Labs project of the Ministry of Education, and not connected with the universities named here.',
};
