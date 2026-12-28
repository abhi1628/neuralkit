"""LossCurve's eyes: runs the student's program, sees every fit, split, prediction and score of scikit-learn (and the
training steps of the small torch), and then asks whether the score can be trusted and why single guesses are wrong."""
import sys, io, json, math, time, warnings, functools, inspect, types, traceback, itertools
MAIN = 'main.py'; KEEP = 2500
class Run: pass
class _No:
    """Stands in for numpy while a program doesn't use it, so that plain Python starts at once"""
    class ndarray: pass
    class generic: pass
    class bool_: pass
    class integer: pass
    class floating: pass
def lib(): return sys.modules.get('numpy') or _No
R = Run(); R.on = False; R.depth = 0; R.ev = []; R.hold = 0

def line():
    f = sys._getframe(1)
    while f:
        if f.f_code.co_filename == MAIN: return f.f_lineno
        f = f.f_back
    return 0
def note(kind, **k): k.update(k=kind, line=line(), n=len(R.ev)); R.ev.append(k); return k

# ── rows as numbers, so that they are recognised again ──
def rows(X):
    import numpy as np
    try:
        if hasattr(X, 'tocsr'): X = X.tocsr(); return [hash((X.indices[a:b].tobytes(), X.data[a:b].tobytes())) for a, b in zip(X.indptr[:-1], X.indptr[1:])]
        if hasattr(X, 'to_numpy'): X = X.to_numpy()
        a = np.asarray(X)
        if a.ndim == 0 or len(a) > 30000: return []
        if a.dtype.kind in 'biuf':
            a = np.ascontiguousarray(a.reshape(len(a), -1).astype(np.float64)); return [hash(r.tobytes()) for r in a]
        return [hash(str(v)) if a.ndim == 1 else hash(tuple(map(str, v))) for v in a]
    except Exception: return []

# ── scikit-learn ──
SPIED = set()
class Spy:
    """Sits in the class in place of a method, sees the call and passes it on"""
    def __init__(self, orig, name): self.orig, self.name = orig, name; self.__doc__ = getattr(orig, '__doc__', None)
    def __get__(self, obj, owner=None):
        b = self.orig.__get__(obj, owner)
        if obj is None or not R.on or R.depth or R.hold: return b
        name = self.name
        @functools.wraps(b)
        def call(*a, **k):
            if not R.on or R.depth or R.hold: return b(*a, **k)
            R.depth += 1
            try: out = b(*a, **k)
            finally: R.depth -= 1
            X = a[0] if a else k.get('X', k.get('raw_documents')); y = a[1] if len(a) > 1 else k.get('y'); note(name, est=obj, X=X, y=y, out=out); return out
        return call
def spy(cls):
    if cls in SPIED: return
    SPIED.add(cls)
    for n in ('predict', 'predict_proba', 'score', 'transform'):
        try: o = inspect.getattr_static(cls, n)
        except AttributeError: continue
        if isinstance(o, Spy) or not hasattr(o, '__get__'): continue
        try: setattr(cls, n, Spy(o, n))
        except Exception: pass
def arm():
    """Must run before the program imports scikit-learn. Every fit() there goes through one decorator, and that is replaced."""
    if getattr(arm, 'done', False): return
    arm.done = True
    import sklearn.base as B
    orig = B._fit_context
    def ctx(**kw):
        dec = orig(**kw)
        def d(fit):
            inner = dec(fit)
            @functools.wraps(fit)
            def run(est, *a, **k):
                if not R.on or R.hold: return inner(est, *a, **k)
                top = R.depth == 0; R.depth += 1; t = time.perf_counter()
                try: out = inner(est, *a, **k)
                finally: R.depth -= 1
                if top:
                    X = a[0] if a else k.get('X', k.get('raw_documents')); y = a[1] if len(a) > 1 else k.get('y'); spy(type(est)); note('fit', est=est, X=X, y=y, how=fit.__name__, out=out if fit.__name__.startswith('fit_') else None, t=time.perf_counter() - t)
                return out
            return run
        return d
    B._fit_context = ctx
    import sklearn.model_selection as S, sklearn.metrics as Q
    def wrap(mod, n, f):
        o = getattr(mod, n, None)
        if o is None: return
        @functools.wraps(o)
        def g(*a, **k):
            if not R.on or R.depth or R.hold: return o(*a, **k)
            R.depth += 1
            try: out = o(*a, **k)
            finally: R.depth -= 1
            f(a, k, out); return out
        setattr(mod, n, g)
    wrap(S, 'train_test_split', lambda a, k, out: note('split', parts=a, out=out, opt={x: v for x, v in k.items() if x != 'stratify'}, strat=k.get('stratify') is not None))
    for n in ('cross_val_score', 'cross_validate', 'cross_val_predict'): wrap(S, n, lambda a, k, out, n=n: note('cv', est=a[0] if a else k.get('estimator'), X=a[1] if len(a) > 1 else k.get('X'), y=a[2] if len(a) > 2 else k.get('y'), out=out, name=n))
    for n in 'accuracy_score balanced_accuracy_score confusion_matrix classification_report precision_score recall_score f1_score precision_recall_fscore_support roc_auc_score roc_curve log_loss mean_squared_error root_mean_squared_error mean_absolute_error r2_score ConfusionMatrixDisplay silhouette_score adjusted_rand_score'.split():
        if n[0].isupper(): continue
        wrap(Q, n, lambda a, k, out, n=n: note('metric', name=n, a=a[0] if a else k.get('y_true', k.get('X')), b=a[1] if len(a) > 1 else k.get('y_pred', k.get('y_score', k.get('labels'))), out=out))

