// api/lab-use.js: how often the virtual labs are opened, and how many experiments are tried in them.
// Real use only: a lab is counted after somebody has pressed something in it, never for loading a page. See public/lab-use.js.
// POST { lab, open: 0 | 1, runs: 0…20 }   GET → { ok, show: false } or, from SHOW_FROM on, { ok, show: true, runs, since }
// Kept: totals per lab and per day, and the number of different devices per day (a code that changes daily). No names, no cookies, no IP.
import { isBot, fromOurSite, visitorHash, clientIp } from './visitors.js';

export const LABS = ['regwire', 'busstop', 'patchcord', 'probetip', 'casetrail', 'rowcall', 'pullthread', 'bigoak', 'lockstep', 'tapehead', 'parsetree', 'chainstitch', 'losscurve', 'leastcount', 'lastdrop', 'sidelobe'];
export const SHOW_FROM = 1000;       // the public number stays hidden until it says something
export const MAX_RUNS = 20;          // for one message
const PER_MIN = 240, PER_DAY = 4000; // for one network address: a whole college often shares one
export const K = { all: 'zeroapi:labs', since: 'zeroapi:labs:since', day: (d) => `zeroapi:labs:day:${d}`, dev: (d) => `zeroapi:labs:dev:${d}`, min: (i, m) => `zeroapi:labs:rl:${i}:${m}`, quota: (i, d) => `zeroapi:labs:q:${i}:${d}` };
const n0 = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0; };

async function loadRedis(env) {
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) return null;
  const { Redis } = await import('@upstash/redis'); return new Redis({ url: env.UPSTASH_REDIS_REST_URL, token: env.UPSTASH_REDIS_REST_TOKEN });
}

/** The numbers for the owner's page */
export async function labStats(redis, now = Date.now()) {
  const days = Array.from({ length: 30 }, (_, i) => new Date(now - (29 - i) * 864e5).toISOString().slice(0, 10)), p = redis.pipeline();
  p.hgetall(K.all); p.get(K.since); for (const d of days) { p.hgetall(K.day(d)); p.pfcount(K.dev(d)); }
  const [all, since, ...r] = await p.exec(), a = all || {};
  return { since: since || null, runs: n0(a.runs), opens: n0(a.opens), showFrom: SHOW_FROM, labs: LABS.map((id) => ({ id, runs: n0(a[`runs:${id}`]), opens: n0(a[`opens:${id}`]) })).sort((x, y) => y.runs - x.runs), days: days.map((d, i) => ({ date: d, runs: n0(r[2 * i]?.runs), opens: n0(r[2 * i]?.opens), devices: n0(r[2 * i + 1]) })) };
}

export function createHandler({ getRedis, now = () => Date.now(), env = process.env } = {}) {
  let rp = null; const redisOf = () => (rp ??= getRedis ? getRedis() : loadRedis(env));
  return async function handler(req, res) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.method !== 'GET' && req.method !== 'POST') return res.status(405).json({ ok: false });
    try {
      const redis = await redisOf(); if (!redis) return res.status(503).json({ ok: false });
      if (req.method === 'GET') {
        res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=600, stale-while-revalidate=3600');
        const [runs, since] = await Promise.all([redis.hget(K.all, 'runs'), redis.get(K.since)]), n = n0(runs);
        return res.status(200).json(n >= SHOW_FROM ? { ok: true, show: true, runs: n, since } : { ok: true, show: false });
      }
      res.setHeader('Cache-Control', 'no-store');
      const ua = String(req.headers['user-agent'] || ''); if (isBot(ua) || !fromOurSite(req)) return res.status(204).end();
      let b = req.body; if (typeof b === 'string') { if (b.length > 300) return res.status(400).end(); try { b = JSON.parse(b); } catch { return res.status(400).end(); } }
      const lab = b?.lab, open = b?.open === 1 ? 1 : 0, runs = Math.min(MAX_RUNS, n0(b?.runs)); if (!LABS.includes(lab) || !(open || runs)) return res.status(400).end();
      const t = now(), day = new Date(t).toISOString().slice(0, 10), salt = env.VISITOR_SALT || 'zeroapi-visits-v2', ip = clientIp(req), net = visitorHash(ip, 'labs', day, salt).slice(0, 16), m = Math.floor(t / 6e4);
      const l = redis.pipeline(); l.incr(K.min(net, m)); l.expire(K.min(net, m), 90); l.incrby(K.quota(net, day), runs + open); l.expire(K.quota(net, day), 90000); const g = await l.exec();
      if (n0(g[0]) > PER_MIN || n0(g[2]) > PER_DAY) return res.status(429).end();
      const p = redis.pipeline();
      for (const [k, v] of [['runs', runs], ['opens', open]]) if (v) { p.hincrby(K.all, k, v); p.hincrby(K.all, `${k}:${lab}`, v); p.hincrby(K.day(day), k, v); }
      p.expire(K.day(day), 400 * 86400); p.pfadd(K.dev(day), visitorHash(ip, ua, day, salt)); p.expire(K.dev(day), 400 * 86400); p.setnx(K.since, day); await p.exec();
      return res.status(204).end();
    } catch { return res.status(503).json({ ok: false }); }
  };
}
export default createHandler();
