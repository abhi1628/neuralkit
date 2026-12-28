// src/lib/drive/core.js: the topics of the technical round. Fixed questions are read from text, the others are makers like those of the aptitude round.
import { THEORY1 } from '../../data/drive/core/theory1.js';
import { THEORY2 } from '../../data/drive/core/theory2.js';
import { THEORY3 } from '../../data/drive/core/theory3.js';
import { DS, AL, DB, SQ, OS } from '../../data/drive/core/make1.js';
import { CN, SE } from '../../data/drive/core/make2.js';
import { CLANG, JAVA, PYTHON, PSEUDO } from '../../data/drive/core/programs.js';
import { THEORY4 } from '../../data/drive/core/theory4.js';
import { DG, AN, SC, MP, VL } from '../../data/drive/core/make3.js';
import { BUGS } from '../../data/drive/core/bugs.js';

const two = (s) => { const i = s.indexOf(' | '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 3)]; };
const FIXED = {};
let list = null, x = null;
for (const line of `${THEORY1}\n${THEORY2}\n${THEORY3}\n${THEORY4}`.split('\n')) {
  if (line.startsWith('## ')) list = FIXED[line.slice(3)] = [];
  else if (line.startsWith('# ')) { const [, id, lv, lab] = /^# (\S+) (\d)(?: (\S+))?/.exec(line); x = { p: {}, w: [], s: [], lab, fixed: true }; const v = x; list.push([id, +lv, () => v]); }
  else if (line.startsWith('= ')) x.a = line.slice(2);
  else if (line.startsWith('- ')) x.w.push(two(line.slice(2)));
  else if (line.startsWith('e: ')) x.s.push(line.slice(3));
  else if (line.startsWith('s: ')) x.k = line.slice(3);
  else if (line.startsWith('n: ')) x.n = two(line.slice(3));
  else if (line.trim() && x) x.q = line;
}
/** A program with one wrong line: the options are its lines */
const bug = ([id, lv, lang, aim, code, bad, fix, why, call, right, wrong, n]) => [id, lv, () => {
  const L = code.split('\n'), use = L.map((t, i) => [t, i + 1]).filter(([t]) => t.trim() && !/^[\s})]*$/.test(t)), t = (i) => `Line ${i}`, show = call.replace(/;\s*printf\(.*\);$/, '').replace(/^printf\("[^"]*",\s*(.*)\);$/, '$1');
  return { p: {}, fixed: true, lang, code, q: `${aim} One line is wrong. Which one?`, a: t(bad), w: use.filter((u) => u[1] !== bad).map((u) => [t(u[1]), `This line is right. The fault is in line ${bad}.`]), order: use.map((u) => t(u[1])), lines: true, s: [why, `It shows with ${show}. Right: ${right}. This program: ${wrong}.`, `Repaired: ${fix.split('\n')[0].trim()}`], k: 'Try the smallest and the strangest input: empty, one element, zero, equal values.', n };
}];
const T = (id, name, part, q, lab) => ({ id, name, part, q, lab });
const EL = 'Electronics core', CS = 'Computer science core', PR = 'Reading programs';
export const CORE = [
  T('data-structures', 'Data structures', CS, [...FIXED['data-structures'], ...DS]),
  T('algorithms', 'Algorithms', CS, [...FIXED.algorithms, ...AL]),
  T('dbms', 'DBMS', CS, [...FIXED.dbms, ...DB]),
  T('sql', 'SQL', CS, [...FIXED.sql, ...SQ]),
  T('operating-systems', 'Operating systems', CS, [...FIXED['operating-systems'], ...OS]),
  T('computer-networks', 'Computer networks', CS, [...FIXED['computer-networks'], ...CN]),
  T('object-oriented-programming', 'Object-oriented programming', CS, FIXED.oop),
  T('software-engineering', 'Software engineering', CS, [...FIXED['software-engineering'], ...SE]),
  T('c-output', 'Output of C programs', PR, CLANG),
  T('java-output', 'Output of Java programs', PR, JAVA),
  T('python-output', 'Output of Python programs', PR, PYTHON),
  T('pseudocode', 'Pseudocode', PR, PSEUDO),
  T('find-the-bug', 'Find the bug', PR, BUGS.map(bug)),
];
/** For electronics students. A list of its own, because links of papers count the topics of CORE. */
export const ELEC = [
  T('digital-electronics', 'Digital electronics', EL, [...FIXED['digital-electronics'], ...DG]),
  T('analog-electronics', 'Analog electronics and circuits', EL, [...FIXED['analog-electronics'], ...AN]),
  T('signals-and-communication', 'Signals and communication', EL, [...FIXED['signals-and-communication'], ...SC]),
  T('microprocessors-and-embedded', 'Microprocessors and embedded systems', EL, [...FIXED['microprocessors-embedded'], ...MP]),
  T('vlsi-and-verilog', 'VLSI and Verilog', EL, [...FIXED['vlsi-verilog'], ...VL]),
];
/** Names of the labs that a question can open */
export const LABS = { lockstep: 'LockStep', bigoak: 'BigOak', patchcord: 'PatchCord', rowcall: 'RowCall', pullthread: 'PullThread', probetip: 'ProbeTip', regwire: 'RegWire', busstop: 'BusStop', sidelobe: 'SideLobe', tapehead: 'TapeHead' };
export const labLink = (l) => { if (!l) return null; const [id, h] = l.split('#'); return { name: LABS[id], to: `/${id}/${h ? `#${h}` : ''}`, exact: /^machine/.test(h || '') }; };
