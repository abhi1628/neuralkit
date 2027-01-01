// scripts/prerender.js — runs after the Vite builds (see "build" in package.json).
//
// What it does
//  • Writes every /learn article as a real HTML page with its FULL text, inside the site's own
//    built index.html — so each page keeps the AdSense code, fonts, favicon, social image and
//    analytics, and search engines / the AdSense reviewer can read the article without JavaScript.
//  • Writes every /breakit challenge (setup, broken code, hints, fix, explanation) and the /breakit list.
//  • Writes /learn (article list), /about, /privacy, /contact.
//  • Writes the homepage, every /tools/<slug> page, /roadmaps + each roadmap, /playground, and every
//    tutorial series and chapter (/tutorials/<series>/<part>) with FULL text.
//  • Keeps an untouched copy of the app shell as app.html: vercel.json sends app-only routes there.
//  • Writes 404.html and rebuilds sitemap.xml: /learn URLs come from the real posts (correct
//    addresses + lastmod dates), /breakit URLs come from the real challenge data; every other URL
//    in public/sitemap.xml (roadmaps, tutorials) is kept as it is.
//
// Content comes from dist-ssr/prerender-data.js, which Vite compiles from src/prerender-data.js,
// so this script always sees exactly the BLOG_POSTS the site uses. No hand-typed copy to drift.
//
// When the app loads, React replaces this static markup with the normal interactive page.

import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { LAB_TOOLS, LAB_CARDS } from '../src/data/labTools.js';
import { publishSyllabus } from './syllabus.js';
import { publishTools, LAB_ROWS, LAB_FULL } from './tools.js';
import { PROGRAM_PAGES } from '../src/data/programPages.js';
import { GROUPS, SITE_LINKS, allLinks } from '../src/data/siteGroups.js';
import { SUBJECTS } from '../src/data/subjects.js';
import { TILES } from '../src/data/catalog.js';
import * as DOOMSDAY from '../src/data/doomsdayTracker.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://zeroapi.in';
const AUTHOR = 'Prof. Abhishek Singh';
const OG_IMAGE = `${SITE}/og-image.png`;

/* ───────── load the real content ───────── */
const dataFile = path.join(ROOT, 'dist-ssr', 'prerender-data.js');
if (!fs.existsSync(dataFile)) {
  console.error('❌ dist-ssr/prerender-data.js not found. Run `npm run build` (it builds it first).');
  process.exit(1);
}
const { VIDEOS } = await import('../src/data/labVideos.js');
const { CHECKS, CHECK_PAGE, BLOG_POSTS, PRIVACY, ABOUT, BREAKIT, TOOL_PAGES, TUTORIAL_SERIES, ROADMAPS, LAB_LANGUAGES, ERRORS, ERROR_LANGS, ERROR_RUNS, ERROR_TABLES, checkedWith, errorTitle, errorMeaning, errorReasons, DRIVE_TOPICS, DRIVE_CORE, DRIVE_ELEC, VLAB_TEXT, VLABS, SUBJECT_PAGES, DRIVE_MAKERS, makeQuestion, TOPIC_TEXT, CODING_TEXT, DRIVE_PROBLEMS, driveSolution, DRIVE_ANSWERS, driveShow, driveResult } = await import(pathToFileURL(dataFile).href);
if (!Array.isArray(BLOG_POSTS) || BLOG_POSTS.length === 0) {
  console.error('❌ BLOG_POSTS is empty — refusing to publish a site with no articles.');
  process.exit(1);
}

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');
if (!template.includes('<div id="root"></div>')) {
  console.error('❌ dist/index.html has no empty <div id="root"></div> to fill.');
  process.exit(1);
}

/* ───────── helpers ───────── */
const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const isoDate = (d) => { // the date as written ("Oct 20, 2026" → 2026-10-20), without a timezone shift
  const t = new Date(d); if (Number.isNaN(t.getTime())) return null;
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
};
const clip = (s, n = 160) => { const t = String(s ?? '').replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…` : t; };
const safeHref = (h) => (/^(https?:\/\/|\/|#|mailto:)/i.test(String(h || '')) ? String(h) : '#');

/** Set (or add) one <meta> tag in the head. */
function setMeta(html, attr, key, value) {
  const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
  const re = new RegExp(`<meta\\s+${attr}="${reEsc(key)}"\\s+content="[^"]*"\\s*/?>`);
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

/** Build one page from the site's own index.html. */
function page({ urlPath, title, description, type = 'website', body, jsonLd, noindex = false, extraHead = '' }) {
  const url = `${SITE}${urlPath}`;
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = setMeta(html, 'name', 'description', description);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  if (!/rel="canonical"/.test(html)) html = html.replace('</head>', `    <link rel="canonical" href="${url}" />\n  </head>`);
  html = setMeta(html, 'property', 'og:type', type);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:image', OG_IMAGE);
  html = setMeta(html, 'name', 'twitter:url', url);
  html = setMeta(html, 'name', 'twitter:title', title);
  html = setMeta(html, 'name', 'twitter:description', description);
  if (noindex) html = setMeta(html, 'name', 'robots', 'noindex, follow');
  const ld = jsonLd ? `    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>\n` : '';
  html = html.replace('</head>', `${ld}    <style>${STATIC_CSS}</style>\n${extraHead}  </head>`);
  return html.replace('<div id="root"></div>', `<div id="root">${body}${FOOTER}</div>`);
}

// Same links as the menu and the footer of the app (src/data/siteGroups.js), so crawlers reach every group from every page.
const groupLinks = (g) => g.cols.flatMap((c) => c.links).map((l) => `<a href="${esc(l.href || l.to)}">${esc(l.label)}</a>`).join(' · ');
const FOOTER = `<footer class="pr pr-foot"><nav>${GROUPS.map((g) => `<p><strong>${esc(g.name)}:</strong> ${groupLinks(g)}</p>`).join('')}<p><a href="/">Home</a> · ${SITE_LINKS.map((l) => `<a href="${l.to}">${l.label}</a>`).join(' · ')}</p></nav><p class="meta">© ${new Date().getFullYear()} ZeroAPI · Built by Prof. Abhishek Singh, Jabalpur, India · Operated by CodeWorksPress (UDYAM-MP-24-0112722)</p></footer>`;

/* ───────── reader feedback, written into the static pages ─────────
   Rules (thresholds, masking, ordering) live in src/lib/feedback.js. Reviews come from Supabase at build time
   when SUPABASE_URL / SUPABASE_SECRET_KEY are set (Vercel builds); otherwise pages are built without them.
   Page feedback needs the columns from api/feedback-migration.sql; article comments come from blog_comments. */
const FB = await import(pathToFileURL(path.join(ROOT, 'src', 'lib', 'feedback.js')).href);
const REVIEWS = new Map(); // path → { count, average, reviews: [{ name, rating?, message, created_at }], kind }
async function sbRows(table, query) {
  const { SUPABASE_URL: url, SUPABASE_SECRET_KEY: key } = process.env;
  if (!url || !key) return null;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetch(`${url}/rest/v1/${table}?${query}`, { headers: { apikey: key, Authorization: `Bearer ${key}` }, signal: ctrl.signal });
    return r.ok ? await r.json() : null;
  } catch { return null; } finally { clearTimeout(t); }
}
{
  const strip = (v) => String(v || '').replace(/<[^>]*>/g, '').trim().slice(0, 500);
  const fb = await sbRows('feedback', 'select=name,rating,message,created_at,page&page=not.is.null&approved=eq.true&order=created_at.desc&limit=5000');
  if (Array.isArray(fb)) {
    const by = new Map();
    for (const x of fb) { const k = FB.pageKey(x.page); if (!by.has(k)) by.set(k, []); by.get(k).push(x); }
    for (const [k, list] of by) {
      const rated = list.filter((x) => FB.clampStars(x.rating));
      const { count, average } = FB.summarize(rated);
      const reviews = FB.orderReviews(rated).filter((x) => strip(x.message)).map((x) => ({ name: FB.maskName(x.name), rating: FB.clampStars(x.rating), message: strip(x.message), created_at: x.created_at }));
      REVIEWS.set(k, { count, average, reviews, kind: 'ratings' });
    }
  }
  const cm = await sbRows('blog_comments', 'select=post_slug,name,message,created_at&order=created_at.desc&limit=5000');
  if (Array.isArray(cm)) {
    const by = new Map();
    for (const x of cm) { if (!x.post_slug || !strip(x.message)) continue; const k = `/learn/${x.post_slug}`; if (!by.has(k)) by.set(k, []); by.get(k).push({ name: FB.maskName(x.name), message: strip(x.message), created_at: x.created_at }); }
    for (const [k, reviews] of by) if (!REVIEWS.has(k)) REVIEWS.set(k, { count: 0, average: 0, reviews, kind: 'comments' });
  }
  console.log(Array.isArray(fb) || Array.isArray(cm) ? `✓ reader feedback: ${REVIEWS.size} pages` : '· reader feedback: not available at build time (pages built without it)');
}

/** "What readers say" block for a page, or '' when it has too few written reviews. */
function readerFeedbackHtml(urlPath) {
  const d = REVIEWS.get(FB.pageKey(urlPath));
  if (!d || d.reviews.length < FB.MIN_REVIEWS_TO_SHOW) return '';
  const date = (iso) => { const t = new Date(iso); return Number.isNaN(t.getTime()) ? '' : t.toISOString().slice(0, 10); };
  const head = d.kind === 'ratings' && d.count >= FB.MIN_REVIEWS_TO_SHOW ? `<p class="meta">★ ${d.average.toFixed(1)} from ${d.count} ratings</p>` : '';
  return `<section class="reader-feedback"><h2>${d.kind === 'comments' ? 'Reader comments' : 'What readers say'}</h2>${head}${d.reviews.slice(0, FB.MAX_REVIEWS_SHOWN).map((r) => `<blockquote><p>${esc(r.message)}</p><footer>${r.rating ? `${'★'.repeat(r.rating)} · ` : ''}${esc(r.name)}${date(r.created_at) ? ` · ${date(r.created_at)}` : ''}</footer></blockquote>`).join('')}</section>`;
}

/** AggregateRating for a tool page's structured data, or null below the threshold. */
function toolRating(urlPath) {
  const d = REVIEWS.get(FB.pageKey(urlPath));
  if (!d || d.kind !== 'ratings' || d.count < FB.MIN_RATINGS_FOR_STARS) return null;
  return { '@type': 'AggregateRating', ratingValue: d.average, ratingCount: d.count, bestRating: 5, worstRating: 1 };
}

