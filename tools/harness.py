import io
import json
import sys
import traceback


def _line_in_user_code(exc):
    line = None
    for frame in traceback.extract_tb(exc.__traceback__):
        if frame.filename == "<your code>":
            line = frame.lineno
    return line


def _describe(exc):
    line = _line_in_user_code(exc)
    where = f"line {line}: " if line else ""
    text = str(exc)
    return f"{where}{type(exc).__name__}" + (f": {text}" if text else "")


def run_drill(user_code, tests_code, prelude="", postlude=""):
    # prelude (ListNode, TreeNode, builders) runs first, so line numbers in errors match the user's code.
    report = {"compile_error": None, "cases": [], "stdout": ""}
    captured = io.StringIO()
    real_stdout = sys.stdout
    sys.stdout = captured
    try:
        space = {"__name__": "__main__"}
        if prelude:
            exec(compile(prelude, "<helpers>", "exec"), space)
        try:
            exec(compile(user_code, "<your code>", "exec"), space)
        except SyntaxError as exc:
            report["compile_error"] = f"line {exc.lineno}: {type(exc).__name__}: {exc.msg}"
        except Exception as exc:
            report["compile_error"] = _describe(exc)
        else:
            if postlude:  # connects LeetCode-style code to the checks
                exec(compile(postlude, "<adapter>", "exec"), space)

            def expect(got, want, what):
                assert got == want and type(got) is type(want), f"{what} returned {got!r}, expected {want!r}"

            space["expect"] = expect
            exec(compile(tests_code, "<checks>", "exec"), space)
            for name, check in space["CASES"]:
                try:
                    check()
                except AssertionError as exc:
                    report["cases"].append({"name": name, "ok": False, "why": str(exc) or "wrong answer"})
                except Exception as exc:
                    report["cases"].append({"name": name, "ok": False, "why": _describe(exc)})
                else:
                    report["cases"].append({"name": name, "ok": True, "why": ""})
    finally:
        sys.stdout = real_stdout
    report["stdout"] = captured.getvalue()[-4000:]
    return json.dumps(report)


import ast

_SCRATCH_SETUP = """
from typing import *
import bisect, collections, functools, heapq, itertools, math, string
from collections import Counter, OrderedDict, defaultdict, deque
from functools import lru_cache
from heapq import heapify, heappop, heappush
"""


def run_scratch(user_code):
    # Runs the scratch pad as written. A bare last line is shown as a value, as a notebook would.
    report = {"error": None, "stdout": "", "value": None}
    captured = io.StringIO()
    real_stdout = sys.stdout
    sys.stdout = captured
    try:
        space = {"__name__": "__main__"}
        exec(_SCRATCH_SETUP, space)
        try:
            tree = ast.parse(user_code, "<your code>")
            last = tree.body.pop() if tree.body and isinstance(tree.body[-1], ast.Expr) else None
            exec(compile(tree, "<your code>", "exec"), space)
            if last is not None:
                value = eval(compile(ast.Expression(last.value), "<your code>", "eval"), space)
                if value is not None:
                    report["value"] = repr(value)[:2000]
        except SyntaxError as exc:
            report["error"] = f"line {exc.lineno}: {type(exc).__name__}: {exc.msg}"
        except Exception as exc:
            report["error"] = _describe(exc)
    finally:
        sys.stdout = real_stdout
    report["stdout"] = captured.getvalue()[-8000:]
    return json.dumps(report)


def _short(node, limit=60):
    try:
        text = ast.unparse(node)
    except Exception:
        return "this"
    return text if len(text) <= limit else text[:limit - 1] + "…"


def _call_name(node):
    if not isinstance(node, ast.Call):
        return None, None
    if isinstance(node.func, ast.Attribute):
        return node.func.attr, _short(node.func.value, 30)
    if isinstance(node.func, ast.Name):
        return node.func.id, None
    return None, None


