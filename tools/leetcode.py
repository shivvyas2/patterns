"""LeetCode-style setup for a problem, generated from its LEETCODE spec.

A function problem:

    LEETCODE = {
        "method": "twoSum",                        # LeetCode's method on class Solution
        "params": ["nums: List[int]", "target: int"],
        "returns": "List[int]",
        "ours": "two_sum",                         # the function our SOLUTION and TESTS use
        "examples": [["[2,7,11,15]", "9"], ["[3,2,4]", "6"]],   # each argument as LeetCode writes it
        "order": "any",        # optional: "any" (list order doesn't matter) or "any-nested" (inner lists too)
        "inplace": 0,          # optional: the method returns None and argument 0 is the answer
    }

A design problem (LRUCache, Trie, MinStack...):

    LEETCODE = {
        "design": "LRUCache",                      # LeetCode's class name
        "ours": "LRUCache",                        # our class name, if different
        "methods": {"__init__": ["capacity: int"], "get": ["key: int"], "put": ["key: int", "value: int"]},
        "returns": {"get": "int", "put": "None"},
        "rename": {"startsWith": "starts_with"},   # LeetCode method -> ours, where they differ
        "examples": [['["LRUCache","put","get"]', '[[2],[1,1],[1]]']],
    }

A spec may also set "wrap" (a class Solution that calls our function, when the arguments differ, as in
lowest common ancestor: LeetCode passes nodes, ours takes values), "unwrap" (the reverse, for Submit), and
"accept" (Python defining accept(args, got, want), for problems with more than one right answer).

Either may add "driver" (Python defining drive(ns, args), returning the answer) for problems whose input
LeetCode builds specially, "prelude" (definitions LeetCode provides, such as Node), and "argnames"
(labels for a driver's input lines, which then replace params in the test case panel).
"""

LISTNODE_NOTE = '''# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
'''

TREENODE_NOTE = '''# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
'''

KEYS_FUNCTION = {"method", "params", "returns", "ours", "examples", "order", "inplace", "driver", "prelude", "note", "argnames", "accept", "wrap", "unwrap"}
KEYS_DESIGN = {"design", "ours", "methods", "returns", "rename", "examples", "driver", "prelude", "note", "argnames"}


def check(spec):
    """Every way the spec is malformed, as sentences."""
    wrong = []
    if not isinstance(spec, dict):
        return ["LEETCODE must be a dict"]
    design = "design" in spec
    allowed = KEYS_DESIGN if design else KEYS_FUNCTION
    extra = set(spec) - allowed
    if extra:
        wrong.append(f"LEETCODE has unknown keys {sorted(extra)}")
    need = {"design", "methods", "examples"} if design else {"method", "params", "returns", "ours", "examples"}
    missing = need - set(spec)
    if missing:
        wrong.append(f"LEETCODE is missing {sorted(missing)}")
    if not wrong and not spec["examples"]:
        wrong.append("LEETCODE needs at least one example")
    if not wrong and not design:
        for ex in spec["examples"]:
            width = len(spec.get("argnames") or spec["params"])
            if len(ex) != width:
                wrong.append(f"example {ex} has {len(ex)} arguments, expected {width}")
    if not wrong and design:
        width = len(spec.get("argnames") or ["operations", "arguments"])
        for ex in spec["examples"]:
            if len(ex) != width:
                wrong.append(f"a design example has {width} lines ([operations, arguments] unless argnames says otherwise)")
    return wrong


def _signature(name, params, returns):
    args = ", ".join(["self"] + list(params))
    tail = f" -> {returns}" if returns else ""
    return f"def {name}({args}){tail}:"


def starter(spec):
    """What LeetCode shows in its editor for Python 3."""
    words = " ".join(spec.get("params", [])) + " " + str(spec.get("returns", "")) + " " + str(spec.get("methods", ""))
    head = ""
    if "ListNode" in words:
        head += LISTNODE_NOTE
    if "TreeNode" in words:
        head += TREENODE_NOTE
    if spec.get("note"):
        head += "".join(f"# {line}\n" if line else "#\n" for line in spec["note"].split("\n"))
    if head:
        head += "\n"
    if "design" in spec:
        out = [f"class {spec['design']}:", ""]
        returns = spec.get("returns", {})
        for name, params in spec["methods"].items():
            ret = None if name == "__init__" else returns.get(name)
            out.append("    " + _signature(name, params, ret))
            out.append("        ")
            out.append("")
        return head + "\n".join(out[:-1]) + "\n"
    return head + "class Solution:\n    " + _signature(spec["method"], spec["params"], spec["returns"]) + "\n        \n"


def submit_shim(spec):
    """Runs after the user's LeetCode-style code so our checks (which call `ours`) reach it."""
    if "design" in spec:
        lc, ours = spec["design"], spec.get("ours", spec["design"])
        lines = []
        for lc_name, our_name in spec.get("rename", {}).items():
            lines.append(f"{lc}.{our_name} = {lc}.{lc_name}")
        if ours != lc:
            lines.append(f"{ours} = {lc}")
        return "\n".join(lines) + "\n"
    if spec.get("unwrap"):
        return spec["unwrap"]
    # Only when the code doesn't define it already (the shown solution does, and its Solution calls it).
    return (f"if '{spec['ours']}' not in globals():\n"
            f"    def {spec['ours']}(*args, **kwargs):\n"
            f"        return Solution().{spec['method']}(*args, **kwargs)\n")


def reference_wrapper(spec):
    """Runs after our SOLUTION so it answers LeetCode-style calls; used for Expected and to test the spec."""
    if "design" in spec:
        lc, ours = spec["design"], spec.get("ours", spec["design"])
        lines = [] if ours == lc else [f"{lc} = {ours}"]
        for lc_name, our_name in spec.get("rename", {}).items():
            lines.append(f"{lc}.{lc_name} = {lc}.{our_name}")
        return "\n".join(lines) + "\n"
    if spec.get("wrap"):
        return spec["wrap"]
    return (f"_reference_{spec['ours']} = {spec['ours']}\n"
            f"class Solution:\n"
            f"    def {spec['method']}(self, *args, **kwargs):\n"
            f"        return _reference_{spec['ours']}(*args, **kwargs)\n")


def runtime(spec):
    """The part of the spec the browser needs to run cases."""
    keep = ("method", "params", "returns", "examples", "order", "inplace", "driver", "prelude", "design", "methods", "argnames", "accept")
    return {k: spec[k] for k in keep if k in spec}


def solution_view(spec, solution):
    """Our reference solution, wrapped the way LeetCode expects, for Show the solution."""
    if "design" in spec:
        return solution.rstrip("\n") + "\n" + ("\n" + reference_wrapper(spec) if reference_wrapper(spec).strip() else "")
    if spec.get("wrap"):
        return solution.rstrip("\n") + "\n\n\n" + spec["wrap"]
    names = [p.split(":", 1)[0].strip() for p in spec["params"]]
    sig = _signature(spec["method"], spec["params"], spec["returns"])
    call = f"{spec['ours']}({', '.join(names)})"
    return solution.rstrip("\n") + "\n\n\nclass Solution:\n    " + sig + f"\n        return {call}\n"
