SUMMARY = "Count how many substrings of a string are palindromes. Substrings at different positions count separately, even if they look the same."

CUES = [
    "count all palindromic substrings",
    "positions matter, not distinct values",
    "palindromes grow from a centre",
]

IDEA = "Each palindrome has one centre, either a character or a gap between two. From each of the 2n-1 centres, expand outward while the ends match, and add one to the count for every step that still matches."

APPROACHES = [
    {"name": "Check every substring", "idea": "Test each of the O(n^2) substrings by reversing it.", "time": "O(n^3)", "space": "O(1)"},
    {"name": "Table pal[i][j]", "idea": "pal[i][j] is true when s[i] == s[j] and the inside is a palindrome; count the trues.", "time": "O(n^2)", "space": "O(n^2)"},
    {"name": "Expand around each centre", "idea": "For each centre, grow outward and count each match. No table.", "time": "O(n^2)", "space": "O(1)"},
]

STARTER = '''def count_substrings(s: str) -> int:
    # Return how many palindromic substrings s has, counting by position.
    pass
'''

SOLUTION = '''def count_substrings(s: str) -> int:
    count = 0
    for centre in range(len(s)):
        for lo, hi in ((centre, centre), (centre, centre + 1)):  # odd, then even
            while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
                count += 1
                lo -= 1
                hi += 1
    return count
'''

TESTS = '''
CASES = [
    ("All different", lambda: expect(count_substrings("abc"), 3, "count_substrings('abc')")),
    ("All the same", lambda: expect(count_substrings("aaa"), 6, "count_substrings('aaa')")),
    ("Even palindrome", lambda: expect(count_substrings("abba"), 6, "count_substrings('abba')")),
    ("Single character", lambda: expect(count_substrings("z"), 1, "count_substrings('z')")),
    ("Empty string", lambda: expect(count_substrings(""), 0, "count_substrings('')")),
    ("Mixed", lambda: expect(count_substrings("racecar"), 10, "count_substrings('racecar')")),
    ("Large input", lambda: expect(count_substrings("a" * 1500), 1500 * 1501 // 2, "count_substrings('a' * 1500)")),
]
'''

TRAPS = [
    "Counting distinct palindromes. Two equal substrings at different positions both count.",
    "Forgetting the even-length centres, which misses cases like 'aa' and 'abba'.",
    "Counting only the longest palindrome per centre instead of every step of the expansion.",
]

FOLLOWUPS = [
    {"q": "Can it be done in O(n)?", "a": "Yes, with Manacher's algorithm: the palindrome radii it computes sum to the count."},
    {"q": "What if you want only distinct palindromes?", "a": "Collect them in a set (or use a palindromic tree) instead of a counter."},
    {"q": "What is the answer for a string of n equal letters?", "a": "Every substring is a palindrome, so n(n+1)/2."},
]

FLASHCARDS = [
    {"front": "Palindromic substrings: when do you add to the count?", "back": "Each time an expansion step still has matching ends."},
    {"front": "Palindromic substrings: odd and even centres", "back": "Start (i, i) for odd and (i, i+1) for even."},
    {"front": "Palindromic substrings: DP definition", "back": "pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i+1][j-1])."},
]

RELATED = ["longest-palindromic-substring", "valid-palindrome", "decode-ways"]

WALK = {
    "call": "count_substrings(\"aaa\")",
    "watch": [
        "s",
        "centre",
        "lo",
        "hi",
        "count"
    ],
    "pointers": {
        "centre": "s",
        "lo": "s",
        "hi": "s"
    },
    "notes": {
        "for centre in range(len(s))": "Every palindrome has a centre, so try each one.",
        "for lo, hi in ((centre, centre), (centre, centre + 1))": "Odd palindromes centre on a letter, even ones between two letters.",
        "while lo >= 0 and hi < len(s) and s[lo] == s[hi]": "While the ends match, the slice from lo to hi is a palindrome.",
        "count += 1": "Each successful widening is one more palindromic substring.",
        "lo -= 1": "Step outwards to test the next bigger palindrome around the same centre."
    }
}

VIDEO = "4RACzI5-du8"

LEETCODE = {
    "method": "countSubstrings",
    "params": ["s: str"],
    "returns": "int",
    "ours": "count_substrings",
    "examples": [['"abc"'], ['"aaa"']],
}