def _say_call(node, into=None):
    name, owner = _call_name(node)
    args = [_short(a, 40) for a in node.args]
    first = args[0] if args else ""
    got = f" and names it {into}" if into else ""
    if name == "heappush" and len(args) == 2:
        return f"Pushes {args[1]} onto the heap {args[0]}. The smallest item stays on top."
    if name == "heappop" and args:
        return f"Takes the smallest item off the heap {first}{got}."
    if name == "print":
        return f"Prints {', '.join(args) or 'an empty line'}."
    if not owner:
        return None
    if name == "append":
        return f"Adds {first} to the end of {owner}."
    if name == "appendleft":
        return f"Adds {first} to the front of {owner}."
    if name == "popleft":
        return f"Takes the oldest item out of {owner}{got}. First in, first out: a queue."
    if name == "pop" and not args:
        return f"Takes the last item off {owner}{got}. Last in, first out: a stack."
    if name == "pop":
        return f"Removes {first} from {owner}{got}."
    if name == "add":
        return f"Adds {first} to the set {owner}."
    if name == "sort":
        return f"Sorts {owner} in place. Sorting costs O(n log n)."
    if name == "get" and into:
        return f"Looks up {first} in {owner}{got}" + (f", or uses {args[1]} if it is missing." if len(args) > 1 else ".")
    return None


def _say_assign(node, targets, value):
    target = ", ".join(_short(t, 40) for t in targets)
    if len(targets) == 1 and isinstance(targets[0], ast.Tuple) and isinstance(value, ast.Tuple):
        left = [_short(e, 30) for e in targets[0].elts]
        right = [_short(e, 30) for e in value.elts]
        if len(left) == 2 and left == right[::-1]:
            return f"Swaps {left[0]} and {left[1]} in one step."
        if len(left) == 2 and len(right) == 2 and right[0] == "0" and right[1].startswith("len(") and right[1].endswith("- 1"):
            return f"Starts two pointers: {left[0]} at the front and {left[1]} at the back."
        if len(left) == len(right):
            return "Sets " + " and ".join(f"{a} to {b}" for a, b in zip(left, right)) + "."
    if len(targets) == 1 and isinstance(targets[0], ast.Subscript):
        return f"Stores {_short(value, 40)} in {_short(targets[0].value, 30)} at {_short(targets[0].slice, 30)}."
    if isinstance(value, ast.Call):
        said = _say_call(value, into=target)
        if said:
            return said
        name, _ = _call_name(value)
        args = [_short(a, 40) for a in value.args]
        if name == "dict":
            return f"Creates {target}, a dict (hash map): finding a key takes one step."
        if name == "defaultdict":
            return f"Creates {target}, a dict that fills in a default value for a missing key."
        if name == "Counter":
            return f"Creates {target}, a dict that counts how often each item appears."
        if name == "set":
            return f"Creates {target}, a set: asking 'have I seen this?' takes one step."
        if name == "deque":
            return f"Creates {target}, a queue that is fast at both ends."
        if name == "len" and args:
            return f"Stores the length of {args[0]} in {target}."
        if name == "sorted" and args:
            return f"Makes a sorted copy of {args[0]} and names it {target}. Sorting costs O(n log n)."
        if name in ("max", "min") and len(args) == 2:
            return f"Keeps the {'larger' if name == 'max' else 'smaller'} of {args[0]} and {args[1]} in {target}."
    if isinstance(value, (ast.Dict, ast.DictComp)):
        empty = isinstance(value, ast.Dict) and not value.keys
        return f"Creates {target}, {'an empty' if empty else 'a'} dict (hash map): finding a key takes one step."
    if isinstance(value, (ast.Set, ast.SetComp)):
        return f"Creates {target}, a set: asking 'have I seen this?' takes one step."
    if isinstance(value, ast.List):
        return f"Creates {target}, an empty list." if not value.elts else f"Creates the list {target}."
    if isinstance(value, ast.ListComp):
        return f"Builds the list {target} in one line."
    if isinstance(value, ast.BinOp) and isinstance(value.op, ast.FloorDiv) and _short(value.right) == "2":
        return f"Finds the middle position and names it {target}."
    return f"Sets {target} to {_short(value)}."


