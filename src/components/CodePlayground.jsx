// src/components/CodePlayground.jsx — Code Playground v2
//
//  • Real editor: syntax colours, auto-indent, bracket/quote pairing, Tab / Shift+Tab, Ctrl+/ comment, undo-safe
//  • Program input (stdin) + test cases with pass/fail
//  • AI that USES your run: explain (beginner / line-by-line / exam / review) and fix-the-error with a diff + Apply/Undo
//  • Instant rule-based error hints (work even when AI is unavailable)
//  • Short share links (code compressed into the URL #fragment — old ?code= links still work and no longer crash)
//  • Autosave per language, 6 verified examples per language, history, download, Replit hand-off
//
// Backend contract is unchanged: POST /api/run-code { compiler, code, input } → { output, error, status }

import { useState, useRef, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import { useSearchParams, useLocation, Link } from 'react-router-dom';
import BackButton from './BackButton';
import { useTheme } from '../ThemeContext';
import { LANGUAGES, LANG_MAP, TOOL_MODELS } from '../constants';
import { trackEvent } from '../utils';
import { copyTo, downloadBlob } from '../resumeCore';
import {
  highlight, editEnter, editTab, editComment, editType, editBackspace, needsInput, parseRun, compareOutput, quickHint,
  diffLines, compactDiff, parseMarkdown, inlineParts, encodeShare, decodeShare, EXAMPLE_LIB, EXPLAIN_MODES, explainCode, fixCode,
  downloadName, REPLIT_TEMPLATE, errorLines,
} from '../playgroundCore';
import OutputActions from './OutputActions';
import { runPython, BrowserPythonUnavailable, browserPythonSupported } from '../lib/browserPython';

// CodeMirror editor, loaded on demand; the lightweight editor below is shown until it arrives.
const PlaygroundEditor = lazy(() => import('./PlaygroundEditor'));
const PyVisualizer = lazy(() => import('./PyVisualizer'));
const PyViva = lazy(() => import('./PyViva'));

const LS = { history: 'zeroapi:playground:history', last: 'zeroapi:playground:v2:last', fs: 'zeroapi:playground:v2:fs', code: (l) => `zeroapi:playground:v2:${l}`, pyEngine: 'zeroapi:playground:pyengine' };
const MAX_OUT = 20000;
const MAX_CASES = 8;
const RUN_TIMEOUT_MS = 30000;

const lsGet = (k, d = null) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full / blocked */ } };

function useMedia(q) {
  const [m, setM] = useState(() => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(q).matches : false));
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia(q);
    const f = () => setM(mq.matches);
    f();
    mq.addEventListener ? mq.addEventListener('change', f) : mq.addListener(f);
    return () => (mq.removeEventListener ? mq.removeEventListener('change', f) : mq.removeListener(f));
  }, [q]);
  return m;
}

function tokens(d) {
  return {
    d,
    text: d ? '#ffffff' : '#1a1a1a',
    sub: d ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)',
    mute: d ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.5)',
    line: d ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)',
    soft: d ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.04)',
    panel: d ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.03)',
    editor: d ? '#0e1916' : '#fbfcfc',
    ac: 'var(--accent)',
    acSoft: 'var(--accent-light)',
    acLine: 'var(--accent)',
    onAc: 'var(--on-accent)',
    good: d ? '#34d399' : '#059669',
    bad: d ? '#ff6b6b' : '#dc2626',
    warn: d ? '#fb923c' : '#b45309',
    info: d ? '#60a5fa' : '#2563eb',
    grad: 'var(--accent)',
    mono: "'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace",
  };
}

const SYNTAX_CSS = (d) => `
.pgt-kw{color:${d ? '#c4a7ff' : '#047857'};font-weight:600}.pgt-ty{color:${d ? '#67e8f9' : '#0e7490'}}.pgt-bi{color:${d ? '#7dd3fc' : '#0369a1'}}
.pgt-fn{color:${d ? '#93c5fd' : '#1d4ed8'}}.pgt-str{color:${d ? '#86efac' : '#15803d'}}.pgt-num{color:${d ? '#fdba74' : '#c2410c'}}
.pgt-com{color:${d ? '#7b8294' : '#6b7280'};font-style:italic}.pgt-pp{color:${d ? '#f0abfc' : '#a21caf'}}
.pg-ta::selection{background:${d ? 'rgba(52,211,153,0.35)' : 'rgba(4,120,87,0.25)'};color:transparent}
.pg-ta{-webkit-text-fill-color:transparent}
`;

/* ─────────────── editor ─────────────── */
function applyEdit(ta, ed) {
  let done = false;
  try {
    ta.focus();
    ta.setSelectionRange(ed.from, ed.to);
    if (typeof document.execCommand === 'function') done = ed.text === '' ? document.execCommand('delete') : document.execCommand('insertText', false, ed.text);
  } catch { done = false; }
  if (!done) {
    ta.setRangeText(ed.text, ed.from, ed.to, 'end');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
  ta.setSelectionRange(ed.selStart, ed.selEnd);
}

function CodeEditor({ value, onChange, lang, fontSize, tk, onRun, taRef, minHeight = 280 }) {
  const html = useMemo(() => (value.length > 40000 ? value.replace(/&/g, '&amp;').replace(/</g, '&lt;') : highlight(value, lang)), [value, lang]);
  const lines = useMemo(() => value.split('\n').length, [value]);
  const gutterW = String(lines).length * 0.62 + 1.9;
  const shared = {
    fontFamily: tk.mono, fontSize, lineHeight: 1.75, letterSpacing: 0, tabSize: 4, MozTabSize: 4,
    padding: '16px 18px 16px 12px', margin: 0, whiteSpace: 'pre', wordBreak: 'normal', overflowWrap: 'normal', border: 0, boxSizing: 'border-box',
  };

  // typed characters → bracket / quote pairing (native beforeinput so it also works with mobile keyboards)
  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return undefined;
    const h = (ev) => {
      if (ev.isComposing || ev.inputType !== 'insertText' || !ev.data || ev.data.length !== 1) return;
      const ed = editType(ta.value, ta.selectionStart, ta.selectionEnd, ev.data, lang);
      if (!ed) return;
      ev.preventDefault();
      if (ed.skip) { ta.setSelectionRange(ed.selStart, ed.selEnd); return; }
      applyEdit(ta, ed);
    };
    ta.addEventListener('beforeinput', h);
    return () => ta.removeEventListener('beforeinput', h);
  }, [lang, taRef]);

  const onKeyDown = (e) => {
    const ta = e.currentTarget;
    const mod = e.ctrlKey || e.metaKey;
    if (e.nativeEvent?.isComposing) return;
    if (mod && e.key === 'Enter') { e.preventDefault(); onRun(); return; }
    if (mod && e.key === '/') { e.preventDefault(); applyEdit(ta, editComment(ta.value, ta.selectionStart, ta.selectionEnd, lang)); return; }
    if (e.key === 'Tab' && !mod && !e.altKey) { e.preventDefault(); applyEdit(ta, editTab(ta.value, ta.selectionStart, ta.selectionEnd, lang, e.shiftKey)); return; }
    if (e.key === 'Enter' && !mod && !e.shiftKey && !e.altKey) { e.preventDefault(); applyEdit(ta, editEnter(ta.value, ta.selectionStart, ta.selectionEnd, lang)); return; }
    if (e.key === 'Backspace' && !mod && !e.altKey) {
      const ed = editBackspace(ta.value, ta.selectionStart, ta.selectionEnd);
      if (ed) { e.preventDefault(); applyEdit(ta, ed); }
    }
  };

  return (
    <div style={{ display: 'flex', overflowX: 'auto', background: tk.editor, minHeight }}>
      <style>{SYNTAX_CSS(tk.d)}</style>
      <div aria-hidden style={{ ...shared, flex: 'none', width: `${gutterW}em`, textAlign: 'right', color: tk.mute, userSelect: 'none', borderRight: `1px solid ${tk.line}`, padding: '16px 10px 16px 6px', background: tk.d ? 'rgba(0,0,0,0.18)' : 'rgba(0,0,0,0.025)' }}>
        {Array.from({ length: lines }, (_, i) => i + 1).join('\n')}
      </div>
      <div style={{ position: 'relative', flex: '1 0 auto', minWidth: 0 }}>
        <pre aria-hidden style={{ ...shared, position: 'relative', color: tk.text, pointerEvents: 'none', minHeight }} dangerouslySetInnerHTML={{ __html: `${html}\n` }} />
        <textarea
          ref={taRef} className="pg-ta code-editor" value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown}
          spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" wrap="off" aria-label="Code editor"
          style={{ ...shared, position: 'absolute', inset: 0, width: '100%', height: '100%', background: 'transparent', color: 'transparent', caretColor: tk.d ? '#fff' : '#111', resize: 'none', outline: 'none', overflow: 'hidden' }}
        />
      </div>
    </div>
  );
}

