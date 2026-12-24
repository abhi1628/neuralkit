// src/lib/errorDoctor.js: finds out which known error a pasted message is. Rules only, no AI, nothing leaves the browser.
//   diagnose(text, { lang }) → { lang, items: [{ entry, caps, line, col, raw, warning }], unknown, rest }
//   items[0] is the one to repair first. `rest` counts further messages, which often disappear with the first one.
import { ERRORS } from '../data/errors/index.js';

const FAMILY = { c: 'c', cpp: 'c', javascript: 'js', typescript: 'js', sql: 'sql', plsql: 'sql' };
export const family = (l) => FAMILY[l] || l;

/** Quotes and colour codes differ between terminals. This makes them equal. */
export function clean(text) {
  return String(text || '').slice(0, 60000).split(/\r\n?|\n/).map((l) => l.slice(0, 700)).join('\n') // very long lines would make the rules slow
    // eslint-disable-next-line no-control-regex
    .replace(/\u001b\[[0-9;?]*[A-Za-z]/g, '').replace(/\u00a0/g, ' ')
    .replace(/[‘’]/g, "'").replace(/``([^`'\n]+)''/g, "'$1'").replace(/`([^`'\n]+)'/g, "'$1'")
    // other programs that show the same messages: Dev-C++, Code::Blocks, Turbo C++, Visual Studio, IntelliJ, MySQL Workbench, phpMyAdmin
    .replace(/^(\d+)\s+(\d+)\s+\S.*?([^\\/\s]+\.(?:c|cpp|cc|h))\s+\[(Error|Warning)\] /gim, (m, l, c, f, k) => `${f}:${l}:${c}: ${k.toLowerCase()}: `).replace(/\[(Error|Warning)\] /g, (m, k) => `${k.toLowerCase()}: `)
    .replace(/^\s*(?:\S.*?[\\/])?([^\\/|\s]+\.\w+)\|(\d+)\|/gm, '$1:$2: ')
    .replace(/^\s*(Error|Warning) (?:\S*[\\/])?([\w~]+\.(?:c|cpp)) (\d+): /gim, (m, k, f, l) => `${f}:${l}: ${k.toLowerCase()}: `)
    .replace(/^\s*(?:\S.*?[\\/])?([\w.-]+\.(?:c|cpp|cc|h))\((\d+)(?:,(\d+))?\)\s*: (fatal error|error|warning) (C\d+): /gim, (m, f, l, c, k, n) => `${f}:${l}:${c ? `${c}:` : ''} ${k.toLowerCase()}: ${n} `)
    .replace(/^\s*java: /gm, 'error: ').replace(/\bError Code: (\d{4})\.? /g, 'ERROR $1: ').replace(/^\s*#(\d{4}) - /gm, 'ERROR $1: ').replace(/^(\w[\w.]*(?:Error|Exception): )(\d{4}) \((\w{5})\): /gm, 'ERROR $2 ($3): ');
}

const SIGNS = [
  ['verilog', /\.s?vh?[:(]\d+|I give up\.|\bvlog-\d+|Icarus|\[(?:Synth|VRFC|XSIM) /],
  ['plsql', /PLS-\d{5}|ORA-(?:01403|01422|06502|06512|06550|04091|01476)/],
  ['sql', /ORA-\d{5}|\bERROR \d{4}\b|You have an error in your SQL|^(?:psql:[^\n]*)?\s*ERROR:\s{1,2}\S|no such (?:table|column):|constraint failed:|\bSQLSTATE\b|near "[^"]*": syntax error$|^Msg \d+, Level \d+|\bjava\.sql\.SQL|\bpsycopg|relation "[^"]+" does not exist/m],
  ['typescript', /\bTS\d{4,5}\b|\bts\(\d{4,5}\)|\.tsx?[:(]\d+/],
  ['python', /Traceback \(most recent call last\)|^\s*File "[^"]+", line \d+/m],
  ['java', /Exception in thread "|\.java:\d+|^\s*at [\w.$/@]+\([\w$]+\.java|java\.(?:lang|util|io)\.|Unresolved compilation problem|Could not find or load main class|error: (?:cannot find symbol|class, interface)/m],
  ['8086', /error A\d{4}\b|\.asm\(\d+\)/i],
  ['cpp', /\.(?:cpp|cc|cxx|hpp):\d+|\bstd::|terminate called|\[-fpermissive\]|in this scope|vtable for/],
  ['c', /\.[ch]:\d+(?::\d+)?:|undefined reference to|Segmentation fault|stack smashing|\(core dumped\)|<stdin>:\d+:\d+: (?:error|warning)/],
  ['javascript', /Uncaught |\bat [^\n]*\.[mc]?js:\d+|\.(?:html?|[mc]?js):\d+|Node\.js v\d|(?:ReferenceError|RangeError): /],
  ['cisco', /^(?:\S+[#>][^\n]*)?\s*% ?(?:Invalid|Incomplete|Ambiguous|Bad|Unknown|Unrecognized)|^%[A-Z][A-Z0-9_]*-\d-|line protocol is|Translating "/m],
];
export const detectLang = (text) => (SIGNS.find(([, re]) => re.test(text)) || [''])[0];

const PY_LAST = /^(?:[\w.]+\.)?([A-Z]\w*(?:Error|Exception|Interrupt|Iteration|Exit|Warning))\b(?::|$)/;

/** Cuts the text into single messages, each with its line number */
function split(text, lang) {
  const L = text.split('\n'), out = [];
  if (lang === 'python') {
    let at = -1; L.forEach((l, i) => { if (PY_LAST.test(l.trim())) at = i; });
    if (at < 0) return [{ raw: text }];
    let from = 0; for (let i = at; i >= 0; i--) if (/^\s*Traceback \(most recent/.test(L[i])) { from = i; break; }
    const seen = [...L.slice(from, at + 1).join('\n').matchAll(/File "([^"]+)", line (\d+)/g)], own = seen.filter((m) => !/site-packages|dist-packages|[\\/]lib[\\/]python|<frozen|^\/lib\/|_pyodide/i.test(m[1]));
    const m = own.at(-1) || seen.at(-1);
    return [{ raw: L.slice(at).join('\n').trim(), all: text, line: m ? +m[2] : 0 }];
  }
  if (lang === 'java' && !/\.java:\d+: (?:error|warning)/.test(text)) {
    let at = L.findIndex((l) => /(?:Exception|Error)\b/.test(l)); L.forEach((l, i) => { if (/^\s*Caused by:/.test(l)) at = i; });
    if (at < 0) return [{ raw: text }];
    const frame = [...L.slice(at).join('\n').matchAll(/\bat (?:[\w.]+\/)?([\w.$]+)\.[\w$<>]+\(([\w$]+)\.java:(\d+)\)/g)].find((m) => !/^(?:java|javax|jdk|sun|com\.sun)\./.test(m[1]));
    return [{ raw: L.slice(at, at + 3).join('\n'), all: text, line: frame ? +frame[3] : 0 }];
  }
  // compilers: file:line:col: error: …   or   file.asm(9) : error A2022: …
  const head = /^(?:[^\s:()]*[^\s:]:)?(\d+):(?:(\d+):)? ?(?:(fatal error|error|warning|note|sorry): )?(.*)$/, mas = /^[^\s()]+\((\d+)\) ?: ?(?:fatal )?(error|warning) (?:A\d{4}|TS\d+)/i, tsc = /^[^\s()]+\((\d+),(\d+)\): (error|warning) TS\d+/;
  if (['c', 'cpp', 'java', 'verilog', '8086', 'typescript', ''].includes(lang)) {
    let cur = null; const push = (o) => { cur = o; out.push(o); };
    for (const l of L) {
      let m;
      if ((m = tsc.exec(l))) push({ raw: l, line: +m[1], col: +m[2], warning: /warning/i.test(m[3]) });
      else if ((m = mas.exec(l))) push({ raw: l, line: +m[1], warning: /warning/i.test(m[2]) });
      else if (/^(?:[^\s:()]+|[A-Za-z]:[^\s:()]+):\d+:/.test(l) && (m = head.exec(l)) && (m[3] || lang === 'verilog')) {
        if (m[3] === 'note') { if (cur) cur.raw += '\n' + l; } else push({ raw: `${m[3] ? `${m[3].replace('fatal error', 'fatal error')}: ` : ': '}${m[4]}`, line: +m[1], col: +(m[2] || 0), warning: m[3] === 'warning' });
      } else if (/undefined reference to|multiple definition of|Segmentation fault|core dumped|\*\*\* |^terminate called|double free|^TS\d+/.test(l)) push({ raw: l, line: 0 });
      else if (cur) cur.raw += '\n' + l;
    }
    if (out.length) { // Deno and tsc -p print the place below the message
      for (const o of out) if (!o.line) { const m = /(?:file:\/\/|at )[^\s]*?\.[mc]?[tj]sx?:(\d+):(\d+)/.exec(o.raw); if (m) { o.line = +m[1]; o.col = +m[2]; } }
      return out;
    }
  }
  if (lang === 'cisco') { for (const l of L) if (/%|line protocol|Translating "/.test(l)) out.push({ raw: l }); if (out.length) return out; }
  if (lang === 'sql' || lang === 'plsql') {
    const heads = L.flatMap((l, i) => (/\bERROR \d{4}|ERROR: |ORA-\d{5}|PLS-\d{5}|no such |constraint failed|syntax error/.test(l) ? [i] : []));
    heads.forEach((i, k) => { const raw = L.slice(i, heads[k + 1] ?? L.length).join('\n'), m = /near '[^']*' at line (\d+)|LINE (\d+):|line (\d+), column/.exec(raw); out.push({ raw, line: m ? +(m[1] || m[2] || m[3]) : 0 }); });
    // Oracle puts a frame around the real message
    const real = out.filter((o) => !/^\s*ORA-(?:06550|06512|04088)/.test(o.raw)); if (real.length) { if (!real[0].line) real[0].line = out.find((o) => o.line)?.line || +(/^ERROR at line (\d+): *$|ORA-06512: at (?:"[^"]*", )?line (\d+)/m.exec(text)?.slice(1).find(Boolean) || 0); return real; }
    if (out.length) return out;
    const m = /LINE (\d+):/.exec(text); if (m) return [{ raw: text, line: +m[1] }];
  }
  const js = /(?:\.(?:[mc]?[jt]sx?|html?)|<anonymous>|script|VM\d+):(\d+)(?::(\d+))?/.exec(text);
  return [{ raw: text, line: js && family(lang) !== 'c' ? +js[1] : 0, col: js?.[2] ? +js[2] : 0 }];
}

function match(raw, lang) {
  let best = null;
  for (const [i, e] of ERRORS.entries()) {
    if (lang && family(e.lang) !== family(lang)) continue;
    if (e.unless?.test(raw)) continue;
    for (const re of e.re) {
      const m = re.exec(raw); if (!m) continue;
      const score = (e.general ? 0 : 100) + (e.symptom ? -50 : 0) + (e.lang === lang ? 10 : 0) - m.index / 1e4 - i / 1e6;
      if (!best || score > best.score) best = { score, entry: e, caps: { ...m.groups } };
      break;
    }
  }
  return best;
}

export function diagnose(input, { lang: hint = '' } = {}) {
  const text = clean(input).trim(), seen = detectLang(text), lang = seen && !(hint && family(hint) === family(seen)) ? seen : hint || seen;
  if (!text) return { lang: '', items: [], unknown: [], rest: 0 };
  const parts = split(text, lang), known = [], unknown = [];
  for (const p of parts) { const b = match(p.raw, lang) || (p.all && match(p.all, lang)) || (/^(?:java|python)$/.test(lang) && /sql|jdbc/i.test(text) ? match(text, 'sql') : null); if (b) known.push({ ...p, entry: b.entry, caps: b.caps }); else unknown.push(p); }
  // A wrong guess of the language must not hide a known message
  if (!known.length && !seen) { const b = match(text, ''); if (b) known.push({ raw: text, line: parts[0]?.line || 0, entry: b.entry, caps: b.caps }); }
  known.sort((a, b) => (a.warning ? 1 : 0) - (b.warning ? 1 : 0) || (a.entry.cascade ? 1 : 0) - (b.entry.cascade ? 1 : 0)); // the sort keeps the order otherwise
  const errors = parts.filter((p) => !p.warning), first = known[0], early = first && errors.length && unknown[0] === errors[0] && unknown[0].raw.trim() && /error/i.test(unknown[0].raw) && !['python', 'java', 'javascript'].includes(lang);
  const items = []; for (const k of known) if (!items.some((o) => o.entry === k.entry && o.line === k.line)) items.push(k);
  return { lang: first?.entry.lang && (!lang || family(lang) !== family(first.entry.lang)) ? first.entry.lang : lang, items, unknown: early || !first ? unknown : [], rest: Math.max(0, errors.length - 1) };
}

const value = (caps, k) => (caps?.[k] == null ? '' : String(caps[k]).trim().replace(/`/g, "'").slice(0, 160));
/** Fills {names} with the words of the message */
export const fill = (text, caps = {}) => String(text).replace(/\{([a-z]\w*)\}/g, (m, k) => value(caps, k) || 'x').replace(/\b([Aa]) (`[aeio])/g, '$1n $2');
/** What the message means here */
export function meaning(entry, caps) {
  const need = (s) => [...s.matchAll(/\{([a-z]\w*)\}/g)].map((m) => m[1]), ok = (s) => need(s).every((k) => value(caps, k));
  const S = entry.say.split(/(?<=[.!?]) (?=[A-Z`'])/).filter(ok).join(' ');
  return fill(S || entry.short, caps);
}
/** The reasons, with the names of the message or a neutral x */
export const reasons = (entry, caps) => entry.why.map((w) => fill(w, caps));

const PY_TYPES = new Set('ArithmeticError AssertionError AttributeError BlockingIOError BrokenPipeError BufferError ConnectionError ConnectionRefusedError EOFError FileExistsError FileNotFoundError FloatingPointError ImportError IndentationError IndexError IsADirectoryError KeyError KeyboardInterrupt LookupError MemoryError ModuleNotFoundError NameError NotADirectoryError NotImplementedError OSError OverflowError PermissionError ProcessLookupError RecursionError ReferenceError RuntimeError StopIteration SyntaxError SystemError TabError TimeoutError TypeError UnboundLocalError UnicodeDecodeError UnicodeEncodeError UnicodeError ValueError ZeroDivisionError'.split(' '));
/** Only the public kind of an unknown error, such as python-OverflowError or ORA-00054. Never any text of the visitor. */
export function kindOf(text, lang) {
  const t = clean(text), code = /\b(?:ORA-\d{5}|PLS-\d{5}|TS\d{4,5}|A2\d{3})\b/.exec(t) || /\bERROR (\d{4})\b/.exec(t);
  if (code) return code[0].replace(/\s/g, '-');
  const py = [...t.matchAll(/^\s*([A-Z]\w+)(?::|$)/gm)].map((m) => m[1]).filter((n) => PY_TYPES.has(n)).at(-1);
  return py && (lang === 'python' || !lang) ? `python-${py}` : lang || 'other';
}
