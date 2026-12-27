"""A small version of PyTorch on top of numpy, made for LossCurve. The names and the results are those of PyTorch,
so a program written here also runs with the real torch. It is far smaller and slower: for learning, not for big models."""
import math, sys, types, numpy as np
__version__ = 'LossCurve small torch'
_rng = np.random.default_rng(0)
_grad = [True]
WATCH = types.SimpleNamespace(on=False, losses=[], steps=0, backs=0, zeroed=0, notes=[], mods=[], opts=[], fwd=[], evals=0, infer_train=0, soft=set(), att=[], line=lambda: 0, broad=None, ce_soft=None, clean=True, acc=0, gn=[], nan=None, ids=set())
_pyfloat, _pybool = float, bool

def _un(g, shape):
    while g.ndim > len(shape): g = g.sum(0)
    for i, n in enumerate(shape):
        if n == 1 and g.shape[i] != 1: g = g.sum(i, keepdims=True)
    return g

class Size(tuple):
    def numel(self): return int(np.prod(self))
    def __repr__(self): return f'torch.Size([{", ".join(map(str, self))}])'

class Tensor:
    __array_priority__ = 1000
    def __init__(self, data, requires_grad=False, _prev=(), _back=None):
        self.data = data if isinstance(data, np.ndarray) else np.asarray(data); self.grad = None
        self.requires_grad = requires_grad; self._prev = _prev; self._back = _back
    shape = property(lambda s: Size(s.data.shape)); ndim = property(lambda s: s.data.ndim); dtype = property(lambda s: s.data.dtype); is_leaf = property(lambda s: s._back is None)
    T = property(lambda s: s.transpose(0, 1) if s.ndim > 1 else s); device = 'cpu'; mT = property(lambda s: s.transpose(-2, -1))
    def size(self, d=None): return self.shape if d is None else self.data.shape[d]
    def dim(self): return self.data.ndim
    def numel(self): return self.data.size
    def item(self): return self.data.item()
    def tolist(self): return self.data.tolist()
    def numpy(self):
        if self.requires_grad: raise RuntimeError("Can't call numpy() on Tensor that requires grad. Use tensor.detach().numpy() instead.")
        return self.data
    def detach(self): return Tensor(self.data)
    def clone(self): return _op(self.data.copy(), (self,), lambda g: (g,))
    def cpu(self): return self
    def to(self, *a, **k):
        for x in list(a) + list(k.values()):
            if x in (np.float32, np.float64, np.int64): return self.type(x)
        return self
    def contiguous(self): return self
    def type(self, t): return _op(self.data.astype(t), (self,), lambda g: (g,)) if np.issubdtype(t, np.floating) and np.issubdtype(self.data.dtype, np.floating) else Tensor(self.data.astype(t))
    def float(self): return self.type(np.float32)
    def double(self): return self.type(np.float64)
    def long(self): return Tensor(self.data.astype(np.int64))
    def int(self): return Tensor(self.data.astype(np.int32))
    def bool(self): return Tensor(self.data.astype(np.bool_))
    def requires_grad_(self, v=True): self.requires_grad = v; return self
    def zero_(self): self.data[...] = 0; return self
    def copy_(self, o): self.data[...] = _d(o); return self
    def fill_(self, v): self.data[...] = v; return self
    def __len__(self): return len(self.data)
    def __iter__(self): return (self[i] for i in range(len(self.data)))
    def __float__(self): return self.data.item() * 1.0
    def __int__(self): return int(self.data.item())
    def __index__(self): return int(self.data.item())
    def __bool__(self):
        if self.data.size != 1: raise RuntimeError('Boolean value of Tensor with more than one value is ambiguous')
        return self.data.item() != 0
    def __format__(self, f): return format(self.data.item(), f) if self.data.ndim == 0 else format(repr(self), f)
    def __repr__(self):
        s = np.array2string(self.data, precision=4, separator=', ', suppress_small=False, prefix='tensor(', threshold=200)
        if self.data.ndim == 0: s = f'{self.data.item():.4f}' if np.issubdtype(self.data.dtype, np.floating) else str(self.data.item())
        return f'tensor({s}{", dtype=torch.float64" if self.data.dtype == np.float64 else ""}{", grad_fn=<...>" if self._back else ", requires_grad=True" if self.requires_grad else ""})'
    # arithmetic
    def __add__(s, o): s, o = _pair(s, o); return _op(s.data + o.data, (s, o), lambda g: (_un(g, s.data.shape), _un(g, o.data.shape)))
    def __mul__(s, o): s, o = _pair(s, o); return _op(s.data * o.data, (s, o), lambda g: (_un(g * o.data, s.data.shape), _un(g * s.data, o.data.shape)))
    def __sub__(s, o): s, o = _pair(s, o); return _op(s.data - o.data, (s, o), lambda g: (_un(g, s.data.shape), _un(-g, o.data.shape)))
    def __truediv__(s, o): s, o = _pair(s if np.issubdtype(s.data.dtype, np.floating) else Tensor(s.data.astype(np.float32)), o); return _op(s.data / o.data, (s, o), lambda g: (_un(g / o.data, s.data.shape), _un(-g * s.data / o.data ** 2, o.data.shape)))
    def __pow__(s, n): n = _d(n); return _op(s.data ** n, (s,), lambda g: (g * n * s.data ** (n - 1),))
    __radd__ = __add__; __rmul__ = __mul__
    def __neg__(s): return _op(-s.data, (s,), lambda g: (-g,))
    def __rsub__(s, o): return _t(o, s) - s
    def __rtruediv__(s, o): return _t(o, s) / s
    def __isub__(s, o): s._inplace(); s.data -= _d(o); return s
    def __iadd__(s, o): s._inplace(); s.data += _d(o); return s
    def _inplace(s):
        if s.requires_grad and s._back is None and _grad[0]: raise RuntimeError('a leaf Variable that requires grad is being used in an in-place operation. Do the update inside "with torch.no_grad():"')
    def __matmul__(s, o):
        a, b = s.data, o.data
        if a.shape[-1] != b.shape[-2 if b.ndim > 1 else 0]: raise RuntimeError(f'mat1 and mat2 shapes cannot be multiplied ({"x".join(map(str, a.shape))} and {"x".join(map(str, b.shape))})')
        def back(g):
            if a.ndim == 1 and b.ndim == 1: return g * b, g * a
            if b.ndim == 1: return _un(g[..., None] * b, a.shape), _un((np.swapaxes(a, -1, -2) @ g[..., None])[..., 0], b.shape)
            if a.ndim == 1: return _un((b @ g[..., None])[..., 0], a.shape), _un(a[:, None] * g[..., None, :], b.shape)
            return _un(g @ np.swapaxes(b, -1, -2), a.shape), _un(np.swapaxes(a, -1, -2) @ g, b.shape)
        return _op(a @ b, (s, o), back)
    matmul = __matmul__; mm = __matmul__; bmm = __matmul__; dot = __matmul__; add = __add__; mul = __mul__; sub = __sub__; div = __truediv__
    # comparisons give no gradient
    def __eq__(s, o): return Tensor(s.data == _d(o))
    def __ne__(s, o): return Tensor(s.data != _d(o))
    def __gt__(s, o): return Tensor(s.data > _d(o))
    def __lt__(s, o): return Tensor(s.data < _d(o))
    def __ge__(s, o): return Tensor(s.data >= _d(o))
    def __le__(s, o): return Tensor(s.data <= _d(o))
    def __invert__(s): return Tensor(~s.data)
    __hash__ = object.__hash__
    def pow(s, n): return s ** n
    def exp(s): e = np.exp(s.data); return _op(e, (s,), lambda g: (g * e,))
    def log(s): return _op(np.log(s.data), (s,), lambda g: (g / s.data,))
    def sqrt(s): r = np.sqrt(s.data); return _op(r, (s,), lambda g: (g / (2 * r),))
    def abs(s): return _op(np.abs(s.data), (s,), lambda g: (g * np.sign(s.data),))
    def sin(s): return _op(np.sin(s.data), (s,), lambda g: (g * np.cos(s.data),))
    def cos(s): return _op(np.cos(s.data), (s,), lambda g: (-g * np.sin(s.data),))
    def tanh(s): r = np.tanh(s.data); return _op(r, (s,), lambda g: (g * (1 - r * r),))
    def sigmoid(s): r = _sig(s.data); o = _op(r, (s,), lambda g: (g * r * (1 - r),)); o._k = 'sigmoid'; return o
    def relu(s): m = s.data > 0; return _op(s.data * m, (s,), lambda g: (g * m,))
    def clamp(s, min=None, max=None): r = np.clip(s.data, min, max); return _op(r, (s,), lambda g: (g * (r == s.data),))
    clip = clamp
    def softmax(s, dim=-1):
        e = s.data - s.data.max(dim, keepdims=True); e = np.exp(e); r = e / e.sum(dim, keepdims=True)
        o = _op(r, (s,), lambda g: (r * (g - (g * r).sum(dim, keepdims=True)),)); o._k = 'softmax'; return o
    def log_softmax(s, dim=-1):
        m = s.data - s.data.max(dim, keepdims=True); l = m - np.log(np.exp(m).sum(dim, keepdims=True)); r = np.exp(l)
        return _op(l, (s,), lambda g: (g - r * g.sum(dim, keepdims=True),))
    def sum(s, dim=None, keepdim=False):
        def back(g): return (np.broadcast_to(g if dim is None or keepdim else np.expand_dims(g, dim), s.data.shape).copy(),)
        return _op(s.data.sum(axis=_ax(dim), keepdims=keepdim), (s,), back)
    def mean(s, dim=None, keepdim=False):
        if not np.issubdtype(s.data.dtype, np.floating): raise RuntimeError('mean(): could not infer output dtype. Input dtype must be either a floating point or complex dtype. Use x.float().mean()')
        n = s.data.size if dim is None else np.prod([s.data.shape[d] for d in np.atleast_1d(dim)]); return s.sum(dim, keepdim) * (1 / n)
    def var(s, dim=None, keepdim=False, unbiased=True):
        n = s.data.size if dim is None else np.prod([s.data.shape[d] for d in np.atleast_1d(dim)]); d = s - s.mean(dim, True) if dim is not None else s - s.mean(); return (d * d).sum(dim, keepdim) * (1 / (n - (1 if unbiased else 0)))
    def std(s, dim=None, keepdim=False, unbiased=True): return s.var(dim, keepdim, unbiased).sqrt()
    def norm(s): return (s * s).sum().sqrt()
    def argmax(s, dim=None, keepdim=False): return Tensor(np.asarray(s.data.argmax(axis=dim, **({'keepdims': True} if keepdim else {}))))
    def argmin(s, dim=None): return Tensor(np.asarray(s.data.argmin(axis=dim)))
    def max(s, dim=None, keepdim=False): return _ext(s, dim, keepdim, np.argmax, np.max)
    def min(s, dim=None, keepdim=False): return _ext(s, dim, keepdim, np.argmin, np.min)
    def argsort(s, dim=-1, descending=False): return Tensor(np.argsort(-s.data if descending else s.data, axis=dim, kind='stable'))
    def sort(s, dim=-1, descending=False): i = s.argsort(dim, descending).data; return Pair(Tensor(np.take_along_axis(s.data, i, dim)), Tensor(i))
    def __and__(s, o): return Tensor(s.data & _d(o))
    def __or__(s, o): return Tensor(s.data | _d(o))
    def topk(s, k, dim=-1):
        i = np.argsort(-s.data, axis=dim, kind='stable').take(range(k), axis=dim)
        def b(g): z = np.zeros_like(s.data); np.put_along_axis(z, i, g, dim); return (z,)
        return Pair(_op(np.take_along_axis(s.data, i, dim), (s,), b), Tensor(i))
    # shape
    def view(s, *n): n = n[0] if len(n) == 1 and isinstance(n[0], (tuple, list)) else n; return s._shape(n, 'view')
    def _shape(s, n, w='reshape'):
        try: r = s.data.reshape(n)
        except ValueError: raise RuntimeError(f"shape '{list(n)}' is invalid for input of size {s.data.size}") from None
        return _op(r, (s,), lambda g: (g.reshape(s.data.shape),))
    def reshape(s, *n): n = n[0] if len(n) == 1 and isinstance(n[0], (tuple, list)) else n; return s._shape(n)
    def flatten(s, start_dim=0, end_dim=-1): return s.reshape(*s.data.shape[:start_dim], -1)
    def transpose(s, a, b): return _op(np.swapaxes(s.data, a, b), (s,), lambda g: (np.swapaxes(g, a, b),))
    def permute(s, *p): p = p[0] if isinstance(p[0], (tuple, list)) else p; return _op(s.data.transpose(p), (s,), lambda g: (g.transpose(np.argsort(p)),))
    def t(s): return s.transpose(0, 1)
    def squeeze(s, dim=None): return s._shape(np.squeeze(s.data).shape if dim is None else s.data.shape if s.data.shape[dim] != 1 else np.squeeze(s.data, dim).shape)
    def unsqueeze(s, dim): return s._shape(np.expand_dims(s.data, dim).shape)
    def expand(s, *n): n = n[0] if isinstance(n[0], (tuple, list)) else n; full = tuple(s.data.shape[i - (len(n) - s.data.ndim)] if v == -1 else v for i, v in enumerate(n)); return _op(np.broadcast_to(s.data, full).copy(), (s,), lambda g: (_un(g, s.data.shape),))
    def repeat(s, *n): return Tensor(np.tile(s.data, n)) if not s.requires_grad else cat([s] * n[0], 0)
    def masked_fill(s, m, v): m = _d(m).astype(np.bool_); return _op(np.where(m, np.asarray(v, s.data.dtype), s.data), (s,), lambda g: (_un(g * ~m, s.data.shape),))
    def __getitem__(s, i):
        i = tuple(_d(k) for k in i) if isinstance(i, tuple) else _d(i)
        def back(g): z = np.zeros_like(s.data); np.add.at(z, i, g); return (z,)
        return _op(np.asarray(s.data[i]), (s,), back)
    def __setitem__(s, i, v): i = tuple(_d(k) for k in i) if isinstance(i, tuple) else _d(i); s.data[i] = _d(v)
    def __array__(s, dtype=None, copy=None): return s.data if dtype is None else s.data.astype(dtype)
    def backward(self, gradient=None, retain_graph=False):
        if not self.requires_grad: raise RuntimeError('element 0 of tensors does not require grad and does not have a grad_fn')
        if self.data.size != 1 and gradient is None: raise RuntimeError('grad can be implicitly created only for scalar outputs')
        order, seen, st = [], set(), [(self, False)]
        while st:
            n, d = st.pop()
            if d: order.append(n); continue
            if id(n) in seen: continue
            seen.add(id(n)); st.append((n, True)); st.extend((p, False) for p in n._prev if p.requires_grad)
        if getattr(self, '_used', False) and not retain_graph and self._back: raise RuntimeError('Trying to backward through the graph a second time. Calculate the loss again in every step.')
        G = {id(self): np.ones_like(self.data) if gradient is None else _d(gradient)}
        if WATCH.on: _note_back(self)
        for n in reversed(order):
            g = G.pop(id(n), None)
            if g is None: continue
            if n._back is None or getattr(n, '_keep', False): n.grad = Tensor(np.array(g, dtype=n.data.dtype)) if n.grad is None else Tensor(n.grad.data + g)
            if n._back:
                for p, q in zip(n._prev, n._back(g)):
                    if p.requires_grad and q is not None: G[id(p)] = G[id(p)] + q if id(p) in G else q
        self._used = True
        if WATCH.on: _note_grads()
    def retain_grad(self): self._keep = True

