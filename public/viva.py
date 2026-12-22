"""Viva engine: asks questions about a Python program, with answers found by running it.

No AI is involved. The program is traced line by line, and small changes are made to it
and run again. So every answer is something that really happened.

    questions(code)  ->  {"ok": True, "output": ..., "questions": [...]}
"""

import ast
import builtins
import io
import random
import re
import sys
import time
from contextlib import redirect_stderr, redirect_stdout

FILE = "<your code>"
MAX_STEPS = 20000
MAX_OUTPUT = 20000

SAME = "The output stays the same"
DIFFERENT = "The output changes"
CRASH = "The program stops with an error"
ENDLESS = "The program does not finish"


class _Stop(BaseException):
    pass


LONG_DECIMAL = re.compile(r"\d\.\d{5}")  # 24.44444: nobody should have to work that out by hand


# ------------------------------------------------------------------ running

def _show(value):
    """Short text for simple values, or None when a value is not good for a question."""
    simple = (int, float, str, bool, type(None))
    if not isinstance(value, simple):
        if type(value) not in (list, tuple, dict, set) or len(value) > 12:
            return None
        parts = value if not isinstance(value, dict) else [*value.keys(), *value.values()]
        if not all(isinstance(p, simple) for p in parts):
            return None
    text = repr(value)
    return text if len(text) <= 60 and not LONG_DECIMAL.search(text) else None


def run(code, stdin="", seconds=5, trace=False):
    """Run a program. Status is ok, error, syntax, endless (too many steps) or heavy (too slow, or prints too much)."""
    try:
        program = compile(code, FILE, "exec")
    except (SyntaxError, ValueError) as e:
        return {"status": "syntax", "output": "", "error": f"{type(e).__name__}: {e}", "line": getattr(e, "lineno", None), "steps": []}

    steps, open_lines, count, stopped = [], {}, 0, ""
    deadline = time.perf_counter() + seconds
    out = io.StringIO()
    lines = iter(stdin.splitlines())

    def fake_input(prompt=""):
        out.write(str(prompt))
        try:
            return next(lines)
        except StopIteration:
            raise EOFError("the program asked for more input than you gave") from None

    def close(frame):
        """The line that was running in this frame is finished: record what it left behind."""
        line = open_lines.pop(id(frame), None)
        if line is not None and trace:
            values = {k: _show(v) for k, v in frame.f_locals.items() if not k.startswith("_")}
            steps[line[1]]["values"] = {k: v for k, v in values.items() if v is not None}

    def tracer(frame, event, arg):
        nonlocal count, stopped
        if frame.f_code.co_filename != FILE:
            return None
        if event in ("line", "return"):
            close(frame)
        if event == "line":
            count += 1
            if count > MAX_STEPS:
                stopped = "endless"
            elif out.tell() > MAX_OUTPUT or time.perf_counter() > deadline:
                stopped = "heavy"
            if stopped:
                raise _Stop
            if trace:
                steps.append({"line": frame.f_lineno, "values": {}, "frame": id(frame)})
                open_lines[id(frame)] = (frame.f_lineno, len(steps) - 1)
        return tracer

    status, error, where = "ok", "", None
    names = {"__name__": "__main__", "__builtins__": {**vars(builtins), "input": fake_input}}
    random.seed(0)
    limit = sys.getrecursionlimit()
    old = sys.gettrace()
    sys.setrecursionlimit(min(limit, 400))
    try:
        with redirect_stdout(out), redirect_stderr(io.StringIO()):
            sys.settrace(tracer)
            try:
                exec(program, names)
            finally:
                sys.settrace(old)
    except _Stop:
        status = stopped
    except SystemExit:
        pass
    except BaseException as e:
        status, error = "error", f"{type(e).__name__}: {e}"
        tb = e.__traceback__
        while tb:
            if tb.tb_frame.f_code.co_filename == FILE:
                where = tb.tb_lineno
            tb = tb.tb_next
    finally:
        sys.setrecursionlimit(limit)
    return {"status": status, "output": out.getvalue(), "error": error, "line": where, "steps": steps, "count": count}


# ----------------------------------------------------------------- changing

SWAPS = {ast.Lt: ("<", "<="), ast.LtE: ("<=", "<"), ast.Gt: (">", ">="), ast.GtE: (">=", ">"),
         ast.Eq: ("==", "!="), ast.NotEq: ("!=", "=="), ast.Add: ("+", "-"), ast.Sub: ("-", "+"),
         ast.Mult: ("*", "+"), ast.FloorDiv: ("//", "/"), ast.Mod: ("%", "//"),
         ast.And: ("and", "or"), ast.Or: ("or", "and")}


