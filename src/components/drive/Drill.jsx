// src/components/drive/Drill.jsx: one question with the answer right away, and the same kind again with new numbers.
import { useId, useState } from 'react';
import { LETTERS, makeQuestion } from '../../lib/drive/make';

export function Table({ tb }) {
  return <div className="dd-tb" tabIndex={0} role="group" aria-label="Table"><table><thead><tr>{tb.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{tb.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody></table></div>;
}
/** Options as radio buttons. state(i) → 'right' | 'wrong' | '' after the answer */
export function Options({ q, name, pick, onPick, state, locked }) {
  return (
    <div className="dd-opts" role="radiogroup" aria-label="Options">
      {q.options.map((o, i) => { const s = state?.(i) || ''; return (
        <label key={o.t} className={`dd-opt ${pick === i ? 'on' : ''} ${s}`}>
          <input type="radio" name={name} checked={pick === i} disabled={locked && pick !== i} onChange={() => !locked && onPick(i)} />
          <b aria-hidden="true">{s === 'right' ? '✓' : s === 'wrong' ? '✗' : LETTERS[i]}</b><span>{o.t}{s && <span className="dd-sr">{s === 'right' ? ' (right answer)' : ' (your answer, wrong)'}</span>}</span>
        </label>); })}
    </div>
  );
}
/** Why the chosen option is wrong, the steps and the short way */
export function Explain({ q, pick }) {
  const o = q.options[pick];
  return (
    <div className="dd-why">
      {o && !o.ok && <p className="dd-slip"><strong>{o.why ? 'Your mistake: ' : 'Not this one. '}</strong>{o.why || 'Compare your steps with these.'}</p>}
      <ol>{q.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <p><strong>Short way: </strong>{q.short}</p>
    </div>
  );
}
/** ids: question kinds that take turns. With one id it is always the same kind. */
export default function Drill({ ids, first, title, onAnswer }) {
  const name = useId(), [k, setK] = useState(0), [pick, setPick] = useState(-1), [seed] = useState(() => first || `drill${Math.floor(Math.random() * 1e9)}`), [score, setScore] = useState([0, 0]);
  const q = makeQuestion(ids[k % ids.length], `${seed}.${k}`), done = pick >= 0;
  const choose = (i) => { setPick(i); setScore(([a, b]) => [a + (i === q.answer ? 1 : 0), b + 1]); onAnswer?.(i === q.answer); };
  return (
    <div className="dd-drill">
      {title && <h3>{title}</h3>}
      <p className="dd-q">{q.q}</p>
      {q.tb && <Table tb={q.tb} />}
      <Options q={q} name={name} pick={pick} onPick={choose} locked={done} state={(i) => (done ? (i === q.answer ? 'right' : i === pick ? 'wrong' : '') : '')} />
      <div aria-live="polite">{done && <><p className={pick === q.answer ? 'dd-yes' : 'dd-no'}>{pick === q.answer ? 'Right.' : `The answer is ${q.options[q.answer].t}.`}</p><Explain q={q} pick={pick} /></>}</div>
      {done && <div className="dd-row"><button type="button" className="btn btn-primary" onClick={() => { setK(k + 1); setPick(-1); }}>{ids.length > 1 ? 'Next question' : 'Same kind, new numbers'}</button>{score[1] > 1 && <span className="dd-soft">{score[0]} of {score[1]} right</span>}</div>}
    </div>
  );
}
