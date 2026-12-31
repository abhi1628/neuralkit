// src/components/HomeDirectory.jsx: the homepage. Search on top, then one box for each thing a visitor may have come for.
// With ?subject=… the boxes give way to all pages of that subject.
// The tiles come from src/data/catalog.js, which scripts/gen-catalog.mjs writes before every build. /search.json (all pages) is written by scripts/prerender.js.
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { TILES } from '../data/catalog';
import { SUBJECTS } from '../data/subjects';
import { GROUPS } from '../data/siteGroups';
import LabArt from './LabArt';
import SiteLink from './SiteLink';
import Tile, { Go } from './Tile';
import { inApp, isNew } from '../lib/siteUi';
import { trackEvent } from '../utils';

// The groups of tiles of one subject.
const ONE = [['do', 'Do it yourself', ['labs', 'practise', 'tools']], ['read', 'Read', ['read']]];
const FEW = 8;
const ERRORISH = /error|exception|traceback|fatal|undefined|segmentation|warning|expected|cannot|not found|denied|invalid|unterminated|ora-\d|\n/i;

const of = (k) => TILES.filter((t) => t.k === k), LABS = of('labs'), READ = of('read'), TOOLS = of('tools');
const CALC = of('practise').filter((t) => t.u.endsWith('/solve/')), REST = of('practise').filter((t) => !CALC.includes(t)), labOf = (t) => LABS.find((l) => t.u.startsWith(l.u));
const PRACTISE = [...REST.filter((t) => !labOf(t)), ...REST.filter(labOf)]; // pages first, then the puzzles inside the labs
const FOR_CLASS = GROUPS.find((g) => g.id === 'teachers').cols[1].links; // a new syllabus page appears here by itself
const NOTES = { 'MCQ generator': 'A question paper from your notes', 'Ask for a lab': 'For a subject that is missing' };

let pagesOnce; // all pages of the site, loaded when the search box or a subject needs them
const loadPages = () => (pagesOnce ||= fetch('/search.json').then((r) => (r.ok ? r.json() : [])).catch(() => { pagesOnce = null; return []; }));

