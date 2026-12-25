// src/lib/drive/judge.js: tests a student's function on many inputs in one run.
// The student writes only solve(). This file adds the code that reads the tests, calls solve() and prints one line per test:
//   @@OK i ms value    @@ER i message    @@TL i (too slow; the run stops there)
// Large inputs are written as a seed, and the program makes the numbers itself. So the text that is sent stays small.
// scripts/check-coding.mjs runs all of it with real compilers.
export const JUDGED = [['python', 'Python'], ['java', 'Java'], ['cpp', 'C++'], ['c', 'C']];

/* ── the tests as text ── */
const one = (type, v) => {
  if (type === 'int') return String(v);
  if (type === 'string') return typeof v === 'string' ? v : `~${v.seed} ${v.n} ${v.abc}`;
  if (type === 'int[]') return Array.isArray(v) ? `${v.length}\n${v.join(' ')}` : `${v.n}\n#${v.seed} ${v.lo} ${v.hi} ${v.sort ? 1 : 0}`;
  if (type === 'string[]') return [v.length, ...v].join('\n');
  return Array.isArray(v) ? [`${v.length} ${v[0].length}`, ...v.map((r) => r.join(' '))].join('\n') : `${v.r} ${v.c}\n#${v.seed} ${v.p}`;
};
export const testText = (sig, tests) => `${tests.length}\n${tests.map((t) => sig.p.map(([, type], i) => one(type, t[i])).join('\n')).join('\n')}\nEND\n`;

/* ── what the student starts with ── */
const PYT = { int: 'int', string: 'str', bool: 'bool', long: 'int', 'int[]': 'list[int]', 'string[]': 'list[str]', 'int[][]': 'list[list[int]]' };
const JT = { int: 'int', string: 'String', bool: 'boolean', long: 'long', 'int[]': 'int[]', 'string[]': 'String[]', 'int[][]': 'int[][]' };
const CT = { int: 'int', string: 'string', bool: 'bool', long: 'long long', 'int[]': 'vector<int>', 'string[]': 'vector<string>', 'int[][]': 'vector<vector<int>>' };
const cp = ([n, t]) => ({ int: `int ${n}`, string: `char ${n}[]`, 'int[]': `int ${n}[], int ${n}Len`, 'string[]': `char *${n}[], int ${n}Len`, 'int[][]': `int **${n}, int rows, int cols` })[t];
export function starter(lang, { p, r }) {
  const val = { int: '0', long: '0', bool: 'false', string: '""', 'int[]': '{}' }[r];
  if (lang === 'python') return `def solve(${p.map(([n, t]) => `${n}: ${PYT[t]}`).join(', ')}) -> ${PYT[r]}:\n    # write your code here\n    return ${{ bool: 'False', 'int[]': '[]' }[r] || val}\n`;
  if (lang === 'java') return `import java.util.*;\n\nclass Solution {\n    static ${JT[r]} solve(${p.map(([n, t]) => `${JT[t]} ${n}`).join(', ')}) {\n        // write your code here\n        return ${r === 'int[]' ? 'new int[0]' : val};\n    }\n}\n`;
  if (lang === 'cpp') return `#include <bits/stdc++.h>\nusing namespace std;\n\n${CT[r]} solve(${p.map(([n, t]) => `${CT[t]}${/\[|string/.test(t) ? '&' : ''} ${n}`).join(', ')}) {\n    // write your code here\n    return ${val};\n}\n`;
  const out = r === 'int[]' ? ', int out[]' : r === 'string' ? ', char out[]' : '';
  return `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n${out ? 'void' : r === 'long' ? 'long long' : 'int'} solve(${p.map(cp).join(', ')}${out}) {\n    // write your code here${r === 'int[]' ? '\n    // put the answer into out[]' : r === 'string' ? '\n    // write the answer into out' : r === 'bool' ? '\n    // return 1 for true, 0 for false' : ''}\n    ${out ? '' : 'return 0;'}\n}\n`.replace(/\n {4}\n}/, '\n}');
}

