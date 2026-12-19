// api/feedback.js — public feedback wall (Supabase table "feedback")
//
// What was wrong with v1
//  • A rating such as "abc" or 4.7 got through (the check never fails for strings), a missing/odd body crashed the function,
//    and a non-string name/message threw — all returned a raw 500
//  • Anyone could post unlimited, instantly-public messages (no moderation, no spam or link filter, no duplicate check);
//    the rate limiter lived in one serverless instance's memory and a setInterval kept timers alive
//  • GET used select=* and the front-end could be handed rating values outside 1-5
//  • No timeouts on Supabase calls; upstream errors were passed to the browser
//
// v2
//  • strict validation, safe body parsing, clean JSON errors, 8 s timeouts, no upstream details leaked
//  • spam defences: honeypot field, "too fast" check, link / repeated-text / blocklist screening, duplicate detection,
//    per-IP limits in Redis (shared by all instances; falls back to memory)
//  • optional moderation (FEEDBACK_MODERATION=1): new messages stay hidden until you tick `approved` in Supabase
//  • GET returns only safe columns (still an ARRAY, so the old front-end keeps working) and GET ?summary=1 returns
//    { count, average, distribution }; both are CDN-cached
//  • GET ?page=/learn/slug returns that page's feedback { count, average, reviews } (written reviews first)
//  • extra optional columns (category, page, email, approved, flagged) — run api/feedback-migration.sql, then set
//    FEEDBACK_EXTENDED=1. Without them everything still works with the original 5 columns.
//
// ENV: SUPABASE_URL, SUPABASE_SECRET_KEY (unchanged) · FEEDBACK_EXTENDED=1 · FEEDBACK_MODERATION=1
//      FEEDBACK_BLOCKLIST="word1,word2" (extra blocked words) · UPSTASH_REDIS_REST_URL / _TOKEN (optional, shared limits)

const ALLOWED_ORIGINS = ['https://zeroapi.in', 'https://www.zeroapi.in'];
if (process.env.NODE_ENV !== 'production') ALLOWED_ORIGINS.push('http://localhost:5173', 'http://localhost:3000');

const CATEGORIES = ['praise', 'idea', 'bug', 'question', 'other'];
const MAX_BODY = 10 * 1024;
const UPSTREAM_TIMEOUT = 8000;
const MIN_FILL_MS = 1200;
const POSTS_PER_HOUR = 3;
const POSTS_PER_DAY = 10;

const BLOCKED = ['viagra', 'casino', 'porn', 'xxx', 'escort', 'loan offer', 'crypto giveaway', 'bitcoin investment', 'seo service', 'seo services', 'backlinks', 'whatsapp me', 'telegram', 'earn money', 'make money fast', 'click here', 'free followers', 'betting'];

