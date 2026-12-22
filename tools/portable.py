"""Every check of a problem as plain data, so languages other than Python can be judged with them.

Python checks call our function (two_sum). On Submit, a shim routes those calls to LeetCode's
Solution().twoSum. Here our reference stands behind that same shim, with a recorder on Solution.twoSum:
each call made by the examples and by the checks leaves behind its arguments and the right answer, both in
LeetCode's format (linked lists and trees as lists). A JavaScript or Java runner only needs this JSON.

Supported: function problems, including in-place ones. Not yet: design classes, special drivers, problems
with more than one right answer, and problems whose arguments differ from ours (wrap). Those return None and
stay Python-only.
"""

import copy
import json

import harness
import leetcode

MAX_CASE_CHARS = 20_000   # skip giant stress inputs: they'd bloat the download, not add coverage
MAX_CASES = 60


def supported(spec):
    return not any(k in spec for k in ("design", "driver", "accept", "wrap", "unwrap"))


def capture(module, helpers):
    """{"method", "params", "returns", "order", "inplace", "cases": [{"args": [...], "expected": ...}]} or None."""
    spec = module.LEETCODE
    if not supported(spec):
        return None
    kinds = [p.split(":", 1)[1].strip() for p in spec["params"]]
    inplace = spec.get("inplace")
    space = {"__name__": "__main__"}
    exec(compile(harness.LEETCODE_SETUP + helpers + "\n" + spec.get("prelude", ""), "<setup>", "exec"), space)
    exec(compile(module.SOLUTION, "<solution>", "exec"), space)
    exec(compile(leetcode.reference_wrapper(spec), "<wrapper>", "exec"), space)

    cases, seen, depth = [], set(), [0]
    Solution = space["Solution"]
    real = getattr(Solution, spec["method"])

    def recorder(self, *args):
        depth[0] += 1
        try:
            before = [harness._lc_plain(copy.deepcopy(a), space) for a in args] if depth[0] == 1 else None
            out = real(self, *args)
            if depth[0] == 1:
                answer = args[inplace] if inplace is not None else out
                case = {"args": before, "expected": harness._lc_plain(answer, space)}
                text = json.dumps(case, sort_keys=True)
                if text not in seen and len(text) <= MAX_CASE_CHARS and len(cases) < MAX_CASES:
                    seen.add(text)
                    cases.append(case)
            return out
        finally:
            depth[0] -= 1

    setattr(Solution, spec["method"], recorder)

    # The examples, exactly as LeetCode writes them.
    for example in spec["examples"]:
        args = [harness._lc_parse(text, kind, space) for text, kind in zip(example, kinds)]
        Solution().__getattribute__(spec["method"])(*args)

    # The checks, in a copy of the namespace where `ours` is the shim (our own functions keep calling the real
    # one, so recursion inside the reference isn't recorded as extra cases).
    checks = dict(space)
    checks[spec["ours"]] = lambda *a, **k: getattr(Solution(), spec["method"])(*a, **k)

    def expect(got, want, what):
        assert got == want, what

    checks["expect"] = expect
    exec(compile(module.TESTS, "<checks>", "exec"), checks)
    for _name, check in checks["CASES"]:
        try:
            check()
        except Exception:  # a check that inspects something besides the answer; its call is still recorded
            pass

    if not cases:
        return None
    return {"method": spec["method"], "params": spec["params"], "returns": spec["returns"],
            "order": spec.get("order"), "inplace": inplace, "cases": cases}


# ---- LeetCode's JavaScript starter ----

JS_TYPES = {
    "int": "number", "float": "number", "str": "string", "bool": "boolean",
    "List[int]": "number[]", "List[str]": "string[]", "List[bool]": "boolean[]", "List[float]": "number[]",
    "List[List[int]]": "number[][]", "List[List[str]]": "character[][]",
    "Optional[ListNode]": "ListNode", "ListNode": "ListNode", "List[Optional[ListNode]]": "ListNode[]",
    "Optional[TreeNode]": "TreeNode", "TreeNode": "TreeNode", "None": "void",
}
JS_LIST = """/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
"""
JS_TREE = """/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
"""


def js_starter(spec):
    kinds = [p.split(":", 1) for p in spec["params"]]
    words = " ".join(k for _, k in kinds) + " " + spec["returns"]
    head = (JS_LIST if "ListNode" in words else "") + (JS_TREE if "TreeNode" in words else "")
    doc = ["/**"] + [f" * @param {{{JS_TYPES.get(k.strip(), 'any')}}} {n.strip()}" for n, k in kinds]
    ret = JS_TYPES.get(spec["returns"].strip(), "any")
    doc.append(f" * @return {{{ret}}}" if spec.get("inplace") is None else " * @return {void} Do not return anything, modify the input in-place instead.")
    doc.append(" */")
    names = ", ".join(n.strip() for n, _ in kinds)
    return head + "\n".join(doc) + f"\nvar {spec['method']} = function({names}) {{\n    \n}};\n"
