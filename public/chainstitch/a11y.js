// Keyboard and screen-reader support. The same file is used by RegWire, BusStop, PatchCord, ProbeTip, CaseTrail, RowCall, PullThread, LockStep, TapeHead, BigOak, LossCurve, ParseTree and ChainStitch.
//  • Tabs work with the arrow keys and are tied to their panels.
//  • Panels are redrawn often. If the button in use disappears, focus goes to its new copy, not to the top of the page.
//  • Anything that scrolls can be scrolled with the keyboard.
//  • Links that change the page move focus to the new heading.
const $$ = (s, e = document) => [...e.querySelectorAll(s)], CAN = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea,summary,[tabindex]:not([tabindex="-1"]),[contenteditable=true]';
const seen = e => !!e && e.isConnected && e.getClientRects().length > 0, phone = matchMedia('(max-width:900px)'); let kb = false;
const mode = on => { kb = on; document.body.classList.toggle('by-keys', on); }; export const byKeyboard = () => kb;
addEventListener('keydown', e => { if (!['Control', 'Meta', 'Alt', 'Shift'].includes(e.key)) mode(true); }, true); addEventListener('pointerdown', () => mode(false), true);

// A quiet voice: text that only a screen reader reads out.
let voice, vt; export function say(s) { if (!voice) { voice = document.createElement('div'); voice.className = 'sr'; voice.setAttribute('role', 'status'); document.body.append(voice); } clearTimeout(vt); voice.textContent = ''; vt = setTimeout(() => { voice.textContent = s; }, 60); }

/* ── tabs ── */
const paneOf = t => { const d = t.dataset; return document.getElementById('pane') || document.getElementById(d.i ? 'ipane' : d.n ? 'npane' : d.r || d.t || (/^t-/.test(t.id) ? 'ed' : '')); };
function tabs() { for (const l of $$('[role=tablist]')) { const T = $$('[role=tab]', l), on = T.find(t => t.getAttribute('aria-selected') === 'true') || T[0]; T.forEach(t => { const p = paneOf(t); if (!t.id) t.id = 'tab-' + (t.dataset.i || t.dataset.n || t.dataset.r || t.dataset.t); t.tabIndex = t === on ? 0 : -1; if (p) { t.setAttribute('aria-controls', p.id); if (!p.hasAttribute('role')) p.setAttribute('role', 'tabpanel'); if (t === on || p.id !== 'ed' && p.id !== 'ipane' && p.id !== 'npane') p.setAttribute('aria-labelledby', t.id); } }); } }
addEventListener('keydown', e => { const t = e.target.closest?.('[role=tab]'); if (!t || e.ctrlKey || e.metaKey || e.altKey) return; const T = $$('[role=tab]', t.closest('[role=tablist]')).filter(x => seen(x) && !x.disabled), i = T.indexOf(t), n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: T.length - 1 }[e.key]; if (n === undefined) return; e.preventDefault(); const x = T[(n + T.length) % T.length]; x.click(); x.focus(); });

/* ── keep the place when a panel is redrawn ── */
const list = a => $$(CAN, a).filter(seen), name = e => (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 80), key = e => e.id ? '#' + e.id : ['d', 'n', 'v', 's', 'k'].filter(k => e.dataset?.[k]).map(k => k + e.dataset[k]).join();
const note = e => { const up = []; for (let a = e.parentElement; a; a = a.parentElement) if (a.id || a === document.body) up.push([a, list(a).indexOf(e), list(a).length]); return { e, tag: e.tagName, key: key(e), name: name(e), up }; };
let past = []; document.addEventListener('focusin', e => { if (e.target === document.body || past.at(-1)?.e === e.target) return; past.push(note(e.target)); if (past.length > 6) past.shift(); });
function find(p) { if (seen(p.e) && !p.e.disabled) return p.e; for (const [a, i, n] of p.up) { const A = a.isConnected ? a : a.id && document.getElementById(a.id); if (!A || !seen(A)) continue; const l = list(A), same = l.filter(x => x.tagName === p.tag); const hit = p.key && same.find(x => key(x) === p.key) || (l.length === n && l[i]?.tagName === p.tag ? l[i] : null) || same.find(x => name(x) === p.name); if (hit) return hit; if (A !== document.body && l.length) return l[Math.min(Math.max(i, 0), l.length - 1)]; } return null; }
let due = 0; const keep = () => { if (due) return; due = requestAnimationFrame(() => { due = 0; if (!kb || !past.length || document.activeElement && document.activeElement !== document.body) return; for (let i = past.length - 1; i >= 0; i--) { const x = find(past[i]); if (x) { x.focus({ preventScroll: i === past.length - 1 }); return; } } }); };

