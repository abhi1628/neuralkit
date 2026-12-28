// src/components/drive/Report.jsx: the result. Which mistake it was, where the time went, and the same question with new numbers.
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { analyse, limitOf, marksOf, words, encode, topicName } from '../../lib/drive/paper';
import { solution } from '../../data/drive/coding';
import { show, showResult, isLarge } from '../../lib/drive/run';
import { Listing, Text } from '../ErrorPieces';
import '../errorDoctor.css';
import Ticket from './Ticket';
import Defend from './Defend';
import Drill, { CodeBox, Explain, Options, Table } from './Drill';

const FILTERS = [['wrong', 'Wrong'], ['none', 'Left out'], ['right', 'Right'], ['all', 'All']];

function Row({ x, c }) {
  const [open, setOpen] = useState(false), [again, setAgain] = useState(false), { q, pick, ms, ok, none, i } = x, lim = limitOf(c, q), head = q.code ? `${topicName(q.topic)}: ${q.q}` : q.q;
  return (
    <li className={ok ? 'ok' : none ? 'none' : 'no'}>
      <button type="button" className="dd-head" aria-expanded={open} onClick={() => setOpen(!open)}><b>{ok ? '✓' : none ? '–' : '✗'}<span className="dd-sr">{ok ? ' right' : none ? ' left out' : ' wrong'}</span></b><span className="t">{i + 1}. {head.length > 110 ? `${head.slice(0, 106).trim()}…` : head}{!ok && !none && q.options[pick].why && !open && <em>{q.options[pick].why}</em>}</span><span className="s">{words(ms)}</span></button>
      {open && <div className="dd-body">
        {head.length > 110 && <p className="dd-q">{q.q}</p>}{q.tb && <Table tb={q.tb} />}{q.code && !q.lines && <CodeBox q={q} />}
        <Options q={q} name={`r${i}`} pick={pick} onPick={() => {}} locked state={(k) => (k === q.answer ? 'right' : k === pick ? 'wrong' : '')} />
        <Explain q={q} pick={pick} />
        <p className="dd-soft">{topicName(q.topic)}. {x.g ? 'You marked it as a guess. ' : ''}You used {words(ms)}{lim ? ` of ${words(lim)}` : ''}.</p>
        {q.fixed ? null : again ? <Drill ids={[q.id]} title="The same kind with new numbers" /> : <button type="button" className="btn btn-secondary btn-sm" onClick={() => setAgain(true)}>Try it with new numbers</button>}
      </div>}
    </li>
  );
}

function CodeResult({ p, m, link }) {
  const b = m?.best, [l, setL] = useState(b?.lang && b.lang !== 'c' ? b.lang : 'python'), bad = b ? b.t.map((t, i) => ({ ...t, i })).filter((t) => !t.ok) : [], wrong = bad.filter((t) => t.st !== 'slow'), slow = bad.filter((t) => t.st === 'slow'), small = wrong.find((t) => !isLarge(p.tests[t.i]));
  return (
    <article className="dd-card">
      <h3>{p.title} <span>{marksOf(b)} of 10 marks</span></h3>
      {!b && <p>{m?.src ? 'You wrote a program, but you didn’t submit it.' : 'You didn’t submit a program.'}</p>}
      {b?.broken && <p className="dd-no">Your last program didn’t compile or start.</p>}
      {b && !b.broken && <ul className="dd-tests">{b.t.map((t, i) => <li key={i} className={t.ok ? 'ok' : 'no'}><b>{t.ok ? '✓' : '✗'} {p.tests[i][0] === 'example' ? `Example ${i + 1}` : p.tests[i][0]}</b>{!t.ok && <span> {t.st === 'slow' ? 'too slow' : t.st === 'err' ? t.msg : t.st === 'none' ? 'did not run' : 'wrong result'}</span>}</li>)}</ul>}
      {b && !b.broken && slow.length > 0 && !wrong.some((t) => t.st !== 'none') && <p className="dd-slip"><strong>Right, but too slow. </strong><Text>{p.slow}</Text></p>}
      {small && !b.broken && <div className="dd-slip"><strong>The first input on which it fails: {p.tests[small.i][0] === 'example' ? `example ${small.i + 1}` : p.tests[small.i][0]}</strong><dl>{p.sig.p.map(([n], j) => <div key={n}><dt>{n}</dt><dd>{show(p.tests[small.i][j + 1])}</dd></div>)}<div><dt>Right</dt><dd>{showResult(p.want[small.i], p.sig.r)}</dd></div><div><dt>Yours</dt><dd>{small.st === 'ok' ? showResult(small.v, p.sig.r) || '(nothing)' : small.msg || 'no result'}</dd></div></dl></div>}
      <details><summary>The idea and a solution</summary><p><Text>{p.idea}</Text></p><p><strong>Take care: </strong><Text>{p.slow}</Text></p><p><strong>Cost: </strong>{p.cost}.</p>
        <div className="dd-tabs" role="group" aria-label="Language">{[['python', 'Python'], ['java', 'Java'], ['cpp', 'C++']].map(([v, n]) => <button key={v} type="button" aria-pressed={l === v} onClick={() => setL(v)}>{n}</button>)}</div><Listing code={solution(p, l)} lang={l} label="Solution" kind="good" /></details>
      {link && <p><Link to={`/drive-day#c=${p.id}`} onClick={() => window.scrollTo(0, 0)}>Solve this problem again</Link></p>}
    </article>
  );
}

