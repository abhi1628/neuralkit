const post = {
  slug: "resilience-caching-retries-rate-limits",
  title: "When Traffic Spikes: Cache Stampedes, Retry Storms and Rate Limiters That Work Across Servers",
  date: "December 17, 2026",
  readTime: "15 min read",
  category: "System Design",
  categoryColor: "#f59e0b",
  excerpt: "200 requests hit an expired cache key and the database gets 200 identical queries. 100 clients retry instantly and hit a failing service 500 times in 0.1 s. A rate limiter that works on one server and leaks on four. Each failure measured, with code that fixes it.",
  coverEmoji: "🌊",
  tags: ["System Design", "Caching", "Redis", "Rate Limiting", "Circuit Breaker", "Node.js"],
  content: [
    {
      type: "intro",
      text: "Systems rarely fall over at average load. They fall over in the seconds after something changes: a popular cache entry expires, a downstream service blips, traffic doubles. In those moments, code that looked perfectly reasonable multiplies the problem. This guide covers three classic amplifiers, measures each one with a small Node.js simulation you can run yourself, and shows the pattern that fixes it. These are also three of the most common follow-up questions in system design interviews."
    },
    {
      type: "h2",
      text: "Problem 1: The Cache Stampede (Thundering Herd)"
    },
    {
      type: "p",
      text: "Cache-aside is the standard pattern: read from the cache; on a miss, query the database and fill the cache. The weak moment is the miss. When a popular key expires, every request that arrives before the first query finishes also sees a miss, and all of them query the database for the same data. I simulated 200 concurrent requests arriving just after the key expired, with a database query that takes 200 ms."
    },
    {
      type: "code-block",
      label: "Fix 1: single-flight (coalesce identical requests in one process) — tested",
      code: `const cache = new Map();
const inFlight = new Map();

async function getOrLoad(key, loader) {
  if (cache.has(key)) return cache.get(key);
  if (inFlight.has(key)) return inFlight.get(key);    // join the query already running
  const p = loader()
    .then((value) => { cache.set(key, value); return value; })
    .finally(() => inFlight.delete(key));
  inFlight.set(key, p);
  return p;
}

// 200 concurrent requests after the key expired:
//   naive cache-aside: DB queries = 200
//   single-flight:     DB queries = 1`
    },
    {
      type: "p",
      text: "Single-flight works inside one process. With 20 servers you can still get 20 queries, which is usually fine. When it is not (a very expensive query, many servers), add two more layers. First, jitter: if every key gets a TTL of exactly 30 minutes, keys filled together expire together; adding a random ±10% spreads expiry out. Second, a short distributed lock so that only one server rebuilds the value. The lock must be released safely: only the owner may delete it, otherwise a slow server can delete a lock that has already expired and been taken by someone else."
    },
    {
      type: "code-block",
      label: "Fix 2: jittered TTL and a safe Redis lock (ioredis)",
      code: `import crypto from 'node:crypto';

const RELEASE = \`
  if redis.call('get', KEYS[1]) == ARGV[1] then
    return redis.call('del', KEYS[1])
  end
  return 0\`;                                     // delete only if we still own the lock

async function getCatalog(redis, db) {
  const cached = await redis.get('catalog');
  if (cached) return JSON.parse(cached);

  const token = crypto.randomUUID();
  const gotLock = await redis.set('lock:catalog', token, 'PX', 5000, 'NX');
  if (gotLock === 'OK') {
    try {
      const fresh = await db.query('SELECT * FROM products WHERE active');
      const ttl = Math.round(1800 * (0.9 + Math.random() * 0.2));   // 27 to 33 minutes
      await redis.set('catalog', JSON.stringify(fresh), 'EX', ttl);
      return fresh;
    } finally {
      await redis.eval(RELEASE, 1, 'lock:catalog', token);
    }
  }
  // Someone else is rebuilding: wait briefly and read again, or serve a stale copy.
  await new Promise((r) => setTimeout(r, 100));
  const retry = await redis.get('catalog');
  if (retry) return JSON.parse(retry);
  throw new Error('catalog temporarily unavailable');
}`
    },
    {
      type: "p",
      text: "A third option avoids the miss entirely: refresh popular keys in the background before they expire, or keep serving the stale value while one request refreshes it (stale-while-revalidate). For data where a few seconds of staleness is fine, this is the most robust approach."
    },
    {
      type: "cta",
      text: "Try it: \"The Thundering Herd Avalanche\" →",
      href: "/breakit/cloud-thundering-herd",
      note: "BreakIt challenge · JavaScript"
    },
    {
      type: "h2",
      text: "Problem 2: The Retry Storm"
    },
    {
      type: "p",
      text: "Retries help with brief, random failures. They hurt during an outage. If 100 clients each retry immediately up to 4 times, a struggling service receives 5 times its normal load at exactly the moment it can handle the least. I simulated a payment service that is down for 2 seconds, called by 100 clients at once, each allowed 5 attempts."
    },
    {
      type: "versions-table",
      headers: ["Retry strategy", "Calls to the failing service", "Succeeded", "What happened"],
      rows: [
        { version: "Immediate retry", released: "500 calls within ~0.11 s", status: "0 / 100", highlight: "All 5 attempts used up during the outage; peak of 500 calls in 100 ms" },
        { version: "Exponential backoff + full jitter", released: "500 calls spread over ~3.3 s", status: "45–50 / 100", highlight: "Peak of about 130–150 calls in 100 ms; later retries landed after recovery" }
      ]
    },
    {
      type: "code-block",
      label: "Backoff with full jitter (tested)",
      code: `const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function withRetry(fn, { tries = 5, baseMs = 250, capMs = 4000, isRetryable = () => true } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= tries - 1 || !isRetryable(err)) throw err;
      // "Full jitter": wait a random time between 0 and the exponential ceiling
      const ceiling = Math.min(capMs, baseMs * 2 ** attempt);
      await sleep(Math.random() * ceiling);
    }
  }
}`
    },
    {
      type: "p",
      text: "Retry only what is safe to repeat. A timeout on a payment request does not tell you whether the payment went through, so retrying it can charge the customer twice unless the API accepts an idempotency key. Retry 503s, 429s (respecting Retry-After) and connection errors; do not retry 400s, which will fail the same way every time. And limit retries at one layer only: if the browser, the API gateway and the service each retry 3 times, one failing call becomes 27."
    },
    {
      type: "p",
      text: "Backoff reduces the load; a circuit breaker removes it. After several consecutive failures the breaker \"opens\" and fails calls immediately without touching the service. After a cool-down it lets one trial request through (\"half-open\"); success closes the circuit, failure opens it again."
    },
    {
      type: "code-block",
      label: "A small circuit breaker (tested)",
      code: `class CircuitBreaker {
  constructor({ failureThreshold = 5, cooldownMs = 10_000 } = {}) {
    Object.assign(this, { failureThreshold, cooldownMs, state: 'CLOSED', failures: 0, openedAt: 0, trial: false });
  }
  async call(fn) {
    if (this.state === 'OPEN') {
      if (Date.now() - this.openedAt < this.cooldownMs) throw new Error('CIRCUIT_OPEN');
      this.state = 'HALF_OPEN';                       // cool-down over: allow one trial
    }
    if (this.state === 'HALF_OPEN') {
      if (this.trial) throw new Error('CIRCUIT_OPEN');
      this.trial = true;
    }
    try {
      const result = await fn();
      this.state = 'CLOSED'; this.failures = 0;
      return result;
    } catch (err) {
      this.failures++;
      if (this.state === 'HALF_OPEN' || this.failures >= this.failureThreshold) {
        this.state = 'OPEN'; this.openedAt = Date.now();
      }
      throw err;
    } finally {
      this.trial = false;
    }
  }
}

// Simulation: service down for 1.5 s, one request every 50 ms, 60 requests.
// 33 reached the service, 27 failed fast without calling it, 26 succeeded,
// and the breaker ended CLOSED once the service recovered.`
    },
    {
      type: "cta",
      text: "Try it: \"The Cascading Retry Storm\" →",
      href: "/breakit/cloud-retry-storm",
      note: "BreakIt challenge · JavaScript"
    },
    {
      type: "h2",
      text: "Problem 3: A Rate Limiter That Only Works on One Server"
    },
    {
      type: "p",
      text: "A rate limiter that counts requests in a `Map` inside the process works perfectly in testing. In production behind a load balancer with N servers, each server keeps its own count, so a client gets N times the limit. On serverless platforms it is worse: instances are created and destroyed constantly, and each new one starts at zero. The count has to live somewhere all instances share, typically Redis."
    },
    {
      type: "code-block",
      label: "Fixed-window limiter in Redis (works with any number of servers)",
      code: `// 100 requests per client per minute
async function allowRequest(redis, clientId, limit = 100, windowSec = 60) {
  const windowId = Math.floor(Date.now() / 1000 / windowSec);
  const key = \`rl:\${clientId}:\${windowId}\`;
  const count = await redis.incr(key);              // atomic across all servers
  if (count === 1) await redis.expire(key, windowSec + 5);   // set the expiry once
  return count <= limit;
}

app.use(async (req, res, next) => {
  try {
    if (!(await allowRequest(redis, req.ip))) {
      res.set('Retry-After', '60');
      return res.status(429).json({ error: 'Too many requests' });
    }
  } catch (err) {
    // Redis down: decide deliberately. Public read APIs usually fail OPEN (allow);
    // login, OTP and payment endpoints should fail CLOSED (deny).
    console.error('rate limiter unavailable', err);
  }
  next();
});`
    },
    {
      type: "p",
      text: "Two refinements for interviews. A fixed window lets a client send up to twice the limit around the boundary (100 requests at 0:59 and 100 more at 1:00); a sliding window or a token bucket in a short Lua script removes that. And `req.ip` is only correct if Express trusts the right proxy (`app.set('trust proxy', ...)`); otherwise every request appears to come from the load balancer, or a client can fake its IP with an X-Forwarded-For header."
    },
    {
      type: "cta",
      text: "Try it: \"The Stateless Gateway Bypass\" →",
      href: "/breakit/cloud-stateless-bypass",
      note: "BreakIt challenge · JavaScript"
    },
    {
      type: "h2",
      text: "Checklist"
    },
    {
      type: "do-dont",
      items: [
        { do: "Coalesce identical cache misses, and add jitter to TTLs.", dont: "Let every request that misses the cache query the database." },
        { do: "Release Redis locks only with the token you set (compare-and-delete).", dont: "Call DEL on a lock you may no longer own." },
        { do: "Retry with exponential backoff and full jitter, at one layer, only for retryable errors.", dont: "Retry immediately, at every layer, for every error." },
        { do: "Use idempotency keys for operations like payments.", dont: "Retry a non-idempotent request after a timeout." },
        { do: "Keep rate-limit counters in shared storage, and choose fail-open or fail-closed per endpoint.", dont: "Count requests in process memory behind a load balancer." }
      ]
    },
    {
      type: "h2",
      text: "Interview Questions on This Topic"
    },
    {
      type: "checklist",
      items: [
        "What is a cache stampede, and name three ways to prevent it.",
        "Why must a distributed lock be released with compare-and-delete instead of DEL?",
        "Why does adding random jitter to retries reduce load on a failing service?",
        "Explain the three states of a circuit breaker and what moves it between them.",
        "Why is an in-memory rate limiter wrong behind a load balancer? How does Redis fix it?",
        "What is the boundary problem of fixed-window rate limiting?"
      ]
    },
    {
      type: "h2",
      text: "Summary"
    },
    {
      type: "p",
      text: "All three problems are about synchronisation you did not ask for: clients that miss the cache together, retry together, or are counted separately when they should be counted together. The fixes de-synchronise them (single-flight, jitter, backoff) or give them one shared source of truth (a lock, a shared counter). Simulate the spike before production does it for you; each simulation above is under 40 lines."
    },
    {
      type: "callout",
      icon: "🎯",
      text: "The Bottom Line: At scale, \"everyone does the same thing at the same time\" is the failure mode. Add randomness where clients should spread out, and shared state where they should agree."
    }
  ]
};

export default post;
