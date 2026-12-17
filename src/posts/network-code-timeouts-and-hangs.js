const post = {
  slug: "network-code-timeouts-and-hangs",
  title: "Network Code That Never Hangs: Timeouts, Slow Clients and Dirty Data (Python & C++)",
  date: "December 17, 2026",
  readTime: "14 min read",
  category: "Systems Engineering",
  categoryColor: "#00bce4",
  excerpt: "Most network bugs are not crashes. They are programs that wait forever: a device that stops answering, a client that sends one byte a second, a line that ends in an invisible \\r. Four bugs, measured on a real machine, with fixes in Python and C++.",
  coverEmoji: "🔌",
  tags: ["Python", "C++", "Networking", "Sockets", "Timeouts", "Interview Prep"],
  content: [
    {
      type: "intro",
      text: "Network code rarely fails loudly. It fails by waiting. A switch stops answering and your monitoring script freezes for hours. A thread blocks on recv() and never comes back. An attacker opens a connection and sends one byte per second, and your server politely waits. A checksum that is obviously correct fails the comparison because of a character you cannot see. This guide walks through four of these bugs, shows each one happening on a real machine with the measured result, and gives a fix you can copy. Every number below comes from running the code, not from a slide."
    },
    {
      type: "h2",
      text: "Bug 1: The Default Timeout Is \"Forever\""
    },
    {
      type: "p",
      text: "In Python, a new socket has no timeout. `socket.getdefaulttimeout()` returns `None`, and `urllib.request.urlopen()` and `requests.get()` inherit that unless you pass a timeout yourself. So when a device accepts the TCP connection and then stops responding (a hung firmware, a full queue, a half-dead link), the read waits forever. Your script does not crash, does not log anything, and does not move on to the next device."
    },
    {
      type: "code-compare",
      label: "Polling a device over HTTP",
      before: {
        version: "Hangs forever if the device stops answering",
        code: `import urllib.request

def fetch_status(url):
    # No timeout: the read blocks until the device answers.
    # If it never answers, neither does this function.
    with urllib.request.urlopen(url) as resp:
        return resp.read()`
      },
      after: {
        version: "Gives up after 3 seconds and reports why",
        code: `import urllib.request
import urllib.error

def fetch_status(url, timeout=3.0):
    try:
        with urllib.request.urlopen(url, timeout=timeout) as resp:
            return resp.read()
    except TimeoutError:
        # The device accepted the connection but stopped answering
        print(f"{url}: no response within {timeout} s")
    except urllib.error.URLError as e:
        # DNS failure, refused connection, or a timeout while CONNECTING
        # (urllib wraps connect-time errors in URLError; e.reason holds the cause)
        print(f"{url}: connection failed: {e.reason}")
    return None`
      }
    },
    {
      type: "p",
      text: "I tested this against a local server that accepts connections and never replies. With `timeout=2`, `urlopen` raised `TimeoutError('timed out')` after 2.03 seconds. Without a timeout it simply never returned. Two details trip people up. First, since Python 3.10 `socket.timeout` is just another name for `TimeoutError`, so catching either works. Second, a timeout while connecting arrives wrapped in `URLError`, while a timeout while reading arrives as a bare `TimeoutError`. Catch both, or one of the two failure modes will still crash your loop."
    },
    {
      type: "callout",
      icon: "💡",
      text: "With the requests library, `timeout=3` sets the connect timeout AND the timeout between bytes, not a limit on the whole download. A server that trickles data slowly can still keep you busy far longer than 3 seconds. Bug 3 below explains why, and how to set a real deadline."
    },
    {
      type: "cta",
      text: "Try it: find the bug in \"The Python Connection Hang\" →",
      href: "/breakit/cisco-unhandled-rejection",
      note: "BreakIt challenge · Python · about 5 minutes"
    },
    {
      type: "h2",
      text: "Bug 2: One Stuck Client Leaks a Thread Forever"
    },
    {
      type: "p",
      text: "The classic threaded TCP server starts one thread per connection. Each thread loops on `recv()`. If a client vanishes without closing the connection (a phone that loses signal, a device that loses power), `recv()` blocks forever and the thread never exits. Do that a few thousand times and the process runs out of memory or file descriptors. Two more problems usually ride along: a bare `except: pass` that hides every error, and no `close()` on the way out."
    },
    {
      type: "code-compare",
      label: "Threaded telemetry server",
      before: {
        version: "Threads and sockets pile up",
        code: `import socket, threading

def handle(conn):
    while True:
        try:
            data = conn.recv(1024)     # blocks forever on a silent client
            if not data:
                break
            process(data)
        except Exception:
            pass                       # hides errors; loop spins on a dead socket

def serve():
    srv = socket.create_server(("0.0.0.0", 8080))
    while True:
        conn, _ = srv.accept()
        threading.Thread(target=handle, args=(conn,)).start()   # no upper limit`
      },
      after: {
        version: "Bounded workers, idle timeout, guaranteed close",
        code: `import socket
from concurrent.futures import ThreadPoolExecutor

IDLE_TIMEOUT = 30.0      # seconds without data before we give up on a client
MAX_CLIENTS = 200        # hard upper limit on concurrent handlers

def handle(conn, addr):
    conn.settimeout(IDLE_TIMEOUT)
    with conn:                              # always closes the socket
        while True:
            try:
                data = conn.recv(1024)
            except TimeoutError:
                print(f"{addr}: idle for {IDLE_TIMEOUT} s, closing")
                return
            except OSError as e:
                print(f"{addr}: connection error: {e}")
                return
            if not data:                    # client closed cleanly
                return
            process(data)

def serve():
    srv = socket.create_server(("0.0.0.0", 8080))
    with ThreadPoolExecutor(max_workers=MAX_CLIENTS) as pool:
        while True:
            conn, addr = srv.accept()
            pool.submit(handle, conn, addr)`
      }
    },
    {
      type: "p",
      text: "The pool caps how many clients are served at once; extra connections wait in the queue instead of spawning unlimited threads. The `with conn:` block guarantees the file descriptor is released on every path, including exceptions. Pick the idle timeout from the protocol: if devices send a heartbeat every 10 seconds, 30 seconds of silence means the device is gone."
    },
    {
      type: "cta",
      text: "Try it: \"The Dangling Thread Pool Leak\" →",
      href: "/breakit/cisco-async-leak",
      note: "BreakIt challenge · Python"
    },
    {
      type: "h2",
      text: "Bug 3: A Per-Read Timeout Does Not Stop a Slow Client"
    },
    {
      type: "p",
      text: "This is the bug behind the Slowloris attack, and most \"fixed\" examples online still have it. The usual advice is to set `SO_RCVTIMEO` (in C/C++) or `settimeout()` (in Python) so that `recv()` gives up after a few seconds. But that timeout applies to each read separately. A client that sends one byte every second never trips a 2-second read timeout, so it can hold your connection (and the thread or slot behind it) for as long as it likes. Open a few hundred of those and the server stops accepting real users."
    },
    {
      type: "p",
      text: "I measured it. A C++ server read an HTTP request with a 2-second `SO_RCVTIMEO`. A Python client sent the 26-byte request one byte per second. The server accepted the request after 26.0 seconds: every single read finished within the timeout, so it never fired. The same server with a 3-second deadline for the whole request dropped the client after 3.0 seconds."
    },
    {
      type: "versions-table",
      headers: ["Server read strategy", "Slow client held the connection for", "Result", "Why"],
      rows: [
        { version: "SO_RCVTIMEO = 2 s per read", released: "26.0 s", status: "Accepted", highlight: "Each 1-byte read arrives within 2 s, so the timeout never fires" },
        { version: "3 s deadline for the whole request", released: "3.0 s", status: "Dropped", highlight: "The remaining budget shrinks with every read; poll() waits only for what is left" }
      ]
    },
    {
      type: "code-block",
      label: "C++: read a request with a deadline for the WHOLE request (tested)",
      code: `#include <chrono>
#include <poll.h>
#include <string>
#include <sys/socket.h>

using Clock = std::chrono::steady_clock;

// Returns the request headers, or "" if the client is too slow, too big or gone.
std::string readRequest(int fd, std::chrono::milliseconds budget) {
    const auto deadline = Clock::now() + budget;
    std::string req;
    char buf[512];
    while (req.find("\\r\\n\\r\\n") == std::string::npos) {
        if (req.size() > 8192) return "";                 // header too large
        auto left = std::chrono::duration_cast<std::chrono::milliseconds>(
                        deadline - Clock::now()).count();
        if (left <= 0) return "";                         // out of time
        pollfd p{fd, POLLIN, 0};
        if (poll(&p, 1, static_cast<int>(left)) <= 0) return "";   // timeout or error
        ssize_t n = recv(fd, buf, sizeof buf, 0);
        if (n <= 0) return "";                            // closed or error
        req.append(buf, static_cast<size_t>(n));
    }
    return req;
}`
    },
    {
      type: "p",
      text: "The same idea works in Python: record `deadline = time.monotonic() + 3` before the loop and call `conn.settimeout(deadline - time.monotonic())` before every `recv()`, giving up when the remainder reaches zero. In production you usually get this from the layer in front of your code: nginx's `client_header_timeout` and `client_body_timeout`, or the header timeout of your load balancer. Know which layer enforces it, and test it with a client that drips bytes."
    },
    {
      type: "cta",
      text: "Try it: \"The Un-Timed Socket Starvation\" →",
      href: "/breakit/cisco-slowloris-timeout",
      note: "BreakIt challenge · C++"
    },
    {
      type: "h2",
      text: "Bug 4: The Checksum Is Right, but the Comparison Fails"
    },
    {
      type: "p",
      text: "Logs and device output often come from Windows machines or network equipment that end lines with `\\r\\n` (bytes 0x0D 0x0A) instead of Unix's `\\n`. If you read with `splitlines()` you are safe, but many scripts split on `\\n` or take the last comma-separated field directly. The last field then keeps an invisible `\\r`. `print()` shows `A4F2` on screen, while the value is actually `'A4F2\\r'`, and `'A4F2' == 'A4F2\\r'` is `False`. Valid frames get rejected and nobody can see why."
    },
    {
      type: "code-compare",
      label: "Verifying a checksum from a log line",
      before: {
        version: "Fails on CRLF input and on upper/lower case differences",
        code: `def verify(line, expected):
    fields = line.split(",")
    return fields[2] == expected       # 'a4f2\\r' != 'a4f2'`
      },
      after: {
        version: "Normalises the field, rejects malformed lines",
        code: `import hmac

def verify(line, expected):
    fields = line.split(",")
    if len(fields) < 3:
        return False                                  # malformed record
    got = fields[2].strip().lower()                   # drops \\r, \\n, spaces
    want = expected.strip().lower()
    return hmac.compare_digest(got, want)

# Debug tip: print(repr(value)) shows hidden characters: 'A4F2\\r'`
      }
    },
    {
      type: "p",
      text: "Lower-casing is right for hex checksums, where `A4F2` and `a4f2` mean the same thing. It is wrong for passwords, tokens and Base64 data, where case matters. `hmac.compare_digest` compares in constant time, which matters when the value is a secret such as an HMAC signature; for a plain integrity checksum a normal `==` after normalising is fine. When in doubt, use `repr()` while debugging: it is the fastest way to see what your string really contains."
    },
    {
      type: "cta",
      text: "Try it: \"The Malformed Checksum Matcher\" →",
      href: "/breakit/cisco-checksum-failure",
      note: "BreakIt challenge · Python"
    },
    {
      type: "h2",
      text: "Checklist for Any Code That Talks to a Network"
    },
    {
      type: "do-dont",
      items: [
        { do: "Pass an explicit timeout to every network call (urlopen, requests, socket, database drivers).", dont: "Rely on library defaults. In Python the default is no timeout at all." },
        { do: "Set a deadline for the whole operation, not only for each read.", dont: "Assume SO_RCVTIMEO or settimeout() protects you from slow clients." },
        { do: "Cap concurrent work with a pool or a semaphore.", dont: "Start one unbounded thread per connection." },
        { do: "Close sockets in a with-block or finally.", dont: "Swallow exceptions with a bare except: pass." },
        { do: "Normalise text fields (strip, and lower-case where case does not matter) before comparing.", dont: "Trust that the input has Unix line endings." }
      ]
    },
    {
      type: "h2",
      text: "Interview Questions on This Topic"
    },
    {
      type: "checklist",
      items: [
        "What is the default timeout of a Python socket, and what happens when a peer stops responding?",
        "Why does a per-read timeout not protect a server from a Slowloris attack? How would you fix it?",
        "Why does a timeout during connect raise a different exception from a timeout during read in urllib?",
        "How would you limit the number of clients a threaded server handles at once?",
        "What is the byte-level difference between LF and CRLF line endings, and how can it break a comparison?",
        "When should you use hmac.compare_digest instead of ==?"
      ]
    },
    {
      type: "h2",
      text: "Summary"
    },
    {
      type: "p",
      text: "Every network operation needs an answer to the question \"how long am I willing to wait?\" Python's answer by default is \"forever\". Give every call a timeout, give every request a total deadline, put a ceiling on concurrency, and clean your input before comparing it. Then test with a misbehaving peer: a server that never replies and a client that drips one byte a second will find these bugs in minutes."
    },
    {
      type: "callout",
      icon: "🎯",
      text: "The Bottom Line: A timeout per read is not a deadline. Measure how long your code can be held by the slowest, rudest peer you can imagine, and make that number small."
    }
  ]
};

export default post;
