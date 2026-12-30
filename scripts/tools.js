// scripts/tools.js: search and AdSense set-up for the sixteen lab tools (RegWire, BusStop, PatchCord, ProbeTip, CaseTrail, RowCall, PullThread, LockStep, TapeHead, BigOak, LossCurve, ParseTree, LeastCount, LastDrop, SideLobe, ChainStitch).
// They are plain folders in public/, so nothing else in the build touches them. prerender.js calls this after Vite has
// copied them to dist/. The copies in public/ stay clean, because the same files also run on github.io.
//
//  • Tool page  → social preview, structured data. NO ad script: Auto ads could land on top of buttons, and Google
//    doesn't allow ads on screens without content.
//  • Chapters   → AdSense script, ad units (same switches as src/components/AdSlot.jsx), full descriptions,
//    structured data, and a footer with About, Contact and Privacy.
//  • <tool>/learn/ → a new page that lists every chapter and lab, so that crawlers reach all of them by links.
import { VIDEOS } from '../src/data/labVideos.js';
import { SUBJECT_LABS } from '../src/data/subjectLabs.js';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { PROGRAM_PAGES } from '../src/data/programPages.js';
import { TEXT } from './programText.js';
import { publishSolvers, solverUrl } from './solvers.js';
import { LAB_COUNTS } from '../src/data/labCounts.js';
import { TEACHERS, FORM_JS } from './teacherPages.js';

const CLIENT = 'ca-pub-5748273843361979';
const TOOLS = [
  { id: 'regwire', name: 'RegWire', subject: 'Verilog and VHDL tutorial', data: 'programs.js', list: 'Verilog, SystemVerilog and VHDL: tutorial and programs', what: 'Verilog, SystemVerilog and VHDL programs', button: 'Lab' },
  { id: 'busstop', name: 'BusStop', subject: 'Computer organization, 8086, 8085 and 8051', data: 'programs.js', extra: 'lessons.js', list: 'Computer organization tutorial, 8086, 8085 and 8051 programs', what: 'assembly programs', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'patchcord', name: 'PatchCord', subject: 'Computer networks and cyber security tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Computer networks and cyber security: tutorial and labs', what: 'networking labs', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'probetip', name: 'ProbeTip', subject: 'Electronics tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Circuits, signals and control: tutorial and labs', what: 'circuit labs', extraName: 'Calculators with steps', hash: 'prac-' },
  { id: 'casetrail', name: 'CaseTrail', subject: 'Process mining tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Process mining: tutorial and exercises', what: 'process mining exercises', extraName: 'Algorithms by hand', hash: 'machine-' },
  { id: 'rowcall', name: 'RowCall', subject: 'SQL and DBMS tutorial', data: 'labs.js', extra: 'lessons.js', list: 'SQL and database systems: tutorial and exercises', what: 'SQL exercises', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'chainstitch', name: 'ChainStitch', subject: 'Blockchain tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Blockchain: tutorial, Solidity programs, consensus', what: 'blockchain examples and Solidity programs', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'sidelobe', name: 'SideLobe', subject: 'Antenna and microwave tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Antennas and microwaves: tutorial, practicals and calculators', what: 'antennas, experiments and exercises', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'lastdrop', name: 'LastDrop', subject: 'Chemistry tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Chemistry: tutorial, practicals and calculators', what: 'chemistry experiments and exercises', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'leastcount', name: 'LeastCount', subject: 'Physics tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Physics: tutorial, practicals and calculators', what: 'physics experiments and exercises', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'parsetree', name: 'ParseTree', subject: 'Compiler design tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Compiler design: tutorial, Lex and Yacc programs', what: 'compiler design programs', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'losscurve', name: 'LossCurve', subject: 'Machine learning tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Machine learning, deep learning and NLP: tutorial and Python programs', what: 'machine learning programs', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'bigoak', name: 'BigOak', subject: 'Data structures and algorithms tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Data structures and algorithms: tutorial and C programs', what: 'data structure programs', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'lockstep', name: 'LockStep', subject: 'Operating systems tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Operating systems: tutorial, C programs and shell scripts', what: 'operating system experiments', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'tapehead', name: 'TapeHead', subject: 'Theory of computation tutorial', data: 'labs.js', extra: 'lessons.js', list: 'Theory of computation: tutorial and solved examples', what: 'theory of computation experiments', extraName: 'Calculators with steps', hash: 'machine-' },
  { id: 'pullthread', name: 'PullThread', subject: 'Software engineering tutorial', data: 'labs.js', extra: 'lessons.js', cases: 'cases.js', list: 'Software engineering: tutorial, case studies and exercises', what: 'software engineering exercises', extraName: 'Calculators with steps', hash: 'machine-' },
];

const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const text = (html) => html.replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const person = { '@type': 'Person', name: 'Prof. Abhishek Singh', url: 'https://zeroapi.in/about' };

/** Whole sentences from the chapter's paragraphs, up to about 160 characters. */
function describe(article) {
  const s = [...article.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => text(m[1])).join(' ').match(/[^.!?]+(?:[.!?](?!\s|$)[^.!?]*)*[.!?]+(?=\s|$)/g) || [];
  let d = '';
  for (const x of s) { const n = `${d} ${x.trim()}`.trim(); if (n.length > 165) break; d = n; if (d.length > 110) break; }
  return d || text(article).slice(0, 155).replace(/\s+\S*$/, '…');
}