def _say(node):
    if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
        args = [a.arg for a in node.args.args if a.arg != "self"]
        takes = " and ".join(args) if len(args) < 3 else ", ".join(args[:-1]) + " and " + args[-1]
        return f"Defines the function {node.name}, which takes {takes or 'nothing'}."
    if isinstance(node, ast.ClassDef):
        return f"Starts the class {node.name}. LeetCode wraps each solution in a class; in a shared doc a plain function is fine."
    if isinstance(node, (ast.Import, ast.ImportFrom)):
        names = ", ".join(a.name for a in node.names)
        return f"Imports {names}" + (f" from {node.module}." if isinstance(node, ast.ImportFrom) else ".")
    if isinstance(node, ast.Assign):
        return _say_assign(node, node.targets, node.value)
    if isinstance(node, ast.AnnAssign):
        return _say_assign(node, [node.target], node.value) if node.value else f"Says what type {_short(node.target)} will hold."
    if isinstance(node, ast.AugAssign):
        t, v = _short(node.target, 40), _short(node.value, 40)
        if isinstance(node.op, ast.Add):
            return f"Adds {v} to {t}."
        if isinstance(node.op, ast.Sub):
            return f"Takes {v} away from {t}."
        if isinstance(node.op, ast.Mult):
            return f"Multiplies {t} by {v}."
        return f"Updates {t} using {v}."
    if isinstance(node, ast.For):
        t, it = _short(node.target, 30), node.iter
        name, owner = _call_name(it)
        args = [_short(a, 30) for a in it.args] if isinstance(it, ast.Call) else []
        if name == "range" and len(args) == 1:
            inner, _ = _call_name(it.args[0])
            if inner == "len" and it.args[0].args:
                return f"Loops over every position in {_short(it.args[0].args[0], 30)}, calling the position {t}."
            return f"Repeats {args[0]} times, counting {t} up from 0."
        if name == "range" and len(args) >= 2:
            return f"Counts {t} from {args[0]} up to, but not including, {args[1]}" + (f", in steps of {args[2]}." if len(args) > 2 else ".")
        if name == "enumerate" and args:
            return f"Loops over {args[0]}, giving the position and the item together as {t}."
        if name == "items" and owner:
            return f"Loops over every key and value in {owner}, as {t}."
        if isinstance(it, (ast.Tuple, ast.List)) and len(it.elts) >= 2:
            return f"Tries each of the {len(it.elts)} options in turn, as {t}."
        return f"Loops over each item in {_short(it, 40)}, calling it {t}."
    if isinstance(node, ast.While):
        if isinstance(node.test, ast.Name):
            return f"Repeats until {node.test.id} is empty."
        if isinstance(node.test, ast.Constant) and node.test.value is True:
            return "Repeats until a break or a return stops it."
        return f"Repeats while {_short(node.test)}."
    if isinstance(node, ast.If):
        test = node.test
        if isinstance(test, ast.UnaryOp) and isinstance(test.op, ast.Not) and isinstance(test.operand, ast.Name):
            return f"Checks whether {test.operand.id} is empty or false."
        if isinstance(test, ast.Compare) and len(test.ops) == 1:
            left, right = _short(test.left, 40), _short(test.comparators[0], 40)
            if isinstance(test.ops[0], ast.In):
                return f"Checks whether {left} is in {right}."
            if isinstance(test.ops[0], ast.NotIn):
                return f"Checks whether {left} is missing from {right}."
            if isinstance(test.ops[0], ast.Eq):
                return f"Checks whether {left} equals {right}."
        return f"Checks whether {_short(test)}."
    if isinstance(node, ast.Return):
        return f"Returns {_short(node.value)} and leaves the function." if node.value is not None else "Leaves the function without a value."
    if isinstance(node, ast.Expr):
        if isinstance(node.value, ast.Call):
            return _say_call(node.value) or f"Calls {_short(node.value)}."
        if isinstance(node.value, ast.Constant) and isinstance(node.value.value, str):
            return "A note for the reader. Python skips it."
        return f"Works out {_short(node.value)}. Run shows its value if this is the last line."
    if isinstance(node, ast.Continue):
        return "Skips straight to the next turn of the loop."
    if isinstance(node, ast.Break):
        return "Leaves the loop now."
    if isinstance(node, ast.Pass):
        return "A placeholder: nothing happens here yet."
    if isinstance(node, (ast.Nonlocal, ast.Global)):
        return f"Lets this function change {', '.join(node.names)} from outside it."
    if isinstance(node, ast.Delete):
        return f"Removes {', '.join(_short(t, 30) for t in node.targets)}."
    if isinstance(node, ast.Raise):
        return "Stops with an error."
    if isinstance(node, ast.Try):
        return "Tries the lines below and catches an error if one happens."
    if isinstance(node, ast.With):
        return "Opens something for the lines below and closes it afterwards."
    return None


def _walk(body, notes, elif_of=None):
    for node in body:
        text = _say(node)
        if text and elif_of is not None and isinstance(node, ast.If) and len(body) == 1 and node.col_offset == elif_of.col_offset:
            text = "Otherwise, " + text[0].lower() + text[1:]
        if text:
            notes.setdefault(node.lineno, text)
        for field in ("body", "orelse", "finalbody"):
            child = getattr(node, field, None)
            if isinstance(child, list):
                _walk(child, notes, node if field == "orelse" and isinstance(node, ast.If) else None)
        for handler in getattr(node, "handlers", []):
            _walk(handler.body, notes)


