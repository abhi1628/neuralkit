// src/components/HomeTop.jsx: the first screen, with the seven labs as files on a shelf.
// The mouse or the keyboard pulls a file out. On a phone the files lie in a pile, and a tap opens the lab.
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SHELF } from '../data/siteGroups';
import { LAB_TOOLS } from '../data/labTools';
import { trackEvent } from '../utils';

const FILES = SHELF.map((s) => ({ ...s, ...LAB_TOOLS.find((t) => t.id === s.id) }));

export default function HomeTop({ visitorStats }) {
  const [out, setOut] = useState(FILES[0].id);
  const down = useRef(''); // the file that was open when a finger touched the shelf
  // A finger can't hover: the first tap pulls the file out, the second one opens it.
  const tap = (e, f) => {
    const was = down.current; down.current = '';
    if (was && was !== f.id && window.innerWidth > 860) { e.preventDefault(); setOut(f.id); return; }
    trackEvent('tool_selected', { tool_name: f.name });
  };
  return (
    <section id="labs" className="zh-top" aria-labelledby="zh-t">
      <div className="zh-w zh-intro">
        <h1 id="zh-t">The engineering lab that never closes.</h1>
        <div>
          <p>Free virtual labs, tutorials and placement tests for engineering students. Everything opens in the browser, without login.</p>
          <p className="zh-by">Built by Prof. Abhishek Singh, CSE faculty at BGIEM, Jabalpur.
            {visitorStats?.value ? <> {Number(visitorStats.value).toLocaleString('en-IN')} visits so far.</> : null}</p>
        </div>
      </div>
      <div className="zh-w">
        <ul className="shelf">
          {FILES.map((f) => (
            <li key={f.id} className={out === f.id ? 'is-out' : ''} style={{ '--bg': f.bg, '--ink': f.ink, '--h': `${f.h}%` }} onPointerDown={(e) => { down.current = e.pointerType === 'mouse' ? '' : out; }} onMouseEnter={() => setOut(f.id)} onFocus={() => setOut(f.id)}>
              <a href={`/${f.id}/`} onClick={(e) => tap(e, f)}>
                <span className="spine"><strong>{f.word}</strong><span className="lab-name">{f.name}</span></span>
                <span className="face" aria-hidden={out !== f.id}>
                  <img src={`/images/tools/${f.id}.jpg`} alt="" width="1200" height="630" loading={f === FILES[0] ? 'eager' : 'lazy'} decoding="async" />
                  <span className="txt"><span>{f.desc}</span><small>{f.count}</small><b>Open {f.name}</b></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="board" />
      <p className="zh-w zh-under">Programs with output: <Link to="/lab-programs/c">C</Link>, <Link to="/lab-programs/cpp">C++</Link>, <Link to="/lab-programs/java">Java</Link>, <Link to="/lab-programs/python">Python</Link>. Or write your own in the <Link to="/playground">Code Playground</Link>.</p>
    </section>
  );
}
