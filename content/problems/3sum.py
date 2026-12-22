SUMMARY = "Given a list of integers, return every unique set of three values that add up to zero. The same triple must not appear twice."

CUES = [
    "three numbers that sum to zero",
    "no duplicate triples in the answer",
    "an unsorted list, but order of the output doesn't matter",
]

IDEA = "Sort the list. Fix the first number, then solve the rest as Two Sum II with two pointers looking for the negative of it. Skip repeated values for the first number and after each found triple so nothing is duplicated."

APPROACHES = [
    {"name": "Three nested loops", "idea": "Try every triple and keep the ones that sum to zero, deduplicating with a set.", "time": "O(n^3)", "space": "O(n)"},
    {"name": "Sort, then two pointers", "idea": "For each first number, move two pointers inward from the rest of the sorted list. Skip equal neighbours to avoid repeats.", "time": "O(n^2)", "space": "O(1) beyond the output and the sort"},
]

STARTER = '''def three_sum(nums: list[int]) -> list[list[int]]:
    # Return all unique triples [a, b, c] from nums with a + b + c == 0.
    pass
'''

SOLUTION = '''def three_sum(nums: list[int]) -> list[list[int]]:
    nums = sorted(nums)
    out = []
    for i, first in enumerate(nums):
        if first > 0:
            break                       # the rest are positive, no zero sum possible
        if i > 0 and first == nums[i - 1]:
            continue                    # same first value as before
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = first + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                out.append([first, nums[left], nums[right]])
                left += 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1           # skip repeated second values
    return out
'''

TESTS = '''
def _norm(triples):
    return sorted(sorted(t) for t in triples)


CASES = [
    ("Two triples", lambda: expect(_norm(three_sum([-4, -1, -1, 0, 1, 2])), [[-1, -1, 2], [-1, 0, 1]], "three_sum([-4, -1, -1, 0, 1, 2])")),
    ("No triple", lambda: expect(_norm(three_sum([1, 2, 3])), [], "three_sum([1, 2, 3])")),
    ("Empty list", lambda: expect(_norm(three_sum([])), [], "three_sum([])")),
    ("Three zeros", lambda: expect(_norm(three_sum([0, 0, 0])), [[0, 0, 0]], "three_sum([0, 0, 0])")),
    ("Many zeros give one triple", lambda: expect(_norm(three_sum([0, 0, 0, 0, 0])), [[0, 0, 0]], "three_sum([0, 0, 0, 0, 0])")),
    ("Unsorted with repeats", lambda: expect(_norm(three_sum([3, -2, 1, -1, 2, -2, 3, -3])), [[-3, 1, 2], [-2, -1, 3]], "three_sum([3, -2, 1, -1, 2, -2, 3, -3])")),
    ("Large, all zeros", lambda: expect(_norm(three_sum([0] * 5000)), [[0, 0, 0]], "three_sum([0] * 5000)")),
    ("Large, all positive", lambda: expect(_norm(three_sum(list(range(1, 5001)))), [], "three_sum(1..5000)")),
]
'''

TRAPS = [
    "Returning duplicate triples. Skip equal first values and, after a hit, equal second values.",
    "Forgetting to sort first. The pointer moves only make sense on sorted data.",
    "Deduplicating with a set of tuples and thinking that is the whole fix. It works but hides that the main loop is still doing repeated work.",
]

FOLLOWUPS = [
    {"q": "Can you beat O(n^2)?", "a": "Not in general. 3Sum is a well-known problem where no truly faster general algorithm is known, so O(n^2) is the expected answer."},
    {"q": "What if the target is not zero?", "a": "Same method, compare the sum against the target instead. Break early only when you know the rest are too large."},
    {"q": "How does 4Sum extend this?", "a": "Add one more outer loop, giving O(n^3), with the same skip-duplicates rules."},
]

FLASHCARDS = [
    {"front": "3Sum: what is the first step?", "back": "Sort the list."},
    {"front": "3Sum: how do you avoid duplicate triples?", "back": "Skip a first value equal to the previous one, and skip repeated second values after a hit."},
    {"front": "3Sum: time and space?", "back": "O(n^2) time, O(1) extra space besides the sort and output."},
]

RELATED = ["two-sum-ii", "two-sum", "container-with-most-water"]

WALK = {'call': 'three_sum([-1, 0, 1, 2, -1, -4])',
 'watch': ['nums', 'i', 'first', 'left', 'right', 'total', 'out'],
 'pointers': {'i': 'nums', 'left': 'nums', 'right': 'nums'},
 'notes': {'nums = sorted(nums)': 'Sorting lets two pointers work and puts duplicates side by side.',
           'if first > 0': "A positive first number can't sum to zero with bigger ones.",
           'if i > 0 and first == nums[i - 1]': 'Skip a repeated first value so triples are not duplicated.',
           'left, right = i + 1, len(nums) - 1': 'Two pointers over the rest of the list.',
           'total = first + nums[left] + nums[right]': 'Three numbers added up.',
           'if total < 0': 'Too small: move left to a bigger number.',
           'out.append([first, nums[left], nums[right]])': 'Sum is zero: record the triple.',
           'while left < right and nums[left] == nums[left - 1]': 'Skip repeated second values.'}}

VIDEO = 'jzZsG8n2R9A'

LEETCODE = {
    "method": "threeSum",
    "params": [
        "nums: List[int]"
    ],
    "returns": "List[List[int]]",
    "ours": "three_sum",
    "order": "any-nested",
    "examples": [
        [
            "[-1,0,1,2,-1,-4]"
        ],
        [
            "[0,1,1]"
        ],
        [
            "[0,0,0]"
        ]
    ]
}