def _patterns(tree):
    nodes = list(ast.walk(tree))
    calls = {_call_name(n)[0] for n in nodes if isinstance(n, ast.Call)}
    found = []
    keyed = any(isinstance(n, (ast.Dict, ast.DictComp, ast.Set, ast.SetComp)) for n in nodes) or calls & {"dict", "defaultdict", "Counter", "set"}
    asked = any(isinstance(n, ast.Compare) and any(isinstance(o, (ast.In, ast.NotIn)) for o in n.ops) for n in nodes)
    if keyed and asked:
        found.append("Hash map or set look-up: remember what you have seen and find it again in one step. Usually O(n) time and O(n) space.")
    if "popleft" in calls:
        found.append("Queue, first in first out: this is breadth-first search. Each cell or node is handled once.")
    if calls & {"heappush", "heappop"}:
        found.append("Heap: it always hands back the smallest item next, and each push or pop costs O(log n). Dijkstra works this way.")
    bare_pop = any(isinstance(n, ast.Call) and _call_name(n)[0] == "pop" and not n.args and _call_name(n)[1] for n in nodes)
    if bare_pop and "append" in calls and "popleft" not in calls:
        found.append("Stack, last in first out: the most recent item is handled first.")
    halving = False
    inward = False
    for loop in (n for n in nodes if isinstance(n, ast.While)):
        inside = list(ast.walk(loop))
        if any(isinstance(n, ast.BinOp) and isinstance(n.op, ast.FloorDiv) and _short(n.right) == "2" for n in inside):
            halving = True
        up = {_short(n.target) for n in inside if isinstance(n, ast.AugAssign) and isinstance(n.op, ast.Add)}
        down = {_short(n.target) for n in inside if isinstance(n, ast.AugAssign) and isinstance(n.op, ast.Sub)}
        if up and down and up != down:
            inward = True
    if halving:
        found.append("Binary search: the range halves on every turn, so it takes O(log n) steps.")
    elif inward:
        found.append("Two pointers moving toward each other: one pass, O(n) time and no extra space.")
    for fn in (n for n in nodes if isinstance(n, ast.FunctionDef)):
        for n in ast.walk(fn):
            name, owner = _call_name(n)
            if name == fn.name and owner in (None, "self"):
                found.append(f"Recursion: {fn.name} calls itself. Say the stopping case out loud.")
                break
        else:
            continue
        break
    if calls & {"sort", "sorted"}:
        found.append("Sorting first: that step alone costs O(n log n).")
    if not found:
        for loop in (n for n in nodes if isinstance(n, ast.For)):
            inner = [n for n in ast.walk(loop) if isinstance(n, ast.For) and n is not loop and not isinstance(n.iter, (ast.Tuple, ast.List))]
            if inner:
                found.append("A loop inside a loop: check whether that makes it O(n²), and whether a dict could remove the inner one.")
                break
    return found[:4]


def explain_code(code):
    # Reads the scratch pad without running it: a plain-English note per line, plus the patterns it can see.
    out = {"error": None, "notes": {}, "patterns": []}
    lines = code[:20000].split("\n")
    tree = None
    stand_in = 0
    try:
        tree = ast.parse("\n".join(lines))
    except SyntaxError as exc:
        bad = min(exc.lineno or len(lines), len(lines))
        text = exc.msg or "not finished"
        # "soft" means a block is only waiting for its body, as in a fresh starter. That is not a mistake.
        out["error"] = {"line": bad, "text": text, "soft": text.startswith("expected an indented block")}
        for cut in range(bad, max(0, bad - 15), -1):
            part = lines[:cut]
            while part and not part[-1].strip():
                part.pop()
            if not part:
                break
            stand_in = 0
            if part[-1].rstrip().endswith(":"):
                indent = len(part[-1]) - len(part[-1].lstrip())
                part = part + [" " * (indent + 4) + "pass"]
                stand_in = len(part)
            try:
                tree = ast.parse("\n".join(part))
                break
            except SyntaxError:
                stand_in = 0
                continue
    except Exception:
        return json.dumps(out)
    if tree is not None:
        notes = {}
        _walk(tree.body, notes)
        if out["error"] and stand_in:
            notes.pop(stand_in, None)
        for number, text in enumerate(lines, 1):
            if text.strip() == "else:":
                notes.setdefault(number, "Otherwise: these lines run when the check above did not hold.")
        out["notes"] = {str(k): v for k, v in sorted(notes.items()) if k <= len(lines)}
        out["patterns"] = _patterns(tree)
    return json.dumps(out)