function find(q, pages) {
  const words = q.toLowerCase().split(/[^\p{L}\p{N}+#.]+/u).filter((w) => w.length > 1 || /[c\d]/.test(w)).slice(0, 12);
  if (!words.length) return [];
  const need = words.length > 4 ? Math.ceil(words.length * 0.6) : words.length; // a pasted message rarely matches word for word
  const score = (title, more) => { const a = title.toLowerCase(), b = more.toLowerCase(); let hit = 0, pts = 0; for (const w of words) { const start = new RegExp(`(^|[^\\p{L}\\p{N}])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'u'), any = w.length > 4; if (start.test(a)) { hit++; pts += 3; } else if ((any && a.includes(w)) || start.test(b) || (any && b.includes(w))) { hit++; pts += 1; } } return hit >= need ? pts + (a.startsWith(words[0]) ? 1 : 0) : 0; };
  const out = new Map();
  for (const t of TILES) { const p = score(t.t, `${t.a || ''} ${t.q} ${t.w || ''} ${t.x || ''}`); if (p) out.set(t.u, { u: t.u, t: t.t, n: t.a || t.q, p: p + (t.k === 'labs' ? 2 : 1) }); }
  for (const [t, u, n, d] of pages) { const p = score(t, `${n} ${u} ${d}`); if (p && !out.has(u)) out.set(u, { u, t, n, p }); }
  return [...out.values()].sort((a, b) => b.p - a.p).slice(0, 24);
}

export default function HomeDirectory({ visitorStats, onAsk, children }) {
  const [params] = useSearchParams(), navigate = useNavigate();
  const subject = SUBJECTS.find((s) => s.id === params.get('subject'));
  const [q, setQ] = useState(''), [pages, setPages] = useState([]), [open, setOpen] = useState({}), [pasted, setPasted] = useState('');
  const need = () => { if (!pages.length) loadPages().then(setPages); };
  useEffect(() => { if (subject) loadPages().then(setPages); }, [subject]);

  const inSubject = subject ? TILES.filter((t) => t.s.includes(subject.id)) : TILES;
  const results = useMemo(() => find(q, pages), [q, pages]);
  const askable = !results.length || q.trim().split(/\s+/).length > 2; // a sentence, or nothing found
  const errorText = ERRORISH.test(pasted || q);
  const doctor = () => navigate('/errors', { state: { text: pasted || q } });
  const lab = subject && TILES.find((t) => t.k === 'labs' && t.s[0] === subject.id);
  const more = lab ? [['Chapters', 'learn'], ['Calculators', 'solve']].map(([n, dir]) => [n, pages.filter(([, u]) => u.startsWith(`/${lab.id}/${dir}/`) && u !== `/${lab.id}/${dir}/`)]).filter(([, l]) => l.length) : [];
  const url = (s) => (s ? `/?subject=${s}` : '/');
  // The tutorial series of the lab comes before the articles of a subject.
  const list = (kinds) => kinds.flatMap((k) => { const l = inSubject.filter((t) => t.k === k); return subject && k === 'read' ? [...l.filter((t) => t.u.endsWith('/learn/')), ...l.filter((t) => !t.u.endsWith('/learn/'))] : l; });

  const chips = (
    <nav className="hd-chips" aria-label="Subjects"><ul>
      <li><Link to={url()} preventScrollReset aria-current={subject ? undefined : 'true'}>All</Link></li>
      {SUBJECTS.map((s) => <li key={s.id}><Link to={url(s.id)} preventScrollReset aria-current={subject === s ? 'true' : undefined}>{s.short || s.name}</Link></li>)}
    </ul></nav>
  );
  const line = (t, note) => <li key={t.u}><Go u={t.u}><strong>{t.t}</strong><span>{note}{isNew(t.d) && <em>New</em>}</span></Go></li>;
  const pill = (t) => <li key={t.u}><Go u={t.u} title={t.q} onClick={() => trackEvent('tool_selected', { tool_name: t.t })}>{t.t}{t.k === 'practise' && labOf(t) && !t.u.endsWith('/solve/') && <small>{labOf(t).b}</small>}</Go></li>;

  return (
    <>
      <section className="hd-top hd-w" aria-labelledby="hd-t">
        <h1 id="hd-t">Hands-on engineering labs. <span>Zero login.</span></h1>
        <p>Free virtual labs, tutorials and tests. Nothing to install.</p>
        <form role="search" className="hd-search" onSubmit={(e) => { e.preventDefault(); if (errorText && !results.some((r) => r.p > 6)) doctor(); else if (results[0]) (inApp(results[0].u) ? navigate(results[0].u) : window.location.assign(results[0].u)); }}>
          <input id="hd-q" type="search" aria-label="Find a lab, program or lesson on this site" placeholder="Search labs, errors or topics" value={q} autoComplete="off" spellCheck={false} onFocus={need} onPaste={(e) => { const t = e.clipboardData.getData('text'); setPasted(t.includes('\n') ? t.slice(0, 6000) : ''); }} onChange={(e) => { need(); if (!e.target.value) setPasted(''); setQ(e.target.value); }} aria-describedby="hd-say" /><button type="submit">Search</button>
        </form>
        <p id="hd-say" className="hd-say">Searches ZeroAPI only, not the web.{visitorStats?.value ? ` ${Number(visitorStats.value).toLocaleString('en-IN')} visits so far.` : ''}</p>
      </section>

      {q.trim() ? (
        <div className="hd-w hd-body">
          <section className="hd-found" aria-labelledby="hd-f">
            <h2 id="hd-f" aria-live="polite">{!results.length && !pages.length && !errorText ? 'Searching' : results.length ? `${results.length === 24 ? 'Best 24' : results.length} ${results.length === 1 ? 'result' : 'results'} for “${q.trim().slice(0, 60)}”` : `Nothing found for “${q.trim().slice(0, 60)}”`}</h2>
            {errorText && <button type="button" className="btn btn-primary" onClick={doctor}>Explain this error in Error Doctor</button>}
            <ul>{results.map((r) => <li key={r.u}><Go u={r.u}><strong>{r.t}</strong><span>{r.n}</span></Go></li>)}</ul>
            {askable && !errorText && (pages.length > 0) && <p>{results.length ? 'Not what you meant?' : 'ZeroAPI has no page with these words.'} <button type="button" className="hd-more" onClick={() => { onAsk(q.trim()); setQ(''); }}>Ask the AI this question</button></p>}
          </section>
        </div>
      ) : subject ? (
        <div className="hd-w hd-body">
          <div className="box">{chips}
            <div className="hd-main" style={{ '--bg': subject.color }}>
              <h2>{subject.name}</h2>
              {ONE.map(([k, n, kinds]) => {
                const l = list(kinds), key = `${subject.id}-${k}`, all = open[key] || l.length <= FEW + 1;
                return l.length ? (
                  <section key={key} id={k} aria-labelledby={`g-${k}`}>
                    <h3 id={`g-${k}`}>{n}</h3>
                    <ul className="tiles">{(all ? l : l.slice(0, FEW)).map((t) => <Tile key={t.u} t={t} />)}</ul>
                    {!all && <button type="button" className="hd-more" onClick={() => setOpen({ ...open, [key]: true })}>Show all {l.length}</button>}
                  </section>
                ) : null;
              })}
              {more.map(([n, l]) => <section key={n} className="hd-lines" aria-label={n}><h3>{n}</h3><ul>{l.map(([t, u]) => <li key={u}><a href={u}>{t}</a></li>)}</ul></section>)}
            </div>
          </div>
        </div>
      ) : (
        <div className="hd-w hd-grid">
          <section className="box g-labs" id="labs" aria-labelledby="g-l">
            <div className="box-h"><h2 id="g-l">Virtual labs</h2><span><Link to="/virtual-labs/how-they-are-checked">How they are checked</Link><Link to="/virtual-labs">All {LABS.length} labs and their experiments</Link></span></div>
            {chips}
            <ul className="lab-grid">{LABS.map((t) => <li key={t.id}><a href={t.u} style={{ '--bg': t.bg, '--ink': t.ink }} onClick={() => trackEvent('tool_selected', { tool_name: t.t })}><span className="lab-art"><LabArt id={t.id} /></span><strong>{t.b}</strong><span>{t.t}</span></a></li>)}</ul>
            <div className="hd-academic">
              <div><strong>For universities, colleges and educators</strong><p>Explore institutional evaluation, classroom pilots and academic feedback for ZeroAPI’s 16 free virtual laboratories.</p></div>
              <Link to="/academic-collaboration">Explore academic collaboration <span aria-hidden="true">→</span></Link>
            </div>
          </section>

          <section className="box g-game" aria-labelledby="g-py">
            <h2 id="g-py">Learn Python around the world</h2><p>PyCompass is a game for everyone, from first steps to college level: 60 places, 360 real programs, and one spoiled line in each.</p>
            <p><a className="go" href="/pycompass/" onClick={() => trackEvent('tool_selected', { tool_name: 'PyCompass' })}>Play PyCompass</a><a href="/pycompass/lessons/">The 60 lessons</a></p>
            <img src="/images/pycompass-sisters.svg" alt="" width="250" height="170" />
          </section>

          <section className="box g-drive" id="placement" aria-labelledby="g-d">
            <h2 id="g-d">Campus drive coming?</h2><p>Sit Drive Day first: aptitude, technical and coding. It shows why you lost each mark.</p>
            <Link className="go" to="/drive-day">Take a test</Link>
            <ul>{GROUPS.find((g) => g.id === 'placement').cols[0].links.filter((l) => l.to !== '/drive-day').map((l) => <li key={l.label}><SiteLink link={l} /></li>)}</ul>
          </section>

          {children}

          <section className="box g-read" id="read" aria-labelledby="g-r">
            <div className="box-h"><h2 id="g-r">Tutorials and articles</h2><span><Link to="/tutorials">Tutorials</Link><Link to="/learn">Articles</Link></span></div>
            <ul className="box-l">{READ.slice(0, FEW - 2).map((t) => line(t, / parts?$/.test(t.w) ? t.w : 'Article'))}</ul>
          </section>

          <section className="box g-class" id="teachers" aria-labelledby="g-c">
            <div className="box-h"><h2 id="g-c">For teachers</h2><Link to="/virtual-labs">A lab for your class</Link></div>
            <ul className="box-l">{FOR_CLASS.map((l) => <li key={l.label}><SiteLink link={l}><strong>{l.label.replace(/^Syllabus: /, '')}</strong><span>{NOTES[l.label] || 'Syllabus matched to labs'}</span></SiteLink></li>)}
              <li><Link to="/drive-day"><strong>One test for a class</strong><span>The same Drive Day paper by link</span></Link></li></ul>
          </section>

          <section className="box g-more" aria-labelledby="g-p">
            <div id="practise"><h2 id="g-p">Practise</h2><ul className="pills">{PRACTISE.map(pill)}</ul>
              {open.calc ? <ul className="pills">{CALC.map(pill)}</ul> : <button type="button" className="hd-more" onClick={() => setOpen({ ...open, calc: true })}>Calculators with steps, by subject</button>}</div>
            <div id="tools"><h2>Tools</h2><ul className="pills">{TOOLS.map(pill)}</ul></div>
          </section>
        </div>
      )}
    </>
  );
}
