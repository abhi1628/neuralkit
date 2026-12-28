// api/visitors.js — visitor counter
//
// What was wrong with v1
//  • Every request (page load, refresh, bot, curl) added +1 to a free third-party counter — numbers were inflated and the
//    service you depended on could vanish at any time (it was also called with no timeout)
//  • The rate limiter lived in one serverless instance's memory (useless across instances) and trusted the first
//    X-Forwarded-For entry, which a caller can fake; a setInterval kept timers alive in a serverless function
//  • Whatever the upstream returned was passed straight back to the browser
//
// v2
//  • Counts a VISIT once per visitor per 30 minutes (refreshing does not add), ignores bots, crawlers, previews and callers
//    that are not your site (checked with Sec-Fetch-Site / Origin / Referer)
//  • Also reports unique visitors today and "online now" (last 5 min)
//  • Stored in the Upstash Redis you already use for the AI proxy; the old total is imported once so the number does not reset
//  • Privacy: no cookies and no IP stored — only a hash of (IP + browser + date + salt) that changes every day
//  • Rate limiting in Redis (shared by all instances), trusted IP headers, timeouts, no-store caching, validated output
//  • If Redis is not configured it falls back to the previous third-party counter, so nothing breaks
//
// Response (superset of the old shape — `value` still works):
//   { ok, value, visits, today, uniqueToday, visitorDays, online, counted }

import crypto from 'node:crypto';

const ALLOWED_ORIGINS = ['https://zeroapi.in', 'https://www.zeroapi.in'];
if (process.env.NODE_ENV !== 'production') ALLOWED_ORIGINS.push('http://localhost:5173', 'http://localhost:3000');

const LEGACY_BASE = 'https://countapi.mileshilliard.com/api/v1';
const LEGACY_KEY = 'zeroapi-in-visits';
const SESSION_TTL = 1800;        // one visit per visitor per 30 minutes
const ONLINE_WINDOW_MS = 300000; // "online now" = seen in the last 5 minutes
const RATE_PER_MIN = 60;

const K = {
  total: 'zeroapi:visits:total',
  vdays: 'zeroapi:visits:visitor-days',
  day: (d) => `zeroapi:visits:day:${d}`,
  uniq: (d) => `zeroapi:visits:uniq:${d}`,
  online: 'zeroapi:visits:online',
  session: (h) => `zeroapi:visits:sess:${h}`,
  rate: (ip, m) => `zeroapi:visits:rl:${ip}:${m}`,
};

const BOT_RE = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|quora link|whatsapp|telegram|discord|curl|wget|python-requests|python-urllib|aiohttp|httpclient|okhttp|axios|node-fetch|go-http|java\/|libwww|headless|phantom|lighthouse|pagespeed|gtmetrix|uptime|monitor|pingdom|statuscake|datadog|scrapy|postman|insomnia/i;

export const isBot = (ua) => !ua || ua.length < 10 || BOT_RE.test(ua);

export function clientIp(req) {
  return req.headers['x-vercel-forwarded-for']?.split(',')[0]?.trim()
    || req.headers['cf-connecting-ip']
    || req.headers['x-real-ip']
    || req.headers['x-forwarded-for']?.split(',').pop()?.trim() // the LAST entry is added by the platform; the first can be forged
    || req.socket?.remoteAddress
    || 'unknown';
}

/** Is this request really coming from our own pages? */
export function fromOurSite(req) {
  const origin = req.headers.origin;
  const site = req.headers['sec-fetch-site'];
  if (origin && ALLOWED_ORIGINS.includes(origin)) return true;
  if (site === 'same-origin' || site === 'same-site') return true;
  if (!origin && !site) { // very old browsers: fall back to the Referer
    const ref = req.headers.referer || '';
    return ALLOWED_ORIGINS.some((o) => ref === o || ref.startsWith(`${o}/`));
  }
  return false;
}

const today = (now) => new Date(now).toISOString().slice(0, 10);

export function visitorHash(ip, ua, day, salt) {
  return crypto.createHash('sha256').update(`${ip}|${ua}|${day}|${salt}`).digest('hex').slice(0, 32);
}

const num = (v) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0; };

/* ───────── in-memory limiter (only used when Redis is absent) ───────── */
const mem = new Map();
function memHit(key, max, windowMs, now) {
  if (mem.size > 3000) for (const [k, v] of mem) if (now - v.t > windowMs * 2) mem.delete(k);
  const e = mem.get(key);
  if (!e || now - e.t > windowMs) { mem.set(key, { t: now, n: 1 }); return true; }
  e.n++; return e.n <= max;
}

async function withTimeout(promise, ms) {
  let t;
  try { return await Promise.race([promise, new Promise((_, rej) => { t = setTimeout(() => rej(new Error('timeout')), ms); })]); } finally { clearTimeout(t); }
}

async function loadRedis(env) {
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) return null;
  try {
    const { Redis } = await import('@upstash/redis');
    return new Redis({ url: env.UPSTASH_REDIS_REST_URL, token: env.UPSTASH_REDIS_REST_TOKEN });
  } catch { return null; }
}

