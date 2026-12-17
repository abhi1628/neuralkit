const post = {
  slug: "concurrency-bugs-race-deadlock-leaks",
  title: "Race Conditions, Deadlocks and Leaked Workers: Concurrency Bugs You Can Reproduce in 20 Lines",
  date: "December 17, 2026",
  readTime: "14 min read",
  category: "Systems Engineering",
  categoryColor: "#00bce4",
  excerpt: "A rate limiter with 50 tokens that lets 59 requests through. Two threads that wait for each other forever. 40 processes spawned in one burst. Each bug reproduced and measured in Python (plus one in Node.js), with the fix and why it works.",
  coverEmoji: "🧵",
  tags: ["Python", "Concurrency", "Threading", "Multiprocessing", "Node.js", "Interview Prep"],
  content: [
    {
      type: "intro",
      text: "Concurrency bugs are hard because they rarely show up when you test. They depend on timing: two threads have to arrive at the wrong moment, or traffic has to spike. The good news is that each classic bug can be forced to happen with a few lines of code. Once you have seen it happen, the fix stops feeling like a rule to memorise and starts feeling obvious. Below are four bugs, each reproduced on a real machine. The outputs shown are what the code actually printed."
    },
    {
      type: "h2",
      text: "Bug 1: Check-Then-Act (the Race Condition)"
    },
    {
      type: "p",
      text: "A token-bucket rate limiter checks whether tokens are left, does a little work, then takes one. With one thread that is fine. With many threads, several of them can pass the check before any of them takes a token. The `time.sleep(0.001)` below stands in for real work between the check and the update (logging, a dictionary lookup, a network call); without it the race still exists, it just happens less often."
    },
    {
      type: "code-block",
      label: "Reproducing the race: 50 tokens, 200 threads (tested)",
      code: `import threading, time

state = {"tokens": 50, "forwarded": 0}

def throttle():
    if state["tokens"] > 0:          # 1. check
        time.sleep(0.001)            #    ...other threads run here...
        state["tokens"] -= 1         # 2. act
        state["forwarded"] += 1

threads = [threading.Thread(target=throttle) for _ in range(200)]
for t in threads: t.start()
for t in threads: t.join()
print(state)

# Three real runs:
# {'tokens': -6, 'forwarded': 56}
# {'tokens': -5, 'forwarded': 55}
# {'tokens': -9, 'forwarded': 59}`
    },
    {
      type: "p",
      text: "Fifty tokens, fifty-nine requests let through, and a negative token count. The fix is to make the check and the update one indivisible step by holding a lock across both. With the lock the same test printed exactly `{'tokens': 0, 'forwarded': 50}` every time."
    },
    {
      type: "code-block",
      label: "Fix: hold the lock across the check AND the update",
      code: `import threading

lock = threading.Lock()
tokens = 50

def throttle():
    global tokens
    with lock:                       # check and act are now one atomic step
        if tokens > 0:
            tokens -= 1
            return True
        return False
    # Keep slow work (I/O, logging) OUTSIDE the lock so other threads are not blocked.`
    },
    {
      type: "p",
      text: "A common misunderstanding: \"Python has a GIL, so I don't need locks.\" The GIL makes single bytecode operations atomic, but `tokens -= 1` after an `if` is several operations, and a thread switch can happen between any two of them. Python 3.13 and later also offer a free-threaded build without a GIL at all, where unprotected shared state breaks even more readily. In a web app with several server processes, a threading lock is not enough either; the counter has to live in shared storage such as Redis (see the guide on rate limiting at scale)."
    },
    {
      type: "cta",
      text: "Try it: \"The Racing Rate Limiter\" →",
      href: "/breakit/cisco-token-bucket",
      note: "BreakIt challenge · Python"
    },
    {
      type: "h2",
      text: "Bug 2: Two Locks, Opposite Order (the Deadlock)"
    },
    {
      type: "p",
      text: "Thread one takes lock A then wants lock B. Thread two takes lock B then wants lock A. Each holds what the other needs, and both wait forever. To make the deadlock visible instead of freezing the test, the version below waits at most one second for the second lock. Both threads reported failure, which is exactly the deadlock."
    },
    {
      type: "code-block",
      label: "Reproducing a deadlock safely (tested)",
      code: `import threading, time

a, b = threading.Lock(), threading.Lock()

def one():
    with a:
        time.sleep(0.05)                    # give the other thread time to take b
        if b.acquire(timeout=1): b.release(); print("one ok")
        else: print("one: could not get lock B -> deadlock")

def two():
    with b:
        time.sleep(0.05)
        if a.acquire(timeout=1): a.release(); print("two ok")
        else: print("two: could not get lock A -> deadlock")

# Output:
# one: could not get lock B -> deadlock
# two: could not get lock A -> deadlock`
    },
    {
      type: "p",
      text: "A deadlock needs four conditions at once (mutual exclusion, hold and wait, no preemption, circular wait), and breaking any one of them prevents it. The cheapest one to break is the circular wait: decide on a single global order and always take locks in that order. When the locks are chosen at run time (for example, locking two bank accounts for a transfer), sort them by a stable key first."
    },
    {
      type: "code-block",
      label: "Fix: one global lock order",
      code: `def transfer(src, dst, amount):
    # Always lock the account with the smaller id first, whichever way the money moves.
    first, second = sorted((src, dst), key=lambda acc: acc.id)
    with first.lock, second.lock:
        src.balance -= amount
        dst.balance += amount`
    },
    {
      type: "p",
      text: "Two more defences are worth knowing for interviews. `lock.acquire(timeout=...)` turns a silent freeze into an error you can log and retry. And the best lock is the one you do not need: hand work to a single owner thread through a `queue.Queue`, so only one thread ever touches the shared data."
    },
    {
      type: "cta",
      text: "Try it: \"The Thread Lock Deadlock\" →",
      href: "/breakit/cisco-deadlock-queue",
      note: "BreakIt challenge · Python"
    },
    {
      type: "h2",
      text: "Bug 3: A Process per Event (Unbounded Workers and Zombies)"
    },
    {
      type: "p",
      text: "To use all CPU cores, someone starts a new `multiprocessing.Process` for every incoming job and never joins it. Two things go wrong. First, a burst of events becomes a burst of processes: each one is a full Python interpreter with its own memory, so 40 events means 40 interpreters fighting for, say, 4 cores. Second, finished children stay in the process table as zombies until the parent collects their exit status."
    },
    {
      type: "code-block",
      label: "What actually happened on a 2-core machine (tested)",
      code: `import multiprocessing as mp, time

def work(x):
    time.sleep(1)
    return x * 2

if __name__ == "__main__":
    for i in range(40):                      # a burst of 40 events
        mp.Process(target=work, args=(i,)).start()
    print(len(mp.active_children()), "processes alive")   # 40
    time.sleep(1.5)
    # ps showed 40 children in state Z (zombie) at this point
    mp.active_children()                     # collecting status reaps them
    # ps now showed 0 zombies`
    },
    {
      type: "p",
      text: "To be precise about zombies: `multiprocessing` reaps finished children the next time you start a process or call `active_children()`, so they do not grow forever in a busy program. They do pile up while the parent is idle, and the real damage is the unbounded burst. The fix is a fixed-size pool, created once and shut down cleanly, with results collected so errors are not lost."
    },
    {
      type: "code-block",
      label: "Fix: a bounded pool with collected results",
      code: `import time
from concurrent.futures import ProcessPoolExecutor, as_completed

def work(x):
    time.sleep(1)                       # stand-in for one second of CPU work
    if x == 5:
        raise ValueError("bad input")
    return x * 2

if __name__ == "__main__":
    jobs = range(8)
    with ProcessPoolExecutor(max_workers=4) as pool:       # never more than 4 workers
        futures = {pool.submit(work, j): j for j in jobs}
        for fut in as_completed(futures):
            try:
                print(futures[fut], "->", fut.result())
            except Exception as e:                          # errors surface here
                print(futures[fut], "failed:", e)
    # Leaving the with-block waits for the workers and shuts them down.
    # Tested: 8 one-second jobs on 4 workers took 2.0 s, with 4 children alive,
    # and job 5's error was printed ("5 failed: bad input") instead of vanishing.`
    },
    {
      type: "cta",
      text: "Try it: \"The Orphaned Process Leak\" →",
      href: "/breakit/cisco-dangling-pool",
      note: "BreakIt challenge · Python"
    },
    {
      type: "h2",
      text: "Bug 4 (Node.js): Background Work With No Timeout"
    },
    {
      type: "p",
      text: "A common Node.js pattern sends a response to the user and fires a logging or analytics request in the background. If the analytics server hangs, each of those background requests stays pending, holding a socket and memory. A popular \"fix\" wraps the request in `Promise.race` with a timer. That stops your code from waiting, but it does not cancel the request: I tested it against a server that never replies, and after the race rejected at 1,005 ms, the connection was still open on the server. Cancel the request itself with an `AbortSignal`."
    },
    {
      type: "code-compare",
      label: "Fire-and-forget telemetry in Express",
      before: {
        version: "Pending forever; rejections unhandled",
        code: `app.post('/api/order', (req, res) => {
  fetch('http://analytics.internal/log', {       // no timeout
    method: 'POST',
    body: JSON.stringify(req.body),
  });                                             // no .catch()
  res.status(202).send('accepted');
});`
      },
      after: {
        version: "Cancelled after 3 s; errors logged, never thrown",
        code: `app.post('/api/order', (req, res) => {
  fetch('http://analytics.internal/log', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req.body),
    signal: AbortSignal.timeout(3000),          // cancels the request itself
  }).catch((err) => {
    // err.name === 'TimeoutError' when the 3 s limit was hit
    console.warn('analytics log skipped:', err.name, err.message);
  });
  res.status(202).send('accepted');
});`
      }
    },
    {
      type: "p",
      text: "The `.catch()` matters as much as the timeout. Since Node.js 15, an unhandled promise rejection crashes the whole process by default, so one bad analytics call can take your API down. If the background work is important (sending an email, writing an audit record), do not fire and forget at all: put it on a queue that retries."
    },
    {
      type: "cta",
      text: "Try it: \"The Dangling Background Leak\" →",
      href: "/breakit/cloud-promise-leak",
      note: "BreakIt challenge · JavaScript"
    },
    {
      type: "h2",
      text: "Rules of Thumb"
    },
    {
      type: "do-dont",
      items: [
        { do: "Hold one lock across the whole check-and-update.", dont: "Check under one lock and update under another, or without any." },
        { do: "Take multiple locks in one fixed global order.", dont: "Let each code path choose its own order." },
        { do: "Use a fixed-size pool and collect every result.", dont: "Start a thread or process per event with no upper limit." },
        { do: "Cancel slow work with AbortSignal (Node) or a timeout argument (Python).", dont: "Use Promise.race as if it cancelled anything." },
        { do: "Keep slow I/O outside critical sections.", dont: "Do network calls while holding a lock." }
      ]
    },
    {
      type: "h2",
      text: "Interview Questions on This Topic"
    },
    {
      type: "checklist",
      items: [
        "Why can a race condition happen in Python even though it has a GIL?",
        "Name the four conditions for a deadlock. Which one is easiest to break, and how?",
        "What is a zombie process, and what removes it from the process table?",
        "Why is a fixed-size pool usually better than one thread or process per task?",
        "Does Promise.race cancel the slower promise? How do you actually cancel a fetch?",
        "Why does a threading.Lock not protect a counter shared by several web server processes?"
      ]
    },
    {
      type: "h2",
      text: "Summary"
    },
    {
      type: "p",
      text: "Each of these bugs comes from the same mistake: assuming that the order in which things run is the order in which you wrote them. Make shared updates atomic, make lock order fixed, put a ceiling on how much work can run at once, and make every background task cancellable. Then reproduce the bug on purpose, as above, so you know your fix actually works."
    },
    {
      type: "callout",
      icon: "🎯",
      text: "The Bottom Line: If you cannot reproduce a concurrency bug, you cannot prove you fixed it. Force the bad timing with a small sleep, watch it fail, then watch your fix hold."
    }
  ]
};

export default post;
