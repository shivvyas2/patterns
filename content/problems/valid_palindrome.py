SUMMARY = "Given a string, decide whether it reads the same forwards and backwards once you ignore case and anything that is not a letter or digit."

CUES = [
    "reads the same forward and backward",
    "ignore punctuation, spaces and case",
    "compare from both ends",
]

IDEA = "Put one pointer at each end. Skip anything that is not a letter or digit, compare the two characters in lowercase, and move both inward. If any pair differs, it is not a palindrome."

APPROACHES = [
    {"name": "Clean, then reverse", "idea": "Build a new string of lowercase letters and digits and compare it to its reverse.", "time": "O(n)", "space": "O(n)"},
    {"name": "Two pointers in place", "idea": "Walk inward from both ends, skipping characters that don't count.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def is_palindrome(s: str) -> bool:
    # Return True if s is a palindrome, ignoring case and non-alphanumeric characters.
    pass
'''

SOLUTION = '''def is_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        if not s[left].isalnum():
            left += 1
        elif not s[right].isalnum():
            right -= 1
        else:
            if s[left].lower() != s[right].lower():
                return False
            left += 1
            right -= 1
    return True
'''

TESTS = '''
CASES = [
    ("Sentence with punctuation", lambda: expect(is_palindrome("Was it a car or a cat I saw?"), True, 'is_palindrome("Was it a car or a cat I saw?")')),
    ("Not a palindrome", lambda: expect(is_palindrome("hello there"), False, 'is_palindrome("hello there")')),
    ("Empty string", lambda: expect(is_palindrome(""), True, 'is_palindrome("")')),
    ("Only punctuation", lambda: expect(is_palindrome(".,! "), True, 'is_palindrome(".,! ")')),
    ("Digits count, letters differ", lambda: expect(is_palindrome("0P"), False, 'is_palindrome("0P")')),
    ("Underscore is not a letter or digit", lambda: expect(is_palindrome("ab_a"), True, 'is_palindrome("ab_a")')),
    ("Mixed case", lambda: expect(is_palindrome("No lemon, no melon"), True, 'is_palindrome("No lemon, no melon")')),
    ("Large palindrome", lambda: expect(is_palindrome("ab" * 200_000 + ", " + "ba" * 200_000), True, "large palindrome with punctuation")),
    ("Large, differs in the middle", lambda: expect(is_palindrome("a" * 200_000 + "bc" + "a" * 200_000), False, "large near-palindrome")),
]
'''

TRAPS = [
    "Forgetting to lowercase before comparing, so 'A' and 'a' look different.",
    "Letting a pointer skip past the other one while skipping punctuation. Keep checking left < right.",
    "Treating digits as ignorable. Digits count as part of the text.",
]

FOLLOWUPS = [
    {"q": "What if you may delete one character?", "a": "On the first mismatch, try skipping the left character or the right one and check whether the rest is a palindrome. That is Valid Palindrome II."},
    {"q": "Why prefer two pointers over building a clean string?", "a": "Same time, but O(1) space and no copy of a possibly huge string."},
    {"q": "How do you handle Unicode letters?", "a": "str.isalnum already handles most of them. For accents you may need to normalise first, for example with NFKC."},
]

FLASHCARDS = [
    {"front": "Valid Palindrome: which pattern?", "back": "Two pointers moving inward from both ends."},
    {"front": "Valid Palindrome: what do you skip?", "back": "Any character that is not a letter or digit."},
    {"front": "Valid Palindrome: when do you return True?", "back": "When the pointers meet or cross with no mismatch."},
]

RELATED = ["two-sum-ii", "container-with-most-water", "valid-anagram"]

WALK = {'call': 'is_palindrome("Ab,bA")',
 'watch': ['s', 'left', 'right'],
 'pointers': {'left': 's', 'right': 's'},
 'notes': {'left, right = 0, len(s) - 1': 'One pointer at each end.',
           'while left < right': 'Stop when the pointers meet: everything matched.',
           'if not s[left].isalnum()': 'Skip commas and spaces on the left.',
           'elif not s[right].isalnum()': 'Skip them on the right too.',
           'if s[left].lower() != s[right].lower()': 'Compare ignoring case; one mismatch ends it.',
           'return True': 'Every pair matched, so it reads the same both ways.'}}

VIDEO = 'jJXJ16kPFWg'

LEETCODE = {
    "method": "isPalindrome",
    "params": [
        "s: str"
    ],
    "returns": "bool",
    "ours": "is_palindrome",
    "examples": [
        [
            "\"A man, a plan, a canal: Panama\""
        ],
        [
            "\"race a car\""
        ],
        [
            "\" \""
        ]
    ]
}