# ── regular expressions: which pattern was used on which text ──
def arm_re():
    import re
    if hasattr(re, '_lab'): return
    re._lab = real = re.compile; at = {'sub': 2, 'subn': 2}
    def hook(n):
        o = getattr(re, n)
        @functools.wraps(o)
        def g(*a, **k):
            out = o(*a, **k)
            try:
                if R.on and len(R.re) < 12 and sys._getframe(1).f_code.co_filename == MAIN:
                    p = a[0] if a else k.get('pattern'); t = k.get('string') if 'string' in k else a[at.get(n, 1)] if n != 'compile' and len(a) > at.get(n, 1) else ''
                    c = real(p); p = c.pattern
                    if isinstance(p, str) and isinstance(t, str) and not any(q['p'] == p for q in R.re):
                        m = [c.match(t)] if n == 'match' else [c.fullmatch(t)] if n == 'fullmatch' else [c.search(t)] if n == 'search' else c.finditer(t)
                        R.re.append({'p': p, 'how': n, 'line': line(), 't': t[:1500], 'm': [list(x.span()) for x in itertools.islice((x for x in m if x), 150) if x.end() <= 1500], 'g': c.groups, 'i': bool(c.flags & re.I)})
            except Exception: pass
            return out
        return g
    for n in ('findall', 'finditer', 'search', 'match', 'fullmatch', 'split', 'sub', 'subn', 'compile'): setattr(re, n, hook(n))

# ── variables, line by line ──
def kind(v):
    t = type(v); n = t.__name__; m = t.__module__ or ''
    if m.startswith('numpy') and hasattr(v, 'shape') and v.shape != (): return 'array', ' × '.join(map(str, v.shape))
    if m.startswith('pandas') and hasattr(v, 'shape'): return n, ' × '.join(map(str, v.shape))
    if m.startswith('minitorch'): return ('tensor', ' × '.join(map(str, v.shape)) or 'one number') if hasattr(v, 'data') and hasattr(v, '_prev') else (n, '')
    if hasattr(v, 'tocsr'): return 'sparse matrix', ' × '.join(map(str, v.shape))
    if t in (list, tuple, dict, set): return n, str(len(v))
    return n, ''
def show(v):
    np = lib()
    k, s = kind(v); g = None
    try:
        if k in ('array', 'tensor'):
            a = v.data if k == 'tensor' else v
            if a.dtype.kind in 'biuf':
                if a.size <= 150 and a.ndim <= 2 and a.size: g = [[num(x) for x in r] for r in (a if a.ndim == 2 else a[None])]
                p = np.array2string(a.ravel()[:6], precision=3, separator=', ')[1:-1] + (', …' if a.size > 6 else '')
            else: p = ', '.join(map(str, a.ravel()[:5])) + (', …' if a.size > 5 else '')
        elif k == 'sparse matrix': p = f'{v.nnz} of {v.shape[0] * v.shape[1]} places are filled'
        elif k in ('DataFrame',): p = ', '.join(map(str, v.columns[:8]))
        elif k in ('Series', 'Index'): p = ', '.join(str(x) for x in v[:5]) + ('…' if len(v) > 5 else '')
        elif isinstance(v, float): p = repr(num(v, 6))
        elif isinstance(v, np.generic): p = str(num(v.item(), 6) if isinstance(v.item(), float) else v.item())
        elif isinstance(v, (list, tuple, set, dict)) and len(v) > 40: p = repr(list(v.items() if isinstance(v, dict) else v)[:6] if not isinstance(v, set) else sorted(map(str, v))[:6])[1:-1] + ', …'
        else: p = repr(v)
    except Exception: p = k
    return [k, s, p if len(p) < 160 else p[:157] + '…', g]
