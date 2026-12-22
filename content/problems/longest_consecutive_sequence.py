SUMMARY = "Given an unsorted list of integers, return the length of the longest run of values that are one apart, like 4, 5, 6, 7. The run does not need to be in order in the list."

CUES = [
    "longest run of consecutive numbers in an unsorted list",
    "required faster than sorting, in O(n)",
    "order in the list doesn't matter",
]

IDEA = "Put every number in a set. A number starts a run only if number - 1 is not in the set. From each start, count upward while the next number exists. Each number is visited at most twice overall."

APPROACHES = [
    {"name": "Sort and scan", "idea": "Sort, then walk and count how long each run of +1 steps lasts, skipping duplicates.", "time": "O(n log n)", "space": "O(1) or O(n)"},
    {"name": "Set and run starts", "idea": "Only begin counting from numbers whose predecessor is missing, then walk up through the set.", "time": "O(n)", "space": "O(n)"},
]

STARTER = '''def longest_consecutive(nums: list[int]) -> int:
    # Return the length of the longest run of consecutive integers.
    pass
'''

SOLUTION = '''def longest_consecutive(nums: list[int]) -> int:
    values = set(nums)
    best = 0
    for n in values:
        if n - 1 in values:
            continue           # not the start of a run
        length = 1
        while n + length in values:
            length += 1
        best = max(best, length)
    return best
'''

TESTS = '''
CASES = [
    ("Run hidden in the list", lambda: expect(longest_consecutive([50, 3, 51, 4, 52, 2, 53, 9]), 4, "longest_consecutive([50, 3, 51, 4, 52, 2, 53, 9])")),
    ("Empty list", lambda: expect(longest_consecutive([]), 0, "longest_consecutive([])")),
    ("One element", lambda: expect(longest_consecutive([8]), 1, "longest_consecutive([8])")),
    ("Duplicates don't extend a run", lambda: expect(longest_consecutive([1, 2, 2, 2, 3]), 3, "longest_consecutive([1, 2, 2, 2, 3])")),
    ("Negatives across zero", lambda: expect(longest_consecutive([-2, 5, -1, 0, 1, 9]), 4, "longest_consecutive([-2, 5, -1, 0, 1, 9])")),
    ("Gaps everywhere", lambda: expect(longest_consecutive([10, 20, 30]), 1, "longest_consecutive([10, 20, 30])")),
    ("Large run, reversed", lambda: expect(longest_consecutive(list(range(150_000, 0, -1))), 150_000, "longest_consecutive(150000 down to 1)")),
    ("Large, many short runs", lambda: expect(longest_consecutive(list(range(0, 400_000, 2))), 1, "longest_consecutive(even numbers)")),
]
'''

TRAPS = [
    "Starting a count from every number. That makes long runs get recounted and turns O(n) into O(n^2).",
    "Counting duplicates twice, so [1, 2, 2, 3] gives 4 instead of 3. A set removes them.",
    "Forgetting the empty list, where the answer is 0.",
]

FOLLOWUPS = [
    {"q": "Why is the while loop still O(n) overall?", "a": "It only runs from run starts, so each number is walked once as part of exactly one run."},
    {"q": "Can you do it without extra memory?", "a": "Sort in place, then scan. It costs O(n log n) but avoids the set."},
    {"q": "How would you do it with union-find?", "a": "Union each number with its neighbours n + 1 and n - 1 if they exist. The largest component size is the answer."},
]

FLASHCARDS = [
    {"front": "Longest Consecutive: which numbers start a run?", "back": "Those where number - 1 is not in the set."},
    {"front": "Longest Consecutive: why is it O(n) not O(n^2)?", "back": "Counting only starts at run starts, so each number is visited about once."},
    {"front": "Cue: 'consecutive values, unsorted, O(n)'", "back": "Set plus start-of-run check."},
]

RELATED = ["contains-duplicate", "two-sum", "top-k-frequent-elements"]

WALK = {'call': 'longest_consecutive([100, 4, 200, 1, 3, 2])',
 'watch': ['values', 'n', 'length', 'best'],
 'notes': {'values = set(nums)': "A set makes 'is this number here' instant.",
           'if n - 1 in values': 'If n-1 exists, n is in the middle of a run, so skip it.',
           'continue': 'Only run starts do the counting, which keeps this O(n).',
           'length = 1': 'A run start counts as one.',
           'while n + length in values': 'Keep stepping up while the next number exists.',
           'best = max(best, length)': 'Remember the longest run so far.'}}

VIDEO = 'P6RZZMu_maU'

LEETCODE = {
    "method": "longestConsecutive",
    "params": [
        "nums: List[int]"
    ],
    "returns": "int",
    "ours": "longest_consecutive",
    "examples": [
        [
            "[100,4,200,1,3,2]"
        ],
        [
            "[0,3,7,2,5,8,4,6,0,1]"
        ],
        [
            "[1,0,1,2]"
        ]
    ]
}
