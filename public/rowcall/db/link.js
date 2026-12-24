// The page's side of the two workers. A call that takes too long ends the worker. The database is then built again from what was typed.
function side(url, slow) {
  let w = null, n = 0, wait = new Map(), up = null, base = null, log = []; const told = (s, o = {}) => Object.assign(new Error(s), { told: true, ...o });
  const start = () => { up = new Promise((ok, no) => { w = new Worker(new URL(url, import.meta.url), { type: 'module' }); w.onmessage = e => { const d = e.data; if (d.ready) { ok(); return; } const p = wait.get(d.id); if (!p) return; wait.delete(d.id); clearTimeout(p.t); d.bad !== undefined ? p.no(told(d.bad, { kind: d.kind })) : p.ok(d.ok); }; w.onerror = e => { e.preventDefault?.(); no(told('The database could not start. Check the connection and open the page again.')); }; }); up.catch(() => { w = null; }); return up; };
  const send = (f, a, ms) => new Promise((ok, no) => { const id = ++n, t = setTimeout(async () => { wait.delete(id); w.terminate(); for (const p of wait.values()) { clearTimeout(p.t); p.no(told('Stopped.')); } wait = new Map(); { const ready = start(); if (base) { up = ready.then(() => send('load', { ...base, log }, slow)); up.catch(() => { }); } } no(told(f === 'load' ? 'The database did not open in time. Check the connection and try again.' : `This was stopped after ${ms / 1000} seconds. Does every table have a join condition?`, { slow: true })); }, ms); wait.set(id, { ok, no, t }); w.postMessage({ id, f, a }); });
  return { async call(f, a, ms = 8000) { if (!w) start(); await up; if (f === 'load') { base = { ...a, log: undefined }; log = a.log || []; ms = Math.max(ms, slow); } const r = await send(f, a, ms); if (f === 'run' && r.changed) log.push(a.sql); if (f === 'snap' && r) { base = r; log = []; } return r; }, log: () => log };
}
const SIDES = { lite: side('./worker.js', 20000), pg: side('../pg/worker.js', 120000) }; let now = 'lite';
/** Which engine answers: 'lite' or 'pg' */
export const use = e => { now = e; };
export const call = (f, a, ms) => SIDES[now].call(f, a, ms), lite = (f, a, ms) => SIDES.lite.call(f, a, ms), history = () => SIDES[now].log();
