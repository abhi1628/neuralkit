// src/lib/browserPython.js — page side of in-browser Python (see public/py-worker.js).
//
// runPython() returns the same shape as playgroundCore.parseRun (ok, kind, stdout, stderr, text, ms…)
// plus `images` (matplotlib figures as PNG data URLs), so the playground, tests and AI help work unchanged.

export const PYODIDE_VERSION = '314.0.8'; // Python 3.14
// Override with VITE_PYODIDE_INDEX to self-host the files (also used for offline testing).
export const PYODIDE_INDEX = import.meta.env.VITE_PYODIDE_INDEX || `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const WORKER_URL = '/py-worker.js';
const LOAD_TIMEOUT_MS = 90000; // first load on a slow connection, plus packages such as pandas
const RUN_TIMEOUT_MS = 15000;  // the program itself, after loading

let worker = null;
let seq = 0;

/** Thrown when Python could not be started at all (old browser, blocked CDN, offline) — the caller can fall back to the server. */
export class BrowserPythonUnavailable extends Error {}

function freshWorker() {
  if (worker) worker.terminate();
  worker = new Worker(WORKER_URL, { type: 'module' });
  return worker;
}

export function browserPythonSupported() {
  return typeof Worker !== 'undefined' && typeof WebAssembly !== 'undefined';
}

export function runPython(code, stdin = '', { onStatus, timeout = RUN_TIMEOUT_MS } = {}) {
  if (!browserPythonSupported()) return Promise.reject(new BrowserPythonUnavailable('This browser cannot run Python locally.'));
  const w = worker || freshWorker();
  const id = ++seq;
  const t0 = performance.now();

  return new Promise((resolve, reject) => {
    let started = 0;
    let timer = setTimeout(() => stop('load'), LOAD_TIMEOUT_MS);

    const finish = () => { clearTimeout(timer); w.removeEventListener('message', onMsg); w.removeEventListener('error', onErr); };
    const stop = (phase) => {
      finish();
      freshWorker(); // kill the stuck program; the next run starts a clean Python (cached, so faster)
      if (phase === 'load') { reject(new BrowserPythonUnavailable('Python took too long to start in your browser.')); return; }
      resolve({
        ok: false, kind: 'timeout', stdout: '', stderr: '', images: [], ms: Math.round(performance.now() - started), hasStdout: false, hasStderr: true,
        text: `Stopped after ${timeout / 1000} seconds. Check for an infinite loop, or a program waiting for input you didn't provide.`,
      });
    };
    const onErr = () => { finish(); worker = null; reject(new BrowserPythonUnavailable('Python could not start in your browser.')); };
    const onMsg = ({ data }) => {
      if (!data || data.id !== id) return;
      if (data.type === 'status') { onStatus?.(data.text); return; }
      if (data.type === 'started') {
        started = performance.now();
        clearTimeout(timer);
        timer = setTimeout(() => stop('run'), timeout);
        onStatus?.('Running…');
        return;
      }
      if (data.type === 'fatal') { finish(); worker = null; reject(new BrowserPythonUnavailable(data.message || 'Python could not start in your browser.')); return; }
      if (data.type === 'result') {
        finish();
        const out = data.stdout || '';
        const err = data.stderr || '';
        const kind = data.ok ? 'success' : /^(SyntaxError|IndentationError|TabError)\b/m.test(err) ? 'compile_error' : 'runtime_error';
        const shown = [out.replace(/\s+$/, ''), err.replace(/\s+$/, '')].filter(Boolean);
        const images = (data.images || []).map((b64) => `data:image/png;base64,${b64}`);
        resolve({
          ok: !!data.ok, kind, stdout: out, stderr: err, exit: data.exitCode, images,
          ms: Math.round(performance.now() - (started || t0)),
          text: shown.length ? shown.join('\n') : (images.length ? '(No text output — see the chart below)' : '(No output)'),
          hasStdout: !!out.trim(), hasStderr: !!err.trim(),
        });
      }
    };
    w.addEventListener('message', onMsg);
    w.addEventListener('error', onErr);
    w.postMessage({ type: 'run', id, code, stdin, indexURL: PYODIDE_INDEX });
  });
}

const TRACE_TIMEOUT_MS = 20000; // recording every step is slower than a plain run

