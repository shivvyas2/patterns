"""Records a walkthrough by running a problem's SOLUTION under sys.settrace.

A problem file describes its walkthrough with WALK:

    WALK = {
        "call": "two_sum([2, 7, 11, 15], 9)",      # Python run after SOLUTION; the last line's value is the answer
        "watch": ["nums", "i", "n", "partner", "seen"],
        "pointers": {"i": "nums"},                  # index variable -> the list it points into
        "notes": {"partner = target - n": "The number that would complete the pair."},
        "view": "def order(c): ...",              # optional helper functions for watch expressions
    }

A watch entry is a variable name, an attribute ("self.nodes"), or "label = expression".

Every step is a line the solution really ran, so the picture can't disagree with the code.
"""
import ast
import collections
import copy
import sys

MAX_STEPS = 400
MAX_ITEMS = 40


def show(v, depth=0):
    """Text that looks like Python, for the variables panel."""
    if depth > 3:
        return "…"
    name = type(v).__name__
    if name == "ListNode":
        vals, _ = list_values(v)
        return " -> ".join(map(repr, vals)) if vals else "None"
    if name == "TreeNode":
        return f"TreeNode({v.val})"
    if name == "Node" and hasattr(v, "val"):
        return f"Node({v.val})"
    if isinstance(v, collections.deque):
        return "deque([" + ", ".join(show(x, depth + 1) for x in list(v)[:MAX_ITEMS]) + "])"
    if isinstance(v, (set, frozenset)):
        items = sorted(v, key=repr)[:MAX_ITEMS]
        return "{" + ", ".join(show(x, depth + 1) for x in items) + "}" if v else "set()"
    if isinstance(v, dict):
        return "{" + ", ".join(f"{show(k, depth + 1)}: {show(x, depth + 1)}" for k, x in list(v.items())[:MAX_ITEMS]) + "}"
    if isinstance(v, list):
        return "[" + ", ".join(show(x, depth + 1) for x in v[:MAX_ITEMS]) + ("" if len(v) <= MAX_ITEMS else ", …") + "]"
    if isinstance(v, tuple):
        return "(" + ", ".join(show(x, depth + 1) for x in v) + ("," if len(v) == 1 else "") + ")"
    if type(v).__repr__ is object.__repr__:  # a plain object: show its simple fields, never a memory address
        names = getattr(v, "__slots__", None) or list(getattr(v, "__dict__", {}))
        fields = [f"{n}={getattr(v, n)!r}" for n in names
                  if isinstance(getattr(v, n, None), (int, float, str, bool)) or getattr(v, n, 0) is None]
        return f"{name}({', '.join(fields)})"
    text = repr(v)
    return text if len(text) <= 80 else text[:77] + "…"


def list_values(head):
    """Values along a linked list, and whether it loops back on itself."""
    vals, seen = [], set()
    while head is not None and len(vals) < MAX_ITEMS:
        if id(head) in seen:
            return vals, True
        seen.add(id(head))
        vals.append(head.val)
        head = head.next
    return vals, False


def tree_levels(root):
    """Level-order values with None for gaps, trailing Nones trimmed."""
    out, queue = [], [root]
    while queue and len(out) < 63:
        node = queue.pop(0)
        if node is None:
            out.append(None)
            continue
        out.append(node.val)
        queue.extend([node.left, node.right])
    while out and out[-1] is None:
        out.pop()
    return out


def raw(v, depth=0):
    """The same value in a shape the 3D view knows how to draw."""
    if depth > 3:
        return None
    name = type(v).__name__
    if name == "ListNode":
        vals, loops = list_values(v)
        return {"_list": vals, "_loops": loops}
    if name == "TreeNode":
        return {"_tree": tree_levels(v)}
    if name == "Node" and hasattr(v, "val"):
        return {"_node": v.val}
    if isinstance(v, (collections.deque, list, tuple)):
        return [raw(x, depth + 1) for x in list(v)[:MAX_ITEMS]]
    if isinstance(v, (set, frozenset)):
        return {"_set": [raw(x, depth + 1) for x in sorted(v, key=repr)[:MAX_ITEMS]]}
    if isinstance(v, dict):
        return {"_map": [[show(k), raw(x, depth + 1)] for k, x in list(v.items())[:MAX_ITEMS]]}
    if isinstance(v, float) and v != v or v in (float("inf"), float("-inf")):
        return repr(v)  # JSON has no Infinity or NaN; the browser would refuse the whole file
    if v is None or isinstance(v, (bool, int, float, str)):
        return v
    return show(v)


