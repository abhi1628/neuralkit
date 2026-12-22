// src/components/PyVisualizer.jsx — step through a Python program one line at a time.
// The program runs in the browser (public/py-worker.js, TRACER) and every executed line is recorded:
// the call stack with each frame's variables, the objects they point to, and the output printed so far.
import { useEffect, useMemo, useRef, useState } from 'react';
import { tracePython, BrowserPythonUnavailable, browserPythonSupported } from '../lib/browserPython';
import { trackEvent } from '../utils';

const MAX_STEPS = 1000;

const KIND_LABEL = { list: 'list', tuple: 'tuple', dict: 'dict', set: 'set', obj: '' };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const objName = (o) => (o ? (o.t === 'obj' ? o.c : o.c || KIND_LABEL[o.t]) : 'object');

function describe(step, isLast, trace) {
  if (!step) return '';
  const top = step.stack[step.stack.length - 1];
  if (step.ev === 'exception') return `Line ${step.line} raised ${step.exc}`;
  if (step.ev === 'return') {
    if (!top || top.name === 'Global frame') return isLast && trace.error ? `The program stopped with an error on line ${trace.errorLine || step.line}` : 'The program has finished';
    return `${top.name}() returns`;
  }
  return `Line ${step.line} runs next`;
}

/** Step index just after `line` finished its nth run (or where it starts, when `after` is false). */
function findStep(steps, { line, nth = 1, after = true }) {
  let seen = 0;
  const at = steps.findIndex((s) => s.ev === 'line' && s.line === line && ++seen === nth);
  if (at < 0) return 0;
  if (!after) return at;
  const next = steps.findIndex((s, i) => i > at && s.stack.length <= steps[at].stack.length);
  return next < 0 ? at : next;
}

