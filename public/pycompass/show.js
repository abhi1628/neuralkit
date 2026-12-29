// Draws what the program does: the scene with its stage, and the shelf with everything Python remembers.
import { paint } from './scenes.js'; import * as A from './art.js'; import { List, Tup, Dict, PSet, Obj, Func, Cls, Fl, text } from './py.js';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
export const AGE = [[0.22, 0.02], [0.45, 0.2], [0.75, 0.5], [1, 0.8]];
const PAL = ['leo', 'mia', 'kofi', 'kenji'];
export const friend = (n, i) => PAL[(n + i) % 4];

/* ---------- the scene ---------- */
export function sceneOf(box, stop, m, i, ch) {
  const kind = m.map ? 'map' : m.pen ? 'pen' : m.bars ? 'bars' : m.acts ? 'acts' : 'talk', [a, b] = AGE[ch];
  box.className = 'scene k-' + kind; box.innerHTML = `${paint(m.th, m.ti, 'p' + stop.n + i)}<div class="mark">${A.landmark(stop.mark)}</div><div class="cast"><div class="p1">${A.person('anika', { g: a })}</div><div class="p2">${A.person('avnika', { g: b })}</div>${kind === 'talk' ? `<div class="p3">${A.person(friend(stop.n, i), { g: a * 0.9 + 0.05 })}</div>` : ''}</div><div class="stage"></div><div class="say" hidden></div><div class="imp" hidden>${A.glitch()}</div>`;
  const q = (s) => box.querySelector(s), S = { box, kind, m, stop, ch, i, stage: q('.stage'), say: q('.say'), imp: q('.imp') };
  S.mood = (x) => { const back = [['.p1', 'anika', a], ['.p2', 'avnika', b]]; for (const [s, w, g] of back) q(s).innerHTML = A.person(w, { g, mood: x }); if (kind === 'talk') q('.p3').innerHTML = A.person(friend(stop.n, i), { g: a * 0.9 + 0.05, mood: x }); q('.cast').dataset.mood = x; };
  return S;
}
export function bubble(S, out) { const l = out.replace(/\n$/, '').split('\n').slice(-3); S.say.hidden = !out; S.say.innerHTML = l.map((x) => `<span>${esc(x) || '&nbsp;'}</span>`).join(''); S.say.classList.remove('pop'); void S.say.offsetWidth; S.say.classList.add('pop'); }

