SUMMARY = "Given n pairs of parentheses, return every well-formed string you can make with them, in any order."

CUES = [
    "generate all valid combinations",
    "a count of pairs, small n",
    "each choice depends on what is already placed",
]

IDEA = "Build the string one character at a time. You may add an opening bracket while you have some left, and a closing bracket only while there are more opens than closes so far. This keeps every partial string valid, so you never build a bad one."

APPROACHES = [
    {"name": "Generate everything, then filter", "idea": "Build all 2^(2n) strings of ( and ), and keep the valid ones.", "time": "O(2^(2n) * n)", "space": "O(n)"},
    {"name": "Backtracking with counts", "idea": "Track how many opens and closes are used. Add ( if opens < n, add ) if closes < opens. Record the string when it has length 2n.", "time": "O(4^n / sqrt(n)) (the Catalan count of results, times n to build each)", "space": "O(n) beyond the output"},
]

STARTER = '''def generate_parenthesis(n: int) -> list[str]:
    # Return all well-formed strings with n pairs, in any order.
    pass
'''

SOLUTION = '''def generate_parenthesis(n: int) -> list[str]:
    result = []
    path = []

    def build(opens: int, closes: int) -> None:
        if len(path) == 2 * n:
            result.append("".join(path))
            return
        if opens < n:
            path.append("(")
            build(opens + 1, closes)
            path.pop()
        if closes < opens:  # a close is only legal if something is open
            path.append(")")
            build(opens, closes + 1)
            path.pop()

    build(0, 0)
    return result
'''

TESTS = '''
def _sorted(n):
    return sorted(generate_parenthesis(n))


def _big():
    got = generate_parenthesis(10)
    ok = len(got) == 16796 and len(set(got)) == 16796 and all(_valid(s) for s in got)
    expect(ok, True, "n = 10 gives 16,796 distinct valid strings")


def _valid(s):
    depth = 0
    for ch in s:
        depth += 1 if ch == "(" else -1
        if depth < 0:
            return False
    return depth == 0


CASES = [
    ("One pair", lambda: expect(_sorted(1), ["()"], "n = 1")),
    ("Two pairs", lambda: expect(_sorted(2), ["(())", "()()"], "n = 2")),
    ("Three pairs", lambda: expect(_sorted(3), ["((()))", "(()())", "(())()", "()(())", "()()()"], "n = 3")),
    ("Four pairs count", lambda: expect(len(set(generate_parenthesis(4))), 14, "distinct strings for n = 4")),
    ("Every result is valid", lambda: expect(all(_valid(s) and len(s) == 10 for s in generate_parenthesis(5)), True, "n = 5 results valid")),
    ("n = 10 stays fast", _big),
]
'''

TRAPS = [
    "Adding a closing bracket whenever closes < n. It must be closes < opens, or you build strings like ')('.",
    "Forgetting to undo the choice (pop) after the recursive call, so later branches see leftover characters.",
    "Building all strings and validating at the end. It works for tiny n and times out as n grows.",
]

FOLLOWUPS = [
    {"q": "How many results are there?", "a": "The n-th Catalan number: 1, 2, 5, 14, 42, and so on. That is why the time is exponential no matter what."},
    {"q": "How would you do it without recursion?", "a": "Keep an explicit stack of (string, opens, closes) states, or build level by level from the strings of n - 1 pairs."},
    {"q": "What if you had two kinds of brackets?", "a": "Track a stack of open brackets instead of a count, so you know which kind must close next."},
]

FLASHCARDS = [
    {"front": "Generate Parentheses: when can you add '('?", "back": "While opens used is less than n."},
    {"front": "Generate Parentheses: when can you add ')'?", "back": "While closes used is less than opens used."},
    {"front": "Generate Parentheses: how many results for n pairs?", "back": "The n-th Catalan number."},
    {"front": "Cue: 'generate all valid combinations'", "back": "Backtracking: choose, recurse, undo."},
]

RELATED = ["valid-parentheses", "evaluate-reverse-polish-notation", "daily-temperatures"]

VIDEO = "s9fokUqJ76A"

WALK = {
    "call": "generate_parenthesis(2)",
    "watch": [
        "opens",
        "closes",
        "path",
        "result"
    ],
    "notes": {
        "if len(path) == 2 * n": "The string is complete once it has n pairs.",
        "result.append(\"\".join(path))": "Save a finished string.",
        "if opens < n": "We may add an opener while we have fewer than n.",
        "path.append(\"(\")": "Try an opener.",
        "build(opens + 1, closes)": "Go deeper with one more open bracket.",
        "if closes < opens": "A closer is only legal if some opener is still unclosed.",
        "path.append(\")\")": "Try a closer.",
        "build(opens, closes + 1)": "Go deeper with one more closed bracket."
    }
}

LEETCODE = {
    "method": "generateParenthesis", "params": ["n: int"], "returns": "List[str]", "ours": "generate_parenthesis",
    "order": "any",
    "examples": [["3"], ["1"]],
}