def num(x, d=4):
    x = float(x)
    if x != x or x in (math.inf, -math.inf): return str(x)
    if x == int(x) and abs(x) < 1e12: return int(x)
    r = round(x, d); return r if r else float(f'{x:.2g}')
def mark(v):
    """Cheap sign whether a value has changed"""
    np = lib()
    k = kind(v)[0]
    try:
        if k in ('array', 'tensor'): a = v.data if k == 'tensor' else v; return (id(a), a.shape, hash(a.tobytes()) if a.nbytes <= 20000 and a.dtype.kind != 'O' else float(a.ravel()[::max(1, a.size // 50)].sum()) if a.dtype.kind in 'iuf' else 0)
        if isinstance(v, (int, float, str, bool, type(None), np.generic)): return v
        if isinstance(v, (list, tuple, set, dict)): return (id(v), len(v), hash(repr(v)) if len(v) <= 40 else 0)
        if k == 'DataFrame': return (id(v), v.shape, tuple(map(str, v.columns)) if v.shape[1] < 40 else 0)
    except Exception: pass
    return id(v)
SKIP = (types.ModuleType, types.FunctionType, type, types.BuiltinFunctionType, types.MethodType)
def tracer(src):
    st = R.steps = []; last = {}; R.shapes = {}; R.cut = False
    def look(f, ln, fresh=False):
        if len(st) >= KEEP: R.cut = True; sys.settrace(None); return
        was = last.setdefault(id(f), {}); ch = []; R.hold += 1
        try:
            for n, v in list(f.f_locals.items()):
                if n[:2] == '__' or n == 'self' or isinstance(v, SKIP) or n[:2] == '.0': continue
                try: m = mark(v); same = n in was and type(was[n]) is type(m) and was[n] == m
                except Exception: same = True
                if not same:
                    was[n] = m
                    if len(ch) < 8: ch.append([n, *show(v)])
        finally: R.hold -= 1
        if ch and ln:
            for c in ch:
                if c[1] in ('array', 'DataFrame', 'Series', 'tensor', 'sparse matrix') and not fresh: R.shapes.setdefault(ln, {})[c[0]] = c[2]
        return ch
    lines = {}
    def loc(f, e, arg):
        if e == 'line' or e == 'return':
            p = lines.get(id(f)); ch = look(f, p, p is None)
            if R.cut: return None
            if p is not None or ch: st.append([p or f.f_code.co_firstlineno, f.f_code.co_name, ch or [], R.out.tell(), depth(f)])
            lines[id(f)] = f.f_lineno
            if e == 'return':
                if arg is not None and f.f_code.co_name not in ('<module>', '<lambda>') and len(st) < KEEP: st.append([f.f_lineno, f.f_code.co_name, [['returns', *show(arg)]], R.out.tell(), depth(f)])
                lines.pop(id(f), None); last.pop(id(f), None)
        return loc
    def depth(f):
        d = 0; f = f.f_back
        while f: d += f.f_code.co_filename == MAIN; f = f.f_back
        return d
    def glob(f, e, arg):
        if f.f_code.co_filename != MAIN or f.f_code.co_name in ('<genexpr>', '<listcomp>', '<dictcomp>', '<setcomp>', '<lambda>') or R.depth: return None
        return loc
    return glob

class Out(io.StringIO):
    def write(self, s):
        if self.tell() < 200000: super().write(s)
        return len(s)
class Keys(io.StringIO):
    # What was typed is also shown, as in a terminal
    def readline(self, *a):
        l = super().readline(*a); l and R.out.write(l if l.endswith('\n') else l + '\n'); return l
def run(src, stdin='', files=None, trace=True):
    """Runs one program and returns all that was seen, as JSON"""
    R.ev = []; R.depth = 0; R.hold = 0; R.out = Out(); R.err = ''; R.errline = 0; R.steps = []; R.shapes = {}; R.cut = False; R.study = None; R.warn = []; R.src = src; R.re = []
    if 're.' in src: arm_re()
    if 'sklearn' in src: arm()
    if 'torch' in src or 'keras' in src:
        import minitorch
        if 'torch' not in sys.modules: minitorch._install()
        if 'keras' in src:
            import minikeras; minikeras._install()
        minitorch._reset(line); R.net = minitorch
    else: R.net = None
    ns = R.ns = {'__name__': '__main__', '__builtins__': __builtins__}; imgs = []
    old = sys.stdout, sys.stderr, sys.stdin; sys.stdout = R.out; sys.stderr = R.out; sys.stdin = Keys(stdin); t0 = time.perf_counter()
    def warn(m, cat, fn, ln, *a, **k):
        if issubclass(cat, (ResourceWarning, DeprecationWarning, PendingDeprecationWarning, FutureWarning)): return
        R.warn.append([line() or 0, cat.__name__, str(m)[:300]])
    try:
        code = compile(src, MAIN, 'exec')
        with warnings.catch_warnings():
            warnings.simplefilter('default'); warnings.showwarning = warn; R.on = True
            if trace: sys.settrace(tracer(src))
            try: exec(code, ns)
            finally: sys.settrace(None); R.on = False
    except SystemExit: pass
    except SyntaxError as e: R.err = f'SyntaxError: {e.msg}'; R.errline = e.lineno or 0
    except BaseException as e:
        f = [x for x in traceback.extract_tb(e.__traceback__) if x.filename == MAIN]; R.errline = f[-1].lineno if f else 0; R.err = f'{type(e).__name__}: {str(e)[:600]}'; R.via = [x.lineno for x in f]
    finally: sys.stdout, sys.stderr, sys.stdin = old; R.on = False; R.t = time.perf_counter() - t0
    if 'matplotlib' in sys.modules:
        import base64; plt = sys.modules.get('matplotlib.pyplot')
        if plt:
            for i in plt.get_fignums()[:12]:
                b = io.BytesIO()
                try: plt.figure(i).savefig(b, format='png', dpi=110, bbox_inches='tight'); imgs.append(base64.b64encode(b.getvalue()).decode())
                except Exception as e: R.warn.append([0, 'Figure', str(e)[:200]])
            plt.close('all')
    seen = set(); W = [w for w in R.warn if not (w[2] in seen or seen.add(w[2]))][:6]
    res = {'out': R.out.getvalue(), 'err': R.err, 'line': R.errline, 'imgs': imgs, 't': R.t, 'steps': R.steps, 'cut': R.cut, 'shapes': {k: [[a, b] for a, b in v.items()][:3] for k, v in R.shapes.items()}, 'warn': W, 're': R.re}
    R.hold = 1
    try:
        if 'numpy' in sys.modules: import look; res.update(look.report(R))
        else: res.update(data=[], checks=[], model=None, net=None)
    except Exception as e: res['oops'] = traceback.format_exc()[-900:]
    finally: R.hold = 0
    return dump(res)
def dump(o):
    np = lib()
    def f(x):
        if isinstance(x, dict): return {str(k): f(v) for k, v in x.items()}
        if isinstance(x, (list, tuple)): return [f(v) for v in x]
        if isinstance(x, np.ndarray): return f(x.tolist())
        if isinstance(x, (np.bool_, bool)): return bool(x)
        if isinstance(x, np.integer): return int(x)
        if isinstance(x, (float, np.floating)): return num(x, 5) if math.isfinite(x) else str(float(x))
        if x is None or isinstance(x, (str, int)): return x
        return str(x)
    return json.dumps(f(o))
def ask(name, args='{}'):
    """Questions of the page after a run: explain one guess, draw another map, try a value"""
    import look; R.hold = 1
    try:
        with warnings.catch_warnings(): warnings.simplefilter('ignore'); return dump(getattr(look, 'ask_' + name)(R, **json.loads(args)))
    except Exception as e: return dump({'err': f'{type(e).__name__}: {str(e)[:300]}', 'tb': traceback.format_exc()[-700:]})
    finally: R.hold = 0
def check(src, tests):
    """Marks an exercise: tests are [text, expression]. They see the variables of the program, out (what it printed) and seen (what was fitted)."""
    r = json.loads(run(src)); ns = R.ns; R.hold = 1; ns['out'] = R.out.getvalue(); marks = []
    if 'numpy' in sys.modules: import look; ns['seen'] = look.Seen(R)
    try:
        for t in json.loads(tests):
            ok, why = False, ''
            if not R.err:
                try:
                    with warnings.catch_warnings(): warnings.simplefilter('ignore'); v = eval(t[1], ns); ok = bool(v) if not isinstance(v, str) else False; why = v if isinstance(v, str) else ''
                except NameError as e: why = f'The name {str(e).split(chr(39))[1]} is missing. Keep the names of the start program.'
                except Exception as e: why = f'{type(e).__name__}: {str(e)[:160]}'
            marks.append([t[0], ok, why])
    finally: R.hold = 0
    r['marks'] = marks; return json.dumps(r)