/* ---------- the stages ---------- */
const CELL = 46;
export function stage0(S, w, goal) {
  const { m, stage } = S, st = w.st; S.w = w; stage.innerHTML = ''; S.done = 0;
  if (S.kind === 'map') {
    const W = st.w * CELL, H = m.map.length * CELL; let s = '';
    m.map.forEach((r, y) => [...r].forEach((c, x) => { const X = x * CELL, Y = y * CELL; if (c === '#' || c === ' ') { if ((x * 7 + y * 5) % 3 !== 1) s += `<g transform="translate(${X + 23} ${Y + 30})"><ellipse cy="7" rx="17" ry="5" fill="#00000022"/><path d="M-16 7 q-3 -12 7 -13 q3 -11 12 -7 q12 0 10 10 q6 9 -5 10z" fill="${(x + y) % 2 ? '#4f9a4a' : '#6bb05a'}"/></g>`; return; } s += `<g class="tile"><rect x="${X + 2}" y="${Y + 6}" width="42" height="40" rx="7" fill="#b9854c"/><rect x="${X + 2}" y="${Y + 2}" width="42" height="39" rx="7" fill="${(x + y) % 2 ? '#ffe6ad' : '#ffdc92'}"/></g>`; if (c === 'G') s += `<g transform="translate(${X + 12} ${Y - 8})"><rect x="8" y="2" width="3" height="42" rx="1.5" fill="#7a3f1d"/><path class="flag" d="M11 3 q9 5 20 0 v15 q-11 5 -20 0z" fill="#e8413c"/></g>`; if (c === '*') s += `<g class="find" data-k="${x},${y}" transform="translate(${X + 9} ${Y + 5})">${A.thing(A.FIND[S.stop.n] || 'star').replace('<svg', '<svg width="28" height="28"')}</g>`; }));
    stage.innerHTML = `<svg class="board" viewBox="-4 -34 ${W + 8} ${H + 44}" style="--ar:${(W + 8) / (H + 44)}">${s}<g class="me"><path class="aim" d="M0 -5 l9 5 -9 5z" fill="#e8413c"/><svg class="mini" x="-20" y="-56" width="40" height="66" viewBox="-4 -6 88 120" preserveAspectRatio="xMidYMax meet">${A.person('anika', { g: AGE[S.ch][0] }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg></g></svg>`;
    S.me = stage.querySelector('.me'); S.trail = [];
  } else if (S.kind === 'pen') {
    const g = goal.w.st.seg, xs = g.flatMap((l) => [l[0], l[2]]), ys = g.flatMap((l) => [l[1], l[3]]), x0 = Math.min(0, ...xs) - 14, y0 = Math.min(0, ...ys) - 14, W = Math.max(0, ...xs) + 14 - x0, H = Math.max(0, ...ys) + 14 - y0;
    stage.innerHTML = `<svg class="paper" viewBox="${x0} ${y0} ${W} ${H}"><g class="want">${g.map((l) => `<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}"/>`).join('')}</g><g class="ink"></g><g class="nib"><path d="M0 0 L-7 -4 L-16 -4 V4 H-7z" fill="#e8413c"/><path d="M0 0 L-7 -4 V4z" fill="#14213d"/></g></svg>`; const k = Math.max(W, H) / 190; stage.style.setProperty('--k', k); S.ink = stage.querySelector('.ink'); S.nib = stage.querySelector('.nib'); S.k = k;
  } else if (S.kind === 'bars') stage.innerHTML = '<div class="bars"></div>';
  else if (S.kind === 'acts') { S.goal = goal.r.log || []; stage.innerHTML = `<div class="row n${Math.min(12, S.goal.length)}">${S.goal.map(() => '<i></i>').join('')}</div>`; }
  stageTo(S, null, true);
}
const barsHTML = (L, env, was) => { const v = L.a.map((x) => (x instanceof Fl ? x.v : Number(x))), top = Math.max(1, ...v.filter(Number.isFinite)), at = {}; for (const n of ['i', 'j', 'low', 'mid', 'high', 'top', 'small', 'place', 'end']) { let e = env, x; while (e) { if (e.v.has(n)) { x = e.v.get(n); break; } e = e.up; } if (typeof x === 'number' && x >= 0 && x < v.length) (at[x] ||= []).push(n); } return v.map((x, i) => `<div class="b${was && was[i] !== x ? ' ch' : ''}${at[i] ? ' at' : ''}"><b>${text(L.a[i])}</b><i style="height:${Math.max(3, (x / top) * 100)}%"></i><small>${at[i] ? at[i].join(' ') : i}</small></div>`).join(''); };
export function stageTo(S, ev, first, env) {
  const st = S.w.st;
  if (S.kind === 'map') { const X = st.x * CELL + 23, Y = st.y * CELL + 26; S.me.style.transform = `translate(${X}px,${Y}px)`; if (S.a === undefined || first) S.a = st.d * 90; else { let d = st.d * 90 - (((S.a % 360) + 360) % 360); if (d > 180) d -= 360; if (d < -180) d += 360; S.a += d; } S.me.querySelector('.aim').style.transform = `rotate(${S.a}deg) translate(19px,0)`; for (const f of S.stage.querySelectorAll('.find')) f.classList.toggle('gone', !st.items.has(f.dataset.k)); if (ev?.act === 'step') hopOnce(S.me.querySelector('.mini')); if (ev?.act === 'bump') { S.me.classList.add('bump'); setTimeout(() => S.me.classList.remove('bump'), 400); } }
  else if (S.kind === 'pen') { while (S.done < st.seg.length) { const l = st.seg[S.done++]; S.ink.insertAdjacentHTML('beforeend', `<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="${l[4]}"/>`); } S.nib.style.transform = `translate(${st.px}px,${st.py}px) rotate(${st.a}deg) scale(${S.k})`; }
  else if (S.kind === 'bars') { const L = env && lookup(env, 'bars'); if (L instanceof List) { const b = S.stage.querySelector('.bars'), now = L.a.map((x) => (x instanceof Fl ? x.v : x)); b.innerHTML = barsHTML(L, env, S.was); S.was = now; } }
  else if (S.kind === 'acts') { const row = S.stage.querySelector('.row'); while (S.done < st.log.length) { const [a, ...v] = st.log[S.done], h = `${A.thing(a, v)}${v.length ? `<small>${esc(v.join(', '))}</small>` : ''}`; let c = row.children[S.done]; if (!c) { if (S.done > 23) { S.done++; continue; } c = document.createElement('i'); row.append(c); c.classList.add('more'); } c.innerHTML = h; c.classList.add('on'); if (S.goal[S.done] !== undefined && S.goal[S.done] !== st.log[S.done].join('|')) c.classList.add('odd'); S.done++; } if (ev?.act) for (const p of S.box.querySelectorAll('.p1 .pp')) hopOnce(p); }
}
const hopOnce = (e) => { if (calm()) return; e.classList.remove('hop1'); void e.getBoundingClientRect(); e.classList.add('hop1'); };
const lookup = (env, n) => { for (let e = env; e; e = e.up) if (e.v.has(n)) return e.v.get(n); };

