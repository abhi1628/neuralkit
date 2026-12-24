// src/components/ErrorPieces.jsx: small parts shared by the pages of Error Doctor.
import { useId, useState } from 'react';
import { highlight } from '../lib/highlight';
import { diagnose } from '../lib/errorDoctor';
import { runSmall } from '../lib/runSmall';
import { compareOutput } from '../playgroundCore';
import { Link } from 'react-router-dom';

const LIT = new Set(['python', 'c', 'cpp', 'java', 'javascript', 'typescript']);

/** Text with `code` in backticks */
export const Text = ({ children }) => String(children).split(/(`[^`]+`)/).map((p, i) => (/^`.+`$/.test(p) ? <code key={i}>{p.slice(1, -1)}</code> : p));

export function Copy({ text }) {
  const [done, setDone] = useState(false);
  return <button type="button" aria-live="polite" onClick={async () => { try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1600); } catch { /* blocked */ } }}>{done ? 'Copied' : 'Copy'}</button>;
}

/** A program with numbered lines; `line` is marked. `from` cuts out a part. */
export function Listing({ code, lang, line = 0, label, kind = '', from = 1, to = Infinity, copy = true }) {
  const lines = code.split('\n');
  return (
    <figure className={`ed-code ${kind}`}>
      <figcaption><span>{label}</span>{copy && <Copy text={code} />}</figcaption>
      <pre className="zc" tabIndex={0} aria-label={label}>
        {lines.map((l, i) => { const n = i + 1; if (n < from || n > to) return null; return LIT.has(lang)
          ? <span key={n} data-n={n} className={n === line ? 'hit' : undefined} dangerouslySetInnerHTML={{ __html: highlight(l, lang) || ' ' }} />
          : <span key={n} data-n={n} className={n === line ? 'hit' : undefined}>{l || ' '}</span>; })}
      </pre>
    </figure>
  );
}
export const Output = ({ text, label, kind = '' }) => <figure className={`ed-code plain ${kind}`}><figcaption><span>{label}</span></figcaption><pre tabIndex={0} aria-label={label}>{text}</pre></figure>;

/** The broken program in a box to repair. It is right when it runs and prints the same as our repaired one. */
export function RepairIt({ entry, want }) {
  const id = useId(), [code, setCode] = useState(entry.bad), [stdin, setStdin] = useState(entry.stdin || ''), [busy, setBusy] = useState(''), [res, setRes] = useState(null);
  const run = async () => {
    setBusy('Running…'); setRes(null);
    try { const r = await runSmall(entry.lang, code, stdin, (s) => setBusy(s || 'Running…')); const d = r.ok ? null : diagnose(r.text, { lang: entry.lang }).items[0]; setRes({ ...r, same: d?.entry === entry, other: d && d.entry !== entry ? d.entry : null, line: d?.line, right: r.ok && compareOutput(r.out, want).pass }); } catch (e) { setRes({ fail: e.message || 'The program could not be started. Try again.' }); }
    setBusy('');
  };
  const tab = (e) => { if (e.key !== 'Tab' || e.shiftKey || e.ctrlKey || e.altKey) return; const t = e.target, a = t.selectionStart; if (a !== t.selectionEnd) return; e.preventDefault(); const pad = entry.lang === 'javascript' || entry.lang === 'typescript' ? '  ' : '    '; setCode(code.slice(0, a) + pad + code.slice(a)); requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = a + pad.length; }); };
  return (
    <section className="ed-fix" aria-labelledby={`${id}t`}>
      <h2 id={`${id}t`}>Repair it yourself</h2>
      <p>This is the broken program. Change it and run it.{entry.lang === 'python' ? ' Python runs in your browser. The first start takes a few seconds.' : entry.lang === 'javascript' ? ' It runs in your browser.' : ' It is sent to the same server that runs the Code Playground.'}</p>
      <label className="ed-lab" htmlFor={`${id}c`}>Program</label>
      <textarea id={`${id}c`} className="ed-prog" rows={Math.min(16, code.split('\n').length + 1)} value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={tab} spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" aria-describedby={`${id}k`} />
      <p id={`${id}k`} className="ed-soft">The Tab key indents. Press Shift and Tab to leave the box.</p>
      {entry.stdin && <><label className="ed-lab" htmlFor={`${id}i`}>Input</label><textarea id={`${id}i`} className="ed-prog" style={{ minHeight: 60 }} rows={2} value={stdin} onChange={(e) => setStdin(e.target.value)} spellCheck={false} /></>}
      <div className="ed-row"><button type="button" className="btn btn-primary" onClick={run} disabled={!!busy || !code.trim()}>Run it</button><button type="button" className="ed-link" onClick={() => { setCode(entry.bad); setStdin(entry.stdin || ''); setRes(null); }}>Start again</button><span role="status" className="ed-soft">{busy}</span></div>
      <div className="ed-res" aria-live="polite">
        {res?.fail && <p className="ed-wrong">{res.fail}</p>}
        {res && !res.fail && <>
          <p className={res.right ? 'ed-good' : res.ok ? '' : 'ed-wrong'}>{res.right ? 'Repaired. It runs and prints the right result.' : res.ok ? 'It runs, but it doesn’t print the same as our repaired program. That is fine only if you changed the text on purpose.' : res.same ? `The same error is still there${res.line ? `, on line ${res.line}` : ''}.` : res.other ? <>Now it is a different error: <Link to={`/errors/${res.other.slug}`}>{res.other.title}</Link></> : 'It still stops with an error.'}</p>
          <Output label="Output" text={res.text || '(nothing)'} kind={res.ok ? 'good' : 'bad'} />
          {res.ok && !res.right && <Output label="Our repaired program prints" text={want} />}
        </>}
      </div>
    </section>
  );
}
