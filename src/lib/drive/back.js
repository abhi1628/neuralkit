// src/lib/drive/back.js: questions that the student missed come back after 1, 3 and 7 days. Kept only in this browser.
// An item is { id: question kind, step: how often it was right since then, due: the day from which it waits (start of the day in ms) }.
const KEY = 'zeroapi:driveday:back', DAYS = [1, 3, 7], MAX = 60, PER_TEST = 20;
const day = (now, n) => { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); };
export const load = () => { try { const l = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(l) ? l.filter((x) => x && x.id && x.due) : []; } catch { return []; } };
const save = (l) => { try { if (l.length) localStorage.setItem(KEY, JSON.stringify(l.slice(0, MAX))); else localStorage.removeItem(KEY); } catch { /* storage is blocked */ } return l; };
export const clear = () => save([]);
/** New questions for the list. Those that are already in it start again. */
export function add(ids, now = Date.now()) { const u = [...new Set(ids)].slice(0, PER_TEST); return u.length ? save([...u.map((id) => ({ id, step: 0, due: day(now, DAYS[0]) })), ...load().filter((x) => !u.includes(x.id))].slice(0, MAX)) : load(); }
/** After an answer: right → a longer break, and after the last one it is gone. Wrong → tomorrow again. */
export function answer(id, ok, now = Date.now()) { return save(load().flatMap((x) => { if (x.id !== id) return [x]; const step = ok ? x.step + 1 : 0; return step >= DAYS.length ? [] : [{ id, step, due: day(now, DAYS[step]) }]; })); }
export const waiting = (l, now = Date.now()) => l.filter((x) => x.due <= now).sort((a, b) => a.due - b.due);
/** Which questions of a test come back: sure but wrong first, then other wrong ones, lucky guesses, and those left out */
export function missed(rows) { const rank = (x) => (x.cause === 'sure' ? 0 : !x.ok && !x.none ? 1 : x.ok ? 2 : 3); return rows.filter((x) => !x.ok || x.g).sort((a, b) => rank(a) - rank(b) || a.i - b.i).map((x) => x.q.id); }
