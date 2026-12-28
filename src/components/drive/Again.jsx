// src/components/drive/Again.jsx: the box on the start page with the questions that wait today, and their short session.
import { useState } from 'react';
import { MAKERS } from '../../lib/drive/make';
import { answer, clear, load, waiting } from '../../lib/drive/back';
import Drill from './Drill';
const ONCE = 12, when = (ms) => new Date(ms).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });

export default function Again() {
  const [list, setList] = useState(() => load().filter((x) => MAKERS.has(x.id))), [run, setRun] = useState(null), [res, setRes] = useState([]), due = waiting(list), n = Math.min(due.length, ONCE);
  if (!list.length && !run) return null;
  const right = res.filter(Boolean).length, next = list.length ? Math.min(...list.map((x) => x.due)) : 0;
  return (
    <section className="dd-again">
      <h2>{run ? 'Your questions are back' : due.length ? `${due.length} ${due.length === 1 ? 'question waits' : 'questions wait'} for you today` : 'Nothing waits today'}</h2>
      {run && run !== 'end' && <Drill ids={run} onAnswer={(ok, id) => { setRes((l) => [...l, ok]); setList(answer(id, ok)); }} onEnd={() => setRun('end')} />}
      {run === 'end' && <p role="status">{right} of {res.length} right. {right > 0 && 'The right ones stay away longer now. '}{right < res.length && 'The others come again tomorrow.'}</p>}
      {!run && due.length > 0 && <><p>You missed {due.length === 1 ? 'it' : 'them'} in a test or could not explain {due.length === 1 ? 'it' : 'them'}. Those with numbers have new ones.</p><button type="button" className="btn btn-primary" onClick={() => { setRes([]); setRun(due.slice(0, n).map((x) => x.id)); }}>{n < due.length ? `Answer the first ${n}` : n === 1 ? 'Answer it' : `Answer all ${n}`}</button></>}
      {run === 'end' && due.length > 0 && <div className="dd-row"><button type="button" className="btn btn-primary" onClick={() => { setRes([]); setRun(due.slice(0, n).map((x) => x.id)); }}>{due.length} more</button></div>}
      {(!run || run === 'end') && <p className="dd-soft">{list.length ? `${list.length} ${list.length === 1 ? 'question is' : 'questions are'} on your list${due.length ? '' : `, the next on ${when(next)}`}. ` : 'Your list is empty now. '}A question leaves it after three right answers, with 1, 3 and 7 days between them. {list.length > 0 && <button type="button" className="dd-link" onClick={() => { if (window.confirm('Delete the whole list?')) { setList(clear()); setRun(null); } }}>Delete the list</button>}</p>}
    </section>
  );
}
