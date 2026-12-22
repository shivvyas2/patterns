// Built by tools/build_problems.py from content/. Do not edit by hand.
window.PROBLEMS = {
 "patterns": [
  {
   "id": "hashing",
   "name": "Arrays and hashing"
  },
  {
   "id": "two-pointers",
   "name": "Two pointers"
  },
  {
   "id": "sliding-window",
   "name": "Sliding window"
  },
  {
   "id": "stack",
   "name": "Stack"
  },
  {
   "id": "binary-search",
   "name": "Binary search"
  },
  {
   "id": "linked-list",
   "name": "Linked list"
  },
  {
   "id": "trees",
   "name": "Trees"
  },
  {
   "id": "tries",
   "name": "Tries"
  },
  {
   "id": "heap",
   "name": "Heap"
  },
  {
   "id": "backtracking",
   "name": "Backtracking"
  },
  {
   "id": "graphs",
   "name": "Graphs"
  },
  {
   "id": "advanced-graphs",
   "name": "Advanced graphs"
  },
  {
   "id": "dp-1d",
   "name": "1-D dynamic programming"
  },
  {
   "id": "dp-2d",
   "name": "2-D dynamic programming"
  },
  {
   "id": "greedy",
   "name": "Greedy"
  },
  {
   "id": "intervals",
   "name": "Intervals"
  },
  {
   "id": "matrix",
   "name": "Matrix"
  },
  {
   "id": "bits",
   "name": "Bit manipulation"
  }
 ],
 "helpers": "\"\"\"Shared shapes for linked-list and tree problems.\n\nThese are loaded before your code and before the checks, the same way\nLeetCode provides ListNode and TreeNode.\n\"\"\"\n\n\nclass ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n    def __repr__(self):\n        return f\"ListNode({to_list(self)})\"\n\n\nclass TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f\"TreeNode({to_level_list(self)})\"\n\n\ndef build_list(values):\n    \"\"\"[1, 2, 3] -> 1 -> 2 -> 3. Returns the head, or None for [].\"\"\"\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\n\ndef to_list(head, limit=10_000):\n    \"\"\"1 -> 2 -> 3 -> [1, 2, 3]. Stops after `limit` nodes so a cycle can't hang.\"\"\"\n    out = []\n    while head is not None and len(out) < limit:\n        out.append(head.val)\n        head = head.next\n    return out\n\n\ndef build_tree(values):\n    \"\"\"Level order with None for gaps, as LeetCode writes trees: [3, 9, 20, None, None, 15, 7].\"\"\"\n    if not values or values[0] is None:\n        return None\n    nodes = [None if v is None else TreeNode(v) for v in values]\n    kids = iter(nodes[1:])\n    for node in nodes:\n        if node is None:\n            continue\n        node.left = next(kids, None)\n        node.right = next(kids, None)\n    return nodes[0]\n\n\ndef to_level_list(root):\n    \"\"\"The reverse of build_tree, trailing Nones trimmed.\"\"\"\n    out, queue = [], [root]\n    while queue:\n        node = queue.pop(0)\n        if node is None:\n            out.append(None)\n            continue\n        out.append(node.val)\n        queue.append(node.left)\n        queue.append(node.right)\n    while out and out[-1] is None:\n        out.pop()\n    return out\n",
 "harness": "import io\nimport json\nimport sys\nimport traceback\n\n\ndef _line_in_user_code(exc):\n    line = None\n    for frame in traceback.extract_tb(exc.__traceback__):\n        if frame.filename == \"<your code>\":\n            line = frame.lineno\n    return line\n\n\ndef _describe(exc):\n    line = _line_in_user_code(exc)\n    where = f\"line {line}: \" if line else \"\"\n    text = str(exc)\n    return f\"{where}{type(exc).__name__}\" + (f\": {text}\" if text else \"\")\n\n\ndef run_drill(user_code, tests_code, prelude=\"\", postlude=\"\"):\n    # prelude (ListNode, TreeNode, builders) runs first, so line numbers in errors match the user's code.\n    report = {\"compile_error\": None, \"cases\": [], \"stdout\": \"\"}\n    captured = io.StringIO()\n    real_stdout = sys.stdout\n    sys.stdout = captured\n    try:\n        space = {\"__name__\": \"__main__\"}\n        if prelude:\n            exec(compile(prelude, \"<helpers>\", \"exec\"), space)\n        try:\n            exec(compile(user_code, \"<your code>\", \"exec\"), space)\n        except SyntaxError as exc:\n            report[\"compile_error\"] = f\"line {exc.lineno}: {type(exc).__name__}: {exc.msg}\"\n        except Exception as exc:\n            report[\"compile_error\"] = _describe(exc)\n        else:\n            if postlude:  # connects LeetCode-style code to the checks\n                exec(compile(postlude, \"<adapter>\", \"exec\"), space)\n\n            def expect(got, want, what):\n                assert got == want and type(got) is type(want), f\"{what} returned {got!r}, expected {want!r}\"\n\n            space[\"expect\"] = expect\n            exec(compile(tests_code, \"<checks>\", \"exec\"), space)\n            for name, check in space[\"CASES\"]:\n                try:\n                    check()\n                except AssertionError as exc:\n                    report[\"cases\"].append({\"name\": name, \"ok\": False, \"why\": str(exc) or \"wrong answer\"})\n                except Exception as exc:\n                    report[\"cases\"].append({\"name\": name, \"ok\": False, \"why\": _describe(exc)})\n                else:\n                    report[\"cases\"].append({\"name\": name, \"ok\": True, \"why\": \"\"})\n    finally:\n        sys.stdout = real_stdout\n    report[\"stdout\"] = captured.getvalue()[-4000:]\n    return json.dumps(report)\n\n\nimport ast\n\n_SCRATCH_SETUP = \"\"\"\nfrom typing import *\nimport bisect, collections, functools, heapq, itertools, math, string\nfrom collections import Counter, OrderedDict, defaultdict, deque\nfrom functools import lru_cache\nfrom heapq import heapify, heappop, heappush\n\"\"\"\n\n\ndef run_scratch(user_code):\n    # Runs the scratch pad as written. A bare last line is shown as a value, as a notebook would.\n    report = {\"error\": None, \"stdout\": \"\", \"value\": None}\n    captured = io.StringIO()\n    real_stdout = sys.stdout\n    sys.stdout = captured\n    try:\n        space = {\"__name__\": \"__main__\"}\n        exec(_SCRATCH_SETUP, space)\n        try:\n            tree = ast.parse(user_code, \"<your code>\")\n            last = tree.body.pop() if tree.body and isinstance(tree.body[-1], ast.Expr) else None\n            exec(compile(tree, \"<your code>\", \"exec\"), space)\n            if last is not None:\n                value = eval(compile(ast.Expression(last.value), \"<your code>\", \"eval\"), space)\n                if value is not None:\n                    report[\"value\"] = repr(value)[:2000]\n        except SyntaxError as exc:\n            report[\"error\"] = f\"line {exc.lineno}: {type(exc).__name__}: {exc.msg}\"\n        except Exception as exc:\n            report[\"error\"] = _describe(exc)\n    finally:\n        sys.stdout = real_stdout\n    report[\"stdout\"] = captured.getvalue()[-8000:]\n    return json.dumps(report)\n\n\ndef _short(node, limit=60):\n    try:\n        text = ast.unparse(node)\n    except Exception:\n        return \"this\"\n    return text if len(text) <= limit else text[:limit - 1] + \"…\"\n\n\ndef _call_name(node):\n    if not isinstance(node, ast.Call):\n        return None, None\n    if isinstance(node.func, ast.Attribute):\n        return node.func.attr, _short(node.func.value, 30)\n    if isinstance(node.func, ast.Name):\n        return node.func.id, None\n    return None, None\n\n\ndef _say_call(node, into=None):\n    name, owner = _call_name(node)\n    args = [_short(a, 40) for a in node.args]\n    first = args[0] if args else \"\"\n    got = f\" and names it {into}\" if into else \"\"\n    if name == \"heappush\" and len(args) == 2:\n        return f\"Pushes {args[1]} onto the heap {args[0]}. The smallest item stays on top.\"\n    if name == \"heappop\" and args:\n        return f\"Takes the smallest item off the heap {first}{got}.\"\n    if name == \"print\":\n        return f\"Prints {', '.join(args) or 'an empty line'}.\"\n    if not owner:\n        return None\n    if name == \"append\":\n        return f\"Adds {first} to the end of {owner}.\"\n    if name == \"appendleft\":\n        return f\"Adds {first} to the front of {owner}.\"\n    if name == \"popleft\":\n        return f\"Takes the oldest item out of {owner}{got}. First in, first out: a queue.\"\n    if name == \"pop\" and not args:\n        return f\"Takes the last item off {owner}{got}. Last in, first out: a stack.\"\n    if name == \"pop\":\n        return f\"Removes {first} from {owner}{got}.\"\n    if name == \"add\":\n        return f\"Adds {first} to the set {owner}.\"\n    if name == \"sort\":\n        return f\"Sorts {owner} in place. Sorting costs O(n log n).\"\n    if name == \"get\" and into:\n        return f\"Looks up {first} in {owner}{got}\" + (f\", or uses {args[1]} if it is missing.\" if len(args) > 1 else \".\")\n    return None\n\n\ndef _say_assign(node, targets, value):\n    target = \", \".join(_short(t, 40) for t in targets)\n    if len(targets) == 1 and isinstance(targets[0], ast.Tuple) and isinstance(value, ast.Tuple):\n        left = [_short(e, 30) for e in targets[0].elts]\n        right = [_short(e, 30) for e in value.elts]\n        if len(left) == 2 and left == right[::-1]:\n            return f\"Swaps {left[0]} and {left[1]} in one step.\"\n        if len(left) == 2 and len(right) == 2 and right[0] == \"0\" and right[1].startswith(\"len(\") and right[1].endswith(\"- 1\"):\n            return f\"Starts two pointers: {left[0]} at the front and {left[1]} at the back.\"\n        if len(left) == len(right):\n            return \"Sets \" + \" and \".join(f\"{a} to {b}\" for a, b in zip(left, right)) + \".\"\n    if len(targets) == 1 and isinstance(targets[0], ast.Subscript):\n        return f\"Stores {_short(value, 40)} in {_short(targets[0].value, 30)} at {_short(targets[0].slice, 30)}.\"\n    if isinstance(value, ast.Call):\n        said = _say_call(value, into=target)\n        if said:\n            return said\n        name, _ = _call_name(value)\n        args = [_short(a, 40) for a in value.args]\n        if name == \"dict\":\n            return f\"Creates {target}, a dict (hash map): finding a key takes one step.\"\n        if name == \"defaultdict\":\n            return f\"Creates {target}, a dict that fills in a default value for a missing key.\"\n        if name == \"Counter\":\n            return f\"Creates {target}, a dict that counts how often each item appears.\"\n        if name == \"set\":\n            return f\"Creates {target}, a set: asking 'have I seen this?' takes one step.\"\n        if name == \"deque\":\n            return f\"Creates {target}, a queue that is fast at both ends.\"\n        if name == \"len\" and args:\n            return f\"Stores the length of {args[0]} in {target}.\"\n        if name == \"sorted\" and args:\n            return f\"Makes a sorted copy of {args[0]} and names it {target}. Sorting costs O(n log n).\"\n        if name in (\"max\", \"min\") and len(args) == 2:\n            return f\"Keeps the {'larger' if name == 'max' else 'smaller'} of {args[0]} and {args[1]} in {target}.\"\n    if isinstance(value, (ast.Dict, ast.DictComp)):\n        empty = isinstance(value, ast.Dict) and not value.keys\n        return f\"Creates {target}, {'an empty' if empty else 'a'} dict (hash map): finding a key takes one step.\"\n    if isinstance(value, (ast.Set, ast.SetComp)):\n        return f\"Creates {target}, a set: asking 'have I seen this?' takes one step.\"\n    if isinstance(value, ast.List):\n        return f\"Creates {target}, an empty list.\" if not value.elts else f\"Creates the list {target}.\"\n    if isinstance(value, ast.ListComp):\n        return f\"Builds the list {target} in one line.\"\n    if isinstance(value, ast.BinOp) and isinstance(value.op, ast.FloorDiv) and _short(value.right) == \"2\":\n        return f\"Finds the middle position and names it {target}.\"\n    return f\"Sets {target} to {_short(value)}.\"\n\n\ndef _say(node):\n    if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):\n        args = [a.arg for a in node.args.args if a.arg != \"self\"]\n        takes = \" and \".join(args) if len(args) < 3 else \", \".join(args[:-1]) + \" and \" + args[-1]\n        return f\"Defines the function {node.name}, which takes {takes or 'nothing'}.\"\n    if isinstance(node, ast.ClassDef):\n        return f\"Starts the class {node.name}. LeetCode wraps each solution in a class; in a shared doc a plain function is fine.\"\n    if isinstance(node, (ast.Import, ast.ImportFrom)):\n        names = \", \".join(a.name for a in node.names)\n        return f\"Imports {names}\" + (f\" from {node.module}.\" if isinstance(node, ast.ImportFrom) else \".\")\n    if isinstance(node, ast.Assign):\n        return _say_assign(node, node.targets, node.value)\n    if isinstance(node, ast.AnnAssign):\n        return _say_assign(node, [node.target], node.value) if node.value else f\"Says what type {_short(node.target)} will hold.\"\n    if isinstance(node, ast.AugAssign):\n        t, v = _short(node.target, 40), _short(node.value, 40)\n        if isinstance(node.op, ast.Add):\n            return f\"Adds {v} to {t}.\"\n        if isinstance(node.op, ast.Sub):\n            return f\"Takes {v} away from {t}.\"\n        if isinstance(node.op, ast.Mult):\n            return f\"Multiplies {t} by {v}.\"\n        return f\"Updates {t} using {v}.\"\n    if isinstance(node, ast.For):\n        t, it = _short(node.target, 30), node.iter\n        name, owner = _call_name(it)\n        args = [_short(a, 30) for a in it.args] if isinstance(it, ast.Call) else []\n        if name == \"range\" and len(args) == 1:\n            inner, _ = _call_name(it.args[0])\n            if inner == \"len\" and it.args[0].args:\n                return f\"Loops over every position in {_short(it.args[0].args[0], 30)}, calling the position {t}.\"\n            return f\"Repeats {args[0]} times, counting {t} up from 0.\"\n        if name == \"range\" and len(args) >= 2:\n            return f\"Counts {t} from {args[0]} up to, but not including, {args[1]}\" + (f\", in steps of {args[2]}.\" if len(args) > 2 else \".\")\n        if name == \"enumerate\" and args:\n            return f\"Loops over {args[0]}, giving the position and the item together as {t}.\"\n        if name == \"items\" and owner:\n            return f\"Loops over every key and value in {owner}, as {t}.\"\n        if isinstance(it, (ast.Tuple, ast.List)) and len(it.elts) >= 2:\n            return f\"Tries each of the {len(it.elts)} options in turn, as {t}.\"\n        return f\"Loops over each item in {_short(it, 40)}, calling it {t}.\"\n    if isinstance(node, ast.While):\n        if isinstance(node.test, ast.Name):\n            return f\"Repeats until {node.test.id} is empty.\"\n        if isinstance(node.test, ast.Constant) and node.test.value is True:\n            return \"Repeats until a break or a return stops it.\"\n        return f\"Repeats while {_short(node.test)}.\"\n    if isinstance(node, ast.If):\n        test = node.test\n        if isinstance(test, ast.UnaryOp) and isinstance(test.op, ast.Not) and isinstance(test.operand, ast.Name):\n            return f\"Checks whether {test.operand.id} is empty or false.\"\n        if isinstance(test, ast.Compare) and len(test.ops) == 1:\n            left, right = _short(test.left, 40), _short(test.comparators[0], 40)\n            if isinstance(test.ops[0], ast.In):\n                return f\"Checks whether {left} is in {right}.\"\n            if isinstance(test.ops[0], ast.NotIn):\n                return f\"Checks whether {left} is missing from {right}.\"\n            if isinstance(test.ops[0], ast.Eq):\n                return f\"Checks whether {left} equals {right}.\"\n        return f\"Checks whether {_short(test)}.\"\n    if isinstance(node, ast.Return):\n        return f\"Returns {_short(node.value)} and leaves the function.\" if node.value is not None else \"Leaves the function without a value.\"\n    if isinstance(node, ast.Expr):\n        if isinstance(node.value, ast.Call):\n            return _say_call(node.value) or f\"Calls {_short(node.value)}.\"\n        if isinstance(node.value, ast.Constant) and isinstance(node.value.value, str):\n            return \"A note for the reader. Python skips it.\"\n        return f\"Works out {_short(node.value)}. Run shows its value if this is the last line.\"\n    if isinstance(node, ast.Continue):\n        return \"Skips straight to the next turn of the loop.\"\n    if isinstance(node, ast.Break):\n        return \"Leaves the loop now.\"\n    if isinstance(node, ast.Pass):\n        return \"A placeholder: nothing happens here yet.\"\n    if isinstance(node, (ast.Nonlocal, ast.Global)):\n        return f\"Lets this function change {', '.join(node.names)} from outside it.\"\n    if isinstance(node, ast.Delete):\n        return f\"Removes {', '.join(_short(t, 30) for t in node.targets)}.\"\n    if isinstance(node, ast.Raise):\n        return \"Stops with an error.\"\n    if isinstance(node, ast.Try):\n        return \"Tries the lines below and catches an error if one happens.\"\n    if isinstance(node, ast.With):\n        return \"Opens something for the lines below and closes it afterwards.\"\n    return None\n\n\ndef _walk(body, notes, elif_of=None):\n    for node in body:\n        text = _say(node)\n        if text and elif_of is not None and isinstance(node, ast.If) and len(body) == 1 and node.col_offset == elif_of.col_offset:\n            text = \"Otherwise, \" + text[0].lower() + text[1:]\n        if text:\n            notes.setdefault(node.lineno, text)\n        for field in (\"body\", \"orelse\", \"finalbody\"):\n            child = getattr(node, field, None)\n            if isinstance(child, list):\n                _walk(child, notes, node if field == \"orelse\" and isinstance(node, ast.If) else None)\n        for handler in getattr(node, \"handlers\", []):\n            _walk(handler.body, notes)\n\n\ndef _patterns(tree):\n    nodes = list(ast.walk(tree))\n    calls = {_call_name(n)[0] for n in nodes if isinstance(n, ast.Call)}\n    found = []\n    keyed = any(isinstance(n, (ast.Dict, ast.DictComp, ast.Set, ast.SetComp)) for n in nodes) or calls & {\"dict\", \"defaultdict\", \"Counter\", \"set\"}\n    asked = any(isinstance(n, ast.Compare) and any(isinstance(o, (ast.In, ast.NotIn)) for o in n.ops) for n in nodes)\n    if keyed and asked:\n        found.append(\"Hash map or set look-up: remember what you have seen and find it again in one step. Usually O(n) time and O(n) space.\")\n    if \"popleft\" in calls:\n        found.append(\"Queue, first in first out: this is breadth-first search. Each cell or node is handled once.\")\n    if calls & {\"heappush\", \"heappop\"}:\n        found.append(\"Heap: it always hands back the smallest item next, and each push or pop costs O(log n). Dijkstra works this way.\")\n    bare_pop = any(isinstance(n, ast.Call) and _call_name(n)[0] == \"pop\" and not n.args and _call_name(n)[1] for n in nodes)\n    if bare_pop and \"append\" in calls and \"popleft\" not in calls:\n        found.append(\"Stack, last in first out: the most recent item is handled first.\")\n    halving = False\n    inward = False\n    for loop in (n for n in nodes if isinstance(n, ast.While)):\n        inside = list(ast.walk(loop))\n        if any(isinstance(n, ast.BinOp) and isinstance(n.op, ast.FloorDiv) and _short(n.right) == \"2\" for n in inside):\n            halving = True\n        up = {_short(n.target) for n in inside if isinstance(n, ast.AugAssign) and isinstance(n.op, ast.Add)}\n        down = {_short(n.target) for n in inside if isinstance(n, ast.AugAssign) and isinstance(n.op, ast.Sub)}\n        if up and down and up != down:\n            inward = True\n    if halving:\n        found.append(\"Binary search: the range halves on every turn, so it takes O(log n) steps.\")\n    elif inward:\n        found.append(\"Two pointers moving toward each other: one pass, O(n) time and no extra space.\")\n    for fn in (n for n in nodes if isinstance(n, ast.FunctionDef)):\n        for n in ast.walk(fn):\n            name, owner = _call_name(n)\n            if name == fn.name and owner in (None, \"self\"):\n                found.append(f\"Recursion: {fn.name} calls itself. Say the stopping case out loud.\")\n                break\n        else:\n            continue\n        break\n    if calls & {\"sort\", \"sorted\"}:\n        found.append(\"Sorting first: that step alone costs O(n log n).\")\n    if not found:\n        for loop in (n for n in nodes if isinstance(n, ast.For)):\n            inner = [n for n in ast.walk(loop) if isinstance(n, ast.For) and n is not loop and not isinstance(n.iter, (ast.Tuple, ast.List))]\n            if inner:\n                found.append(\"A loop inside a loop: check whether that makes it O(n²), and whether a dict could remove the inner one.\")\n                break\n    return found[:4]\n\n\ndef explain_code(code):\n    # Reads the scratch pad without running it: a plain-English note per line, plus the patterns it can see.\n    out = {\"error\": None, \"notes\": {}, \"patterns\": []}\n    lines = code[:20000].split(\"\\n\")\n    tree = None\n    stand_in = 0\n    try:\n        tree = ast.parse(\"\\n\".join(lines))\n    except SyntaxError as exc:\n        bad = min(exc.lineno or len(lines), len(lines))\n        text = exc.msg or \"not finished\"\n        # \"soft\" means a block is only waiting for its body, as in a fresh starter. That is not a mistake.\n        out[\"error\"] = {\"line\": bad, \"text\": text, \"soft\": text.startswith(\"expected an indented block\")}\n        for cut in range(bad, max(0, bad - 15), -1):\n            part = lines[:cut]\n            while part and not part[-1].strip():\n                part.pop()\n            if not part:\n                break\n            stand_in = 0\n            if part[-1].rstrip().endswith(\":\"):\n                indent = len(part[-1]) - len(part[-1].lstrip())\n                part = part + [\" \" * (indent + 4) + \"pass\"]\n                stand_in = len(part)\n            try:\n                tree = ast.parse(\"\\n\".join(part))\n                break\n            except SyntaxError:\n                stand_in = 0\n                continue\n    except Exception:\n        return json.dumps(out)\n    if tree is not None:\n        notes = {}\n        _walk(tree.body, notes)\n        if out[\"error\"] and stand_in:\n            notes.pop(stand_in, None)\n        for number, text in enumerate(lines, 1):\n            if text.strip() == \"else:\":\n                notes.setdefault(number, \"Otherwise: these lines run when the check above did not hold.\")\n        out[\"notes\"] = {str(k): v for k, v in sorted(notes.items()) if k <= len(lines)}\n        out[\"patterns\"] = _patterns(tree)\n    return json.dumps(out)\n\n\ndef run_cases(user_code, cases_json, setup=\"\"):\n    # LeetCode-style tests for the code-along pad. Each case is data: a call, the value expected, and how to compare.\n    report = {\"compile_error\": None, \"cases\": [], \"stdout\": \"\"}\n    cases = json.loads(cases_json)\n    captured = io.StringIO()\n    real_stdout = sys.stdout\n    sys.stdout = captured\n    try:\n        space = {\"__name__\": \"__main__\"}\n        if setup:\n            exec(setup, space)\n        try:\n            exec(compile(user_code, \"<your code>\", \"exec\"), space)\n        except SyntaxError as exc:\n            report[\"compile_error\"] = f\"line {exc.lineno}: {type(exc).__name__}: {exc.msg}\"\n        except Exception as exc:\n            report[\"compile_error\"] = _describe(exc)\n        else:\n            for case in cases:\n                name = case.get(\"name\") or case[\"call\"]\n                try:\n                    room = dict(space)\n                    if case.get(\"pre\"):\n                        exec(case[\"pre\"], room)\n                    want = eval(case[\"want\"], room)\n                    got = eval(case[\"call\"], room)\n                    if case.get(\"see\"):\n                        got = eval(case[\"see\"], room)\n                except Exception as exc:\n                    report[\"cases\"].append({\"name\": name, \"ok\": False, \"why\": _describe(exc)})\n                    continue\n                try:\n                    kind = case.get(\"check\", \"equal\")\n                    if kind == \"unordered\":\n                        ok = sorted(got) == sorted(want)\n                    elif kind == \"triples\":\n                        ok = sorted(sorted(t) for t in got) == sorted(sorted(t) for t in want)\n                    else:\n                        ok = got == want\n                except Exception:\n                    ok = False\n                said = f\"{case['see']} is now {got!r}\" if case.get(\"see\") else f\"returned {got!r}\"\n                report[\"cases\"].append({\"name\": name, \"ok\": bool(ok), \"why\": \"\" if ok else f\"{said}, expected {want!r}\"})\n    finally:\n        sys.stdout = real_stdout\n    report[\"stdout\"] = captured.getvalue()[-4000:]\n    return json.dumps(report)\n\n\n# ---------------------------------------------------------------- LeetCode-style Run\nLEETCODE_SETUP = \"\"\"\nfrom typing import *\nimport bisect, collections, functools, heapq, itertools, math, random, re, string\nfrom collections import Counter, OrderedDict, defaultdict, deque\nfrom functools import cache, lru_cache\nfrom heapq import heapify, heappop, heappush, heappushpop, heapreplace\n\"\"\"\n\n\ndef _lc_parse(text, kind, space):\n    value = json.loads(text)\n    if \"ListNode\" in kind:\n        if kind.replace(\"Optional[\", \"\").startswith(\"List[\"):\n            return [space[\"build_list\"](v or []) for v in value]\n        return space[\"build_list\"](value or [])\n    if \"TreeNode\" in kind:\n        return space[\"build_tree\"](value or [])\n    return value\n\n\ndef _lc_plain(value, space):\n    \"\"\"An answer as LeetCode prints it: linked lists and trees as lists, tuples as lists.\"\"\"\n    name = type(value).__name__\n    if name == \"ListNode\":\n        return space[\"to_list\"](value, 10_000)\n    if name == \"TreeNode\":\n        return space[\"to_level_list\"](value)\n    if isinstance(value, (list, tuple)):\n        return [_lc_plain(v, space) for v in value]\n    if isinstance(value, float):\n        return round(value, 5)\n    return value\n\n\ndef _lc_text(value):\n    return json.dumps(value, separators=(\",\", \":\"), ensure_ascii=False)\n\n\ndef _lc_same(got, want, order):\n    if order == \"any\" and isinstance(got, list) and isinstance(want, list):\n        return sorted(map(_lc_text, got)) == sorted(map(_lc_text, want))\n    if order == \"any-nested\" and isinstance(got, list) and isinstance(want, list):\n        norm = lambda xs: sorted(_lc_text(sorted(x, key=_lc_text) if isinstance(x, list) else x) for x in xs)\n        return norm(got) == norm(want)\n    if isinstance(got, float) or isinstance(want, float):\n        try:\n            return abs(float(got) - float(want)) < 1e-5\n        except (TypeError, ValueError):\n            return False\n    return _lc_text(got) == _lc_text(want)\n\n\ndef _lc_answer(space, spec, args_text):\n    \"\"\"Runs one case in a namespace that holds LeetCode-style code. Returns the plain answer.\"\"\"\n    import copy\n    if spec.get(\"driver\"):\n        room = dict(space)\n        exec(compile(spec[\"driver\"], \"<driver>\", \"exec\"), room)\n        args = [json.loads(a) for a in args_text]\n        return _lc_plain(room[\"drive\"](space, args), space)\n    if \"design\" in spec:\n        ops, params = json.loads(args_text[0]), json.loads(args_text[1])\n        if len(ops) != len(params):\n            raise ValueError(\"the two lines must have the same number of entries\")\n        obj, out = None, []\n        for op, arg in zip(ops, params):\n            if obj is None:\n                obj = space[op](*arg)\n                out.append(None)\n            else:\n                out.append(_lc_plain(getattr(obj, op)(*arg), space))\n        return out\n    params = spec[\"params\"]\n    if len(args_text) != len(params):\n        raise ValueError(f\"expected {len(params)} input lines, got {len(args_text)}\")\n    args = [_lc_parse(t, p.split(\":\", 1)[1].strip(), space) for t, p in zip(args_text, params)]\n    result = getattr(space[\"Solution\"](), spec[\"method\"])(*args)\n    if spec.get(\"inplace\") is not None:\n        return _lc_plain(args[spec[\"inplace\"]], space)\n    return _lc_plain(result, space)\n\n\ndef _lc_space(prelude, spec):\n    space = {\"__name__\": \"__main__\"}\n    exec(LEETCODE_SETUP, space)\n    if prelude:\n        exec(compile(prelude, \"<helpers>\", \"exec\"), space)\n    if spec.get(\"prelude\"):\n        exec(compile(spec[\"prelude\"], \"<leetcode>\", \"exec\"), space)\n    return space\n\n\ndef run_leetcode(user_code, spec_json, cases_json, reference_code, prelude=\"\"):\n    # Run, as on LeetCode: each case is a list of input lines. Expected comes from the reference solution.\n    spec, cases = json.loads(spec_json), json.loads(cases_json)\n    report = {\"compile_error\": None, \"cases\": []}\n    real_stdout = sys.stdout\n    try:\n        ref = _lc_space(prelude, spec)\n        exec(compile(reference_code, \"<reference>\", \"exec\"), ref)\n        mine = _lc_space(prelude, spec)\n        try:\n            sys.stdout = io.StringIO()\n            exec(compile(user_code, \"<your code>\", \"exec\"), mine)\n        except SyntaxError as exc:\n            report[\"compile_error\"] = f\"line {exc.lineno}: {type(exc).__name__}: {exc.msg}\"\n            return json.dumps(report)\n        except Exception as exc:\n            report[\"compile_error\"] = _describe(exc)\n            return json.dumps(report)\n        finally:\n            sys.stdout = real_stdout\n        for case in cases:\n            row = {\"ok\": False, \"output\": None, \"expected\": None, \"error\": None, \"stdout\": \"\"}\n            try:\n                sys.stdout = io.StringIO()\n                want = _lc_answer(ref, spec, case)\n            except Exception as exc:\n                row[\"error\"] = \"This input doesn't fit the problem: \" + (str(exc) or type(exc).__name__)\n                report[\"cases\"].append(row)\n                continue\n            finally:\n                sys.stdout = real_stdout\n            row[\"expected\"] = _lc_text(want)\n            captured = io.StringIO()\n            try:\n                sys.stdout = captured\n                got = _lc_answer(mine, spec, case)\n                row[\"output\"] = _lc_text(got)\n                if spec.get(\"accept\"):  # several right answers: the spec says which are fine\n                    judge = {}\n                    exec(compile(spec[\"accept\"], \"<accept>\", \"exec\"), judge)\n                    row[\"ok\"] = bool(judge[\"accept\"]([json.loads(a) for a in case], got, want))\n                else:\n                    row[\"ok\"] = _lc_same(got, want, spec.get(\"order\"))\n            except Exception as exc:\n                row[\"error\"] = _describe(exc)\n            finally:\n                sys.stdout = real_stdout\n                row[\"stdout\"] = captured.getvalue()[-2000:]\n            report[\"cases\"].append(row)\n    finally:\n        sys.stdout = real_stdout\n    return json.dumps(report)\n\n\ndef walk_mine(user_code, spec_json, case_json, prelude=\"\"):\n    # Traces your own code on one Run test case for the walkthrough player.\n    import walk\n    spec, case = json.loads(spec_json), json.loads(case_json)\n    out = {\"error\": None}\n    real_stdout = sys.stdout\n    sys.stdout = io.StringIO()\n    try:\n        space = _lc_space(prelude, spec)\n        try:\n            exec(compile(user_code, \"<solution>\", \"exec\"), space)\n        except SyntaxError as exc:\n            out[\"error\"] = f\"line {exc.lineno}: {type(exc).__name__}: {exc.msg}\"\n            return json.dumps(out)\n        except Exception as exc:\n            out[\"error\"] = f\"{type(exc).__name__}: {exc}\"\n            return json.dumps(out)\n        notes = json.loads(explain_code(user_code))[\"notes\"]\n        data, error, cut = walk.record_live(lambda: _lc_answer(space, spec, case), notes)\n        if not data[\"steps\"]:\n            out[\"error\"] = error or \"Your code didn't run any lines for this test case.\"\n            return json.dumps(out)\n        data[\"code\"] = user_code.split(\"\\n\")\n        data[\"stopped\"] = error\n        data[\"cut\"] = cut\n        out[\"walk\"] = data\n    finally:\n        sys.stdout = real_stdout\n    return json.dumps(out, allow_nan=False)\n",
 "lc_setup": "\nfrom typing import *\nimport bisect, collections, functools, heapq, itertools, math, random, re, string\nfrom collections import Counter, OrderedDict, defaultdict, deque\nfrom functools import cache, lru_cache\nfrom heapq import heapify, heappop, heappush, heappushpop, heapreplace\n",
 "walker": "\"\"\"Records a walkthrough by running a problem's SOLUTION under sys.settrace.\n\nA problem file describes its walkthrough with WALK:\n\n    WALK = {\n        \"call\": \"two_sum([2, 7, 11, 15], 9)\",      # Python run after SOLUTION; the last line's value is the answer\n        \"watch\": [\"nums\", \"i\", \"n\", \"partner\", \"seen\"],\n        \"pointers\": {\"i\": \"nums\"},                  # index variable -> the list it points into\n        \"notes\": {\"partner = target - n\": \"The number that would complete the pair.\"},\n        \"view\": \"def order(c): ...\",              # optional helper functions for watch expressions\n    }\n\nA watch entry is a variable name, an attribute (\"self.nodes\"), or \"label = expression\".\n\nEvery step is a line the solution really ran, so the picture can't disagree with the code.\n\"\"\"\nimport ast\nimport collections\nimport copy\nimport sys\n\nMAX_STEPS = 400\nMAX_ITEMS = 40\n\n\ndef show(v, depth=0):\n    \"\"\"Text that looks like Python, for the variables panel.\"\"\"\n    if depth > 3:\n        return \"…\"\n    name = type(v).__name__\n    if name == \"ListNode\":\n        vals, _ = list_values(v)\n        return \" -> \".join(map(repr, vals)) if vals else \"None\"\n    if name == \"TreeNode\":\n        return f\"TreeNode({v.val})\"\n    if name == \"Node\" and hasattr(v, \"val\"):\n        return f\"Node({v.val})\"\n    if isinstance(v, collections.deque):\n        return \"deque([\" + \", \".join(show(x, depth + 1) for x in list(v)[:MAX_ITEMS]) + \"])\"\n    if isinstance(v, (set, frozenset)):\n        items = sorted(v, key=repr)[:MAX_ITEMS]\n        return \"{\" + \", \".join(show(x, depth + 1) for x in items) + \"}\" if v else \"set()\"\n    if isinstance(v, dict):\n        return \"{\" + \", \".join(f\"{show(k, depth + 1)}: {show(x, depth + 1)}\" for k, x in list(v.items())[:MAX_ITEMS]) + \"}\"\n    if isinstance(v, list):\n        return \"[\" + \", \".join(show(x, depth + 1) for x in v[:MAX_ITEMS]) + (\"\" if len(v) <= MAX_ITEMS else \", …\") + \"]\"\n    if isinstance(v, tuple):\n        return \"(\" + \", \".join(show(x, depth + 1) for x in v) + (\",\" if len(v) == 1 else \"\") + \")\"\n    if type(v).__repr__ is object.__repr__:  # a plain object: show its simple fields, never a memory address\n        names = getattr(v, \"__slots__\", None) or list(getattr(v, \"__dict__\", {}))\n        fields = [f\"{n}={getattr(v, n)!r}\" for n in names\n                  if isinstance(getattr(v, n, None), (int, float, str, bool)) or getattr(v, n, 0) is None]\n        return f\"{name}({', '.join(fields)})\"\n    text = repr(v)\n    return text if len(text) <= 80 else text[:77] + \"…\"\n\n\ndef list_values(head):\n    \"\"\"Values along a linked list, and whether it loops back on itself.\"\"\"\n    vals, seen = [], set()\n    while head is not None and len(vals) < MAX_ITEMS:\n        if id(head) in seen:\n            return vals, True\n        seen.add(id(head))\n        vals.append(head.val)\n        head = head.next\n    return vals, False\n\n\ndef tree_levels(root):\n    \"\"\"Level-order values with None for gaps, trailing Nones trimmed.\"\"\"\n    out, queue = [], [root]\n    while queue and len(out) < 63:\n        node = queue.pop(0)\n        if node is None:\n            out.append(None)\n            continue\n        out.append(node.val)\n        queue.extend([node.left, node.right])\n    while out and out[-1] is None:\n        out.pop()\n    return out\n\n\ndef raw(v, depth=0):\n    \"\"\"The same value in a shape the 3D view knows how to draw.\"\"\"\n    if depth > 3:\n        return None\n    name = type(v).__name__\n    if name == \"ListNode\":\n        vals, loops = list_values(v)\n        return {\"_list\": vals, \"_loops\": loops}\n    if name == \"TreeNode\":\n        return {\"_tree\": tree_levels(v)}\n    if name == \"Node\" and hasattr(v, \"val\"):\n        return {\"_node\": v.val}\n    if isinstance(v, (collections.deque, list, tuple)):\n        return [raw(x, depth + 1) for x in list(v)[:MAX_ITEMS]]\n    if isinstance(v, (set, frozenset)):\n        return {\"_set\": [raw(x, depth + 1) for x in sorted(v, key=repr)[:MAX_ITEMS]]}\n    if isinstance(v, dict):\n        return {\"_map\": [[show(k), raw(x, depth + 1)] for k, x in list(v.items())[:MAX_ITEMS]]}\n    if isinstance(v, float) and v != v or v in (float(\"inf\"), float(\"-inf\")):\n        return repr(v)  # JSON has no Infinity or NaN; the browser would refuse the whole file\n    if v is None or isinstance(v, (bool, int, float, str)):\n        return v\n    return show(v)\n\n\ndef lookup(frames, name, space):\n    \"\"\"A watched value. 'seen' and 'self.cache' read variables from the innermost solution frame that has\n    them; 'label = expression' evaluates the expression there (it may use functions from WALK['view']).\"\"\"\n    if \" = \" in name:\n        expr = name.split(\" = \", 1)[1]\n        scope = {}\n        for frame in reversed(frames):\n            scope.update(frame.f_locals)\n        try:\n            return True, eval(expr, space, scope)\n        except Exception:  # noqa: BLE001  not computable at this line yet\n            return False, None\n    head, *rest = name.split(\".\")\n    for frame in frames:\n        if head in frame.f_locals:\n            v = frame.f_locals[head]\n            for attr in rest:\n                if not hasattr(v, attr):\n                    return False, None\n                v = getattr(v, attr)\n            return True, v\n    return False, None\n\n\ndef record(solution, helpers, walk):\n    \"\"\"Runs WALK['call'] against SOLUTION. Returns (steps, answer text, note per line number).\"\"\"\n    space = {\"__name__\": \"__walk__\"}\n    exec(compile(helpers, \"<helpers>\", \"exec\"), space)\n    exec(compile(solution, \"<solution>\", \"exec\"), space)\n    if walk.get(\"view\"):\n        exec(compile(walk[\"view\"], \"<view>\", \"exec\"), space)\n\n    code_lines = solution.split(\"\\n\")\n    notes = {}\n    for fragment, note in walk.get(\"notes\", {}).items():\n        hits = [i + 1 for i, line in enumerate(code_lines) if fragment in line]\n        if len(hits) != 1:\n            raise ValueError(f\"note {fragment!r} matches {len(hits)} lines of SOLUTION; it must match exactly one\")\n        notes[hits[0]] = note\n\n    watch = walk[\"watch\"]\n    stack, steps = [], []\n\n    def snap(event, frame, arg=None):\n        if len(steps) >= MAX_STEPS:\n            raise RuntimeError(f\"the walkthrough runs more than {MAX_STEPS} lines; use a smaller example\")\n        frames = [frame] + [f for f in reversed(stack) if f is not frame]\n        v, t = {}, {}\n        for name in watch:\n            found, value = lookup(frames, name, space)\n            label = name.split(\" = \", 1)[0]\n            if found:\n                v[label], t[label] = raw(value), show(value)\n        step = {\"line\": frame.f_lineno, \"fn\": frame.f_code.co_name, \"d\": len(stack), \"v\": v, \"t\": t}\n        if event == \"return\":\n            step[\"ret\"] = show(arg)\n        steps.append(step)\n\n    def local(frame, event, arg):\n        if event == \"line\":\n            snap(event, frame)\n        elif event == \"return\":\n            snap(event, frame, arg)\n            if stack and stack[-1] is frame:\n                stack.pop()\n        return local\n\n    def tracer(frame, event, arg):\n        if frame.f_code.co_filename != \"<solution>\":\n            return None\n        if frame.f_code.co_name in (\"<genexpr>\", \"<listcomp>\", \"<dictcomp>\", \"<setcomp>\", \"<lambda>\"):\n            return None\n        stack.append(frame)\n        return local\n\n    tree = ast.parse(walk[\"call\"])\n    last = tree.body.pop() if tree.body and isinstance(tree.body[-1], ast.Expr) else None\n    sys.settrace(tracer)\n    try:\n        exec(compile(tree, \"<call>\", \"exec\"), space)\n        answer = eval(compile(ast.Expression(last.value), \"<call>\", \"eval\"), space) if last else None\n    finally:\n        sys.settrace(None)\n    if not steps:\n        raise ValueError(\"the call never ran a line of SOLUTION\")\n    labels = [n.split(\" = \", 1)[0] for n in watch]\n    for name in walk.get(\"pointers\", {}):  # \"i\": \"nums\", or \"r,c\": \"grid\" for a cell\n        if any(part not in labels for part in name.split(\",\")) or walk[\"pointers\"][name] not in labels:\n            raise ValueError(f\"pointer {name!r} and the list it points into must both be in watch\")\n    used = {n for s in steps for n in s[\"v\"]}\n    missing = [n for n in labels if n not in used]\n    if missing:\n        raise ValueError(f\"watched names never seen while running: {missing}\")\n    return steps, show(copy.copy(answer)), notes\n\n\n# ---------------------------------------------------------------- your own code, in the browser\nINDEX_NAMES = {\"i\", \"j\", \"k\", \"l\", \"r\", \"left\", \"right\", \"lo\", \"hi\", \"low\", \"high\", \"mid\", \"start\", \"end\",\n               \"slow\", \"fast\", \"idx\", \"index\", \"pos\", \"read\", \"write\", \"begin\", \"p1\", \"p2\"}\nROW_NAMES, COL_NAMES = (\"r\", \"row\", \"i\", \"y\"), (\"c\", \"col\", \"j\", \"x\")\nMAX_WATCH = 12\n\n\nclass _TooLong(Exception):\n    pass\n\n\ndef _visible(value):\n    return not callable(value) or type(value).__name__ in (\"ListNode\", \"TreeNode\", \"Node\")\n\n\ndef record_live(run, notes, max_steps=MAX_STEPS):\n    \"\"\"Traces whatever code was compiled as \"<solution>\" while run() calls it. Unlike record(), nobody chose\n    what to watch: every variable the code creates is shown, in the order it first appears, plus self.fields.\n    Returns the walkthrough data and the error that stopped the code, if any.\"\"\"\n    stack, steps, order, args = [], [], [], []\n    space = {}\n\n    def names_now(frames):\n        for frame in reversed(frames):  # outermost first, so a helper's variables come after its caller's\n            for name, value in list(frame.f_locals.items()):\n                if name.startswith(\"_\") or name.startswith(\".\") or not _visible(value):\n                    continue\n                if name == \"self\":\n                    for field, inner in list(getattr(value, \"__dict__\", {}).items()):\n                        label = \"self.\" + field\n                        if _visible(inner) and label not in order and len(order) < MAX_WATCH:\n                            order.append(label)\n                    continue\n                if name not in order and len(order) < MAX_WATCH:\n                    order.append(name)\n\n    def snap(event, frame, arg=None):\n        if len(steps) >= max_steps:\n            raise _TooLong()\n        frames = [frame] + [f for f in reversed(stack) if f is not frame]\n        names_now(frames)\n        v, t = {}, {}\n        for name in order:\n            found, value = lookup(frames, name, space)\n            if found:\n                v[name], t[name] = raw(value), show(value)\n        step = {\"line\": frame.f_lineno, \"fn\": frame.f_code.co_name, \"d\": len(stack), \"v\": v, \"t\": t}\n        if event == \"return\":\n            step[\"ret\"] = show(arg)\n        steps.append(step)\n\n    def local(frame, event, arg):\n        if event == \"line\":\n            snap(event, frame)\n        elif event == \"return\":\n            snap(event, frame, arg)\n            if stack and stack[-1] is frame:\n                stack.pop()\n        return local\n\n    def tracer(frame, event, arg):\n        if frame.f_code.co_filename != \"<solution>\":\n            return None\n        if frame.f_code.co_name in (\"<genexpr>\", \"<listcomp>\", \"<dictcomp>\", \"<setcomp>\", \"<lambda>\", \"<module>\"):\n            return None\n        if not args:\n            code = frame.f_code\n            args.extend(n for n in code.co_varnames[:code.co_argcount] if n != \"self\")\n        stack.append(frame)\n        return local\n\n    answer, error, cut = None, None, False\n    sys.settrace(tracer)\n    try:\n        answer = run()\n    except _TooLong:\n        cut = True\n    except Exception as exc:  # noqa: BLE001  the user's bug: show the steps up to it\n        error = f\"{type(exc).__name__}: {exc}\" if str(exc) else type(exc).__name__\n    finally:\n        sys.settrace(None)\n\n    # Pointer arrows: index-like names point into the first list or string argument.\n    pointers = {}\n    target = next((a for a in args if any(isinstance(s[\"v\"].get(a), (list, str)) for s in steps)), None)\n    if target:\n        sample = next(s[\"v\"][target] for s in steps if target in s[\"v\"])\n        ints = {n for n in order if any(isinstance(s[\"v\"].get(n), int) and not isinstance(s[\"v\"].get(n), bool) for s in steps)}\n        if isinstance(sample, list) and sample and isinstance(sample[0], list):\n            row = next((n for n in ROW_NAMES if n in ints), None)\n            col = next((n for n in COL_NAMES if n in ints and n != row), None)\n            if row and col:\n                pointers[f\"{row},{col}\"] = target\n        else:\n            for n in order:\n                if n in ints and n in INDEX_NAMES:\n                    pointers[n] = target\n    data = {\"watch\": order, \"pointers\": pointers, \"notes\": notes, \"steps\": steps,\n            \"answer\": \"stopped early\" if cut else (\"error\" if error else show(answer))}\n    return data, error, cut\n",
 "problems": [
  {
   "slug": "contains-duplicate",
   "number": 217,
   "title": "Contains Duplicate",
   "difficulty": "Easy",
   "pattern": "hashing",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/contains-duplicate/",
   "summary": "Given a list of integers, say whether any value shows up more than once.",
   "cues": [
    "does any value repeat",
    "return true if a value appears at least twice",
    "only presence matters, not position"
   ],
   "idea": "A set remembers what you have seen. If the next number is already in the set, you found a repeat. If you reach the end, there is none.",
   "approaches": [
    {
     "name": "Compare every pair",
     "idea": "Two loops: check each number against every later number.",
     "time": "O(n^2)",
     "space": "O(1)"
    },
    {
     "name": "Sort, then look at neighbours",
     "idea": "After sorting, equal values sit next to each other, so one scan finds them.",
     "time": "O(n log n)",
     "space": "O(1) extra if sorted in place"
    },
    {
     "name": "One pass with a set",
     "idea": "Walk once. If the number is already in the set, return True; otherwise add it.",
     "time": "O(n)",
     "space": "O(n)"
    }
   ],
   "starter": "def contains_duplicate(nums: list[int]) -> bool:\n    # Return True if any value appears more than once.\n    pass\n",
   "solution": "def contains_duplicate(nums: list[int]) -> bool:\n    seen = set()\n    for n in nums:\n        if n in seen:\n            return True\n        seen.add(n)\n    return False\n",
   "tests": "\nCASES = [\n    (\"A repeat in the middle\", lambda: expect(contains_duplicate([4, 9, 2, 9, 7]), True, \"contains_duplicate([4, 9, 2, 9, 7])\")),\n    (\"All different\", lambda: expect(contains_duplicate([5, 1, 8, 3]), False, \"contains_duplicate([5, 1, 8, 3])\")),\n    (\"Empty list\", lambda: expect(contains_duplicate([]), False, \"contains_duplicate([])\")),\n    (\"One element\", lambda: expect(contains_duplicate([7]), False, \"contains_duplicate([7])\")),\n    (\"Repeated negatives\", lambda: expect(contains_duplicate([-3, 0, -3]), True, \"contains_duplicate([-3, 0, -3])\")),\n    (\"Large, no repeat\", lambda: expect(contains_duplicate(list(range(200_000))), False, \"contains_duplicate(range(200000))\")),\n    (\"Large, repeat at the very end\", lambda: expect(contains_duplicate(list(range(200_000)) + [5]), True, \"contains_duplicate(range(200000) + [5])\")),\n]\n",
   "traps": [
    "Returning False as soon as you see a number that is not a repeat. You can only say False after the whole list.",
    "Comparing len(set(nums)) to len(nums) is fine, but be able to say why it costs O(n) extra space."
   ],
   "followups": [
    {
     "q": "What if you can't use extra memory?",
     "a": "Sort in place and compare neighbours. O(n log n) time, O(1) extra space, but it changes the input."
    },
    {
     "q": "What if the repeat must be within k positions of each other?",
     "a": "Keep a set of only the last k numbers, dropping the oldest as you move. That is a sliding window."
    },
    {
     "q": "What if the numbers are between 1 and n?",
     "a": "You can mark seen values by flipping the sign at that index, using the list itself as the set."
    }
   ],
   "flashcards": [
    {
     "front": "Contains Duplicate: which structure and why?",
     "back": "A set, because membership checks are O(1) on average."
    },
    {
     "front": "Contains Duplicate: cost of the sort approach?",
     "back": "O(n log n) time, but little or no extra space."
    },
    {
     "front": "Cue: 'does anything repeat' in a list",
     "back": "Walk once with a set of seen values."
    }
   ],
   "related": [
    "two-sum",
    "valid-anagram",
    "longest-consecutive-sequence"
   ],
   "video": "3OamzN90kPg",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "containsDuplicate",
     "params": [
      "nums: List[int]"
     ],
     "returns": "bool",
     "examples": [
      [
       "[1,2,3,1]"
      ],
      [
       "[1,2,3,4]"
      ],
      [
       "[1,1,1,3,3,4,3,2,4,2]"
      ]
     ]
    },
    "starter": "class Solution:\n    def containsDuplicate(self, nums: List[int]) -> bool:\n        \n",
    "shim": "if 'contains_duplicate' not in globals():\n    def contains_duplicate(*args, **kwargs):\n        return Solution().containsDuplicate(*args, **kwargs)\n",
    "reference": "_reference_contains_duplicate = contains_duplicate\nclass Solution:\n    def containsDuplicate(self, *args, **kwargs):\n        return _reference_contains_duplicate(*args, **kwargs)\n",
    "solution": "def contains_duplicate(nums: list[int]) -> bool:\n    seen = set()\n    for n in nums:\n        if n in seen:\n            return True\n        seen.add(n)\n    return False\n\n\nclass Solution:\n    def containsDuplicate(self, nums: List[int]) -> bool:\n        return contains_duplicate(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {boolean}\n */\nvar containsDuplicate = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "valid-anagram",
   "number": 242,
   "title": "Valid Anagram",
   "difficulty": "Easy",
   "pattern": "hashing",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/valid-anagram/",
   "summary": "Given two strings, say whether one can be rearranged into the other, using every letter exactly once.",
   "cues": [
    "rearrange the letters of one to get the other",
    "same letters, same counts, order doesn't matter",
    "compare two strings by what they contain"
   ],
   "idea": "Two strings are anagrams when every character appears the same number of times in both. Count the characters of one string, subtract while walking the other, and check that nothing is left over.",
   "approaches": [
    {
     "name": "Sort both strings",
     "idea": "Anagrams become identical after sorting, so compare the sorted results.",
     "time": "O(n log n)",
     "space": "O(n)"
    },
    {
     "name": "Count characters",
     "idea": "Build a count of one string, subtract the other's characters, and fail if a count goes below zero or the lengths differ.",
     "time": "O(n)",
     "space": "O(1) for a fixed alphabet, O(k) for k distinct characters"
    }
   ],
   "starter": "def is_anagram(s: str, t: str) -> bool:\n    # Return True if t uses exactly the same characters as s, in any order.\n    pass\n",
   "solution": "def is_anagram(s: str, t: str) -> bool:\n    if len(s) != len(t):\n        return False\n    counts = {}\n    for ch in s:\n        counts[ch] = counts.get(ch, 0) + 1\n    for ch in t:\n        if counts.get(ch, 0) == 0:\n            return False\n        counts[ch] -= 1\n    return True\n",
   "tests": "\nCASES = [\n    (\"Plain anagram\", lambda: expect(is_anagram(\"listen\", \"silent\"), True, 'is_anagram(\"listen\", \"silent\")')),\n    (\"Same letters, wrong counts\", lambda: expect(is_anagram(\"aabc\", \"abcc\"), False, 'is_anagram(\"aabc\", \"abcc\")')),\n    (\"Different lengths\", lambda: expect(is_anagram(\"abc\", \"abcd\"), False, 'is_anagram(\"abc\", \"abcd\")')),\n    (\"Both empty\", lambda: expect(is_anagram(\"\", \"\"), True, 'is_anagram(\"\", \"\")')),\n    (\"Single different letters\", lambda: expect(is_anagram(\"a\", \"b\"), False, 'is_anagram(\"a\", \"b\")')),\n    (\"Non-letter characters\", lambda: expect(is_anagram(\"a1b2!\", \"!2b1a\"), True, 'is_anagram(\"a1b2!\", \"!2b1a\")')),\n    (\"Large anagram\", lambda: expect(is_anagram(\"ab\" * 200_000, \"ba\" * 200_000), True, \"is_anagram('ab' * 200000, 'ba' * 200000)\")),\n    (\"Large, one letter off\", lambda: expect(is_anagram(\"ab\" * 200_000, \"ba\" * 199_999 + \"bb\"), False, \"is_anagram('ab' * 200000, 'ba' * 199999 + 'bb')\")),\n]\n",
   "traps": [
    "Checking only that the two strings use the same set of letters. 'aab' and 'abb' share letters but not counts.",
    "Forgetting the length check, which lets 'abc' pass against 'abcd' if you only subtract.",
    "Assuming lowercase a to z when the input may hold other characters. A dictionary handles any character."
   ],
   "followups": [
    {
     "q": "What if the strings contain Unicode?",
     "a": "Use a dictionary (or Counter) instead of a 26-slot array. Be ready to mention that some characters have more than one code-point form."
    },
    {
     "q": "How would you group a whole list of words into anagram sets?",
     "a": "Use a key that is the same for all anagrams, such as the sorted word or a tuple of counts, and group by it."
    },
    {
     "q": "Why is counting better than sorting?",
     "a": "It is O(n) instead of O(n log n), and it doesn't build a new string."
    }
   ],
   "flashcards": [
    {
     "front": "Valid Anagram: what must be true of two anagrams?",
     "back": "Every character has the same count in both strings."
    },
    {
     "front": "Valid Anagram: sort vs count?",
     "back": "Sort is O(n log n) and simple. Counting is O(n)."
    },
    {
     "front": "Valid Anagram: fastest early exit?",
     "back": "If the lengths differ, return False."
    }
   ],
   "related": [
    "group-anagrams",
    "permutation-in-string",
    "contains-duplicate"
   ],
   "video": "9UtInBqnCgA",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "isAnagram",
     "params": [
      "s: str",
      "t: str"
     ],
     "returns": "bool",
     "examples": [
      [
       "\"anagram\"",
       "\"nagaram\""
      ],
      [
       "\"rat\"",
       "\"car\""
      ]
     ]
    },
    "starter": "class Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        \n",
    "shim": "if 'is_anagram' not in globals():\n    def is_anagram(*args, **kwargs):\n        return Solution().isAnagram(*args, **kwargs)\n",
    "reference": "_reference_is_anagram = is_anagram\nclass Solution:\n    def isAnagram(self, *args, **kwargs):\n        return _reference_is_anagram(*args, **kwargs)\n",
    "solution": "def is_anagram(s: str, t: str) -> bool:\n    if len(s) != len(t):\n        return False\n    counts = {}\n    for ch in s:\n        counts[ch] = counts.get(ch, 0) + 1\n    for ch in t:\n        if counts.get(ch, 0) == 0:\n            return False\n        counts[ch] -= 1\n    return True\n\n\nclass Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        return is_anagram(s, t)\n",
    "js": "/**\n * @param {string} s\n * @param {string} t\n * @return {boolean}\n */\nvar isAnagram = function(s, t) {\n    \n};\n",
    "java": "class Solution {\n    public boolean isAnagram(String s, String t) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "two-sum",
   "number": 1,
   "title": "Two Sum",
   "difficulty": "Easy",
   "pattern": "hashing",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/two-sum/",
   "summary": "Given a list of numbers and a target, return the positions of the two numbers that add up to the target. There is exactly one answer, and you can't use the same position twice.",
   "cues": [
    "two numbers that add up to a target",
    "return their indices, not the values",
    "exactly one answer exists"
   ],
   "idea": "For each number, the partner you need is target minus that number. Keep a dictionary of numbers you've already seen and where, so checking for the partner is one lookup instead of a second loop.",
   "approaches": [
    {
     "name": "Check every pair",
     "idea": "Two loops: for each position, try every later position.",
     "time": "O(n^2)",
     "space": "O(1)"
    },
    {
     "name": "One pass with a dictionary",
     "idea": "Walk once. Before storing a number, look up target - number among the ones already seen.",
     "time": "O(n)",
     "space": "O(n)"
    }
   ],
   "starter": "def two_sum(nums: list[int], target: int) -> list[int]:\n    # Return [i, j] with i < j and nums[i] + nums[j] == target.\n    pass\n",
   "solution": "def two_sum(nums: list[int], target: int) -> list[int]:\n    seen = {}  # number -> its index\n    for i, n in enumerate(nums):\n        partner = target - n\n        if partner in seen:\n            return [seen[partner], i]\n        seen[n] = i\n    return []\n",
   "tests": "\nCASES = [\n    (\"Partner comes first\", lambda: expect(two_sum([2, 7, 11, 15], 9), [0, 1], \"two_sum([2, 7, 11, 15], 9)\")),\n    (\"Answer in the middle\", lambda: expect(two_sum([3, 2, 4], 6), [1, 2], \"two_sum([3, 2, 4], 6)\")),\n    (\"Same value twice\", lambda: expect(two_sum([3, 3], 6), [0, 1], \"two_sum([3, 3], 6)\")),\n    (\"Don't pair a number with itself\", lambda: expect(two_sum([3, 2, 4], 6), [1, 2], \"two_sum([3, 2, 4], 6)\")),\n    (\"Negative numbers\", lambda: expect(two_sum([-3, 4, 3, 90], 0), [0, 2], \"two_sum([-3, 4, 3, 90], 0)\")),\n    (\"Large input, answer at the end\", lambda: expect(two_sum(list(range(100_000)), 199_997), [99_998, 99_999], \"two_sum(range(100000), 199997)\")),\n]\n",
   "traps": [
    "Storing the number before checking for its partner lets a number pair with itself (target 6, nums [3, ...]).",
    "Sorting first loses the original indices you have to return."
   ],
   "followups": [
    {
     "q": "What if the list is already sorted?",
     "a": "Use two pointers from both ends: move the left one up if the sum is too small, the right one down if too big. O(n) time, O(1) space."
    },
    {
     "q": "What if you need every pair, not just one?",
     "a": "Count values in a dictionary and walk it; watch the case where a number pairs with a copy of itself."
    },
    {
     "q": "What if the data doesn't fit in memory?",
     "a": "Sort it on disk, then use two pointers over the sorted stream."
    }
   ],
   "flashcards": [
    {
     "front": "Two Sum: what do you store in the dictionary?",
     "back": "Each number seen so far, mapped to its index."
    },
    {
     "front": "Two Sum: why check before storing?",
     "back": "So a number can't use itself as its own partner."
    },
    {
     "front": "Cue: 'two values that add up to a target' in an unsorted list",
     "back": "Hash map of complements, one pass, O(n)."
    }
   ],
   "related": [
    "two-sum-ii",
    "3sum",
    "contains-duplicate"
   ],
   "video": "KLlXCFG5TnA",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "twoSum",
     "params": [
      "nums: List[int]",
      "target: int"
     ],
     "returns": "List[int]",
     "examples": [
      [
       "[2,7,11,15]",
       "9"
      ],
      [
       "[3,2,4]",
       "6"
      ],
      [
       "[3,3]",
       "6"
      ]
     ]
    },
    "starter": "class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        \n",
    "shim": "if 'two_sum' not in globals():\n    def two_sum(*args, **kwargs):\n        return Solution().twoSum(*args, **kwargs)\n",
    "reference": "_reference_two_sum = two_sum\nclass Solution:\n    def twoSum(self, *args, **kwargs):\n        return _reference_two_sum(*args, **kwargs)\n",
    "solution": "def two_sum(nums: list[int], target: int) -> list[int]:\n    seen = {}  # number -> its index\n    for i, n in enumerate(nums):\n        partner = target - n\n        if partner in seen:\n            return [seen[partner], i]\n        seen[n] = i\n    return []\n\n\nclass Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        return two_sum(nums, target)\n",
    "js": "/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nvar twoSum = function(nums, target) {\n    \n};\n",
    "java": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "group-anagrams",
   "number": 49,
   "title": "Group Anagrams",
   "difficulty": "Medium",
   "pattern": "hashing",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/group-anagrams/",
   "summary": "Given a list of words, put the words that are anagrams of each other into the same group. Return the groups in any order.",
   "cues": [
    "group words that are made of the same letters",
    "any order for groups and for words inside a group",
    "need a key that is equal for all anagrams"
   ],
   "idea": "Anagrams share a signature. The sorted letters of the word, or a count of each letter, is the same for every anagram of it. Use that signature as a dictionary key and collect words under it.",
   "approaches": [
    {
     "name": "Compare every word with every group",
     "idea": "For each word, scan the existing groups and test whether it is an anagram of the first word in one.",
     "time": "O(n^2 * k)",
     "space": "O(n * k)"
    },
    {
     "name": "Group by sorted letters",
     "idea": "Key each word by its sorted letters. Words with the same key go in one list.",
     "time": "O(n * k log k)",
     "space": "O(n * k)"
    },
    {
     "name": "Group by letter counts",
     "idea": "Key by a tuple of 26 counts. This avoids sorting each word.",
     "time": "O(n * k)",
     "space": "O(n * k)"
    }
   ],
   "starter": "def group_anagrams(strs: list[str]) -> list[list[str]]:\n    # Return the words grouped so each group holds words that are anagrams of each other.\n    pass\n",
   "solution": "def group_anagrams(strs: list[str]) -> list[list[str]]:\n    groups = {}\n    for word in strs:\n        key = \"\".join(sorted(word))  # same for every anagram of word\n        groups.setdefault(key, []).append(word)\n    return list(groups.values())\n",
   "tests": "\ndef _norm(groups):\n    return sorted(sorted(g) for g in groups)\n\n\nCASES = [\n    (\"Mixed groups\", lambda: expect(_norm(group_anagrams([\"tea\", \"tan\", \"eat\", \"nat\", \"bat\", \"ate\"])), [[\"ate\", \"eat\", \"tea\"], [\"bat\"], [\"nat\", \"tan\"]], \"group_anagrams(tea, tan, eat, nat, bat, ate)\")),\n    (\"Empty string\", lambda: expect(_norm(group_anagrams([\"\"])), [[\"\"]], 'group_anagrams([\"\"])')),\n    (\"One word\", lambda: expect(_norm(group_anagrams([\"solo\"])), [[\"solo\"]], 'group_anagrams([\"solo\"])')),\n    (\"No anagrams\", lambda: expect(_norm(group_anagrams([\"ab\", \"cd\", \"ef\"])), [[\"ab\"], [\"cd\"], [\"ef\"]], \"group_anagrams(ab, cd, ef)\")),\n    (\"Repeated words stay\", lambda: expect(_norm(group_anagrams([\"abc\", \"abc\", \"cab\"])), [[\"abc\", \"abc\", \"cab\"]], \"group_anagrams(abc, abc, cab)\")),\n    (\"Same letters, different counts\", lambda: expect(_norm(group_anagrams([\"aab\", \"abb\", \"baa\"])), [[\"aab\", \"baa\"], [\"abb\"]], \"group_anagrams(aab, abb, baa)\")),\n    (\"Large input\", lambda: expect(len(group_anagrams([w for i in range(801) for w in (\"a\" * i + \"b\" * (800 - i), \"b\" * (800 - i) + \"a\" * i)])), 801, \"1602 long words in 801 groups\")),\n]\n",
   "traps": [
    "Using a list as a dictionary key. Lists can't be keys; use a sorted string or a tuple.",
    "Keying by the set of letters. 'aab' and 'abb' would collide.",
    "Returning the dictionary instead of a list of its values."
   ],
   "followups": [
    {
     "q": "Can you avoid sorting each word?",
     "a": "Yes. Use a tuple of 26 letter counts as the key. That makes each word O(k) instead of O(k log k), for lowercase letters."
    },
    {
     "q": "What if words are very long and the list is huge?",
     "a": "Count-based keys help with long words. For a huge list, shard by key and group each shard separately."
    },
    {
     "q": "How is this related to Valid Anagram?",
     "a": "Same test (same letter counts), but applied to build a key instead of comparing one pair."
    }
   ],
   "flashcards": [
    {
     "front": "Group Anagrams: what is the dictionary key?",
     "back": "The sorted letters of the word, or a tuple of letter counts."
    },
    {
     "front": "Group Anagrams: time with sorted keys?",
     "back": "O(n * k log k) for n words of length up to k."
    },
    {
     "front": "Cue: 'group things that are equal under some rule'",
     "back": "Compute a canonical key and group in a dictionary."
    }
   ],
   "related": [
    "valid-anagram",
    "top-k-frequent-elements",
    "contains-duplicate"
   ],
   "video": "vzdNOK2oB2E",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "groupAnagrams",
     "params": [
      "strs: List[str]"
     ],
     "returns": "List[List[str]]",
     "examples": [
      [
       "[\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]"
      ],
      [
       "[\"\"]"
      ],
      [
       "[\"a\"]"
      ]
     ],
     "order": "any-nested"
    },
    "starter": "class Solution:\n    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:\n        \n",
    "shim": "if 'group_anagrams' not in globals():\n    def group_anagrams(*args, **kwargs):\n        return Solution().groupAnagrams(*args, **kwargs)\n",
    "reference": "_reference_group_anagrams = group_anagrams\nclass Solution:\n    def groupAnagrams(self, *args, **kwargs):\n        return _reference_group_anagrams(*args, **kwargs)\n",
    "solution": "def group_anagrams(strs: list[str]) -> list[list[str]]:\n    groups = {}\n    for word in strs:\n        key = \"\".join(sorted(word))  # same for every anagram of word\n        groups.setdefault(key, []).append(word)\n    return list(groups.values())\n\n\nclass Solution:\n    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:\n        return group_anagrams(strs)\n",
    "js": "/**\n * @param {string[]} strs\n * @return {character[][]}\n */\nvar groupAnagrams = function(strs) {\n    \n};\n",
    "java": "class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "top-k-frequent-elements",
   "number": 347,
   "title": "Top K Frequent Elements",
   "difficulty": "Medium",
   "pattern": "hashing",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/top-k-frequent-elements/",
   "summary": "Given a list of integers and a number k, return the k values that appear most often. You may return them in any order.",
   "cues": [
    "the k most frequent values",
    "better than sorting everything, O(n log n)",
    "count first, then pick the top"
   ],
   "idea": "Count each value with a dictionary. A value can't appear more than n times, so make buckets indexed by count and read them from the highest count down until you have k values.",
   "approaches": [
    {
     "name": "Count, then sort by count",
     "idea": "Count with a dictionary, sort the distinct values by their counts, take the first k.",
     "time": "O(n log n)",
     "space": "O(n)"
    },
    {
     "name": "Count, then a heap",
     "idea": "Keep a min-heap of size k over the counts. Each push or pop costs log k.",
     "time": "O(n log k)",
     "space": "O(n)"
    },
    {
     "name": "Count, then bucket by frequency",
     "idea": "Put each value in a list at index equal to its count. Walk the buckets from high to low.",
     "time": "O(n)",
     "space": "O(n)"
    }
   ],
   "starter": "def top_k_frequent(nums: list[int], k: int) -> list[int]:\n    # Return the k most frequent values, in any order.\n    pass\n",
   "solution": "def top_k_frequent(nums: list[int], k: int) -> list[int]:\n    counts = {}\n    for n in nums:\n        counts[n] = counts.get(n, 0) + 1\n    buckets = [[] for _ in range(len(nums) + 1)]  # buckets[c] = values seen c times\n    for value, c in counts.items():\n        buckets[c].append(value)\n    out = []\n    for c in range(len(buckets) - 1, 0, -1):\n        for value in buckets[c]:\n            out.append(value)\n            if len(out) == k:\n                return out\n    return out\n",
   "tests": "\ndef _top(nums, k):\n    return sorted(top_k_frequent(nums, k))\n\n\ndef _big():\n    nums = []\n    for v in range(1, 501):\n        nums.extend([v] * v)\n    return _top(nums, 3)\n\n\nCASES = [\n    (\"Clear winners\", lambda: expect(_top([5, 5, 5, 2, 2, 9], 2), [2, 5], \"top_k_frequent([5, 5, 5, 2, 2, 9], 2)\")),\n    (\"k is one\", lambda: expect(_top([8, 8, 1, 1, 1, 4], 1), [1], \"top_k_frequent([8, 8, 1, 1, 1, 4], 1)\")),\n    (\"One element\", lambda: expect(_top([7], 1), [7], \"top_k_frequent([7], 1)\")),\n    (\"k equals number of distinct values\", lambda: expect(_top([1, 2, 3, 3], 3), [1, 2, 3], \"top_k_frequent([1, 2, 3, 3], 3)\")),\n    (\"Negatives\", lambda: expect(_top([-4, -4, -4, 0, 0, 6], 2), [-4, 0], \"top_k_frequent([-4, -4, -4, 0, 0, 6], 2)\")),\n    (\"Large input\", lambda: expect(_big(), [498, 499, 500], \"values 1..500, value v appears v times, k=3\")),\n]\n",
   "traps": [
    "Returning the counts instead of the values.",
    "Sorting the whole list of distinct values by count and not noticing that is O(n log n), which is what the question wants you to beat.",
    "Making buckets of size n instead of n + 1. A value can appear n times."
   ],
   "followups": [
    {
     "q": "Why might a heap be better than buckets?",
     "a": "When k is small and the data is a stream, a size-k heap uses O(k) extra space for the top list and works without knowing n up front."
    },
    {
     "q": "What if two values tie for the last spot?",
     "a": "Ask. The usual promise is that the answer is unique. Otherwise any tie-break rule is fine if you state it."
    },
    {
     "q": "How would you do this on a stream you can't store?",
     "a": "Use an approximate counter such as Count-Min Sketch or the Misra-Gries algorithm, and say it trades accuracy for memory."
    }
   ],
   "flashcards": [
    {
     "front": "Top K Frequent: three ways and their time?",
     "back": "Sort by count O(n log n), heap of size k O(n log k), bucket by count O(n)."
    },
    {
     "front": "Top K Frequent: why bucket sort works?",
     "back": "A count is at most n, so counts are small integers you can index by."
    },
    {
     "front": "Cue: 'k most frequent' or 'top k'",
     "back": "Count with a dictionary, then a heap or buckets."
    }
   ],
   "related": [
    "group-anagrams",
    "contains-duplicate",
    "sliding-window-maximum"
   ],
   "video": "YPTqKIgVk-k",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "topKFrequent",
     "params": [
      "nums: List[int]",
      "k: int"
     ],
     "returns": "List[int]",
     "examples": [
      [
       "[1,1,1,2,2,3]",
       "2"
      ],
      [
       "[1]",
       "1"
      ],
      [
       "[1,2,1,2,1,2,3,1,3,2]",
       "2"
      ]
     ],
     "order": "any"
    },
    "starter": "class Solution:\n    def topKFrequent(self, nums: List[int], k: int) -> List[int]:\n        \n",
    "shim": "if 'top_k_frequent' not in globals():\n    def top_k_frequent(*args, **kwargs):\n        return Solution().topKFrequent(*args, **kwargs)\n",
    "reference": "_reference_top_k_frequent = top_k_frequent\nclass Solution:\n    def topKFrequent(self, *args, **kwargs):\n        return _reference_top_k_frequent(*args, **kwargs)\n",
    "solution": "def top_k_frequent(nums: list[int], k: int) -> list[int]:\n    counts = {}\n    for n in nums:\n        counts[n] = counts.get(n, 0) + 1\n    buckets = [[] for _ in range(len(nums) + 1)]  # buckets[c] = values seen c times\n    for value, c in counts.items():\n        buckets[c].append(value)\n    out = []\n    for c in range(len(buckets) - 1, 0, -1):\n        for value in buckets[c]:\n            out.append(value)\n            if len(out) == k:\n                return out\n    return out\n\n\nclass Solution:\n    def topKFrequent(self, nums: List[int], k: int) -> List[int]:\n        return top_k_frequent(nums, k)\n",
    "js": "/**\n * @param {number[]} nums\n * @param {number} k\n * @return {number[]}\n */\nvar topKFrequent = function(nums, k) {\n    \n};\n",
    "java": "class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "encode-and-decode-strings",
   "number": 271,
   "title": "Encode and Decode Strings",
   "difficulty": "Medium",
   "pattern": "hashing",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": true,
   "url": "https://leetcode.com/problems/encode-and-decode-strings/",
   "summary": "Design two methods: encode turns a list of strings into one string, and decode turns that string back into the exact same list. The strings can hold any characters.",
   "cues": [
    "turn a list into one string and back",
    "strings can contain any character, even your separator",
    "decode must return the original list exactly"
   ],
   "idea": "A separator character is not safe because the strings might contain it. Write the length of each string before it, like 5#hello. When decoding, read the number up to the first #, then take exactly that many characters, whatever they are.",
   "approaches": [
    {
     "name": "Join with a separator",
     "idea": "Join with a special character and split on it. It breaks as soon as a string contains that character.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Length prefix",
     "idea": "Write each string as its length, a #, then the string. Decode by reading the length and slicing that many characters.",
     "time": "O(n) total characters",
     "space": "O(n)"
    }
   ],
   "starter": "class Codec:\n    def encode(self, strs: list[str]) -> str:\n        # Return one string that holds the whole list.\n        pass\n\n    def decode(self, s: str) -> list[str]:\n        # Return the original list from the string encode produced.\n        pass\n",
   "solution": "class Codec:\n    def encode(self, strs: list[str]) -> str:\n        return \"\".join(f\"{len(s)}#{s}\" for s in strs)\n\n    def decode(self, s: str) -> list[str]:\n        out, i = [], 0\n        while i < len(s):\n            j = s.index(\"#\", i)       # the length ends at the first '#'\n            size = int(s[i:j])\n            out.append(s[j + 1:j + 1 + size])\n            i = j + 1 + size          # skip the text we just took\n        return out\n",
   "tests": "\ndef _round(strs):\n    codec = Codec()\n    encoded = codec.encode(strs)\n    return codec.decode(encoded)\n\n\nCASES = [\n    (\"Plain words\", lambda: expect(_round([\"hello\", \"world\"]), [\"hello\", \"world\"], 'round trip [\"hello\", \"world\"]')),\n    (\"Empty list\", lambda: expect(_round([]), [], \"round trip []\")),\n    (\"List with one empty string\", lambda: expect(_round([\"\"]), [\"\"], 'round trip [\"\"]')),\n    (\"Several empty strings\", lambda: expect(_round([\"\", \"\", \"a\", \"\"]), [\"\", \"\", \"a\", \"\"], \"round trip with empty strings\")),\n    (\"Strings that contain the separator\", lambda: expect(_round([\"a#b\", \"#\", \"3#xyz\"]), [\"a#b\", \"#\", \"3#xyz\"], \"strings with # and digits\")),\n    (\"Spaces and unicode\", lambda: expect(_round([\"  \", \"caf\\u00e9\", \"\\u4f60\\u597d\"]), [\"  \", \"caf\\u00e9\", \"\\u4f60\\u597d\"], \"spaces and unicode\")),\n    (\"Encode returns a string\", lambda: expect(type(Codec().encode([\"a\"])).__name__, \"str\", \"type of encode result\")),\n    (\"Large list\", lambda: expect(_round([str(i) + \"#\" * (i % 3) for i in range(30_000)]), [str(i) + \"#\" * (i % 3) for i in range(30_000)], \"30000 strings\")),\n]\n",
   "traps": [
    "Using a separator like ',' or '#' alone. Any separator can appear inside a string.",
    "Splitting the encoded text on '#' when decoding. Read the length, then slice by length instead.",
    "Reading the length with a single digit. Lengths can have many digits, so read up to the first '#'.",
    "Treating the empty list and a list holding one empty string as the same. Your encoding must tell them apart."
   ],
   "followups": [
    {
     "q": "Could you use a separator plus escaping?",
     "a": "Yes: escape the separator inside strings and decode by unescaping. It works but needs more careful code than a length prefix."
    },
    {
     "q": "How does this relate to real network protocols?",
     "a": "Many protocols, such as HTTP bodies and Redis, send a length first so the reader knows how many bytes to take. This is the same idea."
    },
    {
     "q": "What if the data is huge and arrives in pieces?",
     "a": "A length prefix lets you read one string at a time from a stream without loading the whole message."
    }
   ],
   "flashcards": [
    {
     "front": "Encode/Decode Strings: why not just join with a comma?",
     "back": "A string might contain a comma, so the split would be wrong."
    },
    {
     "front": "Encode/Decode Strings: what does the length prefix give you?",
     "back": "Exact boundaries, so the contents can be any characters."
    },
    {
     "front": "Encode/Decode Strings: how do you find the length when decoding?",
     "back": "Read from the current position up to the first '#', then slice that many characters."
    }
   ],
   "related": [
    "group-anagrams",
    "valid-anagram",
    "valid-palindrome"
   ],
   "video": "B1k_sxOSgv8",
   "walk": true,
   "leetcode": {
    "spec": {
     "returns": {
      "encode": "str",
      "decode": "List[str]"
     },
     "examples": [
      [
       "[\"encode\",\"decode\"]",
       "[[[\"neet\",\"code\",\"love\",\"you\"]],[[\"we\",\"say\",\":\",\"yes\"]]]"
      ]
     ],
     "driver": "def drive(ns, args):\n    out = []\n    for (strs,) in args[1]:\n        codec = ns['Codec']()\n        out.append(codec.decode(codec.encode(strs)))\n    return out\n",
     "design": "Codec",
     "methods": {
      "encode": [
       "strs: List[str]"
      ],
      "decode": [
       "s: str"
      ]
     }
    },
    "starter": "class Codec:\n\n    def encode(self, strs: List[str]) -> str:\n        \n\n    def decode(self, s: str) -> List[str]:\n        \n",
    "shim": "\n",
    "reference": "\n",
    "solution": "class Codec:\n    def encode(self, strs: list[str]) -> str:\n        return \"\".join(f\"{len(s)}#{s}\" for s in strs)\n\n    def decode(self, s: str) -> list[str]:\n        out, i = [], 0\n        while i < len(s):\n            j = s.index(\"#\", i)       # the length ends at the first '#'\n            size = int(s[i:j])\n            out.append(s[j + 1:j + 1 + size])\n            i = j + 1 + size          # skip the text we just took\n        return out\n"
   }
  },
  {
   "slug": "product-of-array-except-self",
   "number": 238,
   "title": "Product of Array Except Self",
   "difficulty": "Medium",
   "pattern": "hashing",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/product-of-array-except-self/",
   "summary": "Given a list of numbers, return a list where each position holds the product of all the other numbers. Do not use division.",
   "cues": [
    "product of everything except the current one",
    "no division allowed",
    "result at i depends on what is left and right of i"
   ],
   "idea": "The answer at i is the product of everything to its left times the product of everything to its right. Fill the result with left products in one pass, then walk back from the end multiplying in a running right product.",
   "approaches": [
    {
     "name": "Multiply the others for each position",
     "idea": "For each index, loop over all other indices and multiply.",
     "time": "O(n^2)",
     "space": "O(1) extra"
    },
    {
     "name": "Prefix and suffix products",
     "idea": "Result starts as left products. A second pass from the right multiplies in a running product of everything to the right.",
     "time": "O(n)",
     "space": "O(1) extra besides the output"
    }
   ],
   "starter": "def product_except_self(nums: list[int]) -> list[int]:\n    # Return out where out[i] is the product of every number in nums except nums[i].\n    pass\n",
   "solution": "def product_except_self(nums: list[int]) -> list[int]:\n    n = len(nums)\n    out = [1] * n\n    left = 1\n    for i in range(n):\n        out[i] = left          # product of everything left of i\n        left *= nums[i]\n    right = 1\n    for i in range(n - 1, -1, -1):\n        out[i] *= right        # times product of everything right of i\n        right *= nums[i]\n    return out\n",
   "tests": "\nCASES = [\n    (\"Positive numbers\", lambda: expect(product_except_self([2, 3, 4, 5]), [60, 40, 30, 24], \"product_except_self([2, 3, 4, 5])\")),\n    (\"One zero\", lambda: expect(product_except_self([3, 0, 2, 4]), [0, 24, 0, 0], \"product_except_self([3, 0, 2, 4])\")),\n    (\"Two zeros\", lambda: expect(product_except_self([0, 5, 0, 2]), [0, 0, 0, 0], \"product_except_self([0, 5, 0, 2])\")),\n    (\"Negatives\", lambda: expect(product_except_self([-1, 2, -3]), [-6, 3, -2], \"product_except_self([-1, 2, -3])\")),\n    (\"Two elements\", lambda: expect(product_except_self([6, 7]), [7, 6], \"product_except_self([6, 7])\")),\n    (\"Large input of ones\", lambda: expect(product_except_self([1] * 99_999 + [2]), [2] * 99_999 + [1], \"product_except_self([1] * 99999 + [2])\")),\n]\n",
   "traps": [
    "Dividing the total product by each number. It is banned, and it fails when a number is zero.",
    "Letting the left running product include the current number before storing it. Store first, then multiply.",
    "Building two full extra arrays when you can reuse the output list for one of them."
   ],
   "followups": [
    {
     "q": "How would division change the answer, and what breaks?",
     "a": "Total product divided by nums[i] works unless there are zeros. With one zero, only its own slot is nonzero. With two or more, everything is zero."
    },
    {
     "q": "Can you use O(1) extra space?",
     "a": "Yes, apart from the output. Store left products in the output, then multiply in the right product as you walk back."
    },
    {
     "q": "What about very large products?",
     "a": "Python ints don't overflow, but in other languages you would need modular arithmetic or big integers."
    }
   ],
   "flashcards": [
    {
     "front": "Product Except Self: what are the two passes?",
     "back": "Left to right storing product of everything before i, then right to left multiplying in product of everything after i."
    },
    {
     "front": "Product Except Self: how many zeros can you survive?",
     "back": "Any number, if you use prefix and suffix products instead of division."
    },
    {
     "front": "Cue: 'for each i, combine everything except i'",
     "back": "Prefix and suffix arrays, folded into running variables."
    }
   ],
   "related": [
    "trapping-rain-water",
    "best-time-to-buy-and-sell-stock",
    "two-sum"
   ],
   "video": "bNvIQI2wAjk",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "productExceptSelf",
     "params": [
      "nums: List[int]"
     ],
     "returns": "List[int]",
     "examples": [
      [
       "[1,2,3,4]"
      ],
      [
       "[-1,1,0,-3,3]"
      ]
     ]
    },
    "starter": "class Solution:\n    def productExceptSelf(self, nums: List[int]) -> List[int]:\n        \n",
    "shim": "if 'product_except_self' not in globals():\n    def product_except_self(*args, **kwargs):\n        return Solution().productExceptSelf(*args, **kwargs)\n",
    "reference": "_reference_product_except_self = product_except_self\nclass Solution:\n    def productExceptSelf(self, *args, **kwargs):\n        return _reference_product_except_self(*args, **kwargs)\n",
    "solution": "def product_except_self(nums: list[int]) -> list[int]:\n    n = len(nums)\n    out = [1] * n\n    left = 1\n    for i in range(n):\n        out[i] = left          # product of everything left of i\n        left *= nums[i]\n    right = 1\n    for i in range(n - 1, -1, -1):\n        out[i] *= right        # times product of everything right of i\n        right *= nums[i]\n    return out\n\n\nclass Solution:\n    def productExceptSelf(self, nums: List[int]) -> List[int]:\n        return product_except_self(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number[]}\n */\nvar productExceptSelf = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "longest-consecutive-sequence",
   "number": 128,
   "title": "Longest Consecutive Sequence",
   "difficulty": "Medium",
   "pattern": "hashing",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/longest-consecutive-sequence/",
   "summary": "Given an unsorted list of integers, return the length of the longest run of values that are one apart, like 4, 5, 6, 7. The run does not need to be in order in the list.",
   "cues": [
    "longest run of consecutive numbers in an unsorted list",
    "required faster than sorting, in O(n)",
    "order in the list doesn't matter"
   ],
   "idea": "Put every number in a set. A number starts a run only if number - 1 is not in the set. From each start, count upward while the next number exists. Each number is visited at most twice overall.",
   "approaches": [
    {
     "name": "Sort and scan",
     "idea": "Sort, then walk and count how long each run of +1 steps lasts, skipping duplicates.",
     "time": "O(n log n)",
     "space": "O(1) or O(n)"
    },
    {
     "name": "Set and run starts",
     "idea": "Only begin counting from numbers whose predecessor is missing, then walk up through the set.",
     "time": "O(n)",
     "space": "O(n)"
    }
   ],
   "starter": "def longest_consecutive(nums: list[int]) -> int:\n    # Return the length of the longest run of consecutive integers.\n    pass\n",
   "solution": "def longest_consecutive(nums: list[int]) -> int:\n    values = set(nums)\n    best = 0\n    for n in values:\n        if n - 1 in values:\n            continue           # not the start of a run\n        length = 1\n        while n + length in values:\n            length += 1\n        best = max(best, length)\n    return best\n",
   "tests": "\nCASES = [\n    (\"Run hidden in the list\", lambda: expect(longest_consecutive([50, 3, 51, 4, 52, 2, 53, 9]), 4, \"longest_consecutive([50, 3, 51, 4, 52, 2, 53, 9])\")),\n    (\"Empty list\", lambda: expect(longest_consecutive([]), 0, \"longest_consecutive([])\")),\n    (\"One element\", lambda: expect(longest_consecutive([8]), 1, \"longest_consecutive([8])\")),\n    (\"Duplicates don't extend a run\", lambda: expect(longest_consecutive([1, 2, 2, 2, 3]), 3, \"longest_consecutive([1, 2, 2, 2, 3])\")),\n    (\"Negatives across zero\", lambda: expect(longest_consecutive([-2, 5, -1, 0, 1, 9]), 4, \"longest_consecutive([-2, 5, -1, 0, 1, 9])\")),\n    (\"Gaps everywhere\", lambda: expect(longest_consecutive([10, 20, 30]), 1, \"longest_consecutive([10, 20, 30])\")),\n    (\"Large run, reversed\", lambda: expect(longest_consecutive(list(range(150_000, 0, -1))), 150_000, \"longest_consecutive(150000 down to 1)\")),\n    (\"Large, many short runs\", lambda: expect(longest_consecutive(list(range(0, 400_000, 2))), 1, \"longest_consecutive(even numbers)\")),\n]\n",
   "traps": [
    "Starting a count from every number. That makes long runs get recounted and turns O(n) into O(n^2).",
    "Counting duplicates twice, so [1, 2, 2, 3] gives 4 instead of 3. A set removes them.",
    "Forgetting the empty list, where the answer is 0."
   ],
   "followups": [
    {
     "q": "Why is the while loop still O(n) overall?",
     "a": "It only runs from run starts, so each number is walked once as part of exactly one run."
    },
    {
     "q": "Can you do it without extra memory?",
     "a": "Sort in place, then scan. It costs O(n log n) but avoids the set."
    },
    {
     "q": "How would you do it with union-find?",
     "a": "Union each number with its neighbours n + 1 and n - 1 if they exist. The largest component size is the answer."
    }
   ],
   "flashcards": [
    {
     "front": "Longest Consecutive: which numbers start a run?",
     "back": "Those where number - 1 is not in the set."
    },
    {
     "front": "Longest Consecutive: why is it O(n) not O(n^2)?",
     "back": "Counting only starts at run starts, so each number is visited about once."
    },
    {
     "front": "Cue: 'consecutive values, unsorted, O(n)'",
     "back": "Set plus start-of-run check."
    }
   ],
   "related": [
    "contains-duplicate",
    "two-sum",
    "top-k-frequent-elements"
   ],
   "video": "P6RZZMu_maU",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "longestConsecutive",
     "params": [
      "nums: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[100,4,200,1,3,2]"
      ],
      [
       "[0,3,7,2,5,8,4,6,0,1]"
      ],
      [
       "[1,0,1,2]"
      ]
     ]
    },
    "starter": "class Solution:\n    def longestConsecutive(self, nums: List[int]) -> int:\n        \n",
    "shim": "if 'longest_consecutive' not in globals():\n    def longest_consecutive(*args, **kwargs):\n        return Solution().longestConsecutive(*args, **kwargs)\n",
    "reference": "_reference_longest_consecutive = longest_consecutive\nclass Solution:\n    def longestConsecutive(self, *args, **kwargs):\n        return _reference_longest_consecutive(*args, **kwargs)\n",
    "solution": "def longest_consecutive(nums: list[int]) -> int:\n    values = set(nums)\n    best = 0\n    for n in values:\n        if n - 1 in values:\n            continue           # not the start of a run\n        length = 1\n        while n + length in values:\n            length += 1\n        best = max(best, length)\n    return best\n\n\nclass Solution:\n    def longestConsecutive(self, nums: List[int]) -> int:\n        return longest_consecutive(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar longestConsecutive = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public int longestConsecutive(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "valid-palindrome",
   "number": 125,
   "title": "Valid Palindrome",
   "difficulty": "Easy",
   "pattern": "two-pointers",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/valid-palindrome/",
   "summary": "Given a string, decide whether it reads the same forwards and backwards once you ignore case and anything that is not a letter or digit.",
   "cues": [
    "reads the same forward and backward",
    "ignore punctuation, spaces and case",
    "compare from both ends"
   ],
   "idea": "Put one pointer at each end. Skip anything that is not a letter or digit, compare the two characters in lowercase, and move both inward. If any pair differs, it is not a palindrome.",
   "approaches": [
    {
     "name": "Clean, then reverse",
     "idea": "Build a new string of lowercase letters and digits and compare it to its reverse.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Two pointers in place",
     "idea": "Walk inward from both ends, skipping characters that don't count.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def is_palindrome(s: str) -> bool:\n    # Return True if s is a palindrome, ignoring case and non-alphanumeric characters.\n    pass\n",
   "solution": "def is_palindrome(s: str) -> bool:\n    left, right = 0, len(s) - 1\n    while left < right:\n        if not s[left].isalnum():\n            left += 1\n        elif not s[right].isalnum():\n            right -= 1\n        else:\n            if s[left].lower() != s[right].lower():\n                return False\n            left += 1\n            right -= 1\n    return True\n",
   "tests": "\nCASES = [\n    (\"Sentence with punctuation\", lambda: expect(is_palindrome(\"Was it a car or a cat I saw?\"), True, 'is_palindrome(\"Was it a car or a cat I saw?\")')),\n    (\"Not a palindrome\", lambda: expect(is_palindrome(\"hello there\"), False, 'is_palindrome(\"hello there\")')),\n    (\"Empty string\", lambda: expect(is_palindrome(\"\"), True, 'is_palindrome(\"\")')),\n    (\"Only punctuation\", lambda: expect(is_palindrome(\".,! \"), True, 'is_palindrome(\".,! \")')),\n    (\"Digits count, letters differ\", lambda: expect(is_palindrome(\"0P\"), False, 'is_palindrome(\"0P\")')),\n    (\"Underscore is not a letter or digit\", lambda: expect(is_palindrome(\"ab_a\"), True, 'is_palindrome(\"ab_a\")')),\n    (\"Mixed case\", lambda: expect(is_palindrome(\"No lemon, no melon\"), True, 'is_palindrome(\"No lemon, no melon\")')),\n    (\"Large palindrome\", lambda: expect(is_palindrome(\"ab\" * 200_000 + \", \" + \"ba\" * 200_000), True, \"large palindrome with punctuation\")),\n    (\"Large, differs in the middle\", lambda: expect(is_palindrome(\"a\" * 200_000 + \"bc\" + \"a\" * 200_000), False, \"large near-palindrome\")),\n]\n",
   "traps": [
    "Forgetting to lowercase before comparing, so 'A' and 'a' look different.",
    "Letting a pointer skip past the other one while skipping punctuation. Keep checking left < right.",
    "Treating digits as ignorable. Digits count as part of the text."
   ],
   "followups": [
    {
     "q": "What if you may delete one character?",
     "a": "On the first mismatch, try skipping the left character or the right one and check whether the rest is a palindrome. That is Valid Palindrome II."
    },
    {
     "q": "Why prefer two pointers over building a clean string?",
     "a": "Same time, but O(1) space and no copy of a possibly huge string."
    },
    {
     "q": "How do you handle Unicode letters?",
     "a": "str.isalnum already handles most of them. For accents you may need to normalise first, for example with NFKC."
    }
   ],
   "flashcards": [
    {
     "front": "Valid Palindrome: which pattern?",
     "back": "Two pointers moving inward from both ends."
    },
    {
     "front": "Valid Palindrome: what do you skip?",
     "back": "Any character that is not a letter or digit."
    },
    {
     "front": "Valid Palindrome: when do you return True?",
     "back": "When the pointers meet or cross with no mismatch."
    }
   ],
   "related": [
    "two-sum-ii",
    "container-with-most-water",
    "valid-anagram"
   ],
   "video": "jJXJ16kPFWg",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "isPalindrome",
     "params": [
      "s: str"
     ],
     "returns": "bool",
     "examples": [
      [
       "\"A man, a plan, a canal: Panama\""
      ],
      [
       "\"race a car\""
      ],
      [
       "\" \""
      ]
     ]
    },
    "starter": "class Solution:\n    def isPalindrome(self, s: str) -> bool:\n        \n",
    "shim": "if 'is_palindrome' not in globals():\n    def is_palindrome(*args, **kwargs):\n        return Solution().isPalindrome(*args, **kwargs)\n",
    "reference": "_reference_is_palindrome = is_palindrome\nclass Solution:\n    def isPalindrome(self, *args, **kwargs):\n        return _reference_is_palindrome(*args, **kwargs)\n",
    "solution": "def is_palindrome(s: str) -> bool:\n    left, right = 0, len(s) - 1\n    while left < right:\n        if not s[left].isalnum():\n            left += 1\n        elif not s[right].isalnum():\n            right -= 1\n        else:\n            if s[left].lower() != s[right].lower():\n                return False\n            left += 1\n            right -= 1\n    return True\n\n\nclass Solution:\n    def isPalindrome(self, s: str) -> bool:\n        return is_palindrome(s)\n",
    "js": "/**\n * @param {string} s\n * @return {boolean}\n */\nvar isPalindrome = function(s) {\n    \n};\n",
    "java": "class Solution {\n    public boolean isPalindrome(String s) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "two-sum-ii",
   "number": 167,
   "title": "Two Sum II - Input Array Is Sorted",
   "difficulty": "Medium",
   "pattern": "two-pointers",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
   "summary": "Given a list of numbers already sorted from small to large, find the two positions whose values add up to the target. Return them as 1-based positions.",
   "cues": [
    "the list is already sorted",
    "two numbers that add up to a target",
    "constant extra space is wanted"
   ],
   "idea": "Because the list is sorted, a pointer at each end tells you which way to move. If the sum is too small, move the left pointer right to get a bigger number. If it is too big, move the right pointer left.",
   "approaches": [
    {
     "name": "Dictionary of seen numbers",
     "idea": "The same trick as the unsorted version. It works, but uses O(n) space and ignores the sorting.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Two pointers",
     "idea": "Start at both ends and move the pointer that brings the sum closer to the target.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def two_sum_ii(numbers: list[int], target: int) -> list[int]:\n    # numbers is sorted. Return [i, j] as 1-based positions with i < j and numbers[i-1] + numbers[j-1] == target.\n    pass\n",
   "solution": "def two_sum_ii(numbers: list[int], target: int) -> list[int]:\n    left, right = 0, len(numbers) - 1\n    while left < right:\n        total = numbers[left] + numbers[right]\n        if total == target:\n            return [left + 1, right + 1]   # answers are 1-based\n        if total < target:\n            left += 1\n        else:\n            right -= 1\n    return []\n",
   "tests": "\nCASES = [\n    (\"Pair at the ends\", lambda: expect(two_sum_ii([1, 4, 6, 9, 12], 13), [1, 5], \"two_sum_ii([1, 4, 6, 9, 12], 13)\")),\n    (\"Pair in the middle\", lambda: expect(two_sum_ii([1, 3, 5, 8, 11, 20], 13), [3, 4], \"two_sum_ii([1, 3, 5, 8, 11, 20], 13)\")),\n    (\"Two equal values\", lambda: expect(two_sum_ii([1, 2, 2, 5], 4), [2, 3], \"two_sum_ii([1, 2, 2, 5], 4)\")),\n    (\"Negative numbers\", lambda: expect(two_sum_ii([-5, -1, 0, 3, 8], 7), [2, 5], \"two_sum_ii([-5, -1, 0, 3, 8], 7)\")),\n    (\"Two elements\", lambda: expect(two_sum_ii([2, 6], 8), [1, 2], \"two_sum_ii([2, 6], 8)\")),\n    (\"Large input\", lambda: expect(two_sum_ii(list(range(1, 200_001)), 399_999), [199_999, 200_000], \"two_sum_ii(1..200000, 399999)\")),\n]\n",
   "traps": [
    "Returning 0-based positions. This version wants 1-based.",
    "Using a dictionary and calling it done. It works, but it ignores the sort and the O(1) space the question hints at.",
    "Using the same position twice. Keep left strictly less than right."
   ],
   "followups": [
    {
     "q": "Why is it safe to move a pointer without checking all pairs?",
     "a": "If the sum is too small, the left value is too small for every partner at or before the right pointer, so it can be dropped. The argument is symmetric for the right value."
    },
    {
     "q": "What if the list is not sorted?",
     "a": "Use the dictionary approach, or sort a copy of (value, index) pairs first."
    },
    {
     "q": "How does this lead to 3Sum?",
     "a": "Fix one number, then run this two-pointer search on the rest for the negated value."
    }
   ],
   "flashcards": [
    {
     "front": "Two Sum II: which pointer moves when the sum is too small?",
     "back": "The left one, to a bigger number."
    },
    {
     "front": "Two Sum II: time and space?",
     "back": "O(n) time, O(1) space."
    },
    {
     "front": "Cue: 'sorted array' plus 'pair with a target sum'",
     "back": "Two pointers from both ends."
    }
   ],
   "related": [
    "two-sum",
    "3sum",
    "container-with-most-water"
   ],
   "video": "cQ1Oz4ckceM",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "twoSum",
     "params": [
      "numbers: List[int]",
      "target: int"
     ],
     "returns": "List[int]",
     "examples": [
      [
       "[2,7,11,15]",
       "9"
      ],
      [
       "[2,3,4]",
       "6"
      ],
      [
       "[-1,0]",
       "-1"
      ]
     ]
    },
    "starter": "class Solution:\n    def twoSum(self, numbers: List[int], target: int) -> List[int]:\n        \n",
    "shim": "if 'two_sum_ii' not in globals():\n    def two_sum_ii(*args, **kwargs):\n        return Solution().twoSum(*args, **kwargs)\n",
    "reference": "_reference_two_sum_ii = two_sum_ii\nclass Solution:\n    def twoSum(self, *args, **kwargs):\n        return _reference_two_sum_ii(*args, **kwargs)\n",
    "solution": "def two_sum_ii(numbers: list[int], target: int) -> list[int]:\n    left, right = 0, len(numbers) - 1\n    while left < right:\n        total = numbers[left] + numbers[right]\n        if total == target:\n            return [left + 1, right + 1]   # answers are 1-based\n        if total < target:\n            left += 1\n        else:\n            right -= 1\n    return []\n\n\nclass Solution:\n    def twoSum(self, numbers: List[int], target: int) -> List[int]:\n        return two_sum_ii(numbers, target)\n",
    "js": "/**\n * @param {number[]} numbers\n * @param {number} target\n * @return {number[]}\n */\nvar twoSum = function(numbers, target) {\n    \n};\n",
    "java": "class Solution {\n    public int[] twoSum(int[] numbers, int target) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "3sum",
   "number": 15,
   "title": "3Sum",
   "difficulty": "Medium",
   "pattern": "two-pointers",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/3sum/",
   "summary": "Given a list of integers, return every unique set of three values that add up to zero. The same triple must not appear twice.",
   "cues": [
    "three numbers that sum to zero",
    "no duplicate triples in the answer",
    "an unsorted list, but order of the output doesn't matter"
   ],
   "idea": "Sort the list. Fix the first number, then solve the rest as Two Sum II with two pointers looking for the negative of it. Skip repeated values for the first number and after each found triple so nothing is duplicated.",
   "approaches": [
    {
     "name": "Three nested loops",
     "idea": "Try every triple and keep the ones that sum to zero, deduplicating with a set.",
     "time": "O(n^3)",
     "space": "O(n)"
    },
    {
     "name": "Sort, then two pointers",
     "idea": "For each first number, move two pointers inward from the rest of the sorted list. Skip equal neighbours to avoid repeats.",
     "time": "O(n^2)",
     "space": "O(1) beyond the output and the sort"
    }
   ],
   "starter": "def three_sum(nums: list[int]) -> list[list[int]]:\n    # Return all unique triples [a, b, c] from nums with a + b + c == 0.\n    pass\n",
   "solution": "def three_sum(nums: list[int]) -> list[list[int]]:\n    nums = sorted(nums)\n    out = []\n    for i, first in enumerate(nums):\n        if first > 0:\n            break                       # the rest are positive, no zero sum possible\n        if i > 0 and first == nums[i - 1]:\n            continue                    # same first value as before\n        left, right = i + 1, len(nums) - 1\n        while left < right:\n            total = first + nums[left] + nums[right]\n            if total < 0:\n                left += 1\n            elif total > 0:\n                right -= 1\n            else:\n                out.append([first, nums[left], nums[right]])\n                left += 1\n                while left < right and nums[left] == nums[left - 1]:\n                    left += 1           # skip repeated second values\n    return out\n",
   "tests": "\ndef _norm(triples):\n    return sorted(sorted(t) for t in triples)\n\n\nCASES = [\n    (\"Two triples\", lambda: expect(_norm(three_sum([-4, -1, -1, 0, 1, 2])), [[-1, -1, 2], [-1, 0, 1]], \"three_sum([-4, -1, -1, 0, 1, 2])\")),\n    (\"No triple\", lambda: expect(_norm(three_sum([1, 2, 3])), [], \"three_sum([1, 2, 3])\")),\n    (\"Empty list\", lambda: expect(_norm(three_sum([])), [], \"three_sum([])\")),\n    (\"Three zeros\", lambda: expect(_norm(three_sum([0, 0, 0])), [[0, 0, 0]], \"three_sum([0, 0, 0])\")),\n    (\"Many zeros give one triple\", lambda: expect(_norm(three_sum([0, 0, 0, 0, 0])), [[0, 0, 0]], \"three_sum([0, 0, 0, 0, 0])\")),\n    (\"Unsorted with repeats\", lambda: expect(_norm(three_sum([3, -2, 1, -1, 2, -2, 3, -3])), [[-3, 1, 2], [-2, -1, 3]], \"three_sum([3, -2, 1, -1, 2, -2, 3, -3])\")),\n    (\"Large, all zeros\", lambda: expect(_norm(three_sum([0] * 5000)), [[0, 0, 0]], \"three_sum([0] * 5000)\")),\n    (\"Large, all positive\", lambda: expect(_norm(three_sum(list(range(1, 5001)))), [], \"three_sum(1..5000)\")),\n]\n",
   "traps": [
    "Returning duplicate triples. Skip equal first values and, after a hit, equal second values.",
    "Forgetting to sort first. The pointer moves only make sense on sorted data.",
    "Deduplicating with a set of tuples and thinking that is the whole fix. It works but hides that the main loop is still doing repeated work."
   ],
   "followups": [
    {
     "q": "Can you beat O(n^2)?",
     "a": "Not in general. 3Sum is a well-known problem where no truly faster general algorithm is known, so O(n^2) is the expected answer."
    },
    {
     "q": "What if the target is not zero?",
     "a": "Same method, compare the sum against the target instead. Break early only when you know the rest are too large."
    },
    {
     "q": "How does 4Sum extend this?",
     "a": "Add one more outer loop, giving O(n^3), with the same skip-duplicates rules."
    }
   ],
   "flashcards": [
    {
     "front": "3Sum: what is the first step?",
     "back": "Sort the list."
    },
    {
     "front": "3Sum: how do you avoid duplicate triples?",
     "back": "Skip a first value equal to the previous one, and skip repeated second values after a hit."
    },
    {
     "front": "3Sum: time and space?",
     "back": "O(n^2) time, O(1) extra space besides the sort and output."
    }
   ],
   "related": [
    "two-sum-ii",
    "two-sum",
    "container-with-most-water"
   ],
   "video": "jzZsG8n2R9A",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "threeSum",
     "params": [
      "nums: List[int]"
     ],
     "returns": "List[List[int]]",
     "examples": [
      [
       "[-1,0,1,2,-1,-4]"
      ],
      [
       "[0,1,1]"
      ],
      [
       "[0,0,0]"
      ]
     ],
     "order": "any-nested"
    },
    "starter": "class Solution:\n    def threeSum(self, nums: List[int]) -> List[List[int]]:\n        \n",
    "shim": "if 'three_sum' not in globals():\n    def three_sum(*args, **kwargs):\n        return Solution().threeSum(*args, **kwargs)\n",
    "reference": "_reference_three_sum = three_sum\nclass Solution:\n    def threeSum(self, *args, **kwargs):\n        return _reference_three_sum(*args, **kwargs)\n",
    "solution": "def three_sum(nums: list[int]) -> list[list[int]]:\n    nums = sorted(nums)\n    out = []\n    for i, first in enumerate(nums):\n        if first > 0:\n            break                       # the rest are positive, no zero sum possible\n        if i > 0 and first == nums[i - 1]:\n            continue                    # same first value as before\n        left, right = i + 1, len(nums) - 1\n        while left < right:\n            total = first + nums[left] + nums[right]\n            if total < 0:\n                left += 1\n            elif total > 0:\n                right -= 1\n            else:\n                out.append([first, nums[left], nums[right]])\n                left += 1\n                while left < right and nums[left] == nums[left - 1]:\n                    left += 1           # skip repeated second values\n    return out\n\n\nclass Solution:\n    def threeSum(self, nums: List[int]) -> List[List[int]]:\n        return three_sum(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number[][]}\n */\nvar threeSum = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "container-with-most-water",
   "number": 11,
   "title": "Container With Most Water",
   "difficulty": "Medium",
   "pattern": "two-pointers",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/container-with-most-water/",
   "summary": "Given a list of bar heights, pick two bars to hold water between them. Return the largest amount of water, which is the gap between the bars times the shorter bar's height.",
   "cues": [
    "choose two lines, maximise area",
    "area depends on the shorter side and the distance",
    "an O(n^2) answer is too slow"
   ],
   "idea": "Start with the widest container, the two ends. The shorter bar limits the height, so moving the taller one inward can only make things worse. Move the shorter pointer inward and hope for a taller bar.",
   "approaches": [
    {
     "name": "Try every pair",
     "idea": "Two loops compute the area for each pair and keep the maximum.",
     "time": "O(n^2)",
     "space": "O(1)"
    },
    {
     "name": "Two pointers from the ends",
     "idea": "Compute the area, then move the pointer at the shorter bar. Width shrinks every step, so the only hope for a bigger area is a taller shorter-side.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def max_area(height: list[int]) -> int:\n    # Return the most water any two bars can hold.\n    pass\n",
   "solution": "def max_area(height: list[int]) -> int:\n    left, right = 0, len(height) - 1\n    best = 0\n    while left < right:\n        h = min(height[left], height[right])\n        best = max(best, h * (right - left))\n        if height[left] < height[right]:\n            left += 1       # the shorter bar can't do better with a smaller width\n        else:\n            right -= 1\n    return best\n",
   "tests": "\nCASES = [\n    (\"Mixed heights\", lambda: expect(max_area([3, 9, 4, 1, 7, 2, 8]), 40, \"max_area([3, 9, 4, 1, 7, 2, 8])\")),\n    (\"Two equal bars\", lambda: expect(max_area([1, 1]), 1, \"max_area([1, 1])\")),\n    (\"Tall ends\", lambda: expect(max_area([4, 0, 0, 0, 4]), 16, \"max_area([4, 0, 0, 0, 4])\")),\n    (\"Increasing\", lambda: expect(max_area([1, 2, 3, 4, 5, 6]), 9, \"max_area([1, 2, 3, 4, 5, 6])\")),\n    (\"All zero\", lambda: expect(max_area([0, 0, 0]), 0, \"max_area([0, 0, 0])\")),\n    (\"Big bars close together\", lambda: expect(max_area([1, 1, 1, 50, 50, 1, 1, 1]), 50, \"max_area([1, 1, 1, 50, 50, 1, 1, 1])\")),\n    (\"Large input\", lambda: expect(max_area(list(range(1, 50_001))), 625_000_000, \"max_area(1..50000)\")),\n]\n",
   "traps": [
    "Using the taller bar as the height. Water spills over the shorter one.",
    "Moving the taller pointer. The area can't improve because the shorter bar still limits it and the width shrank.",
    "Confusing this with Trapping Rain Water. Here the bars between the two walls are ignored."
   ],
   "followups": [
    {
     "q": "Why is it safe to discard the shorter bar?",
     "a": "Any container using it with a closer partner has less width and the same or lower height, so it can't beat what you already measured."
    },
    {
     "q": "How is this different from Trapping Rain Water?",
     "a": "Here you pick just two walls and ignore the bars between. There, every bar between walls shapes how much water sits above it."
    },
    {
     "q": "What if the bars have thickness?",
     "a": "Subtract thickness from the width term. The two-pointer argument still holds because width still only shrinks."
    }
   ],
   "flashcards": [
    {
     "front": "Container With Most Water: area formula?",
     "back": "min(left height, right height) times the distance between them."
    },
    {
     "front": "Container With Most Water: which pointer moves?",
     "back": "The one at the shorter bar."
    },
    {
     "front": "Container With Most Water: time and space?",
     "back": "O(n) time, O(1) space."
    }
   ],
   "related": [
    "trapping-rain-water",
    "two-sum-ii",
    "3sum"
   ],
   "video": "UuiTKBwPgAo",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "maxArea",
     "params": [
      "height: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[1,8,6,2,5,4,8,3,7]"
      ],
      [
       "[1,1]"
      ]
     ]
    },
    "starter": "class Solution:\n    def maxArea(self, height: List[int]) -> int:\n        \n",
    "shim": "if 'max_area' not in globals():\n    def max_area(*args, **kwargs):\n        return Solution().maxArea(*args, **kwargs)\n",
    "reference": "_reference_max_area = max_area\nclass Solution:\n    def maxArea(self, *args, **kwargs):\n        return _reference_max_area(*args, **kwargs)\n",
    "solution": "def max_area(height: list[int]) -> int:\n    left, right = 0, len(height) - 1\n    best = 0\n    while left < right:\n        h = min(height[left], height[right])\n        best = max(best, h * (right - left))\n        if height[left] < height[right]:\n            left += 1       # the shorter bar can't do better with a smaller width\n        else:\n            right -= 1\n    return best\n\n\nclass Solution:\n    def maxArea(self, height: List[int]) -> int:\n        return max_area(height)\n",
    "js": "/**\n * @param {number[]} height\n * @return {number}\n */\nvar maxArea = function(height) {\n    \n};\n",
    "java": "class Solution {\n    public int maxArea(int[] height) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "trapping-rain-water",
   "number": 42,
   "title": "Trapping Rain Water",
   "difficulty": "Hard",
   "pattern": "two-pointers",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/trapping-rain-water/",
   "summary": "Given the heights of bars side by side, return how many units of water stay trapped on top of them after rain.",
   "cues": [
    "water held between taller bars",
    "each position depends on the tallest bar on its left and on its right",
    "a single pass with O(1) space is the goal"
   ],
   "idea": "Water above a bar equals min(tallest on left, tallest on right) minus its own height, never below zero. With two pointers you track the left max and right max, and always settle the side with the smaller max, because that side's limit is already known.",
   "approaches": [
    {
     "name": "Prefix and suffix maximums",
     "idea": "Build an array of the tallest bar to the left of each index and one for the right. Sum min(left, right) - height.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Two pointers",
     "idea": "Move inward from both ends. Whichever side has the lower max is limited by itself, so its water is known right now.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def trap(height: list[int]) -> int:\n    # Return the total units of water trapped.\n    pass\n",
   "solution": "def trap(height: list[int]) -> int:\n    left, right = 0, len(height) - 1\n    left_max = right_max = 0\n    water = 0\n    while left < right:\n        if height[left] < height[right]:\n            left_max = max(left_max, height[left])\n            water += left_max - height[left]   # right side is at least as tall\n            left += 1\n        else:\n            right_max = max(right_max, height[right])\n            water += right_max - height[right]\n            right -= 1\n    return water\n",
   "tests": "\nCASES = [\n    (\"Several pools\", lambda: expect(trap([0, 2, 0, 1, 0, 3, 0, 1]), 6, \"trap([0, 2, 0, 1, 0, 3, 0, 1])\")),\n    (\"One deep pool\", lambda: expect(trap([5, 1, 2, 1, 5]), 11, \"trap([5, 1, 2, 1, 5])\")),\n    (\"Empty\", lambda: expect(trap([]), 0, \"trap([])\")),\n    (\"Too few bars\", lambda: expect(trap([4, 7]), 0, \"trap([4, 7])\")),\n    (\"Rising only\", lambda: expect(trap([1, 2, 3, 4]), 0, \"trap([1, 2, 3, 4])\")),\n    (\"Falling only\", lambda: expect(trap([4, 3, 2, 1]), 0, \"trap([4, 3, 2, 1])\")),\n    (\"Single dip\", lambda: expect(trap([3, 0, 3]), 3, \"trap([3, 0, 3])\")),\n    (\"Large flat pool\", lambda: expect(trap([1000] + [0] * 100_000 + [1000]), 100_000_000, \"trap([1000] + [0] * 100000 + [1000])\")),\n    (\"Large valley with sloped sides\", lambda: expect(trap(list(range(2000, 0, -1)) + list(range(1, 2001))), 3_998_000, \"trap(2000 down to 1 then 1 up to 2000)\")),\n]\n",
   "traps": [
    "Adding negative water when a bar is taller than its limit. Water above a bar is never below zero.",
    "Using only the tallest bar overall instead of the tallest on each side of the position.",
    "Moving the wrong pointer. Always move the side whose current bar is lower, because its max is the true limit."
   ],
   "followups": [
    {
     "q": "Can you solve it with a stack?",
     "a": "Yes. Keep a stack of decreasing bars. When a taller bar arrives, pop and add the water bounded by the new bar and the one beneath. O(n) time and space."
    },
    {
     "q": "Why does the two-pointer version work?",
     "a": "If the left bar is shorter than the right, the water at left is set by left_max, since something at least as tall exists on the right. So you can finish that position."
    },
    {
     "q": "How would you do this in two dimensions?",
     "a": "Use a min-heap on the boundary and flood inward, always expanding from the lowest wall. That is Trapping Rain Water II."
    }
   ],
   "flashcards": [
    {
     "front": "Trapping Rain Water: water above bar i?",
     "back": "min(max left of i, max right of i) minus height[i], at least 0."
    },
    {
     "front": "Trapping Rain Water: which side do you advance?",
     "back": "The one whose current bar is lower."
    },
    {
     "front": "Trapping Rain Water: space of the best solution?",
     "back": "O(1) with two pointers."
    }
   ],
   "related": [
    "container-with-most-water",
    "product-of-array-except-self",
    "two-sum-ii"
   ],
   "video": "ZI2z5pq0TqA",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "trap",
     "params": [
      "height: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[0,1,0,2,1,0,1,3,2,1,2,1]"
      ],
      [
       "[4,2,0,3,2,5]"
      ]
     ]
    },
    "starter": "class Solution:\n    def trap(self, height: List[int]) -> int:\n        \n",
    "shim": "if 'trap' not in globals():\n    def trap(*args, **kwargs):\n        return Solution().trap(*args, **kwargs)\n",
    "reference": "_reference_trap = trap\nclass Solution:\n    def trap(self, *args, **kwargs):\n        return _reference_trap(*args, **kwargs)\n",
    "solution": "def trap(height: list[int]) -> int:\n    left, right = 0, len(height) - 1\n    left_max = right_max = 0\n    water = 0\n    while left < right:\n        if height[left] < height[right]:\n            left_max = max(left_max, height[left])\n            water += left_max - height[left]   # right side is at least as tall\n            left += 1\n        else:\n            right_max = max(right_max, height[right])\n            water += right_max - height[right]\n            right -= 1\n    return water\n\n\nclass Solution:\n    def trap(self, height: List[int]) -> int:\n        return trap(height)\n",
    "js": "/**\n * @param {number[]} height\n * @return {number}\n */\nvar trap = function(height) {\n    \n};\n",
    "java": "class Solution {\n    public int trap(int[] height) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "best-time-to-buy-and-sell-stock",
   "number": 121,
   "title": "Best Time to Buy and Sell Stock",
   "difficulty": "Easy",
   "pattern": "sliding-window",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
   "summary": "Given a list of daily prices, buy on one day and sell on a later day to make the most profit. Return that profit, or 0 if no profit is possible.",
   "cues": [
    "buy once, sell once, sell after buying",
    "maximise the difference between a later and an earlier value",
    "return 0 if prices only fall"
   ],
   "idea": "Walk through the days while remembering the lowest price so far. At each day, the best you could do by selling today is today's price minus that lowest price. Keep the largest of those.",
   "approaches": [
    {
     "name": "Try every buy and sell pair",
     "idea": "Two loops: for each buy day, check every later sell day.",
     "time": "O(n^2)",
     "space": "O(1)"
    },
    {
     "name": "One pass tracking the minimum",
     "idea": "Update the lowest price seen and the best profit as you go.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def max_profit(prices: list[int]) -> int:\n    # Return the best profit from one buy then one later sell, or 0.\n    pass\n",
   "solution": "def max_profit(prices: list[int]) -> int:\n    lowest = float(\"inf\")\n    best = 0\n    for price in prices:\n        lowest = min(lowest, price)\n        best = max(best, price - lowest)\n    return best\n",
   "tests": "\nCASES = [\n    (\"Buy low early, sell high later\", lambda: expect(max_profit([7, 2, 9, 4, 6, 1, 3]), 7, \"max_profit([7, 2, 9, 4, 6, 1, 3])\")),\n    (\"Only falling prices\", lambda: expect(max_profit([9, 7, 5, 3]), 0, \"max_profit([9, 7, 5, 3])\")),\n    (\"One price\", lambda: expect(max_profit([5]), 0, \"max_profit([5])\")),\n    (\"Empty\", lambda: expect(max_profit([]), 0, \"max_profit([])\")),\n    (\"Flat prices\", lambda: expect(max_profit([3, 3, 3]), 0, \"max_profit([3, 3, 3])\")),\n    (\"Highest price comes before the lowest\", lambda: expect(max_profit([10, 1, 4, 3]), 3, \"max_profit([10, 1, 4, 3])\")),\n    (\"Large input\", lambda: expect(max_profit(list(range(100_000, 0, -1)) + [500_000]), 499_999, \"max_profit(falling then one big jump)\")),\n]\n",
   "traps": [
    "Taking max(prices) minus min(prices). The sell day must come after the buy day.",
    "Returning a negative number when prices only fall. The answer is 0.",
    "Resetting the minimum in the wrong place so the buy day ends up after the sell day."
   ],
   "followups": [
    {
     "q": "What if you can buy and sell many times?",
     "a": "Add up every positive day-to-day rise. O(n) time. That is Best Time to Buy and Sell Stock II."
    },
    {
     "q": "What if you can make at most two trades?",
     "a": "Track four values as you walk: after first buy, first sell, second buy, second sell. Still O(n)."
    },
    {
     "q": "How is this a sliding window?",
     "a": "The left edge is the lowest price so far and the right edge is today. The window resets when a new low appears."
    }
   ],
   "flashcards": [
    {
     "front": "Best Time to Buy and Sell Stock: what two values do you track?",
     "back": "The lowest price so far and the best profit so far."
    },
    {
     "front": "Best Time to Buy and Sell Stock: answer if prices only fall?",
     "back": "0."
    },
    {
     "front": "Best Time to Buy and Sell Stock: time and space?",
     "back": "O(n) time, O(1) space."
    }
   ],
   "related": [
    "longest-substring-without-repeating-characters",
    "container-with-most-water",
    "trapping-rain-water"
   ],
   "video": "1pkOgXD63yU",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "maxProfit",
     "params": [
      "prices: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[7,1,5,3,6,4]"
      ],
      [
       "[7,6,4,3,1]"
      ]
     ]
    },
    "starter": "class Solution:\n    def maxProfit(self, prices: List[int]) -> int:\n        \n",
    "shim": "if 'max_profit' not in globals():\n    def max_profit(*args, **kwargs):\n        return Solution().maxProfit(*args, **kwargs)\n",
    "reference": "_reference_max_profit = max_profit\nclass Solution:\n    def maxProfit(self, *args, **kwargs):\n        return _reference_max_profit(*args, **kwargs)\n",
    "solution": "def max_profit(prices: list[int]) -> int:\n    lowest = float(\"inf\")\n    best = 0\n    for price in prices:\n        lowest = min(lowest, price)\n        best = max(best, price - lowest)\n    return best\n\n\nclass Solution:\n    def maxProfit(self, prices: List[int]) -> int:\n        return max_profit(prices)\n",
    "js": "/**\n * @param {number[]} prices\n * @return {number}\n */\nvar maxProfit = function(prices) {\n    \n};\n",
    "java": "class Solution {\n    public int maxProfit(int[] prices) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "longest-substring-without-repeating-characters",
   "number": 3,
   "title": "Longest Substring Without Repeating Characters",
   "difficulty": "Medium",
   "pattern": "sliding-window",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
   "summary": "Given a string, return the length of the longest stretch of consecutive characters in which no character repeats.",
   "cues": [
    "longest substring with a property",
    "no repeated characters",
    "a contiguous stretch, not a subsequence"
   ],
   "idea": "Grow a window on the right one character at a time. If the new character is already inside the window, jump the left edge past its previous position. Record the window length each step.",
   "approaches": [
    {
     "name": "Check every substring",
     "idea": "For each start, extend until a repeat appears, tracking the longest.",
     "time": "O(n^2)",
     "space": "O(k) for k distinct characters"
    },
    {
     "name": "Sliding window with last-seen positions",
     "idea": "Store each character's last index. On a repeat inside the window, move left to one past that index.",
     "time": "O(n)",
     "space": "O(k) for k distinct characters"
    }
   ],
   "starter": "def length_of_longest_substring(s: str) -> int:\n    # Return the length of the longest substring with no repeated character.\n    pass\n",
   "solution": "def length_of_longest_substring(s: str) -> int:\n    last = {}   # character -> index where we last saw it\n    left = 0\n    best = 0\n    for right, ch in enumerate(s):\n        if ch in last and last[ch] >= left:\n            left = last[ch] + 1       # drop everything up to the earlier copy\n        last[ch] = right\n        best = max(best, right - left + 1)\n    return best\n",
   "tests": "\nCASES = [\n    (\"Repeat inside a window\", lambda: expect(length_of_longest_substring(\"dvdf\"), 3, 'length_of_longest_substring(\"dvdf\")')),\n    (\"Old repeat must not move left back\", lambda: expect(length_of_longest_substring(\"abba\"), 2, 'length_of_longest_substring(\"abba\")')),\n    (\"Empty string\", lambda: expect(length_of_longest_substring(\"\"), 0, 'length_of_longest_substring(\"\")')),\n    (\"All the same\", lambda: expect(length_of_longest_substring(\"aaaa\"), 1, 'length_of_longest_substring(\"aaaa\")')),\n    (\"All different\", lambda: expect(length_of_longest_substring(\"abcdef\"), 6, 'length_of_longest_substring(\"abcdef\")')),\n    (\"A space counts\", lambda: expect(length_of_longest_substring(\" \"), 1, 'length_of_longest_substring(\" \")')),\n    (\"Large input\", lambda: expect(length_of_longest_substring(\"abcdefghij\" * 30_000), 10, \"length_of_longest_substring('abcdefghij' * 30000)\")),\n    (\"Large, all different characters in a long run\", lambda: expect(length_of_longest_substring(\"\".join(chr(65 + i) for i in range(2000)) * 50), 2000, \"2000 distinct characters repeated\")),\n]\n",
   "traps": [
    "Moving left backward. In 'abba', the first 'a' is already outside the window when the last 'a' arrives. Take the max or check last[ch] >= left.",
    "Clearing the whole window on a repeat instead of only moving left past the old copy.",
    "Confusing substring (contiguous) with subsequence (any order of kept characters)."
   ],
   "followups": [
    {
     "q": "What if you may use at most k distinct characters?",
     "a": "Same window, but count characters inside it and shrink from the left whenever distinct characters exceed k."
    },
    {
     "q": "What changes if the string is Unicode?",
     "a": "The dictionary approach already handles any character. Be ready to say whether you mean code points or user-visible characters."
    },
    {
     "q": "Can you use a set instead of a dictionary?",
     "a": "Yes: on a repeat, remove characters from the left one by one until the duplicate is gone. Still O(n) overall, a little slower in practice."
    }
   ],
   "flashcards": [
    {
     "front": "Longest Substring Without Repeating: what do you store?",
     "back": "Each character's last index."
    },
    {
     "front": "Longest Substring Without Repeating: new left edge on a repeat?",
     "back": "One past the earlier copy, only if that copy is inside the window."
    },
    {
     "front": "Cue: 'longest substring' where the window must stay valid",
     "back": "Sliding window: expand right, shrink left when invalid."
    }
   ],
   "related": [
    "longest-repeating-character-replacement",
    "minimum-window-substring",
    "permutation-in-string"
   ],
   "video": "wiGpQwVHdE0",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "lengthOfLongestSubstring",
     "params": [
      "s: str"
     ],
     "returns": "int",
     "examples": [
      [
       "\"abcabcbb\""
      ],
      [
       "\"bbbbb\""
      ],
      [
       "\"pwwkew\""
      ]
     ]
    },
    "starter": "class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        \n",
    "shim": "if 'length_of_longest_substring' not in globals():\n    def length_of_longest_substring(*args, **kwargs):\n        return Solution().lengthOfLongestSubstring(*args, **kwargs)\n",
    "reference": "_reference_length_of_longest_substring = length_of_longest_substring\nclass Solution:\n    def lengthOfLongestSubstring(self, *args, **kwargs):\n        return _reference_length_of_longest_substring(*args, **kwargs)\n",
    "solution": "def length_of_longest_substring(s: str) -> int:\n    last = {}   # character -> index where we last saw it\n    left = 0\n    best = 0\n    for right, ch in enumerate(s):\n        if ch in last and last[ch] >= left:\n            left = last[ch] + 1       # drop everything up to the earlier copy\n        last[ch] = right\n        best = max(best, right - left + 1)\n    return best\n\n\nclass Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        return length_of_longest_substring(s)\n",
    "js": "/**\n * @param {string} s\n * @return {number}\n */\nvar lengthOfLongestSubstring = function(s) {\n    \n};\n",
    "java": "class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "longest-repeating-character-replacement",
   "number": 424,
   "title": "Longest Repeating Character Replacement",
   "difficulty": "Medium",
   "pattern": "sliding-window",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/longest-repeating-character-replacement/",
   "summary": "Given an uppercase string and a number k, you may change up to k characters to any letter. Return the length of the longest stretch that can become all one letter.",
   "cues": [
    "at most k changes allowed",
    "longest stretch of one repeated character",
    "a window is valid if (length - most common letter) <= k"
   ],
   "idea": "A window can be made all one letter if the number of other letters is at most k. That means window length minus the count of its most common letter must be at most k. Slide the window and shrink from the left when this breaks.",
   "approaches": [
    {
     "name": "Check every window",
     "idea": "For each start and end, count letters and test the rule.",
     "time": "O(n^2 * 26) or worse",
     "space": "O(1)"
    },
    {
     "name": "Sliding window with a letter count",
     "idea": "Keep counts for the window and the highest count seen. Move left only when length - max_count > k.",
     "time": "O(n)",
     "space": "O(1) for 26 letters"
    }
   ],
   "starter": "def character_replacement(s: str, k: int) -> int:\n    # Return the longest window that can be made one repeated letter with at most k changes.\n    pass\n",
   "solution": "def character_replacement(s: str, k: int) -> int:\n    counts = {}\n    left = 0\n    most = 0   # highest count of one letter seen in any window so far\n    best = 0\n    for right, ch in enumerate(s):\n        counts[ch] = counts.get(ch, 0) + 1\n        most = max(most, counts[ch])\n        while (right - left + 1) - most > k:\n            counts[s[left]] -= 1\n            left += 1\n        best = max(best, right - left + 1)\n    return best\n",
   "tests": "\nCASES = [\n    (\"Two changes make a run of D\", lambda: expect(character_replacement(\"ABCDDDE\", 2), 5, 'character_replacement(\"ABCDDDE\", 2)')),\n    (\"No changes, already equal\", lambda: expect(character_replacement(\"AAAA\", 0), 4, 'character_replacement(\"AAAA\", 0)')),\n    (\"No changes, all different\", lambda: expect(character_replacement(\"ABCD\", 0), 1, 'character_replacement(\"ABCD\", 0)')),\n    (\"Enough changes for the whole string\", lambda: expect(character_replacement(\"ABCD\", 3), 4, 'character_replacement(\"ABCD\", 3)')),\n    (\"Alternating letters\", lambda: expect(character_replacement(\"ABAB\", 2), 4, 'character_replacement(\"ABAB\", 2)')),\n    (\"Empty string\", lambda: expect(character_replacement(\"\", 5), 0, 'character_replacement(\"\", 5)')),\n    (\"Large input\", lambda: expect(character_replacement(\"A\" * 50_000 + \"B\" * 50_000, 10), 50_010, \"A * 50000 + B * 50000, k=10\")),\n    (\"Large alternating\", lambda: expect(character_replacement(\"AB\" * 50_000, 1), 3, \"AB * 50000, k=1\")),\n]\n",
   "traps": [
    "Recomputing the max count over the window every step. You only need the highest count ever seen, because a smaller one can't produce a longer answer.",
    "Using if instead of while when shrinking, or the other way around, without understanding why the window length only needs to grow.",
    "Letting k be the answer limit instead of the number of other letters in the window."
   ],
   "followups": [
    {
     "q": "Why can the max count go stale and still be right?",
     "a": "The window never shrinks below its best size, and only a higher max count can make it grow. A stale larger value can't create a false longer answer."
    },
    {
     "q": "What if the string has lowercase and uppercase?",
     "a": "Use a dictionary for counts instead of 26 slots. The logic is the same."
    },
    {
     "q": "How would you return the replaced string?",
     "a": "Remember the best window's start and its most common letter, then rebuild the string with that window set to that letter."
    }
   ],
   "flashcards": [
    {
     "front": "Character Replacement: validity rule for a window?",
     "back": "window length minus its most common letter count is at most k."
    },
    {
     "front": "Character Replacement: when do you move left?",
     "back": "When the window needs more than k changes."
    },
    {
     "front": "Character Replacement: time and space?",
     "back": "O(n) time, O(1) space for 26 letters."
    }
   ],
   "related": [
    "longest-substring-without-repeating-characters",
    "permutation-in-string",
    "minimum-window-substring"
   ],
   "video": "gqXU1UyA8pk",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "characterReplacement",
     "params": [
      "s: str",
      "k: int"
     ],
     "returns": "int",
     "examples": [
      [
       "\"ABAB\"",
       "2"
      ],
      [
       "\"AABABBA\"",
       "1"
      ]
     ]
    },
    "starter": "class Solution:\n    def characterReplacement(self, s: str, k: int) -> int:\n        \n",
    "shim": "if 'character_replacement' not in globals():\n    def character_replacement(*args, **kwargs):\n        return Solution().characterReplacement(*args, **kwargs)\n",
    "reference": "_reference_character_replacement = character_replacement\nclass Solution:\n    def characterReplacement(self, *args, **kwargs):\n        return _reference_character_replacement(*args, **kwargs)\n",
    "solution": "def character_replacement(s: str, k: int) -> int:\n    counts = {}\n    left = 0\n    most = 0   # highest count of one letter seen in any window so far\n    best = 0\n    for right, ch in enumerate(s):\n        counts[ch] = counts.get(ch, 0) + 1\n        most = max(most, counts[ch])\n        while (right - left + 1) - most > k:\n            counts[s[left]] -= 1\n            left += 1\n        best = max(best, right - left + 1)\n    return best\n\n\nclass Solution:\n    def characterReplacement(self, s: str, k: int) -> int:\n        return character_replacement(s, k)\n",
    "js": "/**\n * @param {string} s\n * @param {number} k\n * @return {number}\n */\nvar characterReplacement = function(s, k) {\n    \n};\n",
    "java": "class Solution {\n    public int characterReplacement(String s, int k) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "permutation-in-string",
   "number": 567,
   "title": "Permutation in String",
   "difficulty": "Medium",
   "pattern": "sliding-window",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/permutation-in-string/",
   "summary": "Given two strings, say whether the second contains some rearrangement of the first as a contiguous piece.",
   "cues": [
    "some rearrangement of s1 appears inside s2",
    "fixed window of length len(s1)",
    "compare letter counts, not order"
   ],
   "idea": "A permutation of s1 has the same length and the same letter counts. Slide a window of length len(s1) across s2, keep its letter counts up to date, and compare with the counts of s1 each step.",
   "approaches": [
    {
     "name": "Sort every window",
     "idea": "For each window of the right length, sort it and compare with sorted s1.",
     "time": "O(n * m log m)",
     "space": "O(m)"
    },
    {
     "name": "Fixed window with counts",
     "idea": "Add the new character and remove the old one at each step, comparing count tables. Counting matches avoids full comparison.",
     "time": "O(n)",
     "space": "O(1) for a fixed alphabet"
    }
   ],
   "starter": "def check_inclusion(s1: str, s2: str) -> bool:\n    # Return True if s2 has a contiguous piece that is a rearrangement of s1.\n    pass\n",
   "solution": "def check_inclusion(s1: str, s2: str) -> bool:\n    m = len(s1)\n    if m > len(s2):\n        return False\n    need = {}\n    for ch in s1:\n        need[ch] = need.get(ch, 0) + 1\n    window = {}\n    for i, ch in enumerate(s2):\n        window[ch] = window.get(ch, 0) + 1\n        if i >= m:                       # drop the character that left the window\n            old = s2[i - m]\n            window[old] -= 1\n            if window[old] == 0:\n                del window[old]\n        if window == need:\n            return True\n    return False\n",
   "tests": "\nCASES = [\n    (\"Permutation present\", lambda: expect(check_inclusion(\"abc\", \"xxcbaxx\"), True, 'check_inclusion(\"abc\", \"xxcbaxx\")')),\n    (\"Letters present but never together\", lambda: expect(check_inclusion(\"abc\", \"xxcbxax\"), False, 'check_inclusion(\"abc\", \"xxcbxax\")')),\n    (\"s1 longer than s2\", lambda: expect(check_inclusion(\"abcd\", \"abc\"), False, 'check_inclusion(\"abcd\", \"abc\")')),\n    (\"Both one character\", lambda: expect(check_inclusion(\"a\", \"a\"), True, 'check_inclusion(\"a\", \"a\")')),\n    (\"Repeated letters need right counts\", lambda: expect(check_inclusion(\"aab\", \"abxab\"), False, 'check_inclusion(\"aab\", \"abxab\")')),\n    (\"Repeated letters, match\", lambda: expect(check_inclusion(\"aab\", \"abaab\"), True, 'check_inclusion(\"aab\", \"abaab\")')),\n    (\"Whole string is the permutation\", lambda: expect(check_inclusion(\"abc\", \"cab\"), True, 'check_inclusion(\"abc\", \"cab\")')),\n    (\"Large, no match\", lambda: expect(check_inclusion(\"a\" * 2000, \"ab\" * 50_000), False, \"check_inclusion('a' * 2000, 'ab' * 50000)\")),\n    (\"Large, match at the end\", lambda: expect(check_inclusion(\"ab\" * 1000, \"c\" * 100_000 + \"ba\" * 1000), True, \"match at the very end of a large string\")),\n]\n",
   "traps": [
    "Looking for s1 as a substring. A permutation means any order of the same letters.",
    "Sorting each window, which is O(n * m log m) and times out on long strings.",
    "Forgetting to remove the character that slid out, or leaving zero counts in a dictionary and then comparing tables that differ only by zeros."
   ],
   "followups": [
    {
     "q": "Can the comparison be made O(1) per step?",
     "a": "Yes. Track how many letters currently have the right count. When that number equals the number of distinct letters in s1, you have a match."
    },
    {
     "q": "How do you return all start positions?",
     "a": "Same window, but append the start index each time the counts match. That is Find All Anagrams in a String."
    },
    {
     "q": "What if s1 may include any Unicode character?",
     "a": "Use dictionaries instead of 26-slot arrays. The window logic doesn't change."
    }
   ],
   "flashcards": [
    {
     "front": "Permutation in String: window size?",
     "back": "Always len(s1), a fixed-size window."
    },
    {
     "front": "Permutation in String: what makes two windows match?",
     "back": "Identical letter counts."
    },
    {
     "front": "Permutation in String: how to update the window?",
     "back": "Add the new right character and remove the old left one."
    }
   ],
   "related": [
    "valid-anagram",
    "minimum-window-substring",
    "longest-repeating-character-replacement"
   ],
   "video": "UbyhOgBN834",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "checkInclusion",
     "params": [
      "s1: str",
      "s2: str"
     ],
     "returns": "bool",
     "examples": [
      [
       "\"ab\"",
       "\"eidbaooo\""
      ],
      [
       "\"ab\"",
       "\"eidboaoo\""
      ]
     ]
    },
    "starter": "class Solution:\n    def checkInclusion(self, s1: str, s2: str) -> bool:\n        \n",
    "shim": "if 'check_inclusion' not in globals():\n    def check_inclusion(*args, **kwargs):\n        return Solution().checkInclusion(*args, **kwargs)\n",
    "reference": "_reference_check_inclusion = check_inclusion\nclass Solution:\n    def checkInclusion(self, *args, **kwargs):\n        return _reference_check_inclusion(*args, **kwargs)\n",
    "solution": "def check_inclusion(s1: str, s2: str) -> bool:\n    m = len(s1)\n    if m > len(s2):\n        return False\n    need = {}\n    for ch in s1:\n        need[ch] = need.get(ch, 0) + 1\n    window = {}\n    for i, ch in enumerate(s2):\n        window[ch] = window.get(ch, 0) + 1\n        if i >= m:                       # drop the character that left the window\n            old = s2[i - m]\n            window[old] -= 1\n            if window[old] == 0:\n                del window[old]\n        if window == need:\n            return True\n    return False\n\n\nclass Solution:\n    def checkInclusion(self, s1: str, s2: str) -> bool:\n        return check_inclusion(s1, s2)\n",
    "js": "/**\n * @param {string} s1\n * @param {string} s2\n * @return {boolean}\n */\nvar checkInclusion = function(s1, s2) {\n    \n};\n",
    "java": "class Solution {\n    public boolean checkInclusion(String s1, String s2) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "minimum-window-substring",
   "number": 76,
   "title": "Minimum Window Substring",
   "difficulty": "Hard",
   "pattern": "sliding-window",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/minimum-window-substring/",
   "summary": "Given strings s and t, find the shortest piece of s that contains every character of t, counting repeats. Return it, or an empty string if none exists.",
   "cues": [
    "smallest window that contains all needed characters",
    "t may have repeated letters, and counts matter",
    "expand to become valid, shrink to become minimal"
   ],
   "idea": "Grow the right edge until the window has everything t needs. Then shrink the left edge as far as it can go while staying valid, recording the best window. Then move the left edge once more to break validity and continue growing.",
   "approaches": [
    {
     "name": "Check every substring",
     "idea": "For each substring of s, count its characters and see if it covers t.",
     "time": "O(n^2 * m) or worse",
     "space": "O(m)"
    },
    {
     "name": "Sliding window with a missing-count",
     "idea": "Track how many required characters are still missing. Expand right until it is zero, then shrink left while it stays zero.",
     "time": "O(n + m)",
     "space": "O(m)"
    }
   ],
   "starter": "def min_window(s: str, t: str) -> str:\n    # Return the shortest piece of s containing every character of t (with counts), or \"\".\n    pass\n",
   "solution": "def min_window(s: str, t: str) -> str:\n    if not t or len(t) > len(s):\n        return \"\"\n    need = {}\n    for ch in t:\n        need[ch] = need.get(ch, 0) + 1\n    missing = len(t)          # characters of t not yet covered, with repeats\n    best_start, best_len = 0, float(\"inf\")\n    left = 0\n    for right, ch in enumerate(s):\n        if need.get(ch, 0) > 0:\n            missing -= 1\n        need[ch] = need.get(ch, 0) - 1\n        while missing == 0:   # window is valid, try to shrink it\n            if right - left + 1 < best_len:\n                best_start, best_len = left, right - left + 1\n            need[s[left]] += 1\n            if need[s[left]] > 0:\n                missing += 1\n            left += 1\n    return \"\" if best_len == float(\"inf\") else s[best_start:best_start + best_len]\n",
   "tests": "\nCASES = [\n    (\"Window in the middle\", lambda: expect(min_window(\"xxabbcxx\", \"abc\"), \"abbc\", 'min_window(\"xxabbcxx\", \"abc\")')),\n    (\"No such window\", lambda: expect(min_window(\"aabbcc\", \"abd\"), \"\", 'min_window(\"aabbcc\", \"abd\")')),\n    (\"t longer than s\", lambda: expect(min_window(\"ab\", \"abc\"), \"\", 'min_window(\"ab\", \"abc\")')),\n    (\"Whole string\", lambda: expect(min_window(\"a\", \"a\"), \"a\", 'min_window(\"a\", \"a\")')),\n    (\"Repeated letters in t\", lambda: expect(min_window(\"abcaab\", \"aa\"), \"aa\", 'min_window(\"abcaab\", \"aa\")')),\n    (\"Counts matter\", lambda: expect(min_window(\"aabbcc\", \"abb\"), \"abb\", 'min_window(\"aabbcc\", \"abb\")')),\n    (\"Empty t\", lambda: expect(min_window(\"abc\", \"\"), \"\", 'min_window(\"abc\", \"\")')),\n    (\"Large input\", lambda: expect(min_window(\"a\" * 100_000 + \"bc\" + \"x\" * 100_000, \"abc\"), \"abc\", \"min_window('a' * 100000 + 'bc' + 'x' * 100000, 'abc')\")),\n    (\"Large, nothing works\", lambda: expect(min_window(\"ab\" * 100_000, \"abc\"), \"\", \"min_window('ab' * 100000, 'abc')\")),\n]\n",
   "traps": [
    "Ignoring counts. If t is 'aa', one 'a' in the window is not enough.",
    "Checking the whole count table every step. Track a single 'missing' number instead.",
    "Not recording the best window before shrinking. Record it while the window is valid.",
    "Returning a window length instead of the substring itself."
   ],
   "followups": [
    {
     "q": "How do you keep the check O(1) per step?",
     "a": "Keep a single count of how many characters of t are still missing. It goes down when a needed character enters and up when one leaves."
    },
    {
     "q": "What if you must return every shortest window?",
     "a": "Keep a list of windows of the best length. Reset the list when you find a shorter one."
    },
    {
     "q": "How does this differ from Permutation in String?",
     "a": "There the window has a fixed size and must match exactly. Here the window size changes and extra characters are allowed."
    }
   ],
   "flashcards": [
    {
     "front": "Minimum Window Substring: when do you shrink?",
     "back": "While the window still contains everything t needs."
    },
    {
     "front": "Minimum Window Substring: what is 'missing'?",
     "back": "How many required characters, with repeats, are still not covered."
    },
    {
     "front": "Minimum Window Substring: time?",
     "back": "O(n + m), since each edge moves right only."
    }
   ],
   "related": [
    "permutation-in-string",
    "longest-substring-without-repeating-characters",
    "sliding-window-maximum"
   ],
   "video": "jSto0O4AJbM",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "minWindow",
     "params": [
      "s: str",
      "t: str"
     ],
     "returns": "str",
     "examples": [
      [
       "\"ADOBECODEBANC\"",
       "\"ABC\""
      ],
      [
       "\"a\"",
       "\"a\""
      ],
      [
       "\"a\"",
       "\"aa\""
      ]
     ]
    },
    "starter": "class Solution:\n    def minWindow(self, s: str, t: str) -> str:\n        \n",
    "shim": "if 'min_window' not in globals():\n    def min_window(*args, **kwargs):\n        return Solution().minWindow(*args, **kwargs)\n",
    "reference": "_reference_min_window = min_window\nclass Solution:\n    def minWindow(self, *args, **kwargs):\n        return _reference_min_window(*args, **kwargs)\n",
    "solution": "def min_window(s: str, t: str) -> str:\n    if not t or len(t) > len(s):\n        return \"\"\n    need = {}\n    for ch in t:\n        need[ch] = need.get(ch, 0) + 1\n    missing = len(t)          # characters of t not yet covered, with repeats\n    best_start, best_len = 0, float(\"inf\")\n    left = 0\n    for right, ch in enumerate(s):\n        if need.get(ch, 0) > 0:\n            missing -= 1\n        need[ch] = need.get(ch, 0) - 1\n        while missing == 0:   # window is valid, try to shrink it\n            if right - left + 1 < best_len:\n                best_start, best_len = left, right - left + 1\n            need[s[left]] += 1\n            if need[s[left]] > 0:\n                missing += 1\n            left += 1\n    return \"\" if best_len == float(\"inf\") else s[best_start:best_start + best_len]\n\n\nclass Solution:\n    def minWindow(self, s: str, t: str) -> str:\n        return min_window(s, t)\n",
    "js": "/**\n * @param {string} s\n * @param {string} t\n * @return {string}\n */\nvar minWindow = function(s, t) {\n    \n};\n",
    "java": "class Solution {\n    public String minWindow(String s, String t) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "sliding-window-maximum",
   "number": 239,
   "title": "Sliding Window Maximum",
   "difficulty": "Hard",
   "pattern": "sliding-window",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/sliding-window-maximum/",
   "summary": "Given a list of numbers and a window size k, slide the window one step at a time from left to right and return the largest number inside the window at each step.",
   "cues": [
    "maximum of every window of size k",
    "windows overlap and move one step",
    "recomputing max per window is too slow"
   ],
   "idea": "Keep a deque of indices whose values are in decreasing order. The front is always the max of the current window. When a new number arrives, pop smaller numbers from the back, since they can never be the max again. Pop the front if it has left the window.",
   "approaches": [
    {
     "name": "Take max of each window",
     "idea": "For each start, call max over k elements.",
     "time": "O(n * k)",
     "space": "O(1) beyond the output"
    },
    {
     "name": "Monotonic deque",
     "idea": "Store indices with decreasing values. Remove from the back anything smaller than the new value, and from the front anything outside the window.",
     "time": "O(n)",
     "space": "O(k)"
    }
   ],
   "starter": "def max_sliding_window(nums: list[int], k: int) -> list[int]:\n    # Return the maximum of each window of size k, left to right.\n    pass\n",
   "solution": "from collections import deque\n\n\ndef max_sliding_window(nums: list[int], k: int) -> list[int]:\n    out = []\n    window = deque()   # indices, values decreasing from front to back\n    for i, n in enumerate(nums):\n        while window and nums[window[-1]] <= n:\n            window.pop()                 # smaller values can never be the max again\n        window.append(i)\n        if window[0] <= i - k:\n            window.popleft()             # front index slid out of the window\n        if i >= k - 1:\n            out.append(nums[window[0]])\n    return out\n",
   "tests": "\nCASES = [\n    (\"Mixed values\", lambda: expect(max_sliding_window([4, 2, 12, 3, 8, 1, 6], 3), [12, 12, 12, 8, 8], \"max_sliding_window([4, 2, 12, 3, 8, 1, 6], 3)\")),\n    (\"Window size one\", lambda: expect(max_sliding_window([5, 1, 4], 1), [5, 1, 4], \"max_sliding_window([5, 1, 4], 1)\")),\n    (\"Window covers everything\", lambda: expect(max_sliding_window([2, 9, 4], 3), [9], \"max_sliding_window([2, 9, 4], 3)\")),\n    (\"Negatives\", lambda: expect(max_sliding_window([-3, -1, -2], 2), [-1, -1], \"max_sliding_window([-3, -1, -2], 2)\")),\n    (\"Decreasing\", lambda: expect(max_sliding_window([9, 7, 5, 3, 1], 2), [9, 7, 5, 3], \"max_sliding_window([9, 7, 5, 3, 1], 2)\")),\n    (\"Equal values\", lambda: expect(max_sliding_window([4, 4, 4, 4], 2), [4, 4, 4], \"max_sliding_window([4, 4, 4, 4], 2)\")),\n    (\"Large input\", lambda: expect(max_sliding_window(list(range(100_000)), 1000), [i + 999 for i in range(99_001)], \"max_sliding_window(range(100000), 1000)\")),\n    (\"Large decreasing\", lambda: expect(max_sliding_window(list(range(100_000, 0, -1)), 5000), list(range(100_000, 4_999, -1)), \"max_sliding_window(100000 down to 1, 5000)\")),\n]\n",
   "traps": [
    "Calling max on every window. It is O(n * k) and times out for big k.",
    "Storing values in the deque instead of indices, so you can't tell when the front has left the window.",
    "Forgetting to remove the front when it slides out, or not waiting until the first full window to start recording."
   ],
   "followups": [
    {
     "q": "Why is the deque approach O(n)?",
     "a": "Each index is added once and removed at most once, from either the back or the front."
    },
    {
     "q": "Could you use a heap?",
     "a": "Yes: push (-value, index) and pop the top while its index is outside the window. That is O(n log n)."
    },
    {
     "q": "How would you get the minimum instead?",
     "a": "Flip the comparison so the deque stays increasing. Same code, opposite test."
    }
   ],
   "flashcards": [
    {
     "front": "Sliding Window Maximum: what does the deque hold?",
     "back": "Indices of values in decreasing order, so the front is the window max."
    },
    {
     "front": "Sliding Window Maximum: when do you pop from the back?",
     "back": "When the new value is at least as large as the back value."
    },
    {
     "front": "Sliding Window Maximum: when do you pop from the front?",
     "back": "When its index is no longer inside the window."
    }
   ],
   "related": [
    "minimum-window-substring",
    "top-k-frequent-elements",
    "best-time-to-buy-and-sell-stock"
   ],
   "video": "DfljaUwZsOk",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "maxSlidingWindow",
     "params": [
      "nums: List[int]",
      "k: int"
     ],
     "returns": "List[int]",
     "examples": [
      [
       "[1,3,-1,-3,5,3,6,7]",
       "3"
      ],
      [
       "[1]",
       "1"
      ]
     ]
    },
    "starter": "class Solution:\n    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:\n        \n",
    "shim": "if 'max_sliding_window' not in globals():\n    def max_sliding_window(*args, **kwargs):\n        return Solution().maxSlidingWindow(*args, **kwargs)\n",
    "reference": "_reference_max_sliding_window = max_sliding_window\nclass Solution:\n    def maxSlidingWindow(self, *args, **kwargs):\n        return _reference_max_sliding_window(*args, **kwargs)\n",
    "solution": "from collections import deque\n\n\ndef max_sliding_window(nums: list[int], k: int) -> list[int]:\n    out = []\n    window = deque()   # indices, values decreasing from front to back\n    for i, n in enumerate(nums):\n        while window and nums[window[-1]] <= n:\n            window.pop()                 # smaller values can never be the max again\n        window.append(i)\n        if window[0] <= i - k:\n            window.popleft()             # front index slid out of the window\n        if i >= k - 1:\n            out.append(nums[window[0]])\n    return out\n\n\nclass Solution:\n    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:\n        return max_sliding_window(nums, k)\n",
    "js": "/**\n * @param {number[]} nums\n * @param {number} k\n * @return {number[]}\n */\nvar maxSlidingWindow = function(nums, k) {\n    \n};\n",
    "java": "class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "valid-parentheses",
   "number": 20,
   "title": "Valid Parentheses",
   "difficulty": "Easy",
   "pattern": "stack",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/valid-parentheses/",
   "summary": "Given a string made only of the bracket characters ()[]{}, say whether every bracket is closed by the right kind, in the right order.",
   "cues": [
    "brackets must close in the correct order",
    "the most recent opener must close first",
    "nested pairs"
   ],
   "idea": "The last bracket you opened is the first one that must be closed. That is a stack: push each opener, and on a closer, pop and check that it matches. At the end the stack must be empty.",
   "approaches": [
    {
     "name": "Remove pairs repeatedly",
     "idea": "Keep deleting the substrings (), [] and {} until nothing changes; valid if the string ends up empty.",
     "time": "O(n^2)",
     "space": "O(n)"
    },
    {
     "name": "Stack",
     "idea": "Push openers. On a closer, the top of the stack must be its matching opener. Empty stack at the end means valid.",
     "time": "O(n)",
     "space": "O(n)"
    }
   ],
   "starter": "def is_valid(s: str) -> bool:\n    # Return True if every bracket closes correctly and in order.\n    pass\n",
   "solution": "def is_valid(s: str) -> bool:\n    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    stack = []\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:\n            stack.append(ch)\n    return not stack  # leftover openers mean unclosed brackets\n",
   "tests": "\nCASES = [\n    (\"Simple pair\", lambda: expect(is_valid(\"()\"), True, 'is_valid(\"()\")')),\n    (\"Three kinds side by side\", lambda: expect(is_valid(\"()[]{}\"), True, 'is_valid(\"()[]{}\")')),\n    (\"Wrong closer\", lambda: expect(is_valid(\"(]\"), False, 'is_valid(\"(]\")')),\n    (\"Bad order\", lambda: expect(is_valid(\"([)]\"), False, 'is_valid(\"([)]\")')),\n    (\"Nested\", lambda: expect(is_valid(\"{[()]}\"), True, 'is_valid(\"{[()]}\")')),\n    (\"Only a closer\", lambda: expect(is_valid(\")\"), False, 'is_valid(\")\")')),\n    (\"Unclosed opener\", lambda: expect(is_valid(\"((\"), False, 'is_valid(\"((\")')),\n    (\"Empty string\", lambda: expect(is_valid(\"\"), True, 'is_valid(\"\")')),\n    (\"Large nested input\", lambda: expect(is_valid(\"(\" * 100_000 + \")\" * 100_000), True, \"100,000 nested pairs\")),\n    (\"Large input, one mistake at the end\", lambda: expect(is_valid(\"(\" * 100_000 + \")\" * 99_999 + \"]\"), False, \"100,000 openers, wrong last closer\")),\n]\n",
   "traps": [
    "Popping from an empty stack when the string starts with a closer. Check that the stack has something first.",
    "Returning True when the loop ends without checking that the stack is empty, so '((' passes.",
    "Only counting brackets of each kind. '([)]' has equal counts but is invalid, because order matters."
   ],
   "followups": [
    {
     "q": "What if the string also has letters and other characters?",
     "a": "Skip anything that is not a bracket. The stack logic does not change."
    },
    {
     "q": "What if there is only one kind of bracket?",
     "a": "Replace the stack with a counter: add one for an opener, subtract one for a closer, and fail if it ever goes below zero or ends non-zero. O(1) space."
    },
    {
     "q": "How would you find the longest valid substring?",
     "a": "Keep indices on the stack instead of characters. The distance between the current index and the new stack top is the length of the valid run ending here."
    }
   ],
   "flashcards": [
    {
     "front": "Valid Parentheses: which structure and why?",
     "back": "A stack, because the most recent opener must be closed first."
    },
    {
     "front": "Valid Parentheses: what do you do on a closing bracket?",
     "back": "Pop the stack and check the popped opener matches; fail if the stack is empty."
    },
    {
     "front": "Valid Parentheses: what is the last check after the loop?",
     "back": "The stack must be empty, or some opener was never closed."
    },
    {
     "front": "Cue: 'nested pairs that must close in order'",
     "back": "Stack."
    }
   ],
   "related": [
    "min-stack",
    "generate-parentheses",
    "daily-temperatures"
   ],
   "video": "WTzjTskDFMg",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "isValid",
     "params": [
      "s: str"
     ],
     "returns": "bool",
     "examples": [
      [
       "\"()\""
      ],
      [
       "\"()[]{}\""
      ],
      [
       "\"(]\""
      ],
      [
       "\"([])\""
      ]
     ]
    },
    "starter": "class Solution:\n    def isValid(self, s: str) -> bool:\n        \n",
    "shim": "if 'is_valid' not in globals():\n    def is_valid(*args, **kwargs):\n        return Solution().isValid(*args, **kwargs)\n",
    "reference": "_reference_is_valid = is_valid\nclass Solution:\n    def isValid(self, *args, **kwargs):\n        return _reference_is_valid(*args, **kwargs)\n",
    "solution": "def is_valid(s: str) -> bool:\n    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    stack = []\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:\n            stack.append(ch)\n    return not stack  # leftover openers mean unclosed brackets\n\n\nclass Solution:\n    def isValid(self, s: str) -> bool:\n        return is_valid(s)\n",
    "js": "/**\n * @param {string} s\n * @return {boolean}\n */\nvar isValid = function(s) {\n    \n};\n",
    "java": "class Solution {\n    public boolean isValid(String s) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "min-stack",
   "number": 155,
   "title": "Min Stack",
   "difficulty": "Medium",
   "pattern": "stack",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/min-stack/",
   "summary": "Design a stack that supports push, pop, top and also returns the smallest value currently in it. Every operation must run in constant time.",
   "cues": [
    "get the minimum in O(1)",
    "a stack with an extra operation",
    "the minimum changes as items are popped"
   ],
   "idea": "Store with each pushed value the smallest value at or below it in the stack. When you pop, the previous minimum is already there, so nothing needs to be recomputed.",
   "approaches": [
    {
     "name": "Scan for the minimum",
     "idea": "Use a normal list and call min() on it whenever the minimum is asked for.",
     "time": "O(n) for get_min",
     "space": "O(n)"
    },
    {
     "name": "Store the running minimum with each entry",
     "idea": "Push (value, minimum so far) pairs. get_min reads the top pair's minimum.",
     "time": "O(1) per call",
     "space": "O(n)"
    }
   ],
   "starter": "class MinStack:\n    def __init__(self):\n        pass\n\n    def push(self, val: int) -> None:\n        pass\n\n    def pop(self) -> None:\n        # Remove the top value.\n        pass\n\n    def top(self) -> int:\n        # Return the top value without removing it.\n        pass\n\n    def get_min(self) -> int:\n        # Return the smallest value in the stack.\n        pass\n",
   "solution": "class MinStack:\n    def __init__(self):\n        self.stack = []  # pairs of (value, smallest value at or below this entry)\n\n    def push(self, val: int) -> None:\n        smallest = min(val, self.stack[-1][1]) if self.stack else val\n        self.stack.append((val, smallest))\n\n    def pop(self) -> None:\n        self.stack.pop()\n\n    def top(self) -> int:\n        return self.stack[-1][0]\n\n    def get_min(self) -> int:\n        return self.stack[-1][1]\n",
   "tests": "\ndef _run(ops):\n    s, out = MinStack(), []\n    for op in ops:\n        if op[0] == \"push\":\n            s.push(op[1])\n        elif op[0] == \"pop\":\n            s.pop()\n        elif op[0] == \"top\":\n            out.append(s.top())\n        else:\n            out.append(s.get_min())\n    return out\n\n\ndef _big():\n    s = MinStack()\n    for i in range(100_000, 0, -1):\n        s.push(i)\n    got = [s.get_min()]\n    for _ in range(99_999):\n        s.pop()\n    got.append(s.get_min())\n    expect(got, [1, 100_000], \"min after 100,000 pushes, then after popping down to one\")\n\n\nCASES = [\n    (\"Min follows pushes and pops\", lambda: expect(_run([(\"push\", -2), (\"push\", 0), (\"push\", -3), (\"min\",), (\"pop\",), (\"top\",), (\"min\",)]), [-3, 0, -2], \"results\")),\n    (\"Single value\", lambda: expect(_run([(\"push\", 5), (\"top\",), (\"min\",)]), [5, 5], \"results\")),\n    (\"Duplicate minimum\", lambda: expect(_run([(\"push\", 2), (\"push\", 2), (\"pop\",), (\"min\",)]), [2], \"results\")),\n    (\"Min rises after popping the smallest\", lambda: expect(_run([(\"push\", 1), (\"push\", 5), (\"push\", 0), (\"min\",), (\"pop\",), (\"min\",)]), [0, 1], \"results\")),\n    (\"Negative values\", lambda: expect(_run([(\"push\", -5), (\"push\", -1), (\"min\",), (\"top\",)]), [-5, -1], \"results\")),\n    (\"Many pushes stay fast\", _big),\n]\n",
   "traps": [
    "Keeping a single 'min' variable. After popping the minimum you have no way to know the next smallest.",
    "With a separate min stack, pushing to it only when the value is strictly smaller. Duplicates then break: pop the first copy and the minimum is lost. Use less-than-or-equal.",
    "Calling min() over the list in get_min, which is O(n) and fails the constant-time requirement."
   ],
   "followups": [
    {
     "q": "Can you use less space than a pair per entry?",
     "a": "Use a second stack that only grows when a value is less than or equal to the current minimum. It saves space when minimums are rare."
    },
    {
     "q": "How would you add a get_max too?",
     "a": "Store the running maximum in each pair as well. Same idea, one more field."
    },
    {
     "q": "Can you do it with O(1) extra space total?",
     "a": "Store the difference from the current minimum instead of the value, and decode on pop. It works but is easy to get wrong, so mention it and explain the pairs version first."
    }
   ],
   "flashcards": [
    {
     "front": "Min Stack: what does each stack entry hold?",
     "back": "The value and the minimum of everything at or below it."
    },
    {
     "front": "Min Stack: why does a single min variable fail?",
     "back": "After popping the minimum you cannot recover the previous one."
    },
    {
     "front": "Min Stack: complexity of push, pop, top, get_min",
     "back": "All O(1) time, O(n) space."
    }
   ],
   "related": [
    "valid-parentheses",
    "daily-temperatures",
    "evaluate-reverse-polish-notation"
   ],
   "video": "qkLl7nAwDPo",
   "walk": true,
   "leetcode": {
    "spec": {
     "returns": {
      "push": "None",
      "pop": "None",
      "top": "int",
      "getMin": "int"
     },
     "examples": [
      [
       "[\"MinStack\",\"push\",\"push\",\"push\",\"getMin\",\"pop\",\"top\",\"getMin\"]",
       "[[],[-2],[0],[-3],[],[],[],[]]"
      ]
     ],
     "design": "MinStack",
     "methods": {
      "__init__": [],
      "push": [
       "val: int"
      ],
      "pop": [],
      "top": [],
      "getMin": []
     }
    },
    "starter": "class MinStack:\n\n    def __init__(self):\n        \n\n    def push(self, val: int) -> None:\n        \n\n    def pop(self) -> None:\n        \n\n    def top(self) -> int:\n        \n\n    def getMin(self) -> int:\n        \n",
    "shim": "MinStack.get_min = MinStack.getMin\n",
    "reference": "MinStack.getMin = MinStack.get_min\n",
    "solution": "class MinStack:\n    def __init__(self):\n        self.stack = []  # pairs of (value, smallest value at or below this entry)\n\n    def push(self, val: int) -> None:\n        smallest = min(val, self.stack[-1][1]) if self.stack else val\n        self.stack.append((val, smallest))\n\n    def pop(self) -> None:\n        self.stack.pop()\n\n    def top(self) -> int:\n        return self.stack[-1][0]\n\n    def get_min(self) -> int:\n        return self.stack[-1][1]\n\nMinStack.getMin = MinStack.get_min\n"
   }
  },
  {
   "slug": "evaluate-reverse-polish-notation",
   "number": 150,
   "title": "Evaluate Reverse Polish Notation",
   "difficulty": "Medium",
   "pattern": "stack",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
   "summary": "Evaluate an arithmetic expression written in postfix form, where each operator comes after its two operands. Division throws away the fractional part, rounding toward zero.",
   "cues": [
    "operator comes after its operands",
    "evaluate an expression given as tokens",
    "use the two most recent results"
   ],
   "idea": "Read tokens left to right. A number goes on a stack. An operator takes the top two numbers, combines them, and pushes the result back. The last value on the stack is the answer.",
   "approaches": [
    {
     "name": "Repeatedly rewrite the token list",
     "idea": "Scan for the first operator, replace it and its two operands with the result, and repeat.",
     "time": "O(n^2)",
     "space": "O(n)"
    },
    {
     "name": "Stack",
     "idea": "Push numbers. On an operator pop b, then a, and push a op b.",
     "time": "O(n)",
     "space": "O(n)"
    }
   ],
   "starter": "def eval_rpn(tokens: list[str]) -> int:\n    # Tokens are numbers or one of + - * /. Division truncates toward zero.\n    pass\n",
   "solution": "def eval_rpn(tokens: list[str]) -> int:\n    stack = []\n    for t in tokens:\n        if t in (\"+\", \"-\", \"*\", \"/\"):\n            b = stack.pop()  # the right operand is on top\n            a = stack.pop()\n            if t == \"+\":\n                stack.append(a + b)\n            elif t == \"-\":\n                stack.append(a - b)\n            elif t == \"*\":\n                stack.append(a * b)\n            else:\n                stack.append(int(a / b))  # int() truncates toward zero\n        else:\n            stack.append(int(t))\n    return stack[0]\n",
   "tests": "\nCASES = [\n    (\"Add then multiply\", lambda: expect(eval_rpn([\"3\", \"4\", \"+\", \"2\", \"*\"]), 14, \"(3 + 4) * 2\")),\n    (\"Single number\", lambda: expect(eval_rpn([\"42\"]), 42, \"just 42\")),\n    (\"Subtraction order\", lambda: expect(eval_rpn([\"10\", \"3\", \"-\"]), 7, \"10 - 3\")),\n    (\"Division order\", lambda: expect(eval_rpn([\"20\", \"4\", \"/\"]), 5, \"20 / 4\")),\n    (\"Truncates toward zero for a negative result\", lambda: expect(eval_rpn([\"7\", \"-2\", \"/\"]), -3, \"7 / -2\")),\n    (\"Truncates toward zero, negative over positive\", lambda: expect(eval_rpn([\"-7\", \"2\", \"/\"]), -3, \"-7 / 2\")),\n    (\"Negative numbers as tokens\", lambda: expect(eval_rpn([\"-3\", \"-4\", \"*\"]), 12, \"-3 * -4\")),\n    (\"Longer expression\", lambda: expect(eval_rpn([\"10\", \"6\", \"9\", \"3\", \"+\", \"-11\", \"*\", \"/\", \"*\", \"17\", \"+\", \"5\", \"+\"]), 22, \"longer expression\")),\n    (\"Long chain of additions\", lambda: expect(eval_rpn([\"1\"] + [\"1\", \"+\"] * 100_000), 100_001, \"100,000 additions\")),\n]\n",
   "traps": [
    "Mixing up operand order. For - and /, the first value popped is the right operand, so compute second_popped op first_popped.",
    "Using // for division. Floor division rounds -3.5 down to -4, but the problem wants -3. Use int(a / b).",
    "Treating '-5' as an operator because it starts with a minus. Only the single character '-' is an operator."
   ],
   "followups": [
    {
     "q": "Why is postfix easy to evaluate?",
     "a": "It needs no parentheses or precedence rules. Order of tokens already says what to do first."
    },
    {
     "q": "How would you convert a normal infix expression to postfix?",
     "a": "Shunting-yard: output numbers directly, and keep operators on a stack, popping higher or equal precedence ones before pushing a new one."
    },
    {
     "q": "What if the expression might be invalid?",
     "a": "Check there are two values before each operator and exactly one value left at the end, and raise an error otherwise."
    }
   ],
   "flashcards": [
    {
     "front": "RPN: what do you do with a number token?",
     "back": "Push it on the stack."
    },
    {
     "front": "RPN: what do you do with an operator token?",
     "back": "Pop b, pop a, push a op b."
    },
    {
     "front": "RPN: how to divide so the result truncates toward zero?",
     "back": "int(a / b), not a // b."
    },
    {
     "front": "Cue: 'expression with operators after operands'",
     "back": "Stack of operands."
    }
   ],
   "related": [
    "valid-parentheses",
    "min-stack",
    "daily-temperatures"
   ],
   "video": "iu0082c4HDE",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "evalRPN",
     "params": [
      "tokens: List[str]"
     ],
     "returns": "int",
     "examples": [
      [
       "[\"2\",\"1\",\"+\",\"3\",\"*\"]"
      ],
      [
       "[\"4\",\"13\",\"5\",\"/\",\"+\"]"
      ],
      [
       "[\"10\",\"6\",\"9\",\"3\",\"+\",\"-11\",\"*\",\"/\",\"*\",\"17\",\"+\",\"5\",\"+\"]"
      ]
     ]
    },
    "starter": "class Solution:\n    def evalRPN(self, tokens: List[str]) -> int:\n        \n",
    "shim": "if 'eval_rpn' not in globals():\n    def eval_rpn(*args, **kwargs):\n        return Solution().evalRPN(*args, **kwargs)\n",
    "reference": "_reference_eval_rpn = eval_rpn\nclass Solution:\n    def evalRPN(self, *args, **kwargs):\n        return _reference_eval_rpn(*args, **kwargs)\n",
    "solution": "def eval_rpn(tokens: list[str]) -> int:\n    stack = []\n    for t in tokens:\n        if t in (\"+\", \"-\", \"*\", \"/\"):\n            b = stack.pop()  # the right operand is on top\n            a = stack.pop()\n            if t == \"+\":\n                stack.append(a + b)\n            elif t == \"-\":\n                stack.append(a - b)\n            elif t == \"*\":\n                stack.append(a * b)\n            else:\n                stack.append(int(a / b))  # int() truncates toward zero\n        else:\n            stack.append(int(t))\n    return stack[0]\n\n\nclass Solution:\n    def evalRPN(self, tokens: List[str]) -> int:\n        return eval_rpn(tokens)\n",
    "js": "/**\n * @param {string[]} tokens\n * @return {number}\n */\nvar evalRPN = function(tokens) {\n    \n};\n",
    "java": "class Solution {\n    public int evalRPN(String[] tokens) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "generate-parentheses",
   "number": 22,
   "title": "Generate Parentheses",
   "difficulty": "Medium",
   "pattern": "stack",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/generate-parentheses/",
   "summary": "Given n pairs of parentheses, return every well-formed string you can make with them, in any order.",
   "cues": [
    "generate all valid combinations",
    "a count of pairs, small n",
    "each choice depends on what is already placed"
   ],
   "idea": "Build the string one character at a time. You may add an opening bracket while you have some left, and a closing bracket only while there are more opens than closes so far. This keeps every partial string valid, so you never build a bad one.",
   "approaches": [
    {
     "name": "Generate everything, then filter",
     "idea": "Build all 2^(2n) strings of ( and ), and keep the valid ones.",
     "time": "O(2^(2n) * n)",
     "space": "O(n)"
    },
    {
     "name": "Backtracking with counts",
     "idea": "Track how many opens and closes are used. Add ( if opens < n, add ) if closes < opens. Record the string when it has length 2n.",
     "time": "O(4^n / sqrt(n)) (the Catalan count of results, times n to build each)",
     "space": "O(n) beyond the output"
    }
   ],
   "starter": "def generate_parenthesis(n: int) -> list[str]:\n    # Return all well-formed strings with n pairs, in any order.\n    pass\n",
   "solution": "def generate_parenthesis(n: int) -> list[str]:\n    result = []\n    path = []\n\n    def build(opens: int, closes: int) -> None:\n        if len(path) == 2 * n:\n            result.append(\"\".join(path))\n            return\n        if opens < n:\n            path.append(\"(\")\n            build(opens + 1, closes)\n            path.pop()\n        if closes < opens:  # a close is only legal if something is open\n            path.append(\")\")\n            build(opens, closes + 1)\n            path.pop()\n\n    build(0, 0)\n    return result\n",
   "tests": "\ndef _sorted(n):\n    return sorted(generate_parenthesis(n))\n\n\ndef _big():\n    got = generate_parenthesis(10)\n    ok = len(got) == 16796 and len(set(got)) == 16796 and all(_valid(s) for s in got)\n    expect(ok, True, \"n = 10 gives 16,796 distinct valid strings\")\n\n\ndef _valid(s):\n    depth = 0\n    for ch in s:\n        depth += 1 if ch == \"(\" else -1\n        if depth < 0:\n            return False\n    return depth == 0\n\n\nCASES = [\n    (\"One pair\", lambda: expect(_sorted(1), [\"()\"], \"n = 1\")),\n    (\"Two pairs\", lambda: expect(_sorted(2), [\"(())\", \"()()\"], \"n = 2\")),\n    (\"Three pairs\", lambda: expect(_sorted(3), [\"((()))\", \"(()())\", \"(())()\", \"()(())\", \"()()()\"], \"n = 3\")),\n    (\"Four pairs count\", lambda: expect(len(set(generate_parenthesis(4))), 14, \"distinct strings for n = 4\")),\n    (\"Every result is valid\", lambda: expect(all(_valid(s) and len(s) == 10 for s in generate_parenthesis(5)), True, \"n = 5 results valid\")),\n    (\"n = 10 stays fast\", _big),\n]\n",
   "traps": [
    "Adding a closing bracket whenever closes < n. It must be closes < opens, or you build strings like ')('.",
    "Forgetting to undo the choice (pop) after the recursive call, so later branches see leftover characters.",
    "Building all strings and validating at the end. It works for tiny n and times out as n grows."
   ],
   "followups": [
    {
     "q": "How many results are there?",
     "a": "The n-th Catalan number: 1, 2, 5, 14, 42, and so on. That is why the time is exponential no matter what."
    },
    {
     "q": "How would you do it without recursion?",
     "a": "Keep an explicit stack of (string, opens, closes) states, or build level by level from the strings of n - 1 pairs."
    },
    {
     "q": "What if you had two kinds of brackets?",
     "a": "Track a stack of open brackets instead of a count, so you know which kind must close next."
    }
   ],
   "flashcards": [
    {
     "front": "Generate Parentheses: when can you add '('?",
     "back": "While opens used is less than n."
    },
    {
     "front": "Generate Parentheses: when can you add ')'?",
     "back": "While closes used is less than opens used."
    },
    {
     "front": "Generate Parentheses: how many results for n pairs?",
     "back": "The n-th Catalan number."
    },
    {
     "front": "Cue: 'generate all valid combinations'",
     "back": "Backtracking: choose, recurse, undo."
    }
   ],
   "related": [
    "valid-parentheses",
    "evaluate-reverse-polish-notation",
    "daily-temperatures"
   ],
   "video": "s9fokUqJ76A",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "generateParenthesis",
     "params": [
      "n: int"
     ],
     "returns": "List[str]",
     "examples": [
      [
       "3"
      ],
      [
       "1"
      ]
     ],
     "order": "any"
    },
    "starter": "class Solution:\n    def generateParenthesis(self, n: int) -> List[str]:\n        \n",
    "shim": "if 'generate_parenthesis' not in globals():\n    def generate_parenthesis(*args, **kwargs):\n        return Solution().generateParenthesis(*args, **kwargs)\n",
    "reference": "_reference_generate_parenthesis = generate_parenthesis\nclass Solution:\n    def generateParenthesis(self, *args, **kwargs):\n        return _reference_generate_parenthesis(*args, **kwargs)\n",
    "solution": "def generate_parenthesis(n: int) -> list[str]:\n    result = []\n    path = []\n\n    def build(opens: int, closes: int) -> None:\n        if len(path) == 2 * n:\n            result.append(\"\".join(path))\n            return\n        if opens < n:\n            path.append(\"(\")\n            build(opens + 1, closes)\n            path.pop()\n        if closes < opens:  # a close is only legal if something is open\n            path.append(\")\")\n            build(opens, closes + 1)\n            path.pop()\n\n    build(0, 0)\n    return result\n\n\nclass Solution:\n    def generateParenthesis(self, n: int) -> List[str]:\n        return generate_parenthesis(n)\n",
    "js": "/**\n * @param {number} n\n * @return {string[]}\n */\nvar generateParenthesis = function(n) {\n    \n};\n",
    "java": "class Solution {\n    public List<String> generateParenthesis(int n) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "daily-temperatures",
   "number": 739,
   "title": "Daily Temperatures",
   "difficulty": "Medium",
   "pattern": "stack",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/daily-temperatures/",
   "summary": "For each day's temperature, return how many days you must wait to see a warmer one, or 0 if no warmer day ever comes.",
   "cues": [
    "next greater element",
    "how many days until something larger",
    "for each item, look ahead to the first bigger one"
   ],
   "idea": "Keep a stack of day indices whose answer is still unknown, with temperatures falling from bottom to top. When today is warmer than the day on top, that day has found its answer, so pop it and record the gap. Then push today.",
   "approaches": [
    {
     "name": "Scan forward from each day",
     "idea": "For each day, walk ahead until you find a warmer one.",
     "time": "O(n^2)",
     "space": "O(1) beyond the output"
    },
    {
     "name": "Monotonic stack",
     "idea": "Hold indices of days still waiting. On a warmer day, pop every colder waiting day and set its wait to the index difference.",
     "time": "O(n)",
     "space": "O(n)"
    }
   ],
   "starter": "def daily_temperatures(temperatures: list[int]) -> list[int]:\n    # For each day, return the days until a warmer day, or 0 if none.\n    pass\n",
   "solution": "def daily_temperatures(temperatures: list[int]) -> list[int]:\n    answer = [0] * len(temperatures)\n    waiting = []  # indices of days with no warmer day found yet\n    for i, t in enumerate(temperatures):\n        while waiting and temperatures[waiting[-1]] < t:\n            j = waiting.pop()\n            answer[j] = i - j\n        waiting.append(i)\n    return answer\n",
   "tests": "\nCASES = [\n    (\"Mixed days\", lambda: expect(daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0], \"mixed week\")),\n    (\"Always rising\", lambda: expect(daily_temperatures([30, 40, 50, 60]), [1, 1, 1, 0], \"rising\")),\n    (\"Always falling\", lambda: expect(daily_temperatures([60, 50, 40, 30]), [0, 0, 0, 0], \"falling\")),\n    (\"One day\", lambda: expect(daily_temperatures([50]), [0], \"one day\")),\n    (\"Equal temperatures are not warmer\", lambda: expect(daily_temperatures([70, 70, 70]), [0, 0, 0], \"all equal\")),\n    (\"Negative temperatures\", lambda: expect(daily_temperatures([-5, -10, -3]), [2, 1, 0], \"below zero\")),\n    (\"Falling for a long time, then a spike\", lambda: expect(daily_temperatures(list(range(50_000, 0, -1)) + [60_000])[:3] + [daily_temperatures(list(range(50_000, 0, -1)) + [60_000])[-1]], [50_000, 49_999, 49_998, 0], \"50,000 falling days then a spike\")),\n]\n",
   "traps": [
    "Pushing temperatures instead of indices. You need the index to compute the gap and to know which answer slot to fill.",
    "Using <= when comparing. A day with the same temperature is not warmer, so use strict less-than.",
    "Forgetting that days left on the stack at the end keep the answer 0."
   ],
   "followups": [
    {
     "q": "Why is this O(n) when there is a while loop inside a for loop?",
     "a": "Each index is pushed once and popped at most once, so total pops are at most n."
    },
    {
     "q": "What if you need the previous warmer day instead?",
     "a": "Scan from the other direction, or keep the stack and read its top before pushing each day."
    },
    {
     "q": "What if the array is circular?",
     "a": "Loop over the array twice (indices modulo n) and only record answers during the first pass."
    }
   ],
   "flashcards": [
    {
     "front": "Daily Temperatures: what goes on the stack?",
     "back": "Indices of days still waiting for a warmer day."
    },
    {
     "front": "Daily Temperatures: what happens on a warmer day?",
     "back": "Pop every colder waiting day and set its answer to the index gap."
    },
    {
     "front": "Cue: 'next greater element'",
     "back": "Monotonic stack, O(n)."
    },
    {
     "front": "Why is a monotonic stack O(n)?",
     "back": "Every index is pushed once and popped at most once."
    }
   ],
   "related": [
    "largest-rectangle-in-histogram",
    "min-stack",
    "valid-parentheses"
   ],
   "video": "cTBiBSnjO3c",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "dailyTemperatures",
     "params": [
      "temperatures: List[int]"
     ],
     "returns": "List[int]",
     "examples": [
      [
       "[73,74,75,71,69,72,76,73]"
      ],
      [
       "[30,40,50,60]"
      ],
      [
       "[30,60,90]"
      ]
     ]
    },
    "starter": "class Solution:\n    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:\n        \n",
    "shim": "if 'daily_temperatures' not in globals():\n    def daily_temperatures(*args, **kwargs):\n        return Solution().dailyTemperatures(*args, **kwargs)\n",
    "reference": "_reference_daily_temperatures = daily_temperatures\nclass Solution:\n    def dailyTemperatures(self, *args, **kwargs):\n        return _reference_daily_temperatures(*args, **kwargs)\n",
    "solution": "def daily_temperatures(temperatures: list[int]) -> list[int]:\n    answer = [0] * len(temperatures)\n    waiting = []  # indices of days with no warmer day found yet\n    for i, t in enumerate(temperatures):\n        while waiting and temperatures[waiting[-1]] < t:\n            j = waiting.pop()\n            answer[j] = i - j\n        waiting.append(i)\n    return answer\n\n\nclass Solution:\n    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:\n        return daily_temperatures(temperatures)\n",
    "js": "/**\n * @param {number[]} temperatures\n * @return {number[]}\n */\nvar dailyTemperatures = function(temperatures) {\n    \n};\n",
    "java": "class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "largest-rectangle-in-histogram",
   "number": 84,
   "title": "Largest Rectangle in Histogram",
   "difficulty": "Hard",
   "pattern": "stack",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
   "summary": "Given bar heights of a histogram where each bar is one unit wide, find the area of the largest rectangle that fits inside the bars.",
   "cues": [
    "largest area under bars",
    "for each bar, how far can it stretch left and right",
    "next smaller element on each side"
   ],
   "idea": "A rectangle is limited by its shortest bar. For each bar, ask how far it could extend before meeting a shorter bar on each side. A stack of increasing heights finds that: when a shorter bar arrives, the bars it pops have just found their right edge, and the new stack top is their left edge.",
   "approaches": [
    {
     "name": "Expand from each bar",
     "idea": "For each bar, walk left and right while bars are at least as tall, then compute height times width.",
     "time": "O(n^2)",
     "space": "O(1)"
    },
    {
     "name": "Monotonic stack",
     "idea": "Keep indices with increasing heights. When a bar is shorter than the top, pop it and compute its area using the new top as the left boundary and the current index as the right boundary. A zero-height sentinel at the end flushes the stack.",
     "time": "O(n)",
     "space": "O(n)"
    }
   ],
   "starter": "def largest_rectangle_area(heights: list[int]) -> int:\n    # Return the area of the largest rectangle formed by contiguous bars.\n    pass\n",
   "solution": "def largest_rectangle_area(heights: list[int]) -> int:\n    best = 0\n    stack = []  # indices of bars with increasing heights\n    for i, h in enumerate(heights + [0]):  # trailing 0 pops everything\n        while stack and heights[stack[-1]] >= h:\n            height = heights[stack.pop()]\n            left = stack[-1] if stack else -1  # first shorter bar on the left\n            best = max(best, height * (i - left - 1))\n        stack.append(i)\n    return best\n",
   "tests": "\ndef _slow(heights):\n    best = 0\n    for i in range(len(heights)):\n        low = heights[i]\n        for j in range(i, len(heights)):\n            low = min(low, heights[j])\n            best = max(best, low * (j - i + 1))\n    return best\n\n\ndef _random_matches():\n    import random\n    rng = random.Random(7)\n    for _ in range(200):\n        h = [rng.randint(0, 9) for _ in range(rng.randint(1, 12))]\n        expect(largest_rectangle_area(list(h)), _slow(h), f\"largest_rectangle_area({h})\")\n\n\nCASES = [\n    (\"Mixed bars\", lambda: expect(largest_rectangle_area([2, 1, 5, 6, 2, 3]), 10, \"[2, 1, 5, 6, 2, 3]\")),\n    (\"Single bar\", lambda: expect(largest_rectangle_area([7]), 7, \"[7]\")),\n    (\"All equal\", lambda: expect(largest_rectangle_area([3, 3, 3, 3]), 12, \"[3, 3, 3, 3]\")),\n    (\"Increasing\", lambda: expect(largest_rectangle_area([1, 2, 3, 4, 5]), 9, \"[1, 2, 3, 4, 5]\")),\n    (\"Decreasing\", lambda: expect(largest_rectangle_area([5, 4, 3, 2, 1]), 9, \"[5, 4, 3, 2, 1]\")),\n    (\"Zero splits the bars\", lambda: expect(largest_rectangle_area([4, 0, 4, 4]), 8, \"[4, 0, 4, 4]\")),\n    (\"Matches brute force on random inputs\", _random_matches),\n    (\"Large input\", lambda: expect(largest_rectangle_area(list(range(1, 50_001))), 625_025_000, \"bars 1..50,000\")),\n]\n",
   "traps": [
    "Forgetting the bars left on the stack after the loop. Add a height-0 sentinel at the end, or drain the stack separately.",
    "Computing the width wrongly when the stack is empty. If nothing is left, the bar stretches all the way to index 0, so width is i, not i - 1.",
    "Popping with > instead of >=. It still works but leaves equal bars on the stack, which makes the width logic easy to get wrong; pop equals and let the later bar cover the width."
   ],
   "followups": [
    {
     "q": "How would you solve Maximal Rectangle (a grid of 0s and 1s) with this?",
     "a": "Build a histogram of consecutive 1s for each row, then run this function on every row. O(rows * cols)."
    },
    {
     "q": "Can you do it with divide and conquer?",
     "a": "Split at the shortest bar: the best is the whole width times that height, or the best on its left, or on its right. O(n log n) on average, O(n^2) worst case, so the stack is better."
    },
    {
     "q": "Why is the stack version O(n)?",
     "a": "Each bar is pushed once and popped once."
    }
   ],
   "flashcards": [
    {
     "front": "Largest Rectangle: what limits a rectangle's height?",
     "back": "Its shortest bar."
    },
    {
     "front": "Largest Rectangle: what do you store on the stack?",
     "back": "Indices of bars with increasing heights."
    },
    {
     "front": "Largest Rectangle: width of a popped bar",
     "back": "Current index minus new stack top index minus 1 (or the current index if the stack is empty)."
    },
    {
     "front": "Why append a 0 height at the end?",
     "back": "It forces every bar still on the stack to be popped and measured."
    }
   ],
   "related": [
    "daily-temperatures",
    "min-stack",
    "valid-parentheses"
   ],
   "video": "zx5Sw9130L0",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "largestRectangleArea",
     "params": [
      "heights: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[2,1,5,6,2,3]"
      ],
      [
       "[2,4]"
      ]
     ]
    },
    "starter": "class Solution:\n    def largestRectangleArea(self, heights: List[int]) -> int:\n        \n",
    "shim": "if 'largest_rectangle_area' not in globals():\n    def largest_rectangle_area(*args, **kwargs):\n        return Solution().largestRectangleArea(*args, **kwargs)\n",
    "reference": "_reference_largest_rectangle_area = largest_rectangle_area\nclass Solution:\n    def largestRectangleArea(self, *args, **kwargs):\n        return _reference_largest_rectangle_area(*args, **kwargs)\n",
    "solution": "def largest_rectangle_area(heights: list[int]) -> int:\n    best = 0\n    stack = []  # indices of bars with increasing heights\n    for i, h in enumerate(heights + [0]):  # trailing 0 pops everything\n        while stack and heights[stack[-1]] >= h:\n            height = heights[stack.pop()]\n            left = stack[-1] if stack else -1  # first shorter bar on the left\n            best = max(best, height * (i - left - 1))\n        stack.append(i)\n    return best\n\n\nclass Solution:\n    def largestRectangleArea(self, heights: List[int]) -> int:\n        return largest_rectangle_area(heights)\n",
    "js": "/**\n * @param {number[]} heights\n * @return {number}\n */\nvar largestRectangleArea = function(heights) {\n    \n};\n",
    "java": "class Solution {\n    public int largestRectangleArea(int[] heights) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "binary-search",
   "number": 704,
   "title": "Binary Search",
   "difficulty": "Easy",
   "pattern": "binary-search",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/binary-search/",
   "summary": "Given a sorted list of distinct integers and a target, return the index of the target, or -1 if it is not there. It must run in logarithmic time.",
   "cues": [
    "sorted array",
    "must be O(log n)",
    "find a value or its position"
   ],
   "idea": "Because the list is sorted, one comparison with the middle element tells you which half cannot contain the target. Throw that half away and repeat until you find it or the range is empty.",
   "approaches": [
    {
     "name": "Linear scan",
     "idea": "Check each element in order.",
     "time": "O(n)",
     "space": "O(1)"
    },
    {
     "name": "Binary search",
     "idea": "Keep a range [lo, hi]. Compare the middle to the target and move lo or hi past the middle.",
     "time": "O(log n)",
     "space": "O(1)"
    }
   ],
   "starter": "def search(nums: list[int], target: int) -> int:\n    # Return the index of target in the sorted list, or -1.\n    pass\n",
   "solution": "def search(nums: list[int], target: int) -> int:\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n",
   "tests": "\nCASES = [\n    (\"Target in the middle\", lambda: expect(search([-1, 0, 3, 5, 9, 12], 9), 4, \"search([-1, 0, 3, 5, 9, 12], 9)\")),\n    (\"Target missing\", lambda: expect(search([-1, 0, 3, 5, 9, 12], 2), -1, \"search([-1, 0, 3, 5, 9, 12], 2)\")),\n    (\"Empty list\", lambda: expect(search([], 5), -1, \"search([], 5)\")),\n    (\"One element, found\", lambda: expect(search([5], 5), 0, \"search([5], 5)\")),\n    (\"One element, not found\", lambda: expect(search([5], 3), -1, \"search([5], 3)\")),\n    (\"First element\", lambda: expect(search([1, 2, 3, 4], 1), 0, \"search([1, 2, 3, 4], 1)\")),\n    (\"Last element\", lambda: expect(search([1, 2, 3, 4], 4), 3, \"search([1, 2, 3, 4], 4)\")),\n    (\"Larger than everything\", lambda: expect(search([1, 2, 3], 10), -1, \"search([1, 2, 3], 10)\")),\n    (\"Large input\", lambda: expect([search(list(range(0, 2_000_000, 2)), 1_999_998), search(list(range(0, 2_000_000, 2)), 7)], [999_999, -1], \"million-element list\")),\n]\n",
   "traps": [
    "Writing lo < hi in the loop condition and missing the case where one element is left.",
    "Setting lo = mid or hi = mid instead of mid + 1 or mid - 1, which can loop forever.",
    "Computing mid as (lo + hi) / 2 in languages with fixed-size integers, where the sum can overflow. Use lo + (hi - lo) // 2 there."
   ],
   "followups": [
    {
     "q": "What if you need the first position of a value that repeats?",
     "a": "When you find it, do not return. Record mid and keep searching the left half (hi = mid - 1)."
    },
    {
     "q": "What if the target is missing: where would it be inserted?",
     "a": "After the loop, lo is the insertion point. That is what bisect_left returns."
    },
    {
     "q": "What if you do not know the length of the list?",
     "a": "Double an upper bound (1, 2, 4, 8, ...) until you pass the target, then binary search inside that range."
    }
   ],
   "flashcards": [
    {
     "front": "Binary search: loop condition and why",
     "back": "lo <= hi, so a range of one element is still checked."
    },
    {
     "front": "Binary search: how to move the bounds",
     "back": "lo = mid + 1 or hi = mid - 1, never mid itself."
    },
    {
     "front": "Binary search: when the target is missing, what is lo after the loop?",
     "back": "The index where it would be inserted."
    },
    {
     "front": "Cue: 'sorted' and 'O(log n)'",
     "back": "Binary search."
    }
   ],
   "related": [
    "search-a-2d-matrix",
    "find-minimum-in-rotated-sorted-array",
    "koko-eating-bananas"
   ],
   "video": "s4DPM8ct1pI",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "search",
     "params": [
      "nums: List[int]",
      "target: int"
     ],
     "returns": "int",
     "examples": [
      [
       "[-1,0,3,5,9,12]",
       "9"
      ],
      [
       "[-1,0,3,5,9,12]",
       "2"
      ]
     ]
    },
    "starter": "class Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        \n",
    "shim": "if 'search' not in globals():\n    def search(*args, **kwargs):\n        return Solution().search(*args, **kwargs)\n",
    "reference": "_reference_search = search\nclass Solution:\n    def search(self, *args, **kwargs):\n        return _reference_search(*args, **kwargs)\n",
    "solution": "def search(nums: list[int], target: int) -> int:\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\n\nclass Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        return search(nums, target)\n",
    "js": "/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number}\n */\nvar search = function(nums, target) {\n    \n};\n",
    "java": "class Solution {\n    public int search(int[] nums, int target) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "search-a-2d-matrix",
   "number": 74,
   "title": "Search a 2D Matrix",
   "difficulty": "Medium",
   "pattern": "binary-search",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/search-a-2d-matrix/",
   "summary": "A grid of integers has each row sorted left to right, and every row starts with a number larger than the last number of the row above. Say whether a target is in the grid.",
   "cues": [
    "rows sorted, and each row continues from the one above",
    "search a grid in O(log(m * n))",
    "treat a grid like one sorted list"
   ],
   "idea": "Because each row continues where the last one ended, the whole grid read row by row is one sorted list. Binary search over positions 0 to m*n - 1, and turn a position into a cell with row = pos // n and col = pos % n.",
   "approaches": [
    {
     "name": "Check every cell",
     "idea": "Loop over all rows and columns.",
     "time": "O(m * n)",
     "space": "O(1)"
    },
    {
     "name": "Binary search on the flattened grid",
     "idea": "Search positions 0 to m*n - 1 without building the flat list; map each position to (pos // n, pos % n).",
     "time": "O(log(m * n))",
     "space": "O(1)"
    }
   ],
   "starter": "def search_matrix(matrix: list[list[int]], target: int) -> bool:\n    # Return True if target appears anywhere in the grid.\n    pass\n",
   "solution": "def search_matrix(matrix: list[list[int]], target: int) -> bool:\n    if not matrix or not matrix[0]:\n        return False\n    rows, cols = len(matrix), len(matrix[0])\n    lo, hi = 0, rows * cols - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        value = matrix[mid // cols][mid % cols]\n        if value == target:\n            return True\n        if value < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return False\n",
   "tests": "\nCASES = [\n    (\"Found in the middle\", lambda: expect(search_matrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3), True, \"target 3\")),\n    (\"Missing between rows\", lambda: expect(search_matrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13), False, \"target 13\")),\n    (\"Single cell, found\", lambda: expect(search_matrix([[4]], 4), True, \"[[4]], 4\")),\n    (\"Single cell, missing\", lambda: expect(search_matrix([[4]], 5), False, \"[[4]], 5\")),\n    (\"Single row\", lambda: expect(search_matrix([[1, 2, 3, 4, 5]], 5), True, \"one row, last value\")),\n    (\"Single column\", lambda: expect([search_matrix([[1], [3], [5]], 3), search_matrix([[1], [3], [5]], 4)], [True, False], \"one column\")),\n    (\"Smaller than everything\", lambda: expect(search_matrix([[5, 6], [7, 8]], 1), False, \"target below the grid\")),\n    (\"Empty grid\", lambda: expect(search_matrix([[]], 1), False, \"[[]]\")),\n    (\"Large grid\", lambda: expect(\n        [search_matrix([list(range(r * 1000, r * 1000 + 1000)) for r in range(1000)], 999_999),\n         search_matrix([list(range(r * 2000, r * 2000 + 1000)) for r in range(1000)], 1500)],\n        [True, False], \"1,000 by 1,000 grid\")),\n]\n",
   "traps": [
    "Dividing by the number of rows instead of columns. Row is pos // cols and column is pos % cols.",
    "Building the flattened list first. It works but costs O(m * n) time and space, which defeats the point.",
    "Not handling an empty grid, so matrix[0] raises an error."
   ],
   "followups": [
    {
     "q": "What if rows and columns are each sorted, but rows do not continue from each other?",
     "a": "The flattening trick fails. Start at the top-right corner: move left if the value is too big, down if too small. O(m + n)."
    },
    {
     "q": "Can you do it as two binary searches?",
     "a": "Yes. First find the row whose first and last values bracket the target, then search inside that row. Still O(log m + log n)."
    },
    {
     "q": "What changes if you must return the cell, not a boolean?",
     "a": "Return (mid // cols, mid % cols) when you find it."
    }
   ],
   "flashcards": [
    {
     "front": "Search a 2D Matrix: why can you treat it as one sorted list?",
     "back": "Each row continues where the previous row ended."
    },
    {
     "front": "Search a 2D Matrix: turn position pos into a cell",
     "back": "row = pos // cols, col = pos % cols."
    },
    {
     "front": "Search a 2D Matrix: time complexity",
     "back": "O(log(m * n))."
    }
   ],
   "related": [
    "binary-search",
    "find-minimum-in-rotated-sorted-array",
    "koko-eating-bananas"
   ],
   "video": "Ber2pi2C0j0",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "searchMatrix",
     "params": [
      "matrix: List[List[int]]",
      "target: int"
     ],
     "returns": "bool",
     "examples": [
      [
       "[[1,3,5,7],[10,11,16,20],[23,30,34,60]]",
       "3"
      ],
      [
       "[[1,3,5,7],[10,11,16,20],[23,30,34,60]]",
       "13"
      ]
     ]
    },
    "starter": "class Solution:\n    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:\n        \n",
    "shim": "if 'search_matrix' not in globals():\n    def search_matrix(*args, **kwargs):\n        return Solution().searchMatrix(*args, **kwargs)\n",
    "reference": "_reference_search_matrix = search_matrix\nclass Solution:\n    def searchMatrix(self, *args, **kwargs):\n        return _reference_search_matrix(*args, **kwargs)\n",
    "solution": "def search_matrix(matrix: list[list[int]], target: int) -> bool:\n    if not matrix or not matrix[0]:\n        return False\n    rows, cols = len(matrix), len(matrix[0])\n    lo, hi = 0, rows * cols - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        value = matrix[mid // cols][mid % cols]\n        if value == target:\n            return True\n        if value < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return False\n\n\nclass Solution:\n    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:\n        return search_matrix(matrix, target)\n",
    "js": "/**\n * @param {number[][]} matrix\n * @param {number} target\n * @return {boolean}\n */\nvar searchMatrix = function(matrix, target) {\n    \n};\n",
    "java": "class Solution {\n    public boolean searchMatrix(int[][] matrix, int target) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "koko-eating-bananas",
   "number": 875,
   "title": "Koko Eating Bananas",
   "difficulty": "Medium",
   "pattern": "binary-search",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/koko-eating-bananas/",
   "summary": "There are piles of bananas and h hours. Each hour you pick one pile and eat up to k bananas from it. Find the smallest k that finishes everything within h hours.",
   "cues": [
    "find the minimum speed or rate that works",
    "a yes or no check gets easier as the number grows",
    "answer lies in a numeric range"
   ],
   "idea": "If eating k per hour is fast enough, any bigger k is too. So 'can I finish at speed k' flips from no to yes exactly once. Binary search over k, and test each guess by adding up ceil(pile / k) hours.",
   "approaches": [
    {
     "name": "Try every speed",
     "idea": "Test k = 1, 2, 3, ... until the hours fit.",
     "time": "O(n * max(piles))",
     "space": "O(1)"
    },
    {
     "name": "Binary search on the answer",
     "idea": "Search k between 1 and max(piles). A guess works if the total hours is at most h; if it works try smaller, otherwise larger.",
     "time": "O(n log max(piles))",
     "space": "O(1)"
    }
   ],
   "starter": "def min_eating_speed(piles: list[int], h: int) -> int:\n    # Return the smallest whole number of bananas per hour that finishes in h hours.\n    pass\n",
   "solution": "def min_eating_speed(piles: list[int], h: int) -> int:\n    def hours_needed(k: int) -> int:\n        return sum((p + k - 1) // k for p in piles)  # ceiling division\n\n    lo, hi = 1, max(piles)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if hours_needed(mid) <= h:\n            hi = mid  # mid works, so the answer is mid or smaller\n        else:\n            lo = mid + 1\n    return lo\n",
   "tests": "\nCASES = [\n    (\"Small example\", lambda: expect(min_eating_speed([3, 6, 7, 11], 8), 4, \"piles [3, 6, 7, 11], 8 hours\")),\n    (\"Tight on hours\", lambda: expect(min_eating_speed([30, 11, 23, 4, 20], 5), 30, \"5 piles, 5 hours\")),\n    (\"Extra hours\", lambda: expect(min_eating_speed([30, 11, 23, 4, 20], 6), 23, \"5 piles, 6 hours\")),\n    (\"One pile\", lambda: expect(min_eating_speed([10], 5), 2, \"one pile of 10, 5 hours\")),\n    (\"One pile, one hour\", lambda: expect(min_eating_speed([10], 1), 10, \"one pile of 10, 1 hour\")),\n    (\"Speed of one is enough\", lambda: expect(min_eating_speed([1, 1, 1], 3), 1, \"three piles of 1\")),\n    (\"Plenty of time\", lambda: expect(min_eating_speed([5, 5, 5], 1000), 1, \"huge h\")),\n    (\"Large piles\", lambda: expect(min_eating_speed([10 ** 9] * 5000, 5000 * 2), 500_000_000, \"5,000 piles of a billion\")),\n]\n",
   "traps": [
    "Using floor division for the hours of a pile. A pile of 7 at speed 4 takes 2 hours, not 1. Use ceiling: (p + k - 1) // k.",
    "Setting the upper bound too low. The answer can be as large as max(piles), when h equals the number of piles.",
    "Using lo <= hi with hi = mid, which loops forever. With hi = mid, loop while lo < hi."
   ],
   "followups": [
    {
     "q": "Why is binary search valid here?",
     "a": "The check 'finishes in h hours' is monotonic: if speed k works, every larger speed works too."
    },
    {
     "q": "What is the lowest sensible lower bound?",
     "a": "ceil(sum(piles) / h), since you cannot beat the total divided by the hours. It saves a few steps but 1 is fine."
    },
    {
     "q": "Name another problem with the same shape.",
     "a": "Capacity to Ship Packages Within D Days, or Split Array Largest Sum: binary search an answer, check it greedily."
    }
   ],
   "flashcards": [
    {
     "front": "Koko: what do you binary search over?",
     "back": "The eating speed k, from 1 to max(piles), not the piles."
    },
    {
     "front": "Koko: how many hours does a pile of p take at speed k?",
     "back": "ceil(p / k), written (p + k - 1) // k."
    },
    {
     "front": "Cue: 'minimum rate such that it finishes in time'",
     "back": "Binary search on the answer with a monotonic yes/no check."
    },
    {
     "front": "Koko: when the speed works, what do you do?",
     "back": "hi = mid, keeping it as a candidate, and look lower."
    }
   ],
   "related": [
    "binary-search",
    "search-a-2d-matrix",
    "median-of-two-sorted-arrays"
   ],
   "video": "U2SozAs9RzA",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "minEatingSpeed",
     "params": [
      "piles: List[int]",
      "h: int"
     ],
     "returns": "int",
     "examples": [
      [
       "[3,6,7,11]",
       "8"
      ],
      [
       "[30,11,23,4,20]",
       "5"
      ],
      [
       "[30,11,23,4,20]",
       "6"
      ]
     ]
    },
    "starter": "class Solution:\n    def minEatingSpeed(self, piles: List[int], h: int) -> int:\n        \n",
    "shim": "if 'min_eating_speed' not in globals():\n    def min_eating_speed(*args, **kwargs):\n        return Solution().minEatingSpeed(*args, **kwargs)\n",
    "reference": "_reference_min_eating_speed = min_eating_speed\nclass Solution:\n    def minEatingSpeed(self, *args, **kwargs):\n        return _reference_min_eating_speed(*args, **kwargs)\n",
    "solution": "def min_eating_speed(piles: list[int], h: int) -> int:\n    def hours_needed(k: int) -> int:\n        return sum((p + k - 1) // k for p in piles)  # ceiling division\n\n    lo, hi = 1, max(piles)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if hours_needed(mid) <= h:\n            hi = mid  # mid works, so the answer is mid or smaller\n        else:\n            lo = mid + 1\n    return lo\n\n\nclass Solution:\n    def minEatingSpeed(self, piles: List[int], h: int) -> int:\n        return min_eating_speed(piles, h)\n",
    "js": "/**\n * @param {number[]} piles\n * @param {number} h\n * @return {number}\n */\nvar minEatingSpeed = function(piles, h) {\n    \n};\n",
    "java": "class Solution {\n    public int minEatingSpeed(int[] piles, int h) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "find-minimum-in-rotated-sorted-array",
   "number": 153,
   "title": "Find Minimum in Rotated Sorted Array",
   "difficulty": "Medium",
   "pattern": "binary-search",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
   "summary": "A sorted list of distinct numbers was rotated at some unknown point, for example [1,2,3,4,5] became [3,4,5,1,2]. Return the smallest number in O(log n).",
   "cues": [
    "sorted array that has been rotated",
    "distinct values",
    "need O(log n)"
   ],
   "idea": "Compare the middle to the right end. If nums[mid] is greater than nums[hi], the drop is on the right, so the minimum is after mid. Otherwise the minimum is at mid or before it. Narrow the range until one element is left.",
   "approaches": [
    {
     "name": "Scan for the smallest",
     "idea": "Return min(nums), or find the place where the next value is smaller.",
     "time": "O(n)",
     "space": "O(1)"
    },
    {
     "name": "Binary search against the right end",
     "idea": "If nums[mid] > nums[hi] move lo to mid + 1, else move hi to mid. The range shrinks to the minimum.",
     "time": "O(log n)",
     "space": "O(1)"
    }
   ],
   "starter": "def find_min(nums: list[int]) -> int:\n    # Return the smallest value in a rotated sorted list of distinct numbers.\n    pass\n",
   "solution": "def find_min(nums: list[int]) -> int:\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] > nums[hi]:\n            lo = mid + 1  # the drop is to the right of mid\n        else:\n            hi = mid  # mid could itself be the minimum\n    return nums[lo]\n",
   "tests": "\nCASES = [\n    (\"Rotated in the middle\", lambda: expect(find_min([3, 4, 5, 1, 2]), 1, \"[3, 4, 5, 1, 2]\")),\n    (\"Another rotation\", lambda: expect(find_min([4, 5, 6, 7, 0, 1, 2]), 0, \"[4, 5, 6, 7, 0, 1, 2]\")),\n    (\"Not rotated\", lambda: expect(find_min([11, 13, 15, 17]), 11, \"[11, 13, 15, 17]\")),\n    (\"One element\", lambda: expect(find_min([9]), 9, \"[9]\")),\n    (\"Two elements, rotated\", lambda: expect(find_min([2, 1]), 1, \"[2, 1]\")),\n    (\"Two elements, sorted\", lambda: expect(find_min([1, 2]), 1, \"[1, 2]\")),\n    (\"Negative numbers\", lambda: expect(find_min([0, 5, -9, -4]), -9, \"[0, 5, -9, -4]\")),\n    (\"Rotated by one\", lambda: expect(find_min([2, 3, 4, 5, 1]), 1, \"[2, 3, 4, 5, 1]\")),\n    (\"Large input\", lambda: expect(find_min(list(range(600_000, 1_000_000)) + list(range(0, 600_000))), 0, \"rotated million-element list\")),\n]\n",
   "traps": [
    "Comparing the middle to the left end. When the list is not rotated at all, that comparison points the wrong way. Compare to the right end.",
    "Setting hi = mid - 1, which can skip the minimum. When nums[mid] <= nums[hi], mid itself may be the answer, so use hi = mid.",
    "Forgetting the unrotated case, where the first element is the minimum."
   ],
   "followups": [
    {
     "q": "What if the list can contain duplicates?",
     "a": "When nums[mid] == nums[hi] you cannot tell which side the drop is on, so shrink with hi -= 1. Worst case becomes O(n)."
    },
    {
     "q": "How would you find how many times the list was rotated?",
     "a": "It is the index of the minimum."
    },
    {
     "q": "How do you then search for a target in this list?",
     "a": "Either find the minimum first and binary search the correct half, or decide at each step which half is sorted. That is Search in Rotated Sorted Array."
    }
   ],
   "flashcards": [
    {
     "front": "Rotated array minimum: what do you compare nums[mid] to?",
     "back": "nums[hi], the right end."
    },
    {
     "front": "Rotated array minimum: if nums[mid] > nums[hi]",
     "back": "The minimum is to the right: lo = mid + 1."
    },
    {
     "front": "Rotated array minimum: otherwise",
     "back": "mid may be the minimum: hi = mid."
    },
    {
     "front": "Rotated array minimum: loop condition",
     "back": "lo < hi; the answer is nums[lo] when they meet."
    }
   ],
   "related": [
    "search-in-rotated-sorted-array",
    "binary-search",
    "median-of-two-sorted-arrays"
   ],
   "video": "nIVW4P8b1VA",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "findMin",
     "params": [
      "nums: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[3,4,5,1,2]"
      ],
      [
       "[4,5,6,7,0,1,2]"
      ],
      [
       "[11,13,15,17]"
      ]
     ]
    },
    "starter": "class Solution:\n    def findMin(self, nums: List[int]) -> int:\n        \n",
    "shim": "if 'find_min' not in globals():\n    def find_min(*args, **kwargs):\n        return Solution().findMin(*args, **kwargs)\n",
    "reference": "_reference_find_min = find_min\nclass Solution:\n    def findMin(self, *args, **kwargs):\n        return _reference_find_min(*args, **kwargs)\n",
    "solution": "def find_min(nums: list[int]) -> int:\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] > nums[hi]:\n            lo = mid + 1  # the drop is to the right of mid\n        else:\n            hi = mid  # mid could itself be the minimum\n    return nums[lo]\n\n\nclass Solution:\n    def findMin(self, nums: List[int]) -> int:\n        return find_min(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar findMin = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public int findMin(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "search-in-rotated-sorted-array",
   "number": 33,
   "title": "Search in Rotated Sorted Array",
   "difficulty": "Medium",
   "pattern": "binary-search",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
   "summary": "A sorted list of distinct numbers was rotated at an unknown point. Return the index of a target, or -1, in O(log n).",
   "cues": [
    "rotated sorted array",
    "search for a target",
    "need O(log n)"
   ],
   "idea": "At any middle point, at least one half of the range is sorted. Work out which half is sorted by comparing nums[lo] to nums[mid], then check whether the target lies inside that sorted half. If it does, search there; if not, search the other half.",
   "approaches": [
    {
     "name": "Linear scan",
     "idea": "Look at every element.",
     "time": "O(n)",
     "space": "O(1)"
    },
    {
     "name": "Binary search, find the sorted half",
     "idea": "If nums[lo] <= nums[mid], the left half is sorted: keep it if the target is inside its range. Otherwise the right half is sorted and gets the same test.",
     "time": "O(log n)",
     "space": "O(1)"
    }
   ],
   "starter": "def search_rotated(nums: list[int], target: int) -> int:\n    # Return the index of target, or -1 if it is not in the list.\n    pass\n",
   "solution": "def search_rotated(nums: list[int], target: int) -> int:\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[lo] <= nums[mid]:  # left half is sorted\n            if nums[lo] <= target < nums[mid]:\n                hi = mid - 1\n            else:\n                lo = mid + 1\n        else:  # right half is sorted\n            if nums[mid] < target <= nums[hi]:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n    return -1\n",
   "tests": "\nCASES = [\n    (\"Target in the right part\", lambda: expect(search_rotated([4, 5, 6, 7, 0, 1, 2], 0), 4, \"target 0\")),\n    (\"Target missing\", lambda: expect(search_rotated([4, 5, 6, 7, 0, 1, 2], 3), -1, \"target 3\")),\n    (\"Target in the left part\", lambda: expect(search_rotated([4, 5, 6, 7, 0, 1, 2], 6), 2, \"target 6\")),\n    (\"One element, found\", lambda: expect(search_rotated([1], 1), 0, \"[1], 1\")),\n    (\"One element, missing\", lambda: expect(search_rotated([1], 0), -1, \"[1], 0\")),\n    (\"Two elements, rotated\", lambda: expect(search_rotated([3, 1], 1), 1, \"[3, 1], 1\")),\n    (\"Not rotated\", lambda: expect(search_rotated([1, 2, 3, 4, 5], 4), 3, \"[1, 2, 3, 4, 5], 4\")),\n    (\"Negative numbers\", lambda: expect(search_rotated([2, 5, -8, -3, 0], -3), 3, \"[2, 5, -8, -3, 0], -3\")),\n    (\"Large input\", lambda: expect(\n        [search_rotated(list(range(600_000, 1_000_000)) + list(range(0, 600_000)), 5),\n         search_rotated(list(range(600_000, 1_000_000)) + list(range(0, 600_000)), 999_999),\n         search_rotated(list(range(600_000, 1_000_000)) + list(range(0, 600_000)), 2_000_000)],\n        [400_005, 399_999, -1], \"rotated million-element list\")),\n]\n",
   "traps": [
    "Using nums[lo] < nums[mid] to decide the left half is sorted. When lo == mid the halves are the same element, so use <=.",
    "Checking only one end of the sorted half's range. The target must be between both ends, and mid is already ruled out, so one side is strict.",
    "Finding the pivot first and then searching with an index shift. It works, but it is easy to get the offsets wrong; the one-pass version is simpler."
   ],
   "followups": [
    {
     "q": "What if duplicates are allowed?",
     "a": "If nums[lo], nums[mid], nums[hi] are all equal you cannot tell which half is sorted, so shrink both ends by one. Worst case O(n)."
    },
    {
     "q": "Can you solve it as two steps instead?",
     "a": "Yes: find the index of the minimum (the pivot), then binary search the half where the target could be, or search the whole list with an index shift of pivot."
    },
    {
     "q": "Why is one half always sorted?",
     "a": "The rotation creates only one drop. The middle can put that drop in only one half, so the other half has no drop and is sorted."
    }
   ],
   "flashcards": [
    {
     "front": "Rotated search: how do you find the sorted half?",
     "back": "If nums[lo] <= nums[mid] the left half is sorted, else the right half is."
    },
    {
     "front": "Rotated search: what do you do once you know the sorted half?",
     "back": "Check whether the target lies in its range; keep that half if so, otherwise the other."
    },
    {
     "front": "Rotated search: why <= and not < when comparing nums[lo] and nums[mid]?",
     "back": "When lo == mid the left half is a single element and counts as sorted."
    }
   ],
   "related": [
    "find-minimum-in-rotated-sorted-array",
    "binary-search",
    "search-a-2d-matrix"
   ],
   "video": "U8XENwh8Oy8",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "search",
     "params": [
      "nums: List[int]",
      "target: int"
     ],
     "returns": "int",
     "examples": [
      [
       "[4,5,6,7,0,1,2]",
       "0"
      ],
      [
       "[4,5,6,7,0,1,2]",
       "3"
      ],
      [
       "[1]",
       "0"
      ]
     ]
    },
    "starter": "class Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        \n",
    "shim": "if 'search_rotated' not in globals():\n    def search_rotated(*args, **kwargs):\n        return Solution().search(*args, **kwargs)\n",
    "reference": "_reference_search_rotated = search_rotated\nclass Solution:\n    def search(self, *args, **kwargs):\n        return _reference_search_rotated(*args, **kwargs)\n",
    "solution": "def search_rotated(nums: list[int], target: int) -> int:\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[lo] <= nums[mid]:  # left half is sorted\n            if nums[lo] <= target < nums[mid]:\n                hi = mid - 1\n            else:\n                lo = mid + 1\n        else:  # right half is sorted\n            if nums[mid] < target <= nums[hi]:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n    return -1\n\n\nclass Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        return search_rotated(nums, target)\n",
    "js": "/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number}\n */\nvar search = function(nums, target) {\n    \n};\n",
    "java": "class Solution {\n    public int search(int[] nums, int target) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "median-of-two-sorted-arrays",
   "number": 4,
   "title": "Median of Two Sorted Arrays",
   "difficulty": "Hard",
   "pattern": "binary-search",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
   "summary": "Given two sorted lists, return the median of all their values combined, without merging them. The time must be logarithmic in the size of the lists.",
   "cues": [
    "two sorted arrays",
    "median in O(log(m + n))",
    "do not merge"
   ],
   "idea": "The median splits all values into a left half and a right half of equal size. Binary search how many elements of the smaller list go into the left half; the rest of the left half comes from the other list. A split is right when each side's largest left value is at most the other side's smallest right value.",
   "approaches": [
    {
     "name": "Merge and take the middle",
     "idea": "Merge both lists (or concatenate and sort), then read the middle one or two values.",
     "time": "O(m + n)",
     "space": "O(m + n)"
    },
    {
     "name": "Binary search the partition",
     "idea": "Search the cut position i in the shorter list. The cut in the longer one is j = half - i. Move i until both left values are at most both right values.",
     "time": "O(log(min(m, n)))",
     "space": "O(1)"
    }
   ],
   "starter": "def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:\n    # Return the median of the two sorted lists combined, as a float.\n    pass\n",
   "solution": "def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:\n    a, b = nums1, nums2\n    if len(a) > len(b):\n        a, b = b, a  # always cut the shorter list\n    total = len(a) + len(b)\n    half = (total + 1) // 2  # size of the left side\n    inf = float(\"inf\")\n    lo, hi = 0, len(a)\n    while lo <= hi:\n        i = (lo + hi) // 2  # elements of a on the left side\n        j = half - i  # elements of b on the left side\n        a_left = a[i - 1] if i > 0 else -inf\n        a_right = a[i] if i < len(a) else inf\n        b_left = b[j - 1] if j > 0 else -inf\n        b_right = b[j] if j < len(b) else inf\n        if a_left <= b_right and b_left <= a_right:\n            if total % 2:\n                return float(max(a_left, b_left))\n            return (max(a_left, b_left) + min(a_right, b_right)) / 2\n        if a_left > b_right:\n            hi = i - 1  # took too many from a\n        else:\n            lo = i + 1\n    raise ValueError(\"lists must be sorted\")\n",
   "tests": "\ndef _brute(a, b):\n    m = sorted(a + b)\n    n = len(m)\n    return float(m[n // 2]) if n % 2 else (m[n // 2 - 1] + m[n // 2]) / 2\n\n\ndef _random_matches():\n    import random\n    rng = random.Random(3)\n    for _ in range(300):\n        a = sorted(rng.randint(-20, 20) for _ in range(rng.randint(0, 8)))\n        b = sorted(rng.randint(-20, 20) for _ in range(rng.randint(0, 8)))\n        if not a and not b:\n            continue\n        expect(find_median_sorted_arrays(list(a), list(b)), _brute(a, b), f\"median of {a} and {b}\")\n\n\nCASES = [\n    (\"Odd total\", lambda: expect(find_median_sorted_arrays([1, 3], [2]), 2.0, \"[1, 3] and [2]\")),\n    (\"Even total\", lambda: expect(find_median_sorted_arrays([1, 2], [3, 4]), 2.5, \"[1, 2] and [3, 4]\")),\n    (\"One list empty\", lambda: expect(find_median_sorted_arrays([], [5]), 5.0, \"[] and [5]\")),\n    (\"One empty, even length other\", lambda: expect(find_median_sorted_arrays([2, 4, 6, 8], []), 5.0, \"[2, 4, 6, 8] and []\")),\n    (\"No overlap\", lambda: expect(find_median_sorted_arrays([1, 2, 3], [10, 20, 30]), 6.5, \"separate ranges\")),\n    (\"Negative numbers and duplicates\", lambda: expect(find_median_sorted_arrays([-5, -3, -3], [-3, 0]), -3.0, \"with duplicates\")),\n    (\"Matches brute force on random inputs\", _random_matches),\n    (\"Large input\", lambda: expect(find_median_sorted_arrays(list(range(0, 2_000_000, 2)), list(range(1, 2_000_001, 2))), 999_999.5, \"interleaved two-million-element lists\")),\n]\n",
   "traps": [
    "Merging the two lists. It is the obvious answer but O(m + n), and the problem asks for logarithmic time.",
    "Searching the longer list. The other cut j = half - i can go out of range; always binary search the shorter one.",
    "Mishandling the edges. When a cut is at the very start or end of a list, use minus or plus infinity for the missing neighbour."
   ],
   "followups": [
    {
     "q": "Why binary search the shorter list?",
     "a": "It keeps j = half - i inside the longer list, and the time becomes O(log(min(m, n)))."
    },
    {
     "q": "What about k sorted lists?",
     "a": "Binary search on the value, counting how many elements are at most it in each list, or merge with a heap if the lists are small."
    },
    {
     "q": "How would you find the k-th smallest of two sorted lists?",
     "a": "Compare the k/2-th elements of each list, discard the k/2 smaller ones from the list with the smaller value, and repeat with a smaller k."
    }
   ],
   "flashcards": [
    {
     "front": "Median of two sorted arrays: what do you binary search?",
     "back": "The cut position in the shorter array."
    },
    {
     "front": "Median of two sorted arrays: when is a cut correct?",
     "back": "Each left side's largest value is at most the other list's smallest right value."
    },
    {
     "front": "Median of two sorted arrays: how to handle a cut at an edge?",
     "back": "Use -infinity or +infinity for the missing neighbour."
    },
    {
     "front": "Median of two sorted arrays: even total",
     "back": "Average max(left values) and min(right values)."
    }
   ],
   "related": [
    "binary-search",
    "find-minimum-in-rotated-sorted-array",
    "find-median-from-data-stream"
   ],
   "video": "q6IEA26hvXc",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "findMedianSortedArrays",
     "params": [
      "nums1: List[int]",
      "nums2: List[int]"
     ],
     "returns": "float",
     "examples": [
      [
       "[1,3]",
       "[2]"
      ],
      [
       "[1,2]",
       "[3,4]"
      ]
     ]
    },
    "starter": "class Solution:\n    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:\n        \n",
    "shim": "if 'find_median_sorted_arrays' not in globals():\n    def find_median_sorted_arrays(*args, **kwargs):\n        return Solution().findMedianSortedArrays(*args, **kwargs)\n",
    "reference": "_reference_find_median_sorted_arrays = find_median_sorted_arrays\nclass Solution:\n    def findMedianSortedArrays(self, *args, **kwargs):\n        return _reference_find_median_sorted_arrays(*args, **kwargs)\n",
    "solution": "def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:\n    a, b = nums1, nums2\n    if len(a) > len(b):\n        a, b = b, a  # always cut the shorter list\n    total = len(a) + len(b)\n    half = (total + 1) // 2  # size of the left side\n    inf = float(\"inf\")\n    lo, hi = 0, len(a)\n    while lo <= hi:\n        i = (lo + hi) // 2  # elements of a on the left side\n        j = half - i  # elements of b on the left side\n        a_left = a[i - 1] if i > 0 else -inf\n        a_right = a[i] if i < len(a) else inf\n        b_left = b[j - 1] if j > 0 else -inf\n        b_right = b[j] if j < len(b) else inf\n        if a_left <= b_right and b_left <= a_right:\n            if total % 2:\n                return float(max(a_left, b_left))\n            return (max(a_left, b_left) + min(a_right, b_right)) / 2\n        if a_left > b_right:\n            hi = i - 1  # took too many from a\n        else:\n            lo = i + 1\n    raise ValueError(\"lists must be sorted\")\n\n\nclass Solution:\n    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:\n        return find_median_sorted_arrays(nums1, nums2)\n",
    "js": "/**\n * @param {number[]} nums1\n * @param {number[]} nums2\n * @return {number}\n */\nvar findMedianSortedArrays = function(nums1, nums2) {\n    \n};\n",
    "java": "class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "reverse-linked-list",
   "number": 206,
   "title": "Reverse Linked List",
   "difficulty": "Easy",
   "pattern": "linked-list",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/reverse-linked-list/",
   "summary": "Reverse a singly linked list so the last node becomes the head, and return the new head.",
   "cues": [
    "reverse the direction of links",
    "singly linked list, one pass",
    "in place, O(1) extra space"
   ],
   "idea": "Walk the list and flip each node's next pointer to point at the node before it. Keep a prev pointer, and save the next node before you overwrite the link so you do not lose the rest of the list.",
   "approaches": [
    {
     "name": "Copy values into a list",
     "idea": "Read all values into an array, then write them back in reverse order (or build new nodes).",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Iterative pointer flip",
     "idea": "Hold prev and curr. For each node: save curr.next, point curr.next at prev, then step both forward.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def reverse_list(head: ListNode | None) -> ListNode | None:\n    # Return the head of the reversed list.\n    pass\n",
   "solution": "def reverse_list(head: ListNode | None) -> ListNode | None:\n    prev = None\n    curr = head\n    while curr:\n        nxt = curr.next  # save before we overwrite it\n        curr.next = prev\n        prev, curr = curr, nxt\n    return prev  # prev is the old tail, the new head\n",
   "tests": "\ndef _full(head):\n    out = []\n    while head is not None:\n        out.append(head.val)\n        head = head.next\n    return out\n\n\ndef _rev(values):\n    return to_list(reverse_list(build_list(values)))\n\n\nCASES = [\n    (\"Five nodes\", lambda: expect(_rev([1, 2, 3, 4, 5]), [5, 4, 3, 2, 1], \"reverse [1, 2, 3, 4, 5]\")),\n    (\"Two nodes\", lambda: expect(_rev([1, 2]), [2, 1], \"reverse [1, 2]\")),\n    (\"One node\", lambda: expect(_rev([7]), [7], \"reverse [7]\")),\n    (\"Empty list\", lambda: expect(reverse_list(None), None, \"reverse_list(None)\")),\n    (\"Duplicates and negatives\", lambda: expect(_rev([3, -1, 3, 0]), [0, 3, -1, 3], \"reverse [3, -1, 3, 0]\")),\n    (\"Very long list\", lambda: expect(_full(reverse_list(build_list(list(range(200_000))))) == list(range(199_999, -1, -1)), True, \"reverse 200,000 nodes\")),\n]\n",
   "traps": [
    "Overwriting curr.next before saving it, which loses the rest of the list.",
    "Returning curr (which is None at the end) instead of prev.",
    "Forgetting that the old head must end up pointing at None. Starting prev as None handles that."
   ],
   "followups": [
    {
     "q": "Can you do it recursively?",
     "a": "Yes: reverse the rest of the list, then make head.next.next = head and head.next = None. It uses O(n) call stack, so it can overflow on long lists."
    },
    {
     "q": "How would you reverse only positions left to right?",
     "a": "Walk to the node before left, reverse the next (right - left + 1) nodes with the same flip, then reconnect both ends. Use a dummy node for the left = 1 case."
    },
    {
     "q": "How would you reverse in groups of k?",
     "a": "Check k nodes exist, reverse that group, link it to the result of the rest, and repeat. Leave a short final group as it is."
    }
   ],
   "flashcards": [
    {
     "front": "Reverse linked list: what three pointers do you keep?",
     "back": "prev, curr, and a saved next."
    },
    {
     "front": "Reverse linked list: what must you do before curr.next = prev?",
     "back": "Save curr.next, or you lose the rest of the list."
    },
    {
     "front": "Reverse linked list: what do you return?",
     "back": "prev, the last node visited."
    }
   ],
   "related": [
    "reorder-list",
    "merge-two-sorted-lists",
    "linked-list-cycle"
   ],
   "video": "G0_I-ZF0S38",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "reverseList",
     "params": [
      "head: Optional[ListNode]"
     ],
     "returns": "Optional[ListNode]",
     "examples": [
      [
       "[1,2,3,4,5]"
      ],
      [
       "[1,2]"
      ],
      [
       "[]"
      ]
     ]
    },
    "starter": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        \n",
    "shim": "if 'reverse_list' not in globals():\n    def reverse_list(*args, **kwargs):\n        return Solution().reverseList(*args, **kwargs)\n",
    "reference": "_reference_reverse_list = reverse_list\nclass Solution:\n    def reverseList(self, *args, **kwargs):\n        return _reference_reverse_list(*args, **kwargs)\n",
    "solution": "def reverse_list(head: ListNode | None) -> ListNode | None:\n    prev = None\n    curr = head\n    while curr:\n        nxt = curr.next  # save before we overwrite it\n        curr.next = prev\n        prev, curr = curr, nxt\n    return prev  # prev is the old tail, the new head\n\n\nclass Solution:\n    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        return reverse_list(head)\n",
    "js": "/**\n * Definition for singly-linked list.\n * function ListNode(val, next) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.next = (next===undefined ? null : next)\n * }\n */\n/**\n * @param {ListNode} head\n * @return {ListNode}\n */\nvar reverseList = function(head) {\n    \n};\n",
    "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode reverseList(ListNode head) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "merge-two-sorted-lists",
   "number": 21,
   "title": "Merge Two Sorted Lists",
   "difficulty": "Easy",
   "pattern": "linked-list",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/merge-two-sorted-lists/",
   "summary": "Given the heads of two sorted linked lists, join them into one sorted list by relinking the existing nodes, and return its head.",
   "cues": [
    "two sorted lists",
    "merge into one sorted list",
    "splice the nodes, do not copy"
   ],
   "idea": "Keep a pointer on the front of each list. Repeatedly attach the smaller front node to the result and advance that list. When one list runs out, attach the rest of the other. A dummy head node removes the special case for the first node.",
   "approaches": [
    {
     "name": "Collect and sort",
     "idea": "Put all values in an array, sort it, and build a new list.",
     "time": "O((m + n) log(m + n))",
     "space": "O(m + n)"
    },
    {
     "name": "Two pointers with a dummy node",
     "idea": "Compare the two fronts, link the smaller, advance it. Link the leftover list at the end.",
     "time": "O(m + n)",
     "space": "O(1)"
    }
   ],
   "starter": "def merge_two_lists(list1: ListNode | None, list2: ListNode | None) -> ListNode | None:\n    # Return the head of the merged sorted list.\n    pass\n",
   "solution": "def merge_two_lists(list1: ListNode | None, list2: ListNode | None) -> ListNode | None:\n    dummy = tail = ListNode()\n    while list1 and list2:\n        if list2.val < list1.val:\n            tail.next, list2 = list2, list2.next\n        else:  # ties take from list1, which keeps the merge stable\n            tail.next, list1 = list1, list1.next\n        tail = tail.next\n    tail.next = list1 or list2  # attach whichever list still has nodes\n    return dummy.next\n",
   "tests": "\ndef _full(head):\n    out = []\n    while head is not None:\n        out.append(head.val)\n        head = head.next\n    return out\n\n\ndef _merge(a, b):\n    return to_list(merge_two_lists(build_list(a), build_list(b)))\n\n\nCASES = [\n    (\"Interleaved\", lambda: expect(_merge([1, 2, 4], [1, 3, 4]), [1, 1, 2, 3, 4, 4], \"merge [1, 2, 4] and [1, 3, 4]\")),\n    (\"Both empty\", lambda: expect(merge_two_lists(None, None), None, \"merge two empty lists\")),\n    (\"First empty\", lambda: expect(_merge([], [0]), [0], \"merge [] and [0]\")),\n    (\"Second empty\", lambda: expect(_merge([5, 6], []), [5, 6], \"merge [5, 6] and []\")),\n    (\"One list entirely smaller\", lambda: expect(_merge([1, 2, 3], [7, 8]), [1, 2, 3, 7, 8], \"no interleaving\")),\n    (\"Negatives and duplicates\", lambda: expect(_merge([-3, -3, 0], [-3, 2]), [-3, -3, -3, 0, 2], \"negatives\")),\n    (\"Long lists\", lambda: expect(_full(merge_two_lists(build_list(list(range(0, 400_000, 2))), build_list(list(range(1, 400_000, 2))))) == list(range(400_000)), True, \"merge two 200,000-node lists\")),\n]\n",
   "traps": [
    "Forgetting to attach the leftover nodes of the longer list after the loop.",
    "Not using a dummy node, then writing special-case code for which list supplies the head.",
    "Building new nodes instead of relinking. It works but uses extra memory the problem does not need."
   ],
   "followups": [
    {
     "q": "Can you do it recursively?",
     "a": "Yes: pick the smaller head, and set its next to the merge of the rest. Clean, but O(m + n) stack depth, so long lists overflow."
    },
    {
     "q": "How would you merge k sorted lists?",
     "a": "Use a min-heap of the k current heads, or merge pairs in rounds (divide and conquer). Both are O(N log k)."
    },
    {
     "q": "What if the lists are sorted in descending order?",
     "a": "Flip the comparison. Or reverse each list first if you need ascending output."
    }
   ],
   "flashcards": [
    {
     "front": "Merge two sorted lists: why a dummy node?",
     "back": "It gives the result a starting point so the first node needs no special case."
    },
    {
     "front": "Merge two sorted lists: what happens after the loop?",
     "back": "tail.next = whichever list still has nodes."
    },
    {
     "front": "Merge two sorted lists: time and space",
     "back": "O(m + n) time, O(1) extra space by relinking."
    }
   ],
   "related": [
    "merge-k-sorted-lists",
    "reverse-linked-list",
    "add-two-numbers"
   ],
   "video": "XIdigk956u0",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "mergeTwoLists",
     "params": [
      "list1: Optional[ListNode]",
      "list2: Optional[ListNode]"
     ],
     "returns": "Optional[ListNode]",
     "examples": [
      [
       "[1,2,4]",
       "[1,3,4]"
      ],
      [
       "[]",
       "[]"
      ],
      [
       "[]",
       "[0]"
      ]
     ]
    },
    "starter": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:\n        \n",
    "shim": "if 'merge_two_lists' not in globals():\n    def merge_two_lists(*args, **kwargs):\n        return Solution().mergeTwoLists(*args, **kwargs)\n",
    "reference": "_reference_merge_two_lists = merge_two_lists\nclass Solution:\n    def mergeTwoLists(self, *args, **kwargs):\n        return _reference_merge_two_lists(*args, **kwargs)\n",
    "solution": "def merge_two_lists(list1: ListNode | None, list2: ListNode | None) -> ListNode | None:\n    dummy = tail = ListNode()\n    while list1 and list2:\n        if list2.val < list1.val:\n            tail.next, list2 = list2, list2.next\n        else:  # ties take from list1, which keeps the merge stable\n            tail.next, list1 = list1, list1.next\n        tail = tail.next\n    tail.next = list1 or list2  # attach whichever list still has nodes\n    return dummy.next\n\n\nclass Solution:\n    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:\n        return merge_two_lists(list1, list2)\n",
    "js": "/**\n * Definition for singly-linked list.\n * function ListNode(val, next) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.next = (next===undefined ? null : next)\n * }\n */\n/**\n * @param {ListNode} list1\n * @param {ListNode} list2\n * @return {ListNode}\n */\nvar mergeTwoLists = function(list1, list2) {\n    \n};\n",
    "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "linked-list-cycle",
   "number": 141,
   "title": "Linked List Cycle",
   "difficulty": "Easy",
   "pattern": "linked-list",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/linked-list-cycle/",
   "summary": "Given the head of a linked list, say whether following next pointers ever loops back to a node already visited.",
   "cues": [
    "does the list loop back",
    "detect a cycle",
    "O(1) extra space"
   ],
   "idea": "Move two pointers: slow by one step, fast by two. If there is a cycle, fast eventually laps slow and they meet. If there is none, fast reaches the end of the list.",
   "approaches": [
    {
     "name": "Remember visited nodes",
     "idea": "Put each node in a set; if you see one again, there is a cycle.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Slow and fast pointers",
     "idea": "Slow moves one step and fast moves two. They meet if and only if there is a cycle.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def has_cycle(head: ListNode | None) -> bool:\n    # Return True if the list contains a cycle.\n    pass\n",
   "solution": "def has_cycle(head: ListNode | None) -> bool:\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow is fast:\n            return True\n    return False\n",
   "tests": "\ndef _nodes(values):\n    head = build_list(values)\n    out, node = [], head\n    while node:\n        out.append(node)\n        node = node.next\n    return head, out\n\n\ndef _make(values, link_to):\n    # Link the tail back to the node at index link_to, or leave it open if link_to is None.\n    head, nodes = _nodes(values)\n    if link_to is not None:\n        nodes[-1].next = nodes[link_to]\n    return head\n\n\nCASES = [\n    (\"Tail links back to the middle\", lambda: expect(has_cycle(_make([3, 2, 0, -4], 1)), True, \"cycle back to index 1\")),\n    (\"Tail links back to the head\", lambda: expect(has_cycle(_make([1, 2], 0)), True, \"cycle back to index 0\")),\n    (\"One node pointing at itself\", lambda: expect(has_cycle(_make([1], 0)), True, \"self loop\")),\n    (\"One node, no cycle\", lambda: expect(has_cycle(_make([1], None)), False, \"single node\")),\n    (\"Empty list\", lambda: expect(has_cycle(None), False, \"has_cycle(None)\")),\n    (\"Plain list, no cycle\", lambda: expect(has_cycle(_make([1, 2, 3, 4, 5], None)), False, \"no cycle\")),\n    (\"Long list with a cycle at the very end\", lambda: expect(has_cycle(_make(list(range(200_000)), 199_998)), True, \"200,000 nodes, loop of two\")),\n    (\"Long list, no cycle\", lambda: expect(has_cycle(_make(list(range(200_000)), None)), False, \"200,000 nodes, no loop\")),\n]\n",
   "traps": [
    "Checking only fast.next.next without first checking fast.next. When the list has an odd length, that raises an error on None.",
    "Comparing values instead of nodes. Two different nodes can hold the same value; compare with is.",
    "Starting slow and fast at different places and then checking equality before the first move, which makes a one-node list look like a cycle."
   ],
   "followups": [
    {
     "q": "How do you find where the cycle starts?",
     "a": "After slow and fast meet, put one pointer back at the head and move both one step at a time. They meet at the start of the cycle (Linked List Cycle II)."
    },
    {
     "q": "How do you find the length of the cycle?",
     "a": "After they meet, keep one pointer still and move the other until it returns, counting steps."
    },
    {
     "q": "Why do the pointers always meet inside a cycle?",
     "a": "Each step the gap between them shrinks by one, so it must reach zero; fast cannot jump over slow."
    }
   ],
   "flashcards": [
    {
     "front": "Cycle detection: what are the two pointers?",
     "back": "Slow moves 1 step, fast moves 2 steps."
    },
    {
     "front": "Cycle detection: loop condition and why",
     "back": "while fast and fast.next, so fast.next.next never touches None."
    },
    {
     "front": "Cycle detection: why do they always meet?",
     "back": "The gap shrinks by one each step, so it hits zero."
    },
    {
     "front": "Cycle detection: space cost versus a visited set",
     "back": "O(1) instead of O(n)."
    }
   ],
   "related": [
    "reverse-linked-list",
    "reorder-list",
    "remove-nth-node-from-end-of-list"
   ],
   "video": "gBTe7lFR3vc",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "hasCycle",
     "params": [
      "head: Optional[ListNode]"
     ],
     "returns": "bool",
     "examples": [
      [
       "[3,2,0,-4]",
       "1"
      ],
      [
       "[1,2]",
       "0"
      ],
      [
       "[1]",
       "-1"
      ]
     ],
     "driver": "def drive(ns, args):\n    values, pos = args\n    head = ns['build_list'](values)\n    if pos >= 0 and head:\n        tail, target, i = head, None, 0\n        node = head\n        while node:\n            if i == pos:\n                target = node\n            tail, node, i = node, node.next, i + 1\n        tail.next = target\n    return ns['Solution']().hasCycle(head)\n",
     "argnames": [
      "head",
      "pos"
     ]
    },
    "starter": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def hasCycle(self, head: Optional[ListNode]) -> bool:\n        \n",
    "shim": "if 'has_cycle' not in globals():\n    def has_cycle(*args, **kwargs):\n        return Solution().hasCycle(*args, **kwargs)\n",
    "reference": "_reference_has_cycle = has_cycle\nclass Solution:\n    def hasCycle(self, *args, **kwargs):\n        return _reference_has_cycle(*args, **kwargs)\n",
    "solution": "def has_cycle(head: ListNode | None) -> bool:\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow is fast:\n            return True\n    return False\n\n\nclass Solution:\n    def hasCycle(self, head: Optional[ListNode]) -> bool:\n        return has_cycle(head)\n"
   }
  },
  {
   "slug": "reorder-list",
   "number": 143,
   "title": "Reorder List",
   "difficulty": "Medium",
   "pattern": "linked-list",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/reorder-list/",
   "summary": "Rearrange a linked list in place from L0, L1, ..., Ln into L0, Ln, L1, Ln-1, L2, and so on, taking alternately from the front and the back. Change the links, not the values.",
   "cues": [
    "alternate between the front and the back",
    "in place, singly linked",
    "you cannot index backwards"
   ],
   "idea": "Do three small steps you already know. Find the middle with slow and fast pointers. Reverse the second half. Then weave the two halves together, one node from each in turn.",
   "approaches": [
    {
     "name": "Copy nodes into an array",
     "idea": "Store all nodes in a list, then use two indexes from the ends to relink them in the new order.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Find middle, reverse second half, merge",
     "idea": "Split at the middle with slow and fast, reverse the second half in place, then interleave the halves.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def reorder_list(head: ListNode | None) -> None:\n    # Reorder in place to L0, Ln, L1, Ln-1, ... Return nothing.\n    pass\n",
   "solution": "def reorder_list(head: ListNode | None) -> None:\n    if not head or not head.next:\n        return\n    # 1. find the middle\n    slow, fast = head, head\n    while fast.next and fast.next.next:\n        slow = slow.next\n        fast = fast.next.next\n    # 2. reverse the second half and cut the list in two\n    prev, curr = None, slow.next\n    slow.next = None\n    while curr:\n        nxt = curr.next\n        curr.next = prev\n        prev, curr = curr, nxt\n    # 3. weave: one node from the front half, one from the reversed half\n    first, second = head, prev\n    while second:\n        a, b = first.next, second.next\n        first.next = second\n        second.next = a\n        first, second = a, b\n",
   "tests": "\ndef _full(head):\n    out = []\n    while head is not None:\n        out.append(head.val)\n        head = head.next\n    return out\n\n\ndef _reorder(values):\n    head = build_list(values)\n    result = reorder_list(head)\n    return result, to_list(head)\n\n\ndef _long():\n    n = 100_000\n    head = build_list(list(range(1, n + 1)))\n    reorder_list(head)\n    got = _full(head)\n    want = [x for i in range(n // 2) for x in (i + 1, n - i)]\n    expect(got == want, True, \"100,000 nodes reordered\")\n\n\nCASES = [\n    (\"Four nodes\", lambda: expect(_reorder([1, 2, 3, 4])[1], [1, 4, 2, 3], \"reorder [1, 2, 3, 4]\")),\n    (\"Five nodes\", lambda: expect(_reorder([1, 2, 3, 4, 5])[1], [1, 5, 2, 4, 3], \"reorder [1, 2, 3, 4, 5]\")),\n    (\"Empty list\", lambda: expect(reorder_list(None), None, \"reorder_list(None)\")),\n    (\"One node\", lambda: expect(_reorder([9])[1], [9], \"reorder [9]\")),\n    (\"Two nodes\", lambda: expect(_reorder([1, 2])[1], [1, 2], \"reorder [1, 2]\")),\n    (\"Three nodes\", lambda: expect(_reorder([1, 2, 3])[1], [1, 3, 2], \"reorder [1, 2, 3]\")),\n    (\"Returns nothing\", lambda: expect(_reorder([1, 2, 3, 4])[0], None, \"return value\")),\n    (\"Long list\", _long),\n]\n",
   "traps": [
    "Not cutting the list in two before reversing. The first half still points into the reversed half and you get a cycle.",
    "Picking the wrong middle for even lengths. With fast.next and fast.next.next as the loop test, slow stops at the end of the first half, which is what you want.",
    "Saving the next pointers too late while weaving, which loses nodes. Save both before relinking."
   ],
   "followups": [
    {
     "q": "Why not just use an array of nodes?",
     "a": "It works and is easy, but costs O(n) space. The three-step version is O(1) space, which is usually the point of the question."
    },
    {
     "q": "Can you do it recursively?",
     "a": "Yes: relink head with the tail, then recurse on the middle. It needs O(n) stack and a way to reach the tail, so it is rarely better."
    },
    {
     "q": "Which smaller problems does this combine?",
     "a": "Middle of the Linked List, Reverse Linked List, and a merge of two lists that alternates."
    }
   ],
   "flashcards": [
    {
     "front": "Reorder list: what are the three steps?",
     "back": "Find the middle, reverse the second half, interleave the halves."
    },
    {
     "front": "Reorder list: what must you do to the first half before reversing the second?",
     "back": "Cut it: set slow.next = None."
    },
    {
     "front": "Reorder list: space complexity of the best approach",
     "back": "O(1), all pointer changes in place."
    }
   ],
   "related": [
    "reverse-linked-list",
    "linked-list-cycle",
    "merge-two-sorted-lists"
   ],
   "video": "S5bfdUTrKLM",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "reorderList",
     "params": [
      "head: Optional[ListNode]"
     ],
     "returns": "None",
     "examples": [
      [
       "[1,2,3,4]"
      ],
      [
       "[1,2,3,4,5]"
      ]
     ],
     "inplace": 0
    },
    "starter": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n# Do not return anything, modify head in-place instead.\n\nclass Solution:\n    def reorderList(self, head: Optional[ListNode]) -> None:\n        \n",
    "shim": "if 'reorder_list' not in globals():\n    def reorder_list(*args, **kwargs):\n        return Solution().reorderList(*args, **kwargs)\n",
    "reference": "_reference_reorder_list = reorder_list\nclass Solution:\n    def reorderList(self, *args, **kwargs):\n        return _reference_reorder_list(*args, **kwargs)\n",
    "solution": "def reorder_list(head: ListNode | None) -> None:\n    if not head or not head.next:\n        return\n    # 1. find the middle\n    slow, fast = head, head\n    while fast.next and fast.next.next:\n        slow = slow.next\n        fast = fast.next.next\n    # 2. reverse the second half and cut the list in two\n    prev, curr = None, slow.next\n    slow.next = None\n    while curr:\n        nxt = curr.next\n        curr.next = prev\n        prev, curr = curr, nxt\n    # 3. weave: one node from the front half, one from the reversed half\n    first, second = head, prev\n    while second:\n        a, b = first.next, second.next\n        first.next = second\n        second.next = a\n        first, second = a, b\n\n\nclass Solution:\n    def reorderList(self, head: Optional[ListNode]) -> None:\n        return reorder_list(head)\n",
    "js": "/**\n * Definition for singly-linked list.\n * function ListNode(val, next) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.next = (next===undefined ? null : next)\n * }\n */\n/**\n * @param {ListNode} head\n * @return {void} Do not return anything, modify the input in-place instead.\n */\nvar reorderList = function(head) {\n    \n};\n",
    "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public void reorderList(ListNode head) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "remove-nth-node-from-end-of-list",
   "number": 19,
   "title": "Remove Nth Node From End of List",
   "difficulty": "Medium",
   "pattern": "linked-list",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
   "summary": "Remove the n-th node counted from the end of a linked list, and return the head of the list. Try to do it in one pass.",
   "cues": [
    "n-th from the end",
    "one pass over a singly linked list",
    "you do not know the length up front"
   ],
   "idea": "Start two pointers on a dummy node in front of the head. Move the fast one n + 1 steps ahead, then move both together until fast falls off the end. Now slow sits just before the node to delete, so skip it. The dummy node handles removing the head.",
   "approaches": [
    {
     "name": "Two passes",
     "idea": "Count the length first, then walk length - n steps and unlink the next node.",
     "time": "O(L)",
     "space": "O(1)"
    },
    {
     "name": "Two pointers with a gap",
     "idea": "Keep fast n steps ahead of slow. When fast reaches the end, slow is right before the target.",
     "time": "O(L), one pass",
     "space": "O(1)"
    }
   ],
   "starter": "def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:\n    # Remove the n-th node from the end and return the head.\n    pass\n",
   "solution": "def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:\n    dummy = ListNode(0, head)  # lets us delete the real head without a special case\n    slow = fast = dummy\n    for _ in range(n + 1):  # open a gap of n nodes between slow and the target\n        fast = fast.next\n    while fast:\n        slow = slow.next\n        fast = fast.next\n    slow.next = slow.next.next\n    return dummy.next\n",
   "tests": "\ndef _full(head):\n    out = []\n    while head is not None:\n        out.append(head.val)\n        head = head.next\n    return out\n\n\ndef _remove(values, n):\n    return to_list(remove_nth_from_end(build_list(values), n))\n\n\nCASES = [\n    (\"Middle node\", lambda: expect(_remove([1, 2, 3, 4, 5], 2), [1, 2, 3, 5], \"remove 2nd from end of [1, 2, 3, 4, 5]\")),\n    (\"Last node\", lambda: expect(_remove([1, 2, 3], 1), [1, 2], \"remove 1st from end of [1, 2, 3]\")),\n    (\"The head\", lambda: expect(_remove([1, 2, 3], 3), [2, 3], \"remove 3rd from end of [1, 2, 3]\")),\n    (\"Only node\", lambda: expect(remove_nth_from_end(build_list([1]), 1), None, \"remove from [1]\")),\n    (\"Two nodes, remove head\", lambda: expect(_remove([1, 2], 2), [2], \"remove 2nd from end of [1, 2]\")),\n    (\"Two nodes, remove tail\", lambda: expect(_remove([1, 2], 1), [1], \"remove 1st from end of [1, 2]\")),\n    (\"Duplicates remove by position\", lambda: expect(_remove([5, 5, 5, 5], 2), [5, 5, 5], \"remove by position\")),\n    (\"Long list\", lambda: expect(_full(remove_nth_from_end(build_list(list(range(200_000))), 100_000)) == list(range(100_000)) + list(range(100_001, 200_000)), True, \"remove middle of 200,000 nodes\")),\n]\n",
   "traps": [
    "Removing the head. Without a dummy node, slow has no node before it and the code needs a special case.",
    "Off by one in the gap. Slow must stop one node before the target, so fast starts n + 1 steps ahead of slow (from the dummy).",
    "Deleting by value. The list can hold duplicates, so remove the node at the position, not the first node with that value."
   ],
   "followups": [
    {
     "q": "Why does the gap trick work?",
     "a": "The two pointers stay n + 1 nodes apart. When fast is past the last node, slow is exactly n + 1 nodes from the end, which is the node before the target."
    },
    {
     "q": "What if n can be larger than the list?",
     "a": "Check while advancing fast: if it becomes None before n steps, n is too big, so return the list unchanged (or raise)."
    },
    {
     "q": "How would you return the n-th node from the end instead of deleting it?",
     "a": "Same gap with no dummy: advance fast n steps, then move both until fast is None. Slow is on the n-th from the end."
    }
   ],
   "flashcards": [
    {
     "front": "Remove n-th from end: why a dummy node?",
     "back": "So removing the head needs no special case."
    },
    {
     "front": "Remove n-th from end: how far ahead does fast start?",
     "back": "n + 1 steps ahead of slow, with both beginning at the dummy."
    },
    {
     "front": "Remove n-th from end: where is slow when fast is None?",
     "back": "On the node just before the one to delete."
    },
    {
     "front": "Cue: 'n-th from the end, one pass'",
     "back": "Two pointers with a fixed gap."
    }
   ],
   "related": [
    "linked-list-cycle",
    "reorder-list",
    "reverse-linked-list"
   ],
   "video": "XVuQxVej6y8",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "removeNthFromEnd",
     "params": [
      "head: Optional[ListNode]",
      "n: int"
     ],
     "returns": "Optional[ListNode]",
     "examples": [
      [
       "[1,2,3,4,5]",
       "2"
      ],
      [
       "[1]",
       "1"
      ],
      [
       "[1,2]",
       "1"
      ]
     ]
    },
    "starter": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:\n        \n",
    "shim": "if 'remove_nth_from_end' not in globals():\n    def remove_nth_from_end(*args, **kwargs):\n        return Solution().removeNthFromEnd(*args, **kwargs)\n",
    "reference": "_reference_remove_nth_from_end = remove_nth_from_end\nclass Solution:\n    def removeNthFromEnd(self, *args, **kwargs):\n        return _reference_remove_nth_from_end(*args, **kwargs)\n",
    "solution": "def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:\n    dummy = ListNode(0, head)  # lets us delete the real head without a special case\n    slow = fast = dummy\n    for _ in range(n + 1):  # open a gap of n nodes between slow and the target\n        fast = fast.next\n    while fast:\n        slow = slow.next\n        fast = fast.next\n    slow.next = slow.next.next\n    return dummy.next\n\n\nclass Solution:\n    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:\n        return remove_nth_from_end(head, n)\n",
    "js": "/**\n * Definition for singly-linked list.\n * function ListNode(val, next) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.next = (next===undefined ? null : next)\n * }\n */\n/**\n * @param {ListNode} head\n * @param {number} n\n * @return {ListNode}\n */\nvar removeNthFromEnd = function(head, n) {\n    \n};\n",
    "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "add-two-numbers",
   "number": 2,
   "title": "Add Two Numbers",
   "difficulty": "Medium",
   "pattern": "linked-list",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/add-two-numbers/",
   "summary": "Two non-negative numbers are stored as linked lists of digits, least significant digit first. Add them and return the sum in the same form.",
   "cues": [
    "digits stored in reverse order",
    "add two numbers that do not fit in an int",
    "carry from one digit to the next"
   ],
   "idea": "Because the lowest digit comes first, you can add the way you do on paper: walk both lists together, add the two digits plus the carry, keep the last digit, and carry the rest. Keep going while either list or a carry remains. A dummy head keeps the output building simple.",
   "approaches": [
    {
     "name": "Convert to integers",
     "idea": "Turn each list into an integer, add, and rebuild a list. Simple in Python, but it is the thing the problem is meant to avoid and it fails in languages with fixed-size integers.",
     "time": "O(m + n)",
     "space": "O(m + n)"
    },
    {
     "name": "Digit by digit with a carry",
     "idea": "Walk both lists, sum = a + b + carry, append sum % 10, carry = sum // 10.",
     "time": "O(max(m, n))",
     "space": "O(1) beyond the output"
    }
   ],
   "starter": "def add_two_numbers(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:\n    # Digits are stored least significant first. Return the sum in the same form.\n    pass\n",
   "solution": "def add_two_numbers(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:\n    dummy = tail = ListNode()\n    carry = 0\n    while l1 or l2 or carry:  # a leftover carry still needs a node\n        total = carry\n        if l1:\n            total += l1.val\n            l1 = l1.next\n        if l2:\n            total += l2.val\n            l2 = l2.next\n        carry, digit = divmod(total, 10)\n        tail.next = ListNode(digit)\n        tail = tail.next\n    return dummy.next\n",
   "tests": "\ndef _full(head):\n    out = []\n    while head is not None:\n        out.append(head.val)\n        head = head.next\n    return out\n\n\ndef _add(a, b):\n    return to_list(add_two_numbers(build_list(a), build_list(b)))\n\n\nCASES = [\n    (\"Carry across digits\", lambda: expect(_add([2, 4, 3], [5, 6, 4]), [7, 0, 8], \"342 + 465\")),\n    (\"Both zero\", lambda: expect(_add([0], [0]), [0], \"0 + 0\")),\n    (\"Final carry adds a node\", lambda: expect(_add([9, 9, 9, 9, 9, 9, 9], [9, 9, 9, 9]), [8, 9, 9, 9, 0, 0, 0, 1], \"9999999 + 9999\")),\n    (\"Different lengths\", lambda: expect(_add([1], [9, 9]), [0, 0, 1], \"1 + 99\")),\n    (\"One number is zero\", lambda: expect(_add([5, 6], [0]), [5, 6], \"65 + 0\")),\n    (\"Single digits that carry\", lambda: expect(_add([5], [5]), [0, 1], \"5 + 5\")),\n    (\"Does not need an int\", lambda: expect(_full(add_two_numbers(build_list([1] * 50_000), build_list([9] * 50_000))) == [0] + [1] * 49_999 + [1], True, \"50,000 digit numbers\")),\n]\n",
   "traps": [
    "Dropping the final carry. 5 + 5 needs a second node for the 1, so the loop must continue while carry is non-zero.",
    "Stopping when the shorter list ends. Treat a missing digit as 0 and keep going until both lists and the carry are done.",
    "Reversing the lists first. They are already least significant first, which is exactly what makes digit-by-digit addition easy."
   ],
   "followups": [
    {
     "q": "What if the digits are stored most significant first (Add Two Numbers II)?",
     "a": "Push each list's digits onto a stack, then pop to add from the least significant end, building the result by prepending nodes. Or reverse both lists first."
    },
    {
     "q": "Why not convert to an integer?",
     "a": "In Python it works, but in most languages the numbers overflow, and the interviewer wants to see the carry logic."
    },
    {
     "q": "How would you subtract instead?",
     "a": "Same walk with a borrow instead of a carry, after making sure the larger number is first."
    }
   ],
   "flashcards": [
    {
     "front": "Add Two Numbers: why is the reverse order convenient?",
     "back": "You start at the least significant digit, exactly where addition starts."
    },
    {
     "front": "Add Two Numbers: loop condition",
     "back": "While l1 or l2 or carry is non-zero."
    },
    {
     "front": "Add Two Numbers: how to get the digit and the new carry",
     "back": "carry, digit = divmod(l1_digit + l2_digit + carry, 10)."
    }
   ],
   "related": [
    "merge-two-sorted-lists",
    "reverse-linked-list",
    "remove-nth-node-from-end-of-list"
   ],
   "video": "wgFPrzTjm7s",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "addTwoNumbers",
     "params": [
      "l1: Optional[ListNode]",
      "l2: Optional[ListNode]"
     ],
     "returns": "Optional[ListNode]",
     "examples": [
      [
       "[2,4,3]",
       "[5,6,4]"
      ],
      [
       "[0]",
       "[0]"
      ],
      [
       "[9,9,9,9,9,9,9]",
       "[9,9,9,9]"
      ]
     ]
    },
    "starter": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:\n        \n",
    "shim": "if 'add_two_numbers' not in globals():\n    def add_two_numbers(*args, **kwargs):\n        return Solution().addTwoNumbers(*args, **kwargs)\n",
    "reference": "_reference_add_two_numbers = add_two_numbers\nclass Solution:\n    def addTwoNumbers(self, *args, **kwargs):\n        return _reference_add_two_numbers(*args, **kwargs)\n",
    "solution": "def add_two_numbers(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:\n    dummy = tail = ListNode()\n    carry = 0\n    while l1 or l2 or carry:  # a leftover carry still needs a node\n        total = carry\n        if l1:\n            total += l1.val\n            l1 = l1.next\n        if l2:\n            total += l2.val\n            l2 = l2.next\n        carry, digit = divmod(total, 10)\n        tail.next = ListNode(digit)\n        tail = tail.next\n    return dummy.next\n\n\nclass Solution:\n    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:\n        return add_two_numbers(l1, l2)\n",
    "js": "/**\n * Definition for singly-linked list.\n * function ListNode(val, next) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.next = (next===undefined ? null : next)\n * }\n */\n/**\n * @param {ListNode} l1\n * @param {ListNode} l2\n * @return {ListNode}\n */\nvar addTwoNumbers = function(l1, l2) {\n    \n};\n",
    "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "lru-cache",
   "number": 146,
   "title": "LRU Cache",
   "difficulty": "Medium",
   "pattern": "linked-list",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/lru-cache/",
   "summary": "Build a fixed-size cache with get and put that both run in constant time. When it is full, putting a new key throws out the key that was used least recently.",
   "cues": [
    "get and put in O(1)",
    "evict the least recently used",
    "a fixed capacity"
   ],
   "idea": "A dictionary finds a key in O(1); a doubly linked list keeps keys in order of use and can move or remove any node in O(1). Together: the dictionary points at list nodes, the most recent use goes to the front, and eviction takes from the back.",
   "approaches": [
    {
     "name": "Dictionary plus a list of keys",
     "idea": "Keep keys in a Python list in order of use; moving a key means removing it from the middle.",
     "time": "O(n) per call",
     "space": "O(capacity)"
    },
    {
     "name": "Dictionary plus doubly linked list",
     "idea": "Dictionary maps key to node; sentinel head and tail make moving and removing nodes O(1).",
     "time": "O(1) per call",
     "space": "O(capacity)"
    }
   ],
   "starter": "class LRUCache:\n    def __init__(self, capacity: int):\n        pass\n\n    def get(self, key: int) -> int:\n        # Return the value, or -1 if the key is missing. Counts as a use.\n        pass\n\n    def put(self, key: int, value: int) -> None:\n        # Insert or update. If over capacity, remove the least recently used key.\n        pass\n",
   "solution": "class _Node:\n    __slots__ = (\"key\", \"val\", \"prev\", \"next\")\n\n    def __init__(self, key=0, val=0):\n        self.key, self.val = key, val\n        self.prev = self.next = None\n\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.capacity = capacity\n        self.nodes = {}\n        self.head, self.tail = _Node(), _Node()  # sentinels: head.next is newest\n        self.head.next, self.tail.prev = self.tail, self.head\n\n    def _unlink(self, node):\n        node.prev.next, node.next.prev = node.next, node.prev\n\n    def _push_front(self, node):\n        node.prev, node.next = self.head, self.head.next\n        self.head.next.prev = node\n        self.head.next = node\n\n    def get(self, key: int) -> int:\n        node = self.nodes.get(key)\n        if node is None:\n            return -1\n        self._unlink(node)\n        self._push_front(node)\n        return node.val\n\n    def put(self, key: int, value: int) -> None:\n        node = self.nodes.get(key)\n        if node is not None:\n            node.val = value\n            self._unlink(node)\n        else:\n            node = _Node(key, value)\n            self.nodes[key] = node\n            if len(self.nodes) > self.capacity:\n                oldest = self.tail.prev\n                self._unlink(oldest)\n                del self.nodes[oldest.key]\n        self._push_front(node)\n",
   "tests": "\ndef _run(capacity, ops):\n    cache, out = LRUCache(capacity), []\n    for op in ops:\n        if op[0] == \"get\":\n            out.append(cache.get(op[1]))\n        else:\n            cache.put(op[1], op[2])\n    return out\n\n\ndef _many():\n    cache = LRUCache(1000)\n    for i in range(50_000):\n        cache.put(i, i)\n    expect([cache.get(48_999), cache.get(49_000), cache.get(49_999)], [-1, 49_000, 49_999], \"gets after 50,000 puts\")\n\n\nCASES = [\n    (\"The usual example\", lambda: expect(_run(2, [(\"put\", 1, 1), (\"put\", 2, 2), (\"get\", 1), (\"put\", 3, 3), (\"get\", 2), (\"put\", 4, 4), (\"get\", 1), (\"get\", 3), (\"get\", 4)]), [1, -1, -1, 3, 4], \"gets\")),\n    (\"A get counts as a use\", lambda: expect(_run(2, [(\"put\", 1, 1), (\"put\", 2, 2), (\"get\", 1), (\"put\", 3, 3), (\"get\", 1), (\"get\", 2)]), [1, 1, -1], \"gets\")),\n    (\"Updating a key doesn't evict\", lambda: expect(_run(2, [(\"put\", 1, 1), (\"put\", 2, 2), (\"put\", 1, 10), (\"get\", 1), (\"get\", 2)]), [10, 2], \"gets\")),\n    (\"Capacity of one\", lambda: expect(_run(1, [(\"put\", 1, 1), (\"put\", 2, 2), (\"get\", 1), (\"get\", 2)]), [-1, 2], \"gets\")),\n    (\"Missing key\", lambda: expect(_run(3, [(\"get\", 7)]), [-1], \"gets\")),\n    (\"Many operations stay fast\", _many),\n]\n",
   "traps": [
    "Forgetting that get also moves the key to the front.",
    "Updating an existing key's value without moving it, or evicting when the key was already there.",
    "Without sentinel head and tail nodes, every unlink needs special cases for the ends."
   ],
   "followups": [
    {
     "q": "Can you do it with the standard library?",
     "a": "Yes: collections.OrderedDict with move_to_end(key) on use and popitem(last=False) to evict. Say so, then show you can build the list yourself."
    },
    {
     "q": "How would you make it safe for many threads?",
     "a": "One lock around get and put is simplest; for more throughput, split keys into shards, each with its own lock and list."
    },
    {
     "q": "What changes for least frequently used (LFU)?",
     "a": "Track a use count per key and a list per count, plus the current minimum count, to stay O(1)."
    }
   ],
   "flashcards": [
    {
     "front": "LRU cache: which two structures, and why each?",
     "back": "A dictionary for O(1) lookup, a doubly linked list for O(1) reordering and eviction."
    },
    {
     "front": "LRU cache: what do the sentinel nodes buy you?",
     "back": "No special cases for an empty list or the first and last node."
    },
    {
     "front": "LRU cache: why does each node store its key?",
     "back": "So that when the oldest node is evicted you can delete its key from the dictionary."
    }
   ],
   "related": [
    "min-stack",
    "implement-trie",
    "find-median-from-data-stream"
   ],
   "video": "7ABFKPK2hD4",
   "walk": true,
   "leetcode": {
    "spec": {
     "returns": {
      "get": "int",
      "put": "None"
     },
     "examples": [
      [
       "[\"LRUCache\",\"put\",\"put\",\"get\",\"put\",\"get\",\"put\",\"get\",\"get\",\"get\"]",
       "[[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]"
      ]
     ],
     "design": "LRUCache",
     "methods": {
      "__init__": [
       "capacity: int"
      ],
      "get": [
       "key: int"
      ],
      "put": [
       "key: int",
       "value: int"
      ]
     }
    },
    "starter": "class LRUCache:\n\n    def __init__(self, capacity: int):\n        \n\n    def get(self, key: int) -> int:\n        \n\n    def put(self, key: int, value: int) -> None:\n        \n",
    "shim": "\n",
    "reference": "\n",
    "solution": "class _Node:\n    __slots__ = (\"key\", \"val\", \"prev\", \"next\")\n\n    def __init__(self, key=0, val=0):\n        self.key, self.val = key, val\n        self.prev = self.next = None\n\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.capacity = capacity\n        self.nodes = {}\n        self.head, self.tail = _Node(), _Node()  # sentinels: head.next is newest\n        self.head.next, self.tail.prev = self.tail, self.head\n\n    def _unlink(self, node):\n        node.prev.next, node.next.prev = node.next, node.prev\n\n    def _push_front(self, node):\n        node.prev, node.next = self.head, self.head.next\n        self.head.next.prev = node\n        self.head.next = node\n\n    def get(self, key: int) -> int:\n        node = self.nodes.get(key)\n        if node is None:\n            return -1\n        self._unlink(node)\n        self._push_front(node)\n        return node.val\n\n    def put(self, key: int, value: int) -> None:\n        node = self.nodes.get(key)\n        if node is not None:\n            node.val = value\n            self._unlink(node)\n        else:\n            node = _Node(key, value)\n            self.nodes[key] = node\n            if len(self.nodes) > self.capacity:\n                oldest = self.tail.prev\n                self._unlink(oldest)\n                del self.nodes[oldest.key]\n        self._push_front(node)\n"
   }
  },
  {
   "slug": "merge-k-sorted-lists",
   "number": 23,
   "title": "Merge k Sorted Lists",
   "difficulty": "Hard",
   "pattern": "linked-list",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/merge-k-sorted-lists/",
   "summary": "Given a list of k sorted linked lists, merge them all into one sorted linked list and return its head.",
   "cues": [
    "k sorted lists",
    "merge into one",
    "always need the smallest of several heads"
   ],
   "idea": "At every step you need the smallest of the k current front nodes. A min-heap gives it in O(log k). Push each list's head, pop the smallest, attach it, and push that node's next.",
   "approaches": [
    {
     "name": "Merge one list at a time",
     "idea": "Merge list 1 with list 2, then the result with list 3, and so on. Early nodes get copied past many times.",
     "time": "O(N * k)",
     "space": "O(1)"
    },
    {
     "name": "Min-heap of the current heads",
     "idea": "Keep the front node of each list in a heap. Pop the smallest, link it, push its successor.",
     "time": "O(N log k)",
     "space": "O(k)"
    },
    {
     "name": "Divide and conquer",
     "idea": "Merge the lists in pairs, then merge the results in pairs, until one list is left. Same time, no heap.",
     "time": "O(N log k)",
     "space": "O(1) beyond recursion"
    }
   ],
   "starter": "def merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:\n    # Merge all the sorted lists into one sorted list and return its head.\n    pass\n",
   "solution": "import heapq\n\n\ndef merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:\n    heap = []\n    for i, node in enumerate(lists):\n        if node:\n            heap.append((node.val, i, node))  # i breaks ties so nodes are never compared\n    heapq.heapify(heap)\n    dummy = tail = ListNode()\n    while heap:\n        _, i, node = heapq.heappop(heap)\n        tail.next = node\n        tail = node\n        if node.next:\n            heapq.heappush(heap, (node.next.val, i, node.next))\n    return dummy.next\n",
   "tests": "\ndef _full(head):\n    out = []\n    while head is not None:\n        out.append(head.val)\n        head = head.next\n    return out\n\n\ndef _merge(lists):\n    return to_list(merge_k_lists([build_list(v) for v in lists]))\n\n\ndef _big():\n    k, per = 1000, 100\n    lists = [build_list([j * k + i for j in range(per)]) for i in range(k)]\n    expect(_full(merge_k_lists(lists)) == list(range(k * per)), True, \"1,000 lists of 100 nodes\")\n\n\nCASES = [\n    (\"Three lists\", lambda: expect(_merge([[1, 4, 5], [1, 3, 4], [2, 6]]), [1, 1, 2, 3, 4, 4, 5, 6], \"merge three lists\")),\n    (\"No lists\", lambda: expect(merge_k_lists([]), None, \"merge_k_lists([])\")),\n    (\"One empty list\", lambda: expect(merge_k_lists([None]), None, \"merge_k_lists([None])\")),\n    (\"Some lists empty\", lambda: expect(_merge([[], [2, 3], [], [1]]), [1, 2, 3], \"empty lists mixed in\")),\n    (\"A single list\", lambda: expect(_merge([[1, 2, 3]]), [1, 2, 3], \"one list\")),\n    (\"Duplicates across lists\", lambda: expect(_merge([[2, 2], [2], [2, 2, 2]]), [2, 2, 2, 2, 2, 2], \"all equal\")),\n    (\"Negatives\", lambda: expect(_merge([[-5, -1], [-3, 0], [-4]]), [-5, -4, -3, -1, 0], \"negatives\")),\n    (\"Many lists, many nodes\", _big),\n]\n",
   "traps": [
    "Pushing (value, node) into the heap. When two values tie, Python compares the nodes and raises an error. Add a unique index between them.",
    "Pushing None or an empty list's head onto the heap. Skip empty lists up front.",
    "Merging one list into the running result one by one. The first lists are walked again and again, which makes it O(N * k)."
   ],
   "followups": [
    {
     "q": "What is the complexity, and why log k?",
     "a": "N total nodes, each pushed and popped once from a heap of at most k items, so O(N log k)."
    },
    {
     "q": "How else could you get O(N log k)?",
     "a": "Divide and conquer: merge lists in pairs using the two-list merge. Each round halves the number of lists, giving log k rounds of O(N) work."
    },
    {
     "q": "What if the lists are too big for memory or arrive as streams?",
     "a": "The heap only needs one current element per stream, so the same approach works with k open files or iterators."
    }
   ],
   "flashcards": [
    {
     "front": "Merge k sorted lists: what goes in the heap?",
     "back": "The current front node of each list, as (value, list index, node)."
    },
    {
     "front": "Merge k sorted lists: why the extra index in the tuple?",
     "back": "To break ties so Python never compares two nodes."
    },
    {
     "front": "Merge k sorted lists: time complexity",
     "back": "O(N log k) for N total nodes."
    },
    {
     "front": "Merge k sorted lists: the heap-free alternative",
     "back": "Divide and conquer: merge pairs of lists in rounds."
    }
   ],
   "related": [
    "merge-two-sorted-lists",
    "median-of-two-sorted-arrays",
    "find-median-from-data-stream"
   ],
   "video": "q5a5OiGbT6Q",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "mergeKLists",
     "params": [
      "lists: List[Optional[ListNode]]"
     ],
     "returns": "Optional[ListNode]",
     "examples": [
      [
       "[[1,4,5],[1,3,4],[2,6]]"
      ],
      [
       "[]"
      ],
      [
       "[[]]"
      ]
     ]
    },
    "starter": "# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:\n        \n",
    "shim": "if 'merge_k_lists' not in globals():\n    def merge_k_lists(*args, **kwargs):\n        return Solution().mergeKLists(*args, **kwargs)\n",
    "reference": "_reference_merge_k_lists = merge_k_lists\nclass Solution:\n    def mergeKLists(self, *args, **kwargs):\n        return _reference_merge_k_lists(*args, **kwargs)\n",
    "solution": "import heapq\n\n\ndef merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:\n    heap = []\n    for i, node in enumerate(lists):\n        if node:\n            heap.append((node.val, i, node))  # i breaks ties so nodes are never compared\n    heapq.heapify(heap)\n    dummy = tail = ListNode()\n    while heap:\n        _, i, node = heapq.heappop(heap)\n        tail.next = node\n        tail = node\n        if node.next:\n            heapq.heappush(heap, (node.next.val, i, node.next))\n    return dummy.next\n\n\nclass Solution:\n    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:\n        return merge_k_lists(lists)\n",
    "js": "/**\n * Definition for singly-linked list.\n * function ListNode(val, next) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.next = (next===undefined ? null : next)\n * }\n */\n/**\n * @param {ListNode[]} lists\n * @return {ListNode}\n */\nvar mergeKLists = function(lists) {\n    \n};\n",
    "java": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode mergeKLists(ListNode[] lists) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "invert-binary-tree",
   "number": 226,
   "title": "Invert Binary Tree",
   "difficulty": "Easy",
   "pattern": "trees",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/invert-binary-tree/",
   "summary": "Mirror a binary tree: every node's left and right children swap places, all the way down. Return the root.",
   "cues": [
    "mirror or flip a tree",
    "do the same thing at every node"
   ],
   "idea": "A tree problem that is the same at every node is a recursion: swap this node's children, then invert each child. A queue does the same thing level by level if the tree may be too deep to recurse.",
   "approaches": [
    {
     "name": "Recursion",
     "idea": "Swap the two children, then invert each one.",
     "time": "O(n)",
     "space": "O(h) for the call stack, h = height"
    },
    {
     "name": "Queue, level by level",
     "idea": "Pop a node, swap its children, push the children that exist.",
     "time": "O(n)",
     "space": "O(w), w = widest level"
    }
   ],
   "starter": "def invert_tree(root: TreeNode | None) -> TreeNode | None:\n    # TreeNode has .val, .left and .right.\n    pass\n",
   "solution": "from collections import deque\n\n\ndef invert_tree(root: TreeNode | None) -> TreeNode | None:\n    queue = deque([root] if root else [])\n    while queue:\n        node = queue.popleft()\n        node.left, node.right = node.right, node.left\n        if node.left:\n            queue.append(node.left)\n        if node.right:\n            queue.append(node.right)\n    return root\n",
   "tests": "\ndef _inv(values):\n    return to_level_list(invert_tree(build_tree(values)))\n\n\ndef _deep():\n    root = build_tree([1])\n    node = root\n    for v in range(2, 5001):\n        node.left = TreeNode(v)\n        node = node.left\n    out = invert_tree(root)\n    depth, node = 0, out\n    while node:\n        depth, node = depth + 1, node.right\n    expect(depth, 5000, \"right-side depth after inverting a 5,000-deep left chain\")\n\n\nCASES = [\n    (\"Full tree\", lambda: expect(_inv([4, 2, 7, 1, 3, 6, 9]), [4, 7, 2, 9, 6, 3, 1], \"inverted tree\")),\n    (\"Three nodes\", lambda: expect(_inv([2, 1, 3]), [2, 3, 1], \"inverted tree\")),\n    (\"Empty tree\", lambda: expect(invert_tree(None), None, \"invert_tree(None)\")),\n    (\"One child only\", lambda: expect(_inv([1, 2]), [1, None, 2], \"inverted tree\")),\n    (\"Very deep tree\", _deep),\n]\n",
   "traps": [
    "Writing root.left = invert(root.right) and then root.right = invert(root.left) reads the left child after you've overwritten it. Swap in one line, or save one side first.",
    "Recursion on a tree thousands of levels deep can hit Python's recursion limit."
   ],
   "followups": [
    {
     "q": "Can you check whether a tree is its own mirror?",
     "a": "Compare the left subtree with the right subtree mirrored: left.left with right.right and left.right with right.left (Symmetric Tree)."
    },
    {
     "q": "Recursion or iteration here?",
     "a": "Recursion is shortest; a queue or stack avoids the recursion limit on very deep trees. Both are O(n)."
    },
    {
     "q": "What does it cost in memory?",
     "a": "O(h) for recursion, which is O(n) for a chain and O(log n) for a balanced tree."
    }
   ],
   "flashcards": [
    {
     "front": "Invert Binary Tree: the whole idea in one line",
     "back": "At every node, swap left and right."
    },
    {
     "front": "Invert Binary Tree: why might recursion fail in Python?",
     "back": "A very deep tree passes the recursion limit; use a queue or stack instead."
    },
    {
     "front": "Cue: 'do the same thing at every node' in a tree",
     "back": "Recursion (DFS), or BFS with a queue if depth is a risk."
    }
   ],
   "related": [
    "maximum-depth-of-binary-tree",
    "same-tree",
    "subtree-of-another-tree"
   ],
   "video": "OnSn2XEQ4MY",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "invertTree",
     "params": [
      "root: Optional[TreeNode]"
     ],
     "returns": "Optional[TreeNode]",
     "examples": [
      [
       "[4,2,7,1,3,6,9]"
      ],
      [
       "[2,1,3]"
      ],
      [
       "[]"
      ]
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:\n        \n",
    "shim": "if 'invert_tree' not in globals():\n    def invert_tree(*args, **kwargs):\n        return Solution().invertTree(*args, **kwargs)\n",
    "reference": "_reference_invert_tree = invert_tree\nclass Solution:\n    def invertTree(self, *args, **kwargs):\n        return _reference_invert_tree(*args, **kwargs)\n",
    "solution": "from collections import deque\n\n\ndef invert_tree(root: TreeNode | None) -> TreeNode | None:\n    queue = deque([root] if root else [])\n    while queue:\n        node = queue.popleft()\n        node.left, node.right = node.right, node.left\n        if node.left:\n            queue.append(node.left)\n        if node.right:\n            queue.append(node.right)\n    return root\n\n\nclass Solution:\n    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:\n        return invert_tree(root)\n",
    "js": "/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\n/**\n * @param {TreeNode} root\n * @return {TreeNode}\n */\nvar invertTree = function(root) {\n    \n};\n",
    "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public TreeNode invertTree(TreeNode root) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "maximum-depth-of-binary-tree",
   "number": 104,
   "title": "Maximum Depth of Binary Tree",
   "difficulty": "Easy",
   "pattern": "trees",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
   "summary": "Given the root of a binary tree, return how many nodes are on the longest path from the root down to a leaf. An empty tree has depth 0.",
   "cues": [
    "longest path from the root down",
    "height or depth of a tree",
    "the answer for a node depends on its two children"
   ],
   "idea": "The depth of a tree is 1 plus the deeper of its two subtrees, and an empty tree has depth 0. That is a recursion with one line of real work. Counting levels with a queue gives the same number.",
   "approaches": [
    {
     "name": "Recursion (depth-first)",
     "idea": "Return 0 for no node, otherwise 1 + max(depth of left, depth of right).",
     "time": "O(n)",
     "space": "O(h) for the call stack, h = height"
    },
    {
     "name": "Queue, count the levels",
     "idea": "Process the tree one level at a time and count how many levels it takes to run out of nodes.",
     "time": "O(n)",
     "space": "O(w), w = widest level"
    }
   ],
   "starter": "def max_depth(root: TreeNode | None) -> int:\n    # Return the number of nodes on the longest root-to-leaf path.\n    pass\n",
   "solution": "def max_depth(root: TreeNode | None) -> int:\n    if root is None:\n        return 0\n    return 1 + max(max_depth(root.left), max_depth(root.right))\n",
   "tests": "\ndef _chain(n):\n    root = TreeNode(1)\n    node = root\n    for v in range(2, n + 1):\n        node.left = TreeNode(v)\n        node = node.left\n    return root\n\n\nCASES = [\n    (\"Mixed tree\", lambda: expect(max_depth(build_tree([3, 9, 20, None, None, 15, 7])), 3, \"max_depth([3, 9, 20, None, None, 15, 7])\")),\n    (\"Empty tree\", lambda: expect(max_depth(None), 0, \"max_depth(None)\")),\n    (\"One node\", lambda: expect(max_depth(build_tree([1])), 1, \"max_depth([1])\")),\n    (\"Only right children\", lambda: expect(max_depth(build_tree([1, None, 2, None, 3])), 3, \"max_depth([1, None, 2, None, 3])\")),\n    (\"Negative values don't matter\", lambda: expect(max_depth(build_tree([-5, -1, None, -7])), 3, \"max_depth([-5, -1, None, -7])\")),\n    (\"Chain 500 deep\", lambda: expect(max_depth(_chain(500)), 500, \"max_depth(chain of 500)\")),\n    (\"Full tree with 32,767 nodes\", lambda: expect(max_depth(build_tree(list(range(1, 2**15)))), 15, \"max_depth(full tree, 15 levels)\")),\n]\n",
   "traps": [
    "Returning 1 for an empty tree. Depth counts nodes, so None is 0 and a single node is 1.",
    "Counting edges in one place and nodes in another. Pick one and stay with it; here a lone node has depth 1.",
    "Only looking at the left child, or stopping at the first leaf you meet. You need the deeper side."
   ],
   "followups": [
    {
     "q": "What if the tree is too deep to recurse?",
     "a": "Use a queue and count levels, or a stack that stores (node, depth). Both are O(n) and don't use the call stack."
    },
    {
     "q": "How would you find the shallowest leaf instead?",
     "a": "That is Minimum Depth. Use BFS and stop at the first node with no children. Don't just swap max for min, because a node with one child isn't a leaf."
    },
    {
     "q": "Can you balance-check the tree with the same idea?",
     "a": "Return the height, or -1 as soon as a subtree is unbalanced, so one pass is enough. O(n)."
    }
   ],
   "flashcards": [
    {
     "front": "Maximum Depth: the recurrence",
     "back": "depth(node) = 1 + max(depth(left), depth(right)); depth(None) = 0."
    },
    {
     "front": "Maximum Depth: what is the stack cost of recursion?",
     "back": "O(h), the height. That is O(log n) when balanced and O(n) for a chain."
    },
    {
     "front": "Cue: 'longest path from the root' in a tree",
     "back": "Depth-first recursion that combines the answers of the two children."
    }
   ],
   "related": [
    "diameter-of-binary-tree",
    "same-tree",
    "binary-tree-level-order-traversal"
   ],
   "video": "hTM3phVI6YQ",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "maxDepth",
     "params": [
      "root: Optional[TreeNode]"
     ],
     "returns": "int",
     "examples": [
      [
       "[3,9,20,null,null,15,7]"
      ],
      [
       "[1,null,2]"
      ]
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def maxDepth(self, root: Optional[TreeNode]) -> int:\n        \n",
    "shim": "if 'max_depth' not in globals():\n    def max_depth(*args, **kwargs):\n        return Solution().maxDepth(*args, **kwargs)\n",
    "reference": "_reference_max_depth = max_depth\nclass Solution:\n    def maxDepth(self, *args, **kwargs):\n        return _reference_max_depth(*args, **kwargs)\n",
    "solution": "def max_depth(root: TreeNode | None) -> int:\n    if root is None:\n        return 0\n    return 1 + max(max_depth(root.left), max_depth(root.right))\n\n\nclass Solution:\n    def maxDepth(self, root: Optional[TreeNode]) -> int:\n        return max_depth(root)\n",
    "js": "/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\n/**\n * @param {TreeNode} root\n * @return {number}\n */\nvar maxDepth = function(root) {\n    \n};\n",
    "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public int maxDepth(TreeNode root) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "diameter-of-binary-tree",
   "number": 543,
   "title": "Diameter of Binary Tree",
   "difficulty": "Easy",
   "pattern": "trees",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/diameter-of-binary-tree/",
   "summary": "Return the length, counted in edges, of the longest path between any two nodes in a binary tree. The path doesn't have to pass through the root.",
   "cues": [
    "longest path between any two nodes",
    "the path may skip the root",
    "length in edges, not nodes"
   ],
   "idea": "Every path has a highest node. At that node the best path is (height of left) + (height of right). Compute heights bottom-up with one recursion, and at each node update a running best with that sum.",
   "approaches": [
    {
     "name": "Height at every node",
     "idea": "For each node, call a height function on both children and add the results. Heights get recomputed again and again.",
     "time": "O(n^2) worst case",
     "space": "O(h)"
    },
    {
     "name": "One pass, update a best while computing heights",
     "idea": "The height function also records left height + right height in a running maximum before returning.",
     "time": "O(n)",
     "space": "O(h)"
    }
   ],
   "starter": "def diameter_of_binary_tree(root: TreeNode | None) -> int:\n    # Return the number of edges on the longest path between any two nodes.\n    pass\n",
   "solution": "def diameter_of_binary_tree(root: TreeNode | None) -> int:\n    best = 0\n\n    def height(node):  # nodes on the longest path down from node\n        nonlocal best\n        if node is None:\n            return 0\n        left, right = height(node.left), height(node.right)\n        best = max(best, left + right)  # path bending at this node, in edges\n        return 1 + max(left, right)\n\n    height(root)\n    return best\n",
   "tests": "\ndef _chain(n):\n    root = TreeNode(1)\n    node = root\n    for v in range(2, n + 1):\n        node.left = TreeNode(v)\n        node = node.left\n    return root\n\n\nCASES = [\n    (\"Bends at the root\", lambda: expect(diameter_of_binary_tree(build_tree([1, 2, 3, 4, 5])), 3, \"diameter([1, 2, 3, 4, 5])\")),\n    (\"One child\", lambda: expect(diameter_of_binary_tree(build_tree([1, 2])), 1, \"diameter([1, 2])\")),\n    (\"One node\", lambda: expect(diameter_of_binary_tree(build_tree([1])), 0, \"diameter([1])\")),\n    (\"Empty tree\", lambda: expect(diameter_of_binary_tree(None), 0, \"diameter(None)\")),\n    (\"Longest path skips the root\", lambda: expect(diameter_of_binary_tree(build_tree([1, 2, None, 3, 4, 5, None, None, 6])), 4, \"diameter([1, 2, None, 3, 4, 5, None, None, 6])\")),\n    (\"Chain 500 deep\", lambda: expect(diameter_of_binary_tree(_chain(500)), 499, \"diameter(chain of 500)\")),\n    (\"Full tree with 32,767 nodes\", lambda: expect(diameter_of_binary_tree(build_tree(list(range(1, 2**15)))), 28, \"diameter(full tree, 15 levels)\")),\n]\n",
   "traps": [
    "Assuming the longest path goes through the root. Check every node as the bend point.",
    "Returning left + right from the helper. The helper must return the height (1 + max), while the sum only updates the best.",
    "Counting nodes instead of edges. A single node has diameter 0."
   ],
   "followups": [
    {
     "q": "Why is the first approach slow?",
     "a": "It recomputes the height of the same subtrees for every ancestor. On a chain that is O(n^2). Returning the height while updating a best removes the repeats."
    },
    {
     "q": "How would you return the path itself?",
     "a": "Also return the node list or store the best bend node along with the child that gave each height, then walk down both sides."
    },
    {
     "q": "What if edges had weights?",
     "a": "Same shape: return the best downward weight from each node and combine the top two child values at the bend. Negative weights need a max with 0."
    }
   ],
   "flashcards": [
    {
     "front": "Diameter: what is the longest path through a given node?",
     "back": "Height of left subtree + height of right subtree."
    },
    {
     "front": "Diameter: why does the helper return a different value than the answer?",
     "back": "It returns height (a path going one way) while the answer is a path bending at a node."
    },
    {
     "front": "Cue: 'longest path between any two nodes'",
     "back": "Post-order recursion that updates a global best at every node."
    }
   ],
   "related": [
    "maximum-depth-of-binary-tree",
    "binary-tree-maximum-path-sum",
    "same-tree"
   ],
   "video": "bkxqA8Rfv04",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "diameterOfBinaryTree",
     "params": [
      "root: Optional[TreeNode]"
     ],
     "returns": "int",
     "examples": [
      [
       "[1,2,3,4,5]"
      ],
      [
       "[1,2]"
      ]
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:\n        \n",
    "shim": "if 'diameter_of_binary_tree' not in globals():\n    def diameter_of_binary_tree(*args, **kwargs):\n        return Solution().diameterOfBinaryTree(*args, **kwargs)\n",
    "reference": "_reference_diameter_of_binary_tree = diameter_of_binary_tree\nclass Solution:\n    def diameterOfBinaryTree(self, *args, **kwargs):\n        return _reference_diameter_of_binary_tree(*args, **kwargs)\n",
    "solution": "def diameter_of_binary_tree(root: TreeNode | None) -> int:\n    best = 0\n\n    def height(node):  # nodes on the longest path down from node\n        nonlocal best\n        if node is None:\n            return 0\n        left, right = height(node.left), height(node.right)\n        best = max(best, left + right)  # path bending at this node, in edges\n        return 1 + max(left, right)\n\n    height(root)\n    return best\n\n\nclass Solution:\n    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:\n        return diameter_of_binary_tree(root)\n",
    "js": "/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\n/**\n * @param {TreeNode} root\n * @return {number}\n */\nvar diameterOfBinaryTree = function(root) {\n    \n};\n",
    "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public int diameterOfBinaryTree(TreeNode root) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "same-tree",
   "number": 100,
   "title": "Same Tree",
   "difficulty": "Easy",
   "pattern": "trees",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/same-tree/",
   "summary": "Say whether two binary trees are the same: same shape and the same value at every matching position.",
   "cues": [
    "compare two trees",
    "same structure and same values",
    "walk both trees at the same time"
   ],
   "idea": "Two trees are the same if both are empty, or both have a node with equal values and their left subtrees match and their right subtrees match. Walk both trees together and stop at the first difference.",
   "approaches": [
    {
     "name": "Compare the level-order lists",
     "idea": "Write each tree as a list with None for gaps and compare the lists. It works but builds extra lists.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Recurse on both trees together",
     "idea": "Handle the None cases first, compare values, then recurse on both left children and both right children.",
     "time": "O(n)",
     "space": "O(h)"
    }
   ],
   "starter": "def is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:\n    # Return True if both trees have the same shape and the same values.\n    pass\n",
   "solution": "def is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:\n    if p is None and q is None:\n        return True\n    if p is None or q is None or p.val != q.val:\n        return False\n    return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)\n",
   "tests": "\ndef _same(a, b):\n    return is_same_tree(build_tree(a), build_tree(b))\n\n\nCASES = [\n    (\"Identical trees\", lambda: expect(_same([1, 2, 3], [1, 2, 3]), True, \"same([1, 2, 3], [1, 2, 3])\")),\n    (\"Same values, different shape\", lambda: expect(_same([1, 2], [1, None, 2]), False, \"same([1, 2], [1, None, 2])\")),\n    (\"Same shape, different values\", lambda: expect(_same([1, 2, 1], [1, 1, 2]), False, \"same([1, 2, 1], [1, 1, 2])\")),\n    (\"Both empty\", lambda: expect(is_same_tree(None, None), True, \"same(None, None)\")),\n    (\"One empty\", lambda: expect(is_same_tree(None, build_tree([1])), False, \"same(None, [1])\")),\n    (\"Negative values\", lambda: expect(_same([-1, -2, None, -3], [-1, -2, None, -3]), True, \"same with negatives\")),\n    (\"Large equal trees\", lambda: expect(_same(list(range(1, 2**15)), list(range(1, 2**15))), True, \"same(full tree, full tree)\")),\n    (\"Large trees, last leaf differs\", lambda: expect(_same(list(range(1, 2**15)), list(range(1, 2**15 - 1)) + [0]), False, \"same(full tree, tree with one changed leaf)\")),\n]\n",
   "traps": [
    "Checking only the values with a traversal that skips None. [1, 2] and [1, None, 2] then look the same.",
    "Calling p.val when one of the nodes is None. Handle the None cases before you touch .val.",
    "Comparing the nodes with == or is. That checks identity, not contents."
   ],
   "followups": [
    {
     "q": "How would you do it without recursion?",
     "a": "Keep a stack or queue of (p, q) pairs. Pop a pair, compare, and push the child pairs. Same O(n) time."
    },
    {
     "q": "How do you check whether a tree is symmetric?",
     "a": "Compare the tree with a mirrored copy of itself: left.left with right.right and left.right with right.left."
    },
    {
     "q": "How does this help with Subtree of Another Tree?",
     "a": "Run this same-tree check at every node of the big tree, using the small tree as the other side."
    }
   ],
   "flashcards": [
    {
     "front": "Same Tree: the three base cases",
     "back": "Both None is True. Exactly one None is False. Different values is False."
    },
    {
     "front": "Same Tree: why recurse on both trees at once?",
     "back": "Each pair of positions must match, so you move down the same side of both trees together."
    },
    {
     "front": "Cue: 'compare two trees'",
     "back": "A recursion with two arguments, one per tree."
    }
   ],
   "related": [
    "subtree-of-another-tree",
    "maximum-depth-of-binary-tree",
    "validate-binary-search-tree"
   ],
   "video": "vRbbcKXCxOw",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "isSameTree",
     "params": [
      "p: Optional[TreeNode]",
      "q: Optional[TreeNode]"
     ],
     "returns": "bool",
     "examples": [
      [
       "[1,2,3]",
       "[1,2,3]"
      ],
      [
       "[1,2]",
       "[1,null,2]"
      ],
      [
       "[1,2,1]",
       "[1,1,2]"
      ]
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:\n        \n",
    "shim": "if 'is_same_tree' not in globals():\n    def is_same_tree(*args, **kwargs):\n        return Solution().isSameTree(*args, **kwargs)\n",
    "reference": "_reference_is_same_tree = is_same_tree\nclass Solution:\n    def isSameTree(self, *args, **kwargs):\n        return _reference_is_same_tree(*args, **kwargs)\n",
    "solution": "def is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:\n    if p is None and q is None:\n        return True\n    if p is None or q is None or p.val != q.val:\n        return False\n    return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)\n\n\nclass Solution:\n    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:\n        return is_same_tree(p, q)\n",
    "js": "/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\n/**\n * @param {TreeNode} p\n * @param {TreeNode} q\n * @return {boolean}\n */\nvar isSameTree = function(p, q) {\n    \n};\n",
    "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public boolean isSameTree(TreeNode p, TreeNode q) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "subtree-of-another-tree",
   "number": 572,
   "title": "Subtree of Another Tree",
   "difficulty": "Easy",
   "pattern": "trees",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/subtree-of-another-tree/",
   "summary": "Say whether a smaller tree appears inside a bigger tree as a subtree: some node of the big tree whose whole subtree is identical to the small tree.",
   "cues": [
    "a tree inside another tree",
    "the whole subtree must match, not just the top",
    "compare at every node"
   ],
   "idea": "Try each node of the big tree as a starting point and run a same-tree check against the small tree. For a faster check, write both trees as strings with a marker for empty children and see if one string is inside the other.",
   "approaches": [
    {
     "name": "Same-tree check at every node",
     "idea": "For each node in the big tree, compare its subtree to the small tree with a recursive same-tree function.",
     "time": "O(m * n)",
     "space": "O(h)"
    },
    {
     "name": "Serialize both and search for the substring",
     "idea": "Write each tree in preorder with a marker for None and a delimiter before each value, then test whether the small string occurs in the big one.",
     "time": "O(m + n) with a linear string search",
     "space": "O(m + n)"
    }
   ],
   "starter": "def is_subtree(root: TreeNode | None, sub_root: TreeNode | None) -> bool:\n    # Return True if some node in root has a subtree identical to sub_root.\n    pass\n",
   "solution": "def is_subtree(root: TreeNode | None, sub_root: TreeNode | None) -> bool:\n    def serialize(node):\n        out, stack = [], [node]\n        while stack:\n            cur = stack.pop()\n            if cur is None:\n                out.append(\"#\")\n            else:\n                out.append(\"^\" + str(cur.val))  # ^ keeps 12 from matching 2\n                stack.append(cur.right)\n                stack.append(cur.left)\n        return \",\".join(out) + \",\"\n\n    # The leading comma makes sure we match from the start of a token.\n    return \",\" + serialize(sub_root) in \",\" + serialize(root)\n",
   "tests": "\ndef _sub(a, b):\n    return is_subtree(build_tree(a), build_tree(b))\n\n\ndef _big():\n    root = build_tree(list(range(1, 2**14)))\n    sub = root.left.left.left  # subtree starting at value 8\n    return is_subtree(root, sub)\n\n\ndef _big_missing():\n    root = build_tree(list(range(1, 2**14)))\n    sub = build_tree([8, 16, 17, 32, 33, 34, 35, 64, 65, 66, 67, 68, 69, 70, 0])\n    return is_subtree(root, sub)\n\n\nCASES = [\n    (\"Subtree is present\", lambda: expect(_sub([3, 4, 5, 1, 2], [4, 1, 2]), True, \"is_subtree([3, 4, 5, 1, 2], [4, 1, 2])\")),\n    (\"Match at the top isn't enough\", lambda: expect(_sub([3, 4, 5, 1, 2, None, None, None, None, 0], [4, 1, 2]), False, \"extra node below the match\")),\n    (\"Whole tree is a subtree of itself\", lambda: expect(_sub([1, 2, 3], [1, 2, 3]), True, \"is_subtree(t, t)\")),\n    (\"Values don't match\", lambda: expect(_sub([1], [2]), False, \"is_subtree([1], [2])\")),\n    (\"12 is not 2\", lambda: expect(_sub([12], [2]), False, \"is_subtree([12], [2])\")),\n    (\"Duplicate values\", lambda: expect(_sub([1, 1], [1]), True, \"is_subtree([1, 1], [1])\")),\n    (\"Duplicate values, other side\", lambda: expect(_sub([1, None, 1], [1, 1]), False, \"is_subtree([1, None, 1], [1, 1])\")),\n    (\"Same values, different shape\", lambda: expect(_sub([1, 2, None, 3], [2, None, 3]), False, \"is_subtree([1, 2, None, 3], [2, None, 3])\")),\n    (\"Same shape, nested\", lambda: expect(_sub([1, 2, None, 3], [2, 3]), True, \"is_subtree([1, 2, None, 3], [2, 3])\")),\n    (\"Large tree, real subtree\", lambda: expect(_big(), True, \"subtree starting at 8\")),\n    (\"Large tree, one value off\", lambda: expect(_big_missing(), False, \"subtree with a changed leaf\")),\n]\n",
   "traps": [
    "Matching only the root value. The whole subtree below that node has to match too.",
    "Serializing without a None marker, so different shapes give the same string.",
    "Serializing without a delimiter, so the value 2 is found inside 12."
   ],
   "followups": [
    {
     "q": "Why is the simple approach O(m * n)?",
     "a": "For each of the n nodes in the big tree, the same-tree check may walk up to m nodes before it fails."
    },
    {
     "q": "Can you get a guaranteed linear time?",
     "a": "Serialize both trees and use KMP, or hash every subtree bottom-up and look for the small tree's hash, checking for collisions."
    },
    {
     "q": "What if the small tree is empty?",
     "a": "An empty tree is a subtree of any tree by convention. Say so and handle it up front."
    }
   ],
   "flashcards": [
    {
     "front": "Subtree: why does the serialization need a None marker?",
     "back": "Without it, trees with different shapes can produce the same string."
    },
    {
     "front": "Subtree: why add a delimiter before each value?",
     "back": "So that 2 doesn't match inside 12."
    },
    {
     "front": "Subtree: the plain approach in one line",
     "back": "At every node of the big tree, run a same-tree check against the small tree."
    }
   ],
   "related": [
    "same-tree",
    "maximum-depth-of-binary-tree",
    "binary-tree-level-order-traversal"
   ],
   "video": "E36O5SWp-LE",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "isSubtree",
     "params": [
      "root: Optional[TreeNode]",
      "subRoot: Optional[TreeNode]"
     ],
     "returns": "bool",
     "examples": [
      [
       "[3,4,5,1,2]",
       "[4,1,2]"
      ],
      [
       "[3,4,5,1,2,null,null,null,null,0]",
       "[4,1,2]"
      ]
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool:\n        \n",
    "shim": "if 'is_subtree' not in globals():\n    def is_subtree(*args, **kwargs):\n        return Solution().isSubtree(*args, **kwargs)\n",
    "reference": "_reference_is_subtree = is_subtree\nclass Solution:\n    def isSubtree(self, *args, **kwargs):\n        return _reference_is_subtree(*args, **kwargs)\n",
    "solution": "def is_subtree(root: TreeNode | None, sub_root: TreeNode | None) -> bool:\n    def serialize(node):\n        out, stack = [], [node]\n        while stack:\n            cur = stack.pop()\n            if cur is None:\n                out.append(\"#\")\n            else:\n                out.append(\"^\" + str(cur.val))  # ^ keeps 12 from matching 2\n                stack.append(cur.right)\n                stack.append(cur.left)\n        return \",\".join(out) + \",\"\n\n    # The leading comma makes sure we match from the start of a token.\n    return \",\" + serialize(sub_root) in \",\" + serialize(root)\n\n\nclass Solution:\n    def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool:\n        return is_subtree(root, subRoot)\n",
    "js": "/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\n/**\n * @param {TreeNode} root\n * @param {TreeNode} subRoot\n * @return {boolean}\n */\nvar isSubtree = function(root, subRoot) {\n    \n};\n",
    "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public boolean isSubtree(TreeNode root, TreeNode subRoot) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "lowest-common-ancestor-of-a-bst",
   "number": 235,
   "title": "Lowest Common Ancestor of a Binary Search Tree",
   "difficulty": "Medium",
   "pattern": "trees",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
   "summary": "In a binary search tree, find the lowest node that has both of two given values below it. A node counts as being below itself.",
   "cues": [
    "binary search tree, so the order is known",
    "lowest node that is an ancestor of both",
    "a node can be its own ancestor"
   ],
   "idea": "Start at the root. If both values are smaller than the node, the answer is in the left subtree. If both are larger, go right. The first node where they split, or equal one of them, is the answer.",
   "approaches": [
    {
     "name": "Path to each value, then compare",
     "idea": "Record the path from the root to each value and take the last node the two paths share. It ignores the BST order.",
     "time": "O(h)",
     "space": "O(h)"
    },
    {
     "name": "Walk down using the BST order",
     "idea": "Move left when both values are smaller, right when both are larger, and stop at the split. No recursion or extra storage needed.",
     "time": "O(h)",
     "space": "O(1)"
    }
   ],
   "starter": "def lowest_common_ancestor(root: TreeNode, p: int, q: int) -> int:\n    # p and q are values that exist in the BST. Return the value of their lowest common ancestor.\n    pass\n",
   "solution": "def lowest_common_ancestor(root: TreeNode, p: int, q: int) -> int:\n    node = root\n    while node:\n        if p < node.val and q < node.val:\n            node = node.left\n        elif p > node.val and q > node.val:\n            node = node.right\n        else:\n            return node.val  # they split here, or one of them is this node\n    return -1\n",
   "tests": "\ndef _bst(lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    return TreeNode(mid, _bst(lo, mid - 1), _bst(mid + 1, hi))\n\n\ndef _lca(values, p, q):\n    return lowest_common_ancestor(build_tree(values), p, q)\n\n\nTREE = [6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]\n\nCASES = [\n    (\"Split at the root\", lambda: expect(_lca(TREE, 2, 8), 6, \"lca(2, 8)\")),\n    (\"One value is the ancestor\", lambda: expect(_lca(TREE, 2, 4), 2, \"lca(2, 4)\")),\n    (\"Deeper split\", lambda: expect(_lca(TREE, 3, 5), 4, \"lca(3, 5)\")),\n    (\"Values in different subtrees below the root's child\", lambda: expect(_lca(TREE, 0, 5), 2, \"lca(0, 5)\")),\n    (\"Argument order doesn't matter\", lambda: expect(_lca(TREE, 9, 7), 8, \"lca(9, 7)\")),\n    (\"Both values the same node\", lambda: expect(_lca(TREE, 4, 4), 4, \"lca(4, 4)\")),\n    (\"Two nodes\", lambda: expect(_lca([2, 1], 2, 1), 2, \"lca([2, 1], 2, 1)\")),\n    (\"Negative values\", lambda: expect(_lca([0, -5, 5], -5, 5), 0, \"lca([0, -5, 5], -5, 5)\")),\n    (\"Large balanced BST\", lambda: expect(lowest_common_ancestor(_bst(1, 2**15 - 1), 1, 3), 2, \"lca(1, 3) in a BST of 32,767 values\")),\n]\n",
   "traps": [
    "Treating it as a plain binary tree and searching everything. The BST order lets you throw away half at each step.",
    "Forgetting that a node can be its own ancestor, so when p equals the current node you stop there.",
    "Using <= and >= in the comparisons, which sends you past the node that equals p or q."
   ],
   "followups": [
    {
     "q": "What if it is not a BST?",
     "a": "Recurse into both children. If both sides return a node, the current node is the answer; otherwise return whichever side found something. O(n)."
    },
    {
     "q": "What if the nodes might not be in the tree?",
     "a": "Check both exist first with a search, since the walk above assumes they do."
    },
    {
     "q": "What is the time for an unbalanced BST?",
     "a": "O(h), which can be O(n) for a chain. The code is the same."
    }
   ],
   "flashcards": [
    {
     "front": "BST LCA: when do you stop walking down?",
     "back": "When p and q are not both smaller or both larger than the current node."
    },
    {
     "front": "BST LCA: space used by the iterative walk",
     "back": "O(1). No stack and no path list."
    },
    {
     "front": "Cue: 'ancestor' in a binary search tree",
     "back": "Use the ordering: compare with the node and go left or right."
    }
   ],
   "related": [
    "validate-binary-search-tree",
    "kth-smallest-element-in-a-bst",
    "same-tree"
   ],
   "video": "gs2LMfuOR9k",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "lowestCommonAncestor",
     "params": [
      "root: 'TreeNode'",
      "p: 'TreeNode'",
      "q: 'TreeNode'"
     ],
     "returns": "'TreeNode'",
     "examples": [
      [
       "[6,2,8,0,4,7,9,null,null,3,5]",
       "2",
       "8"
      ],
      [
       "[6,2,8,0,4,7,9,null,null,3,5]",
       "2",
       "4"
      ],
      [
       "[2,1]",
       "2",
       "1"
      ]
     ],
     "driver": "def drive(ns, args):\n    values, p, q = args\n    root = ns['build_tree'](values)\n    found, stack = {}, [root]\n    while stack:\n        node = stack.pop()\n        if node:\n            found[node.val] = node\n            stack += [node.left, node.right]\n    answer = ns['Solution']().lowestCommonAncestor(root, found[p], found[q])\n    return getattr(answer, 'val', answer)\n",
     "argnames": [
      "root",
      "p",
      "q"
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':\n        \n",
    "shim": "if 'lowest_common_ancestor' not in globals():\n    def lowest_common_ancestor(root, p, q):\n        def find(node, v):\n            while node.val != v:\n                node = node.left if v < node.val else node.right\n            return node\n        return Solution().lowestCommonAncestor(root, find(root, p), find(root, q)).val\n",
    "reference": "class Solution:\n    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':\n        value = lowest_common_ancestor(root, p.val, q.val)\n        node = root\n        while node.val != value:\n            node = node.left if value < node.val else node.right\n        return node\n",
    "solution": "def lowest_common_ancestor(root: TreeNode, p: int, q: int) -> int:\n    node = root\n    while node:\n        if p < node.val and q < node.val:\n            node = node.left\n        elif p > node.val and q > node.val:\n            node = node.right\n        else:\n            return node.val  # they split here, or one of them is this node\n    return -1\n\n\nclass Solution:\n    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':\n        value = lowest_common_ancestor(root, p.val, q.val)\n        node = root\n        while node.val != value:\n            node = node.left if value < node.val else node.right\n        return node\n"
   }
  },
  {
   "slug": "binary-tree-level-order-traversal",
   "number": 102,
   "title": "Binary Tree Level Order Traversal",
   "difficulty": "Medium",
   "pattern": "trees",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
   "summary": "Return the values of a binary tree grouped by level, top to bottom, and left to right within each level.",
   "cues": [
    "level by level",
    "group nodes by depth",
    "left to right on each row"
   ],
   "idea": "Use a queue. At the start of each round, the queue holds exactly one level. Take that many nodes off the front, record their values, and push their children for the next round.",
   "approaches": [
    {
     "name": "Depth-first with a depth argument",
     "idea": "Recurse, passing the depth, and append each value to the list for that depth, adding a new list when you first reach a depth.",
     "time": "O(n)",
     "space": "O(h) stack plus the output"
    },
    {
     "name": "Queue, one level per round",
     "idea": "Record len(queue) at the start of each round and process exactly that many nodes. Children go to the back for the next round.",
     "time": "O(n)",
     "space": "O(w), w = widest level"
    }
   ],
   "starter": "def level_order(root: TreeNode | None) -> list[list[int]]:\n    # Return one list of values per level, top to bottom.\n    pass\n",
   "solution": "from collections import deque\n\n\ndef level_order(root: TreeNode | None) -> list[list[int]]:\n    levels = []\n    queue = deque([root] if root else [])\n    while queue:\n        level = []\n        for _ in range(len(queue)):  # exactly the nodes of this level\n            node = queue.popleft()\n            level.append(node.val)\n            if node.left:\n                queue.append(node.left)\n            if node.right:\n                queue.append(node.right)\n        levels.append(level)\n    return levels\n",
   "tests": "\ndef _chain(n):\n    root = TreeNode(1)\n    node = root\n    for v in range(2, n + 1):\n        node.right = TreeNode(v)\n        node = node.right\n    return root\n\n\ndef _large():\n    got = level_order(build_tree(list(range(1, 2**13))))\n    expect([len(level) for level in got], [2**i for i in range(13)], \"level sizes of a full tree\")\n    expect(got[-1][:3], [4096, 4097, 4098], \"start of the last level\")\n\n\nCASES = [\n    (\"Mixed tree\", lambda: expect(level_order(build_tree([3, 9, 20, None, None, 15, 7])), [[3], [9, 20], [15, 7]], \"level_order([3, 9, 20, None, None, 15, 7])\")),\n    (\"Empty tree\", lambda: expect(level_order(None), [], \"level_order(None)\")),\n    (\"One node\", lambda: expect(level_order(build_tree([1])), [[1]], \"level_order([1])\")),\n    (\"Right chain\", lambda: expect(level_order(build_tree([1, None, 2, None, 3])), [[1], [2], [3]], \"level_order([1, None, 2, None, 3])\")),\n    (\"Gaps in the middle\", lambda: expect(level_order(build_tree([1, 2, 3, None, 4, 5])), [[1], [2, 3], [4, 5]], \"level_order([1, 2, 3, None, 4, 5])\")),\n    (\"Negative values\", lambda: expect(level_order(build_tree([-1, -2, -3])), [[-1], [-2, -3]], \"level_order([-1, -2, -3])\")),\n    (\"Chain 2,000 deep\", lambda: expect(len(level_order(_chain(2000))), 2000, \"levels of a 2,000-node chain\")),\n    (\"Full tree with 8,191 nodes\", _large),\n]\n",
   "traps": [
    "Looping while the queue is non-empty without fixing the level size first. len(queue) changes as you push children, so save it before the loop.",
    "Using a list and pop(0) as the queue. That is O(n) per pop. Use collections.deque.",
    "Returning [[]] for an empty tree instead of []."
   ],
   "followups": [
    {
     "q": "How do you get a zigzag order?",
     "a": "Same traversal, but reverse every other level before you add it to the answer."
    },
    {
     "q": "How would you get bottom-up order?",
     "a": "Collect the levels as usual and reverse the list at the end."
    },
    {
     "q": "Can you do it with recursion?",
     "a": "Yes, pass the depth and append to levels[depth], adding a new list when depth equals len(levels). Still O(n)."
    }
   ],
   "flashcards": [
    {
     "front": "Level order: how do you know where one level ends?",
     "back": "Read len(queue) at the start of the round and process exactly that many nodes."
    },
    {
     "front": "Level order: which queue type in Python?",
     "back": "collections.deque, because popleft is O(1)."
    },
    {
     "front": "Cue: 'level by level' or 'row by row'",
     "back": "Breadth-first search with a queue."
    }
   ],
   "related": [
    "binary-tree-right-side-view",
    "maximum-depth-of-binary-tree",
    "serialize-and-deserialize-binary-tree"
   ],
   "video": "6ZnyEApgFYg",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "levelOrder",
     "params": [
      "root: Optional[TreeNode]"
     ],
     "returns": "List[List[int]]",
     "examples": [
      [
       "[3,9,20,null,null,15,7]"
      ],
      [
       "[1]"
      ],
      [
       "[]"
      ]
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def levelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:\n        \n",
    "shim": "if 'level_order' not in globals():\n    def level_order(*args, **kwargs):\n        return Solution().levelOrder(*args, **kwargs)\n",
    "reference": "_reference_level_order = level_order\nclass Solution:\n    def levelOrder(self, *args, **kwargs):\n        return _reference_level_order(*args, **kwargs)\n",
    "solution": "from collections import deque\n\n\ndef level_order(root: TreeNode | None) -> list[list[int]]:\n    levels = []\n    queue = deque([root] if root else [])\n    while queue:\n        level = []\n        for _ in range(len(queue)):  # exactly the nodes of this level\n            node = queue.popleft()\n            level.append(node.val)\n            if node.left:\n                queue.append(node.left)\n            if node.right:\n                queue.append(node.right)\n        levels.append(level)\n    return levels\n\n\nclass Solution:\n    def levelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:\n        return level_order(root)\n",
    "js": "/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\n/**\n * @param {TreeNode} root\n * @return {number[][]}\n */\nvar levelOrder = function(root) {\n    \n};\n",
    "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "binary-tree-right-side-view",
   "number": 199,
   "title": "Binary Tree Right Side View",
   "difficulty": "Medium",
   "pattern": "trees",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/binary-tree-right-side-view/",
   "summary": "Imagine standing on the right side of a binary tree. Return the values of the nodes you can see, from top to bottom.",
   "cues": [
    "what you can see from the right",
    "one value per level",
    "the last node of each row"
   ],
   "idea": "On each level, the node you can see is the rightmost one. Do a level-by-level traversal and keep the last value of each level. Note that a level's rightmost node can be a left child if the right side is missing.",
   "approaches": [
    {
     "name": "Level order, keep the last of each level",
     "idea": "Run a normal breadth-first traversal and take the final node of every round.",
     "time": "O(n)",
     "space": "O(w), w = widest level"
    },
    {
     "name": "Depth-first, right child first",
     "idea": "Recurse into the right child before the left. The first node you reach at a new depth is the visible one.",
     "time": "O(n)",
     "space": "O(h)"
    }
   ],
   "starter": "def right_side_view(root: TreeNode | None) -> list[int]:\n    # Return the rightmost visible value on each level, top to bottom.\n    pass\n",
   "solution": "from collections import deque\n\n\ndef right_side_view(root: TreeNode | None) -> list[int]:\n    view = []\n    queue = deque([root] if root else [])\n    while queue:\n        for _ in range(len(queue)):\n            node = queue.popleft()\n            if node.left:\n                queue.append(node.left)\n            if node.right:\n                queue.append(node.right)\n        view.append(node.val)  # node is the last one taken from this level\n    return view\n",
   "tests": "\ndef _chain(n, side):\n    root = TreeNode(1)\n    node = root\n    for v in range(2, n + 1):\n        child = TreeNode(v)\n        if side == \"left\":\n            node.left = child\n        else:\n            node.right = child\n        node = child\n    return root\n\n\nCASES = [\n    (\"Mixed tree\", lambda: expect(right_side_view(build_tree([1, 2, 3, None, 5, None, 4])), [1, 3, 4], \"right_side_view([1, 2, 3, None, 5, None, 4])\")),\n    (\"Left child is visible\", lambda: expect(right_side_view(build_tree([1, 2])), [1, 2], \"right_side_view([1, 2])\")),\n    (\"Only a right child\", lambda: expect(right_side_view(build_tree([1, None, 3])), [1, 3], \"right_side_view([1, None, 3])\")),\n    (\"Empty tree\", lambda: expect(right_side_view(None), [], \"right_side_view(None)\")),\n    (\"One node\", lambda: expect(right_side_view(build_tree([7])), [7], \"right_side_view([7])\")),\n    (\"Left subtree is deeper\", lambda: expect(right_side_view(build_tree([1, 2, 3, 4])), [1, 3, 4], \"right_side_view([1, 2, 3, 4])\")),\n    (\"Negative values\", lambda: expect(right_side_view(build_tree([-1, -2, -3])), [-1, -3], \"right_side_view([-1, -2, -3])\")),\n    (\"Left chain 2,000 deep\", lambda: expect(right_side_view(_chain(2000, \"left\")), list(range(1, 2001)), \"right_side_view(left chain)\")),\n    (\"Full tree with 8,191 nodes\", lambda: expect(right_side_view(build_tree(list(range(1, 2**13)))), [2 ** (d + 1) - 1 for d in range(13)], \"right_side_view(full tree)\")),\n]\n",
   "traps": [
    "Only following right children. When a level has no right node, the rightmost visible node is on the left.",
    "Taking node.val before the inner loop ends, so you record the first node of a level or a node from the next level.",
    "In the depth-first version, forgetting to compare depth to len(view), so every node gets added."
   ],
   "followups": [
    {
     "q": "How do you get the left side view?",
     "a": "Keep the first node of each level instead of the last, or recurse left first."
    },
    {
     "q": "Which version uses less memory on a skinny tree?",
     "a": "Depth-first with right first: O(h) versus the queue's O(w). On a wide, shallow tree the reverse is true."
    },
    {
     "q": "Can you show the view from the top, looking down?",
     "a": "That needs horizontal positions for each node. Do BFS with a column number and keep the first node seen in each column."
    }
   ],
   "flashcards": [
    {
     "front": "Right side view: which node of each level do you keep?",
     "back": "The last one when scanning left to right."
    },
    {
     "front": "Right side view: how does the DFS version work?",
     "back": "Visit right before left and add a node when its depth equals len(view)."
    },
    {
     "front": "Cue: 'what you can see from one side' in a tree",
     "back": "One value per level: breadth-first and keep the first or last."
    }
   ],
   "related": [
    "binary-tree-level-order-traversal",
    "maximum-depth-of-binary-tree",
    "diameter-of-binary-tree"
   ],
   "video": "d4zLyf32e3I",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "rightSideView",
     "params": [
      "root: Optional[TreeNode]"
     ],
     "returns": "List[int]",
     "examples": [
      [
       "[1,2,3,null,5,null,4]"
      ],
      [
       "[1,2,3,4,null,null,null,5]"
      ],
      [
       "[1,null,3]"
      ],
      [
       "[]"
      ]
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:\n        \n",
    "shim": "if 'right_side_view' not in globals():\n    def right_side_view(*args, **kwargs):\n        return Solution().rightSideView(*args, **kwargs)\n",
    "reference": "_reference_right_side_view = right_side_view\nclass Solution:\n    def rightSideView(self, *args, **kwargs):\n        return _reference_right_side_view(*args, **kwargs)\n",
    "solution": "from collections import deque\n\n\ndef right_side_view(root: TreeNode | None) -> list[int]:\n    view = []\n    queue = deque([root] if root else [])\n    while queue:\n        for _ in range(len(queue)):\n            node = queue.popleft()\n            if node.left:\n                queue.append(node.left)\n            if node.right:\n                queue.append(node.right)\n        view.append(node.val)  # node is the last one taken from this level\n    return view\n\n\nclass Solution:\n    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:\n        return right_side_view(root)\n",
    "js": "/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\n/**\n * @param {TreeNode} root\n * @return {number[]}\n */\nvar rightSideView = function(root) {\n    \n};\n",
    "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public List<Integer> rightSideView(TreeNode root) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "validate-binary-search-tree",
   "number": 98,
   "title": "Validate Binary Search Tree",
   "difficulty": "Medium",
   "pattern": "trees",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/validate-binary-search-tree/",
   "summary": "Say whether a binary tree is a valid binary search tree: every value in a node's left subtree is smaller than it, and every value in its right subtree is larger.",
   "cues": [
    "left smaller, right larger, all the way down",
    "valid ordering, not just parent and child",
    "no duplicates allowed"
   ],
   "idea": "Checking only each node against its two children is not enough. Pass down an allowed range: going left lowers the upper bound to the parent's value, going right raises the lower bound. Every node must sit strictly inside its range.",
   "approaches": [
    {
     "name": "In-order traversal, check it is increasing",
     "idea": "A BST read in order is strictly increasing. Collect the values and check them, or keep just the previous value.",
     "time": "O(n)",
     "space": "O(n) with a list, O(h) with a previous value"
    },
    {
     "name": "Recurse with a low and a high bound",
     "idea": "Each call has an open range (low, high). Check the node against it, then narrow the range for each child.",
     "time": "O(n)",
     "space": "O(h)"
    }
   ],
   "starter": "def is_valid_bst(root: TreeNode | None) -> bool:\n    # Return True if every node is strictly between the bounds set by its ancestors.\n    pass\n",
   "solution": "def is_valid_bst(root: TreeNode | None) -> bool:\n    def check(node, low, high):\n        if node is None:\n            return True\n        if not (low < node.val < high):\n            return False\n        return check(node.left, low, node.val) and check(node.right, node.val, high)\n\n    return check(root, float(\"-inf\"), float(\"inf\"))\n",
   "tests": "\ndef _bst(lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    return TreeNode(mid, _bst(lo, mid - 1), _bst(mid + 1, hi))\n\n\ndef _large_broken():\n    root = _bst(1, 2**14 - 1)\n    node = root\n    while node.left:\n        node = node.left\n    node.val = 10**9  # the smallest spot now holds a huge value\n    return is_valid_bst(root)\n\n\ndef _chain():\n    root = TreeNode(1)\n    node = root\n    for v in range(2, 501):\n        node.right = TreeNode(v)\n        node = node.right\n    return is_valid_bst(root)\n\n\nCASES = [\n    (\"Simple valid tree\", lambda: expect(is_valid_bst(build_tree([2, 1, 3])), True, \"is_valid_bst([2, 1, 3])\")),\n    (\"Right child too small\", lambda: expect(is_valid_bst(build_tree([5, 1, 4, None, None, 3, 6])), False, \"is_valid_bst([5, 1, 4, None, None, 3, 6])\")),\n    (\"Deep node breaks an ancestor's rule\", lambda: expect(is_valid_bst(build_tree([5, 4, 6, None, None, 3, 7])), False, \"is_valid_bst([5, 4, 6, None, None, 3, 7])\")),\n    (\"Empty tree\", lambda: expect(is_valid_bst(None), True, \"is_valid_bst(None)\")),\n    (\"One node\", lambda: expect(is_valid_bst(build_tree([1])), True, \"is_valid_bst([1])\")),\n    (\"Duplicates are not allowed\", lambda: expect(is_valid_bst(build_tree([2, 2, 2])), False, \"is_valid_bst([2, 2, 2])\")),\n    (\"Equal value on the left\", lambda: expect(is_valid_bst(build_tree([1, 1])), False, \"is_valid_bst([1, 1])\")),\n    (\"Negative values\", lambda: expect(is_valid_bst(build_tree([0, -1])), True, \"is_valid_bst([0, -1])\")),\n    (\"Very large values\", lambda: expect(is_valid_bst(build_tree([2**31 - 1])), True, \"is_valid_bst([2**31 - 1])\")),\n    (\"Right chain 500 deep\", lambda: expect(_chain(), True, \"is_valid_bst(right chain)\")),\n    (\"Large valid BST\", lambda: expect(is_valid_bst(_bst(1, 2**14 - 1)), True, \"is_valid_bst(16,383 values)\")),\n    (\"Large BST with one bad leaf\", lambda: expect(_large_broken(), False, \"is_valid_bst(one leaf too big)\")),\n]\n",
   "traps": [
    "Comparing each node only to its direct children. In [5, 4, 6, None, None, 3, 7] the 3 is a valid right child of 6 locally but is smaller than the root 5.",
    "Using <= or >= for the bounds. Duplicates are not allowed, so the bounds must be strict.",
    "Starting the bounds at 0 or at the integer limits. Use infinity, since values can be any int."
   ],
   "followups": [
    {
     "q": "Can you do it with an in-order traversal?",
     "a": "Yes. Walk in order and keep the previous value; if any value is not larger than the one before it, return False. O(n) time, O(h) space."
    },
    {
     "q": "What if duplicates are allowed on one side?",
     "a": "Make one bound inclusive, for example left may equal the parent. State the rule before you code."
    },
    {
     "q": "How would you find which two nodes were swapped by mistake?",
     "a": "Do an in-order walk and note the places where the order drops. The first drop's larger node and the last drop's smaller node are the swapped pair."
    }
   ],
   "flashcards": [
    {
     "front": "Validate BST: what do you pass down on each call?",
     "back": "A low and a high bound that the node's value must be strictly between."
    },
    {
     "front": "Validate BST: how do the bounds change going left?",
     "back": "The high bound becomes the parent's value; low stays."
    },
    {
     "front": "Validate BST: what does an in-order walk of a valid BST look like?",
     "back": "Strictly increasing values."
    }
   ],
   "related": [
    "kth-smallest-element-in-a-bst",
    "lowest-common-ancestor-of-a-bst",
    "same-tree"
   ],
   "video": "s6ATEkipzow",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "isValidBST",
     "params": [
      "root: Optional[TreeNode]"
     ],
     "returns": "bool",
     "examples": [
      [
       "[2,1,3]"
      ],
      [
       "[5,1,4,null,null,3,6]"
      ]
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def isValidBST(self, root: Optional[TreeNode]) -> bool:\n        \n",
    "shim": "if 'is_valid_bst' not in globals():\n    def is_valid_bst(*args, **kwargs):\n        return Solution().isValidBST(*args, **kwargs)\n",
    "reference": "_reference_is_valid_bst = is_valid_bst\nclass Solution:\n    def isValidBST(self, *args, **kwargs):\n        return _reference_is_valid_bst(*args, **kwargs)\n",
    "solution": "def is_valid_bst(root: TreeNode | None) -> bool:\n    def check(node, low, high):\n        if node is None:\n            return True\n        if not (low < node.val < high):\n            return False\n        return check(node.left, low, node.val) and check(node.right, node.val, high)\n\n    return check(root, float(\"-inf\"), float(\"inf\"))\n\n\nclass Solution:\n    def isValidBST(self, root: Optional[TreeNode]) -> bool:\n        return is_valid_bst(root)\n",
    "js": "/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\n/**\n * @param {TreeNode} root\n * @return {boolean}\n */\nvar isValidBST = function(root) {\n    \n};\n",
    "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public boolean isValidBST(TreeNode root) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "kth-smallest-element-in-a-bst",
   "number": 230,
   "title": "Kth Smallest Element in a BST",
   "difficulty": "Medium",
   "pattern": "trees",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
   "summary": "Given a binary search tree and a number k, return the k-th smallest value, counting from 1.",
   "cues": [
    "k-th smallest in a BST",
    "sorted order comes for free",
    "stop early once you have it"
   ],
   "idea": "Reading a BST in order gives its values from smallest to largest. Walk in order with a stack, count as you visit nodes, and return the value when the count reaches k. You don't need to read the rest of the tree.",
   "approaches": [
    {
     "name": "Collect everything in order, take index k - 1",
     "idea": "Do a full in-order traversal into a list and return list[k - 1].",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Iterative in-order, stop at k",
     "idea": "Go as far left as possible with a stack, pop a node, count it, then move to its right child. Return on the k-th pop.",
     "time": "O(h + k)",
     "space": "O(h)"
    }
   ],
   "starter": "def kth_smallest(root: TreeNode, k: int) -> int:\n    # k starts at 1. Return the k-th smallest value in the BST.\n    pass\n",
   "solution": "def kth_smallest(root: TreeNode, k: int) -> int:\n    stack = []\n    node = root\n    while stack or node:\n        while node:  # go as far left as possible\n            stack.append(node)\n            node = node.left\n        node = stack.pop()\n        k -= 1\n        if k == 0:\n            return node.val\n        node = node.right\n    return -1\n",
   "tests": "\ndef _bst(lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    return TreeNode(mid, _bst(lo, mid - 1), _bst(mid + 1, hi))\n\n\ndef _chain():\n    root = TreeNode(1)\n    node = root\n    for v in range(2, 501):\n        node.right = TreeNode(v)\n        node = node.right\n    return root\n\n\nCASES = [\n    (\"Smallest value\", lambda: expect(kth_smallest(build_tree([3, 1, 4, None, 2]), 1), 1, \"kth_smallest([3, 1, 4, None, 2], 1)\")),\n    (\"Middle value\", lambda: expect(kth_smallest(build_tree([5, 3, 6, 2, 4, None, None, 1]), 3), 3, \"kth_smallest(..., 3)\")),\n    (\"Largest value\", lambda: expect(kth_smallest(build_tree([5, 3, 6, 2, 4, None, None, 1]), 6), 6, \"kth_smallest(..., 6)\")),\n    (\"One node\", lambda: expect(kth_smallest(build_tree([9]), 1), 9, \"kth_smallest([9], 1)\")),\n    (\"Negative values\", lambda: expect(kth_smallest(build_tree([0, -3, 3]), 1), -3, \"kth_smallest([0, -3, 3], 1)\")),\n    (\"Root is the answer\", lambda: expect(kth_smallest(build_tree([2, 1, 3]), 2), 2, \"kth_smallest([2, 1, 3], 2)\")),\n    (\"Right chain\", lambda: expect(kth_smallest(_chain(), 400), 400, \"kth_smallest(right chain, 400)\")),\n    (\"Large balanced BST\", lambda: expect(kth_smallest(_bst(1, 2**15 - 1), 12345), 12345, \"kth_smallest(32,767 values, 12345)\")),\n]\n",
   "traps": [
    "Counting from 0. The k in the problem starts at 1.",
    "Collecting every value even when k is small. Stop as soon as the count reaches k.",
    "Forgetting to move to node.right after popping, so you only ever see the left spine."
   ],
   "followups": [
    {
     "q": "What if the tree changes a lot and you ask for k-th smallest often?",
     "a": "Store the size of each node's subtree. Then at each node compare k with the left size to decide where to go. O(h) per query."
    },
    {
     "q": "Why is the iterative version better than recursion here?",
     "a": "You can return the moment you reach k, and you avoid recursion limits on a deep tree."
    },
    {
     "q": "How do you find the k-th largest?",
     "a": "Do a reverse in-order walk: right, node, left."
    }
   ],
   "flashcards": [
    {
     "front": "Kth smallest in a BST: what traversal and why?",
     "back": "In-order, because it visits values in increasing order."
    },
    {
     "front": "Kth smallest: what does the stack hold?",
     "back": "The path of ancestors still waiting to be visited."
    },
    {
     "front": "Kth smallest: how to make repeated queries O(h)?",
     "back": "Store subtree sizes in each node."
    }
   ],
   "related": [
    "validate-binary-search-tree",
    "lowest-common-ancestor-of-a-bst",
    "kth-largest-element-in-an-array"
   ],
   "video": "5LUXSvjmGCw",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "kthSmallest",
     "params": [
      "root: Optional[TreeNode]",
      "k: int"
     ],
     "returns": "int",
     "examples": [
      [
       "[3,1,4,null,2]",
       "1"
      ],
      [
       "[5,3,6,2,4,null,null,1]",
       "3"
      ]
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def kthSmallest(self, root: Optional[TreeNode], k: int) -> int:\n        \n",
    "shim": "if 'kth_smallest' not in globals():\n    def kth_smallest(*args, **kwargs):\n        return Solution().kthSmallest(*args, **kwargs)\n",
    "reference": "_reference_kth_smallest = kth_smallest\nclass Solution:\n    def kthSmallest(self, *args, **kwargs):\n        return _reference_kth_smallest(*args, **kwargs)\n",
    "solution": "def kth_smallest(root: TreeNode, k: int) -> int:\n    stack = []\n    node = root\n    while stack or node:\n        while node:  # go as far left as possible\n            stack.append(node)\n            node = node.left\n        node = stack.pop()\n        k -= 1\n        if k == 0:\n            return node.val\n        node = node.right\n    return -1\n\n\nclass Solution:\n    def kthSmallest(self, root: Optional[TreeNode], k: int) -> int:\n        return kth_smallest(root, k)\n",
    "js": "/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\n/**\n * @param {TreeNode} root\n * @param {number} k\n * @return {number}\n */\nvar kthSmallest = function(root, k) {\n    \n};\n",
    "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public int kthSmallest(TreeNode root, int k) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "construct-binary-tree-from-preorder-and-inorder",
   "number": 105,
   "title": "Construct Binary Tree from Preorder and Inorder Traversal",
   "difficulty": "Medium",
   "pattern": "trees",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
   "summary": "Rebuild a binary tree from its preorder and inorder traversals. All values in the tree are different.",
   "cues": [
    "two traversals given, rebuild the tree",
    "preorder tells you the root",
    "all values are unique"
   ],
   "idea": "The first preorder value is the root. Find it in the inorder list: everything to its left is the left subtree, everything to its right is the right subtree. Repeat on each side, using a dictionary for the inorder positions so each lookup is O(1).",
   "approaches": [
    {
     "name": "Slice the lists and search for the root",
     "idea": "Find the root with list.index, then recurse on slices of both lists. Slicing copies and index scans.",
     "time": "O(n^2)",
     "space": "O(n^2) with copies"
    },
    {
     "name": "Position dictionary and a preorder iterator",
     "idea": "Map each value to its inorder index. Recurse on inorder bounds and take the next root from the preorder iterator, building left before right.",
     "time": "O(n)",
     "space": "O(n)"
    }
   ],
   "starter": "def construct_tree(preorder: list[int], inorder: list[int]) -> TreeNode | None:\n    # Rebuild the tree and return its root, or None if the lists are empty.\n    pass\n",
   "solution": "def construct_tree(preorder: list[int], inorder: list[int]) -> TreeNode | None:\n    where = {v: i for i, v in enumerate(inorder)}\n    roots = iter(preorder)  # preorder hands out roots in the order we need them\n\n    def build(lo, hi):  # builds from inorder[lo:hi]\n        if lo >= hi:\n            return None\n        val = next(roots)\n        mid = where[val]\n        node = TreeNode(val)\n        node.left = build(lo, mid)  # left must come first: preorder visits it first\n        node.right = build(mid + 1, hi)\n        return node\n\n    return build(0, len(inorder))\n",
   "tests": "\ndef _orders(i, n, pre, ino):\n    if i > n:\n        return\n    pre.append(i)\n    _orders(2 * i, n, pre, ino)\n    ino.append(i)\n    _orders(2 * i + 1, n, pre, ino)\n\n\ndef _full():\n    n = 2**12 - 1\n    pre, ino = [], []\n    _orders(1, n, pre, ino)\n    expect(to_level_list(construct_tree(pre, ino)), list(range(1, n + 1)), \"level order of the rebuilt full tree\")\n\n\ndef _left_chain():\n    n = 500\n    got = construct_tree(list(range(n, 0, -1)), list(range(1, n + 1)))\n    depth, node = 0, got\n    while node:\n        depth, node = depth + 1, node.left\n    expect(depth, n, \"depth of the rebuilt left chain\")\n\n\nCASES = [\n    (\"Mixed tree\", lambda: expect(to_level_list(construct_tree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])), [3, 9, 20, None, None, 15, 7], \"construct_tree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])\")),\n    (\"One node\", lambda: expect(to_level_list(construct_tree([1], [1])), [1], \"construct_tree([1], [1])\")),\n    (\"Empty lists\", lambda: expect(construct_tree([], []), None, \"construct_tree([], [])\")),\n    (\"Left chain\", lambda: expect(to_level_list(construct_tree([3, 2, 1], [1, 2, 3])), [3, 2, None, 1], \"construct_tree([3, 2, 1], [1, 2, 3])\")),\n    (\"Right chain\", lambda: expect(to_level_list(construct_tree([1, 2, 3], [1, 2, 3])), [1, None, 2, None, 3], \"construct_tree([1, 2, 3], [1, 2, 3])\")),\n    (\"Negative values\", lambda: expect(to_level_list(construct_tree([-1, -2, -3], [-2, -1, -3])), [-1, -2, -3], \"construct_tree with negatives\")),\n    (\"Left chain 500 deep\", _left_chain),\n    (\"Full tree with 4,095 nodes\", _full),\n]\n",
   "traps": [
    "Building the right subtree before the left. Preorder visits the left subtree first, so the iterator hands out left roots first.",
    "Using list.index inside the recursion and copying slices. That makes it O(n^2); precompute positions in a dictionary.",
    "Taking the left subtree size from the wrong list, or mixing up bounds in inorder and preorder."
   ],
   "followups": [
    {
     "q": "What changes for inorder and postorder?",
     "a": "The last postorder value is the root. Walk postorder backwards and build the right subtree before the left."
    },
    {
     "q": "Why can't preorder and postorder alone rebuild the tree?",
     "a": "Without inorder you can't tell whether a lone child is left or right, so several trees fit. They work only for full trees."
    },
    {
     "q": "What if values repeat?",
     "a": "The dictionary of positions breaks down, since one value has many positions. You would need extra information, such as subtree sizes."
    }
   ],
   "flashcards": [
    {
     "front": "Preorder + inorder: how do you find the root?",
     "back": "The first value of the current preorder section."
    },
    {
     "front": "Preorder + inorder: what does the inorder list tell you?",
     "back": "Which values are in the left subtree (before the root) and which are in the right (after it)."
    },
    {
     "front": "Why a dictionary of inorder indexes?",
     "back": "It turns the root's position lookup from O(n) into O(1), so the whole build is O(n)."
    },
    {
     "front": "Why build the left subtree first?",
     "back": "Preorder lists the root, then the whole left subtree, then the right subtree."
    }
   ],
   "related": [
    "serialize-and-deserialize-binary-tree",
    "validate-binary-search-tree",
    "same-tree"
   ],
   "video": "ihj4IQGZ2zc",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "buildTree",
     "params": [
      "preorder: List[int]",
      "inorder: List[int]"
     ],
     "returns": "Optional[TreeNode]",
     "examples": [
      [
       "[3,9,20,15,7]",
       "[9,3,15,20,7]"
      ],
      [
       "[-1]",
       "[-1]"
      ]
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:\n        \n",
    "shim": "if 'construct_tree' not in globals():\n    def construct_tree(*args, **kwargs):\n        return Solution().buildTree(*args, **kwargs)\n",
    "reference": "_reference_construct_tree = construct_tree\nclass Solution:\n    def buildTree(self, *args, **kwargs):\n        return _reference_construct_tree(*args, **kwargs)\n",
    "solution": "def construct_tree(preorder: list[int], inorder: list[int]) -> TreeNode | None:\n    where = {v: i for i, v in enumerate(inorder)}\n    roots = iter(preorder)  # preorder hands out roots in the order we need them\n\n    def build(lo, hi):  # builds from inorder[lo:hi]\n        if lo >= hi:\n            return None\n        val = next(roots)\n        mid = where[val]\n        node = TreeNode(val)\n        node.left = build(lo, mid)  # left must come first: preorder visits it first\n        node.right = build(mid + 1, hi)\n        return node\n\n    return build(0, len(inorder))\n\n\nclass Solution:\n    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:\n        return construct_tree(preorder, inorder)\n",
    "js": "/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\n/**\n * @param {number[]} preorder\n * @param {number[]} inorder\n * @return {TreeNode}\n */\nvar buildTree = function(preorder, inorder) {\n    \n};\n",
    "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public TreeNode buildTree(int[] preorder, int[] inorder) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "binary-tree-maximum-path-sum",
   "number": 124,
   "title": "Binary Tree Maximum Path Sum",
   "difficulty": "Hard",
   "pattern": "trees",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
   "summary": "Find the largest sum you can get from any path in a binary tree. A path follows parent-child links, visits each node at most once, and can start and end anywhere.",
   "cues": [
    "path can start and end at any node",
    "values may be negative",
    "the best path bends at some node"
   ],
   "idea": "At every node, the best path that bends there is its value plus the best downward gain from each side, ignoring any side whose gain is negative. A parent can only extend one side, so each node returns its value plus its better side, never less than its own value.",
   "approaches": [
    {
     "name": "Try every node as the top, with a separate search each time",
     "idea": "For each node, compute the best downward path on both sides with a helper that is called again for every node.",
     "time": "O(n^2) worst case",
     "space": "O(h)"
    },
    {
     "name": "One post-order pass",
     "idea": "A helper returns the best downward path starting at a node, and updates a global best with value + left gain + right gain, where a negative gain counts as 0.",
     "time": "O(n)",
     "space": "O(h)"
    }
   ],
   "starter": "def max_path_sum(root: TreeNode) -> int:\n    # Return the largest sum of any path. The tree has at least one node.\n    pass\n",
   "solution": "def max_path_sum(root: TreeNode) -> int:\n    best = root.val\n\n    def gain(node):  # best sum of a path that starts at node and only goes down\n        nonlocal best\n        if node is None:\n            return 0\n        left = max(gain(node.left), 0)  # drop a side that would hurt\n        right = max(gain(node.right), 0)\n        best = max(best, node.val + left + right)  # path that bends here\n        return node.val + max(left, right)  # a parent can use only one side\n\n    gain(root)\n    return best\n",
   "tests": "\ndef _chain(n, val):\n    root = TreeNode(val)\n    node = root\n    for _ in range(n - 1):\n        node.left = TreeNode(val)\n        node = node.left\n    return root\n\n\nCASES = [\n    (\"Simple sum of all three\", lambda: expect(max_path_sum(build_tree([1, 2, 3])), 6, \"max_path_sum([1, 2, 3])\")),\n    (\"Skips a negative root's other side\", lambda: expect(max_path_sum(build_tree([-10, 9, 20, None, None, 15, 7])), 42, \"max_path_sum([-10, 9, 20, None, None, 15, 7])\")),\n    (\"Single negative node\", lambda: expect(max_path_sum(build_tree([-3])), -3, \"max_path_sum([-3])\")),\n    (\"All negative\", lambda: expect(max_path_sum(build_tree([-2, -1])), -1, \"max_path_sum([-2, -1])\")),\n    (\"Positive root, negative child\", lambda: expect(max_path_sum(build_tree([2, -1])), 2, \"max_path_sum([2, -1])\")),\n    (\"Best path avoids the root\", lambda: expect(max_path_sum(build_tree([-5, 4, -6, 3, 5])), 12, \"max_path_sum([-5, 4, -6, 3, 5])\")),\n    (\"Big negative in the middle\", lambda: expect(max_path_sum(build_tree([1, -100, 1, 50, 50])), 50, \"max_path_sum([1, -100, 1, 50, 50])\")),\n    (\"Chain of 500 ones\", lambda: expect(max_path_sum(_chain(500, 1)), 500, \"max_path_sum(chain of 500 ones)\")),\n    (\"Full tree of ones, 32,767 nodes\", lambda: expect(max_path_sum(build_tree([1] * (2**15 - 1))), 29, \"max_path_sum(full tree of ones)\")),\n]\n",
   "traps": [
    "Initializing the best to 0. If every value is negative the answer is the least negative node, so start from the root's value or negative infinity.",
    "Returning node.val + left + right from the helper. A parent can extend only one side, so return node.val + max(left, right).",
    "Forgetting to ignore negative gains, which drags the sum down when you could just stop."
   ],
   "followups": [
    {
     "q": "How is this different from Diameter of a Binary Tree?",
     "a": "Same shape: one value is returned upward and another is recorded for paths that bend at a node. Here you add values and drop negative sides; there you add edge counts."
    },
    {
     "q": "How would you return the path itself?",
     "a": "Store with each gain which child it came from and remember the best bend node, then walk down both sides from it."
    },
    {
     "q": "What if the path must start at the root?",
     "a": "Then there is no bend. It is the best downward path from the root and is just the helper's return value, with the choice to stop at any node."
    }
   ],
   "flashcards": [
    {
     "front": "Max path sum: what does the helper return?",
     "back": "The best sum of a path that starts at this node and goes down one side only."
    },
    {
     "front": "Max path sum: what do you record at each node?",
     "back": "node.val + left gain + right gain, where negative gains count as 0."
    },
    {
     "front": "Max path sum: what do you do with a negative child gain?",
     "back": "Treat it as 0; don't include that side."
    }
   ],
   "related": [
    "diameter-of-binary-tree",
    "maximum-depth-of-binary-tree",
    "validate-binary-search-tree"
   ],
   "video": "Hr5cWUld4vU",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "maxPathSum",
     "params": [
      "root: Optional[TreeNode]"
     ],
     "returns": "int",
     "examples": [
      [
       "[1,2,3]"
      ],
      [
       "[-10,9,20,null,null,15,7]"
      ]
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def maxPathSum(self, root: Optional[TreeNode]) -> int:\n        \n",
    "shim": "if 'max_path_sum' not in globals():\n    def max_path_sum(*args, **kwargs):\n        return Solution().maxPathSum(*args, **kwargs)\n",
    "reference": "_reference_max_path_sum = max_path_sum\nclass Solution:\n    def maxPathSum(self, *args, **kwargs):\n        return _reference_max_path_sum(*args, **kwargs)\n",
    "solution": "def max_path_sum(root: TreeNode) -> int:\n    best = root.val\n\n    def gain(node):  # best sum of a path that starts at node and only goes down\n        nonlocal best\n        if node is None:\n            return 0\n        left = max(gain(node.left), 0)  # drop a side that would hurt\n        right = max(gain(node.right), 0)\n        best = max(best, node.val + left + right)  # path that bends here\n        return node.val + max(left, right)  # a parent can use only one side\n\n    gain(root)\n    return best\n\n\nclass Solution:\n    def maxPathSum(self, root: Optional[TreeNode]) -> int:\n        return max_path_sum(root)\n",
    "js": "/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\n/**\n * @param {TreeNode} root\n * @return {number}\n */\nvar maxPathSum = function(root) {\n    \n};\n",
    "java": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\nclass Solution {\n    public int maxPathSum(TreeNode root) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "serialize-and-deserialize-binary-tree",
   "number": 297,
   "title": "Serialize and Deserialize Binary Tree",
   "difficulty": "Hard",
   "pattern": "trees",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
   "summary": "Write a class that turns a binary tree into a string and turns that string back into the same tree. You choose the string format.",
   "cues": [
    "turn a tree into a string and back",
    "you design the format",
    "must keep the shape, not just the values"
   ],
   "idea": "Write the tree level by level, using a marker such as # for a missing child, with commas between tokens. To rebuild, read the tokens in the same order: each node taken from a queue gets the next two tokens as its left and right children.",
   "approaches": [
    {
     "name": "Preorder values only",
     "idea": "Write just the values in preorder. This loses the shape, so many trees give the same string and you can't rebuild them.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Level order with a marker for None",
     "idea": "Write every node, including None for missing children, in breadth-first order. Rebuild with a queue, giving each node the next two tokens.",
     "time": "O(n)",
     "space": "O(n)"
    }
   ],
   "starter": "class Codec:\n    def serialize(self, root: TreeNode | None) -> str:\n        # Return a string that describes the whole tree.\n        pass\n\n    def deserialize(self, data: str) -> TreeNode | None:\n        # Rebuild the same tree from the string that serialize returned.\n        pass\n",
   "solution": "from collections import deque\n\n\nclass Codec:\n    def serialize(self, root: TreeNode | None) -> str:\n        tokens = []\n        queue = deque([root])\n        while queue:\n            node = queue.popleft()\n            if node is None:\n                tokens.append(\"#\")\n            else:\n                tokens.append(str(node.val))\n                queue.append(node.left)\n                queue.append(node.right)\n        return \",\".join(tokens)\n\n    def deserialize(self, data: str) -> TreeNode | None:\n        tokens = data.split(\",\")\n        if tokens[0] == \"#\":\n            return None\n        root = TreeNode(int(tokens[0]))\n        queue = deque([root])\n        i = 1\n        while queue:\n            node = queue.popleft()\n            if tokens[i] != \"#\":\n                node.left = TreeNode(int(tokens[i]))\n                queue.append(node.left)\n            if tokens[i + 1] != \"#\":\n                node.right = TreeNode(int(tokens[i + 1]))\n                queue.append(node.right)\n            i += 2\n        return root\n",
   "tests": "\ndef _round_trip(root):\n    data = Codec().serialize(root)\n    return to_level_list(Codec().deserialize(data))\n\n\ndef _chain(n, side):\n    root = TreeNode(1)\n    node = root\n    for v in range(2, n + 1):\n        child = TreeNode(v)\n        if side == \"left\":\n            node.left = child\n        else:\n            node.right = child\n        node = child\n    return root\n\n\ndef _deep():\n    out = Codec().deserialize(Codec().serialize(_chain(3000, \"left\")))\n    depth, node = 0, out\n    while node:\n        depth, node = depth + 1, node.left\n    expect(depth, 3000, \"depth after a round trip of a 3,000-node chain\")\n\n\nCASES = [\n    (\"Mixed tree\", lambda: expect(_round_trip(build_tree([1, 2, 3, None, None, 4, 5])), [1, 2, 3, None, None, 4, 5], \"round trip of [1, 2, 3, None, None, 4, 5]\")),\n    (\"Empty tree\", lambda: expect(Codec().deserialize(Codec().serialize(None)), None, \"round trip of None\")),\n    (\"One node\", lambda: expect(_round_trip(build_tree([7])), [7], \"round trip of [7]\")),\n    (\"serialize returns a string\", lambda: expect(isinstance(Codec().serialize(build_tree([1, 2])), str), True, \"type of serialize result\")),\n    (\"Negative and multi-digit values\", lambda: expect(_round_trip(build_tree([-1, 10, 200, None, 3, -45])), [-1, 10, 200, None, 3, -45], \"round trip with -1, 10, 200\")),\n    (\"Only a right child\", lambda: expect(_round_trip(build_tree([1, None, 2])), [1, None, 2], \"round trip of [1, None, 2]\")),\n    (\"Duplicate values\", lambda: expect(_round_trip(build_tree([2, 2, 2, 2, None, None, 2])), [2, 2, 2, 2, None, None, 2], \"round trip with duplicates\")),\n    (\"Chain 3,000 deep\", _deep),\n    (\"Full tree with 8,191 nodes\", lambda: expect(_round_trip(build_tree(list(range(1, 2**13)))), list(range(1, 2**13)), \"round trip of a full tree\")),\n]\n",
   "traps": [
    "Writing only the values. Without a marker for missing children, different shapes give the same string.",
    "Using a separator that can appear in a value, or forgetting that values can be negative or have several digits.",
    "Keeping state in the object between serialize and deserialize. A fresh Codec must be able to decode the string."
   ],
   "followups": [
    {
     "q": "Can you use preorder instead?",
     "a": "Yes. Preorder with # markers for None works: read the next token, and if it isn't #, build the left subtree and then the right. It is shorter but recurses."
    },
    {
     "q": "How would you make the string smaller?",
     "a": "Drop trailing # markers, or write a binary format with a bit per missing child. For a BST, preorder values alone are enough, since order rebuilds the shape."
    },
    {
     "q": "Why does the format need to be self-describing?",
     "a": "The decoder only gets the string, with no shared state, so every piece of structure has to be in it."
    }
   ],
   "flashcards": [
    {
     "front": "Serialize a tree: why mark missing children?",
     "back": "Without markers, the shape is lost and several trees share one string."
    },
    {
     "front": "Deserialize a level-order string: what do you do with each node from the queue?",
     "back": "Read the next two tokens and make them its left and right children, queueing the real ones."
    },
    {
     "front": "Serialize a tree: why choose BFS over recursion?",
     "back": "It doesn't hit the recursion limit on a deep tree."
    }
   ],
   "related": [
    "construct-binary-tree-from-preorder-and-inorder",
    "binary-tree-level-order-traversal",
    "same-tree"
   ],
   "video": "u4JAi2JJhI8",
   "walk": true,
   "leetcode": {
    "spec": {
     "returns": {
      "serialize": "str",
      "deserialize": "TreeNode"
     },
     "examples": [
      [
       "[1,2,3,null,null,4,5]"
      ],
      [
       "[]"
      ]
     ],
     "driver": "def drive(ns, args):\n    # LeetCode's judge: deserialize(serialize(root)) must give the same tree back.\n    root = ns['build_tree'](args[0])\n    return ns['Codec']().deserialize(ns['Codec']().serialize(root)) or []\n",
     "design": "Codec",
     "methods": {
      "serialize": [
       "root: TreeNode"
      ],
      "deserialize": [
       "data: str"
      ]
     },
     "argnames": [
      "root"
     ]
    },
    "starter": "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Codec:\n\n    def serialize(self, root: TreeNode) -> str:\n        \n\n    def deserialize(self, data: str) -> TreeNode:\n        \n",
    "shim": "\n",
    "reference": "\n",
    "solution": "from collections import deque\n\n\nclass Codec:\n    def serialize(self, root: TreeNode | None) -> str:\n        tokens = []\n        queue = deque([root])\n        while queue:\n            node = queue.popleft()\n            if node is None:\n                tokens.append(\"#\")\n            else:\n                tokens.append(str(node.val))\n                queue.append(node.left)\n                queue.append(node.right)\n        return \",\".join(tokens)\n\n    def deserialize(self, data: str) -> TreeNode | None:\n        tokens = data.split(\",\")\n        if tokens[0] == \"#\":\n            return None\n        root = TreeNode(int(tokens[0]))\n        queue = deque([root])\n        i = 1\n        while queue:\n            node = queue.popleft()\n            if tokens[i] != \"#\":\n                node.left = TreeNode(int(tokens[i]))\n                queue.append(node.left)\n            if tokens[i + 1] != \"#\":\n                node.right = TreeNode(int(tokens[i + 1]))\n                queue.append(node.right)\n            i += 2\n        return root\n"
   }
  },
  {
   "slug": "implement-trie",
   "number": 208,
   "title": "Implement Trie (Prefix Tree)",
   "difficulty": "Medium",
   "pattern": "tries",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/implement-trie-prefix-tree/",
   "summary": "Build a prefix tree that stores words. It should insert a word, check whether a whole word was inserted, and check whether any inserted word starts with a given prefix.",
   "cues": [
    "words that share prefixes",
    "starts with",
    "many lookups by prefix"
   ],
   "idea": "Make a tree where each edge is a letter and each path from the root spells a prefix. Mark the node where a stored word ends. Searching and prefix checks both walk the letters; they differ only in whether the last node must be marked.",
   "approaches": [
    {
     "name": "A set of words",
     "idea": "Store words in a set. Whole-word lookup is fast, but a prefix check has to scan every word.",
     "time": "search O(L), starts_with O(n * L)",
     "space": "O(total letters)"
    },
    {
     "name": "Trie of nested dictionaries",
     "idea": "Each node maps a letter to a child node. A special key marks the end of a word. All three operations walk one node per letter.",
     "time": "O(L) per operation",
     "space": "O(total letters)"
    }
   ],
   "starter": "class Trie:\n    def __init__(self):\n        pass\n\n    def insert(self, word: str) -> None:\n        # Add the word to the trie.\n        pass\n\n    def search(self, word: str) -> bool:\n        # Return True only if this exact word was inserted.\n        pass\n\n    def starts_with(self, prefix: str) -> bool:\n        # Return True if any inserted word begins with prefix.\n        pass\n",
   "solution": "class Trie:\n    def __init__(self):\n        self.root = {}  # each node: letter -> child node; \"$\" marks a word end\n\n    def insert(self, word: str) -> None:\n        node = self.root\n        for ch in word:\n            node = node.setdefault(ch, {})\n        node[\"$\"] = True\n\n    def _walk(self, text):\n        node = self.root\n        for ch in text:\n            node = node.get(ch)\n            if node is None:\n                return None\n        return node\n\n    def search(self, word: str) -> bool:\n        node = self._walk(word)\n        return node is not None and \"$\" in node\n\n    def starts_with(self, prefix: str) -> bool:\n        return self._walk(prefix) is not None\n",
   "tests": "\ndef _basic():\n    t = Trie()\n    t.insert(\"car\")\n    expect([t.search(\"car\"), t.search(\"ca\"), t.starts_with(\"ca\")], [True, False, True], \"after insert('car'): search car, search ca, starts_with ca\")\n    t.insert(\"ca\")\n    expect(t.search(\"ca\"), True, \"search('ca') after insert('ca')\")\n\n\ndef _prefix_words():\n    t = Trie()\n    for w in [\"app\", \"apple\", \"apply\"]:\n        t.insert(w)\n    expect([t.search(\"app\"), t.search(\"appl\"), t.starts_with(\"appl\"), t.search(\"apples\"), t.starts_with(\"b\")], [True, False, True, False, False], \"app / apple / apply\")\n\n\ndef _empty():\n    t = Trie()\n    expect([t.search(\"a\"), t.starts_with(\"a\")], [False, False], \"nothing inserted\")\n\n\ndef _single():\n    t = Trie()\n    t.insert(\"a\")\n    expect([t.search(\"a\"), t.starts_with(\"a\"), t.search(\"aa\"), t.starts_with(\"aa\")], [True, True, False, False], \"single letter\")\n\n\ndef _dupes():\n    t = Trie()\n    t.insert(\"hello\")\n    t.insert(\"hello\")\n    expect([t.search(\"hello\"), t.search(\"hell\"), t.starts_with(\"hell\")], [True, False, True], \"duplicate insert\")\n\n\ndef _many():\n    t = Trie()\n    for i in range(0, 20000, 2):\n        t.insert(str(i))\n    even = all(t.search(str(i)) for i in range(0, 20000, 2))\n    odd = any(t.search(str(i)) for i in range(1, 20000, 2))\n    expect([even, odd, t.starts_with(\"199\"), t.starts_with(\"20000\")], [True, False, True, False], \"20,000 numbers as words\")\n\n\nCASES = [\n    (\"Insert, search, prefix\", _basic),\n    (\"Words that are prefixes of each other\", _prefix_words),\n    (\"Empty trie\", _empty),\n    (\"One-letter word\", _single),\n    (\"Inserting twice is harmless\", _dupes),\n    (\"Many words\", _many),\n]\n",
   "traps": [
    "Making search and starts_with the same check. A prefix is not a word unless you marked where a word ends.",
    "Using a missing-key lookup like node[ch] without handling a missing child, which raises KeyError for words that are not stored.",
    "Storing the whole word in each node instead of one letter per edge, which wastes the sharing that makes a trie useful."
   ],
   "followups": [
    {
     "q": "When is a trie better than a hash set?",
     "a": "When you need prefix questions: autocomplete, starts-with, longest common prefix. A set can't answer those without scanning."
    },
    {
     "q": "How would you delete a word?",
     "a": "Unmark its end. Optionally walk back up and remove child nodes that now have no children and no end mark."
    },
    {
     "q": "How do you reduce memory for a large alphabet?",
     "a": "Use dictionaries instead of fixed arrays of 26 or more, or compress chains of single-child nodes into one edge (a radix tree)."
    }
   ],
   "flashcards": [
    {
     "front": "Trie: what does each edge and each node represent?",
     "back": "An edge is one letter; a node is the prefix spelled by the path to it."
    },
    {
     "front": "Trie: how do search and starts_with differ?",
     "back": "Both walk the letters; search also requires the end-of-word mark on the last node."
    },
    {
     "front": "Trie: time to insert or look up a word of length L",
     "back": "O(L), independent of how many words are stored."
    },
    {
     "front": "Cue: 'starts with' over many words",
     "back": "A trie."
    }
   ],
   "related": [
    "design-add-and-search-words",
    "word-search-ii",
    "find-median-from-data-stream"
   ],
   "video": "oobqoCJlHA0",
   "walk": true,
   "leetcode": {
    "spec": {
     "returns": {
      "insert": "None",
      "search": "bool",
      "startsWith": "bool"
     },
     "examples": [
      [
       "[\"Trie\",\"insert\",\"search\",\"search\",\"startsWith\",\"insert\",\"search\"]",
       "[[],[\"apple\"],[\"apple\"],[\"app\"],[\"app\"],[\"app\"],[\"app\"]]"
      ]
     ],
     "design": "Trie",
     "methods": {
      "__init__": [],
      "insert": [
       "word: str"
      ],
      "search": [
       "word: str"
      ],
      "startsWith": [
       "prefix: str"
      ]
     }
    },
    "starter": "class Trie:\n\n    def __init__(self):\n        \n\n    def insert(self, word: str) -> None:\n        \n\n    def search(self, word: str) -> bool:\n        \n\n    def startsWith(self, prefix: str) -> bool:\n        \n",
    "shim": "Trie.starts_with = Trie.startsWith\n",
    "reference": "Trie.startsWith = Trie.starts_with\n",
    "solution": "class Trie:\n    def __init__(self):\n        self.root = {}  # each node: letter -> child node; \"$\" marks a word end\n\n    def insert(self, word: str) -> None:\n        node = self.root\n        for ch in word:\n            node = node.setdefault(ch, {})\n        node[\"$\"] = True\n\n    def _walk(self, text):\n        node = self.root\n        for ch in text:\n            node = node.get(ch)\n            if node is None:\n                return None\n        return node\n\n    def search(self, word: str) -> bool:\n        node = self._walk(word)\n        return node is not None and \"$\" in node\n\n    def starts_with(self, prefix: str) -> bool:\n        return self._walk(prefix) is not None\n\nTrie.startsWith = Trie.starts_with\n"
   }
  },
  {
   "slug": "design-add-and-search-words",
   "number": 211,
   "title": "Design Add and Search Words Data Structure",
   "difficulty": "Medium",
   "pattern": "tries",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
   "summary": "Build a word store with add_word and search, where search patterns may contain a dot that matches any single letter.",
   "cues": [
    "dot matches any letter",
    "store words, then search patterns",
    "add and search many times"
   ],
   "idea": "Store the words in a trie. A normal letter follows one child. A dot has to try every child, so search is a depth-first walk that branches at each dot and succeeds if any branch reaches an end-of-word mark at the end of the pattern.",
   "approaches": [
    {
     "name": "List of words, compare each",
     "idea": "Keep all words in lists grouped by length. For a pattern, compare it letter by letter against every word of that length.",
     "time": "search O(n * L)",
     "space": "O(total letters)"
    },
    {
     "name": "Trie with branching at dots",
     "idea": "Walk the trie one letter at a time. At a dot, recurse into every child. A letter follows its single child.",
     "time": "add O(L); search O(L) with no dots, up to O(26^d * L) with d dots",
     "space": "O(total letters)"
    }
   ],
   "starter": "class WordDictionary:\n    def __init__(self):\n        pass\n\n    def add_word(self, word: str) -> None:\n        # Store the word.\n        pass\n\n    def search(self, word: str) -> bool:\n        # word may contain \".\" which matches any single letter. Return True if a stored word matches.\n        pass\n",
   "solution": "class WordDictionary:\n    def __init__(self):\n        self.root = {}  # letter -> child; \"$\" marks a word end\n\n    def add_word(self, word: str) -> None:\n        node = self.root\n        for ch in word:\n            node = node.setdefault(ch, {})\n        node[\"$\"] = True\n\n    def search(self, word: str) -> bool:\n        def match(i, node):\n            if i == len(word):\n                return \"$\" in node\n            ch = word[i]\n            if ch == \".\":\n                return any(match(i + 1, child) for key, child in node.items() if key != \"$\")\n            return ch in node and match(i + 1, node[ch])\n\n        return match(0, self.root)\n",
   "tests": "\ndef _make(words):\n    d = WordDictionary()\n    for w in words:\n        d.add_word(w)\n    return d\n\n\ndef _plain():\n    d = _make([\"bad\", \"dad\", \"mad\"])\n    expect([d.search(\"pad\"), d.search(\"bad\"), d.search(\"ba\"), d.search(\"bads\")], [False, True, False, False], \"plain searches\")\n\n\ndef _dots():\n    d = _make([\"bad\", \"dad\", \"mad\"])\n    expect([d.search(\".ad\"), d.search(\"b..\"), d.search(\"...\"), d.search(\"b.d\"), d.search(\"....\")], [True, True, True, True, False], \"dot searches\")\n\n\ndef _empty():\n    d = WordDictionary()\n    expect([d.search(\"a\"), d.search(\".\")], [False, False], \"empty dictionary\")\n\n\ndef _one_letter():\n    d = _make([\"a\"])\n    expect([d.search(\".\"), d.search(\"a\"), d.search(\"..\"), d.search(\"b\")], [True, True, False, False], \"single-letter word\")\n\n\ndef _prefix_not_word():\n    d = _make([\"hello\"])\n    expect([d.search(\"hell.\"), d.search(\"hell\"), d.search(\"h...o\")], [True, False, True], \"prefix versus word\")\n\n\ndef _large():\n    d = _make([str(i).zfill(5) for i in range(20000)])\n    expect([d.search(\".....\"), d.search(\"1999.\"), d.search(\"20000\"), d.search(\"2...0\"), d.search(\"....7\")], [True, True, False, False, True], \"20,000 five-digit words\")\n\n\nCASES = [\n    (\"Exact words\", _plain),\n    (\"Dots in different places\", _dots),\n    (\"Nothing added yet\", _empty),\n    (\"One-letter word\", _one_letter),\n    (\"A prefix is not a word\", _prefix_not_word),\n    (\"Many words with dots\", _large),\n]\n",
   "traps": [
    "Treating a dot as a literal letter, or using it to skip to the next letter without trying every child.",
    "Returning True at the end of the pattern without checking the end-of-word mark, so a prefix of a stored word matches.",
    "Trying the end-of-word key as a child when a dot is seen. Skip that key, or the pattern can match a word that is too short."
   ],
   "followups": [
    {
     "q": "What is the worst case for search?",
     "a": "A pattern full of dots visits many branches: up to 26 to the power of the number of dots, bounded by the number of nodes in the trie."
    },
    {
     "q": "Can you make dot searches faster?",
     "a": "Group words by length first so you skip wrong lengths, or keep a set of exact words for patterns with no dots."
    },
    {
     "q": "How does this relate to Implement Trie?",
     "a": "It is the same structure. The only change is that search is recursive and branches at a dot."
    }
   ],
   "flashcards": [
    {
     "front": "Word dictionary: how do you handle a dot?",
     "back": "Try every child of the current node and succeed if any branch matches the rest."
    },
    {
     "front": "Word dictionary: how do you handle a normal letter?",
     "back": "Follow the one child for that letter, or fail if it doesn't exist."
    },
    {
     "front": "Word dictionary: when does a search succeed?",
     "back": "When the pattern is used up and the node has the end-of-word mark."
    }
   ],
   "related": [
    "implement-trie",
    "word-search-ii",
    "find-median-from-data-stream"
   ],
   "video": "BTf05gs_8iU",
   "walk": true,
   "leetcode": {
    "spec": {
     "returns": {
      "addWord": "None",
      "search": "bool"
     },
     "examples": [
      [
       "[\"WordDictionary\",\"addWord\",\"addWord\",\"addWord\",\"search\",\"search\",\"search\",\"search\"]",
       "[[],[\"bad\"],[\"dad\"],[\"mad\"],[\"pad\"],[\"bad\"],[\".ad\"],[\"b..\"]]"
      ]
     ],
     "design": "WordDictionary",
     "methods": {
      "__init__": [],
      "addWord": [
       "word: str"
      ],
      "search": [
       "word: str"
      ]
     }
    },
    "starter": "class WordDictionary:\n\n    def __init__(self):\n        \n\n    def addWord(self, word: str) -> None:\n        \n\n    def search(self, word: str) -> bool:\n        \n",
    "shim": "WordDictionary.add_word = WordDictionary.addWord\n",
    "reference": "WordDictionary.addWord = WordDictionary.add_word\n",
    "solution": "class WordDictionary:\n    def __init__(self):\n        self.root = {}  # letter -> child; \"$\" marks a word end\n\n    def add_word(self, word: str) -> None:\n        node = self.root\n        for ch in word:\n            node = node.setdefault(ch, {})\n        node[\"$\"] = True\n\n    def search(self, word: str) -> bool:\n        def match(i, node):\n            if i == len(word):\n                return \"$\" in node\n            ch = word[i]\n            if ch == \".\":\n                return any(match(i + 1, child) for key, child in node.items() if key != \"$\")\n            return ch in node and match(i + 1, node[ch])\n\n        return match(0, self.root)\n\nWordDictionary.addWord = WordDictionary.add_word\n"
   }
  },
  {
   "slug": "word-search-ii",
   "number": 212,
   "title": "Word Search II",
   "difficulty": "Hard",
   "pattern": "tries",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/word-search-ii/",
   "summary": "Given a grid of letters and a list of words, return every word that can be traced through the grid by moving to neighbouring cells up, down, left or right, using each cell at most once per word.",
   "cues": [
    "many words searched in one grid",
    "paths through neighbouring cells",
    "prefixes that fail early"
   ],
   "idea": "Put all the words in a trie. Start a depth-first search from every cell, walking the trie alongside the grid. If the current letters are not a prefix of any word, stop right away. When you reach a word's end, record it.",
   "approaches": [
    {
     "name": "Run the single-word search for each word",
     "idea": "For each word, try every starting cell with a depth-first search. Words that share prefixes repeat the same work.",
     "time": "O(W * m * n * 3^L)",
     "space": "O(L)"
    },
    {
     "name": "Trie plus one depth-first search over the grid",
     "idea": "Build a trie of the words. From each cell, follow the trie and the grid together, pruning when no word has this prefix. Clear a word once it is found.",
     "time": "O(m * n * 3^L) in the worst case, much less with pruning",
     "space": "O(total letters in words)"
    }
   ],
   "starter": "def find_words(board: list[list[str]], words: list[str]) -> list[str]:\n    # Return every word in words that can be traced in the grid (any order).\n    pass\n",
   "solution": "def find_words(board: list[list[str]], words: list[str]) -> list[str]:\n    if not board or not board[0]:\n        return []\n    root = {}\n    for word in words:\n        node = root\n        for ch in word:\n            node = node.setdefault(ch, {})\n        node[\"$\"] = word  # store the word itself at its end\n\n    rows, cols = len(board), len(board[0])\n    found = []\n\n    def dfs(r, c, parent):\n        ch = board[r][c]\n        node = parent[ch]\n        word = node.pop(\"$\", None)  # popping stops us from adding it twice\n        if word:\n            found.append(word)\n        board[r][c] = \"#\"  # mark this cell as used on the current path\n        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] in node:\n                dfs(nr, nc, node)\n        board[r][c] = ch\n        if not node:  # nothing left below this letter, so prune it\n            del parent[ch]\n\n    for r in range(rows):\n        for c in range(cols):\n            if board[r][c] in root:\n                dfs(r, c, root)\n    return found\n",
   "tests": "\ndef _find(board, words):\n    return sorted(find_words([row[:] for row in board], words))\n\n\ndef _large():\n    board = [[chr(97 + (r * 10 + c) % 26) for c in range(10)] for r in range(10)]\n    rows = [\"\".join(row) for row in board]\n    expect(_find(board, rows + [\"zzzz\", \"abcdefghijk\" * 2]), sorted(set(rows)), \"ten row words in a 10 x 10 grid\")\n\n\nCASES = [\n    (\"Several words\", lambda: expect(_find([[\"c\", \"a\", \"t\"], [\"x\", \"r\", \"s\"], [\"d\", \"o\", \"g\"]], [\"cat\", \"cars\", \"dog\", \"cart\", \"sat\", \"gods\"]), [\"cars\", \"cat\", \"dog\"], \"find_words(3 x 3 grid, 6 words)\")),\n    (\"A cell can't be reused\", lambda: expect(_find([[\"a\", \"b\"]], [\"aba\", \"ab\"]), [\"ab\"], \"find_words([['a', 'b']], ['aba', 'ab'])\")),\n    (\"One cell\", lambda: expect(_find([[\"a\"]], [\"a\", \"aa\"]), [\"a\"], \"find_words([['a']], ['a', 'aa'])\")),\n    (\"Words that are prefixes of each other\", lambda: expect(_find([[\"a\", \"b\", \"c\"]], [\"a\", \"ab\", \"abc\", \"abcd\"]), [\"a\", \"ab\", \"abc\"], \"prefix chain in a row\")),\n    (\"No words\", lambda: expect(_find([[\"a\", \"b\"], [\"c\", \"d\"]], []), [], \"find_words(grid, [])\")),\n    (\"Nothing found\", lambda: expect(_find([[\"a\", \"b\"], [\"c\", \"d\"]], [\"xyz\", \"ad\"]), [], \"diagonal is not a move\")),\n    (\"Path turns a corner\", lambda: expect(_find([[\"a\", \"b\"], [\"d\", \"c\"]], [\"abcd\", \"acbd\"]), [\"abcd\"], \"find_words(2 x 2, abcd, acbd)\")),\n    (\"Word found from two start cells counts once\", lambda: expect(_find([[\"a\", \"b\", \"a\"]], [\"ab\"]), [\"ab\"], \"find_words([['a', 'b', 'a']], ['ab'])\")),\n    (\"Larger grid\", _large),\n]\n",
   "traps": [
    "Forgetting to restore the cell after the recursive call, so later paths see a grid with holes in it.",
    "Adding the same word twice when it can be traced from several starting cells. Clear the end mark after the first find.",
    "Not stopping when the current path is not a prefix of any word. That turns the search into the slow word-by-word approach."
   ],
   "followups": [
    {
     "q": "Why a trie instead of looping over the words?",
     "a": "Words with a shared prefix share one walk, and the search stops as soon as no word has the current letters as a prefix."
    },
    {
     "q": "How do you speed up further?",
     "a": "Prune trie branches once all their words are found, as the solution does. You can also skip words that need more of a letter than the grid has."
    },
    {
     "q": "What is the worst case?",
     "a": "Still exponential in word length, about m * n * 3^L, since each step has at most three new directions. The trie only helps by cutting dead ends."
    }
   ],
   "flashcards": [
    {
     "front": "Word Search II: why build a trie?",
     "back": "To check all words at once and to stop a path when no word starts with it."
    },
    {
     "front": "Word Search II: how do you avoid reusing a cell?",
     "back": "Mark it (for example with '#') before recursing and put the letter back after."
    },
    {
     "front": "Word Search II: how do you avoid duplicates in the answer?",
     "back": "Remove the word's end mark from the trie as soon as you add it."
    },
    {
     "front": "Cue: 'many words' and 'a grid of letters'",
     "back": "Trie plus backtracking."
    }
   ],
   "related": [
    "implement-trie",
    "design-add-and-search-words",
    "find-median-from-data-stream"
   ],
   "video": "asbcE9mZz_U",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "findWords",
     "params": [
      "board: List[List[str]]",
      "words: List[str]"
     ],
     "returns": "List[str]",
     "examples": [
      [
       "[[\"o\",\"a\",\"a\",\"n\"],[\"e\",\"t\",\"a\",\"e\"],[\"i\",\"h\",\"k\",\"r\"],[\"i\",\"f\",\"l\",\"v\"]]",
       "[\"oath\",\"pea\",\"eat\",\"rain\"]"
      ],
      [
       "[[\"a\",\"b\"],[\"c\",\"d\"]]",
       "[\"abcb\"]"
      ]
     ],
     "order": "any"
    },
    "starter": "class Solution:\n    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:\n        \n",
    "shim": "if 'find_words' not in globals():\n    def find_words(*args, **kwargs):\n        return Solution().findWords(*args, **kwargs)\n",
    "reference": "_reference_find_words = find_words\nclass Solution:\n    def findWords(self, *args, **kwargs):\n        return _reference_find_words(*args, **kwargs)\n",
    "solution": "def find_words(board: list[list[str]], words: list[str]) -> list[str]:\n    if not board or not board[0]:\n        return []\n    root = {}\n    for word in words:\n        node = root\n        for ch in word:\n            node = node.setdefault(ch, {})\n        node[\"$\"] = word  # store the word itself at its end\n\n    rows, cols = len(board), len(board[0])\n    found = []\n\n    def dfs(r, c, parent):\n        ch = board[r][c]\n        node = parent[ch]\n        word = node.pop(\"$\", None)  # popping stops us from adding it twice\n        if word:\n            found.append(word)\n        board[r][c] = \"#\"  # mark this cell as used on the current path\n        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] in node:\n                dfs(nr, nc, node)\n        board[r][c] = ch\n        if not node:  # nothing left below this letter, so prune it\n            del parent[ch]\n\n    for r in range(rows):\n        for c in range(cols):\n            if board[r][c] in root:\n                dfs(r, c, root)\n    return found\n\n\nclass Solution:\n    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:\n        return find_words(board, words)\n",
    "js": "/**\n * @param {character[][]} board\n * @param {string[]} words\n * @return {string[]}\n */\nvar findWords = function(board, words) {\n    \n};\n",
    "java": "class Solution {\n    public List<String> findWords(char[][] board, String[] words) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "kth-largest-element-in-an-array",
   "number": 215,
   "title": "Kth Largest Element in an Array",
   "difficulty": "Medium",
   "pattern": "heap",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
   "summary": "Return the k-th largest value in a list of numbers, counting duplicates, so the 1st largest is the maximum. You don't need to sort the whole list.",
   "cues": [
    "k-th largest",
    "you don't need a full sort",
    "only the top k matter"
   ],
   "idea": "Keep a min-heap that holds the k largest numbers seen so far. When it grows past k, pop the smallest. After one pass, the smallest in the heap is the k-th largest overall.",
   "approaches": [
    {
     "name": "Sort and index",
     "idea": "Sort in descending order and take the item at position k - 1.",
     "time": "O(n log n)",
     "space": "O(1) to O(n)"
    },
    {
     "name": "Min-heap of size k",
     "idea": "Push each number; if the heap has more than k items, remove the smallest. The top of the heap is the answer.",
     "time": "O(n log k)",
     "space": "O(k)"
    },
    {
     "name": "Quickselect",
     "idea": "Partition around a pivot and only continue into the side that holds the k-th largest. Average linear, worst case quadratic.",
     "time": "O(n) average, O(n^2) worst",
     "space": "O(1)"
    }
   ],
   "starter": "def find_kth_largest(nums: list[int], k: int) -> int:\n    # k starts at 1: k = 1 means the largest number. Duplicates count separately.\n    pass\n",
   "solution": "import heapq\n\n\ndef find_kth_largest(nums: list[int], k: int) -> int:\n    heap = []  # min-heap holding the k largest numbers so far\n    for n in nums:\n        heapq.heappush(heap, n)\n        if len(heap) > k:\n            heapq.heappop(heap)  # drop the smallest of the k + 1\n    return heap[0]\n",
   "tests": "\ndef _large():\n    nums = [(i * 7919) % 100003 for i in range(100000)]\n    expect(find_kth_largest(nums, 500), sorted(nums)[-500], \"find_kth_largest(100,000 numbers, 500)\")\n\n\nCASES = [\n    (\"Usual case\", lambda: expect(find_kth_largest([3, 2, 1, 5, 6, 4], 2), 5, \"find_kth_largest([3, 2, 1, 5, 6, 4], 2)\")),\n    (\"Duplicates count\", lambda: expect(find_kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 4, \"find_kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)\")),\n    (\"One number\", lambda: expect(find_kth_largest([7], 1), 7, \"find_kth_largest([7], 1)\")),\n    (\"k is the length: the minimum\", lambda: expect(find_kth_largest([5, 1, 9, 3], 4), 1, \"find_kth_largest([5, 1, 9, 3], 4)\")),\n    (\"k is 1: the maximum\", lambda: expect(find_kth_largest([5, 1, 9, 3], 1), 9, \"find_kth_largest([5, 1, 9, 3], 1)\")),\n    (\"All equal\", lambda: expect(find_kth_largest([2, 2, 2, 2], 3), 2, \"find_kth_largest([2, 2, 2, 2], 3)\")),\n    (\"Negative numbers\", lambda: expect(find_kth_largest([-1, -5, 0, -3], 2), -1, \"find_kth_largest([-1, -5, 0, -3], 2)\")),\n    (\"Large input\", _large),\n]\n",
   "traps": [
    "Using a max-heap of everything and popping k times. That works, but the size-k min-heap is smaller and faster for small k.",
    "Treating duplicates as one value. The list [5, 5, 4] has 5 as both its 1st and 2nd largest.",
    "Off-by-one on k. It starts at 1, so the answer sits at index k - 1 of the descending order."
   ],
   "followups": [
    {
     "q": "When is quickselect better than a heap?",
     "a": "When you have all the data in memory and want average O(n) with O(1) extra space. The heap wins on streams, since it never needs the whole list at once."
    },
    {
     "q": "What if the numbers arrive one at a time?",
     "a": "Keep the size-k min-heap. Each new number costs O(log k), and the top is always the current k-th largest."
    },
    {
     "q": "Why a min-heap for the largest values?",
     "a": "The smallest of the top k is the one that gets kicked out when a bigger number arrives, and a min-heap gives it in O(1)."
    }
   ],
   "flashcards": [
    {
     "front": "Kth largest: which heap and what size?",
     "back": "A min-heap of size k, so its top is the k-th largest."
    },
    {
     "front": "Kth largest: time and space of the heap approach",
     "back": "O(n log k) time, O(k) space."
    },
    {
     "front": "Kth largest: what is the no-heap average-linear method?",
     "back": "Quickselect: partition and recurse into one side only."
    }
   ],
   "related": [
    "k-closest-points-to-origin",
    "find-median-from-data-stream",
    "kth-smallest-element-in-a-bst"
   ],
   "video": "XEmy13g1Qxc",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "findKthLargest",
     "params": [
      "nums: List[int]",
      "k: int"
     ],
     "returns": "int",
     "examples": [
      [
       "[3,2,1,5,6,4]",
       "2"
      ],
      [
       "[3,2,3,1,2,4,5,5,6]",
       "4"
      ]
     ]
    },
    "starter": "class Solution:\n    def findKthLargest(self, nums: List[int], k: int) -> int:\n        \n",
    "shim": "if 'find_kth_largest' not in globals():\n    def find_kth_largest(*args, **kwargs):\n        return Solution().findKthLargest(*args, **kwargs)\n",
    "reference": "_reference_find_kth_largest = find_kth_largest\nclass Solution:\n    def findKthLargest(self, *args, **kwargs):\n        return _reference_find_kth_largest(*args, **kwargs)\n",
    "solution": "import heapq\n\n\ndef find_kth_largest(nums: list[int], k: int) -> int:\n    heap = []  # min-heap holding the k largest numbers so far\n    for n in nums:\n        heapq.heappush(heap, n)\n        if len(heap) > k:\n            heapq.heappop(heap)  # drop the smallest of the k + 1\n    return heap[0]\n\n\nclass Solution:\n    def findKthLargest(self, nums: List[int], k: int) -> int:\n        return find_kth_largest(nums, k)\n",
    "js": "/**\n * @param {number[]} nums\n * @param {number} k\n * @return {number}\n */\nvar findKthLargest = function(nums, k) {\n    \n};\n",
    "java": "class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "k-closest-points-to-origin",
   "number": 973,
   "title": "K Closest Points to Origin",
   "difficulty": "Medium",
   "pattern": "heap",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/k-closest-points-to-origin/",
   "summary": "Given a list of points on a plane and a number k, return the k points closest to the origin (0, 0). The answer may be in any order.",
   "cues": [
    "k closest",
    "distance to a fixed point",
    "any order is fine"
   ],
   "idea": "Compare squared distances, x*x + y*y, so you never need a square root. Keep a max-heap of size k holding the closest points so far; when a new point is closer than the farthest one in the heap, swap them.",
   "approaches": [
    {
     "name": "Sort by distance, take the first k",
     "idea": "Sort all points by squared distance and slice the first k.",
     "time": "O(n log n)",
     "space": "O(n)"
    },
    {
     "name": "Max-heap of size k",
     "idea": "Keep the k closest in a max-heap keyed on distance. A new point replaces the heap's top only if it is closer.",
     "time": "O(n log k)",
     "space": "O(k)"
    }
   ],
   "starter": "def k_closest(points: list[list[int]], k: int) -> list[list[int]]:\n    # Return the k points nearest to (0, 0), in any order.\n    pass\n",
   "solution": "import heapq\n\n\ndef k_closest(points: list[list[int]], k: int) -> list[list[int]]:\n    heap = []  # max-heap of the k closest: store negative distance\n    for x, y in points:\n        dist = x * x + y * y  # no square root needed to compare\n        if len(heap) < k:\n            heapq.heappush(heap, (-dist, x, y))\n        elif -dist > heap[0][0]:  # closer than the farthest we are keeping\n            heapq.heapreplace(heap, (-dist, x, y))\n    return [[x, y] for _, x, y in heap]\n",
   "tests": "\ndef _large():\n    points = [[(i * 37) % 2001 - 1000, (i * 91) % 2003 - 1000] for i in range(50000)]\n    k = 100\n    got = k_closest(points, k)\n    dists = sorted(x * x + y * y for x, y in got)\n    want = sorted(x * x + y * y for x, y in points)[:k]\n    expect(dists, want, \"distances of the 100 closest of 50,000 points\")\n\n\nCASES = [\n    (\"One closest point\", lambda: expect(sorted(k_closest([[1, 3], [-2, 2]], 1)), [[-2, 2]], \"k_closest([[1, 3], [-2, 2]], 1)\")),\n    (\"Two of three\", lambda: expect(sorted(k_closest([[3, 3], [5, -1], [-2, 4]], 2)), [[-2, 4], [3, 3]], \"k_closest([[3, 3], [5, -1], [-2, 4]], 2)\")),\n    (\"A point at the origin\", lambda: expect(sorted(k_closest([[0, 0], [1, 1]], 1)), [[0, 0]], \"k_closest([[0, 0], [1, 1]], 1)\")),\n    (\"k is all the points\", lambda: expect(sorted(k_closest([[2, 2], [1, 0]], 2)), [[1, 0], [2, 2]], \"k_closest([[2, 2], [1, 0]], 2)\")),\n    (\"One point\", lambda: expect(sorted(k_closest([[5, -5]], 1)), [[5, -5]], \"k_closest([[5, -5]], 1)\")),\n    (\"Duplicate points\", lambda: expect(sorted(k_closest([[1, 1], [1, 1], [5, 5]], 2)), [[1, 1], [1, 1]], \"k_closest([[1, 1], [1, 1], [5, 5]], 2)\")),\n    (\"Negative coordinates\", lambda: expect(sorted(k_closest([[-10, -10], [-1, -2], [4, 0], [-3, 3]], 2)), [[-1, -2], [4, 0]], \"k_closest with negatives\")),\n    (\"Large input\", _large),\n]\n",
   "traps": [
    "Taking a square root. It is slow, can introduce float error, and isn't needed to compare distances.",
    "Using a min-heap of size k. To drop the farthest point you need a max-heap, which in Python means negating the distance.",
    "Sorting by x and y separately instead of by x*x + y*y."
   ],
   "followups": [
    {
     "q": "Can you do better than O(n log k)?",
     "a": "Quickselect on the squared distances finds the k-th smallest in O(n) on average and partitions the answer into the first k slots."
    },
    {
     "q": "What if the points arrive as a stream?",
     "a": "Keep the same size-k max-heap. Each new point costs O(log k) and the heap always holds the current k closest."
    },
    {
     "q": "What if the target is not the origin?",
     "a": "Use (x - tx)^2 + (y - ty)^2 as the key. Nothing else changes."
    }
   ],
   "flashcards": [
    {
     "front": "K closest: why squared distance?",
     "back": "It orders points the same way as real distance without a square root."
    },
    {
     "front": "K closest: which heap and size?",
     "back": "A max-heap of size k, so its top is the farthest of the k kept."
    },
    {
     "front": "K closest: how to get a max-heap in Python?",
     "back": "Push the negated key onto heapq's min-heap."
    }
   ],
   "related": [
    "kth-largest-element-in-an-array",
    "find-median-from-data-stream",
    "implement-trie"
   ],
   "video": "rI2EBUEMfTk",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "kClosest",
     "params": [
      "points: List[List[int]]",
      "k: int"
     ],
     "returns": "List[List[int]]",
     "examples": [
      [
       "[[1,3],[-2,2]]",
       "1"
      ],
      [
       "[[3,3],[5,-1],[-2,4]]",
       "2"
      ]
     ],
     "order": "any"
    },
    "starter": "class Solution:\n    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:\n        \n",
    "shim": "if 'k_closest' not in globals():\n    def k_closest(*args, **kwargs):\n        return Solution().kClosest(*args, **kwargs)\n",
    "reference": "_reference_k_closest = k_closest\nclass Solution:\n    def kClosest(self, *args, **kwargs):\n        return _reference_k_closest(*args, **kwargs)\n",
    "solution": "import heapq\n\n\ndef k_closest(points: list[list[int]], k: int) -> list[list[int]]:\n    heap = []  # max-heap of the k closest: store negative distance\n    for x, y in points:\n        dist = x * x + y * y  # no square root needed to compare\n        if len(heap) < k:\n            heapq.heappush(heap, (-dist, x, y))\n        elif -dist > heap[0][0]:  # closer than the farthest we are keeping\n            heapq.heapreplace(heap, (-dist, x, y))\n    return [[x, y] for _, x, y in heap]\n\n\nclass Solution:\n    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:\n        return k_closest(points, k)\n",
    "js": "/**\n * @param {number[][]} points\n * @param {number} k\n * @return {number[][]}\n */\nvar kClosest = function(points, k) {\n    \n};\n",
    "java": "class Solution {\n    public int[][] kClosest(int[][] points, int k) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "find-median-from-data-stream",
   "number": 295,
   "title": "Find Median from Data Stream",
   "difficulty": "Hard",
   "pattern": "heap",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/find-median-from-data-stream/",
   "summary": "Build a class that accepts numbers one at a time and can return the median of everything added so far. The median is the middle value, or the average of the two middle values when the count is even.",
   "cues": [
    "median of a stream",
    "numbers keep arriving",
    "add and query many times"
   ],
   "idea": "Split the numbers into a lower half and an upper half. Keep the lower half in a max-heap and the upper half in a min-heap, with sizes equal or the lower one bigger by one. The median is then the top of one heap or the average of both tops.",
   "approaches": [
    {
     "name": "Keep a sorted list",
     "idea": "Insert each number in its sorted position with bisect.insort and read the middle. Inserting shifts items.",
     "time": "add O(n), find O(1)",
     "space": "O(n)"
    },
    {
     "name": "Two heaps",
     "idea": "A max-heap for the lower half and a min-heap for the upper half. Each add pushes through both heaps and rebalances their sizes.",
     "time": "add O(log n), find O(1)",
     "space": "O(n)"
    }
   ],
   "starter": "class MedianFinder:\n    def __init__(self):\n        pass\n\n    def add_num(self, num: int) -> None:\n        # Add one number to the stream.\n        pass\n\n    def find_median(self) -> float:\n        # Return the median of all numbers added so far, as a float.\n        pass\n",
   "solution": "import heapq\n\n\nclass MedianFinder:\n    def __init__(self):\n        self.low = []   # max-heap (stored negated): the smaller half\n        self.high = []  # min-heap: the larger half\n\n    def add_num(self, num: int) -> None:\n        # Send num through low, then move low's largest up to high.\n        biggest_low = -heapq.heappushpop(self.low, -num)\n        heapq.heappush(self.high, biggest_low)\n        # Keep low the same size as high, or one bigger.\n        if len(self.high) > len(self.low):\n            heapq.heappush(self.low, -heapq.heappop(self.high))\n\n    def find_median(self) -> float:\n        if len(self.low) > len(self.high):\n            return float(-self.low[0])\n        return (-self.low[0] + self.high[0]) / 2\n",
   "tests": "\ndef _brute(values):\n    s = sorted(values)\n    n = len(s)\n    return float(s[n // 2]) if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2\n\n\ndef _feed(values):\n    m = MedianFinder()\n    out = []\n    for v in values:\n        m.add_num(v)\n        out.append(m.find_median())\n    return out\n\n\ndef _every_step():\n    values = [(i * 7919) % 1009 - 500 for i in range(400)]\n    want = [_brute(values[: i + 1]) for i in range(len(values))]\n    expect(_feed(values), want, \"median after each of 400 adds\")\n\n\ndef _large():\n    m = MedianFinder()\n    for v in range(30000, 0, -1):\n        m.add_num(v)\n    expect([m.find_median()], [15000.5], \"median of 1..30000 added in descending order\")\n\n\nCASES = [\n    (\"Two then three numbers\", lambda: expect(_feed([1, 2, 3]), [1.0, 1.5, 2.0], \"medians after adding 1, 2, 3\")),\n    (\"One number is a float\", lambda: expect(_feed([5]), [5.0], \"median after adding 5\")),\n    (\"Negative numbers\", lambda: expect(_feed([-1, -2, -3, -4]), [-1.0, -1.5, -2.0, -2.5], \"medians after adding -1, -2, -3, -4\")),\n    (\"Duplicates\", lambda: expect(_feed([2, 2, 2, 2]), [2.0, 2.0, 2.0, 2.0], \"medians after adding 2 four times\")),\n    (\"Out of order\", lambda: expect(_feed([10, 1, 7, 3]), [10.0, 5.5, 7.0, 5.0], \"medians after adding 10, 1, 7, 3\")),\n    (\"Average of two middle values\", lambda: expect(_feed([1, 2]), [1.0, 1.5], \"medians after adding 1, 2\")),\n    (\"Median after every add\", _every_step),\n    (\"30,000 numbers\", _large),\n]\n",
   "traps": [
    "Returning an int when the count is odd. The median is a float, so convert it.",
    "Pushing straight into one heap and rebalancing after. A new number may belong in the other half; send it through the first heap, as the solution does.",
    "Forgetting that heapq is a min-heap only. The lower half needs negated values to act as a max-heap."
   ],
   "followups": [
    {
     "q": "What if every number is between 0 and 100?",
     "a": "Keep a count per value and walk the counts to find the middle. add is O(1) and find is O(100)."
    },
    {
     "q": "What if 99 percent of numbers are in 0 to 100?",
     "a": "Use the counts for that range plus two counters for the numbers below and above it, and fall back to a slower search only for the rare outliers."
    },
    {
     "q": "How would you support removing a number?",
     "a": "Use lazy deletion: mark the number as removed and discard it when it reaches the top of a heap, while tracking the sizes of the live halves."
    }
   ],
   "flashcards": [
    {
     "front": "Median finder: what do the two heaps hold?",
     "back": "A max-heap holds the smaller half and a min-heap holds the larger half."
    },
    {
     "front": "Median finder: where is the median?",
     "back": "At the top of the bigger heap, or the average of both tops when the sizes are equal."
    },
    {
     "front": "Median finder: time for add and find",
     "back": "add is O(log n); find_median is O(1)."
    },
    {
     "front": "Cue: 'median of a stream'",
     "back": "Two heaps split at the middle."
    }
   ],
   "related": [
    "kth-largest-element-in-an-array",
    "k-closest-points-to-origin",
    "implement-trie"
   ],
   "video": "itmhHWaHupI",
   "walk": true,
   "leetcode": {
    "spec": {
     "returns": {
      "addNum": "None",
      "findMedian": "float"
     },
     "examples": [
      [
       "[\"MedianFinder\",\"addNum\",\"addNum\",\"findMedian\",\"addNum\",\"findMedian\"]",
       "[[],[1],[2],[],[3],[]]"
      ]
     ],
     "design": "MedianFinder",
     "methods": {
      "__init__": [],
      "addNum": [
       "num: int"
      ],
      "findMedian": []
     }
    },
    "starter": "class MedianFinder:\n\n    def __init__(self):\n        \n\n    def addNum(self, num: int) -> None:\n        \n\n    def findMedian(self) -> float:\n        \n",
    "shim": "MedianFinder.add_num = MedianFinder.addNum\nMedianFinder.find_median = MedianFinder.findMedian\n",
    "reference": "MedianFinder.addNum = MedianFinder.add_num\nMedianFinder.findMedian = MedianFinder.find_median\n",
    "solution": "import heapq\n\n\nclass MedianFinder:\n    def __init__(self):\n        self.low = []   # max-heap (stored negated): the smaller half\n        self.high = []  # min-heap: the larger half\n\n    def add_num(self, num: int) -> None:\n        # Send num through low, then move low's largest up to high.\n        biggest_low = -heapq.heappushpop(self.low, -num)\n        heapq.heappush(self.high, biggest_low)\n        # Keep low the same size as high, or one bigger.\n        if len(self.high) > len(self.low):\n            heapq.heappush(self.low, -heapq.heappop(self.high))\n\n    def find_median(self) -> float:\n        if len(self.low) > len(self.high):\n            return float(-self.low[0])\n        return (-self.low[0] + self.high[0]) / 2\n\nMedianFinder.addNum = MedianFinder.add_num\nMedianFinder.findMedian = MedianFinder.find_median\n"
   }
  },
  {
   "slug": "subsets",
   "number": 78,
   "title": "Subsets",
   "difficulty": "Medium",
   "pattern": "backtracking",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/subsets/",
   "summary": "Given a list of distinct numbers, return every possible subset, including the empty one and the full list. The subsets can come back in any order.",
   "cues": [
    "return all possible subsets",
    "each element is either in or out",
    "no duplicates in the input"
   ],
   "idea": "For each number you make one choice: leave it out or put it in. Walk the list making that choice, and every finished path is one subset. A simpler way to see it: start with [[]] and, for each number, add a copy of every existing subset with that number appended.",
   "approaches": [
    {
     "name": "Backtracking with include or skip",
     "idea": "Recurse over positions. At each one, try without the number, then with it, then undo the choice. Save a copy of the path when you reach the end.",
     "time": "O(n * 2^n)",
     "space": "O(n) for the path, plus the output"
    },
    {
     "name": "Grow the answer one number at a time",
     "idea": "Start with [[]]. For each number, append it to a copy of every subset built so far and add those copies to the result.",
     "time": "O(n * 2^n)",
     "space": "O(n * 2^n) for the output"
    }
   ],
   "starter": "def subsets(nums: list[int]) -> list[list[int]]:\n    # Return every subset of nums, in any order.\n    pass\n",
   "solution": "def subsets(nums: list[int]) -> list[list[int]]:\n    result = [[]]\n    for n in nums:\n        # every existing subset, with and without n\n        result += [subset + [n] for subset in result]\n    return result\n",
   "tests": "\ndef _norm(got):\n    return sorted(sorted(s) for s in got)\n\n\nCASES = [\n    (\"Three numbers\", lambda: expect(_norm(subsets([1, 2, 3])), [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]], \"subsets([1, 2, 3])\")),\n    (\"One number\", lambda: expect(_norm(subsets([7])), [[], [7]], \"subsets([7])\")),\n    (\"Empty input has one subset\", lambda: expect(subsets([]), [[]], \"subsets([])\")),\n    (\"Two numbers, negatives\", lambda: expect(_norm(subsets([-1, 5])), [[], [-1], [-1, 5], [5]], \"subsets([-1, 5])\")),\n    (\"Right count, no repeats\", lambda: expect(len({tuple(sorted(s)) for s in subsets([1, 2, 3, 4])}), 16, \"distinct subsets of 4 numbers\")),\n    (\"Twelve numbers\", lambda: expect(len({tuple(sorted(s)) for s in subsets(list(range(12)))}), 4096, \"distinct subsets of 12 numbers\")),\n    (\"Returned subsets are separate lists\", lambda: expect(len({id(s) for s in subsets([1, 2, 3])}), 8, \"distinct list objects\")),\n]\n",
   "traps": [
    "Appending the shared path list to the result instead of a copy. Later changes to the path then rewrite every saved subset.",
    "Forgetting the empty subset, or saving subsets only at the leaves and missing the shorter ones.",
    "Changing the result list while looping over it. Build the new subsets first, then add them."
   ],
   "followups": [
    {
     "q": "What if the input has duplicate numbers?",
     "a": "Sort first. In backtracking, skip a number if it equals the previous one and you didn't take the previous one at this level. That is Subsets II."
    },
    {
     "q": "Why is the time O(n * 2^n)?",
     "a": "There are 2^n subsets and copying each one costs up to n."
    },
    {
     "q": "Can you do it without recursion?",
     "a": "Yes. Count from 0 to 2^n - 1 and treat each bit of the counter as 'take this number'."
    }
   ],
   "flashcards": [
    {
     "front": "Subsets: how many subsets does a list of n distinct numbers have?",
     "back": "2^n, because each number is in or out."
    },
    {
     "front": "Subsets: the shortest way to build them",
     "back": "Start with [[]]; for each number, add a copy of every subset with that number appended."
    },
    {
     "front": "Subsets: why copy the path before saving it?",
     "back": "The path list keeps changing as you backtrack, so a saved reference would change too."
    },
    {
     "front": "Cue: 'return all possible subsets'",
     "back": "Backtracking with an include-or-skip choice per element."
    }
   ],
   "related": [
    "permutations",
    "word-search",
    "generate-parentheses"
   ],
   "video": "REOH22Xwdkk",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "subsets",
     "params": [
      "nums: List[int]"
     ],
     "returns": "List[List[int]]",
     "examples": [
      [
       "[1,2,3]"
      ],
      [
       "[0]"
      ]
     ],
     "order": "any-nested"
    },
    "starter": "class Solution:\n    def subsets(self, nums: List[int]) -> List[List[int]]:\n        \n",
    "shim": "if 'subsets' not in globals():\n    def subsets(*args, **kwargs):\n        return Solution().subsets(*args, **kwargs)\n",
    "reference": "_reference_subsets = subsets\nclass Solution:\n    def subsets(self, *args, **kwargs):\n        return _reference_subsets(*args, **kwargs)\n",
    "solution": "def subsets(nums: list[int]) -> list[list[int]]:\n    result = [[]]\n    for n in nums:\n        # every existing subset, with and without n\n        result += [subset + [n] for subset in result]\n    return result\n\n\nclass Solution:\n    def subsets(self, nums: List[int]) -> List[List[int]]:\n        return subsets(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number[][]}\n */\nvar subsets = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public List<List<Integer>> subsets(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "permutations",
   "number": 46,
   "title": "Permutations",
   "difficulty": "Medium",
   "pattern": "backtracking",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/permutations/",
   "summary": "Given a list of distinct numbers, return every way to order them. The orderings can come back in any order.",
   "cues": [
    "return all possible orderings",
    "every element is used exactly once",
    "order matters"
   ],
   "idea": "Build one ordering by filling positions left to right. At each position, try every number not used yet, then undo the choice and try the next. When the path is as long as the input, save a copy.",
   "approaches": [
    {
     "name": "Backtracking with a used set",
     "idea": "Keep a path and a set of used positions. At each step try every unused number, recurse, then remove it.",
     "time": "O(n * n!)",
     "space": "O(n) plus the output"
    },
    {
     "name": "Swap in place",
     "idea": "At position i, swap each later element into i, recurse on i + 1, and swap back. No used set needed.",
     "time": "O(n * n!)",
     "space": "O(n) plus the output"
    }
   ],
   "starter": "def permute(nums: list[int]) -> list[list[int]]:\n    # Return every ordering of nums, in any order.\n    pass\n",
   "solution": "def permute(nums: list[int]) -> list[list[int]]:\n    result = []\n    path = []\n    used = [False] * len(nums)\n\n    def build():\n        if len(path) == len(nums):\n            result.append(path[:])  # copy, the path keeps changing\n            return\n        for i, n in enumerate(nums):\n            if used[i]:\n                continue\n            used[i] = True\n            path.append(n)\n            build()\n            path.pop()\n            used[i] = False\n\n    build()\n    return result\n",
   "tests": "\ndef _norm(got):\n    return sorted(got)\n\n\nCASES = [\n    (\"Three numbers\", lambda: expect(_norm(permute([1, 2, 3])), [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]], \"permute([1, 2, 3])\")),\n    (\"Two numbers\", lambda: expect(_norm(permute([0, 1])), [[0, 1], [1, 0]], \"permute([0, 1])\")),\n    (\"One number\", lambda: expect(permute([5]), [[5]], \"permute([5])\")),\n    (\"Empty input has one ordering\", lambda: expect(permute([]), [[]], \"permute([])\")),\n    (\"Negative numbers\", lambda: expect(_norm(permute([-1, 4])), [[-1, 4], [4, -1]], \"permute([-1, 4])\")),\n    (\"Seven numbers\", lambda: expect(len({tuple(p) for p in permute(list(range(7)))}), 5040, \"distinct orderings of 7 numbers\")),\n    (\"Each ordering uses every number once\", lambda: expect(all(sorted(p) == [1, 2, 3, 4] for p in permute([1, 2, 3, 4])), True, \"every ordering is a rearrangement\")),\n]\n",
   "traps": [
    "Saving the path list itself instead of a copy, so every saved answer ends up empty or identical.",
    "Not undoing the choice after the recursive call (pop the number, clear the used flag). Later branches then see stale state.",
    "Tracking used values instead of used positions. It works for distinct numbers but breaks as soon as duplicates appear."
   ],
   "followups": [
    {
     "q": "What if the input has duplicates?",
     "a": "Sort first, and skip a number if it equals the previous one and the previous one is not currently used. That avoids repeated orderings (Permutations II)."
    },
    {
     "q": "How many results are there, and what does that mean for speed?",
     "a": "n! results, each of length n, so O(n * n!). You can't beat the size of the output."
    },
    {
     "q": "How do subsets differ from permutations in the recursion?",
     "a": "Subsets decide in or out per element and care about no order. Permutations pick which element goes next and care about order."
    }
   ],
   "flashcards": [
    {
     "front": "Permutations: how many orderings of n distinct numbers?",
     "back": "n factorial."
    },
    {
     "front": "Permutations: what state does backtracking need?",
     "back": "The current path and which positions are already used."
    },
    {
     "front": "Permutations: what must you do after the recursive call returns?",
     "back": "Undo the choice: pop from the path and clear the used flag."
    },
    {
     "front": "Cue: 'every ordering' or 'every arrangement'",
     "back": "Backtracking where each step picks any unused element."
    }
   ],
   "related": [
    "subsets",
    "word-search",
    "generate-parentheses"
   ],
   "video": "s7AvT7cGdSo",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "permute",
     "params": [
      "nums: List[int]"
     ],
     "returns": "List[List[int]]",
     "examples": [
      [
       "[1,2,3]"
      ],
      [
       "[0,1]"
      ],
      [
       "[1]"
      ]
     ],
     "order": "any-nested"
    },
    "starter": "class Solution:\n    def permute(self, nums: List[int]) -> List[List[int]]:\n        \n",
    "shim": "if 'permute' not in globals():\n    def permute(*args, **kwargs):\n        return Solution().permute(*args, **kwargs)\n",
    "reference": "_reference_permute = permute\nclass Solution:\n    def permute(self, *args, **kwargs):\n        return _reference_permute(*args, **kwargs)\n",
    "solution": "def permute(nums: list[int]) -> list[list[int]]:\n    result = []\n    path = []\n    used = [False] * len(nums)\n\n    def build():\n        if len(path) == len(nums):\n            result.append(path[:])  # copy, the path keeps changing\n            return\n        for i, n in enumerate(nums):\n            if used[i]:\n                continue\n            used[i] = True\n            path.append(n)\n            build()\n            path.pop()\n            used[i] = False\n\n    build()\n    return result\n\n\nclass Solution:\n    def permute(self, nums: List[int]) -> List[List[int]]:\n        return permute(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number[][]}\n */\nvar permute = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public List<List<Integer>> permute(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "word-search",
   "number": 79,
   "title": "Word Search",
   "difficulty": "Medium",
   "pattern": "backtracking",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/word-search/",
   "summary": "Given a grid of letters and a word, say whether the word can be spelled by walking through neighbouring cells (up, down, left, right) without using the same cell twice.",
   "cues": [
    "find a word in a grid",
    "move to adjacent cells only",
    "a cell can't be reused in one path"
   ],
   "idea": "Try every cell as a start. From a cell that matches the next letter, mark it as used, try the four neighbours for the following letter, then unmark it. The unmarking is what lets other paths use that cell later.",
   "approaches": [
    {
     "name": "DFS with a visited set",
     "idea": "Carry a set of cells on the current path. Copy-free, but each step pays for set lookups and you must remove the cell on the way back.",
     "time": "O(m * n * 3^L)",
     "space": "O(L) for the path and recursion"
    },
    {
     "name": "DFS marking the grid in place",
     "idea": "Swap the current cell for a placeholder such as '#' while exploring, then restore it. Add an early exit if the grid doesn't have enough of some letter.",
     "time": "O(m * n * 3^L)",
     "space": "O(L) for the recursion"
    }
   ],
   "starter": "def exist(board: list[list[str]], word: str) -> bool:\n    # Return True if word can be traced through adjacent cells without reusing one.\n    pass\n",
   "solution": "def exist(board: list[list[str]], word: str) -> bool:\n    rows, cols = len(board), len(board[0]) if board else 0\n    if not word:\n        return True\n\n    def dfs(r, c, k):\n        if board[r][c] != word[k]:\n            return False\n        if k == len(word) - 1:\n            return True\n        saved = board[r][c]\n        board[r][c] = \"#\"  # mark as used on this path\n        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and dfs(nr, nc, k + 1):\n                board[r][c] = saved\n                return True\n        board[r][c] = saved  # put it back for other paths\n        return False\n\n    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))\n",
   "tests": "\ndef _grid(rows):\n    return [list(r) for r in rows]\n\n\nCASES = [\n    (\"Word bends around the grid\", lambda: expect(exist(_grid([\"ABCE\", \"SFCS\", \"ADEE\"]), \"ABCCED\"), True, \"ABCCED\")),\n    (\"Word found along a row\", lambda: expect(exist(_grid([\"ABCE\", \"SFCS\", \"ADEE\"]), \"SEE\"), True, \"SEE\")),\n    (\"Would need the same cell twice\", lambda: expect(exist(_grid([\"ABCE\", \"SFCS\", \"ADEE\"]), \"ABCB\"), False, \"ABCB\")),\n    (\"Single cell, match\", lambda: expect(exist(_grid([\"A\"]), \"A\"), True, \"A in [A]\")),\n    (\"Single cell, word too long\", lambda: expect(exist(_grid([\"A\"]), \"AA\"), False, \"AA in [A]\")),\n    (\"Letter not in the grid\", lambda: expect(exist(_grid([\"AB\", \"CD\"]), \"Z\"), False, \"Z\")),\n    (\"Diagonal steps are not allowed\", lambda: expect(exist(_grid([\"AB\", \"CD\"]), \"AD\"), False, \"AD\")),\n    (\"Grid is restored after the search\", lambda: _restored()),\n    (\"Long path in a bigger grid\", lambda: _snake()),\n]\n\n\ndef _restored():\n    g = _grid([\"ABCE\", \"SFCS\", \"ADEE\"])\n    exist(g, \"ABCCED\")\n    exist(g, \"ABCB\")\n    expect(g, _grid([\"ABCE\", \"SFCS\", \"ADEE\"]), \"grid after searches\")\n\n\ndef _snake():\n    g = [[\"A\"] * 8 + [\"B\"] for _ in range(8)]\n    expect(exist(g, \"A\" * 8 + \"B\"), True, \"A's then B\")\n    expect(exist(g, \"AB\" * 3), False, \"ABABAB needs B to be next to A twice over\")\n    expect(exist(_grid([\"ABCD\", \"EFGH\", \"IJKL\", \"MNOP\"]), \"ABFJNONJ\"), False, \"path that reuses cells\")\n    expect(exist(_grid([\"ABCD\", \"EFGH\", \"IJKL\", \"MNOP\"]), \"ABFJNOPLHD\"), True, \"winding path\")\n",
   "traps": [
    "Not unmarking a cell when you backtrack. One failed path then blocks a cell that a later path needs.",
    "Checking the bounds after reading the cell, or forgetting the bounds on one side, which gives an IndexError or silently wraps with negative indexes.",
    "Returning from the first start cell that fails. You must try every cell as the start before answering False."
   ],
   "followups": [
    {
     "q": "How would you speed it up for hard inputs?",
     "a": "Count letters first and return False if the grid lacks any. If the last letter of the word is rarer than the first, search for the reversed word."
    },
    {
     "q": "What if you have a whole list of words?",
     "a": "Build a trie of the words and walk the grid once, following the trie. That is Word Search II."
    },
    {
     "q": "Why is the time 3^L per start cell and not 4^L?",
     "a": "After the first step you can't go back to the cell you came from, so there are at most three choices."
    }
   ],
   "flashcards": [
    {
     "front": "Word Search: how do you stop a path from reusing a cell?",
     "back": "Mark it while exploring (a set or a placeholder in the grid), and unmark it when you backtrack."
    },
    {
     "front": "Word Search: where does the search start?",
     "back": "At every cell that matches the first letter."
    },
    {
     "front": "Word Search: time complexity?",
     "back": "O(m * n * 3^L) for an m by n grid and a word of length L."
    },
    {
     "front": "Cue: 'adjacent cells, no reuse, spell a word'",
     "back": "DFS with backtracking on the grid."
    }
   ],
   "related": [
    "word-search-ii",
    "number-of-islands",
    "subsets"
   ],
   "video": "pfiQ_PS1g8E",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "exist",
     "params": [
      "board: List[List[str]]",
      "word: str"
     ],
     "returns": "bool",
     "examples": [
      [
       "[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]]",
       "\"ABCCED\""
      ],
      [
       "[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]]",
       "\"SEE\""
      ],
      [
       "[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]]",
       "\"ABCB\""
      ]
     ]
    },
    "starter": "class Solution:\n    def exist(self, board: List[List[str]], word: str) -> bool:\n        \n",
    "shim": "if 'exist' not in globals():\n    def exist(*args, **kwargs):\n        return Solution().exist(*args, **kwargs)\n",
    "reference": "_reference_exist = exist\nclass Solution:\n    def exist(self, *args, **kwargs):\n        return _reference_exist(*args, **kwargs)\n",
    "solution": "def exist(board: list[list[str]], word: str) -> bool:\n    rows, cols = len(board), len(board[0]) if board else 0\n    if not word:\n        return True\n\n    def dfs(r, c, k):\n        if board[r][c] != word[k]:\n            return False\n        if k == len(word) - 1:\n            return True\n        saved = board[r][c]\n        board[r][c] = \"#\"  # mark as used on this path\n        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and dfs(nr, nc, k + 1):\n                board[r][c] = saved\n                return True\n        board[r][c] = saved  # put it back for other paths\n        return False\n\n    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))\n\n\nclass Solution:\n    def exist(self, board: List[List[str]], word: str) -> bool:\n        return exist(board, word)\n",
    "js": "/**\n * @param {character[][]} board\n * @param {string} word\n * @return {boolean}\n */\nvar exist = function(board, word) {\n    \n};\n",
    "java": "class Solution {\n    public boolean exist(char[][] board, String word) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "number-of-islands",
   "number": 200,
   "title": "Number of Islands",
   "difficulty": "Medium",
   "pattern": "graphs",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/number-of-islands/",
   "summary": "Given a grid of '1' (land) and '0' (water) characters, count the islands. An island is a group of land cells joined up, down, left or right.",
   "cues": [
    "count groups of connected cells",
    "a grid of land and water",
    "connected only in four directions"
   ],
   "idea": "Scan every cell. When you hit unvisited land, that is a new island: add one, then flood fill from it so every cell of that island is marked and never counted again.",
   "approaches": [
    {
     "name": "Recursive DFS flood fill",
     "idea": "For each land cell, count one island and recurse into the four neighbours, turning land into water as you go.",
     "time": "O(m * n)",
     "space": "O(m * n) call stack in the worst case"
    },
    {
     "name": "Iterative BFS flood fill",
     "idea": "Same scan, but use a queue to spread through the island. No recursion limit to worry about.",
     "time": "O(m * n)",
     "space": "O(min(m, n)) for the queue front, up to O(m * n) worst case"
    },
    {
     "name": "Union-Find",
     "idea": "Union each land cell with its right and lower land neighbour, then count the groups.",
     "time": "O(m * n * alpha(m * n))",
     "space": "O(m * n)"
    }
   ],
   "starter": "def num_islands(grid: list[list[str]]) -> int:\n    # Return how many separate islands of \"1\" the grid has.\n    pass\n",
   "solution": "from collections import deque\n\n\ndef num_islands(grid: list[list[str]]) -> int:\n    if not grid:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    seen = [[False] * cols for _ in range(rows)]\n    count = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] != \"1\" or seen[r][c]:\n                continue\n            count += 1\n            seen[r][c] = True\n            queue = deque([(r, c)])\n            while queue:\n                x, y = queue.popleft()\n                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):\n                    if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == \"1\" and not seen[nx][ny]:\n                        seen[nx][ny] = True\n                        queue.append((nx, ny))\n    return count\n",
   "tests": "\ndef _g(rows):\n    return [list(r) for r in rows]\n\n\nCASES = [\n    (\"One big island\", lambda: expect(num_islands(_g([\"11110\", \"11010\", \"11000\", \"00000\"])), 1, \"one island\")),\n    (\"Three islands\", lambda: expect(num_islands(_g([\"11000\", \"11000\", \"00100\", \"00011\"])), 3, \"three islands\")),\n    (\"Empty grid\", lambda: expect(num_islands([]), 0, \"num_islands([])\")),\n    (\"One land cell\", lambda: expect(num_islands(_g([\"1\"])), 1, \"single 1\")),\n    (\"One water cell\", lambda: expect(num_islands(_g([\"0\"])), 0, \"single 0\")),\n    (\"Diagonal cells are separate islands\", lambda: expect(num_islands(_g([\"10\", \"01\"])), 2, \"diagonal\")),\n    (\"All water\", lambda: expect(num_islands(_g([\"000\", \"000\"])), 0, \"all water\")),\n    (\"Checkerboard, 100 by 100\", lambda: expect(num_islands([[\"1\" if (r + c) % 2 == 0 else \"0\" for c in range(100)] for r in range(100)]), 5000, \"checkerboard\")),\n    (\"Big all-land grid is one island\", lambda: expect(num_islands([[\"1\"] * 300 for _ in range(300)]), 1, \"300 by 300 land\")),\n]\n",
   "traps": [
    "Counting every land cell instead of every group. You must mark the whole island so the scan doesn't count it again.",
    "Treating diagonal neighbours as connected. Only up, down, left and right count.",
    "Recursing on a large grid. A 300 by 300 island can go 90,000 calls deep; use a queue or explicit stack in Python."
   ],
   "followups": [
    {
     "q": "Can you avoid the extra visited grid?",
     "a": "Yes, by overwriting land with '0' as you visit it, if you're allowed to change the input. Otherwise keep a visited set."
    },
    {
     "q": "What if the grid changes over time as land is added one cell at a time?",
     "a": "Use Union-Find: each new cell makes one island, then every union with a land neighbour reduces the count by one (Number of Islands II)."
    },
    {
     "q": "How do you find the largest island?",
     "a": "Same flood fill, but count the cells it visits and keep the maximum."
    }
   ],
   "flashcards": [
    {
     "front": "Number of Islands: what does the outer scan do?",
     "back": "It finds unvisited land. Each one starts a new island and a flood fill that marks the rest."
    },
    {
     "front": "Number of Islands: which neighbours count?",
     "back": "Up, down, left and right only, not diagonals."
    },
    {
     "front": "Number of Islands: time complexity?",
     "back": "O(m * n): every cell is visited a constant number of times."
    },
    {
     "front": "Cue: 'count connected groups on a grid'",
     "back": "Flood fill (DFS or BFS), or Union-Find."
    }
   ],
   "related": [
    "rotting-oranges",
    "pacific-atlantic-water-flow",
    "number-of-connected-components"
   ],
   "video": "pV2kpPD66nE",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "numIslands",
     "params": [
      "grid: List[List[str]]"
     ],
     "returns": "int",
     "examples": [
      [
       "[[\"1\",\"1\",\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\"]]"
      ],
      [
       "[[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"1\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"1\",\"1\"]]"
      ]
     ]
    },
    "starter": "class Solution:\n    def numIslands(self, grid: List[List[str]]) -> int:\n        \n",
    "shim": "if 'num_islands' not in globals():\n    def num_islands(*args, **kwargs):\n        return Solution().numIslands(*args, **kwargs)\n",
    "reference": "_reference_num_islands = num_islands\nclass Solution:\n    def numIslands(self, *args, **kwargs):\n        return _reference_num_islands(*args, **kwargs)\n",
    "solution": "from collections import deque\n\n\ndef num_islands(grid: list[list[str]]) -> int:\n    if not grid:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    seen = [[False] * cols for _ in range(rows)]\n    count = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] != \"1\" or seen[r][c]:\n                continue\n            count += 1\n            seen[r][c] = True\n            queue = deque([(r, c)])\n            while queue:\n                x, y = queue.popleft()\n                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):\n                    if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == \"1\" and not seen[nx][ny]:\n                        seen[nx][ny] = True\n                        queue.append((nx, ny))\n    return count\n\n\nclass Solution:\n    def numIslands(self, grid: List[List[str]]) -> int:\n        return num_islands(grid)\n",
    "js": "/**\n * @param {character[][]} grid\n * @return {number}\n */\nvar numIslands = function(grid) {\n    \n};\n",
    "java": "class Solution {\n    public int numIslands(char[][] grid) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "clone-graph",
   "number": 133,
   "title": "Clone Graph",
   "difficulty": "Medium",
   "pattern": "graphs",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/clone-graph/",
   "summary": "Given one node of a connected undirected graph, return a deep copy of the whole graph. Every node in the copy must be a new object.",
   "cues": [
    "deep copy a graph",
    "each node holds a list of neighbours",
    "the graph can have cycles"
   ],
   "idea": "Walk the graph and keep a dictionary from each original node to its copy. When you meet a neighbour, reuse its copy if it exists, or make one and queue it. The dictionary is what stops you looping forever on cycles.",
   "approaches": [
    {
     "name": "Copy without remembering",
     "idea": "Recursively copy each node and its neighbours. On any cycle this never stops, so it only works on trees.",
     "time": "does not terminate on cycles",
     "space": "O(n)"
    },
    {
     "name": "BFS with a dictionary of copies",
     "idea": "Map original to copy. Pop a node, and for each neighbour make or look up its copy and link it. Queue neighbours you haven't seen.",
     "time": "O(n + e)",
     "space": "O(n)"
    }
   ],
   "starter": "class Node:\n    def __init__(self, val=0, neighbors=None):\n        self.val = val\n        self.neighbors = neighbors if neighbors is not None else []\n\n\ndef clone_graph(node: \"Node | None\") -> \"Node | None\":\n    # Return a deep copy of the graph that starts at node.\n    pass\n",
   "solution": "from collections import deque\n\n\nclass Node:\n    def __init__(self, val=0, neighbors=None):\n        self.val = val\n        self.neighbors = neighbors if neighbors is not None else []\n\n\ndef clone_graph(node: \"Node | None\") -> \"Node | None\":\n    if node is None:\n        return None\n    copies = {node: Node(node.val)}  # original -> copy\n    queue = deque([node])\n    while queue:\n        cur = queue.popleft()\n        for nb in cur.neighbors:\n            if nb not in copies:\n                copies[nb] = Node(nb.val)\n                queue.append(nb)\n            copies[cur].neighbors.append(copies[nb])\n    return copies[node]\n",
   "tests": "\ndef _make(adj):\n    # adj[i] lists the neighbours of the node with value i + 1.\n    nodes = [Node(i + 1) for i in range(len(adj))]\n    for i, nbs in enumerate(adj):\n        nodes[i].neighbors = [nodes[j - 1] for j in nbs]\n    return nodes\n\n\ndef _reach(start):\n    seen, stack = {}, [start]\n    while stack:\n        n = stack.pop()\n        if id(n) in seen:\n            continue\n        seen[id(n)] = n\n        stack.extend(n.neighbors)\n    return list(seen.values())\n\n\ndef _shape(start):\n    return sorted((n.val, sorted(m.val for m in n.neighbors)) for n in _reach(start))\n\n\ndef _check_copy(adj):\n    nodes = _make(adj)\n    original = _reach(nodes[0])\n    got = clone_graph(nodes[0])\n    expect(isinstance(got, Node), True, \"result is a Node\")\n    expect(_shape(got), _shape(nodes[0]), \"shape of the copy\")\n    mine = {id(n) for n in original}\n    shared = [n.val for n in _reach(got) if id(n) in mine]\n    expect(shared, [], \"values of nodes shared with the original\")\n\n\ndef _big():\n    n = 3000\n    adj = [[(i + 1) % n + 1, (i - 1) % n + 1] for i in range(n)]\n    _check_copy(adj)\n\n\nCASES = [\n    (\"Square with a cycle\", lambda: _check_copy([[2, 4], [1, 3], [2, 4], [1, 3]])),\n    (\"Empty graph\", lambda: expect(clone_graph(None), None, \"clone_graph(None)\")),\n    (\"One node, no neighbours\", lambda: _check_copy([[]])),\n    (\"Two nodes\", lambda: _check_copy([[2], [1]])),\n    (\"Triangle, fully connected\", lambda: _check_copy([[2, 3], [1, 3], [1, 2]])),\n    (\"Star shape, one hub\", lambda: _check_copy([[2, 3, 4], [1], [1], [1]])),\n    (\"Long ring of 3,000 nodes\", _big),\n]\n",
   "traps": [
    "Making a fresh copy every time you see a node. Without the dictionary, a cycle loops forever and shared neighbours get duplicated.",
    "Copying the neighbour list with the original node objects, so the new graph still points into the old one.",
    "Forgetting the empty input: node can be None."
   ],
   "followups": [
    {
     "q": "Recursion or a queue?",
     "a": "Both are O(n + e). Recursion is shorter, but a long chain of nodes can hit Python's recursion limit, so a queue is safer."
    },
    {
     "q": "How does it change for a directed graph?",
     "a": "Almost nothing: copy the outgoing edges only. The dictionary still prevents revisits."
    },
    {
     "q": "How would you clone a linked list with random pointers?",
     "a": "The same idea: a dictionary from original node to copy, filled in one pass and wired in a second (Copy List with Random Pointer)."
    }
   ],
   "flashcards": [
    {
     "front": "Clone Graph: what is the dictionary for?",
     "back": "It maps each original node to its copy, so every node is copied once and cycles end."
    },
    {
     "front": "Clone Graph: when do you create a copy?",
     "back": "The first time you see a node, either as the start or as a neighbour."
    },
    {
     "front": "Clone Graph: time and space?",
     "back": "O(n + e) time, O(n) space."
    }
   ],
   "related": [
    "number-of-islands",
    "course-schedule",
    "graph-valid-tree"
   ],
   "video": "mQeF6bN8hMk",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "cloneGraph",
     "params": [
      "node: Optional['Node']"
     ],
     "returns": "Optional['Node']",
     "examples": [
      [
       "[[2,4],[1,3],[2,4],[1,3]]"
      ],
      [
       "[[]]"
      ],
      [
       "[]"
      ]
     ],
     "driver": "def drive(ns, args):\n    adj = args[0]\n    Node = ns['Node']\n    nodes = [Node(i + 1) for i in range(len(adj))]\n    for i, nbs in enumerate(adj):\n        nodes[i].neighbors = [nodes[j - 1] for j in nbs]\n    copy = ns['Solution']().cloneGraph(nodes[0] if nodes else None)\n    if copy is None:\n        return []\n    seen, order = {copy.val: copy}, [copy]\n    for n in order:\n        if any(n is o for o in nodes):\n            raise ValueError('returned an original node, not a copy')\n        for m in n.neighbors:\n            if m.val not in seen:\n                seen[m.val] = m\n                order.append(m)\n    return [[m.val for m in seen[v].neighbors] for v in sorted(seen)]\n",
     "prelude": "class Node:\n    def __init__(self, val=0, neighbors=None):\n        self.val = val\n        self.neighbors = neighbors if neighbors is not None else []\n",
     "argnames": [
      "adjList"
     ]
    },
    "starter": "# Definition for a Node.\n# class Node:\n#     def __init__(self, val = 0, neighbors = None):\n#         self.val = val\n#         self.neighbors = neighbors if neighbors is not None else []\n\nclass Solution:\n    def cloneGraph(self, node: Optional['Node']) -> Optional['Node']:\n        \n",
    "shim": "if 'clone_graph' not in globals():\n    def clone_graph(*args, **kwargs):\n        return Solution().cloneGraph(*args, **kwargs)\n",
    "reference": "_reference_clone_graph = clone_graph\nclass Solution:\n    def cloneGraph(self, *args, **kwargs):\n        return _reference_clone_graph(*args, **kwargs)\n",
    "solution": "from collections import deque\n\n\nclass Node:\n    def __init__(self, val=0, neighbors=None):\n        self.val = val\n        self.neighbors = neighbors if neighbors is not None else []\n\n\ndef clone_graph(node: \"Node | None\") -> \"Node | None\":\n    if node is None:\n        return None\n    copies = {node: Node(node.val)}  # original -> copy\n    queue = deque([node])\n    while queue:\n        cur = queue.popleft()\n        for nb in cur.neighbors:\n            if nb not in copies:\n                copies[nb] = Node(nb.val)\n                queue.append(nb)\n            copies[cur].neighbors.append(copies[nb])\n    return copies[node]\n\n\nclass Solution:\n    def cloneGraph(self, node: Optional['Node']) -> Optional['Node']:\n        return clone_graph(node)\n"
   }
  },
  {
   "slug": "pacific-atlantic-water-flow",
   "number": 417,
   "title": "Pacific Atlantic Water Flow",
   "difficulty": "Medium",
   "pattern": "graphs",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/pacific-atlantic-water-flow/",
   "summary": "Given a grid of heights, with one ocean touching the top and left edges and another touching the bottom and right edges, find every cell from which water can run to both oceans. Water moves to a neighbour that is the same height or lower.",
   "cues": [
    "water flows to equal or lower neighbours",
    "two goals: reach both borders",
    "return all cells that satisfy both"
   ],
   "idea": "Checking each cell on its own repeats a lot of work. Flip the question: start at each ocean's border and move uphill, to neighbours that are equal or higher. The cells reached from the Pacific side and the cells reached from the Atlantic side overlap exactly where water can reach both.",
   "approaches": [
    {
     "name": "Search from every cell",
     "idea": "For each cell, run a DFS downhill and see if it touches both oceans.",
     "time": "O((m * n)^2)",
     "space": "O(m * n)"
    },
    {
     "name": "Search uphill from each ocean",
     "idea": "BFS from all Pacific border cells going to equal or higher neighbours, the same from the Atlantic border, and intersect the two reached sets.",
     "time": "O(m * n)",
     "space": "O(m * n)"
    }
   ],
   "starter": "def pacific_atlantic(heights: list[list[int]]) -> list[list[int]]:\n    # Return [row, col] for every cell that can drain to both oceans, in any order.\n    pass\n",
   "solution": "from collections import deque\n\n\ndef pacific_atlantic(heights: list[list[int]]) -> list[list[int]]:\n    if not heights or not heights[0]:\n        return []\n    rows, cols = len(heights), len(heights[0])\n\n    def reach(starts):\n        seen = set(starts)\n        queue = deque(starts)\n        while queue:\n            r, c = queue.popleft()\n            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n                if (0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen\n                        and heights[nr][nc] >= heights[r][c]):  # going uphill\n                    seen.add((nr, nc))\n                    queue.append((nr, nc))\n        return seen\n\n    pacific = reach([(0, c) for c in range(cols)] + [(r, 0) for r in range(1, rows)])\n    atlantic = reach([(rows - 1, c) for c in range(cols)] + [(r, cols - 1) for r in range(rows - 1)])\n    return [[r, c] for r, c in pacific & atlantic]\n",
   "tests": "\ndef _norm(got):\n    return sorted(got)\n\n\nCASES = [\n    (\"Mixed heights\", lambda: expect(_norm(pacific_atlantic([[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]])), [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]], \"5 by 5 grid\")),\n    (\"One cell touches both\", lambda: expect(pacific_atlantic([[7]]), [[0, 0]], \"pacific_atlantic([[7]])\")),\n    (\"Empty grid\", lambda: expect(pacific_atlantic([]), [], \"pacific_atlantic([])\")),\n    (\"Flat grid, every cell works\", lambda: expect(_norm(pacific_atlantic([[1, 1], [1, 1]])), [[0, 0], [0, 1], [1, 0], [1, 1]], \"2 by 2 flat\")),\n    (\"Single row\", lambda: expect(_norm(pacific_atlantic([[3, 1, 2]])), [[0, 0], [0, 1], [0, 2]], \"one row\")),\n    (\"Single column\", lambda: expect(_norm(pacific_atlantic([[1], [5], [2]])), [[0, 0], [1, 0], [2, 0]], \"one column\")),\n    (\"Low pit in the middle does not reach\", lambda: expect(_norm(pacific_atlantic([[5, 5, 5], [5, 1, 5], [5, 5, 5]])), [[0, 0], [0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2]], \"pit\")),\n    (\"Large flat grid\", lambda: expect(len(pacific_atlantic([[0] * 150 for _ in range(150)])), 22500, \"150 by 150 flat grid\")),\n]\n",
   "traps": [
    "Moving downhill from the ocean. Searching from the border means you go to equal or higher cells, the reverse of how water flows.",
    "Forgetting the corners: the top-right and bottom-left cells touch one ocean from each side, and each border row and column needs seeding for both.",
    "Using a strict greater-than. Water flows across equal heights, so use greater-than-or-equal."
   ],
   "followups": [
    {
     "q": "Why search from the oceans instead of from each cell?",
     "a": "Each cell is visited at most once per ocean, so the cost is O(m * n) instead of one full search per cell."
    },
    {
     "q": "What would change with three oceans?",
     "a": "Run one more border search and intersect all three sets."
    },
    {
     "q": "Can you do it with DFS?",
     "a": "Yes, with the same uphill rule, but use an explicit stack on big grids to stay clear of Python's recursion limit."
    }
   ],
   "flashcards": [
    {
     "front": "Pacific Atlantic: why start at the borders?",
     "back": "One search per ocean covers all cells, instead of one search per cell."
    },
    {
     "front": "Pacific Atlantic: which direction do you move from the border?",
     "back": "To neighbours that are equal or higher, the reverse of the flow."
    },
    {
     "front": "Pacific Atlantic: how do you get the final answer?",
     "back": "Intersect the cells reached from the Pacific with those reached from the Atlantic."
    },
    {
     "front": "Cue: 'can reach A and also B' in a grid",
     "back": "Search backwards from A and from B, then intersect."
    }
   ],
   "related": [
    "number-of-islands",
    "rotting-oranges",
    "word-search"
   ],
   "video": "s-VkcjHqkGI",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "pacificAtlantic",
     "params": [
      "heights: List[List[int]]"
     ],
     "returns": "List[List[int]]",
     "examples": [
      [
       "[[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]"
      ],
      [
       "[[1]]"
      ]
     ],
     "order": "any"
    },
    "starter": "class Solution:\n    def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:\n        \n",
    "shim": "if 'pacific_atlantic' not in globals():\n    def pacific_atlantic(*args, **kwargs):\n        return Solution().pacificAtlantic(*args, **kwargs)\n",
    "reference": "_reference_pacific_atlantic = pacific_atlantic\nclass Solution:\n    def pacificAtlantic(self, *args, **kwargs):\n        return _reference_pacific_atlantic(*args, **kwargs)\n",
    "solution": "from collections import deque\n\n\ndef pacific_atlantic(heights: list[list[int]]) -> list[list[int]]:\n    if not heights or not heights[0]:\n        return []\n    rows, cols = len(heights), len(heights[0])\n\n    def reach(starts):\n        seen = set(starts)\n        queue = deque(starts)\n        while queue:\n            r, c = queue.popleft()\n            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n                if (0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen\n                        and heights[nr][nc] >= heights[r][c]):  # going uphill\n                    seen.add((nr, nc))\n                    queue.append((nr, nc))\n        return seen\n\n    pacific = reach([(0, c) for c in range(cols)] + [(r, 0) for r in range(1, rows)])\n    atlantic = reach([(rows - 1, c) for c in range(cols)] + [(r, cols - 1) for r in range(rows - 1)])\n    return [[r, c] for r, c in pacific & atlantic]\n\n\nclass Solution:\n    def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:\n        return pacific_atlantic(heights)\n",
    "js": "/**\n * @param {number[][]} heights\n * @return {number[][]}\n */\nvar pacificAtlantic = function(heights) {\n    \n};\n",
    "java": "class Solution {\n    public List<List<Integer>> pacificAtlantic(int[][] heights) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "rotting-oranges",
   "number": 994,
   "title": "Rotting Oranges",
   "difficulty": "Medium",
   "pattern": "graphs",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/rotting-oranges/",
   "summary": "A grid holds empty cells, fresh oranges and rotten oranges. Each minute, every fresh orange next to a rotten one becomes rotten. Return how many minutes until none are fresh, or -1 if some never rot.",
   "cues": [
    "spreads to neighbours every minute",
    "minimum time until everything is done",
    "many starting points at once"
   ],
   "idea": "All rotten oranges spread at the same time, so start a BFS with all of them in the queue together. Each round of the queue is one minute. When the queue ends, if any fresh orange is left, the answer is -1.",
   "approaches": [
    {
     "name": "Re-scan the grid each minute",
     "idea": "Each minute, loop over the whole grid and rot every fresh orange next to a rotten one. Stop when nothing changes.",
     "time": "O((m * n)^2)",
     "space": "O(m * n)"
    },
    {
     "name": "Multi-source BFS",
     "idea": "Queue every rotten orange first, count fresh ones, then process the queue level by level. Each level is a minute.",
     "time": "O(m * n)",
     "space": "O(m * n)"
    }
   ],
   "starter": "def oranges_rotting(grid: list[list[int]]) -> int:\n    # Cells: 0 empty, 1 fresh, 2 rotten. Return minutes until no fresh orange remains, or -1.\n    pass\n",
   "solution": "from collections import deque\n\n\ndef oranges_rotting(grid: list[list[int]]) -> int:\n    rows, cols = len(grid), len(grid[0]) if grid else 0\n    cells = [row[:] for row in grid]  # don't change the caller's grid\n    queue = deque()\n    fresh = 0\n    for r in range(rows):\n        for c in range(cols):\n            if cells[r][c] == 2:\n                queue.append((r, c))\n            elif cells[r][c] == 1:\n                fresh += 1\n    minutes = 0\n    while queue and fresh:\n        for _ in range(len(queue)):  # one minute\n            r, c = queue.popleft()\n            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n                if 0 <= nr < rows and 0 <= nc < cols and cells[nr][nc] == 1:\n                    cells[nr][nc] = 2\n                    fresh -= 1\n                    queue.append((nr, nc))\n        minutes += 1\n    return -1 if fresh else minutes\n",
   "tests": "\nCASES = [\n    (\"Spreads over four minutes\", lambda: expect(oranges_rotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]), 4, \"3 by 3 grid\")),\n    (\"A fresh orange is cut off\", lambda: expect(oranges_rotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]), -1, \"isolated fresh orange\")),\n    (\"No fresh oranges at the start\", lambda: expect(oranges_rotting([[0, 2]]), 0, \"nothing to rot\")),\n    (\"Only empty cells\", lambda: expect(oranges_rotting([[0, 0], [0, 0]]), 0, \"all empty\")),\n    (\"Fresh orange and no rotten one\", lambda: expect(oranges_rotting([[1]]), -1, \"oranges_rotting([[1]])\")),\n    (\"Two sources spread at once\", lambda: expect(oranges_rotting([[2, 1, 1, 1, 2]]), 2, \"two rotten ends\")),\n    (\"Empty grid\", lambda: expect(oranges_rotting([]), 0, \"oranges_rotting([])\")),\n    (\"Large grid, one source in the corner\", lambda: expect(oranges_rotting([[2] + [1] * 199] + [[1] * 200 for _ in range(199)]), 398, \"200 by 200\")),\n]\n",
   "traps": [
    "Starting a separate BFS from each rotten orange. They spread at the same time, so all of them go into one queue first.",
    "Counting minutes per orange instead of per level, which makes the answer too large. Process the queue one level at a time.",
    "Returning the minute count without checking for fresh oranges left over, or returning -1 when there were no fresh oranges at all."
   ],
   "followups": [
    {
     "q": "Why BFS and not DFS?",
     "a": "BFS reaches cells in order of distance, which is exactly the minute they rot. DFS doesn't give shortest times."
    },
    {
     "q": "How do you avoid changing the input grid?",
     "a": "Copy it first, as here, or keep a separate visited set."
    },
    {
     "q": "What if the grid is very large and sources are few?",
     "a": "The BFS still touches each cell once, O(m * n). You can't do less than read the grid."
    }
   ],
   "flashcards": [
    {
     "front": "Rotting Oranges: what goes in the queue at the start?",
     "back": "Every rotten orange, all together."
    },
    {
     "front": "Rotting Oranges: what is one minute in the code?",
     "back": "One full pass over the current contents of the queue."
    },
    {
     "front": "Rotting Oranges: when do you return -1?",
     "back": "When the queue runs out and fresh oranges are still left."
    },
    {
     "front": "Cue: 'spreads each step from many sources, how long until done'",
     "back": "Multi-source BFS, counting levels."
    }
   ],
   "related": [
    "number-of-islands",
    "pacific-atlantic-water-flow",
    "course-schedule"
   ],
   "video": "y704fEOx0s0",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "orangesRotting",
     "params": [
      "grid: List[List[int]]"
     ],
     "returns": "int",
     "examples": [
      [
       "[[2,1,1],[1,1,0],[0,1,1]]"
      ],
      [
       "[[2,1,1],[0,1,1],[1,0,1]]"
      ],
      [
       "[[0,2]]"
      ]
     ]
    },
    "starter": "class Solution:\n    def orangesRotting(self, grid: List[List[int]]) -> int:\n        \n",
    "shim": "if 'oranges_rotting' not in globals():\n    def oranges_rotting(*args, **kwargs):\n        return Solution().orangesRotting(*args, **kwargs)\n",
    "reference": "_reference_oranges_rotting = oranges_rotting\nclass Solution:\n    def orangesRotting(self, *args, **kwargs):\n        return _reference_oranges_rotting(*args, **kwargs)\n",
    "solution": "from collections import deque\n\n\ndef oranges_rotting(grid: list[list[int]]) -> int:\n    rows, cols = len(grid), len(grid[0]) if grid else 0\n    cells = [row[:] for row in grid]  # don't change the caller's grid\n    queue = deque()\n    fresh = 0\n    for r in range(rows):\n        for c in range(cols):\n            if cells[r][c] == 2:\n                queue.append((r, c))\n            elif cells[r][c] == 1:\n                fresh += 1\n    minutes = 0\n    while queue and fresh:\n        for _ in range(len(queue)):  # one minute\n            r, c = queue.popleft()\n            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n                if 0 <= nr < rows and 0 <= nc < cols and cells[nr][nc] == 1:\n                    cells[nr][nc] = 2\n                    fresh -= 1\n                    queue.append((nr, nc))\n        minutes += 1\n    return -1 if fresh else minutes\n\n\nclass Solution:\n    def orangesRotting(self, grid: List[List[int]]) -> int:\n        return oranges_rotting(grid)\n",
    "js": "/**\n * @param {number[][]} grid\n * @return {number}\n */\nvar orangesRotting = function(grid) {\n    \n};\n",
    "java": "class Solution {\n    public int orangesRotting(int[][] grid) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "course-schedule",
   "number": 207,
   "title": "Course Schedule",
   "difficulty": "Medium",
   "pattern": "graphs",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/course-schedule/",
   "summary": "You have a number of courses, and some must be taken before others. Say whether it is possible to finish all of them.",
   "cues": [
    "A must come before B",
    "can everything be completed",
    "dependencies between tasks"
   ],
   "idea": "Treat each prerequisite as a directed edge. All courses can be finished exactly when the graph has no cycle. Kahn's algorithm finds out: repeatedly take courses with no remaining prerequisites, and if you take all of them, there was no cycle.",
   "approaches": [
    {
     "name": "DFS with three states",
     "idea": "Mark each course as unvisited, in progress or done. Reaching an in-progress course while exploring means a cycle.",
     "time": "O(V + E)",
     "space": "O(V + E)"
    },
    {
     "name": "Kahn's algorithm (BFS)",
     "idea": "Count incoming edges per course. Queue those with zero, remove them and lower their neighbours' counts. If every course gets removed, it works.",
     "time": "O(V + E)",
     "space": "O(V + E)"
    }
   ],
   "starter": "def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:\n    # Each pair [a, b] means course b must be taken before course a.\n    pass\n",
   "solution": "from collections import deque\n\n\ndef can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:\n    after = [[] for _ in range(num_courses)]  # after[b] = courses unlocked by b\n    waiting = [0] * num_courses  # unmet prerequisites per course\n    for a, b in prerequisites:\n        after[b].append(a)\n        waiting[a] += 1\n    queue = deque(i for i in range(num_courses) if waiting[i] == 0)\n    done = 0\n    while queue:\n        course = queue.popleft()\n        done += 1\n        for nxt in after[course]:\n            waiting[nxt] -= 1\n            if waiting[nxt] == 0:\n                queue.append(nxt)\n    return done == num_courses\n",
   "tests": "\nCASES = [\n    (\"One prerequisite\", lambda: expect(can_finish(2, [[1, 0]]), True, \"can_finish(2, [[1, 0]])\")),\n    (\"Two courses need each other\", lambda: expect(can_finish(2, [[1, 0], [0, 1]]), False, \"cycle of two\")),\n    (\"No prerequisites\", lambda: expect(can_finish(3, []), True, \"can_finish(3, [])\")),\n    (\"No courses\", lambda: expect(can_finish(0, []), True, \"can_finish(0, [])\")),\n    (\"A longer cycle\", lambda: expect(can_finish(4, [[1, 0], [2, 1], [3, 2], [1, 3]]), False, \"cycle of three inside four courses\")),\n    (\"A course needing itself\", lambda: expect(can_finish(1, [[0, 0]]), False, \"self loop\")),\n    (\"Diamond shape, no cycle\", lambda: expect(can_finish(4, [[1, 0], [2, 0], [3, 1], [3, 2]]), True, \"diamond\")),\n    (\"Disconnected pieces, one has a cycle\", lambda: expect(can_finish(5, [[1, 0], [3, 4], [4, 3]]), False, \"cycle among 3 and 4\")),\n    (\"Long chain of 50,000 courses\", lambda: expect(can_finish(50_000, [[i + 1, i] for i in range(49_999)]), True, \"chain\")),\n]\n",
   "traps": [
    "Reading the pair backwards. In [a, b], b comes first. Getting the direction wrong still detects cycles, but matters as soon as you need an order.",
    "Only exploring from course 0. The graph can be disconnected, so every course needs to be considered.",
    "In DFS, using one visited set. A node reached twice by different paths isn't a cycle; you need the 'in progress' state to tell them apart."
   ],
   "followups": [
    {
     "q": "How do you return an actual order to take the courses?",
     "a": "Record courses in the order Kahn's algorithm removes them. If the count is short, return an empty list (Course Schedule II)."
    },
    {
     "q": "Why is a cycle the only way this fails?",
     "a": "A graph with no cycle always has a node with no incoming edge, so you can always remove one and continue."
    },
    {
     "q": "Why avoid recursive DFS on large inputs?",
     "a": "A chain of tens of thousands of courses blows Python's recursion limit. Kahn's algorithm uses a queue instead."
    }
   ],
   "flashcards": [
    {
     "front": "Course Schedule: what is the question in graph terms?",
     "back": "Does the directed prerequisite graph have a cycle?"
    },
    {
     "front": "Course Schedule: how does Kahn's algorithm detect a cycle?",
     "back": "If fewer courses get removed than exist, the rest are stuck in a cycle."
    },
    {
     "front": "Course Schedule: what does the queue start with?",
     "back": "Every course with zero prerequisites."
    },
    {
     "front": "Cue: 'A before B, is it possible'",
     "back": "Topological sort or cycle detection on a directed graph."
    }
   ],
   "related": [
    "alien-dictionary",
    "graph-valid-tree",
    "number-of-connected-components"
   ],
   "video": "EgI5nU9etnU",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "canFinish",
     "params": [
      "numCourses: int",
      "prerequisites: List[List[int]]"
     ],
     "returns": "bool",
     "examples": [
      [
       "2",
       "[[1,0]]"
      ],
      [
       "2",
       "[[1,0],[0,1]]"
      ]
     ]
    },
    "starter": "class Solution:\n    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:\n        \n",
    "shim": "if 'can_finish' not in globals():\n    def can_finish(*args, **kwargs):\n        return Solution().canFinish(*args, **kwargs)\n",
    "reference": "_reference_can_finish = can_finish\nclass Solution:\n    def canFinish(self, *args, **kwargs):\n        return _reference_can_finish(*args, **kwargs)\n",
    "solution": "from collections import deque\n\n\ndef can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:\n    after = [[] for _ in range(num_courses)]  # after[b] = courses unlocked by b\n    waiting = [0] * num_courses  # unmet prerequisites per course\n    for a, b in prerequisites:\n        after[b].append(a)\n        waiting[a] += 1\n    queue = deque(i for i in range(num_courses) if waiting[i] == 0)\n    done = 0\n    while queue:\n        course = queue.popleft()\n        done += 1\n        for nxt in after[course]:\n            waiting[nxt] -= 1\n            if waiting[nxt] == 0:\n                queue.append(nxt)\n    return done == num_courses\n\n\nclass Solution:\n    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:\n        return can_finish(numCourses, prerequisites)\n",
    "js": "/**\n * @param {number} numCourses\n * @param {number[][]} prerequisites\n * @return {boolean}\n */\nvar canFinish = function(numCourses, prerequisites) {\n    \n};\n",
    "java": "class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "graph-valid-tree",
   "number": 261,
   "title": "Graph Valid Tree",
   "difficulty": "Medium",
   "pattern": "graphs",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": true,
   "url": "https://leetcode.com/problems/graph-valid-tree/",
   "summary": "Given a number of nodes labelled from 0 and a list of undirected edges, say whether those edges form a tree: everything connected and no cycles.",
   "cues": [
    "is this graph a tree",
    "connected and no cycle",
    "undirected edges"
   ],
   "idea": "A tree on n nodes has exactly n - 1 edges and is connected. So if the edge count isn't n - 1, answer False. Otherwise use Union-Find: if any edge joins two nodes already in the same group, that edge makes a cycle.",
   "approaches": [
    {
     "name": "DFS from node 0",
     "idea": "Search while remembering each node's parent. Seeing a visited node that isn't the parent means a cycle. At the end, every node must be visited.",
     "time": "O(n + e)",
     "space": "O(n + e)"
    },
    {
     "name": "Count edges, then Union-Find",
     "idea": "Reject if edges != n - 1. Then union each edge; if the two ends already share a root, return False. With n - 1 edges and no cycle, the graph must be connected.",
     "time": "O(n * alpha(n))",
     "space": "O(n)"
    }
   ],
   "starter": "def valid_tree(n: int, edges: list[list[int]]) -> bool:\n    # Return True if the n nodes and these undirected edges form a tree.\n    pass\n",
   "solution": "def valid_tree(n: int, edges: list[list[int]]) -> bool:\n    if len(edges) != n - 1:\n        return False\n    parent = list(range(n))\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]  # path halving\n            x = parent[x]\n        return x\n\n    for a, b in edges:\n        ra, rb = find(a), find(b)\n        if ra == rb:\n            return False  # already connected, so this edge closes a cycle\n        parent[ra] = rb\n    return True\n",
   "tests": "\nCASES = [\n    (\"A simple tree\", lambda: expect(valid_tree(5, [[0, 1], [0, 2], [0, 3], [1, 4]]), True, \"5 nodes, 4 edges\")),\n    (\"Has a cycle\", lambda: expect(valid_tree(5, [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4]]), False, \"cycle through 1, 2, 3\")),\n    (\"One node, no edges\", lambda: expect(valid_tree(1, []), True, \"valid_tree(1, [])\")),\n    (\"Two nodes, no edge\", lambda: expect(valid_tree(2, []), False, \"valid_tree(2, [])\")),\n    (\"Right edge count but disconnected\", lambda: expect(valid_tree(4, [[0, 1], [0, 1], [2, 3]]), False, \"duplicate edge leaves 2, 3 apart\")),\n    (\"A path of nodes\", lambda: expect(valid_tree(4, [[0, 1], [1, 2], [2, 3]]), True, \"path\")),\n    (\"Too many edges\", lambda: expect(valid_tree(3, [[0, 1], [1, 2], [0, 2]]), False, \"triangle\")),\n    (\"Long path of 100,000 nodes\", lambda: expect(valid_tree(100_000, [[i, i + 1] for i in range(99_999)]), True, \"long path\")),\n    (\"Long path with one far edge closed into a ring\", lambda: expect(valid_tree(100_000, [[i, i + 1] for i in range(99_999)] + [[99_999, 0]]), False, \"ring\")),\n]\n",
   "traps": [
    "Checking only for a cycle. A graph with no cycle can still be disconnected, which is a forest, not a tree.",
    "In DFS on an undirected graph, treating the edge back to the parent as a cycle. Skip the parent.",
    "Forgetting the edge count shortcut: more or fewer than n - 1 edges settles it immediately."
   ],
   "followups": [
    {
     "q": "Why does n - 1 edges plus no cycle imply connected?",
     "a": "Each union of two separate groups reduces the group count by one. Starting at n groups, n - 1 successful unions leaves exactly one."
    },
    {
     "q": "How would you do it with DFS or BFS?",
     "a": "Search from node 0 with parent tracking, fail on a revisit that isn't the parent, and require that all n nodes were reached."
    },
    {
     "q": "How does this differ from Course Schedule?",
     "a": "Course Schedule is a directed graph and asks for no cycle. Here the graph is undirected and also has to be connected."
    }
   ],
   "flashcards": [
    {
     "front": "Graph Valid Tree: how many edges does a tree on n nodes have?",
     "back": "Exactly n - 1."
    },
    {
     "front": "Graph Valid Tree: what tells Union-Find there is a cycle?",
     "back": "An edge whose two ends already have the same root."
    },
    {
     "front": "Graph Valid Tree: two conditions for a tree?",
     "back": "Connected and no cycles."
    },
    {
     "front": "Cue: 'undirected, connected, no cycle'",
     "back": "Union-Find, or DFS with parent tracking."
    }
   ],
   "related": [
    "number-of-connected-components",
    "course-schedule",
    "number-of-islands"
   ],
   "video": "bXsUuownnoQ",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "validTree",
     "params": [
      "n: int",
      "edges: List[List[int]]"
     ],
     "returns": "bool",
     "examples": [
      [
       "5",
       "[[0,1],[0,2],[0,3],[1,4]]"
      ],
      [
       "5",
       "[[0,1],[1,2],[2,3],[1,3],[1,4]]"
      ]
     ]
    },
    "starter": "class Solution:\n    def validTree(self, n: int, edges: List[List[int]]) -> bool:\n        \n",
    "shim": "if 'valid_tree' not in globals():\n    def valid_tree(*args, **kwargs):\n        return Solution().validTree(*args, **kwargs)\n",
    "reference": "_reference_valid_tree = valid_tree\nclass Solution:\n    def validTree(self, *args, **kwargs):\n        return _reference_valid_tree(*args, **kwargs)\n",
    "solution": "def valid_tree(n: int, edges: list[list[int]]) -> bool:\n    if len(edges) != n - 1:\n        return False\n    parent = list(range(n))\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]  # path halving\n            x = parent[x]\n        return x\n\n    for a, b in edges:\n        ra, rb = find(a), find(b)\n        if ra == rb:\n            return False  # already connected, so this edge closes a cycle\n        parent[ra] = rb\n    return True\n\n\nclass Solution:\n    def validTree(self, n: int, edges: List[List[int]]) -> bool:\n        return valid_tree(n, edges)\n",
    "js": "/**\n * @param {number} n\n * @param {number[][]} edges\n * @return {boolean}\n */\nvar validTree = function(n, edges) {\n    \n};\n",
    "java": "class Solution {\n    public boolean validTree(int n, int[][] edges) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "number-of-connected-components",
   "number": 323,
   "title": "Number of Connected Components in an Undirected Graph",
   "difficulty": "Medium",
   "pattern": "graphs",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": true,
   "url": "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
   "summary": "Given a number of nodes labelled from 0 and a list of undirected edges, return how many separate connected groups the graph has.",
   "cues": [
    "count the groups in an undirected graph",
    "nodes with no edges count as groups too",
    "merge nodes that are linked"
   ],
   "idea": "Start with every node in its own group, so n groups. Each edge that joins two different groups merges them and lowers the count by one. Union-Find does exactly this, and edges inside a group change nothing.",
   "approaches": [
    {
     "name": "DFS or BFS from each unvisited node",
     "idea": "Build an adjacency list. For each unvisited node, search to mark its whole group and add one to the count.",
     "time": "O(n + e)",
     "space": "O(n + e)"
    },
    {
     "name": "Union-Find",
     "idea": "Start with a count of n. For each edge, find both roots; if different, union them and subtract one.",
     "time": "O((n + e) * alpha(n))",
     "space": "O(n)"
    }
   ],
   "starter": "def count_components(n: int, edges: list[list[int]]) -> int:\n    # Return the number of connected components among nodes 0 to n - 1.\n    pass\n",
   "solution": "def count_components(n: int, edges: list[list[int]]) -> int:\n    parent = list(range(n))\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]  # path halving\n            x = parent[x]\n        return x\n\n    groups = n\n    for a, b in edges:\n        ra, rb = find(a), find(b)\n        if ra != rb:\n            parent[ra] = rb\n            groups -= 1\n    return groups\n",
   "tests": "\nCASES = [\n    (\"Two groups\", lambda: expect(count_components(5, [[0, 1], [1, 2], [3, 4]]), 2, \"two groups\")),\n    (\"All connected\", lambda: expect(count_components(5, [[0, 1], [1, 2], [2, 3], [3, 4]]), 1, \"path of five\")),\n    (\"No edges\", lambda: expect(count_components(4, []), 4, \"four lone nodes\")),\n    (\"One node\", lambda: expect(count_components(1, []), 1, \"count_components(1, [])\")),\n    (\"No nodes\", lambda: expect(count_components(0, []), 0, \"count_components(0, [])\")),\n    (\"Edges inside a group don't count twice\", lambda: expect(count_components(3, [[0, 1], [1, 2], [0, 2], [0, 1]]), 1, \"triangle with a repeat\")),\n    (\"Isolated node among a group\", lambda: expect(count_components(4, [[0, 1], [1, 2]]), 2, \"node 3 alone\")),\n    (\"Large graph of 100,000 nodes in 1,000 groups\", lambda: expect(count_components(100_000, [[i, i + 1000] for i in range(99_000)]), 1000, \"1,000 chains\")),\n]\n",
   "traps": [
    "Counting only the nodes that appear in edges. Nodes with no edges are groups of their own.",
    "Building the adjacency list for one direction only. An undirected edge needs both a to b and b to a.",
    "Subtracting from the count for every edge, instead of only for edges that join two different groups."
   ],
   "followups": [
    {
     "q": "DFS or Union-Find, which would you pick?",
     "a": "Union-Find is shorter here and also works when edges arrive one at a time. DFS or BFS is fine for a static graph."
    },
    {
     "q": "What does path compression do?",
     "a": "It shortens the path to the root each time you call find, so later calls are nearly constant time."
    },
    {
     "q": "How do you find the size of the largest group?",
     "a": "Track a size at each root and add sizes on union, or count nodes per root at the end."
    }
   ],
   "flashcards": [
    {
     "front": "Connected Components: what is the starting count in Union-Find?",
     "back": "n, one group per node."
    },
    {
     "front": "Connected Components: when does the count drop?",
     "back": "Only when an edge joins two nodes with different roots."
    },
    {
     "front": "Connected Components: what does find with path compression do?",
     "back": "Returns the root and shortens the path so later finds are faster."
    },
    {
     "front": "Cue: 'how many groups' in an undirected graph",
     "back": "Union-Find, or DFS from each unvisited node."
    }
   ],
   "related": [
    "graph-valid-tree",
    "number-of-islands",
    "course-schedule"
   ],
   "video": "8f1XPm4WOUc",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "countComponents",
     "params": [
      "n: int",
      "edges: List[List[int]]"
     ],
     "returns": "int",
     "examples": [
      [
       "5",
       "[[0,1],[1,2],[3,4]]"
      ],
      [
       "5",
       "[[0,1],[1,2],[2,3],[3,4]]"
      ]
     ]
    },
    "starter": "class Solution:\n    def countComponents(self, n: int, edges: List[List[int]]) -> int:\n        \n",
    "shim": "if 'count_components' not in globals():\n    def count_components(*args, **kwargs):\n        return Solution().countComponents(*args, **kwargs)\n",
    "reference": "_reference_count_components = count_components\nclass Solution:\n    def countComponents(self, *args, **kwargs):\n        return _reference_count_components(*args, **kwargs)\n",
    "solution": "def count_components(n: int, edges: list[list[int]]) -> int:\n    parent = list(range(n))\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]  # path halving\n            x = parent[x]\n        return x\n\n    groups = n\n    for a, b in edges:\n        ra, rb = find(a), find(b)\n        if ra != rb:\n            parent[ra] = rb\n            groups -= 1\n    return groups\n\n\nclass Solution:\n    def countComponents(self, n: int, edges: List[List[int]]) -> int:\n        return count_components(n, edges)\n",
    "js": "/**\n * @param {number} n\n * @param {number[][]} edges\n * @return {number}\n */\nvar countComponents = function(n, edges) {\n    \n};\n",
    "java": "class Solution {\n    public int countComponents(int n, int[][] edges) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "network-delay-time",
   "number": 743,
   "title": "Network Delay Time",
   "difficulty": "Medium",
   "pattern": "advanced-graphs",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/network-delay-time/",
   "summary": "A signal starts at one node of a directed, weighted network and travels along edges, each taking some time. Return how long until every node has received it, or -1 if some node never does.",
   "cues": [
    "shortest travel time along weighted edges",
    "time for everyone to receive the signal",
    "return -1 if unreachable"
   ],
   "idea": "The signal reaches each node by its shortest path, so run Dijkstra from the start node. The answer is the largest of those shortest times. If fewer than all nodes were reached, return -1.",
   "approaches": [
    {
     "name": "Bellman-Ford",
     "idea": "Relax every edge n - 1 times, lowering each node's best known time when a shorter route appears.",
     "time": "O(V * E)",
     "space": "O(V)"
    },
    {
     "name": "Dijkstra with a heap",
     "idea": "Keep a min-heap of (time, node). Pop the closest node, skip it if already settled, and push its neighbours with the added edge time.",
     "time": "O(E log V)",
     "space": "O(V + E)"
    }
   ],
   "starter": "def network_delay_time(times: list[list[int]], n: int, k: int) -> int:\n    # Each [u, v, w] is a directed edge taking w time. Nodes are 1 to n; the signal starts at k.\n    # Return the time until all nodes have it, or -1.\n    pass\n",
   "solution": "import heapq\n\n\ndef network_delay_time(times: list[list[int]], n: int, k: int) -> int:\n    graph = {i: [] for i in range(1, n + 1)}\n    for u, v, w in times:\n        graph[u].append((v, w))\n    best = {}  # node -> shortest time, filled in as nodes are settled\n    heap = [(0, k)]\n    while heap:\n        t, node = heapq.heappop(heap)\n        if node in best:\n            continue  # a shorter route already settled it\n        best[node] = t\n        for nxt, w in graph[node]:\n            if nxt not in best:\n                heapq.heappush(heap, (t + w, nxt))\n    return max(best.values()) if len(best) == n else -1\n",
   "tests": "\nCASES = [\n    (\"Simple chain with a branch\", lambda: expect(network_delay_time([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2), 2, \"4 nodes from 2\")),\n    (\"Single edge\", lambda: expect(network_delay_time([[1, 2, 1]], 2, 1), 1, \"1 -> 2\")),\n    (\"Cannot reach the other node\", lambda: expect(network_delay_time([[1, 2, 1]], 2, 2), -1, \"start at 2, edge goes 1 -> 2\")),\n    (\"Only one node\", lambda: expect(network_delay_time([], 1, 1), 0, \"network_delay_time([], 1, 1)\")),\n    (\"A shorter path beats a direct edge\", lambda: expect(network_delay_time([[1, 2, 10], [1, 3, 1], [3, 2, 2]], 3, 1), 3, \"go via 3\")),\n    (\"Cycle in the network\", lambda: expect(network_delay_time([[1, 2, 1], [2, 3, 2], [3, 1, 1]], 3, 1), 3, \"cycle\")),\n    (\"Disconnected node\", lambda: expect(network_delay_time([[1, 2, 1], [2, 1, 1]], 3, 1), -1, \"node 3 has no edges\")),\n    (\"Long chain of 20,000 nodes\", lambda: expect(network_delay_time([[i, i + 1, 2] for i in range(1, 20_000)], 20_000, 1), 39_998, \"chain\")),\n]\n",
   "traps": [
    "Returning the sum of the shortest times, or the time to the last node you happened to pop. The answer is the maximum of the shortest times.",
    "Forgetting the -1 case: check that every node was reached, not just that the heap emptied.",
    "Using Dijkstra when a weight is negative. It needs non-negative weights; Bellman-Ford handles negatives."
   ],
   "followups": [
    {
     "q": "Why does Dijkstra fail with negative weights?",
     "a": "It assumes the first time you pop a node is its shortest time. A later negative edge could make a settled node shorter."
    },
    {
     "q": "What if all edges take the same time?",
     "a": "Plain BFS gives the shortest paths, in O(V + E)."
    },
    {
     "q": "Why skip a node you've already settled when popping?",
     "a": "The heap can hold stale, longer entries for it. The first pop is the shortest, so later ones are ignored."
    }
   ],
   "flashcards": [
    {
     "front": "Network Delay Time: what is the answer once you have all shortest times?",
     "back": "The largest one, because the last node to receive the signal sets the finish time."
    },
    {
     "front": "Network Delay Time: when do you return -1?",
     "back": "When fewer than n nodes were reached."
    },
    {
     "front": "Network Delay Time: Dijkstra time with a heap?",
     "back": "O(E log V)."
    },
    {
     "front": "Cue: 'shortest time or cost along weighted edges'",
     "back": "Dijkstra (non-negative weights)."
    }
   ],
   "related": [
    "course-schedule",
    "rotting-oranges",
    "alien-dictionary"
   ],
   "video": "EaphyqKU4PQ",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "networkDelayTime",
     "params": [
      "times: List[List[int]]",
      "n: int",
      "k: int"
     ],
     "returns": "int",
     "examples": [
      [
       "[[2,1,1],[2,3,1],[3,4,1]]",
       "4",
       "2"
      ],
      [
       "[[1,2,1]]",
       "2",
       "1"
      ],
      [
       "[[1,2,1]]",
       "2",
       "2"
      ]
     ]
    },
    "starter": "class Solution:\n    def networkDelayTime(self, times: List[List[int]], n: int, k: int) -> int:\n        \n",
    "shim": "if 'network_delay_time' not in globals():\n    def network_delay_time(*args, **kwargs):\n        return Solution().networkDelayTime(*args, **kwargs)\n",
    "reference": "_reference_network_delay_time = network_delay_time\nclass Solution:\n    def networkDelayTime(self, *args, **kwargs):\n        return _reference_network_delay_time(*args, **kwargs)\n",
    "solution": "import heapq\n\n\ndef network_delay_time(times: list[list[int]], n: int, k: int) -> int:\n    graph = {i: [] for i in range(1, n + 1)}\n    for u, v, w in times:\n        graph[u].append((v, w))\n    best = {}  # node -> shortest time, filled in as nodes are settled\n    heap = [(0, k)]\n    while heap:\n        t, node = heapq.heappop(heap)\n        if node in best:\n            continue  # a shorter route already settled it\n        best[node] = t\n        for nxt, w in graph[node]:\n            if nxt not in best:\n                heapq.heappush(heap, (t + w, nxt))\n    return max(best.values()) if len(best) == n else -1\n\n\nclass Solution:\n    def networkDelayTime(self, times: List[List[int]], n: int, k: int) -> int:\n        return network_delay_time(times, n, k)\n",
    "js": "/**\n * @param {number[][]} times\n * @param {number} n\n * @param {number} k\n * @return {number}\n */\nvar networkDelayTime = function(times, n, k) {\n    \n};\n",
    "java": "class Solution {\n    public int networkDelayTime(int[][] times, int n, int k) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "alien-dictionary",
   "number": 269,
   "title": "Alien Dictionary",
   "difficulty": "Hard",
   "pattern": "advanced-graphs",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": true,
   "url": "https://leetcode.com/problems/alien-dictionary/",
   "summary": "You get a list of words that are sorted according to an unknown alphabet. Work out an ordering of the letters that is consistent with that sorting, or return an empty string if none exists.",
   "cues": [
    "words sorted in an unknown alphabet",
    "recover the order of letters",
    "return empty if the input is contradictory"
   ],
   "idea": "Compare each pair of neighbouring words. The first position where they differ gives one rule: this letter comes before that one. Those rules are edges of a directed graph, so a topological sort gives a valid alphabet, and a cycle means there isn't one.",
   "approaches": [
    {
     "name": "Try permutations of the letters",
     "idea": "Test every ordering of the letters against the word list.",
     "time": "O(k! * L)",
     "space": "O(k)"
    },
    {
     "name": "Build a graph, then topological sort",
     "idea": "Add an edge for the first differing letter of each adjacent pair. Run Kahn's algorithm over all letters. If not every letter is placed, there is a cycle: return an empty string.",
     "time": "O(L), L = total characters",
     "space": "O(1) for a bounded alphabet, else O(k + edges)"
    }
   ],
   "starter": "def alien_order(words: list[str]) -> str:\n    # Return any order of the letters consistent with the sorted words, or \"\" if impossible.\n    pass\n",
   "solution": "from collections import deque\n\n\ndef alien_order(words: list[str]) -> str:\n    after = {c: set() for w in words for c in w}  # letter -> letters that must come later\n    waiting = {c: 0 for c in after}  # number of letters that must come before\n    for a, b in zip(words, words[1:]):\n        for x, y in zip(a, b):\n            if x != y:\n                if y not in after[x]:\n                    after[x].add(y)\n                    waiting[y] += 1\n                break\n        else:\n            if len(a) > len(b):\n                return \"\"  # a longer word can't come before its own prefix\n    queue = deque(c for c in waiting if waiting[c] == 0)\n    order = []\n    while queue:\n        c = queue.popleft()\n        order.append(c)\n        for nxt in after[c]:\n            waiting[nxt] -= 1\n            if waiting[nxt] == 0:\n                queue.append(nxt)\n    return \"\".join(order) if len(order) == len(after) else \"\"\n",
   "tests": "\ndef _ok(order, words):\n    letters = {c for w in words for c in w}\n    if sorted(order) != sorted(letters):\n        return False\n    rank = {c: i for i, c in enumerate(order)}\n    for a, b in zip(words, words[1:]):\n        for x, y in zip(a, b):\n            if x != y:\n                if rank[x] > rank[y]:\n                    return False\n                break\n        else:\n            if len(a) > len(b):\n                return False\n    return True\n\n\ndef _valid(words):\n    got = alien_order(words)\n    expect(isinstance(got, str) and got != \"\" and _ok(got, words), True, f\"alien_order({words}) returned {got!r}, which breaks a rule or misses a letter\")\n\n\nCASES = [\n    (\"Several rules chain together\", lambda: _valid([\"wrt\", \"wrf\", \"er\", \"ett\", \"rftt\"])),\n    (\"Two words, one rule\", lambda: _valid([\"za\", \"zb\", \"ca\", \"cb\"])),\n    (\"Two words\", lambda: expect(alien_order([\"z\", \"x\"]), \"zx\", \"alien_order(['z', 'x'])\")),\n    (\"Contradiction gives empty string\", lambda: expect(alien_order([\"z\", \"x\", \"z\"]), \"\", \"z < x < z\")),\n    (\"Longer word before its prefix is invalid\", lambda: expect(alien_order([\"abc\", \"ab\"]), \"\", \"abc before ab\")),\n    (\"Single word, letters in any order\", lambda: _valid([\"abc\"])),\n    (\"Prefix first is fine\", lambda: _valid([\"ab\", \"abc\"])),\n    (\"Empty list\", lambda: expect(alien_order([]), \"\", \"alien_order([])\")),\n    (\"Letters never compared still appear\", lambda: _valid([\"ab\", \"ac\", \"dd\"])),\n    (\"26 letters in a chain\", lambda: _valid([chr(97 + i) for i in range(25, -1, -1)])),\n]\n",
   "traps": [
    "Missing the invalid prefix case: if a longer word comes before its own prefix (\"abc\" then \"ab\"), no alphabet works. Return an empty string.",
    "Only adding letters that appear in rules. Every letter in any word must be in the output, even if no rule involves it.",
    "Adding the same edge twice and counting its in-degree twice, or comparing non-adjacent words. Only neighbouring words give rules, and each rule should count once."
   ],
   "followups": [
    {
     "q": "What if more than one order is valid?",
     "a": "Any valid one is accepted. Kahn's algorithm picks one based on queue order; to be deterministic, use a heap or sort ties."
    },
    {
     "q": "How do you detect that the input is contradictory?",
     "a": "A cycle in the graph. Kahn's algorithm then places fewer letters than exist."
    },
    {
     "q": "What is the time complexity?",
     "a": "O(L) to read the words and build edges, where L is the total number of characters, plus O(k + edges) for the sort. The edges are bounded by the number of word pairs."
    }
   ],
   "flashcards": [
    {
     "front": "Alien Dictionary: which pairs of words give you rules?",
     "back": "Only neighbouring words, using the first position where they differ."
    },
    {
     "front": "Alien Dictionary: what makes the input invalid?",
     "back": "A cycle in the letter graph, or a longer word coming before its own prefix."
    },
    {
     "front": "Alien Dictionary: why start with every letter in the graph?",
     "back": "Letters with no rules still belong in the answer."
    },
    {
     "front": "Cue: 'recover an order from sorted data'",
     "back": "Build a directed graph of 'before' rules and topologically sort it."
    }
   ],
   "related": [
    "course-schedule",
    "network-delay-time",
    "graph-valid-tree"
   ],
   "video": "6kTZYvNNyps",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "alienOrder",
     "params": [
      "words: List[str]"
     ],
     "returns": "str",
     "examples": [
      [
       "[\"wrt\",\"wrf\",\"er\",\"ett\",\"rftt\"]"
      ],
      [
       "[\"z\",\"x\"]"
      ],
      [
       "[\"z\",\"x\",\"z\"]"
      ]
     ],
     "accept": "def accept(args, got, want):\n    # Any order that fits the words is right; an impossible list must give \"\".\n    words = args[0]\n    if want == '' or not isinstance(got, str):\n        return got == want\n    if sorted(got) != sorted(set(''.join(words))):\n        return False\n    rank = {c: i for i, c in enumerate(got)}\n    for a, b in zip(words, words[1:]):\n        for x, y in zip(a, b):\n            if x != y:\n                if rank[x] > rank[y]:\n                    return False\n                break\n    return True\n"
    },
    "starter": "class Solution:\n    def alienOrder(self, words: List[str]) -> str:\n        \n",
    "shim": "if 'alien_order' not in globals():\n    def alien_order(*args, **kwargs):\n        return Solution().alienOrder(*args, **kwargs)\n",
    "reference": "_reference_alien_order = alien_order\nclass Solution:\n    def alienOrder(self, *args, **kwargs):\n        return _reference_alien_order(*args, **kwargs)\n",
    "solution": "from collections import deque\n\n\ndef alien_order(words: list[str]) -> str:\n    after = {c: set() for w in words for c in w}  # letter -> letters that must come later\n    waiting = {c: 0 for c in after}  # number of letters that must come before\n    for a, b in zip(words, words[1:]):\n        for x, y in zip(a, b):\n            if x != y:\n                if y not in after[x]:\n                    after[x].add(y)\n                    waiting[y] += 1\n                break\n        else:\n            if len(a) > len(b):\n                return \"\"  # a longer word can't come before its own prefix\n    queue = deque(c for c in waiting if waiting[c] == 0)\n    order = []\n    while queue:\n        c = queue.popleft()\n        order.append(c)\n        for nxt in after[c]:\n            waiting[nxt] -= 1\n            if waiting[nxt] == 0:\n                queue.append(nxt)\n    return \"\".join(order) if len(order) == len(after) else \"\"\n\n\nclass Solution:\n    def alienOrder(self, words: List[str]) -> str:\n        return alien_order(words)\n"
   }
  },
  {
   "slug": "climbing-stairs",
   "number": 70,
   "title": "Climbing Stairs",
   "difficulty": "Easy",
   "pattern": "dp-1d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/climbing-stairs/",
   "summary": "You climb a staircase taking 1 or 2 steps at a time. Count the different orders of steps that reach the top.",
   "cues": [
    "count the number of ways",
    "each move is a small fixed choice (1 or 2 steps)",
    "the answer for n depends on smaller n"
   ],
   "idea": "Let ways[i] be the number of ways to stand on step i. You reach step i from step i-1 or step i-2, so ways[i] = ways[i-1] + ways[i-2]. That is the Fibonacci rule, and you only need the last two values.",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "ways(n) = ways(n-1) + ways(n-2), with ways(0) = ways(1) = 1. The same sub-problems get solved again and again.",
     "time": "O(2^n)",
     "space": "O(n)"
    },
    {
     "name": "Table, bottom-up",
     "idea": "Fill ways[0..n] from the left, each entry from the two before it.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Two variables",
     "idea": "Only the last two entries are ever read, so keep just those.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def climb_stairs(n: int) -> int:\n    # Return the number of ways to climb n steps using 1 or 2 at a time.\n    pass\n",
   "solution": "def climb_stairs(n: int) -> int:\n    prev, cur = 1, 1  # ways to reach step 0 and step 1\n    for _ in range(n - 1):\n        prev, cur = cur, prev + cur\n    return cur\n",
   "tests": "\nCASES = [\n    (\"Two steps\", lambda: expect(climb_stairs(2), 2, \"climb_stairs(2)\")),\n    (\"Three steps\", lambda: expect(climb_stairs(3), 3, \"climb_stairs(3)\")),\n    (\"One step\", lambda: expect(climb_stairs(1), 1, \"climb_stairs(1)\")),\n    (\"Zero steps is one way: do nothing\", lambda: expect(climb_stairs(0), 1, \"climb_stairs(0)\")),\n    (\"Ten steps\", lambda: expect(climb_stairs(10), 89, \"climb_stairs(10)\")),\n    (\"Large n\", lambda: expect(climb_stairs(90), 4660046610375530309, \"climb_stairs(90)\")),\n]\n",
   "traps": [
    "Getting the base cases wrong: one step has 1 way, two steps have 2. Starting both at 1 for steps 0 and 1 keeps it clean.",
    "Plain recursion with no memo looks right and passes small tests, then times out around n = 40.",
    "Off-by-one in the loop count when you keep only two variables."
   ],
   "followups": [
    {
     "q": "What if you could also take 3 steps?",
     "a": "ways[i] = ways[i-1] + ways[i-2] + ways[i-3]. Keep three variables, or a table with a loop over the allowed step sizes."
    },
    {
     "q": "What if some steps are broken and can't be stepped on?",
     "a": "Set ways[i] = 0 for broken steps and keep the same rule for the others."
    },
    {
     "q": "Can you do better than O(n)?",
     "a": "Yes: raise a 2x2 Fibonacci matrix to the n-th power with repeated squaring for O(log n)."
    }
   ],
   "flashcards": [
    {
     "front": "Climbing stairs: what is ways[i]?",
     "back": "The number of ways to reach step i."
    },
    {
     "front": "Climbing stairs: the step that builds it",
     "back": "ways[i] = ways[i-1] + ways[i-2]."
    },
    {
     "front": "Climbing stairs: base cases",
     "back": "ways[0] = 1 and ways[1] = 1."
    },
    {
     "front": "Cue: count ways to reach n using small fixed moves",
     "back": "1D DP over positions; keep only as many previous values as the moves look back."
    }
   ],
   "related": [
    "house-robber",
    "coin-change",
    "decode-ways"
   ],
   "video": "Y0lT9Fck7qI",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "climbStairs",
     "params": [
      "n: int"
     ],
     "returns": "int",
     "examples": [
      [
       "2"
      ],
      [
       "3"
      ]
     ]
    },
    "starter": "class Solution:\n    def climbStairs(self, n: int) -> int:\n        \n",
    "shim": "if 'climb_stairs' not in globals():\n    def climb_stairs(*args, **kwargs):\n        return Solution().climbStairs(*args, **kwargs)\n",
    "reference": "_reference_climb_stairs = climb_stairs\nclass Solution:\n    def climbStairs(self, *args, **kwargs):\n        return _reference_climb_stairs(*args, **kwargs)\n",
    "solution": "def climb_stairs(n: int) -> int:\n    prev, cur = 1, 1  # ways to reach step 0 and step 1\n    for _ in range(n - 1):\n        prev, cur = cur, prev + cur\n    return cur\n\n\nclass Solution:\n    def climbStairs(self, n: int) -> int:\n        return climb_stairs(n)\n",
    "js": "/**\n * @param {number} n\n * @return {number}\n */\nvar climbStairs = function(n) {\n    \n};\n",
    "java": "class Solution {\n    public int climbStairs(int n) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "house-robber",
   "number": 198,
   "title": "House Robber",
   "difficulty": "Medium",
   "pattern": "dp-1d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/house-robber/",
   "summary": "Houses in a row each hold some money, and you can't rob two neighbouring houses. Find the most money you can take.",
   "cues": [
    "maximum total with a rule about neighbours",
    "choose or skip each item in a line",
    "no two adjacent"
   ],
   "idea": "Let best[i] be the most money from the first i houses. For house i you either skip it (best[i-1]) or rob it and use best[i-2] for the rest, so best[i] = max(best[i-1], best[i-2] + money[i-1]). Only the last two values matter.",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "For each house, try robbing it (jump two ahead) and skipping it (move one ahead), and take the larger result.",
     "time": "O(2^n)",
     "space": "O(n)"
    },
    {
     "name": "Table, bottom-up",
     "idea": "Fill best[0..n] left to right with the max-of-two rule.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Two variables",
     "idea": "Keep best for the last two prefixes and roll them forward.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def rob(nums: list[int]) -> int:\n    # Return the most money you can take without robbing two neighbours.\n    pass\n",
   "solution": "def rob(nums: list[int]) -> int:\n    skip, take = 0, 0  # best total up to the house before, and up to this house\n    for money in nums:\n        skip, take = take, max(take, skip + money)\n    return take\n",
   "tests": "\nCASES = [\n    (\"Rob the ends\", lambda: expect(rob([2, 9, 3, 8]), 17, \"rob([2, 9, 3, 8])\")),\n    (\"Skip two in a row\", lambda: expect(rob([5, 1, 1, 5]), 10, \"rob([5, 1, 1, 5])\")),\n    (\"Empty street\", lambda: expect(rob([]), 0, \"rob([])\")),\n    (\"One house\", lambda: expect(rob([7]), 7, \"rob([7])\")),\n    (\"Two houses, take the larger\", lambda: expect(rob([4, 6]), 6, \"rob([4, 6])\")),\n    (\"All zeros\", lambda: expect(rob([0, 0, 0]), 0, \"rob([0, 0, 0])\")),\n    (\"Large input\", lambda: expect(rob([3, 1] * 50_000), 150_000, \"rob([3, 1] * 50000)\")),\n]\n",
   "traps": [
    "Greedy: taking the biggest house first, or every other house, fails (for [5, 1, 1, 5] the best is the two 5s).",
    "Forgetting the empty and one-house inputs.",
    "Reading best[i-2] when i is 1 or 0; starting both rolling values at 0 avoids special cases."
   ],
   "followups": [
    {
     "q": "What if the houses form a circle?",
     "a": "Run the same routine twice, once without the first house and once without the last, and take the larger."
    },
    {
     "q": "How do you also return which houses to rob?",
     "a": "Keep the full table and walk back from the end: if best[i] != best[i-1], house i was robbed, so jump to i-2."
    },
    {
     "q": "What if the houses are the nodes of a tree?",
     "a": "Return a pair per node (best with the node robbed, best without) from a post-order walk."
    }
   ],
   "flashcards": [
    {
     "front": "House robber: what is best[i]?",
     "back": "The most money from the first i houses."
    },
    {
     "front": "House robber: the step that builds it",
     "back": "best[i] = max(best[i-1], best[i-2] + money[i-1])."
    },
    {
     "front": "House robber: why only two variables?",
     "back": "Each entry reads only the previous two entries."
    },
    {
     "front": "Cue: pick items in a line, no two neighbours",
     "back": "1D DP with take-or-skip at each item."
    }
   ],
   "related": [
    "house-robber-ii",
    "climbing-stairs",
    "maximum-subarray"
   ],
   "video": "73r3KWiEvyk",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "rob",
     "params": [
      "nums: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[1,2,3,1]"
      ],
      [
       "[2,7,9,3,1]"
      ]
     ]
    },
    "starter": "class Solution:\n    def rob(self, nums: List[int]) -> int:\n        \n",
    "shim": "if 'rob' not in globals():\n    def rob(*args, **kwargs):\n        return Solution().rob(*args, **kwargs)\n",
    "reference": "_reference_rob = rob\nclass Solution:\n    def rob(self, *args, **kwargs):\n        return _reference_rob(*args, **kwargs)\n",
    "solution": "def rob(nums: list[int]) -> int:\n    skip, take = 0, 0  # best total up to the house before, and up to this house\n    for money in nums:\n        skip, take = take, max(take, skip + money)\n    return take\n\n\nclass Solution:\n    def rob(self, nums: List[int]) -> int:\n        return rob(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar rob = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public int rob(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "house-robber-ii",
   "number": 213,
   "title": "House Robber II",
   "difficulty": "Medium",
   "pattern": "dp-1d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/house-robber-ii/",
   "summary": "Same as robbing a street, but the houses form a circle, so the first and last houses are neighbours. Find the most money you can take.",
   "cues": [
    "no two adjacent, but the line wraps around",
    "first and last are neighbours",
    "a known problem with one extra constraint"
   ],
   "idea": "In a circle you can't rob both the first and last house. So the answer is the larger of two straight-line problems: houses 0 to n-2, and houses 1 to n-1. Each uses the usual rule best[i] = max(best[i-1], best[i-2] + money[i]).",
   "approaches": [
    {
     "name": "Try every choice",
     "idea": "Recurse over houses with a flag for whether the first one was robbed.",
     "time": "O(2^n)",
     "space": "O(n)"
    },
    {
     "name": "Two straight-line passes",
     "idea": "Solve the line without the last house and the line without the first house, take the max.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def rob_circle(nums: list[int]) -> int:\n    # Return the most money you can take when the first and last houses are neighbours.\n    pass\n",
   "solution": "def rob_circle(nums: list[int]) -> int:\n    if len(nums) == 1:\n        return nums[0]\n\n    def line(houses):\n        skip, take = 0, 0\n        for money in houses:\n            skip, take = take, max(take, skip + money)\n        return take\n\n    return max(line(nums[:-1]), line(nums[1:]))\n",
   "tests": "\nCASES = [\n    (\"First and last can't both be taken\", lambda: expect(rob_circle([2, 3, 2]), 3, \"rob_circle([2, 3, 2])\")),\n    (\"Skip the first\", lambda: expect(rob_circle([1, 2, 3, 1]), 4, \"rob_circle([1, 2, 3, 1])\")),\n    (\"One house\", lambda: expect(rob_circle([6]), 6, \"rob_circle([6])\")),\n    (\"Two houses\", lambda: expect(rob_circle([4, 9]), 9, \"rob_circle([4, 9])\")),\n    (\"Empty\", lambda: expect(rob_circle([]), 0, \"rob_circle([])\")),\n    (\"Big ends\", lambda: expect(rob_circle([10, 1, 1, 10]), 11, \"rob_circle([10, 1, 1, 10])\")),\n    (\"Large input\", lambda: expect(rob_circle([5, 1] * 50_000), 250_000, \"rob_circle([5, 1] * 50000)\")),\n]\n",
   "traps": [
    "A single house: both slices are empty, so you must return that house's value directly.",
    "Dropping only one end. You need both cases, without the first and without the last.",
    "Reusing a global table between the two passes instead of starting fresh."
   ],
   "followups": [
    {
     "q": "Why is it enough to run only two cases?",
     "a": "Any valid choice leaves out the first house, the last house, or both. Both slices cover all of those."
    },
    {
     "q": "What if the circle also has a rule that you can rob at most k houses?",
     "a": "Add a count to the state: best[i][j] for the first i houses using j robberies, still run it twice."
    },
    {
     "q": "Does this idea apply to other circular problems?",
     "a": "Often yes: break the circle by fixing one decision at the seam, solve the line, and combine."
    }
   ],
   "flashcards": [
    {
     "front": "House robber II: how do you handle the circle?",
     "back": "Max of two line problems: without the last house, and without the first."
    },
    {
     "front": "House robber II: special input to guard",
     "back": "One house; return its value, since both slices would be empty."
    },
    {
     "front": "Cue: a circular array with a no-neighbour rule",
     "back": "Cut the circle at the seam and solve the straight line twice."
    }
   ],
   "related": [
    "house-robber",
    "climbing-stairs",
    "maximum-subarray"
   ],
   "video": "rWAJCfYYOvM",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "rob",
     "params": [
      "nums: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[2,3,2]"
      ],
      [
       "[1,2,3,1]"
      ],
      [
       "[1,2,3]"
      ]
     ]
    },
    "starter": "class Solution:\n    def rob(self, nums: List[int]) -> int:\n        \n",
    "shim": "if 'rob_circle' not in globals():\n    def rob_circle(*args, **kwargs):\n        return Solution().rob(*args, **kwargs)\n",
    "reference": "_reference_rob_circle = rob_circle\nclass Solution:\n    def rob(self, *args, **kwargs):\n        return _reference_rob_circle(*args, **kwargs)\n",
    "solution": "def rob_circle(nums: list[int]) -> int:\n    if len(nums) == 1:\n        return nums[0]\n\n    def line(houses):\n        skip, take = 0, 0\n        for money in houses:\n            skip, take = take, max(take, skip + money)\n        return take\n\n    return max(line(nums[:-1]), line(nums[1:]))\n\n\nclass Solution:\n    def rob(self, nums: List[int]) -> int:\n        return rob_circle(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar rob = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public int rob(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "longest-palindromic-substring",
   "number": 5,
   "title": "Longest Palindromic Substring",
   "difficulty": "Medium",
   "pattern": "dp-1d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/longest-palindromic-substring/",
   "summary": "Given a string, return the longest stretch of consecutive characters that reads the same forwards and backwards.",
   "cues": [
    "longest substring that is a palindrome",
    "a palindrome is symmetric around a centre",
    "contiguous, not a subsequence"
   ],
   "idea": "Every palindrome has a centre: one character (odd length) or the gap between two (even length). For each of the 2n-1 centres, grow outward while the two ends match and remember the longest. Define pal[i][j] = (s[i] == s[j] and pal[i+1][j-1]) if you want the table version.",
   "approaches": [
    {
     "name": "Check every substring",
     "idea": "For each pair (i, j), test whether s[i..j] is a palindrome.",
     "time": "O(n^3)",
     "space": "O(1)"
    },
    {
     "name": "Table of pal[i][j]",
     "idea": "pal[i][j] is true when the ends match and the inside is a palindrome. Fill by increasing length.",
     "time": "O(n^2)",
     "space": "O(n^2)"
    },
    {
     "name": "Expand around each centre",
     "idea": "Try 2n-1 centres and grow outward while the ends match. No table needed.",
     "time": "O(n^2)",
     "space": "O(1)"
    }
   ],
   "starter": "def longest_palindrome(s: str) -> str:\n    # Return the longest palindromic substring of s.\n    pass\n",
   "solution": "def longest_palindrome(s: str) -> str:\n    best_lo, best_hi = 0, 0  # inclusive bounds of the best so far\n\n    def grow(lo, hi):\n        while lo >= 0 and hi < len(s) and s[lo] == s[hi]:\n            lo -= 1\n            hi += 1\n        return lo + 1, hi - 1\n\n    for centre in range(len(s)):\n        for lo, hi in (grow(centre, centre), grow(centre, centre + 1)):\n            if hi - lo > best_hi - best_lo:\n                best_lo, best_hi = lo, hi\n    return s[best_lo:best_hi + 1]\n",
   "tests": "\ndef _ok(s, length):\n    got = longest_palindrome(s)\n    assert isinstance(got, str), f\"returned {got!r}, expected a string\"\n    assert len(got) == length, f\"longest_palindrome({s[:20]!r}) returned length {len(got)}, expected {length}\"\n    assert got in s, f\"{got!r} is not a substring\"\n    assert got == got[::-1], f\"{got!r} is not a palindrome\"\n\n\nCASES = [\n    (\"Odd length, tie allowed\", lambda: _ok(\"babad\", 3)),\n    (\"Even length\", lambda: _ok(\"cbbd\", 2)),\n    (\"Single character\", lambda: _ok(\"x\", 1)),\n    (\"Whole string\", lambda: _ok(\"racecar\", 7)),\n    (\"No repeats, any one letter\", lambda: _ok(\"abcde\", 1)),\n    (\"Empty string\", lambda: expect(longest_palindrome(\"\"), \"\", \"longest_palindrome('')\")),\n    (\"Large input\", lambda: _ok(\"ab\" * 400 + \"c\" + \"ba\" * 400, 1601)),\n]\n",
   "traps": [
    "Only expanding around single-character centres misses even-length palindromes like 'abba'.",
    "Confusing a substring with a subsequence: the characters must be next to each other.",
    "Off-by-one when the expansion stops: the last matching pair is one step inside the loop's final lo and hi."
   ],
   "followups": [
    {
     "q": "Can you beat O(n^2)?",
     "a": "Yes: Manacher's algorithm finds all palindrome radii in O(n) by reusing mirror information from the current rightmost palindrome."
    },
    {
     "q": "How would you count them instead of finding the longest?",
     "a": "Count every successful expansion step from each centre; that is the next problem, palindromic substrings."
    },
    {
     "q": "What if you want the longest palindromic subsequence?",
     "a": "That is a 2D DP on (i, j): equal ends give 2 + inside, otherwise the max of dropping either end."
    }
   ],
   "flashcards": [
    {
     "front": "Longest palindromic substring: how many centres?",
     "back": "2n - 1: n characters plus n - 1 gaps."
    },
    {
     "front": "Longest palindromic substring: expand step",
     "back": "While s[lo] == s[hi], move lo left and hi right."
    },
    {
     "front": "Longest palindromic substring: time and space of expand-around-centre",
     "back": "O(n^2) time, O(1) space."
    },
    {
     "front": "Cue: 'palindrome' plus 'substring'",
     "back": "Think centres and expanding outward, or pal[i][j] from the inside out."
    }
   ],
   "related": [
    "palindromic-substrings",
    "valid-palindrome",
    "longest-common-subsequence"
   ],
   "video": "XYQecbcd6_c",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "longestPalindrome",
     "params": [
      "s: str"
     ],
     "returns": "str",
     "examples": [
      [
       "\"babad\""
      ],
      [
       "\"cbbd\""
      ]
     ],
     "argnames": [
      "s"
     ],
     "accept": "def accept(args, got, want):\n    # Any longest palindrome is right: for babad, both bab and aba.\n    s = args[0]\n    return isinstance(got, str) and len(got) == len(want) and got == got[::-1] and got in s\n"
    },
    "starter": "class Solution:\n    def longestPalindrome(self, s: str) -> str:\n        \n",
    "shim": "if 'longest_palindrome' not in globals():\n    def longest_palindrome(*args, **kwargs):\n        return Solution().longestPalindrome(*args, **kwargs)\n",
    "reference": "_reference_longest_palindrome = longest_palindrome\nclass Solution:\n    def longestPalindrome(self, *args, **kwargs):\n        return _reference_longest_palindrome(*args, **kwargs)\n",
    "solution": "def longest_palindrome(s: str) -> str:\n    best_lo, best_hi = 0, 0  # inclusive bounds of the best so far\n\n    def grow(lo, hi):\n        while lo >= 0 and hi < len(s) and s[lo] == s[hi]:\n            lo -= 1\n            hi += 1\n        return lo + 1, hi - 1\n\n    for centre in range(len(s)):\n        for lo, hi in (grow(centre, centre), grow(centre, centre + 1)):\n            if hi - lo > best_hi - best_lo:\n                best_lo, best_hi = lo, hi\n    return s[best_lo:best_hi + 1]\n\n\nclass Solution:\n    def longestPalindrome(self, s: str) -> str:\n        return longest_palindrome(s)\n"
   }
  },
  {
   "slug": "palindromic-substrings",
   "number": 647,
   "title": "Palindromic Substrings",
   "difficulty": "Medium",
   "pattern": "dp-1d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/palindromic-substrings/",
   "summary": "Count how many substrings of a string are palindromes. Substrings at different positions count separately, even if they look the same.",
   "cues": [
    "count all palindromic substrings",
    "positions matter, not distinct values",
    "palindromes grow from a centre"
   ],
   "idea": "Each palindrome has one centre, either a character or a gap between two. From each of the 2n-1 centres, expand outward while the ends match, and add one to the count for every step that still matches.",
   "approaches": [
    {
     "name": "Check every substring",
     "idea": "Test each of the O(n^2) substrings by reversing it.",
     "time": "O(n^3)",
     "space": "O(1)"
    },
    {
     "name": "Table pal[i][j]",
     "idea": "pal[i][j] is true when s[i] == s[j] and the inside is a palindrome; count the trues.",
     "time": "O(n^2)",
     "space": "O(n^2)"
    },
    {
     "name": "Expand around each centre",
     "idea": "For each centre, grow outward and count each match. No table.",
     "time": "O(n^2)",
     "space": "O(1)"
    }
   ],
   "starter": "def count_substrings(s: str) -> int:\n    # Return how many palindromic substrings s has, counting by position.\n    pass\n",
   "solution": "def count_substrings(s: str) -> int:\n    count = 0\n    for centre in range(len(s)):\n        for lo, hi in ((centre, centre), (centre, centre + 1)):  # odd, then even\n            while lo >= 0 and hi < len(s) and s[lo] == s[hi]:\n                count += 1\n                lo -= 1\n                hi += 1\n    return count\n",
   "tests": "\nCASES = [\n    (\"All different\", lambda: expect(count_substrings(\"abc\"), 3, \"count_substrings('abc')\")),\n    (\"All the same\", lambda: expect(count_substrings(\"aaa\"), 6, \"count_substrings('aaa')\")),\n    (\"Even palindrome\", lambda: expect(count_substrings(\"abba\"), 6, \"count_substrings('abba')\")),\n    (\"Single character\", lambda: expect(count_substrings(\"z\"), 1, \"count_substrings('z')\")),\n    (\"Empty string\", lambda: expect(count_substrings(\"\"), 0, \"count_substrings('')\")),\n    (\"Mixed\", lambda: expect(count_substrings(\"racecar\"), 10, \"count_substrings('racecar')\")),\n    (\"Large input\", lambda: expect(count_substrings(\"a\" * 1500), 1500 * 1501 // 2, \"count_substrings('a' * 1500)\")),\n]\n",
   "traps": [
    "Counting distinct palindromes. Two equal substrings at different positions both count.",
    "Forgetting the even-length centres, which misses cases like 'aa' and 'abba'.",
    "Counting only the longest palindrome per centre instead of every step of the expansion."
   ],
   "followups": [
    {
     "q": "Can it be done in O(n)?",
     "a": "Yes, with Manacher's algorithm: the palindrome radii it computes sum to the count."
    },
    {
     "q": "What if you want only distinct palindromes?",
     "a": "Collect them in a set (or use a palindromic tree) instead of a counter."
    },
    {
     "q": "What is the answer for a string of n equal letters?",
     "a": "Every substring is a palindrome, so n(n+1)/2."
    }
   ],
   "flashcards": [
    {
     "front": "Palindromic substrings: when do you add to the count?",
     "back": "Each time an expansion step still has matching ends."
    },
    {
     "front": "Palindromic substrings: odd and even centres",
     "back": "Start (i, i) for odd and (i, i+1) for even."
    },
    {
     "front": "Palindromic substrings: DP definition",
     "back": "pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i+1][j-1])."
    }
   ],
   "related": [
    "longest-palindromic-substring",
    "valid-palindrome",
    "decode-ways"
   ],
   "video": "4RACzI5-du8",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "countSubstrings",
     "params": [
      "s: str"
     ],
     "returns": "int",
     "examples": [
      [
       "\"abc\""
      ],
      [
       "\"aaa\""
      ]
     ]
    },
    "starter": "class Solution:\n    def countSubstrings(self, s: str) -> int:\n        \n",
    "shim": "if 'count_substrings' not in globals():\n    def count_substrings(*args, **kwargs):\n        return Solution().countSubstrings(*args, **kwargs)\n",
    "reference": "_reference_count_substrings = count_substrings\nclass Solution:\n    def countSubstrings(self, *args, **kwargs):\n        return _reference_count_substrings(*args, **kwargs)\n",
    "solution": "def count_substrings(s: str) -> int:\n    count = 0\n    for centre in range(len(s)):\n        for lo, hi in ((centre, centre), (centre, centre + 1)):  # odd, then even\n            while lo >= 0 and hi < len(s) and s[lo] == s[hi]:\n                count += 1\n                lo -= 1\n                hi += 1\n    return count\n\n\nclass Solution:\n    def countSubstrings(self, s: str) -> int:\n        return count_substrings(s)\n",
    "js": "/**\n * @param {string} s\n * @return {number}\n */\nvar countSubstrings = function(s) {\n    \n};\n",
    "java": "class Solution {\n    public int countSubstrings(String s) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "decode-ways",
   "number": 91,
   "title": "Decode Ways",
   "difficulty": "Medium",
   "pattern": "dp-1d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/decode-ways/",
   "summary": "A string of digits stands for a message where 1 to 26 map to the letters A to Z. Count how many different ways the digits can be split into valid letters.",
   "cues": [
    "count the ways to split a string",
    "each piece is one or two characters",
    "a leading zero is not allowed"
   ],
   "idea": "Let ways[i] be the number of ways to decode the first i digits. The last digit can be a letter by itself (if it isn't '0'), adding ways[i-1], and the last two digits can be a letter together (if they form 10 to 26), adding ways[i-2].",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "At each position try a one-digit piece and a two-digit piece, and add up the counts.",
     "time": "O(2^n)",
     "space": "O(n)"
    },
    {
     "name": "Table, bottom-up",
     "idea": "ways[0] = 1 (empty prefix). For each i, add ways[i-1] if the last digit is not '0', and ways[i-2] if the last two digits are 10 to 26.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "Two variables",
     "idea": "Each entry reads only the previous two, so keep two numbers.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def num_decodings(s: str) -> int:\n    # Return how many ways the digit string s can be decoded.\n    pass\n",
   "solution": "def num_decodings(s: str) -> int:\n    prev, cur = 0, 1  # ways for the prefix two back, and one back (starts at the empty prefix)\n    for i, ch in enumerate(s):\n        nxt = cur if ch != \"0\" else 0\n        if i > 0 and 10 <= int(s[i - 1:i + 1]) <= 26:\n            nxt += prev\n        prev, cur = cur, nxt\n    return cur\n",
   "tests": "\nCASES = [\n    (\"Two ways\", lambda: expect(num_decodings(\"12\"), 2, \"num_decodings('12')\")),\n    (\"Three ways\", lambda: expect(num_decodings(\"226\"), 3, \"num_decodings('226')\")),\n    (\"Leading zero\", lambda: expect(num_decodings(\"06\"), 0, \"num_decodings('06')\")),\n    (\"Single zero\", lambda: expect(num_decodings(\"0\"), 0, \"num_decodings('0')\")),\n    (\"Zero is the tail of 10 or 20\", lambda: expect(num_decodings(\"2010\"), 1, \"num_decodings('2010')\")),\n    (\"Too big for a pair\", lambda: expect(num_decodings(\"27\"), 1, \"num_decodings('27')\")),\n    (\"Double zero\", lambda: expect(num_decodings(\"1001\"), 0, \"num_decodings('1001')\")),\n    (\"Large input\", lambda: expect(num_decodings(\"1\" * 90), 4660046610375530309, \"num_decodings('1' * 90)\")),\n]\n",
   "traps": [
    "Treating '0' as a letter. It is only valid as the second digit of 10 or 20.",
    "Allowing pairs like '06' or '27'. The two-digit value must be 10 to 26.",
    "Using plain recursion without a memo; it blows up on long strings of 1s and 2s."
   ],
   "followups": [
    {
     "q": "What if the digit string can be very long?",
     "a": "The count grows like Fibonacci, so return it modulo a number if asked. The O(1)-space loop already handles any length."
    },
    {
     "q": "What if '*' can stand for any digit 1 to 9?",
     "a": "Same states, but each transition multiplies by how many digits the '*' could be (9 alone, 9 or 15 in pairs depending on the neighbour)."
    },
    {
     "q": "How would you list the decodings, not count them?",
     "a": "Backtrack with the same two choices; the output can be exponential, so the count alone is the cheap question."
    }
   ],
   "flashcards": [
    {
     "front": "Decode ways: what is ways[i]?",
     "back": "The number of ways to decode the first i digits."
    },
    {
     "front": "Decode ways: when do you add ways[i-1]?",
     "back": "When the last digit is not '0'."
    },
    {
     "front": "Decode ways: when do you add ways[i-2]?",
     "back": "When the last two digits form a number from 10 to 26."
    },
    {
     "front": "Decode ways: base case",
     "back": "ways[0] = 1, the empty prefix has one way."
    }
   ],
   "related": [
    "climbing-stairs",
    "word-break",
    "house-robber"
   ],
   "video": "6aEyTjOwlJU",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "numDecodings",
     "params": [
      "s: str"
     ],
     "returns": "int",
     "examples": [
      [
       "\"12\""
      ],
      [
       "\"226\""
      ],
      [
       "\"06\""
      ]
     ]
    },
    "starter": "class Solution:\n    def numDecodings(self, s: str) -> int:\n        \n",
    "shim": "if 'num_decodings' not in globals():\n    def num_decodings(*args, **kwargs):\n        return Solution().numDecodings(*args, **kwargs)\n",
    "reference": "_reference_num_decodings = num_decodings\nclass Solution:\n    def numDecodings(self, *args, **kwargs):\n        return _reference_num_decodings(*args, **kwargs)\n",
    "solution": "def num_decodings(s: str) -> int:\n    prev, cur = 0, 1  # ways for the prefix two back, and one back (starts at the empty prefix)\n    for i, ch in enumerate(s):\n        nxt = cur if ch != \"0\" else 0\n        if i > 0 and 10 <= int(s[i - 1:i + 1]) <= 26:\n            nxt += prev\n        prev, cur = cur, nxt\n    return cur\n\n\nclass Solution:\n    def numDecodings(self, s: str) -> int:\n        return num_decodings(s)\n",
    "js": "/**\n * @param {string} s\n * @return {number}\n */\nvar numDecodings = function(s) {\n    \n};\n",
    "java": "class Solution {\n    public int numDecodings(String s) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "coin-change",
   "number": 322,
   "title": "Coin Change",
   "difficulty": "Medium",
   "pattern": "dp-1d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/coin-change/",
   "summary": "Given coin values with unlimited supply, find the fewest coins that add up to an amount. Return -1 if no combination works.",
   "cues": [
    "fewest items that sum to a target",
    "unlimited supply of each value",
    "return -1 if impossible"
   ],
   "idea": "Let fewest[a] be the minimum coins to make amount a. To make a, take one coin c as the last coin, so fewest[a] = 1 + min(fewest[a - c]) over all coins c <= a. Start with fewest[0] = 0 and treat unreachable amounts as infinity.",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "For an amount, try each coin and recurse on what is left. The same remainders repeat many times.",
     "time": "O(coins^amount)",
     "space": "O(amount)"
    },
    {
     "name": "Table, bottom-up",
     "idea": "Fill fewest[0..amount] from small to large, trying every coin at each amount.",
     "time": "O(amount * coins)",
     "space": "O(amount)"
    }
   ],
   "starter": "def coin_change(coins: list[int], amount: int) -> int:\n    # Return the fewest coins that make amount, or -1 if it can't be made.\n    pass\n",
   "solution": "def coin_change(coins: list[int], amount: int) -> int:\n    INF = amount + 1  # more coins than could ever be needed\n    fewest = [0] + [INF] * amount\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a and fewest[a - c] + 1 < fewest[a]:\n                fewest[a] = fewest[a - c] + 1\n    return fewest[amount] if fewest[amount] != INF else -1\n",
   "tests": "\nCASES = [\n    (\"Usual case\", lambda: expect(coin_change([1, 2, 5], 11), 3, \"coin_change([1, 2, 5], 11)\")),\n    (\"Impossible\", lambda: expect(coin_change([2], 3), -1, \"coin_change([2], 3)\")),\n    (\"Zero amount\", lambda: expect(coin_change([1], 0), 0, \"coin_change([1], 0)\")),\n    (\"Greedy fails\", lambda: expect(coin_change([1, 3, 4], 6), 2, \"coin_change([1, 3, 4], 6)\")),\n    (\"Single coin fits exactly\", lambda: expect(coin_change([7], 21), 3, \"coin_change([7], 21)\")),\n    (\"No coins\", lambda: expect(coin_change([], 5), -1, \"coin_change([], 5)\")),\n    (\"Odd coin values\", lambda: expect(coin_change([186, 419, 83, 408], 6249), 20, \"coin_change([186, 419, 83, 408], 6249)\")),\n    (\"Large amount\", lambda: expect(coin_change([1, 5, 10, 25, 50, 100], 100_000), 1000, \"coin_change(US coins, 100000)\")),\n]\n",
   "traps": [
    "Greedy (always take the biggest coin) is wrong: with coins [1, 3, 4] and amount 6 it gives 4+1+1 (three coins) instead of 3+3.",
    "Initialising the table with 0 or -1 instead of a large value, so impossible amounts look reachable or break the min.",
    "Forgetting to return -1 when the amount stays unreachable."
   ],
   "followups": [
    {
     "q": "How would you count the number of combinations instead?",
     "a": "Loop coins on the outside and amounts on the inside, adding ways[a - c] into ways[a], so each combination is counted once regardless of order."
    },
    {
     "q": "What if each coin can be used only once?",
     "a": "Go through amounts from high to low for each coin, like a 0/1 knapsack, so a coin isn't reused."
    },
    {
     "q": "Can you also return which coins?",
     "a": "Store the last coin chosen for each amount, then walk back from the target subtracting it."
    }
   ],
   "flashcards": [
    {
     "front": "Coin change: what is fewest[a]?",
     "back": "The minimum number of coins that make amount a."
    },
    {
     "front": "Coin change: the step that builds it",
     "back": "fewest[a] = 1 + min(fewest[a - c]) over coins c <= a."
    },
    {
     "front": "Coin change: base case and 'impossible' value",
     "back": "fewest[0] = 0; use infinity (amount + 1) for unreachable."
    },
    {
     "front": "Coin change: time and space",
     "back": "O(amount * coins) time, O(amount) space."
    }
   ],
   "related": [
    "combination-sum-iv",
    "climbing-stairs",
    "partition-equal-subset-sum"
   ],
   "video": "H9bfqozjoqs",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "coinChange",
     "params": [
      "coins: List[int]",
      "amount: int"
     ],
     "returns": "int",
     "examples": [
      [
       "[1,2,5]",
       "11"
      ],
      [
       "[2]",
       "3"
      ],
      [
       "[1]",
       "0"
      ]
     ]
    },
    "starter": "class Solution:\n    def coinChange(self, coins: List[int], amount: int) -> int:\n        \n",
    "shim": "if 'coin_change' not in globals():\n    def coin_change(*args, **kwargs):\n        return Solution().coinChange(*args, **kwargs)\n",
    "reference": "_reference_coin_change = coin_change\nclass Solution:\n    def coinChange(self, *args, **kwargs):\n        return _reference_coin_change(*args, **kwargs)\n",
    "solution": "def coin_change(coins: list[int], amount: int) -> int:\n    INF = amount + 1  # more coins than could ever be needed\n    fewest = [0] + [INF] * amount\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a and fewest[a - c] + 1 < fewest[a]:\n                fewest[a] = fewest[a - c] + 1\n    return fewest[amount] if fewest[amount] != INF else -1\n\n\nclass Solution:\n    def coinChange(self, coins: List[int], amount: int) -> int:\n        return coin_change(coins, amount)\n",
    "js": "/**\n * @param {number[]} coins\n * @param {number} amount\n * @return {number}\n */\nvar coinChange = function(coins, amount) {\n    \n};\n",
    "java": "class Solution {\n    public int coinChange(int[] coins, int amount) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "maximum-product-subarray",
   "number": 152,
   "title": "Maximum Product Subarray",
   "difficulty": "Medium",
   "pattern": "dp-1d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/maximum-product-subarray/",
   "summary": "Find the largest product you can get from a contiguous run of numbers in a list. The list can contain negatives and zeros.",
   "cues": [
    "contiguous subarray, product not sum",
    "negatives can flip the best into the worst",
    "zeros reset everything"
   ],
   "idea": "Track two values ending at each position: hi[i], the largest product, and lo[i], the smallest (most negative). A negative number swaps their roles, so each step takes the max and min of x, hi*x and lo*x. The answer is the best hi seen.",
   "approaches": [
    {
     "name": "Try every subarray",
     "idea": "For each start, multiply forward and keep the best.",
     "time": "O(n^2)",
     "space": "O(1)"
    },
    {
     "name": "Track max and min ending here",
     "idea": "Carry the largest and smallest product of a subarray ending at the current number, since a negative can turn the smallest into the largest.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def max_product(nums: list[int]) -> int:\n    # Return the largest product of a contiguous, non-empty subarray.\n    pass\n",
   "solution": "def max_product(nums: list[int]) -> int:\n    hi = lo = best = nums[0]\n    for x in nums[1:]:\n        # A negative x swaps which running product is biggest, so test all three.\n        candidates = (x, hi * x, lo * x)\n        hi, lo = max(candidates), min(candidates)\n        best = max(best, hi)\n    return best\n",
   "tests": "\nCASES = [\n    (\"Positive run\", lambda: expect(max_product([2, 3, -2, 4]), 6, \"max_product([2, 3, -2, 4])\")),\n    (\"Zero splits the list\", lambda: expect(max_product([-2, 0, -1]), 0, \"max_product([-2, 0, -1])\")),\n    (\"Two negatives make a positive\", lambda: expect(max_product([-2, 3, -4]), 24, \"max_product([-2, 3, -4])\")),\n    (\"Single negative\", lambda: expect(max_product([-5]), -5, \"max_product([-5])\")),\n    (\"All negative\", lambda: expect(max_product([-3, -1, -2]), 3, \"max_product([-3, -1, -2])\")),\n    (\"Zero then a number\", lambda: expect(max_product([0, 2]), 2, \"max_product([0, 2])\")),\n    (\"Drop one negative from the end\", lambda: expect(max_product([2, -5, -2, -4, 3]), 24, \"max_product([2, -5, -2, -4, 3])\")),\n    (\"Large input\", lambda: expect(max_product([-1] * 100_000), 1, \"max_product([-1] * 100000)\")),\n]\n",
   "traps": [
    "Keeping only the running max. A very negative product can become the best after the next negative number.",
    "Not handling zero: it resets both products, which the (x, hi*x, lo*x) candidates already do.",
    "Assuming it works like maximum subarray sum; products need the minimum too."
   ],
   "followups": [
    {
     "q": "Is there a two-pass alternative?",
     "a": "Yes: the best answer is a prefix product or a suffix product between zeros, so scan left to right and right to left, resetting at zeros."
    },
    {
     "q": "What about the huge products?",
     "a": "Python ints don't overflow, but in other languages you'd use big integers or compare in log space (careful with signs)."
    },
    {
     "q": "What if the subarray may be empty?",
     "a": "Return max(best, 0) or 1 depending on the stated rule for an empty product."
    }
   ],
   "flashcards": [
    {
     "front": "Max product subarray: what two values do you carry?",
     "back": "The largest and smallest product of a subarray ending here."
    },
    {
     "front": "Max product subarray: why the smallest too?",
     "back": "A negative number turns the smallest (most negative) product into the largest."
    },
    {
     "front": "Max product subarray: the update",
     "back": "hi, lo = max and min of (x, hi*x, lo*x); best = max(best, hi)."
    }
   ],
   "related": [
    "maximum-subarray",
    "house-robber",
    "longest-increasing-subsequence"
   ],
   "video": "lXVy6YWFcRM",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "maxProduct",
     "params": [
      "nums: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[2,3,-2,4]"
      ],
      [
       "[-2,0,-1]"
      ]
     ]
    },
    "starter": "class Solution:\n    def maxProduct(self, nums: List[int]) -> int:\n        \n",
    "shim": "if 'max_product' not in globals():\n    def max_product(*args, **kwargs):\n        return Solution().maxProduct(*args, **kwargs)\n",
    "reference": "_reference_max_product = max_product\nclass Solution:\n    def maxProduct(self, *args, **kwargs):\n        return _reference_max_product(*args, **kwargs)\n",
    "solution": "def max_product(nums: list[int]) -> int:\n    hi = lo = best = nums[0]\n    for x in nums[1:]:\n        # A negative x swaps which running product is biggest, so test all three.\n        candidates = (x, hi * x, lo * x)\n        hi, lo = max(candidates), min(candidates)\n        best = max(best, hi)\n    return best\n\n\nclass Solution:\n    def maxProduct(self, nums: List[int]) -> int:\n        return max_product(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar maxProduct = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public int maxProduct(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "word-break",
   "number": 139,
   "title": "Word Break",
   "difficulty": "Medium",
   "pattern": "dp-1d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/word-break/",
   "summary": "Given a string and a list of words, decide whether the string can be cut into pieces that are all in the list. Words can be reused.",
   "cues": [
    "can the string be split into dictionary words",
    "words can be reused",
    "yes or no, not the splits themselves"
   ],
   "idea": "Let ok[i] be true if the first i characters can be split into words. ok[0] is true. ok[i] is true when some j < i has ok[j] true and s[j:i] is a word. The answer is ok[n].",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "Try every word as a prefix and recurse on the rest. Fails slowly on strings like aaaa...b.",
     "time": "O(2^n)",
     "space": "O(n)"
    },
    {
     "name": "Table over prefixes",
     "idea": "ok[i] = any(ok[j] and s[j:i] in words). Limit j to the longest word length.",
     "time": "O(n * L) lookups",
     "space": "O(n + words)"
    }
   ],
   "starter": "def word_break(s: str, words: list[str]) -> bool:\n    # Return True if s can be split into pieces that all appear in words.\n    pass\n",
   "solution": "def word_break(s: str, words: list[str]) -> bool:\n    vocab = set(words)\n    longest = max(map(len, vocab), default=0)\n    ok = [True] + [False] * len(s)  # ok[i]: first i characters can be split\n    for i in range(1, len(s) + 1):\n        for j in range(max(0, i - longest), i):\n            if ok[j] and s[j:i] in vocab:\n                ok[i] = True\n                break\n    return ok[len(s)]\n",
   "tests": "\nCASES = [\n    (\"Two words\", lambda: expect(word_break(\"applepie\", [\"apple\", \"pie\"]), True, \"word_break('applepie', ['apple', 'pie'])\")),\n    (\"Word reused\", lambda: expect(word_break(\"abab\", [\"ab\"]), True, \"word_break('abab', ['ab'])\")),\n    (\"Overlap trap\", lambda: expect(word_break(\"abcd\", [\"a\", \"abc\", \"b\", \"cd\"]), True, \"word_break('abcd', ['a', 'abc', 'b', 'cd'])\")),\n    (\"Impossible\", lambda: expect(word_break(\"catsandog\", [\"cats\", \"dog\", \"sand\", \"and\", \"cat\"]), False, \"word_break('catsandog', ...)\")),\n    (\"Empty string\", lambda: expect(word_break(\"\", [\"a\"]), True, \"word_break('', ['a'])\")),\n    (\"No words\", lambda: expect(word_break(\"a\", []), False, \"word_break('a', [])\")),\n    (\"Long string with a bad tail\", lambda: expect(word_break(\"a\" * 3000 + \"b\", [\"a\", \"aa\", \"aaa\"]), False, \"word_break('a' * 3000 + 'b', ...)\")),\n    (\"Long string that works\", lambda: expect(word_break(\"a\" * 3000, [\"a\", \"aa\", \"aaa\"]), True, \"word_break('a' * 3000, ...)\")),\n]\n",
   "traps": [
    "Greedy matching (take the longest word first) fails: 'abcd' with ['a', 'abc', 'b', 'cd'] needs a+b+cd.",
    "Plain recursion with no memo is exponential on strings like 'aaaaab'.",
    "Looping j over the whole prefix and slicing each time makes it O(n^2) slices; cap j by the longest word."
   ],
   "followups": [
    {
     "q": "How would you return all the valid splits?",
     "a": "Memoise by start index and build sentences from the suffix results. The output itself can be exponential."
    },
    {
     "q": "Can a trie help?",
     "a": "Yes: from each reachable index walk the trie along the string, stopping when no word continues, so you never slice or hash."
    },
    {
     "q": "What if the word list is huge but the string is short?",
     "a": "Put the string's substrings in the lookup rather than scanning every word, or use the trie walk above."
    }
   ],
   "flashcards": [
    {
     "front": "Word break: what is ok[i]?",
     "back": "True if the first i characters can be split into dictionary words."
    },
    {
     "front": "Word break: the step that builds it",
     "back": "ok[i] = true if some j < i has ok[j] and s[j:i] is a word."
    },
    {
     "front": "Word break: base case",
     "back": "ok[0] = True (the empty prefix)."
    },
    {
     "front": "Word break: how to speed up the inner loop",
     "back": "Only try j within the longest word's length of i, and use a set for lookups."
    }
   ],
   "related": [
    "decode-ways",
    "coin-change",
    "longest-increasing-subsequence"
   ],
   "video": "Sx9NNgInc3A",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "wordBreak",
     "params": [
      "s: str",
      "wordDict: List[str]"
     ],
     "returns": "bool",
     "examples": [
      [
       "\"leetcode\"",
       "[\"leet\",\"code\"]"
      ],
      [
       "\"applepenapple\"",
       "[\"apple\",\"pen\"]"
      ],
      [
       "\"catsandog\"",
       "[\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]"
      ]
     ]
    },
    "starter": "class Solution:\n    def wordBreak(self, s: str, wordDict: List[str]) -> bool:\n        \n",
    "shim": "if 'word_break' not in globals():\n    def word_break(*args, **kwargs):\n        return Solution().wordBreak(*args, **kwargs)\n",
    "reference": "_reference_word_break = word_break\nclass Solution:\n    def wordBreak(self, *args, **kwargs):\n        return _reference_word_break(*args, **kwargs)\n",
    "solution": "def word_break(s: str, words: list[str]) -> bool:\n    vocab = set(words)\n    longest = max(map(len, vocab), default=0)\n    ok = [True] + [False] * len(s)  # ok[i]: first i characters can be split\n    for i in range(1, len(s) + 1):\n        for j in range(max(0, i - longest), i):\n            if ok[j] and s[j:i] in vocab:\n                ok[i] = True\n                break\n    return ok[len(s)]\n\n\nclass Solution:\n    def wordBreak(self, s: str, wordDict: List[str]) -> bool:\n        return word_break(s, wordDict)\n",
    "js": "/**\n * @param {string} s\n * @param {string[]} wordDict\n * @return {boolean}\n */\nvar wordBreak = function(s, wordDict) {\n    \n};\n",
    "java": "class Solution {\n    public boolean wordBreak(String s, List<String> wordDict) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "longest-increasing-subsequence",
   "number": 300,
   "title": "Longest Increasing Subsequence",
   "difficulty": "Medium",
   "pattern": "dp-1d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/longest-increasing-subsequence/",
   "summary": "Find the length of the longest subsequence of a list whose values strictly increase. The numbers keep their order but need not be next to each other.",
   "cues": [
    "longest strictly increasing subsequence",
    "subsequence, not contiguous",
    "only the length is asked"
   ],
   "idea": "Simple DP: best[i] is the longest increasing subsequence ending at index i, which is 1 + max(best[j]) over j < i with nums[j] < nums[i]. For O(n log n), keep tails[k], the smallest possible last value of an increasing subsequence of length k+1, and use binary search to place each number.",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "For each element, either take it (if bigger than the last taken) or skip it.",
     "time": "O(2^n)",
     "space": "O(n)"
    },
    {
     "name": "Table of best[i]",
     "idea": "best[i] = 1 + max(best[j]) over earlier smaller values; answer is max(best).",
     "time": "O(n^2)",
     "space": "O(n)"
    },
    {
     "name": "Tails with binary search",
     "idea": "Keep the smallest tail for each length. Each number replaces the first tail that is >= it, or extends the list.",
     "time": "O(n log n)",
     "space": "O(n)"
    }
   ],
   "starter": "def length_of_lis(nums: list[int]) -> int:\n    # Return the length of the longest strictly increasing subsequence.\n    pass\n",
   "solution": "from bisect import bisect_left\n\n\ndef length_of_lis(nums: list[int]) -> int:\n    tails = []  # tails[k]: smallest last value of an increasing subsequence of length k + 1\n    for x in nums:\n        k = bisect_left(tails, x)  # first tail >= x, so equal values don't extend\n        if k == len(tails):\n            tails.append(x)\n        else:\n            tails[k] = x\n    return len(tails)\n",
   "tests": "\nCASES = [\n    (\"Mixed values\", lambda: expect(length_of_lis([4, 1, 5, 2, 6, 3, 7]), 4, \"length_of_lis([4, 1, 5, 2, 6, 3, 7])\")),\n    (\"All equal, strictly increasing needed\", lambda: expect(length_of_lis([5, 5, 5]), 1, \"length_of_lis([5, 5, 5])\")),\n    (\"Empty\", lambda: expect(length_of_lis([]), 0, \"length_of_lis([])\")),\n    (\"One element\", lambda: expect(length_of_lis([9]), 1, \"length_of_lis([9])\")),\n    (\"Descending\", lambda: expect(length_of_lis([5, 4, 3, 2, 1]), 1, \"length_of_lis([5, 4, 3, 2, 1])\")),\n    (\"Duplicates inside\", lambda: expect(length_of_lis([1, 3, 2, 3]), 3, \"length_of_lis([1, 3, 2, 3])\")),\n    (\"Negatives\", lambda: expect(length_of_lis([-5, -1, -3, 0, -2, 4]), 4, \"length_of_lis([-5, -1, -3, 0, -2, 4])\")),\n    (\"Large input\", lambda: expect(length_of_lis(list(range(100_000))), 100_000, \"length_of_lis(range(100000))\")),\n]\n",
   "traps": [
    "Mixing up subsequence and subarray. The values don't have to be next to each other.",
    "In the tails version, treating the tails list as the actual subsequence. Only its length is meaningful.",
    "Using bisect_right instead of bisect_left, which lets equal values extend and gives a non-strict answer."
   ],
   "followups": [
    {
     "q": "How do you get the subsequence itself?",
     "a": "In the O(n^2) table, store a parent index and walk back from the best end. With tails, store the index and a parent pointer for each placement."
    },
    {
     "q": "What if equal values are allowed (non-decreasing)?",
     "a": "Use bisect_right in the tails version, or <= in the table's comparison."
    },
    {
     "q": "How would you count the number of longest increasing subsequences?",
     "a": "Keep a count alongside each best[i] in the O(n^2) DP and add counts from predecessors that tie for the max."
    }
   ],
   "flashcards": [
    {
     "front": "LIS: what is best[i] in the table version?",
     "back": "The length of the longest increasing subsequence ending at index i."
    },
    {
     "front": "LIS: the step that builds it",
     "back": "best[i] = 1 + max(best[j]) over j < i with nums[j] < nums[i]."
    },
    {
     "front": "LIS: what does tails[k] mean?",
     "back": "The smallest possible last value of an increasing subsequence of length k + 1."
    },
    {
     "front": "LIS: how to make it strict with bisect",
     "back": "Use bisect_left so a value equal to a tail replaces it."
    }
   ],
   "related": [
    "longest-common-subsequence",
    "maximum-subarray",
    "house-robber"
   ],
   "video": "cjWnW0hdF1Y",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "lengthOfLIS",
     "params": [
      "nums: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[10,9,2,5,3,7,101,18]"
      ],
      [
       "[0,1,0,3,2,3]"
      ],
      [
       "[7,7,7,7,7,7,7]"
      ]
     ]
    },
    "starter": "class Solution:\n    def lengthOfLIS(self, nums: List[int]) -> int:\n        \n",
    "shim": "if 'length_of_lis' not in globals():\n    def length_of_lis(*args, **kwargs):\n        return Solution().lengthOfLIS(*args, **kwargs)\n",
    "reference": "_reference_length_of_lis = length_of_lis\nclass Solution:\n    def lengthOfLIS(self, *args, **kwargs):\n        return _reference_length_of_lis(*args, **kwargs)\n",
    "solution": "from bisect import bisect_left\n\n\ndef length_of_lis(nums: list[int]) -> int:\n    tails = []  # tails[k]: smallest last value of an increasing subsequence of length k + 1\n    for x in nums:\n        k = bisect_left(tails, x)  # first tail >= x, so equal values don't extend\n        if k == len(tails):\n            tails.append(x)\n        else:\n            tails[k] = x\n    return len(tails)\n\n\nclass Solution:\n    def lengthOfLIS(self, nums: List[int]) -> int:\n        return length_of_lis(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar lengthOfLIS = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public int lengthOfLIS(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "partition-equal-subset-sum",
   "number": 416,
   "title": "Partition Equal Subset Sum",
   "difficulty": "Medium",
   "pattern": "dp-1d",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/partition-equal-subset-sum/",
   "summary": "Decide whether a list of positive integers can be split into two groups with the same sum.",
   "cues": [
    "split into two equal-sum groups",
    "each number goes in exactly one group",
    "yes or no answer"
   ],
   "idea": "If the total is odd, the answer is no. Otherwise ask: can some subset sum to total / 2? Let reach[s] be true if some subset adds up to s; for each number x, anything reachable before is also reachable after adding x, so reach[s] |= reach[s - x]. Loop s downward so x isn't used twice.",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "For each number, put it in the subset or leave it out, looking for the target sum.",
     "time": "O(2^n)",
     "space": "O(n)"
    },
    {
     "name": "Boolean table over sums",
     "idea": "Keep reach[0..target]; for each number update from high sums down to low.",
     "time": "O(n * target)",
     "space": "O(target)"
    },
    {
     "name": "Bitset as one integer",
     "idea": "Store reach as the bits of an int and do reach |= reach << x. Same idea, much faster in Python.",
     "time": "O(n * target / wordsize)",
     "space": "O(target)"
    }
   ],
   "starter": "def can_partition(nums: list[int]) -> bool:\n    # Return True if nums can be split into two groups with equal sums.\n    pass\n",
   "solution": "def can_partition(nums: list[int]) -> bool:\n    total = sum(nums)\n    if total % 2:\n        return False\n    target = total // 2\n    reach = 1  # bit s is set when some subset sums to s; sum 0 is always possible\n    for x in nums:\n        reach |= reach << x\n    return bool((reach >> target) & 1)\n",
   "tests": "\nCASES = [\n    (\"Splits evenly\", lambda: expect(can_partition([1, 5, 11, 5]), True, \"can_partition([1, 5, 11, 5])\")),\n    (\"Even total but no split\", lambda: expect(can_partition([1, 2, 3, 5]), False, \"can_partition([1, 2, 3, 5])\")),\n    (\"Odd total\", lambda: expect(can_partition([1, 2, 4]), False, \"can_partition([1, 2, 4])\")),\n    (\"One number\", lambda: expect(can_partition([4]), False, \"can_partition([4])\")),\n    (\"Two equal numbers\", lambda: expect(can_partition([2, 2]), True, \"can_partition([2, 2])\")),\n    (\"One big number\", lambda: expect(can_partition([10, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]), True, \"can_partition([10, 1 x10])\")),\n    (\"Large yes\", lambda: expect(can_partition([100] * 200), True, \"can_partition([100] * 200)\")),\n    (\"Large no, even total\", lambda: expect(can_partition([2] * 199 + [4]), False, \"can_partition([2] * 199 + [4])\")),\n]\n",
   "traps": [
    "Forgetting the odd-total check, or not realising the real question is 'can some subset reach total / 2'.",
    "Updating the table from low sums to high, which lets one number be used twice. Go downward (or use the bitset shift).",
    "Recursing over both groups at once instead of searching for one subset with the target sum."
   ],
   "followups": [
    {
     "q": "What if the numbers can be zero or negative?",
     "a": "Zeros are harmless. With negatives the reachable sums can be below zero, so offset the table or use a set of sums."
    },
    {
     "q": "What if the sums are huge but there are few numbers?",
     "a": "Use meet in the middle: split the list in half, list each half's subset sums, and look for a pair that hits the target."
    },
    {
     "q": "How would you find the actual two groups?",
     "a": "Keep the full 2D table (or a parent for each sum) and walk back from the target."
    }
   ],
   "flashcards": [
    {
     "front": "Partition equal subset sum: first check",
     "back": "If the total is odd, return False."
    },
    {
     "front": "Partition equal subset sum: what is reach[s]?",
     "back": "True if some subset of the numbers seen so far adds up to s."
    },
    {
     "front": "Partition equal subset sum: the update",
     "back": "reach[s] |= reach[s - x], looping s from high to low (or reach |= reach << x)."
    },
    {
     "front": "Cue: split into two equal sums",
     "back": "It is a 0/1 knapsack: find a subset that sums to total / 2."
    }
   ],
   "related": [
    "coin-change",
    "combination-sum-iv",
    "house-robber"
   ],
   "video": "IsvocB5BJhw",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "canPartition",
     "params": [
      "nums: List[int]"
     ],
     "returns": "bool",
     "examples": [
      [
       "[1,5,11,5]"
      ],
      [
       "[1,2,3,5]"
      ]
     ]
    },
    "starter": "class Solution:\n    def canPartition(self, nums: List[int]) -> bool:\n        \n",
    "shim": "if 'can_partition' not in globals():\n    def can_partition(*args, **kwargs):\n        return Solution().canPartition(*args, **kwargs)\n",
    "reference": "_reference_can_partition = can_partition\nclass Solution:\n    def canPartition(self, *args, **kwargs):\n        return _reference_can_partition(*args, **kwargs)\n",
    "solution": "def can_partition(nums: list[int]) -> bool:\n    total = sum(nums)\n    if total % 2:\n        return False\n    target = total // 2\n    reach = 1  # bit s is set when some subset sums to s; sum 0 is always possible\n    for x in nums:\n        reach |= reach << x\n    return bool((reach >> target) & 1)\n\n\nclass Solution:\n    def canPartition(self, nums: List[int]) -> bool:\n        return can_partition(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {boolean}\n */\nvar canPartition = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public boolean canPartition(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "combination-sum-iv",
   "number": 377,
   "title": "Combination Sum IV",
   "difficulty": "Medium",
   "pattern": "dp-1d",
   "lists": [
    "b75"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/combination-sum-iv/",
   "summary": "Given distinct positive numbers and a target, count the ordered sequences of those numbers (reuse allowed) that add up to the target. The same numbers in a different order count as different.",
   "cues": [
    "count the ways to reach a target sum",
    "different orders count separately",
    "numbers can be reused"
   ],
   "idea": "Let ways[t] be the number of ordered sequences that sum to t. The last number in a sequence is some x <= t, so ways[t] = sum of ways[t - x] over all x, with ways[0] = 1. The loop over targets goes on the outside, which is what makes order matter.",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "count(t) = sum of count(t - x) for each number x <= t. Recomputes the same targets many times.",
     "time": "O(n^t) roughly",
     "space": "O(t)"
    },
    {
     "name": "Table over targets",
     "idea": "Fill ways[0..target] from small to large, summing over every number at each target.",
     "time": "O(target * n)",
     "space": "O(target)"
    }
   ],
   "starter": "def combination_sum4(nums: list[int], target: int) -> int:\n    # Return how many ordered sequences of nums (reuse allowed) sum to target.\n    pass\n",
   "solution": "def combination_sum4(nums: list[int], target: int) -> int:\n    ways = [1] + [0] * target  # ways[t]: ordered sequences summing to t\n    for t in range(1, target + 1):\n        for x in nums:\n            if x <= t:\n                ways[t] += ways[t - x]\n    return ways[target]\n",
   "tests": "\nCASES = [\n    (\"Orders count separately\", lambda: expect(combination_sum4([1, 2, 3], 4), 7, \"combination_sum4([1, 2, 3], 4)\")),\n    (\"Nothing fits\", lambda: expect(combination_sum4([9], 3), 0, \"combination_sum4([9], 3)\")),\n    (\"Only one way\", lambda: expect(combination_sum4([1], 5), 1, \"combination_sum4([1], 5)\")),\n    (\"Three orderings of 2, 2, 3\", lambda: expect(combination_sum4([2, 3], 7), 3, \"combination_sum4([2, 3], 7)\")),\n    (\"Small target\", lambda: expect(combination_sum4([1, 2], 3), 3, \"combination_sum4([1, 2], 3)\")),\n    (\"Number bigger than target is ignored\", lambda: expect(combination_sum4([1, 100], 3), 1, \"combination_sum4([1, 100], 3)\")),\n    (\"Large target\", lambda: expect(combination_sum4([1, 2, 3], 60), 4680045560037375, \"combination_sum4([1, 2, 3], 60)\")),\n]\n",
   "traps": [
    "Putting the numbers loop on the outside gives combinations (order ignored), not this problem's count.",
    "Not guarding x <= t, which reads a negative index.",
    "Forgetting ways[0] = 1: the empty sequence is the one way to make 0."
   ],
   "followups": [
    {
     "q": "What changes if order does not matter?",
     "a": "Swap the loops: numbers on the outside, targets on the inside. That is the coin-change counting version."
    },
    {
     "q": "What if negative numbers are allowed?",
     "a": "Sequences can then be infinitely long, so the count is unbounded unless you limit the length. You'd add a maximum length to the state."
    },
    {
     "q": "What if the answer is huge?",
     "a": "Take the remainder modulo a given number at each addition."
    }
   ],
   "flashcards": [
    {
     "front": "Combination sum IV: what is ways[t]?",
     "back": "The number of ordered sequences that sum to t."
    },
    {
     "front": "Combination sum IV: the step that builds it",
     "back": "ways[t] = sum of ways[t - x] over every number x <= t."
    },
    {
     "front": "Combination sum IV: loop order for order-matters",
     "back": "Targets on the outside, numbers on the inside."
    },
    {
     "front": "Combination sum IV: base case",
     "back": "ways[0] = 1."
    }
   ],
   "related": [
    "coin-change",
    "climbing-stairs",
    "partition-equal-subset-sum"
   ],
   "video": "dw2nMCxG0ik",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "combinationSum4",
     "params": [
      "nums: List[int]",
      "target: int"
     ],
     "returns": "int",
     "examples": [
      [
       "[1,2,3]",
       "4"
      ],
      [
       "[9]",
       "3"
      ]
     ]
    },
    "starter": "class Solution:\n    def combinationSum4(self, nums: List[int], target: int) -> int:\n        \n",
    "shim": "if 'combination_sum4' not in globals():\n    def combination_sum4(*args, **kwargs):\n        return Solution().combinationSum4(*args, **kwargs)\n",
    "reference": "_reference_combination_sum4 = combination_sum4\nclass Solution:\n    def combinationSum4(self, *args, **kwargs):\n        return _reference_combination_sum4(*args, **kwargs)\n",
    "solution": "def combination_sum4(nums: list[int], target: int) -> int:\n    ways = [1] + [0] * target  # ways[t]: ordered sequences summing to t\n    for t in range(1, target + 1):\n        for x in nums:\n            if x <= t:\n                ways[t] += ways[t - x]\n    return ways[target]\n\n\nclass Solution:\n    def combinationSum4(self, nums: List[int], target: int) -> int:\n        return combination_sum4(nums, target)\n",
    "js": "/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number}\n */\nvar combinationSum4 = function(nums, target) {\n    \n};\n",
    "java": "class Solution {\n    public int combinationSum4(int[] nums, int target) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "unique-paths",
   "number": 62,
   "title": "Unique Paths",
   "difficulty": "Medium",
   "pattern": "dp-2d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/unique-paths/",
   "summary": "A robot starts at the top-left of a grid and can only move right or down. Count the different routes to the bottom-right corner.",
   "cues": [
    "count paths on a grid",
    "moves only right or down",
    "each cell is reached from two neighbours"
   ],
   "idea": "Let paths[r][c] be the number of routes to cell (r, c). You arrive from above or from the left, so paths[r][c] = paths[r-1][c] + paths[r][c-1], and the first row and column are all 1. One row at a time is enough, since each cell reads only the cell above (the old value) and the cell to its left.",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "paths(r, c) = paths(r-1, c) + paths(r, c-1). The same cells are reached again and again.",
     "time": "O(2^(m+n))",
     "space": "O(m+n)"
    },
    {
     "name": "Grid table",
     "idea": "Fill an m by n table row by row with the sum-of-two rule.",
     "time": "O(m * n)",
     "space": "O(m * n)"
    },
    {
     "name": "One row",
     "idea": "Keep one row and update it left to right: row[c] += row[c-1].",
     "time": "O(m * n)",
     "space": "O(n)"
    }
   ],
   "starter": "def unique_paths(m: int, n: int) -> int:\n    # Return the number of right/down routes across a grid with m rows and n columns.\n    pass\n",
   "solution": "def unique_paths(m: int, n: int) -> int:\n    row = [1] * n  # the first row: one way to reach each cell\n    for _ in range(m - 1):\n        for c in range(1, n):\n            row[c] += row[c - 1]  # old row[c] is \"from above\", row[c-1] is \"from the left\"\n    return row[-1]\n",
   "tests": "\nfrom math import comb\n\nCASES = [\n    (\"Three by four\", lambda: expect(unique_paths(3, 4), 10, \"unique_paths(3, 4)\")),\n    (\"Tall and thin\", lambda: expect(unique_paths(4, 2), 4, \"unique_paths(4, 2)\")),\n    (\"Single cell\", lambda: expect(unique_paths(1, 1), 1, \"unique_paths(1, 1)\")),\n    (\"Single row\", lambda: expect(unique_paths(1, 8), 1, \"unique_paths(1, 8)\")),\n    (\"Single column\", lambda: expect(unique_paths(8, 1), 1, \"unique_paths(8, 1)\")),\n    (\"Two by two\", lambda: expect(unique_paths(2, 2), 2, \"unique_paths(2, 2)\")),\n    (\"Large grid\", lambda: expect(unique_paths(100, 100), comb(198, 99), \"unique_paths(100, 100)\")),\n]\n",
   "traps": [
    "Swapping rows and columns when reading m and n; the answer is symmetric, but your table sizes are not.",
    "Starting the table with zeros so every cell stays zero. The first row and column must be 1.",
    "Plain recursion on a 20 by 20 grid already takes far too long."
   ],
   "followups": [
    {
     "q": "Is there a closed form?",
     "a": "Yes: you make m-1 down moves and n-1 right moves in any order, so the count is C(m+n-2, m-1)."
    },
    {
     "q": "What if some cells are blocked?",
     "a": "Set paths to 0 for blocked cells and keep the same sum rule. That is Unique Paths II."
    },
    {
     "q": "What if you also need the cheapest path with cell costs?",
     "a": "Replace the sum with a min: cost[r][c] = grid[r][c] + min(cost above, cost left)."
    }
   ],
   "flashcards": [
    {
     "front": "Unique paths: what is paths[r][c]?",
     "back": "The number of right/down routes from the start to cell (r, c)."
    },
    {
     "front": "Unique paths: the step that builds it",
     "back": "paths[r][c] = paths[r-1][c] + paths[r][c-1]."
    },
    {
     "front": "Unique paths: closed form",
     "back": "C(m+n-2, m-1)."
    },
    {
     "front": "Unique paths: how to use O(n) space",
     "back": "Keep one row; row[c] += row[c-1]."
    }
   ],
   "related": [
    "climbing-stairs",
    "longest-common-subsequence",
    "edit-distance"
   ],
   "video": "IlEsdxuD4lY",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "uniquePaths",
     "params": [
      "m: int",
      "n: int"
     ],
     "returns": "int",
     "examples": [
      [
       "3",
       "7"
      ],
      [
       "3",
       "2"
      ]
     ]
    },
    "starter": "class Solution:\n    def uniquePaths(self, m: int, n: int) -> int:\n        \n",
    "shim": "if 'unique_paths' not in globals():\n    def unique_paths(*args, **kwargs):\n        return Solution().uniquePaths(*args, **kwargs)\n",
    "reference": "_reference_unique_paths = unique_paths\nclass Solution:\n    def uniquePaths(self, *args, **kwargs):\n        return _reference_unique_paths(*args, **kwargs)\n",
    "solution": "def unique_paths(m: int, n: int) -> int:\n    row = [1] * n  # the first row: one way to reach each cell\n    for _ in range(m - 1):\n        for c in range(1, n):\n            row[c] += row[c - 1]  # old row[c] is \"from above\", row[c-1] is \"from the left\"\n    return row[-1]\n\n\nclass Solution:\n    def uniquePaths(self, m: int, n: int) -> int:\n        return unique_paths(m, n)\n",
    "js": "/**\n * @param {number} m\n * @param {number} n\n * @return {number}\n */\nvar uniquePaths = function(m, n) {\n    \n};\n",
    "java": "class Solution {\n    public int uniquePaths(int m, int n) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "longest-common-subsequence",
   "number": 1143,
   "title": "Longest Common Subsequence",
   "difficulty": "Medium",
   "pattern": "dp-2d",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/longest-common-subsequence/",
   "summary": "Given two strings, find the length of the longest sequence of characters that appears in both in the same order. The characters need not be next to each other.",
   "cues": [
    "two strings, longest shared subsequence",
    "order matters, gaps are allowed",
    "only the length is asked"
   ],
   "idea": "Let lcs[i][j] be the answer for the first i characters of a and the first j of b. If a[i-1] == b[j-1], the match extends the diagonal: lcs[i][j] = lcs[i-1][j-1] + 1. Otherwise drop a character from one side: max(lcs[i-1][j], lcs[i][j-1]).",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "Compare the first characters; if equal, count one and recurse on both tails, else try dropping from each string.",
     "time": "O(2^(m+n))",
     "space": "O(m+n)"
    },
    {
     "name": "Grid table",
     "idea": "Fill an (m+1) by (n+1) table row by row with the match/drop rule.",
     "time": "O(m * n)",
     "space": "O(m * n)"
    },
    {
     "name": "Two rows",
     "idea": "Each row reads only the row above, so keep the previous row and the current one.",
     "time": "O(m * n)",
     "space": "O(n)"
    }
   ],
   "starter": "def longest_common_subsequence(a: str, b: str) -> int:\n    # Return the length of the longest subsequence shared by a and b.\n    pass\n",
   "solution": "def longest_common_subsequence(a: str, b: str) -> int:\n    prev = [0] * (len(b) + 1)  # row for the first i-1 characters of a\n    for x in a:\n        cur = [0]\n        for j, y in enumerate(b, start=1):\n            if x == y:\n                cur.append(prev[j - 1] + 1)\n            else:\n                cur.append(max(prev[j], cur[j - 1]))\n        prev = cur\n    return prev[-1]\n",
   "tests": "\nCASES = [\n    (\"Shared letters in order\", lambda: expect(longest_common_subsequence(\"abcde\", \"ace\"), 3, \"lcs('abcde', 'ace')\")),\n    (\"Identical\", lambda: expect(longest_common_subsequence(\"abc\", \"abc\"), 3, \"lcs('abc', 'abc')\")),\n    (\"Nothing in common\", lambda: expect(longest_common_subsequence(\"abc\", \"xyz\"), 0, \"lcs('abc', 'xyz')\")),\n    (\"Empty first string\", lambda: expect(longest_common_subsequence(\"\", \"abc\"), 0, \"lcs('', 'abc')\")),\n    (\"Empty second string\", lambda: expect(longest_common_subsequence(\"abc\", \"\"), 0, \"lcs('abc', '')\")),\n    (\"Order matters\", lambda: expect(longest_common_subsequence(\"abc\", \"cba\"), 1, \"lcs('abc', 'cba')\")),\n    (\"Repeated letters\", lambda: expect(longest_common_subsequence(\"aabbcc\", \"abcabc\"), 4, \"lcs('aabbcc', 'abcabc')\")),\n    (\"Large input\", lambda: expect(longest_common_subsequence(\"ab\" * 500, \"ba\" * 500), 999, \"lcs('ab' * 500, 'ba' * 500)\")),\n]\n",
   "traps": [
    "Mixing it up with longest common substring, where the characters must be contiguous and a mismatch resets to 0.",
    "On a mismatch, taking only one of the two drops instead of the max of both.",
    "Indexing the table by characters instead of prefix lengths, which forces special cases for the first row and column."
   ],
   "followups": [
    {
     "q": "How do you recover the subsequence itself?",
     "a": "Keep the full table and walk back from the corner: on a match go diagonal and record the character; otherwise move toward the larger neighbour."
    },
    {
     "q": "Can you keep O(n) space and still recover it?",
     "a": "Yes, with Hirschberg's divide and conquer, which finds the middle split with two-row passes from each end."
    },
    {
     "q": "Where does this show up in practice?",
     "a": "Diff tools (the shortest edit script is built on it), and it is the base of edit distance."
    }
   ],
   "flashcards": [
    {
     "front": "LCS: what is lcs[i][j]?",
     "back": "The longest common subsequence of the first i characters of a and the first j of b."
    },
    {
     "front": "LCS: match step",
     "back": "If a[i-1] == b[j-1]: lcs[i][j] = lcs[i-1][j-1] + 1."
    },
    {
     "front": "LCS: mismatch step",
     "back": "max(lcs[i-1][j], lcs[i][j-1])."
    },
    {
     "front": "LCS: space-saving trick",
     "back": "Keep only the previous row: O(min(m, n)) space."
    }
   ],
   "related": [
    "edit-distance",
    "longest-increasing-subsequence",
    "unique-paths"
   ],
   "video": "Ua0GhsJSlWM",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "longestCommonSubsequence",
     "params": [
      "text1: str",
      "text2: str"
     ],
     "returns": "int",
     "examples": [
      [
       "\"abcde\"",
       "\"ace\""
      ],
      [
       "\"abc\"",
       "\"abc\""
      ],
      [
       "\"abc\"",
       "\"def\""
      ]
     ]
    },
    "starter": "class Solution:\n    def longestCommonSubsequence(self, text1: str, text2: str) -> int:\n        \n",
    "shim": "if 'longest_common_subsequence' not in globals():\n    def longest_common_subsequence(*args, **kwargs):\n        return Solution().longestCommonSubsequence(*args, **kwargs)\n",
    "reference": "_reference_longest_common_subsequence = longest_common_subsequence\nclass Solution:\n    def longestCommonSubsequence(self, *args, **kwargs):\n        return _reference_longest_common_subsequence(*args, **kwargs)\n",
    "solution": "def longest_common_subsequence(a: str, b: str) -> int:\n    prev = [0] * (len(b) + 1)  # row for the first i-1 characters of a\n    for x in a:\n        cur = [0]\n        for j, y in enumerate(b, start=1):\n            if x == y:\n                cur.append(prev[j - 1] + 1)\n            else:\n                cur.append(max(prev[j], cur[j - 1]))\n        prev = cur\n    return prev[-1]\n\n\nclass Solution:\n    def longestCommonSubsequence(self, text1: str, text2: str) -> int:\n        return longest_common_subsequence(text1, text2)\n",
    "js": "/**\n * @param {string} text1\n * @param {string} text2\n * @return {number}\n */\nvar longestCommonSubsequence = function(text1, text2) {\n    \n};\n",
    "java": "class Solution {\n    public int longestCommonSubsequence(String text1, String text2) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "edit-distance",
   "number": 72,
   "title": "Edit Distance",
   "difficulty": "Medium",
   "pattern": "dp-2d",
   "lists": [
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/edit-distance/",
   "summary": "Find the fewest single-character edits (insert, delete or replace) needed to turn one word into another.",
   "cues": [
    "minimum number of edits between two strings",
    "insert, delete, replace",
    "two prefixes shrink together"
   ],
   "idea": "Let dist[i][j] be the fewest edits to turn the first i characters of a into the first j of b. If the last characters match, dist[i][j] = dist[i-1][j-1]. Otherwise it is 1 + the best of delete (dist[i-1][j]), insert (dist[i][j-1]) or replace (dist[i-1][j-1]). The first row and column are just i and j.",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "Compare the last characters; on a mismatch try all three edits and recurse.",
     "time": "O(3^(m+n))",
     "space": "O(m+n)"
    },
    {
     "name": "Grid table",
     "idea": "Fill an (m+1) by (n+1) table with the match/three-edits rule.",
     "time": "O(m * n)",
     "space": "O(m * n)"
    },
    {
     "name": "Two rows",
     "idea": "Each row reads only the one above, so keep two rows.",
     "time": "O(m * n)",
     "space": "O(n)"
    }
   ],
   "starter": "def min_distance(a: str, b: str) -> int:\n    # Return the fewest insert, delete or replace edits to turn a into b.\n    pass\n",
   "solution": "def min_distance(a: str, b: str) -> int:\n    prev = list(range(len(b) + 1))  # turning \"\" into b[:j] takes j inserts\n    for i, x in enumerate(a, start=1):\n        cur = [i]  # turning a[:i] into \"\" takes i deletes\n        for j, y in enumerate(b, start=1):\n            if x == y:\n                cur.append(prev[j - 1])\n            else:\n                cur.append(1 + min(prev[j], cur[j - 1], prev[j - 1]))\n        prev = cur\n    return prev[-1]\n",
   "tests": "\nCASES = [\n    (\"Mixed edits\", lambda: expect(min_distance(\"kitten\", \"sitting\"), 3, \"min_distance('kitten', 'sitting')\")),\n    (\"Same word\", lambda: expect(min_distance(\"code\", \"code\"), 0, \"min_distance('code', 'code')\")),\n    (\"From empty\", lambda: expect(min_distance(\"\", \"abc\"), 3, \"min_distance('', 'abc')\")),\n    (\"To empty\", lambda: expect(min_distance(\"abc\", \"\"), 3, \"min_distance('abc', '')\")),\n    (\"Both empty\", lambda: expect(min_distance(\"\", \"\"), 0, \"min_distance('', '')\")),\n    (\"One replace\", lambda: expect(min_distance(\"cat\", \"cut\"), 1, \"min_distance('cat', 'cut')\")),\n    (\"Insert in the middle\", lambda: expect(min_distance(\"ac\", \"abc\"), 1, \"min_distance('ac', 'abc')\")),\n    (\"Large input\", lambda: expect(min_distance(\"ab\" * 400, \"ba\" * 400), 2, \"min_distance('ab' * 400, 'ba' * 400)\")),\n]\n",
   "traps": [
    "Forgetting the first row and column: turning a prefix into the empty string costs its length.",
    "Counting a match as a cost of 1. A match is free and moves diagonally.",
    "Mixing up which neighbour is which edit. Delete from a is dist[i-1][j], insert into a is dist[i][j-1], replace is the diagonal."
   ],
   "followups": [
    {
     "q": "How do you list the actual edits?",
     "a": "Keep the full table and walk back from the corner, choosing the neighbour that explains the value."
    },
    {
     "q": "What if replace costs 2, as insert plus delete?",
     "a": "Change the diagonal term to prev[j-1] + 2. With that cost, edit distance relates directly to the longest common subsequence."
    },
    {
     "q": "What if you only need to know whether the distance is at most k?",
     "a": "Compute only a band of width 2k+1 around the diagonal, for O(n * k) time."
    }
   ],
   "flashcards": [
    {
     "front": "Edit distance: what is dist[i][j]?",
     "back": "Fewest edits to turn the first i characters of a into the first j of b."
    },
    {
     "front": "Edit distance: match step",
     "back": "If the characters match: dist[i][j] = dist[i-1][j-1], no cost."
    },
    {
     "front": "Edit distance: mismatch step",
     "back": "1 + min(delete, insert, replace) = 1 + min(dist[i-1][j], dist[i][j-1], dist[i-1][j-1])."
    },
    {
     "front": "Edit distance: base cases",
     "back": "dist[i][0] = i and dist[0][j] = j."
    }
   ],
   "related": [
    "longest-common-subsequence",
    "unique-paths",
    "word-break"
   ],
   "video": "XYi2-LPrwm4",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "minDistance",
     "params": [
      "word1: str",
      "word2: str"
     ],
     "returns": "int",
     "examples": [
      [
       "\"horse\"",
       "\"ros\""
      ],
      [
       "\"intention\"",
       "\"execution\""
      ]
     ]
    },
    "starter": "class Solution:\n    def minDistance(self, word1: str, word2: str) -> int:\n        \n",
    "shim": "if 'min_distance' not in globals():\n    def min_distance(*args, **kwargs):\n        return Solution().minDistance(*args, **kwargs)\n",
    "reference": "_reference_min_distance = min_distance\nclass Solution:\n    def minDistance(self, *args, **kwargs):\n        return _reference_min_distance(*args, **kwargs)\n",
    "solution": "def min_distance(a: str, b: str) -> int:\n    prev = list(range(len(b) + 1))  # turning \"\" into b[:j] takes j inserts\n    for i, x in enumerate(a, start=1):\n        cur = [i]  # turning a[:i] into \"\" takes i deletes\n        for j, y in enumerate(b, start=1):\n            if x == y:\n                cur.append(prev[j - 1])\n            else:\n                cur.append(1 + min(prev[j], cur[j - 1], prev[j - 1]))\n        prev = cur\n    return prev[-1]\n\n\nclass Solution:\n    def minDistance(self, word1: str, word2: str) -> int:\n        return min_distance(word1, word2)\n",
    "js": "/**\n * @param {string} word1\n * @param {string} word2\n * @return {number}\n */\nvar minDistance = function(word1, word2) {\n    \n};\n",
    "java": "class Solution {\n    public int minDistance(String word1, String word2) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "maximum-subarray",
   "number": 53,
   "title": "Maximum Subarray",
   "difficulty": "Medium",
   "pattern": "greedy",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/maximum-subarray/",
   "summary": "Find the largest sum you can get from a contiguous, non-empty run of numbers in a list.",
   "cues": [
    "largest sum of a contiguous run",
    "values can be negative",
    "one pass, best ending at each position"
   ],
   "idea": "Let best_here[i] be the largest sum of a subarray that ends at index i. Either it extends the one ending at i-1, or it starts fresh at i, so best_here[i] = max(nums[i], best_here[i-1] + nums[i]). The answer is the largest best_here. This is Kadane's algorithm.",
   "approaches": [
    {
     "name": "Try every subarray",
     "idea": "For each start, extend to the right keeping a running sum.",
     "time": "O(n^2)",
     "space": "O(1)"
    },
    {
     "name": "Kadane's one pass",
     "idea": "Carry the best sum ending here; if it goes negative, it can only hurt the next element, so restart.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def max_sub_array(nums: list[int]) -> int:\n    # Return the largest sum of a contiguous, non-empty subarray.\n    pass\n",
   "solution": "def max_sub_array(nums: list[int]) -> int:\n    best_here = best = nums[0]\n    for x in nums[1:]:\n        best_here = max(x, best_here + x)  # extend the run, or start over at x\n        best = max(best, best_here)\n    return best\n",
   "tests": "\nCASES = [\n    (\"Mixed signs\", lambda: expect(max_sub_array([3, -4, 5, -1, 2, -6, 4]), 6, \"max_sub_array([3, -4, 5, -1, 2, -6, 4])\")),\n    (\"All positive\", lambda: expect(max_sub_array([1, 2, 3]), 6, \"max_sub_array([1, 2, 3])\")),\n    (\"All negative\", lambda: expect(max_sub_array([-3, -1, -2]), -1, \"max_sub_array([-3, -1, -2])\")),\n    (\"One element\", lambda: expect(max_sub_array([5]), 5, \"max_sub_array([5])\")),\n    (\"One negative element\", lambda: expect(max_sub_array([-7]), -7, \"max_sub_array([-7])\")),\n    (\"Zeros and a spike\", lambda: expect(max_sub_array([0, 0, 4, 0]), 4, \"max_sub_array([0, 0, 4, 0])\")),\n    (\"Large input\", lambda: expect(max_sub_array([1, -1] * 50_000 + [5]), 5, \"max_sub_array([1, -1] * 50000 + [5])\")),\n]\n",
   "traps": [
    "Starting best at 0, which returns 0 for an all-negative list instead of the largest (least negative) element.",
    "Resetting the running sum to 0 instead of to the current element.",
    "Confusing it with the subsequence version; the run must be contiguous."
   ],
   "followups": [
    {
     "q": "How do you also return the start and end of the subarray?",
     "a": "Remember where the current run started; whenever best improves, record that start and the current index."
    },
    {
     "q": "What if the array is circular?",
     "a": "Answer is the max of the normal result and total minus the minimum subarray, unless all numbers are negative."
    },
    {
     "q": "Is there a divide and conquer version?",
     "a": "Yes: the best is in the left half, the right half, or crosses the middle. It runs in O(n log n) and is a common follow-up."
    }
   ],
   "flashcards": [
    {
     "front": "Max subarray: what is best_here[i]?",
     "back": "The largest sum of a subarray ending at index i."
    },
    {
     "front": "Max subarray: the step that builds it",
     "back": "best_here = max(x, best_here + x)."
    },
    {
     "front": "Max subarray: how to start",
     "back": "Both best_here and best start at nums[0], not 0."
    },
    {
     "front": "Cue: biggest sum of a contiguous run",
     "back": "Kadane's algorithm, O(n) time, O(1) space."
    }
   ],
   "related": [
    "maximum-product-subarray",
    "house-robber",
    "jump-game"
   ],
   "video": "5WZl3MMT0Eg",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "maxSubArray",
     "params": [
      "nums: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[-2,1,-3,4,-1,2,1,-5,4]"
      ],
      [
       "[1]"
      ],
      [
       "[5,4,-1,7,8]"
      ]
     ]
    },
    "starter": "class Solution:\n    def maxSubArray(self, nums: List[int]) -> int:\n        \n",
    "shim": "if 'max_sub_array' not in globals():\n    def max_sub_array(*args, **kwargs):\n        return Solution().maxSubArray(*args, **kwargs)\n",
    "reference": "_reference_max_sub_array = max_sub_array\nclass Solution:\n    def maxSubArray(self, *args, **kwargs):\n        return _reference_max_sub_array(*args, **kwargs)\n",
    "solution": "def max_sub_array(nums: list[int]) -> int:\n    best_here = best = nums[0]\n    for x in nums[1:]:\n        best_here = max(x, best_here + x)  # extend the run, or start over at x\n        best = max(best, best_here)\n    return best\n\n\nclass Solution:\n    def maxSubArray(self, nums: List[int]) -> int:\n        return max_sub_array(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar maxSubArray = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public int maxSubArray(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "jump-game",
   "number": 55,
   "title": "Jump Game",
   "difficulty": "Medium",
   "pattern": "greedy",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/jump-game/",
   "summary": "Each number in a list is the farthest you can jump forward from that position. Decide whether you can get from the first position to the last.",
   "cues": [
    "can you reach the end",
    "each value is a maximum jump length",
    "yes or no, not the number of jumps"
   ],
   "idea": "Keep reach, the farthest index you can get to so far. Walk left to right: if you stand on an index beyond reach, you're stuck; otherwise update reach to max(reach, i + nums[i]). If reach gets to the last index, the answer is yes.",
   "approaches": [
    {
     "name": "Plain recursion",
     "idea": "From each index try every jump length from 1 to nums[i] and see if any path reaches the end.",
     "time": "O(2^n)",
     "space": "O(n)"
    },
    {
     "name": "Table of reachable positions",
     "idea": "reachable[i] is true if some earlier reachable j has j + nums[j] >= i.",
     "time": "O(n^2)",
     "space": "O(n)"
    },
    {
     "name": "Greedy farthest reach",
     "idea": "One pass keeping the farthest reachable index.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def can_jump(nums: list[int]) -> bool:\n    # Return True if you can reach the last index starting from index 0.\n    pass\n",
   "solution": "def can_jump(nums: list[int]) -> bool:\n    reach = 0  # farthest index we can get to so far\n    for i, step in enumerate(nums):\n        if i > reach:\n            return False  # an earlier gap we couldn't cross\n        reach = max(reach, i + step)\n    return True\n",
   "tests": "\nCASES = [\n    (\"Can reach\", lambda: expect(can_jump([2, 3, 1, 1, 4]), True, \"can_jump([2, 3, 1, 1, 4])\")),\n    (\"Stuck on a zero\", lambda: expect(can_jump([3, 2, 1, 0, 4]), False, \"can_jump([3, 2, 1, 0, 4])\")),\n    (\"One element\", lambda: expect(can_jump([0]), True, \"can_jump([0])\")),\n    (\"Zero at the start\", lambda: expect(can_jump([0, 1]), False, \"can_jump([0, 1])\")),\n    (\"Zeros block a short jump\", lambda: expect(can_jump([2, 0, 0, 1]), False, \"can_jump([2, 0, 0, 1])\")),\n    (\"Big jump over zeros\", lambda: expect(can_jump([4, 0, 0, 0, 0]), True, \"can_jump([4, 0, 0, 0, 0])\")),\n    (\"Long walk\", lambda: expect(can_jump([1] * 100_000), True, \"can_jump([1] * 100000)\")),\n    (\"Long walk with a wall\", lambda: expect(can_jump([1] * 50_000 + [0] + [5] * 50_000), False, \"can_jump(wall in the middle)\")),\n]\n",
   "traps": [
    "Treating each value as an exact jump length. It is the maximum, so you can jump any shorter distance.",
    "Only checking for zeros. A zero is fine if an earlier jump can go past it.",
    "Using plain recursion, which is exponential on long inputs."
   ],
   "followups": [
    {
     "q": "How would you find the fewest jumps to reach the end?",
     "a": "Greedy with BFS-like levels: track the end of the current jump range and the farthest reachable; each time you pass the range end, count one jump. O(n)."
    },
    {
     "q": "Why is the greedy approach correct?",
     "a": "If index i is reachable, every index before it is too (you can take shorter jumps), so the reachable set is always a prefix and the farthest reach is all you need."
    },
    {
     "q": "What if you could also jump backwards?",
     "a": "Then it becomes a graph search over indices (BFS), since reachable positions are no longer a prefix."
    }
   ],
   "flashcards": [
    {
     "front": "Jump game: what do you track?",
     "back": "reach, the farthest index you can get to so far."
    },
    {
     "front": "Jump game: when do you return False?",
     "back": "When the current index i is greater than reach."
    },
    {
     "front": "Jump game: the update",
     "back": "reach = max(reach, i + nums[i])."
    },
    {
     "front": "Jump game: why greedy works",
     "back": "Reachable indices always form a prefix, since shorter jumps are allowed."
    }
   ],
   "related": [
    "maximum-subarray",
    "climbing-stairs",
    "house-robber"
   ],
   "video": "Yan0cv2cLy8",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "canJump",
     "params": [
      "nums: List[int]"
     ],
     "returns": "bool",
     "examples": [
      [
       "[2,3,1,1,4]"
      ],
      [
       "[3,2,1,0,4]"
      ]
     ]
    },
    "starter": "class Solution:\n    def canJump(self, nums: List[int]) -> bool:\n        \n",
    "shim": "if 'can_jump' not in globals():\n    def can_jump(*args, **kwargs):\n        return Solution().canJump(*args, **kwargs)\n",
    "reference": "_reference_can_jump = can_jump\nclass Solution:\n    def canJump(self, *args, **kwargs):\n        return _reference_can_jump(*args, **kwargs)\n",
    "solution": "def can_jump(nums: list[int]) -> bool:\n    reach = 0  # farthest index we can get to so far\n    for i, step in enumerate(nums):\n        if i > reach:\n            return False  # an earlier gap we couldn't cross\n        reach = max(reach, i + step)\n    return True\n\n\nclass Solution:\n    def canJump(self, nums: List[int]) -> bool:\n        return can_jump(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {boolean}\n */\nvar canJump = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public boolean canJump(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "meeting-rooms",
   "number": 252,
   "title": "Meeting Rooms",
   "difficulty": "Easy",
   "pattern": "intervals",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": true,
   "url": "https://leetcode.com/problems/meeting-rooms/",
   "summary": "Given a list of meeting time ranges, say whether one person can attend all of them. A meeting that ends exactly when another starts does not clash.",
   "cues": [
    "can a person attend every meeting",
    "any two ranges overlapping",
    "list of [start, end] pairs"
   ],
   "idea": "Sort the meetings by start time. After that, any clash must be between neighbours: if a meeting starts before the previous one ends, they overlap. One pass over the sorted list is enough.",
   "approaches": [
    {
     "name": "Compare every pair",
     "idea": "Check each meeting against every other for overlap.",
     "time": "O(n^2)",
     "space": "O(1)"
    },
    {
     "name": "Sort, then compare neighbours",
     "idea": "Sort by start time. Return False if any meeting starts before the one before it ends.",
     "time": "O(n log n)",
     "space": "O(1) beyond the sort"
    }
   ],
   "starter": "def can_attend_meetings(intervals: list[list[int]]) -> bool:\n    # Each interval is [start, end]. Return True if none of them overlap.\n    pass\n",
   "solution": "def can_attend_meetings(intervals: list[list[int]]) -> bool:\n    ordered = sorted(intervals)\n    for prev, cur in zip(ordered, ordered[1:]):\n        if cur[0] < prev[1]:  # starts before the last one ended\n            return False\n    return True\n",
   "tests": "\nCASES = [\n    (\"Overlap in the middle\", lambda: expect(can_attend_meetings([[0, 30], [5, 10], [15, 20]]), False, \"overlapping meetings\")),\n    (\"No overlap\", lambda: expect(can_attend_meetings([[7, 10], [2, 4]]), True, \"two separate meetings\")),\n    (\"No meetings\", lambda: expect(can_attend_meetings([]), True, \"can_attend_meetings([])\")),\n    (\"One meeting\", lambda: expect(can_attend_meetings([[1, 5]]), True, \"one meeting\")),\n    (\"Touching ends are fine\", lambda: expect(can_attend_meetings([[1, 5], [5, 8]]), True, \"[1, 5] then [5, 8]\")),\n    (\"Unsorted input with a clash\", lambda: expect(can_attend_meetings([[10, 12], [1, 3], [2, 4]]), False, \"clash after sorting\")),\n    (\"One meeting inside another\", lambda: expect(can_attend_meetings([[1, 10], [3, 4]]), False, \"nested\")),\n    (\"Large list, back to back\", lambda: expect(can_attend_meetings([[i, i + 1] for i in range(100_000)]), True, \"100,000 back-to-back meetings\")),\n    (\"Large list, one clash at the end\", lambda: expect(can_attend_meetings([[i, i + 1] for i in range(100_000)] + [[99_999, 100_002]]), False, \"clash at the end\")),\n]\n",
   "traps": [
    "Skipping the sort. Meetings aren't given in order, so comparing neighbours of the raw list misses clashes.",
    "Using <= and calling a meeting that starts exactly when the last ends a clash. Touching ends are allowed.",
    "Sorting by end time instead of start time. The neighbour check only works when the list is ordered by start."
   ],
   "followups": [
    {
     "q": "What if you need the number of rooms instead?",
     "a": "That is Meeting Rooms II: sort the starts and ends separately and sweep, or keep a min-heap of end times."
    },
    {
     "q": "Why is checking only neighbours enough after sorting?",
     "a": "If a meeting overlapped something further along, it would also overlap the meeting right after it in start order."
    },
    {
     "q": "Can you beat O(n log n)?",
     "a": "Not in general, since the sort dominates. With small bounded times, a counting array gives O(n + range)."
    }
   ],
   "flashcards": [
    {
     "front": "Meeting Rooms: what do you sort by?",
     "back": "Start time."
    },
    {
     "front": "Meeting Rooms: when do two sorted neighbours overlap?",
     "back": "When the later one starts before the earlier one ends."
    },
    {
     "front": "Meeting Rooms: does [1, 5] clash with [5, 8]?",
     "back": "No. Touching ends are allowed."
    }
   ],
   "related": [
    "meeting-rooms-ii",
    "merge-intervals",
    "non-overlapping-intervals"
   ],
   "video": "PaJxqZVPhbg",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "canAttendMeetings",
     "params": [
      "intervals: List[List[int]]"
     ],
     "returns": "bool",
     "examples": [
      [
       "[[0,30],[5,10],[15,20]]"
      ],
      [
       "[[7,10],[2,4]]"
      ]
     ]
    },
    "starter": "class Solution:\n    def canAttendMeetings(self, intervals: List[List[int]]) -> bool:\n        \n",
    "shim": "if 'can_attend_meetings' not in globals():\n    def can_attend_meetings(*args, **kwargs):\n        return Solution().canAttendMeetings(*args, **kwargs)\n",
    "reference": "_reference_can_attend_meetings = can_attend_meetings\nclass Solution:\n    def canAttendMeetings(self, *args, **kwargs):\n        return _reference_can_attend_meetings(*args, **kwargs)\n",
    "solution": "def can_attend_meetings(intervals: list[list[int]]) -> bool:\n    ordered = sorted(intervals)\n    for prev, cur in zip(ordered, ordered[1:]):\n        if cur[0] < prev[1]:  # starts before the last one ended\n            return False\n    return True\n\n\nclass Solution:\n    def canAttendMeetings(self, intervals: List[List[int]]) -> bool:\n        return can_attend_meetings(intervals)\n",
    "js": "/**\n * @param {number[][]} intervals\n * @return {boolean}\n */\nvar canAttendMeetings = function(intervals) {\n    \n};\n",
    "java": "class Solution {\n    public boolean canAttendMeetings(int[][] intervals) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "insert-interval",
   "number": 57,
   "title": "Insert Interval",
   "difficulty": "Medium",
   "pattern": "intervals",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/insert-interval/",
   "summary": "You have a sorted list of non-overlapping ranges and one new range. Add the new range, merging it with anything it overlaps, and return the list, still sorted.",
   "cues": [
    "sorted, non-overlapping intervals",
    "insert one more and merge",
    "return the updated list"
   ],
   "idea": "The list is already sorted, so walk it once in three parts. First copy every interval that ends before the new one starts. Then merge every interval that overlaps the new one into it. Finally copy the rest.",
   "approaches": [
    {
     "name": "Append, sort, merge",
     "idea": "Add the new interval to the list, sort, then run the usual merge.",
     "time": "O(n log n)",
     "space": "O(n)"
    },
    {
     "name": "One pass in three phases",
     "idea": "Copy intervals ending before the new one. Widen the new one to cover each overlapping interval. Copy the intervals starting after it ends.",
     "time": "O(n)",
     "space": "O(n)"
    }
   ],
   "starter": "def insert(intervals: list[list[int]], new_interval: list[int]) -> list[list[int]]:\n    # intervals is sorted and has no overlaps. Return it with new_interval added and merged.\n    pass\n",
   "solution": "def insert(intervals: list[list[int]], new_interval: list[int]) -> list[list[int]]:\n    result = []\n    start, end = new_interval\n    i, n = 0, len(intervals)\n    while i < n and intervals[i][1] < start:  # entirely before the new one\n        result.append(intervals[i])\n        i += 1\n    while i < n and intervals[i][0] <= end:  # overlaps the new one\n        start = min(start, intervals[i][0])\n        end = max(end, intervals[i][1])\n        i += 1\n    result.append([start, end])\n    result.extend(intervals[i:])  # entirely after\n    return result\n",
   "tests": "\nCASES = [\n    (\"Merges with one interval\", lambda: expect(insert([[1, 3], [6, 9]], [2, 5]), [[1, 5], [6, 9]], \"insert([[1, 3], [6, 9]], [2, 5])\")),\n    (\"Swallows several intervals\", lambda: expect(insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]), [[1, 2], [3, 10], [12, 16]], \"swallows three\")),\n    (\"Empty list\", lambda: expect(insert([], [5, 7]), [[5, 7]], \"insert([], [5, 7])\")),\n    (\"Goes at the start\", lambda: expect(insert([[4, 6]], [1, 2]), [[1, 2], [4, 6]], \"before everything\")),\n    (\"Goes at the end\", lambda: expect(insert([[1, 2]], [4, 6]), [[1, 2], [4, 6]], \"after everything\")),\n    (\"Goes in a gap\", lambda: expect(insert([[1, 2], [8, 9]], [4, 5]), [[1, 2], [4, 5], [8, 9]], \"between\")),\n    (\"Touching ends merge\", lambda: expect(insert([[1, 3], [6, 9]], [3, 6]), [[1, 9]], \"touches both sides\")),\n    (\"New one inside an existing one\", lambda: expect(insert([[1, 10]], [3, 4]), [[1, 10]], \"contained\")),\n    (\"Large list\", lambda: expect(insert([[i * 2, i * 2 + 1] for i in range(50_000)], [1, 99_998]), [[0, 99_999]], \"joins all 50,000 ranges\")),\n]\n",
   "traps": [
    "Using < instead of <= when testing for overlap, so intervals that touch at one point aren't merged.",
    "Appending the new interval inside the merge loop, or forgetting to append it at all when nothing overlaps.",
    "Forgetting to widen both sides: take the min of the starts and the max of the ends."
   ],
   "followups": [
    {
     "q": "Could you use binary search?",
     "a": "Yes, to find where the overlapping part begins and ends, but copying the result is O(n) anyway, so the total stays O(n)."
    },
    {
     "q": "What if the input isn't sorted?",
     "a": "Sort first, or use the general merge approach: append the new one and merge. That costs O(n log n)."
    },
    {
     "q": "How does this relate to Merge Intervals?",
     "a": "Same overlap test and same widening. Here the sorted order lets you skip the sort."
    }
   ],
   "flashcards": [
    {
     "front": "Insert Interval: the three phases of the walk?",
     "back": "Copy those ending before, merge those overlapping, copy those starting after."
    },
    {
     "front": "Insert Interval: how do two ranges overlap?",
     "back": "The first's start is at most the second's end, and the second's start is at most the first's end."
    },
    {
     "front": "Insert Interval: when merging, what is the new range?",
     "back": "Smallest start and largest end of everything merged."
    },
    {
     "front": "Insert Interval: time complexity?",
     "back": "O(n), one pass, because the input is sorted."
    }
   ],
   "related": [
    "merge-intervals",
    "non-overlapping-intervals",
    "meeting-rooms"
   ],
   "video": "A8NUOmlwOlM",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "insert",
     "params": [
      "intervals: List[List[int]]",
      "newInterval: List[int]"
     ],
     "returns": "List[List[int]]",
     "examples": [
      [
       "[[1,3],[6,9]]",
       "[2,5]"
      ],
      [
       "[[1,2],[3,5],[6,7],[8,10],[12,16]]",
       "[4,8]"
      ]
     ]
    },
    "starter": "class Solution:\n    def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:\n        \n",
    "shim": "if 'insert' not in globals():\n    def insert(*args, **kwargs):\n        return Solution().insert(*args, **kwargs)\n",
    "reference": "_reference_insert = insert\nclass Solution:\n    def insert(self, *args, **kwargs):\n        return _reference_insert(*args, **kwargs)\n",
    "solution": "def insert(intervals: list[list[int]], new_interval: list[int]) -> list[list[int]]:\n    result = []\n    start, end = new_interval\n    i, n = 0, len(intervals)\n    while i < n and intervals[i][1] < start:  # entirely before the new one\n        result.append(intervals[i])\n        i += 1\n    while i < n and intervals[i][0] <= end:  # overlaps the new one\n        start = min(start, intervals[i][0])\n        end = max(end, intervals[i][1])\n        i += 1\n    result.append([start, end])\n    result.extend(intervals[i:])  # entirely after\n    return result\n\n\nclass Solution:\n    def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:\n        return insert(intervals, newInterval)\n",
    "js": "/**\n * @param {number[][]} intervals\n * @param {number[]} newInterval\n * @return {number[][]}\n */\nvar insert = function(intervals, newInterval) {\n    \n};\n",
    "java": "class Solution {\n    public int[][] insert(int[][] intervals, int[] newInterval) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "merge-intervals",
   "number": 56,
   "title": "Merge Intervals",
   "difficulty": "Medium",
   "pattern": "intervals",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/merge-intervals/",
   "summary": "Given a list of ranges in any order, merge every group of overlapping ranges and return the resulting non-overlapping ranges.",
   "cues": [
    "combine overlapping ranges",
    "intervals in no particular order",
    "return the merged list"
   ],
   "idea": "Sort by start. Then overlapping ranges sit next to each other. Keep a current merged range; if the next one starts at or before its end, stretch the end, otherwise finish the current one and start a new one.",
   "approaches": [
    {
     "name": "Merge repeatedly until nothing changes",
     "idea": "Compare every pair, merge any that overlap, and repeat until no merge happens.",
     "time": "O(n^2) or worse",
     "space": "O(n)"
    },
    {
     "name": "Sort, then sweep",
     "idea": "Sort by start. Walk the list, extending the last merged range's end when the next range overlaps it, or appending a new range when it doesn't.",
     "time": "O(n log n)",
     "space": "O(n) for the output"
    }
   ],
   "starter": "def merge(intervals: list[list[int]]) -> list[list[int]]:\n    # Return the merged, non-overlapping intervals, sorted by start.\n    pass\n",
   "solution": "def merge(intervals: list[list[int]]) -> list[list[int]]:\n    merged = []\n    for start, end in sorted(intervals):\n        if merged and start <= merged[-1][1]:  # overlaps the last one\n            merged[-1][1] = max(merged[-1][1], end)\n        else:\n            merged.append([start, end])\n    return merged\n",
   "tests": "\nCASES = [\n    (\"Some overlap, one apart\", lambda: expect(merge([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]], \"mixed\")),\n    (\"Touching ranges merge\", lambda: expect(merge([[1, 4], [4, 5]]), [[1, 5]], \"[1, 4] and [4, 5]\")),\n    (\"Empty list\", lambda: expect(merge([]), [], \"merge([])\")),\n    (\"One interval\", lambda: expect(merge([[2, 3]]), [[2, 3]], \"merge([[2, 3]])\")),\n    (\"Unsorted input\", lambda: expect(merge([[8, 10], [1, 3], [2, 6]]), [[1, 6], [8, 10]], \"unsorted\")),\n    (\"One range holds the others\", lambda: expect(merge([[1, 10], [2, 3], [4, 5]]), [[1, 10]], \"nested\")),\n    (\"Does not shrink the end\", lambda: expect(merge([[1, 10], [2, 3]]), [[1, 10]], \"later range ends earlier\")),\n    (\"Identical ranges\", lambda: expect(merge([[1, 2], [1, 2], [1, 2]]), [[1, 2]], \"duplicates\")),\n    (\"Large input chains into one\", lambda: expect(merge([[i, i + 2] for i in range(100_000)]), [[0, 100_001]], \"100,000 overlapping ranges\")),\n]\n",
   "traps": [
    "Setting the merged end to the new range's end instead of the larger of the two. A range inside the last one would shrink it.",
    "Not sorting first. Overlapping ranges aren't guaranteed to be neighbours otherwise.",
    "Using < so that ranges which touch (like [1, 4] and [4, 5]) are left separate, when the usual rule is to merge them."
   ],
   "followups": [
    {
     "q": "What if the intervals are already sorted?",
     "a": "Skip the sort and the whole thing is O(n)."
    },
    {
     "q": "What if you only want the total length covered?",
     "a": "Merge, then sum end - start over the merged ranges."
    },
    {
     "q": "How would you handle a stream of intervals arriving over time?",
     "a": "Keep them in a sorted structure such as a balanced tree, and merge with neighbours on insert."
    }
   ],
   "flashcards": [
    {
     "front": "Merge Intervals: what do you sort by?",
     "back": "Start."
    },
    {
     "front": "Merge Intervals: when does the next range overlap the last merged one?",
     "back": "When its start is at most the merged range's end."
    },
    {
     "front": "Merge Intervals: how do you update the end on overlap?",
     "back": "Take the larger of the two ends."
    },
    {
     "front": "Cue: 'overlapping ranges' in any order",
     "back": "Sort by start, then sweep once."
    }
   ],
   "related": [
    "insert-interval",
    "meeting-rooms",
    "non-overlapping-intervals"
   ],
   "video": "44H3cEC2fFM",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "merge",
     "params": [
      "intervals: List[List[int]]"
     ],
     "returns": "List[List[int]]",
     "examples": [
      [
       "[[1,3],[2,6],[8,10],[15,18]]"
      ],
      [
       "[[1,4],[4,5]]"
      ],
      [
       "[[4,7],[1,4]]"
      ]
     ]
    },
    "starter": "class Solution:\n    def merge(self, intervals: List[List[int]]) -> List[List[int]]:\n        \n",
    "shim": "if 'merge' not in globals():\n    def merge(*args, **kwargs):\n        return Solution().merge(*args, **kwargs)\n",
    "reference": "_reference_merge = merge\nclass Solution:\n    def merge(self, *args, **kwargs):\n        return _reference_merge(*args, **kwargs)\n",
    "solution": "def merge(intervals: list[list[int]]) -> list[list[int]]:\n    merged = []\n    for start, end in sorted(intervals):\n        if merged and start <= merged[-1][1]:  # overlaps the last one\n            merged[-1][1] = max(merged[-1][1], end)\n        else:\n            merged.append([start, end])\n    return merged\n\n\nclass Solution:\n    def merge(self, intervals: List[List[int]]) -> List[List[int]]:\n        return merge(intervals)\n",
    "js": "/**\n * @param {number[][]} intervals\n * @return {number[][]}\n */\nvar merge = function(intervals) {\n    \n};\n",
    "java": "class Solution {\n    public int[][] merge(int[][] intervals) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "non-overlapping-intervals",
   "number": 435,
   "title": "Non-overlapping Intervals",
   "difficulty": "Medium",
   "pattern": "intervals",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/non-overlapping-intervals/",
   "summary": "Given a list of ranges, return the fewest ranges you must remove so that no two of the remaining ones overlap. Ranges that only touch at an end are fine.",
   "cues": [
    "minimum number to remove",
    "no two may overlap",
    "keep as many ranges as possible"
   ],
   "idea": "Removing the fewest is the same as keeping the most. Sort by end time and keep a range whenever it starts at or after the end of the last kept one. Finishing early leaves the most room for the rest, so picking the earliest end is always safe.",
   "approaches": [
    {
     "name": "Try every subset to remove",
     "idea": "Check each combination of ranges to drop and find the smallest one that leaves no overlaps.",
     "time": "O(2^n * n)",
     "space": "O(n)"
    },
    {
     "name": "Greedy by earliest end",
     "idea": "Sort by end. Walk the list, keeping a range if it starts at or after the last kept end; otherwise count one removal.",
     "time": "O(n log n)",
     "space": "O(1) beyond the sort"
    }
   ],
   "starter": "def erase_overlap_intervals(intervals: list[list[int]]) -> int:\n    # Return the minimum number of intervals to remove so the rest don't overlap.\n    pass\n",
   "solution": "def erase_overlap_intervals(intervals: list[list[int]]) -> int:\n    removed = 0\n    last_end = float(\"-inf\")\n    for start, end in sorted(intervals, key=lambda iv: iv[1]):\n        if start >= last_end:\n            last_end = end  # keep it\n        else:\n            removed += 1  # overlaps the one we kept, which ends no later\n    return removed\n",
   "tests": "\nCASES = [\n    (\"Remove one\", lambda: expect(erase_overlap_intervals([[1, 2], [2, 3], [3, 4], [1, 3]]), 1, \"drop [1, 3]\")),\n    (\"All the same\", lambda: expect(erase_overlap_intervals([[1, 2], [1, 2], [1, 2]]), 2, \"three copies\")),\n    (\"Already fine\", lambda: expect(erase_overlap_intervals([[1, 2], [2, 3]]), 0, \"touching only\")),\n    (\"Empty list\", lambda: expect(erase_overlap_intervals([]), 0, \"erase_overlap_intervals([])\")),\n    (\"One long range over many short\", lambda: expect(erase_overlap_intervals([[0, 100], [1, 2], [3, 4], [5, 6]]), 1, \"drop the long one\")),\n    (\"Sorting by start would fail here\", lambda: expect(erase_overlap_intervals([[1, 100], [11, 22], [1, 11], [2, 12]]), 2, \"keep [1, 11] and [11, 22]\")),\n    (\"Negative values\", lambda: expect(erase_overlap_intervals([[-5, -2], [-3, 0], [-1, 1]]), 1, \"negative ranges\")),\n    (\"Large list of overlaps\", lambda: expect(erase_overlap_intervals([[i, i + 2] for i in range(100_000)]), 50_000, \"every other range kept\")),\n]\n",
   "traps": [
    "Sorting by start time. A long early range then blocks many short ones. Sort by end time.",
    "Using > to test for overlap, so ranges that touch (like [1, 2] and [2, 3]) get counted as overlapping.",
    "Counting overlapping pairs instead of ranges to remove. One range can overlap several others and still be one removal."
   ],
   "followups": [
    {
     "q": "Why is earliest end the right greedy choice?",
     "a": "Of all ranges that could come next, the one ending first leaves the most room afterwards. Any other choice can be swapped for it without losing a range."
    },
    {
     "q": "How is this related to activity selection?",
     "a": "It is the same problem: keep the maximum number of non-overlapping ranges. The answer here is n minus that maximum."
    },
    {
     "q": "What if each range had a weight and you wanted the best total?",
     "a": "Greedy no longer works. Use dynamic programming over ranges sorted by end, with binary search for the last compatible range (weighted interval scheduling)."
    }
   ],
   "flashcards": [
    {
     "front": "Non-overlapping Intervals: what do you sort by?",
     "back": "End time."
    },
    {
     "front": "Non-overlapping Intervals: when do you keep a range?",
     "back": "When its start is at or after the end of the last kept range."
    },
    {
     "front": "Non-overlapping Intervals: what is the answer in terms of what you keep?",
     "back": "n minus the maximum number of non-overlapping ranges."
    },
    {
     "front": "Cue: 'fewest to remove so none overlap'",
     "back": "Greedy: sort by end and keep the earliest finishers."
    }
   ],
   "related": [
    "merge-intervals",
    "meeting-rooms",
    "meeting-rooms-ii"
   ],
   "video": "nONCGxWoUfM",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "eraseOverlapIntervals",
     "params": [
      "intervals: List[List[int]]"
     ],
     "returns": "int",
     "examples": [
      [
       "[[1,2],[2,3],[3,4],[1,3]]"
      ],
      [
       "[[1,2],[1,2],[1,2]]"
      ],
      [
       "[[1,2],[2,3]]"
      ]
     ]
    },
    "starter": "class Solution:\n    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:\n        \n",
    "shim": "if 'erase_overlap_intervals' not in globals():\n    def erase_overlap_intervals(*args, **kwargs):\n        return Solution().eraseOverlapIntervals(*args, **kwargs)\n",
    "reference": "_reference_erase_overlap_intervals = erase_overlap_intervals\nclass Solution:\n    def eraseOverlapIntervals(self, *args, **kwargs):\n        return _reference_erase_overlap_intervals(*args, **kwargs)\n",
    "solution": "def erase_overlap_intervals(intervals: list[list[int]]) -> int:\n    removed = 0\n    last_end = float(\"-inf\")\n    for start, end in sorted(intervals, key=lambda iv: iv[1]):\n        if start >= last_end:\n            last_end = end  # keep it\n        else:\n            removed += 1  # overlaps the one we kept, which ends no later\n    return removed\n\n\nclass Solution:\n    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:\n        return erase_overlap_intervals(intervals)\n",
    "js": "/**\n * @param {number[][]} intervals\n * @return {number}\n */\nvar eraseOverlapIntervals = function(intervals) {\n    \n};\n",
    "java": "class Solution {\n    public int eraseOverlapIntervals(int[][] intervals) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "meeting-rooms-ii",
   "number": 253,
   "title": "Meeting Rooms II",
   "difficulty": "Medium",
   "pattern": "intervals",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": true,
   "url": "https://leetcode.com/problems/meeting-rooms-ii/",
   "summary": "Given a list of meeting time ranges, return the smallest number of rooms needed so that no two overlapping meetings share a room. A meeting may start the moment another ends.",
   "cues": [
    "minimum number of rooms",
    "how many overlap at the same time",
    "list of [start, end] pairs"
   ],
   "idea": "The rooms you need equal the most meetings running at one moment. Sort by start, and keep a min-heap of end times for rooms in use. Before adding a meeting, free any room whose meeting has already ended; the heap's size afterwards is the rooms in use.",
   "approaches": [
    {
     "name": "Check each meeting against every room",
     "idea": "For each meeting in start order, scan the rooms for one that is free; otherwise open a new room.",
     "time": "O(n * rooms)",
     "space": "O(rooms)"
    },
    {
     "name": "Sort plus a min-heap of end times",
     "idea": "Sort by start. Pop the earliest end if it is at or before the new start, then push the new end. Track the biggest heap size.",
     "time": "O(n log n)",
     "space": "O(n)"
    },
    {
     "name": "Two sorted lists, sweep",
     "idea": "Sort starts and ends separately. Walk the starts; when a start comes before the next end, a room is added, otherwise one is reused.",
     "time": "O(n log n)",
     "space": "O(n)"
    }
   ],
   "starter": "def min_meeting_rooms(intervals: list[list[int]]) -> int:\n    # Each interval is [start, end]. Return the fewest rooms that fit them all.\n    pass\n",
   "solution": "import heapq\n\n\ndef min_meeting_rooms(intervals: list[list[int]]) -> int:\n    ends = []  # min-heap: when each busy room becomes free\n    rooms = 0\n    for start, end in sorted(intervals):\n        if ends and ends[0] <= start:\n            heapq.heapreplace(ends, end)  # reuse the room that frees up first\n        else:\n            heapq.heappush(ends, end)  # need another room\n        rooms = max(rooms, len(ends))\n    return rooms\n",
   "tests": "\nCASES = [\n    (\"Two rooms\", lambda: expect(min_meeting_rooms([[0, 30], [5, 10], [15, 20]]), 2, \"one long meeting plus two short\")),\n    (\"One room is enough\", lambda: expect(min_meeting_rooms([[7, 10], [2, 4]]), 1, \"separate meetings\")),\n    (\"No meetings\", lambda: expect(min_meeting_rooms([]), 0, \"min_meeting_rooms([])\")),\n    (\"Touching meetings share a room\", lambda: expect(min_meeting_rooms([[1, 5], [5, 8], [8, 10]]), 1, \"back to back\")),\n    (\"All at the same time\", lambda: expect(min_meeting_rooms([[1, 4], [1, 4], [1, 4]]), 3, \"three at once\")),\n    (\"Unsorted input\", lambda: expect(min_meeting_rooms([[10, 20], [1, 12], [11, 15]]), 3, \"three overlap around 11 to 12\")),\n    (\"Nested meetings\", lambda: expect(min_meeting_rooms([[1, 10], [2, 9], [3, 8]]), 3, \"nested\")),\n    (\"Large list, 100 at a time\", lambda: expect(min_meeting_rooms([[i // 100, i // 100 + 1] for i in range(100_000)]), 100, \"1,000 slots of 100 meetings\")),\n]\n",
   "traps": [
    "Reusing a room when the earliest end is after the new start. Free it only when end <= start, since meetings may touch.",
    "Sorting by end time. Process meetings in order of start so the heap holds the rooms that are busy right now.",
    "Returning the final heap size instead of the largest size seen. Rooms free up over time, so track the maximum."
   ],
   "followups": [
    {
     "q": "Can you do it without a heap?",
     "a": "Yes. Sort starts and ends separately, then sweep with two pointers, counting a new room whenever a start comes before the next end."
    },
    {
     "q": "How would you also say which room each meeting gets?",
     "a": "Keep (end, room id) in the heap, and give a new meeting the room id of the entry you pop, or a fresh id if none is free."
    },
    {
     "q": "What does this reduce to if you only need to know whether any overlap exists?",
     "a": "That is Meeting Rooms: sort and compare neighbours, O(n log n) with no heap."
    }
   ],
   "flashcards": [
    {
     "front": "Meeting Rooms II: what does the heap hold?",
     "back": "The end times of meetings currently using a room, smallest on top."
    },
    {
     "front": "Meeting Rooms II: when can a new meeting reuse a room?",
     "back": "When the earliest end time is at or before the new start."
    },
    {
     "front": "Meeting Rooms II: what is the answer?",
     "back": "The largest number of meetings running at once, which is the biggest heap size."
    },
    {
     "front": "Cue: 'minimum rooms or machines needed'",
     "back": "Sort by start and keep a min-heap of end times (or sweep sorted starts and ends)."
    }
   ],
   "related": [
    "meeting-rooms",
    "merge-intervals",
    "non-overlapping-intervals"
   ],
   "video": "FdzJmTCVyJU",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "minMeetingRooms",
     "params": [
      "intervals: List[List[int]]"
     ],
     "returns": "int",
     "examples": [
      [
       "[[0,30],[5,10],[15,20]]"
      ],
      [
       "[[7,10],[2,4]]"
      ]
     ]
    },
    "starter": "class Solution:\n    def minMeetingRooms(self, intervals: List[List[int]]) -> int:\n        \n",
    "shim": "if 'min_meeting_rooms' not in globals():\n    def min_meeting_rooms(*args, **kwargs):\n        return Solution().minMeetingRooms(*args, **kwargs)\n",
    "reference": "_reference_min_meeting_rooms = min_meeting_rooms\nclass Solution:\n    def minMeetingRooms(self, *args, **kwargs):\n        return _reference_min_meeting_rooms(*args, **kwargs)\n",
    "solution": "import heapq\n\n\ndef min_meeting_rooms(intervals: list[list[int]]) -> int:\n    ends = []  # min-heap: when each busy room becomes free\n    rooms = 0\n    for start, end in sorted(intervals):\n        if ends and ends[0] <= start:\n            heapq.heapreplace(ends, end)  # reuse the room that frees up first\n        else:\n            heapq.heappush(ends, end)  # need another room\n        rooms = max(rooms, len(ends))\n    return rooms\n\n\nclass Solution:\n    def minMeetingRooms(self, intervals: List[List[int]]) -> int:\n        return min_meeting_rooms(intervals)\n",
    "js": "/**\n * @param {number[][]} intervals\n * @return {number}\n */\nvar minMeetingRooms = function(intervals) {\n    \n};\n",
    "java": "class Solution {\n    public int minMeetingRooms(int[][] intervals) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "rotate-image",
   "number": 48,
   "title": "Rotate Image",
   "difficulty": "Medium",
   "pattern": "matrix",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/rotate-image/",
   "summary": "Rotate a square grid of numbers a quarter turn clockwise, changing the grid itself instead of making a new one.",
   "cues": [
    "rotate a square matrix",
    "do it in place",
    "no second matrix allowed"
   ],
   "idea": "A clockwise quarter turn is the same as flipping the grid over its main diagonal (transpose) and then reversing each row. Both steps work in place.",
   "approaches": [
    {
     "name": "Build a new rotated grid",
     "idea": "The cell at row r, column c goes to row c, column n - 1 - r in a fresh matrix. Copy the result back.",
     "time": "O(n^2)",
     "space": "O(n^2)"
    },
    {
     "name": "Transpose, then reverse each row",
     "idea": "Swap matrix[r][c] with matrix[c][r] for c > r, then reverse every row. All changes happen in the original grid.",
     "time": "O(n^2)",
     "space": "O(1)"
    }
   ],
   "starter": "def rotate(matrix: list[list[int]]) -> None:\n    # Rotate the square matrix 90 degrees clockwise by changing it. Return nothing.\n    pass\n",
   "solution": "def rotate(matrix: list[list[int]]) -> None:\n    n = len(matrix)\n    for r in range(n):\n        for c in range(r + 1, n):\n            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]  # transpose\n    for row in matrix:\n        row.reverse()\n",
   "tests": "\ndef _run(m):\n    out = rotate(m)\n    expect(out, None, \"return value of rotate\")\n    return m\n\n\nCASES = [\n    (\"Three by three\", lambda: expect(_run([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [[7, 4, 1], [8, 5, 2], [9, 6, 3]], \"3 by 3\")),\n    (\"Four by four\", lambda: expect(_run([[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]]), [[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]], \"4 by 4\")),\n    (\"One cell\", lambda: expect(_run([[7]]), [[7]], \"1 by 1\")),\n    (\"Two by two\", lambda: expect(_run([[1, 2], [3, 4]]), [[3, 1], [4, 2]], \"2 by 2\")),\n    (\"Same row objects are kept\", lambda: _same_rows()),\n    (\"Four turns return the start\", lambda: _four_turns()),\n    (\"Large grid, 300 by 300\", lambda: _large()),\n]\n\n\ndef _same_rows():\n    m = [[1, 2], [3, 4]]\n    rows = [id(r) for r in m]\n    rotate(m)\n    expect([id(r) for r in m], rows, \"row objects after rotating in place\")\n\n\ndef _four_turns():\n    m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\n    for _ in range(4):\n        rotate(m)\n    expect(m, [[1, 2, 3], [4, 5, 6], [7, 8, 9]], \"matrix after 4 rotations\")\n\n\ndef _large():\n    n = 300\n    m = [[r * n + c for c in range(n)] for r in range(n)]\n    rotate(m)\n    expect([m[0][0], m[0][n - 1], m[n - 1][0], m[n - 1][n - 1]], [(n - 1) * n, 0, (n - 1) * n + n - 1, n - 1], \"corners after rotating\")\n",
   "traps": [
    "Transposing the whole grid by swapping every pair, which swaps each pair twice and changes nothing. Swap only where c > r.",
    "Reversing the columns or the order of rows instead of reversing each row. That gives a counterclockwise turn or a mirror image.",
    "Assigning a new list to matrix inside the function. The caller's grid is unchanged; change the cells or rows in place."
   ],
   "followups": [
    {
     "q": "How would you rotate counterclockwise?",
     "a": "Transpose, then reverse each column; or reverse each row first, then transpose."
    },
    {
     "q": "Is there a one-pass way?",
     "a": "Yes: rotate four cells at a time, moving each ring from the outside in. It is also O(n^2) time and O(1) space but harder to write."
    },
    {
     "q": "What about a non-square grid?",
     "a": "You can't do it in place, because the shape changes from m by n to n by m. Build a new grid."
    }
   ],
   "flashcards": [
    {
     "front": "Rotate Image: clockwise rotation as two simple steps?",
     "back": "Transpose the matrix, then reverse every row."
    },
    {
     "front": "Rotate Image: where does matrix[r][c] end up after a clockwise turn?",
     "back": "At row c, column n - 1 - r."
    },
    {
     "front": "Rotate Image: why does the transpose loop start at c = r + 1?",
     "back": "Each pair must be swapped once; swapping twice undoes it."
    },
    {
     "front": "Rotate Image: extra space for the in-place method?",
     "back": "O(1)."
    }
   ],
   "related": [
    "spiral-matrix",
    "set-matrix-zeroes",
    "search-a-2d-matrix"
   ],
   "video": "fMSJSS7eO1w",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "rotate",
     "params": [
      "matrix: List[List[int]]"
     ],
     "returns": "None",
     "examples": [
      [
       "[[1,2,3],[4,5,6],[7,8,9]]"
      ],
      [
       "[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]"
      ]
     ],
     "inplace": 0
    },
    "starter": "# Do not return anything, modify matrix in-place instead.\n\nclass Solution:\n    def rotate(self, matrix: List[List[int]]) -> None:\n        \n",
    "shim": "if 'rotate' not in globals():\n    def rotate(*args, **kwargs):\n        return Solution().rotate(*args, **kwargs)\n",
    "reference": "_reference_rotate = rotate\nclass Solution:\n    def rotate(self, *args, **kwargs):\n        return _reference_rotate(*args, **kwargs)\n",
    "solution": "def rotate(matrix: list[list[int]]) -> None:\n    n = len(matrix)\n    for r in range(n):\n        for c in range(r + 1, n):\n            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]  # transpose\n    for row in matrix:\n        row.reverse()\n\n\nclass Solution:\n    def rotate(self, matrix: List[List[int]]) -> None:\n        return rotate(matrix)\n",
    "js": "/**\n * @param {number[][]} matrix\n * @return {void} Do not return anything, modify the input in-place instead.\n */\nvar rotate = function(matrix) {\n    \n};\n",
    "java": "class Solution {\n    public void rotate(int[][] matrix) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "spiral-matrix",
   "number": 54,
   "title": "Spiral Matrix",
   "difficulty": "Medium",
   "pattern": "matrix",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/spiral-matrix/",
   "summary": "Given a grid of numbers, return all of them in spiral order: across the top row, down the right side, back along the bottom, up the left side, then inward.",
   "cues": [
    "walk a grid in a spiral",
    "go right, down, left, up, repeat",
    "rows and columns may not be square"
   ],
   "idea": "Keep four boundaries: top, bottom, left and right. Walk the top row and move the top boundary down; walk the right column and move the right boundary in; and so on. After the top and right sides, check that rows and columns remain before walking back, or you will repeat cells.",
   "approaches": [
    {
     "name": "Walk with a visited grid and turn on a wall",
     "idea": "Move in the current direction; turn clockwise when the next cell is outside the grid or already visited.",
     "time": "O(m * n)",
     "space": "O(m * n)"
    },
    {
     "name": "Shrinking boundaries",
     "idea": "Track top, bottom, left, right. Take each side in turn, shrink that boundary, and stop when they cross.",
     "time": "O(m * n)",
     "space": "O(1) beyond the output"
    }
   ],
   "starter": "def spiral_order(matrix: list[list[int]]) -> list[int]:\n    # Return every value in clockwise spiral order, starting at the top-left cell.\n    pass\n",
   "solution": "def spiral_order(matrix: list[list[int]]) -> list[int]:\n    if not matrix or not matrix[0]:\n        return []\n    top, bottom = 0, len(matrix) - 1\n    left, right = 0, len(matrix[0]) - 1\n    out = []\n    while top <= bottom and left <= right:\n        for c in range(left, right + 1):\n            out.append(matrix[top][c])\n        top += 1\n        for r in range(top, bottom + 1):\n            out.append(matrix[r][right])\n        right -= 1\n        if top <= bottom:  # a row is left to walk back along\n            for c in range(right, left - 1, -1):\n                out.append(matrix[bottom][c])\n            bottom -= 1\n        if left <= right:  # a column is left to walk up\n            for r in range(bottom, top - 1, -1):\n                out.append(matrix[r][left])\n            left += 1\n    return out\n",
   "tests": "\nCASES = [\n    (\"Three by three\", lambda: expect(spiral_order([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [1, 2, 3, 6, 9, 8, 7, 4, 5], \"3 by 3\")),\n    (\"Three by four\", lambda: expect(spiral_order([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]), [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7], \"3 by 4\")),\n    (\"Single row\", lambda: expect(spiral_order([[1, 2, 3]]), [1, 2, 3], \"one row\")),\n    (\"Single column\", lambda: expect(spiral_order([[1], [2], [3]]), [1, 2, 3], \"one column\")),\n    (\"One cell\", lambda: expect(spiral_order([[5]]), [5], \"one cell\")),\n    (\"Empty matrix\", lambda: expect(spiral_order([]), [], \"spiral_order([])\")),\n    (\"Tall grid\", lambda: expect(spiral_order([[1, 2], [3, 4], [5, 6], [7, 8]]), [1, 2, 4, 6, 8, 7, 5, 3], \"4 by 2\")),\n    (\"Large grid visits each cell once\", lambda: _large()),\n]\n\n\ndef _large():\n    m = [[r * 200 + c for c in range(200)] for r in range(150)]\n    got = spiral_order(m)\n    expect(len(got), 30_000, \"length of spiral for 150 by 200\")\n    expect(sorted(got), list(range(30_000)), \"every cell exactly once\")\n    expect(got[:3], [0, 1, 2], \"starts along the top\")\n",
   "traps": [
    "Repeating cells in a single row or a single column. After the top and right sides, check that rows and columns remain before walking back.",
    "Updating a boundary too early or too late, so a side is walked with the wrong start or end.",
    "Assuming the grid is square. Test with a tall one, a wide one, and a single row."
   ],
   "followups": [
    {
     "q": "How would you fill an n by n grid in spiral order (Spiral Matrix II)?",
     "a": "Use the same four boundaries and write a counter instead of reading values."
    },
    {
     "q": "How would you walk it counterclockwise?",
     "a": "Go down the left side first, then right along the bottom, up the right, and left along the top, with the same boundary updates."
    },
    {
     "q": "Can you avoid the boundary bookkeeping?",
     "a": "Use a direction array and a visited marker: turn when the next cell is out of range or visited. It is simpler to reason about but uses extra space."
    }
   ],
   "flashcards": [
    {
     "front": "Spiral Matrix: what four values do you track?",
     "back": "Top, bottom, left and right boundaries."
    },
    {
     "front": "Spiral Matrix: why the checks before the last two sides?",
     "back": "With one row or column left, walking back would repeat cells."
    },
    {
     "front": "Spiral Matrix: when does the loop stop?",
     "back": "When the top passes the bottom or the left passes the right."
    }
   ],
   "related": [
    "rotate-image",
    "set-matrix-zeroes",
    "search-a-2d-matrix"
   ],
   "video": "BJnMZNwUk1M",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "spiralOrder",
     "params": [
      "matrix: List[List[int]]"
     ],
     "returns": "List[int]",
     "examples": [
      [
       "[[1,2,3],[4,5,6],[7,8,9]]"
      ],
      [
       "[[1,2,3,4],[5,6,7,8],[9,10,11,12]]"
      ]
     ]
    },
    "starter": "class Solution:\n    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:\n        \n",
    "shim": "if 'spiral_order' not in globals():\n    def spiral_order(*args, **kwargs):\n        return Solution().spiralOrder(*args, **kwargs)\n",
    "reference": "_reference_spiral_order = spiral_order\nclass Solution:\n    def spiralOrder(self, *args, **kwargs):\n        return _reference_spiral_order(*args, **kwargs)\n",
    "solution": "def spiral_order(matrix: list[list[int]]) -> list[int]:\n    if not matrix or not matrix[0]:\n        return []\n    top, bottom = 0, len(matrix) - 1\n    left, right = 0, len(matrix[0]) - 1\n    out = []\n    while top <= bottom and left <= right:\n        for c in range(left, right + 1):\n            out.append(matrix[top][c])\n        top += 1\n        for r in range(top, bottom + 1):\n            out.append(matrix[r][right])\n        right -= 1\n        if top <= bottom:  # a row is left to walk back along\n            for c in range(right, left - 1, -1):\n                out.append(matrix[bottom][c])\n            bottom -= 1\n        if left <= right:  # a column is left to walk up\n            for r in range(bottom, top - 1, -1):\n                out.append(matrix[r][left])\n            left += 1\n    return out\n\n\nclass Solution:\n    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:\n        return spiral_order(matrix)\n",
    "js": "/**\n * @param {number[][]} matrix\n * @return {number[]}\n */\nvar spiralOrder = function(matrix) {\n    \n};\n",
    "java": "class Solution {\n    public List<Integer> spiralOrder(int[][] matrix) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "set-matrix-zeroes",
   "number": 73,
   "title": "Set Matrix Zeroes",
   "difficulty": "Medium",
   "pattern": "matrix",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/set-matrix-zeroes/",
   "summary": "If any cell of a grid is 0, set that cell's whole row and whole column to 0. Change the grid itself instead of returning a new one.",
   "cues": [
    "a zero spreads to its row and column",
    "change the matrix in place",
    "don't use extra rows or columns of memory"
   ],
   "idea": "You can't zero a row the moment you see a 0, or you will create new zeros that look original. Record first, change later. To save memory, use the first row and first column as the notes, with two flags to remember whether those themselves held a zero.",
   "approaches": [
    {
     "name": "Record rows and columns in sets",
     "idea": "First pass: note every row and column containing a zero. Second pass: zero every cell in a noted row or column.",
     "time": "O(m * n)",
     "space": "O(m + n)"
    },
    {
     "name": "Use the first row and column as markers",
     "idea": "Remember if the first row and first column had zeros. Mark zeros by writing 0 into the first row and column. Zero the inner cells using those marks, then fix the first row and column from the flags.",
     "time": "O(m * n)",
     "space": "O(1)"
    }
   ],
   "starter": "def set_zeroes(matrix: list[list[int]]) -> None:\n    # If a cell is 0, make its whole row and column 0. Change matrix in place; return nothing.\n    pass\n",
   "solution": "def set_zeroes(matrix: list[list[int]]) -> None:\n    rows, cols = len(matrix), len(matrix[0]) if matrix else 0\n    first_row = any(matrix[0][c] == 0 for c in range(cols))\n    first_col = any(matrix[r][0] == 0 for r in range(rows))\n    # Use the first row and column as notes for the rest of the grid.\n    for r in range(1, rows):\n        for c in range(1, cols):\n            if matrix[r][c] == 0:\n                matrix[r][0] = 0\n                matrix[0][c] = 0\n    for r in range(1, rows):\n        for c in range(1, cols):\n            if matrix[r][0] == 0 or matrix[0][c] == 0:\n                matrix[r][c] = 0\n    if first_row:\n        for c in range(cols):\n            matrix[0][c] = 0\n    if first_col:\n        for r in range(rows):\n            matrix[r][0] = 0\n",
   "tests": "\ndef _run(m):\n    expect(set_zeroes(m), None, \"return value of set_zeroes\")\n    return m\n\n\nCASES = [\n    (\"Zero in the middle\", lambda: expect(_run([[1, 1, 1], [1, 0, 1], [1, 1, 1]]), [[1, 0, 1], [0, 0, 0], [1, 0, 1]], \"centre zero\")),\n    (\"Zeros on the first row and column\", lambda: expect(_run([[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]), [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]], \"top row zeros\")),\n    (\"No zeros\", lambda: expect(_run([[1, 2], [3, 4]]), [[1, 2], [3, 4]], \"unchanged\")),\n    (\"One cell, zero\", lambda: expect(_run([[0]]), [[0]], \"[[0]]\")),\n    (\"One cell, not zero\", lambda: expect(_run([[5]]), [[5]], \"[[5]]\")),\n    (\"Zero only in first column\", lambda: expect(_run([[1, 2], [0, 4], [5, 6]]), [[0, 2], [0, 0], [0, 6]], \"first column\")),\n    (\"Zero only in first row\", lambda: expect(_run([[1, 0, 3], [4, 5, 6]]), [[0, 0, 0], [4, 0, 6]], \"first row\")),\n    (\"New zeros must not spread again\", lambda: expect(_run([[1, 0, 1], [1, 1, 1], [1, 1, 1]]), [[0, 0, 0], [1, 0, 1], [1, 0, 1]], \"no chain reaction\")),\n    (\"Single row\", lambda: expect(_run([[1, 0, 2]]), [[0, 0, 0]], \"one row\")),\n    (\"Large grid with one zero\", lambda: _large()),\n]\n\n\ndef _large():\n    m = [[1] * 300 for _ in range(300)]\n    m[150][200] = 0\n    set_zeroes(m)\n    expect(sum(map(sum, m)), 299 * 299, \"cells left as 1 after one zero\")\n",
   "traps": [
    "Zeroing a row or column as soon as you find a 0. The new zeros then look original, and the whole grid fills with zeros.",
    "Using the first row and column as markers without remembering whether they held a zero themselves. You lose that information.",
    "Zeroing the first row and column before processing the inner cells, which wipes out the notes you still need."
   ],
   "followups": [
    {
     "q": "What is the simple version, and what does it cost?",
     "a": "Collect the rows and columns with zeros in two sets, then zero them. O(m + n) extra space."
    },
    {
     "q": "Why do the first row and column need separate flags?",
     "a": "They are used as marker storage, so a zero written there could be a real zero or a marker. The flags record what was real."
    },
    {
     "q": "Why process the inner cells before the first row and column?",
     "a": "The first row and column hold the notes. Zeroing them early would mark every row and column as zero."
    }
   ],
   "flashcards": [
    {
     "front": "Set Matrix Zeroes: why not zero a row when you first see a 0?",
     "back": "The new zeros would be mistaken for original ones and spread further."
    },
    {
     "front": "Set Matrix Zeroes: where does the O(1) space version store its notes?",
     "back": "In the first row and first column of the matrix itself."
    },
    {
     "front": "Set Matrix Zeroes: what extra two values does it need?",
     "back": "Whether the first row and the first column originally contained a zero."
    },
    {
     "front": "Set Matrix Zeroes: time complexity?",
     "back": "O(m * n)."
    }
   ],
   "related": [
    "rotate-image",
    "spiral-matrix",
    "number-of-islands"
   ],
   "video": "T41rL0L3Pnw",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "setZeroes",
     "params": [
      "matrix: List[List[int]]"
     ],
     "returns": "None",
     "examples": [
      [
       "[[1,1,1],[1,0,1],[1,1,1]]"
      ],
      [
       "[[0,1,2,0],[3,4,5,2],[1,3,1,5]]"
      ]
     ],
     "inplace": 0
    },
    "starter": "# Do not return anything, modify matrix in-place instead.\n\nclass Solution:\n    def setZeroes(self, matrix: List[List[int]]) -> None:\n        \n",
    "shim": "if 'set_zeroes' not in globals():\n    def set_zeroes(*args, **kwargs):\n        return Solution().setZeroes(*args, **kwargs)\n",
    "reference": "_reference_set_zeroes = set_zeroes\nclass Solution:\n    def setZeroes(self, *args, **kwargs):\n        return _reference_set_zeroes(*args, **kwargs)\n",
    "solution": "def set_zeroes(matrix: list[list[int]]) -> None:\n    rows, cols = len(matrix), len(matrix[0]) if matrix else 0\n    first_row = any(matrix[0][c] == 0 for c in range(cols))\n    first_col = any(matrix[r][0] == 0 for r in range(rows))\n    # Use the first row and column as notes for the rest of the grid.\n    for r in range(1, rows):\n        for c in range(1, cols):\n            if matrix[r][c] == 0:\n                matrix[r][0] = 0\n                matrix[0][c] = 0\n    for r in range(1, rows):\n        for c in range(1, cols):\n            if matrix[r][0] == 0 or matrix[0][c] == 0:\n                matrix[r][c] = 0\n    if first_row:\n        for c in range(cols):\n            matrix[0][c] = 0\n    if first_col:\n        for r in range(rows):\n            matrix[r][0] = 0\n\n\nclass Solution:\n    def setZeroes(self, matrix: List[List[int]]) -> None:\n        return set_zeroes(matrix)\n",
    "js": "/**\n * @param {number[][]} matrix\n * @return {void} Do not return anything, modify the input in-place instead.\n */\nvar setZeroes = function(matrix) {\n    \n};\n",
    "java": "class Solution {\n    public void setZeroes(int[][] matrix) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "number-of-1-bits",
   "number": 191,
   "title": "Number of 1 Bits",
   "difficulty": "Easy",
   "pattern": "bits",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/number-of-1-bits/",
   "summary": "Given a non-negative integer treated as a 32-bit unsigned number, count how many of its bits are 1.",
   "cues": [
    "count the set bits",
    "an integer viewed as 32 bits",
    "no need to build a string"
   ],
   "idea": "The expression n & (n - 1) clears the lowest set bit of n. Repeat until n is zero and count the repeats: the loop runs once per set bit, not once per bit.",
   "approaches": [
    {
     "name": "Check each of the 32 bits",
     "idea": "Shift right 32 times and add (n & 1) each time.",
     "time": "O(32) = O(1)",
     "space": "O(1)"
    },
    {
     "name": "Clear the lowest set bit",
     "idea": "Do n &= n - 1 until n is 0, counting the steps. Runs once per set bit.",
     "time": "O(k) for k set bits",
     "space": "O(1)"
    }
   ],
   "starter": "def hamming_weight(n: int) -> int:\n    # Return the number of 1 bits in n, read as an unsigned 32-bit integer.\n    pass\n",
   "solution": "def hamming_weight(n: int) -> int:\n    n &= 0xFFFFFFFF  # treat as unsigned 32-bit\n    count = 0\n    while n:\n        n &= n - 1  # drops the lowest set bit\n        count += 1\n    return count\n",
   "tests": "\nCASES = [\n    (\"Three bits\", lambda: expect(hamming_weight(11), 3, \"hamming_weight(11)\")),\n    (\"Zero\", lambda: expect(hamming_weight(0), 0, \"hamming_weight(0)\")),\n    (\"Single bit\", lambda: expect(hamming_weight(128), 1, \"hamming_weight(128)\")),\n    (\"All 32 bits\", lambda: expect(hamming_weight(2**32 - 1), 32, \"hamming_weight(2**32 - 1)\")),\n    (\"Top bit only\", lambda: expect(hamming_weight(2**31), 1, \"hamming_weight(2**31)\")),\n    (\"One less than a power of two\", lambda: expect(hamming_weight(2**20 - 1), 20, \"hamming_weight(2**20 - 1)\")),\n    (\"Many calls\", lambda: expect(sum(hamming_weight(i) for i in range(100_000)), sum(bin(i).count(\"1\") for i in range(100_000)), \"sum over range(100000)\")),\n]\n",
   "traps": [
    "Shifting a negative number right keeps the sign bit in some languages, so the loop never ends. Mask to 32 bits first.",
    "Looping while n > 0 with a signed type, which skips values whose top bit is set.",
    "Forgetting that n & (n - 1) removes the lowest set bit, not the highest."
   ],
   "followups": [
    {
     "q": "How would you do it if this function is called millions of times?",
     "a": "Precompute a 256-entry table of bit counts and add up four lookups, one per byte."
    },
    {
     "q": "How do you test whether n is a power of two?",
     "a": "n > 0 and n & (n - 1) == 0, since a power of two has exactly one set bit."
    },
    {
     "q": "Is there a built-in?",
     "a": "Yes: int.bit_count() in Python 3.10+, or bin(n).count('1'). Mention them, then show the loop."
    }
   ],
   "flashcards": [
    {
     "front": "n & (n - 1): what does it do?",
     "back": "Clears the lowest set bit of n."
    },
    {
     "front": "Number of 1 bits: loop count with n &= n - 1",
     "back": "One iteration per set bit."
    },
    {
     "front": "Power of two test",
     "back": "n > 0 and n & (n - 1) == 0."
    }
   ],
   "related": [
    "counting-bits",
    "reverse-bits",
    "missing-number"
   ],
   "video": "5Km3utixwZs",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "hammingWeight",
     "params": [
      "n: int"
     ],
     "returns": "int",
     "examples": [
      [
       "11"
      ],
      [
       "128"
      ],
      [
       "2147483645"
      ]
     ]
    },
    "starter": "class Solution:\n    def hammingWeight(self, n: int) -> int:\n        \n",
    "shim": "if 'hamming_weight' not in globals():\n    def hamming_weight(*args, **kwargs):\n        return Solution().hammingWeight(*args, **kwargs)\n",
    "reference": "_reference_hamming_weight = hamming_weight\nclass Solution:\n    def hammingWeight(self, *args, **kwargs):\n        return _reference_hamming_weight(*args, **kwargs)\n",
    "solution": "def hamming_weight(n: int) -> int:\n    n &= 0xFFFFFFFF  # treat as unsigned 32-bit\n    count = 0\n    while n:\n        n &= n - 1  # drops the lowest set bit\n        count += 1\n    return count\n\n\nclass Solution:\n    def hammingWeight(self, n: int) -> int:\n        return hamming_weight(n)\n",
    "js": "/**\n * @param {number} n\n * @return {number}\n */\nvar hammingWeight = function(n) {\n    \n};\n",
    "java": "class Solution {\n    public int hammingWeight(int n) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "counting-bits",
   "number": 338,
   "title": "Counting Bits",
   "difficulty": "Easy",
   "pattern": "bits",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/counting-bits/",
   "summary": "For every number from 0 up to n, count its 1 bits, and return all the counts as a list.",
   "cues": [
    "answer for every value from 0 to n",
    "count set bits",
    "each answer is related to a smaller one"
   ],
   "idea": "Let bits[i] be the number of 1 bits in i. Dropping the lowest bit of i gives i >> 1, which is smaller and already solved, so bits[i] = bits[i >> 1] + (i & 1). Fill the list from 0 up.",
   "approaches": [
    {
     "name": "Count each number separately",
     "idea": "For each i, count its bits with a loop or bin(i).count('1').",
     "time": "O(n log n)",
     "space": "O(1) extra"
    },
    {
     "name": "Reuse the answer for i >> 1",
     "idea": "bits[i] = bits[i >> 1] + (i & 1). Each entry is one lookup and one add.",
     "time": "O(n)",
     "space": "O(n) for the output"
    }
   ],
   "starter": "def count_bits(n: int) -> list[int]:\n    # Return a list where entry i is the number of 1 bits in i, for i from 0 to n.\n    pass\n",
   "solution": "def count_bits(n: int) -> list[int]:\n    bits = [0] * (n + 1)\n    for i in range(1, n + 1):\n        bits[i] = bits[i >> 1] + (i & 1)  # same as i without its last bit, plus that bit\n    return bits\n",
   "tests": "\nCASES = [\n    (\"Up to five\", lambda: expect(count_bits(5), [0, 1, 1, 2, 1, 2], \"count_bits(5)\")),\n    (\"Just zero\", lambda: expect(count_bits(0), [0], \"count_bits(0)\")),\n    (\"Up to one\", lambda: expect(count_bits(1), [0, 1], \"count_bits(1)\")),\n    (\"Past a power of two\", lambda: expect(count_bits(9), [0, 1, 1, 2, 1, 2, 2, 3, 1, 2], \"count_bits(9)\")),\n    (\"Up to sixteen\", lambda: expect(count_bits(16)[-3:], [3, 4, 1], \"count_bits(16)[-3:]\")),\n    (\"Large n\", lambda: expect(count_bits(200_000), [bin(i).count(\"1\") for i in range(200_001)], \"count_bits(200000)\")),\n]\n",
   "traps": [
    "Returning n entries instead of n + 1. The list includes 0 through n.",
    "Calling a bit-counting loop for every number, which is O(n log n) when O(n) is possible.",
    "Mixing up the recurrence: it is bits[i >> 1] + (i & 1), not bits[i - 1] + 1."
   ],
   "followups": [
    {
     "q": "Is there another recurrence?",
     "a": "Yes: bits[i] = bits[i & (i - 1)] + 1, since i & (i - 1) is i without its lowest set bit."
    },
    {
     "q": "Why does the first recurrence work?",
     "a": "i >> 1 is i with its last bit removed. Its count plus that last bit (i & 1) is the count for i."
    },
    {
     "q": "Can you do it with a power-of-two offset?",
     "a": "Yes: for i in [2^k, 2^(k+1)), bits[i] = 1 + bits[i - 2^k]."
    }
   ],
   "flashcards": [
    {
     "front": "Counting bits: what is bits[i]?",
     "back": "The number of 1 bits in i."
    },
    {
     "front": "Counting bits: the step that builds it",
     "back": "bits[i] = bits[i >> 1] + (i & 1)."
    },
    {
     "front": "Counting bits: time",
     "back": "O(n), one lookup and one add per number."
    },
    {
     "front": "Counting bits: other recurrence",
     "back": "bits[i] = bits[i & (i - 1)] + 1."
    }
   ],
   "related": [
    "number-of-1-bits",
    "climbing-stairs",
    "reverse-bits"
   ],
   "video": "RyBM56RIWrM",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "countBits",
     "params": [
      "n: int"
     ],
     "returns": "List[int]",
     "examples": [
      [
       "2"
      ],
      [
       "5"
      ]
     ]
    },
    "starter": "class Solution:\n    def countBits(self, n: int) -> List[int]:\n        \n",
    "shim": "if 'count_bits' not in globals():\n    def count_bits(*args, **kwargs):\n        return Solution().countBits(*args, **kwargs)\n",
    "reference": "_reference_count_bits = count_bits\nclass Solution:\n    def countBits(self, *args, **kwargs):\n        return _reference_count_bits(*args, **kwargs)\n",
    "solution": "def count_bits(n: int) -> list[int]:\n    bits = [0] * (n + 1)\n    for i in range(1, n + 1):\n        bits[i] = bits[i >> 1] + (i & 1)  # same as i without its last bit, plus that bit\n    return bits\n\n\nclass Solution:\n    def countBits(self, n: int) -> List[int]:\n        return count_bits(n)\n",
    "js": "/**\n * @param {number} n\n * @return {number[]}\n */\nvar countBits = function(n) {\n    \n};\n",
    "java": "class Solution {\n    public int[] countBits(int n) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "reverse-bits",
   "number": 190,
   "title": "Reverse Bits",
   "difficulty": "Easy",
   "pattern": "bits",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/reverse-bits/",
   "summary": "Treat an integer as 32 bits, reverse the order of those bits, and return the result as an unsigned integer.",
   "cues": [
    "reverse the bits of a 32-bit number",
    "leading zeros count",
    "unsigned result"
   ],
   "idea": "Build the answer one bit at a time. For each of the 32 positions, shift the result left by one and put in the lowest bit of n, then shift n right. Bit 0 of the input ends up as bit 31 of the output.",
   "approaches": [
    {
     "name": "Go through a string",
     "idea": "Format n as 32 binary digits, reverse the string, parse it back.",
     "time": "O(32) = O(1)",
     "space": "O(32) = O(1)"
    },
    {
     "name": "Shift bit by bit",
     "idea": "Loop 32 times: result = (result << 1) | (n & 1); n >>= 1.",
     "time": "O(32) = O(1)",
     "space": "O(1)"
    },
    {
     "name": "Swap halves",
     "idea": "Swap 16-bit halves, then 8-bit chunks, then 4, 2 and 1 using masks. A fixed handful of steps.",
     "time": "O(log 32) = O(1)",
     "space": "O(1)"
    }
   ],
   "starter": "def reverse_bits(n: int) -> int:\n    # Return n with its 32 bits reversed, as an unsigned integer.\n    pass\n",
   "solution": "def reverse_bits(n: int) -> int:\n    n &= 0xFFFFFFFF  # treat as unsigned 32-bit\n    result = 0\n    for _ in range(32):\n        result = (result << 1) | (n & 1)  # take the lowest bit of n\n        n >>= 1\n    return result\n",
   "tests": "\nCASES = [\n    (\"Lowest bit moves to the top\", lambda: expect(reverse_bits(1), 2147483648, \"reverse_bits(1)\")),\n    (\"Zero\", lambda: expect(reverse_bits(0), 0, \"reverse_bits(0)\")),\n    (\"All ones\", lambda: expect(reverse_bits(2**32 - 1), 2**32 - 1, \"reverse_bits(2**32 - 1)\")),\n    (\"Second bit\", lambda: expect(reverse_bits(2), 1073741824, \"reverse_bits(2)\")),\n    (\"Four low bits\", lambda: expect(reverse_bits(0b1011), 0b1101 << 28, \"reverse_bits(0b1011)\")),\n    (\"Top bit moves to the bottom\", lambda: expect(reverse_bits(2**31), 1, \"reverse_bits(2**31)\")),\n    (\"Reversing twice returns the input\", lambda: expect(all(reverse_bits(reverse_bits(i * 40_503)) == i * 40_503 for i in range(50_000)), True, \"reverse twice over 50000 values\")),\n]\n",
   "traps": [
    "Stopping the loop when n becomes 0. Leading zeros matter: always run all 32 steps.",
    "Returning a negative number. Mask to 32 bits so the result is unsigned.",
    "Shifting n left instead of the result, which moves bits the wrong way."
   ],
   "followups": [
    {
     "q": "How would you speed it up if called many times?",
     "a": "Reverse each byte with a 256-entry lookup table and place the four results in swapped positions. Cache results if inputs repeat."
    },
    {
     "q": "Can you do it without a loop?",
     "a": "Yes: swap the two 16-bit halves, then swap bytes within each half, then nibbles, pairs and single bits, each with a mask and shift."
    },
    {
     "q": "What about a different width, like 64 bits?",
     "a": "Change the loop count and mask to the new width; the logic is the same."
    }
   ],
   "flashcards": [
    {
     "front": "Reverse bits: loop step",
     "back": "result = (result << 1) | (n & 1); n >>= 1, repeated 32 times."
    },
    {
     "front": "Reverse bits: why always 32 iterations?",
     "back": "Leading zeros become trailing zeros in the answer."
    },
    {
     "front": "Reverse bits: how to get an unsigned 32-bit value in Python",
     "back": "Mask with 0xFFFFFFFF."
    }
   ],
   "related": [
    "number-of-1-bits",
    "counting-bits",
    "sum-of-two-integers"
   ],
   "video": "UcoN6UjAI64",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "reverseBits",
     "params": [
      "n: int"
     ],
     "returns": "int",
     "examples": [
      [
       "43261596"
      ],
      [
       "2147483644"
      ]
     ]
    },
    "starter": "class Solution:\n    def reverseBits(self, n: int) -> int:\n        \n",
    "shim": "if 'reverse_bits' not in globals():\n    def reverse_bits(*args, **kwargs):\n        return Solution().reverseBits(*args, **kwargs)\n",
    "reference": "_reference_reverse_bits = reverse_bits\nclass Solution:\n    def reverseBits(self, *args, **kwargs):\n        return _reference_reverse_bits(*args, **kwargs)\n",
    "solution": "def reverse_bits(n: int) -> int:\n    n &= 0xFFFFFFFF  # treat as unsigned 32-bit\n    result = 0\n    for _ in range(32):\n        result = (result << 1) | (n & 1)  # take the lowest bit of n\n        n >>= 1\n    return result\n\n\nclass Solution:\n    def reverseBits(self, n: int) -> int:\n        return reverse_bits(n)\n",
    "js": "/**\n * @param {number} n\n * @return {number}\n */\nvar reverseBits = function(n) {\n    \n};\n",
    "java": "class Solution {\n    public int reverseBits(int n) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "missing-number",
   "number": 268,
   "title": "Missing Number",
   "difficulty": "Easy",
   "pattern": "bits",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/missing-number/",
   "summary": "A list holds n different numbers taken from 0 to n, so exactly one number in that range is missing. Return it.",
   "cues": [
    "one value missing from a known range",
    "numbers are distinct",
    "O(1) extra space is possible"
   ],
   "idea": "XOR cancels equal values. XOR every index 0..n with every number in the list; each present number appears twice and cancels, leaving only the missing one. The sum formula n(n+1)/2 minus the list's sum works the same way.",
   "approaches": [
    {
     "name": "Sort and scan",
     "idea": "Sort, then find the first index i where nums[i] != i.",
     "time": "O(n log n)",
     "space": "O(1) extra"
    },
    {
     "name": "Set lookup",
     "idea": "Put the numbers in a set and check 0..n for the absent one.",
     "time": "O(n)",
     "space": "O(n)"
    },
    {
     "name": "XOR or sum formula",
     "idea": "XOR all indices and values, or subtract the list's sum from n(n+1)/2.",
     "time": "O(n)",
     "space": "O(1)"
    }
   ],
   "starter": "def missing_number(nums: list[int]) -> int:\n    # Return the one number from 0..len(nums) that is not in nums.\n    pass\n",
   "solution": "def missing_number(nums: list[int]) -> int:\n    result = len(nums)  # start with n, the one index the loop doesn't cover\n    for i, x in enumerate(nums):\n        result ^= i ^ x  # present values cancel against their index\n    return result\n",
   "tests": "\nCASES = [\n    (\"Missing in the middle\", lambda: expect(missing_number([3, 0, 1]), 2, \"missing_number([3, 0, 1])\")),\n    (\"Missing the top\", lambda: expect(missing_number([0, 1]), 2, \"missing_number([0, 1])\")),\n    (\"Missing zero\", lambda: expect(missing_number([1]), 0, \"missing_number([1])\")),\n    (\"Single zero present\", lambda: expect(missing_number([0]), 1, \"missing_number([0])\")),\n    (\"Unsorted\", lambda: expect(missing_number([5, 2, 0, 4, 1]), 3, \"missing_number([5, 2, 0, 4, 1])\")),\n    (\"Large input\", lambda: expect(missing_number([i for i in range(100_001) if i != 77_777][::-1]), 77_777, \"missing_number(range(100001) without 77777)\")),\n]\n",
   "traps": [
    "Looping over 0..n-1 only. The missing value may be n itself.",
    "Sorting first when a linear pass is enough.",
    "With the sum formula in other languages, overflow on large n. XOR avoids it."
   ],
   "followups": [
    {
     "q": "What if two numbers are missing?",
     "a": "XOR gives a ^ b; split all numbers by a set bit where a and b differ and XOR each group to recover both."
    },
    {
     "q": "What if the list may contain duplicates?",
     "a": "XOR and sum no longer work. Use a set, or place each value at its own index and look for the empty slot."
    },
    {
     "q": "Which is better, XOR or the sum formula?",
     "a": "Both are O(n) time and O(1) space. The sum can overflow in fixed-width languages; XOR cannot."
    }
   ],
   "flashcards": [
    {
     "front": "Missing number: XOR trick",
     "back": "XOR all indices 0..n and all values; pairs cancel and the missing number is left."
    },
    {
     "front": "Missing number: sum formula",
     "back": "n(n+1)/2 minus the sum of the list."
    },
    {
     "front": "x ^ x and x ^ 0",
     "back": "x ^ x = 0 and x ^ 0 = x."
    },
    {
     "front": "Missing number: why start with n?",
     "back": "The loop covers indices 0..n-1 only; n is the one index with no matching slot."
    }
   ],
   "related": [
    "number-of-1-bits",
    "counting-bits",
    "sum-of-two-integers"
   ],
   "video": "WnPLSRLSANE",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "missingNumber",
     "params": [
      "nums: List[int]"
     ],
     "returns": "int",
     "examples": [
      [
       "[3,0,1]"
      ],
      [
       "[0,1]"
      ],
      [
       "[9,6,4,2,3,5,7,0,1]"
      ]
     ]
    },
    "starter": "class Solution:\n    def missingNumber(self, nums: List[int]) -> int:\n        \n",
    "shim": "if 'missing_number' not in globals():\n    def missing_number(*args, **kwargs):\n        return Solution().missingNumber(*args, **kwargs)\n",
    "reference": "_reference_missing_number = missing_number\nclass Solution:\n    def missingNumber(self, *args, **kwargs):\n        return _reference_missing_number(*args, **kwargs)\n",
    "solution": "def missing_number(nums: list[int]) -> int:\n    result = len(nums)  # start with n, the one index the loop doesn't cover\n    for i, x in enumerate(nums):\n        result ^= i ^ x  # present values cancel against their index\n    return result\n\n\nclass Solution:\n    def missingNumber(self, nums: List[int]) -> int:\n        return missing_number(nums)\n",
    "js": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar missingNumber = function(nums) {\n    \n};\n",
    "java": "class Solution {\n    public int missingNumber(int[] nums) {\n        \n    }\n}\n"
   }
  },
  {
   "slug": "sum-of-two-integers",
   "number": 371,
   "title": "Sum of Two Integers",
   "difficulty": "Medium",
   "pattern": "bits",
   "lists": [
    "b75",
    "nc150"
   ],
   "premium": false,
   "url": "https://leetcode.com/problems/sum-of-two-integers/",
   "summary": "Add two integers without using the + or - operators, using only bit operations.",
   "cues": [
    "add without plus or minus",
    "bitwise operators only",
    "carry handled by shifting"
   ],
   "idea": "XOR adds each bit without the carry, and AND shifted left by one is the carry. Repeat with (xor, carry) until the carry is zero. Python ints are unbounded, so mask to 32 bits each round and convert back to a signed value at the end.",
   "approaches": [
    {
     "name": "Cheat with the operator or loops",
     "idea": "Use a + b directly, or increment one number b times. Fine for a real program, not what is asked, and the loop is far too slow.",
     "time": "O(b)",
     "space": "O(1)"
    },
    {
     "name": "XOR and carry loop",
     "idea": "a, b = a ^ b, (a & b) << 1 until b is 0, masking to 32 bits.",
     "time": "O(32) = O(1)",
     "space": "O(1)"
    }
   ],
   "starter": "def get_sum(a: int, b: int) -> int:\n    # Return a + b using only bitwise operations (no + or -).\n    pass\n",
   "solution": "def get_sum(a: int, b: int) -> int:\n    mask = 0xFFFFFFFF  # keep values to 32 bits, since Python ints never overflow\n    a &= mask\n    b &= mask\n    while b:\n        a, b = (a ^ b) & mask, ((a & b) << 1) & mask  # sum without carry, and the carry\n    # If the 32-bit sign bit is set, convert back to a negative Python int.\n    return a if a <= 0x7FFFFFFF else ~(a ^ mask)\n",
   "tests": "\nCASES = [\n    (\"Small positives\", lambda: expect(get_sum(1, 2), 3, \"get_sum(1, 2)\")),\n    (\"Cancels to zero\", lambda: expect(get_sum(-1, 1), 0, \"get_sum(-1, 1)\")),\n    (\"Both negative\", lambda: expect(get_sum(-2, -3), -5, \"get_sum(-2, -3)\")),\n    (\"Mixed signs, negative result\", lambda: expect(get_sum(5, -7), -2, \"get_sum(5, -7)\")),\n    (\"Zeros\", lambda: expect(get_sum(0, 0), 0, \"get_sum(0, 0)\")),\n    (\"Long carry chain\", lambda: expect(get_sum(2**30 - 1, 1), 2**30, \"get_sum(2**30 - 1, 1)\")),\n    (\"Near the 32-bit limit\", lambda: expect(get_sum(1_073_741_823, 1_073_741_823), 2_147_483_646, \"get_sum(1073741823, 1073741823)\")),\n    (\"Many pairs\", lambda: expect(all(get_sum(a, b) == a + b for a in range(-150, 150) for b in range(-150, 150)), True, \"get_sum agrees with + on a grid\")),\n]\n",
   "traps": [
    "Skipping the mask: with a negative number in Python the carry loop never ends, because the sign bits keep extending.",
    "Forgetting to convert back. A result with bit 31 set must become a negative number.",
    "Shifting the XOR instead of the AND. The carry is (a & b) << 1."
   ],
   "followups": [
    {
     "q": "How would you subtract without minus?",
     "a": "Negate b with two's complement (~b + 1, itself done with this adder) and add."
    },
    {
     "q": "Why does the loop finish?",
     "a": "Each round the carry moves at least one position left, and after at most 32 rounds it is shifted out and becomes 0."
    },
    {
     "q": "How does this map to hardware?",
     "a": "XOR is the half adder's sum bit and AND is its carry bit. A ripple-carry adder chains them."
    }
   ],
   "flashcards": [
    {
     "front": "Add with bits: sum without carry",
     "back": "a ^ b."
    },
    {
     "front": "Add with bits: the carry",
     "back": "(a & b) << 1."
    },
    {
     "front": "Add with bits: when to stop",
     "back": "When the carry is 0."
    },
    {
     "front": "Add with bits in Python: why mask to 32 bits?",
     "back": "Python ints are unbounded, so negatives never overflow; masking makes them behave like 32-bit values, then convert the sign back at the end."
    }
   ],
   "related": [
    "number-of-1-bits",
    "reverse-bits",
    "missing-number"
   ],
   "video": "gVUrDV4tZfY",
   "walk": true,
   "leetcode": {
    "spec": {
     "method": "getSum",
     "params": [
      "a: int",
      "b: int"
     ],
     "returns": "int",
     "examples": [
      [
       "1",
       "2"
      ],
      [
       "2",
       "3"
      ]
     ]
    },
    "starter": "class Solution:\n    def getSum(self, a: int, b: int) -> int:\n        \n",
    "shim": "if 'get_sum' not in globals():\n    def get_sum(*args, **kwargs):\n        return Solution().getSum(*args, **kwargs)\n",
    "reference": "_reference_get_sum = get_sum\nclass Solution:\n    def getSum(self, *args, **kwargs):\n        return _reference_get_sum(*args, **kwargs)\n",
    "solution": "def get_sum(a: int, b: int) -> int:\n    mask = 0xFFFFFFFF  # keep values to 32 bits, since Python ints never overflow\n    a &= mask\n    b &= mask\n    while b:\n        a, b = (a ^ b) & mask, ((a & b) << 1) & mask  # sum without carry, and the carry\n    # If the 32-bit sign bit is set, convert back to a negative Python int.\n    return a if a <= 0x7FFFFFFF else ~(a ^ mask)\n\n\nclass Solution:\n    def getSum(self, a: int, b: int) -> int:\n        return get_sum(a, b)\n",
    "js": "/**\n * @param {number} a\n * @param {number} b\n * @return {number}\n */\nvar getSum = function(a, b) {\n    \n};\n",
    "java": "class Solution {\n    public int getSum(int a, int b) {\n        \n    }\n}\n"
   }
  }
 ]
};