def run_cases(user_code, cases_json, setup=""):
    # LeetCode-style tests for the code-along pad. Each case is data: a call, the value expected, and how to compare.
    report = {"compile_error": None, "cases": [], "stdout": ""}
    cases = json.loads(cases_json)
    captured = io.StringIO()
    real_stdout = sys.stdout
    sys.stdout = captured
    try:
        space = {"__name__": "__main__"}
        if setup:
            exec(setup, space)
        try:
            exec(compile(user_code, "<your code>", "exec"), space)
        except SyntaxError as exc:
            report["compile_error"] = f"line {exc.lineno}: {type(exc).__name__}: {exc.msg}"
        except Exception as exc:
            report["compile_error"] = _describe(exc)
        else:
            for case in cases:
                name = case.get("name") or case["call"]
                try:
                    room = dict(space)
                    if case.get("pre"):
                        exec(case["pre"], room)
                    want = eval(case["want"], room)
                    got = eval(case["call"], room)
                    if case.get("see"):
                        got = eval(case["see"], room)
                except Exception as exc:
                    report["cases"].append({"name": name, "ok": False, "why": _describe(exc)})
                    continue
                try:
                    kind = case.get("check", "equal")
                    if kind == "unordered":
                        ok = sorted(got) == sorted(want)
                    elif kind == "triples":
                        ok = sorted(sorted(t) for t in got) == sorted(sorted(t) for t in want)
                    else:
                        ok = got == want
                except Exception:
                    ok = False
                said = f"{case['see']} is now {got!r}" if case.get("see") else f"returned {got!r}"
                report["cases"].append({"name": name, "ok": bool(ok), "why": "" if ok else f"{said}, expected {want!r}"})
    finally:
        sys.stdout = real_stdout
    report["stdout"] = captured.getvalue()[-4000:]
    return json.dumps(report)


# ---------------------------------------------------------------- LeetCode-style Run
LEETCODE_SETUP = """
from typing import *
import bisect, collections, functools, heapq, itertools, math, random, re, string
from collections import Counter, OrderedDict, defaultdict, deque
from functools import cache, lru_cache
from heapq import heapify, heappop, heappush, heappushpop, heapreplace
"""


def _lc_parse(text, kind, space):
    value = json.loads(text)
    if "ListNode" in kind:
        if kind.replace("Optional[", "").startswith("List["):
            return [space["build_list"](v or []) for v in value]
        return space["build_list"](value or [])
    if "TreeNode" in kind:
        return space["build_tree"](value or [])
    return value


def _lc_plain(value, space):
    """An answer as LeetCode prints it: linked lists and trees as lists, tuples as lists."""
    name = type(value).__name__
    if name == "ListNode":
        return space["to_list"](value, 10_000)
    if name == "TreeNode":
        return space["to_level_list"](value)
    if isinstance(value, (list, tuple)):
        return [_lc_plain(v, space) for v in value]
    if isinstance(value, float):
        return round(value, 5)
    return value


def _lc_text(value):
    return json.dumps(value, separators=(",", ":"), ensure_ascii=False)


def _lc_same(got, want, order):
    if order == "any" and isinstance(got, list) and isinstance(want, list):
        return sorted(map(_lc_text, got)) == sorted(map(_lc_text, want))
    if order == "any-nested" and isinstance(got, list) and isinstance(want, list):
        norm = lambda xs: sorted(_lc_text(sorted(x, key=_lc_text) if isinstance(x, list) else x) for x in xs)
        return norm(got) == norm(want)
    if isinstance(got, float) or isinstance(want, float):
        try:
            return abs(float(got) - float(want)) < 1e-5
        except (TypeError, ValueError):
            return False
    return _lc_text(got) == _lc_text(want)


