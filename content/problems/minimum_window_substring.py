SUMMARY = "Given strings s and t, find the shortest piece of s that contains every character of t, counting repeats. Return it, or an empty string if none exists."

CUES = [
    "smallest window that contains all needed characters",
    "t may have repeated letters, and counts matter",
    "expand to become valid, shrink to become minimal",
]

IDEA = "Grow the right edge until the window has everything t needs. Then shrink the left edge as far as it can go while staying valid, recording the best window. Then move the left edge once more to break validity and continue growing."

APPROACHES = [
    {"name": "Check every substring", "idea": "For each substring of s, count its characters and see if it covers t.", "time": "O(n^2 * m) or worse", "space": "O(m)"},
    {"name": "Sliding window with a missing-count", "idea": "Track how many required characters are still missing. Expand right until it is zero, then shrink left while it stays zero.", "time": "O(n + m)", "space": "O(m)"},
]

STARTER = '''def min_window(s: str, t: str) -> str:
    # Return the shortest piece of s containing every character of t (with counts), or "".
    pass
'''

SOLUTION = '''def min_window(s: str, t: str) -> str:
    if not t or len(t) > len(s):
        return ""
    need = {}
    for ch in t:
        need[ch] = need.get(ch, 0) + 1
    missing = len(t)          # characters of t not yet covered, with repeats
    best_start, best_len = 0, float("inf")
    left = 0
    for right, ch in enumerate(s):
        if need.get(ch, 0) > 0:
            missing -= 1
        need[ch] = need.get(ch, 0) - 1
        while missing == 0:   # window is valid, try to shrink it
            if right - left + 1 < best_len:
                best_start, best_len = left, right - left + 1
            need[s[left]] += 1
            if need[s[left]] > 0:
                missing += 1
            left += 1
    return "" if best_len == float("inf") else s[best_start:best_start + best_len]
'''

TESTS = '''
CASES = [
    ("Window in the middle", lambda: expect(min_window("xxabbcxx", "abc"), "abbc", 'min_window("xxabbcxx", "abc")')),
    ("No such window", lambda: expect(min_window("aabbcc", "abd"), "", 'min_window("aabbcc", "abd")')),
    ("t longer than s", lambda: expect(min_window("ab", "abc"), "", 'min_window("ab", "abc")')),
    ("Whole string", lambda: expect(min_window("a", "a"), "a", 'min_window("a", "a")')),
    ("Repeated letters in t", lambda: expect(min_window("abcaab", "aa"), "aa", 'min_window("abcaab", "aa")')),
    ("Counts matter", lambda: expect(min_window("aabbcc", "abb"), "abb", 'min_window("aabbcc", "abb")')),
    ("Empty t", lambda: expect(min_window("abc", ""), "", 'min_window("abc", "")')),
    ("Large input", lambda: expect(min_window("a" * 100_000 + "bc" + "x" * 100_000, "abc"), "abc", "min_window('a' * 100000 + 'bc' + 'x' * 100000, 'abc')")),
    ("Large, nothing works", lambda: expect(min_window("ab" * 100_000, "abc"), "", "min_window('ab' * 100000, 'abc')")),
]
'''

TRAPS = [
    "Ignoring counts. If t is 'aa', one 'a' in the window is not enough.",
    "Checking the whole count table every step. Track a single 'missing' number instead.",
    "Not recording the best window before shrinking. Record it while the window is valid.",
    "Returning a window length instead of the substring itself.",
]

FOLLOWUPS = [
    {"q": "How do you keep the check O(1) per step?", "a": "Keep a single count of how many characters of t are still missing. It goes down when a needed character enters and up when one leaves."},
    {"q": "What if you must return every shortest window?", "a": "Keep a list of windows of the best length. Reset the list when you find a shorter one."},
    {"q": "How does this differ from Permutation in String?", "a": "There the window has a fixed size and must match exactly. Here the window size changes and extra characters are allowed."},
]

FLASHCARDS = [
    {"front": "Minimum Window Substring: when do you shrink?", "back": "While the window still contains everything t needs."},
    {"front": "Minimum Window Substring: what is 'missing'?", "back": "How many required characters, with repeats, are still not covered."},
    {"front": "Minimum Window Substring: time?", "back": "O(n + m), since each edge moves right only."},
]

RELATED = ["permutation-in-string", "longest-substring-without-repeating-characters", "sliding-window-maximum"]

WALK = {'call': 'min_window("XABYC", "ABC")',
 'watch': ['s', 'need', 'missing', 'left', 'right', 'best_len'],
 'pointers': {'left': 's', 'right': 's'},
 'notes': {'missing = len(t)': 'How many needed characters we still lack.',
           'if need.get(ch, 0) > 0': 'This character is still needed, so it counts.',
           'missing -= 1': 'One fewer needed character missing.',
           'need[ch] = need.get(ch, 0) - 1': 'Extra characters go negative, so we know they are spare.',
           'while missing == 0': 'The window is valid: shrink it from the left while it stays valid.',
           'best_start, best_len = left, right - left + 1': 'A smaller valid window: save it.',
           'if need[s[left]] > 0': 'We just dropped a character we truly need.',
           'left += 1': 'Move the left edge in.'}}

VIDEO = 'jSto0O4AJbM'

LEETCODE = {
    "method": "minWindow",
    "params": [
        "s: str",
        "t: str"
    ],
    "returns": "str",
    "ours": "min_window",
    "examples": [
        [
            "\"ADOBECODEBANC\"",
            "\"ABC\""
        ],
        [
            "\"a\"",
            "\"a\""
        ],
        [
            "\"a\"",
            "\"aa\""
        ]
    ]
}