function write(urlPath, html) {
  // reader feedback goes at the end of the page's main content (before the site footer)
  const fbHtml = readerFeedbackHtml(urlPath);
  if (fbHtml) { const i = html.lastIndexOf('</main>'); if (i !== -1) html = html.slice(0, i) + fbHtml + html.slice(i); }
  const file = urlPath === '/404' ? path.join(DIST, '404.html') : path.join(DIST, ...urlPath.split('/').filter(Boolean), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

// Readable styling for the static HTML (what crawlers and no-JS readers see, and the split second
// before React takes over). Same palette as the site.
const STATIC_CSS = [
  '.pr .reader-feedback blockquote{margin:12px 0;padding:10px 14px;border-left:3px solid #2459b8;background:#f2f5fb}.pr .reader-feedback footer{font-size:.8rem;color:#5b667c;margin-top:4px}',
  '.pr{max-width:760px;margin:0 auto;padding:96px 24px 80px;font-family:"IBM Plex Sans",system-ui,sans-serif;color:#1c2638;line-height:1.7}',
  '.pr a{color:#2459b8}.pr h1{font-size:clamp(1.8rem,4vw,2.5rem);line-height:1.15;letter-spacing:-.02em;margin:8px 0 14px}',
  '.pr h2{font-size:1.35rem;line-height:1.3;margin:40px 0 12px}.pr h3{font-size:1.05rem;margin:20px 0 6px}',
  '.pr .meta{font-size:.85rem;color:#5b667c}.pr .lede{font-size:1.1rem;color:#455168}',
  '.pr pre{background:#1e293b;color:#e8edf6;padding:16px;border-radius:8px;overflow-x:auto;font-size:.85rem;line-height:1.6}',
  '.pr table{border-collapse:collapse;width:100%;font-size:.9rem}.pr th,.pr td{border:1px solid #d9dfe9;padding:8px 10px;text-align:left;vertical-align:top}',
  '.pr aside,.pr .box{border:1px solid #d9dfe9;border-radius:8px;padding:14px 16px;margin:20px 0;background:#fff}',
  '.pr .list a{display:block;font-weight:600}.pr .list li{margin-bottom:18px}',
  '.pr-foot{padding-top:0;padding-bottom:40px;border-top:1px solid #d9dfe9;font-size:.9rem}',
  '[data-theme="dark"] .pr{color:#e8edf6}[data-theme="dark"] .pr .lede{color:#c3ccdb}',
].join('');

/* ───────── article blocks → HTML (mirrors renderContent in Blog.jsx) ───────── */
function block(b) {
  if (!b || typeof b !== 'object') return '';
  const items = Array.isArray(b.items) ? b.items : [];
  switch (b.type) {
    case 'intro': return `<p class="lede">${esc(b.text)}</p>`;
    case 'h2': return `<h2>${esc(b.text)}</h2>`;
    case 'p': return `<p>${esc(b.text)}</p>`;
    case 'callout': return `<aside><p>${esc(b.text)}</p></aside>`;
    case 'code-block':
      return `<figure>${b.label ? `<figcaption><strong>${esc(b.label)}</strong></figcaption>` : ''}<pre><code>${esc(b.code)}</code></pre></figure>`;
    case 'code-compare':
      return `<figure>${b.label ? `<figcaption><strong>${esc(b.label)}</strong></figcaption>` : ''}`
        + `<p><strong>Before — ${esc(b.before?.version)}</strong></p><pre><code>${esc(b.before?.code)}</code></pre>`
        + `<p><strong>After — ${esc(b.after?.version)}</strong></p><pre><code>${esc(b.after?.code)}</code></pre></figure>`;
    case 'versions-table':
      return `<table><thead><tr>${(b.headers || ['Version', 'Released', 'Status', 'Key highlights']).map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${
        (b.rows || []).map((r) => `<tr><td>${esc(r.version)}</td><td>${esc(r.released)}</td><td>${esc(r.status)}</td><td>${esc(r.highlight)}</td></tr>`).join('')
      }</tbody></table>`;
    case 'version-guide':
      return items.map((it) => `<h3>${esc(it.version)}</h3><ul>${(it.points || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`).join('');
    case 'do-dont':
      return `<table><thead><tr><th>Do</th><th>Don’t</th></tr></thead><tbody>${items.map((it) => `<tr><td>${esc(it.do)}</td><td>${esc(it.dont)}</td></tr>`).join('')}</tbody></table>`;
    case 'steps':
      return `<ol>${items.map((s) => `<li><strong>${esc(s.title)}</strong> — ${esc(s.text)}</li>`).join('')}</ol>`;
    case 'sections-list':
      return `<dl>${items.map((it) => `<dt><strong>${esc(it.title)}</strong></dt><dd>${esc(it.desc)}</dd>`).join('')}</dl>`;
    case 'example-box':
      return `<div class="box"><p><strong>Weak:</strong> ${esc(b.bad)}</p><p><strong>Strong:</strong> ${esc(b.good)}</p></div>`;
    case 'mistakes':
      return `<ul>${items.map((it) => `<li><strong>${esc(it.title)}</strong> — ${esc(it.text)}</li>`).join('')}</ul>`;
    case 'checklist':
      return `<ul>${items.map((it) => `<li>${esc(String(it).replace(/^\s*[☐☑✅✔]\uFE0F?\s*/u, ''))}</li>`).join('')}</ul>`;
    case 'h3': return `<h3>${esc(b.text)}</h3>`;
    case 'code':
      return `<pre><code>${esc(b.code)}</code></pre>`;
    case 'table':
      return `<table>${Array.isArray(b.headers) ? `<thead><tr>${b.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${
        (b.rows || []).map((r) => `<tr>${(Array.isArray(r) ? r : Object.values(r || {})).map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')
      }</tbody></table>`;
    case 'image':
      return /^\/[\w/.-]+$/.test(String(b.src || ''))
        ? `<figure><img src="${esc(b.src)}" alt="${esc(b.alt)}" loading="lazy" style="max-width:100%;height:auto">${b.caption ? `<figcaption class="meta">${esc(b.caption)}</figcaption>` : ''}</figure>`
        : '';
    case 'quiz':
    case 'programs':
      return b.text ? `<h2>${esc(b.text)}</h2>` : '';
    case 'box-office-tracker': {
      // Static version of the live dashboard (src/components/BoxOfficeTracker.jsx), same data file.
      const T = DOOMSDAY; const s = T.summary();
      const m = (v) => (v >= 1000 ? `$${(v / 1000).toFixed(2)}B` : `$${Math.round(v)}M`);
      return `<h3>Forecast vs reality (data updated ${esc(T.UPDATED)})</h3>`
        + `<ul><li>Opening weekend: ${m(T.RERUN.opening)} (we assumed ${m(T.ORIGINAL.opening)})</li>`
        + `<li>Domestic so far, day ${s.run.day}: ${m(s.run.total)}${s.run.est ? ' (estimate)' : ''}</li>`
        + `<li>Worldwide so far (${esc(s.ww.date)}): ${m(s.ww.total)}</li>`
        + `<li>Second weekend: ${m(T.WEEKENDS[1].gross)}, down ${s.drop.toFixed(1)}%</li></ul>`
        + `<table><thead><tr><th>Day</th><th>Date</th><th>Domestic total</th><th>Note</th></tr></thead><tbody>${
          T.RUN.map((r) => `<tr><td>${r.day}</td><td>${esc(r.date)}</td><td>${m(r.total)}${r.est ? ' (est.)' : ''}</td><td>${esc(r.note)} (${esc(r.source)})</td></tr>`).join('')
        }</tbody></table>`
        + `<table><thead><tr><th>Scenario</th><th>Dec 20 forecast (domestic / worldwide)</th><th>Rerun with real opening</th></tr></thead><tbody>${
          [['low', 'Front-loaded'], ['mid', 'Typical'], ['high', 'Strong legs']].map(([k, l]) => `<tr><td>${l}</td><td>${m(T.ORIGINAL.domestic[k])} / ${m(T.ORIGINAL.wwFit[k])}</td><td>${m(T.RERUN.domestic[k])} / ${m(T.RERUN.wwFit[k])}</td></tr>`).join('')
        }<tr><td>Second-weekend drop model</td><td>-</td><td>${m(s.dropModel.low)} to ${m(s.dropModel.high)} domestic</td></tr></tbody></table>`;
    }
    case 'cta':
      return `<p><a href="${esc(safeHref(b.href))}">${esc(b.text)}</a>${b.note ? ` <span class="meta">${esc(b.note)}</span>` : ''}</p>`;
    default:
      return b.text ? `<p>${esc(b.text)}</p>` : '';
  }
}

/* ───────── /learn/<slug> ───────── */
const seen = new Set();
const learnUrls = [];
let warnings = 0;
for (const post of BLOG_POSTS) {
  if (!post?.slug || !post?.title) { console.warn('⚠ skipped a post with no slug/title'); warnings++; continue; }
  if (seen.has(post.slug)) { console.warn(`⚠ duplicate slug skipped: ${post.slug}`); warnings++; continue; }
  seen.add(post.slug);
  const content = Array.isArray(post.content) ? post.content : [];
  if (!content.length) { console.warn(`⚠ ${post.slug}: no content blocks — page will only have the summary`); warnings++; }
  const published = isoDate(post.date);
  const urlPath = `/learn/${post.slug}`;
  const description = clip(post.excerpt);
  const body = `<main class="pr"><article>
<p class="meta"><a href="/learn">← All articles</a></p>
<p class="meta">${esc(post.category)}${post.date ? ` · ${esc(post.date)}` : ''}${post.updated ? ` · Updated ${esc(post.updated)}` : ''}${post.readTime ? ` · ${esc(post.readTime)}` : ''} · By ${esc(AUTHOR)}</p>
<h1>${esc(post.title)}</h1>
<p class="lede">${esc(post.excerpt)}</p>
${content.map(block).join('\n')}
${Array.isArray(post.tags) && post.tags.length ? `<p class="meta">Tags: ${post.tags.map(esc).join(', ')}</p>` : ''}
<aside><p><strong>Written by ${esc(AUTHOR)}</strong>, CSE faculty at Baderia Global Institute of Engineering &amp; Management, Jabalpur, with M.Tech degrees in Data Science and VLSI Design. He builds ZeroAPI and writes these guides from what his students ask in class. <a href="/about">More about the author</a></p></aside>
</article></main>`;
  write(urlPath, page({
    urlPath, title: `${post.title} | ZeroAPI Learn`, description, type: 'article', body,
    extraHead: published ? `    <meta property="article:published_time" content="${published}" />\n` : '',
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'Article',
      headline: clip(post.title, 110), description,
      ...(published ? { datePublished: published, dateModified: isoDate(post.updated) || published } : {}),
      author: { '@type': 'Person', name: AUTHOR, url: `${SITE}/about` },
      publisher: { '@type': 'Organization', name: 'ZeroAPI', logo: { '@type': 'ImageObject', url: `${SITE}/apple-touch-icon.png` } },
      mainEntityOfPage: `${SITE}${urlPath}`, image: OG_IMAGE,
      ...(Array.isArray(post.tags) ? { keywords: post.tags.join(', ') } : {}),
    },
  }));
  learnUrls.push({ loc: `${SITE}${urlPath}`, lastmod: isoDate(post.updated) || published });
}
console.log(`✓ ${learnUrls.length} articles written with full text`);

/* ───────── /learn ───────── */
write('/learn', page({
  urlPath: '/learn', title: 'Articles on Python, SQL, C++, AI and Interviews | ZeroAPI',
  description: 'Practical guides on Python, SQL, AI engineering, system design and careers for developers and engineering students.',
  body: `<main class="pr"><h1>Articles</h1>
<p class="lede">Practical guides for developers, students and job seekers, by ${esc(AUTHOR)}.</p>
<ul class="list">${BLOG_POSTS.filter((p) => p?.slug).map((p) => `<li><a href="/learn/${esc(p.slug)}">${esc(p.title)}</a><span class="meta">${esc(p.category)}${p.date ? ` · ${esc(p.date)}` : ''}</span><br>${esc(p.excerpt)}</li>`).join('')}</ul></main>`,
}));
console.log('✓ /learn');

/* ───────── /privacy (same text as the React page) ───────── */
if (PRIVACY?.SECTIONS) {
  const linkify = (t) => esc(t).replace(/(https:\/\/[^\s)<]+?)([.,;:!?]?)(?=\s|<|\)|$)/g, '<a href="$1" rel="noopener">$1</a>$2');
  write('/privacy', page({
    urlPath: '/privacy', title: 'Privacy Policy | ZeroAPI',
    description: 'How ZeroAPI handles your data, cookies, Google Analytics and Google AdSense advertising, and how to opt out.',
    body: `<main class="pr"><h1>Privacy Policy</h1><p class="meta">Last updated: ${esc(PRIVACY.UPDATED)}</p>
<h2>In short</h2><ul>${PRIVACY.SUMMARY.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
${PRIVACY.SECTIONS.map((s) => `<h2>${esc(s.title)}</h2>${s.body.map((p) => `<p>${linkify(p)}</p>`).join('')}`).join('\n')}
<h2>10. Contact</h2><p>For anything about your data, email <a href="mailto:${esc(PRIVACY.CONTACT)}">${esc(PRIVACY.CONTACT)}</a>.</p></main>`,
  }));
  console.log('✓ /privacy');
}

/* ───────── /breakit/<slug> ───────── */
const breakitUrls = [];
if (Array.isArray(BREAKIT)) {
  const titleOf = new Map(BREAKIT.flatMap((c) => c.challenges.map((ch) => [ch.slug, ch.title])));
  for (const cat of BREAKIT) {
    for (const ch of cat.challenges) {
      if (!ch?.slug) continue;
      const urlPath = `/breakit/${ch.slug}`;
      const theory = ch.theorySlug && seen.has(ch.theorySlug) ? ch.theorySlug : null;
      const body = `<main class="pr"><article>
<p class="meta"><a href="/breakit">← All challenges</a></p>
<p class="meta">BreakIt · ${esc(cat.name)} · ${esc(ch.level)}${ch.time ? ` · ${esc(ch.time)}` : ''}</p>
<h1>${esc(ch.title)}</h1>
<p class="lede">${esc(ch.description)}</p>
<h2>The setup</h2><p>${esc(ch.setup)}</p>
<h2>The broken code</h2><pre><code>${esc(ch.brokenCode)}</code></pre>
${Array.isArray(ch.hints) && ch.hints.length ? `<h2>Hints</h2><ol>${ch.hints.map((h) => `<li>${esc(h)}</li>`).join('')}</ol>` : ''}
<h2>The fix</h2><pre><code>${esc(ch.solution)}</code></pre>
${ch.explanation ? `<h2>Why it breaks</h2>${String(ch.explanation).split(/\n\n+/).map((p) => `<p>${esc(p)}</p>`).join('')}` : ''}
${ch.lesson ? `<aside><p><strong>The lesson:</strong> ${esc(ch.lesson)}</p></aside>` : ''}
${theory ? `<p>Theory guide: <a href="/learn/${esc(theory)}">${esc(BLOG_POSTS.find((p) => p.slug === theory)?.title || theory)}</a></p>` : ''}
${Array.isArray(ch.related) && ch.related.length ? `<p class="meta">Related challenges: ${ch.related.filter((r) => titleOf.has(r)).map((r) => `<a href="/breakit/${esc(r)}">${esc(titleOf.get(r))}</a>`).join(' · ')}</p>` : ''}
</article></main>`;
      write(urlPath, page({
        urlPath, title: `${ch.title} — BreakIt ${cat.name} challenge | ZeroAPI`,
        description: clip(`${ch.description} Find the bug, then see the fix and why it happens.`), type: 'article', body,
        jsonLd: {
          '@context': 'https://schema.org', '@type': 'LearningResource', name: ch.title, description: clip(ch.description),
          learningResourceType: 'Coding exercise', educationalLevel: ch.level, inLanguage: 'en',
          ...(ch.language ? { teaches: `Debugging ${ch.language}` } : {}),
          author: { '@type': 'Person', name: AUTHOR }, url: `${SITE}${urlPath}`,
        },
      }));
      breakitUrls.push(`${SITE}${urlPath}`);
    }
  }
  write('/breakit', page({
    urlPath: '/breakit', title: 'BreakIt: find and fix real-world bugs | ZeroAPI',
    description: 'Short debugging challenges in Python, SQL, machine learning, APIs, DevOps, cloud and Java. Read the broken code, find the bug, see the fix.',
    body: `<main class="pr"><h1>BreakIt</h1>
<p class="lede">Short debugging challenges based on mistakes that break real systems. No signup.</p>
${BREAKIT.map((cat) => `<h2>${esc(cat.name)}</h2><ul class="list">${cat.challenges.map((ch) => `<li><a href="/breakit/${esc(ch.slug)}">${esc(ch.title)}</a>${esc(ch.description)}</li>`).join('')}</ul>`).join('\n')}</main>`,
  }));
  console.log(`✓ /breakit + ${breakitUrls.length} challenges`);
}

/* ───────── /about (same text as the React page) ───────── */
if (ABOUT?.TITLE) {
  write('/about', page({
    urlPath: '/about', title: 'About ZeroAPI | Built by Prof. Abhishek Singh',
    description: clip(ABOUT.INTRO.join(' ')),
    body: `<main class="pr"><h1>${esc(ABOUT.TITLE)}</h1>
${ABOUT.INTRO.map((t) => `<p>${esc(t)}</p>`).join('')}
<h2>Why ZeroAPI exists</h2>${ABOUT.MISSION.map((t) => `<p>${esc(t)}</p>`).join('')}
<h2>Credentials</h2><ul>${ABOUT.CREDENTIALS.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
<h2>Contact</h2><p>Email: <a href="mailto:${esc(ABOUT.EMAIL)}">${esc(ABOUT.EMAIL)}</a><br>Location: ${esc(ABOUT.LOCATION)}</p>
<h2>Business registration</h2><p>ZeroAPI is operated by ${esc(ABOUT.BUSINESS.name)}. Udyam Registration No.: ${esc(ABOUT.BUSINESS.udyam)}. <a href="${esc(ABOUT.BUSINESS.verifyUrl)}" rel="noopener">Verify on the Udyam portal</a></p>
<p><a href="${esc(ABOUT.BOOK_URL)}" rel="noopener">Agentic AI Systems on Amazon</a> · <a href="${esc(ABOUT.YOUTUBE_URL)}" rel="noopener">pyofpython on YouTube</a></p></main>`,
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'AboutPage', url: `${SITE}/about`,
      mainEntity: { '@type': 'Person', name: AUTHOR, jobTitle: 'Assistant Professor, Computer Science & Engineering',
        worksFor: { '@type': 'CollegeOrUniversity', name: 'Baderia Global Institute of Engineering and Management' },
        sameAs: [ABOUT.YOUTUBE_URL, ABOUT.BOOK_URL, 'https://www.linkedin.com/in/abhishek-singh-data-science/', 'https://github.com/abhi1628', 'https://dev.to/abhi1628', 'https://vidwan.inflibnet.ac.in/profile/517220'] },
    },
  }));
  console.log('✓ /about');
}

/* ───────── /dossier: public platform record ───────── */
write('/dossier', page({
  urlPath: '/dossier',
  title: 'ZeroAPI Dossier | Platform, Virtual Laboratories and Academic Approach',
  description: 'An evidence-led overview of ZeroAPI: its mission, 16 browser-based virtual laboratories, learning approach, platform capabilities, limitations and development priorities.',
  body: `<main class="pr"><h1>ZeroAPI Dossier</h1>
<p class="lede">A considered record of ZeroAPI: the platform, its virtual laboratories, the educational thinking behind them, and the work still ahead.</p>
<h2>01. Overview</h2><p>ZeroAPI is an independently developed educational platform that brings interactive virtual laboratories and learning tools into the browser. It is intended to make practical exploration easier to access, repeat and connect with classroom learning.</p>
<p>The public catalogue currently presents 16 virtual laboratories. The public labs are free to use and do not require account registration or a separate desktop application.</p>
<h2>02. Virtual laboratories</h2><p>The catalogue spans computing, electronics, engineering and STEM subjects. Each laboratory has its own subject focus, learning activities and interface.</p>
<ul>${[['RegWire','Verilog, SystemVerilog and VHDL'],['BusStop','8086, 8085 and 8051 assembly'],['PatchCord','Computer networks and network security'],['ProbeTip','Circuits, electronics and signals'],['CaseTrail','Process mining'],['RowCall','SQL and database systems'],['TapeHead','Automata and theory of computation'],['ChainStitch','Blockchain and Solidity'],['SideLobe','Antennas and microwave engineering'],['LastDrop','Chemistry practicals'],['LeastCount','Engineering physics and measurement'],['ParseTree','Compiler design'],['LossCurve','Machine learning, deep learning and NLP'],['BigOak','Data structures and algorithms'],['LockStep','Operating systems'],['PullThread','Software engineering']].map(([n,d])=>`<li><a href="/${n.toLowerCase()}/">${esc(n)}</a> — ${esc(d)}</li>`).join('')}</ul>
<p><a href="/virtual-labs">Explore the complete virtual-lab catalogue</a>.</p>
<h2>03. Educational approach</h2><p>ZeroAPI is built around active exploration: learners change inputs, inspect systems, run programs and connect observed outcomes with underlying concepts. Virtual practice can prepare students for laboratory work, but it does not replace hands-on work with real instruments, materials or supervision.</p>
<h2>04. Platform capabilities</h2><ul><li>Interactive experiments and subject-specific learning activities.</li><li>Calculators and guided working in selected laboratories.</li><li>Code and system exploration in programming, compiler, database and networking labs.</li><li>Teacher-facing material and syllabus-oriented explanations in many labs.</li><li>Offline use after the first visit for supported labs; behaviour varies by lab and browser.</li><li>Responsive browser access, with a laptop or desktop better suited to some complex tasks.</li></ul>
<h2>05. Quality and responsibility</h2><p>ZeroAPI publishes information about how its laboratories are checked. The methods and degree of comparison are specific to each laboratory; this is not a blanket independent certification. Some activities use idealised models, simplified assumptions or software-based representations and should not be mistaken for direct physical measurements.</p>
<p>Security hardening, dependency maintenance, abuse prevention and operational reliability require continuing work. This dossier does not claim a completed independent penetration test or formal security certification. Syllabus references or public availability do not by themselves establish institutional adoption, endorsement or accreditation.</p>
<p><a href="/virtual-labs/how-they-are-checked">Read how the laboratories are checked</a>.</p>
<h2>06. Development</h2><p><strong>Available now:</strong> the published virtual-lab catalogue and supporting learning material.</p><p><strong>Ongoing:</strong> content refinement, interface improvements, accessibility, compatibility, reliability and security hardening.</p><p><strong>Proposed:</strong> additional subject coverage and deeper experiment experiences, including CiviLab and MechBench. These remain planned initiatives until published in the live catalogue.</p>
<h2>Origin and stewardship</h2><p>ZeroAPI is developed by Prof. Abhishek Singh, Assistant Professor of Computer Science &amp; Engineering at Baderia Global Institute of Engineering and Management, Jabalpur, India. It is independently operated and is not the Ministry of Education's Virtual Labs project.</p>
<p><a href="/about">About the developer</a> · <a href="/academic-collaboration">Academic collaboration</a> · <a href="/contact">Contact</a></p></main>`,
  jsonLd: { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'ZeroAPI Dossier', url: `${SITE}/dossier`, description: 'Public platform overview, virtual laboratory catalogue, educational approach and development priorities for ZeroAPI.', about: { '@type': 'EducationalOrganization', name: 'ZeroAPI', url: SITE }, author: { '@type': 'Person', name: AUTHOR } },
}));
console.log('✓ /dossier');

/* ───────── /academic-collaboration ───────── */
write('/academic-collaboration', page({
  urlPath: '/academic-collaboration',
  title: 'Academic Collaboration & Institutional Evaluation | ZeroAPI',
  description: 'Explore 16 free browser-based virtual laboratories for engineering, computing and STEM education. ZeroAPI invites educators and institutions to evaluate the labs and share feedback.',
  body: `<main class="pr">
<h1>Academic collaboration</h1>
<p class="lede">An invitation to universities, schools, STEM educators and engineering faculty to evaluate ZeroAPI’s browser-based practical learning resources and share independent feedback.</p>
<p><strong>ZeroAPI</strong> is an independently developed educational platform created by ${esc(AUTHOR)}, Assistant Professor of Computer Science &amp; Engineering at Baderia Global Institute of Engineering and Management, Jabalpur, India.</p>
<p>The platform brings together <strong>16 interactive virtual laboratories</strong> for engineering, computing and STEM education. The laboratories are available free of charge to students and educators, run in a web browser, and do not require account registration or local software installation. Supported laboratories can continue to work offline after their initial loading.</p>
<h2>The 16 virtual laboratories</h2>
<ul class="list">${[
['RegWire','Verilog, SystemVerilog and VHDL'],['BusStop','8086, 8085 and 8051 assembly; computer organisation'],['PatchCord','Computer networks and network security'],['ProbeTip','Circuits, electronics, signals, DSP and control'],['CaseTrail','Process mining and business process analysis'],['RowCall','SQL and database systems'],['TapeHead','Automata and theory of computation'],['ChainStitch','Blockchain, consensus and Solidity'],['SideLobe','Antennas and microwave engineering'],['LastDrop','Chemistry practicals and water analysis'],['LeastCount','Engineering physics and measurement practicals'],['ParseTree','Compiler design, parsing, Lex and Yacc'],['LossCurve','Machine learning, deep learning, NLP and Python'],['BigOak','Data structures and algorithms'],['LockStep','Operating systems, concurrency and scheduling'],['PullThread','Software engineering, UML, design and testing']
].map(([n,d]) => `<li><a href="/${n.toLowerCase()}/">${n}</a> — ${d}</li>`).join('')}</ul>
<p><a href="/virtual-labs">View all virtual laboratories and details →</a></p>
<h2>What educators can evaluate</h2>
<ul><li><strong>Subject and technical accuracy:</strong> explanations, models, simulations and expected results.</li><li><strong>Teaching usefulness:</strong> demonstrations, guided practice, independent work and laboratory preparation.</li><li><strong>Usability and accessibility:</strong> instructions, navigation, browser compatibility and learner experience.</li><li><strong>Curriculum alignment:</strong> course outcomes, topics and practical sessions supported.</li><li><strong>Reliability:</strong> reproducible errors, performance and offline behaviour on supported browsers.</li></ul>
<h2>A simple institutional pilot</h2>
<ol><li><strong>Choose:</strong> Select two or three laboratories that match a course, module or STEM topic.</li><li><strong>Explore:</strong> Ask an educator or a small group of learners to work through selected experiments.</li><li><strong>Evaluate:</strong> Review subject accuracy, clarity, accessibility, browser behaviour and curriculum fit.</li><li><strong>Share feedback:</strong> Send observations, reproducible issues and suggestions for improvement.</li></ol>
<p>There is no required formal agreement for an educator to explore the publicly available laboratories and provide feedback. Any broader institutional deployment, formal research study, co-development or use of institutional names and endorsements should be discussed and agreed separately in writing.</p>
<h2>Educational access and intellectual property</h2>
<h3>Free educational access</h3><p>Students and educators may access and use the publicly available ZeroAPI laboratories for personal learning, classroom teaching, demonstrations and educational evaluation, without a fee or account registration.</p>
<h3>Ownership and reuse</h3><p>ZeroAPI is independently developed. No blanket open-source or Creative Commons licence is granted. The platform, source code, original written content, designs and other original materials remain the property of their respective rights holders. Free access does not grant permission to copy, clone, mirror, modify, republish, redistribute or commercially reproduce the platform or its underlying materials.</p>
<h3>Requests for permission</h3><p>For a proposed use beyond ordinary access and teaching, including hosting a copy, adapting or integrating source code, redistributing materials, or commercial use, please request written permission before proceeding. Specific third-party components, if any, remain subject to their own licences and notices.</p>
<h2>Discuss an evaluation or collaboration</h2>
<p>Educators, faculty members, academic coordinators and STEM organisations are welcome to get in touch. Please include your institution, subject area, the laboratories you are interested in and the kind of feedback or collaboration you have in mind.</p>
<p><strong><a href="mailto:abhi16.2007@gmail.com?subject=ZeroAPI%20academic%20evaluation%20or%20collaboration">abhi16.2007@gmail.com</a></strong></p>
<p><strong>${esc(AUTHOR)}</strong><br>Assistant Professor, Computer Science &amp; Engineering<br>Baderia Global Institute of Engineering and Management<br>Jabalpur, Madhya Pradesh, India</p>
</main>`,
  jsonLd: {
    '@context': 'https://schema.org', '@type': 'WebPage', name: 'Academic collaboration | ZeroAPI',
    url: `${SITE}/academic-collaboration`, description: 'Information for educators and institutions interested in evaluating ZeroAPI virtual laboratories and discussing academic collaboration.',
    about: { '@type': 'EducationalOrganization', name: 'ZeroAPI', url: SITE },
    author: { '@type': 'Person', name: AUTHOR },
  },
}));
console.log('✓ /academic-collaboration');

/* ───────── /contact ───────── */
write('/contact', page({
  urlPath: '/contact', title: 'Contact | ZeroAPI',
  description: 'Contact Prof. Abhishek Singh, who builds and runs ZeroAPI, a free AI tools and learning site for engineering students.',
  body: `<main class="pr"><h1>Write to me</h1>
<p><strong>${esc(AUTHOR)}</strong><br>Assistant Professor, CSE Department<br>Baderia Global Institute of Engineering and Management<br>Jabalpur, Madhya Pradesh, India</p>
<p>Email: <a href="mailto:abhi16.2007@gmail.com">abhi16.2007@gmail.com</a></p>
<p>YouTube: <a href="https://www.youtube.com/@pyofpython9668" rel="noopener">pyofpython</a></p>
<p class="meta">ZeroAPI is operated by CodeWorksPress (Udyam Registration No. UDYAM-MP-24-0112722).</p></main>`,
}));
console.log('✓ /contact');

/* ───────── /tutorials: every series + every chapter, full text ───────── */
const extraUrls = []; // generated URLs for the sitemap: { loc, lastmod, priority }
const SERIES = Array.isArray(TUTORIAL_SERIES) ? TUTORIAL_SERIES : [];
let chapterCount = 0;
for (const { series, landing, parts } of SERIES) {
  if (!series?.slug) continue;
  const base = `/tutorials/${series.slug}`;
  const partList = (Array.isArray(parts) ? parts : []).filter((p) => p?.slug);
  const toc = `<ol>${partList.map((p) => `<li><a href="${base}/${esc(p.slug)}">${esc(p.title)}</a></li>`).join('')}</ol>`;

  // Series landing page
  write(base, page({
    urlPath: base, title: `${series.title} | ZeroAPI Tutorials`, description: clip(series.description), type: 'website',
    body: `<main class="pr"><article>
<p class="meta"><a href="/tutorials">← All tutorials</a></p>
<p class="meta">${esc(series.category)}${series.totalParts ? ` · ${esc(series.totalParts)} parts` : ''}${series.difficulty ? ` · ${esc(series.difficulty)}` : ''} · By ${esc(AUTHOR)}</p>
<h1>${esc(series.title)}</h1>
<p class="lede">${esc(series.description)}</p>
<h2>All parts</h2>${toc}
${(landing?.content || []).map(block).join('\n')}
</article></main>`,
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'Course', name: series.title, description: clip(series.description),
      provider: { '@type': 'Person', name: AUTHOR, url: `${SITE}/about` }, url: `${SITE}${base}`, inLanguage: 'en', isAccessibleForFree: true,
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: series.estimatedTime || undefined },
    },
  }));
  extraUrls.push({ loc: `${SITE}${base}`, lastmod: isoDate(landing?.date), priority: '0.8' });

  // Chapters
  partList.forEach((post, i) => {
    const urlPath = `${base}/${post.slug}`;
    const prev = partList[i - 1];
    const next = partList[i + 1];
    const published = isoDate(post.date);
    const description = clip(post.excerpt);
    const body = `<main class="pr"><article>
<p class="meta"><a href="${base}">← ${esc(series.title)}</a></p>
<p class="meta">Part ${esc(post.partNumber ?? i + 1)} of ${esc(partList.length)}${post.readTime ? ` · ${esc(post.readTime)}` : ''} · By ${esc(AUTHOR)}</p>
<h1>${esc(post.title)}</h1>
<p class="lede">${esc(post.excerpt)}</p>
${(post.content || []).map(block).join('\n')}
<p class="meta">${prev ? `<a href="${base}/${esc(prev.slug)}">← ${esc(prev.title)}</a>` : ''}${prev && next ? ' · ' : ''}${next ? `<a href="${base}/${esc(next.slug)}">${esc(next.title)} →</a>` : ''}</p>
</article></main>`;
    write(urlPath, page({
      urlPath, title: `${post.title} | ZeroAPI Tutorials`, description, type: 'article', body,
      extraHead: published ? `    <meta property="article:published_time" content="${published}" />\n` : '',
      jsonLd: {
        '@context': 'https://schema.org', '@type': 'Article', headline: clip(post.title, 110), description,
        ...(published ? { datePublished: published, dateModified: published } : {}),
        author: { '@type': 'Person', name: AUTHOR, url: `${SITE}/about` },
        publisher: { '@type': 'Organization', name: 'ZeroAPI', logo: { '@type': 'ImageObject', url: `${SITE}/apple-touch-icon.png` } },
        isPartOf: { '@type': 'Course', name: series.title, url: `${SITE}${base}` },
        mainEntityOfPage: `${SITE}${urlPath}`, image: OG_IMAGE,
      },
    }));
    extraUrls.push({ loc: `${SITE}${urlPath}`, lastmod: published, priority: '0.7' });
    chapterCount++;
  });
}
write('/tutorials', page({
  urlPath: '/tutorials', title: 'Free Programming & ML Tutorials | ZeroAPI',
  description: 'Free multi-part tutorials: Python from zero, OOP in C++, machine learning exam preparation and ML math foundations. Full text, code and projects.',
  body: `<main class="pr"><h1>Tutorials</h1>
<p class="lede">Free, multi-part tutorials by ${esc(AUTHOR)}, written for engineering students and self-learners.</p>
${SERIES.map(({ series, parts }) => `<h2><a href="/tutorials/${esc(series.slug)}">${esc(series.title)}</a></h2><p>${esc(series.description)}</p><ol>${(parts || []).map((p) => `<li><a href="/tutorials/${esc(series.slug)}/${esc(p.slug)}">${esc(p.title)}</a></li>`).join('')}</ol>`).join('\n')}</main>`,
}));
extraUrls.push({ loc: `${SITE}/tutorials`, lastmod: null, priority: '0.8' });
console.log(`✓ /tutorials + ${SERIES.length} series + ${chapterCount} chapters (full text)`);