class Pair(tuple):
    def __new__(cls, v, i): return tuple.__new__(cls, (v, i))
    values = property(lambda s: s[0]); indices = property(lambda s: s[1])
def _ext(s, dim, keep, arg, f):
    if isinstance(dim, Tensor): return Tensor(np.maximum(s.data, dim.data) if f is np.max else np.minimum(s.data, dim.data))
    if dim is None:
        i = np.unravel_index(arg(s.data), s.data.shape)
        def b0(g): z = np.zeros_like(s.data); z[i] = g; return (z,)
        return _op(np.asarray(s.data[i]), (s,), b0)
    i = np.expand_dims(arg(s.data, axis=dim), dim); v = np.take_along_axis(s.data, i, dim)
    def b1(g): z = np.zeros_like(s.data); np.put_along_axis(z, i, g if keep else np.expand_dims(g, dim), dim); return (z,)
    return Pair(_op(v if keep else v.squeeze(dim), (s,), b1), Tensor(i if keep else i.squeeze(dim)))
def _ax(d): return tuple(d) if isinstance(d, list) else d
def _f(a): return a if np.issubdtype(a.dtype, np.floating) else a.astype(np.float32)
def _d(x): return x.data if isinstance(x, Tensor) else x
def _pair(s, o):
    o = _t(o, s); a, b = np.issubdtype(s.data.dtype, np.floating), np.issubdtype(o.data.dtype, np.floating)
    return (s, Tensor(o.data.astype(s.data.dtype))) if a and not b else (Tensor(s.data.astype(o.data.dtype)), o) if b and not a else (s, o)