/**
 * Step-by-step visualiser: runs the program in the browser and records every line it executes.
 * Resolves { steps, out, error, errorLine, limit, timedOut } — see TRACER in public/py-worker.js for the step format.
 */
export function tracePython(code, stdin = '', { onStatus, maxSteps = 1000 } = {}) {
  if (!browserPythonSupported()) return Promise.reject(new BrowserPythonUnavailable('This browser cannot run Python locally.'));
  const w = worker || freshWorker();
  const id = ++seq;
  return new Promise((resolve, reject) => {
    let timer = setTimeout(() => stop('load'), LOAD_TIMEOUT_MS);
    const finish = () => { clearTimeout(timer); w.removeEventListener('message', onMsg); w.removeEventListener('error', onErr); };
    const stop = (phase) => {
      finish();
      freshWorker();
      if (phase === 'load') { reject(new BrowserPythonUnavailable('Python took too long to start in your browser.')); return; }
      resolve({ steps: [], out: '', error: `Stopped after ${TRACE_TIMEOUT_MS / 1000} seconds. Check for an infinite loop.`, errorLine: 0, limit: false, timedOut: true });
    };
    const onErr = () => { finish(); worker = null; reject(new BrowserPythonUnavailable('Python could not start in your browser.')); };
    const onMsg = ({ data }) => {
      if (!data || data.id !== id) return;
      if (data.type === 'status') { onStatus?.(data.text); return; }
      if (data.type === 'started') {
        clearTimeout(timer);
        timer = setTimeout(() => stop('run'), TRACE_TIMEOUT_MS);
        onStatus?.('Recording each step…');
        return;
      }
      if (data.type === 'fatal') { finish(); worker = null; reject(new BrowserPythonUnavailable(data.message || 'Python could not start in your browser.')); return; }
      if (data.type === 'trace') {
        finish();
        try { resolve({ timedOut: false, ...JSON.parse(data.json) }); } catch { resolve({ steps: [], out: '', error: 'Could not read the recorded steps.', errorLine: 0, limit: false, timedOut: false }); }
      }
    };
    w.addEventListener('message', onMsg);
    w.addEventListener('error', onErr);
    w.postMessage({ type: 'trace', id, code, stdin, maxSteps, indexURL: PYODIDE_INDEX });
  });
}

const VIVA_TIMEOUT_MS = 40000; // the program is run many times, each with one small change

/**
 * Viva: questions about a program, with answers found by running it (public/viva.py).
 * Resolves { ok: true, stdin, output, questions } or { ok: false, reason, line }.
 */
export function vivaPython(code, stdin = '', { onStatus, focus = [], seed = 1 } = {}) {
  if (!browserPythonSupported()) return Promise.reject(new BrowserPythonUnavailable('This browser cannot run Python locally.'));
  const w = worker || freshWorker();
  const id = ++seq;
  return new Promise((resolve, reject) => {
    let timer = setTimeout(() => stop('load'), LOAD_TIMEOUT_MS);
    const finish = () => { clearTimeout(timer); w.removeEventListener('message', onMsg); w.removeEventListener('error', onErr); };
    const stop = (phase) => {
      finish();
      freshWorker();
      if (phase === 'load') { reject(new BrowserPythonUnavailable('Python took too long to start in your browser.')); return; }
      resolve({ ok: false, reason: 'This program takes too long for a viva. Use smaller numbers.' });
    };
    const onErr = () => { finish(); worker = null; reject(new BrowserPythonUnavailable('Python could not start in your browser.')); };
    const onMsg = ({ data }) => {
      if (!data || data.id !== id) return;
      if (data.type === 'status') { onStatus?.(data.text); return; }
      if (data.type === 'started') {
        clearTimeout(timer);
        timer = setTimeout(() => stop('run'), VIVA_TIMEOUT_MS);
        onStatus?.('Reading your program…');
        return;
      }
      if (data.type === 'fatal') { finish(); worker = null; reject(new BrowserPythonUnavailable(data.message || 'Python could not start in your browser.')); return; }
      if (data.type === 'viva') { finish(); resolve(JSON.parse(data.json)); }
    };
    w.addEventListener('message', onMsg);
    w.addEventListener('error', onErr);
    w.postMessage({ type: 'viva', id, code, stdin, focus, seed, indexURL: PYODIDE_INDEX });
  });
}
