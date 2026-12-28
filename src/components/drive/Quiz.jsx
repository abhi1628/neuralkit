// src/components/drive/Quiz.jsx: round 1. One question at a time, each with its own clock, and no way back.
import { useCallback, useEffect, useRef, useState } from 'react';
import { limitOf, mmss, topicName } from '../../lib/drive/paper';
import { CodeBox, Options, Table } from './Drill';

export default function Quiz({ c, qs, run, save, onEnd }) {
  const i = run.i, q = qs[i], limit = limitOf(c, q), [pick, setPick] = useState(-1), [guess, setGuess] = useState(false), [now, setNow] = useState(run.start), head = useRef(null);
  const left = limit ? limit - (now - run.start) : 0, hurry = limit > 0 && left <= 10000;
  const next = useCallback((p) => {
    const a = [...run.a]; a[i] = { pick: p, ms: Math.min(Date.now() - run.start, limit || 36e5), ...(guess && p >= 0 ? { g: 1 } : {}) }; setPick(-1); setGuess(false);
    const r = { ...run, a, i: i + 1, start: Date.now() }; setNow(r.start); if (i + 1 >= qs.length) onEnd(r); else save(r);
  }, [run, i, limit, qs.length, save, onEnd, guess]);
  useEffect(() => { const t = setInterval(() => { const n = Date.now(); if (limit && n - run.start >= limit) next(pick); else setNow(n); }, 200); return () => clearInterval(t); }, [limit, run.start, pick, next]);
  useEffect(() => { head.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }, [i]);
  useEffect(() => {
    const k = (e) => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key.toLowerCase() === 'g') { setGuess((g) => !g); e.preventDefault(); return; } const n = q.lines ? q.options.findIndex((o) => o.t === `Line ${e.key}`) : '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase()); if (e.key.length === 1 && n >= 0) { setPick(n); e.preventDefault(); } else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && pick >= 0) { next(pick); e.preventDefault(); } };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [pick, next, q]);
  const tech = i >= c.n, first = c.m > 0 && c.n > 0 && i === c.n;
  return (
    <section className={`dd-quiz ${hurry ? 'hurry' : ''}`} aria-label={tech ? 'Technical round' : 'Round 1, aptitude'}>
      {limit > 0 && <div className="dd-bar" aria-hidden="true"><i style={{ transform: `scaleX(${Math.max(0, Math.min(1, left / limit))})` }} /></div>}
      <div className="dd-top">
        <h2 ref={head} tabIndex={-1}>Question {i + 1} <span>of {qs.length}</span></h2>
        {limit > 0 && <span className="dd-clock" role="timer" aria-label={`${Math.ceil(left / 1000)} seconds left`}>{mmss(left)}</span>}
      </div>
      <span className="dd-sr" aria-live="assertive">{hurry ? '10 seconds left' : ''}</span>
      {first && <p className="dd-note">The aptitude part is over. From here on the questions are technical.</p>}
      <p className="dd-soft">{topicName(q.topic)}</p>
      <p className="dd-q">{q.q}</p>
      {q.tb && <Table tb={q.tb} />}
      {q.code && !q.lines && <CodeBox q={q} />}
      <Options q={q} name={`q${i}`} pick={pick} onPick={setPick} />
      <label className="dd-guess"><input type="checkbox" checked={guess} onChange={(e) => setGuess(e.target.checked)} /> I’m guessing <span>Your result then shows what you really know.</span></label>
      <div className="dd-row">
        <button type="button" className="btn btn-primary" disabled={pick < 0} onClick={() => next(pick)}>{i + 1 === qs.length ? 'Save and finish the round' : 'Save and next'}</button>
        <button type="button" className="btn btn-secondary" onClick={() => next(-1)}>Leave it out</button>
        <span className="dd-soft dd-keys">{q.lines ? 'Keys: the number of the line, then Enter' : 'Keys: 1 to 4, G for a guess, then Enter'}</span>
      </div>
      <ol className="dd-seats" aria-label="Progress">{qs.map((_, k) => <li key={k} className={k === i ? 'now' : k > i ? '' : run.a[k]?.pick >= 0 ? 'full' : 'gone'}><span className="dd-sr">{`Question ${k + 1}: ${k === i ? 'now' : k > i ? 'to come' : run.a[k]?.pick >= 0 ? 'answered' : 'left out'}`}</span></li>)}</ol>
      <p className="dd-soft">There is no way back to an earlier question, as in many drives.</p>
    </section>
  );
}
