SUMMARY = "A robot starts at the top-left of a grid and can only move right or down. Count the different routes to the bottom-right corner."

CUES = [
    "count paths on a grid",
    "moves only right or down",
    "each cell is reached from two neighbours",
]

IDEA = "Let paths[r][c] be the number of routes to cell (r, c). You arrive from above or from the left, so paths[r][c] = paths[r-1][c] + paths[r][c-1], and the first row and column are all 1. One row at a time is enough, since each cell reads only the cell above (the old value) and the cell to its left."

APPROACHES = [
    {"name": "Plain recursion", "idea": "paths(r, c) = paths(r-1, c) + paths(r, c-1). The same cells are reached again and again.", "time": "O(2^(m+n))", "space": "O(m+n)"},
    {"name": "Grid table", "idea": "Fill an m by n table row by row with the sum-of-two rule.", "time": "O(m * n)", "space": "O(m * n)"},
    {"name": "One row", "idea": "Keep one row and update it left to right: row[c] += row[c-1].", "time": "O(m * n)", "space": "O(n)"},
]

STARTER = '''def unique_paths(m: int, n: int) -> int:
    # Return the number of right/down routes across a grid with m rows and n columns.
    pass
'''

SOLUTION = '''def unique_paths(m: int, n: int) -> int:
    row = [1] * n  # the first row: one way to reach each cell
    for _ in range(m - 1):
        for c in range(1, n):
            row[c] += row[c - 1]  # old row[c] is "from above", row[c-1] is "from the left"
    return row[-1]
'''

TESTS = '''
from math import comb

CASES = [
    ("Three by four", lambda: expect(unique_paths(3, 4), 10, "unique_paths(3, 4)")),
    ("Tall and thin", lambda: expect(unique_paths(4, 2), 4, "unique_paths(4, 2)")),
    ("Single cell", lambda: expect(unique_paths(1, 1), 1, "unique_paths(1, 1)")),
    ("Single row", lambda: expect(unique_paths(1, 8), 1, "unique_paths(1, 8)")),
    ("Single column", lambda: expect(unique_paths(8, 1), 1, "unique_paths(8, 1)")),
    ("Two by two", lambda: expect(unique_paths(2, 2), 2, "unique_paths(2, 2)")),
    ("Large grid", lambda: expect(unique_paths(100, 100), comb(198, 99), "unique_paths(100, 100)")),
]
'''

TRAPS = [
    "Swapping rows and columns when reading m and n; the answer is symmetric, but your table sizes are not.",
    "Starting the table with zeros so every cell stays zero. The first row and column must be 1.",
    "Plain recursion on a 20 by 20 grid already takes far too long.",
]

FOLLOWUPS = [
    {"q": "Is there a closed form?", "a": "Yes: you make m-1 down moves and n-1 right moves in any order, so the count is C(m+n-2, m-1)."},
    {"q": "What if some cells are blocked?", "a": "Set paths to 0 for blocked cells and keep the same sum rule. That is Unique Paths II."},
    {"q": "What if you also need the cheapest path with cell costs?", "a": "Replace the sum with a min: cost[r][c] = grid[r][c] + min(cost above, cost left)."},
]

FLASHCARDS = [
    {"front": "Unique paths: what is paths[r][c]?", "back": "The number of right/down routes from the start to cell (r, c)."},
    {"front": "Unique paths: the step that builds it", "back": "paths[r][c] = paths[r-1][c] + paths[r][c-1]."},
    {"front": "Unique paths: closed form", "back": "C(m+n-2, m-1)."},
    {"front": "Unique paths: how to use O(n) space", "back": "Keep one row; row[c] += row[c-1]."},
]

RELATED = ["climbing-stairs", "longest-common-subsequence", "edit-distance"]

WALK = {
    "call": "unique_paths(3, 4)",
    "watch": [
        "row",
        "c"
    ],
    "pointers": {
        "c": "row"
    },
    "notes": {
        "row = [1] * n": "The top row: only one way to reach each cell, going right.",
        "for _ in range(m - 1)": "Each pass builds the next row down.",
        "for c in range(1, n)": "The first column stays 1, since you can only come from above.",
        "row[c] += row[c - 1]": "Ways from above (old value) plus ways from the left (already updated).",
        "return row[-1]": "The bottom-right corner."
    }
}

VIDEO = "IlEsdxuD4lY"

LEETCODE = {
    "method": "uniquePaths",
    "params": ["m: int", "n: int"],
    "returns": "int",
    "ours": "unique_paths",
    "examples": [['3', '7'], ['3', '2']],
}
