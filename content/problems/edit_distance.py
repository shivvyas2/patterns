SUMMARY = "Find the fewest single-character edits (insert, delete or replace) needed to turn one word into another."

CUES = [
    "minimum number of edits between two strings",
    "insert, delete, replace",
    "two prefixes shrink together",
]

IDEA = "Let dist[i][j] be the fewest edits to turn the first i characters of a into the first j of b. If the last characters match, dist[i][j] = dist[i-1][j-1]. Otherwise it is 1 + the best of delete (dist[i-1][j]), insert (dist[i][j-1]) or replace (dist[i-1][j-1]). The first row and column are just i and j."

APPROACHES = [
    {"name": "Plain recursion", "idea": "Compare the last characters; on a mismatch try all three edits and recurse.", "time": "O(3^(m+n))", "space": "O(m+n)"},
    {"name": "Grid table", "idea": "Fill an (m+1) by (n+1) table with the match/three-edits rule.", "time": "O(m * n)", "space": "O(m * n)"},
    {"name": "Two rows", "idea": "Each row reads only the one above, so keep two rows.", "time": "O(m * n)", "space": "O(n)"},
]

STARTER = '''def min_distance(a: str, b: str) -> int:
    # Return the fewest insert, delete or replace edits to turn a into b.
    pass
'''

SOLUTION = '''def min_distance(a: str, b: str) -> int:
    prev = list(range(len(b) + 1))  # turning "" into b[:j] takes j inserts
    for i, x in enumerate(a, start=1):
        cur = [i]  # turning a[:i] into "" takes i deletes
        for j, y in enumerate(b, start=1):
            if x == y:
                cur.append(prev[j - 1])
            else:
                cur.append(1 + min(prev[j], cur[j - 1], prev[j - 1]))
        prev = cur
    return prev[-1]
'''

TESTS = '''
CASES = [
    ("Mixed edits", lambda: expect(min_distance("kitten", "sitting"), 3, "min_distance('kitten', 'sitting')")),
    ("Same word", lambda: expect(min_distance("code", "code"), 0, "min_distance('code', 'code')")),
    ("From empty", lambda: expect(min_distance("", "abc"), 3, "min_distance('', 'abc')")),
    ("To empty", lambda: expect(min_distance("abc", ""), 3, "min_distance('abc', '')")),
    ("Both empty", lambda: expect(min_distance("", ""), 0, "min_distance('', '')")),
    ("One replace", lambda: expect(min_distance("cat", "cut"), 1, "min_distance('cat', 'cut')")),
    ("Insert in the middle", lambda: expect(min_distance("ac", "abc"), 1, "min_distance('ac', 'abc')")),
    ("Large input", lambda: expect(min_distance("ab" * 400, "ba" * 400), 2, "min_distance('ab' * 400, 'ba' * 400)")),
]
'''

TRAPS = [
    "Forgetting the first row and column: turning a prefix into the empty string costs its length.",
    "Counting a match as a cost of 1. A match is free and moves diagonally.",
    "Mixing up which neighbour is which edit. Delete from a is dist[i-1][j], insert into a is dist[i][j-1], replace is the diagonal.",
]

FOLLOWUPS = [
    {"q": "How do you list the actual edits?", "a": "Keep the full table and walk back from the corner, choosing the neighbour that explains the value."},
    {"q": "What if replace costs 2, as insert plus delete?", "a": "Change the diagonal term to prev[j-1] + 2. With that cost, edit distance relates directly to the longest common subsequence."},
    {"q": "What if you only need to know whether the distance is at most k?", "a": "Compute only a band of width 2k+1 around the diagonal, for O(n * k) time."},
]

FLASHCARDS = [
    {"front": "Edit distance: what is dist[i][j]?", "back": "Fewest edits to turn the first i characters of a into the first j of b."},
    {"front": "Edit distance: match step", "back": "If the characters match: dist[i][j] = dist[i-1][j-1], no cost."},
    {"front": "Edit distance: mismatch step", "back": "1 + min(delete, insert, replace) = 1 + min(dist[i-1][j], dist[i][j-1], dist[i-1][j-1])."},
    {"front": "Edit distance: base cases", "back": "dist[i][0] = i and dist[0][j] = j."},
]

RELATED = ["longest-common-subsequence", "unique-paths", "word-break"]

WALK = {
    "call": "min_distance(\"horse\", \"ros\")",
    "watch": [
        "prev",
        "cur",
        "x",
        "y",
        "j"
    ],
    "pointers": {
        "j": "prev"
    },
    "notes": {
        "prev = list(range(len(b) + 1))": "Turning an empty a into b[:j] takes j inserts.",
        "for i, x in enumerate(a, start=1)": "One row per letter of a.",
        "cur = [i]": "Turning a[:i] into nothing takes i deletes.",
        "cur.append(prev[j - 1])": "The letters match, so no edit is needed.",
        "cur.append(1 + min(prev[j], cur[j - 1], prev[j - 1]))": "One edit on top of the cheapest of: delete, insert, or replace.",
        "prev = cur": "The finished row becomes the previous row.",
        "return prev[-1]": "The cost to turn all of a into all of b."
    }
}

VIDEO = "XYi2-LPrwm4"

LEETCODE = {
    "method": "minDistance",
    "params": ["word1: str", "word2: str"],
    "returns": "int",
    "ours": "min_distance",
    "examples": [['"horse"', '"ros"'], ['"intention"', '"execution"']],
}
