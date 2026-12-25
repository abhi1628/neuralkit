// src/components/PlaygroundError.jsx: the answer of Error Doctor under a failed run in the Code Playground. Rules only, no AI.
import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import RUNS from '../data/errors/runs.json';
import { diagnose, kindOf, meaning, reasons } from '../lib/errorDoctor';
import { quickHint } from '../playgroundCore';
import { Text, Listing } from './ErrorPieces';
import './errorDoctor.css';

const count = (id) => fetch('/api/track-event', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'run', targetId: `errdoc-${id}`.slice(0, 64).replace(/[^\w-]/g, '-') }) }).catch(() => {});

export default function PlaygroundError({ result, code, lang, onSteps }) {
  const stopped = result.kind === 'timeout';
  const d = useMemo(() => (stopped ? { items: [] } : diagnose(result.text, { lang })), [result, lang, stopped]);
  const item = d.items[0], e = item?.entry, hint = quickHint(lang, result.text);
  useEffect(() => { if (!stopped) count(e ? e.slug : `miss-${kindOf(result.text, lang)}`); }, [result]); // eslint-disable-line react-hooks/exhaustive-deps
  const steps = onSteps && <button type="button" className="ed-link" onClick={onSteps}>Watch it run step by step</button>;
  if (!e) return (
    <section className="ed-pg" aria-label="About this error">
      {hint ? <p><Text>{hint}</Text></p> : !stopped && <p>Error Doctor doesn’t know this message yet, so it makes no guess. Read the first line of the message, and look at the line it names.</p>}
      {steps && <div className="ed-row">{steps}</div>}
    </section>
  );
  const more = d.items.length - 1;
  return (
    <section className="ed-pg" aria-label="About this error">
      <h3>{e.title}</h3>
      <p><Text>{meaning(e, item.caps)}</Text></p>
      <h4>Usual causes</h4>
      <ol className="ed-why">{reasons(e, item.caps).map((w) => <li key={w}><Text>{w}</Text></li>)}</ol>
      {more > 0 && <p className="ed-soft">There {more === 1 ? 'is 1 more error' : `are ${more} more errors`} in this message. Repair this one first, then run it again.</p>}
      {!e.noRun && (
        <details>
          <summary>See a broken program and its repair</summary>
          <Listing code={e.bad} lang={e.lang} line={RUNS[e.slug]?.line} label="Broken" kind="bad" copy={false} />
          <Listing code={e.good} lang={e.lang} label="Repaired" kind="good" copy={false} />
        </details>
      )}
      <div className="ed-row">{steps}<Link to="/errors" state={{ text: result.text, code, lang }}>Open in Error Doctor</Link></div>
    </section>
  );
}
