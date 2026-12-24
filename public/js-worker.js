/* public/js-worker.js: runs a small JavaScript program for Error Doctor, away from the page.
 * in:  { id, code }   out: { id, ok, out, err }. The page stops the worker after a few seconds. */
(() => { // nothing here may collide with a name in the program
const show = (v, inside) => {
  if (typeof v === 'string') return inside ? `'${v}'` : v;
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (Array.isArray(v)) return v.length ? `[ ${v.map((x) => show(x, true)).join(', ')} ]` : '[]';
  if (v && typeof v === 'object') { const k = Object.entries(v); return k.length ? `{ ${k.map(([a, b]) => `${a}: ${show(b, true)}`).join(', ')} }` : '{}'; }
  return typeof v === 'function' ? `[Function: ${v.name || 'anonymous'}]` : String(v);
};
self.onmessage = async ({ data: { id, code } }) => {
  const out = []; let err = '', wait;
  const place = (e) => { const m = /main\.js:(\d+)(?::(\d+))?/.exec(e?.stack || ''); return `${e?.name || 'Error'}: ${e?.message ?? e}${m ? `\n    at main.js:${m[1]}${m[2] ? `:${m[2]}` : ''}` : ''}`; };
  const end = () => self.postMessage({ id, ok: !err, out: out.join('\n').slice(0, 20000), err });
  self.console = Object.fromEntries(['log', 'info', 'warn', 'error', 'debug'].map((k) => [k, (...a) => { if (out.length < 2000) out.push(a.map((x) => show(x)).join(' ')); }]));
  self.onunhandledrejection = (e) => { e.preventDefault(); err ||= place(e.reason); clearTimeout(wait); end(); };
  self.onerror = (m, f, l, c, e) => { err ||= e ? place(e) : String(m); clearTimeout(wait); end(); return true; };
  try { (0, eval)(`${code}\n//# sourceURL=main.js`); } catch (e) { err = place(e); end(); return; }
  wait = setTimeout(end, 350); // timers and promises of short programs
};
})();
