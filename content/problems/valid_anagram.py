SUMMARY = "Given two strings, say whether one can be rearranged into the other, using every letter exactly once."

CUES = [
    "rearrange the letters of one to get the other",
    "same letters, same counts, order doesn't matter",
    "compare two strings by what they contain",
]

IDEA = "Two strings are anagrams when every character appears the same number of times in both. Count the characters of one string, subtract while walking the other, and check that nothing is left over."

APPROACHES = [
    {"name": "Sort both strings", "idea": "Anagrams become identical after sorting, so compare the sorted results.", "time": "O(n log n)", "space": "O(n)"},
    {"name": "Count characters", "idea": "Build a count of one string, subtract the other's characters, and fail if a count goes below zero or the lengths differ.", "time": "O(n)", "space": "O(1) for a fixed alphabet, O(k) for k distinct characters"},
]

STARTER = '''def is_anagram(s: str, t: str) -> bool:
    # Return True if t uses exactly the same characters as s, in any order.
    pass
'''

SOLUTION = '''def is_anagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    for ch in t:
        if counts.get(ch, 0) == 0:
            return False
        counts[ch] -= 1
    return True
'''

TESTS = '''
CASES = [
    ("Plain anagram", lambda: expect(is_anagram("listen", "silent"), True, 'is_anagram("listen", "silent")')),
    ("Same letters, wrong counts", lambda: expect(is_anagram("aabc", "abcc"), False, 'is_anagram("aabc", "abcc")')),
    ("Different lengths", lambda: expect(is_anagram("abc", "abcd"), False, 'is_anagram("abc", "abcd")')),
    ("Both empty", lambda: expect(is_anagram("", ""), True, 'is_anagram("", "")')),
    ("Single different letters", lambda: expect(is_anagram("a", "b"), False, 'is_anagram("a", "b")')),
    ("Non-letter characters", lambda: expect(is_anagram("a1b2!", "!2b1a"), True, 'is_anagram("a1b2!", "!2b1a")')),
    ("Large anagram", lambda: expect(is_anagram("ab" * 200_000, "ba" * 200_000), True, "is_anagram('ab' * 200000, 'ba' * 200000)")),
    ("Large, one letter off", lambda: expect(is_anagram("ab" * 200_000, "ba" * 199_999 + "bb"), False, "is_anagram('ab' * 200000, 'ba' * 199999 + 'bb')")),
]
'''

TRAPS = [
    "Checking only that the two strings use the same set of letters. 'aab' and 'abb' share letters but not counts.",
    "Forgetting the length check, which lets 'abc' pass against 'abcd' if you only subtract.",
    "Assuming lowercase a to z when the input may hold other characters. A dictionary handles any character.",
]

FOLLOWUPS = [
    {"q": "What if the strings contain Unicode?", "a": "Use a dictionary (or Counter) instead of a 26-slot array. Be ready to mention that some characters have more than one code-point form."},
    {"q": "How would you group a whole list of words into anagram sets?", "a": "Use a key that is the same for all anagrams, such as the sorted word or a tuple of counts, and group by it."},
    {"q": "Why is counting better than sorting?", "a": "It is O(n) instead of O(n log n), and it doesn't build a new string."},
]

FLASHCARDS = [
    {"front": "Valid Anagram: what must be true of two anagrams?", "back": "Every character has the same count in both strings."},
    {"front": "Valid Anagram: sort vs count?", "back": "Sort is O(n log n) and simple. Counting is O(n)."},
    {"front": "Valid Anagram: fastest early exit?", "back": "If the lengths differ, return False."},
]

RELATED = ["group-anagrams", "permutation-in-string", "contains-duplicate"]

WALK = {'call': 'is_anagram("cat", "act")',
 'watch': ['s', 't', 'ch', 'counts'],
 'notes': {'if len(s) != len(t)': 'Different lengths can never be anagrams, so stop early.',
           'counts = {}': 'A tally of how many of each letter s has.',
           'for ch in s': 'First pass: count every letter of s.',
           'counts[ch] = counts.get(ch, 0) + 1': "Add one to this letter's tally, starting from 0 if new.",
           'for ch in t': 'Second pass: spend the letters using t.',
           'if counts.get(ch, 0) == 0': 't uses a letter that s has none of left, so they differ.',
           'counts[ch] -= 1': 'Use up one copy of this letter.'}}

VIDEO = '9UtInBqnCgA'

LEETCODE = {
    "method": "isAnagram",
    "params": [
        "s: str",
        "t: str"
    ],
    "returns": "bool",
    "ours": "is_anagram",
    "examples": [
        [
            "\"anagram\"",
            "\"nagaram\""
        ],
        [
            "\"rat\"",
            "\"car\""
        ]
    ]
}