/* ─────────────── small UI bits ─────────────── */
function Btn({ tk, children, onClick, disabled, kind = 'soft', title, style, 'aria-label': aria }) {
  const kinds = {
    soft: { background: tk.soft, border: `1px solid ${tk.line}`, color: tk.sub },
    accent: { background: tk.acSoft, border: `1px solid ${tk.acLine}`, color: tk.ac },
    primary: { background: tk.grad, border: 'none', color: tk.onAc, fontWeight: 600 },
    danger: { background: 'transparent', border: `1px solid ${tk.bad}66`, color: tk.bad },
    good: { background: `${tk.good}1f`, border: `1px solid ${tk.good}66`, color: tk.good },
  };
  return (
    <button type="button" onClick={onClick} disabled={disabled} title={title} aria-label={aria} style={{
      fontFamily: 'inherit', fontSize: '0.76rem', fontWeight: 500, borderRadius: 8, padding: '7px 12px', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.55 : 1,
      display: 'inline-flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap', minHeight: 34, ...kinds[kind], ...style,
    }}>{children}</button>
  );
}

function Markdown({ text, tk }) {
  const blocks = useMemo(() => parseMarkdown(text), [text]);
  const inl = (s) => inlineParts(s).map((p, i) => (p.t === 'bold' ? <strong key={i} style={{ color: tk.text }}>{p.v}</strong> : p.t === 'code' ? <code key={i} style={{ fontFamily: tk.mono, fontSize: '0.86em', background: tk.soft, padding: '1px 5px', borderRadius: 4 }}>{p.v}</code> : <span key={i}>{p.v}</span>));
  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.88rem', lineHeight: 1.7, color: tk.sub, display: 'grid', gap: 10 }}>
      {blocks.map((b, i) => {
        if (b.type === 'heading') return <div key={i} style={{ fontFamily: tk.mono, fontSize: '0.74rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: tk.ac, marginTop: 6 }}>{b.text}</div>;
        if (b.type === 'para') return <div key={i}>{inl(b.text)}</div>;
        if (b.type === 'list') return <ul key={i} style={{ margin: 0, paddingLeft: 20 }}>{b.items.map((it, k) => <li key={k} style={{ marginBottom: 3 }}>{inl(it)}</li>)}</ul>;
        if (b.type === 'code') return <pre key={i} style={{ margin: 0, padding: '10px 12px', background: tk.soft, border: `1px solid ${tk.line}`, borderRadius: 8, fontFamily: tk.mono, fontSize: '0.78rem', overflowX: 'auto', color: tk.text }}>{b.text}</pre>;
        if (b.type === 'table') return (
          <div key={i} style={{ overflowX: 'auto' }}>
            <table style={{ borderCollapse: 'collapse', fontFamily: tk.mono, fontSize: '0.74rem', minWidth: '100%' }}>
              <thead><tr>{b.head.map((c, k) => <th key={k} style={{ textAlign: 'left', padding: '6px 10px', borderBottom: `1px solid ${tk.acLine}`, color: tk.ac, whiteSpace: 'nowrap' }}>{c}</th>)}</tr></thead>
              <tbody>{b.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j} style={{ padding: '5px 10px', borderBottom: `1px solid ${tk.line}`, color: tk.text, whiteSpace: 'nowrap' }}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        );
        return null;
      })}
    </div>
  );
}

function DiffView({ before, after, tk }) {
  const rows = useMemo(() => compactDiff(diffLines(before, after)), [before, after]);
  return (
    <pre style={{ margin: 0, padding: '8px 0', background: tk.soft, border: `1px solid ${tk.line}`, borderRadius: 8, fontFamily: tk.mono, fontSize: '0.74rem', overflowX: 'auto', lineHeight: 1.6 }}>
      {rows.map((r, i) => (
        <div key={i} style={{ padding: '0 10px', whiteSpace: 'pre', background: r.t === 'add' ? `${tk.good}22` : r.t === 'del' ? `${tk.bad}22` : 'transparent', color: r.t === 'skip' ? tk.mute : r.t === 'add' ? tk.good : r.t === 'del' ? tk.bad : tk.sub }}>
          {r.t === 'add' ? '+ ' : r.t === 'del' ? '- ' : r.t === 'skip' ? '  ' : '  '}{r.text}
        </div>
      ))}
    </pre>
  );
}

const TABS = [['input', 'Input'], ['output', 'Output'], ['tests', 'Tests'], ['ai', 'AI help']];
const PY_TABS = [['input', 'Input'], ['output', 'Output'], ['visualize', 'Visualize'], ['viva', 'Viva'], ['tests', 'Tests'], ['ai', 'AI help']];
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ═════════════════════ main component ═════════════════════ */
export default function CodePlayground() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const tk = useMemo(() => tokens(isDark), [isDark]);
  const wide = useMedia('(min-width: 1000px)');
  const coarse = useMedia('(pointer: coarse)');
  const [searchParams] = useSearchParams();
  const standalone = useLocation().pathname === '/playground';
  const taRef = useRef(null);
  const panelRef = useRef(null);
  const editorApi = useRef(null);
  const sectionRef = useRef(null);
  // Load the full editor only when the playground is close to the screen (it sits low on the home page).
  const [nearView, setNearView] = useState(false);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setNearView(true); return undefined; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setNearView(true); io.disconnect(); } }, { rootMargin: '800px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // legacy ?code= links: searchParams already decodes — do NOT decode again (that crashed on "%d")
  const legacyCode = searchParams.get('code');
  const legacyLang = searchParams.get('lang');

  const [lang, setLang] = useState(() => LANGUAGES.find((l) => l.value === (legacyLang || lsGet(LS.last))) || LANGUAGES[0]);
  const initial = useMemo(() => lsGet(LS.code(lang.value)), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [code, setCode] = useState(() => legacyCode ?? initial?.code ?? lang.starter);
  const [stdin, setStdin] = useState(() => (legacyCode ? '' : initial?.stdin ?? ''));
  const [cases, setCases] = useState(() => (legacyCode ? [] : initial?.cases ?? []));

  const [tab, setTab] = useState('output');
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState(null);
  const [runErr, setRunErr] = useState('');
  const [testsRunning, setTestsRunning] = useState(false);

  const [aiMode, setAiMode] = useState('beginner');
  const [explaining, setExplaining] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [fixing, setFixing] = useState(false);
  const [fix, setFix] = useState(null);
  const [aiErr, setAiErr] = useState('');
  const [undoCode, setUndoCode] = useState(null);

  const [fontSize, setFontSize] = useState(() => lsGet(LS.fs, 14));
  // Python runs in the browser (Pyodide: numpy, pandas, matplotlib…) unless the visitor picks the server.
  const [pyEngine, setPyEngine] = useState(() => (lsGet(LS.pyEngine, 'browser') === 'server' || !browserPythonSupported() ? 'server' : 'browser'));
  const [runStatus, setRunStatus] = useState('');
  const [engineNote, setEngineNote] = useState('');
  const [menu, setMenu] = useState(''); // '' | examples | history | more
  const narrow = useMedia('(max-width: 599px)');
  const [stepLine, setStepLine] = useState(0); // line highlighted by the visualiser
  // Viva: while questions are being answered, the code is locked and Run, AI help and the other tabs are off.
  const [vivaOn, setVivaOn] = useState(false);
  const pastedLines = useRef(new Set()); // lines the viva asks about first
  const onPasteText = useCallback((text) => { text.split('\n').forEach((l) => { if (l.trim()) pastedLines.current.add(l.trim()); }); }, []);
  // Focus: editor and output fill the whole screen (Esc or the button to leave).
  const [focus, setFocus] = useState(false);
  useEffect(() => {
    if (!focus) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setFocus(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [focus]);
  const [flash, setFlash] = useState('');
  const [sharedNote, setSharedNote] = useState('');
  const [recent, setRecent] = useState(() => lsGet(LS.history, []));

  const effFont = coarse ? Math.max(16, fontSize) : fontSize;
  const flashMsg = (m) => { setFlash(m); setTimeout(() => setFlash(''), 2200); };
  const wantsInput = useMemo(() => needsInput(code, lang.value), [code, lang.value]);

  /* ── open a shared #s= link ── */
  useEffect(() => {
    const m = /^#s=(.+)$/.exec(window.location.hash || '');
    if (!m) return;
    decodeShare(m[1]).then((s) => {
      const l = LANGUAGES.find((x) => x.value === s.lang);
      if (l) setLang(l);
      setCode(s.code); setStdin(s.stdin || ''); setCases([]); setResult(null);
      if (s.viva && s.lang === 'python') { setTab('viva'); setSharedNote('Someone shared this program with you for a viva. Read it first, then start.'); }
      else setSharedNote('Loaded shared code. Review it before running.');
      try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch { /* ignore */ }
    }).catch(() => setSharedNote('That share link is damaged or too old.'));
  }, []);

  /* ── autosave (per language) ── */
  useEffect(() => {
    const t = setTimeout(() => { lsSet(LS.code(lang.value), { code, stdin, cases }); lsSet(LS.last, lang.value); }, 400);
    return () => clearTimeout(t);
  }, [code, stdin, cases, lang.value]);

  const switchLang = (l) => {
    if (l.value === lang.value) return;
    lsSet(LS.code(lang.value), { code, stdin, cases });
    const saved = lsGet(LS.code(l.value));
    setLang(l); setCode(saved?.code ?? l.starter); setStdin(saved?.stdin ?? ''); setCases(saved?.cases ?? []);
    setResult(null); setRunErr(''); setExplanation(''); setFix(null); setAiErr(''); setUndoCode(null); setMenu('');
    if (l.value !== 'python') setTab((t) => (t === 'visualize' || t === 'viva' ? 'output' : t));
  };

  const resetCode = () => {
    if (code !== lang.starter && !window.confirm('Reset to the starter program? Your current code will be replaced.')) return;
    setUndoCode(code); setCode(lang.starter); setStdin(''); setCases([]); setResult(null); setFix(null); setExplanation('');
  };

  const loadExample = (ex) => {
    if (code !== lang.starter && code.trim() && !window.confirm('Replace your current code with this example?')) return;
    setUndoCode(code); setCode(ex.code); setStdin(ex.stdin || ''); setCases([]); setResult(null); setFix(null); setExplanation(''); setMenu('');
    trackEvent('playground_example', { language: lang.label, title: ex.title });
  };

  /* ── run ── */
  const execute = useCallback(async (codeText, input) => {
    if (lang.value === 'python' && pyEngine === 'browser') {
      try {
        return await runPython(codeText, input, { onStatus: setRunStatus });
      } catch (e) {
        if (!(e instanceof BrowserPythonUnavailable)) throw e;
        setEngineNote(`${e.message} This run used the server instead.`);
        trackEvent('playground_python_fallback', { reason: e.message.slice(0, 80) });
      } finally { setRunStatus(''); }
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), RUN_TIMEOUT_MS);
    const t0 = performance.now();
    try {
      const res = await fetch('/api/run-code', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
        body: JSON.stringify({ compiler: LANG_MAP[lang.value] || lang.value, code: codeText, input }),
      });
      let data = null;
      try { data = await res.json(); } catch { /* not JSON */ }
      if (!data) throw new Error(`The run server returned an unexpected response (${res.status}).`);
      return parseRun(data, Math.round(performance.now() - t0));
    } catch (e) {
      if (e?.name === 'AbortError') return { ok: false, kind: 'timeout', stdout: '', stderr: '', text: `Stopped after ${RUN_TIMEOUT_MS / 1000} seconds. Check for an infinite loop, or a program that is waiting for input you didn't provide.`, ms: RUN_TIMEOUT_MS, hasStdout: false, hasStderr: true };
      throw e;
    } finally { clearTimeout(timer); }
  }, [lang.value, pyEngine]);

  const saveHistory = (r) => {
    const entry = { id: newId(), code: code.slice(0, 5000), stdin: stdin.slice(0, 500), language: lang.value, output: r.text.slice(0, 1000), hasError: !r.ok, timestamp: Date.now() };
    const updated = [entry, ...lsGet(LS.history, [])].slice(0, 20);
    lsSet(LS.history, updated); setRecent(updated);
  };

  const runCode = useCallback(async () => {
    if (!code.trim() || running || vivaOn) return;
    setRunning(true); setRunErr(''); setFix(null); setAiErr(''); setTab('output'); setEngineNote('');
    trackEvent('playground_run', { language: lang.label, engine: lang.value === 'python' ? pyEngine : 'server' });
    try {
      const r = await execute(code, stdin);
      setResult(r); saveHistory(r);
    } catch (e) { setResult(null); setRunErr(e?.message || 'Connection error. Check your internet and try again.'); }
    setRunning(false);
    if (!wide) setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  }, [code, stdin, running, execute, lang.label, wide, vivaOn]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── tests ── */
  const addCase = (input = '', expected = '') => { if (cases.length >= MAX_CASES) return; setCases([...cases, { id: newId(), input, expected, status: 'idle' }]); setTab('tests'); };
  const patchCase = (id, p) => setCases((cs) => cs.map((c) => (c.id === id ? { ...c, ...p } : c)));
  const runTests = async () => {
    if (!code.trim() || !cases.length || testsRunning) return;
    setTestsRunning(true); trackEvent('playground_tests', { language: lang.label, n: cases.length });
    setCases((cs) => cs.map((c) => ({ ...c, status: 'idle', actual: '', msg: '' })));
    for (const c of cases) {
      patchCase(c.id, { status: 'running' });
      try {
        const r = await execute(code, c.input);
        if (!r.ok) { patchCase(c.id, { status: 'error', actual: r.text, msg: r.kind === 'compile_error' ? 'Compile error' : 'Runtime error' }); continue; }
        if (!c.expected.trim()) { patchCase(c.id, { status: 'ran', actual: r.stdout.trim(), msg: 'No expected output set' }); continue; }
        const cmp = compareOutput(r.stdout, c.expected);
        patchCase(c.id, cmp.pass ? { status: 'pass', actual: r.stdout.trim(), msg: '' } : { status: 'fail', actual: r.stdout.trim(), msg: `Line ${cmp.line}: got “${cmp.got}”, expected “${cmp.want}”` });
      } catch (e) { patchCase(c.id, { status: 'error', actual: '', msg: e?.message || 'Connection error' }); }
      await new Promise((res) => setTimeout(res, 250));
    }
    setTestsRunning(false);
  };
  const passed = cases.filter((c) => c.status === 'pass').length;

  /* ── AI ── */
  const runExplain = async () => {
    if (!code.trim() || explaining) return;
    setExplaining(true); setAiErr(''); setTab('ai'); trackEvent('playground_explain', { language: lang.label, mode: aiMode });
    try { setExplanation(await explainCode({ mode: aiMode, lang: lang.value, label: lang.label, code, stdin, run: result, model: TOOL_MODELS.codePlayground })); }
    catch (e) { setAiErr(e?.message || 'Could not get an explanation. Please try again.'); }
    setExplaining(false);
  };
  const runFix = async () => {
    if (!result || result.ok || fixing) return;
    setFixing(true); setAiErr(''); setFix(null); setTab('ai'); trackEvent('playground_fix', { language: lang.label });
    try {
      const f = await fixCode({ lang: lang.value, label: lang.label, code, stdin, run: result, model: TOOL_MODELS.codePlayground });
      setFix({ ...f, original: code });
    } catch (e) { setAiErr(e?.message || 'Could not suggest a fix. Please try again.'); }
    setFixing(false);
  };
  const applyFix = () => { if (!fix?.fixed) return; setUndoCode(code); setCode(fix.fixed); setFix({ ...fix, applied: true }); flashMsg('Fix applied — press Run to try it.'); trackEvent('playground_fix_applied', { language: lang.label }); };
  const undo = () => { if (undoCode == null) return; setCode(undoCode); setUndoCode(null); setFix((f) => (f ? { ...f, applied: false } : f)); };

  /* ── toolbar actions ── */
  const download = () => { downloadBlob(new Blob([code], { type: 'text/plain' }), downloadName(lang.value)); trackEvent('playground_download', { language: lang.label }); };
  const share = async () => {
    try {
      const token = await encodeShare({ lang: lang.value, code, stdin });
      const ok = await copyTo(`${window.location.origin}/playground#s=${token}`);
      flashMsg(ok ? 'Share link copied' : 'Could not copy the link');
      trackEvent('playground_share', { language: lang.label });
    } catch { flashMsg('Could not create a link'); }
  };
  const shareViva = async () => {
    try {
      const token = await encodeShare({ lang: 'python', code, stdin, viva: true });
      const ok = await copyTo(`${window.location.origin}/playground#s=${token}`);
      trackEvent('playground_viva_share');
      return ok;
    } catch { return false; }
  };
  const openReplit = async () => {
    await copyTo(code);
    window.open(`https://replit.com/new/${REPLIT_TEMPLATE[lang.value] || 'python'}?name=ZeroAPI-Export`, '_blank', 'noopener,noreferrer');
    flashMsg('Code copied — paste it into Replit');
    trackEvent('playground_replit', { language: lang.label });
  };
  const loadFromHistory = (e) => {
    const l = LANGUAGES.find((x) => x.value === e.language);
    if (l) setLang(l);
    setCode(e.code); setStdin(e.stdin || ''); setResult({ ok: !e.hasError, kind: e.hasError ? 'runtime_error' : 'success', text: e.output, stdout: e.output, stderr: '', ms: null });
    setFix(null); setExplanation(''); setMenu(''); setTab('output');
    trackEvent('playground_history_load', { language: e.language });
  };
  const clearHistory = () => { try { localStorage.removeItem(LS.history); } catch { /* ignore */ } setRecent([]); setMenu(''); };

  /* ── derived output view ── */
  const outText = result ? (result.text.length > MAX_OUT ? `${result.text.slice(0, MAX_OUT)}\n… output truncated` : result.text) : '';
  const hint = result && !result.ok ? quickHint(lang.value, result.text) : '';
  // Error Doctor: the page of this error, if there is one. Its rules are loaded only after a failed run.
  const [found, setFound] = useState(null), known = found && found.result === result ? found.entry : null;
  useEffect(() => {
    if (!result || result.ok || result.kind === 'timeout') return undefined; let on = true;
    import('../lib/errorDoctor').then(({ diagnose }) => { const k = diagnose(result.text, { lang: lang.value }).items[0]; if (on && k) setFound({ result, entry: k.entry }); }).catch(() => {});
    return () => { on = false; };
  }, [result, lang.value]);
  const statusLabel = !result ? '' : result.ok ? '✓ Success' : result.kind === 'compile_error' ? '✗ Compile error' : result.kind === 'timeout' ? '✗ Timed out' : '✗ Runtime error';
  const examples = EXAMPLE_LIB[lang.value] || [];
  const lineCount = code.split('\n').length;
  const errLines = useMemo(() => (result && !result.ok ? errorLines(lang.value, result.text, lineCount) : []), [result, lang.value, lineCount]);
  const goToLine = (n) => { if (editorApi.current) editorApi.current.goToLine(n); trackEvent('playground_goto_error', { language: lang.label }); };

  /* ═════════════ render ═════════════ */
  // Editor height: about 16 lines at least; grows with the code up to the screen height, then scrolls.
  const focusH = wide ? 'calc(100dvh - 150px)' : 'calc(100dvh - 400px)'; // on one column, leave room for the output below
  const edMin = focus ? focusH : narrow ? '300px' : wide ? '440px' : '360px';
  const edMax = focus ? focusH : narrow ? '70vh' : 'max(440px, calc(100vh - 240px))';
  const editorCard = (
    <div style={{ background: tk.panel, border: `1px solid ${tk.line}`, borderRadius: 16, overflow: 'clip', minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '10px 14px', borderBottom: `1px solid ${tk.line}`, background: tk.d ? 'rgba(0,0,0,0.25)' : 'rgba(0,0,0,0.04)', flexWrap: 'wrap' }}>
        {!narrow && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: tk.mono, fontSize: '0.75rem', color: tk.sub }}>{lang.label}</span>
          </div>
        )}
        <fieldset disabled={vivaOn} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', position: 'relative', border: 0, margin: 0, padding: 0, minWidth: 0, opacity: vivaOn ? 0.45 : 1 }}>
          <div style={{ position: 'relative' }}>
            <Btn tk={tk} kind="accent" onClick={() => setMenu(menu === 'examples' ? '' : 'examples')} aria-label="Examples">Examples</Btn>
            {menu === 'examples' && (
              <div style={{ position: 'absolute', top: 'calc(100% + 6px)', left: 0, zIndex: 30, minWidth: 230, maxWidth: '85vw', background: tk.d ? '#13221e' : '#fff', border: `1px solid ${tk.line}`, borderRadius: 12, boxShadow: '0 12px 40px rgba(0,0,0,0.35)', padding: 6 }}>
                {examples.map((ex) => (
                  <button key={ex.title} type="button" onClick={() => loadExample(ex)} style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', color: tk.text, padding: '9px 10px', borderRadius: 8, cursor: 'pointer', fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.84rem' }}>
                    {ex.title}{ex.stdin ? <span style={{ color: tk.mute, fontSize: '0.7rem' }}>  · uses input</span> : null}
                  </button>
                ))}
                <Link to={['c', 'cpp', 'java', 'python'].includes(lang.value) ? `/lab-programs/${lang.value}` : '/lab-programs'} onClick={() => setMenu('')} style={{ display: 'block', borderTop: `1px solid ${tk.line}`, marginTop: 4, color: tk.ac, padding: '9px 10px', textDecoration: 'none', fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.82rem', fontWeight: 600 }}>More: lab programs with output →</Link>
                <button type="button" onClick={() => { setMenu(''); resetCode(); }} style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', borderTop: `1px solid ${tk.line}`, marginTop: 4, color: tk.mute, padding: '9px 10px', cursor: 'pointer', fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.8rem' }}>↺ Reset to starter</button>
              </div>
            )}
          </div>
          {narrow ? (
            <div style={{ position: 'relative' }}>
              <Btn tk={tk} onClick={() => setMenu(menu === 'more' ? '' : 'more')} aria-expanded={menu === 'more'} aria-label="More actions">More ▾</Btn>
              {menu === 'more' && (
                <div style={{ position: 'absolute', top: 'calc(100% + 6px)', left: 0, zIndex: 30, minWidth: 210, background: tk.d ? '#13221e' : '#fff', border: `1px solid ${tk.line}`, borderRadius: 12, boxShadow: '0 12px 40px rgba(0,0,0,0.35)', padding: 6, display: 'grid', gap: 2 }}>
                  {[
                    ['Larger text', () => { const n = Math.min(22, fontSize + 1); setFontSize(n); lsSet(LS.fs, n); }],
                    ['Smaller text', () => { const n = Math.max(11, fontSize - 1); setFontSize(n); lsSet(LS.fs, n); }],
                    ['Download file', download],
                    ['Share link', share],
                    ['Open in Replit', openReplit],
                    [`History${recent.length ? ` (${recent.length})` : ''}`, () => setMenu('history')],
                  ].map(([label, fn]) => (
                    <button key={label} type="button" onClick={(e) => { e.stopPropagation(); if (!label.startsWith('History') && !label.endsWith('text')) setMenu(''); fn(); }}
                      style={{ textAlign: 'left', background: 'none', border: 'none', color: tk.text, padding: '10px 10px', borderRadius: 8, cursor: 'pointer', fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.86rem' }}>{label}</button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <>
            <Btn tk={tk} onClick={() => { const n = Math.max(11, fontSize - 1); setFontSize(n); lsSet(LS.fs, n); }} aria-label="Smaller text" title="Smaller text">A−</Btn>
            <Btn tk={tk} onClick={() => { const n = Math.min(22, fontSize + 1); setFontSize(n); lsSet(LS.fs, n); }} aria-label="Larger text" title="Larger text">A+</Btn>
            <Btn tk={tk} onClick={download} title="Download as a file">Download</Btn>
            <Btn tk={tk} onClick={share} title="Copy a short share link">Share</Btn>
            <Btn tk={tk} onClick={openReplit} title="Copy code and open Replit">Replit</Btn>
            </>
          )}
          <div style={{ position: narrow ? 'static' : 'relative' }}>
            {!narrow && <Btn tk={tk} kind={recent.length ? 'accent' : 'soft'} onClick={() => setMenu(menu === 'history' ? '' : 'history')} title="Recent runs">History{recent.length ? ` (${recent.length})` : ''}</Btn>}
            {menu === 'history' && (
              <div style={{ position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 30, width: 300, maxWidth: '85vw', ...(narrow ? { left: 0, width: 'auto', maxWidth: 'none' } : {}), maxHeight: 360, overflowY: 'auto', background: tk.d ? '#13221e' : '#fff', border: `1px solid ${tk.line}`, borderRadius: 12, boxShadow: '0 12px 40px rgba(0,0,0,0.35)', padding: 6 }}>
                {recent.length === 0 && <div style={{ padding: 12, color: tk.mute, fontSize: '0.8rem' }}>No runs yet.</div>}
                {recent.length > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 8px 8px', borderBottom: `1px solid ${tk.line}` }}><span style={{ fontFamily: tk.mono, fontSize: '0.62rem', color: tk.ac, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Recent runs</span><button type="button" onClick={clearHistory} style={{ background: 'none', border: 'none', color: tk.bad, fontSize: '0.65rem', cursor: 'pointer', fontFamily: tk.mono }}>Clear</button></div>}
                {recent.map((e) => (
                  <button key={e.id} type="button" onClick={() => loadFromHistory(e)} style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', borderBottom: `1px solid ${tk.line}`, padding: '8px 8px', cursor: 'pointer', color: tk.text }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: tk.mono, fontSize: '0.7rem' }}>
                      <span>{LANGUAGES.find((l) => l.value === e.language)?.label || e.language}</span>
                      <span style={{ color: tk.mute }}>{new Date(e.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div style={{ fontSize: '0.72rem', color: tk.mute, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.code.split('\n').find((l) => l.trim())?.slice(0, 48)}</div>
                    {e.hasError && <span style={{ fontSize: '0.62rem', color: tk.bad }}>Error</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
          <Btn tk={tk} onClick={() => { setMenu(''); setFocus((f) => !f); trackEvent('playground_focus', { on: !focus }); }} aria-pressed={focus}
            title={focus ? 'Leave full screen (Esc)' : 'Editor and output full screen'} aria-label={focus ? 'Leave full screen' : 'Full screen'}>{narrow ? (focus ? '✕' : '⛶') : (focus ? '✕ Exit' : '⛶ Focus')}</Btn>
          <Btn tk={tk} kind="primary" onClick={runCode} disabled={running} aria-label="Run code" style={{ padding: '8px 18px' }}>
            {running ? <><span className="spinner" style={{ width: 10, height: 10 }} /> Running…</> : '▶ Run'}
          </Btn>
        </fieldset>
      </div>
      {nearView ? (
        <Suspense fallback={<CodeEditor value={code} onChange={setCode} lang={lang.value} fontSize={effFont} tk={tk} onRun={runCode} taRef={taRef} minHeight={edMin} />}>
          <PlaygroundEditor value={code} onChange={setCode} lang={lang.value} fontSize={effFont} tk={tk} onRun={runCode} errors={errLines} stepLine={tab === 'visualize' || tab === 'viva' ? stepLine : 0} readOnly={vivaOn} onPasteText={onPasteText} followStep={wide || focus} apiRef={editorApi} showKeyBar={coarse} minHeight={edMin} maxHeight={edMax} />
        </Suspense>
      ) : <CodeEditor value={code} onChange={setCode} lang={lang.value} fontSize={effFont} tk={tk} onRun={runCode} taRef={taRef} minHeight={edMin} />}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '7px 14px', borderTop: `1px solid ${tk.line}`, fontFamily: tk.mono, fontSize: '0.62rem', color: tk.mute, flexWrap: 'wrap' }}>
        <span>{lineCount} lines · autosaved</span>
        {lang.value === 'python' && browserPythonSupported() && (
          <span role="group" aria-label="Where Python runs" style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
            Run in:
            {[['browser', 'Browser'], ['server', 'Server']].map(([k, l]) => (
              <button key={k} type="button" aria-pressed={pyEngine === k} onClick={() => { setPyEngine(k); lsSet(LS.pyEngine, k); setEngineNote(''); trackEvent('playground_python_engine', { engine: k }); }}
                title={k === 'browser' ? 'Runs on your device: numpy, pandas, matplotlib and more; no run limit' : 'Runs on our server: standard library only'}
                style={{ fontFamily: tk.mono, fontSize: '0.62rem', padding: '2px 8px', borderRadius: 999, cursor: 'pointer', border: `1px solid ${pyEngine === k ? tk.ac : tk.line}`, background: pyEngine === k ? tk.acSoft : 'transparent', color: pyEngine === k ? tk.ac : tk.mute }}>{l}</button>
            ))}
          </span>
        )}
        {!coarse && <span>Ctrl+Space suggest · Ctrl+F find · Ctrl+/ comment · Ctrl+Enter run</span>}
      </div>
    </div>
  );

  const panel = (
    <div ref={panelRef} style={{ background: tk.panel, border: `1px solid ${tk.line}`, borderRadius: 16, overflow: 'hidden', minWidth: 0, scrollMarginTop: 80, display: 'flex', flexDirection: 'column', ...(wide || focus ? { position: 'absolute', inset: 0 } : {}) }}>
      <div role="tablist" style={{ flex: 'none', display: 'flex', borderBottom: `1px solid ${tk.line}`, background: tk.d ? 'rgba(0,0,0,0.25)' : 'rgba(0,0,0,0.04)', overflowX: 'auto' }}>
        {(lang.value === 'python' ? PY_TABS : TABS).map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} type="button" onClick={() => setTab(k)} disabled={vivaOn && k !== 'viva'} title={vivaOn && k !== 'viva' ? 'Finish or stop the viva first' : undefined} style={{
            opacity: vivaOn && k !== 'viva' ? 0.4 : 1,
            flex: '1 0 auto', padding: '11px 14px', cursor: 'pointer', background: tab === k ? tk.acSoft : 'transparent', border: 'none', borderBottom: `2px solid ${tab === k ? 'var(--accent)' : 'transparent'}`,
            color: tab === k ? tk.ac : tk.sub, fontSize: '0.8rem', fontWeight: tab === k ? 600 : 500, whiteSpace: 'nowrap',
          }}>
            {l}{k === 'input' && wantsInput && !stdin.trim() ? ' •' : ''}{k === 'tests' && cases.length ? ` ${passed}/${cases.length}` : ''}{k === 'output' && result ? (result.ok ? ' ✓' : ' ✗') : ''}
          </button>
        ))}
      </div>

      <div style={{ padding: 16, display: 'grid', gap: 12, minHeight: 200, alignContent: 'start', ...(wide || focus ? { flex: 1, minHeight: 0, overflowY: 'auto' } : {}) }}>
        {sharedNote && !vivaOn && <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.8rem', color: tk.info, background: `${tk.info}14`, border: `1px solid ${tk.info}44`, borderRadius: 10, padding: '8px 12px' }}>{sharedNote}</div>}

        {tab === 'input' && (
          <>
            <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.84rem', color: tk.sub, lineHeight: 1.6 }}>Type what the program should read — one value per line, exactly as a user would type it.</div>
            {wantsInput && !stdin.trim() && <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.8rem', color: tk.warn, background: `${tk.warn}14`, border: `1px solid ${tk.warn}44`, borderRadius: 10, padding: '8px 12px' }}>This program reads input. Add the values below before running, or it will stop with an end-of-input error.</div>}
            <textarea value={stdin} onChange={(e) => setStdin(e.target.value)} rows={7} placeholder={'10\nhello'} aria-label="Program input"
              onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runCode(); } }}
              style={{ width: '100%', boxSizing: 'border-box', background: tk.editor, border: `1px solid ${tk.line}`, borderRadius: 10, padding: 12, color: tk.text, fontFamily: tk.mono, fontSize: Math.max(16, 13), lineHeight: 1.6, resize: 'vertical', outline: 'none' }} />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Btn tk={tk} kind="primary" onClick={runCode} disabled={running}>{running ? 'Running…' : '▶ Run with this input'}</Btn>
              <Btn tk={tk} onClick={() => addCase(stdin, result?.ok ? result.stdout.trim() : '')} disabled={cases.length >= MAX_CASES}>+ Save as test case</Btn>
            </div>
          </>
        )}

        {tab === 'output' && (
          <>
            {runErr && <div role="alert" style={{ color: tk.bad, fontFamily: tk.mono, fontSize: '0.8rem' }}>⚠ {runErr}</div>}
            {!result && !runErr && !running && <div style={{ color: tk.mute, fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.88rem', lineHeight: 1.7 }}>Press <b>▶ Run</b> (or Ctrl+Enter) to see your program’s output here.{wantsInput && !stdin.trim() ? ' This program reads input — add it in the Input tab first.' : ''}</div>}
            {running && <div style={{ color: tk.sub, display: 'flex', gap: 8, alignItems: 'center', fontFamily: tk.mono, fontSize: '0.8rem', lineHeight: 1.5 }}><span className="spinner" style={{ width: 12, height: 12, flex: 'none' }} /> {runStatus || 'Running…'}</div>}
            {engineNote && <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.8rem', color: tk.info, background: `${tk.info}14`, border: `1px solid ${tk.info}44`, borderRadius: 10, padding: '8px 12px' }}>{engineNote}</div>}
            {result && !running && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: tk.mono, fontSize: '0.74rem', color: result.ok ? tk.good : tk.bad, fontWeight: 700 }}>{statusLabel}{result.ms != null ? <span style={{ color: tk.mute, fontWeight: 400 }}>  · {result.ms} ms</span> : null}</span>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <Btn tk={tk} onClick={async () => flashMsg((await copyTo(result.text)) ? 'Output copied' : 'Copy failed')}>⧉ Copy</Btn>
                    <Btn tk={tk} onClick={() => { setResult(null); setRunErr(''); }}>Clear</Btn>
                  </div>
                </div>
                <pre style={{ margin: 0, padding: 14, background: tk.editor, border: `1px solid ${tk.line}`, borderRadius: 10, fontFamily: tk.mono, fontSize: 13, lineHeight: 1.65, color: result.ok ? tk.text : tk.bad, whiteSpace: 'pre-wrap', wordBreak: 'break-word', maxHeight: 420, overflow: 'auto' }}>{outText}</pre>
                {result.images?.length > 0 && (
                  <div style={{ display: 'grid', gap: 10 }}>
                    {result.images.map((src, i) => (
                      <figure key={i} style={{ margin: 0, background: '#fff', border: `1px solid ${tk.line}`, borderRadius: 10, padding: 8 }}>
                        <img src={src} alt={`Chart ${i + 1} from your program`} style={{ display: 'block', maxWidth: '100%', height: 'auto', margin: '0 auto' }} />
                        <figcaption style={{ textAlign: 'right', marginTop: 4 }}>
                          <a href={src} download={`zeroapi-chart-${i + 1}.png`} style={{ fontFamily: tk.mono, fontSize: '0.7rem', color: '#047857' }}>Download PNG</a>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
                {result.ok && wantsInput && !stdin.trim() && <div style={{ color: tk.warn, fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.8rem' }}>Tip: this program reads input but the Input tab is empty.</div>}
                {errLines.length > 0 && (
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.82rem', color: tk.sub }}>
                    <span>Error on</span>
                    {errLines.map((n) => <Btn key={n} tk={tk} kind="danger" onClick={() => goToLine(n)} title={`Jump to line ${n} in the editor`}>line {n} →</Btn>)}
                  </div>
                )}
                {hint && <div style={{ background: `${tk.warn}14`, border: `1px solid ${tk.warn}44`, borderRadius: 10, padding: '10px 12px', fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.84rem', color: tk.text, lineHeight: 1.6 }}><b style={{ color: tk.warn }}>Quick hint · </b>{hint}</div>}
                {known && <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.88rem', color: tk.text, lineHeight: 1.6 }}><Link to="/errors" state={{ text: result.text, code, lang: lang.value }} style={{ color: tk.d ? '#34d399' : '#047857', fontWeight: 600 }}>Why does this happen? {known.title}</Link></div>}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {!result.ok && <Btn tk={tk} kind="primary" onClick={runFix} disabled={fixing}>{fixing ? 'Finding the fix…' : 'Explain error & fix it'}</Btn>}
                  <Btn tk={tk} kind="accent" onClick={runExplain} disabled={explaining}>{explaining ? 'Explaining…' : 'Explain my code'}</Btn>
                  {result.ok && <Btn tk={tk} onClick={() => addCase(stdin, result.stdout.trim())} disabled={cases.length >= MAX_CASES}>+ Save as test case</Btn>}
                  {result.ok && lang.value === 'python' && <Btn tk={tk} onClick={() => setTab('viva')}>Can you explain it? Take the viva</Btn>}
                </div>
              </>
            )}
          </>
        )}

        {tab === 'tests' && (
          <>
            <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.84rem', color: tk.sub, lineHeight: 1.6 }}>Add inputs with the output you expect. Run them all to check your program before submitting an assignment. Extra spaces at line ends and a final blank line are ignored.</div>
            {cases.length === 0 && <div style={{ color: tk.mute, fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.84rem' }}>No test cases yet. Run your program, then press “Save as test case”, or add one below.</div>}
            {cases.map((c, i) => {
              const col = c.status === 'pass' ? tk.good : c.status === 'fail' || c.status === 'error' ? tk.bad : tk.mute;
              return (
                <div key={c.id} style={{ border: `1px solid ${tk.line}`, borderLeft: `3px solid ${col}`, borderRadius: 10, padding: 10, display: 'grid', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: tk.mono, fontSize: '0.7rem', color: col }}>Test {i + 1} {c.status === 'pass' ? '✓ passed' : c.status === 'fail' ? '✗ failed' : c.status === 'error' ? '✗ error' : c.status === 'running' ? '… running' : c.status === 'ran' ? '· ran' : ''}</span>
                    <button type="button" onClick={() => setCases(cases.filter((x) => x.id !== c.id))} aria-label={`Delete test ${i + 1}`} style={{ background: 'none', border: 'none', color: tk.mute, cursor: 'pointer', fontSize: '1rem' }}>×</button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 8 }}>
                    <label><div style={{ fontFamily: tk.mono, fontSize: '0.6rem', color: tk.mute, textTransform: 'uppercase', marginBottom: 3 }}>Input</div>
                      <textarea value={c.input} onChange={(e) => patchCase(c.id, { input: e.target.value, status: 'idle' })} rows={2} style={{ width: '100%', boxSizing: 'border-box', background: tk.editor, border: `1px solid ${tk.line}`, borderRadius: 8, padding: 8, color: tk.text, fontFamily: tk.mono, fontSize: 16, resize: 'vertical' }} /></label>
                    <label><div style={{ fontFamily: tk.mono, fontSize: '0.6rem', color: tk.mute, textTransform: 'uppercase', marginBottom: 3 }}>Expected output</div>
                      <textarea value={c.expected} onChange={(e) => patchCase(c.id, { expected: e.target.value, status: 'idle' })} rows={2} style={{ width: '100%', boxSizing: 'border-box', background: tk.editor, border: `1px solid ${tk.line}`, borderRadius: 8, padding: 8, color: tk.text, fontFamily: tk.mono, fontSize: 16, resize: 'vertical' }} /></label>
                  </div>
                  {(c.status === 'fail' || c.status === 'error') && <div style={{ fontFamily: tk.mono, fontSize: '0.72rem', color: tk.bad, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{c.msg}{c.status === 'error' && c.actual ? `\n${c.actual.slice(0, 300)}` : ''}</div>}
                  {c.status === 'ran' && <div style={{ fontFamily: tk.mono, fontSize: '0.72rem', color: tk.mute, whiteSpace: 'pre-wrap' }}>Output: {c.actual.slice(0, 300)}</div>}
                </div>
              );
            })}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Btn tk={tk} kind="primary" onClick={runTests} disabled={testsRunning || !cases.length}>{testsRunning ? 'Running tests…' : `▶ Run all tests${cases.length ? ` (${cases.length})` : ''}`}</Btn>
              <Btn tk={tk} onClick={() => addCase()} disabled={cases.length >= MAX_CASES}>+ Add test case</Btn>
            </div>
            {cases.some((c) => c.status === 'pass' || c.status === 'fail') && !testsRunning && (
              <div style={{ fontFamily: tk.mono, fontSize: '0.8rem', color: passed === cases.length ? tk.good : tk.warn }}>{passed === cases.length ? 'All tests passed' : `${passed} of ${cases.length} passed`}</div>
            )}
          </>
        )}

        {tab === 'visualize' && lang.value === 'python' && (
          <Suspense fallback={<div role="status" style={{ color: tk.mute, fontSize: '0.8rem' }}>Loading the visualiser…</div>}>
            <PyVisualizer code={code} stdin={stdin} tk={tk} onStepLine={setStepLine} compact={!wide} />
          </Suspense>
        )}

        {tab === 'viva' && lang.value === 'python' && (
          <Suspense fallback={<div role="status" style={{ color: tk.mute, fontSize: '0.8rem' }}>Loading the viva…</div>}>
            <PyViva code={code} stdin={stdin} tk={tk} wide={wide} pasted={pastedLines} onStepLine={setStepLine} onActive={setVivaOn} onShare={shareViva}
              onInput={() => setTab('input')} onLine={goToLine} />
          </Suspense>
        )}

        {tab === 'ai' && (
          <>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {Object.entries(EXPLAIN_MODES).map(([k, m]) => (
                <button key={k} type="button" onClick={() => setAiMode(k)} aria-pressed={aiMode === k} title={m.hint} style={{ cursor: 'pointer', padding: '7px 11px', borderRadius: 999, fontFamily: tk.mono, fontSize: '0.68rem', background: aiMode === k ? tk.acSoft : 'transparent', color: aiMode === k ? tk.ac : tk.sub, border: `1px solid ${aiMode === k ? tk.ac : tk.line}` }}>{m.label}</button>
              ))}
            </div>
            <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.78rem', color: tk.mute }}>{EXPLAIN_MODES[aiMode].hint}</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Btn tk={tk} kind="primary" onClick={runExplain} disabled={explaining}>{explaining ? <><span className="spinner" style={{ width: 10, height: 10 }} /> Explaining…</> : 'Explain my code'}</Btn>
              <Btn tk={tk} kind="accent" onClick={runFix} disabled={fixing || !result || result.ok} title={!result ? 'Run your code first' : result.ok ? 'Your last run had no error' : ''}>{fixing ? 'Finding the fix…' : 'Explain error & fix it'}</Btn>
            </div>
            {aiErr && <div role="alert" style={{ color: tk.bad, fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.84rem' }}>⚠ {aiErr}</div>}

            {fix && (
              <div style={{ border: `1px solid ${tk.acLine}`, borderRadius: 12, padding: 14, display: 'grid', gap: 10, background: tk.acSoft }}>
                <div style={{ fontFamily: tk.mono, fontSize: '0.66rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: tk.ac }}>What went wrong</div>
                <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.9rem', color: tk.text, lineHeight: 1.65 }}>{fix.cause}</div>
                {fix.fixed && fix.fixed.trim() !== fix.original.trim() ? (
                  <>
                    {fix.summary && <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.84rem', color: tk.sub }}><b style={{ color: tk.text }}>Fix: </b>{fix.summary}</div>}
                    <DiffView before={fix.original} after={fix.fixed} tk={tk} />
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {!fix.applied ? <Btn tk={tk} kind="primary" onClick={applyFix}>✓ Apply fix</Btn> : <Btn tk={tk} kind="good" onClick={runCode}>▶ Run fixed code</Btn>}
                      {undoCode != null && <Btn tk={tk} onClick={undo}>↶ Undo</Btn>}
                    </div>
                  </>
                ) : <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.84rem', color: tk.sub }}>No change to your code is needed for this.</div>}
                {fix.tips.length > 0 && <ul style={{ margin: 0, paddingLeft: 18, fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.84rem', color: tk.sub, lineHeight: 1.6 }}>{fix.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>}
                <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.72rem', color: tk.mute }}>AI suggestions can be wrong — read the change and run it before trusting it.</div>
              </div>
            )}
            {!fix && undoCode != null && <div><Btn tk={tk} onClick={undo}>↶ Undo last code change</Btn></div>}

            {explanation && (
              <div style={{ border: `1px solid ${tk.line}`, borderRadius: 12, padding: 14 }}>
                <Markdown text={explanation} tk={tk} />
                <OutputActions text={explanation} filename="zeroapi-code-explanation" onClear={() => setExplanation('')} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} id="playground" style={{ maxWidth: standalone ? 1480 : 1240, margin: '0 auto', textAlign: 'left', padding: 'clamp(40px, 8vw, 80px) clamp(14px, 4vw, 32px)' }} onClick={() => menu && setMenu('')}>
      {standalone && <BackButton />}
      <div className="section-head">
        <div className="section-kicker">Code playground</div>
        <h2 className="section-title">Run code in the browser</h2>
        <p className="section-sub">Python, C, C++, Java, JavaScript and TypeScript. Python runs right in your browser, with numpy, pandas and charts. Add program input and test cases, and ask the AI to explain your code or fix an error.</p>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        {LANGUAGES.map((l) => (
          <button key={l.value} type="button" onClick={() => switchLang(l)} disabled={vivaOn} aria-label={`Switch to ${l.label}`} aria-pressed={lang.value === l.value} style={{
            background: lang.value === l.value ? tk.grad : 'transparent', border: `1px solid ${lang.value === l.value ? 'transparent' : tk.line}`, borderRadius: 8, padding: '8px 14px', cursor: 'pointer',
            color: lang.value === l.value ? tk.onAc : tk.sub, fontSize: '0.85rem', fontWeight: lang.value === l.value ? 600 : 500, minHeight: 38,
          }}>{l.label}</button>
        ))}
        <span aria-live="polite" style={{ marginLeft: 'auto', fontFamily: tk.mono, fontSize: '0.72rem', color: tk.good, minHeight: 16 }}>{flash}</span>
      </div>

      <div style={focus
        ? { position: 'fixed', inset: 0, zIndex: 10000, background: 'var(--bg-primary)', padding: narrow ? 8 : 16, display: 'grid', gridTemplateRows: wide ? '1fr' : 'auto minmax(200px, 1fr)', gridTemplateColumns: wide ? 'minmax(0, 1.4fr) minmax(0, 1fr)' : 'minmax(0, 1fr)', gap: narrow ? 8 : 14, overflow: 'auto' }
        : { display: 'grid', gridTemplateColumns: wide ? 'minmax(0, 1.4fr) minmax(0, 1fr)' : 'minmax(0, 1fr)', gap: 16, alignItems: 'stretch' }}>
        {editorCard}
        <div style={{ position: 'relative', minWidth: 0, minHeight: wide || focus ? 260 : 0 }}>{panel}</div>
      </div>

      <div style={{ marginTop: 14 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.75rem', color: tk.mute, flexWrap: 'wrap' }}>
          {lang.value === 'python' && pyEngine === 'browser'
            ? <><span>Python runs in your browser (Pyodide, Python 3.14) with numpy, pandas, matplotlib, scipy and scikit-learn</span><span>·</span><span>Your code runs on your device</span></>
            : <><span>Runs on OnlineCompiler.io</span><span>·</span><span>Standard library only</span></>}
        </div>
      </div>
    </section>
  );
}
