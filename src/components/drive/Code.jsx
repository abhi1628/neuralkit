// src/components/drive/Code.jsx: round 2. The problem on the left, the editor on the right, tests below.
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from '../../ThemeContext';
import { mmss } from '../../lib/drive/paper';
import { JUDGED, starter } from '../../lib/drive/judge';
import { judge, show, showResult } from '../../lib/drive/run';
import { Text } from '../ErrorPieces';
const PlaygroundEditor = lazy(() => import('../PlaygroundEditor'));

export function Problem({ p }) {
  return (
    <>
      <p><Text>{p.text}</Text></p>
      {[0, 1].map((k) => <div className="dd-ex" key={k}><h4>Example {k + 1}</h4><dl>{p.sig.p.map(([n], j) => <div key={n}><dt>{n}</dt><dd>{show(p.tests[k][j + 1])}</dd></div>)}<div className="res"><dt>Result</dt><dd>{showResult(p.want[k], p.sig.r)}</dd></div></dl><p><Text>{p.ex[k]}</Text></p></div>)}
      <h4>Limits</h4><ul>{p.lim.map((l) => <li key={l}>{l}</li>)}</ul>
    </>
  );
}
const NAME = { ok: 'Wrong result', err: 'Stopped with an error', slow: 'Too slow', none: 'Did not run' };