def changes(code):
    """Small edits as (kind, line number, new code, new line). Each edit touches one line."""
    lines = code.split("\n")
    found = []

    def edit(line_no, start, end, old, new):
        """Replace `old` between two byte offsets of one line."""
        raw = lines[line_no - 1].encode()
        at = raw.find(old.encode(), start, end)
        if at < 0:
            return
        new_line = (raw[:at] + new.encode() + raw[at + len(old.encode()):]).decode()
        found.append(("change", line_no, "\n".join(lines[:line_no - 1] + [new_line] + lines[line_no:]), new_line.strip()))

    def between(op, left, right):
        if type(op) in SWAPS and left.end_lineno == right.lineno:
            old, new = SWAPS[type(op)]
            edit(right.lineno, left.end_col_offset, right.col_offset, old, new)

    def visit(node):
        if isinstance(node, (ast.JoinedStr, ast.Import, ast.ImportFrom)):
            return
        if isinstance(node, ast.Compare):
            for op, left, right in zip(node.ops, [node.left, *node.comparators], node.comparators):
                between(op, left, right)
        elif isinstance(node, ast.BinOp):
            text = any(isinstance(s, ast.Constant) and isinstance(s.value, str) for s in (node.left, node.right))
            if not text:
                between(node.op, node.left, node.right)
        elif isinstance(node, ast.BoolOp):
            between(node.op, node.values[0], node.values[1])
        elif isinstance(node, ast.AugAssign) and type(node.op) in (ast.Add, ast.Sub):
            old = "+=" if isinstance(node.op, ast.Add) else "-="
            edit(node.lineno, node.target.end_col_offset, node.value.col_offset, old, "=")
        elif isinstance(node, ast.Constant) and type(node.value) is int:
            edit(node.lineno, node.col_offset, node.end_col_offset, str(node.value), str(node.value + 1))
        if _can_remove(node) and node.lineno == node.end_lineno:
            line = lines[node.lineno - 1]
            if ";" not in line and not line.encode()[:node.col_offset].strip():
                gone = " " * node.col_offset + "pass"
                found.append(("remove", node.lineno, "\n".join(lines[:node.lineno - 1] + [gone] + lines[node.lineno:]), ""))
        for child in ast.iter_child_nodes(node):
            visit(child)

    visit(ast.parse(code))
    return found


def _can_remove(node):
    if isinstance(node, ast.Expr):
        return isinstance(node.value, ast.Call)
    return isinstance(node, (ast.Assign, ast.AugAssign, ast.Break, ast.Continue, ast.Return))


def _result(r):
    """What a reader would see after a run, short enough for an answer button."""
    if r["status"] == "error":
        return f"It stops with {r['error'].split(':')[0]}"
    if r["status"] == "endless":
        return "It does not finish"
    text = r["output"].rstrip("\n")
    if r["status"] != "ok":
        return None
    if not text.strip():
        return "It prints nothing"
    return text if len(text) <= 140 and text.count("\n") <= 5 and not LONG_DECIMAL.search(text) else None


# ---------------------------------------------------------------- questions

def _question(kind, line, ask, answer, wrong, proof, rng, detail="", nth=1, code=None):
    """Build a question with up to four options, or None if there are not enough wrong ones."""
    options = [answer]
    for w in wrong:
        if w not in options and len(options) < 4:
            options.append(w)
    if len(options) < 3:
        return None
    rng.shuffle(options)
    return {"kind": kind, "line": line, "ask": ask, "detail": detail, "options": options,
            "answer": options.index(answer), "proof": proof, "nth": nth, "code": code}


def _times(n):
    end = "th" if n % 100 in (11, 12, 13) else {1: "st", 2: "nd", 3: "rd"}.get(n % 10, "th")
    return {1: "the first time", 2: "the second time", 3: "the third time"}.get(n, f"the {n}{end} time")


