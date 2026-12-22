// src/components/PyViva.jsx — a short viva on the visitor's own Python program.
// Questions and answers come from running the program and small changed versions of it (public/viva.py), not from AI.
import { useCallback, useEffect, useRef, useState } from 'react';
import { vivaPython, BrowserPythonUnavailable, browserPythonSupported } from '../lib/browserPython';
import { trackEvent } from '../utils';
import { copyTo } from '../resumeCore';
import PyVisualizer from './PyVisualizer';

const readsInput = (code) => /\binput\s*\(|\bsys\.stdin\b/.test(code);

/** The whole program with one line marked: on a phone the editor is off screen while answering. */
function Program({ code, line, tk }) {
  const ref = useRef(null);
  useEffect(() => {
    const box = ref.current;
    const row = box?.children[line - 1];
    if (row) box.scrollTop = row.offsetTop - box.clientHeight / 2 + row.clientHeight / 2;
  }, [line, code]);
  return (
    <pre ref={ref} style={{ position: 'relative', margin: 0, padding: '8px 0', maxHeight: '34vh', overflow: 'auto', background: tk.editor, border: `1px solid ${tk.line}`, borderRadius: 10, fontFamily: tk.mono, fontSize: '0.8rem', lineHeight: 1.7 }}>
      {code.split('\n').map((l, i) => (
        <div key={i} style={{ padding: '0 12px', minWidth: 'fit-content', background: i + 1 === line ? tk.acSoft : 'transparent', boxShadow: i + 1 === line ? `inset 3px 0 0 ${tk.ac}` : 'none', color: tk.text }}>
          <span style={{ color: tk.mute, userSelect: 'none' }}>{String(i + 1).padStart(3, ' ')}  </span>{l || ' '}
        </div>
      ))}
    </pre>
  );
}

export default function PyViva({ code, stdin, tk, wide, pasted, onStepLine, onActive, onShare, onInput, onLine }) {
  const [quiz, setQuiz] = useState(null); // { questions, stdin, code }
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState([]); // chosen option for each answered question
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [problem, setProblem] = useState(null); // { text, line, input }
  const [replay, setReplay] = useState(false);
  const [copied, setCopied] = useState('');
  const round = useRef(0);
  const roundCode = useRef('');
  const boxRef = useRef(null);
  const live = useRef(true);

  const total = quiz?.questions.length || 0;
  const q = quiz && at < total ? quiz.questions[at] : null;
  const picked = picks[at];
  const answered = picked !== undefined;
  const active = busy || !!q; // also locked while questions are prepared, so they match the code

  useEffect(() => { onActive(active); }, [active, onActive]);
  useEffect(() => {
    live.current = true;
    return () => { live.current = false; onActive(false); onStepLine(0); };
  }, [onActive, onStepLine]);
  // While a replay is open, the visualiser moves the highlighted line itself.
  useEffect(() => { if (!replay) onStepLine(q ? q.line : 0); }, [q, replay, onStepLine]);
  const toTop = useCallback(() => { setTimeout(() => boxRef.current?.scrollIntoView({ block: wide ? 'nearest' : 'start' }), 0); }, [wide]);

  const start = async () => {
    if (roundCode.current !== code + '\0' + stdin) { round.current = 0; roundCode.current = code + '\0' + stdin; }
    round.current += 1;
    setBusy(true); setProblem(null); setQuiz(null); setPicks([]); setAt(0); setReplay(false); setCopied(''); setStatus('Starting Python…');
    const focus = code.split('\n').flatMap((l, i) => (l.trim() && pasted.current.has(l.trim()) ? [i + 1] : []));
    trackEvent('playground_viva_start', { lines: code.split('\n').length, round: round.current });
    try {
      const r = await vivaPython(code, stdin, { onStatus: setStatus, focus, seed: round.current });
      if (!live.current) return;
      if (!r.ok) setProblem({ text: r.reason, line: r.line, input: /^EOFError/.test(r.reason || '') });
      else if (r.questions.length < 3) setProblem({ text: 'There is not enough happening in this program to ask about. Add a loop, a condition or a function.' });
      else { setQuiz({ ...r, code }); toTop(); }
    } catch (e) {
      if (live.current) setProblem({ text: e instanceof BrowserPythonUnavailable ? `${e.message} Try reloading the page.` : String(e?.message || e) });
    } finally {
      if (live.current) { setBusy(false); setStatus(''); }
    }
  };
  const stop = () => { trackEvent('playground_viva_stop', { at }); setQuiz(null); setPicks([]); setAt(0); setReplay(false); };
  const next = () => {
    setReplay(false); setAt(at + 1); toTop();
    if (at + 1 === total) trackEvent('playground_viva_done', { right: picks.filter((p, i) => p === quiz.questions[i].answer).length, of: total });
  };

  const sans = { fontFamily: "'IBM Plex Sans', sans-serif" };
  const mono = { fontFamily: tk.mono };
  const btn = (main) => ({
    ...sans, fontSize: '0.86rem', fontWeight: main ? 600 : 500, minHeight: 42, padding: '9px 16px', borderRadius: 8, cursor: 'pointer',
    border: main ? 'none' : `1px solid ${tk.line}`, background: main ? tk.grad : 'transparent', color: main ? tk.onAc : tk.text,
  });
  const block = { margin: 0, ...mono, fontSize: '0.8rem', lineHeight: 1.6, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' };
  const text = { margin: 0, ...sans, fontSize: '0.88rem', lineHeight: 1.65, color: tk.sub };

  if (!browserPythonSupported()) return <p style={text}>The viva runs Python in your browser, and this browser can&apos;t do that. Try a recent Chrome, Edge, Firefox or Safari.</p>;

  /* ── before the viva ── */
  if (!quiz) {
    return (
      <div ref={boxRef} style={{ display: 'grid', gap: 12, justifyItems: 'start', scrollMarginTop: 130 }}>
        <p style={text}>Can you explain this program? Answer six short questions: what a variable holds, which line runs next, and what happens if a line is changed or deleted.</p>
        <p style={{ ...text, color: tk.mute, fontSize: '0.8rem' }}>Answers come from running your code, not from AI. Lines you pasted are asked about first. Run, AI help and the other tabs are off until you finish.</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" onClick={start} disabled={busy || !code.trim()} style={btn(true)}>{busy ? 'Preparing questions…' : 'Start viva'}</button>
          <button type="button" onClick={async () => setCopied((await onShare()) ? 'Link copied. It opens this program on the Viva tab.' : 'Could not copy the link.')} disabled={busy || !code.trim()} style={btn(false)}>Copy viva link</button>
        </div>
        {copied && <div role="status" style={{ ...text, fontSize: '0.8rem' }}>{copied}</div>}
        {busy && status && <div role="status" style={{ ...mono, fontSize: '0.72rem', color: tk.mute }}>{status}</div>}
        {problem && (
          <div role="alert" style={{ display: 'grid', gap: 8, justifyItems: 'start', border: `1px solid ${tk.bad}55`, borderRadius: 10, padding: '10px 12px' }}>
            <pre style={{ ...block, color: tk.text }}>{problem.input ? 'This program reads input, but there is not enough of it. Add one line for each input().' : problem.text}</pre>
            {problem.input ? <button type="button" onClick={onInput} style={btn(false)}>Open the Input tab</button>
              : problem.line ? <button type="button" onClick={() => onLine(problem.line)} style={btn(false)}>Go to line {problem.line}</button> : null}
          </div>
        )}
      </div>
    );
  }

  const inputBox = readsInput(quiz.code) && (
    <div style={{ display: 'flex', gap: 10, alignItems: 'baseline', background: tk.soft, borderRadius: 8, padding: '8px 12px' }}>
      <b style={{ ...sans, fontSize: '0.82rem', color: tk.text, flex: 'none' }}>Input</b>
      <pre style={{ ...block, fontSize: '0.86rem', color: tk.text, maxHeight: 110, overflow: 'auto' }}>{quiz.stdin.replace(/\n+$/, '') || '(none)'}</pre>
    </div>
  );

  /* ── result ── */
  if (!q) {
    const right = picks.filter((p, i) => p === quiz.questions[i].answer).length;
    const missed = quiz.questions.filter((x, i) => picks[i] !== x.answer);
    const lines = [...new Set(missed.map((x) => x.line))].sort((a, b) => a - b);
    const summary = `ZeroAPI viva: ${right} of ${total} correct${lines.length ? `\nLook again at line ${lines.join(', ')}` : ''}`;
    return (
      <div ref={boxRef} style={{ display: 'grid', gap: 14, scrollMarginTop: 130 }}>
        <div>
          <div style={{ ...sans, fontSize: '2.4rem', fontWeight: 600, lineHeight: 1.1, color: tk.text }}>{right} of {total}</div>
          <p style={text}>{missed.length ? 'Look at these lines again:' : 'You answered every question correctly.'}</p>
        </div>
        {inputBox}
        {missed.map((x, i) => (
          <div key={i} style={{ display: 'grid', gap: 6, justifyItems: 'start', borderTop: `1px solid ${tk.line}`, paddingTop: 12 }}>
            <b style={{ ...sans, fontSize: '0.9rem', color: tk.text }}>{x.ask}</b>
            {x.detail && <pre style={{ ...block, color: tk.text }}>{x.detail}</pre>}
            <pre style={{ ...block, color: tk.sub }}>{x.proof}</pre>
            <button type="button" onClick={() => onLine(x.line)} style={{ ...btn(false), minHeight: 34, padding: '5px 12px', fontSize: '0.78rem' }}>Go to line {x.line}</button>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" onClick={start} style={btn(true)}>Ask me again</button>
          <button type="button" onClick={async () => setCopied((await copyTo(summary)) ? 'Copied' : 'Copy failed')} style={btn(false)}>{copied || 'Copy result'}</button>
          <button type="button" onClick={stop} style={btn(false)}>Close</button>
        </div>
        <p style={{ ...text, fontSize: '0.78rem', color: tk.mute }}>For practice, not for marks: nothing stops someone from getting help in another window.</p>
      </div>
    );
  }

  /* ── one question ── */
  const ok = picked === q.answer;
  const changed = q.kind === 'change' || q.kind === 'remove';
  return (
    <div ref={boxRef} style={{ display: 'grid', gap: 12, scrollMarginTop: 130 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <span style={{ ...sans, fontSize: '0.8rem', color: tk.sub }}>Question {at + 1} of {total}</span>
        <button type="button" onClick={stop} style={{ ...btn(false), minHeight: 34, padding: '5px 12px', fontSize: '0.78rem' }}>Stop viva</button>
      </div>
      <div aria-hidden style={{ display: 'flex', gap: 5 }}>
        {quiz.questions.map((x, i) => <span key={i} style={{ flex: 1, height: 5, borderRadius: 3, background: i < picks.length ? (picks[i] === x.answer ? tk.good : tk.bad) : i === at ? tk.ac : tk.line }} />)}
      </div>
      {!wide && !replay && <Program code={quiz.code} line={q.line} tk={tk} />}
      {inputBox}
      <h3 style={{ margin: 0, ...sans, fontSize: '1.08rem', lineHeight: 1.4, fontWeight: 600, color: tk.text }}>{q.ask}</h3>
      {q.detail && <pre style={{ ...block, color: tk.text, background: tk.acSoft, borderRadius: 8, padding: '8px 12px' }}>{q.detail}</pre>}
      <div style={{ display: 'grid', gap: 8 }}>
        {q.options.map((o, i) => {
          const col = !answered ? null : i === q.answer ? tk.good : i === picked ? tk.bad : null;
          return (
            <button key={i} type="button" disabled={answered} onClick={() => setPicks([...picks, i])}
              style={{ ...block, fontSize: '0.86rem', textAlign: 'left', minHeight: 44, padding: '10px 14px', borderRadius: 8, cursor: answered ? 'default' : 'pointer', color: tk.text, border: `1px solid ${col || tk.line}`, background: col ? `${col}1f` : tk.d ? 'rgba(255,255,255,0.04)' : '#fff' }}>
              {o}{answered && i === q.answer ? '  ✓' : answered && i === picked ? '  ✗' : ''}
            </button>
          );
        })}
      </div>
      {answered && (
        <div style={{ display: 'grid', gap: 10 }}>
          <div role="status">
            <b style={{ ...sans, fontSize: '0.9rem', color: ok ? tk.good : tk.bad }}>{ok ? 'Correct' : 'Not this time'}</b>
            <pre style={{ ...block, color: tk.sub, marginTop: 4 }}>{q.proof}</pre>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" autoFocus={wide} onClick={next} style={btn(true)}>{at + 1 < total ? 'Next question' : 'See my result'}</button>
            <button type="button" aria-expanded={replay} onClick={() => { if (!replay) trackEvent('playground_viva_replay', { kind: q.kind }); setReplay(!replay); }} style={btn(false)}>{replay ? 'Hide replay' : 'Show me'}</button>
          </div>
          {replay && (
            <div style={{ borderTop: `1px solid ${tk.line}`, paddingTop: 12, display: 'grid', gap: 10 }}>
              <p style={{ ...text, fontSize: '0.82rem' }}>
                {q.kind === 'change' ? `This is your program with line ${q.line} changed. Step through it from here.`
                  : q.kind === 'remove' ? `This is your program with line ${q.line} deleted (“pass” means “do nothing”). Step through it from here.`
                    : q.kind === 'count' ? `Line ${q.line} is about to run. Press Next to follow it.`
                      : `This is the moment just after line ${q.line}. Press Back to see how it got here.`}
              </p>
              <PyVisualizer key={at} code={changed ? q.code : quiz.code} stdin={quiz.stdin} tk={tk} onStepLine={onStepLine} compact={!wide || changed}
                jump={{ line: q.line, nth: q.nth, after: !changed && q.kind !== 'count' }} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
