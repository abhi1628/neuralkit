// scripts/solvers.js: gives every solver inside BusStop, PatchCord, ProbeTip, CaseTrail, RowCall, PullThread, LockStep, TapeHead, BigOak, LossCurve, ParseTree, LeastCount, LastDrop, SideLobe and ChainStitch its own page, e.g. /patchcord/solve/crc-calculator.html
// The page runs the tool's own solver, and below it stands an example that the same solver calculated at build time.
// Texts: scripts/solverText.js. Called by scripts/tools.js.
import fs from 'fs';
import path from 'path';
import { SOLVERS } from './solverText.js';

const KIND = {
  busstop: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Computer Organization Calculators' },
  patchcord: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Computer Networks Calculators' },
  probetip: { math: 'practicals/all.js', ui: 'practicals/ui.js', fn: 'drawPractical', title: 'Signals, Control and Logic Calculators' },
  casetrail: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Process Mining Calculators' },
  rowcall: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'DBMS Calculators' },
  lockstep: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Operating System Calculators' },
  chainstitch: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Blockchain and Cryptography Calculators' },
  sidelobe: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Antenna and Microwave Calculators' },
  lastdrop: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Chemistry Calculators' },
  leastcount: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Physics Calculators' },
  parsetree: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Compiler Design Calculators' },
  losscurve: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Machine Learning, Deep Learning and NLP Calculators' },
  bigoak: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Data Structures and Algorithms Calculators' },
  tapehead: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Theory of Computation Calculators' },
  pullthread: { math: 'machines/math.js', ui: 'machines/ui.js', fn: 'drawMachine', title: 'Software Engineering Calculators' },
};
const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const solverUrl = (tool, id) => `${SOLVERS[tool][id][0]}.html`;

/** Runs a solver outside its app: the element helper, the message line and the start. */
const pageJs = (k) => `// Runs one solver on its own page. Written by scripts/solvers.js.
import { ${k.fn} } from '../${k.ui}';
const h = (t, p = {}, ...k) => { const e = document.createElement(t); for (const i in p) { if (p[i] == null) continue; i === 'class' ? e.className = p[i] : i.startsWith('on') ? e[i] = p[i] : e.setAttribute(i, p[i]); } e.append(...k.flat(3).filter(q => q != null && q !== false)); return e; };
let timer; const line = h('div', { id: 'toast', role: 'status' }); document.body.append(line);
const toast = s => { line.textContent = s; line.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => line.classList.remove('on'), Math.min(7000, 2200 + s.length * 25)); };
const box = document.getElementById('solver');
${k.fn}(JSON.parse(document.getElementById('solver-data').textContent), box, h, toast);
const title = box.querySelector('h1'); title?.nextElementSibling?.remove(); title?.remove(); // the page has its own
`;
const CSS = '<style>#solver{padding:4px 0 0;max-width:none;margin:0;min-height:260px;overflow-x:auto}.worked{overflow-x:auto}article p,article li{overflow-wrap:anywhere}#solver label,#solver input,#solver textarea{max-width:100%}</style>';