/* ───────── /tools/<slug>: one page per tool ───────── */
const TOOLS_LIST = Array.isArray(TOOL_PAGES) ? TOOL_PAGES : [];
for (const t of TOOLS_LIST) {
  const urlPath = `/tools/${t.slug}`;
  const others = TOOLS_LIST.filter((o) => o.slug !== t.slug);
  write(urlPath, page({
    urlPath, title: `${t.seoTitle} | ZeroAPI`, description: clip(t.description),
    body: `<main class="pr">
<p class="meta"><a href="/">ZeroAPI</a> / <a href="/#tools">Tools</a> / ${esc(t.name)}</p>
<h1>${esc(t.name)}</h1>
<p class="lede">${esc(t.intro)}</p>
<p><em>The interactive tool loads here when JavaScript is on.</em></p>
<h2>How to use it</h2><ol>${t.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
${t.output ? `<h2>What you get</h2><ul>${t.output.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${t.modes ? `<p>${esc(t.modes)}</p>` : ''}` : ''}
${t.example ? `<h2>Example</h2><p><strong>You paste:</strong> ${esc(t.example.input)}</p><p><strong>What comes back:</strong> ${esc(t.example.note)}</p>` : ''}
${t.tips ? `<h2>Tips for better results</h2><ul>${t.tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
<h2>Good for</h2><ul>${t.good.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<h2>Questions</h2>${t.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}
<h2>More free tools</h2><ul>${others.map((o) => `<li><a href="/tools/${esc(o.slug)}">${esc(o.name)}</a></li>`).join('')}<li><a href="/playground">Code Playground</a></li></ul>
</main>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebApplication', name: t.name, description: clip(t.description), url: `${SITE}${urlPath}`,
          ...(toolRating(urlPath) ? { aggregateRating: toolRating(urlPath) } : {}),
          applicationCategory: 'EducationalApplication', operatingSystem: 'Any (web browser)', isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          author: { '@type': 'Person', name: AUTHOR, url: `${SITE}/about` } },
        { '@type': 'FAQPage', mainEntity: t.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      ],
    },
  }));
  extraUrls.push({ loc: `${SITE}${urlPath}`, lastmod: null, priority: '0.9' });
}
console.log(`✓ /tools: ${TOOLS_LIST.length} tool pages`);

/* ───────── /playground ───────── */
write('/playground', page({
  urlPath: '/playground', title: 'Free Online Code Playground: Python, C, C++, Java, JavaScript | ZeroAPI',
  description: 'Write and run Python, C, C++, Java, JavaScript and TypeScript in your browser. See the cause of an error and a repaired example. Free, no signup, no AI.',
  body: `<main class="pr"><h1>Code Playground</h1>
<p class="lede">Write and run Python, C, C++, Java, JavaScript and TypeScript in your browser. When a program fails, you see what the error means and how to repair it. No signup.</p>
<p><em>The editor loads here when JavaScript is on.</em></p>
<h2>What you can do</h2><ul><li>Run programs with custom input (the Input tab feeds <code>input()</code>, <code>scanf</code> and <code>Scanner</code> line by line)</li><li>Add test cases and compare your output with the expected output</li><li>See what an error message means, its usual causes and a repaired example. It comes from <a href="/errors">Error Doctor</a>, which uses rules and no AI</li><li>See the line an error points to, highlighted in the editor</li><li>Share code with a short link, download it, or open it in Replit</li></ul>
<h2>Step-by-step Python visualiser</h2>
<p>The Visualize tab runs a Python program one line at a time. You see which line runs next, the value of every variable, each function call with its return value, and how lists, dicts and objects change. When two names point to the same list, both arrows lead to the same box, which makes aliasing and recursion easy to follow.</p>
<h2>Viva on your own code</h2>
<p>The Viva tab asks six questions about your Python program: what a variable holds at a given moment, which line runs next, and what happens if a line is changed or deleted. The answers come from running your program, not from AI. After a wrong answer you can replay the exact moment step by step. Teachers can share a program as a viva link.</p>
<h2>How programs run</h2>
<p>Python runs on your own device, using Pyodide (Python 3.14 compiled to WebAssembly), so libraries such as numpy, pandas, matplotlib, scipy and scikit-learn work and charts appear below the output. C, C++, Java, JavaScript and TypeScript are compiled and run on a server, with a time limit per run.</p>
<h2>Good for</h2><ul><li>Lab practicals and viva preparation</li><li>Trying code from an article or tutorial (every code block has a Run in Playground button)</li><li>Interview practice on a phone, with a coding key bar for brackets and symbols</li></ul>
<p>Python runs right in your browser, with numpy, pandas, matplotlib and scikit-learn. Ready-made programs to try: <a href="/lab-programs">lab programs with output</a> for C, C++, Java and Python.</p>
<p>Practise debugging with <a href="/breakit">BreakIt challenges</a> or learn Python step by step in <a href="/tutorials/python-unlocked">Python Unlocked</a>.</p></main>`,
}));
extraUrls.push({ loc: `${SITE}/playground`, lastmod: null, priority: '0.8' });
console.log('✓ /playground');

/* ───────── /lab-programs (titles must match LAB_META in src/pages/LabPrograms.jsx) ───────── */
const LABS = Array.isArray(LAB_LANGUAGES) ? LAB_LANGUAGES : [];
for (const L of LABS) {
  const urlPath = `/lab-programs/${L.lang}`;
  const n = L.programs.length;
  const others = LABS.filter((x) => x.lang !== L.lang).map((x) => `<a href="/lab-programs/${esc(x.lang)}">${esc(x.label)}</a>`).join(' · ');
  write(urlPath, page({
    urlPath, title: `${L.label} Lab Programs with Output (${n} Programs) | ZeroAPI`,
    description: clip(`${n} ${L.label} lab programs for the ${L.course}: ${L.programs.slice(0, 4).map((p) => p.title.toLowerCase()).join(', ')} and more, each with code, sample input and real output.`),
    body: `<main class="pr"><article>
<p class="meta"><a href="/lab-programs">← All lab programs</a></p>
<h1>${esc(L.label)} lab programs with output</h1>
<p class="lede">${n} programs for the ${esc(L.course)}. The output under each program is what it printed when we ran it with the sample input shown.</p>
<ol>${L.programs.map((p) => `<li><a href="#${esc(p.id)}">${esc(p.title)}</a></li>`).join('')}</ol>
<p class="meta">Other languages: ${others}</p>
${L.programs.map((p, i) => `<section id="${esc(p.id)}"><h2>${i + 1}. ${esc(p.title)}</h2>
<p><strong>Aim:</strong> ${esc(p.aim)}</p>
<pre><code>${esc(p.code)}</code></pre>
${p.stdin ? `<p><strong>Sample input</strong></p><pre><code>${esc(p.stdin)}</code></pre>` : ''}
<p><strong>Output</strong></p><pre><code>${esc(p.output)}</code></pre></section>`).join('\n')}
<p>Open any program in the <a href="/playground">Code Playground</a> to edit and run it.</p>
</article></main>`,
    jsonLd: [{
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'All Labs', item: `${SITE}/lab-programs` },
        { '@type': 'ListItem', position: 3, name: `${L.label} lab programs`, item: `${SITE}${urlPath}` },
      ],
    }],
  }));
  extraUrls.push({ loc: `${SITE}${urlPath}`, lastmod: null, priority: '0.8' });
}
write('/lab-programs', page({
  urlPath: '/lab-programs', title: 'Labs and Lab Programs with Output: C, C++, Java, Python | ZeroAPI',
  description: 'Free lab programs for C, C++ (OOP), Java and Python with aim, code, sample input and real output. Open any program in the online playground and run it.',
  body: `<main class="pr"><h1>Labs and lab programs with output</h1>
<p class="lede">Programs from typical university lab syllabuses for C, C++ (OOP), Java and Python, each with its aim, full code, sample input and the output it really prints.</p>
<p>Sixteen free virtual labs: no login, nothing to install, and they work offline. With 62 physics experiments, 54 unknown salts, 23 antennas with a solver, 264 finished circuit boards, 606 calculators with steps, and 181 machine learning programs with the output explained.</p>
<ul class="list">${LABS.map((L) => `<li><a href="/lab-programs/${esc(L.lang)}">${esc(L.label)} lab programs (${L.programs.length})</a>${esc(L.programs.map((p) => p.title).join(' · '))}</li>`).join('')}${LAB_CARDS.map((L) => { const code = PROGRAM_PAGES.filter((p) => p.tool === L.id); return `<li><a href="/${L.id}/">${esc(L.title)} (${L.count})</a>${esc(L.desc)} <a href="/${L.id}/learn/">${esc(L.learn)}</a>${L.more ? `, <a href="/${L.id}/solve/">${L.more} calculators with steps</a>` : ''}, <a href="/${L.id}/for-teachers/">for teachers</a>${code.length ? `. Read the code: ${code.map((p) => `<a href="/${p.tool}/${p.dir}/${p.slug}.html">${esc(p.label.replace(/^[^:]*: /, ''))}</a>`).join(', ')}` : ''}</li>`; }).join('')}</ul><p>Labs by syllabus: <a href="/rgpv-labs/">RGPV, Bhopal</a>, <a href="/ioe-labs/">IOE, Nepal</a></p></main>`,
}));
extraUrls.push({ loc: `${SITE}/lab-programs`, lastmod: null, priority: '0.8' });
// RegWire, BusStop, PatchCord, ProbeTip, CaseTrail, RowCall, PullThread, LockStep and TapeHead: see scripts/tools.js.
extraUrls.push(...await publishTools(DIST, SITE));
extraUrls.push(...await publishSyllabus(DIST)); // /rgpv-labs/ and /ioe-labs/: labs matched to a syllabus
console.log(`✓ /lab-programs + ${LABS.length} languages`);