def lookup(frames, name, space):
    """A watched value. 'seen' and 'self.cache' read variables from the innermost solution frame that has
    them; 'label = expression' evaluates the expression there (it may use functions from WALK['view'])."""
    if " = " in name:
        expr = name.split(" = ", 1)[1]
        scope = {}
        for frame in reversed(frames):
            scope.update(frame.f_locals)
        try:
            return True, eval(expr, space, scope)
        except Exception:  # noqa: BLE001  not computable at this line yet
            return False, None
    head, *rest = name.split(".")
    for frame in frames:
        if head in frame.f_locals:
            v = frame.f_locals[head]
            for attr in rest:
                if not hasattr(v, attr):
                    return False, None
                v = getattr(v, attr)
            return True, v
    return False, None


def record(solution, helpers, walk):
    """Runs WALK['call'] against SOLUTION. Returns (steps, answer text, note per line number)."""
    space = {"__name__": "__walk__"}
    exec(compile(helpers, "<helpers>", "exec"), space)
    exec(compile(solution, "<solution>", "exec"), space)
    if walk.get("view"):
        exec(compile(walk["view"], "<view>", "exec"), space)

    code_lines = solution.split("\n")
    notes = {}
    for fragment, note in walk.get("notes", {}).items():
        hits = [i + 1 for i, line in enumerate(code_lines) if fragment in line]
        if len(hits) != 1:
            raise ValueError(f"note {fragment!r} matches {len(hits)} lines of SOLUTION; it must match exactly one")
        notes[hits[0]] = note

    watch = walk["watch"]
    stack, steps = [], []

    def snap(event, frame, arg=None):
        if len(steps) >= MAX_STEPS:
            raise RuntimeError(f"the walkthrough runs more than {MAX_STEPS} lines; use a smaller example")
        frames = [frame] + [f for f in reversed(stack) if f is not frame]
        v, t = {}, {}
        for name in watch:
            found, value = lookup(frames, name, space)
            label = name.split(" = ", 1)[0]
            if found:
                v[label], t[label] = raw(value), show(value)
        step = {"line": frame.f_lineno, "fn": frame.f_code.co_name, "d": len(stack), "v": v, "t": t}
        if event == "return":
            step["ret"] = show(arg)
        steps.append(step)

    def local(frame, event, arg):
        if event == "line":
            snap(event, frame)
        elif event == "return":
            snap(event, frame, arg)
            if stack and stack[-1] is frame:
                stack.pop()
        return local

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != "<solution>":
            return None
        if frame.f_code.co_name in ("<genexpr>", "<listcomp>", "<dictcomp>", "<setcomp>", "<lambda>"):
            return None
        stack.append(frame)
        return local

    tree = ast.parse(walk["call"])
    last = tree.body.pop() if tree.body and isinstance(tree.body[-1], ast.Expr) else None
    sys.settrace(tracer)
    try:
        exec(compile(tree, "<call>", "exec"), space)
        answer = eval(compile(ast.Expression(last.value), "<call>", "eval"), space) if last else None
    finally:
        sys.settrace(None)
    if not steps:
        raise ValueError("the call never ran a line of SOLUTION")
    labels = [n.split(" = ", 1)[0] for n in watch]
    for name in walk.get("pointers", {}):  # "i": "nums", or "r,c": "grid" for a cell
        if any(part not in labels for part in name.split(",")) or walk["pointers"][name] not in labels:
            raise ValueError(f"pointer {name!r} and the list it points into must both be in watch")
    used = {n for s in steps for n in s["v"]}
    missing = [n for n in labels if n not in used]
    if missing:
        raise ValueError(f"watched names never seen while running: {missing}")
    return steps, show(copy.copy(answer)), notes