function page(t, m, M, list, lessons, hash) {
  const [, title, how, faq] = SOLVERS[t.id][m.id], r = M[m.f](Object.fromEntries(m.in.map(([k, , v]) => [k, v])));
  const flat = (c) => esc(c).replace(/\n/g, '<br>');
  const shown = ([, name, v, opt]) => `${esc(name)}: <strong>${esc(Array.isArray(opt) ? [].concat(opt.find((o) => [].concat(o)[0] === v) ?? v).at(-1) : String(v || 'none').replace(/\n/g, '; '))}</strong>`;
  const rows = r.rows.slice(0, 40), says = r.rows.map((q) => q.say).filter(Boolean), steps = [...new Set(says)].slice(0, 12);
  const chapter = lessons.find((l) => l.html.includes(`#${hash}${m.id}"`));
  const same = list.filter((x) => x !== m && x.unit === m.unit), related = same.length ? same : list.filter((x) => x !== m).slice(0, 6);
  const article = `<article><h1>${esc(title)}</h1><p>${esc(m.note)} Change the numbers, go step by step, or fill in the table yourself and have it checked.</p>${CSS}<div id="solver" class="mc"><noscript>The calculator needs JavaScript. A worked example follows below.</noscript></div><script type="application/json" id="solver-data">${JSON.stringify(m).replace(/</g, '\\u003c')}</script><script type="module" src="solve.js"></script>
<h2>How it works</h2>${how.map((x) => `<p>${esc(x)}</p>`).join('')}
<h2>Worked example</h2><p>${m.in.map(shown).join(', ')}.</p>${r.start ? `<p>Start: ${r.start.map(flat).join(', ')}</p>` : ''}<div class="tw worked"><table><thead><tr>${r.cols.map((c) => `<th>${flat(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((q) => `<tr>${q.c.map((c) => `<td>${flat(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${r.rows.length > rows.length ? `<p>These are the first ${rows.length} of ${r.rows.length} rows.</p>` : ''}${r.result ? `<p><strong>${esc(r.result)}</strong></p>` : ''}
${steps.length > 1 ? `<h2>Why each step is done</h2><ol>${steps.map((x) => `<li>${flat(x)}</li>`).join('')}</ol>` : ''}
<h2>Viva questions</h2>${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<h2>Related</h2><ul>${chapter ? `<li><a href="../learn/${chapter.id}.html">Chapter: ${esc(chapter.title)}</a></li>` : ''}${related.map((x) => `<li><a href="${solverUrl(t.id, x.id)}">${esc(SOLVERS[t.id][x.id][1])}</a></li>`).join('')}<li><a href="./">All ${list.length} ${t.name} calculators</a></li></ul></article>`;
  let desc = `${title}. `; for (const s of how[0].match(/.*?[.!?](?=\s|$)/g) || []) { if ((desc + s).length > 165) break; desc += `${s.trim()} `; }
  if (desc.length < 90) desc += 'Free, in the browser, with every step explained.';
  return { title, desc: desc.trim(), article };
}

/** @returns the addresses of the new pages */
export async function publishSolvers({ t, dir, base, site, load, list, lessons, shell, finish, person }) {
  const k = KIND[t.id]; if (!k) return [];
  const urls = [], out = path.join(dir, 'solve'), M = await load(k.math); fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'solve.js'), pageJs(k));
  const toc = (cur) => `<nav class="toc" aria-label="Calculators"><h2>Calculators</h2>${list.map((x, i) => `<a href="${solverUrl(t.id, x.id)}"${x === cur ? ' aria-current="page"' : ''}>${t.id === 'probetip' ? '' : `<i>${i + 1}</i>`}<span>${esc(x.name)}</span></a>`).join('')}</nav>`;
  const put = (name, cur, { title, desc, article }, jsonld = []) => {
    const url = `${base}solve/${name}`, full = `${title} | ${t.name}`;
    const crumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['ZeroAPI', `${site}/`], [t.name, base], ['Calculators', `${base}solve/`], ...(cur ? [[title, url]] : [])].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) };
    fs.writeFileSync(path.join(out, name || 'index.html'), finish(shell.replace(/<nav class="toc[\s\S]*?<\/nav>/, () => toc(cur)), t, { url, title: full, desc, article, mid: true, jsonld: [...jsonld, crumb] }).replace('<a href="./">All chapters and labs</a>', '<a href="../learn/">All chapters and labs</a>'));
    urls.push({ loc: url, lastmod: null, priority: '0.8' });
  };
  for (const m of list) {
    if (!SOLVERS[t.id][m.id]) throw new Error(`${t.id}: no text for the solver "${m.id}"`);
    const p = page(t, m, M, list, lessons, t.hash);
    put(solverUrl(t.id, m.id), m, p, [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: p.title, description: p.desc, url: `${base}solve/${solverUrl(t.id, m.id)}`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', inLanguage: 'en', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, author: person }]);
  }
  const title = `${list.length} ${k.title} with Steps`;
  put('', null, { title, desc: `Free online calculators that show every step: ${list.slice(0, 5).map((x) => x.name).join(', ')} and more. Or fill in the steps yourself and have them checked.`, article: `<article><h1>${title}</h1><p>Each one shows every step with the reason. You can also fill in the table yourself, as in an exam, and have it checked.</p>${[...new Set(list.map((x) => x.unit))].map((u) => `<h2>${esc(u)}</h2><ul>${list.filter((x) => x.unit === u).map((x) => `<li><a href="${solverUrl(t.id, x.id)}">${esc(SOLVERS[t.id][x.id][1])}</a>: ${esc(x.note)}</li>`).join('')}</ul>`).join('')}</article>` });
  return urls;
}