def _t(x, like):
    if isinstance(x, Tensor): return x
    if isinstance(x, np.ndarray): return Tensor(x)
    return Tensor(np.asarray(x, like.data.dtype if np.issubdtype(like.data.dtype, np.floating) or isinstance(x, int) else np.float32))
def _op(data, prev, back):
    r = _grad[0] and any(p.requires_grad for p in prev); return Tensor(data, r, prev if r else (), back if r else None)
def _sig(x): return np.where(x >= 0, 1 / (1 + np.exp(-np.clip(x, 0, None))), np.exp(np.clip(x, None, 0)) / (1 + np.exp(np.clip(x, None, 0)))).astype(x.dtype)

def tensor(d, dtype=None, requires_grad=False, device=None):
    if isinstance(d, (list, tuple)) and d and isinstance(d[0], Tensor): d = [x.data for x in d]
    a = np.array(_d(d)); a = a.astype(dtype) if dtype is not None else a.astype(np.float32) if a.dtype == np.float64 and not isinstance(d, np.ndarray) else a.astype(np.int64) if a.dtype == np.int32 else a
    return Tensor(a, requires_grad)
def from_numpy(a): return Tensor(a)
as_tensor = tensor
def FloatTensor(d): return tensor(np.asarray(d, np.float32))
def LongTensor(d): return tensor(np.asarray(d, np.int64))
def _sh(n): return tuple(n[0]) if len(n) == 1 and isinstance(n[0], (tuple, list)) else n
def zeros(*n, dtype=np.float32, requires_grad=False, device=None): return Tensor(np.zeros(_sh(n), dtype), requires_grad)
def ones(*n, dtype=np.float32, requires_grad=False, device=None): return Tensor(np.ones(_sh(n), dtype), requires_grad)
def full(n, v, dtype=None): return Tensor(np.full(n, v, dtype or (np.float32 if isinstance(v, _pyfloat) else None)))
def randn(*n, requires_grad=False, device=None): return Tensor(_rng.standard_normal(_sh(n)).astype(np.float32), requires_grad)
def rand(*n, requires_grad=False, device=None): return Tensor(_rng.random(_sh(n)).astype(np.float32), requires_grad)
def randint(lo, hi=None, size=None, device=None): lo, hi = (0, lo) if hi is None or isinstance(hi, tuple) else (lo, hi); return Tensor(_rng.integers(lo, hi, size))
def randperm(n): return Tensor(_rng.permutation(n))
def normal(mean, std, size): return Tensor((_rng.standard_normal(size) * std + mean).astype(np.float32))
def bernoulli(p): return Tensor((_rng.random(p.data.shape) < p.data).astype(np.float32))
def multinomial(p, num_samples, replacement=False):
    a = np.atleast_2d(p.data).astype(np.float64); r = np.stack([_rng.choice(a.shape[1], num_samples, replace=replacement, p=q / q.sum()) for q in a]); return Tensor(r if p.data.ndim > 1 else r[0])
def zeros_like(t): return Tensor(np.zeros_like(t.data))
def ones_like(t): return Tensor(np.ones_like(t.data))
def randn_like(t): return randn(*t.shape)
def rand_like(t): return rand(*t.shape)
def arange(*a, dtype=None): return Tensor(np.arange(*a, dtype=dtype) if dtype else (lambda r: r.astype(np.float32) if r.dtype == np.float64 else r)(np.arange(*a)))
def linspace(a, b, n): return Tensor(np.linspace(a, b, n, dtype=np.float32))
def eye(n): return Tensor(np.eye(n, dtype=np.float32))
def manual_seed(n): global _rng; _rng = np.random.default_rng(n)
def cat(ts, dim=0):
    ts = list(ts); c = np.cumsum([t.data.shape[dim] for t in ts])[:-1]; return _op(np.concatenate([t.data for t in ts], dim), tuple(ts), lambda g: tuple(np.split(g, c, dim)))
