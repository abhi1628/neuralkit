// src/components/drive/Ticket.jsx: the hall ticket. It shows the chosen test, and after the test the result.
import { mmss, totalMs } from '../../lib/drive/paper';
const hm = (ms) => { const m = Math.round(ms / 60000), h = Math.floor(m / 60); return h ? `${h} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`; };
export default function Ticket({ c, qs, name, onName, result, only, children }) {
  const rows = [], total = (c.n || c.m) && !c.sec ? '' : hm(totalMs(c, qs));
  if (c.n) rows.push(['Aptitude', result ? `${result.right} of ${c.n} right` : `${c.n} questions, ${c.sec ? `${c.sec} seconds each` : 'no clock'}`, result && result.right / c.n]);
  if (c.m) rows.push(['Technical', result ? `${result.tech} of ${c.m} right` : `${c.m} questions, ${c.sec ? `${c.sec} seconds each` : 'no clock'}`, result && result.tech / c.m]);
  if (c.k) rows.push([only || 'Coding', result ? `${result.marks} of ${c.k * 10} marks` : `${c.k} ${c.k === 1 ? 'problem' : 'problems'}, ${c.min} minutes`, result && result.marks / (c.k * 10)]);
  return (
    <div className={`dd-ticket ${result ? 'stamped' : ''}`}>
      <div className="main">
        <p className="kind">{result ? 'Result' : 'Hall ticket'}</p>
        {onName ? <label className="who">Name <input value={name} maxLength={40} onChange={(e) => onName(e.target.value)} placeholder="Your name (optional)" autoComplete="off" /></label> : name && <p className="who">Name <strong>{name}</strong></p>}
        <table><tbody>{rows.map(([a, b, s], i) => <tr key={a}><th scope="row">{rows.length > 1 ? `Round ${i + 1}` : 'Round'}</th><td><strong>{a}</strong>{b}{s !== undefined && s !== false && result && <i className="meter" aria-hidden="true"><i style={{ width: `${Math.round(s * 100)}%` }} /></i>}</td></tr>)}</tbody></table>
      </div>
      <div className="stub">
        <p>Paper <strong className="no">{c.only ? 'Practice' : c.seed.toUpperCase()}</strong></p>
        <p>{result ? 'Time used' : 'Time'} <strong>{result ? mmss(result.ms) : total || 'As you like'}</strong></p>
        {children}
      </div>
    </div>
  );
}
