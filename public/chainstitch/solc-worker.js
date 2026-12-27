// The real Solidity compiler in its own thread. It is loaded once from jsDelivr, its SHA-256 is compared, and then it is kept in the browser
(() => { const URL0 = 'https://cdn.jsdelivr.net/npm/solc@0.8.30/soljson.js', SUM = '3bb491a777f76dff9b2fe73ce29ca20e21a971b59a2f2cf8f73415424f00be06'; let run = null, busy = null;
const load = async () => {
  const at = new URLSearchParams(self.location.search).get('at') || URL0, store = await self.caches?.open('chainstitch-solc').catch(() => null); let r = await store?.match(at), old = !!r; if (!r) r = await fetch(at); if (!r.ok) throw new Error('status ' + r.status);
  const all = +r.headers.get('content-length') || 0, rd = r.clone().body.getReader(); void all; let n = 0, next = 0; const parts = []; for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; if (n > next) { postMessage({ k: 'load', n, of: 9607046 }); next = n + 3e5; } }
  const buf = await new Blob(parts).arrayBuffer(), h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join(''); if (h !== SUM) { await store?.delete(at); throw new Error('The file was changed on the way.'); } if (!old) await store?.put(at, r).catch(() => { });
  postMessage({ k: 'start' }); const M = await new Promise((ok, no) => { self.Module = { onRuntimeInitialized: () => ok(self.Module), onAbort: no, print: () => { }, printErr: () => { } }; try { (0, eval)(new TextDecoder().decode(buf)); } catch (e) { no(e); } if (self.Module.calledRun) ok(self.Module); }); const f = M.cwrap('solidity_compile', 'string', ['string', 'number', 'number']); run = s => f(s, 0, 0);
};
onmessage = async e => { const { id, json } = e.data; try { if (!run) await (busy ||= load()); postMessage({ k: 'done', id, out: json ? run(json) : '' }); } catch (x) { busy = null; postMessage({ k: 'fail', id, msg: String(x?.message || x) }); } };
})();
