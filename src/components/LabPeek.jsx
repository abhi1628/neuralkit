// src/components/LabPeek.jsx: a small working piece of one lab at the top of the homepage. Every visit starts with the next lab, so all get the same turns.
import { useState } from 'react';
import { TILES } from '../data/catalog';
import { trackEvent } from '../utils';

const LABS = TILES.filter((t) => t.k === 'labs');
const press = (label, on, fn) => ({ role: 'button', tabIndex: 0, 'aria-label': label, 'aria-pressed': on, onClick: fn, onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } } });

function Wire() {
  const [w, set] = useState(null);
  const W = { a: ['M60 62V22H260V44', '9 V', 'This wire sits on the plus of the battery, with nothing in between.'], b: ['M260 78V90H318', '3 V', 'The same current runs through 2 kΩ and 1 kΩ, so the 1 kΩ keeps one third of the 9 V.'], c: ['M260 124V150H60V82', '0 V', 'This is the minus of the battery, the point from which we measure.'] };
  return [<svg key="s" viewBox="0 0 360 170" role="group" aria-label="A battery of 9 volts with two resistors">
    {Object.entries(W).map(([k, [d]]) => <g key={k} className={w === k ? 'hit on' : 'hit'} {...press(`${{ a: 'Top', b: 'Middle', c: 'Bottom' }[k]} wire`, w === k, () => set(k))}><path d={d} className="fat" /><path d={d} className="ln" /></g>)}
    <path d="M42 62h36M50 72h20M42 82h36" className="ln" /><path d="M260 44l-8 4 16 6-16 7 16 6-16 6 8 5M260 90l-8 4 16 6-16 6 16 6-16 6 8 6" className="ln" />
    <text x="24" y="77" textAnchor="end">9 V</text><text x="238" y="66" textAnchor="end">2 kΩ</text><text x="238" y="112" textAnchor="end">1 kΩ</text>
    {w && <g><rect x="284" y={{ a: 8, b: 76, c: 136 }[w]} width="54" height="28" rx="3" className="tag" /><text x="311" y={{ a: 28, b: 96, c: 156 }[w]} textAnchor="middle" className="tag-t">{W[w][1]}</text></g>}
  </svg>, w ? W[w][2] : 'Touch a wire to measure it.'];
}
function Adder() {
  const [a, sa] = useState(0), [b, sb] = useState(0);
  const sw = (n, v, f) => <button type="button" className={v ? 'pk-sw on' : 'pk-sw'} aria-pressed={!!v} onClick={() => f(1 - v)}>{n} = {v}</button>;
  const lamp = (n, v) => <span className={v ? 'pk-lamp on' : 'pk-lamp'}><i />{n} = {v}</span>;
  return [<div key="s" className="pk-row2"><div className="pk-stack">{sw('a', a, sa)}{sw('b', b, sb)}</div><pre>{'assign sum   = a ^ b;\nassign carry = a & b;'}</pre><div className="pk-stack">{lamp('sum', a ^ b)}{lamp('carry', a & b)}</div></div>,
    a + b === 0 ? 'Press a switch.' : a + b === 1 ? 'The first line lit sum, because a and b differ.' : 'a and b are the same, so sum is off. Both are 1, so the second line lit carry.'];
}
function Bus() {
  const [n, set] = useState(0);
  const S = [['', '--', '--', 'Press Step to run the first line.'], ['3E 05', '05', '--', '3E means “load A”. The next byte, 05, is the value.'], ['06 03', '05', '03', '06 means “load B”. Then 03 follows on the same wires.'], ['80', '08', '03', 'Only one byte: 80 means “add B to A”. The sum stays inside the processor.']][n];
  return [<div key="s" className="pk-row2"><ol className="pk-code">{['MVI A, 05', 'MVI B, 03', 'ADD B'].map((l, i) => <li key={l} className={i === n - 1 ? 'on' : ''}>{l}</li>)}</ol><div className="pk-regs"><span>A <b>{S[1]}</b></span><span>B <b>{S[2]}</b></span><span className="wide">Data bus <b>{S[0] || '--'}</b></span></div><button type="button" className="pk-sw" onClick={() => set((n + 1) % 4)}>{n === 3 ? 'Again' : 'Step'}</button></div>, S[3]];
}
function Ping() {
  const [gw, setGw] = useState(false), [sent, send] = useState(false);
  return [<div key="s"><svg viewBox="0 0 360 96" role="img" aria-label="A computer, a router and a server in a row"><path d="M58 40H302" className="ln" />{[[12, 'PC', '192.168.1.10'], [157, 'Router', '192.168.1.1'], [302, 'Server', '10.0.0.5']].map(([x, t, ip]) => <g key={t}><rect x={x} y="22" width="46" height="36" rx="4" className="box" /><text x={x + 23} y="14" textAnchor="middle">{t}</text><text x={Math.min(Math.max(x + 23, 44), 326)} y="78" textAnchor="middle" className="sm">{ip}</text></g>)}
    {sent && (gw ? <path d="M340 30l-10 11-6-6" transform="translate(-7 5)" className="yes" /> : <path d="M28 33l14 14M42 33L28 47" className="no" />)}</svg>
    <div className="pk-btns"><button type="button" className={gw ? 'pk-sw on' : 'pk-sw'} aria-pressed={gw} onClick={() => { setGw(!gw); send(false); }}>Gateway {gw ? '192.168.1.1' : 'not set'}</button><button type="button" className="pk-sw" onClick={() => send(true)}>ping 10.0.0.5</button></div></div>,
  !sent ? 'Send the ping. Then set the gateway and try again.' : gw ? 'Reply received. The PC gave the packet to the router, and the router knows both networks.' : 'It never left the PC. 10.0.0.5 is in another network, and the PC has no gateway for it.'];
}
function Rows() {
  const [r, set] = useState(null);
  const R = [['Asha', '82', 1, '82 is more than 60, so Asha stays.'], ['Ravi', '47', 0, '47 is not more than 60.'], ['Meena', 'NULL', 0, 'NULL means “not known”. NULL > 60 is not true, so the row goes, without any error.'], ['Imran', '71', 1, '71 is more than 60, so Imran stays.']];
  return [<div key="s"><pre>SELECT name FROM students WHERE marks &gt; 60;</pre><ul className="pk-rows">{R.map(([n, m, ok], i) => <li key={n}><button type="button" aria-pressed={r === i} className={ok ? '' : 'gone'} onClick={() => set(i)}><span>{n}</span><span>{m}</span><span>{ok ? 'in the result' : 'missing'}</span></button></li>)}</ul></div>, r === null ? 'Press a missing row.' : R[r][3]];
}
function Pull() {
  const [c, set] = useState(false);
  const P = [['Rule', `A member keeps at most ${c ? 2 : 3} books`, c], ['Code', `if (books >= ${c ? 2 : 3}) refuse();`, c], ['Test', c ? 'third book is issued: fails' : 'third book is issued: passes', c], ['Classes', 'Member, Book, Loan', false]];
  return [<div key="s"><ul className="pk-rows pull">{P.map(([k, v, hit]) => <li key={k} className={hit ? 'hit' : ''}><span>{k}</span><span>{v}</span></li>)}</ul><div className="pk-btns"><button type="button" className={c ? 'pk-sw on' : 'pk-sw'} aria-pressed={c} onClick={() => set(!c)}>{c ? 'Back to 3 books' : 'Change 3 books to 2'}</button></div></div>, c ? 'One number moved a line of code and broke a test. The classes stay as they are.' : 'Change the rule and see what moves.'];
}
function Lanes() {
  const [p, set] = useState([]);
  const n = (t) => p.filter((x) => x === t).length, done = p.length === 4; let c = 0; const reg = {}; p.forEach((t, i) => { if (p.indexOf(t) === i) reg[t] = c; else c = reg[t] + 1; });
  const go = (t) => set([...p, t]), step = (t) => ['read', 'write'][n(t)];
  return [<div key="s"><p className="pk-lane-h">counter = <b>{c}</b></p>{['A', 'B'].map((t) => <div key={t} className="pk-lane"><button type="button" className="pk-sw" disabled={n(t) === 2} onClick={() => go(t)}>{n(t) === 2 ? `${t} is done` : `Let ${t} ${step(t)}`}</button><span aria-hidden="true">{p.map((x, i) => <i key={i} className={x === t ? 'on' : ''}>{x === t ? (p.indexOf(t) === i ? 'read' : 'write') : ''}</i>)}</span></div>)}{p.length > 0 && <div className="pk-btns"><button type="button" className="pk-sw" onClick={() => set([])}>Again</button></div>}</div>,
    !p.length ? 'Two threads both do counter++. You are the scheduler. Can you make the result 1?' : done ? (c === 2 ? 'The result is 2, as it should be. Now let both read before one writes.' : 'The result is 1. Both read 0, so one addition is lost. This is a race condition.') : `${p.at(-1)} ${p.indexOf(p.at(-1)) === p.length - 1 ? `has read ${reg[p.at(-1)]}` : `has written ${c}`}. Who is next?`];
}
function Flow() {
  const [w, set] = useState(null);
  const L = { a: ['M56 100H140', 'Order to check', '88 of 100 orders, after about one hour.'], b: ['M164 100H238', 'Check to pack', '88 orders, after about two hours. This part is fine.'], c: ['M262 100H328', 'Pack to send', 'Packed parcels wait 3 days here. This is where orders get stuck.'], s: ['M44 88C44 24 250 24 250 88', 'Order straight to pack', '12 orders skipped the check, and nobody stopped them.'] };
  return [<svg key="s" viewBox="0 0 384 150" role="group" aria-label="The way of 100 orders: order, check, pack, send">{Object.entries(L).map(([k, [d, n]]) => <g key={k} className={`${w === k ? 'hit on' : 'hit'} l-${k}`} {...press(n, w === k, () => set(k))}><path d={d} className="fat" /><path d={d} className="ln" /></g>)}{[[44, 'Order'], [152, 'Check'], [250, 'Pack'], [340, 'Send']].map(([x, t]) => <g key={t}><circle cx={x} cy="100" r="12" className="box" /><text x={x} y="136" textAnchor="middle">{t}</text></g>)}</svg>, w ? L[w][2] : 'Touch a line of the map.'];
}
function Chain() {
  const [p, set] = useState([]);
  const has = (k) => p.includes(k), lost = p[0] === 'b', B = ({ x, y, t, on }) => <g><rect x={x} y={y} width="34" height="30" className="box" style={on ? { fill: '#ffd640' } : undefined} /><rect x={x + 34} y={y} width="22" height="30" className="box" /><text x={x + 17} y={y + 20} textAnchor="middle">{t}</text></g>;
  return [<div key="s"><svg viewBox="0 0 360 122" role="img" aria-label={lost ? 'The list 10, 30. The nodes 40 and 50 are lost.' : has('b') ? 'The list 10, 30, 40, 50' : 'The list 10, 40, 50 and a new node 30'}><B x={10} y={12} t="10" /><g opacity={lost ? 0.35 : 1}><B x={180} y={12} t="40" /><B x={290} y={12} t="50" /><path d="M225 27H280" className="ln" /><path d="M279 21l11 6-11 6z" className="tag" /></g><B x={96} y={80} t="30" on />
    {!has('b') && <><path d="M55 27H170" className="ln" /><path d="M169 21l11 6-11 6z" className="tag" /></>}{has('b') && <><path d="M55 27L104 71" className="ln" /><path d="M112 80l-13-5 7-9z" className="tag" /></>}{has('a') && !lost && <><path d="M141 95L193 51" className="ln" /><path d="M202 43l-5 12-8-9z" className="tag" /></>}{lost && <text x="262" y="66" textAnchor="middle" className="sm">nobody points here</text>}</svg>
    <div className="pk-btns"><button type="button" className="pk-sw" disabled={has('a') || lost} onClick={() => set([...p, 'a'])}>new-&gt;next = p-&gt;next</button><button type="button" className="pk-sw" disabled={has('b')} onClick={() => set([...p, 'b'])}>p-&gt;next = new</button>{p.length > 0 && <button type="button" className="pk-sw" onClick={() => set([])}>Again</button>}</div></div>,
  !p.length ? 'Put 30 between 10 and 40. Which line must run first?' : lost ? '40 and 50 are lost. The only arrow to them was overwritten.' : p.length === 1 ? 'Good. 30 knows its next one, and nothing is lost yet.' : 'Right: 10, 30, 40, 50. In this order no node is lost.'];
}
function Automaton() {
  const [w, set] = useState('');
  const at = ['none', 'one', 'two', 'three'], step = (q, c) => (q === 3 ? 3 : c === '1' ? q + 1 : 0); let q = 0; const seen = [0]; for (const c of w) { q = step(q, c); seen.push(q); }
  const X = [40, 133, 226, 319], yes = q === 3;
  return [<div key="s"><svg viewBox="0 0 360 112" role="img" aria-label={`A machine with four states. It is in the state ${at[q]}.`}><path d="M59 66H112M152 66H205M245 66H298" className="ln" /><path d="M105 60l12 6-12 6zM198 60l12 6-12 6zM291 60l12 6-12 6z" className="tag" />{[86, 179, 272].map((x) => <text key={x} x={x} y="58" textAnchor="middle">1</text>)}<path d="M30 48C18 14 62 14 50 48M126 48C110 22 70 22 54 50M220 47C190 2 90 2 48 48" className="ln" style={{ strokeWidth: 1.6 }} /><text x="133" y="10" textAnchor="middle" className="sm">0</text>
    {X.map((x, i) => <g key={x}><circle cx={x} cy="66" r="20" className="box" style={i === q ? { fill: i === 3 ? '#8fe0a0' : '#ff9ecb' } : undefined} />{i === 3 && <circle cx={x} cy="66" r="15.5" className="box" style={{ fill: 'none', strokeWidth: 1.6 }} />}<text x={x} y="106" textAnchor="middle" className="sm">{at[i]}</text></g>)}</svg>
    <div className="pk-btns"><button type="button" className="pk-sw" disabled={w.length > 11} onClick={() => set(`${w}0`)}>Read 0</button><button type="button" className="pk-sw" disabled={w.length > 11} onClick={() => set(`${w}1`)}>Read 1</button>{w && <button type="button" className="pk-sw" onClick={() => set('')}>Again</button>}</div></div>,
  !w ? 'It wants three 1s in a row. Feed it, letter by letter.' : yes ? `${w} is accepted: 111 is in it, and nothing can change that any more.` : w.endsWith('0') && seen.at(-2) > 0 ? `${w}: the 0 breaks the row. Back to the start.` : `${w}: refused so far. The machine only remembers how many 1s stand at the end: ${q}.`];
}
const TRAIN = [0.95, 0.62, 0.42, 0.29, 0.2, 0.13, 0.08, 0.04], FRESH = [0.97, 0.68, 0.51, 0.42, 0.4, 0.47, 0.58, 0.72];
function Curve() {
  const [n, set] = useState(0), X = (i) => 60 + i * 30, Y = (v) => 14 + (1 - v) * 82, line = (a) => `M${a.slice(0, n + 1).map((v, i) => `${X(i)} ${Y(v).toFixed(1)}`).join('L')}`;
  return [<div key="s"><svg viewBox="0 0 360 122" role="img" aria-label={`After ${n * 10} rounds the loss is ${TRAIN[n]} on training rows and ${FRESH[n]} on new rows`}><path d="M46 8V100H344" className="ln" />
    <path d={line(TRAIN)} className="ln" /><path d={line(FRESH)} className="ln" style={{ stroke: '#e2341d', strokeDasharray: '7 4' }} /><circle cx={X(n)} cy={Y(TRAIN[n])} r="5" className="tag" /><circle cx={X(n)} cy={Y(FRESH[n])} r="6" style={{ fill: '#e2341d' }} />
    <text x="38" y="20" textAnchor="end" className="sm">loss</text><text x="344" y="117" textAnchor="end" className="sm">{n * 10} rounds of training</text>{n > 3 && <><text x={X(n) + 11} y={Y(TRAIN[n]) + 4} className="sm">training rows</text><text x={X(n) + 11} y={Y(FRESH[n]) + 4} className="sm">new rows</text></>}</svg>
    <div className="pk-btns"><button type="button" className="pk-sw" disabled={n === 7} onClick={() => set(n + 1)}>Train 10 more rounds</button>{n > 0 && <button type="button" className="pk-sw" onClick={() => set(n - 1)}>Go back</button>}</div></div>,
  n === 0 ? 'The model knows nothing yet. Train it, and stop at the right moment.' : n < 4 ? 'Both lines fall. It is learning something useful.' : n === 4 ? 'Stop here? New rows are guessed best now.' : n < 7 ? 'The black line still falls, but new rows get worse. It learns the rows by heart.' : 'Nearly perfect on training rows, and bad on new ones. That is overfitting.'];
}
const STAGE = [['Words', ['y', '=', 'a', '+', 'b', '*', '60', ';']], ['Tree', null], ['Three-address code', ['t1 = b * 60', 't2 = a + t1', 'y = t2']], ['Machine code', ['LD R1, b', 'MUL R1, R1, #60', 'LD R2, a', 'ADD R1, R1, R2', 'ST y, R1']]];
function Line() {
  const [n, set] = useState(0), [name, L] = STAGE[n], node = (x, y, t) => <g key={t + x}><circle cx={x} cy={y} r="12" className="tag" style={{ fill: '#fff', stroke: 'currentColor' }} /><text x={x} y={y + 4.5} textAnchor="middle" className="sm">{t}</text></g>;
  return [<div key="s"><svg viewBox="0 0 360 122" role="img" aria-label={`${name} of y = a + b * 60: ${L ? L.join('   ') : 'a plus the product of b and 60'}`}><text x="12" y="18" className="sm" style={{ fontWeight: 700 }}>{name}</text>
    {n === 0 && L.map((t, i) => <g key={i}><rect x={12 + i * 42} y="46" width="36" height="30" rx="3" style={{ fill: /[a-z]/.test(t) ? '#93e6c4' : /\d/.test(t) ? '#f3d3f7' : '#e4ebe8' }} /><text x={30 + i * 42} y="66" textAnchor="middle">{t}</text></g>)}
    {n === 1 && <><path d="M140 26L96 52M140 26L196 52M196 52L156 82M196 52L236 82" className="ln" />{node(140, 24, '=')}{node(96, 54, 'y')}{node(196, 54, '+')}{node(156, 84, 'a')}<path d="M236 84L210 108M236 84L266 108" className="ln" />{node(236, 82, '*')}{node(206, 109, 'b')}{node(270, 109, '60')}</>}
    {n > 1 && L.map((t, i) => <text key={t} x="12" y={42 + i * 17}>{t}</text>)}</svg>
    <div className="pk-btns"><button type="button" className="pk-sw" onClick={() => set((n + 1) % 4)}>{n === 3 ? 'From the start' : 'Next step'}</button></div></div>,
  ['The compiler first cuts  y = a + b * 60;  into words.', '* lies deeper in the tree than +, so it is calculated first.', 'Now there is only one operation in each line.', 'Two registers are enough. Open the lab and take a line of your own.'][n]];
}
const HASH = [['4a1f', '08c3', '5be9'], ['4a1f', 'e27d', '5be9']], ST = (x) => `M${x} 58C${x + 34} 36 ${x + 104} 8 ${x + 104} 58S${x + 34} 80 ${x} 58Z`;
function Stitch() {
  const [c, set] = useState(0), W = [['1', 'Asha pays Bela 5', true], ['2', c ? 'Bela pays Mallory 90' : 'Bela pays Asha 9', !c], ['3', 'Chirag pays Bela 2', !c]];
  return [<div key="s"><svg viewBox="0 0 360 122" role="img" aria-label={c ? 'Block 2 was changed. Its hash is another one, so block 3 points to nothing.' : 'Three blocks, each one points to the hash of the one before.'}>{W.map(([n, t, ok], i) => { const x = 8 + i * 92 + (c && i > 1 ? 40 : 0); return <g key={n}><path d={ST(x)} style={{ fill: 'none', stroke: ok ? ['#e79a12', '#2b8fd6', '#2f9e63'][i] : '#c4161c', strokeWidth: 7 }} /><text x={x + 62} y="56" textAnchor="middle" style={{ fontWeight: 700 }}>{n}</text><text x={x + 62} y="71" textAnchor="middle" className="sm">{HASH[c][i]}</text></g>; })}<text x="8" y="112" className="sm">{`Block 2: ${W[1][1]}`}</text></svg>
    <div className="pk-btns"><button type="button" className="pk-sw" onClick={() => set(1 - c)}>{c ? 'Undo it' : 'Change block 2'}</button></div></div>, c ? 'The hash of block 2 is e27d now, but block 3 still says 08c3. Every node refuses it.' : 'Each block carries the hash of the one before. Change an old payment and look at the chain.'];
}
/* A vernier: the slide moves, the visitor reads it */
function Vernier() {
  const [i, set] = useState(0), [open, show] = useState(false), v = [23.4, 41.7, 8.6, 35.2][i % 4], m = Math.floor(v), k = Math.round((v - m) * 10), X = (q) => 40 + (q - m + 2) * 20;
  return [<div key="s"><svg viewBox="0 0 360 122" role="img" aria-label={`A vernier. The main line before the zero is ${m} millimetres, vernier line ${k} meets a main line`}><path d="M0 58H360" className="ln" />{Array.from({ length: 19 }, (_, j) => m - 4 + j).map((q) => <g key={q}><path d={`M${X(q)} 58V${q % 10 === 0 ? 28 : q % 5 === 0 ? 36 : 44}`} className="ln" style={{ strokeWidth: 1.8 }} />{q % 5 === 0 && <text x={X(q)} y="22" textAnchor="middle" className="sm">{q}</text>}</g>)}<rect x={X(v) - 10} y="59" width="200" height="40" style={{ fill: '#ffd9cc' }} />{Array.from({ length: 11 }, (_, j) => <g key={j}><path d={`M${X(v) + j * 18} 58V${j % 5 === 0 ? 82 : 74}`} className="ln" style={{ strokeWidth: j === k && open ? 4 : 1.8, stroke: j === k && open ? '#c4161c' : undefined }} />{j % 5 === 0 && <text x={X(v) + j * 18} y="95" textAnchor="middle" className="sm">{j}</text>}</g>)}</svg>
    <div className="pk-btns"><button type="button" className="pk-sw" onClick={() => show(!open)}>{open ? 'Hide it' : 'Check my reading'}</button><button type="button" className="pk-sw" onClick={() => { set(i + 1); show(false); }}>Another one</button></div></div>, open ? `${m} mm before the zero, line ${k} meets a main line: ${v.toFixed(1)} mm.` : 'What does this vernier show, in millimetres?'];
}
/* Two masts: distance and phase make the pattern */
function Masts() {
  const [i, set] = useState(0), [d, a, n, say] = [[.5, 0, 'In step, half a wave apart', 'Nothing is left along the row.'], [.5, 180, 'Opposite, half a wave apart', 'Silent across the row, strong along it.'], [.25, -90, 'A quarter turn, a quarter wave apart', 'Silence to the left.']][i], P = Array.from({ length: 73 }, (_, k) => { const w = k * Math.PI / 36, r = Math.abs(Math.cos(Math.PI * d * Math.cos(w) + a * Math.PI / 360)); return `${(180 + 78 * r * Math.cos(w)).toFixed(1)} ${(61 - 56 * r * Math.sin(w)).toFixed(1)}`; });
  return [<div key="s"><svg viewBox="0 0 360 122" role="img" aria-label={`Pattern of two masts seen from above. ${n}. ${say}`}><path d="M80 61H280M180 8V114" className="ln" style={{ strokeWidth: 1, opacity: .35 }} /><path d={`M${P.join('L')}Z`} className="ln" style={{ fill: '#c8b8ff', strokeWidth: 2.4 }} /><circle cx={180 - d * 44} cy="61" r="5" style={{ fill: '#d3123d' }} /><circle cx={180 + d * 44} cy="61" r="5" style={{ fill: '#d3123d' }} /></svg>
    <div className="pk-btns"><button type="button" className="pk-sw" onClick={() => set((i + 1) % 3)}>Change phase or distance</button></div></div>, `${n}. ${say}`];
}
const PLAY = { sidelobe: Masts, leastcount: Vernier, chainstitch: Stitch, parsetree: Line, losscurve: Curve, probetip: Wire, regwire: Adder, busstop: Bus, patchcord: Ping, rowcall: Rows, lockstep: Lanes, tapehead: Automaton, bigoak: Chain, pullthread: Pull, casetrail: Flow };

