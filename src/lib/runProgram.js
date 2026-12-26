// src/lib/runProgram.js: runs one program. Python runs in the browser (Pyodide), the other languages on the run server.
// Used by the Code Playground and by the small editor on the homepage.
import { LANG_MAP } from '../constants';
import { parseRun } from '../playgroundCore';
import { runPython, BrowserPythonUnavailable, browserPythonSupported } from './browserPython';
import { trackEvent } from '../utils';

export const RUN_TIMEOUT_MS = 30000;

/** → { ok, kind, text, stdout, stderr, ms }. Throws when the server can't be reached. */
export async function runProgram(lang, code, input = '', { pyEngine = 'browser', onStatus = () => {}, onNote = () => {} } = {}) {
  if (lang === 'python' && pyEngine === 'browser' && browserPythonSupported()) {
    try {
      return await runPython(code, input, { onStatus });
    } catch (e) {
      if (!(e instanceof BrowserPythonUnavailable)) throw e;
      onNote(`${e.message} This run used the server instead.`);
      trackEvent('playground_python_fallback', { reason: e.message.slice(0, 80) });
    } finally { onStatus(''); }
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), RUN_TIMEOUT_MS);
  const t0 = performance.now();
  try {
    const res = await fetch('/api/run-code', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
      body: JSON.stringify({ compiler: LANG_MAP[lang] || lang, code, input }),
    });
    let data = null;
    try { data = await res.json(); } catch { /* not JSON */ }
    if (!data) throw new Error(`The run server returned an unexpected response (${res.status}).`);
    return parseRun(data, Math.round(performance.now() - t0));
  } catch (e) {
    if (e?.name === 'AbortError') return { ok: false, kind: 'timeout', stdout: '', stderr: '', text: `Stopped after ${RUN_TIMEOUT_MS / 1000} seconds. Check for an infinite loop, or a program that is waiting for input you didn't provide.`, ms: RUN_TIMEOUT_MS, hasStdout: false, hasStderr: true };
    throw e;
  } finally { clearTimeout(timer); }
}
