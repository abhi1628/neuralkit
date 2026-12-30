// src/pages/SubjectLab.jsx: /virtual-labs/<subject>, one page for each lab. The texts are in src/data/subjectLabs.js.
// The experiments come from /lab-list/<lab>.json, which scripts/prerender.js writes.
import { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { CHECKS } from '../data/labChecks';
import { SUBJECT_LABS } from '../data/subjectLabs';
import { SUBJECT_PAGES } from '../data/virtualLabs';
import { PROGRAM_PAGES } from '../data/programPages';
import { VIDEOS } from '../data/labVideos';
import LabArt from '../components/LabArt';
import PageFeedback from '../components/PageFeedback';
import PageHead from '../components/PageHead';
import { Link } from 'react-router-dom';

export default function SubjectLab() {
  const { subject } = useParams(), p = SUBJECT_PAGES.find((x) => x.slug === subject), id = p?.id, [got, setGot] = useState({});
  useEffect(() => {
    if (!id) return undefined; let on = true;
    document.title = `${SUBJECT_LABS[id].title} | ZeroAPI`;
    fetch(`/lab-list/${id}.json`).then((r) => (r.ok ? r.json() : [])).then((g) => on && setGot({ id, g })).catch(() => {});
    return () => { on = false; };
  }, [id]);
  if (!p) return <Navigate to="/virtual-labs" replace />;
  const groups = got.id === id ? got.g : [], all = groups.flatMap(([, l]) => l), first = p.start.map((n) => all.find((x) => x[0] === n)).filter(Boolean), code = PROGRAM_PAGES.filter((x) => x.tool === id);
  return (
    <main className="pg vl sl">
      <PageHead back={[{ to: '/virtual-labs', label: 'All virtual labs' }]} title={p.name} color={p.bg} facts={[p.count, 'Free, no login', 'Offline after the first visit']}>{p.lede}</PageHead>
      <div className="pg-in">
        <div className="sl-open" style={{ '--bg': p.bg, '--ink': p.ink }}><a className="lab-art" href={`/${id}/`} tabIndex={-1} aria-hidden="true"><LabArt id={id} /></a><div className="vl-go"><a className="btn btn-primary" href={`/${id}/`}>Open the lab</a><a href={`/${id}/learn/`}>Chapters</a>{p.more ? <a href={`/${id}/solve/`}>{p.more} calculators</a> : null}{VIDEOS[id] ? <a href={`/${id}/#videos`}>{VIDEOS[id].v.length} videos</a> : null}<a href={`/${id}/for-teachers/`}>For teachers</a></div></div>
        <section><h2>What you do in this lab</h2>{p.about.map((t) => <p key={t}>{t}</p>)}<p>The lab is called {p.lab}.</p></section>
        <section><h2>Good to begin with</h2><ol className="sl-first">{(first.length ? first : p.start.map((n) => [n])).map(([n, run, note]) => <li key={n}>{run ? <a href={`/${id}/#run-${run}`}>{n}</a> : n}{note && <span>{note}</span>}</li>)}</ol></section>
        {groups.length > 0 && <section><h2>All experiments</h2>{groups.map(([g, l]) => <div key={g} className="sl-g"><h3>{g}</h3><ul>{l.map(([n, run]) => <li key={run}><a href={`/${id}/#run-${run}`}>{n}</a></li>)}</ul></div>)}</section>}
        {code.length > 0 && <section><h2>Read instead of run</h2><ul className="sl-code">{code.map((x) => <li key={x.slug}><a href={`/${id}/${x.dir}/${x.slug}.html`}>{x.label}</a></li>)}</ul></section>}
        <section><h2>How it was checked</h2>{CHECKS[id].text.map((t) => <p key={t}>{t}</p>)}<p>{CHECKS[id].not} <Link to="/virtual-labs/how-they-are-checked">How all labs are checked</Link>.</p></section>
        <section><h2>What it can’t do</h2><p>{p.not}</p></section>
        <section><h2>Questions</h2>{p.faq.map(([a, b]) => <div key={a}><h3>{a}</h3><p>{b}</p></div>)}</section>
        <section><h2>Other subjects</h2><ul className="pills">{SUBJECT_PAGES.filter((x) => x.id !== id).map((x) => <li key={x.id}><Link to={`/virtual-labs/${x.slug}`}>{x.short}</Link></li>)}</ul></section>
        <PageFeedback what="page" />
      </div>
    </main>
  );
}
