SUMMARY = "Given a string made only of the bracket characters ()[]{}, say whether every bracket is closed by the right kind, in the right order."

CUES = [
    "brackets must close in the correct order",
    "the most recent opener must close first",
    "nested pairs",
]

IDEA = "The last bracket you opened is the first one that must be closed. That is a stack: push each opener, and on a closer, pop and check that it matches. At the end the stack must be empty."

APPROACHES = [
    {"name": "Remove pairs repeatedly", "idea": "Keep deleting the substrings (), [] and {} until nothing changes; valid if the string ends up empty.", "time": "O(n^2)", "space": "O(n)"},
    {"name": "Stack", "idea": "Push openers. On a closer, the top of the stack must be its matching opener. Empty stack at the end means valid.", "time": "O(n)", "space": "O(n)"},
]

STARTER = '''def is_valid(s: str) -> bool:
    # Return True if every bracket closes correctly and in order.
    pass
'''

SOLUTION = '''def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack  # leftover openers mean unclosed brackets
'''

TESTS = '''
CASES = [
    ("Simple pair", lambda: expect(is_valid("()"), True, 'is_valid("()")')),
    ("Three kinds side by side", lambda: expect(is_valid("()[]{}"), True, 'is_valid("()[]{}")')),
    ("Wrong closer", lambda: expect(is_valid("(]"), False, 'is_valid("(]")')),
    ("Bad order", lambda: expect(is_valid("([)]"), False, 'is_valid("([)]")')),
    ("Nested", lambda: expect(is_valid("{[()]}"), True, 'is_valid("{[()]}")')),
    ("Only a closer", lambda: expect(is_valid(")"), False, 'is_valid(")")')),
    ("Unclosed opener", lambda: expect(is_valid("(("), False, 'is_valid("((")')),
    ("Empty string", lambda: expect(is_valid(""), True, 'is_valid("")')),
    ("Large nested input", lambda: expect(is_valid("(" * 100_000 + ")" * 100_000), True, "100,000 nested pairs")),
    ("Large input, one mistake at the end", lambda: expect(is_valid("(" * 100_000 + ")" * 99_999 + "]"), False, "100,000 openers, wrong last closer")),
]
'''

TRAPS = [
    "Popping from an empty stack when the string starts with a closer. Check that the stack has something first.",
    "Returning True when the loop ends without checking that the stack is empty, so '((' passes.",
    "Only counting brackets of each kind. '([)]' has equal counts but is invalid, because order matters.",
]

FOLLOWUPS = [
    {"q": "What if the string also has letters and other characters?", "a": "Skip anything that is not a bracket. The stack logic does not change."},
    {"q": "What if there is only one kind of bracket?", "a": "Replace the stack with a counter: add one for an opener, subtract one for a closer, and fail if it ever goes below zero or ends non-zero. O(1) space."},
    {"q": "How would you find the longest valid substring?", "a": "Keep indices on the stack instead of characters. The distance between the current index and the new stack top is the length of the valid run ending here."},
]

FLASHCARDS = [
    {"front": "Valid Parentheses: which structure and why?", "back": "A stack, because the most recent opener must be closed first."},
    {"front": "Valid Parentheses: what do you do on a closing bracket?", "back": "Pop the stack and check the popped opener matches; fail if the stack is empty."},
    {"front": "Valid Parentheses: what is the last check after the loop?", "back": "The stack must be empty, or some opener was never closed."},
    {"front": "Cue: 'nested pairs that must close in order'", "back": "Stack."},
]

RELATED = ["min-stack", "generate-parentheses", "daily-temperatures"]

VIDEO = "WTzjTskDFMg"

WALK = {
    "call": "is_valid(\"({[]})\")",
    "watch": [
        "ch",
        "stack"
    ],
    "notes": {
        "pairs = {": "Each closing bracket maps to the opener it must match.",
        "stack = []": "Openers wait here until their closer shows up.",
        "if ch in pairs": "A closing bracket: time to check the most recent opener.",
        "stack.pop() != pairs[ch]": "The newest unclosed opener must be the partner of this closer; anything else is a crossed pair.",
        "stack.append(ch)": "An opener: remember it and wait for its closer.",
        "return not stack": "An empty stack means every opener was closed."
    }
}

LEETCODE = {
    "method": "isValid", "params": ["s: str"], "returns": "bool", "ours": "is_valid",
    "examples": [["\"()\""], ["\"()[]{}\""], ["\"(]\""], ["\"([])\""]],
}
