// "Save for offline": the lab itself is always kept by sw.js. This says so, and loads the big parts too where a lab has some.
const ID = 'leastcount', NAME = 'LeastCount', KEEP = 'leastcount-offline-1', FAR = '', WHAT = 'Everything in it works then.', SUMS = {}, PARTS = [], PLAIN = false;
const MB = n => (n / 1e6 < 10 ? (n / 1e6).toFixed(1) : String(Math.round(n / 1e6))) + ' MB', full = u => new URL(u, import.meta.url).href, el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) if (n.startsWith('on')) e[n] = v; else if (v === true) e.setAttribute(n, ''); else if (v !== false && v != null) e.setAttribute(n, v); e.append(...k.flat().filter(x => x != null && x !== false)); return e; };
const can = 'caches' in self && 'serviceWorker' in navigator, shown = self === top, buttons = new Set();
/** Has sw.js kept the lab itself? */
const base = async () => can && !!(await navigator.serviceWorker.getRegistration())?.active;
/** Waits until it has. In Firefox and Edge as in Chrome */
const worker = async () => { await navigator.serviceWorker.register('sw.js'); return Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(new Error('worker')), 40000))]); };
/** Kept already, by this button or because the part was used before? An older offline copy does not count. */
const has = async u => { for (const n of await caches.keys()) if (n.startsWith(ID + '-') && (n === KEEP || !n.startsWith(ID + '-offline-')) && await (await caches.open(n)).match(u)) return true; return false; };
const left = async p => { const o = []; for (const [f, size, wire] of typeof p.files === 'function' ? await p.files() : p.files) if (!await has(full(f))) o.push({ url: full(f), size, wire: wire || size }); return o; };
const done = async () => { if (!await base()) return false; for (const p of PARTS) if (!p.extra && (await left(p)).length) return false; return true; };
const label = async () => { const ok = await done().catch(() => false); for (const b of buttons) b.textContent = ok ? 'Saved for offline' : 'Save for offline'; };
async function load(f, tell, signal) {
  const own = f.url.startsWith(location.origin), r = await fetch(f.url, { signal, ...(own ? { headers: { 'x-offline': '1' } } : {}) }); if (!r.ok) throw new Error('status ' + r.status);
  const rd = r.body.getReader(), parts = []; for (; ;) { const { done: end, value } = await rd.read(); if (end) break; parts.push(value); tell(value.length); }
  const b = new Blob(parts, { type: r.headers.get('content-type') || '' }); if (SUMS[f.url]) { const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', await b.arrayBuffer()))].map(x => x.toString(16).padStart(2, '0')).join(''); if (h !== SUMS[f.url]) throw new Error('changed on the way'); }
  await (await caches.open(own ? KEEP : FAR)).put(f.url, new Response(b, { headers: { 'content-type': b.type, 'content-length': b.size } }));
}
async function open() {
  const d = el('dialog', { 'aria-labelledby': 'keep-h', style: 'box-sizing:border-box;width:560px;max-width:calc(100vw - 24px);padding:20px 24px;font-size:17px;line-height:1.5' }), body = el('div'), stop = new AbortController(), here = location.host + location.pathname; let busy = false;
  const close = () => { stop.abort(); d.close(); d.remove(); label(); }, B = (t, f, main) => el('button', { type: 'button', class: main ? 'btn main' : 'btn', style: PLAIN ? 'font:inherit;font-weight:600;border:2px solid currentColor;border-radius:4px;background:#fff;color:#111;min-height:42px;padding:6px 18px;cursor:pointer' : false, onclick: f }, t), row = (...b) => el('p', { style: 'display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 0' }, b), show = (...k) => body.replaceChildren(...k.flat().filter(Boolean)), head = t => el('h2', { id: 'keep-h', tabindex: '-1', style: 'margin:0 0 8px' }, t);
  const how = [el('p', {}, 'Without internet, open ', el('b', { style: 'overflow-wrap:anywhere' }, here), ' in this same browser, with the / at the end. A bookmark is the easiest way.'), el('p', {}, 'Every browser keeps its own copy. If you change from Edge to Firefox or Chrome, save it there too. The copy is lost if you clear the browser data, and a private window doesn\'t have it.')];
  const ready = async () => { if (!PARTS.length) { show(head('Saving'), el('p', { role: 'status' }, 'One moment …')); try { await worker(); } catch { show(head('It could not be saved'), el('p', {}, navigator.onLine === false ? 'There is no internet at the moment. Try again when you are online.' : 'Reload the page and try again. If it still fails, the settings of this browser don\'t let websites keep files.'), row(B('Close', close, true))); return; } } const more = (await Promise.all(PARTS.filter(p => p.extra).map(left))).some(x => x.length); show(head('Ready for offline'), how, row(B('Close', close, true), more && B('Add more', () => start('', true)), PARTS.length > 0 && B('Remove the big parts', async () => { for (const n of await caches.keys()) if (n === FAR || n.startsWith(ID + '-offline-')) await caches.delete(n); start(); }))); body.querySelector('h2').focus(); };
  const start = async (msg, add) => {
    if (!can) { show(head('This window can\'t keep it'), el('p', {}, 'A private window (InPrivate, Incognito) keeps nothing. Open ', el('b', { style: 'overflow-wrap:anywhere' }, here), ' in a normal window and press the button there.'), row(B('Close', close, true))); return; }
    const need = await Promise.all(PARTS.map(left)), pick = PARTS.map((p, i) => ({ p, files: need[i], on: !p.extra })), open = pick.filter(x => x.files.length); if (!open.length || !add && open.every(x => x.p.extra)) return ready(); if (add) for (const x of open) x.on = true;
    const sum = () => open.filter(x => x.on).reduce((n, x) => n + x.files.reduce((m, f) => m + f.wire, 0), 0), go = B('', () => save(open.filter(x => x.on).flatMap(x => x.files)), true), draw = () => { const n = sum(); go.textContent = n ? `Save, about ${MB(n)}` : 'Nothing chosen'; go.disabled = !n; }; draw();
    show(head(`Use ${NAME} without internet`), msg && el('p', { role: 'alert', style: 'font-weight:600' }, msg), el('p', {}, WHAT), open.length === 1 && !open[0].p.extra ? el('p', {}, open[0].p.name + '.') : el('div', {}, open.map(x => el('label', { style: 'display:flex;gap:10px;align-items:flex-start;padding:6px 0;min-height:32px' }, el('input', { type: 'checkbox', checked: x.on, style: 'flex:none;width:20px;height:20px;margin:2px 0', onchange: e => { x.on = e.target.checked; draw(); } }), el('span', {}, x.p.name, ', ', MB(x.files.reduce((m, f) => m + f.wire, 0)))))), row(go, B('Not now', close))); if (msg) go.focus();
  };
  const save = async files => {
    if (busy) return; busy = true; const all = files.reduce((n, f) => n + f.size, 0); let n = 0, pc = -1; const bar = el('progress', { max: 100, value: 0, style: 'display:block;width:100%;height:18px;margin:14px 0 6px', 'aria-label': 'Saved' }), txt = el('p', { role: 'status' }, 'Starting'); show(head('Saving'), bar, txt, el('p', {}, 'Keep this page open until it is ready.'), row(B('Stop', close))); body.querySelector('h2').focus();
    try {
      navigator.storage?.persist?.().catch(() => { }); await worker().catch(() => { throw new Error('worker'); });
      for (const f of files) { let m = 0; await load(f, k => { m += k; const q = Math.min(99, Math.floor((n + Math.min(m, f.size)) / all * 100)); if (q !== pc) { pc = q; bar.value = q; if (q % 10 === 0 || txt.textContent === 'Starting') txt.textContent = `${q} % saved`; } }, stop.signal); n += f.size; }
      for (const k of await caches.keys()) if (k.startsWith(ID + '-offline-') && k !== KEEP) await caches.delete(k); busy = false; label(); ready();
    } catch (e) { busy = false; if (stop.signal.aborted) return; start(e.name === 'QuotaExceededError' ? 'This browser has no room for it. Free some space on the device and try again.' : e.message === 'worker' ? 'The browser hasn\'t finished keeping the lab itself. Reload the page and try again.' : navigator.onLine === false ? 'There is no internet at the moment. Finished files are kept, so you can go on later.' : 'The connection broke. Finished files are kept. Press Save to go on.'); }
  };
  d.append(body); d.addEventListener('cancel', e => { e.preventDefault(); close(); }); document.body.append(d); await start(); d.showModal();
}
const button = a => { const b = el('button', { type: 'button', ...a, onclick: () => open() }, 'Save for offline'); buttons.add(b); label(); return b; };
/** The part on the About page */
export const offlinePart = () => shown ? el('div', {}, el('h2', {}, 'Without internet'), el('p', {}, `After the first visit ${NAME} also opens without internet, in the same browser. ${WHAT}`), el('p', {}, button({ class: 'btn' })), el('p', {}, 'The website counts how often a lab is opened and how many experiments are tried. What you write or open here is never sent.')) : '';
if (can) navigator.serviceWorker.ready.then(label);
if (shown) document.getElementById('use')?.append(' ', button({ style: 'font:inherit;font-weight:600;color:inherit;background:none;border:0;padding:2px 6px;min-height:24px;text-decoration:underline;cursor:pointer' }));
// counts real use, only on the website itself
if (location.hostname.endsWith('zeroapi.in')) import('/lab-use.js').catch(() => { });