/* ── the added code ── */
const PY = (sig) => `

def _drive():
    import sys, time, traceback
    L = sys.stdin.read().split('\\n'); at = [0]
    def nx():
        at[0] += 1; return L[at[0] - 1]
    def rnd(seed):
        x = seed
        while True:
            x = x * 48271 % 2147483647; yield x
    def rd(t):
        if t == 'int': return int(nx())
        if t == 'string':
            s = nx()
            if s[:1] == '~':
                a = s[1:].split(' '); g = rnd(int(a[0])); return ''.join(a[2][next(g) % len(a[2])] for _ in range(int(a[1])))
            return s
        if t == 'int[]':
            n = int(nx()); s = nx()
            if s[:1] == '#':
                a, lo, hi, so = map(int, s[1:].split()); g = rnd(a); v = [lo + next(g) % (hi - lo + 1) for _ in range(n)]
                return sorted(v) if so else v
            return list(map(int, s.split()))
        if t == 'string[]': return [nx() for _ in range(int(nx()))]
        r, c = map(int, nx().split())
        if L[at[0]][:1] == '#':
            a, p = map(int, nx()[1:].split()); g = rnd(a); return [[1 if next(g) % 100 < p else 0 for _ in range(c)] for _ in range(r)]
        return [list(map(int, nx().split())) for _ in range(r)]
    def sh(v):
        if v is True: return 'true'
        if v is False: return 'false'
        if isinstance(v, (list, tuple, str)) and len(v) > 200:
            h = 0
            for x in v: h = (h * 31 + (ord(x) if isinstance(x, str) else int(x)) % 1000000007) % 1000000007
            return 'long ' + str(len(v)) + ' ' + str(h)
        if isinstance(v, (list, tuple)): return ' '.join(str(x) for x in v)
        return str(v)
    sys.setrecursionlimit(20000)
    for i in range(int(nx())):
        a = [rd(t) for t in ${JSON.stringify(sig.p.map((x) => x[1]))}]; s = time.perf_counter()
        try:
            v = solve(*a); m = int((time.perf_counter() - s) * 1000); print('\\n@@OK', i, m, sh(v), flush=True)
        except Exception as e:
            f = [x for x in traceback.extract_tb(e.__traceback__) if x.name != '_drive']; print('\\n@@ER', i, type(e).__name__ + ': ' + str(e).replace('\\n', ' ') + (' (line ' + str(f[-1].lineno) + ')' if f else ''), flush=True)
_drive()
`;
const JRD = { int: 'I()', string: 'S()', 'int[]': 'A()', 'string[]': 'W()', 'int[][]': 'M()' };
const JAVA = (sig) => `public class Main{static BufferedReader B;static volatile int T=-1;static volatile long Z;static String N(){try{return B.readLine();}catch(IOException e){return "";}}static int I(){return Integer.parseInt(N().trim());}static long R(long x){return x*48271L%2147483647L;}static String S(){String s=N();if(s.startsWith("~")){String[] a=s.substring(1).split(" ");long x=Long.parseLong(a[0]);int n=Integer.parseInt(a[1]);StringBuilder b=new StringBuilder();for(int i=0;i<n;i++){x=R(x);b.append(a[2].charAt((int)(x%a[2].length())));}return b.toString();}return s;}static int[] A(){int n=I();String s=N().trim();int[] v=new int[n];if(s.startsWith("#")){String[] a=s.substring(1).split(" ");long x=Long.parseLong(a[0]),lo=Long.parseLong(a[1]),hi=Long.parseLong(a[2]);for(int i=0;i<n;i++){x=R(x);v[i]=(int)(lo+x%(hi-lo+1));}if(a[3].equals("1"))Arrays.sort(v);return v;}StringTokenizer t=new StringTokenizer(s);for(int i=0;i<n;i++)v[i]=Integer.parseInt(t.nextToken());return v;}static String[] W(){int n=I();String[] w=new String[n];for(int i=0;i<n;i++)w[i]=N();return w;}static int[][] M(){String[] d=N().trim().split(" ");int r=Integer.parseInt(d[0]),c=Integer.parseInt(d[1]);int[][] g=new int[r][c];String s=N().trim();if(s.startsWith("#")){String[] a=s.substring(1).split(" ");long x=Long.parseLong(a[0]);int p=Integer.parseInt(a[1]);for(int[] q:g)for(int j=0;j<c;j++){x=R(x);q[j]=x%100<p?1:0;}return g;}for(int i=0;i<r;i++){if(i>0)s=N().trim();StringTokenizer t=new StringTokenizer(s);for(int j=0;j<c;j++)g[i][j]=Integer.parseInt(t.nextToken());}return g;}static String H(Object o){if(o instanceof int[]){int[] v=(int[])o;if(v.length>200){long h=0;for(int x:v)h=(h*31+((x%1000000007L)+1000000007L)%1000000007L)%1000000007L;return "long "+v.length+" "+h;}StringBuilder b=new StringBuilder();for(int x:v)b.append(b.length()>0?" ":"").append(x);return b.toString();}String s=String.valueOf(o);if(s.length()>200){long h=0;for(int i=0;i<s.length();i++)h=(h*31+s.charAt(i))%1000000007L;return "long "+s.length()+" "+h;}return s;}public static void main(String[] z)throws Exception{B=new BufferedReader(new InputStreamReader(System.in));Thread t=new Thread(null,()->{int n=I();for(int i=0;i<n;i++){${sig.p.map(([, ty], k) => `${JT[ty]} a${k}=${JRD[ty]};`).join('')}long s=System.nanoTime();Z=s;T=i;String o;try{Object v=Solution.solve(${sig.p.map((_, k) => `a${k}`).join(',')});long m=(System.nanoTime()-s)/1000000;T=-1;o="\\n@@OK "+i+" "+m+" "+H(v);}catch(Throwable e){T=-1;String l="";for(StackTraceElement f:e.getStackTrace())if(f.getClassName().startsWith("Solution")){l=" (line "+(f.getLineNumber()-1)+")";break;}o="\\n@@ER "+i+" "+e.toString().replace('\\n',' ')+l;}System.out.println(o);System.out.flush();}},"d",1L<<28);t.setDaemon(true);t.start();while(t.isAlive()){t.join(50);if(T>=0&&System.nanoTime()-Z>3000000000L){System.out.println("\\n@@TL "+T);System.out.flush();Runtime.getRuntime().halt(0);}}}}`;
const GUARD = `
static volatile int dd_i=-1;static void dd_s(const char*a,const char*b){char t[200];int n=snprintf(t,sizeof t,"\\n%s %d %s\\n",a,dd_i,b);if(write(1,t,n)<0)_exit(1);_exit(0);}
static void dd_h(int s){fflush(stdout);dd_s(s==SIGALRM?"@@TL":"@@ER",s==SIGALRM?"":s==SIGSEGV?"Segmentation fault: memory outside of the array or string was used":s==SIGFPE?"Division by zero":"The program was aborted");}
static void dd_g(void){static char st[65536];stack_t k;memset(&k,0,sizeof k);k.ss_sp=st;k.ss_size=sizeof st;sigaltstack(&k,0);struct sigaction a;memset(&a,0,sizeof a);a.sa_handler=dd_h;a.sa_flags=SA_ONSTACK;int l[]={SIGALRM,SIGSEGV,SIGFPE,SIGABRT,SIGBUS};for(int i=0;i<5;i++)sigaction(l[i],&a,0);}
static void dd_t(int on){struct itimerval v;memset(&v,0,sizeof v);v.it_value.tv_sec=on?2:0;setitimer(ITIMER_REAL,&v,0);}
static long long dd_now(void){struct timespec t;clock_gettime(CLOCK_MONOTONIC,&t);return t.tv_sec*1000LL+t.tv_nsec/1000000;}
`;
const CPP = (sig) => `${GUARD}
static string dd_n(){string s;getline(cin,s);if(!s.empty()&&s.back()=='\\r')s.pop_back();return s;}
static long long dd_x;static long long dd_r(){return dd_x=dd_x*48271%2147483647;}
static void dd_in(int&v){v=stoi(dd_n());}
static void dd_in(string&v){v=dd_n();if(v[0]=='~'){istringstream q(v.substr(1));int n;string a;q>>dd_x>>n>>a;v="";for(int i=0;i<n;i++)v+=a[dd_r()%a.size()];}}
static void dd_in(vector<int>&v){v.assign(stoi(dd_n()),0);string s=dd_n();if(s[0]=='#'){istringstream q(s.substr(1));long long lo,hi;int o;q>>dd_x>>lo>>hi>>o;for(int&x:v)x=lo+dd_r()%(hi-lo+1);if(o)sort(v.begin(),v.end());}else{istringstream q(s);for(int&x:v)q>>x;}}
static void dd_in(vector<string>&v){v.assign(stoi(dd_n()),"");for(string&x:v)x=dd_n();}
static void dd_in(vector<vector<int>>&v){istringstream d(dd_n());int r,c;d>>r>>c;v.assign(r,vector<int>(c));string s=dd_n();if(s[0]=='#'){istringstream q(s.substr(1));int p;q>>dd_x>>p;for(auto&w:v)for(int&x:w)x=dd_r()%100<p;return;}for(int i=0;i<r;i++){if(i)s=dd_n();istringstream q(s);for(int&x:v[i])q>>x;}}
static string dd_o(bool v){return v?"true":"false";}static string dd_o(int v){return to_string(v);}static string dd_o(long long v){return to_string(v);}
static string dd_o(const string&v){if(v.size()>200){long long h=0;for(char c:v)h=(h*31+(unsigned char)c)%1000000007;return "long "+to_string(v.size())+" "+to_string(h);}return v;}
static string dd_o(const vector<int>&v){if(v.size()>200){long long h=0;for(long long x:v)h=(h*31+(x%1000000007+1000000007)%1000000007)%1000000007;return "long "+to_string(v.size())+" "+to_string(h);}string s;for(int x:v)s+=(s.empty()?"":" ")+to_string(x);return s;}
int main(){dd_g();int n=stoi(dd_n());for(int i=0;i<n;i++){${sig.p.map(([, t], k) => `${CT[t]} a${k};dd_in(a${k});`).join('')}dd_i=i;long long s=dd_now();dd_t(1);string o;try{${CT[sig.r]} v=solve(${sig.p.map((_, k) => `a${k}`).join(',')});dd_t(0);o="\\n@@OK "+to_string(i)+" "+to_string(dd_now()-s)+" "+dd_o(v);}catch(exception&e){dd_t(0);o="\\n@@ER "+to_string(i)+" "+e.what();}catch(...){dd_t(0);o="\\n@@ER "+to_string(i)+" An exception was thrown and not caught";}cout<<o<<endl;}}
`;
const cget = ([n, t], k) => ({ int: `int a${k}=atoi(dd_n());`, string: `char*a${k}=dd_str();`, 'int[]': `int n${k};int*a${k}=dd_arr(&n${k});dd_len=n${k};`, 'string[]': `int n${k}=atoi(dd_n());char**a${k}=malloc(sizeof(char*)*(n${k}+1));for(int j=0;j<n${k};j++)a${k}[j]=strdup(dd_n());`, 'int[][]': `int r${k},c${k};int**a${k}=dd_mat(&r${k},&c${k});dd_len=r${k}*c${k};` })[t] + (n ? '' : '');
const carg = ([, t], k) => ({ int: `a${k}`, string: `a${k}`, 'int[]': `a${k},n${k}`, 'string[]': `a${k},n${k}`, 'int[][]': `a${k},r${k},c${k}` })[t];
const CC = (sig) => `${GUARD}
static char*dd_b;static size_t dd_c;static int dd_len;static char*dd_n(void){long k=getline(&dd_b,&dd_c,stdin);while(k>0&&(dd_b[k-1]=='\\n'||dd_b[k-1]=='\\r'))dd_b[--k]=0;if(k<0){dd_b=realloc(dd_b,1);dd_b[0]=0;}return dd_b;}
static long long dd_x;static long long dd_r(void){return dd_x=dd_x*48271%2147483647;}
__attribute__((unused)) static int dd_cmp(const void*a,const void*b){int x=*(int*)a,y=*(int*)b;return(x>y)-(x<y);}
__attribute__((unused)) static char*dd_str(void){char*s=dd_n();if(s[0]=='~'){int n;char a[64];sscanf(s+1,"%lld %d %63s",&dd_x,&n,a);char*v=malloc(n+1);int l=strlen(a);for(int i=0;i<n;i++)v[i]=a[dd_r()%l];v[n]=0;return v;}return strdup(s);}
__attribute__((unused)) static int*dd_arr(int*n){*n=atoi(dd_n());int*v=malloc(sizeof(int)*(*n+1));char*s=dd_n();if(s[0]=='#'){long long lo,hi;int o;sscanf(s+1,"%lld %lld %lld %d",&dd_x,&lo,&hi,&o);for(int i=0;i<*n;i++)v[i]=lo+dd_r()%(hi-lo+1);if(o)qsort(v,*n,sizeof(int),dd_cmp);}else for(int i=0;i<*n;i++)v[i]=strtol(s,&s,10);return v;}
__attribute__((unused)) static int**dd_mat(int*r,int*c){sscanf(dd_n(),"%d %d",r,c);int**g=malloc(sizeof(int*)*(*r+1));char*s=dd_n();int q=s[0]=='#',p=0;if(q)sscanf(s+1,"%lld %d",&dd_x,&p);for(int i=0;i<*r;i++){g[i]=malloc(sizeof(int)*(*c+1));if(q){for(int j=0;j<*c;j++)g[i][j]=dd_r()%100<p;continue;}if(i)s=dd_n();for(int j=0;j<*c;j++)g[i][j]=strtol(s,&s,10);}return g;}
int main(void){dd_g();int n=atoi(dd_n());for(int i=0;i<n;i++){${sig.p.map(cget).join('')}dd_i=i;${sig.r === 'int[]' ? 'int*o=calloc(dd_len+1,sizeof(int));' : sig.r === 'string' ? 'char*o=calloc(1000001,1);' : ''}long long s=dd_now();dd_t(1);${/int\[\]|string/.test(sig.r) ? '' : sig.r === 'long' ? 'long long v=' : 'int v='}solve(${sig.p.map(carg).join(',')}${/int\[\]|string/.test(sig.r) ? ',o' : ''});dd_t(0);printf("\\n@@OK %d %lld ",i,dd_now()-s);${sig.r === 'int[]' ? 'if(dd_len>200){long long h=0;for(int j=0;j<dd_len;j++)h=(h*31+((o[j]%1000000007LL)+1000000007LL)%1000000007LL)%1000000007LL;printf("long %d %lld",dd_len,h);}else for(int j=0;j<dd_len;j++)printf(j?" %d":"%d",o[j]);' : sig.r === 'string' ? 'int l=strlen(o);if(l>200){long long h=0;for(int j=0;j<l;j++)h=(h*31+(unsigned char)o[j])%1000000007LL;printf("long %d %lld",l,h);}else printf("%s",o);' : sig.r === 'bool' ? 'printf(v?"true":"false");' : `printf("${sig.r === 'long' ? '%lld' : '%d'}",v);`}printf("\\n");fflush(stdout);}return 0;}
`;
/** The whole program that is run. Line numbers in messages stay those of the student. */
export function program(lang, sig, code) {
  if (lang === 'python') return code + PY(sig);
  if (lang === 'java') { const imp = []; const body = code.replace(/^[ \t]*import\s+[\w.*\s]+;/gm, (m) => { imp.push(m.trim()); return ''; }).replace(/^[ \t]*public\s+class\s+Solution/m, 'class Solution'); return `import java.util.*;import java.io.*;import java.math.*;import java.util.function.*;import java.util.stream.*;${imp.join('')}${JAVA(sig)}\n${body}`; }
  if (lang === 'cpp') return `#include <bits/stdc++.h>\n#include <signal.h>\n#include <unistd.h>\n#include <sys/time.h>\nusing namespace std;\n#line 1 "solution.cpp"\n${code}\n#line 1 "judge.cpp"\n${CPP(sig)}`;
  return `#define _GNU_SOURCE\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <signal.h>\n#include <unistd.h>\n#include <time.h>\n#include <sys/time.h>\n#include <limits.h>\n#include <stdbool.h>\n#include <ctype.h>\n#include <math.h>\n#line 1 "solution.c"\n${code}\n#line 1 "judge.c"\n${CC(sig)}`;
}
/** → { tests: [{ st: 'ok'|'err'|'slow'|'none', ms, v, msg }], prints } */
export function readOutput(out, count) {
  const tests = Array.from({ length: count }, () => ({ st: 'none' })), prints = [];
  for (const l of String(out || '').split(/\r?\n/)) {
    const m = /^@@(OK|ER|TL) (\d+) ?(.*)$/.exec(l); if (!m) { if (l.trim()) prints.push(l); continue; }
    const i = +m[2]; if (i >= count) continue;
    if (m[1] === 'OK') { const k = /^(\d+) ?(.*)$/.exec(m[3]); tests[i] = { st: 'ok', ms: +k[1], v: k[2].trimEnd() }; } else tests[i] = m[1] === 'ER' ? { st: 'err', msg: m[3] } : { st: 'slow' };
  }
  return { tests, prints: prints.join('\n').slice(0, 4000) };
}
/** Java messages count one line more than the student's program, because the added class stands on line 1 */
export const fixLines = (lang, text) => (lang === 'java' ? String(text).replace(/\bMain\.java:(\d+)/g, (m, n) => `Main.java:${Math.max(1, n - 1)}`) : String(text));