const social = (t, title, desc, url) => `<meta property="og:type" content="website">
<meta property="og:site_name" content="ZeroAPI">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="https://zeroapi.in/images/tools/${t.id}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`;

/** One main landmark, named menus, a skip link and the keyboard file, for every page that is only read. */
const access = (html) => html
  .replace('<header>', '<header><a class="skip" href="#main">Skip to the main part</a>')
  .replace('<nav class="top">', '<nav class="top" aria-label="Main">')
  .replace(/<article>/, '<article id="main" role="main">')
  .replace('</body>', '<script type="module" src="../a11y.js"></script>\n</body>');

/** The exported list whose entries have an id and a name. */
const rows = (m, f) => { const r = Object.values(m).find((v) => Array.isArray(v) && v[0]?.id && v[0]?.name); if (!r) throw new Error(`${f}: no list found`); return r; };

/* ───────── ads ───────── */
const on = process.env.VITE_ADS_ENABLED === '1';
const SLOT = { mid: on && process.env.VITE_AD_SLOT_IN_ARTICLE, end: on && process.env.VITE_AD_SLOT_END_OF_ARTICLE };
const unit = (slot) => (slot ? `<aside class="zx-ad" aria-label="Advertisement"><div>Advertisement</div><ins class="adsbygoogle" style="display:block" data-ad-client="${CLIENT}" data-ad-slot="${esc(slot)}" data-ad-format="auto" data-full-width-responsive="true"></ins></aside>` : '');
const HEAD = `<meta name="google-adsense-account" content="${CLIENT}">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}" crossorigin="anonymous"></script>
<style>.zx-ad{margin:44px 0;text-align:center;clear:both}.zx-ad>div{font-size:.72rem;opacity:.7;margin-bottom:6px}.zx-ad:has(ins[data-ad-status="unfilled"]){display:none}.sitefoot{border-top:1px solid var(--rule,#ccc);margin-top:36px;padding:18px 0 8px;display:flex;flex-wrap:wrap;gap:8px 20px;font-size:.9rem}.sitefoot a{color:inherit}@media print{.zx-ad,.sitefoot{display:none}}</style>`;
// Units are filled only on the real site: impressions on localhost or a Vercel preview count as invalid traffic.
const PUSH = `<script>if(/^(www\\.)?zeroapi\\.in$/.test(location.hostname))document.querySelectorAll('ins.adsbygoogle').forEach(function(){try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}});else document.querySelectorAll('.zx-ad').forEach(function(e){e.remove()})</script>`;
export const LAB_FULL = {}; // { lab: [[group, [[name, id, note]]]] }
export const LAB_ROWS = []; // every experiment, for the search box of the homepage
const FOOT = '<nav class="sitefoot" aria-label="Site"><a href="./">All chapters and labs</a><a href="/">ZeroAPI</a><a href="/learn">Articles</a><a href="/virtual-labs">All virtual labs</a><a href="/virtual-labs/how-they-are-checked">How the labs are checked</a><a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy">Privacy Policy</a></nav>';

/** One unit before a heading near the middle, but only after plain text: never beside an "Open it" button or a clickable diagram. */
function middle(article) {
  if (!SLOT.mid || text(article.replace(/<svg[\s\S]*?<\/svg>/g, '')).split(' ').length < 350) return article;
  const spots = [...article.matchAll(/(?:<\/p>|<\/ul>|<\/ol>|<\/table><\/div>)(?=<h2)/g)].map((m) => m.index + m[0].length).filter((i) => i > article.length * 0.25 && i < article.length * 0.8 && !/<\/details><\/div>$|class="runit"[^>]*>[^<]*<\/a>.{0,40}$/.test(article.slice(0, i)));
  if (!spots.length) return article;
  const i = spots.sort((a, b) => Math.abs(a - article.length / 2) - Math.abs(b - article.length / 2))[0];
  return article.slice(0, i) + unit(SLOT.mid) + article.slice(i);
}