// `jump` ({ line, nth, after }) starts recording at once and opens at that moment (used by the viva).
export default function PyVisualizer({ code, stdin, tk, onStepLine, compact, jump = null }) {
  const [trace, setTrace] = useState(null); // { steps, out, error, errorLine, limit, timedOut }
  const [traceCode, setTraceCode] = useState('');
  const [idx, setIdx] = useState(0);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [failure, setFailure] = useState('');
  const [hoverRef, setHoverRef] = useState(0);
  const boxRef = useRef(null);

  const stale = !!trace && traceCode !== code;
  const steps = trace?.steps || [];
  const step = steps[idx];
  const prev = idx > 0 ? steps[idx - 1] : null;
  const last = steps.length - 1;

  // Tell the editor which line to highlight.
  const line = trace && !stale && step ? step.line : 0;
  useEffect(() => { onStepLine?.(line); }, [line, onStepLine]);
  useEffect(() => () => onStepLine?.(0), [onStepLine]);

  const start = async () => {
    setBusy(true); setFailure(''); setStatus('Starting Python…');
    trackEvent('playground_visualize', { lines: code.split('\n').length });
    try {
      const t = await tracePython(code, stdin, { onStatus: setStatus, maxSteps: MAX_STEPS });
      setTrace(t); setTraceCode(code); setIdx(jump ? findStep(t.steps, jump) : 0);
      setTimeout(() => boxRef.current?.focus({ preventScroll: true }), 0);
    } catch (e) {
      setFailure(e instanceof BrowserPythonUnavailable ? `${e.message} The visualiser needs Python in the browser; try reloading the page.` : String(e?.message || e));
    } finally {
      setBusy(false); setStatus('');
    }
  };

  useEffect(() => {
    if (!jump) return undefined;
    const t = setTimeout(start, 0);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (n) => setIdx(Math.max(0, Math.min(last, n)));
  const onKey = (e) => {
    if (!steps.length || stale) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(last); }
  };

  // What changed since the previous step: variables (by frame position + name) and objects (by id).
  const changed = useMemo(() => {
    const vars = new Set();
    const objs = new Set();
    if (!step || !prev) return { vars, objs };
    step.stack.forEach((fr, fi) => {
      const pf = prev.stack[fi];
      const before = pf && pf.name === fr.name ? new Map(pf.vars.map(([k, v]) => [k, JSON.stringify(v)])) : new Map();
      fr.vars.forEach(([k, v]) => { if (before.get(k) !== JSON.stringify(v)) vars.add(`${fi}:${k}`); });
    });
    Object.entries(step.heap).forEach(([id, o]) => { if (JSON.stringify(prev.heap[id]) !== JSON.stringify(o)) objs.add(Number(id)); });
    return { vars, objs };
  }, [step, prev]);

  const mono = { fontFamily: tk.mono };
  const btn = (disabled) => ({
    ...mono, fontSize: '0.75rem', minHeight: 36, minWidth: 40, padding: '6px 10px', borderRadius: 8, cursor: disabled ? 'default' : 'pointer',
    border: `1px solid ${tk.line}`, background: tk.d ? 'rgba(255,255,255,0.05)' : '#fff', color: disabled ? tk.mute : tk.text, opacity: disabled ? 0.5 : 1,
  });

  const Value = ({ v }) => {
    if (!v) return null;
    const [k, x] = v;
    if (k === 'r') {
      const o = step.heap[x];
      const on = hoverRef === x;
      return (
        <button type="button" onMouseEnter={() => setHoverRef(x)} onMouseLeave={() => setHoverRef(0)} onFocus={() => setHoverRef(x)} onBlur={() => setHoverRef(0)}
          onClick={() => document.getElementById(`viz-obj-${x}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })}
          title="Points to this object (shown under Objects)"
          style={{ ...mono, fontSize: '0.72rem', padding: '1px 7px', borderRadius: 999, cursor: 'pointer', border: `1px solid ${tk.ac}`, background: on ? tk.ac : tk.acSoft, color: on ? tk.onAc : tk.ac }}>
          → {objName(o)} #{x}
        </button>
      );
    }
    const color = k === 's' ? (tk.d ? '#a5d6a7' : '#15803d') : k === 'f' ? tk.mute : tk.text;
    return <span style={{ ...mono, fontSize: '0.78rem', color, fontStyle: k === 'f' ? 'italic' : 'normal', wordBreak: 'break-word' }}>{x}</span>;
  };

  const ObjectBox = ({ id, o }) => {
    const on = hoverRef === id;
    const isNew = changed.objs.has(id);
    const cell = { padding: '4px 8px', borderRight: `1px solid ${tk.line}`, minWidth: 28, textAlign: 'center' };
    return (
      <div id={`viz-obj-${id}`} style={{ border: `1px solid ${on ? tk.ac : isNew ? tk.ac : tk.line}`, boxShadow: on ? `0 0 0 2px ${tk.acSoft}` : 'none', borderRadius: 10, padding: '8px 10px', background: tk.d ? 'rgba(255,255,255,0.03)' : '#fff', scrollMarginTop: 90 }}
        onMouseEnter={() => setHoverRef(id)} onMouseLeave={() => setHoverRef(0)}>
        <div style={{ ...mono, fontSize: '0.66rem', color: tk.mute, marginBottom: 6 }}>
          #{id} · {objName(o)}{o?.t === 'list' || o?.t === 'tuple' || o?.t === 'set' ? ` · ${plural(o.i.length + o.more, 'item')}` : o?.t === 'dict' ? ` · ${plural(o.k.length + o.more, 'key')}` : ''}
          {isNew && prev ? <span style={{ color: tk.ac }}> · changed</span> : null}
        </div>
        {!o && <span style={{ color: tk.mute, fontSize: '0.75rem' }}>…</span>}
        {o && (o.t === 'list' || o.t === 'tuple' || o.t === 'set') && (
          o.i.length === 0 ? <span style={{ ...mono, fontSize: '0.75rem', color: tk.mute }}>empty</span> : (
            <div style={{ display: 'flex', overflowX: 'auto', border: `1px solid ${tk.line}`, borderRadius: 6, width: 'fit-content', maxWidth: '100%' }}>
              {o.i.map((v, i) => (
                <div key={i} style={{ ...cell, borderRight: i === o.i.length - 1 && !o.more ? 'none' : cell.borderRight }}>
                  {o.t !== 'set' && <div style={{ ...mono, fontSize: '0.58rem', color: tk.mute }}>{i}</div>}
                  <Value v={v} />
                </div>
              ))}
              {o.more > 0 && <div style={{ ...cell, borderRight: 'none', ...mono, fontSize: '0.7rem', color: tk.mute, alignSelf: 'center' }}>+{o.more}</div>}
            </div>
          )
        )}
        {o && (o.t === 'dict' || o.t === 'obj') && (
          o.k.length === 0 ? <span style={{ ...mono, fontSize: '0.75rem', color: tk.mute }}>{o.t === 'dict' ? 'empty' : 'no attributes'}</span> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: '3px 10px', alignItems: 'center' }}>
              {o.k.map(([kv, vv], i) => (
                <div key={i} style={{ display: 'contents' }}>
                  <span style={{ textAlign: 'right' }}>{o.t === 'obj' ? <span style={{ ...mono, fontSize: '0.76rem', color: tk.sub }}>.{kv[1]}</span> : <Value v={kv} />}</span>
                  <span><Value v={vv} /></span>
                </div>
              ))}
              {o.more > 0 && <span style={{ ...mono, fontSize: '0.7rem', color: tk.mute, gridColumn: '1 / -1' }}>+{o.more} more</span>}
            </div>
          )
        )}
      </div>
    );
  };

  if (!browserPythonSupported()) {
    return <p style={{ margin: 0, color: tk.sub, fontSize: '0.85rem' }}>The visualiser runs Python in your browser, and this browser can't do that. Try a recent Chrome, Edge, Firefox or Safari.</p>;
  }

  if (!trace || busy) {
    return (
      <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
        <p style={{ margin: 0, color: tk.sub, fontSize: '0.86rem', lineHeight: 1.6 }}>
          Watch your program run one line at a time: which line runs next, the value of every variable, and how lists, dicts and objects change. Programs that use <code>input()</code> read from the Input tab.
        </p>
        <button type="button" onClick={start} disabled={busy} style={{ ...btn(busy), background: tk.grad || tk.ac, color: tk.onAc, border: 'none', fontWeight: 600, padding: '9px 16px', fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.85rem', opacity: 1 }}>
          {busy ? 'Preparing…' : '▶ Step through my code'}
        </button>
        {busy && status && <div role="status" style={{ ...mono, fontSize: '0.72rem', color: tk.mute }}>{status}</div>}
        {failure && <div style={{ color: tk.bad, fontSize: '0.82rem' }}>{failure}</div>}
        <p style={{ margin: 0, color: tk.mute, fontSize: '0.74rem' }}>Records up to {MAX_STEPS} steps. Python only.</p>
      </div>
    );
  }

  const codeLines = traceCode.split('\n');
  const isLast = idx === last;
  const out = step ? trace.out.slice(0, step.out) : trace.out;
  const outAll = isLast ? trace.out : out;

  return (
    <div ref={boxRef} tabIndex={-1} onKeyDown={onKey} style={{ display: 'grid', gap: 12, outline: 'none' }} aria-label="Step-by-step visualiser">
      {stale && (
        <div style={{ fontSize: '0.8rem', color: tk.info, background: `${tk.info}14`, border: `1px solid ${tk.info}44`, borderRadius: 10, padding: '8px 12px', display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          The code has changed since these steps were recorded.
          <button type="button" onClick={start} style={{ ...btn(false), minHeight: 30 }}>Record again</button>
        </div>
      )}

      {steps.length === 0 ? (
        <div style={{ color: tk.bad, fontSize: '0.84rem', ...mono, whiteSpace: 'pre-wrap' }}>{trace.error || 'Nothing ran.'}</div>
      ) : (
        <>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
            <button type="button" style={btn(idx === 0)} disabled={idx === 0} onClick={() => go(0)} aria-label="First step">⏮</button>
            <button type="button" style={btn(idx === 0)} disabled={idx === 0} onClick={() => go(idx - 1)} aria-label="Previous step">◀ Back</button>
            <button type="button" style={{ ...btn(isLast), ...(isLast ? {} : { background: tk.acSoft, borderColor: tk.ac, color: tk.ac, fontWeight: 600 }) }} disabled={isLast} onClick={() => go(idx + 1)} aria-label="Next step">Next ▶</button>
            <button type="button" style={btn(isLast)} disabled={isLast} onClick={() => go(last)} aria-label="Last step">⏭</button>
            <span style={{ ...mono, fontSize: '0.72rem', color: tk.mute, marginLeft: 'auto' }}>Step {idx + 1} of {steps.length}{trace.limit ? '+' : ''}</span>
          </div>
          <input type="range" min={0} max={last} value={idx} onChange={(e) => go(Number(e.target.value))} aria-label="Step" style={{ width: '100%', accentColor: tk.ac }} />

          <div style={{ fontSize: '0.86rem', fontWeight: 600, color: step.ev === 'exception' ? tk.bad : tk.text }}>{describe(step, isLast, trace)}</div>

          {compact && (
            <pre style={{ margin: 0, ...mono, fontSize: '0.76rem', lineHeight: 1.6, background: tk.editor, border: `1px solid ${tk.line}`, borderRadius: 8, padding: '6px 0', overflowX: 'auto' }}>
              {[step.line - 1, step.line, step.line + 1].filter((n) => n >= 1 && n <= codeLines.length).map((n) => (
                <div key={n} style={{ padding: '0 10px', background: n === step.line ? tk.acSoft : 'transparent', boxShadow: n === step.line ? `inset 3px 0 0 ${tk.ac}` : 'none', color: n === step.line ? tk.text : tk.mute }}>
                  {String(n).padStart(3, ' ')}  {codeLines[n - 1]}
                </div>
              ))}
            </pre>
          )}

          <div>
            <div style={{ ...mono, fontSize: '0.62rem', color: tk.ac, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>Variables</div>
            <div style={{ display: 'grid', gap: 8 }}>
              {step.stack.map((fr, fi) => {
                const current = fi === step.stack.length - 1;
                return (
                  <div key={fi} style={{ border: `1px solid ${current ? tk.ac : tk.line}`, borderRadius: 10, padding: '8px 10px', background: current ? tk.acSoft : 'transparent' }}>
                    <div style={{ ...mono, fontSize: '0.7rem', color: current ? tk.ac : tk.sub, marginBottom: fr.vars.length || fr.ret ? 6 : 0 }}>
                      {fr.name === 'Global frame' ? 'Global' : `${fr.name}()`}{current ? '' : ` · waiting at line ${fr.line}`}
                    </div>
                    {fr.vars.length === 0 && !fr.ret && <span style={{ fontSize: '0.74rem', color: tk.mute }}>no variables yet</span>}
                    <div style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: '4px 12px', alignItems: 'center' }}>
                      {fr.vars.map(([k, v]) => {
                        const ch = changed.vars.has(`${fi}:${k}`) && prev;
                        return (
                          <div key={k} style={{ display: 'contents' }}>
                            <span style={{ ...mono, fontSize: '0.78rem', color: tk.text, textAlign: 'right', fontWeight: ch ? 700 : 400 }}>{k}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                              <Value v={v} />
                              {ch ? <span style={{ ...mono, fontSize: '0.6rem', color: tk.ac }}>changed</span> : null}
                            </span>
                          </div>
                        );
                      })}
                      {fr.ret && (
                        <div style={{ display: 'contents' }}>
                          <span style={{ ...mono, fontSize: '0.74rem', color: tk.ac, textAlign: 'right' }}>returns</span>
                          <span><Value v={fr.ret} /></span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {Object.keys(step.heap).length > 0 && (
            <div>
              <div style={{ ...mono, fontSize: '0.62rem', color: tk.ac, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>Objects</div>
              <div style={{ display: 'grid', gap: 8 }}>
                {Object.entries(step.heap).map(([id, o]) => <ObjectBox key={id} id={Number(id)} o={o} />)}
              </div>
            </div>
          )}

          <div>
            <div style={{ ...mono, fontSize: '0.62rem', color: tk.ac, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>Output so far</div>
            <pre style={{ margin: 0, ...mono, fontSize: '0.76rem', lineHeight: 1.6, whiteSpace: 'pre-wrap', wordBreak: 'break-word', background: tk.editor, border: `1px solid ${tk.line}`, borderRadius: 8, padding: '8px 10px', minHeight: 36, color: outAll ? tk.text : tk.mute }}>{outAll || '(nothing printed yet)'}</pre>
          </div>

          {isLast && trace.error && (
            <div style={{ color: tk.bad, fontSize: '0.82rem', ...mono, whiteSpace: 'pre-wrap', border: `1px solid ${tk.bad}55`, borderRadius: 8, padding: '8px 10px' }}>{trace.error}</div>
          )}
          {isLast && trace.limit && (
            <div style={{ color: tk.info, fontSize: '0.8rem' }}>Recording stopped after {MAX_STEPS} steps. For long loops, try a smaller input.</div>
          )}
          <p style={{ margin: 0, fontSize: '0.72rem', color: tk.mute }}>Tip: use ← and → keys to step. Tap a <span style={{ color: tk.ac }}>→ #</span> chip to jump to that object.</p>
        </>
      )}
    </div>
  );
}