/* ───────── /virtual-labs: all labs with their experiments (same texts as src/pages/VirtualLabs.jsx) ───────── */
{
  const by = Object.fromEntries(Object.entries(LAB_FULL).map(([id, g]) => [id, g.flatMap(([k, l]) => l.map(([n, run]) => [n, run, k]))]));
  for (const l of VLABS) if (!by[l.id]?.length) throw new Error(`/virtual-labs: no experiments for ${l.id}`);
  fs.writeFileSync(path.join(DIST, 'lab-list.json'), JSON.stringify(by));
  const t = VLAB_TEXT, urlPath = '/virtual-labs';
  write(urlPath, page({
    urlPath, title: t.title, description: t.description,
    body: `<main class="pr"><h1>${esc(t.h1)}</h1><p class="lede">${esc(t.lede)}</p>
${VLABS.map((l) => `<h2 id="${l.id}"><a href="/virtual-labs/${SUBJECT_PAGES.find((x) => x.id === l.id).slug}">${esc(l.short)} virtual lab</a></h2><p><a href="/${l.id}/">${esc(l.name)}: ${esc(l.subject)}</a>. ${esc(l.about)} ${esc(l.count)}.</p><p><a href="/${l.id}/learn/">${esc(l.learn)}</a>${l.more ? `, <a href="/${l.id}/solve/">calculators with steps</a>` : ''}${VIDEOS[l.id] ? `, <a href="/${l.id}/#videos">video tutorials</a>` : ''}, <a href="/${l.id}/for-teachers/">for teachers</a></p><ul>${by[l.id].map(([n, run]) => `<li><a href="/${l.id}/#run-${esc(run)}">${esc(n)}</a></li>`).join('')}</ul>`).join('\n')}
<h2>By syllabus</h2><p>${esc(t.sylLede)}</p><ul class="list">${t.syl.map(([u, a, b]) => `<li><a href="${u}">${esc(a)}</a>${esc(b)}</li>`).join('')}</ul>
<h2>For your college</h2><p>${esc(t.college)}</p>
<h2>Questions</h2>${t.faq.map(([a, b]) => `<h3>${esc(a)}</h3><p>${esc(b)}</p>`).join('')}
<p><a href="${CHECK_PAGE.path}">How these labs are checked</a></p><p class="meta">${esc(t.own)}</p></main>`,
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: t.h1, url: `${SITE}${urlPath}`, itemListElement: VLABS.map((l, k) => ({ '@type': 'ListItem', position: k + 1, name: `${l.short} virtual lab`, url: `${SITE}/${l.id}/` })) },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Virtual labs', urlPath]].map(([n, u], k) => ({ '@type': 'ListItem', position: k + 1, name: n, item: SITE + u })) }],
  }));
  extraUrls.push({ loc: `${SITE}${urlPath}`, lastmod: null, priority: '0.9' });
  fs.mkdirSync(path.join(DIST, 'lab-list'), { recursive: true });
  for (const p of SUBJECT_PAGES) {
    const g = LAB_FULL[p.id], all = g.flatMap(([, l]) => l), u = `/virtual-labs/${p.slug}`, run = (i) => `/${p.id}/#run-${esc(i)}`, code = PROGRAM_PAGES.filter((x) => x.tool === p.id);
    const first = p.start.map((n) => { const x = all.find((y) => y[0] === n); if (!x) throw new Error(`src/data/subjectLabs.js: ${p.id} has no experiment "${n}"`); return x; });
    fs.writeFileSync(path.join(DIST, 'lab-list', `${p.id}.json`), JSON.stringify(g));
    write(u, page({
      urlPath: u, title: `${p.title} | ZeroAPI`, description: p.desc, type: 'article',
      body: `<main class="pr"><article><p class="meta"><a href="/virtual-labs">All virtual labs</a></p><h1>${esc(p.name)}</h1><p class="lede">${esc(p.lede)}</p>
<p><a href="/${p.id}/">Open the lab</a>, <a href="/${p.id}/learn/">chapters</a>${p.more ? `, <a href="/${p.id}/solve/">${p.more} calculators with steps</a>` : ''}${VIDEOS[p.id] ? `, <a href="/${p.id}/#videos">video tutorials</a>` : ''}, <a href="/${p.id}/for-teachers/">for teachers</a>. ${esc(p.count)}. Free, no login, and offline after the first visit.</p>
<h2>What you do in this lab</h2>${p.about.map((t) => `<p>${esc(t)}</p>`).join('')}<p>The lab is called ${esc(p.lab)}.</p>
<h2>Good to begin with</h2><ol>${first.map(([n, i, note]) => `<li><a href="${run(i)}">${esc(n)}</a>. ${esc(note)}</li>`).join('')}</ol>
<h2>All experiments</h2>${g.map(([k, l]) => `<h3>${esc(k)}</h3><ul>${l.map(([n, i]) => `<li><a href="${run(i)}">${esc(n)}</a></li>`).join('')}</ul>`).join('')}
${code.length ? `<h2>Read instead of run</h2><ul>${code.map((x) => `<li><a href="/${p.id}/${x.dir}/${x.slug}.html">${esc(x.label)}</a></li>`).join('')}</ul>` : ''}
<h2>How it was checked</h2>${CHECKS[p.id].text.map((x) => `<p>${esc(x)}</p>`).join('')}<p>${esc(CHECKS[p.id].not)} <a href="${CHECK_PAGE.path}">How all labs are checked</a>.</p>
<h2>What it can’t do</h2><p>${esc(p.not)}</p>
<h2>Questions</h2>${p.faq.map(([a, b]) => `<h3>${esc(a)}</h3><p>${esc(b)}</p>`).join('')}
<h2>Other subjects</h2><ul>${SUBJECT_PAGES.filter((x) => x !== p).map((x) => `<li><a href="/virtual-labs/${x.slug}">${esc(x.name)}</a></li>`).join('')}</ul></article></main>`,
      jsonLd: [{ '@context': 'https://schema.org', '@type': 'LearningResource', name: p.name, description: p.desc, url: SITE + u, learningResourceType: 'Virtual lab', educationalLevel: ['leastcount', 'lastdrop'].includes(p.id) ? 'Higher secondary and undergraduate' : 'Undergraduate', inLanguage: 'en', isAccessibleForFree: true, author: { '@type': 'Person', name: AUTHOR, url: `${SITE}/about` }, image: `${SITE}/images/tools/${p.id}.jpg` },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Virtual labs', '/virtual-labs'], [p.name, u]].map(([n, x], k) => ({ '@type': 'ListItem', position: k + 1, name: n, item: SITE + x })) }],
    }));
    extraUrls.push({ loc: SITE + u, lastmod: null, priority: '0.9' });
  }
  for (const l of VLABS) if (!CHECKS[l.id]) throw new Error(`${l.id} has no text in src/data/labChecks.js`);
  const ck = CHECK_PAGE, sub = (id) => SUBJECT_PAGES.find((x) => x.id === id);
  write(ck.path, page({
    urlPath: ck.path, title: ck.title, description: ck.description,
    body: `<main class="pr"><article><p class="meta"><a href="/virtual-labs">All virtual labs</a></p><h1>${esc(ck.h1)}</h1><p class="lede">${esc(ck.lede)}</p><h2>How a comparison works</h2>${ck.how.map((x) => `<p>${esc(x)}</p>`).join('')}<h2>Lab by lab</h2>
${Object.entries(CHECKS).map(([id, c]) => `<h3 id="${id}"><a href="/virtual-labs/${sub(id).slug}">${esc(sub(id).lab)}</a>, compared with ${esc(c.with)}</h3>${c.text.map((x) => `<p>${esc(x)}</p>`).join('')}<p>Not compared or not included: ${esc(c.not)}</p>`).join('\n')}
<h2>Found a mistake?</h2><p>${esc(ck.wrong)} <a href="/contact">Write to me</a>.</p></article></main>`,
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Virtual labs', '/virtual-labs'], [ck.h1, ck.path]].map(([n, x], k) => ({ '@type': 'ListItem', position: k + 1, name: n, item: SITE + x })) }],
  }));
  extraUrls.push({ loc: SITE + ck.path, lastmod: null, priority: '0.8' });
  console.log(`✓ /virtual-labs + ${VLABS.length} labs, ${LAB_ROWS.length} experiments`);
}

