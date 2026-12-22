/* public/py-worker.js — runs Python in the visitor's browser with Pyodide (CPython compiled to WebAssembly).
 *
 * Runs in a module Web Worker so a long or endless program never freezes the page: the page simply terminates
 * this worker after a time limit and starts a fresh one.
 *
 * Messages in:  { type: 'run', id, code, stdin, indexURL }
 *               { type: 'trace', id, code, stdin, indexURL, maxSteps }   step-by-step visualiser
 *               { type: 'viva', id, code, stdin, indexURL, focus, seed }  questions about the program (public/viva.py)
 * Messages out: { type: 'status', id, text }            progress while Python or packages load
 *               { type: 'started', id }                  user code is about to run (time limit starts now)
 *               { type: 'result', id, ok, stdout, stderr, images, exitCode }
 *               { type: 'trace', id, json }              steps recorded for the visualiser (JSON text)
 *               { type: 'viva', id, json }               questions with checked answers (JSON text)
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
      py.runPython(TRACER, { filename: 'zero_tracer.py' });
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

// Step-by-step visualiser: runs the program under sys.settrace and records, for every line, the call stack with
// each frame's variables, the objects they point to (lists, dicts, sets, tuples, class instances) and how much
// output had been printed. Only frames from the user's program (main.py) are recorded.
const TRACER = String.raw`
import sys, io, json, builtins, types

class _ZeroStop(BaseException):
    pass

def _zero_trace(src, stdin_text='', max_steps=1000):
    MAX_ITEMS, MAX_STR, MAX_OBJS = 40, 160, 80
    steps, ids = [], {}
    out = io.StringIO()
    state = {'stopped': False, 'last_line': 0}
    SKIP_TYPES = (types.ModuleType,)

    def short(s):
        return s if len(s) <= MAX_STR else s[:MAX_STR - 1] + '…'

    def ref_id(o):
        k = id(o)
        if k not in ids:
            ids[k] = len(ids) + 1
        return ids[k]

    def enc(v, heap, depth=0):
        if v is None or isinstance(v, (bool, int, float, complex)):
            return ['n', short(repr(v))]
        if isinstance(v, str):
            return ['s', short(repr(v))]
        if isinstance(v, (types.FunctionType, types.BuiltinFunctionType, types.MethodType)):
            name = getattr(v, '__qualname__', getattr(v, '__name__', 'function'))
            try:
                import inspect
                sig = str(inspect.signature(v))
            except Exception:
                sig = '(…)'
            return ['f', short(name + sig)]
        if isinstance(v, type):
            return ['f', 'class ' + v.__name__]
        if isinstance(v, (list, tuple, set, frozenset, dict)) or (hasattr(v, '__dict__') and type(v).__module__ == '__main__'):
            n = ref_id(v)
            if n not in heap and len(heap) < MAX_OBJS and depth < 8:
                heap[n] = None  # reserve (handles cycles)
                heap[n] = obj(v, heap, depth + 1)
            return ['r', n]
        if isinstance(v, (range, bytes, bytearray)):
            return ['o', short(repr(v))]
        try:
            r = repr(v)
        except Exception:
            r = '<' + type(v).__name__ + '>'
        return ['o', short(r)]

    def obj(v, heap, depth):
        t = type(v).__name__
        if isinstance(v, dict):
            items = list(v.items())
            return {'t': 'dict', 'c': t, 'k': [[enc(a, heap, depth), enc(b, heap, depth)] for a, b in items[:MAX_ITEMS]], 'more': max(0, len(items) - MAX_ITEMS)}
        if isinstance(v, (set, frozenset)):
            items = list(v)
            try:
                items = sorted(items)
            except Exception:
                pass
            return {'t': 'set', 'c': t, 'i': [enc(a, heap, depth) for a in items[:MAX_ITEMS]], 'more': max(0, len(items) - MAX_ITEMS)}
        if isinstance(v, (list, tuple)):
            return {'t': 'tuple' if isinstance(v, tuple) else 'list', 'c': t, 'i': [enc(a, heap, depth) for a in v[:MAX_ITEMS]], 'more': max(0, len(v) - MAX_ITEMS)}
        attrs = [(k, a) for k, a in vars(v).items() if not k.startswith('__')]
        return {'t': 'obj', 'c': t, 'k': [[['s', k], enc(a, heap, depth)] for k, a in attrs[:MAX_ITEMS]], 'more': max(0, len(attrs) - MAX_ITEMS)}

    def frame_vars(f, heap, is_module):
        src_vars = f.f_globals if is_module else f.f_locals
        res = []
        for k, v in list(src_vars.items()):
            if k.startswith('__') or isinstance(v, SKIP_TYPES):
                continue
            if is_module and k in ('_zero_trace', '_ZeroStop'):
                continue
            res.append([k, enc(v, heap)])
        return res

    def record(frame, event, arg):
        chain = []
        f = frame
        while f is not None and f.f_code.co_filename == 'main.py':
            chain.append(f)
            f = f.f_back
        chain.reverse()
        heap = {}
        stack = []
        for i, fr in enumerate(chain):
            is_module = fr.f_code.co_name == '<module>'
            entry = {'name': 'Global frame' if is_module else fr.f_code.co_name, 'line': fr.f_lineno, 'vars': frame_vars(fr, heap, is_module)}
            if i == len(chain) - 1 and event == 'return' and not is_module:
                entry['ret'] = enc(arg, heap)
            stack.append(entry)
        step = {'line': frame.f_lineno, 'ev': event, 'stack': stack, 'heap': heap, 'out': out.tell()}
        if event == 'exception':
            step['exc'] = short(f'{arg[0].__name__}: {arg[1]}')
        steps.append(step)

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != 'main.py':
            return None
        if state['stopped']:
            raise _ZeroStop()
        if event in ('line', 'return', 'exception'):
            if len(steps) >= max_steps:
                state['stopped'] = True
                raise _ZeroStop()
            state['last_line'] = frame.f_lineno
            record(frame, event, arg)
        return tracer

    lines = stdin_text.replace('\r', '').split('\n') if stdin_text else []
    if lines and lines[-1] == '':
        lines.pop()
    feed = iter(lines)

    def vis_input(prompt=''):
        out.write(str(prompt))
        try:
            line = next(feed)
        except StopIteration:
            out.write('\n')
            raise EOFError('EOF when reading a line (add input lines in the Input tab)')
        out.write(line + '\n')
        return line

    error = None
    ns = {'__name__': '__main__', '__builtins__': builtins}
    real_out, real_input = sys.stdout, builtins.input
    try:
        code = compile(src, 'main.py', 'exec')
    except SyntaxError as e:
        return json.dumps({'steps': [], 'out': '', 'error': f'{type(e).__name__}: {e.msg} (line {e.lineno})', 'errorLine': e.lineno or 0, 'limit': False})
    sys.stdout = out
    builtins.input = vis_input
    sys.settrace(tracer)
    try:
        exec(code, ns)
    except _ZeroStop:
        pass
    except SystemExit:
        pass
    except BaseException as e:
        error = f'{type(e).__name__}: {e}'
    finally:
        sys.settrace(None)
        sys.stdout = real_out
        builtins.input = real_input
    return json.dumps({'steps': steps, 'out': out.getvalue(), 'error': error, 'errorLine': state['last_line'] if error else 0, 'limit': state['stopped']})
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

// The viva engine is a separate Python file, fetched the first time it is needed.
let vivaReady = null;
function loadViva(py) {
  vivaReady ||= (async () => {
    const res = await fetch('/viva.py');
    if (!res.ok) throw new Error('The viva questions could not be loaded. Check your connection and try again.');
    py.FS.writeFile('viva.py', await res.text());
    py.runPython("import sys, importlib\nif '' not in sys.path: sys.path.insert(0, '')\nimportlib.invalidate_caches()");
  })();
  vivaReady.catch(() => { vivaReady = null; });
  return vivaReady;
}

self.onmessage = async (ev) => {
  const { type, id, code, stdin = '', indexURL, maxSteps = 1000, focus = [], seed = 1 } = ev.data || {};
  if (type !== 'run' && type !== 'trace' && type !== 'viva') return;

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

  if (type === 'trace') {
    self.postMessage({ type: 'started', id });
    try {
      py.globals.set('_zero_src', code);
      py.globals.set('_zero_stdin', String(stdin));
      const json = py.runPython(`_zero_trace(_zero_src, _zero_stdin, ${Number(maxSteps) || 1000})`);
      self.postMessage({ type: 'trace', id, json });
    } catch (e) {
      self.postMessage({ type: 'trace', id, json: JSON.stringify({ steps: [], out: '', error: cleanTraceback(String(e && e.message ? e.message : e)), errorLine: 0, limit: false }) });
    }
    return;
  }

  if (type === 'viva') {
    try {
      await loadViva(py);
      self.postMessage({ type: 'started', id });
      py.globals.set('_zero_req', JSON.stringify({ code, stdin: String(stdin), focus, seed }));
      const json = py.runPython("import json as _zj, viva as _zv; _zj.dumps(_zv.questions(**_zj.loads(_zero_req)))");
      self.postMessage({ type: 'viva', id, json });
    } catch (e) {
      self.postMessage({ type: 'viva', id, json: JSON.stringify({ ok: false, reason: cleanTraceback(String(e && e.message ? e.message : e)) }) });
    }
    return;
  }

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
