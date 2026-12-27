// src/components/HomeDirectory.jsx: the homepage. Search and a piece of a lab on top, then all pages of the site by subject.
// The tiles come from src/data/catalog.js, which scripts/gen-catalog.mjs writes before every build. /search.json (all pages) is written by scripts/prerender.js.
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { TILES } from '../data/catalog';
import { SUBJECTS } from '../data/subjects';
import LabPeek from './LabPeek';
import Tile, { Go } from './Tile';
import { inApp } from '../lib/siteUi';

// The groups of tiles. One subject has only a few labs and tools, so there everything to do stands together.
const ALL = [['labs', 'Virtual labs', ['labs']], ['practise', 'Practise', ['practise']], ['read', 'Read', ['read']], ['tools', 'Tools', ['tools']]];
const ONE = [['do', 'Do it yourself', ['labs', 'practise', 'tools']], ['read', 'Read', ['read']]];
const FEW = 6;
const ERRORISH = /error|exception|traceback|fatal|undefined|segmentation|warning|expected|cannot|not found|denied|invalid|unterminated|ora-\d|\n/i;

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

  return (
    <>
      <section className="hd-top hd-w" aria-labelledby="hd-t">
        <div>
          <h1 id="hd-t">The engineering lab that never closes.</h1>
          <form role="search" className="hd-search" onSubmit={(e) => { e.preventDefault(); if (errorText && !results.some((r) => r.p > 6)) doctor(); else if (results[0]) (inApp(results[0].u) ? navigate(results[0].u) : window.location.assign(results[0].u)); }}>
            <label htmlFor="hd-q">Find a lab, program or lesson on this site</label>
            <input id="hd-q" type="search" value={q} autoComplete="off" spellCheck={false} onFocus={need} onPaste={(e) => { const t = e.clipboardData.getData('text'); setPasted(t.includes('\n') ? t.slice(0, 6000) : ''); }} onChange={(e) => { need(); if (!e.target.value) setPasted(''); setQ(e.target.value); }} placeholder="linked list, half adder, deadlock" aria-describedby="hd-say" />
            <p id="hd-say" className="hd-say">Searches ZeroAPI only, not the web. Error messages work too.</p>
          </form>
          <p>Free virtual labs, tutorials and tests for engineering students. No login, nothing to install.</p>
          <p className="hd-by">Built by Prof. Abhishek Singh, computer science faculty, Jabalpur.{visitorStats?.value ? ` ${Number(visitorStats.value).toLocaleString('en-IN')} visits so far.` : ''}</p>
        </div>
        {!q.trim() && <LabPeek />}
      </section>

      {!q.trim() && children}

      <div className="hd-w hd-body">
        {q.trim() ? (
          <section className="hd-found" aria-labelledby="hd-f">
            <h2 id="hd-f" aria-live="polite">{!results.length && !pages.length && !errorText ? 'Searching' : results.length ? `${results.length === 24 ? 'Best 24' : results.length} ${results.length === 1 ? 'result' : 'results'} for “${q.trim().slice(0, 60)}”` : `Nothing found for “${q.trim().slice(0, 60)}”`}</h2>
            {errorText && <button type="button" className="btn btn-primary" onClick={doctor}>Explain this error in Error Doctor</button>}
            <ul>{results.map((r) => <li key={r.u}><Go u={r.u}><strong>{r.t}</strong><span>{r.n}</span></Go></li>)}</ul>
            {askable && !errorText && (pages.length > 0) && <p>{results.length ? 'Not what you meant?' : 'ZeroAPI has no page with these words.'} <button type="button" className="hd-more" onClick={() => { onAsk(q.trim()); setQ(''); }}>Ask the AI this question</button></p>}
          </section>
        ) : (
          <>
            <nav className="hd-subjects" aria-label="Subjects"><ul>
              <li><Link to={url()} preventScrollReset aria-current={subject ? undefined : 'true'}>All subjects</Link></li>
              {SUBJECTS.map((s) => <li key={s.id} style={{ '--bg': s.color }}><Link to={url(s.id)} preventScrollReset aria-current={subject === s ? 'true' : undefined}>{s.name}</Link></li>)}
            </ul></nav>
            <div className="hd-main" style={subject && { '--bg': subject.color }}>
              <h2>{subject ? subject.name : 'All subjects'}</h2>
              {(subject ? ONE : ALL).map(([k, n, kinds]) => {
                const l = list(kinds), key = `${subject?.id}-${k}`, all = k === 'labs' || open[key] || l.length <= FEW + 1;
                return l.length ? (
                  <section key={key} id={k} aria-labelledby={`g-${k}`}>
                    <h3 id={`g-${k}`}>{n}</h3>
                    <ul className="tiles">{(all ? l : l.slice(0, FEW)).map((t) => <Tile key={t.u} t={t} />)}
                    </ul>
                    {k === 'labs' && <p className="hd-miss">Is a lab missing for your subject? <Link to="/contact">Tell me which one</Link></p>}
                    {!all && <button type="button" className="hd-more" onClick={() => setOpen({ ...open, [key]: true })}>Show all {l.length}</button>}
                  </section>
                ) : null;
              })}
              {more.map(([n, l]) => <section key={n} className="hd-lines" aria-label={n}><h3>{n}</h3><ul>{l.map(([t, u]) => <li key={u}><a href={u}>{t}</a></li>)}</ul></section>)}
            </div>
          </>
        )}
      </div>
    </>
  );
}
