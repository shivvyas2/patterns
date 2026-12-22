SUMMARY = "You climb a staircase taking 1 or 2 steps at a time. Count the different orders of steps that reach the top."

CUES = [
    "count the number of ways",
    "each move is a small fixed choice (1 or 2 steps)",
    "the answer for n depends on smaller n",
]

IDEA = "Let ways[i] be the number of ways to stand on step i. You reach step i from step i-1 or step i-2, so ways[i] = ways[i-1] + ways[i-2]. That is the Fibonacci rule, and you only need the last two values."

APPROACHES = [
    {"name": "Plain recursion", "idea": "ways(n) = ways(n-1) + ways(n-2), with ways(0) = ways(1) = 1. The same sub-problems get solved again and again.", "time": "O(2^n)", "space": "O(n)"},
    {"name": "Table, bottom-up", "idea": "Fill ways[0..n] from the left, each entry from the two before it.", "time": "O(n)", "space": "O(n)"},
    {"name": "Two variables", "idea": "Only the last two entries are ever read, so keep just those.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def climb_stairs(n: int) -> int:
    # Return the number of ways to climb n steps using 1 or 2 at a time.
    pass
'''

SOLUTION = '''def climb_stairs(n: int) -> int:
    prev, cur = 1, 1  # ways to reach step 0 and step 1
    for _ in range(n - 1):
        prev, cur = cur, prev + cur
    return cur
'''

TESTS = '''
CASES = [
    ("Two steps", lambda: expect(climb_stairs(2), 2, "climb_stairs(2)")),
    ("Three steps", lambda: expect(climb_stairs(3), 3, "climb_stairs(3)")),
    ("One step", lambda: expect(climb_stairs(1), 1, "climb_stairs(1)")),
    ("Zero steps is one way: do nothing", lambda: expect(climb_stairs(0), 1, "climb_stairs(0)")),
    ("Ten steps", lambda: expect(climb_stairs(10), 89, "climb_stairs(10)")),
    ("Large n", lambda: expect(climb_stairs(90), 4660046610375530309, "climb_stairs(90)")),
]
'''

TRAPS = [
    "Getting the base cases wrong: one step has 1 way, two steps have 2. Starting both at 1 for steps 0 and 1 keeps it clean.",
    "Plain recursion with no memo looks right and passes small tests, then times out around n = 40.",
    "Off-by-one in the loop count when you keep only two variables.",
]

FOLLOWUPS = [
    {"q": "What if you could also take 3 steps?", "a": "ways[i] = ways[i-1] + ways[i-2] + ways[i-3]. Keep three variables, or a table with a loop over the allowed step sizes."},
    {"q": "What if some steps are broken and can't be stepped on?", "a": "Set ways[i] = 0 for broken steps and keep the same rule for the others."},
    {"q": "Can you do better than O(n)?", "a": "Yes: raise a 2x2 Fibonacci matrix to the n-th power with repeated squaring for O(log n)."},
]

FLASHCARDS = [
    {"front": "Climbing stairs: what is ways[i]?", "back": "The number of ways to reach step i."},
    {"front": "Climbing stairs: the step that builds it", "back": "ways[i] = ways[i-1] + ways[i-2]."},
    {"front": "Climbing stairs: base cases", "back": "ways[0] = 1 and ways[1] = 1."},
    {"front": "Cue: count ways to reach n using small fixed moves", "back": "1D DP over positions; keep only as many previous values as the moves look back."},
]

RELATED = ["house-robber", "coin-change", "decode-ways"]

WALK = {
    "call": "climb_stairs(6)",
    "watch": [
        "n",
        "prev",
        "cur"
    ],
    "notes": {
        "prev, cur = 1, 1": "Ways to reach step 0 and step 1: one each.",
        "for _ in range(n - 1)": "Each pass moves up one step, starting from step 2.",
        "prev, cur = cur, prev + cur": "You arrive from one step below or two below, so the ways add up. Then slide the window up.",
        "return cur": "cur now holds the ways to reach step n."
    }
}

VIDEO = "Y0lT9Fck7qI"

LEETCODE = {
    "method": "climbStairs",
    "params": ["n: int"],
    "returns": "int",
    "ours": "climb_stairs",
    "examples": [['2'], ['3']],
}
