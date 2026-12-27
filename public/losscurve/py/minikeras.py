"""A small Keras on top of the small torch: Sequential and functional models, compile, fit, evaluate, predict, summary."""
import sys, types, math, numpy as np
import minitorch as M
_f = M.functional
class _Sym:
    """A value of the functional API that has no numbers yet"""
    def __init__(self, shape, layer=None, src=()): self.shape = (None, *shape); self._l, self._s = layer, src
ACT = {None: lambda x: x, 'linear': lambda x: x, 'relu': lambda x: x.relu(), 'sigmoid': lambda x: x.sigmoid(), 'tanh': lambda x: x.tanh(), 'softmax': lambda x: x.softmax(-1), 'leaky_relu': lambda x: M.LeakyReLU(.2)(x), 'elu': lambda x: M.ELU()(x), 'gelu': lambda x: M.GELU()(x)}
_n = {}
class Layer(M.Module):
    built = False
    def __init__(self, name=None, input_shape=None): k = type(self).__name__.lower(); k = {'conv2d': 'conv2d', 'maxpooling2d': 'max_pooling2d', 'batchnormalization': 'batch_normalization', 'simplernn': 'simple_rnn', 'globalaveragepooling2d': 'global_average_pooling2d', 'averagepooling2d': 'average_pooling2d', 'upsampling2d': 'up_sampling2d'}.get(k, k); i = _n.get(k, 0); _n[k] = i + 1; self.name = name or (k if not i else f'{k}_{i}'); self.ish = tuple(input_shape) if input_shape else None
    def make(self, s): pass
    def out(self, s): return s
    def __call__(self, x):
        many = isinstance(x, (list, tuple)); s = [q.shape[1:] for q in x] if many else tuple(x.shape[1:])
        if not self.built: self.make(s); self.built = True
        if isinstance(x[0] if many else x, _Sym): return _Sym(self.out(s), self, tuple(x) if many else (x,))
        r = super().__call__(x); self.osh = tuple(r.shape[1:]); return r
    def count_params(self): return int(sum(p.data.size for p in self.parameters()))
    def get_weights(self): return [p.data for p in self.parameters()]
    def set_weights(self, w):
        for p, v in zip(self.parameters(), w): p.data = np.asarray(v, np.float32)
def _glorot(shape, a, b): r = math.sqrt(6 / (a + b)); return M.Parameter(M.Tensor((M._rng.random(shape) * 2 * r - r).astype(np.float32)))
def _zero(*n): return M.Parameter(M.zeros(*n))
def _reg(r, p): return 0 if r is None else r(p)
class Dense(Layer):
    def __init__(self, units, activation=None, use_bias=True, kernel_regularizer=None, kernel_initializer='glorot_uniform', **k): super().__init__(**k); self.u, self.a, self.b, self.reg, self.ini = units, activation, use_bias, kernel_regularizer, kernel_initializer
    def make(self, s): self.weight = _glorot((s[-1], self.u), s[-1], self.u) if 'zero' not in str(self.ini) else _zero(s[-1], self.u); self.bias = _zero(self.u) if self.b else None
    def out(self, s): return (*s[:-1], self.u)
    def forward(self, x): r = x @ self.weight; r = r + self.bias if self.b else r; self.logit = r; return ACT[self.a](r) if not callable(self.a) else self.a(r)