/* ───────── helpers ───────── */
const stripTags = (s) => String(s).replace(/<[^>]*>/g, '').replace(/[<>]/g, '').replace(/javascript:/gi, '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u202A-\u202E]/g, '');
const oneLine = (s) => stripTags(s).replace(/\s+/g, ' ').trim();

export function cleanName(v) {
  if (typeof v !== 'string') return 'Anonymous';
  const n = oneLine(v).slice(0, 50).replace(/[^\p{L}\p{M}\p{N}\s.\-_']/gu, '').trim(); // \p{M}: keeps Hindi matras (अभिषेक, not अभषक)
  return n || 'Anonymous';
}
export const maskName = (n) => (!n || n === 'Anonymous' ? 'Anonymous' : String(n).split(' ').filter(Boolean).map((p) => `${[...p][0]}***`).join(' '));
export const cleanMessage = (v) => (typeof v === 'string' ? stripTags(v).replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, 500) : '');
export const clampRating = (v) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(5, Math.max(1, n)) : 0; };

export function parseRating(v) {
  if (typeof v === 'number') return Number.isInteger(v) && v >= 1 && v <= 5 ? v : 0;
  if (typeof v === 'string' && /^[1-5]$/.test(v.trim())) return Number(v.trim());
  return 0;
}

/** Returns a reason string if the text looks like spam, else ''. */
export function screenText(message, name, extraBlock = []) {
  const text = `${message} ${name}`.toLowerCase();
  if (/(https?:\/\/|www\.)\S+/i.test(text) || /\b[a-z0-9-]{2,}\.(com|net|org|io|xyz|ru|cn|info|biz|shop|top|site|online|link|click)\b/i.test(text)) return 'link';
  if (/(.)\1{9,}/.test(message)) return 'repeat';
  const words = message.toLowerCase().match(/[\p{L}\p{N}']+/gu) || [];
  if (words.length >= 8) { const freq = new Map(); words.forEach((w) => freq.set(w, (freq.get(w) || 0) + 1)); if (Math.max(...freq.values()) / words.length > 0.5) return 'repeat'; }
  if (message.length > 40 && message === message.toUpperCase() && /[A-Z]/.test(message)) return 'shouting';
  if ([...BLOCKED, ...extraBlock].some((b) => b && text.includes(b))) return 'blocked';
  if ((message.match(/[\u{1F300}-\u{1FAFF}]/gu) || []).length > 12) return 'emoji';
  return '';
}

function sanitizeRow(item, extended) {
  const rating = clampRating(item?.rating);
  if (!rating) return null; // drop rows with impossible ratings instead of crashing the page
  const row = {
    id: item.id,
    name: maskName(typeof item.name === 'string' ? item.name : ''),
    rating,
    message: typeof item.message === 'string' ? stripTags(item.message).slice(0, 500) : '', // same limit as POST, so nothing is cut off
    created_at: item.created_at,
  };
  if (extended && CATEGORIES.includes(item.category)) row.category = item.category;
  return row;
}

/* ───────── rate limiting ───────── */
const mem = new Map();
function memCount(key, ttlMs, now) {
  if (mem.size > 3000) for (const [k, v] of mem) if (v.exp < now) mem.delete(k);
  const e = mem.get(key);
  if (!e || e.exp < now) { mem.set(key, { n: 1, exp: now + ttlMs }); return 1; }
  e.n++; return e.n;
}
async function count(redis, key, ttlSec, now) {
  if (!redis) return memCount(key, ttlSec * 1000, now);
  const n = await redis.incr(key);
  if (n === 1) await redis.expire(key, ttlSec);
  return n;
}
async function firstTime(redis, key, ttlSec, now) { // true the first time this key is seen
  if (!redis) return memCount(key, ttlSec * 1000, now) === 1;
  return (await redis.set(key, '1', { nx: true, ex: ttlSec })) === 'OK';
}
async function forget(redis, key) { // undo firstTime() when the save fails, so a retry is not swallowed as a duplicate
  try { if (redis) await redis.del(key); else mem.delete(key); } catch { /* best effort */ }
}

/** '/learn/x/?a#b' → '/learn/x'; '' when it is not a plain site path. */
export function cleanPage(v) {
  if (typeof v !== 'string') return '';
  const p = v.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  return /^\/[\w\-./]{0,99}$/.test(p) ? p : '';
}

const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const clientIp = (req) => req.headers['x-vercel-forwarded-for']?.split(',')[0]?.trim() || req.headers['cf-connecting-ip'] || req.headers['x-real-ip'] || req.headers['x-forwarded-for']?.split(',').pop()?.trim() || req.socket?.remoteAddress || 'unknown';

async function loadRedis(env) {
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) return null;
  try { const { Redis } = await import('@upstash/redis'); return new Redis({ url: env.UPSTASH_REDIS_REST_URL, token: env.UPSTASH_REDIS_REST_TOKEN }); } catch { return null; }
}

/* ───────── handler ───────── */
export function createHandler({ fetchFn = (...a) => fetch(...a), getRedis, now = () => Date.now(), env = process.env } = {}) {
  let redisP = null;
  const redisOf = () => { if (!redisP) redisP = getRedis ? getRedis() : loadRedis(env); return redisP; };
  const moderation = env.FEEDBACK_MODERATION === '1';
  const extended = env.FEEDBACK_EXTENDED === '1' || moderation;
  const extraBlock = String(env.FEEDBACK_BLOCKLIST || '').toLowerCase().split(',').map((s) => s.trim()).filter(Boolean);

  const sb = async (path, init = {}) => {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), UPSTREAM_TIMEOUT);
    try {
      return await fetchFn(`${env.SUPABASE_URL}/rest/v1/feedback${path}`, {
        ...init, signal: ctrl.signal,
        headers: { apikey: env.SUPABASE_SECRET_KEY, Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}`, 'Content-Type': 'application/json', ...(init.headers || {}) },
      });
    } finally { clearTimeout(t); }
  };

  return async function handler(req, res) {
    const origin = req.headers.origin;
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    if (origin && ALLOWED_ORIGINS.includes(origin)) { res.setHeader('Access-Control-Allow-Origin', origin); res.setHeader('Vary', 'Origin'); }
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') return res.status(200).end();
    if (!env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) return res.status(503).json({ error: 'Feedback is not configured.' });

    // with the extended columns, flagged messages are saved with approved=false — they must stay hidden even without moderation
    const approvedFilter = extended ? '&approved=eq.true' : '';

    /* ── GET ── */
    if (req.method === 'GET') {
      let q = req.query;
      if (!q) { try { q = Object.fromEntries(new URL(req.url, 'http://x').searchParams); } catch { q = {}; } }
      try {
        if (q.page) {
          const page = cleanPage(String(q.page));
          if (!page) return res.status(400).json({ error: 'Invalid page.' });
          // pages are only known once the extended columns exist; until then every page simply has no feedback yet
          if (!extended) { res.setHeader('Cache-Control', 'public, s-maxage=300'); return res.status(200).json({ count: 0, average: 0, reviews: [] }); }
          const r = await sb(`?select=id,name,rating,message,created_at,category&page=eq.${encodeURIComponent(page)}&order=created_at.desc&limit=200${approvedFilter}`);
          const data = r.ok ? await r.json() : null;
          if (!Array.isArray(data)) return res.status(502).json({ error: 'Feedback is temporarily unavailable.' });
          const rows = data.map((x) => sanitizeRow(x, extended)).filter(Boolean);
          const cnt = rows.length;
          const avg = cnt ? rows.reduce((a, x) => a + x.rating, 0) / cnt : 0;
          const reviews = rows.filter((x) => x.message.trim()).slice(0, 10);
          res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
          return res.status(200).json({ count: cnt, average: Math.round(avg * 10) / 10, reviews });
        }
        if (q.summary) {
          const r = await sb(`?select=rating&order=created_at.desc&limit=1000${approvedFilter}`);
          const data = r.ok ? await r.json() : null;
          if (!Array.isArray(data)) return res.status(502).json({ error: 'Feedback is temporarily unavailable.' });
          const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
          data.forEach((x) => { const n = clampRating(x?.rating); if (n) dist[n]++; });
          const cnt = Object.values(dist).reduce((a, b) => a + b, 0);
          const avg = cnt ? Object.entries(dist).reduce((a, [k, v]) => a + Number(k) * v, 0) / cnt : 0;
          res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
          return res.status(200).json({ count: cnt, average: Math.round(avg * 10) / 10, distribution: dist });
        }
        const cols = extended ? 'id,name,rating,message,created_at,category' : 'id,name,rating,message,created_at';
        const r = await sb(`?select=${cols}&order=created_at.desc&limit=20${approvedFilter}`);
        const data = r.ok ? await r.json() : null;
        if (!Array.isArray(data)) return res.status(502).json({ error: 'Feedback is temporarily unavailable.' });
        res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=120');
        return res.status(200).json(data.map((x) => sanitizeRow(x, extended)).filter(Boolean));
      } catch {
        return res.status(502).json({ error: 'Feedback is temporarily unavailable.' });
      }
    }

    /* ── POST ── */
    if (req.method === 'POST') {
      if (Number(req.headers['content-length'] || 0) > MAX_BODY) return res.status(413).json({ error: 'That is too long.' });
      let body = req.body;
      if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }
      if (!body || typeof body !== 'object' || Array.isArray(body)) return res.status(400).json({ error: 'Invalid request.' });

      // bots: a hidden field humans never fill, or a form submitted faster than a person can type — pretend it worked
      if ((typeof body.website === 'string' && body.website.trim()) || (Number.isFinite(Number(body.elapsed)) && body.elapsed !== undefined && Number(body.elapsed) < MIN_FILL_MS)) {
        return res.status(201).json({ ok: true, status: 'published' });
      }

      const rating = parseRating(body.rating);
      if (!rating) return res.status(400).json({ error: 'Please choose a rating from 1 to 5.' });
      if (typeof body.message === 'string' && body.message.trim().length > 500) return res.status(400).json({ error: 'Message too long (max 500 characters).' });
      const message = cleanMessage(body.message);
      const name = cleanName(body.name);
      const category = CATEGORIES.includes(body.category) ? body.category : '';
      const page = cleanPage(body.page);
      const email = body.consent === true && typeof body.email === 'string' && /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(body.email.trim()) ? body.email.trim().slice(0, 120) : '';

      const t = now();
      const redis = await redisOf().catch(() => null);
      const ip = clientIp(req);
      const dupKey = message ? `fb:dup:${hash(`${ip}|${message}`)}` : '';
      try {
        const hourly = await count(redis, `fb:h:${ip}:${Math.floor(t / 3600000)}`, 3700, t);
        const daily = await count(redis, `fb:d:${ip}:${Math.floor(t / 86400000)}`, 90000, t);
        if (hourly > POSTS_PER_HOUR || daily > POSTS_PER_DAY) return res.status(429).json({ error: 'You have sent a lot of feedback recently. Please try again later.' });
        if (dupKey && !(await firstTime(redis, dupKey, 86400, t))) return res.status(201).json({ ok: true, status: 'published' }); // exact repeat: say thanks, store once
      } catch { /* limits are best effort */ }

      const reason = message || name !== 'Anonymous' ? screenText(message, name, extraBlock) : '';
      let approved = true;
      if (reason) {
        if (!extended) { if (dupKey) await forget(redis, dupKey); return res.status(400).json({ error: reason === 'link' ? 'Links are not allowed in feedback.' : 'That message could not be accepted. Please rephrase it.' }); }
        approved = false; // keep it for review instead of publishing
      } else if (moderation && message) approved = false;

      const baseRow = { name, rating, message };
      const row = extended ? { ...baseRow, ...(category ? { category } : {}), ...(page ? { page } : {}), ...(email ? { email } : {}), approved, flagged: !!reason } : baseRow;
      try {
        let r = await sb('', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(row) });
        if (!r.ok && extended && (r.status === 400 || r.status === 404)) { // migration not run yet → fall back to the original columns
          if (reason) { if (dupKey) await forget(redis, dupKey); return res.status(400).json({ error: 'That message could not be accepted. Please rephrase it.' }); }
          r = await sb('', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(baseRow) });
          approved = true;
        }
        if (!r.ok) { if (dupKey) await forget(redis, dupKey); return res.status(502).json({ error: 'Could not save your feedback right now. Please try again.' }); }
        return res.status(201).json({ ok: true, status: approved ? 'published' : 'pending' });
      } catch {
        if (dupKey) await forget(redis, dupKey);
        return res.status(502).json({ error: 'Could not save your feedback right now. Please try again.' });
      }
    }

    res.setHeader('Allow', 'GET, POST, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  };
}

export default createHandler();