concat = cat
def stack(ts, dim=0): ts = list(ts); return _op(np.stack([t.data for t in ts], dim), tuple(ts), lambda g: tuple(np.moveaxis(g, dim, 0)))
def where(c, a, b): c = _d(c); a = a if isinstance(a, Tensor) else Tensor(np.asarray(a, np.float32)); b = b if isinstance(b, Tensor) else Tensor(np.asarray(b, np.float32)); return _op(np.where(c, a.data, b.data), (a, b), lambda g: (_un(g * c, a.data.shape), _un(g * ~c, b.data.shape)))
def tril(t, diagonal=0): return Tensor(np.tril(t.data, diagonal))
def triu(t, diagonal=0): return Tensor(np.triu(t.data, diagonal))
def outer(a, b): return a.reshape(-1, 1) @ b.reshape(1, -1)
def allclose(a, b, atol=1e-8): return _pybool(np.allclose(_d(a), _d(b), atol=atol))
def is_tensor(x): return isinstance(x, Tensor)
def save(o, f): import pickle; pickle.dump(o, open(f, 'wb'))
def load(f, **k): import pickle; return pickle.load(open(f, 'rb'))
def device(n): return n
def set_printoptions(**k): pass
cuda = types.SimpleNamespace(is_available=lambda: False)
class no_grad:
    def __enter__(self): self.w = _grad[0]; _grad[0] = False
    def __exit__(self, *a): _grad[0] = self.w
    def __call__(self, f):
        def g(*a, **k):
            with no_grad(): return f(*a, **k)
        return g
inference_mode = no_grad

# ── nn ──
class Parameter(Tensor):
    def __init__(self, t, requires_grad=True): Tensor.__init__(self, _d(t), requires_grad)
class Module:
    training = True
    def __call__(self, *a, **k):
        top = WATCH.on and not WATCH.fwd
        if WATCH.on: WATCH.fwd.append(self)
        try: r = self.forward(*a, **k)
        finally:
            if WATCH.on: WATCH.fwd.pop()
        if WATCH.on: _note_fwd(self, a, r, top)
        return r
    def forward(self, *a): raise NotImplementedError(f'Module [{type(self).__name__}] is missing the required "forward" function')
    def children(self):
        for v in self.__dict__.values():
            if isinstance(v, Module): yield v
    def named_modules(self, pre=''):
        yield pre, self
        for k, v in self.__dict__.items():
            if isinstance(v, Module): yield from v.named_modules(f'{pre}.{k}' if pre else k)
    def modules(self): return (m for _, m in self.named_modules())
    def named_parameters(self):
        seen = set()
        for n, m in self.named_modules():
            for k, v in m.__dict__.items():
                if isinstance(v, Parameter) and id(v) not in seen: seen.add(id(v)); yield (f'{n}.{k}' if n else k), v
    def parameters(self): return (p for _, p in self.named_parameters())
    def zero_grad(self, set_to_none=True):
        if WATCH.on: WATCH.zeroed += 1; WATCH.clean = True
        for p in self.parameters(): p.grad = None
    def train(self, mode=True):
        for m in self.modules(): m.training = mode
        return self
    def eval(self): WATCH.evals += 1; return self.train(False)
    def to(self, *a, **k): return self
    def cpu(self): return self
    def double(self):
        for p in self.parameters(): p.data = p.data.astype(np.float64)
        return self
    def register_buffer(self, n, t): setattr(self, n, t)
    def apply(self, f):
        for m in list(self.modules())[::-1]: f(m)
        return self
    def state_dict(self): return {n: Tensor(p.data.copy()) for n, p in self.named_parameters()}
    def load_state_dict(self, d):
        for n, p in self.named_parameters(): p.data = d[n].data.copy()
        return '<All keys matched successfully>'
    def extra_repr(self): return ''
    def __repr__(self):
        k = [(n, v) for n, v in self.__dict__.items() if isinstance(v, Module)]
        if not k: return f'{type(self).__name__}({self.extra_repr()})'
        return f'{type(self).__name__}(\n' + '\n'.join(f'  ({n}): ' + repr(v).replace('\n', '\n  ') for n, v in k) + '\n)'
class Sequential(Module):
    def __init__(self, *l):
        for i, m in enumerate(l): self.__dict__[str(i)] = m
    def forward(self, x):
        for m in iter(self): x = m(x)
        return x
    def __iter__(self): return (v for k, v in self.__dict__.items() if k.isdigit())
    def __getitem__(self, i): return [*iter(self)][i]
    def __len__(self): return sum(1 for _ in iter(self))
class ModuleList(Sequential):
    def __init__(self, l=()): Sequential.__init__(self, *l)
    def append(self, m): self.__dict__[str(len(self))] = m
def _init(shape, fan): b = 1 / math.sqrt(fan); return Parameter(Tensor(_rng.uniform(-b, b, shape).astype(np.float32)))
class Linear(Module):
    def __init__(self, in_features, out_features, bias=True): self.in_features, self.out_features = in_features, out_features; self.weight = _init((out_features, in_features), in_features); self.bias = _init((out_features,), in_features) if bias else None
    def forward(self, x):
        if x.data.shape[-1] != self.in_features: raise RuntimeError(f'mat1 and mat2 shapes cannot be multiplied ({"x".join(map(str, (int(np.prod(x.data.shape[:-1])), x.data.shape[-1])))} and {self.in_features}x{self.out_features})')
        if not np.issubdtype(x.data.dtype, np.floating) or x.data.dtype != self.weight.data.dtype: raise RuntimeError(f'mat1 and mat2 must have the same dtype, but got {_tn(x.data.dtype)} and {_tn(self.weight.data.dtype)}')
        r = x @ self.weight.t(); return r + self.bias if self.bias is not None else r
    def extra_repr(self): return f'in_features={self.in_features}, out_features={self.out_features}, bias={self.bias is not None}'
