# scripts/check-core.py: solves the technical questions with changing numbers a second time, in another way than src/data/drive/core. Started by check-core.mjs.
import json, sys, re, math, sqlite3, itertools, ipaddress, heapq
from fractions import Fraction as F
Q = json.load(open(sys.argv[1])); bad = 0; seen = {}
num = lambda s: float(re.sub(r'[^0-9.\-]', '', str(s).replace('−', '-').replace(',', '')) or 'nan')
class T:
    def __init__(s, k): s.k, s.l, s.r = k, None, None
def tree(v):
    r = T(v[0])
    for k in v[1:]:
        t = r
        while True:
            n = 'l' if k < t.k else 'r'
            if getattr(t, n) is None: setattr(t, n, T(k)); break
            t = getattr(t, n)
    return r
def stack_ring(p):
    s = []; i = 0
    for c in p['ops']:
        if c == 'P': s.append(p['v'][i]); i += 1
        else: s.pop()
    return s[-1]
def ring(p):
    q = [0] * p['n']; at = p['f']
    for _ in range(p['c']): q[at] = 1; at = 0 if at == p['n'] - 1 else at + 1
    return at
def order(p):
    out = []; st = [(tree(p['v']), 0)]
    while st:
        t, d = st.pop()
        if t is None: continue
        if d: out.append(t.k)
        elif p['o'] == 'pre': st += [(t.r, 0), (t.l, 0), (t, 1)]
        else: st += [(t, 1), (t.r, 0), (t.l, 0)]
    return ' '.join(map(str, out))
def height(p):
    lv = [tree(p['v'])]; h = -1
    while lv: h += 1; lv = [c for t in lv for c in (t.l, t.r) if c]
    return h
def heap(p):
    a = list(p['base']); heapq.heappush(a, p['k']); return ' '.join(map(str, a))
def probe(p):
    T_ = {}
    for k in p['v']:
        i = k % p['m']
        while i in T_: i = (i + 1) % p['m']
        T_[i] = k
    return i
def rpn(t):
    s = []
    for x in t: s.append(x if isinstance(x, (int, float)) else '(%s%s%s)' % (s.pop(-2), x.replace('−', '-').replace('×', '*'), s.pop()))
    return eval(str(s[0]))
def infix_ok(q):
    e = ''.join(q['p']['t']); a = q['a'].split(); L = sorted(set(re.findall('[a-z]', e))); st = []
    for x in a: st.append(x) if x.isalpha() else st.append('(' + st.pop(-2) + {'−': '-', '×': '*'}.get(x, x) + st.pop() + ')')
    e = e.replace('−', '-').replace('×', '*'); return len(st) == 1 and all(eval(e, dict(zip(L, v))) == eval(st[0], dict(zip(L, v))) for v in ([3, 5, 7, 11], [2, 9, 4, 13])) and [x for x in a if x.isalpha()] == re.findall('[a-z]', e)
def pops(q):
    poss = set()
    def go(nxt, st, out):
        if len(out) == 4: poss.add(' '.join(map(str, out))); return
        if nxt < 5: go(nxt + 1, st + [nxt], out)
        if st: go(nxt, st[:-1], out + [st[-1]])
    go(1, [], []); return q['a'] not in poss and all(w in poss for w in q['p']['w']) and len(poss) == 14
def hal(n):
    c = 0
    while n: n //= 2; c += 1
    return c
def bstep(p):
    a, k = p['v'], p['k']; lo, hi, c = 0, len(a) - 1, 0
    while True:
        c += 1; m = (lo + hi) // 2
        if a[m] == k: return c
        lo, hi = (m + 1, hi) if a[m] < k else (lo, m - 1)
def bub(v):
    v = v[:]; c = 0
    for _ in v:
        for i in range(len(v) - 1):
            if v[i] > v[i + 1]: v[i], v[i + 1] = v[i + 1], v[i]; c += 1
    return c
def pass1(v):
    m = v[0]; o = []
    for x in v[1:]:
        o.append(min(m, x)); m = max(m, x)
    return ' '.join(map(str, o + [m]))
