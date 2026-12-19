// src/lib/feedback.js — everything about reader feedback in one place.
//
// Where feedback appears
//  • Home page: the full feedback wall (components/UserFeedback.jsx) — all feedback, site-wide.
//  • Every article, tutorial part, tool page, lab-program page and BreakIt challenge: "Was this helpful?"
//    (components/PageFeedback.jsx). Each rating is saved with the page it came from, and the page shows
//    its own reviews once it has a few.
//  • Static HTML (scripts/prerender.js): each page's reviews are written into the page at build time, so
//    search engines can read them. Tool pages with enough ratings also get an aggregateRating in their
//    structured data (allowed for software apps; never added site-wide, which Google treats as self-serving).
//
// Server: api/feedback.js. Database columns for page / category / approval: api/feedback-migration.sql
// (run once in Supabase, then set FEEDBACK_EXTENDED=1 in Vercel). Without them, page feedback is still
// saved, but cannot be shown per page.

/** A page lists its reviews only when at least this many have a written comment. */
export const MIN_REVIEWS_TO_SHOW = 3;
/** A tool page gets star ratings in its structured data only with at least this many ratings. */
export const MIN_RATINGS_FOR_STARS = 5;
/** How many written reviews a page shows. */
export const MAX_REVIEWS_SHOWN = 5;
/** One rating per page per browser per this long. */
export const PAGE_COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000;

export const maskName = (n) => (!n || n === 'Anonymous' ? 'Anonymous' : String(n).split(' ').filter(Boolean).map((p) => `${[...p][0]}***`).join(' '));
export const clampStars = (v) => Math.min(5, Math.max(0, Math.round(Number(v)) || 0));

/** Path the feedback is filed under: no query, hash or trailing slash. */
export function pageKey(pathname) {
  const p = String(pathname || '/').split(/[?#]/)[0].replace(/\/+$/, '');
  return p || '/';
}

/** Written reviews first, newest first within each group. */
export function orderReviews(list) {
  return [...(list || [])].sort((a, b) => (Number(!!(b.message || '').trim()) - Number(!!(a.message || '').trim())) || String(b.created_at).localeCompare(String(a.created_at)));
}

/** { count, average } from a list of ratings. */
export function summarize(list) {
  const r = (list || []).map((x) => clampStars(x.rating)).filter(Boolean);
  return { count: r.length, average: r.length ? Math.round((r.reduce((a, b) => a + b, 0) / r.length) * 10) / 10 : 0 };
}

/** GET this page's feedback: { count, average, reviews }. Never throws. */
export async function fetchPageFeedback(pathname) {
  try {
    const r = await fetch(`/api/feedback?page=${encodeURIComponent(pageKey(pathname))}`);
    const d = r.ok ? await r.json() : null;
    if (d && typeof d.count === 'number' && Array.isArray(d.reviews)) return d;
  } catch { /* offline or API down */ }
  return { count: 0, average: 0, reviews: [] };
}

/** POST one rating. Returns { ok, status: 'published' | 'pending', error }. */
export async function postFeedback(payload) {
  try {
    const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    let data = {};
    try { data = await r.json(); } catch { /* non-JSON error page */ }
    if (r.ok) return { ok: true, status: data && data.status === 'pending' ? 'pending' : 'published' };
    return { ok: false, error: (data && data.error) || 'Could not send your rating. Please try again.' };
  } catch {
    return { ok: false, error: 'Connection error. Please try again.' };
  }
}

const lsKey = (page) => `zeroapi:feedback:page:${page}`;
export function ratedRecently(page) {
  try { return Date.now() - (Number(localStorage.getItem(lsKey(page))) || 0) < PAGE_COOLDOWN_MS; } catch { return false; }
}
export function markRated(page) {
  try { localStorage.setItem(lsKey(page), String(Date.now())); } catch { /* private mode */ }
}