def _tn(d): return {'float32': 'Float', 'float64': 'Double', 'int64': 'Long'}.get(str(d), str(d))
def _two(v): return v if isinstance(v, tuple) else (v, v)
class Conv2d(Module):
    def __init__(self, in_channels, out_channels, kernel_size, stride=1, padding=0, bias=True):
        self.k, self.s, self.p = _two(kernel_size), _two(stride), _two(kernel_size // 2 if padding == 'same' else padding); self.i, self.o = in_channels, out_channels
        f = in_channels * self.k[0] * self.k[1]; self.weight = _init((out_channels, in_channels, *self.k), f); self.bias = _init((out_channels,), f) if bias else None
    def forward(self, x):
        if x.data.ndim != 4 or x.data.shape[1] != self.i: raise RuntimeError(f'Given groups=1, weight of size {list(self.weight.shape)}, expected input{list(x.shape)} to have {self.i} channels, but got {x.data.shape[1] if x.data.ndim > 1 else 1} channels instead')
        return functional.conv2d(x, self.weight, self.bias, self.s, self.p)
    def extra_repr(self): return f'{self.i}, {self.o}, kernel_size={self.k}, stride={self.s}' + (f', padding={self.p}' if self.p != (0, 0) else '')
def _conv2d(x, w, bias=None, stride=1, padding=0):
    (sh, sw), (ph, pw) = _two(stride), _two(padding); a = np.pad(x.data, ((0, 0), (0, 0), (ph, ph), (pw, pw))); kh, kw = w.data.shape[2:]
    v = np.lib.stride_tricks.sliding_window_view(a, (kh, kw), (2, 3))[:, :, ::sh, ::sw]; N, C, H, L = v.shape[:4]
    m = v.transpose(0, 2, 3, 1, 4, 5).reshape(N * H * L, C * kh * kw); W = w.data.reshape(w.data.shape[0], -1); out = (m @ W.T).reshape(N, H, L, -1).transpose(0, 3, 1, 2)
    if bias is not None: out = out + bias.data[:, None, None]
    def back(g):
        q = g.transpose(0, 2, 3, 1).reshape(-1, W.shape[0]); gw = (q.T @ m).reshape(w.data.shape); z = (q @ W).reshape(N, H, L, C, kh, kw); ga = np.zeros_like(a)
        for i in range(kh):
            for j in range(kw): ga[:, :, i:i + H * sh:sh, j:j + L * sw:sw] += z[:, :, :, :, i, j].transpose(0, 3, 1, 2)
        gx = ga[:, :, ph:a.shape[2] - ph, pw:a.shape[3] - pw]; return (gx, gw) if bias is None else (gx, gw, g.sum((0, 2, 3)))
    return _op(out, (x, w) if bias is None else (x, w, bias), back)
def _pool(x, k, s, kind):
    kh, kw = _two(k); sh, sw = _two(s or k); a = x.data; v = np.lib.stride_tricks.sliding_window_view(a, (kh, kw), (2, 3))[:, :, ::sh, ::sw]; N, C, H, L = v.shape[:4]; f = v.reshape(N, C, H, L, -1)
    if kind == 'avg':
        def b(g):
            z = np.zeros_like(a)
            for i in range(kh):
                for j in range(kw): z[:, :, i:i + H * sh:sh, j:j + L * sw:sw] += g / (kh * kw)
            return (z,)
        return _op(f.mean(-1), (x,), b)
    i = f.argmax(-1); r, c = np.divmod(i, kw); n0, c0, h0, l0 = np.ogrid[:N, :C, :H, :L]; I = (np.broadcast_to(n0, i.shape), np.broadcast_to(c0, i.shape), h0 * sh + r, l0 * sw + c)
    def back(g): z = np.zeros_like(a); np.add.at(z, I, g); return (z,)
    return _op(np.take_along_axis(f, i[..., None], -1)[..., 0], (x,), back)
class MaxPool2d(Module):
    def __init__(self, kernel_size, stride=None): self.k, self.s = kernel_size, stride
    def forward(self, x): return _pool(x, self.k, self.s, 'max')
    def extra_repr(self): return f'kernel_size={self.k}, stride={self.s or self.k}, padding=0, dilation=1, ceil_mode=False'
class AvgPool2d(MaxPool2d):
    def forward(self, x): return _pool(x, self.k, self.s, 'avg')
class Upsample(Module):
    def __init__(self, scale_factor=2): self.n = scale_factor
    def forward(self, x): n = self.n; return _op(x.data.repeat(n, 2).repeat(n, 3), (x,), lambda g: (g.reshape(*x.data.shape[:3], n, x.data.shape[3], n).sum((3, 5)) if 0 else g.reshape(x.data.shape[0], x.data.shape[1], x.data.shape[2], n, x.data.shape[3], n).sum((3, 5)),))
class Flatten(Module):
    def forward(self, x): return x.flatten(1)
class Unflatten(Module):
    def __init__(self, dim, size): self.n = size
    def forward(self, x): return x.reshape(x.data.shape[0], *self.n)
class ReLU(Module):
    def forward(self, x): return x.relu()
class Sigmoid(Module):
    def forward(self, x): return x.sigmoid()
class Tanh(Module):
    def forward(self, x): return x.tanh()
class LeakyReLU(Module):
    def __init__(self, negative_slope=0.01): self.a = negative_slope
    def forward(self, x): m = np.where(x.data > 0, 1, self.a).astype(x.data.dtype); return _op(x.data * m, (x,), lambda g: (g * m,))
class ELU(Module):
    def __init__(self, alpha=1.0): self.a = alpha
    def forward(self, x): e = self.a * (np.exp(np.minimum(x.data, 0)) - 1); r = np.where(x.data > 0, x.data, e).astype(x.data.dtype); return _op(r, (x,), lambda g: (g * np.where(x.data > 0, 1, e + self.a),))
class GELU(Module):
    def forward(self, x):
        from math import erf; p = np.vectorize(lambda v: .5 * (1 + erf(v / 2 ** .5)), otypes=[x.data.dtype])(x.data) if x.data.size else x.data; return _op(x.data * p, (x,), lambda g: (g * (p + x.data * np.exp(-x.data ** 2 / 2) / math.sqrt(2 * math.pi)),))
class Identity(Module):
    def forward(self, x): return x
class Softmax(Module):
    def __init__(self, dim=-1): self.dim = dim
    def forward(self, x): return x.softmax(self.dim)
    def extra_repr(self): return f'dim={self.dim}'
class LogSoftmax(Softmax):
    def forward(self, x): return x.log_softmax(self.dim)
class Dropout(Module):
    def __init__(self, p=0.5): self.p = p
    def forward(self, x):
        if not self.training or not self.p: return x
        m = (_rng.random(x.data.shape) >= self.p) / (1 - self.p); m = m.astype(x.data.dtype); return _op(x.data * m, (x,), lambda g: (g * m,))
    def extra_repr(self): return f'p={self.p}, inplace=False'
class BatchNorm1d(Module):
    ax = (0,)
    def __init__(self, n, eps=1e-5, momentum=0.1): self.n, self.eps, self.m = n, eps, momentum; self.weight = Parameter(ones(n)); self.bias = Parameter(zeros(n)); self.running_mean = zeros(n); self.running_var = ones(n)
    def forward(self, x):
        sh = (1, -1) + (1,) * (x.data.ndim - 2); ax = [i for i in range(x.data.ndim) if i != 1]
        if self.training:
            mu = x.mean(ax, True); v = x.var(ax, True, unbiased=False); n = x.data.size / self.n; self.running_mean.data = ((1 - self.m) * self.running_mean.data + self.m * mu.data.reshape(-1)).astype(np.float32); self.running_var.data = ((1 - self.m) * self.running_var.data + self.m * v.data.reshape(-1) * n / max(n - 1, 1)).astype(np.float32)
        else: mu, v = self.running_mean.reshape(sh), self.running_var.reshape(sh)
        return (x - mu) / (v + self.eps).sqrt() * self.weight.reshape(sh) + self.bias.reshape(sh)
    def extra_repr(self): return f'{self.n}, eps={self.eps}, momentum={self.m}'
class BatchNorm2d(BatchNorm1d): pass
class LayerNorm(Module):
    def __init__(self, n, eps=1e-5): n = n if isinstance(n, int) else n[-1]; self.eps = eps; self.weight = Parameter(ones(n)); self.bias = Parameter(zeros(n))
    def forward(self, x): return (x - x.mean(-1, True)) / (x.var(-1, True, unbiased=False) + self.eps).sqrt() * self.weight + self.bias
class Embedding(Module):
    def __init__(self, num_embeddings, embedding_dim): self.a = (num_embeddings, embedding_dim); self.weight = Parameter(randn(num_embeddings, embedding_dim))
    def forward(self, i):
        if i.data.size and i.data.max() >= self.a[0]: raise IndexError('index out of range in self')
        return self.weight[i]
    def extra_repr(self): return f'{self.a[0]}, {self.a[1]}'
class _Rec(Module):
    g = 1
    def __init__(self, input_size, hidden_size, num_layers=1, batch_first=False, nonlinearity='tanh'):
        self.input_size, self.hidden_size, self.num_layers, self.batch_first = input_size, hidden_size, num_layers, batch_first
        for l in range(num_layers):
            f = hidden_size; self.__dict__[f'weight_ih_l{l}'] = _init((self.g * hidden_size, input_size if l == 0 else hidden_size), f); self.__dict__[f'weight_hh_l{l}'] = _init((self.g * hidden_size, hidden_size), f); self.__dict__[f'bias_ih_l{l}'] = _init((self.g * hidden_size,), f); self.__dict__[f'bias_hh_l{l}'] = _init((self.g * hidden_size,), f)
    def forward(self, x, h=None):
        if self.batch_first: x = x.transpose(0, 1)
        T, N = x.data.shape[:2]; H = []; C = []; lstm = self.g == 4
        for l in range(self.num_layers):
            wi, wh, bi, bh = (self.__dict__[f'{k}_l{l}'] for k in ('weight_ih', 'weight_hh', 'bias_ih', 'bias_hh')); s = (h[0][l] if lstm else h[l]) if h is not None else zeros(N, self.hidden_size, dtype=x.data.dtype); c = (h[1][l] if h is not None else zeros(N, self.hidden_size, dtype=x.data.dtype)) if lstm else None; out = []
            wit, wht = wi.t(), wh.t()
            for t in range(T): s, c = self.cell(x[t] @ wit + bi, s, c, wht, bh); out.append(s)
            x = stack(out); H.append(s); C.append(c)
        o = x.transpose(0, 1) if self.batch_first else x; return o, ((stack(H), stack(C)) if lstm else stack(H))
    def extra_repr(self): return f'{self.input_size}, {self.hidden_size}' + (f', num_layers={self.num_layers}' if self.num_layers > 1 else '') + (', batch_first=True' if self.batch_first else '')
class RNN(_Rec):
    def cell(self, a, h, c, w, b): return (a + h @ w + b).tanh(), None
class LSTM(_Rec):
    g = 4
    def cell(self, a, h, c, w, b): n = self.hidden_size; z = a + h @ w + b; i, f, g, o = z[:, :n].sigmoid(), z[:, n:2 * n].sigmoid(), z[:, 2 * n:3 * n].tanh(), z[:, 3 * n:].sigmoid(); c = f * c + i * g; return o * c.tanh(), c
class GRU(_Rec):
    g = 3
    def cell(self, a, h, c, w, b): n = self.hidden_size; z = h @ w + b; r = (a[:, :n] + z[:, :n]).sigmoid(); u = (a[:, n:2 * n] + z[:, n:2 * n]).sigmoid(); m = (a[:, 2 * n:] + r * z[:, 2 * n:]).tanh(); return (1 - u) * m + u * h, None
class MultiheadAttention(Module):
    def __init__(self, embed_dim, num_heads, batch_first=False): self.d, self.h, self.b = embed_dim, num_heads, batch_first; self.q, self.k, self.v, self.o = (Linear(embed_dim, embed_dim) for _ in range(4))
    def forward(self, q, k, v, attn_mask=None, need_weights=True):
        if not self.b: q, k, v = (t.transpose(0, 1) for t in (q, k, v))
        N, T, D = q.data.shape; sp = lambda t: t.reshape(N, -1, self.h, D // self.h).transpose(1, 2); a = functional.scaled_dot_product_attention(sp(self.q(q)), sp(self.k(k)), sp(self.v(v)), attn_mask if attn_mask is None else ~attn_mask if attn_mask.data.dtype == np.bool_ else attn_mask, _w=True); r = self.o(a[0].transpose(1, 2).reshape(N, T, D)); return (r if self.b else r.transpose(0, 1)), a[1].mean(1)
def _attn(q, k, v, attn_mask=None, is_causal=False, _w=False):
    s = (q @ k.transpose(-2, -1)) * (1 / math.sqrt(q.data.shape[-1]))
    if is_causal: attn_mask = Tensor(np.tril(np.ones(s.data.shape[-2:], np.bool_)))
    if attn_mask is not None: s = s.masked_fill(~attn_mask, -math.inf) if attn_mask.data.dtype == np.bool_ else s + attn_mask
    w = s.softmax(-1)
    if WATCH.on: WATCH.att = [w.data]
    return (w @ v, w) if _w else w @ v
class _Loss(Module):
    def __init__(self, reduction='mean', weight=None): self.r = reduction; self.w = weight
    def red(self, t): return t.mean() if self.r == 'mean' else t.sum() if self.r == 'sum' else t
class MSELoss(_Loss):
    def forward(self, p, y):
        if p.data.shape != _d(y).shape:
            import warnings; warnings.warn(f"Using a target size ({y.shape}) that is different to the input size ({p.shape}). This will likely lead to incorrect results due to broadcasting."); WATCH.broad = WATCH.broad or (WATCH.line(), list(p.data.shape), list(y.data.shape))
        d = p - y; return self.red(d * d)
class L1Loss(_Loss):
    def forward(self, p, y): return self.red((p - y).abs())
class CrossEntropyLoss(_Loss):
    def forward(self, p, y):
        if getattr(p, '_k', '') == 'softmax' and WATCH.on: WATCH.ce_soft = WATCH.ce_soft or WATCH.line()
        return self.red(functional._nll(p.log_softmax(1 if p.data.ndim > 1 else 0), y, self.w, self.r))
class NLLLoss(_Loss):
    def forward(self, p, y): return self.red(functional._nll(p, y, self.w, self.r))
class BCELoss(_Loss):
    def forward(self, p, y):
        if p.data.shape != y.data.shape: raise ValueError(f'Using a target size ({y.shape}) that is different to the input size ({p.shape}) is deprecated. Please ensure they have the same size.')
        if p.data.min() < 0 or p.data.max() > 1: raise RuntimeError('all elements of input should be between 0 and 1')
        q = p.clamp(1e-12 if p.data.dtype == np.float64 else 1e-7, 1 - 1e-7); return self.red(-(y * q.log() + (1 - y) * (1 - q).log()))
class BCEWithLogitsLoss(_Loss):
    def forward(self, p, y):
        if p.data.shape != y.data.shape: raise ValueError(f'Target size ({y.shape}) must be the same as input size ({p.shape})')
        if getattr(p, '_k', '') == 'sigmoid' and WATCH.on: WATCH.ce_soft = WATCH.ce_soft or -WATCH.line()
        x, t = p.data, y.data; l = np.maximum(x, 0) - x * t + np.log1p(np.exp(-np.abs(x))); return self.red(_op(l.astype(x.dtype), (p,), lambda g: (g * (_sig(x) - t),)))
def _nll(l, y, w=None, r='mean'):
    i = _d(y)
    if np.issubdtype(i.dtype, np.floating):
        if i.shape == l.data.shape: return -(l * y).sum(1)
        raise RuntimeError('expected scalar type Long but found Float')
    if l.data.ndim == 1: return -l[i]
    if l.data.ndim > 2: l = l.permute(0, *range(2, l.data.ndim), 1).reshape(-1, l.data.shape[1]); i = i.reshape(-1)
    if i.shape[0] != l.data.shape[0]: raise ValueError(f'Expected input batch_size ({l.data.shape[0]}) to match target batch_size ({i.shape[0]}).')
    if i.max() >= l.data.shape[1] or i.min() < 0: raise IndexError(f'Target {i.max() if i.max() >= l.data.shape[1] else i.min()} is out of bounds.')
    q = -l[np.arange(len(i)), i]
    if w is not None: k = _d(w)[i]; q = q * Tensor((k / k.mean() if r == 'mean' else k).astype(np.float32))
    return q
functional = types.ModuleType('torch.nn.functional')
functional.__dict__.update(dict(conv2d=_conv2d, relu=lambda x: x.relu(), sigmoid=lambda x: x.sigmoid(), tanh=lambda x: x.tanh(), softmax=lambda x, dim=-1: x.softmax(dim), log_softmax=lambda x, dim=-1: x.log_softmax(dim), max_pool2d=lambda x, k, stride=None: _pool(x, k, stride, 'max'), avg_pool2d=lambda x, k, stride=None: _pool(x, k, stride, 'avg'),
    dropout=lambda x, p=.5, training=True: x if not training else (lambda d: d.forward(x))(Dropout(p)), mse_loss=lambda p, y: MSELoss()(p, y), cross_entropy=lambda p, y, weight=None: CrossEntropyLoss(weight=weight)(p, y), nll_loss=lambda p, y: NLLLoss()(p, y), binary_cross_entropy=lambda p, y, reduction='mean': BCELoss(reduction)(p, y), binary_cross_entropy_with_logits=lambda p, y: BCEWithLogitsLoss()(p, y), scaled_dot_product_attention=_attn, _nll=_nll, leaky_relu=lambda x, a=.01: LeakyReLU(a)(x), gelu=lambda x: GELU()(x),
    one_hot=lambda t, num_classes=-1: Tensor(np.eye(num_classes if num_classes > 0 else int(t.data.max()) + 1, dtype=np.int64)[t.data]), normalize=lambda x, dim=1: x / ((x * x).sum(dim, True).sqrt() + 1e-12), cosine_similarity=lambda a, b, dim=1: (a * b).sum(dim) / ((a * a).sum(dim).sqrt() * (b * b).sum(dim).sqrt()), pad=lambda x, p, value=0: _op(np.pad(x.data, [(0, 0)] * (x.data.ndim - len(p) // 2) + [(p[i], p[i + 1]) for i in range(len(p) - 2, -1, -2)], constant_values=value), (x,), lambda g: (g[tuple([slice(None)] * (x.data.ndim - len(p) // 2) + [slice(p[i], g.shape[x.data.ndim - 1 - i // 2] - p[i + 1]) for i in range(len(p) - 2, -1, -2)])],))))
init = types.ModuleType('torch.nn.init')
def _set(p, a): p.data = a.astype(np.float32); return p
def _fan(p): r = int(np.prod(p.data.shape[2:])) if p.data.ndim > 2 else 1; return p.data.shape[1] * r, p.data.shape[0] * r
init.zeros_ = lambda p: _set(p, np.zeros_like(p.data)); init.ones_ = lambda p: _set(p, np.ones_like(p.data)); init.constant_ = lambda p, v: _set(p, np.full_like(p.data, v)); init.normal_ = lambda p, mean=0., std=1.: _set(p, _rng.standard_normal(p.data.shape) * std + mean); init.uniform_ = lambda p, a=0., b=1.: _set(p, _rng.uniform(a, b, p.data.shape))
init.xavier_uniform_ = lambda p: (lambda b: _set(p, _rng.uniform(-b, b, p.data.shape)))(math.sqrt(6 / sum(_fan(p)))); init.xavier_normal_ = lambda p: _set(p, _rng.standard_normal(p.data.shape) * math.sqrt(2 / sum(_fan(p)))); init.kaiming_normal_ = lambda p, nonlinearity='relu', mode='fan_in': _set(p, _rng.standard_normal(p.data.shape) * math.sqrt(2 / _fan(p)[0])); init.kaiming_uniform_ = lambda p, nonlinearity='relu': (lambda b: _set(p, _rng.uniform(-b, b, p.data.shape)))(math.sqrt(6 / _fan(p)[0]))
utils = types.ModuleType('torch.nn.utils')
def _clip(ps, max_norm):
    ps = [p for p in ps if p.grad is not None]; n = math.sqrt(sum((p.grad.data ** 2).sum() for p in ps))
    if n > max_norm:
        for p in ps: p.grad.data = p.grad.data * (max_norm / (n + 1e-6))
    return Tensor(np.asarray(n, np.float32))
utils.clip_grad_norm_ = _clip

# ── optimisers ──
class Optimizer:
    def __init__(self, params, lr, **k):
        self.params = [p for p in params]; self.lr = lr; self.__dict__.update(k); self.st = {}; self.n = 0; self.param_groups = [{'lr': lr, 'params': self.params}]
        if not self.params: raise ValueError('optimizer got an empty parameter list')
        if WATCH.on: WATCH.opts.append((type(self).__name__, lr, {id(p) for p in self.params}, WATCH.line()))
    def zero_grad(self, set_to_none=True):
        if WATCH.on: WATCH.zeroed += 1; WATCH.clean = True
        for p in self.params: p.grad = None
    def step(self):
        self.lr = self.param_groups[0]['lr']; self.n += 1
        if WATCH.on: WATCH.steps += 1
        for i, p in enumerate(self.params):
            if p.grad is None: continue
            g = p.grad.data; wd = getattr(self, 'weight_decay', 0)
            if wd and not isinstance(self, AdamW): g = g + wd * p.data
            p.data = (p.data - self.delta(i, p, g)).astype(p.data.dtype)
class SGD(Optimizer):
    def __init__(self, params, lr=1e-3, momentum=0, weight_decay=0, nesterov=False): super().__init__(params, lr, momentum=momentum, weight_decay=weight_decay, nesterov=nesterov)
    def delta(self, i, p, g):
        if self.momentum: b = self.st[i] = g.copy() if i not in self.st else self.momentum * self.st[i] + g; g = g + self.momentum * b if self.nesterov else b
        return self.lr * g
class Adam(Optimizer):
    def __init__(self, params, lr=1e-3, betas=(.9, .999), eps=1e-8, weight_decay=0): super().__init__(params, lr, betas=betas, eps=eps, weight_decay=weight_decay)
    def delta(self, i, p, g): a, b = self.betas; m, v = self.st.get(i, (0, 0)); m = a * m + (1 - a) * g; v = b * v + (1 - b) * g * g; self.st[i] = (m, v); return self.lr * (m / (1 - a ** self.n)) / (np.sqrt(v / (1 - b ** self.n)) + self.eps)
class AdamW(Adam):
    def __init__(self, params, lr=1e-3, betas=(.9, .999), eps=1e-8, weight_decay=.01): super().__init__(params, lr, betas, eps, weight_decay)
    def delta(self, i, p, g): return super().delta(i, p, g) + self.lr * self.weight_decay * p.data
class RMSprop(Optimizer):
    def __init__(self, params, lr=1e-2, alpha=.99, eps=1e-8, weight_decay=0): super().__init__(params, lr, alpha=alpha, eps=eps, weight_decay=weight_decay)
    def delta(self, i, p, g): v = self.st[i] = self.alpha * self.st.get(i, 0) + (1 - self.alpha) * g * g; return self.lr * g / (np.sqrt(v) + self.eps)
class Adagrad(Optimizer):
    def __init__(self, params, lr=1e-2, eps=1e-10): super().__init__(params, lr, eps=eps)
    def delta(self, i, p, g): v = self.st[i] = self.st.get(i, 0) + g * g; return self.lr * g / (np.sqrt(v) + self.eps)
class StepLR:
    def __init__(self, o, step_size, gamma=.1): self.o, self.s, self.g, self.n = o, step_size, gamma, 0
    def step(self):
        self.n += 1
        if self.n % self.s == 0: self.o.param_groups[0]['lr'] *= self.g
class Dataset: pass
class TensorDataset(Dataset):
    def __init__(self, *t): self.tensors = t
    def __len__(self): return len(self.tensors[0])
    def __getitem__(self, i): return tuple(t[i] for t in self.tensors)
class DataLoader:
    def __init__(self, dataset, batch_size=1, shuffle=False, drop_last=False): self.dataset, self.batch_size, self.shuffle, self.drop = dataset, batch_size, shuffle, drop_last; WATCH.loader = (WATCH.line(), shuffle, dataset)
    def __len__(self): n = len(self.dataset); return n // self.batch_size if self.drop else -(-n // self.batch_size)
    def __iter__(self):
        n = len(self.dataset); o = _rng.permutation(n) if self.shuffle else np.arange(n)
        for i in range(0, n, self.batch_size):
            j = o[i:i + self.batch_size]
            if self.drop and len(j) < self.batch_size: return
            if isinstance(self.dataset, TensorDataset): yield [Tensor(t.data[j]) for t in self.dataset.tensors]
            else:
                r = [self.dataset[int(k)] for k in j]; yield [stack([x if isinstance(x, Tensor) else tensor(x) for x in c]) for c in zip(*r)]

# ── what LossCurve sees ──
def _note_back(loss):
    v = loss.data.item() if loss.data.size == 1 else None
    if v is not None:
        W = WATCH; W.losses.append(v); W.backs += 1; W.back_line = W.line()
        if not np.isfinite(v) and W.nan is None: W.nan = len(W.losses)
        if not W.clean: W.acc += 1
        W.clean = False
def _root():
    m = [x for x in WATCH.mods if any(True for _ in x.parameters())]; return m[-1] if m else None
def _note_grads():
    r = _root()
    if r is not None and (len(WATCH.gn) < 400): WATCH.gn.append([(n, math.sqrt(_pyfloat((p.grad.data ** 2).mean())) if p.grad is not None else 0, math.sqrt(_pyfloat((p.data ** 2).mean()))) for n, p in r.named_parameters() if n.split('.')[-1].startswith('weight')])
def _note_fwd(m, a, r, top):
    if isinstance(m, _Loss): return
    if isinstance(r, Tensor): m._out = r.data
    if top:
        if id(m) not in WATCH.ids: WATCH.ids.add(id(m)); WATCH.mods.append(m)
        m._in = a[0].data if a and isinstance(a[0], Tensor) else None
        if not _grad[0] or WATCH.steps and WATCH.evals == 0 and False: 
            if m.training and any(isinstance(x, (Dropout, BatchNorm1d)) for x in m.modules()): WATCH.infer_train = WATCH.infer_train or WATCH.line()
def _reset(line):
    global _rng
    W = WATCH; W.on = True; W.line = line; W.losses, W.gn, W.notes, W.mods, W.opts, W.att, W.fwd = [], [], [], [], [], [], []; W.ids = set(); W.steps = W.backs = W.zeroed = W.evals = W.infer_train = W.acc = 0; W.broad = W.ce_soft = W.nan = W.loader = None; W.clean = True; _grad[0] = True; _rng = np.random.default_rng()

def _install():
    here = sys.modules[__name__]; me = types.ModuleType('torch'); me.__dict__.update({k: v for k, v in globals().items() if not k.startswith('_') and k not in ('math', 'sys', 'types', 'np', 'WATCH')}); me.__version__ = __version__
    me.__dict__.update(float32=np.float32, float64=np.float64, int64=np.int64, int32=np.int32, long=np.int64, bool=np.bool_, float=np.float32, double=np.float64, int=np.int32)
    for n in 'matmul mm bmm dot exp log sqrt abs sin cos tanh sigmoid relu softmax log_softmax sum mean var std norm argmax argmin max min topk sort argsort reshape flatten transpose permute squeeze unsqueeze clamp pow add mul sub masked_fill'.split(): me.__dict__[n] = (lambda n: lambda x, *a, **k: getattr(x, n)(*a, **k))(n)
    mk = lambda n, *names: sys.modules.setdefault(n, types.ModuleType(n)).__dict__.update({k: globals()[k] for k in names}) or sys.modules[n]
    nn = mk('torch.nn', *'Parameter Module Sequential ModuleList Linear Conv2d MaxPool2d AvgPool2d Upsample Flatten Unflatten ReLU Sigmoid Tanh LeakyReLU ELU GELU Identity Softmax LogSoftmax Dropout BatchNorm1d BatchNorm2d LayerNorm Embedding RNN LSTM GRU MultiheadAttention MSELoss L1Loss CrossEntropyLoss NLLLoss BCELoss BCEWithLogitsLoss functional init utils'.split())
    op = mk('torch.optim', *'Optimizer SGD Adam AdamW RMSprop Adagrad'.split()); sch = mk('torch.optim.lr_scheduler', 'StepLR'); op.lr_scheduler = sch; ut = mk('torch.utils'); d = mk('torch.utils.data', *'Dataset TensorDataset DataLoader'.split()); ut.data = d
    me.nn, me.optim = nn, op; me.utils = ut; ps = mk('torch.nn.parameter', 'Parameter'); nn.parameter = ps
    sys.modules.update({'torch': me, 'torch.nn.functional': functional, 'torch.nn.init': init, 'torch.nn.utils': nn.utils})
    def missing(where): 
        def g(n):
            if n.startswith('__'): raise AttributeError(n)
            raise AttributeError(f'{where}.{n} is not in the small torch of this lab. Save the program as a notebook and run it in Colab, where the full PyTorch is.')
        return g
    me.__getattr__ = missing('torch'); nn.__getattr__ = missing('torch.nn'); functional.__getattr__ = missing('torch.nn.functional'); op.__getattr__ = missing('torch.optim')
    here.torch = me; me.__path__ = []; nn.__path__ = []; op.__path__ = []; ut.__path__ = []