/* ───────── Redis-backed counter ───────── */
const seeded = new WeakSet();
/** The first time ever (per instance we only check once), import the old total so the public number does not reset. */
async function ensureSeeded(redis, fetchFn, env) {
  if (seeded.has(redis)) return;
  if (!(await redis.exists(K.total))) {
    let seed = num(env.VISITOR_SEED);
    try {
      const r = await withTimeout(fetchFn(`${LEGACY_BASE}/get/${LEGACY_KEY}`), 3000);
      if (r.ok) { const j = await r.json(); if (Number.isFinite(Number(j?.value))) seed = Math.max(seed, num(j.value)); }
    } catch { /* use the env seed / zero */ }
    await redis.setnx(K.total, seed); // SETNX: two instances racing cannot double-seed
  }
  seeded.add(redis);
}

async function countWithRedis(redis, { id, count, now, fetchFn, env }) {
  await ensureSeeded(redis, fetchFn, env);
  const day = today(now);
  let counted = false;
  if (count) counted = (await redis.set(K.session(id), '1', { nx: true, ex: SESSION_TTL })) === 'OK';

  const p = redis.pipeline();
  if (count) {
    if (counted) { p.incr(K.total); p.incr(K.day(day)); p.expire(K.day(day), 8 * 86400); }
    p.pfadd(K.uniq(day), id);
    p.expire(K.uniq(day), 8 * 86400);
    p.zadd(K.online, { score: now, member: id });
    p.zremrangebyscore(K.online, 0, now - ONLINE_WINDOW_MS);
  }
  const writes = count ? (counted ? 3 : 0) + 4 : 0;
  p.get(K.total); p.get(K.day(day)); p.get(K.vdays); p.pfcount(K.uniq(day)); p.zcount(K.online, now - ONLINE_WINDOW_MS, '+inf');
  const res = await p.exec();
  const read = res.slice(writes);
  const firstToday = count && res[counted ? 3 : 0] === 1; // PFADD returns 1 when this visitor was not yet in today's set
  if (firstToday) await redis.incr(K.vdays);
  const total = num(read[0]);
  return {
    ok: true, source: 'redis', counted,
    value: total, visits: total, today: num(read[1]), uniqueToday: num(read[3]), visitorDays: num(read[2]) + (firstToday ? 1 : 0), online: Math.max(num(read[4]), count ? 1 : 0),
  };
}

/* ───────── legacy fallback (no Redis configured) ───────── */
async function countLegacy({ count, fetchFn }) {
  const r = await withTimeout(fetchFn(`${LEGACY_BASE}/${count ? 'hit' : 'get'}/${LEGACY_KEY}`), 4000);
  if (!r.ok) throw new Error(`legacy ${r.status}`);
  const j = await r.json();
  const v = num(j?.value);
  return { ok: true, source: 'legacy', counted: !!count, value: v, visits: v };
}

/* ───────── handler ───────── */
export function createHandler({ getRedis, fetchFn = (...a) => fetch(...a), now = () => Date.now(), env = process.env } = {}) {
  let redisPromise = null;
  const redisOf = () => { if (!redisPromise) redisPromise = (getRedis ? getRedis() : loadRedis(env)); return redisPromise; };

  return async function handler(req, res) {
    const origin = req.headers.origin;
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Cache-Control', 'no-store');
    if (origin && ALLOWED_ORIGINS.includes(origin)) { res.setHeader('Access-Control-Allow-Origin', origin); res.setHeader('Vary', 'Origin'); }
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'GET') return res.status(405).json({ ok: false, error: 'Method not allowed' });

    const t = now();
    const ip = clientIp(req);
    const ua = String(req.headers['user-agent'] || '');
    let q = req.query;
    if (!q) { try { q = Object.fromEntries(new URL(req.url, 'http://x').searchParams); } catch { q = {}; } }

    // only a real browser on our own site, not asking to peek, adds to the count
    const count = !q.peek && !isBot(ua) && fromOurSite(req);

    try {
      const redis = await redisOf();
      if (redis) {
        const minute = Math.floor(t / 60000);
        const ipKey = visitorHash(ip, '', 'rl', env.VISITOR_SALT || 'zeroapi-visits-v2').slice(0, 16); // never store the raw IP, even briefly
        const n = await redis.incr(K.rate(ipKey, minute));
        if (n === 1) await redis.expire(K.rate(ipKey, minute), 90);
        if (n > RATE_PER_MIN) { res.setHeader('Retry-After', '30'); return res.status(429).json({ ok: false, error: 'Too many requests. Try again shortly.' }); }
        const id = visitorHash(ip, ua, today(t), env.VISITOR_SALT || 'zeroapi-visits-v2');
        return res.status(200).json(await countWithRedis(redis, { id, count, now: t, fetchFn, env }));
      }
      if (!memHit(`rl:${ip}`, RATE_PER_MIN, 60000, t)) { res.setHeader('Retry-After', '30'); return res.status(429).json({ ok: false, error: 'Too many requests. Try again shortly.' }); }
      return res.status(200).json(await countLegacy({ count, fetchFn }));
    } catch {
      return res.status(503).json({ ok: false, error: 'Visitor counter unavailable' });
    }
  };
}

export default createHandler();
