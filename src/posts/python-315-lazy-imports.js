const post = {
  slug: "python-315-lazy-imports",
  title: "Python 3.15's lazy import: Cut Startup Time With One Keyword",
  date: "December 4, 2026",
  readTime: "9 min read",
  category: "Python",
  categoryColor: "#3776ab",
  excerpt: "Python 3.15 adds a lazy keyword for imports. We benchmarked a real CLI: startup dropped from 472 ms to 20 ms without moving a single import inside a function. Here is how it works, the numbers, and the traps.",
  coverEmoji: "💤",
  tags: ["Python", "Python 3.15", "Performance", "PEP 810", "CLI"],
  content: [
    {
      type: "intro",
      text: "Every Python CLI that imports pandas at the top of the file makes the user wait for pandas, even when they only typed --version. For years the fix was ugly: move imports inside functions, scatter them across the codebase, and hope nobody moves them back. Python 3.15 (released 9 October 2026) fixes this at the language level with PEP 810: explicit lazy imports. You write `lazy import pandas as pd` at the top of the file, and Python only loads pandas the first time your code actually touches `pd`. I measured it on a small but realistic CLI. Startup for the fast path went from 472 ms to 20 ms."
    },
    {
      type: "h2",
      text: "What the lazy Keyword Actually Does"
    },
    {
      type: "p",
      text: "A normal import runs the module immediately: Python finds the file, executes it top to bottom, and executes everything it imports in turn. pandas alone pulls in numpy and dozens of submodules. A lazy import does none of that. It binds the name to a lightweight placeholder object. The real import happens the first time you use the name, for example `pd.DataFrame(...)`. After that first use, the name points to the real module and there is no further overhead."
    },
    {
      type: "code-compare",
      label: "Same file, one keyword per line",
      before: {
        version: "Python 3.14 and earlier (eager)",
        code: `import sys
import json
import sqlite3
import asyncio
import requests
import pandas as pd
from rich.console import Console

# All of these run before main() even starts`
      },
      after: {
        version: "Python 3.15 (lazy)",
        code: `import sys
lazy import json
lazy import sqlite3
lazy import asyncio
lazy import requests
lazy import pandas as pd
lazy from rich.console import Console

# Nothing loads until the name is first used`
      }
    },
    {
      type: "p",
      text: "You can see the placeholder yourself. Right after `lazy import json`, `'json' in sys.modules` is False. Call `json.dumps(1)` once and it becomes True. Inspect `type(globals()['json'])` before first use and Python 3.15 reports a `lazy_import` object, not a module."
    },
    {
      type: "h2",
      text: "The Benchmark: A Real CLI, Measured"
    },
    {
      type: "p",
      text: "The test program is a small log tool with two commands. `--version` prints one line and needs no libraries. `export` builds a pandas DataFrame and prints CSV. The file imports json, sqlite3, asyncio, requests, pandas and rich at the top, which is how most real scripts look. Setup: CPython 3.15 (pre-release build 3.15.0b4), Linux, 2 vCPUs, pandas 3.1.2, numpy 2.5.5, requests 2.34.2, rich 15.0.0. Each number is the median wall-clock time of 40 runs after 3 warm-up runs."
    },
    {
      type: "versions-table",
      headers: ["Run", "Median time", "Result", "What happens"],
      rows: [
        { version: "Eager imports, --version", released: "472 ms", status: "Baseline", highlight: "Loads pandas, numpy, requests, rich and asyncio just to print one line" },
        { version: "lazy imports, --version", released: "20 ms", status: "23x faster", highlight: "Nothing heavy loads. Almost the same as starting an empty interpreter (17 ms)" },
        { version: "Eager imports, export", released: "448 ms", status: "Baseline", highlight: "Needs pandas, but still pays for requests, rich and asyncio" },
        { version: "lazy imports, export", released: "354 ms", status: "21% faster", highlight: "pandas still loads (it is used). The unused modules are skipped" },
        { version: "Eager file + -X lazy_imports=all", released: "16 ms", status: "No code change", highlight: "The interpreter flag makes every top-level import lazy" }
      ]
    },
    {
      type: "p",
      text: "Two lessons sit in that table. First, lazy imports do not make pandas itself faster: the export command still pays roughly 265 ms for pandas because it really uses it. Second, the biggest win is on the paths that do not need the heavy library at all, which in a CLI is often the most common path: --help, --version, tab completion, input validation errors."
    },
    {
      type: "h2",
      text: "Find Your Slow Imports First"
    },
    {
      type: "p",
      text: "Do not guess which imports are expensive. Python has shipped a built-in import profiler since 3.7. Run your program with `-X importtime` and sort by the cumulative column (in microseconds)."
    },
    {
      type: "code-block",
      label: "Profiling imports (real output from the benchmark, trimmed)",
      code: `$ python -X importtime eager_cli.py --version 2>&1 | sort -t'|' -k2 -n -r

import time: self [us] | cumulative | imported package
import time:       412 |     265315 | pandas
import time:       410 |      88491 | requests
import time:       364 |      47367 | asyncio
import time:      4243 |      21053 | rich.console
import time:       266 |       5958 | json
import time:       177 |       2137 | sqlite3

# pandas: 265 ms, requests: 88 ms, asyncio: 47 ms
# json and sqlite3 are cheap; making them lazy changes little`
    },
    {
      type: "code-block",
      label: "The benchmark script (run it on your own project)",
      code: `import subprocess, sys, time, statistics

def median_ms(args, runs=40, warmup=3):
    times = []
    for _ in range(runs + warmup):
        start = time.perf_counter()
        subprocess.run([sys.executable, *args],
                       stdout=subprocess.DEVNULL, check=True)
        times.append(time.perf_counter() - start)
    return statistics.median(times[warmup:]) * 1000

for label, args in [
    ("bare interpreter", ["-c", "pass"]),
    ("eager --version", ["eager_cli.py", "--version"]),
    ("lazy  --version", ["lazy_cli.py", "--version"]),
]:
    print(f"{label:20s} {median_ms(args):7.1f} ms")`
    },
    {
      type: "h2",
      text: "The Rules: Where lazy Is Not Allowed"
    },
    {
      type: "p",
      text: "The keyword only works for top-level imports. Python 3.15 rejects it with a SyntaxError in three places, and the messages are clear about why."
    },
    {
      type: "code-block",
      label: "What the compiler refuses",
      code: `def load():
    lazy import json
# SyntaxError: lazy import not allowed inside functions

try:
    lazy import json
except ImportError:
    pass
# SyntaxError: lazy import not allowed inside try/except blocks

lazy from os import *
# SyntaxError: lazy from ... import * is not allowed`
    },
    {
      type: "p",
      text: "The try/except rule matters most in practice. The classic pattern of `try: import ujson as json` / `except ImportError: import json` cannot be lazy, because the whole point of that block is to find out right now whether the module exists."
    },
    {
      type: "h2",
      text: "The Trap: Errors Move to First Use"
    },
    {
      type: "p",
      text: "With an eager import, a typo or a missing package crashes the program on line 1. With a lazy import, the program starts normally and crashes later, wherever the name is first used. That could be deep inside a rarely used command, in production, at 2 AM."
    },
    {
      type: "code-block",
      label: "A typo that survives startup (real 3.15 output)",
      code: `lazy import reqests          # typo
print("started fine")
reqests.get

# Output:
# started fine
# Traceback (most recent call last):
#   File "typo.py", line 1, in <module>
#     lazy import reqests
# ImportError: lazy import of 'reqests' raised an exception during resolution
#   ...
#   File "typo.py", line 3, in <module>
#     reqests.get
# ModuleNotFoundError: No module named 'reqests'. Did you mean: 'requests'?`
    },
    {
      type: "p",
      text: "The good news: the traceback shows both the line where the name was used and the original import line, so the bug is easy to find once it fires. The bad news: it only fires if a test exercises that code path. Lazy imports make import-smoke tests more important, not less."
    },
    {
      type: "do-dont",
      items: [
        { do: "Make heavy, optional libraries lazy: pandas, numpy, requests, plotting and ML frameworks.", dont: "Make every import lazy by reflex. Cheap stdlib modules like json save almost nothing." },
        { do: "Profile with -X importtime before and after, and keep the numbers in the pull request.", dont: "Assume an import is slow because the library is big. Measure it." },
        { do: "Keep eager any import that must run for its side effects: plugin registration, monkeypatching, logging setup.", dont: "Lazy-load a module whose job is to register something at import time. It will silently never register." },
        { do: "Add a test that imports and touches every lazy name once, so typos and missing packages fail in CI.", dont: "Rely on startup succeeding as proof that all dependencies are installed." }
      ]
    },
    {
      type: "h2",
      text: "Supporting Python 3.14 and Older"
    },
    {
      type: "p",
      text: "The `lazy` keyword is new syntax, so a file that uses it will not even parse on Python 3.14. If your package supports older versions, use the module-level `__lazy_modules__` list instead. Python 3.15 reads it and makes the listed imports lazy. Older versions see an ordinary variable and import everything eagerly, exactly as before."
    },
    {
      type: "code-block",
      label: "Backward-compatible lazy imports",
      code: `__lazy_modules__ = ["pandas", "requests"]

import pandas as pd      # lazy on 3.15+, eager on older versions
import requests          # lazy on 3.15+, eager on older versions
import os                # not listed: always eager`
    },
    {
      type: "p",
      text: "For experiments without touching code, there is a global switch: the `-X lazy_imports` command-line option or the `PYTHON_LAZY_IMPORTS` environment variable. `all` makes every import lazy, `normal` (the default) respects the keyword, and `none` turns lazy imports off everywhere. At runtime, `sys.set_lazy_imports()` and `sys.get_lazy_imports()` change and read the same mode. Use `all` to see what your app would gain, then add the keyword to the specific imports that matter."
    },
    {
      type: "h2",
      text: "Interview Talking Points"
    },
    {
      type: "p",
      text: "Python 3.15 is recent enough that most candidates have not used lazy imports yet. Being able to explain the trade-off clearly is an easy way to stand out in a Python round."
    },
    {
      type: "checklist",
      items: [
        "What happens, step by step, when Python executes a normal import statement?",
        "Why does lazy import not make the program faster when the module is always used?",
        "Why is lazy import not allowed inside a try/except block?",
        "How would you find which imports slow down a program's startup?",
        "Give an example of a module that must not be imported lazily, and explain why.",
        "How would you adopt lazy imports in a library that must still support Python 3.12?"
      ]
    },
    {
      type: "h2",
      text: "Summary and Core Takeaway"
    },
    {
      type: "p",
      text: "Lazy imports are the cleanest startup-time fix Python has ever offered: imports stay at the top of the file where readers expect them, and you only pay for what you use. On paths that skip heavy libraries, the gain is dramatic (472 ms to 20 ms in our test). On paths that use them, the gain is only the modules you were loading for nothing. The cost is that import errors move from startup to first use, so test coverage has to catch them."
    },
    {
      type: "callout",
      icon: "🎯",
      text: "The Bottom Line: Run `python -X importtime` on your project today. Put `lazy` in front of the two or three imports at the top of that list, keep side-effect imports eager, and add one test that touches every lazy name."
    }
  ]
};

export default post;
