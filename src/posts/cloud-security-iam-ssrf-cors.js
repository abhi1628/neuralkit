const post = {
  slug: "cloud-security-iam-ssrf-cors",
  title: "Three Cloud Security Mistakes That Leak Data: Wildcard IAM, SSRF and Misconfigured CORS",
  date: "December 17, 2026",
  readTime: "14 min read",
  category: "Cloud Security",
  categoryColor: "#ef4444",
  excerpt: "A policy with \"Resource\": \"*\", a URL-preview endpoint that can read your cloud credentials, and a CORS header that either breaks your login or opens it to every website. What each mistake allows, a tested SSRF guard, and the configurations to use instead.",
  coverEmoji: "🛡️",
  tags: ["Cloud Security", "AWS", "IAM", "SSRF", "CORS", "Node.js"],
  content: [
    {
      type: "intro",
      text: "Most cloud data leaks are not clever exploits. They are configuration that allowed more than anyone intended: a permission that covered every bucket instead of one, a server that fetched any URL a user typed, a header that told browsers any website may read the response. This guide covers three of these, explains exactly what each one allows an attacker to do, and gives a configuration or code you can use instead. The SSRF guard was tested against the attacks it is meant to stop; the results are shown."
    },
    {
      type: "h2",
      text: "Mistake 1: \"Resource\": \"*\" in an IAM Policy"
    },
    {
      type: "p",
      text: "An application only needs to read and write files in one S3 bucket. The quickest policy that makes the error go away is `Action: s3:GetObject, s3:PutObject` on `Resource: *`. That grants read and write on every object in every bucket the account owns: backups, logs, other teams' data. If the application is ever compromised (a leaked key, an SSRF bug like the one below), the attacker inherits all of it."
    },
    {
      type: "code-compare",
      label: "IAM policy for an app that uses one bucket",
      before: {
        version: "Every object in every bucket",
        code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "*"
    }
  ]
}`
      },
      after: {
        version: "One bucket, one prefix, HTTPS only",
        code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadWriteUploadsOnly",
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "arn:aws:s3:::my-app-data/uploads/*",
      "Condition": { "Bool": { "aws:SecureTransport": "true" } }
    },
    {
      "Sid": "ListOnlyThatPrefix",
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::my-app-data",
      "Condition": { "StringLike": { "s3:prefix": ["uploads/*"] } }
    }
  ]
}`
      }
    },
    {
      type: "p",
      text: "Note that this is valid JSON: IAM rejects policies with comments, so keep explanations in your documentation or in the `Sid` names. Also note the two different resource forms. Object actions (`GetObject`, `PutObject`) apply to `arn:aws:s3:::bucket/key`, while `ListBucket` applies to the bucket itself, `arn:aws:s3:::bucket`. Getting this wrong is the most common reason a scoped policy \"doesn't work\", which is how people end up back at `*`. Use IAM Access Analyzer to generate a policy from what the role actually used, then trim it."
    },
    {
      type: "cta",
      text: "Try it: \"The Over-Privileged S3 Bucket\" →",
      href: "/breakit/cloud-iam-exposure",
      note: "BreakIt challenge · IAM policy"
    },
    {
      type: "h2",
      text: "Mistake 2: Fetching Any URL the User Sends (SSRF)"
    },
    {
      type: "p",
      text: "Link previews, \"import from URL\", webhooks and PDF generators all make your server fetch a URL. Server-side request forgery (SSRF) is when an attacker makes your server fetch an address only the server can reach: `http://localhost:6379` (your Redis), an internal admin panel, or `http://169.254.169.254/`, the cloud metadata service that can hand out the server's temporary credentials. The 2019 Capital One breach began with an SSRF request to that metadata address."
    },
    {
      type: "p",
      text: "Many tutorials fix this by resolving the hostname with DNS, checking the IP, and then calling `axios.get(url)`. That has a gap: the HTTP library resolves the name again when it connects, and an attacker who controls DNS can return a public IP to your check and a private IP to the real request (DNS rebinding). The safe pattern is to check the IP at the moment the socket connects, inside the connection itself."
    },
    {
      type: "code-block",
      label: "Node.js: an SSRF-safe fetch (tested)",
      code: `import http from 'node:http';
import https from 'node:https';
import dns from 'node:dns';
import net from 'node:net';

function isPrivate(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 || (a === 169 && b === 254)       // loopback, link-local, metadata
      || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)       // private ranges
      || (a === 100 && b >= 64 && b <= 127) || a >= 224;                     // CGNAT, multicast, reserved
  }
  const v = ip.toLowerCase();
  if (v.startsWith('::ffff:')) return isPrivate(v.slice(7));                  // IPv4-mapped IPv6
  return v === '::' || v === '::1' || /^f[cd]/.test(v) || /^fe[89ab]/.test(v) || /^ff/.test(v);
}

// Runs when the socket connects, on the exact addresses it will use.
function safeLookup(hostname, options, cb) {
  dns.lookup(hostname, { ...options, all: true }, (err, addrs) => {
    if (err) return cb(err);
    if (addrs.some((a) => isPrivate(a.address))) return cb(new Error('blocked private address'));
    return options.all ? cb(null, addrs) : cb(null, addrs[0].address, addrs[0].family);
  });
}

export function safeGet(rawUrl, timeoutMs = 5000) {
  const url = new URL(rawUrl);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('only http and https');
  const host = url.hostname.replace(/^\\[|\\]$/g, '');
  // IP literals never go through the lookup hook, so check them here.
  if (net.isIP(host) && isPrivate(host)) throw new Error('blocked private address');
  const lib = url.protocol === 'https:' ? https : http;
  return new Promise((resolve, reject) => {
    const req = lib.get(url, { lookup: safeLookup, timeout: timeoutMs }, (res) => resolve(res));
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', reject);
  });
}
// Also: handle redirects yourself (max 3-4) and run every Location through safeGet again.`
    },
    {
      type: "versions-table",
      headers: ["URL sent by the attacker", "Result", "Caught by", "Why it matters"],
      rows: [
        { version: "http://127.0.0.1:PORT/", released: "Refused", status: "IP literal check", highlight: "The lookup hook alone let this through: it returned \"internal secret\" in the test" },
        { version: "http://localhost:PORT/", released: "Refused", status: "Lookup hook", highlight: "A name that resolves to a private address" },
        { version: "http://169.254.169.254/latest/meta-data/", released: "Refused", status: "IP literal check", highlight: "Cloud metadata service" },
        { version: "http://[::1]/", released: "Refused", status: "IP literal check", highlight: "IPv6 loopback" },
        { version: "http://2130706433:PORT/", released: "Refused", status: "IP literal check", highlight: "127.0.0.1 written as one decimal number; the URL parser normalises it" },
        { version: "file:///etc/passwd", released: "Refused", status: "Protocol check", highlight: "Only http and https are allowed" }
      ]
    },
    {
      type: "p",
      text: "The first row is the important one: Node.js skips the `lookup` function entirely when the host is already an IP address, so a guard that only hooks DNS can be bypassed by typing the IP. Two more layers are cheap and worth it. If you only need a few external sites, allow-list them. And on AWS, require IMDSv2 on your instances: the metadata service then demands a session token obtained with a PUT request, which a simple SSRF GET cannot do."
    },
    {
      type: "cta",
      text: "Try it: \"The Metadata Siphon\" →",
      href: "/breakit/cloud-ssrf-metadata",
      note: "BreakIt challenge · JavaScript"
    },
    {
      type: "h2",
      text: "Mistake 3: CORS Set to \"*\" With Credentials"
    },
    {
      type: "p",
      text: "CORS headers tell the browser which other websites may read your API's responses. Two mistakes are common. The first is sending `Access-Control-Allow-Origin: *` together with `Access-Control-Allow-Credentials: true`. Browsers refuse this combination, so logged-in requests from your own frontend fail, and the developer starts looking for a way around it. The second mistake is that way around it: copying whatever `Origin` header arrives back into the response. That allows every website on the internet to make logged-in requests to your API with the visitor's cookies and read the answers."
    },
    {
      type: "code-compare",
      label: "CORS middleware for an API with cookie login",
      before: {
        version: "Broken (\"*\" with credentials), and the usual bad fix",
        code: `app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Credentials', 'true');   // browsers reject this pair
  next();
});

// The "fix" that is worse: trust every origin
// res.setHeader('Access-Control-Allow-Origin', req.headers.origin);`
      },
      after: {
        version: "Explicit allow-list, Vary, preflight handled",
        code: `const ALLOWED = new Set(['https://app.example.com', 'https://admin.example.com']);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  res.setHeader('Vary', 'Origin');                    // caches must key on Origin
  if (origin && ALLOWED.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);   // preflight
  next();
});`
      }
    },
    {
      type: "p",
      text: "Compare origins exactly. Checks like `origin.endsWith('example.com')` also match `evil-example.com`, and `origin.includes('example.com')` matches `example.com.attacker.net`. Remember too that CORS is enforced by browsers only. It does not stop curl, scripts or other servers, so it never replaces authentication and authorisation on the server. Cookies should be `SameSite=Lax` or `Strict` where possible, which blocks most cross-site requests before CORS is even involved."
    },
    {
      type: "cta",
      text: "Try it: \"The Open Vault Gateway\" →",
      href: "/breakit/cloud-cors-wildcard",
      note: "BreakIt challenge · JavaScript"
    },
    {
      type: "h2",
      text: "Checklist"
    },
    {
      type: "do-dont",
      items: [
        { do: "Scope IAM policies to exact ARNs and prefixes; review them with Access Analyzer.", dont: "Use \"Resource\": \"*\" to make an AccessDenied error go away." },
        { do: "Check the destination IP when the socket connects, and check IP literals separately.", dont: "Resolve DNS once, check it, then let the HTTP library resolve again." },
        { do: "Require IMDSv2 on cloud instances.", dont: "Leave the metadata service reachable with a plain GET." },
        { do: "Allow-list exact CORS origins and send Vary: Origin.", dont: "Reflect any Origin header, or match origins with endsWith/includes." },
        { do: "Treat CORS as a browser feature, and authenticate every request on the server.", dont: "Rely on CORS to keep non-browser clients out." }
      ]
    },
    {
      type: "h2",
      text: "Interview Questions on This Topic"
    },
    {
      type: "checklist",
      items: [
        "What is the principle of least privilege? Write a policy that lets a role read one S3 prefix.",
        "Why does s3:ListBucket use a different Resource ARN from s3:GetObject?",
        "What is SSRF, and why is the address 169.254.169.254 a common target?",
        "Explain DNS rebinding and how checking at connect time prevents it.",
        "Why do browsers reject Access-Control-Allow-Origin: * with credentials?",
        "Does CORS protect an API from curl? What does protect it?"
      ]
    },
    {
      type: "h2",
      text: "Summary"
    },
    {
      type: "p",
      text: "Each of these mistakes grants more than intended: more resources, more destinations, more origins. The fix in every case is to name exactly what is allowed and deny the rest, and to enforce it at the last possible moment (the IAM evaluation, the socket connect, the browser response), where there is no gap for an attacker to slip through."
    },
    {
      type: "callout",
      icon: "🎯",
      text: "The Bottom Line: Wildcards are for prototypes. Before anything reaches production, replace every * in your policies, fetchers and CORS headers with an explicit list."
    }
  ]
};

export default post;