export default function Code({ c, ps, run, save, onEnd }) {
  const { theme } = useTheme(), dark = theme === 'dark', [k, setK] = useState(0), p = ps[k], mine = run.code[p.id] || {}, lang = mine.lang || run.lang || 'python', src = mine.src?.[lang] ?? starter(lang, p.sig);
  const [now, setNow] = useState(run.start), [busy, setBusy] = useState(''), [out, setOut] = useState({}), [ask, setAsk] = useState(false), live = useRef(run), outBox = useRef(null), [touch] = useState(() => window.matchMedia?.('(pointer: coarse)').matches);
  useEffect(() => { live.current = run; }, [run]);
  const end = run.start + c.min * 60000, left = end - now, res = out[p.id];
  const tk = useMemo(() => ({ d: dark, text: dark ? '#e8ecf7' : '#0d1430', mute: dark ? '#98a3c2' : '#57607c', line: dark ? '#3a4980' : '#bac3d8', soft: dark ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.04)', editor: dark ? '#0e1630' : '#ffffff', bad: dark ? '#ff6b6b' : '#dc2626', mono: 'var(--font-mono)' }), [dark]);
  useEffect(() => { const t = setInterval(() => { const n = Date.now(); if (n >= end) onEnd(live.current); else setNow(n); }, 500); return () => clearInterval(t); }, [end, onEnd]);
  const put = (id, x) => { const r = live.current, n = { ...r, code: { ...r.code, [id]: { ...(r.code[id] || {}), ...x } } }; live.current = n; save(n); };
  const go = async (examples) => {
    const q = p, code = src; setBusy(examples ? 'Running the examples…' : 'Running all tests…'); setOut((o) => ({ ...o, [q.id]: null }));
    try {
      const r = await judge(q, q.want, lang, code, { examples, onStatus: (s) => setBusy(s || 'Running…') }); setOut((o) => ({ ...o, [q.id]: { ...r, examples } }));
      if (!examples) { const pass = r.tests.filter((t) => t.pass).length, old = live.current.code[q.id]?.best, t = r.tests.map(({ st, v, msg, pass: ok, ms }) => ({ st, v: String(v ?? '').slice(0, 200), msg, ok, ms })); put(q.id, { tries: (live.current.code[q.id]?.tries || 0) + 1, ...(!old || pass >= old.pass ? { best: { pass, n: r.tests.length, t, lang, src: code, broken: r.broken.slice(0, 600) } } : {}) }); }
    } catch (e) { setOut((o) => ({ ...o, [q.id]: { fail: e.message || 'The program could not be run. Try again.' } })); }
    setBusy(''); setTimeout(() => outBox.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 50);
  };
  const unsent = ps.filter((x) => { const m = run.code[x.id]; return m?.src && !m.best; });
  return (
    <section className={`dd-code ${left < 120000 ? 'hurry' : ''}`} aria-label="Round 2, coding">
      <div className="dd-top">
        <div className="dd-tabs" role="group" aria-label="Problems">{ps.map((x, j) => { const b = run.code[x.id]?.best; return <button key={x.id} type="button" aria-pressed={j === k} disabled={!!busy} onClick={() => setK(j)}>{ps.length > 1 ? `Problem ${j + 1}` : 'Problem'}{b ? ` (${b.pass}/${b.n})` : ''}</button>; })}</div>
        <span className="dd-clock" role="timer" aria-label={`${Math.ceil(left / 60000)} minutes left`}>{mmss(left)}</span>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setAsk(true)}>Finish</button>
      </div>
      <span className="dd-sr" aria-live="assertive">{left < 120000 ? 'Two minutes left. Only submitted programs count.' : ''}</span>
      {left < 120000 && !ask && <p className="dd-note">Less than two minutes left. Only submitted programs count.</p>}
      {ask && <div className="dd-note" role="alertdialog" aria-label="Finish the test"><p>{unsent.length ? `You haven’t submitted ${unsent.map((x) => `“${x.title}”`).join(' and ')}. Only submitted programs count.` : 'Finish the test and see your result?'}</p><div className="dd-row"><button type="button" className="btn btn-primary btn-sm" autoFocus onClick={() => onEnd(live.current)}>Finish now</button><button type="button" className="btn btn-secondary btn-sm" onClick={() => setAsk(false)}>Go on</button></div></div>}
      <div className="dd-split">
        <div className="dd-prob" tabIndex={0} role="region" aria-label="The problem"><h2>{p.title}</h2><Problem p={p} /></div>
        <div className="dd-work">
          <div className="dd-lang"><label htmlFor="dd-l">Language</label><select id="dd-l" value={lang} disabled={!!busy} onChange={(e) => { put(p.id, { lang: e.target.value }); }}>{JUDGED.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select><button type="button" className="dd-link" disabled={!!busy} onClick={() => { if (window.confirm('Start this problem again? Your program in this language will be lost.')) put(p.id, { src: { ...mine.src, [lang]: starter(lang, p.sig) } }); }}>Start again</button></div>
          <div className="dd-ed"><Suspense fallback={<p className="dd-soft">Loading the editor…</p>}><PlaygroundEditor key={`${p.id}-${lang}`} value={src} onChange={(v) => put(p.id, { lang, src: { ...(live.current.code[p.id]?.src || {}), [lang]: v } })} lang={lang} fontSize={touch ? 16 : 14} tk={tk} onRun={() => !busy && go(true)} showKeyBar={touch} minHeight="300px" maxHeight="58vh" /></Suspense></div>
          <div className="dd-row"><button type="button" className="btn btn-secondary" disabled={!!busy} onClick={() => go(true)}>Run examples</button><button type="button" className="btn btn-primary" disabled={!!busy} onClick={() => go(false)}>Submit</button><span role="status" className="dd-soft">{busy}</span></div>
          <div className="dd-out" ref={outBox} aria-live="polite">
            {res?.fail && <p className="dd-no">{res.fail}</p>}
            {res?.broken && <><p className="dd-no">Your program didn’t run.</p><pre tabIndex={0}>{res.broken}</pre></>}
            {res && !res.fail && !res.broken && <>
              <p className={res.tests.every((t) => t.pass) ? 'dd-yes' : 'dd-no'}>{res.tests.filter((t) => t.pass).length} of {res.tests.length} {res.examples ? 'examples' : 'tests'} passed</p>
              <ul className="dd-tests">{res.tests.map((t) => <li key={t.i} className={t.pass ? 'ok' : 'no'}><b>{t.pass ? '✓' : '✗'} {t.i < 2 ? `Example ${t.i + 1}` : `Hidden test ${t.i - 1}`}</b>{!t.pass && <span> {NAME[t.st]}{t.msg ? `: ${t.msg}` : ''}</span>}{!t.pass && t.i < 2 && t.st === 'ok' && <span className="cmp">Yours: <code>{showResult(t.v, p.sig.r) || '(nothing)'}</code> Right: <code>{showResult(t.want, p.sig.r)}</code></span>}</li>)}</ul>
              {res.prints && <><p className="dd-soft">What your program printed</p><pre tabIndex={0}>{res.prints}</pre></>}
            </>}
            {!res && !busy && <p className="dd-soft">Write only the function. Its input is read for you, and the value you return is checked. {lang === 'python' ? 'Python runs on your own device.' : `${JUDGED.find((x) => x[0] === lang)[1]} runs on the server of the Code Playground.`}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
