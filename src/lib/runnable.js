/* Decide whether an article/tutorial code block can be opened in the Playground, and in which language.
   Kept tiny and dependency-free: it is imported by the article and tutorial pages.
   Conservative on purpose — a wrong guess is worse than no button. */

// Lines that only appear in terminal transcripts, shell scripts, SQL, YAML, Dockerfiles or diagrams.
const SHELL_LINE = /^(\$ |>>> |PS> |C:\\>|(pip|pip3|npm|npx|yarn|git|docker|kubectl|curl|sudo|apt|apt-get|brew|cd|ls|mkdir|export|ollama|uv|conda|python3?|node|deno|gcc|g\+\+|javac|java|make|cmake|nvcc|chmod|source)( |$))/m;
const SQL_LINE = /^\s*(SELECT|INSERT INTO|UPDATE \w+ SET|DELETE FROM|CREATE (TABLE|INDEX|VIEW)|ALTER TABLE|DROP TABLE|WITH \w+ AS)\b/m;
const DIAGRAM = /[┌└├│─═║╔╚]/;

export function runnableLang(code, label = '') {
  if (!code || typeof code !== 'string') return null;
  const s = code;
  if (s.length > 20000 || s.trim().split('\n').length < 2) return null;
  if (/^\s*lazy import\b/m.test(s)) return null; // Python 3.15 syntax; the playground runs 3.14
  if (/\b(sql|bash|shell|yaml|dockerfile|terminal)\b|settings\.json/i.test(label)) return null;

  // Python-only signals and C-family signals
  const cFamily = /^\s*(\/\/|\/\*)|\b(const|let|var)\s+\w+\s*=|\bfunction\s+\w+\s*\(|^\s*(public|private|protected)\s*:|\bstd::|\bconsole\.log\b|\bSystem\.out\b|^\s*#include\b/m.test(s);
  const strongPy = /^(def|class|async def)\s+\w+[^\n]*:\s*(#.*)?$|^(import\s+[\w.]+|from\s+[\w.]+\s+import\b)|^print\s*\(/m.test(s);
  if (strongPy && !cFamily && !/^(\$ |>>> )/m.test(s)) return 'python';

  if (SHELL_LINE.test(s) || SQL_LINE.test(s) || DIAGRAM.test(s)) return null;

  const cMain = /\bint\s+main\s*\(/.test(s);
  const cppMarker = /#include\s*<(iostream|iomanip|vector|string|map|set|memory|algorithm|thread|mutex|fstream|sstream|unordered_map|queue|stack|list|array|cmath|cstring|stdexcept|exception|typeinfo|utility|functional|numeric|chrono|atomic|optional|variant)>|\bstd::|\bcout\s*<<|\busing namespace std\b/;
  // Several languages side by side ("C++ / Java / Python") are for reading, not running.
  if (/^\s*(\/\/|#)\s*=+\s*(C\+\+|Java|Python)\b/m.test(s)) return null;
  if (cMain && (cppMarker.test(s) || /\bclass\s+\w+[\s\S]*?\b(public|private|protected)\s*:/.test(s))) return 'cpp';
  if (cMain && /#include\s*<\w+\.h>|\bprintf\s*\(/.test(s)) return 'c';
  if (/\bpublic\s+static\s+void\s+main\s*\(\s*String/.test(s)) return 'java';
  if (cMain || /^\s*#include\b/m.test(s)) return null; // a C/C++ fragment without a usable main

  // JavaScript / TypeScript: must print something and must not need a browser, Node modules or JSX
  if (/\bconsole\.log\s*\(/.test(s) && /\b(const|let|var|function)\b|=>/.test(s) && !/^\s*(def|import|from)\s/m.test(s)) {
    if (/\brequire\s*\(|^\s*import\s.+\sfrom\s|<\/?[A-Za-z][\w.]*[\s/>]|\b(document|window|localStorage|fetch|process\.env)\b/m.test(s)) return null;
    return /:\s*(string|number|boolean|void|any|unknown)\b|\binterface\s+\w+|\btype\s+\w+\s*=/.test(s) ? 'typescript' : 'javascript';
  }

  // Python: a Python-only construct, and nothing from the C family
  const py = /^\s*(def|class)\s+\w+[^\n]*:\s*(#.*)?$|^\s*(import\s+[\w.]+|from\s+[\w.]+\s+import\b)|\bprint\s*\(/m.test(s);
  if (py && !cFamily) return 'python';
  return null;
}

/* Build /playground#s=<token> (same format as the Playground's Share button, decoded there). */
const b64url = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };

export async function playgroundLink({ lang, code, stdin = '' }) {
  const bytes = new TextEncoder().encode(JSON.stringify({ l: lang, c: code, i: stdin || undefined }));
  if (typeof CompressionStream !== 'undefined') {
    try {
      const cs = new CompressionStream('deflate-raw');
      const w = cs.writable.getWriter(); w.write(bytes); w.close();
      const out = new Uint8Array(await new Response(cs.readable).arrayBuffer());
      return `/playground#s=z.${b64url(out)}`;
    } catch { /* fall through */ }
  }
  return `/playground#s=p.${b64url(bytes)}`;
}