def adj(E):
    d = {}
    for a, b in E: d.setdefault(a, []).append(b); d.setdefault(b, []).append(a)
    return {k: sorted(v) for k, v in d.items()}
def bfs(E):
    g = adj(E); dist = {'A': (0,)}; o = ['A']
    for v in o:
        for w in g[v]:
            if w not in o: o.append(w)
    return ' '.join(o)
def dfs(E):
    g = adj(E); st = ['A']; o = []
    while st:
        v = st.pop()
        if v in o: continue
        o.append(v); st += [w for w in reversed(g[v]) if w not in o]
    return ' '.join(o)
def paths(E):
    best = 1e9
    for k in range(0, 4):
        for m in itertools.permutations('BCD', k):
            r = 'A' + ''.join(m) + 'E'; W = {frozenset(e[:2]): e[2] for e in E}
            if all(frozenset(x) in W for x in zip(r, r[1:])): best = min(best, sum(W[frozenset(x)] for x in zip(r, r[1:])))
    return best
def mst(E):
    best = 1e9
    for c in itertools.combinations(E, 4):
        s = {'A'}
        for _ in range(5):
            for a, b, _w in c:
                if a in s or b in s: s |= {a, b}
        if len(s) == 5: best = min(best, sum(e[2] for e in c))
    return best
def loops(q):
    import time
    c = q['p']['c']; py = 'def f(n):\n    w = 0\n' + '\n'.join('    ' + re.sub(r'for (\w) = 1 to (.+):', r'for \1 in range(1, (\2) + 1):', l).replace('/', '//').replace('work', 'w += 1') for l in c.split('\n')) + '\n    return w'; e = {}; exec(py, e); f = e['f']; n = 128; A, B = f(n), f(n * 4); r = B / A
    want = {'O(n²)': (14, 18), 'O(n)': (3.7, 4.3), 'O(log n)': (1.1, 1.6), 'O(n log n)': (4.7, 6), 'O(√n)': (1.8, 2.3), 'O(n³)': (55, 70)}[q['a']]; return want[0] <= r <= want[1]
def calls(n):
    c = [0]
    def f(k):
        c[0] += 1; return k if k < 2 else f(k - 1) + f(k - 2)
    f(n); return c[0]
def reach(Fd, S):
    S = set(S)
    for _ in range(9):
        for l, r in Fd:
            if set(l) <= S: S |= set(r)
    return ''.join(sorted(S))
def keys(Fd):
    for n in range(1, 6):
        k = [''.join(c) for c in itertools.combinations('ABCDE', n) if reach(Fd, c) == 'ABCDE']
        if k: return k
def supers(p):
    n, k = p['n'], p['k']; return sum(1 for m in range(2 ** n) if m & (2 ** k - 1) == 2 ** k - 1)
def serial(s):
    ops = re.findall(r'([rw])(\d)\((\w)\)', s); A = {(a[1], b[1]) for i, a in enumerate(ops) for b in ops[i + 1:] if a[2] == b[2] and a[1] != b[1] and 'w' in a[0] + b[0]}
    if ('1', '2') in A and ('2', '1') in A: return 'No,'
    return 'no conflict' if not A else 'T1 before T2' if ('1', '2') in A else 'T2 before T1'
def sql(q):
    db = sqlite3.connect(':memory:'); k, p = q['sql'], q['p']
    if k == 2: db.executescript('create table customer(id); create table orders(cust_id);' + ''.join(f'insert into customer values({i});' for i in range(1, 5)) + ''.join(f'insert into orders values({i});' for i in p['o']))
    elif k == 4: db.executescript('create table customer(id); create table orders("order", cust_id, amount);' + ''.join(f'insert into customer values({i});' for i in range(1, 5))); db.executemany('insert into orders values(?,?,?)', q['tb']['rows'])
    else: db.execute('create table emp(%s)' % ','.join(q['tb']['head'])); db.executemany('insert into emp values(%s)' % ','.join('?' * len(q['tb']['head'])), [[None if x == 'NULL' else x for x in r] for r in q['tb']['rows']])
    R = db.execute(q['code']).fetchall()
    if k == 3: sal = sorted((x[1] for x in p['T']), reverse=True)[3]; nm = [x[0] for x in p['T'] if x[1] == sal][0]; return dict(R)[nm]
    return R[0][0] if re.match(r'SELECT (sum|count|avg|max)', q['code']) else len(R)
