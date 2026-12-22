SUMMARY = "Given a string, return the longest stretch of consecutive characters that reads the same forwards and backwards."

CUES = [
    "longest substring that is a palindrome",
    "a palindrome is symmetric around a centre",
    "contiguous, not a subsequence",
]

IDEA = "Every palindrome has a centre: one character (odd length) or the gap between two (even length). For each of the 2n-1 centres, grow outward while the two ends match and remember the longest. Define pal[i][j] = (s[i] == s[j] and pal[i+1][j-1]) if you want the table version."

APPROACHES = [
    {"name": "Check every substring", "idea": "For each pair (i, j), test whether s[i..j] is a palindrome.", "time": "O(n^3)", "space": "O(1)"},
    {"name": "Table of pal[i][j]", "idea": "pal[i][j] is true when the ends match and the inside is a palindrome. Fill by increasing length.", "time": "O(n^2)", "space": "O(n^2)"},
    {"name": "Expand around each centre", "idea": "Try 2n-1 centres and grow outward while the ends match. No table needed.", "time": "O(n^2)", "space": "O(1)"},
]

STARTER = '''def longest_palindrome(s: str) -> str:
    # Return the longest palindromic substring of s.
    pass
'''

SOLUTION = '''def longest_palindrome(s: str) -> str:
    best_lo, best_hi = 0, 0  # inclusive bounds of the best so far

    def grow(lo, hi):
        while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
            lo -= 1
            hi += 1
        return lo + 1, hi - 1

    for centre in range(len(s)):
        for lo, hi in (grow(centre, centre), grow(centre, centre + 1)):
            if hi - lo > best_hi - best_lo:
                best_lo, best_hi = lo, hi
    return s[best_lo:best_hi + 1]
'''

TESTS = '''
def _ok(s, length):
    got = longest_palindrome(s)
    assert isinstance(got, str), f"returned {got!r}, expected a string"
    assert len(got) == length, f"longest_palindrome({s[:20]!r}) returned length {len(got)}, expected {length}"
    assert got in s, f"{got!r} is not a substring"
    assert got == got[::-1], f"{got!r} is not a palindrome"


CASES = [
    ("Odd length, tie allowed", lambda: _ok("babad", 3)),
    ("Even length", lambda: _ok("cbbd", 2)),
    ("Single character", lambda: _ok("x", 1)),
    ("Whole string", lambda: _ok("racecar", 7)),
    ("No repeats, any one letter", lambda: _ok("abcde", 1)),
    ("Empty string", lambda: expect(longest_palindrome(""), "", "longest_palindrome('')")),
    ("Large input", lambda: _ok("ab" * 400 + "c" + "ba" * 400, 1601)),
]
'''

TRAPS = [
    "Only expanding around single-character centres misses even-length palindromes like 'abba'.",
    "Confusing a substring with a subsequence: the characters must be next to each other.",
    "Off-by-one when the expansion stops: the last matching pair is one step inside the loop's final lo and hi.",
]

FOLLOWUPS = [
    {"q": "Can you beat O(n^2)?", "a": "Yes: Manacher's algorithm finds all palindrome radii in O(n) by reusing mirror information from the current rightmost palindrome."},
    {"q": "How would you count them instead of finding the longest?", "a": "Count every successful expansion step from each centre; that is the next problem, palindromic substrings."},
    {"q": "What if you want the longest palindromic subsequence?", "a": "That is a 2D DP on (i, j): equal ends give 2 + inside, otherwise the max of dropping either end."},
]

FLASHCARDS = [
    {"front": "Longest palindromic substring: how many centres?", "back": "2n - 1: n characters plus n - 1 gaps."},
    {"front": "Longest palindromic substring: expand step", "back": "While s[lo] == s[hi], move lo left and hi right."},
    {"front": "Longest palindromic substring: time and space of expand-around-centre", "back": "O(n^2) time, O(1) space."},
    {"front": "Cue: 'palindrome' plus 'substring'", "back": "Think centres and expanding outward, or pal[i][j] from the inside out."},
]

RELATED = ["palindromic-substrings", "valid-palindrome", "longest-common-subsequence"]

WALK = {
    "call": "longest_palindrome(\"babad\")",
    "watch": [
        "s",
        "centre",
        "lo",
        "hi",
        "best = s[best_lo:best_hi + 1]"
    ],
    "pointers": {
        "centre": "s",
        "lo": "s",
        "hi": "s"
    },
    "notes": {
        "best_lo, best_hi = 0, 0": "Bounds of the longest palindrome seen so far.",
        "while lo >= 0 and hi < len(s) and s[lo] == s[hi]": "Keep widening while both ends match and stay inside the string.",
        "return lo + 1, hi - 1": "The loop stepped one too far on each side, so pull the bounds back in.",
        "for centre in range(len(s))": "Every palindrome has a centre, so try each one.",
        "grow(centre, centre), grow(centre, centre + 1)": "Odd palindromes centre on a letter, even ones between two letters.",
        "if hi - lo > best_hi - best_lo": "Keep it only if it is longer than the best so far."
    }
}

VIDEO = "XYQecbcd6_c"

LEETCODE = {
    "method": "longestPalindrome",
    "params": ["s: str"],
    "returns": "str",
    "ours": "longest_palindrome",
    "accept": (
        "def accept(args, got, want):\n"
        "    # Any longest palindrome is right: for babad, both bab and aba.\n"
        "    s = args[0]\n"
        "    return isinstance(got, str) and len(got) == len(want) and got == got[::-1] and got in s\n"
    ),
    "argnames": ["s"],
    "examples": [['"babad"'], ['"cbbd"']],
}
