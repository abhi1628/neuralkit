// src/lib/highlight.js — tiny syntax highlighter for Python, C, C++, Java, JavaScript and TypeScript.
// Output text content is IDENTICAL to the source (only <span class="pgt-…"> wrappers are added), so the
// playground's overlay editor stays aligned. Also used for code blocks in articles and tutorials.
// Colours: .pgt-kw / ty / bi / fn / str / num / com / pp — see CODE_TOKEN_CSS.

const set = (s) => new Set(s.split(/\s+/).filter(Boolean));
const KW = {
  python: set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case'),
  c: set('auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while'),
  cpp: set('auto break case catch class const constexpr continue default delete do else enum explicit extern false for friend goto if inline namespace new noexcept nullptr operator override private protected public return sizeof static struct switch template this throw true try typedef typename union using virtual volatile while final'),
  java: set('abstract assert break case catch class const continue default do else enum extends final finally for goto if implements import instanceof interface native new package private protected public return static strictfp super switch synchronized this throw throws transient try volatile while var record true false null'),
  javascript: set('async await break case catch class const continue debugger default delete do else export extends finally for from function if import in instanceof let new of return static super switch this throw try typeof var void while with yield true false null undefined'),
};
KW.typescript = new Set([...KW.javascript, ...set('interface type enum implements private public protected readonly abstract namespace declare as keyof is satisfies infer')]);
const TY = {
  python: set('int str float bool list dict set tuple bytes object type'),
  c: set('char double float int long short signed unsigned void size_t FILE bool'),
  cpp: set('bool char double float int long short signed unsigned void size_t string vector map set unordered_map unordered_set pair queue stack deque array'),
  java: set('boolean byte char double float int long short void String Integer Double Long Boolean Character Object Math System Scanner List ArrayList Map HashMap Set HashSet'),
  javascript: set('Array Object String Number Boolean Map Set Promise Date Math JSON Symbol Error'),
  typescript: set('Array Object String Number Boolean Map Set Promise Date Math JSON Symbol Error string number boolean any unknown never void object'),
};
const BI = {
  python: set('print input len range enumerate zip map filter sum min max abs sorted reversed isinstance open round super self'),
  c: set('printf scanf puts gets fgets getchar putchar malloc calloc free strlen strcpy strcmp strcat sqrt pow main'),
  cpp: set('cout cin cerr endl getline main sort swap min max'),
  java: set('main println print printf'),
  javascript: set('console log require module process'),
  typescript: set('console log require module process'),
};

/** Words offered as completions in the editor: keywords, common types and built-ins for each language. */
export function completionWords(lang) {
  const out = [];
  const add = (set, type) => { if (set) for (const w of set) out.push({ label: w, type }); };
  add(KW[lang], 'keyword'); add(TY[lang], 'type'); add(BI[lang], 'function');
  return out;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const isIdStart = (c) => /[A-Za-z_$]/.test(c);
const isIdChar = (c) => /[A-Za-z0-9_$]/.test(c);

export function highlight(code, lang) {
  const py = lang === 'python';
  const cLike = !py;
  const hasPP = lang === 'c' || lang === 'cpp';
  const hasTpl = lang === 'javascript' || lang === 'typescript';
  const kw = KW[lang] || new Set(), ty = TY[lang] || new Set(), bi = BI[lang] || new Set();
  const n = code.length;
  let out = '';
  let i = 0;
  let lineStart = true;
  const emit = (cls, text) => { out += cls ? `<span class="pgt-${cls}">${esc(text)}</span>` : esc(text); };

  while (i < n) {
    const c = code[i];
    if (c === '\n') { out += '\n'; i++; lineStart = true; continue; }
    if (c === ' ' || c === '\t' || c === '\r') { out += c; i++; continue; }

    // preprocessor
    if (hasPP && lineStart && c === '#') {
      let j = i; while (j < n && code[j] !== '\n') j++;
      emit('pp', code.slice(i, j)); i = j; continue;
    }
    lineStart = false;

    // comments
    if (py && c === '#') { let j = i; while (j < n && code[j] !== '\n') j++; emit('com', code.slice(i, j)); i = j; continue; }
    if (cLike && c === '/' && code[i + 1] === '/') { let j = i; while (j < n && code[j] !== '\n') j++; emit('com', code.slice(i, j)); i = j; continue; }
    if (cLike && c === '/' && code[i + 1] === '*') {
      let j = code.indexOf('*/', i + 2); j = j === -1 ? n : j + 2;
      // keep newlines outside spans' mismatch-free: spans may contain newlines (fine for <pre>)
      emit('com', code.slice(i, j)); i = j; continue;
    }

    // strings
    if (c === '"' || c === "'" || (hasTpl && c === '`')) {
      if (py && (code.startsWith('"""', i) || code.startsWith("'''", i))) {
        const q = code.slice(i, i + 3); let j = code.indexOf(q, i + 3); j = j === -1 ? n : j + 3;
        emit('str', code.slice(i, j)); i = j; continue;
      }
      let j = i + 1;
      while (j < n) {
        if (code[j] === '\\') { j += 2; continue; }
        if (code[j] === c) { j++; break; }
        if (code[j] === '\n' && c !== '`') break;
        j++;
      }
      if (j > n) j = n;
      emit('str', code.slice(i, j)); i = j; continue;
    }

    // numbers
    if (/[0-9]/.test(c) && !(i > 0 && isIdChar(code[i - 1]))) {
      const m = /^(0[xX][0-9a-fA-F]+|0[bB][01]+|\d+(?:_\d+)*\.?\d*(?:[eE][+-]?\d+)?[fFlLuU]*)/.exec(code.slice(i, i + 40));
      if (m) { emit('num', m[0]); i += m[0].length; continue; }
    }

    // identifiers
    if (isIdStart(c)) {
      let j = i + 1; while (j < n && isIdChar(code[j])) j++;
      const w = code.slice(i, j);
      let k = j; while (k < n && (code[k] === ' ' || code[k] === '\t')) k++;
      let cls = '';
      if (kw.has(w)) cls = 'kw';
      else if (ty.has(w)) cls = 'ty';
      else if (bi.has(w)) cls = 'bi';
      else if (code[k] === '(') cls = 'fn';
      else if (/^[A-Z][a-zA-Z0-9]*[a-z][a-zA-Z0-9]*$/.test(w)) cls = 'ty';
      emit(cls, w); i = j; continue;
    }

    emit('', c); i++;
  }
  return out;
}