const subjectLink = (t) => { const s = SUBJECT_LABS[t.id]; return `<a href="/virtual-labs/${s.slug}">${esc(s.name)}</a>`; };
function finish(html, t, { url, title, desc, article, jsonld, mid }) {
  if (['leastcount', 'lastdrop', 'sidelobe'].includes(t.id)) article = article.replace(/(?<![\w\"-]|[A-Za-z.]\/)([A-Za-zμθΦωφλεηΓβ])_([A-Za-z0-9]{1,3})(?!\w)/g, '$1<sub>$2</sub>');
  const body = (mid ? middle(article) : article).replace(/<\/article>\s*$/, `${unit(SLOT.end)}${article.includes('Free to use for learning and teaching') ? '' : '<p class="fineprint">Free to use for learning and teaching. © 2026 Abhishek Singh. All rights reserved.</p>'}${FOOT.replace('<a href="/">ZeroAPI</a>', `${subjectLink(t)}<a href="/">ZeroAPI</a>`)}</article>`);
  return access(html.replaceAll('https://zeroapi.in/lab-programs', 'https://zeroapi.in/virtual-labs')
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(desc)}">`)
    .replace(/<link rel="canonical"[^>]*>/, () => `<link rel="canonical" href="${url}">\n${social(t, title, desc, url)}\n${jsonld.map(ld).join('\n')}\n${HEAD}`)
    .replace(/<article>[\s\S]*<\/article>/, () => body)
    .replace('</body>', () => `${PUSH}\n</body>`));
}

/* ───────── pages with complete code ───────── */
const KEYWORDS = {
  regwire: /\b(module|endmodule|input|output|inout|wire|reg|integer|parameter|localparam|assign|always|initial|begin|end|if|else|case|casez|endcase|default|posedge|negedge|for|repeat|forever|generate|endgenerate|genvar|function|endfunction|task|endtask)\b/g,
  busstop: /(?<![\w@])(SETB|CLR|CPL|DJNZ|CJNE|SJMP|AJMP|LJMP|ACALL|LCALL|MOVC|MOVX|ADDC|SUBB|ANL|ORL|XRL|JNB|JBC|JB|RETI|SWAP|XCHD|XCH|\.MODEL|\.STACK|\.DATA|\.CODE|MOV|ADD|ADC|SUB|SBB|MUL|IMUL|DIV|IDIV|INC|DEC|NEG|CMP|AND|OR|XOR|NOT|TEST|SHL|SHR|SAL|SAR|ROL|ROR|RCL|RCR|PUSH|POP|CALL|RET|IRET|INT|LEA|XCHG|LOOP|JMP|J[A-Z]{1,3}|CBW|CWD|DAA|REP|MOVSB|CLD|PROC|ENDP|END|DB|DW|DD|DUP)\b/g,
  patchcord: /^( *)(interface|router|ip|no|vlan|switchport|access-list|network|hostname|enable|line|spanning-tree|encapsulation|ipv6|zone|class-map|policy-map|class|match|inspect|monitor|logging|aaa|radius|login|signature|event-action|username|crypto|transport)\b/g,
  rowcall: /\b(CONFLICT|DO|NOTHING|EXCLUDED|RETURNING|LATERAL|FILTER|WITHIN|LANGUAGE|RETURNS|ROLE|GRANT|REVOKE|POLICY|USING|ENABLE|SECURITY|MATERIALIZED|INDEX|EXECUTE|NEW|FOUND|ILIKE|INTERVAL|ROWS|PRECEDING|AND|DECLARE|REPLACE|FUNCTION|PROCEDURE|RETURN|IF|ELSIF|LOOP|WHILE|EXIT|CURSOR|OPEN|FETCH|CLOSE|EXCEPTION|INSTEAD|CONNECT|START|PRIOR|LEVEL|SELECT|DISTINCT|FROM|WHERE|GROUP|ORDER|BY|HAVING|LIMIT|OFFSET|JOIN|LEFT|FULL|CROSS|INNER|OUTER|ON|AS|AND|OR|NOT|IN|IS|NULL|LIKE|BETWEEN|EXISTS|CASE|WHEN|THEN|ELSE|END|UNION|ALL|INTERSECT|EXCEPT|WITH|RECURSIVE|OVER|PARTITION|ROWS|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|VIEW|TRIGGER|ALTER|ADD|COLUMN|RENAME|TO|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|SAVEPOINT|RELEASE|BEFORE|AFTER|OF|FOR|EACH|ROW|RAISE|ABORT|DESC|ASC|INTEGER|TEXT|DATE|VARCHAR|CHAR)\b/g,
};
KEYWORDS.lockstep = /\b(break|case|char|const|continue|default|do|double|else|enum|float|for|if|int|long|return|short|sizeof|static|struct|switch|typedef|unsigned|void|volatile|while|pid_t|size_t|ssize_t|FILE|DIR|sem_t|pthread_t|pthread_mutex_t)\b/g;
KEYWORDS.bigoak = KEYWORDS.lockstep;
KEYWORDS.chainstitch = /\b(contract|interface|library|abstract|is|function|constructor|receive|fallback|modifier|event|error|struct|enum|mapping|address|payable|uint\d*|int\d*|bool|string|bytes\d*|public|private|internal|external|view|pure|returns|return|if|else|for|while|require|revert|emit|new|delete|memory|storage|calldata|immutable|constant|unchecked|block by|kind|difficulty|reward|delay|block every|run|seed|slot|steal|again|change|mine again|PUSH|POP|DUP\d+|SWAP\d+|JUMPI?|SSTORE|SLOAD|MSTORE|RETURN|REVERT|CALLDATALOAD|KECCAK256)\b/g;
KEYWORDS.parsetree = /\b(int|float|char|void|if|else|while|do|for|switch|case|default|break|continue|return|goto|print|read|readf|printf|yytext|yyleng|yylval|yylex|yyparse)\b/g;
KEYWORDS.losscurve = /\b(and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with|yield|None|True|False)\b/g;
KEYWORDS.shell = /\b(if|then|else|elif|fi|for|in|do|done|while|case|esac|read|echo|break)\b/g;
KEYWORDS.vhdl = /\b(library|use|entity|architecture|is|of|begin|end|port|generic|map|in|out|inout|signal|variable|constant|type|subtype|array|record|process|if|then|else|elsif|case|when|others|for|while|loop|generate|function|procedure|return|package|body|component|downto|to|and|or|xor|nand|nor|xnor|not|mod|rem|wait|until|after|report|assert|severity|with|select|range|null|all|work)\b/g;
KEYWORDS.sv = new RegExp(KEYWORDS.regwire.source.replace('module|', 'module|logic|always_ff|always_comb|typedef|enum|struct|packed|interface|endinterface|modport|package|endpackage|import|int|unique|foreach|assert|property|disable|iff|automatic|return|inside|final|'), 'g');
const COMMENT = { vhdl: '--', sv: '//', lockstep: '//', bigoak: '//', losscurve: '#', parsetree: '//', chainstitch: '//', shell: '#', regwire: '//', busstop: ';', patchcord: '!', rowcall: '--' };
const code = (t, src) => `<pre>${src.replace(/\s+$/, '').split('\n').map((l) => { const i = l.indexOf(COMMENT[t]); const a = esc(i < 0 ? l : l.slice(0, i)).replace(KEYWORDS[t], (m, x, y) => (typeof y === 'string' ? `${x}<b>${y}</b>` : `<b>${m}</b>`)); return a + (i < 0 ? '' : `<i>${esc(l.slice(i))}</i>`); }).join('\n')}</pre>`;
const cell = (v) => (v === null ? 'NULL' : esc(v));
/** What a query gives, as it was calculated when the exercises were built. */
const result = (o) => (o?.cols ? `<div class="tw"><table><thead><tr>${o.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${o.rows.map((r) => `<tr>${r.map((v) => `<td>${cell(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${o.n > o.rows.length ? `<p>The first ${o.rows.length} of ${o.n} rows.</p>` : ''}` : '');
const PROTO = { O: 'an OSPF', R: 'a RIP', D: 'an EIGRP', S: 'a static' };
/** The lab's own checks in words. Checks without a simple wording are left out. */
const checks = (tests) => tests.map((x) => { let m; if (x.includes('||')) return x.split('||')[1].trim(); if ((m = /^(no)?ping (\S+) (\S+)$/.exec(x))) return `${m[2]} ${m[1] ? "can't" : 'can'} ping ${m[3]}`; if ((m = /^route (\S+) (\S+) ([ORDS])$/.exec(x))) return `${m[1]} has ${PROTO[m[3]]} route to ${m[2]}`; return null; }).filter(Boolean);

function programPage(t, page, pages, labs, extra) {
  const groups = [].concat(page.group), items = labs.filter((x) => groups.includes(x.group));
  if (!items.length) throw new Error(`${t.id}: no programs in "${page.group}"`);
  const [title, intro] = TEXT[page.slug].map((x) => x.replace('{n}', items.length));
  const part = (p, i) => {
    if (t.id === 'lockstep') { const k = p.sh ? 'shell' : t.id; return `<h2 id="${esc(p.id)}">${i + 1}. ${esc(p.name)}</h2><p><strong>Aim:</strong> ${esc(p.task)}</p><h3>${p.sh ? 'Script' : 'Program'}</h3>${code(k, p.code)}${p.input ? `<h3>Input</h3><pre>${esc(p.input.trim())}</pre>` : ''}<h3>Output</h3><pre>${esc(p.out)}</pre><p><strong>The idea:</strong> ${esc(p.hint)}</p>${p.any ? '<p>The order of some lines can differ. The scheduler decides it.</p>' : ''}<p><a class="runit" href="../#run-${esc(p.id)}">Try it yourself in LockStep</a></p>`; }
    if (['bigoak', 'losscurve', 'parsetree', 'chainstitch'].includes(t.id)) return `<h2 id="${esc(p.id)}">${i + 1}. ${esc(p.name)}</h2><p>${esc(p.note)}</p>${p.start ? `<h3>With the mistake</h3>${code(t.id, p.start)}<h3>Corrected</h3>` : ''}${code(t.id, p.code)}${p.input.trim() ? `<h3>${t.id === 'chainstitch' && /:/.test(p.input) ? 'Who calls what' : 'Input'}</h3><pre>${esc(p.input.trim())}</pre>` : ''}<h3>Output</h3><pre>${esc(p.out)}</pre>${p.hint ? `<p><strong>The idea:</strong> ${esc(p.hint)}</p>` : ''}<p><a class="runit" href="../#run-${esc(p.id)}">${p.start ? 'Look for it yourself' : 'See it step by step'} in ${t.name}</a></p>`;
    if (p.ant) return `<h2 id="${esc(p.id)}">${i + 1}. ${esc(p.name)}</h2><p>${esc(p.note)}</p><h3>Dimensions of this example</h3><div class="tw"><table class="g"><tbody>${p.set.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div><h3>Calculated values</h3><div class="tw"><table class="g"><tbody>${p.res.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>${p.parts.length > 1 ? `<h3>Lengths of the wires</h3><div class="tw"><table class="g"><thead><tr><th>Part</th><th>Length</th><th>In wavelengths</th></tr></thead><tbody>${p.parts.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}<p><a class="runit" href="../#ant-${esc(p.id)}">Change it and see the pattern in SideLobe</a></p>`;
    if (['leastcount', 'lastdrop', 'sidelobe'].includes(t.id)) return `<h2 id="${esc(p.id)}">${i + 1}. ${esc(p.name)}</h2><p><strong>Aim:</strong> ${esc(p.note)}</p><p><strong>Instruments:</strong> ${esc(p.ins.join('; '))}</p><p><strong>Formula:</strong> ${esc(p.formula)}</p>${p.given.length ? `<p><strong>Given:</strong> ${p.given.map(([a, b]) => `${esc(a)} = ${esc(b)}`).join('; ')}</p>` : ''}<h3>Procedure</h3><ol>${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol><h3>Sample observations</h3>${p.once.length ? `<p>${p.once.map(([a, b]) => `${esc(a)}: ${esc(b)}`).join('. ')}.</p>` : ''}<div class="tw"><table class="g"><thead><tr>${p.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${p.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><h3>Calculation</h3><ol>${p.calc.map((s) => `<li>${esc(s)}</li>`).join('')}</ol><p><strong>Result:</strong> ${esc(p.result)}</p><p><a class="runit" href="../#run-${esc(p.id)}">Take your own readings in ${t.name}</a></p><h3>Viva questions</h3>${p.viva.map(([a, b]) => `<p><strong>${esc(a)}</strong> ${esc(b)}</p>`).join('')}`;
    if (t.id === 'tapehead') return `<h2 id="${esc(p.id)}">${i + 1}. ${esc(p.name)}</h2><p><strong>Question:</strong> ${esc(p.task)}</p>${p.svg ? `<div class="pic">${p.svg}</div><h3>As text</h3>` : `<h3>${esc(p.kind)}</h3>`}<pre>${esc(p.code)}</pre>${p.out ? `<h3>${/->/.test(p.out) ? 'Input and output' : 'Test strings'}</h3><pre>${esc(p.out)}</pre>` : ''}<p><strong>The idea:</strong> ${esc(p.hint)}</p><p><a class="runit" href="../#run-${esc(p.id)}">Try it yourself in TapeHead</a></p>`;
    const asked = t.id === 'rowcall' && p.id.startsWith('iv-'), q = asked ? p.iv.follow : Array.isArray(p.viva[0]) ? p.viva : [p.viva];
    const body = t.id === 'rowcall' ? `${p.start ? `<p>The query with the mistake:</p>${code(t.id, p.start)}<p>Repaired:</p>` : ''}${code(t.id, p.answer)}${result(p.out)}${p.iv ? `${p.iv.ways.map((w) => `<p>Another way:</p>${code(t.id, w)}`).join('')}${p.iv.trap && !p.start ? `<h3>The usual mistake</h3>${code(t.id, p.iv.trap)}<p>${esc(p.iv.why)}</p>` : ''}` : ''}`
      : t.id === 'regwire' ? `${code(p.lang || t.id, p.design)}${p.testbench ? `<h3>Testbench</h3>${code(p.lang || t.id, p.testbench)}` : ''}`
      : t.id === 'busstop' ? `${code(t.id, p.code)}${p.ram ? `<p><strong>In RAM before the start:</strong> <code>${esc(p.ram)}</code></p>` : ''}${p.expect ? `<p><strong>Result:</strong> <code>${esc(p.expect)}</code></p>` : ''}`
        : `${p.blocks.map((b) => `<h3>${esc(b.d)}</h3>${code(t.id, b.lines.join('\n'))}`).join('')}${checks(p.tests).length ? `<p><strong>Check:</strong> ${esc([...new Set(checks(p.tests))].join('. '))}.</p>` : ''}`;
    return `<h2 id="${esc(p.id)}">${i + 1}. ${esc(p.name)}</h2><p>${esc(p.note)}</p><p><a href="../#run-${esc(p.id)}">Run it in ${t.name}</a></p>${body}${asked ? '<h3>What they ask next</h3>' : `<p><strong>Try:</strong> ${esc(p.try)}</p>`}${q.map(([a, b]) => `<p><strong>${esc(a)}</strong> ${esc(b)}</p>`).join('')}`;
  };
  const article = `<article><h1>${esc(title)}</h1><p>${esc(intro)}</p>${extra}<p><strong>On this page:</strong> ${items.map((p) => `<a href="#${esc(p.id)}">${esc(p.name)}</a>`).join(', ')}.</p>${items.map(part).join('')}<h2>More</h2><ul>${pages.filter((x) => x !== page).map((x) => `<li><a href="${x.slug}.html">${esc(x.label)}</a></li>`).join('')}<li><a href="../learn/">${esc(t.list)}</a></li></ul></article>`;
  return { title, desc: `${items.slice(0, 5).map((p) => p.name).join(', ')} and more. ${t.id === 'rowcall' ? 'Each with its query, the real result and a viva answer. Run it' : t.id === 'lockstep' ? 'Complete programs with their real output. Run them step by step' : items[0].ant ? 'Dimensions, gain, beamwidth and impedance, calculated by a solver. Change each antenna' : ['leastcount', 'lastdrop', 'sidelobe'].includes(t.id) ? 'Formula, procedure, sample readings, calculation and viva. Take your own readings' : t.id === 'bigoak' ? 'Complete C programs with their real output. See each one as a picture, step by step,' : t.id === 'chainstitch' ? 'Complete examples with their real result. Run and change each one' : t.id === 'parsetree' ? 'Complete programs with their real output. Run and change each one' : t.id === 'losscurve' ? 'Complete Python programs with their real output. Run and change each one' : t.id === 'tapehead' ? 'Drawings, the idea and test strings. Run each machine step by step' : 'Complete commented code, results and viva answers. Run each one'} free in the browser.`, article };
}

/** A finished project of PullThread with all its documents */
function casePage(cases, pg, pages, t) {
  const c = cases.find((x) => x.slug === pg.slug); if (!c) throw new Error(`${t.id}: no case study ${pg.slug}`);
  return { title: c.title, desc: c.desc, article: `<article><h1>${esc(c.title)}</h1><p>${esc(c.desc)}</p>${c.html}<h2>More</h2><ul>${pages.filter((x) => x !== pg).map((x) => `<li><a href="${x.slug}.html">${esc(cases.find((y) => y.slug === x.slug).title)}</a></li>`).join('')}<li><a href="../learn/">${esc(t.list)}</a></li></ul></article>` };
}

/** Every module that a lab needs at its start. With this list in the page the browser fetches all of them at once,
 *  and not one level after the other (app.js, then what it imports, then what those import). */
function preloads(dir, html) {
  const seen = new Set(), go = (file) => {
    if (seen.has(file)) return; seen.add(file);
    const src = fs.readFileSync(path.join(dir, file), 'utf-8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const m of src.matchAll(/(?:^|[;\s}])(?:import|export)\s*(?:[\w$*{][^'"`;()]*?\bfrom\s*)?['"](\.{1,2}\/[^'"]+\.m?js)['"]/g)) { const f = path.posix.join(path.posix.dirname(file), m[1]); if (fs.existsSync(path.join(dir, f))) go(f); }
  };
  const own = [...html.matchAll(/<script type="module" src="([^"]+)"/g)].map((m) => m[1]);
  own.forEach(go);
  return [...seen].map((f) => `<link rel="modulepreload" href="${f}">`).join('\n');
}

export async function publishTools(DIST, SITE) {
  const urls = [];
  for (const t of TOOLS) {
    const dir = path.join(DIST, t.id), base = `${SITE}/${t.id}/`, load = (f) => import(pathToFileURL(path.join(dir, f)).href);
    const { lessons, practicals } = await load('lessons.js');
    const labs = rows(await load(t.data), t.data);
    for (const x of labs) { const g = LAB_FULL[t.id] ||= [], k = x.group || 'Experiments'; let l = g.find((y) => y[0] === k); if (!l) g.push(l = [k, []]); l[1].push([x.name, x.id, x.note || '']); }
    // DSP, control and communication in ProbeTip are practicals too. The lab opens them with #run- as well.
    if (t.id === 'probetip') for (const x of practicals) { const k = x.unit === 'Digital' ? 'Karnaugh map' : x.unit; let l = LAB_FULL[t.id].find((y) => y[0] === k); if (!l) LAB_FULL[t.id].push(l = [k, []]); l[1].push([x.name, labs.some((y) => y.id === x.id) ? `prac-${x.id}` : x.id, x.note || '']); }
    for (const x of labs) LAB_ROWS.push([x.name, `/${t.id}/#run-${x.id}`, `${t.name}, experiment`, `${x.group || ''} ${x.note || ''}`.trim().slice(0, 160)]);
    const extra = t.extra ? rows(await load(t.extra), t.extra) : [];

    /* the tool itself */
    const file = path.join(dir, 'index.html'); let html = fs.readFileSync(file, 'utf-8');
    const name = text(html.match(/<title>([\s\S]*?)<\/title>/)[1]), desc = text(html.match(/<meta name="description" content="([^"]*)"/)[1]);
    if (name === t.name) throw new Error(`${t.id}: the title says only the name`);
    html = html.replace(/<meta property="og:[^>]*>\n?/g, '').replace(/<link rel="canonical"[^>]*>/, (m) => `${m}\n${social(t, name, desc, base)}
<meta name="google-adsense-account" content="${CLIENT}">
${ld({ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.name, url: base, description: desc, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: 'en', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, author: person, image: `${SITE}/images/tools/${t.id}.jpg` })}`);
    html = html.replace(/<link rel="stylesheet"[^>]*>/, (m) => `${m}\n${preloads(dir, html)}`);
    html = html.replaceAll('https://zeroapi.in/lab-programs', 'https://zeroapi.in/virtual-labs');
    fs.writeFileSync(file, html);
    urls.push({ loc: base, lastmod: null, priority: '0.8' });

    /* the chapters */
    const crumbs = (last) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['ZeroAPI', `${SITE}/`], [t.name, base], ['Tutorial', `${base}learn/`], ...last].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) });
    const list = []; let shell = '';
    for (const l of lessons) {
      const f = path.join(dir, 'learn', `${l.id}.html`), src = fs.readFileSync(f, 'utf-8'), article = src.match(/<article>[\s\S]*<\/article>/)[0], url = `${base}learn/${l.id}.html`, d = describe(article);
      shell ||= src; list.push([l, d]);
      fs.writeFileSync(f, finish(src, t, { url, title: `${l.title} | ${t.name}: ${t.subject}`, desc: d, article, mid: true, jsonld: [{ '@context': 'https://schema.org', '@type': 'TechArticle', headline: l.title, description: d, url, inLanguage: 'en', isAccessibleForFree: true, author: person, image: `${SITE}/images/tools/${t.id}.jpg`, isPartOf: { '@type': 'WebApplication', name: t.name, url: base } }, crumbs([[l.title, url]])] }));
      urls.push({ loc: url, lastmod: null, priority: '0.7' });
    }

    /* the pages with complete code */
    const pages = PROGRAM_PAGES.filter((x) => x.tool === t.id);
    const note = t.id === 'patchcord' ? '<p>The router and switch commands follow Cisco IOS. In Packet Tracer the interface names depend on the model, and a PC gets its address under Desktop, IP Configuration instead of the <code>ip</code> line shown here.</p>'
      : t.id === 'rowcall' ? '<p>Every answer on this page was run and checked. %DB%</p>' : '';
    const cases = t.cases ? (await load(t.cases)).cases : null;
    for (const pg of pages) {
      const { title, desc: d, article } = cases ? casePage(cases, pg, pages, t) : programPage(t, pg, pages, labs, note.replace('%DB%', labs.some((l) => l.pg && [].concat(pg.group).includes(l.group)) ? 'The database is PostgreSQL, and it runs inside your browser.' : 'The database is SQLite. PL/SQL and the special forms of Oracle are understood as well.')), url = `${base}${pg.dir}/${pg.slug}.html`;
      const toc = `<nav class="toc" aria-label="Pages"><h2>${t.id === 'patchcord' ? 'Configurations' : t.id === 'rowcall' ? 'Queries' : t.id === 'sidelobe' ? 'Examples and practicals' : ['leastcount', 'lastdrop'].includes(t.id) ? 'Practicals' : t.cases ? 'Case studies' : 'Programs'}</h2>${pages.map((x, i) => `<a href="${x.slug}.html"${x === pg ? ' aria-current="page"' : ''}>${t.id === 'regwire' ? '' : `<i>${i + 1}</i>`}<span>${esc(x.label.replace(/^[^:]*: /, '').replace(/^./, (c) => c.toUpperCase()))}</span></a>`).join('')}</nav>`;
      const html = finish(shell.replace(/<nav class="toc[\s\S]*?<\/nav>/, () => toc), t, { url, title: `${title} | ${t.name}`, desc: d, article, mid: true, jsonld: [{ '@context': 'https://schema.org', '@type': 'TechArticle', headline: title, description: d, url, inLanguage: 'en', isAccessibleForFree: true, author: person, image: `${SITE}/images/tools/${t.id}.jpg` }, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['ZeroAPI', `${SITE}/`], [t.name, base], [title, url]].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) }] }).replace('<a href="./">All chapters and labs</a>', '<a href="../learn/">All chapters and labs</a>');
      fs.mkdirSync(path.join(dir, pg.dir), { recursive: true });
      fs.writeFileSync(path.join(dir, pg.dir, `${pg.slug}.html`), html);
      urls.push({ loc: url, lastmod: null, priority: '0.8' });
    }

    /* one page per solver */
    urls.push(...await publishSolvers({ t, dir, base, site: SITE, load, list: extra, lessons, shell, finish, person }));

    /* the page for teachers */
    {
      const p = TEACHERS[t.id], url = `${base}for-teachers/`, extraN = extra.length, fill = (x) => x.replaceAll('{labs}', LAB_COUNTS[t.id].labs).replaceAll('{more}', extraN).replaceAll('{chapters}', lessons.length);
      const part = (h, body) => `<h2>${esc(h)}</h2>${body}`, ul = (l) => `<ul>${l.map((x) => `<li>${fill(x)}</li>`).join('')}</ul>`;
      const article = `<article><h1>${esc(p.h1)}</h1><p>${fill(p.intro)}</p><p><a class="runit" href="../#guide">Open ${t.name} and take the first steps</a></p>${VIDEOS[t.id] ? `<p>${VIDEOS[t.id].v.length} short <a href="../#videos">video tutorials</a> can open a class or prepare your students at home. The first one shows the whole lab in ${VIDEOS[t.id].v[0][3]} minutes.</p>` : ''}${part('What it does for a class', ul(p.gives))}${part('A first class in 20 minutes', `<ol>${p.lesson.map((x) => `<li>${fill(x)}</li>`).join('')}</ol>`)}${part('Your syllabus', `<p>${p.syllabus}</p>`)}${part(p.before[0], `<p>${p.before[1]}</p>`)}${part('What it can\'t do', ul(p.limits))}${part('Practical questions', p.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${fill(a)}</p>`).join(''))}${part('Used it in class? Tell me how it went', `<p>Say what worked and what is missing. It helps me decide what to build next.</p><form id="tf" class="tf" data-tool="${t.id}"><fieldset><legend>How useful was it?</legend>${[5, 4, 3, 2, 1].map((n) => `<label><input type="radio" name="rating" value="${n}" required> ${['', 'Not useful', 'A little', 'Fair', 'Good', 'Very good'][n]}</label>`).join('')}</fieldset><label>What you did, and what happened<textarea name="message" rows="4" maxlength="380" required></textarea></label><label>Your name (optional)<input name="name" maxlength="50" autocomplete="name"></label><label>College or school (optional)<input name="college" maxlength="60" autocomplete="organization"></label><label class="ck"><input type="checkbox" name="show"> You may show my name and college with these words</label><input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="runit" type="submit">Send</button><p id="tfs" role="status"></p></form><div id="said"></div>`)}</article>`;
      const css = '<style>.tf{display:grid;gap:12px;max-width:560px}.tf label{display:grid;gap:4px;font-weight:600}.tf fieldset{border:1px solid var(--rule);border-radius:6px;display:flex;flex-wrap:wrap;gap:4px 16px;padding:8px 14px 12px}.tf fieldset label,.tf .ck{display:flex;gap:7px;align-items:center;font-weight:400;min-height:32px}.tf input:not([type=radio],[type=checkbox]),.tf textarea{font:inherit;padding:8px 10px;border:1.5px solid var(--soft);border-radius:6px;width:100%;background:var(--paper);color:inherit}.tf button{justify-self:start;border:0;cursor:pointer;font:inherit;font-weight:600}.tf .hp{position:absolute;left:-9999px;width:1px!important}#said blockquote{margin:14px 0;padding:4px 16px;border-left:5px solid var(--rule)}</style>';
      fs.mkdirSync(path.join(dir, 'for-teachers'), { recursive: true });
      fs.writeFileSync(path.join(dir, 'for-teachers', 'form.js'), FORM_JS);
      fs.writeFileSync(path.join(dir, 'for-teachers', 'index.html'), finish(shell.replace(/<nav class="toc[\s\S]*?<\/nav>/, '').replace(/class="(read2?)"/, 'class="$1" style="display:block;max-width:860px"').replace(' aria-current="page"', '').replace('</head>', () => `${css}</head>`).replace('</body>', '<script type="module" src="form.js"></script></body>'), t, { url, title: `${p.title} | ${t.name}`, desc: fill(p.desc), article, mid: false, jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: p.title, description: fill(p.desc), url, inLanguage: 'en', audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' }, author: person }, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['ZeroAPI', `${SITE}/`], [t.name, base], ['For teachers', url]].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) }] }).replace('<a href="./">All chapters and labs</a>', '<a href="../learn/">All chapters and labs</a>'));
      urls.push({ loc: url, lastmod: null, priority: '0.9' });
    }

    /* the list of everything */
    const groups = [...new Set(labs.map((x) => x.group))], li = (href, n, d) => `<li><a href="${esc(href)}">${esc(n)}</a>${d ? `: ${esc(d)}` : ''}</li>`;
    const article = `<article><h1>${esc(t.list)}</h1><p>${esc(desc)}</p><p><a href="../">Open ${t.name}</a></p><h2>Chapters</h2><ol>${list.map(([l, d]) => li(`${l.id}.html`, l.title, d)).join('')}</ol>${cases ? `<h2>Case studies</h2><ul>${cases.map((c) => li(`../cases/${c.slug}.html`, c.title, c.desc)).join('')}</ul>` : ''}${groups.map((g) => `<h2>${esc(g)}</h2>${pages.filter((x) => [].concat(x.group).includes(g)).map((x) => `<p><a href="../${x.dir}/${x.slug}.html">All of these with complete ${t.id === 'patchcord' ? 'commands' : t.id === 'rowcall' ? 'queries' : 'code'} on one page</a></p>`).join('')}<ul>${labs.filter((x) => x.group === g).map((x) => li(`../#run-${x.id}`, x.name, x.note)).join('')}</ul>`).join('')}${extra.length ? `<h2>${t.extraName}</h2><ul>${extra.map((x) => li(`../solve/${solverUrl(t.id, x.id)}`, x.name, x.note)).join('')}</ul>` : ''}</article>`;
    const url = `${base}learn/`, d = `${lessons.length} chapters and ${LAB_COUNTS[t.id].labs} ${t.what}, each with a short explanation. Free, in the browser, with nothing to install.`;
    fs.writeFileSync(path.join(dir, 'learn', 'index.html'), finish(shell.replace(/(<nav class="toc[\s\S]*?) aria-current="page"/, '$1'), t, { url, title: `${t.list} | ${t.name}`, desc: d, article, mid: false, jsonld: [crumbs([])] }));
    urls.push({ loc: url, lastmod: null, priority: '0.8' });
    console.log(`✓ /${t.id}: ${lessons.length} chapters, ${labs.length} labs, ${extra.length} more, ${pages.length} code pages`);
  }
  console.log(`  ads on tool chapters: ${SLOT.mid || SLOT.end ? 'on' : 'off (VITE_ADS_ENABLED and the slot numbers are not set)'}`);
  return urls;
}
