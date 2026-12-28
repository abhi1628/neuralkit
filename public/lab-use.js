// Counts how often a virtual lab is opened and how many experiments are tried. It sends the name of the lab and two numbers, nothing else.
// An experiment counts when Run is pressed. In a lab without Run it counts once, when somebody works with an experiment that has been opened.
const lab = location.pathname.split('/')[1], RUN = ['rowcall', 'chainstitch', 'losscurve', 'bigoak', 'lockstep', 'tapehead', 'parsetree', 'busstop', 'regwire'].includes(lab);
const mine = () => { try { return localStorage.getItem('zeroapi-owner') === '1'; } catch { return false; } };
if (self === top && !navigator.webdriver && !mine()) {
  let open = 0, runs = 0, seen = false, fresh = true, last = -1e9, timer = 0, sent = false;
  const send = () => { clearTimeout(timer); timer = 0; if (!open && !runs) return; const n = Math.min(20, runs), b = JSON.stringify({ lab, open, runs: n }); if (navigator.onLine === false) return; if (navigator.sendBeacon?.('/api/lab-use', b)) { open = 0; runs -= n; sent = true; } };
  const later = () => { timer ||= setTimeout(send, sent ? 20000 : 4000); }, tried = () => { const t = performance.now(); if (t - last < 3000) return; last = t; runs++; later(); };
  const first = () => { if (seen) return; seen = true; let old = 0; try { old = +sessionStorage.getItem('lab-open-' + lab) || 0; sessionStorage.setItem('lab-open-' + lab, String(Date.now())); } catch { /* private window */ } if (Date.now() - old > 18e5) { open = 1; later(); } };
  // some boards redraw themselves under the finger and never give a click, so a press is enough there
  addEventListener('pointerdown', e => { if (!e.isTrusted) return; first(); const t = e.target instanceof Element ? e.target : null; if (!RUN && fresh && t?.closest('#main') && !t.closest('a, nav')) { fresh = false; tried(); } }, true);
  addEventListener('click', e => { if (!e.isTrusted) return; first(); const b = RUN && e.target instanceof Element && e.target.closest('#run'); if (b && !/stop/i.test(b.textContent)) tried(); }, true);
  addEventListener('keydown', e => { if (!e.isTrusted) return; first(); if (RUN && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) tried(); }, true);
  addEventListener('hashchange', () => { if (/^#(run|show|ant|log|open)-/.test(location.hash)) fresh = true; });
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') send(); }); addEventListener('pagehide', send);
}
