// src/components/HomeGroups.jsx: the groups Placement, Learn and For teachers on the homepage.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import SiteLink from './SiteLink';
import { SHELF, TIMETABLE, anchor } from '../data/siteGroups';
import { COUNTS, LATEST } from '../data/siteCounts';
import { LAB_TOOLS } from '../data/labTools';

const AFTER_TICKET = [
  { to: '/tools/resume-analyzer', label: 'Resume analyzer', say: 'What a recruiter and an ATS see, and what to repair.' },
  { to: '/tools/resume-builder', label: 'Resume builder', say: 'Step by step, with a file to download.' },
  { href: '/rowcall/#interview', label: 'SQL interview questions', say: 'With the usual mistake and what they ask next.' },
  { to: '/roadmaps/sde', label: 'Software engineer roadmap', say: 'What to learn first, and how long it takes.' },
];
export function PlacementLinks() {
  return <ul className="zh-w zh-four">{AFTER_TICKET.map((l) => <li key={l.label}><SiteLink link={l}>{l.label}</SiteLink><p>{l.say}</p></li>)}</ul>;
}

const CONTENTS = [
  ['/tutorials', 'Tutorials', 'Python, C++, machine learning and its maths', COUNTS.chapters, 'chapters'],
  ['/learn', 'Articles', 'One question each, with code you can run', COUNTS.articles, 'articles'],
  ['/errors', 'Error Doctor', 'What a message means and how to repair it', COUNTS.errors, 'errors'],
  ['/breakit', 'BreakIt', 'Broken programs, and you find the bug', COUNTS.challenges, 'bugs'],
  ['/roadmaps', 'Roadmaps', 'From the first step to the job', COUNTS.roadmaps, 'paths'],
];
const HELPERS = [
  ['research-summarizer', 'Research summarizer', 'A paper in five points'], ['document-summarizer', 'Document summarizer', 'PDF and Word files'], ['code-explainer', 'Code explainer', 'C, C++, Java, Python and SQL, step by step'],
  ['citation-generator', 'Citation generator', 'APA, MLA, IEEE and Chicago'], ['regex-generator', 'Regex generator', 'Describe it, then test it'], ['lablens', 'LabLens', 'A medical report in plain words'],
];
export function LearnSection() {
  return (
    <section id="learn" className="zh-learn" aria-labelledby="zh-l">
      <div className="zh-w">
        <h2 id="zh-l">What you can learn here</h2>
        <ol className="toc-l">
          {CONTENTS.map(([to, name, say, n, unit]) => <li key={to}><Link to={to}><strong>{name}</strong><span className="say">{say}</span><i aria-hidden="true" /><span className="n">{n} <small>{unit}</small></span></Link></li>)}
        </ol>
        <div className="zh-new"><h3>New articles</h3><ul>{LATEST.map(p => <li key={p.slug}><Link to={`/learn/${p.slug}`}>{p.title}</Link></li>)}</ul></div>
        <div id="tools" className="zh-help">
          <div><h3>Six helpers for assignments</h3><p>These use AI, so check what they say.</p></div>
          <ul>{HELPERS.map(([s, name, say]) => <li key={s}><Link to={`/tools/${s}`}>{name}</Link> <span>{say}</span></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

const lab = (id) => ({ ...SHELF.find((s) => s.id === id), ...LAB_TOOLS.find((t) => t.id === id) });
export function TeachersSection() {
  const [u, setU] = useState('rgpv'), T = TIMETABLE.find((t) => t.id === u);
  return (
    <section id="teachers" className="zh-teach" aria-labelledby="zh-c">
      <div className="zh-w">
        <div className="head">
          <div><h2 id="zh-c">Teaching this semester?</h2><p>Find your subject. Each one opens a page that matches the experiments of the syllabus with labs that run in class.</p></div>
          <div className="pick" role="group" aria-label="University">{TIMETABLE.map((t) => <button key={t.id} type="button" aria-pressed={u === t.id} onClick={() => setU(t.id)}>{t.name}</button>)}</div>
        </div>
        <ul className="tt">
          {T.cells.map(([code, name, id]) => <li key={code} style={{ '--bg': lab(id).bg }}><a href={`${T.page}#${anchor(code)}`}><strong>{code}</strong><span>{name}</span><small>{lab(id).name}</small></a></li>)}
        </ul>
        <p className="more">Another university? The experiments are mostly the same: <a href="/probetip/for-teachers/">see how a class works with a lab</a>, make questions with the <Link to="/tools/mcq-generator">MCQ generator</Link>, or <Link to="/contact">tell me what is missing</Link>.</p>
      </div>
    </section>
  );
}
