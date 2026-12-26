// src/components/HomeCode.jsx: a working editor on the homepage. It shares its programs with the full playground:
// one program per language is kept in this browser, and both show the same one.
import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../ThemeContext';
import { LANGUAGES } from '../constants';
import { needsInput } from '../playgroundCore';
import { runProgram } from '../lib/runProgram';
import { SAMPLES } from '../data/homePrograms';
import { trackEvent } from '../utils';
import LightEditor from './LightEditor';

const ORDER = ['python', 'c', 'cpp', 'java', 'javascript', 'typescript'];
const KEY = (l) => `zeroapi:playground:v2:${l}`, LAST = 'zeroapi:playground:v2:last'; // the same places as in CodePlayground.jsx
const get = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } };
const starter = (l) => LANGUAGES.find((x) => x.value === l).starter;
const open = (l) => { const s = get(KEY(l)); return s?.code?.trim() && s.code !== starter(l) ? { code: s.code, stdin: s.stdin || '', mine: s.code !== SAMPLES[l] } : { code: SAMPLES[l], stdin: '', mine: false }; };

export default function HomeCode() {
  const { theme } = useTheme(), dark = theme === 'dark', navigate = useNavigate();
  const [lang, setLang] = useState(() => { const l = get(LAST); return ORDER.includes(l) ? l : 'python'; });
  const [prog, setProg] = useState(() => open(lang)), [run, setRun] = useState({ state: 'idle' }), [status, setStatus] = useState('');
  const ta = useRef(null), turn = useRef(0);
  const tk = useMemo(() => ({ d: dark, text: dark ? '#ffffff' : '#0d1430', mute: dark ? '#98a3c2' : '#57607c', line: dark ? '#3a4980' : '#d5ddd9', editor: dark ? '#0e1630' : '#ffffff', mono: 'var(--font-mono)' }), [dark]);
  const name = LANGUAGES.find((x) => x.value === lang).label;

  const save = (p) => { put(KEY(lang), { cases: [], ...get(KEY(lang)), code: p.code, stdin: p.stdin }); put(LAST, lang); };
  const change = (patch) => { const p = { ...prog, ...patch }; p.mine = p.code !== SAMPLES[lang]; setProg(p); save(p); };
  const pick = (l) => { if (l === lang) return; turn.current++; setLang(l); setProg(open(l)); setRun({ state: 'idle' }); setStatus(''); };
  const go = async () => {
    if (!prog.code.trim() || run.state === 'busy') return;
    const me = ++turn.current; setRun({ state: 'busy' }); trackEvent('playground_run', { language: name, engine: 'home' });
    try { const r = await runProgram(lang, prog.code, prog.stdin, { onStatus: (s) => me === turn.current && setStatus(s) }); if (me === turn.current) setRun({ state: r.ok ? 'ok' : 'bad', text: r.text }); }
    catch (e) { if (me === turn.current) setRun({ state: 'bad', text: e?.message || 'No connection. Try again.', net: true }); }
    if (me === turn.current) setStatus('');
  };
  const full = () => { save(prog); navigate('/playground'); };

  return (
    <div className="hd-w hc-in">
      <div className="hc-head">
        <h2 id="hc-t">Write a program. Run it here.</h2>
        <Link to="/playground" onClick={(e) => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); full(); } }}>Open the full playground</Link>
      </div>
      <div className="hc-langs" role="group" aria-label="Language">{ORDER.map((l) => <button key={l} type="button" aria-pressed={l === lang} onClick={() => pick(l)}>{LANGUAGES.find((x) => x.value === l).label}</button>)}</div>
      <div className="hc-grid">
        <div className="hc-code"><LightEditor value={prog.code} onChange={(code) => change({ code })} lang={lang} fontSize={window.matchMedia?.('(pointer: coarse)').matches ? 16 : 14.5} tk={tk} onRun={go} taRef={ta} minHeight={290} /></div>
        <div className="hc-out">
          <div className="hc-bar"><button type="button" className="hc-run" onClick={go} disabled={run.state === 'busy'}>{run.state === 'busy' ? 'Running' : 'Run'}</button>
            {prog.mine && <button type="button" className="hc-plain" onClick={() => { if (!window.confirm('Replace your program with the example?')) return; change({ code: SAMPLES[lang], stdin: '' }); setRun({ state: 'idle' }); }}>Show the example</button>}</div>
          {needsInput(prog.code, lang) && <label className="hc-input">Input for the program<textarea rows={2} value={prog.stdin} onChange={(e) => change({ stdin: e.target.value })} spellCheck={false} /></label>}
          <pre className={run.state === 'bad' ? 'bad' : ''} aria-live="polite" tabIndex={run.text ? 0 : undefined} aria-label={run.text ? 'Output' : undefined}>{run.state === 'busy' ? status || (lang === 'python' ? 'Starting Python. The first run takes a few seconds.' : `Running your ${name} program.`) : run.state === 'idle' ? 'The output appears here.' : (run.text || 'The program finished without printing anything.').slice(0, 6000)}</pre>
          {run.state === 'bad' && !run.net && <button type="button" className="hc-plain" onClick={() => navigate('/errors', { state: { text: run.text } })}>Explain this error</button>}
        </div>
      </div>
    </div>
  );
}