export default function Report({ c, qs, ps, run, name, onAgain, onNew }) {
  const r = useMemo(() => analyse(qs, run.a, c), [qs, run.a, c]), marks = ps.reduce((s, p) => s + marksOf(run.code[p.id]?.best), 0), [f, setF] = useState(r.wrong ? 'wrong' : r.none ? 'none' : 'all'), [copied, setCopied] = useState('');
  const list = r.rows.filter((x) => (f === 'all' ? true : f === 'wrong' ? !x.ok && !x.none : f === 'none' ? x.none : f === 'right' ? x.ok : x.cause === f)), n = { wrong: r.wrong, none: r.none, right: r.right, all: r.rows.length }, max = Math.max(1, ...r.rows.map((x) => x.ms));
  const part = (a, b) => r.rows.slice(a, b).filter((x) => x.ok).length, cause = r.causes.find((x) => x.id === f), lost = r.wrong + r.none;
  const url = `https://zeroapi.in/drive-day#p=${encode(c)}`, copy = async (t, k) => { try { await navigator.clipboard.writeText(t); setCopied(k); } catch { setCopied('no'); } setTimeout(() => setCopied(''), 2500); };
  const text = `Drive Day, paper ${c.seed.toUpperCase()}${name ? `, ${name}` : ''}\n${[c.n && `Aptitude: ${part(0, c.n)} of ${c.n} right`, c.m && `Technical: ${part(c.n, qs.length)} of ${c.m} right`, c.k && `Coding: ${marks} of ${c.k * 10} marks`].filter(Boolean).join('\n')}\nSame paper: ${url}`;
  return (
    <>
      <Ticket c={c} qs={qs} name={name} only={c.only && ps[0]?.title} result={{ right: part(0, c.n), tech: part(c.n, qs.length), marks, ms: r.ms + (run.codeMs || 0) }}><div className="dd-stamp" aria-hidden="true">{Math.round(((r.right + marks / 10) / (qs.length + c.k)) * 100)}<small>%</small></div></Ticket>
      <div className="dd-row dd-after">
        {c.only ? <button type="button" className="btn btn-primary" onClick={onAgain}>Solve it again</button> : <button type="button" className="btn btn-primary" onClick={onNew}>New paper, same pattern</button>}
        {!c.only && <button type="button" className="btn btn-secondary" onClick={() => copy(text, 'r')}>{copied === 'r' ? 'Copied' : 'Copy my result'}</button>}
        <span role="status" className="dd-soft">{copied === 'no' ? 'Copying is blocked in this browser.' : ''}</span>
      </div>
      {qs.length > 0 && <>
        {lost > 0 && <><h2>Why you lost {lost === 1 ? 'the mark' : `${lost} marks`}</h2>
        <ul className="dd-cause">{r.causes.map((x) => <li key={x.id} className={x.id}><button type="button" aria-pressed={f === x.id} onClick={() => { setF(x.id); document.getElementById('dd-yours')?.scrollIntoView({ block: 'start' }); }}><b>{x.n}</b><strong>{x.name}</strong><i aria-hidden="true"><i style={{ width: `${(x.n / lost) * 100}%` }} /></i></button><p>{x.todo}</p></li>)}</ul></>}
        <h2>What else your answers show</h2>
        <ul className="dd-tips">{r.tips.map(([a, b, t]) => <li key={a}><strong>{a}</strong> {b} {t && <Link to={`/drive-day/${t}`}>Open the topic</Link>}</li>)}</ul>
        <Defend rows={r.rows} />
        <h2>Where your time went</h2>
        <div className="dd-time" role="img" aria-label={`Time for each question. ${r.right} right, ${r.wrong} wrong, ${r.none} left out. The list below has the same numbers.`}>{r.rows.map((x) => <div key={x.i} title={`Question ${x.i + 1}: ${words(x.ms)}`} className={x.ok ? 'ok' : x.none ? 'none' : 'no'}><i style={{ height: `${Math.max(3, (x.ms / max) * 100)}%` }} /><b>{x.ok ? '✓' : x.none ? '–' : '✗'}</b></div>)}</div>
        <p className="dd-soft">One column for each question, in order. The highest is {words(max)}. ✓ right, ✗ wrong, – left out.</p>
        {r.topics.length > 1 && <details className="dd-topics"><summary>Topic by topic</summary><table><thead><tr><th scope="col">Topic</th><th scope="col">Right</th><th scope="col">Time</th></tr></thead><tbody>{r.topics.map((t) => <tr key={t.id}><th scope="row"><Link to={`/drive-day/${t.id}`}>{t.name}</Link></th><td>{t.ok} of {t.n}</td><td>{words(t.ms)}</td></tr>)}</tbody></table></details>}
        <h2 id="dd-yours">Your questions</h2>
        <div className="dd-tabs" role="group" aria-label="Show">{FILTERS.map(([k, l]) => <button key={k} type="button" aria-pressed={f === k} disabled={!n[k]} onClick={() => setF(k)}>{l} ({n[k]})</button>)}{cause && <button type="button" aria-pressed="true" onClick={() => setF('all')}>{cause.name} ({cause.n})</button>}</div>
        <ul className="dd-list">{list.map((x) => <Row key={x.i} x={x} c={c} />)}</ul>
      </>}
      {ps.length > 0 && <><h2>{ps.length > 1 ? 'Your programs' : 'Your program'}</h2>{ps.map((p) => <CodeResult key={p.id} p={p} m={run.code[p.id]} link={!c.only} />)}</>}
    </>
  );
}
