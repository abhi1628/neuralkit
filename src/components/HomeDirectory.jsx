// src/components/HomeDirectory.jsx: the homepage. Search and a piece of a lab on top, then all pages of the site by subject.
// The tiles come from src/data/catalog.js, which scripts/gen-catalog.mjs writes before every build. /search.json (all pages) is written by scripts/prerender.js.
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { TILES, IN_SUBJECT } from '../data/catalog';
import { SUBJECTS } from '../data/subjects';
import LabPeek from './LabPeek';
import LabArt from './LabArt';
import { trackEvent } from '../utils';

const KINDS = [['labs', 'Labs'], ['practise', 'Practise'], ['read', 'Read'], ['tools', 'Tools']];
const FEW = 8;
const isNew = (d) => d && Date.now() - new Date(d) < 14 * 864e5;
const inApp = (u) => /^\/(learn|tutorials|roadmaps|errors|breakit|playground|drive-day|lab-programs|tools)(\/|$)/.test(u);
const Go = ({ u, children, ...rest }) => (inApp(u) ? <Link to={u} {...rest}>{children}</Link> : <a href={u} {...rest}>{children}</a>);
const ERRORISH = /error|exception|traceback|fatal|undefined|segmentation|warning|expected|cannot|not found|denied|invalid|unterminated|ora-\d|\n/i;

function Tile({ t }) {
  const color = t.bg || (SUBJECTS.find((s) => t.s[0] === s.id) || {}).color || '#047857';
  return (
    <li><Go u={t.u} className={`tile k-${t.k}`} style={{ '--bg': color, '--ink': t.ink }} onClick={() => t.k !== 'read' && trackEvent('tool_selected', { tool_name: t.t })}>
      <span className="tile-top">{t.k === 'labs' ? <LabArt id={t.id} /> : <span aria-hidden="true">{t.w}</span>}{isNew(t.d) && <em>New</em>}</span>
      <strong>{t.t}</strong>{t.a && <small>{t.a}</small>}<span className="q">{t.q}</span>
    </Go></li>
  );
}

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
  const subject = SUBJECTS.find((s) => s.id === params.get('subject')), kind = KINDS.find(([k]) => k === params.get('show'))?.[0];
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
  const url = (s, k) => { const p = new URLSearchParams(); if (s) p.set('subject', s); if (k) p.set('show', k); return p.size ? `/?${p}` : '/'; };
  const list = (k) => {
    const l = inSubject.filter((t) => t.k === k);
    if (k !== 'read') return l;
    // Under Everything: the tutorial series, then the newest articles, then the rest.
    return subject ? [...l.filter((t) => t.u.endsWith('/learn/')), ...l.filter((t) => !t.u.endsWith('/learn/'))] : l;
  };

  const few = subject && !kind && inSubject.length < 13; // a small subject is one group without headings

  return (
    <>
      <section className="hd-top hd-w" aria-labelledby="hd-t">
        <div>
          <h1 id="hd-t">The engineering lab that never closes.</h1>
          <form role="search" className="hd-search" onSubmit={(e) => { e.preventDefault(); if (errorText && !results.some((r) => r.p > 6)) doctor(); else if (results[0]) (inApp(results[0].u) ? navigate(results[0].u) : window.location.assign(results[0].u)); }}>
            <label htmlFor="hd-q">Search a topic, or paste an error message</label>
            <input id="hd-q" type="search" value={q} autoComplete="off" spellCheck={false} onFocus={need} onPaste={(e) => { const t = e.clipboardData.getData('text'); setPasted(t.includes('\n') ? t.slice(0, 6000) : ''); }} onChange={(e) => { need(); if (!e.target.value) setPasted(''); setQ(e.target.value); }} placeholder="deadlock, half adder, IndexError" />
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
            {askable && !errorText && (pages.length > 0) && <p>{results.length ? 'Not what you meant?' : 'No page has these words.'} <button type="button" className="hd-more" onClick={() => { onAsk(q.trim()); setQ(''); }}>Ask the AI this question</button></p>}
          </section>
        ) : (
          <>
            <nav className="hd-subjects" aria-label="Subjects"><ul>
              <li><Link to={url('', kind)} preventScrollReset aria-current={subject ? undefined : 'true'}>Everything</Link></li>
              {SUBJECTS.map((s) => <li key={s.id} style={{ '--bg': s.color }}><Link to={url(s.id, kind)} preventScrollReset aria-current={subject === s ? 'true' : undefined}>{s.name} <small>{IN_SUBJECT[s.id]}</small></Link></li>)}
            </ul></nav>
            <div className="hd-main">
              <div className="hd-kinds" role="group" aria-label="Kind of page">
                {[['', 'All'], ...KINDS].map(([k, n]) => { const c = k ? inSubject.filter((t) => t.k === k).length : inSubject.length; return c ? <Link key={n} to={url(subject?.id, k)} aria-current={(kind || '') === k ? 'true' : undefined}>{n}{k && <> <small>{c}</small></>}</Link> : null; })}
              </div>
              {few ? <section aria-label={subject.name}><ul className="tiles">{KINDS.flatMap(([k]) => list(k)).map((t) => <Tile key={t.u} t={t} />)}</ul></section> : KINDS.filter(([k]) => !kind || k === kind).map(([k, n]) => {
                const l = list(k), key = `${subject?.id}-${k}`, all = kind || open[key] || l.length <= FEW + 1;
                return l.length ? (
                  <section key={key} id={k} aria-labelledby={`g-${k}`}>
                    <h2 id={`g-${k}`}>{n}</h2>
                    <ul className="tiles">{(all ? l : l.slice(0, FEW)).map((t) => <Tile key={t.u} t={t} />)}
                      {k === 'labs' && !subject && <li><Link to="/contact" className="tile ask"><strong>Which lab is missing?</strong><span className="q">Tell me the subject and I will look at it.</span></Link></li>}
                    </ul>
                    {!all && <button type="button" className="hd-more" onClick={() => setOpen({ ...open, [key]: true })}>Show all {l.length}</button>}
                  </section>
                ) : null;
              })}
              {!kind && more.map(([n, l]) => <section key={n} className="hd-lines" aria-label={n}><h2>{n}</h2><ul>{l.map(([t, u]) => <li key={u}><a href={u}>{t}</a></li>)}</ul></section>)}
              {kind && !inSubject.some((t) => t.k === kind) && <p className="hd-none">Nothing here yet. <Link to={url(subject?.id)}>Show the whole subject</Link></p>}
            </div>
          </>
        )}
      </div>
    </>
  );
}
