SUMMARY = "Given a list of numbers already sorted from small to large, find the two positions whose values add up to the target. Return them as 1-based positions."

CUES = [
    "the list is already sorted",
    "two numbers that add up to a target",
    "constant extra space is wanted",
]

IDEA = "Because the list is sorted, a pointer at each end tells you which way to move. If the sum is too small, move the left pointer right to get a bigger number. If it is too big, move the right pointer left."

APPROACHES = [
    {"name": "Dictionary of seen numbers", "idea": "The same trick as the unsorted version. It works, but uses O(n) space and ignores the sorting.", "time": "O(n)", "space": "O(n)"},
    {"name": "Two pointers", "idea": "Start at both ends and move the pointer that brings the sum closer to the target.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def two_sum_ii(numbers: list[int], target: int) -> list[int]:
    # numbers is sorted. Return [i, j] as 1-based positions with i < j and numbers[i-1] + numbers[j-1] == target.
    pass
'''

SOLUTION = '''def two_sum_ii(numbers: list[int], target: int) -> list[int]:
    left, right = 0, len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return [left + 1, right + 1]   # answers are 1-based
        if total < target:
            left += 1
        else:
            right -= 1
    return []
'''

TESTS = '''
CASES = [
    ("Pair at the ends", lambda: expect(two_sum_ii([1, 4, 6, 9, 12], 13), [1, 5], "two_sum_ii([1, 4, 6, 9, 12], 13)")),
    ("Pair in the middle", lambda: expect(two_sum_ii([1, 3, 5, 8, 11, 20], 13), [3, 4], "two_sum_ii([1, 3, 5, 8, 11, 20], 13)")),
    ("Two equal values", lambda: expect(two_sum_ii([1, 2, 2, 5], 4), [2, 3], "two_sum_ii([1, 2, 2, 5], 4)")),
    ("Negative numbers", lambda: expect(two_sum_ii([-5, -1, 0, 3, 8], 7), [2, 5], "two_sum_ii([-5, -1, 0, 3, 8], 7)")),
    ("Two elements", lambda: expect(two_sum_ii([2, 6], 8), [1, 2], "two_sum_ii([2, 6], 8)")),
    ("Large input", lambda: expect(two_sum_ii(list(range(1, 200_001)), 399_999), [199_999, 200_000], "two_sum_ii(1..200000, 399999)")),
]
'''

TRAPS = [
    "Returning 0-based positions. This version wants 1-based.",
    "Using a dictionary and calling it done. It works, but it ignores the sort and the O(1) space the question hints at.",
    "Using the same position twice. Keep left strictly less than right.",
]

FOLLOWUPS = [
    {"q": "Why is it safe to move a pointer without checking all pairs?", "a": "If the sum is too small, the left value is too small for every partner at or before the right pointer, so it can be dropped. The argument is symmetric for the right value."},
    {"q": "What if the list is not sorted?", "a": "Use the dictionary approach, or sort a copy of (value, index) pairs first."},
    {"q": "How does this lead to 3Sum?", "a": "Fix one number, then run this two-pointer search on the rest for the negated value."},
]

FLASHCARDS = [
    {"front": "Two Sum II: which pointer moves when the sum is too small?", "back": "The left one, to a bigger number."},
    {"front": "Two Sum II: time and space?", "back": "O(n) time, O(1) space."},
    {"front": "Cue: 'sorted array' plus 'pair with a target sum'", "back": "Two pointers from both ends."},
]

RELATED = ["two-sum", "3sum", "container-with-most-water"]

WALK = {'call': 'two_sum_ii([1, 2, 4, 7, 11], 9)',
 'watch': ['numbers', 'left', 'right', 'total'],
 'pointers': {'left': 'numbers', 'right': 'numbers'},
 'notes': {'left, right = 0, len(numbers) - 1': 'Smallest on the left, largest on the right.',
           'total = numbers[left] + numbers[right]': 'The sum of the two ends.',
           'return [left + 1, right + 1]': 'Found it; the question wants 1-based positions.',
           'if total < target': 'Too small: only a bigger left number can help.',
           'left += 1': 'Move left to the next bigger number.',
           'right -= 1': 'Too big: drop the largest number.'}}

VIDEO = 'cQ1Oz4ckceM'

LEETCODE = {
    "method": "twoSum",
    "params": [
        "numbers: List[int]",
        "target: int"
    ],
    "returns": "List[int]",
    "ours": "two_sum_ii",
    "examples": [
        [
            "[2,7,11,15]",
            "9"
        ],
        [
            "[2,3,4]",
            "6"
        ],
        [
            "[-1,0]",
            "-1"
        ]
    ]
}