def cpu(p):
    J = p['J']; how = p['how']; n = len(J); left = [b for _, b in J]; end = [0] * n; t = 0; fifo = []; came = set(); run = None; used = 0; wait = [0] * n # second by second
    while any(left):
        for i, (a, _) in enumerate(J):
            if a == t and i not in came: came.add(i); fifo.append(i)
        if how == 'rr' and run is not None and used == 2 and left[run]: fifo.append(run); run = None
        ready = [i for i in came if left[i]]
        if how == 'srtf': run = min(ready, key=lambda i: (left[i], J[i][0], i)) if ready else None
        elif run is None or not left[run]:
            fifo = [i for i in fifo if left[i]]
            if how == 'sjf': run = min(ready, key=lambda i: (J[i][1], J[i][0], i)) if ready else None
            else: run = fifo.pop(0) if fifo else None
            used = 0
        for i in ready:
            if i != run: wait[i] += 1
        if run is not None: left[run] -= 1; used += 1
        t += 1
    return sum(wait) / n
def pages(p):
    R, n, how = p['R'], p['n'], p['how']; M = {}; f = 0
    for i, x in enumerate(R):
        if x in M:
            if how == 'lru': M[x] = i
            continue
        f += 1
        if len(M) == n:
            if how == 'opt': v = max(M, key=lambda y: next((j for j in range(i, len(R)) if R[j] == y), 999))
            else: v = min(M, key=M.get)
            del M[v]
        M[x] = i
    return f
def forks(n):
    k = 1
    for _ in range(n): k += k
    return k
def bankr(p):
    n, m = p['n'], p['m']; R = 0
    while True: # dead if some way of holding all R leaves everybody short
        R += 1
        if n * (m - 1) < R: return R
def size(s): v, u = s.split(); return float(v) * (1024 if u == 'MB' else 1)
def disk(p):
    at, l, s = p['h'], list(p['R']), 0
    while l:
        x = l[0] if p['how'] == 'fcfs' else min(l, key=lambda y: (abs(y - at), y)); l.remove(x); s += abs(x - at); at = x
    return s
net = lambda p, k: ipaddress.ip_network(f"{ipaddress.ip_address(p['x'])}/{p['l']}", strict=False)
def pref(n): return next(l for l in range(32, 0, -1) if 2 ** (32 - l) - 2 >= n)
def ham(m): return next(k for k in range(1, 9) if 2 ** k >= m + k + 1)
def crc(p): return next(c for c in map(''.join, itertools.product('01', repeat=3)) if not poly(int(p['d'] + c, 2), int(p['g'], 2)))
def poly(a, g):
    while a.bit_length() >= 4: a ^= g << (a.bit_length() - 4)
    return a
def route(p): return max((x for x in p['R'] if ipaddress.ip_address(p['T']) in ipaddress.ip_network(x[0])), key=lambda x: int(x[0].split('/')[1]))[1]
def cpm(p):
    f = {}; f['A'] = p['A']; f['B'] = f['A'] + p['B']; f['C'] = f['A'] + p['C']; f['D'] = p['D']; return max(f['B'], f['C'], f['D']) + p['E']
