"""What LossCurve says after a run: the data, the model, every wrong guess with its reason, and whether the score is honest."""
import sys, math, time, warnings
import numpy as np
from watch import rows, num, kind, show

def pct(x): return f'{x * 100:.0f} %' if x in (0, 1) or abs(x * 100 - round(x * 100)) < .05 else f'{x * 100:.1f} %'
def s(n, w): return f'{n} {w}' if n == 1 else f'{n} {w[:-1] + "ies" if w.endswith("y") else w + "s"}'
def nice(v):
    if isinstance(v, (float, np.floating)): return str(num(v, 3))
    return str(v.item() if isinstance(v, np.generic) else v)
def wilson(p, n, z=1.96): d = 1 + z * z / n; m = (p + z * z / 2 / n) / d; r = z * math.sqrt(p * (1 - p) / n + z * z / 4 / n / n) / d; return max(0, m - r), min(1, m + r)
def is_df(X): return hasattr(X, 'iloc') and hasattr(X, 'columns')
def width(X): return X.shape[1] if getattr(X, 'ndim', 1) > 1 else 1
def nrows(X): return X.shape[0] if hasattr(X, 'shape') else len(X)
def take(X, i): return X.iloc[i] if hasattr(X, 'iloc') else X[i] if hasattr(X, 'shape') else [X[k] for k in i]
def is_text(X):
    try: return not is_df(X) and getattr(X, 'ndim', 1) == 1 and len(X) > 0 and isinstance((X.iloc[0] if hasattr(X, 'iloc') else X[0]), str)
    except Exception: return False
def inner(est):
    """(steps before, last step) also for a grid search and a pipeline"""
    if hasattr(est, 'best_estimator_'): est = est.best_estimator_
    if type(est).__name__ == 'Pipeline': return [t for _, t in est.steps[:-1] if t not in (None, 'passthrough')], est.steps[-1][1]
    return [], est
def cname(e): return type(e).__name__
def join(a, b):
    if is_df(a) or hasattr(a, 'iloc'): import pandas as pd; return pd.concat([a, b], ignore_index=True)
    if hasattr(a, 'tocsr'): import scipy.sparse as sp; return sp.vstack([a, b]).tocsr()
    if isinstance(a, list): return list(a) + list(b)
    return np.concatenate([np.asarray(a), np.asarray(b)])

class Study: pass
def base(R, X, upto=None):
    """Follows an array back through the transformers that made it: (raw rows, [transformers])"""
    ch = []
    for _ in range(6):
        for e in reversed(R.ev):
            if e['k'] in ('transform', 'fit') and e.get('out') is X and e['X'] is not X and nrows(e['X']) == nrows(X): ch.insert(0, e['est']); X = e['X']; break
        else: break
    return X, ch
