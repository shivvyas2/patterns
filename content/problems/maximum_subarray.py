SUMMARY = "Find the largest sum you can get from a contiguous, non-empty run of numbers in a list."

CUES = [
    "largest sum of a contiguous run",
    "values can be negative",
    "one pass, best ending at each position",
]

IDEA = "Let best_here[i] be the largest sum of a subarray that ends at index i. Either it extends the one ending at i-1, or it starts fresh at i, so best_here[i] = max(nums[i], best_here[i-1] + nums[i]). The answer is the largest best_here. This is Kadane's algorithm."

APPROACHES = [
    {"name": "Try every subarray", "idea": "For each start, extend to the right keeping a running sum.", "time": "O(n^2)", "space": "O(1)"},
    {"name": "Kadane's one pass", "idea": "Carry the best sum ending here; if it goes negative, it can only hurt the next element, so restart.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def max_sub_array(nums: list[int]) -> int:
    # Return the largest sum of a contiguous, non-empty subarray.
    pass
'''

SOLUTION = '''def max_sub_array(nums: list[int]) -> int:
    best_here = best = nums[0]
    for x in nums[1:]:
        best_here = max(x, best_here + x)  # extend the run, or start over at x
        best = max(best, best_here)
    return best
'''

TESTS = '''
CASES = [
    ("Mixed signs", lambda: expect(max_sub_array([3, -4, 5, -1, 2, -6, 4]), 6, "max_sub_array([3, -4, 5, -1, 2, -6, 4])")),
    ("All positive", lambda: expect(max_sub_array([1, 2, 3]), 6, "max_sub_array([1, 2, 3])")),
    ("All negative", lambda: expect(max_sub_array([-3, -1, -2]), -1, "max_sub_array([-3, -1, -2])")),
    ("One element", lambda: expect(max_sub_array([5]), 5, "max_sub_array([5])")),
    ("One negative element", lambda: expect(max_sub_array([-7]), -7, "max_sub_array([-7])")),
    ("Zeros and a spike", lambda: expect(max_sub_array([0, 0, 4, 0]), 4, "max_sub_array([0, 0, 4, 0])")),
    ("Large input", lambda: expect(max_sub_array([1, -1] * 50_000 + [5]), 5, "max_sub_array([1, -1] * 50000 + [5])")),
]
'''

TRAPS = [
    "Starting best at 0, which returns 0 for an all-negative list instead of the largest (least negative) element.",
    "Resetting the running sum to 0 instead of to the current element.",
    "Confusing it with the subsequence version; the run must be contiguous.",
]

FOLLOWUPS = [
    {"q": "How do you also return the start and end of the subarray?", "a": "Remember where the current run started; whenever best improves, record that start and the current index."},
    {"q": "What if the array is circular?", "a": "Answer is the max of the normal result and total minus the minimum subarray, unless all numbers are negative."},
    {"q": "Is there a divide and conquer version?", "a": "Yes: the best is in the left half, the right half, or crosses the middle. It runs in O(n log n) and is a common follow-up."},
]

FLASHCARDS = [
    {"front": "Max subarray: what is best_here[i]?", "back": "The largest sum of a subarray ending at index i."},
    {"front": "Max subarray: the step that builds it", "back": "best_here = max(x, best_here + x)."},
    {"front": "Max subarray: how to start", "back": "Both best_here and best start at nums[0], not 0."},
    {"front": "Cue: biggest sum of a contiguous run", "back": "Kadane's algorithm, O(n) time, O(1) space."},
]

RELATED = ["maximum-product-subarray", "house-robber", "jump-game"]

WALK = {
    "call": "max_sub_array([-2, 1, -3, 4, -1, 2, 1, -5, 4])",
    "watch": [
        "nums",
        "x",
        "best_here",
        "best"
    ],
    "notes": {
        "best_here = best = nums[0]": "Best run ending at this element, and the best run overall.",
        "for x in nums[1:]": "The first element is already counted.",
        "best_here = max(x, best_here + x)": "A run that has gone negative only hurts, so start over at x instead.",
        "best = max(best, best_here)": "Remember the best run seen at any point.",
        "return best": "The largest sum of any contiguous run."
    }
}

VIDEO = "5WZl3MMT0Eg"

LEETCODE = {
    "method": "maxSubArray",
    "params": ["nums: List[int]"],
    "returns": "int",
    "ours": "max_sub_array",
    "examples": [['[-2,1,-3,4,-1,2,1,-5,4]'], ['[1]'], ['[5,4,-1,7,8]']],
}
