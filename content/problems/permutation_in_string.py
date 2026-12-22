SUMMARY = "Given two strings, say whether the second contains some rearrangement of the first as a contiguous piece."

CUES = [
    "some rearrangement of s1 appears inside s2",
    "fixed window of length len(s1)",
    "compare letter counts, not order",
]

IDEA = "A permutation of s1 has the same length and the same letter counts. Slide a window of length len(s1) across s2, keep its letter counts up to date, and compare with the counts of s1 each step."

APPROACHES = [
    {"name": "Sort every window", "idea": "For each window of the right length, sort it and compare with sorted s1.", "time": "O(n * m log m)", "space": "O(m)"},
    {"name": "Fixed window with counts", "idea": "Add the new character and remove the old one at each step, comparing count tables. Counting matches avoids full comparison.", "time": "O(n)", "space": "O(1) for a fixed alphabet"},
]

STARTER = '''def check_inclusion(s1: str, s2: str) -> bool:
    # Return True if s2 has a contiguous piece that is a rearrangement of s1.
    pass
'''

SOLUTION = '''def check_inclusion(s1: str, s2: str) -> bool:
    m = len(s1)
    if m > len(s2):
        return False
    need = {}
    for ch in s1:
        need[ch] = need.get(ch, 0) + 1
    window = {}
    for i, ch in enumerate(s2):
        window[ch] = window.get(ch, 0) + 1
        if i >= m:                       # drop the character that left the window
            old = s2[i - m]
            window[old] -= 1
            if window[old] == 0:
                del window[old]
        if window == need:
            return True
    return False
'''

TESTS = '''
CASES = [
    ("Permutation present", lambda: expect(check_inclusion("abc", "xxcbaxx"), True, 'check_inclusion("abc", "xxcbaxx")')),
    ("Letters present but never together", lambda: expect(check_inclusion("abc", "xxcbxax"), False, 'check_inclusion("abc", "xxcbxax")')),
    ("s1 longer than s2", lambda: expect(check_inclusion("abcd", "abc"), False, 'check_inclusion("abcd", "abc")')),
    ("Both one character", lambda: expect(check_inclusion("a", "a"), True, 'check_inclusion("a", "a")')),
    ("Repeated letters need right counts", lambda: expect(check_inclusion("aab", "abxab"), False, 'check_inclusion("aab", "abxab")')),
    ("Repeated letters, match", lambda: expect(check_inclusion("aab", "abaab"), True, 'check_inclusion("aab", "abaab")')),
    ("Whole string is the permutation", lambda: expect(check_inclusion("abc", "cab"), True, 'check_inclusion("abc", "cab")')),
    ("Large, no match", lambda: expect(check_inclusion("a" * 2000, "ab" * 50_000), False, "check_inclusion('a' * 2000, 'ab' * 50000)")),
    ("Large, match at the end", lambda: expect(check_inclusion("ab" * 1000, "c" * 100_000 + "ba" * 1000), True, "match at the very end of a large string")),
]
'''

TRAPS = [
    "Looking for s1 as a substring. A permutation means any order of the same letters.",
    "Sorting each window, which is O(n * m log m) and times out on long strings.",
    "Forgetting to remove the character that slid out, or leaving zero counts in a dictionary and then comparing tables that differ only by zeros.",
]

FOLLOWUPS = [
    {"q": "Can the comparison be made O(1) per step?", "a": "Yes. Track how many letters currently have the right count. When that number equals the number of distinct letters in s1, you have a match."},
    {"q": "How do you return all start positions?", "a": "Same window, but append the start index each time the counts match. That is Find All Anagrams in a String."},
    {"q": "What if s1 may include any Unicode character?", "a": "Use dictionaries instead of 26-slot arrays. The window logic doesn't change."},
]

FLASHCARDS = [
    {"front": "Permutation in String: window size?", "back": "Always len(s1), a fixed-size window."},
    {"front": "Permutation in String: what makes two windows match?", "back": "Identical letter counts."},
    {"front": "Permutation in String: how to update the window?", "back": "Add the new right character and remove the old left one."},
]

RELATED = ["valid-anagram", "minimum-window-substring", "longest-repeating-character-replacement"]

WALK = {'call': 'check_inclusion("ab", "eidba")',
 'watch': ['s2', 'need', 'window', 'i'],
 'pointers': {'i': 's2'},
 'notes': {'m = len(s1)': 'The window is always this long.',
           'need[ch] = need.get(ch, 0) + 1': 'What a permutation must contain.',
           'window[ch] = window.get(ch, 0) + 1': 'The new character enters the window.',
           'if i >= m': 'The window is now too long by one.',
           'old = s2[i - m]': 'This character just slid out of the window.',
           'del window[old]': 'Remove zero counts so the dictionaries compare equal.',
           'if window == need': 'Same letters and counts means a permutation.'}}

VIDEO = 'UbyhOgBN834'

LEETCODE = {
    "method": "checkInclusion",
    "params": [
        "s1: str",
        "s2: str"
    ],
    "returns": "bool",
    "ours": "check_inclusion",
    "examples": [
        [
            "\"ab\"",
            "\"eidbaooo\""
        ],
        [
            "\"ab\"",
            "\"eidboaoo\""
        ]
    ]
}