/* ── a link that opens another page inside the tool ── */
export function heading() { const b = $$('main,[role=main]').find(seen), t = b?.querySelector('h1') || b; if (!t) return; t.tabIndex = -1; t.focus({ preventScroll: t.classList.contains('sr') }); }
document.addEventListener('click', e => { const a = e.target.closest?.('a[href^="#"]'); if (!a || !kb || e.ctrlKey || e.metaKey) return; if (a.classList.contains('skip')) { e.preventDefault(); e.stopImmediatePropagation(); heading(); return; } if (a.closest('.toc') && a.hasAttribute('aria-current') && phone.matches) return; setTimeout(heading, 60); }, true);

/* ── scrolling, empty table corners, the chapter list on phones, printed drawings ── */
const BOX = '.pane,.draw,.hist,pre,figure,.tw,.scrl,.scr,.gridw,.sol,.pic,#why,#info,#out,#map,#card,#job,#packet,.steps,.fr,#regs,.bs,.gridw,.lst,#checks';
function boxes() {
  for (const e of $$(BOX)) { if (!seen(e)) continue; const c = getComputedStyle(e), over = (/auto|scroll/.test(c.overflowX) && e.scrollWidth > e.clientWidth + 1) || (/auto|scroll/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 1), own = e.dataset.sc === '1'; if (over && !e.hasAttribute('tabindex') && !e.querySelector(CAN)) { e.tabIndex = 0; e.dataset.sc = '1'; if (!e.hasAttribute('role') && !e.hasAttribute('aria-label') && e.tagName !== 'FIGURE' && e.tagName !== 'ASIDE') { e.setAttribute('role', 'group'); e.setAttribute('aria-label', e.tagName === 'PRE' || e.classList.contains('sol') ? 'Code, scrolls' : 'Table, scrolls'); e.dataset.sc2 = '1'; } } else if (own && !over && document.activeElement !== e) { e.removeAttribute('tabindex'); delete e.dataset.sc; if (e.dataset.sc2) { e.removeAttribute('role'); e.removeAttribute('aria-label'); delete e.dataset.sc2; } } }
  for (const t of $$('th')) if (!t.textContent.trim() && !t.children.length) { const s = document.createElement('span'); s.className = 'sr'; s.textContent = 'Item'; t.append(s); }
  for (const t of $$('.toc h2')) if (t.onclick) { { let b = t.querySelector('button'); if (phone.matches) { if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'cellb'; b.append(...t.childNodes); t.append(b); } b.setAttribute('aria-expanded', t.parentElement.classList.contains('open')); } else if (b) t.replaceChildren(...b.childNodes); } }
  for (const s of $$('#recordp svg')) { s.setAttribute('role', 'img'); s.removeAttribute('tabindex'); for (const e of $$('[role],[tabindex]', s)) { e.removeAttribute('role'); e.removeAttribute('tabindex'); e.removeAttribute('aria-label'); } }
}
document.addEventListener('click', e => { if (e.target.closest?.('.toc h2')) boxes(); });
let bt; const soon = () => { clearTimeout(bt); bt = setTimeout(boxes, 140); };
new MutationObserver(l => { keep(); soon(); if (l.some(m => m.type === 'attributes' && m.attributeName === 'aria-selected')) tabs(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-selected', 'hidden', 'data-page', 'data-view', 'open', 'disabled'] });
addEventListener('resize', soon); tabs(); boxes(); document.fonts?.ready.then(boxes);
