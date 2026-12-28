// src/components/drive/Defend.jsx: after the test an interviewer asks about the student's own answers: why, and then the next question.
// The student speaks or writes, sees a good answer, and judges himself. What he could not defend comes back on the next days.
import { useId, useMemo, useRef, useState } from 'react';
import { choose, compare } from '../../lib/drive/defend';
import { topicName } from '../../lib/drive/paper';
import { add } from '../../lib/drive/back';
import { CodeBox, Table } from './Drill';

const GRADES = [['yes', 'Yes, I said this'], ['part', 'Only a part'], ['no', 'No']];
/** One question of the interviewer: a field for the answer, then a good answer */
function Ask({ q, good, onOpen, children }) {
  const id = useId(), [t, setT] = useState(''), [open, setOpen] = useState(false), c = open && t.trim().split(/\s+/).length > 2 ? compare(t, good, q) : null;
  return (
    <div className="dd-ask">
      <label htmlFor={id}>{q}</label>
      <textarea id={id} rows={3} value={t} readOnly={open} onChange={(e) => setT(e.target.value)} placeholder="Say it aloud, or write it here." />
      {!open ? <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setOpen(true); onOpen(); }}>Compare with a good answer</button> : <div className="good" role="status"><strong>A good answer</strong>{children}
        {c && c.has.length + c.not.length > 1 && <p className="dd-soft">{c.has.length > 0 && <>You also used: {c.has.join(', ')}. </>}{c.not.length > 0 && <>Not in yours: {c.not.join(', ')}. </>}Only words are compared here. Whether yours was right is your own judgement.</p>}</div>}
    </div>
  );
}
export default function Defend({ rows }) {
  const list = useMemo(() => choose(rows), [rows]), [on, setOn] = useState(false), [k, setK] = useState(0), [step, setStep] = useState(0), [got, setGot] = useState([]), top = useRef(null);
  if (list.length < 2) return null;
  const x = list[k], grade = (g) => { const l = [...got, g]; setGot(l); if (g !== 'yes') add([x.q.id]); setK(k + 1); setStep(0); setTimeout(() => { top.current?.focus({ preventScroll: true }); top.current?.scrollIntoView({ block: 'start' }); }, 0); };
  const n = (g) => got.filter((v) => v === g).length, end = on && !x, open = got.map((g, i) => [g, list[i]]).filter(([g]) => g !== 'yes');
  return (
    <section className="dd-defend">
      <h2 ref={top} tabIndex={-1}>{end ? `You could defend ${n('yes')} of ${list.length}` : on ? `Defend your answer: ${k + 1} of ${list.length}` : 'Now defend your answers'}</h2>
      {!on && <><p>In an interview, choosing is not enough. Someone looks at your answer and asks: why? Here are {list.length} of your own answers, right and wrong ones, each with the question that usually follows.</p><button type="button" className="btn btn-primary" onClick={() => setOn(true)}>Start, about {list.length * 2} minutes</button></>}
      {on && x && <div key={k}>
        <p className="dd-soft">{topicName(x.q.topic)}</p><p className="dd-q">{x.q.q}</p>{x.q.tb && <Table tb={x.q.tb} />}{x.q.code && <CodeBox q={x.q} />}
        <p className="mine">You chose <strong>{x.q.options[x.pick].t}</strong></p>
        <Ask q={x.ok ? 'Why is that right?' : 'Are you sure? Explain it to me.'} good={`${x.q.steps.join(' ')} ${x.q.short}`} onOpen={() => setStep(1)}>
          {!x.ok && <p>“No, I have to correct myself. It is {x.q.options[x.q.answer].t}{/[.!?]$/.test(x.q.options[x.q.answer].t) ? '' : '.'}”{!x.q.lines && x.q.options[x.pick].why ? ` ${x.q.options[x.pick].why}` : ''}</p>}
          <p>{x.q.steps.join(' ')}</p></Ask>
        {step > 0 && <Ask q={x.q.next[0]} good={x.q.next[1]} onOpen={() => setStep(2)}><p>{x.q.next[1]}</p></Ask>}
        {step > 1 && <div className="dd-row" role="group" aria-label="Could you defend it?"><strong>Could you defend it?</strong>{GRADES.map(([g, t]) => <button key={g} type="button" className="btn btn-secondary btn-sm" onClick={() => grade(g)}>{t}</button>)}</div>}
      </div>}
      {end && <>{open.length ? <><p>{open.length === 1 ? 'This one comes' : 'These come'} back tomorrow on the Drive Day page:</p><ul className="dd-know">{open.map(([g, r]) => <li key={r.i}><strong>{topicName(r.q.topic)}.</strong> {r.q.q} {g === 'part' ? '(a part was missing)' : ''}</li>)}</ul></> : <p>You explained all of them. Try it with a friend who asks the questions, because speaking to a person is harder.</p>}</>}
    </section>
  );
}