function Bench({ id }) { const Play = PLAY[id]; return <PlayView play={Play} />; }
function PlayView({ play: usePlay }) { const [bench, say] = usePlay(); return <><div className="pk-bench">{bench}</div><p className="pk-say" aria-live="polite">{say}</p></>; }

export default function LabPeek() {
  const [i, set] = useState(() => {
    let n = Math.floor(Math.random() * LABS.length);
    try { const was = parseInt(localStorage.getItem('zeroapi_peek'), 10); if (was >= 0) n = (was + 1) % LABS.length; localStorage.setItem('zeroapi_peek', n); } catch { /* private window: a random lab */ }
    return n;
  });
  const lab = LABS[i];
  return (
    <section className="peek" style={{ '--bg': lab.bg }} aria-label={`Try a piece of ${lab.t}`}>
      <h2>{lab.q}</h2>
      <Bench key={lab.id} id={lab.id} />
      <div className="pk-foot"><a href={lab.u} onClick={() => trackEvent('tool_selected', { tool_name: lab.t })}>Open {lab.t}</a><button type="button" onClick={() => { set((i + 1) % LABS.length); try { localStorage.setItem('zeroapi_peek', (i + 1) % LABS.length); } catch { /* not kept */ } }}>Try another lab</button></div>
    </section>
  );
}