def _value_questions(steps, rng):
    seen, history = {}, {}
    for i, s in enumerate(steps):
        seen[s["line"]] = s["nth"] = seen.get(s["line"], 0) + 1
        before = next((p["values"] for p in reversed(steps[max(0, i - 60):i]) if p["frame"] == s["frame"]), {})
        for name, value in s["values"].items():
            if before.get(name) != value:
                history.setdefault((s["line"], name), []).append((s["nth"], value))
    for (line, name), changed in history.items():
        values = [v for _, v in changed]
        if len(set(values)) < 2:
            continue
        # The middle of a loop shows more than its first or last turn.
        nth, answer = rng.choice([c for c in changed[1:6] if c[0] > 1] or changed[:1])
        i = values.index(answer)
        wrong = [v for v in (values[i + 1:i + 3] + values[max(0, i - 2):i][::-1]) if v != answer]
        try:
            number = int(answer)
            wrong += [str(number + 1), str(number - 1), str(number + 2)]
        except ValueError:
            pass
        path = ", then ".join(values[:6]) + (" and so on" if len(values) > 6 else "")
        yield _question("value", line, f"Line {line} has just run for {_times(nth)}. What is {name} now?", answer, wrong,
                        f"On line {line}, {name} became {path}.", rng, nth=nth)


def _count_questions(steps, tree, rng):
    counts = {}
    for s in steps:
        counts[s["line"]] = counts.get(s["line"], 0) + 1
    inside = {n.lineno for loop in ast.walk(tree) if isinstance(loop, (ast.For, ast.While, ast.If))
              for n in ast.walk(loop) if isinstance(n, ast.stmt)}
    loops = {n.lineno for n in ast.walk(tree) if isinstance(n, (ast.For, ast.While))}
    for line in sorted(inside):
        n = counts.get(line, 0)
        if n > 60 or n == 1:
            continue
        others = [c for c in dict.fromkeys(counts.values()) if c != n and abs(c - n) < 10]
        rng.shuffle(others)
        near = [n + 1, n - 1, *others[:2], n + 2, n * 2]
        text = lambda c: "Never" if c == 0 else "Once" if c == 1 else f"{c} times"  # noqa: E731
        yield _question("count", line, f"How many times does line {line} run in the whole program?", text(n),
                        [text(c) for c in near if c >= 0],
                        (f"It ran {text(n).lower()}." if n else "It never ran.")
                        + (" A loop line runs once more at the end, to find out that the loop is over." if n and line in loops else ""), rng)


def _next_questions(steps, tree, rng):
    after = {}
    for a, b in zip(steps, steps[1:]):
        if a["frame"] == b["frame"]:
            after.setdefault(a["line"], []).append(b["line"])
    for node in ast.walk(tree):
        if not isinstance(node, (ast.If, ast.While)) or node.lineno not in after:
            continue
        went = after[node.lineno]
        nth = rng.randrange(min(len(went), 3))
        answer = went[nth]
        targets = {node.body[0].lineno, *(n.lineno for n in node.orelse[:1]), *went}
        near = sorted({s["line"] for s in steps} - targets - {node.lineno}, key=lambda x: abs(x - node.lineno))
        wrong = [f"Line {t}" for t in [*sorted(targets), *near] if t != answer]
        yield _question("next", node.lineno, f"Line {node.lineno} runs for {_times(nth + 1)}. Which line runs next?",
                        f"Line {answer}", wrong, f"After line {node.lineno}, the program went to line {answer}.", rng, nth=nth + 1)


def _change_questions(code, stdin, base, rng, budget=30, seconds=8):
    edits = changes(code)
    ran = {s["line"] for s in base["steps"]}
    edits = [e for e in edits if e[1] in ran]
    rng.shuffle(edits)
    # Only printed text is compared, so "stays the same" could be wrong for a program that draws.
    draws = re.search(r"\b(matplotlib|seaborn|plotly|turtle)\b", code)
    results = []
    deadline = time.perf_counter() + seconds  # programs that import large libraries are slow to repeat
    for kind, line, new_code, new_line in edits[:budget]:
        if time.perf_counter() > deadline:
            break
        r = run(new_code, stdin, seconds=1)
        # "Does not finish" is only a fair answer when the original was far quicker.
        unsure = r["status"] == "endless" and base["count"] * 20 > MAX_STEPS
        unseen = draws and r["status"] == "ok" and r["output"] == base["output"]
        if r["status"] not in ("syntax", "heavy") and not unsure and not unseen:
            results.append((kind, line, new_line, new_code, r))
    before = _result(base)
    outcomes = [x for x in dict.fromkeys(_result(r) for *_, r in results) if x]

    for kind, line, new_line, new_code, r in results:
        now = _result(r)
        if kind == "remove":
            answer = {"error": CRASH, "endless": ENDLESS}.get(r["status"], SAME if r["output"] == base["output"] else DIFFERENT)
            proof = {CRASH: f"Without line {line}: {r['error']}", ENDLESS: f"Your program took {base['count']:,} steps. Without line {line}, it was still running after {MAX_STEPS:,}.",
                     SAME: f"Without line {line}, the output is exactly the same for this input.",
                     DIFFERENT: f"Without line {line}, the program prints nothing." if not r["output"].strip()
                     else f"Without line {line}, the program prints:\n{now or r['output'][:140]}"}[answer]
            yield _question("remove", line, f"You delete line {line}. What happens?", answer,
                            [SAME, DIFFERENT, CRASH, ENDLESS], proof, rng, code=new_code)
        elif now and before:
            wrong = [before] if now != before else []
            others = [o for o in outcomes if o not in (now, before)]
            wrong += rng.sample(others, k=min(3, len(others)))
            proof = "The output does not change." if now == before else f"Before the change:\n{before}\nAfter the change:\n{now}"
            yield _question("change", line, f"Line {line} is changed to this. What does the program do now?", now, wrong, proof, rng, new_line, code=new_code)


