// api/run-code.js — compiler proxy for the Code Playground (onlinecompiler.io, paid key kept server-side)
//
// Hardened (same request/response contract as before: POST { compiler, code, input } → compiler JSON):
//  • Only zeroapi.in may call it (Origin / Sec-Fetch-Site check), so other sites can't spend our credits
//  • Only the compilers the playground actually offers are accepted
//  • Code is capped at 64 KB and input at 16 KB
//  • Rate limit shared by all serverless instances (Upstash Redis), with an in-memory fallback
//  • 20 s timeout on the upstream call; a clear message when the runner is down or too slow

const ALLOWED_ORIGINS = ['https://zeroapi.in', 'https://www.zeroapi.in'];
if (process.env.NODE_ENV !== 'production') ALLOWED_ORIGINS.push('http://localhost:5173', 'http://localhost:3000');

// Must match LANG_MAP in src/constants.js
const ALLOWED_COMPILERS = new Set(['python-3.14', 'gcc-15', 'g++-15', 'openjdk-25', 'typescript-deno']);
const MAX_CODE_BYTES = 64 * 1024;
const MAX_INPUT_BYTES = 16 * 1024;
const WINDOW_MS = 300000;  // 5 min
const MAX_RUNS = 80;       // per IP per window. A college lab shares one address, so this has to be enough for a class
const MAX_RUNS_DAY = 1500; // per IP per day, so that one address can't use up the month
const TIMEOUT_MS = 20000;

function getClientIp(req) {
  return req.headers['x-vercel-forwarded-for']?.split(',')[0]?.trim()
    || req.headers['x-forwarded-for']?.split(',').pop()?.trim()
    || req.socket?.remoteAddress
    || 'unknown';
}

function isFromSite(req) {
  if (process.env.NODE_ENV !== 'production') return true;
  const origin = req.headers.origin;
  if (origin) return ALLOWED_ORIGINS.includes(origin);
  return req.headers['sec-fetch-site'] === 'same-origin';
}

async function allowRun(ip) {
  const windowStart = Math.floor(Date.now() / WINDOW_MS) * WINDOW_MS;
  const key = `zeroapi:run:${ip}:${windowStart}`;
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    try {
      const { Redis } = await import('@upstash/redis');
      const redis = new Redis({ url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN });
      const n = await redis.incr(key);
      if (n === 1) await redis.expire(key, Math.ceil(WINDOW_MS / 1000));
      const day = `zeroapi:runday:${ip}:${new Date().toISOString().slice(0, 10)}`, d = await redis.incr(day);
      if (d === 1) await redis.expire(day, 90000);
      return n <= MAX_RUNS && d <= MAX_RUNS_DAY;
    } catch { /* fall through to memory */ }
  }
  if (!globalThis.__runRate) globalThis.__runRate = new Map();
  const store = globalThis.__runRate;
  if (store.size > 5000) for (const [k] of store) if (!k.endsWith(`:${windowStart}`)) store.delete(k);
  const n = (store.get(key) || 0) + 1;
  store.set(key, n);
  return n <= MAX_RUNS;
}

export default async function handler(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!isFromSite(req)) return res.status(403).json({ error: 'This endpoint only serves zeroapi.in.' });

  const body = (req.body && typeof req.body === 'object') ? req.body : {};
  const { compiler, code, input } = body;
  if (typeof compiler !== 'string' || typeof code !== 'string' || !code.trim()) {
    return res.status(400).json({ error: 'Missing compiler or code' });
  }
  if (!ALLOWED_COMPILERS.has(compiler)) return res.status(400).json({ error: 'Unsupported language' });
  if (Buffer.byteLength(code, 'utf8') > MAX_CODE_BYTES) return res.status(413).json({ error: 'Code is too long (max 64 KB).' });
  const stdin = typeof input === 'string' ? input : '';
  if (Buffer.byteLength(stdin, 'utf8') > MAX_INPUT_BYTES) return res.status(413).json({ error: 'Input is too long (max 16 KB).' });

  if (!(await allowRun(getClientIp(req)))) {
    return res.status(429).json({ error: 'Too many programs were run from your internet connection. Wait a minute and try again. Python runs on your own device and has no limit.' });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch('https://api.onlinecompiler.io/api/run-code-sync/', {
      method: 'POST',
      headers: { Authorization: process.env.COMPILER_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ compiler, code, input: stdin }),
      signal: controller.signal,
    });
    let data;
    try { data = await response.json(); } catch { data = null; }
    if (!data) {
      console.error('[ZeroAPI] compiler returned no JSON:', response.status);
      return res.status(502).json({ error: 'The code runner is unavailable right now. Please try again.' });
    }
    if (!response.ok) console.error('[ZeroAPI] compiler status:', response.status, JSON.stringify(data).slice(0, 300));
    // Same as before: pass the compiler's JSON through, so the playground can show compile errors etc.
    return res.status(200).json(data);
  } catch (err) {
    const timedOut = err?.name === 'AbortError';
    return res.status(timedOut ? 504 : 500).json({ error: timedOut ? 'The program took too long to run.' : 'Execution failed. Please try again.' });
  } finally {
    clearTimeout(timer);
  }
}
