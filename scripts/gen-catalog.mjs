// Writes src/data/catalog.js before every build: one tile for each lab, tutorial, article, roadmap and tool, sorted into subjects.
// A new article, series, roadmap or tool page appears on the homepage by itself.
import fs from 'fs';
import { SUBJECTS, LABS, PAGES, TOOLS } from '../src/data/subjects.js';
import { POST_INDEX } from '../src/data/postIndex.js';
import { LAB_TOOLS, LAB_CARDS } from '../src/data/labTools.js';
import { LAB_COUNTS } from '../src/data/labCounts.js';
import { TOOL_PAGES } from '../src/data/toolPages.js';
import { ERRORS } from '../src/data/errors/index.js';
import { CHALLENGE_CATEGORIES } from '../src/data/breakitChallenges.js';
const at = (p) => new URL(`../${p}`, import.meta.url);
const wide = (id) => ['programming', 'placement'].indexOf(id); // the first subject gives the tile its colour, so the special ones come first
const tagged = (words) => { const have = words.filter(Boolean).map((w) => w.toLowerCase()); return SUBJECTS.filter((s) => s.tags.some((t) => have.includes(t))).map((s) => s.id).sort((a, b) => wide(a) - wide(b)); };
const day = (d) => { const t = new Date(`${d} UTC`); return Number.isNaN(+t) ? undefined : t.toISOString().slice(0, 10); };
const tiles = [], add = (t) => tiles.push(JSON.parse(JSON.stringify(t)));

for (const [id, x] of Object.entries(LABS)) { const l = LAB_TOOLS.find((t) => t.id === id); add({ k: 'labs', id, u: `/${id}/`, t: l.name, a: l.subject, b: x.b, q: x.ask, n: l.count, s: x.s, bg: x.bg, ink: x.ink, d: x.since, x: x.x }); }
for (const l of LAB_TOOLS) if (!LABS[l.id]) throw new Error(`${l.id} is in labTools.js but has no entry in src/data/subjects.js`);

const slugs = (o, s = new Set()) => { if (o && typeof o === 'object') { if (typeof o.slug === 'string' && o.brokenCode) s.add(o.slug); Object.values(o).forEach((v) => slugs(v, s)); } return s; };
const num = { errors: new Set(ERRORS.map((e) => e.slug)).size, bugs: slugs(CHALLENGE_CATEGORIES).size };
for (const p of PAGES) add({ ...p, w: p.w.replace(/\{(\w+)\}/, (_, k) => num[k]) });
for (const id of Object.keys(LABS)) if (LAB_COUNTS[id].more) add({ k: 'practise', u: `/${id}/solve/`, t: `${LAB_TOOLS.find((t) => t.id === id).subject.split(',')[0]} calculators`, w: `${LAB_COUNTS[id].more} sums`, q: 'Your own numbers, every step shown', s: LABS[id].s.slice(0, 1) });

for (const f of fs.readdirSync(at('src/posts/')).filter((x) => x.endsWith('-series.js')).sort()) {
  const s = (await import(at(`src/posts/${f}`))).default;
  add({ k: 'read', u: `/tutorials/${s.slug}`, t: s.title.replace(/^Object-Oriented Programming in/, 'OOP in').split(':')[0], w: `${s.parts.length} parts`, q: s.description.split(/ — |(?<=\.) /)[0].replace(/[^.]$/, '$&.'), s: tagged([s.category, ...s.tags]) });
}
// The word on an article's tile is its rarest tag, so that ten Python articles don't all say "Python".
const seen = {}; for (const p of POST_INDEX) for (const t of p.tags || []) seen[t] = (seen[t] || 0) + 1;
const dull = /^(ai|openai|career|developer|india|productivity|backend|faang|maang|production|engineering|programming|interview.*|b\.tech|architecture|job search)$/i;
for (const p of POST_INDEX) {
  const s = tagged([p.category, ...(p.tags || [])]); if (!s.length) console.log(`· "${p.title}" has no subject. It appears under Everything. Add one of the tags of src/data/subjects.js to it.`);
  const w = (p.tags || []).filter((t) => t.length < 14 && !dull.test(t)).sort((a, b) => seen[a] - seen[b])[0] || p.category;
  add({ k: 'read', art: 1, u: `/learn/${p.slug}`, t: p.title, w, q: p.excerpt, s, d: day(p.date) });
}
for (const id of Object.keys(LABS)) { const n = fs.readdirSync(at(`public/${id}/learn/`)).filter((x) => x.endsWith('.html') && x !== 'index.html').length; add({ k: 'read', u: `/${id}/learn/`, t: LAB_CARDS.find((c) => c.id === id).learn, w: n ? `${n} chapters` : 'Tutorial', q: `The theory behind ${LAB_TOOLS.find((t) => t.id === id).name}`, s: LABS[id].s.slice(0, 1) }); }
for (const f of fs.readdirSync(at('src/data/roadmaps/')).filter((x) => x.endsWith('.js') && x !== 'index.js').sort()) {
  const r = Object.values(await import(at(`src/data/roadmaps/${f}`))).find((x) => x?.slug), has = r.title + r.slug;
  add({ k: 'read', u: `/roadmaps/${r.slug}`, t: r.title.replace(/ \d{4}$/, ''), w: 'Roadmap', q: r.description, s: [...(/data|ml|ai/i.test(r.slug) ? ['data'] : ['software']), ...(/python|sde/i.test(has) ? ['programming'] : []), 'placement'] });
}
for (const t of TOOL_PAGES) { const x = TOOLS[t.slug] || [t.name, t.name.split(' ')[0], t.description, []]; add({ k: 'tools', u: `/tools/${t.slug}`, t: x[0], w: x[1], q: x[2], s: x[3] }); }

// Long descriptions are cut after their first sentence.
for (const t of tiles) if (t.q?.length > 110) { const a = t.q.match(/^.{30,110}?[.?!](?= )/)?.[0]; t.q = a || `${t.q.slice(0, 104).replace(/[\s,;:]+\S*$/, '')}…`; }
const two = tiles.map((t) => t.u).filter((u, i, l) => l.indexOf(u) !== i); if (two.length) throw new Error(`two tiles for ${two}`);
// How many pages a subject has: its tiles, and the chapters and calculators of its lab.
const inside = (id) => tiles.filter((t) => t.u === `/${id}/learn/`).reduce((n, t) => n + (parseInt(t.w, 10) || 0), 0) + LAB_COUNTS[id].more;
const counts = Object.fromEntries(SUBJECTS.map((s) => [s.id, tiles.filter((t) => t.s.includes(s.id)).length + Object.keys(LABS).filter((id) => LABS[id].s[0] === s.id).reduce((n, id) => n + inside(id), 0)]));
fs.writeFileSync(at('src/data/catalog.js'), `// AUTO-GENERATED by scripts/gen-catalog.mjs. Do not edit by hand.\nexport const TILES = [\n${tiles.map((t) => JSON.stringify(t)).join(',\n')}\n];\nexport const IN_SUBJECT = ${JSON.stringify(counts)};\n`);
console.log(`✓ catalog: ${tiles.length} tiles, ${SUBJECTS.map((s) => `${s.id} ${tiles.filter((t) => t.s.includes(s.id)).length}`).join(', ')}`);