class Conv2D(Layer):
    def __init__(self, filters, kernel_size, strides=1, padding='valid', activation=None, **k): super().__init__(**k); self.f, self.k, self.s, self.p, self.a = filters, M._two(kernel_size), strides, padding, activation
    def make(self, s): c = s[-1]; q = self.k[0] * self.k[1]; self.weight = _glorot((self.f, c, *self.k), c * q, self.f * q); self.bias = _zero(self.f)
    def pad(self): return tuple(v // 2 for v in self.k) if self.p == 'same' else (0, 0)
    def out(self, s): p = self.pad(); t = M._two(self.s); return (*[(s[i] + 2 * p[i] - self.k[i]) // t[i] + 1 for i in (0, 1)], self.f)
    def forward(self, x): return ACT[self.a](M._conv2d(x.permute(0, 3, 1, 2), self.weight, self.bias, self.s, self.pad()).permute(0, 2, 3, 1))
class MaxPooling2D(Layer):
    kind = 'max'
    def __init__(self, pool_size=2, strides=None, **k): super().__init__(**k); self.k, self.s = M._two(pool_size), strides
    def out(self, s): t = M._two(self.s or self.k); return (*[(s[i] - self.k[i]) // t[i] + 1 for i in (0, 1)], s[2])
    def forward(self, x): return M._pool(x.permute(0, 3, 1, 2), self.k, self.s, self.kind).permute(0, 2, 3, 1)
class AveragePooling2D(MaxPooling2D): kind = 'avg'
class UpSampling2D(Layer):
    def __init__(self, size=2, **k): super().__init__(**k); self.n = size
    def out(self, s): return (s[0] * self.n, s[1] * self.n, s[2])
    def forward(self, x): return M.Upsample(self.n)(x.permute(0, 3, 1, 2)).permute(0, 2, 3, 1)
class GlobalAveragePooling2D(Layer):
    def out(self, s): return (s[2],)
    def forward(self, x): return x.mean((1, 2))
class Flatten(Layer):
    def out(self, s): return (int(np.prod(s)),)
    def forward(self, x): return x.flatten(1)
class Reshape(Layer):
    def __init__(self, target_shape, **k): super().__init__(**k); self.t = target_shape
    def out(self, s): return tuple(self.t)
    def forward(self, x): return x.reshape(x.shape[0], *self.t)
class Activation(Layer):
    def __init__(self, a, **k): super().__init__(**k); self.a = a
    def forward(self, x): return ACT[self.a](x)
class Dropout(Layer, M.Dropout):
    def __init__(self, rate, **k): Layer.__init__(self, **k); self.p = rate
    forward = M.Dropout.forward
class BatchNormalization(Layer):
    def make(self, s): self.bn = M.BatchNorm1d(s[-1], eps=1e-3, momentum=.01)
    def forward(self, x): return self.bn(x) if x.data.ndim == 2 else self.bn(x.permute(0, 3, 1, 2)).permute(0, 2, 3, 1)
class Embedding(Layer):
    def __init__(self, input_dim, output_dim, **k): k.pop('input_length', 0); super().__init__(**k); self.i, self.o = input_dim, output_dim
    def make(self, s): self.weight = M.Parameter(M.Tensor((M._rng.random((self.i, self.o)) * .1 - .05).astype(np.float32)))
    def out(self, s): return (*s, self.o)
    def forward(self, x): return self.weight[x.long()]
class _R(Layer):
    c = M.RNN
    def __init__(self, units, return_sequences=False, **k): k.pop('activation', 0); super().__init__(**k); self.u, self.q = units, return_sequences
    def make(self, s): self.r = self.c(s[-1], self.u, batch_first=True)
    def out(self, s): return (s[0], self.u) if self.q else (self.u,)
    def forward(self, x): o, _ = self.r(x); return o if self.q else o[:, -1]
class SimpleRNN(_R): pass
class LSTM(_R): c = M.LSTM
class GRU(_R): c = M.GRU
class Concatenate(Layer):
    def out(self, s): return (*s[0][:-1], sum(q[-1] for q in s))
    def forward(self, x): return M.cat(list(x), -1)
class Add(Layer):
    def out(self, s): return s[0]
    def forward(self, x): return sum(x[1:], x[0])
def Input(shape, name=None): return _Sym(tuple(shape) if isinstance(shape, (tuple, list)) else (shape,))
def _ten(x): a = x.to_numpy() if hasattr(x, 'to_numpy') else np.asarray(x); return M.Tensor(a.astype(np.float32) if a.dtype.kind in 'fbiu' and not a.dtype == np.int64 else a)
class History:
    def __init__(self): self.history = {}; self.epoch = []
class Model(Layer):
    def __init__(self, inputs=None, outputs=None, name=None):
        super().__init__(name=name); self.built = True
        if inputs is None: return
        self.ins = inputs if isinstance(inputs, (list, tuple)) else [inputs]; self.outs = outputs; order, seen = [], set()
        def go(s):
            if id(s) in seen: return
            seen.add(id(s)); [go(q) for q in s._s]; order.append(s)
        go(outputs); self.order = order
        for i, s in enumerate([s for s in order if s._l is not None]): self.__dict__[f'l{i}'] = s._l
    def __call__(self, x, training=None): return M.Module.__call__(self, _ten(x) if not isinstance(x, (M.Tensor, list, tuple)) else x) if not isinstance(x, _Sym) else _Sym(self.outs.shape[1:], self, (x,))
    def forward(self, x):
        xs = x if isinstance(x, (list, tuple)) else [x]; v = {id(s): _ten(t) if not isinstance(t, M.Tensor) else t for s, t in zip(self.ins, xs)}
        for s in self.order:
            if s._l is not None: a = [v[id(q)] for q in s._s]; v[id(s)] = s._l(a if len(a) > 1 else a[0])
        return v[id(self.outs)]
    @property
    def layers(self): return [m for m in self.__dict__.values() if isinstance(m, Layer)]
    def _ready(self): return True
    def summary(self):
        print(f'Model: "{self.name}"'); print(f'{"Layer (type)":<34}{"Output Shape":<22}{"Param #":>9}'); print('=' * 65); n = 0
        for l, s in self._rows(): print(f'{l.name + " (" + type(l).__name__ + ")":<34}{str((None, *s)):<22}{l.count_params():>9,}'); n += l.count_params()
        print('=' * 65); print(f'Total params: {n:,}')
    def _rows(self): return [(s._l, s.shape[1:]) for s in self.order if s._l is not None]
    def compile(self, optimizer='rmsprop', loss=None, metrics=None): self.opt, self.lossn, self.met = optimizer, loss, metrics or []
    def _loss(self, p, y, x=None):
        n = self.lossn; n = n if isinstance(n, str) else getattr(n, '__name__', 'x')
        if n in ('sparse_categorical_crossentropy', 'categorical_crossentropy'):
            l = (p.clamp(1e-7, 1)).log(); r = -l[np.arange(len(y.data)), y.data.astype(int).ravel()].mean() if n[0] == 's' else -(l * y).sum(-1).mean()
        elif n == 'binary_crossentropy': q = p.clamp(1e-7, 1 - 1e-7); r = -(y * q.log() + (1 - y) * (1 - q).log()).mean()
        elif n in ('mse', 'mean_squared_error'): r = ((p - y) ** 2).mean()
        elif n in ('mae', 'mean_absolute_error'): r = (p - y).abs().mean()
        elif callable(self.lossn): r = self.lossn(y, p)
        else: raise ValueError(f'Could not interpret loss: {n}')
        for l in self.layers:
            g = getattr(l, 'reg', None)
            if g is not None: r = r + g(l.weight)
        return r
    def _fix(self, y, p): y = _ten(y); y = M.Tensor(y.data.astype(np.float32)) if self.lossn not in ('sparse_categorical_crossentropy',) else y; return y.reshape(-1, 1) if y.data.ndim == 1 and p.data.ndim == 2 and p.data.shape[1] == 1 else y
    def _acc(self, p, y): return float(((p.data > .5).astype(int).ravel() == y.data.astype(int).ravel()).mean()) if p.data.shape[-1] == 1 else float((p.data.argmax(-1) == (y.data.argmax(-1) if y.data.ndim == p.data.ndim and self.lossn[0] == 'c' else y.data.astype(int).reshape(p.data.shape[:-1]))).mean())
    def fit(self, x, y=None, batch_size=32, epochs=1, verbose='auto', validation_data=None, validation_split=0, shuffle=True, callbacks=()):
        many = isinstance(x, (list, tuple)); x = [_ten(q) for q in x] if many else [_ten(x)]; y = np.asarray(y); N = len(x[0].data)
        if validation_split: c = int(N * (1 - validation_split)); validation_data = ([M.Tensor(q.data[c:]) for q in x] if many else x[0].data[c:], y[c:]); x = [M.Tensor(q.data[:c]) for q in x]; y = y[:c]; N = c
        with M.no_grad(): self([M.Tensor(q.data[:2]) for q in x] if many else M.Tensor(x[0].data[:2]))
        o = self.opt; o = {'adam': ('Adam', .001), 'sgd': ('SGD', .01), 'rmsprop': ('RMSprop', .001), 'adagrad': ('Adagrad', .001)}[o.lower()] if isinstance(o, str) else o
        if isinstance(o, tuple): o = _Opt(*o)
        if getattr(self, '_o', None) is None or self._for is not self.opt: self._o = o.make(list(self.parameters())); self._for = self.opt
        o = self._o; H = History(); H.model = self; acc = any('acc' in str(m) for m in self.met); self.stop_training = False; best = None
        for e in range(epochs):
            self.train(); ix = M._rng.permutation(N) if shuffle else np.arange(N); tl = ta = 0
            for i in range(0, N, batch_size):
                j = ix[i:i + batch_size]; b = [M.Tensor(q.data[j]) for q in x]; p = self(b if many else b[0]); t = self._fix(y[j], p); l = self._loss(p, t); o.zero_grad(); l.backward(); o.step(); tl += l.data.item() * len(j); ta += self._acc(p, t) * len(j) if acc else 0
            r = {'loss': tl / N, **({'accuracy': ta / N} if acc else {})}
            if validation_data is not None: v = self.evaluate(*validation_data, verbose=0); v = v if isinstance(v, list) else [v]; r.update(zip(['val_loss', 'val_accuracy'], v))
            for k, q in r.items(): H.history.setdefault(k, []).append(q)
            H.epoch.append(e)
            if verbose not in (0, 'silent'): print(f'Epoch {e + 1}/{epochs} - ' + ' - '.join(f'{k}: {q:.4f}' for k, q in r.items()))
            for c in callbacks: c.on_epoch_end(e, r, self)
            if self.stop_training: break
        for c in callbacks: getattr(c, 'on_end', lambda m: 0)(self)
        self.eval(); return H
    def _run(self, x, n=256):
        many = isinstance(x, (list, tuple)); x = [_ten(q) for q in x] if many else [_ten(x)]; w = self.training; self.train(False); o = []
        with M.no_grad():
            for i in range(0, len(x[0].data), n): b = [M.Tensor(q.data[i:i + n]) for q in x]; o.append(self(b if many else b[0]).data)
        self.train(w); M.WATCH.evals += 1; return M.Tensor(np.concatenate(o))
    def predict(self, x, verbose=0, batch_size=256): return self._run(x, batch_size).data
    def evaluate(self, x, y, verbose=0, batch_size=256):
        p = self._run(x); t = self._fix(np.asarray(y), p)
        with M.no_grad(): l = self._loss(p, t).data.item()
        return [l, self._acc(p, t)] if any('acc' in str(m) for m in self.met) else l
    def get_layer(self, name=None, index=None): return self.layers[index] if index is not None else next(l for l in self.layers if l.name == name)
    def save(self, f): import pickle; pickle.dump([p.data for p in self.parameters()], open(f, 'wb'))
class Sequential(Model):
    def __init__(self, layers=(), name=None): Model.__init__(self, name=name); self.L = 0; self.sh = None; [self.add(l) for l in layers]
    def add(self, l):
        if isinstance(l, _Sym): self.sh = l.shape[1:]; return
        if self.sh is None and l.ish: self.sh = l.ish
        self.__dict__[f'l{self.L}'] = l; self.L += 1
        if self.sh is not None:
            if not l.built: l.make(self.sh); l.built = True
            self.sh = l.out(self.sh); l.osh = self.sh
    @property
    def layers(self): return [self.__dict__[f'l{i}'] for i in range(self.L)]
    def forward(self, x):
        for l in self.layers: x = l(x)
        return x
    def _rows(self):
        if any(not l.built for l in self.layers): raise ValueError('This model has not yet been built. Give the first layer an input_shape, or start with keras.Input.')
        return [(l, l.osh) for l in self.layers]
class _Opt:
    def __init__(self, n, learning_rate, **k): self.n, self.learning_rate, self.k = n, learning_rate, k
    def make(self, ps): return getattr(M, self.n)(ps, self.learning_rate, **self.k)
class EarlyStopping:
    def __init__(self, monitor='val_loss', patience=0, restore_best_weights=False): self.m, self.p, self.r = monitor, patience, restore_best_weights; self.b = None; self.w = 0
    def on_epoch_end(self, e, r, model):
        v = r[self.m] * (-1 if 'acc' in self.m else 1)
        if self.b is None or v < self.b: self.b = v; self.w = 0; self.s = [p.data.copy() for p in model.parameters()]
        else:
            self.w += 1
            if self.w >= self.p: model.stop_training = True
    def on_end(self, model):
        if self.r and self.b is not None:
            for p, q in zip(model.parameters(), self.s): p.data = q
def to_categorical(y, num_classes=None): y = np.asarray(y, int); return np.eye(num_classes or y.max() + 1, dtype=np.float32)[y]
def _install():
    if 'keras' in sys.modules: _n.clear(); return
    def mod(n, **k): m = types.ModuleType(n); m.__dict__.update(k); m.__path__ = []; sys.modules[n] = m; return m
    L = {k: globals()[k] for k in 'Dense Conv2D MaxPooling2D AveragePooling2D UpSampling2D GlobalAveragePooling2D Flatten Reshape Activation Dropout BatchNormalization Embedding SimpleRNN LSTM GRU Concatenate Add Input Layer'.split()}
    layers = mod('keras.layers', **L); models = mod('keras.models', Sequential=Sequential, Model=Model)
    opt = mod('keras.optimizers', Adam=lambda learning_rate=.001: _Opt('Adam', learning_rate), SGD=lambda learning_rate=.01, momentum=0, nesterov=False: _Opt('SGD', learning_rate, momentum=momentum, nesterov=nesterov), RMSprop=lambda learning_rate=.001: _Opt('RMSprop', learning_rate), Adagrad=lambda learning_rate=.001: _Opt('Adagrad', learning_rate))
    reg = mod('keras.regularizers', l2=lambda v=.01: lambda p: (p * p).sum() * v, l1=lambda v=.01: lambda p: p.abs().sum() * v); cb = mod('keras.callbacks', EarlyStopping=EarlyStopping); ut = mod('keras.utils', to_categorical=to_categorical, set_random_seed=M.manual_seed)
    k = mod('keras', layers=layers, models=models, optimizers=opt, regularizers=reg, callbacks=cb, utils=ut, Sequential=Sequential, Model=Model, Input=Input, __version__='LossCurve small keras')
    tf = mod('tensorflow', keras=k, random=types.SimpleNamespace(set_seed=M.manual_seed), __version__='LossCurve small tensorflow')
    for n in ('', '.layers', '.models', '.optimizers', '.regularizers', '.callbacks', '.utils'): sys.modules['tensorflow.keras' + n] = sys.modules['keras' + n]
    for m, n in ((layers, 'keras.layers'), (k, 'keras'), (tf, 'tensorflow')):
        def g(x, n=n):
            if x.startswith('__'): raise AttributeError(x)
            raise AttributeError(f'{n}.{x} is not in the small Keras of this lab. Save the program as a notebook and run it in Colab.')
        m.__getattr__ = g
