SUMMARY = "Given a string, return the length of the longest stretch of consecutive characters in which no character repeats."

CUES = [
    "longest substring with a property",
    "no repeated characters",
    "a contiguous stretch, not a subsequence",
]

IDEA = "Grow a window on the right one character at a time. If the new character is already inside the window, jump the left edge past its previous position. Record the window length each step."

APPROACHES = [
    {"name": "Check every substring", "idea": "For each start, extend until a repeat appears, tracking the longest.", "time": "O(n^2)", "space": "O(k) for k distinct characters"},
    {"name": "Sliding window with last-seen positions", "idea": "Store each character's last index. On a repeat inside the window, move left to one past that index.", "time": "O(n)", "space": "O(k) for k distinct characters"},
]

STARTER = '''def length_of_longest_substring(s: str) -> int:
    # Return the length of the longest substring with no repeated character.
    pass
'''

SOLUTION = '''def length_of_longest_substring(s: str) -> int:
    last = {}   # character -> index where we last saw it
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1       # drop everything up to the earlier copy
        last[ch] = right
        best = max(best, right - left + 1)
    return best
'''

TESTS = '''
CASES = [
    ("Repeat inside a window", lambda: expect(length_of_longest_substring("dvdf"), 3, 'length_of_longest_substring("dvdf")')),
    ("Old repeat must not move left back", lambda: expect(length_of_longest_substring("abba"), 2, 'length_of_longest_substring("abba")')),
    ("Empty string", lambda: expect(length_of_longest_substring(""), 0, 'length_of_longest_substring("")')),
    ("All the same", lambda: expect(length_of_longest_substring("aaaa"), 1, 'length_of_longest_substring("aaaa")')),
    ("All different", lambda: expect(length_of_longest_substring("abcdef"), 6, 'length_of_longest_substring("abcdef")')),
    ("A space counts", lambda: expect(length_of_longest_substring(" "), 1, 'length_of_longest_substring(" ")')),
    ("Large input", lambda: expect(length_of_longest_substring("abcdefghij" * 30_000), 10, "length_of_longest_substring('abcdefghij' * 30000)")),
    ("Large, all different characters in a long run", lambda: expect(length_of_longest_substring("".join(chr(65 + i) for i in range(2000)) * 50), 2000, "2000 distinct characters repeated")),
]
'''

TRAPS = [
    "Moving left backward. In 'abba', the first 'a' is already outside the window when the last 'a' arrives. Take the max or check last[ch] >= left.",
    "Clearing the whole window on a repeat instead of only moving left past the old copy.",
    "Confusing substring (contiguous) with subsequence (any order of kept characters).",
]

FOLLOWUPS = [
    {"q": "What if you may use at most k distinct characters?", "a": "Same window, but count characters inside it and shrink from the left whenever distinct characters exceed k."},
    {"q": "What changes if the string is Unicode?", "a": "The dictionary approach already handles any character. Be ready to say whether you mean code points or user-visible characters."},
    {"q": "Can you use a set instead of a dictionary?", "a": "Yes: on a repeat, remove characters from the left one by one until the duplicate is gone. Still O(n) overall, a little slower in practice."},
]

FLASHCARDS = [
    {"front": "Longest Substring Without Repeating: what do you store?", "back": "Each character's last index."},
    {"front": "Longest Substring Without Repeating: new left edge on a repeat?", "back": "One past the earlier copy, only if that copy is inside the window."},
    {"front": "Cue: 'longest substring' where the window must stay valid", "back": "Sliding window: expand right, shrink left when invalid."},
]

RELATED = ["longest-repeating-character-replacement", "minimum-window-substring", "permutation-in-string"]

WALK = {'call': 'length_of_longest_substring("abcbd")',
 'watch': ['s', 'last', 'left', 'right', 'best'],
 'pointers': {'left': 's', 'right': 's'},
 'notes': {'last = {}': 'The last index where each character was seen.',
           'for right, ch in enumerate(s)': 'right grows the window one character at a time.',
           'if ch in last and last[ch] >= left': 'A repeat inside the window: it is no longer valid.',
           'left = last[ch] + 1': 'Jump left just past the earlier copy.',
           'last[ch] = right': 'Remember this newest position.',
           'best = max(best, right - left + 1)': 'Window size is right - left + 1.'}}

VIDEO = 'wiGpQwVHdE0'

LEETCODE = {
    "method": "lengthOfLongestSubstring",
    "params": [
        "s: str"
    ],
    "returns": "int",
    "ours": "length_of_longest_substring",
    "examples": [
        [
            "\"abcabcbb\""
        ],
        [
            "\"bbbbb\""
        ],
        [
            "\"pwwkew\""
        ]
    ]
}
