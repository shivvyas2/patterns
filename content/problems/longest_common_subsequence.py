SUMMARY = "Given two strings, find the length of the longest sequence of characters that appears in both in the same order. The characters need not be next to each other."

CUES = [
    "two strings, longest shared subsequence",
    "order matters, gaps are allowed",
    "only the length is asked",
]

IDEA = "Let lcs[i][j] be the answer for the first i characters of a and the first j of b. If a[i-1] == b[j-1], the match extends the diagonal: lcs[i][j] = lcs[i-1][j-1] + 1. Otherwise drop a character from one side: max(lcs[i-1][j], lcs[i][j-1])."

APPROACHES = [
    {"name": "Plain recursion", "idea": "Compare the first characters; if equal, count one and recurse on both tails, else try dropping from each string.", "time": "O(2^(m+n))", "space": "O(m+n)"},
    {"name": "Grid table", "idea": "Fill an (m+1) by (n+1) table row by row with the match/drop rule.", "time": "O(m * n)", "space": "O(m * n)"},
    {"name": "Two rows", "idea": "Each row reads only the row above, so keep the previous row and the current one.", "time": "O(m * n)", "space": "O(n)"},
]

STARTER = '''def longest_common_subsequence(a: str, b: str) -> int:
    # Return the length of the longest subsequence shared by a and b.
    pass
'''

SOLUTION = '''def longest_common_subsequence(a: str, b: str) -> int:
    prev = [0] * (len(b) + 1)  # row for the first i-1 characters of a
    for x in a:
        cur = [0]
        for j, y in enumerate(b, start=1):
            if x == y:
                cur.append(prev[j - 1] + 1)
            else:
                cur.append(max(prev[j], cur[j - 1]))
        prev = cur
    return prev[-1]
'''

TESTS = '''
CASES = [
    ("Shared letters in order", lambda: expect(longest_common_subsequence("abcde", "ace"), 3, "lcs('abcde', 'ace')")),
    ("Identical", lambda: expect(longest_common_subsequence("abc", "abc"), 3, "lcs('abc', 'abc')")),
    ("Nothing in common", lambda: expect(longest_common_subsequence("abc", "xyz"), 0, "lcs('abc', 'xyz')")),
    ("Empty first string", lambda: expect(longest_common_subsequence("", "abc"), 0, "lcs('', 'abc')")),
    ("Empty second string", lambda: expect(longest_common_subsequence("abc", ""), 0, "lcs('abc', '')")),
    ("Order matters", lambda: expect(longest_common_subsequence("abc", "cba"), 1, "lcs('abc', 'cba')")),
    ("Repeated letters", lambda: expect(longest_common_subsequence("aabbcc", "abcabc"), 4, "lcs('aabbcc', 'abcabc')")),
    ("Large input", lambda: expect(longest_common_subsequence("ab" * 500, "ba" * 500), 999, "lcs('ab' * 500, 'ba' * 500)")),
]
'''

TRAPS = [
    "Mixing it up with longest common substring, where the characters must be contiguous and a mismatch resets to 0.",
    "On a mismatch, taking only one of the two drops instead of the max of both.",
    "Indexing the table by characters instead of prefix lengths, which forces special cases for the first row and column.",
]

FOLLOWUPS = [
    {"q": "How do you recover the subsequence itself?", "a": "Keep the full table and walk back from the corner: on a match go diagonal and record the character; otherwise move toward the larger neighbour."},
    {"q": "Can you keep O(n) space and still recover it?", "a": "Yes, with Hirschberg's divide and conquer, which finds the middle split with two-row passes from each end."},
    {"q": "Where does this show up in practice?", "a": "Diff tools (the shortest edit script is built on it), and it is the base of edit distance."},
]

FLASHCARDS = [
    {"front": "LCS: what is lcs[i][j]?", "back": "The longest common subsequence of the first i characters of a and the first j of b."},
    {"front": "LCS: match step", "back": "If a[i-1] == b[j-1]: lcs[i][j] = lcs[i-1][j-1] + 1."},
    {"front": "LCS: mismatch step", "back": "max(lcs[i-1][j], lcs[i][j-1])."},
    {"front": "LCS: space-saving trick", "back": "Keep only the previous row: O(min(m, n)) space."},
]

RELATED = ["edit-distance", "longest-increasing-subsequence", "unique-paths"]

WALK = {
    "call": "longest_common_subsequence(\"abcde\", \"ace\")",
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
        "prev = [0] * (len(b) + 1)": "A row of zeros: an empty piece of a has nothing in common with b.",
        "for x in a": "One row per letter of a.",
        "cur = [0]": "An empty piece of b matches nothing.",
        "for j, y in enumerate(b, start=1)": "Compare x with each letter of b.",
        "cur.append(prev[j - 1] + 1)": "The letters match, so extend the best answer from before both letters.",
        "cur.append(max(prev[j], cur[j - 1]))": "No match: drop a letter from a or from b and keep the better result.",
        "prev = cur": "The finished row becomes the previous row.",
        "return prev[-1]": "The last cell covers all of a and all of b."
    }
}

VIDEO = "Ua0GhsJSlWM"

LEETCODE = {
    "method": "longestCommonSubsequence",
    "params": ["text1: str", "text2: str"],
    "returns": "int",
    "ours": "longest_common_subsequence",
    "examples": [['"abcde"', '"ace"'], ['"abc"', '"abc"'], ['"abc"', '"def"']],
}
