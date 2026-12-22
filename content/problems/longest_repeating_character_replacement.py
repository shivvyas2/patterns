SUMMARY = "Given an uppercase string and a number k, you may change up to k characters to any letter. Return the length of the longest stretch that can become all one letter."

CUES = [
    "at most k changes allowed",
    "longest stretch of one repeated character",
    "a window is valid if (length - most common letter) <= k",
]

IDEA = "A window can be made all one letter if the number of other letters is at most k. That means window length minus the count of its most common letter must be at most k. Slide the window and shrink from the left when this breaks."

APPROACHES = [
    {"name": "Check every window", "idea": "For each start and end, count letters and test the rule.", "time": "O(n^2 * 26) or worse", "space": "O(1)"},
    {"name": "Sliding window with a letter count", "idea": "Keep counts for the window and the highest count seen. Move left only when length - max_count > k.", "time": "O(n)", "space": "O(1) for 26 letters"},
]

STARTER = '''def character_replacement(s: str, k: int) -> int:
    # Return the longest window that can be made one repeated letter with at most k changes.
    pass
'''

SOLUTION = '''def character_replacement(s: str, k: int) -> int:
    counts = {}
    left = 0
    most = 0   # highest count of one letter seen in any window so far
    best = 0
    for right, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        most = max(most, counts[ch])
        while (right - left + 1) - most > k:
            counts[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
'''

TESTS = '''
CASES = [
    ("Two changes make a run of D", lambda: expect(character_replacement("ABCDDDE", 2), 5, 'character_replacement("ABCDDDE", 2)')),
    ("No changes, already equal", lambda: expect(character_replacement("AAAA", 0), 4, 'character_replacement("AAAA", 0)')),
    ("No changes, all different", lambda: expect(character_replacement("ABCD", 0), 1, 'character_replacement("ABCD", 0)')),
    ("Enough changes for the whole string", lambda: expect(character_replacement("ABCD", 3), 4, 'character_replacement("ABCD", 3)')),
    ("Alternating letters", lambda: expect(character_replacement("ABAB", 2), 4, 'character_replacement("ABAB", 2)')),
    ("Empty string", lambda: expect(character_replacement("", 5), 0, 'character_replacement("", 5)')),
    ("Large input", lambda: expect(character_replacement("A" * 50_000 + "B" * 50_000, 10), 50_010, "A * 50000 + B * 50000, k=10")),
    ("Large alternating", lambda: expect(character_replacement("AB" * 50_000, 1), 3, "AB * 50000, k=1")),
]
'''

TRAPS = [
    "Recomputing the max count over the window every step. You only need the highest count ever seen, because a smaller one can't produce a longer answer.",
    "Using if instead of while when shrinking, or the other way around, without understanding why the window length only needs to grow.",
    "Letting k be the answer limit instead of the number of other letters in the window.",
]

FOLLOWUPS = [
    {"q": "Why can the max count go stale and still be right?", "a": "The window never shrinks below its best size, and only a higher max count can make it grow. A stale larger value can't create a false longer answer."},
    {"q": "What if the string has lowercase and uppercase?", "a": "Use a dictionary for counts instead of 26 slots. The logic is the same."},
    {"q": "How would you return the replaced string?", "a": "Remember the best window's start and its most common letter, then rebuild the string with that window set to that letter."},
]

FLASHCARDS = [
    {"front": "Character Replacement: validity rule for a window?", "back": "window length minus its most common letter count is at most k."},
    {"front": "Character Replacement: when do you move left?", "back": "When the window needs more than k changes."},
    {"front": "Character Replacement: time and space?", "back": "O(n) time, O(1) space for 26 letters."},
]

RELATED = ["longest-substring-without-repeating-characters", "permutation-in-string", "minimum-window-substring"]

WALK = {'call': 'character_replacement("AABAB", 1)',
 'watch': ['s', 'counts', 'left', 'right', 'most', 'best'],
 'pointers': {'left': 's', 'right': 's'},
 'notes': {'counts = {}': 'Letter counts inside the current window.',
           'most = max(most, counts[ch])': 'The most common letter decides how few replacements we need.',
           'while (right - left + 1) - most > k': 'Window size minus the common letter is the replacements '
                                                  'needed. Too many, so shrink.',
           'counts[s[left]] -= 1': 'The leftmost letter leaves the window.',
           'left += 1': 'Slide the left edge in.',
           'best = max(best, right - left + 1)': 'Record the biggest valid window.'}}

VIDEO = 'gqXU1UyA8pk'

LEETCODE = {
    "method": "characterReplacement",
    "params": [
        "s: str",
        "k: int"
    ],
    "returns": "int",
    "ours": "character_replacement",
    "examples": [
        [
            "\"ABAB\"",
            "2"
        ],
        [
            "\"AABABBA\"",
            "1"
        ]
    ]
}
