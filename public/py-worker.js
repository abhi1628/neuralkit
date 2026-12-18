/* public/py-worker.js — runs Python in the visitor's browser with Pyodide (CPython compiled to WebAssembly).
 *
 * Runs in a module Web Worker so a long or endless program never freezes the page: the page simply terminates
 * this worker after a time limit and starts a fresh one.
 *
 * Messages in:  { type: 'run', id, code, stdin, indexURL }
 * Messages out: { type: 'status', id, text }            progress while Python or packages load
 *               { type: 'started', id }                  user code is about to run (time limit starts now)
 *               { type: 'result', id, ok, stdout, stderr, images, exitCode }
 *               { type: 'fatal', id, message }           Python itself could not start
 */
/* eslint-disable no-restricted-globals */

const MAX_OUT = 200000; // characters kept from stdout / stderr

let pyodidePromise = null;

function getPyodide(indexURL, id) {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      self.postMessage({ type: 'status', id, text: 'Starting Python in your browser (about 10 MB the first time, then cached)…' });
      // Pyodide only supports module workers, so it is loaded with import() rather than importScripts().
      const { loadPyodide } = await import(`${indexURL}pyodide.mjs`);
      const py = await loadPyodide({ indexURL });
      // Headless plotting: matplotlib draws to PNG instead of trying to open a window.
      py.runPython("import os\nos.environ['MPLBACKEND'] = 'AGG'");
      py.runPython(RUNNER, { filename: 'zero_runner.py' });
      return py;
    })();
    pyodidePromise.catch(() => { pyodidePromise = null; });
  }
  return pyodidePromise;
}

// Runs the program the way "python main.py" would; sys.exit() ends the program instead of surfacing as an error.
const RUNNER = `
async def _zero_run(src, ns):
    from pyodide.code import eval_code_async
    try:
        await eval_code_async(src, ns, filename='main.py')
        return [0, '']
    except SystemExit as e:
        c = e.code
        if c is None or c == 0:
            return [0, '']
        if isinstance(c, int):
            return [c, '']
        return [1, str(c)]
`;

// Helper that turns every open matplotlib figure into a PNG (base64), used by plt.show() and after the run.
const PLOT_SETUP = `
import matplotlib, warnings
matplotlib.use('AGG')
# This WebAssembly build warns about float pixel sizes inside savefig; it is harmless, so keep it out of the output.
warnings.filterwarnings('ignore', category=matplotlib.MatplotlibDeprecationWarning)
import matplotlib.pyplot as _zplt, io as _zio, base64 as _zb64
_zero_figs = []
def _zero_capture(*args, **kwargs):
    for _n in _zplt.get_fignums():
        _f = _zplt.figure(_n)
        _buf = _zio.BytesIO()
        _f.savefig(_buf, format='png', dpi=100, bbox_inches='tight')
        _zero_figs.append(_zb64.b64encode(_buf.getvalue()).decode('ascii'))
    _zplt.close('all')
_zplt.show = _zero_capture
`;

// Keep the traceback frames that point at the user's program; drop Pyodide's own internals.
function cleanTraceback(msg) {
  const lines = String(msg || '').split('\n');
  const out = [];
  let skipping = false;
  for (const line of lines) {
    const frame = /^\s*File "([^"]+)", line \d+/.exec(line);
    if (frame) { skipping = frame[1] !== 'main.py'; if (skipping) continue; }
    else if (skipping && /^\s{4,}\S/.test(line)) continue; // source line / caret under a skipped frame
    else skipping = false;
    out.push(line);
  }
  return out.join('\n').trim();
}

self.onmessage = async (ev) => {
  const { type, id, code, stdin = '', indexURL } = ev.data || {};
  if (type !== 'run') return;

  let py;
  try {
    py = await getPyodide(indexURL, id);
  } catch (e) {
    self.postMessage({ type: 'fatal', id, message: String(e && e.message ? e.message : e) });
    return;
  }

  let stdout = '';
  let stderr = '';
  const dec1 = new TextDecoder();
  const dec2 = new TextDecoder();
  py.setStdout({ write: (buf) => { if (stdout.length < MAX_OUT) stdout += dec1.decode(buf, { stream: true }); return buf.length; } });
  py.setStderr({ write: (buf) => { if (stderr.length < MAX_OUT) stderr += dec2.decode(buf, { stream: true }); return buf.length; } });

  // Program input, one line per input() call; after the last line, input() raises EOFError like a real terminal.
  const lines = String(stdin).replace(/\r/g, '').replace(/\n$/, '').split('\n');
  let next = String(stdin).length ? 0 : lines.length;
  py.setStdin({ stdin: () => (next < lines.length ? `${lines[next++]}\n` : null), isatty: false });

  // Load any packages the code imports (numpy, pandas, matplotlib, scipy, scikit-learn…).
  try {
    await py.loadPackagesFromImports(code, {
      messageCallback: (m) => { if (/^Loading|^Loaded/.test(m)) self.postMessage({ type: 'status', id, text: m.replace(/^Loading /, 'Loading ').slice(0, 200) }); },
      errorCallback: () => {},
    });
  } catch { /* a package that isn't available will raise ModuleNotFoundError when imported, which is clearer */ }

  const usesPlots = /\bmatplotlib\b|\bseaborn\b/.test(code);
  if (usesPlots) {
    try { await py.runPythonAsync(PLOT_SETUP); } catch { /* matplotlib not loaded — the user's import will report it */ }
  }

  // Fresh namespace per run, as if running "python main.py".
  const ns = py.globals.get('dict')();
  ns.set('__name__', '__main__');

  self.postMessage({ type: 'started', id });
  let ok = true;
  let exitCode = 0;
  try {
    const res = await py.globals.get('_zero_run')(code, ns);
    const [codeOut, msgOut] = res.toJs();
    res.destroy();
    exitCode = Number(codeOut) || 0;
    ok = exitCode === 0;
    if (msgOut) stderr += `${msgOut}\n`;
  } catch (e) {
    ok = false; exitCode = 1;
    stderr += `${cleanTraceback(String(e && e.message ? e.message : e))}\n`;
  } finally {
    stdout += dec1.decode(); stderr += dec2.decode();
  }

  let images = [];
  if (usesPlots) {
    try {
      py.runPython('_zero_capture()');
      images = py.globals.get('_zero_figs').toJs();
      py.runPython('_zero_figs.clear()');
    } catch { images = []; }
  }
  try { ns.destroy(); } catch { /* ignore */ }

  self.postMessage({ type: 'result', id, ok, exitCode, stdout, stderr, images: images.slice(0, 12) });
};