/* ---------- the shelf ---------- */
const small = (v) => { const s = text(v); return s.length > 34 ? s.slice(0, 32) + '…' : s; };
const obj = (v) => v instanceof Obj && !v.args;
function val(v, deep = 0) {
  if (v instanceof List || v instanceof Tup) { const a = v.a.slice(0, 12); return `<span class="${v instanceof Tup ? 'tup' : 'lst'}">${a.map((x, i) => `<span><small>${i}</small>${deep > 1 ? esc(small(x)) : val(x, deep + 1)}</span>`).join('') || '<em>empty</em>'}${v.a.length > 12 ? '<span>…</span>' : ''}</span>`; }
  if (v instanceof Dict) { const a = [...v.m.values()].slice(0, 10); return `<span class="dic">${a.map(([k, x]) => `<span><small>${esc(small(k))}</small>${deep > 0 ? esc(small(x)) : val(x, deep + 1)}</span>`).join('') || '<em>empty</em>'}${v.size > 10 ? '<span>…</span>' : ''}</span>`; }
  if (v instanceof PSet) return `<span class="st">${v.a.slice(0, 12).map((x) => `<span>${esc(small(x))}</span>`).join('') || '<em>empty</em>'}</span>`;
  if (obj(v)) return deep > 1 ? esc(v.cls.name) : `<span class="obj"><small>${esc(v.cls.name)}</small>${[...v.d].slice(0, 6).map(([k, x]) => `<span><small>${esc(k)}</small>${deep ? esc(obj(x) ? x.cls.name : small(x)) : val(x, 1)}</span>`).join('')}</span>`;
  return `<b class="${typeof v === 'string' ? 's' : typeof v === 'boolean' ? 'b' : ''}">${esc(small(v))}</b>`;
}
export function shelf(box, k, env, was) {
  const fr = []; for (let e = env || k.env; e; e = e.up) if (e.f || e === k.env) fr.unshift(e); const now = {}; let h = '';
  for (const e of fr) { const rows = [...e.v].filter(([n, v]) => !(e === k.env && k.hide.has(n) && !(v && v.keep)) && !(v instanceof Func) && !(v instanceof Cls) && v?.d === undefined | obj(v) && !(v && v.constructor?.name === 'Bi')); if (!rows.length && e === k.env) continue; h += `<div class="fr${e === k.env ? '' : ' in'}">${e === k.env ? '' : `<p>inside ${esc(e.f.name)}()</p>`}${rows.map(([n, v]) => { const id = (e === k.env ? '' : e.f.name + '.') + n; let t; try { t = text(v) + (obj(v) ? [...v.d].map(([a, b]) => a + small(b)).join() : ''); } catch { t = '?'; } now[id] = t; return `<div class="vr${was && was[id] !== t ? ' ch' : ''}"><span class="n">${esc(n)}</span>${val(v)}</div>`; }).join('')}</div>`; }
  box.innerHTML = h || '<p class="none">Nothing yet. Names such as total or bars will appear here with their values.</p>'; return now;
}