# ---------------------------------------------------------------- your own code, in the browser
INDEX_NAMES = {"i", "j", "k", "l", "r", "left", "right", "lo", "hi", "low", "high", "mid", "start", "end",
               "slow", "fast", "idx", "index", "pos", "read", "write", "begin", "p1", "p2"}
ROW_NAMES, COL_NAMES = ("r", "row", "i", "y"), ("c", "col", "j", "x")
MAX_WATCH = 12


class _TooLong(Exception):
    pass


def _visible(value):
    return not callable(value) or type(value).__name__ in ("ListNode", "TreeNode", "Node")


def record_live(run, notes, max_steps=MAX_STEPS):
    """Traces whatever code was compiled as "<solution>" while run() calls it. Unlike record(), nobody chose
    what to watch: every variable the code creates is shown, in the order it first appears, plus self.fields.
    Returns the walkthrough data and the error that stopped the code, if any."""
    stack, steps, order, args = [], [], [], []
    space = {}

    def names_now(frames):
        for frame in reversed(frames):  # outermost first, so a helper's variables come after its caller's
            for name, value in list(frame.f_locals.items()):
                if name.startswith("_") or name.startswith(".") or not _visible(value):
                    continue
                if name == "self":
                    for field, inner in list(getattr(value, "__dict__", {}).items()):
                        label = "self." + field
                        if _visible(inner) and label not in order and len(order) < MAX_WATCH:
                            order.append(label)
                    continue
                if name not in order and len(order) < MAX_WATCH:
                    order.append(name)

    def snap(event, frame, arg=None):
        if len(steps) >= max_steps:
            raise _TooLong()
        frames = [frame] + [f for f in reversed(stack) if f is not frame]
        names_now(frames)
        v, t = {}, {}
        for name in order:
            found, value = lookup(frames, name, space)
            if found:
                v[name], t[name] = raw(value), show(value)
        step = {"line": frame.f_lineno, "fn": frame.f_code.co_name, "d": len(stack), "v": v, "t": t}
        if event == "return":
            step["ret"] = show(arg)
        steps.append(step)

    def local(frame, event, arg):
        if event == "line":
            snap(event, frame)
        elif event == "return":
            snap(event, frame, arg)
            if stack and stack[-1] is frame:
                stack.pop()
        return local

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != "<solution>":
            return None
        if frame.f_code.co_name in ("<genexpr>", "<listcomp>", "<dictcomp>", "<setcomp>", "<lambda>", "<module>"):
            return None
        if not args:
            code = frame.f_code
            args.extend(n for n in code.co_varnames[:code.co_argcount] if n != "self")
        stack.append(frame)
        return local

    answer, error, cut = None, None, False
    sys.settrace(tracer)
    try:
        answer = run()
    except _TooLong:
        cut = True
    except Exception as exc:  # noqa: BLE001  the user's bug: show the steps up to it
        error = f"{type(exc).__name__}: {exc}" if str(exc) else type(exc).__name__
    finally:
        sys.settrace(None)

    # Pointer arrows: index-like names point into the first list or string argument.
    pointers = {}
    target = next((a for a in args if any(isinstance(s["v"].get(a), (list, str)) for s in steps)), None)
    if target:
        sample = next(s["v"][target] for s in steps if target in s["v"])
        ints = {n for n in order if any(isinstance(s["v"].get(n), int) and not isinstance(s["v"].get(n), bool) for s in steps)}
        if isinstance(sample, list) and sample and isinstance(sample[0], list):
            row = next((n for n in ROW_NAMES if n in ints), None)
            col = next((n for n in COL_NAMES if n in ints and n != row), None)
            if row and col:
                pointers[f"{row},{col}"] = target
        else:
            for n in order:
                if n in ints and n in INDEX_NAMES:
                    pointers[n] = target
    data = {"watch": order, "pointers": pointers, "notes": notes, "steps": steps,
            "answer": "stopped early" if cut else ("error" if error else show(answer))}
    return data, error, cut