def _lc_answer(space, spec, args_text):
    """Runs one case in a namespace that holds LeetCode-style code. Returns the plain answer."""
    import copy
    if spec.get("driver"):
        room = dict(space)
        exec(compile(spec["driver"], "<driver>", "exec"), room)
        args = [json.loads(a) for a in args_text]
        return _lc_plain(room["drive"](space, args), space)
    if "design" in spec:
        ops, params = json.loads(args_text[0]), json.loads(args_text[1])
        if len(ops) != len(params):
            raise ValueError("the two lines must have the same number of entries")
        obj, out = None, []
        for op, arg in zip(ops, params):
            if obj is None:
                obj = space[op](*arg)
                out.append(None)
            else:
                out.append(_lc_plain(getattr(obj, op)(*arg), space))
        return out
    params = spec["params"]
    if len(args_text) != len(params):
        raise ValueError(f"expected {len(params)} input lines, got {len(args_text)}")
    args = [_lc_parse(t, p.split(":", 1)[1].strip(), space) for t, p in zip(args_text, params)]
    result = getattr(space["Solution"](), spec["method"])(*args)
    if spec.get("inplace") is not None:
        return _lc_plain(args[spec["inplace"]], space)
    return _lc_plain(result, space)


def _lc_space(prelude, spec):
    space = {"__name__": "__main__"}
    exec(LEETCODE_SETUP, space)
    if prelude:
        exec(compile(prelude, "<helpers>", "exec"), space)
    if spec.get("prelude"):
        exec(compile(spec["prelude"], "<leetcode>", "exec"), space)
    return space


def run_leetcode(user_code, spec_json, cases_json, reference_code, prelude=""):
    # Run, as on LeetCode: each case is a list of input lines. Expected comes from the reference solution.
    spec, cases = json.loads(spec_json), json.loads(cases_json)
    report = {"compile_error": None, "cases": []}
    real_stdout = sys.stdout
    try:
        ref = _lc_space(prelude, spec)
        exec(compile(reference_code, "<reference>", "exec"), ref)
        mine = _lc_space(prelude, spec)
        try:
            sys.stdout = io.StringIO()
            exec(compile(user_code, "<your code>", "exec"), mine)
        except SyntaxError as exc:
            report["compile_error"] = f"line {exc.lineno}: {type(exc).__name__}: {exc.msg}"
            return json.dumps(report)
        except Exception as exc:
            report["compile_error"] = _describe(exc)
            return json.dumps(report)
        finally:
            sys.stdout = real_stdout
        for case in cases:
            row = {"ok": False, "output": None, "expected": None, "error": None, "stdout": ""}
            try:
                sys.stdout = io.StringIO()
                want = _lc_answer(ref, spec, case)
            except Exception as exc:
                row["error"] = "This input doesn't fit the problem: " + (str(exc) or type(exc).__name__)
                report["cases"].append(row)
                continue
            finally:
                sys.stdout = real_stdout
            row["expected"] = _lc_text(want)
            captured = io.StringIO()
            try:
                sys.stdout = captured
                got = _lc_answer(mine, spec, case)
                row["output"] = _lc_text(got)
                if spec.get("accept"):  # several right answers: the spec says which are fine
                    judge = {}
                    exec(compile(spec["accept"], "<accept>", "exec"), judge)
                    row["ok"] = bool(judge["accept"]([json.loads(a) for a in case], got, want))
                else:
                    row["ok"] = _lc_same(got, want, spec.get("order"))
            except Exception as exc:
                row["error"] = _describe(exc)
            finally:
                sys.stdout = real_stdout
                row["stdout"] = captured.getvalue()[-2000:]
            report["cases"].append(row)
    finally:
        sys.stdout = real_stdout
    return json.dumps(report)


def walk_mine(user_code, spec_json, case_json, prelude=""):
    # Traces your own code on one Run test case for the walkthrough player.
    import walk
    spec, case = json.loads(spec_json), json.loads(case_json)
    out = {"error": None}
    real_stdout = sys.stdout
    sys.stdout = io.StringIO()
    try:
        space = _lc_space(prelude, spec)
        try:
            exec(compile(user_code, "<solution>", "exec"), space)
        except SyntaxError as exc:
            out["error"] = f"line {exc.lineno}: {type(exc).__name__}: {exc.msg}"
            return json.dumps(out)
        except Exception as exc:
            out["error"] = f"{type(exc).__name__}: {exc}"
            return json.dumps(out)
        notes = json.loads(explain_code(user_code))["notes"]
        data, error, cut = walk.record_live(lambda: _lc_answer(space, spec, case), notes)
        if not data["steps"]:
            out["error"] = error or "Your code didn't run any lines for this test case."
            return json.dumps(out)
        data["code"] = user_code.split("\n")
        data["stopped"] = error
        data["cut"] = cut
        out["walk"] = data
    finally:
        sys.stdout = real_stdout
    return json.dumps(out, allow_nan=False)