/* ───────── /errors: Error Doctor (same content as src/pages/ErrorDoctor.jsx) ───────── */
{
  const name = Object.fromEntries(ERROR_LANGS), rich = (t) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>'), pre = (label, t) => (t ? `<p><strong>${esc(label)}</strong></p><pre><code>${esc(t)}</code></pre>` : '');
  for (const e of ERRORS) {
    const r = ERROR_RUNS[e.slug] || {}, urlPath = `/errors/${e.slug}`, L = ERRORS.filter((x) => x.lang === e.lang), i = L.indexOf(e), near = [...L.slice(i + 1), ...L.slice(0, i)].slice(0, 6);
    const description = clip(`${e.short} See the usual causes of this ${name[e.lang]} error, a broken example and the repaired one.`);
    write(urlPath, page({
      urlPath, title: `${errorTitle(e)} | ZeroAPI`, description, type: 'article',
      body: `<main class="pr"><article>
<p class="meta"><a href="/errors">Error Doctor</a> / ${esc(name[e.lang])}</p>
<h1>${esc(e.title)}</h1>
<p class="lede">${rich(e.short)}</p>
<h2>What it means</h2><p>${rich(errorMeaning(e, r.caps))}</p>
<h2>Usual causes</h2><ol>${errorReasons(e, r.caps).map((w) => `<li>${rich(w)}</li>`).join('')}</ol>
${e.tip ? `<aside><p>${rich(e.tip)}</p></aside>` : ''}
<h2>${e.noRun ? 'How it looks, and what to type' : 'A broken example, and the repair'}</h2>
${e.lang === 'sql' && !e.noRun ? pre('The two tables used here', ERROR_TABLES) : ''}
${pre('Broken', e.badText || e.bad)}${pre('Input', e.stdin ? e.stdinBad ?? e.stdin : '')}
${r.db ? [['mysql', 'MySQL'], ['pg', 'PostgreSQL'], ['sqlite', 'SQLite']].map(([k, n]) => pre(`${n} says`, r.db[k])).join('') : pre(e.symptom && !e.noRun ? 'Output' : 'Message', r.bad)}${e.lang === 'sql' ? pre('Oracle says', e.ora) : ''}${pre('BusStop says', r.lab)}
${pre('Repaired', e.goodText || e.good)}${pre('Input', e.stdin)}${pre('Output', r.good)}
<p class="meta">${esc(checkedWith(e))}</p>
<h2>More ${esc(name[e.lang])} errors</h2><ul>${near.map((x) => `<li><a href="/errors/${esc(x.slug)}">${esc(x.title)}</a></li>`).join('')}</ul>
<p>Do you have another message? <a href="/errors">Paste it into Error Doctor</a>.</p>
</article></main>`,
      jsonLd: [{ '@context': 'https://schema.org', '@type': 'TechArticle', headline: clip(e.title, 110), description, author: { '@type': 'Person', name: AUTHOR, url: `${SITE}/about` }, publisher: { '@type': 'Organization', name: 'ZeroAPI', logo: { '@type': 'ImageObject', url: `${SITE}/apple-touch-icon.png` } }, mainEntityOfPage: `${SITE}${urlPath}`, image: OG_IMAGE, isAccessibleForFree: true },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', `${SITE}/`], ['Error Doctor', `${SITE}/errors`], [e.title, `${SITE}${urlPath}`]].map(([n, item], k) => ({ '@type': 'ListItem', position: k + 1, name: n, item })) }],
    }));
    extraUrls.push({ loc: `${SITE}${urlPath}`, lastmod: null, priority: '0.7' });
  }
  write('/errors', page({
    urlPath: '/errors', title: 'Error Doctor: What Your Error Message Means and How to Fix It | ZeroAPI',
    description: `Paste an error from Python, C, C++, Java, JavaScript, SQL, Verilog, 8086 or Cisco IOS. See the cause, the line and a repaired example. ${ERRORS.length} errors, no AI, no signup.`,
    body: `<main class="pr"><h1>Error Doctor</h1>
<p class="lede">Paste the message from your compiler, terminal or database. You see what it means, the usual causes, and a broken example with its repaired version.</p>
<p>It works with rules and not with AI, so it can’t invent an answer. Your text stays in your browser.</p>
<p><em>The box to paste your message loads here when JavaScript is on.</em></p>
${ERROR_LANGS.map(([k, n]) => `<h2 id="${k}">${esc(n)}</h2><ul class="list">${ERRORS.filter((e) => e.lang === k).map((e) => `<li><a href="/errors/${esc(e.slug)}">${esc(e.title)}</a>${rich(e.short)}</li>`).join('')}</ul>`).join('\n')}</main>`,
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Error Doctor', url: `${SITE}/errors`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any (web browser)', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, author: { '@type': 'Person', name: AUTHOR, url: `${SITE}/about` } },
  }));
  extraUrls.push({ loc: `${SITE}/errors`, lastmod: null, priority: '0.9' });
  console.log(`✓ /errors + ${ERRORS.length} errors`);
}

