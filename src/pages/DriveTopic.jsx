// src/pages/DriveTopic.jsx: /drive-day/<topic>, the rules, solved examples and practice of one topic, and /drive-day/coding.
import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CORE, ELEC, LETTERS, TOPICS, makeQuestion } from '../lib/drive/make';
import { TOPIC_TEXT, CODING_TEXT } from '../data/drive/topics';
import { LEVELS, PROBLEMS, solution } from '../data/drive/coding';
import ANSWERS from '../data/drive/answers.json';
import Drill, { CodeBox, Table } from '../components/drive/Drill';
import { Problem } from '../components/drive/Code';
import { Listing, Text } from '../components/ErrorPieces';
import BackButton from '../components/BackButton';
import PageFeedback from '../components/PageFeedback';
import '../components/errorDoctor.css';
import '../components/drive/drive.css';

const TECH = [...CORE, ...ELEC], NUM = ['', '', '', '', '', '', 'six', 'seven', 'eight', 'nine', 'ten'];
const head = (title, description, url) => { document.title = title; document.querySelector('meta[name="description"]')?.setAttribute('content', description); document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://zeroapi.in${url}`); };
const Back = () => <BackButton to="/drive-day" style={{ marginBottom: 28 }}>Drive Day</BackButton>;

function Coding() {
  useEffect(() => head('75 Coding Problems for Campus Placement, with Solutions | ZeroAPI', '75 coding problems, from easy to hard, with the idea, the usual trap, and solutions in Python, Java and C++. Solve each one in the browser against hidden tests.', '/drive-day/coding'), []);
  return (
    <div className="dd"><div className="dd-in"><Back />
      <h1>75 coding problems for a campus drive</h1><p className="dd-lede">{CODING_TEXT.lede}</p>
      <h2>Four habits that bring marks</h2><ul className="dd-know">{CODING_TEXT.rules.map((r) => <li key={r}>{r}</li>)}</ul>
      {[1, 2, 3].map((lv) => <section key={lv}><h2>{LEVELS[lv]}: {PROBLEMS.filter((p) => p.level === lv).length} problems</h2>
      {PROBLEMS.filter((p) => p.level === lv).map((p, i) => <article className="dd-card" key={p.id} id={p.id}><h3>{i + 1}. {p.title} <span>{p.topic}</span></h3><Problem p={{ ...p, want: ANSWERS[p.id] }} /><p><Link className="btn btn-primary btn-sm" to={`/drive-day#c=${p.id}`}>Solve it</Link></p><details><summary>The idea and a solution</summary><p><Text>{p.idea}</Text></p><p><strong>Take care: </strong><Text>{p.slow}</Text></p><p><strong>Cost: </strong>{p.cost}.</p><Listing code={solution(p, 'python')} lang="python" label="Python" kind="good" /><Listing code={solution(p, 'java')} lang="java" label="Java" kind="good" /><Listing code={solution(p, 'cpp')} lang="cpp" label="C++" kind="good" /></details></article>)}</section>)}
      <PageFeedback what="page" />
    </div></div>
  );
}
export default function DriveTopic() {
  const { topic } = useParams(), t = TOPICS.find((x) => x.id === topic), x = TOPIC_TEXT[topic];
  useEffect(() => { if (t) head(TECH.includes(t) ? `${t.name}: ${t.q.length} Placement Questions with Answers | ZeroAPI` : `${t.name}: Aptitude Questions with Solutions | ZeroAPI`, TECH.includes(t) ? `${t.name} for campus drives and interviews: ${t.q.length} questions with the reason for each wrong option and what the interviewer may ask next.` : `${t.name} for campus placement tests: the rules, ${NUM[t.q.length]} solved questions, the usual mistakes, and free practice with new numbers every time.`, `/drive-day/${t.id}`); }, [t]);
  if (topic === 'coding') return <Coding />;
  if (!t) return <Navigate to="/drive-day" replace />;
  const i = TOPICS.indexOf(t), core = TECH.includes(t);
  return (
    <div className="dd"><div className="dd-in"><Back />
      <h1>{t.name}</h1><p className="dd-lede">{x.lede}</p>
      <div className="dd-two"><div><h2>The rules</h2><ul className="dd-know">{x.rules.map((r) => <li key={r}>{r}</li>)}</ul></div><div className="dd-watch"><h2>Watch out</h2><p>{x.watch}</p></div></div>
      <section className="dd-practice"><h2>Practise</h2><Drill key={t.id} ids={t.q.map((q) => q[0])} mix={core} /></section>
      <h2>{core ? `All ${t.q.length} questions` : `${NUM[t.q.length][0].toUpperCase()}${NUM[t.q.length].slice(1)} solved questions`}</h2>
      {t.q.map(([id], k) => { const q = makeQuestion(id, 'page'); return <article className="dd-card" key={id}><p className="dd-q">{k + 1}. {q.q}</p>{q.tb && <Table tb={q.tb} />}{q.lines ? <CodeBox q={q} /> : <>{q.code && <CodeBox q={q} />}<ul className={`dd-plain ${q.mono ? 'mono' : ''}`}>{q.options.map((o, j) => <li key={o.t}>{LETTERS[j]}. {o.t}</li>)}</ul></>}<details><summary>Solution</summary><p className="dd-yes">{q.lines ? '' : `${LETTERS[q.answer]}. `}{q.options[q.answer].t}</p><ol>{q.steps.map((s) => <li key={s}>{s}</li>)}</ol><p><strong>{core ? 'Remember: ' : 'Short way: '}</strong>{q.short}</p>{!q.lines && <><h4>Why the others are wrong</h4><ul>{q.options.map((o, j) => (o.why ? <li key={o.t}>{LETTERS[j]}. {o.t}: {o.why}</li> : null))}</ul></>}{q.next && <p><strong>They may ask next: </strong>{q.next[0]} {q.next[1]}</p>}</details></article>; })}
      <nav className="dd-row" aria-label="Topics">{TOPICS[i + 1] && <Link className="btn btn-secondary" to={`/drive-day/${TOPICS[i + 1].id}`}>Next topic: {TOPICS[i + 1].name}</Link>}<Link className="btn btn-primary" to="/drive-day">Take a test</Link></nav>
      <PageFeedback what="page" />
    </div></div>
  );
}