def other_input(code, stdin, rng):
    """The same input with other numbers of the same length, or the input itself if none works."""
    base = run(code, stdin)
    if base["status"] != "ok" or not re.search(r"\d", stdin):
        return stdin

    def swap(m):
        digits = m.group()
        return digits if digits[0] == "0" else str(rng.randrange(10 ** (len(digits) - 1), 10 ** len(digits)))
    for _ in range(8):
        new = re.sub(r"(?<![\w.])\d{1,9}(?![\w.])", swap, stdin)
        r = run(code, new, seconds=1)
        # Keep only inputs that make the program do a similar amount of work.
        if new != stdin and r["status"] == "ok" and base["count"] / 3 <= r["count"] <= base["count"] * 3:
            return new
    return stdin


def questions(code, stdin="", focus=(), how_many=6, seed=0):
    """Ask about a program. Lines in `focus` (for example pasted lines) are asked about first."""
    rng = random.Random(seed)
    code = code.replace("\r\n", "\n").expandtabs(4)
    if seed > 1:  # another round: new numbers, so answers cannot be remembered
        stdin = other_input(code, stdin, rng)
    base = run(code, stdin, trace=True)
    if base["status"] != "ok":
        reason = {"endless": f"Your program was still running after {MAX_STEPS:,} steps. Check for a loop that never ends, or use smaller numbers.",
                  "heavy": "This program takes too long or prints too much for a viva. Use smaller numbers."}.get(base["status"], base["error"])
        return {"ok": False, "reason": reason, "line": base["line"], "output": base["output"][:4000]}
    # Clock times and similar would make answers wrong, so only ask about stable programs.
    again = run(code, stdin)
    if again["output"] != base["output"]:
        return {"ok": False, "reason": "This program prints something different on every run, so its answers cannot be checked.",
                "line": None, "output": base["output"][:4000]}

    tree = ast.parse(code)
    pools = {
        "value": [q for q in _value_questions(base["steps"], rng) if q],
        "change": [], "remove": [],
        "count": [q for q in _count_questions(base["steps"], tree, rng) if q],
        "next": [q for q in _next_questions(base["steps"], tree, rng) if q],
    }
    for q in _change_questions(code, stdin, base, rng):
        if q:
            pools[q["kind"]].append(q)

    focus, used, picked, kinds_seen = set(focus), {}, [], {}
    order = ["value", "change", "remove", "next", "count"]
    removed = []
    while len(picked) < how_many and any(pools.values()):
        kind = min((k for k in order if pools[k]), key=lambda k: (kinds_seen.get(k, 0), order.index(k)))
        rng.shuffle(pools[kind])

        def cost(q):
            boring = q["kind"] == "remove" and q["options"][q["answer"]] in removed
            return used.get(q["line"], 0) * 2 + (0 if not focus or q["line"] in focus else 1) + boring
        q = min(pools[kind], key=cost)
        pools[kind].remove(q)
        kinds_seen[kind] = kinds_seen.get(kind, 0) + 1
        if used.get(q["line"], 0) >= 2 or (kind == "remove" and removed.count(q["options"][q["answer"]]) >= 2):
            continue
        used[q["line"]] = used.get(q["line"], 0) + 1
        if kind == "remove":
            removed.append(q["options"][q["answer"]])
        picked.append(q)
    return {"ok": True, "output": base["output"][:4000], "stdin": stdin, "questions": picked}