def names_of(R, X, depth=0):
    if is_df(X): return [str(c) for c in X.columns]
    w = width(X)
    if hasattr(X, 'name') and w == 1 and X.name is not None: return [str(X.name)]
    for e in reversed(R.ev):
        if depth > 6: break
        if e['k'] in ('transform', 'fit') and e.get('out') is X and e['X'] is not X:
            if hasattr(e['est'], 'vocabulary_') or w != width(e['X']):
                try: return [str(x) for x in e['est'].get_feature_names_out()]
                except Exception: break
            return names_of(R, e['X'], depth + 1)
        if e['k'] == 'split':
            for i, o in enumerate(e['out']):
                if o is X: return names_of(R, e['parts'][i // 2], depth + 1)
    for v in list(R.ns.values()):
        f = getattr(v, 'feature_names', None) if type(v).__name__ == 'Bunch' else None
        if f is not None and len(f) == w: return [str(x) for x in f]
    if hasattr(X, 'shape') and w < 40 and not hasattr(X, 'tocsr'):
        try:
            a = np.asarray(X).reshape(nrows(X), -1); a = a[:: max(1, len(a) // 25)]; out = []
            for v in R.ns.values():
                if not is_df(v) or v.shape[1] < w: continue
                for j in range(w):
                    c = next((c for c in v.columns if c not in out and np.isin(a[:, j], v[c].to_numpy()).all()), None)
                    if c is None: break
                    out.append(c)
                if len(out) == w: return [str(c) for c in out]
                out = []
        except Exception: pass
    return [f'feature {i + 1}' for i in range(w)] if w > 1 else ['x']
def find(R):
    from sklearn.base import is_classifier, is_regressor
    fits = [e for e in R.ev if e['k'] == 'fit']; sup = [e for e in fits if (is_classifier(e['est']) or is_regressor(e['est'])) and e['y'] is not None]
    if not sup: return None
    def evals(est, frm):
        out = []
        for e in R.ev:
            if e['n'] < frm or e.get('est') is not est: continue
            if e['k'] == 'score' and e['y'] is not None: out.append((e['X'], e['y'], e))
            elif e['k'] in ('predict', 'predict_proba'):
                y = None; o = e['out'][:, 1] if e['k'] == 'predict_proba' and getattr(e['out'], 'ndim', 1) == 2 and e['out'].shape[1] == 2 else e['out']
                for m in R.ev:
                    if m['k'] != 'metric' or m['a'] is None or m['b'] is None: continue
                    for p, q, sw in ((m['b'], m['a'], False), (m['a'], m['b'], True)):
                        try:
                            if len(p) == len(o) and (p is o or np.array_equal(np.asarray(p), np.asarray(o))) and not np.array_equal(np.asarray(q), np.asarray(o)): y = q; m['swap'] = sw; m['of'] = e; break
                        except Exception: pass
                    if y is not None: break
                if y is None and nrows(e['X']) > 1:
                    for sp in R.ev:
                        if sp['k'] == 'split' and len(sp['out']) >= 4 and nrows(sp['out'][1]) == nrows(e['X']): y = sp['out'][-1]
                if y is not None: out.append((e['X'], y, e))
        return out
    best = None
    for f in reversed(sup):
        later = [g['n'] for g in sup if g['est'] is f['est'] and g['n'] > f['n']]
        if later: continue
        tr = set(rows(f['X']))
        for X, y, e in reversed(evals(f['est'], f['n'])):
            r = rows(X); share = np.mean([q in tr for q in r]) if r else 0; q = (share < .5, nrows(X) > 1)
            if best is None or q > best[0]: best = (q, f, X, y, e, share)
        if best and best[0][0]: break
    S = Study(); S.fits, S.sup = fits, sup
    if best: _, f, S.Xte, S.yte, S.ev, S.share = best
    else: f = sup[-1]; S.Xte = S.yte = S.ev = None; S.share = None
    S.fit = f; S.est = f['est']; S.Xtr, S.ytr = f['X'], f['y']; S.clf = is_classifier(S.est); S.own = S.share is not None and S.share > .5 and (S.Xte is S.Xtr or nrows(S.Xte) == nrows(S.Xtr) or not any(e['k'] == 'split' for e in R.ev) and S.share > .95)
    if S.Xte is None or S.own:  # only seen on its own training rows, or never scored
        for sp in R.ev:
            if sp['k'] == 'split' and len(sp['out']) >= 4 and nrows(sp['out'][0]) == nrows(S.Xtr) and width(sp['out'][1]) == width(S.Xtr) and rows(sp['out'][0])[:3] == rows(S.Xtr)[:3]: S.Xte, S.yte, S.notest = sp['out'][1], sp['out'][-1], True
    S.names = names_of(R, S.Xtr); S.raw_tr, S.chain = base(R, S.Xtr); S.raw_te, ch2 = base(R, S.Xte) if S.Xte is not None else (None, S.chain)
    if [id(c) for c in ch2] != [id(c) for c in S.chain] and S.Xte is not None and [cname(c) for c in ch2] != [cname(c) for c in S.chain]: S.raw_tr, S.raw_te, S.chain = S.Xtr, S.Xte, []
    if S.Xte is None: S.raw_te = None
    S.text = is_text(S.raw_tr); S.rn = S.names if width(S.raw_tr) == len(S.names) and not S.text else names_of(R, S.raw_tr)
    y = np.asarray(S.ytr).ravel(); S.cls = None
    if S.clf:
        S.cls = list(np.unique(np.concatenate([y, np.asarray(S.yte).ravel()]) if S.yte is not None and np.asarray(S.yte).dtype.kind == y.dtype.kind else y)); S.cn = [nice(c) for c in S.cls]
        if y.dtype.kind in 'iu':
            for v in R.ns.values():
                t = getattr(v, 'target_names', None) if type(v).__name__ == 'Bunch' else None
                if t is not None and len(t) == len(S.cls): S.cn = [str(x) for x in t]
    S.pre, S.last = inner(S.est); return S
def F(S, raw):
    for t in S.chain: raw = t.transform(raw)
    return S.est.predict(raw)
def P(S, raw):
    if not hasattr(S.est, 'predict_proba'): return None
    for t in S.chain: raw = t.transform(raw)
    try: return S.est.predict_proba(raw)
    except Exception: return None
def fresh(S, *before):
    from sklearn.base import clone; from sklearn.pipeline import make_pipeline
    return make_pipeline(*[clone(t) for t in S.chain], *before, clone(S.est)) if S.chain or before else clone(S.est)
def score(S, est, X, y): return float(est.score(X, y))
def rep(X, i, n):
    if hasattr(X, 'iloc'): return X.iloc[[i] * n].reset_index(drop=True).copy()
    return np.repeat(np.asarray(X)[[i]], n, 0).copy()
def setc(X, j, v):
    if is_df(X): c = X.columns[j]; X[c] = np.asarray(v).astype(X[c].dtype) if X[c].dtype.kind in 'iu' and np.allclose(np.asarray(v, float), np.round(np.asarray(v, float))) else np.asarray(v)
    else:
        if X.dtype.kind in 'iu' and np.asarray(v).dtype.kind == 'f': X = X.astype(float)
        X[:, j] = v
    return X
def col(X, j): return (X.iloc[:, j].to_numpy() if is_df(X) else np.asarray(X).reshape(nrows(X), -1)[:, j])
def numeric(X):
    if is_df(X): return [j for j in range(X.shape[1]) if X.dtypes.iloc[j].kind in 'biuf']
    if hasattr(X, 'tocsr'): return []
    a = np.asarray(X); return list(range(width(X))) if a.dtype.kind in 'biuf' and a.ndim == 2 else []
def image(S): w = width(S.raw_tr) if not S.text else 0; return int(w ** .5) if w in (64, 256, 784) and not is_df(S.raw_tr) else 0

# ── the report ──
def report(R):
    import watch
    out = {'data': tables(R), 'checks': [], 'model': None, 'net': None}; S = None; t0 = time.perf_counter()
    if any(e['k'] in ('fit', 'cv', 'metric') for e in R.ev):
        S = R.study = find(R)
        if S:
            out['model'] = model(R, S); out['checks'] = doctor(R, S, out['model'])
        else:
            c = cluster(R)
            if c: out['model'], out['checks'] = c
    if R.net: n = net(R); out['net'] = n; out['checks'] += n.pop('checks') if n else []
    if not S: out['checks'] += general(R)
    out['lookt'] = time.perf_counter() - t0; return out
def tables(R):
    o = []
    for n, v in list(R.ns.items()):
        if n[0] == '_' or len(o) > 5: continue
        if is_df(v) and v.shape[1]:
            c = []
            for k in v.columns[:14]:
                x = v[k]; m = int(x.isna().sum()); d = {'n': str(k), 't': 'number' if x.dtype.kind in 'iuf' else 'yes/no' if x.dtype.kind == 'b' else 'date' if x.dtype.kind == 'M' else 'text', 'miss': m, 'u': int(x.nunique())}
                if x.dtype.kind in 'iuf' and len(x) - m: q = x.dropna().to_numpy(float); h, _ = np.histogram(q, 14); d.update(min=num(q.min(), 3), max=num(q.max(), 3), mean=num(q.mean(), 3), sd=num(q.std(), 3), h=h.tolist())
                elif x.dtype.kind == 'M' and len(x) - m: d['top'] = [[f'{str(x.min())[:10]} to {str(x.max())[:10]}', len(x) - m]]
                elif len(x) - m: d['top'] = [[str(a), int(b)] for a, b in x.value_counts().head(4).items()]
                c.append(d)
            o.append({'name': n, 'n': int(v.shape[0]), 'w': int(v.shape[1]), 'cols': c, 'head': [[nice(x) for x in r] for r in v.iloc[:8, :14].to_numpy().tolist()], 'dup': int(v.duplicated().sum()) if v.shape[0] < 20000 and v.shape[1] < 60 else 0})
    return o
def cm(S, p): return [[int(np.sum((np.asarray(S.yte).ravel() == a) & (p == b))) for b in S.cls] for a in S.cls]
def model(R, S):
    M = {'name': cname(S.last), 'steps': [cname(x) for x in S.chain + S.pre], 'clf': S.clf, 'ntr': nrows(S.Xtr), 'names': S.rn[:60], 'w': width(S.raw_tr) if not S.text else 0, 'text': S.text, 'line': S.fit['line'], 'img': image(S), 'nfit': len(S.sup)}
    M['tr'] = num(score(S, S.est, S.Xtr, S.ytr), 4)
    if S.clf: M['cls'] = S.cn[:30]; y = np.asarray(S.ytr).ravel(); M['ctr'] = [int((y == c).sum()) for c in S.cls][:30]
    if S.Xte is not None:
        M['nte'] = nrows(S.Xte); y = np.asarray(S.yte).ravel(); p = S.p = np.asarray(F(S, S.raw_te)).ravel(); M['te'] = num(score(S, S.est, S.Xte, y), 4); M['own'] = bool(S.own and not hasattr(S, 'notest')); M['quiet'] = hasattr(S, 'notest')
        if S.clf:
            M['cm'] = cm(S, p) if len(S.cls) <= 12 else None; v, c = np.unique(np.asarray(S.ytr).ravel(), return_counts=True); S.major = v[c.argmax()]; M['base'] = num(float((y == S.major).mean()), 4); M['major'] = S.cn[S.cls.index(S.major)]; M['ci'] = [num(q, 3) for q in wilson(float((p == y).mean()), len(y))]
            M['rec'] = [None if not (y == k).sum() else num(float((p[y == k] == k).mean()), 3) for k in S.cls][:30]; bad = np.flatnonzero(p != y)
        else:
            e = p - y; M['mae'] = num(float(np.abs(e).mean()), 4); M['rmse'] = num(float(np.sqrt((e ** 2).mean())), 4); M['basemae'] = num(float(np.abs(y - np.asarray(S.ytr).mean()).mean()), 4); bad = np.argsort(-np.abs(e))[:20]; M['pa'] = [[num(a, 4), num(b, 4)] for a, b in list(zip(y, p))[:300]]
        pr = P(S, S.raw_te) if S.clf else None; W = []; raw = S.raw_te; k = numeric(raw)
        for i in bad[:40]:
            i = int(i); d = {'i': i, 'y': S.cn[S.cls.index(y[i])] if S.clf else num(y[i], 3), 'p': S.cn[S.cls.index(p[i])] if S.clf and p[i] in S.cls else num(p[i], 3) if not S.clf else nice(p[i])}
            if pr is not None: d['sure'] = num(float(pr[i].max()), 3)
            if S.text: d['text'] = str(take(raw, [i])[0] if not hasattr(raw, 'iloc') else raw.iloc[i])[:300]
            elif M['img']: d['px'] = [int(round(float(v) * 15 / (float(np.asarray(S.raw_tr).max()) or 1))) for v in np.asarray(raw)[i]]
            elif not hasattr(raw, 'tocsr'): d['v'] = [nice(col(raw, j)[i]) for j in range(min(width(raw), 12))]
            W.append(d)
        M['wrong'] = W; M['nwrong'] = int(len(bad)) if S.clf else None
    M.update(parts(S)); 
    if not S.text and not M['img'] and numeric(S.raw_tr) and S.Xte is not None: M['imp'] = importance(S)
    return M
def parts(S):
    e = S.last; o = {}; nm = names_in(S)
    if hasattr(e, 'tree_'): o['tree'] = tree(S, e, nm)
    if hasattr(e, 'coef_') and not hasattr(e.coef_, 'tocsr'):
        c = np.atleast_2d(np.asarray(e.coef_)); c = c if c.shape[1] == len(nm) else c.T
        if c.shape[1] == len(nm) and c.shape[0] < 12:
            k = np.argsort(-np.abs(c).max(0))[:24]; o['coef'] = {'n': [nm[i] for i in k], 'c': [[num(v, 4) for v in r[k]] for r in c], 'b': [num(v, 4) for v in np.atleast_1d(getattr(e, 'intercept_', 0)).ravel()[:12]], 'more': int(len(nm) - len(k))}
            if S.text or hasattr(S.Xtr, 'tocsr') or any(hasattr(q, 'vocabulary_') for q in S.pre): o['words'] = words(S, c, nm)
    if hasattr(e, 'feature_log_prob_') and len(nm) == e.feature_log_prob_.shape[1]: f = e.feature_log_prob_; d = f - (np.log((np.exp(f).sum(0, keepdims=True) - np.exp(f)) / (len(f) - 1) + 1e-12)); o['words'] = words(S, d, nm, True)
    if hasattr(e, 'feature_importances_') and len(nm) == len(e.feature_importances_): k = np.argsort(-e.feature_importances_)[:16]; o['fi'] = [[nm[i], num(float(e.feature_importances_[i]), 3)] for i in k]
    if hasattr(e, 'loss_curve_'): o['loss'] = [num(v, 5) for v in e.loss_curve_[:: max(1, len(e.loss_curve_) // 200)]]
    if cname(e) == 'GaussianNB': o['gnb'] = {'n': nm[:12], 'mu': [[num(v, 3) for v in r[:12]] for r in e.theta_], 'sd': [[num(math.sqrt(v), 3) for v in r[:12]] for r in e.var_]}
    if hasattr(e, 'n_support_'): o['sv'] = int(sum(e.n_support_))
    if hasattr(S.est, 'best_params_'): o['best'] = {k: nice(v) for k, v in S.est.best_params_.items()}; r = S.est.cv_results_; o['grid'] = [[', '.join(f'{k}={nice(v)}' for k, v in p.items()), num(a, 4), num(b, 4)] for p, a, b in sorted(zip(r['params'], r['mean_test_score'], r['std_test_score']), key=lambda q: -q[1])[:12]]
    return o
def words(S, c, nm, nb=False):
    o = []
    for r in range(len(c)):
        k = np.argsort(-c[r])[:10]; o.append([(S.cn[r] if len(c) > 1 else S.cn[-1]) if S.clf else 'higher', [[nm[i], num(c[r][i], 2)] for i in k if c[r][i] > 0]])
        if len(c) == 1: k = np.argsort(c[r])[:10]; o.append([S.cn[0] if S.clf else 'lower', [[nm[i], num(-c[r][i], 2)] for i in k if c[r][i] < 0]])
    return o[:8]
def names_in(S):
    """Names of what reaches the last step"""
    nm = S.names
    for t in S.pre:
        try: nm = [str(x).split('__')[-1] for x in (t.get_feature_names_out(nm) if hasattr(t, 'n_features_in_') and t.n_features_in_ == len(nm) and not hasattr(t, 'feature_names_in_') else t.get_feature_names_out())]
        except Exception: pass
    w = getattr(S.last, 'n_features_in_', None); return nm if w is None or w == len(nm) else [f'part {i + 1}' for i in range(w)]
def tree(S, e, nm):
    t = e.tree_; N = []; q = [(0, 0)]; new = {}
    while q and len(N) < 63:
        i, d = q.pop(0); new[i] = len(N); leaf = t.children_left[i] == -1; v = t.value[i][0]
        N.append({'id': int(i), 'd': d, 'n': int(t.n_node_samples[i]), 'g': num(t.impurity[i], 3), 'y': S.cn[S.cls.index(e.classes_[v.argmax()])] if S.clf and e.classes_[v.argmax()] in S.cls else num(v[0], 3) if not S.clf else nice(e.classes_[v.argmax()]), 'k': int(v.argmax()) if S.clf else 0, 'c': [int(round(x * t.n_node_samples[i])) for x in v][:12] if S.clf else None, 'f': None if leaf else nm[t.feature[i]], 't': None if leaf else num(t.threshold[i], 3), 'l': int(t.children_left[i]), 'r': int(t.children_right[i])})
        if not leaf and d < 5: q += [(t.children_left[i], d + 1), (t.children_right[i], d + 1)]
    return {'N': N, 'all': int(t.node_count), 'depth': int(t.max_depth), 'map': {str(k): v for k, v in new.items()}}
def importance(S):
    """How much worse does it get when one column of the test rows is shuffled?"""
    raw = S.raw_te; k = numeric(raw)[:30]; y = np.asarray(S.yte).ravel(); g = np.random.default_rng(0); t0 = time.perf_counter(); o = []; f = (lambda p: float((p == y).mean())) if S.clf else (lambda p: -float(np.abs(p - y).mean())); b = f(S.p)
    for j in k:
        d = []
        for _ in range(4): X = raw.copy(); v = col(X, j).copy(); g.shuffle(v); X = setc(X, j, v); d.append(b - f(np.asarray(F(S, X)).ravel()))
        o.append([S.rn[j], num(float(np.mean(d)), 4), int(j)])
        if time.perf_counter() - t0 > 2: break
    return sorted(o, key=lambda q: -q[1])

# ── is the score honest? ──
def doctor(R, S, M):
    C = []; add = lambda id, lv, title, say, ln=0, fix=None, **k: C.append({'id': id, 'lv': lv, 't': title, 's': say, 'line': ln, 'fix': fix, **k})
    src = R.src; te = S.Xte is not None and not S.own; tr_rows = rows(S.raw_tr); q = 'accuracy' if S.clf else 'R²'; y = np.asarray(S.yte).ravel() if S.Xte is not None else None; ytr = np.asarray(S.ytr).ravel(); fast = S.fit['t'] < .25
    cv = [e for e in R.ev if e['k'] == 'cv']; grid = hasattr(S.est, 'best_estimator_')
    if S.own and not cv: add('own', 'red', 'Scored with the rows it learned from', f'The {q} of {pct(M["tr"]) if S.clf else M["tr"]} was measured on rows that the model has already seen. It says how well the model remembers, not how well it guesses.' + (f' On the test rows it is {pct(M["te"]) if S.clf else M["te"]}.' if M.get('quiet') else ''), S.ev['line'], 'Keep some rows back with train_test_split and score with those.')
    elif S.Xte is None or (M.get('quiet') and S.ev is None):
        told = len(S.sup) > 5 or any(e['k'] in ('predict', 'predict_proba') and nrows(e['X']) > 1 and np.mean([q in set(rows(S.Xtr)) for q in rows(e['X'])] or [1]) < .5 for e in R.ev)
        if not cv and not told: add('none', 'amber', 'Nobody has checked this model yet', 'The model was fitted, but no score with new rows was calculated. ' + (f'With the test rows the lab gets {pct(M["te"]) if S.clf else M["te"]}.' if 'te' in M else ''), S.fit['line'], 'Use model.score(X_test, y_test).')
    L = None
    if te and fast and S.fit['t'] * 20 < 3 and nrows(S.raw_tr) + nrows(S.raw_te) < 6000:
        try: L = ask_luck(R, 20); M['luck'] = L
        except Exception: L = None
    # rows that are in both parts
    if te and tr_rows:
        a = set(tr_rows); b = rows(S.raw_te); n = sum(r in a for r in b); few = width(S.raw_tr) <= 4 if not S.text else False
        if n and n / len(b) > (.3 if few else .02): add('twice', 'red' if n / len(b) > .1 else 'amber', f'{s(n, "test row")} {"is" if n == 1 else "are"} also in the training data', f'{pct(n / len(b))} of the test rows have a twin with the same values among the training rows. The model can remember them. Often a table contains rows twice, or rows were copied before the split.', S.fit['line'], 'Remove rows that are there twice (drop_duplicates) before the split.')
    # something was learned from all rows before the split
    sp = [e for e in R.ev if e['k'] == 'split']; seenids = set(); test_h = set(rows(S.raw_te)) if te else set()
    for f in S.fits:
        e = f['est']
        if f is S.fit or not hasattr(e, 'transform') or hasattr(e, 'predict') or id(e) in seenids or cname(e) in ('LabelEncoder', 'LabelBinarizer', 'OneHotEncoder', 'OrdinalEncoder', 'PolynomialFeatures', 'FunctionTransformer', 'ColumnTransformer'): continue
        h = rows(f['X']); hit = bool(sp and sp[-1]['n'] > f['n'] and any(rows(p)[:4] == rows(f['out'] if f['out'] is not None else _outof(R, e, f['X']))[:4] and nrows(p) == nrows(f['X']) for p in sp[-1]['parts'] if nrows(p)))
        again = test_h and h and len(set(h) & test_h) >= .9 * len(set(h)) and [g for g in S.fits if g['est'] is e and g is not f]
        if again: seenids.add(id(e)); add('refit', 'red', f'{cname(e)} was fitted a second time, with the test rows', 'fit_transform on the test rows learns a new scale from them. Training and test rows then no longer mean the same, and in real use there may be only one new row.', f['line'], f'Use only transform for the test rows.'); continue
        if hit:
            seenids.add(id(e)); sel = f['y'] is not None and ('Select' in cname(e) or cname(e) in ('RFE', 'RFECV', 'TargetEncoder', 'PLSRegression', 'LinearDiscriminantAnalysis'))
            add('leak', 'red' if sel else 'amber', f'{cname(e)} has seen the test rows', (f'It chose its columns by looking at the right answers of all rows, also of the test rows. With many columns this alone can turn pure chance into a very good score.' if sel else f'It was fitted on all rows and the split came afterwards. The test rows have helped to set the scale. Here the effect is usually small, but it is the same mistake that ruins other projects.'), f['line'], 'Split first. Or put everything into one Pipeline, then it can\'t happen.')
    # the right answer hidden in the columns
    if te and not S.text and not M['img']:
        k = numeric(S.raw_tr); base0 = M.get('base', 0)
        if S.clf and len(k) > 1 and M['te'] >= .97 and base0 < .93:
            from sklearn.tree import DecisionTreeClassifier
            for j in k[:40]:
                a, b = col(S.raw_tr, j).astype(float).reshape(-1, 1), col(S.raw_te, j).astype(float).reshape(-1, 1)
                if np.isnan(a).any() or np.isnan(b).any(): continue
                v = DecisionTreeClassifier(max_depth=max(1, math.ceil(math.log2(len(S.cls)))), random_state=0).fit(a, ytr).score(b, y)
                if v >= .985: add('spy', 'red', f'The column "{S.rn[j]}" alone gives {pct(v)}', 'One column knows nearly every answer. Is it known before the answer is known? A discharge date, a refund or a teacher\'s remark is written down afterwards, and it won\'t be there when you need the guess.', S.fit['line'], f'Find out where "{S.rn[j]}" comes from. If in doubt, leave it out and compare.'); break
        for j in k[:40]:
            v = col(S.raw_tr, j).astype(float)
            if len(v) > 20 and len(np.unique(v)) == len(v) and np.allclose(v, np.round(v)) and (v.max() - v.min()) < 1.8 * len(v) * (1 + nrows(S.raw_te) / len(v)) and any(w in S.rn[j].lower() for w in ('id', 'no', 'num', 'roll', 'index', 'serial', 'unnamed', 'row')): add('id', 'amber', f'"{S.rn[j]}" looks like a row number', 'Every row has a different whole number here. A number that only counts the rows can\'t explain the answer, but a tree happily learns it.', S.fit['line'], f'Leave "{S.rn[j]}" out.'); break
    if te and S.clf:
        acc = M['te']; b = M['base']; rare = [i for i, r in enumerate(M['rec']) if r is not None and r < .5 and (y == S.cls[i]).sum() >= 3]
        low = any(r is not None and r < .5 for r in M['rec'])
        if acc <= b + .015 and b >= .5 and low: add('base', 'red', f'No better than always saying "{M["major"]}"', f'{pct(b)} of the test rows are "{M["major"]}". Whoever says "{M["major"]}" every time gets {pct(b)}. The model gets {pct(acc)}.', S.ev['line'], 'Look at the recall of each class, not only at the accuracy. Try class_weight="balanced" or more rows of the rare class.')
        elif rare and acc > .7: i = rare[0]; add('rare', 'red' if M['rec'][i] < .35 else 'amber', f'It misses {pct(1 - M["rec"][i])} of "{M["cls"][i]}"', f'The accuracy of {pct(acc)} hides this: of {int((y == S.cls[i]).sum())} rows with "{M["cls"][i]}" the model finds only {M["cm"][i][i] if M["cm"] else pct(M["rec"][i])}. The class is rare, so it hardly counts in the accuracy.', S.ev['line'], 'Use recall or F1 for this class. Try class_weight="balanced".')
        miss = [c for c in S.cls if (ytr == c).sum() == 0]
        if miss: add('gone', 'red', f'"{S.cn[S.cls.index(miss[0])]}" never appeared in training', 'The model can\'t say an answer that it has never seen. This happens when the rows are sorted and the split doesn\'t shuffle.', S.fit['line'], 'Use shuffle=True (the default) and stratify=y in train_test_split.')
    if te:
        gap = M['tr'] - (float(np.mean(L['v'])) if L and len(L['v']) > 8 and not hasattr(S.raw_tr, 'tocsr') else M['te']); gap = min(gap, M['tr'] - M['te'])
        if gap > (.1 if S.clf else .15) and M['tr'] > .8: add('over', 'amber', 'It has learned the training rows by heart', f'{pct(M["tr"]) if S.clf else M["tr"]} on the training rows, but {pct(M["te"]) if S.clf else M["te"]} on new rows. This is overfitting.', S.fit['line'], _simpler(S.last))
        elif S.clf and M['tr'] < M['base'] + .1 and M['te'] < .8 and len(S.cls) < 12 and any(r is not None and r < .5 for r in M['rec']): add('under', 'amber', 'It hardly learns anything', f'Even on its own training rows it gets only {pct(M["tr"])}. The model is too simple, or the columns don\'t contain the answer.', S.fit['line'], 'Try other columns or a model that can bend more.')
        if not S.clf and M['te'] < 0: add('neg', 'red', 'Worse than always saying the average', f'R² is {M["te"]}. A model that always says the average of the training rows gets 0.', S.ev['line'], 'Look at the largest errors. Often one row far away has turned the whole line.')
    # columns with very different sizes
    k = numeric(S.raw_tr) if not S.text else []; near = cname(S.last) in ('KNeighborsClassifier', 'KNeighborsRegressor', 'SVC', 'SVR', 'MLPClassifier', 'MLPRegressor', 'RadiusNeighborsClassifier'); scaled = any('Scal' in cname(t) or cname(t) in ('Normalizer', 'PCA') and getattr(t, 'whiten', 0) or 'Column' in cname(t) for t in S.chain + S.pre)
    if near and len(k) > 1 and not scaled and not M['img']:
        sd = np.array([np.nanstd(col(S.raw_tr, j).astype(float)) for j in k]); sd = np.where(sd == 0, np.nan, sd)
        if np.nanmax(sd) / np.nanmin(sd) > 8:
            a, b = k[int(np.nanargmax(sd))], k[int(np.nanargmin(sd))]; more = ''
            if te and fast and len(k) == width(S.raw_tr):
                try:
                    from sklearn.preprocessing import StandardScaler
                    with warnings.catch_warnings(): warnings.simplefilter('ignore'); v = score(S, fresh(S, StandardScaler()).fit(S.raw_tr, S.ytr), S.raw_te, y)
                    more = f' The lab has tried it: with a scaler the score on the test rows is {pct(v) if S.clf else num(v, 3)} instead of {pct(M["te"]) if S.clf else M["te"]}.'
                except Exception: pass
            add('scale', 'amber', f'"{S.rn[a]}" drowns "{S.rn[b]}"', f'{cname(S.last)} works with distances. "{S.rn[a]}" varies by about {num(np.nanmax(sd), 2)}, "{S.rn[b]}" by {num(np.nanmin(sd), 2)}. In a distance only the large one counts.' + more, S.fit['line'], 'Put a StandardScaler before the model: make_pipeline(StandardScaler(), model).')
    # the same test rows used to choose
    if te:
        ids = {}; h = tuple(sorted(rows(S.raw_te))[:5])
        for e in R.ev:
            if e['k'] in ('score', 'predict') and e.get('X') is not None and nrows(e['X']) == nrows(S.Xte) and (e['X'] is S.Xte or tuple(sorted(rows(e['X']))[:5]) == h): ids[id(e['est'])] = 1
        if 5 <= len(ids) <= 25 and not cv and not grid: add('tuned', 'amber', f'{len(ids)} models were compared on the same test rows', f'The best of {len(ids)} tries is partly luck. When the test rows choose the winner, they are no longer new for it.', S.ev['line'], 'Choose with cross_val_score or GridSearchCV on the training rows. Use the test rows once, at the very end.')
    for e in R.ev:
        if e['k'] != 'metric' or 'of' not in e: continue
        if e.get('swap') and e['name'] in ('precision_score', 'recall_score', 'confusion_matrix', 'classification_report', 'precision_recall_fscore_support', 'r2_score'): add('swap', 'red' if e['name'] != 'f1_score' else 'amber', 'The two arguments are the wrong way round', f'{e["name"]} wants the right answers first and the guesses second. Here it is the other way, so ' + ('the value is wrong.' if e['name'] == 'r2_score' else 'precision and recall are exchanged.'), e['line'], f'{e["name"]}(y_test, y_pred)'); break
        if e['name'] in ('roc_auc_score', 'roc_curve') and e['of']['k'] == 'predict' and S.clf: add('hard', 'amber', 'AUC from finished answers', 'The AUC needs to know how sure the model is. With 0 and 1 from predict the curve has only one corner, and the value is too low.', e['line'], 'Use model.predict_proba(X_test)[:, 1].'); break
    if te and not S.clf and not S.text and numeric(S.raw_tr) and M['w'] < 30:
        out = [j for j in numeric(S.raw_tr) if (col(S.raw_te, j) > np.nanmax(col(S.raw_tr, j))).mean() + (col(S.raw_te, j) < np.nanmin(col(S.raw_tr, j))).mean() > .25]
        if out: add('range', 'amber', f'Test rows lie outside the training range of "{S.rn[out[0]]}"', 'The model has never seen such values. A line goes on straight, a tree stops at its last value. Both are guesses into the dark.', S.fit['line'], 'If the rows are sorted, shuffle them. For time series this is normal: say how far ahead you guess.')
    if te and S.clf:
        lo, hi = M['ci']
        if hi - lo > .12: add('small', 'blue', f'With {M["nte"]} test rows, {pct(M["te"])} means {pct(round(lo, 2))} to {pct(round(hi, 2))}', f'So few rows can\'t say it more exactly. One row more or less changes the score by {pct(1 / M["nte"])}.', S.ev['line'], 'Use cross-validation, it tests with every row once.')
    for ln, c, m in R.warn:
        if c == 'ConvergenceWarning': add('conv', 'amber', 'The training stopped before it was finished', 'The model has reached its maximum number of rounds and was still changing.', ln or S.fit['line'], 'Scale the columns, or raise max_iter.')
        elif c == 'UndefinedMetricWarning': add('undef', 'amber', 'One class was never guessed', 'Precision divides by the number of guesses for a class. Here it is 0, so sklearn writes 0.', ln, 'Look at the confusion matrix.')
    if L and 1:
        if L and len(L['v']) > 8:
            v = np.sort(L['v']); t = M['te']; lo, hi = v[1], v[-2]
            if hi - lo > .08 and not any(c['id'] in ('leak', 'spy', 'twice') and c['lv'] == 'red' for c in C): add('luck', 'blue', f'Another split gives {pct(lo) if S.clf else num(lo, 2)} to {pct(hi) if S.clf else num(hi, 2)}', f'The lab has split your rows {len(v)} times in other ways and trained again. Your {pct(t) if S.clf else t} is one of these values' + (', and one of the best.' if t >= hi else ', and one of the worst.' if t <= lo else '.'), S.fit['line'], 'Give the average of several splits: cross_val_score(model, X, y, cv=5).')
    if not C or all(c['lv'] == 'blue' for c in C):
        if te or cv: C.insert(0, {'id': 'fine', 'lv': 'ok', 't': 'No mistake found', 's': 'The lab looked for test rows in the training data, for steps fitted before the split, for a column that knows the answer, for a rare class that is missed, for overfitting and for columns with very different sizes.', 'line': 0, 'fix': None})
    o = {'red': 0, 'amber': 1, 'ok': 2, 'blue': 3}; return sorted(C, key=lambda c: o[c['lv']])
def _outof(R, e, X): return next((v['out'] for v in R.ev if v['k'] == 'transform' and v['est'] is e and v['X'] is X), X)
def _simpler(e): return {'DecisionTreeClassifier': 'Limit the tree: max_depth=3 or min_samples_leaf=5.', 'DecisionTreeRegressor': 'Limit the tree: max_depth=3 or min_samples_leaf=5.', 'KNeighborsClassifier': 'Ask more neighbours: a larger n_neighbors.', 'KNeighborsRegressor': 'Ask more neighbours: a larger n_neighbors.', 'RandomForestClassifier': 'More rows help most. min_samples_leaf=3 makes the trees less exact.', 'LinearRegression': 'Use fewer columns, or Ridge instead of LinearRegression.', 'SVC': 'Use a smaller C or a smaller gamma.', 'LogisticRegression': 'Use a smaller C.'}.get(cname(e), 'Use a simpler model, more rows or fewer columns.')
def general(R):
    C = []
    for f in [e for e in R.ev if e['k'] == 'cv']:
        v = np.asarray(f['out']['test_score'] if isinstance(f['out'], dict) else f['out'], float) if f['name'] != 'cross_val_predict' else None
        if v is not None and len(v): C.append({'id': 'cv', 'lv': 'ok', 't': f'Cross-validation: {num(v.mean(), 3)} ± {num(v.std(), 3)}', 's': f'{len(v)} rounds, and every row was tested once. The rounds lie between {num(v.min(), 3)} and {num(v.max(), 3)}.', 'line': f['line'], 'fix': None})
    return C[:3]

# ── groups ──
def cluster(R):
    f = next((e for e in reversed(R.ev) if e['k'] == 'fit' and (hasattr(e['est'], 'labels_') or cname(e['est']) == 'GaussianMixture')), None)
    if f is None:
        f = next((e for e in reversed(R.ev) if e['k'] == 'fit' and hasattr(e['est'], 'explained_variance_ratio_')), None)
        if f is None: return None
        v = f['est'].explained_variance_ratio_; return {'name': cname(f['est']), 'pca': [num(x, 4) for x in v[:20]], 'line': f['line'], 'kind': 'pca'}, []
    e = f['est']; X, ch = base(R, f['X']); A = np.asarray(f['X'], float) if not hasattr(f['X'], 'tocsr') else f['X'].toarray(); lab = np.asarray(e.labels_ if hasattr(e, 'labels_') else e.predict(f['X'])); g = [int(x) for x in np.unique(lab)]; nm = names_of(R, f['X']); C = []
    M = {'kind': 'cluster', 'name': cname(e), 'line': f['line'], 'n': len(A), 'names': nm[:30], 'sizes': [[x, int((lab == x).sum())] for x in g], 'w': A.shape[1]}
    if A.shape[1] > 2: from sklearn.decomposition import PCA; p = PCA(2).fit(A); Z = p.transform(A); M['proj'] = [num(v, 3) for v in p.explained_variance_ratio_]
    else: Z = A if A.shape[1] == 2 else np.c_[A, np.zeros(len(A))]; p = None
    i = np.linspace(0, len(A) - 1, min(len(A), 500)).astype(int); M['pts'] = [[num(Z[k, 0], 4), num(Z[k, 1], 4), int(lab[k])] for k in i]
    if hasattr(e, 'cluster_centers_') or hasattr(e, 'means_'): c = e.cluster_centers_ if hasattr(e, 'cluster_centers_') else e.means_; z = p.transform(c) if p else c if c.shape[1] == 2 else np.c_[c, np.zeros(len(c))]; M['cen'] = [[num(a, 4), num(b, 4)] for a, b in z]; M['mean'] = [[num(v, 3) for v in r[:12]] for r in c]
    r = [x for x in g if x >= 0]
    if 1 < len(r) < len(A):
        from sklearn.metrics import silhouette_score, silhouette_samples; k = lab >= 0; M['sil'] = num(float(silhouette_score(A[k], lab[k])), 3); ss = silhouette_samples(A[k], lab[k]); M['neg'] = int((ss < 0).sum())
    sd = A.std(0); sd = np.where(sd == 0, np.nan, sd)
    if A.shape[1] > 1 and np.nanmax(sd) / np.nanmin(sd) > 8 and not hasattr(f['X'], 'tocsr'): a, b = int(np.nanargmax(sd)), int(np.nanargmin(sd)); C.append({'id': 'scale', 'lv': 'red', 't': f'The groups follow only "{nm[a]}"', 's': f'{cname(e)} works with distances. "{nm[a]}" varies by about {num(np.nanmax(sd), 2)}, "{nm[b]}" only by {num(np.nanmin(sd), 2)}, so it hardly counts.', 'line': f['line'], 'fix': 'Fit it on StandardScaler().fit_transform(X).'})
    for m in R.ev:
        if m['k'] == 'metric' and m['name'] in ('accuracy_score', 'confusion_matrix', 'classification_report') and m['b'] is not None and len(m['b']) == len(lab) and any(len(set(zip(np.asarray(q).tolist(), lab.tolist()))) == len(g) == len(set(np.asarray(q).tolist())) for q in (m['a'], m['b'])): C.append({'id': 'names', 'lv': 'red', 't': 'Group numbers are no answers', 's': f'{cname(e)} numbers its groups in any order. Group 0 is not class 0, so {m["name"]} compares names that have nothing to do with each other.', 'line': m['line'], 'fix': 'Use adjusted_rand_score(y, labels), or look which class is most common in each group.'}); break
    if 'sil' in M and M['sil'] < .25: C.append({'id': 'weak', 'lv': 'amber', 't': f'The groups are hardly separated (silhouette {M["sil"]})', 's': f'k-means and its relatives always find groups, even in rows without any. {s(M["neg"], "row")} would fit better into another group.', 'line': f['line'], 'fix': 'Try other numbers of groups and compare the silhouette.'})
    if cname(e) == 'DBSCAN' and (lab == -1).mean() > .3: C.append({'id': 'noise', 'lv': 'amber', 't': f'{pct(float((lab == -1).mean()))} of the rows count as noise', 's': 'eps is so small that many rows have no neighbours.', 'line': f['line'], 'fix': 'Raise eps, or scale the columns first.'})
    if not C: C.append({'id': 'fine', 'lv': 'ok', 't': 'No mistake found', 's': 'The columns have similar sizes and the groups are separated.' if 'sil' in M else 'The columns have similar sizes.', 'line': 0, 'fix': None})
    R.clu = (e, f, A); return M, C

# ── neural networks ──
def net(R):
    W = R.net.WATCH; m = R.net._root(); N = R.net
    if m is None and not W.losses: return None
    o = {'n': len(W.losses), 'opt': [W.opts[-1][0], W.opts[-1][1]] if W.opts else None}; L = W.losses; k = max(1, len(L) // 300); o['loss'] = [[i, num(float(np.mean(L[i:i + k])), 5)] for i in range(0, len(L), k)]; C = []; add = lambda id, lv, t, say, ln=0, fix=None: C.append({'id': id, 'lv': lv, 't': t, 's': say, 'line': ln, 'fix': fix})
    if m is not None:
        Y = []
        for n, x in m.named_modules():
            if any(True for _ in x.children()) or not hasattr(x, '_out'): continue
            a = x._out; d = {'n': n or 'net', 't': cname(x), 'out': list(a.shape), 'par': int(sum(p.data.size for p in x.parameters())), 'mu': num(float(a.mean()), 3) if a.size else 0, 'sd': num(float(a.std()), 3) if a.size else 0}
            if cname(x) == 'ReLU' and len(a) >= 16: d['dead'] = num(float((a.reshape(len(a), -1) <= 0).all(0).mean()), 3); d['zero'] = num(float((a <= 0).mean()), 3)
            if cname(x) in ('Sigmoid', 'Tanh'): d['sat'] = num(float((np.abs(a - (.5 if cname(x) == 'Sigmoid' else 0)) > (.49 if cname(x) == 'Sigmoid' else .98)).mean()), 3)
            try: d['h'] = [int(v) for v in np.histogram(a[np.isfinite(a)][:20000].astype(float), 16)[0]] if a.size else []
            except ValueError: d['h'] = []
            Y.append(d)
        o['layers'] = Y[:24]; o['par'] = int(sum(p.data.size for p in m.parameters())); G = W.gn
        if G: last = G[-min(5, len(G)):]; o['grad'] = [[n, num(float(np.mean([g[i][1] for g in last if i < len(g)])), 8), num(float(G[0][i][1]), 8) if i < len(G[0]) else 0, num(last[-1][i][2], 5)] for i, (n, _, _) in enumerate(last[-1])][:20]
        o['pics'] = pics(m); o['att'] = [[num(float(v), 3) for v in r[:16]] for r in W.att[-1].reshape(-1, *W.att[-1].shape[-2:])[0][:16]] if W.att else None
        ps = {id(p) for p in m.parameters()}
        if W.opts and not ps & set().union(*[q[2] for q in W.opts]): add('other', 'red', 'The optimizer has the parameters of another network', 'The gradients are calculated, but the optimizer changes other numbers. This happens when the network is created again after the optimizer.', W.opts[-1][3], 'Create the optimizer after the network: optim.Adam(net.parameters()).')
        drop = any(isinstance(x, (N.Dropout, N.BatchNorm1d)) for x in m.modules())
        if drop and m.training and L and not W.evals: add('eval', 'red', 'Dropout or BatchNorm is still in training mode', 'The network was never switched to eval(). With dropout it still throws away numbers while it guesses, so the same input gives different answers.', W.back_line, 'Call net.eval() before you test, and net.train() before you go on training.')
        wz = [n for n, p in m.named_parameters() if n.endswith('weight') and p.data.ndim > 1 and p.data.shape[0] > 1 and np.allclose(p.data, p.data[:1]) ]
        if wz: add('same', 'red', f'All neurons of "{wz[0]}" are the same', 'They started with the same weights, got the same gradients and stay the same for ever. The layer works like a single neuron.', 0, 'Start with random weights, for example nn.init.xavier_uniform_.')
    if W.ce_soft: soft = W.ce_soft > 0; add('soft', 'red', 'Softmax is applied twice' if soft else 'Sigmoid is applied twice', ('CrossEntropyLoss does the softmax itself. A softmax at the end of the network makes the gradients tiny, and the loss gets stuck.' if soft else 'BCEWithLogitsLoss does the sigmoid itself.') + ' It still learns a little, so nobody notices.', abs(W.ce_soft), 'Remove the softmax from the network.' if soft else 'Remove the sigmoid, or use BCELoss.')
    if W.broad: a, b = W.broad[1], W.broad[2]; add('broad', 'red', f'The loss compares every guess with every answer', f'The guesses have the shape {a}, the answers {b}. Python stretches both to a table and compares all with all. The network then learns the average.', W.broad[0], 'Give both the same shape: y.unsqueeze(1) or out.squeeze(1).')
    if W.backs > 3 and W.steps and W.acc >= .8 * (W.backs - 1): add('zero', 'red', 'The gradients are never set to 0', f'backward() adds to the old gradients. After {W.backs} steps the network walks by the sum of all earlier steps.', W.back_line, 'Call optimizer.zero_grad() before every loss.backward().')
    if W.backs > 3 and not W.steps: 
        if 'keras' not in R.src and '.step(' not in R.src and 'no_grad' not in R.src and '.data' not in R.src: add('step', 'red', 'The weights are never changed', 'The gradients are calculated, but nothing uses them.', W.back_line, 'Call optimizer.step() after loss.backward().')
    if W.nan: add('nan', 'red', f'The loss became {L[W.nan - 1]} in step {W.nan}', 'The steps were so large that the numbers left the range of the computer.', W.back_line, 'Use a learning rate that is 10 times smaller, and scale the inputs.')
    elif len(L) >= 10 and not C and len(W.opts) < 2:
        a, b = np.mean(L[:max(1, len(L) // 20)]), np.mean(L[-max(1, len(L) // 20):]); lr = W.opts[-1][1] if W.opts else None
        if b > a * 1.5 and b > .05: add('up', 'red', 'The loss goes up', f'From {num(a, 3)} to {num(b, 3)}. The steps jump over the valley.', W.back_line, f'Try a smaller learning rate{f" than {lr}" if lr else ""}.')
        elif b > a * .97 and a > .02: add('flat', 'amber', 'The loss hardly falls', f'From {num(a, 3)} to {num(b, 3)} in {len(L)} steps. The learning rate may be much too small or too large, or the inputs don\'t contain the answer.', W.back_line, f'Try learning rates 10 times larger and smaller{f" than {lr}" if lr else ""}.')
    if m is not None and o.get('grad') and len(o['grad']) >= 3 and L:
        g = [v[1] for v in o['grad']]
        if g[0] < 1e-3 * max(g[-1], 1e-12) or (len(g) > 4 and g[0] < 1e-2 * g[-1]): add('vanish', 'amber', 'The gradient dies on its way back', f'The last layer gets {num(g[-1], 6)}, the first only {num(g[0], 9)}. The first layers hardly learn.', W.back_line, 'Use ReLU instead of sigmoid or tanh, BatchNorm, or fewer layers.')
        dead = [y for y in o['layers'] if y.get('dead', 0) > .75]
        if dead: add('dead', 'amber', f'{pct(dead[0]["dead"])} of the ReLU neurons of layer {dead[0]["n"]} are dead', 'They give 0 for every input of the last batch, so they get no gradient any more. Usually one large step pushed them there.', 0, 'Use a smaller learning rate or LeakyReLU.')
        x = getattr(m, '_in', None)
        if x is not None and x.dtype.kind == 'f' and x.size and np.abs(x).mean() > 20: add('big', 'amber', f'The inputs are large (about {num(float(np.abs(x).mean()), 1)})', 'Networks learn best with inputs around 0 to 1.', 0, 'Subtract the mean and divide by the standard deviation.')
    if W.loader and not W.loader[1] and L and not C:
        d = W.loader[2]; y = getattr(d, 'tensors', [None])[-1]
        if y is not None and y.data.dtype.kind == 'i' and y.data.ndim == 1 and len(y.data) > 20 and (np.diff(y.data) != 0).sum() < 2 * len(np.unique(y.data)): add('order', 'amber', 'The rows are sorted and not shuffled', 'Every batch contains only one class. The network runs after each class in turn and forgets the others.', W.loader[0], 'DataLoader(..., shuffle=True)')
    if not C and L: add('fine', 'ok', 'No mistake found', 'The lab looked at the loss, the gradients of each layer, dead neurons, shapes in the loss, zero_grad, eval and the learning rate.')
    o['checks'] = C; return o
def pics(m):
    o = []
    for n, x in m.named_modules():
        if cname(x) == 'Conv2d': w = x.weight.data; o.append({'t': f'Filters of {n or "the layer"}', 'k': 'filter', 'p': [_im(w[i].mean(0)) for i in range(min(16, len(w)))]}); 
        if cname(x) == 'Conv2d' and hasattr(x, '_out') and x._out.ndim == 4: a = x._out[0]; o.append({'t': f'What {n or "the layer"} sees in one picture', 'k': 'map', 'p': [_im(a[i]) for i in range(min(16, len(a)))]})
        if cname(x) == 'Linear' and x.in_features in (64, 784) and not o: q = int(x.in_features ** .5); w = x.weight.data; o.append({'t': f'What the neurons of {n or "the layer"} look for', 'k': 'filter', 'p': [_im(w[i].reshape(q, q)) for i in range(min(16, len(w)))]})
        if len(o) > 3: break
    return o
def _im(a): m = float(np.abs(a).max()) or 1; return [[int(round(float(v) / m * 99)) for v in r] for r in a]

# ── questions of the page ──
def ask_why(R, i):
    S = R.study; raw = S.raw_te; y = np.asarray(S.yte).ravel()[i]; p = S.p[i]; one = take(raw, [i]); pr = P(S, one); o = {'i': i}; X = one
    if pr is not None: k = np.argsort(-pr[0])[:4]; o['pr'] = [[S.cn[S.cls.index(S.est.classes_[j])] if S.est.classes_[j] in S.cls else nice(S.est.classes_[j]), num(float(pr[0][j]), 3)] for j in k]
    for t in S.chain + S.pre: X = t.transform(X)
    e = S.last; nm = names_in(S); x = (X.toarray() if hasattr(X, 'tocsr') else np.asarray(X))[0]; ch = S.chain + S.pre; short = lambda v: num(float(v), 3); pn = S.cn[S.cls.index(p)] if S.clf and p in S.cls else short(p) if not S.clf else nice(p); yn = S.cn[S.cls.index(y)] if S.clf else short(y); o['p'], o['y'] = pn, yn; o['ok'] = bool(p == y) if S.clf else False
    def val(j):
        if len(S.rn) == len(nm) and not S.text and width(raw) == len(nm): return nice(col(raw, j)[i])
        return nice(x[j])
    alt = y if p != y else None
    if S.clf and alt is None and pr is not None and pr.shape[1] > 1: alt = S.est.classes_[np.argsort(-pr[0])[1]]
    o['alt'] = S.cn[S.cls.index(alt)] if S.clf and alt in S.cls else None
    if hasattr(e, 'coef_') and not hasattr(e.coef_, 'tocsr') and np.atleast_2d(e.coef_).shape[1] == len(x) and cname(e) not in ('SVC',):
        c = np.atleast_2d(e.coef_)
        if S.clf: L = list(e.classes_); d = c[0] * (1 if p == L[1] else -1) if len(c) == 1 else c[L.index(p)] - (c[L.index(alt)] if alt in L else 0)
        else: d = c[0]
        A = S.Xtr; 
        for t in S.pre: A = t.transform(A)
        mu = np.zeros(len(x)) if hasattr(A, 'tocsr') or S.text else np.asarray(A, float).mean(0); q = d * (x - mu); o['kind'] = 'words' if hasattr(A, 'tocsr') else 'add'; o['say'] = f'Every column pushes the guess up or down. These are the pushes towards "{pn}"' + (f' and away from "{o["alt"]}".' if o['alt'] else '.') if S.clf else 'Starting from the average row, every column adds or takes away something.'; _items(o, q, nm, val, x)
    elif hasattr(e, 'feature_log_prob_') and alt in list(e.classes_): L = list(e.classes_); q = x * (e.feature_log_prob_[L.index(p)] - e.feature_log_prob_[L.index(alt)]); o['kind'] = 'words'; o['say'] = f'Naive Bayes adds one number for each word. These speak for "{pn}" (right) and for "{o["alt"]}" (left).'; o['prior'] = short(e.class_log_prior_[L.index(p)] - e.class_log_prior_[L.index(alt)]); _items(o, q, nm, val, x)
    elif cname(e) == 'GaussianNB' and alt in list(e.classes_): L = list(e.classes_); g = lambda c: -.5 * np.log(2 * np.pi * e.var_[c]) - (x - e.theta_[c]) ** 2 / (2 * e.var_[c]); q = g(L.index(p)) - g(L.index(alt)); o['kind'] = 'add'; o['say'] = f'For each column the model asks where such a value is more common: with "{pn}" (right) or with "{o["alt"]}" (left).'; _items(o, q, nm, val, x)
    elif hasattr(e, 'kneighbors'):
        d, j = e.kneighbors(X); T = S.raw_tr; yt = np.asarray(S.ytr).ravel(); o['kind'] = 'near'; o['near'] = [{'d': short(a), 'y': S.cn[S.cls.index(yt[b])] if S.clf else short(yt[b]), 'v': [nice(col(T, c)[b]) for c in range(min(width(T), 12))] if not S.text and not image(S) else None, 'px': [int(round(float(v) * 15 / (float(np.asarray(T).max()) or 1))) for v in np.asarray(T)[b]] if image(S) else None, 'text': str(take(T, [b])[0] if not hasattr(T, 'iloc') else T.iloc[b])[:160] if S.text else None} for a, b in zip(d[0], j[0])][:12]
        c = sum(1 for q in o['near'] if q['y'] == pn); o['say'] = f'The {len(j[0])} nearest training rows decide. {c} of them say "{pn}".' if S.clf else f'The guess is the average of the {len(j[0])} nearest training rows.'
    elif hasattr(e, 'tree_'):
        t = e.tree_; n = 0; o['kind'] = 'path'; o['path'] = []; o['ids'] = [0]
        while t.children_left[n] != -1:
            f, th = t.feature[n], t.threshold[n]; yes = np.float32(x[f]) <= th; o['path'].append([nm[f], short(x[f]), short(th), bool(yes)]); n = t.children_left[n] if yes else t.children_right[n]; o['ids'].append(int(n))
        v = t.value[n][0]; o['leaf'] = [[S.cn[S.cls.index(e.classes_[k])] if e.classes_[k] in S.cls else nice(e.classes_[k]), int(round(a * t.n_node_samples[n]))] for k, a in enumerate(v) if a > 0] if S.clf else [['average', short(v[0])]]; o['say'] = f'The row went through {s(len(o["path"]), "question")} and ended in a leaf with {s(int(t.n_node_samples[n]), "training row")}.'
    else:
        k = numeric(raw); o['kind'] = 'add'; o['say'] = f'{cname(e)} can\'t be read directly. So the lab replaced one column after the other with its average and watched how much the guess moved.'; q = np.zeros(width(raw)); X = rep(raw, i, len(k))
        for a, j in enumerate(k):
            m = np.nanmean(col(S.raw_tr, j).astype(float))
            if is_df(X): X[X.columns[j]] = X[X.columns[j]].astype(float); X.iloc[a, j] = m
            else: X = X.astype(float); X[a, j] = m
        if S.clf and pr is not None: b = P(S, X)[:, list(S.est.classes_).index(p)]; q[k] = pr[0].max() - b
        elif S.clf: q[k] = np.asarray(F(S, X)) != p
        else: q[k] = p - np.asarray(F(S, X)).ravel()
        _items(o, q, S.rn, lambda j: nice(col(raw, j)[i]), None)
    if not S.text and not image(S) and numeric(raw): o['flip'] = flips(S, i, p)
    return o
def _items(o, q, nm, val, x):
    k = [int(j) for j in np.argsort(-np.abs(q))[:14] if abs(q[j]) > 1e-9]; o['items'] = [[nm[j], val(j), num(float(q[j]), 4)] for j in k]; r = float(np.sum(q)) - sum(v[2] for v in o['items']); o['rest'] = num(r, 3) if abs(r) > 1e-3 else None
def flips(S, i, p):
    """The smallest change of one column that changes the guess"""
    raw = S.raw_te; o = []
    if not S.clf: return None
    for j in numeric(raw)[:30]:
        v = col(S.raw_tr, j).astype(float); lo, hi = np.nanmin(v), np.nanmax(v); sd = np.nanstd(v) or 1; g = np.linspace(lo, hi, 60) if len(np.unique(v)) > 12 else np.unique(v[~np.isnan(v)]); a = float(col(raw, j)[i]); X = setc(rep(raw, i, len(g)), j, g); r = np.asarray(F(S, X)); c = np.flatnonzero(r != p)
        if len(c): b = c[np.argmin(np.abs(g[c] - a))]; o.append([S.rn[j], num(a, 3), num(g[b], 3), S.cn[S.cls.index(r[b])] if r[b] in S.cls else nice(r[b]), abs(g[b] - a) / sd])
    return [q[:4] for q in sorted(o, key=lambda q: q[4])[:4]]
def ask_try(R, i, vals):
    S = R.study; X = rep(S.raw_te, i, 1)
    for j, v in vals.items(): X = setc(X, int(j), [float(v)])
    p = np.asarray(F(S, X)).ravel()[0]; pr = P(S, X) if S.clf else None; return {'p': S.cn[S.cls.index(p)] if S.clf and p in S.cls else num(p, 4), 'pr': [[S.cn[S.cls.index(c)] if c in S.cls else nice(c), num(float(v), 3)] for c, v in zip(S.est.classes_, pr[0])][:12] if pr is not None else None}
def ask_row(R, i):
    S = R.study; return {'cols': [[int(j), S.rn[j], num(float(col(S.raw_te, j)[i]), 4), num(float(np.nanmin(col(S.raw_tr, j).astype(float))), 4), num(float(np.nanmax(col(S.raw_tr, j).astype(float))), 4), bool(np.allclose(col(S.raw_tr, j).astype(float) % 1, 0))] for j in numeric(S.raw_te)[:14]]}
def ask_map(R, i=None, j=None, row=None, w=64, h=48):
    S = R.study; k = numeric(S.raw_tr); T = S.raw_tr; E = S.raw_te if S.raw_te is not None else T; yt, ye = np.asarray(S.ytr).ravel(), np.asarray(S.yte).ravel() if S.yte is not None else np.asarray(S.ytr).ravel()
    if not k: return {'err': 'There are no number columns to draw.'}
    if i is None:
        im = importance(S) if S.Xte is not None and len(k) > 2 else [[0, 0, q] for q in k]; i = im[0][2]; j = im[1][2] if len(im) > 1 else None
    a = col(T, i).astype(float); pad = lambda v: (np.nanmin(v) - .06 * (np.ptp(v) or 1), np.nanmax(v) + .06 * (np.ptp(v) or 1)); x0, x1 = pad(np.r_[a, col(E, i).astype(float)]); o = {'i': int(i), 'j': None if j is None else int(j), 'x0': num(x0), 'x1': num(x1), 'xn': S.rn[i], 'cols': [[int(q), S.rn[q]] for q in k[:30]], 'fixed': len(k) > (1 if j is None else 2)}
    src = E if row is not None else None; mid = lambda n: rep(E, row, n) if row is not None else _middle(T, n)
    pe = S.p if S.Xte is not None else np.asarray(F(S, T)).ravel(); sub = lambda n, m: np.linspace(0, n - 1, min(n, m)).astype(int)
    if j is None or not S.clf and len(k) == 1:
        g = np.linspace(x0, x1, 160); r = np.asarray(F(S, setc(mid(160), i, g))).ravel(); o['kind'] = 'curve'; o['z'] = [num(float(v), 4) if not S.clf else S.cls.index(v) for v in r]; f = (lambda v: S.cls.index(v)) if S.clf else (lambda v: num(v, 4)); o['pts'] = [[num(a[q]), f(yt[q]), 0] for q in sub(len(a), 300)] + ([[num(col(E, i)[q]), f(ye[q]), 1] for q in sub(nrows(E), 200)] if S.Xte is not None else [])
        if S.clf: o['cls'] = S.cn
        return o
    b = col(T, j).astype(float); y0, y1 = pad(np.r_[b, col(E, j).astype(float)]); gx, gy = np.meshgrid(np.linspace(x0, x1, w), np.linspace(y0, y1, h)); X = setc(setc(mid(w * h), i, gx.ravel()), j, gy.ravel()); r = np.asarray(F(S, X)).ravel(); o.update(kind='map', y0=num(y0), y1=num(y1), yn=S.rn[j], w=w, h=h)
    if S.clf: ix = {c: n for n, c in enumerate(S.cls)}; o['z'] = [ix.get(v, 0) for v in r]; o['cls'] = S.cn; lab = lambda v: ix.get(v, 0)
    else: o['z'] = [num(float(v), 4) for v in r]; lab = lambda v: num(v, 4)
    o['pts'] = [[num(a[q]), num(b[q]), lab(yt[q]), 0, 0, -1] for q in sub(len(a), 350)] + ([[num(col(E, i)[q]), num(col(E, j)[q]), lab(ye[q]), 1, int(S.clf and pe[q] != ye[q]), int(q)] for q in sub(nrows(E), 250)] if S.Xte is not None else []); return o
def _middle(T, n):
    if is_df(T): import pandas as pd; return pd.DataFrame({c: [T[c].median() if T[c].dtype.kind in 'iuf' else T[c].mode().iloc[0]] * n for c in T.columns})
    return np.repeat(np.nanmedian(np.asarray(T, float), 0)[None], n, 0)
def ask_luck(R, n=30):
    from sklearn.model_selection import train_test_split as f; f = getattr(f, '__wrapped__', f); S = R.study; X, y = join(S.raw_tr, S.raw_te), np.concatenate([np.asarray(S.ytr).ravel(), np.asarray(S.yte).ravel()]); v = []; t0 = time.perf_counter(); q = nrows(S.raw_te) / nrows(X)
    with warnings.catch_warnings():
        warnings.simplefilter('ignore')
        for i in range(n):
            a, b, c, d = f(X, y, test_size=q, random_state=100 + i); v.append(num(score(S, fresh(S).fit(a, c), b, d), 4))
            if time.perf_counter() - t0 > 6: break
    return {'v': v, 'you': num(score(S, S.est, S.Xte, S.yte), 4)}
KNOB = {'KNeighborsClassifier': ('n_neighbors', [1, 3, 5, 7, 11, 15, 21, 31, 45]), 'KNeighborsRegressor': ('n_neighbors', [1, 3, 5, 7, 11, 15, 21, 31]), 'DecisionTreeClassifier': ('max_depth', [1, 2, 3, 4, 5, 6, 8, 10, 14, None]), 'DecisionTreeRegressor': ('max_depth', [1, 2, 3, 4, 5, 6, 8, 10, 14, None]), 'RandomForestClassifier': ('n_estimators', [1, 2, 5, 10, 25, 60, 120]), 'RandomForestRegressor': ('n_estimators', [1, 2, 5, 10, 25, 60]), 'SVC': ('C', [.01, .1, .3, 1, 3, 10, 100]), 'LogisticRegression': ('C', [.001, .01, .1, 1, 10, 100, 1000]), 'LinearSVC': ('C', [.001, .01, .1, 1, 10, 100]), 'Ridge': ('alpha', [.001, .01, .1, 1, 10, 100, 1000]), 'Lasso': ('alpha', [.001, .01, .1, 1, 10, 100]), 'GradientBoostingClassifier': ('n_estimators', [5, 15, 40, 80, 150]), 'AdaBoostClassifier': ('n_estimators', [1, 3, 10, 25, 50, 100]), 'MultinomialNB': ('alpha', [.001, .01, .1, .5, 1, 3, 10]), 'GaussianNB': ('var_smoothing', [1e-9, 1e-6, 1e-4, 1e-2, .1, 1]), 'MLPClassifier': ('alpha', [1e-5, 1e-3, .1, 1, 10])}
def ask_knob(R):
    if getattr(R, 'study', None) is None and hasattr(R, 'clu'):
        from sklearn.cluster import KMeans; from sklearn.metrics import silhouette_score; A = R.clu[2]; v = []
        for k in range(2, min(11, len(A))): m = KMeans(k, n_init=5, random_state=0).fit(A); v.append([k, num(float(m.inertia_), 3), num(float(silhouette_score(A, m.labels_)), 3)])
        return {'name': 'n_clusters', 'kind': 'k', 'v': v}
    from sklearn.model_selection import cross_validate as cv; cv = getattr(cv, '__wrapped__', cv); S = R.study; n = cname(S.last)
    if n not in KNOB: return {'err': f'For {n} the lab has no knob to turn.'}
    k, V = KNOB[n]; o = []; t0 = time.perf_counter(); now = getattr(S.last, k)
    for v in V:
        e = fresh(S); inner(e)[1].set_params(**{k: v}); 
        if k == 'n_neighbors' and v > nrows(S.raw_tr) * .75: break
        with warnings.catch_warnings(): warnings.simplefilter('ignore'); r = cv(e, S.raw_tr, S.ytr, cv=5, return_train_score=True)
        o.append(['no limit' if v is None else v, num(float(np.nanmean(r['train_score'])), 4), num(float(np.nanmean(r['test_score'])), 4)])
        if time.perf_counter() - t0 > 20: break
    return {'name': k, 'v': o, 'now': 'no limit' if now is None else now, 'clf': S.clf}
def ask_learn(R):
    from sklearn.base import clone; S = R.study; N = nrows(S.raw_tr); g = np.random.default_rng(0); o = []; t0 = time.perf_counter()
    if S.Xte is None: return {'err': 'There are no test rows.'}
    for q in (.05, .1, .2, .35, .5, .75, 1):
        n = max(5, int(N * q)); a = []; b = []
        for _ in range(4):
            i = g.permutation(N)[:n]; X, y = take(S.raw_tr, list(i)), np.asarray(S.ytr).ravel()[i]
            if S.clf and len(np.unique(y)) < 2: continue
            try:
                with warnings.catch_warnings(): warnings.simplefilter('ignore'); e = fresh(S).fit(X, y); a.append(score(S, e, X, y)); b.append(score(S, e, S.raw_te, S.yte))
            except Exception: continue
        if a: o.append([n, num(float(np.mean(a)), 4), num(float(np.mean(b)), 4)])
        if time.perf_counter() - t0 > 20: break
    return {'v': o, 'clf': S.clf}

class Seen:
    """For the exercises: what the program did, as the lab saw it"""
    def __init__(self, R):
        self.R = R; r = report(R); self.ids = {c['id'] for c in r['checks']}; self.red = {c['id'] for c in r['checks'] if c['lv'] == 'red'}; self.M = r['model'] or {}; self.net = r['net'] or {}; self.test = self.M.get('te') if not self.M.get('own') else None; self.train = self.M.get('tr'); self.model = self.M.get('name', ''); self.split = any(e['k'] == 'split' for e in R.ev); self.cv = any(e['k'] == 'cv' for e in R.ev) or 'grid' in self.M; self.steps = self.M.get('steps', [])
        self.recall = dict(zip(self.M.get('cls', []), self.M.get('rec', []))); self.loss = R.net.WATCH.losses if R.net else []
    def free(self, *ids): return not self.ids & set(ids)
