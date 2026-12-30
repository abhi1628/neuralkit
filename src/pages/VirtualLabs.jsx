// src/pages/VirtualLabs.jsx: /virtual-labs, all labs by subject with their experiments. The texts are in src/data/virtualLabs.js.
// The names of the experiments come from /lab-list.json, which scripts/prerender.js writes.
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FIELDS, SUBJECT_PAGES, TEXT, VLABS } from '../data/virtualLabs';
import { INTRO, VIDEOS } from '../data/labVideos';
import LabArt from '../components/LabArt';
import PageFeedback from '../components/PageFeedback';
import SiteLink from '../components/SiteLink';

const words = (q) => q.toLowerCase().split(/\s+/).filter(Boolean);
export default function VirtualLabs() {
  const [field, setField] = useState(''), [q, setQ] = useState(''), [all, setAll] = useState(null), [open, setOpen] = useState({});
  useEffect(() => { document.title = TEXT.title; fetch('/lab-list.json').then((r) => (r.ok ? r.json() : {})).then(setAll).catch(() => setAll({})); }, []);
  const w = words(q), hit = (t) => w.every((x) => t.toLowerCase().includes(x));
  const list = useMemo(() => VLABS.filter((l) => !field || l.field === field).map((l) => { const ex = all?.[l.id] || [], h = `${l.title} ${l.subject} ${l.name}`; return { l, ex: !w.length || hit(h) ? ex : ex.filter(([n, , g]) => hit(`${n} ${g}`)), own: !w.length || hit(h) }; }).filter((x) => x.own || x.ex.length), [field, q, all]); // eslint-disable-line react-hooks/exhaustive-deps
  const found = w.length ? list.reduce((s, x) => s + x.ex.length, 0) : 0;
  return (
    <main className="pg vl">
      <section className="hd-top hd-w" aria-labelledby="vl-t">
        <h1 id="vl-t">{TEXT.h1}</h1><p>{TEXT.lede} <a className="vl-vid" href={`https://www.youtube.com/watch?v=${INTRO.id}`} target="_blank" rel="noopener">See them all in one video ({INTRO.time})</a></p>
        <form role="search" className="hd-search" onSubmit={(e) => { e.preventDefault(); document.getElementById('vl-list')?.scrollIntoView({ block: 'start' }); }}><input type="search" aria-label="Find an experiment" placeholder="Search an experiment: half adder, join, TCP" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" spellCheck={false} /><button type="submit">Search</button></form>
      </section>
      <div className="hd-w" id="vl-list">
        <div className="hd-chips" role="group" aria-label="Field"><ul>{[['', 'All subjects'], ...FIELDS].map(([k, n]) => <li key={k}><button type="button" aria-pressed={field === k} onClick={() => setField(k)}>{n}</button></li>)}</ul></div>
        <p className="vl-say" role="status">{w.length ? (all ? `${found} ${found === 1 ? 'experiment' : 'experiments'} with “${q.trim().slice(0, 40)}”` : 'Loading the experiments') : ''}</p>
        <ul className="vl-list">{list.map(({ l, ex }) => { const show = w.length ? true : Boolean(open[l.id]); return (
          <li key={l.id} id={l.id} className="box" style={{ '--bg': l.bg, '--ink': l.ink }}>
            <a className="lab-art" href={`/${l.id}/`} tabIndex={-1} aria-hidden="true"><LabArt id={l.id} /></a>
            <div>
              <h2><Link to={`/virtual-labs/${SUBJECT_PAGES.find((x) => x.id === l.id).slug}`}>{l.subject}</Link></h2><p>{l.about}</p>
              <div className="vl-go"><a className="btn btn-primary" href={`/${l.id}/`}>Open {l.name}</a><a href={`/${l.id}/learn/`}>Chapters</a>{l.more ? <a href={`/${l.id}/solve/`}>{l.more} calculators</a> : null}{VIDEOS[l.id] ? <a href={`/${l.id}/#videos`}>{VIDEOS[l.id].v.length} videos</a> : null}<a href={`/${l.id}/for-teachers/`}>For teachers</a></div>
              {ex.length > 0 && (w.length ? <ul className="vl-ex">{ex.slice(0, 12).map(([n, i]) => <li key={i}><a href={`/${l.id}/#run-${i}`}>{n}</a></li>)}</ul>
                : <details open={show} onToggle={(e) => { const o = e.currentTarget.open; setOpen((s) => (Boolean(s[l.id]) === o ? s : { ...s, [l.id]: o })); }}><summary>{l.count.split(',')[0]}</summary>{show && <ul className="vl-ex">{ex.map(([n, i]) => <li key={i}><a href={`/${l.id}/#run-${i}`}>{n}</a></li>)}</ul>}</details>)}
              {w.length > 0 && ex.length > 12 && <p className="vl-say">And {ex.length - 12} more in {l.name}.</p>}
            </div>
          </li>); })}</ul>
        {!list.length && all && <p className="vl-none">No experiment has these words. <a href="/contact">Tell me which one is missing</a>.</p>}
        <div className="vl-two">
          <section className="box"><h2>By syllabus</h2><p>{TEXT.sylLede}</p><ul className="box-l">{TEXT.syl.map(([u, t, n]) => <li key={u}><SiteLink link={u === '/contact' ? { to: u } : { href: u }}><strong>{t}</strong><span>{n}</span></SiteLink></li>)}</ul></section>
          <section className="box"><h2>For your college</h2><p>{TEXT.college}</p><p>Choose “For teachers” at a lab above, or <a href="/contact">write to me</a>.</p></section>
        </div>
        <section className="vl-faq"><h2>Questions</h2>{TEXT.faq.map(([a, b]) => <div key={a}><h3>{a}</h3><p>{b}</p></div>)}</section>
        <p className="vl-own">Each lab was compared with a tool that engineers use, such as ngspice, gcc or PyTorch: <Link to="/virtual-labs/how-they-are-checked">how these labs are checked</Link>.</p>
        <p className="vl-own">{TEXT.own}</p>
        <PageFeedback what="page" />
      </div>
    </main>
  );
}
