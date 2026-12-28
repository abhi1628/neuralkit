// src/components/drive/Drill.jsx: one question with the answer right away, and the same kind again with new numbers.
import { useId, useState } from 'react';
import { LETTERS, makeQuestion } from '../../lib/drive/make';
import { rng } from '../../lib/drive/rng';
import { labLink } from '../../lib/drive/core';

export function Table({ tb }) {
  return <div className="dd-tb" tabIndex={0} role="group" aria-label="Table"><table><thead><tr>{tb.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{tb.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody></table></div>;
}
const LANG = { c: 'C', java: 'Java', python: 'Python', sql: 'SQL', pseudo: 'Pseudocode', verilog: 'Verilog', asm: '8086 assembly' };
export const CodeBox = ({ q }) => <div className="dd-code" tabIndex={0} role="group" aria-label={`Program, ${LANG[q.lang] || 'pseudocode'}`}><span>{LANG[q.lang] || 'Pseudocode'}</span><pre>{q.lines ? q.code.split('\n').map((l, k) => `${String(k + 1).padStart(2)}  ${l}`).join('\n') : q.code}</pre></div>;
/** Find the bug: each line of the program can be chosen */
function Lines({ q, name, pick, onPick, state, locked }) {
  const L = q.code.split('\n');
  return (
    <div className="dd-code dd-lines" tabIndex={locked ? 0 : undefined} role="radiogroup" aria-label="Choose the wrong line"><span>{LANG[q.lang]}</span>
      {L.map((t, k) => { const i = q.options.findIndex((o) => o.t === `Line ${k + 1}`), s = i < 0 ? '' : state?.(i) || ''; return i < 0 ? <div key={k} className="off"><b aria-hidden="true">{k + 1}</b><code>{t || ' '}</code></div> : (
        <label key={k} className={`${pick === i ? 'on' : ''} ${s}`}><input type="radio" name={name} checked={pick === i} disabled={locked && pick !== i} onChange={() => !locked && onPick(i)} /><b aria-hidden="true">{s === 'right' ? '✓' : s === 'wrong' ? '✗' : k + 1}</b><code>{t}</code>{s && <span className="dd-sr">{s === 'right' ? ' (the wrong line)' : ' (your answer, but this line is right)'}</span>}</label>); })}
    </div>
  );
}
/** Options as radio buttons. state(i) → 'right' | 'wrong' | '' after the answer */
export function Options({ q, name, pick, onPick, state, locked }) {
  if (q.lines) return <Lines {...{ q, name, pick, onPick, state, locked }} />;
  return (
    <div className={`dd-opts ${q.mono ? 'mono' : ''}`} role="radiogroup" aria-label="Options">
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
  const o = q.options[pick], lab = labLink(q.lab);
  return (
    <div className="dd-why">
      {o && !o.ok && <p className="dd-slip"><strong>{o.why && !q.lines ? 'Your mistake: ' : 'Not this one. '}</strong>{o.why || 'Compare your steps with these.'}</p>}
      <ol>{q.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <p><strong>{q.lab || q.next ? 'Remember: ' : 'Short way: '}</strong>{q.short}</p>
      {q.next && <details className="dd-next"><summary>They may ask next: {q.next[0]}</summary><p>{q.next[1]}</p></details>}
      {lab && <p><a href={lab.to} target="_blank" rel="noopener">{lab.exact ? `Try it step by step in ${lab.name}` : `See it happen in ${lab.name}`}</a> <span className="dd-soft">opens in a new tab</span></p>}
    </div>
  );
}
/** ids: question kinds that take turns. With one id it is always the same kind. With onEnd, each comes once. */
export default function Drill({ ids: list, first, title, onAnswer, onEnd, mix }) {
  const name = useId(), [k, setK] = useState(0), [pick, setPick] = useState(-1), [seed] = useState(() => first || `drill${Math.floor(Math.random() * 1e9)}`), [score, setScore] = useState([0, 0]), [ids] = useState(() => (mix ? rng(seed).shuffle(list) : list));
  const q = makeQuestion(ids[k % ids.length], `${seed}.${k}`), done = pick >= 0;
  const choose = (i) => { setPick(i); setScore(([a, b]) => [a + (i === q.answer ? 1 : 0), b + 1]); onAnswer?.(i === q.answer, q.id); };
  return (
    <div className="dd-drill">
      {title && <h3>{title}</h3>}
      <p className="dd-q">{q.q}</p>
      {q.tb && <Table tb={q.tb} />}
      {q.code && !q.lines && <CodeBox q={q} />}
      <Options q={q} name={name} pick={pick} onPick={choose} locked={done} state={(i) => (done ? (i === q.answer ? 'right' : i === pick ? 'wrong' : '') : '')} />
      <div aria-live="polite">{done && <><p className={pick === q.answer ? 'dd-yes' : 'dd-no'}>{pick === q.answer ? 'Right.' : `The answer is ${q.options[q.answer].t}${/[.!?]$/.test(q.options[q.answer].t) ? '' : '.'}`}</p><Explain q={q} pick={pick} /></>}</div>
      {done && <div className="dd-row"><button type="button" className="btn btn-primary" onClick={() => { if (onEnd && k + 1 >= ids.length) { onEnd(); return; } setK(k + 1); setPick(-1); }}>{onEnd && k + 1 >= ids.length ? 'Finish' : ids.length > 1 ? 'Next question' : 'Same kind, new numbers'}</button>{score[1] > 1 && <span className="dd-soft">{score[0]} of {score[1]} right</span>}</div>}
    </div>
  );
}
