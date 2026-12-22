SUMMARY = "Design a stack that supports push, pop, top and also returns the smallest value currently in it. Every operation must run in constant time."

CUES = [
    "get the minimum in O(1)",
    "a stack with an extra operation",
    "the minimum changes as items are popped",
]

IDEA = "Store with each pushed value the smallest value at or below it in the stack. When you pop, the previous minimum is already there, so nothing needs to be recomputed."

APPROACHES = [
    {"name": "Scan for the minimum", "idea": "Use a normal list and call min() on it whenever the minimum is asked for.", "time": "O(n) for get_min", "space": "O(n)"},
    {"name": "Store the running minimum with each entry", "idea": "Push (value, minimum so far) pairs. get_min reads the top pair's minimum.", "time": "O(1) per call", "space": "O(n)"},
]

STARTER = '''class MinStack:
    def __init__(self):
        pass

    def push(self, val: int) -> None:
        pass

    def pop(self) -> None:
        # Remove the top value.
        pass

    def top(self) -> int:
        # Return the top value without removing it.
        pass

    def get_min(self) -> int:
        # Return the smallest value in the stack.
        pass
'''

SOLUTION = '''class MinStack:
    def __init__(self):
        self.stack = []  # pairs of (value, smallest value at or below this entry)

    def push(self, val: int) -> None:
        smallest = min(val, self.stack[-1][1]) if self.stack else val
        self.stack.append((val, smallest))

    def pop(self) -> None:
        self.stack.pop()

    def top(self) -> int:
        return self.stack[-1][0]

    def get_min(self) -> int:
        return self.stack[-1][1]
'''

TESTS = '''
def _run(ops):
    s, out = MinStack(), []
    for op in ops:
        if op[0] == "push":
            s.push(op[1])
        elif op[0] == "pop":
            s.pop()
        elif op[0] == "top":
            out.append(s.top())
        else:
            out.append(s.get_min())
    return out


def _big():
    s = MinStack()
    for i in range(100_000, 0, -1):
        s.push(i)
    got = [s.get_min()]
    for _ in range(99_999):
        s.pop()
    got.append(s.get_min())
    expect(got, [1, 100_000], "min after 100,000 pushes, then after popping down to one")


CASES = [
    ("Min follows pushes and pops", lambda: expect(_run([("push", -2), ("push", 0), ("push", -3), ("min",), ("pop",), ("top",), ("min",)]), [-3, 0, -2], "results")),
    ("Single value", lambda: expect(_run([("push", 5), ("top",), ("min",)]), [5, 5], "results")),
    ("Duplicate minimum", lambda: expect(_run([("push", 2), ("push", 2), ("pop",), ("min",)]), [2], "results")),
    ("Min rises after popping the smallest", lambda: expect(_run([("push", 1), ("push", 5), ("push", 0), ("min",), ("pop",), ("min",)]), [0, 1], "results")),
    ("Negative values", lambda: expect(_run([("push", -5), ("push", -1), ("min",), ("top",)]), [-5, -1], "results")),
    ("Many pushes stay fast", _big),
]
'''

TRAPS = [
    "Keeping a single 'min' variable. After popping the minimum you have no way to know the next smallest.",
    "With a separate min stack, pushing to it only when the value is strictly smaller. Duplicates then break: pop the first copy and the minimum is lost. Use less-than-or-equal.",
    "Calling min() over the list in get_min, which is O(n) and fails the constant-time requirement.",
]

FOLLOWUPS = [
    {"q": "Can you use less space than a pair per entry?", "a": "Use a second stack that only grows when a value is less than or equal to the current minimum. It saves space when minimums are rare."},
    {"q": "How would you add a get_max too?", "a": "Store the running maximum in each pair as well. Same idea, one more field."},
    {"q": "Can you do it with O(1) extra space total?", "a": "Store the difference from the current minimum instead of the value, and decode on pop. It works but is easy to get wrong, so mention it and explain the pairs version first."},
]

FLASHCARDS = [
    {"front": "Min Stack: what does each stack entry hold?", "back": "The value and the minimum of everything at or below it."},
    {"front": "Min Stack: why does a single min variable fail?", "back": "After popping the minimum you cannot recover the previous one."},
    {"front": "Min Stack: complexity of push, pop, top, get_min", "back": "All O(1) time, O(n) space."},
]

RELATED = ["valid-parentheses", "daily-temperatures", "evaluate-reverse-polish-notation"]

VIDEO = "qkLl7nAwDPo"

WALK = {
    "call": "s = MinStack()\ns.push(5)\ns.push(3)\ns.push(7)\ns.push(2)\ns.get_min()\ns.pop()\ns.pop()\ns.get_min()",
    "watch": [
        "self.stack",
        "smallest"
    ],
    "notes": {
        "self.stack = []": "Each entry keeps the value and the smallest value at or below it.",
        "smallest = min(val, self.stack[-1][1]) if self.stack else val": "The new minimum is the smaller of this value and the old minimum.",
        "self.stack.append((val, smallest))": "Store the pair so the minimum travels with the entry.",
        "self.stack.pop()": "Popping removes the value and its minimum together, so the older minimum is back automatically.",
        "return self.stack[-1][0]": "The top value is the first part of the top pair.",
        "return self.stack[-1][1]": "The minimum is already stored on top, so no search is needed."
    }
}

LEETCODE = {
    "design": "MinStack",
    "methods": {"__init__": [], "push": ["val: int"], "pop": [], "top": [], "getMin": []},
    "returns": {"push": "None", "pop": "None", "top": "int", "getMin": "int"},
    "rename": {"getMin": "get_min"},
    "examples": [["[\"MinStack\",\"push\",\"push\",\"push\",\"getMin\",\"pop\",\"top\",\"getMin\"]", "[[],[-2],[0],[-3],[],[],[],[]]"]],
}