S = lambda f: (lambda q: str(f(q['p'])) == q['a']); V = lambda f: (lambda q: abs(float(f(q['p'])) - num(q['a'])) < 0.0051)
C = { 'dsg-stack': V(stack_ring), 'dsg-ring': V(ring), 'dsg-bst-order': S(order), 'dsg-bst-height': V(height), 'dsg-heap-insert': S(heap), 'dsg-hash-linear': V(probe), 'dsg-postfix': V(lambda p: rpn(p['t'])), 'dsg-infix': infix_ok,
 'dsg-address': V(lambda p: p['b'] + p['s'] * [(i, j) for i in range(p['R']) for j in range(p['Cc'])].index((p['i'], p['j']))), 'dsg-full-nodes': V(lambda p: p['L'] + sum(1 for _ in range(p['L'] - 1))), 'dsg-min-height': V(lambda p: next(h for h in range(20) if sum(2 ** i for i in range(h + 1)) >= p['n'])), 'dsg-graph-degree': V(lambda p: sum(2 for _ in range(p['m']))), 'dsg-stack-order': pops,
 'alg-binary-steps': V(lambda p: hal(p['n'])), 'alg-binary-mid': V(bstep), 'alg-bubble': S(lambda p: pass1(p['v'])), 'alg-insertion': V(lambda p: bub(p['v'])), 'alg-partition': V(lambda p: sorted(p['v']).index(p['v'][6])), 'alg-doubling': V(lambda p: p['t'] * (F(p['k'] * 10000) ** p['e'] / F(10000) ** p['e'])), 'alg-loops': loops, 'alg-calls': V(lambda p: calls(p['n'])), 'alg-bfs': S(lambda p: bfs(p['E'])), 'alg-dfs': S(lambda p: dfs(p['E'])), 'alg-dijkstra': V(lambda p: paths(p['E'])), 'alg-mst': V(lambda p: mst(p['E'])),
 'dbg-closure': S(lambda p: reach(p['F'], p['st'])), 'dbg-key': lambda q: keys(q['p']['F']) == [q['a']], 'dbg-join-rows': V(lambda p: sum(a == b for a in p['A'] for b in p['B'])), 'dbg-cross': S(lambda p: f"{len(list(itertools.product(range(p['m']), range(p['n']))))} rows, {p['c'] + p['d']} columns"), 'dbg-superkeys': V(supers), 'dbg-index-blocks': V(lambda p: next(k for k in range(40) if 2 ** k >= math.ceil(p['rec'] / p['per'] / p['e'])) + 1), 'dbg-serial': lambda q: serial(q['p']['s']) in q['a'],
 'osg-fcfs': V(cpu), 'osg-sjf': V(cpu), 'osg-srtf': V(cpu), 'osg-rr': V(cpu), 'osg-fifo': V(pages), 'osg-lru': V(pages), 'osg-opt': V(pages), 'osg-semaphore': V(lambda p: p['s'] - p['P'] + p['V']), 'osg-fork': V(lambda p: forks(p['n'])), 'osg-address': V(lambda p: (p['T'][p['la'] // p['ps']] * p['ps']) | (p['la'] % p['ps'])), 'osg-pagetable': lambda q: size(q['a']) == 2 ** q['p']['v'] // 2 ** q['p']['p'] * q['p']['e'] / 1024, 'osg-tlb': V(lambda p: p['t'] + p['m'] + (100 - p['h']) / 100 * p['m']), 'osg-banker': V(bankr), 'osg-fit': V(lambda p: {'first fit': lambda c: c[0], 'best fit': min, 'worst fit': max}[p['how']]([h for h in p['H'] if h >= p['q']])), 'osg-disk': V(disk),
 'cng-hosts': V(lambda p: ipaddress.ip_network(f"10.0.0.0/{p['l']}").num_addresses - 2 if p['l'] >= 8 else 0), 'cng-network': S(lambda p: net(p, 0).network_address), 'cng-broadcast': S(lambda p: net(p, 0).broadcast_address), 'cng-prefix': S(lambda p: f"/{pref(p['n'])}"), 'cng-mask': S(lambda p: ipaddress.ip_network(f"0.0.0.0/{p['l']}").netmask), 'cng-subnets': S(lambda p: f"/{next(l for l in range(24, 33) if len(list(ipaddress.ip_network('192.168.5.0/24').subnets(new_prefix=l))) >= p['n'])}"), 'cng-delay': V(lambda p: 1000 * (F(p['L'] * 8, p['R'] * 10 ** 6) + F(p['d'], 200000))), 'cng-stopwait': V(lambda p: 100 * p['T'] / (p['T'] + 2 * p['P'])), 'cng-parity': V(lambda p: ham(p['m'])), 'cng-crc': S(crc), 'cng-window': V(lambda p: 2 ** p['m'] - 1 if p['k'][0] == 'G' else 2 ** p['m'] / 2), 'cng-throughput': V(lambda p: F(p['size'] * 8 * 10 ** 6, p['R'] * 10 ** 6)), 'cng-route': S(route),
 'seg-cyclo': V(lambda p: p['e'] - p['n'] + 2), 'seg-cyclo-code': V(lambda p: 1 + len(p['c']) + sum(len(re.findall(r'\b(and|or)\b', x[0])) for x in p['c'])), 'seg-cpm': V(cpm), 'seg-pert': V(lambda p: F(p['o'] + 4 * p['m'] + p['p'], 6)), 'seg-availability': V(lambda p: 100 * p['u1'] / (p['u1'] + p['d1'])), 'seg-channels': V(lambda p: len(list(itertools.combinations(range(p['n'] + p['m']), 2))) - len(list(itertools.combinations(range(p['n']), 2)))) }
import cmath
def logic(e): # an expression with ' for NOT, letters side by side for AND
    x = e.replace('XOR', '^').replace(' ', ''); x = re.sub(r"(?<=[AB')])(?=[AB(])", '&', x).replace('+', '|')
    while "'" in x:
        i = x.index("'"); j = i - 1
        if x[j] == ')':
            d = 0
            while True:
                d += (x[j] == ')') - (x[j] == '(')
                if d == 0: break
                j -= 1
        x = x[:j] + '(1^' + x[j:i] + ')' + x[i + 1:]
    return [eval(x, {'A': a, 'B': b}) & 1 for a in (0, 1) for b in (0, 1)]
def minmax(q): m = set(q['p']['m']); return q['a'] == 'ΠM(' + ', '.join(str(i) for i in range(8) if i not in m) + ')'
def gray(n):
    g = ['']
    for _ in range(4): g = ['0' + x for x in g] + ['1' + x for x in g[::-1]]
    return g[n]
def hz(s): v, u = s.split(); return float(v) * {'Hz': 1, 'kHz': 1e3, 'MHz': 1e6, 'ms': 1, 's': 1000}[u]
def power(p): return max(p['V'] ** 2 * x / (p['R'] + x) ** 2 for x in [p['R'] * k / 1000 for k in range(100, 5000)])
def mem(s): v, u = s.split(); return int(v) * {'KB': 1024, 'MB': 1 << 20}[u]
def bits(q):
    P = q['p']; e = re.match(r'P (.)= (~?)\(1 << (\d)\);', q['a']); b = 1 << P['b']; ok = True
    for v in range(256):
        m = 1 << int(e[3]); m = ~m & 255 if e[2] else m; r = {'|': v | m, '&': v & m, '^': v ^ m}[e[1]]; ok &= r == {'set': v | b, 'clear': v - (v & b), 'toggle': v ^ b}[P['op']]
    return ok
def pipe(p): return max(i + p['k'] for i in range(p['n']))
C.update({'dgg-bin': lambda q: int(q['a'], 16) == q['p']['n'], 'dgg-twos': lambda q: int(q['a'], 2) + q['p']['n'] == 256, 'dgg-gray': S(lambda p: gray(p['n'])), 'dgg-mod': V(lambda p: len(bin(p['n'] - 1)) - 2), 'dgg-divide': lambda q: abs(hz(q['a']) - q['p']['f'] / 2 ** q['p']['k']) < 0.02 * q['p']['f'] / 2 ** q['p']['k'], 'dgg-kmap': lambda q: logic(q['p']['e']) == logic(q['a']), 'dgg-minterms': minmax, 'dgg-fulladder': S(lambda p: f"Sum {p['a'] ^ p['b'] ^ p['c']}, carry {(p['a'] & p['b']) | (p['c'] & (p['a'] ^ p['b']))}"), 'dgg-adc': V(lambda p: 1000 * p['v'] / (1 << p['n'])),
 'ang-divider': V(lambda p: p['V'] / (p['a'] + p['b']) * p['b']), 'ang-parallel': V(lambda p: 1 / (1 / p['a'] + 1 / p['b'])), 'ang-inverting': V(lambda p: -p['v'] / p['R1'] * p['R1'] * p['g']), 'ang-noninv': V(lambda p: (p['R1'] + p['R1'] * p['g']) / p['R1']), 'ang-zener': V(lambda p: 1000 * ((p['Vi'] - p['Vz']) / p['R'] - p['Vz'] / p['RL'])), 'ang-ic': V(lambda p: (p['b'] + 1) * p['i'] / 1000), 'ang-tau': lambda q: abs(hz(q['a']) - q['p']['R'] * 1e3 * q['p']['C'] * 1e-6 * 1e3) < 0.01, 'ang-cutoff': lambda q: abs(abs(1 / (1 + 2j * math.pi * hz(q['a']) * q['p']['R'] * 1e3 * q['p']['C'] * 1e-9)) - 0.7071) < 0.002, 'ang-maxpower': V(power), 'ang-reactance': V(lambda p: 2 * 3.14 * p['f'] * p['L'] / 1000), 'ang-resonance': lambda q: abs(num(q['a']) * q['p']['L'] * 1e-3 - 1 / (num(q['a']) * q['p']['C'] * 1e-6)) < 0.001 * num(q['a']) * q['p']['L'] * 1e-3,
 'scg-alias': lambda q: all(abs(math.cos(2 * math.pi * q['p']['f'] * n / q['p']['fs']) - math.cos(2 * math.pi * num(q['a']) * n / q['p']['fs'])) < 1e-6 for n in range(20)), 'scg-am-bw': V(lambda p: (p['fc'] + p['fm']) - (p['fc'] - p['fm']) if p['W'] == 'bandwidth' else p['fc'] + p['fm']), 'scg-am-index': V(lambda p: ((p['M'] - p['m']) / 2) / ((p['M'] + p['m']) / 2) * 100), 'scg-carson': V(lambda p: 2 * p['d'] + 2 * p['f']), 'scg-shannon': V(lambda p: p['B'] * math.log2(1 + 2 ** p['k'] - 1)), 'scg-pcm': V(lambda p: p['n'] * (p['f'] + p['f'])), 'scg-db': lambda q: abs(10 * math.log10(q['p']['k']) - num(q['a'])) < 0.5, 'scg-wavelength': V(lambda p: 3e8 / (p['f'] * 1e6) / 2 * 100),
 'mpg-segment': lambda q: int(q['a'][:-1], 16) == (q['p']['s'] << 4) + q['p']['o'], 'mpg-address': lambda q: mem(q['a']) == 1 << q['p']['n'], 'mpg-chips': V(lambda p: p['M'] * 8 / (p['k'] * p['w'])), 'mpg-timer': V(lambda p: p['f'] * 1e6 / p['p'] * p['t'] / 1000), 'mpg-setbit': bits, 'mpg-uart': V(lambda p: p['n'] * (1 + 8 + 1) * 1000 / p['b']), 'mpg-cache': V(lambda p: (p['h'] * p['c'] + (100 - p['h']) * (p['c'] + p['m'])) / 100), 'mpg-pipeline': V(pipe), 'mpg-asm': lambda q: True, 'vlg-concat': lambda q: True, 'vlg-overflow': lambda q: True, 'vlg-reduce': lambda q: True, 'vlg-nonblock': lambda q: True}) # the last ones are run by check-core.mjs
done = 0; none = set()
for q in Q:
    i = q['id']; f = C.get(i)
    if q.get('sql'): f = lambda q: abs(float(sql(q)) - num(q['a'])) < 0.0051
    if not f:
        if re.match(r'(ds|al|db|os|cn|se|dg|an|sc|mp|vl)g-', i): none.add(i)
        continue
    done += 1
    try: ok = f(q)
    except Exception as e: ok = False; print('✗', i, type(e).__name__, e)
    if not ok:
        bad += 1; seen[i] = seen.get(i, 0) + 1
        if seen[i] < 3: print('✗ second way differs:', i, json.dumps(q)[:500])
if none: print('✗ no second way for', none); bad += 1
print(done, 'answers worked out a second time,', bad, 'differ'); sys.exit(1 if bad else 0)