/* ───────── /drive-day: the mock test (same texts as src/pages/DriveDay.jsx and DriveTopic.jsx) ───────── */
{
  const rich = (t) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>'), li = (l) => l.map((x) => `<li>${rich(x)}</li>`).join(''), crumbs = (l) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Drive Day', '/drive-day'], ...l].map(([n, u], k) => ({ '@type': 'ListItem', position: k + 1, name: n, item: SITE + u })) });
  const table = (tb) => (tb ? `<table><thead><tr>${tb.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tb.rows.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '');
  for (const t of DRIVE_TOPICS) {
    const x = TOPIC_TEXT[t.id], urlPath = `/drive-day/${t.id}`, i = DRIVE_TOPICS.indexOf(t), core = DRIVE_CORE.includes(t) || DRIVE_ELEC.includes(t), num = ['', '', '', '', '', '', 'six', 'seven', 'eight', 'nine', 'ten'][t.q.length], near = [...DRIVE_TOPICS.slice(i + 1), ...DRIVE_TOPICS.slice(0, i)].slice(0, 5);
    write(urlPath, page({
      urlPath, title: core ? `${t.name}: ${t.q.length} Placement Questions with Answers | ZeroAPI` : `${t.name}: Aptitude Questions with Solutions | ZeroAPI`, type: 'article',
      description: core ? `${t.name} for campus drives and interviews: ${t.q.length} questions with the reason for each wrong option and what the interviewer may ask next.` : `${t.name} for campus placement tests: the rules, ${num} solved questions, the usual mistakes, and free practice with new numbers every time.`,
      body: `<main class="pr"><article><p class="meta"><a href="/drive-day">Drive Day</a> / ${esc(t.part)}</p>
<h1>${esc(t.name)}</h1><p class="lede">${esc(x.lede)}</p>
<h2>The rules</h2><ul>${li(x.rules)}</ul>
<h2>Watch out</h2><p>${esc(x.watch)}</p>
<h2>${core ? `All ${t.q.length} questions` : `${num[0].toUpperCase()}${num.slice(1)} solved questions`}</h2>
${t.q.map(([id], k) => { const q = makeQuestion(id, 'page'); return `<h3>Question ${k + 1}</h3><p>${esc(q.q)}</p>${table(q.tb)}${q.code ? `<pre><code>${esc(q.lines ? q.code.split('\n').map((l, k) => `${String(k + 1).padStart(2)}  ${l}`).join('\n') : q.code)}</code></pre>` : ''}${q.lines ? '' : `<p>${q.options.map((o, j) => `${'ABCD'[j]}. ${esc(o.t)}`).join(' &nbsp; ')}</p>`}<p><strong>Answer: ${q.lines ? '' : `${'ABCD'[q.answer]}. `}${esc(q.options[q.answer].t)}</strong></p><ol>${li(q.steps)}</ol><p><strong>${core ? 'Remember' : 'Short way'}:</strong> ${esc(q.short)}</p>${q.next ? `<p><strong>They may ask next:</strong> ${esc(q.next[0])} ${esc(q.next[1])}</p>` : ''}${!q.lines && q.options.some((o) => o.why) ? `<p><strong>Why the others are wrong</strong></p><ul>${q.options.map((o, j) => (o.why ? `<li>${'ABCD'[j]}. ${esc(o.t)}: ${esc(o.why)}</li>` : '')).join('')}</ul>` : ''}`; }).join('\n')}
<h2>Practise more</h2><p>With JavaScript on, this page gives you as many questions of this topic as you like. Other topics:</p><ul>${near.map((n) => `<li><a href="/drive-day/${n.id}">${esc(n.name)}</a></li>`).join('')}</ul>
<p><a href="/drive-day">Take a full test with a clock</a></p></article></main>`,
      jsonLd: crumbs([[t.name, urlPath]]),
    }));
    extraUrls.push({ loc: `${SITE}${urlPath}`, lastmod: null, priority: '0.8' });
  }
  write('/drive-day/coding', page({
    urlPath: '/drive-day/coding', type: 'article', title: '75 Coding Problems for Campus Placement, with Solutions | ZeroAPI',
    description: '75 coding problems, from easy to hard, with the idea, the usual trap, and solutions in Python, Java and C++. Solve each one in the browser against hidden tests.',
    body: `<main class="pr"><article><p class="meta"><a href="/drive-day">Drive Day</a> / Coding</p><h1>75 coding problems for a campus drive</h1><p class="lede">${esc(CODING_TEXT.lede)}</p>
<h2>Four habits that bring marks</h2><ul>${li(CODING_TEXT.rules)}</ul>
${[...DRIVE_PROBLEMS].sort((a, b) => a.level - b.level).map((p, i) => `<h2 id="${p.id}">${i + 1}. ${esc(p.title)}</h2><p class="meta">${['', 'Easy', 'Medium', 'Hard'][p.level]}, ${esc(p.topic)}</p><p>${rich(p.text)}</p>${[0, 1].map((k) => `<p><strong>Example ${k + 1}</strong>: ${p.sig.p.map(([n], j) => `<code>${esc(n)} = ${esc(driveShow(p.tests[k][j + 1]))}</code>`).join(', ')} → <code>${esc(driveResult(DRIVE_ANSWERS[p.id][k], p.sig.r))}</code>. ${rich(p.ex[k])}</p>`).join('')}<p><strong>Limits</strong>: ${p.lim.map(esc).join('; ')}.</p><p><strong>Idea</strong>: ${rich(p.idea)}</p><p><strong>Take care</strong>: ${rich(p.slow)}</p><p><strong>Cost</strong>: ${esc(p.cost)}.</p><pre><code>${esc(driveSolution(p, 'python'))}</code></pre>`).join('\n')}
</article></main>`, jsonLd: crumbs([['Coding', '/drive-day/coding']]),
  }));
  extraUrls.push({ loc: `${SITE}/drive-day/coding`, lastmod: null, priority: '0.8' });
  write('/drive-day', page({
    urlPath: '/drive-day', title: 'Drive Day: Free Campus Placement Mock Test, Aptitude, Technical, Coding | ZeroAPI',
    description: 'Free mock test for campus placement: aptitude, technical and coding rounds. See why you lost each mark and what to repair first. No login, no AI.',
    body: `<main class="pr"><h1>Drive Day</h1>
<p class="lede">Sit a campus drive before the real one: aptitude and technical questions with a clock on each, then coding with hidden tests. Afterwards you see why you lost each mark, and what to repair first.</p>
<p><em>The test loads here when JavaScript is on.</em></p>
<h2>How the test works</h2><ul><li>Round 1 has aptitude questions. Each one has its own clock, and there is no way back.</li><li>The technical round has data structures, algorithms, DBMS, SQL, operating systems, networks, object-oriented programming, software engineering, the output of programs, pseudocode and programs with one wrong line. For EC students there are digital and analog electronics, signals and communication, microprocessors and embedded systems, and VLSI with Verilog.</li><li>You can mark an answer as a guess. So the result can tell what you know from what you were lucky with.</li><li>The coding round has one to five coding problems with one clock for all. You write a function in Python, Java, C++ or C. Hidden tests check it, and part marks count.</li><li>Choose a ready pattern, or set the number of questions, the seconds for each and the topics yourself, to match the company that is coming.</li><li>One link gives a whole class the same paper.</li></ul>
<h2>What the result tells you</h2><ul><li>The wrong options are made from mistakes that students really make. So the result can say what went wrong, for example that you took a percent of the wrong number.</li><li>You see how long each question took, and how much time went into questions that brought no mark.</li><li>For a program you see the first input on which it fails, or that it is right but too slow.</li><li>Then you defend your answers: why did you choose this, and the question that an interviewer asks next. You compare your words with a good answer and judge yourself.</li><li>What you missed comes back after 1, 3 and 7 days, with new numbers where it has numbers.</li></ul>
${['Computer science core', 'Reading programs', 'Electronics core', 'Numerical ability', 'Logical reasoning'].map((part) => `<h2>${part}</h2><ul class="list">${DRIVE_TOPICS.filter((t) => t.part === part).map((t) => `<li><a href="/drive-day/${t.id}">${esc(t.name)}</a>${esc(TOPIC_TEXT[t.id].lede)}</li>`).join('')}</ul>`).join('')}
<h2>Coding</h2><ul class="list"><li><a href="/drive-day/coding">75 coding problems with solutions</a>${esc(CODING_TEXT.lede)}</li></ul>
<h2>Good to know</h2><ul><li>Companies change their pattern from year to year. Ask your placement cell for the current one.</li><li>All questions are written for this site. They are not from any company’s papers.</li><li>There are ${DRIVE_MAKERS.size} different questions. Most of those with numbers get new ones every time.</li><li>It works without AI and without a login. Answers and results stay in your browser. It is for practice, not for giving marks.</li></ul></main>`,
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Drive Day', url: `${SITE}/drive-day`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any (web browser)', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, author: { '@type': 'Person', name: AUTHOR, url: `${SITE}/about` } },
  }));
  extraUrls.push({ loc: `${SITE}/drive-day`, lastmod: null, priority: '0.9' });
  console.log(`✓ /drive-day + ${DRIVE_TOPICS.length} topics + coding`);
}

/* ───────── /roadmaps ───────── */
const RM = Array.isArray(ROADMAPS) ? ROADMAPS : [];
const ROADMAP_TOOL_LINKS = {
  codePlayground: ['Code Playground', '/playground'], codeExplainer: ['Code Explainer', '/tools/code-explainer'],
  documentSummarizer: ['Document Summarizer', '/tools/document-summarizer'], researchSummarizer: ['Research Summarizer', '/tools/research-summarizer'],
  mcqGenerator: ['MCQ Generator', '/tools/mcq-generator'], rowCall: ['RowCall: SQL and DBMS Lab', '/rowcall/'],
  resumeAnalyzer: ['Resume Analyzer', '/tools/resume-analyzer'], errorDoctor: ['Error Doctor', '/errors'],
};
const isExternal = (u) => /^https?:/.test(String(u || ''));
for (const r of RM) {
  if (!r?.slug) continue;
  const urlPath = `/roadmaps/${r.slug}`;
  const img = /^\/[\w/.-]+$/.test(String(r.image || '')) ? r.image : null;
  const faq = Array.isArray(r.faq) ? r.faq.filter((f) => f?.q && f?.a) : [];
  const tools = (r.relatedTools || []).map((id) => ROADMAP_TOOL_LINKS[id]).filter(Boolean);
  const related = Array.isArray(r.related) ? r.related.filter((x) => x?.url && x?.name) : [];
  const metaBox = [['Who it is for', r.audience], ['Before you start', r.prerequisites], ['What we left out, and why', r.leftOut]]
    .filter(([, v]) => v).map(([k, v]) => `<p><strong>${esc(k)}:</strong> ${esc(v)}</p>`).join('');
  const updated = r.updated ? new Date(`${r.updated}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';
  const phasesHtml = (r.phases || []).map((ph) => `<h2>${esc(ph.title)}${ph.duration ? ` <small class="meta">(${esc(ph.duration)})</small>` : ''}</h2>${
    ph.why ? `<p>${esc(ph.why)}</p>` : ''}<ul>${(ph.topics || []).map((tp) => `<li>${esc(tp.name)}</li>`).join('')}</ul>${
    Array.isArray(ph.resources) && ph.resources.length ? `<p class="meta">Resources: ${ph.resources.map((rs) => `<a href="${esc(safeHref(rs.url))}"${isExternal(rs.url) ? ' rel="noopener"' : ''}>${esc(rs.name)}</a>`).join(' · ')}</p>` : ''}${
    ph.project ? `<p><strong>Build this:</strong> ${esc(ph.project)}</p>` : ''}`).join('\n');
  const jsonLd = [{
    '@context': 'https://schema.org', '@type': 'LearningResource', name: r.title, description: clip(r.seoDescription || r.description),
    learningResourceType: 'Learning path', educationalLevel: r.difficulty, isAccessibleForFree: true, inLanguage: 'en',
    ...(r.estimatedHours ? { timeRequired: `PT${Number(r.estimatedHours)}H` } : {}),
    ...(r.updated ? { dateModified: r.updated } : {}),
    author: { '@type': 'Person', name: AUTHOR, url: `${SITE}/about` }, url: `${SITE}${urlPath}`,
  }, {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Roadmaps', item: `${SITE}/roadmaps` },
      { '@type': 'ListItem', position: 3, name: r.title, item: `${SITE}${urlPath}` },
    ],
  }];
  if (faq.length) jsonLd.push({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  });
  write(urlPath, page({
    urlPath, title: `${r.seoTitle || `${r.title}: Free Step-by-Step Learning Path`} | ZeroAPI`, description: clip(r.seoDescription || r.description), type: 'article',
    body: `<main class="pr"><article>
<p class="meta"><a href="/roadmaps">← All roadmaps</a></p>
<p class="meta">${esc(r.difficulty || '')}${r.estimatedHours ? ` · about ${esc(r.estimatedHours)} hours` : ''} · By ${esc(AUTHOR)}${updated ? ` · Updated ${esc(updated)}` : ''}</p>
<h1>${esc(r.title)}</h1>
<p class="lede">${esc(r.description)}</p>
${(r.intro || []).map((x) => `<p>${esc(x)}</p>`).join('')}
${metaBox}
${img ? `<figure><img src="${esc(img)}" alt="${esc(r.imageAlt || r.title)}" loading="lazy" style="max-width:100%;height:auto"></figure>` : ''}
${phasesHtml}
${Array.isArray(r.softSkills) && r.softSkills.length ? `<h2>Soft skills</h2><ul>${r.softSkills.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
${tools.length ? `<h2>Practise with ZeroAPI tools</h2><ul>${tools.map(([n, u]) => `<li><a href="${u}">${esc(n)}</a></li>`).join('')}</ul>` : ''}
${faq.length ? `<h2>Frequently asked questions</h2>${faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : ''}
${related.length ? `<h2>Keep reading</h2><ul>${related.map((x) => `<li><a href="${esc(safeHref(x.url))}">${esc(x.name)}</a></li>`).join('')}</ul>` : ''}
</article></main>`,
    jsonLd,
  }));
  extraUrls.push({ loc: `${SITE}${urlPath}`, lastmod: r.updated || null, priority: '0.8' });
}
write('/roadmaps', page({
  urlPath: '/roadmaps', title: 'Free Career Roadmaps 2026: Data Science, ML, DevOps, GenAI, SDE | ZeroAPI',
  description: 'Free, step-by-step career roadmaps for data scientists, ML engineers, data analysts, DevOps, Python, GenAI, agentic AI and software engineers.',
  body: `<main class="pr"><h1>Career roadmaps</h1><p class="lede">Step-by-step learning paths with topics, resources and an estimate of the time each one takes.</p>
<ul class="list">${RM.map((r) => `<li><a href="/roadmaps/${esc(r.slug)}">${esc(r.title)}</a>${esc(r.description)}</li>`).join('')}</ul></main>`,
}));
for (const u of ['/pycompass/', '/pycompass/lessons/']) extraUrls.push({ loc: SITE + u, lastmod: null, priority: '0.9' }); // the Python game, a plain folder in public/
extraUrls.push({ loc: `${SITE}/roadmaps`, lastmod: null, priority: '0.8' });
console.log(`✓ /roadmaps + ${RM.length} roadmaps`);

/* ───────── homepage ───────── */
// Keep the untouched app shell first: vercel.json serves app.html for routes that exist only in the app.
fs.writeFileSync(path.join(DIST, 'app.html'), template.replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex, follow" />'));
const homeHtml = page({
  urlPath: '/', title: 'ZeroAPI: Free Virtual Labs, Tutorials & Placement Tests',
  description: 'Free virtual labs for circuits, Verilog, 8086, networks, operating systems and SQL, plus tutorials and a campus placement mock test. No signup, no installation.',
  body: `<main class="pr">
<h1>Hands-on engineering labs. Zero login.</h1>
<p class="lede">Free virtual labs, tutorials and placement tests for engineering students. Everything opens in the browser, without login. Built and run by ${esc(AUTHOR)}, computer science faculty in Jabalpur, India.</p>
<h2 id="labs"><a href="/virtual-labs">Virtual labs</a></h2>
<ul class="list">${LAB_TOOLS.map((t) => `<li><a href="/${t.id}/">${esc(t.name)}: ${esc(t.subject)}</a>${esc(t.desc)} ${esc(t.count)}.</li>`).join('')}</ul>
${SUBJECTS.map((x) => `<h2>${esc(x.name)}</h2><ul class="list">${TILES.filter((t) => t.k !== 'labs' && t.s[0] === x.id).map((t) => `<li><a href="${esc(t.u)}">${esc(t.t)}</a>${esc(t.q)}</li>`).join('')}</ul>`).join('\n')}
<h2 id="tools">More tools</h2>
<ul class="list">${TILES.filter((t) => t.k !== 'labs' && !t.s.length).map((t) => `<li><a href="${esc(t.u)}">${esc(t.t)}</a>${esc(t.q)}</li>`).join('')}</ul>
<p><a href="/learn">All articles</a> · <a href="/tutorials">All tutorials</a> · <a href="/roadmaps">All roadmaps</a> · <a href="/about">About ZeroAPI</a></p>
</main>`,
});
fs.writeFileSync(path.join(DIST, 'index.html'), homeHtml);
console.log('✓ / (homepage)');

/* ───────── 404 ───────── */
write('/404', page({
  urlPath: '/404', title: 'Page not found | ZeroAPI', description: 'This page does not exist on ZeroAPI.', noindex: true,
  body: '<main class="pr"><h1>Page not found</h1><p>This page doesn’t exist, or it has moved.</p><p><a href="/learn">Browse all articles</a> · <a href="/">Go to ZeroAPI</a></p></main>',
}));
console.log('✓ 404.html');

/* ───────── the menu and the tiles: every link must exist ───────── */
{
  const miss = [...allLinks().map((l) => l.href || l.to), ...TILES.map((t) => t.u)].filter((u) => { const f = path.join(DIST, ...u.split('#')[0].split('/').filter(Boolean)); return !['', '.html', '/index.html'].some((x) => fs.existsSync(f + x) && fs.statSync(f + x).isFile()); });
  if (miss.length) throw new Error(`The menu (src/data/siteGroups.js) or the homepage (src/data/subjects.js) has links that lead nowhere: ${miss.join(', ')}`);
  console.log(`✓ menu: ${allLinks().length} links, homepage: ${TILES.length} tiles, all exist`);
}

/* ───────── sitemap.xml ───────── */
const sitemapPath = path.join(DIST, 'sitemap.xml');
const existing = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf-8') : '';
const kept = [...existing.matchAll(/<url>[\s\S]*?<\/url>/g)].map((m) => m[0])
  .filter((u) => {
    const loc = (u.match(/<loc>([^<]+)<\/loc>/) || [])[1] || '';
    if (!loc) return false;
    if (loc.startsWith(`${SITE}/learn`) || (BREAKIT && loc.startsWith(`${SITE}/breakit`))) return false;
    return !['/tools', '/tutorials', '/roadmaps', '/playground', '/virtual-labs', '/lab-programs', '/errors', '/drive-day'].some((p) => loc === `${SITE}${p}` || loc.startsWith(`${SITE}${p}/`));
  });
const today = new Date().toISOString().slice(0, 10);
const newest = learnUrls.map((u) => u.lastmod).filter(Boolean).sort().pop() || today;
const urlXml = (loc, lastmod, priority) => `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<priority>${priority}</priority></url>`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${kept.map((u) => `  ${u.trim()}`).join('\n')}
${urlXml(`${SITE}/learn`, newest, '0.9')}
${learnUrls.map((u) => urlXml(u.loc, u.lastmod, '0.8')).join('\n')}
${breakitUrls.length ? `${urlXml(`${SITE}/breakit`, null, '0.8')}\n${breakitUrls.map((u) => urlXml(u, null, '0.7')).join('\n')}` : ''}
${extraUrls.map((u) => urlXml(u.loc, u.lastmod, u.priority)).join('\n')}
</urlset>
`;
fs.writeFileSync(sitemapPath, sitemap);
console.log(`✓ sitemap.xml: ${kept.length} kept + ${learnUrls.length + 1} learn + ${breakitUrls.length ? breakitUrls.length + 1 : 0} breakit + ${extraUrls.length} tools/tutorials/roadmaps URLs`);

console.log(`\n✅ Prerender complete${warnings ? ` with ${warnings} warning(s) — see ⚠ lines above` : ''}.`);

/* ───────── search.json: every page of the sitemap, for the search box of the homepage ───────── */
{
  const plain = (t) => t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&#x27;/g, "'");
  const kind = (u) => { const lab = LAB_TOOLS.find((t) => u.startsWith(`/${t.id}/`)); const p = u.split('/')[1]; return lab ? `${lab.name}, ${u.includes('/solve/') ? 'calculator' : u.includes('/learn/') ? 'chapter' : 'lab'}` : { errors: 'Error message', pycompass: 'Python game', learn: 'Article', tutorials: 'Tutorial', breakit: 'BreakIt', roadmaps: 'Roadmap', tools: 'Tool', 'drive-day': 'Placement test', 'virtual-labs': 'All labs', 'lab-programs': 'Lab programs' }[p] || 'Page'; };
  const rows = [...fs.readFileSync(sitemapPath, 'utf-8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => {
    const u = loc.replace(SITE, '') || '/', f = path.join(DIST, ...u.split('/').filter(Boolean));
    const file = [f, `${f}.html`, `${f}/index.html`].find((x) => fs.existsSync(x) && fs.statSync(x).isFile()); if (!file || u === '/') return null;
    const html = fs.readFileSync(file, 'utf-8'), t = html.match(/<title>([^<]+)<\/title>/)?.[1], d = html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '';
    return t ? [plain(t).split(' | ')[0].replace(/: Cause and Fix$/, '').trim(), u, kind(u), plain(d)] : null;
  }).filter(Boolean).concat(LAB_ROWS);
  if (LAB_ROWS.some(([t, u]) => !t || u.endsWith('undefined'))) throw new Error('an experiment has no title or id');
  if (rows.length < 1200) throw new Error(`search.json has only ${rows.length} pages`);
  fs.writeFileSync(path.join(DIST, 'search.json'), JSON.stringify(rows));
  console.log(`✓ search.json: ${rows.length} pages`);
}
