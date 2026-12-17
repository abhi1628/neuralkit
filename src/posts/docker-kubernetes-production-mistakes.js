const post = {
  slug: "docker-kubernetes-production-mistakes",
  title: "Running Containers in Production: Root Users, PID 1 and Liveness Probes That Kill Healthy Apps",
  date: "December 17, 2026",
  readTime: "13 min read",
  category: "DevOps",
  categoryColor: "#0ea5e9",
  excerpt: "Three container mistakes that pass every local test: running as root, putting your app at PID 1 without an init, and a liveness probe that restarts every pod when the database blinks. What goes wrong, and Dockerfiles and Kubernetes YAML that fix it.",
  coverEmoji: "🐳",
  tags: ["Docker", "Kubernetes", "DevOps", "Container Security", "Node.js", "Interview Prep"],
  content: [
    {
      type: "intro",
      text: "A container that works on your laptop can still be a problem in production. It may run as root, so a bug in your app becomes root access inside the container. It may ignore the stop signal, so every deploy waits ten seconds and then kills requests mid-flight. Or its health check may be wired so that a short database outage restarts every copy of the app at once. None of these show up in a quick `docker run`. This guide explains each one and gives configuration you can use as a starting point."
    },
    {
      type: "h2",
      text: "Mistake 1: Running as Root"
    },
    {
      type: "p",
      text: "Unless a Dockerfile says otherwise, the process runs as UID 0 (root) inside the container. Containers share the host's kernel, so root inside a container is closer to root on the host than many people assume: a container-escape bug, a mounted host directory or the Docker socket, or a privileged flag can turn it into real host access. Even without an escape, root can modify the app's own files, which makes a compromise persistent. The official Node.js images ship with an unprivileged user called `node` precisely for this."
    },
    {
      type: "code-compare",
      label: "Node.js Dockerfile",
      before: {
        version: "Runs as root, dev dependencies included",
        code: `FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 8080
CMD ["node", "server.js"]`
      },
      after: {
        version: "Non-root, production dependencies only",
        code: `FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app

# Install dependencies first so this layer is cached between code changes
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# App files owned by the unprivileged "node" user that the image provides
COPY --chown=node:node . .

USER node
EXPOSE 8080
CMD ["node", "server.js"]`
      }
    },
    {
      type: "p",
      text: "Three details from the fixed version. Environment variables need the `ENV` instruction; a bare `NODE_ENV=production` line is a syntax error in a Dockerfile. `npm ci --omit=dev` replaces the older `--only=production` flag. And add a `.dockerignore` with `node_modules`, `.git` and `.env`, so secrets and your local packages never end up in the image. In Kubernetes, enforce the same rule from outside the image with a security context."
    },
    {
      type: "code-block",
      label: "Kubernetes: refuse to run as root",
      code: `securityContext:
  runAsNonRoot: true
  runAsUser: 1000
  allowPrivilegeEscalation: false
  readOnlyRootFilesystem: true      # write only to mounted volumes such as /tmp
  capabilities:
    drop: ["ALL"]`
    },
    {
      type: "cta",
      text: "Try it: \"The Root Privilege Breach\" →",
      href: "/breakit/cloud-docker-root",
      note: "BreakIt challenge · Dockerfile"
    },
    {
      type: "h2",
      text: "Mistake 2: Your App Is PID 1 and Does Not Know It"
    },
    {
      type: "p",
      text: "The first process in a container gets process ID 1, a job normally done by an init system such as systemd. The Linux kernel treats PID 1 specially in two ways that matter here. First, signals like SIGTERM have no default action for PID 1: if your program has not installed a handler, the signal is ignored. So `docker stop` (or a Kubernetes rolling update) sends SIGTERM, waits out the grace period (10 seconds in Docker, 30 in Kubernetes by default), and then sends SIGKILL, cutting off any request in progress. Second, PID 1 inherits orphaned child processes and is expected to reap them; an app that spawns subprocesses (shell commands, headless browsers) and never reaps them accumulates zombie processes."
    },
    {
      type: "p",
      text: "There are two complementary fixes. Run a tiny init as PID 1, which forwards signals to your app and reaps zombies: `docker run --init` adds one, or add tini in the image. And handle SIGTERM in the app so it stops accepting new work and finishes what it has."
    },
    {
      type: "code-block",
      label: "Dockerfile: tini as PID 1",
      code: `FROM node:22-alpine
RUN apk add --no-cache tini
ENV NODE_ENV=production
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --chown=node:node . .
USER node
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "server.js"]

# Use the exec form (JSON array) for CMD. The shell form, CMD node server.js,
# starts /bin/sh, which does not forward SIGTERM to node.`
    },
    {
      type: "code-block",
      label: "Node.js: graceful shutdown on SIGTERM",
      code: `const server = app.listen(8080);
let shuttingDown = false;

process.on('SIGTERM', () => {
  shuttingDown = true;                       // readiness probe starts failing (see below)
  server.close(() => {                       // stop accepting; wait for in-flight requests
    db.end().finally(() => process.exit(0));
  });
  setTimeout(() => process.exit(1), 25_000).unref();   // hard stop before the grace period ends
});`
    },
    {
      type: "cta",
      text: "Try it: \"The Zombie Process Apocalypse\" →",
      href: "/breakit/cloud-zombie-pid",
      note: "BreakIt challenge · Dockerfile"
    },
    {
      type: "h2",
      text: "Mistake 3: A Liveness Probe That Checks the Database"
    },
    {
      type: "p",
      text: "Kubernetes has three probes with different jobs. The liveness probe answers \"is this process stuck beyond recovery?\" and failing it makes Kubernetes restart the container. The readiness probe answers \"should this pod receive traffic right now?\" and failing it only removes the pod from the load balancer. The startup probe protects slow-starting apps from the other two until they are up."
    },
    {
      type: "p",
      text: "The death spiral happens when the liveness endpoint queries the database. The database has a 20-second hiccup, every pod's liveness check fails, and Kubernetes restarts every pod. The restarted pods all reconnect at once (adding load to a database that is just recovering), and while they start up there is no capacity at all. A dependency problem has become a full outage. The database belongs in readiness, not liveness."
    },
    {
      type: "code-compare",
      label: "Health endpoints in Express",
      before: {
        version: "Liveness depends on the database",
        code: `app.get('/healthz', async (req, res) => {
  try {
    await db.query('SELECT 1');           // DB blip => every pod restarts
    res.send('ok');
  } catch {
    res.status(500).send('db down');
  }
});`
      },
      after: {
        version: "Liveness: the process. Readiness: can it serve?",
        code: `// Liveness: answer from the process itself. No I/O, no dependencies.
app.get('/livez', (req, res) => res.send('alive'));

// Readiness: may this pod take traffic? Fails during shutdown or when the DB is unreachable.
app.get('/readyz', async (req, res) => {
  if (shuttingDown) return res.status(503).send('shutting down');
  try {
    await db.query({ text: 'SELECT 1', query_timeout: 1000 });   // keep the check fast (pg option; use your driver's timeout)
    res.send('ready');
  } catch {
    res.status(503).send('not ready');
  }
});`
      }
    },
    {
      type: "code-block",
      label: "Kubernetes probes with sensible starting values",
      code: `startupProbe:              # gives the app up to 30 x 2 s = 60 s to start
  httpGet: { path: /livez, port: 8080 }
  periodSeconds: 2
  failureThreshold: 30
livenessProbe:             # restart only if the process stops answering for ~30 s
  httpGet: { path: /livez, port: 8080 }
  periodSeconds: 10
  timeoutSeconds: 2
  failureThreshold: 3
readinessProbe:            # leave the load balancer quickly, rejoin quickly
  httpGet: { path: /readyz, port: 8080 }
  periodSeconds: 5
  timeoutSeconds: 2
  failureThreshold: 2`
    },
    {
      type: "p",
      text: "One more trap: a readiness check that depends on a shared database also fails on every pod at once during an outage, leaving no pods in the load balancer. That is sometimes acceptable (nothing could be served anyway), but for apps that can serve cached or partial results, consider making readiness check only what this particular pod needs, and degrade gracefully inside the app instead."
    },
    {
      type: "cta",
      text: "Try it: \"The Liveness Probe Death Spiral\" →",
      href: "/breakit/cloud-k8s-spiral",
      note: "BreakIt challenge · Kubernetes YAML"
    },
    {
      type: "h2",
      text: "Checklist"
    },
    {
      type: "do-dont",
      items: [
        { do: "Add USER node (or your own unprivileged user) and runAsNonRoot in Kubernetes.", dont: "Ship images that run as root by default." },
        { do: "Use ENV for environment variables and npm ci --omit=dev.", dont: "Write bare VAR=value lines or install dev dependencies in production images." },
        { do: "Run an init (docker run --init or tini) and handle SIGTERM.", dont: "Use the shell form of CMD, which swallows signals." },
        { do: "Keep liveness dependency-free; put database checks in readiness.", dont: "Restart pods because something else is down." },
        { do: "Use a startup probe for slow starts.", dont: "Set a long initialDelaySeconds on liveness and hope it is enough." }
      ]
    },
    {
      type: "h2",
      text: "Interview Questions on This Topic"
    },
    {
      type: "checklist",
      items: [
        "Why is running a container as root risky if containers are isolated?",
        "What is special about PID 1 in Linux? What happens to SIGTERM if PID 1 has no handler?",
        "What is the difference between the exec form and the shell form of CMD?",
        "Explain liveness, readiness and startup probes. Which one should check the database?",
        "Describe how a liveness probe can turn a short database outage into a full outage.",
        "What should an application do when it receives SIGTERM?"
      ]
    },
    {
      type: "h2",
      text: "Summary"
    },
    {
      type: "p",
      text: "Production containers need three things a local test never checks: the least privilege they can run with, correct behaviour when they are asked to stop, and health checks that tell Kubernetes the truth about the process rather than about its dependencies. Get these right once in a base Dockerfile and a deployment template, and every service you ship afterwards inherits them."
    },
    {
      type: "callout",
      icon: "🎯",
      text: "The Bottom Line: Liveness asks \"is my process alive?\", not \"is everything I depend on alive?\" Restarting a healthy process never fixes a broken database."
    }
  ]
};

export default post;
