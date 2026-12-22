SUMMARY = "Given a list of integers, say whether any value shows up more than once."

CUES = [
    "does any value repeat",
    "return true if a value appears at least twice",
    "only presence matters, not position",
]

IDEA = "A set remembers what you have seen. If the next number is already in the set, you found a repeat. If you reach the end, there is none."

APPROACHES = [
    {"name": "Compare every pair", "idea": "Two loops: check each number against every later number.", "time": "O(n^2)", "space": "O(1)"},
    {"name": "Sort, then look at neighbours", "idea": "After sorting, equal values sit next to each other, so one scan finds them.", "time": "O(n log n)", "space": "O(1) extra if sorted in place"},
    {"name": "One pass with a set", "idea": "Walk once. If the number is already in the set, return True; otherwise add it.", "time": "O(n)", "space": "O(n)"},
]

STARTER = '''def contains_duplicate(nums: list[int]) -> bool:
    # Return True if any value appears more than once.
    pass
'''

SOLUTION = '''def contains_duplicate(nums: list[int]) -> bool:
    seen = set()
    for n in nums:
        if n in seen:
            return True
        seen.add(n)
    return False
'''

TESTS = '''
CASES = [
    ("A repeat in the middle", lambda: expect(contains_duplicate([4, 9, 2, 9, 7]), True, "contains_duplicate([4, 9, 2, 9, 7])")),
    ("All different", lambda: expect(contains_duplicate([5, 1, 8, 3]), False, "contains_duplicate([5, 1, 8, 3])")),
    ("Empty list", lambda: expect(contains_duplicate([]), False, "contains_duplicate([])")),
    ("One element", lambda: expect(contains_duplicate([7]), False, "contains_duplicate([7])")),
    ("Repeated negatives", lambda: expect(contains_duplicate([-3, 0, -3]), True, "contains_duplicate([-3, 0, -3])")),
    ("Large, no repeat", lambda: expect(contains_duplicate(list(range(200_000))), False, "contains_duplicate(range(200000))")),
    ("Large, repeat at the very end", lambda: expect(contains_duplicate(list(range(200_000)) + [5]), True, "contains_duplicate(range(200000) + [5])")),
]
'''

TRAPS = [
    "Returning False as soon as you see a number that is not a repeat. You can only say False after the whole list.",
    "Comparing len(set(nums)) to len(nums) is fine, but be able to say why it costs O(n) extra space.",
]

FOLLOWUPS = [
    {"q": "What if you can't use extra memory?", "a": "Sort in place and compare neighbours. O(n log n) time, O(1) extra space, but it changes the input."},
    {"q": "What if the repeat must be within k positions of each other?", "a": "Keep a set of only the last k numbers, dropping the oldest as you move. That is a sliding window."},
    {"q": "What if the numbers are between 1 and n?", "a": "You can mark seen values by flipping the sign at that index, using the list itself as the set."},
]

FLASHCARDS = [
    {"front": "Contains Duplicate: which structure and why?", "back": "A set, because membership checks are O(1) on average."},
    {"front": "Contains Duplicate: cost of the sort approach?", "back": "O(n log n) time, but little or no extra space."},
    {"front": "Cue: 'does anything repeat' in a list", "back": "Walk once with a set of seen values."},
]

RELATED = ["two-sum", "valid-anagram", "longest-consecutive-sequence"]

WALK = {'call': 'contains_duplicate([4, 1, 7, 1])',
 'watch': ['nums', 'n', 'seen'],
 'notes': {'seen = set()': 'An empty set: every number we pass gets remembered here.',
           'for n in nums': 'Look at each number once, left to right.',
           'if n in seen': 'A set lookup is instant, so no second loop is needed.',
           'return True': 'We have met this number before, so there is a duplicate.',
           'seen.add(n)': 'Not seen yet, so remember it for later numbers.',
           'return False': 'We got through every number without a repeat.'}}

VIDEO = '3OamzN90kPg'

LEETCODE = {
    "method": "containsDuplicate",
    "params": [
        "nums: List[int]"
    ],
    "returns": "bool",
    "ours": "contains_duplicate",
    "examples": [
        [
            "[1,2,3,1]"
        ],
        [
            "[1,2,3,4]"
        ],
        [
            "[1,1,1,3,3,4,3,2,4,2]"
        ]
    ]
}
