// src/lib/runSmall.js: runs the short programs of Error Doctor and the answers in Drive Day.
// Python and JavaScript run in the visitor's browser. C, C++ and Java use the same runner as the Code Playground. TypeScript is left out, as that runner may not check types.
import { LANG_MAP } from '../constants';
import { runPython, BrowserPythonUnavailable } from './browserPython';

let js = null, seq = 0;
function runJs(code) {
  js ||= new Worker('/js-worker.js'); const w = js, id = ++seq;
  return new Promise((resolve, reject) => {
    const done = (r) => { clearTimeout(t); w.onmessage = null; w.onerror = null; w.terminate(); js = null; resolve(r); };
    const t = setTimeout(() => done({ ok: false, out: '', text: 'Stopped after 6 seconds. Look for a loop that never ends.' }), 6000);
    w.onmessage = ({ data }) => { if (data.id === id) done({ ok: data.ok, out: data.out, text: [data.out, data.err].filter(Boolean).join('\n') }); };
    w.onerror = () => { clearTimeout(t); js = null; reject(new Error('JavaScript could not be started here.')); };
    w.postMessage({ id, code });
  });
}
async function runServer(lang, code, input) {
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 30000);
  try {
    const res = await fetch('/api/run-code', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal, body: JSON.stringify({ compiler: LANG_MAP[lang], code, input }) });
    let data = null; try { data = await res.json(); } catch { /* not JSON */ }
    if (!data || !res.ok) throw new Error(data?.error || 'The code runner is not available right now. Try again in a minute.');
    const { parseRun } = await import('../playgroundCore'), r = parseRun(data, 0);
    return { ok: r.ok, out: r.stdout, text: r.text };
  } catch (e) { if (e?.name === 'AbortError') throw new Error('The program took too long.', { cause: e }); throw e; } finally { clearTimeout(t); }
}
export const CAN_RUN = new Set(['python', 'javascript', 'c', 'cpp', 'java']);
/** → { ok, out, text } */
export async function runSmall(lang, code, input = '', onStatus, { local = false, timeout } = {}) {
  if (lang === 'javascript') return runJs(code);
  if (lang === 'python') {
    try { const r = await runPython(code, input, { onStatus, timeout }); return { ok: r.ok, out: r.stdout, text: r.text, slow: r.kind === 'timeout' }; } catch (e) { if (local || !(e instanceof BrowserPythonUnavailable)) throw e; }
  }
  return runServer(lang, code, input);
}

/* ── links that open a program in one of the labs ── */
const pack = async (text) => { const b = new Uint8Array(await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
export const LAB = { sql: ['rowcall', 'RowCall'], plsql: ['rowcall', 'RowCall'], verilog: ['regwire', 'RegWire'], 8086: ['busstop', 'BusStop'], cisco: ['patchcord', 'PatchCord'] };
export async function labLink(entry, code, setup) {
  const [id] = LAB[entry.lang]; if (id === 'patchcord' || typeof CompressionStream === 'undefined') return `/${id}/`;
  const at = code.search(/\n\nmodule tb\b/), o = id === 'rowcall' ? { t: setup, n: 'Error Doctor', q: code, ...(entry.slug.startsWith('postgresql') ? { e: 'pg' } : {}) } : id === 'busstop' ? { c: code, k: '' } : at > 0 ? { d: code.slice(0, at), t: code.slice(at + 2) } : { d: code, t: '' };
  return `/${id}/#s=${await pack(JSON.stringify(o))}`;
}
