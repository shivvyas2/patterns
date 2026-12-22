SUMMARY = "Find the largest product you can get from a contiguous run of numbers in a list. The list can contain negatives and zeros."

CUES = [
    "contiguous subarray, product not sum",
    "negatives can flip the best into the worst",
    "zeros reset everything",
]

IDEA = "Track two values ending at each position: hi[i], the largest product, and lo[i], the smallest (most negative). A negative number swaps their roles, so each step takes the max and min of x, hi*x and lo*x. The answer is the best hi seen."

APPROACHES = [
    {"name": "Try every subarray", "idea": "For each start, multiply forward and keep the best.", "time": "O(n^2)", "space": "O(1)"},
    {"name": "Track max and min ending here", "idea": "Carry the largest and smallest product of a subarray ending at the current number, since a negative can turn the smallest into the largest.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def max_product(nums: list[int]) -> int:
    # Return the largest product of a contiguous, non-empty subarray.
    pass
'''

SOLUTION = '''def max_product(nums: list[int]) -> int:
    hi = lo = best = nums[0]
    for x in nums[1:]:
        # A negative x swaps which running product is biggest, so test all three.
        candidates = (x, hi * x, lo * x)
        hi, lo = max(candidates), min(candidates)
        best = max(best, hi)
    return best
'''

TESTS = '''
CASES = [
    ("Positive run", lambda: expect(max_product([2, 3, -2, 4]), 6, "max_product([2, 3, -2, 4])")),
    ("Zero splits the list", lambda: expect(max_product([-2, 0, -1]), 0, "max_product([-2, 0, -1])")),
    ("Two negatives make a positive", lambda: expect(max_product([-2, 3, -4]), 24, "max_product([-2, 3, -4])")),
    ("Single negative", lambda: expect(max_product([-5]), -5, "max_product([-5])")),
    ("All negative", lambda: expect(max_product([-3, -1, -2]), 3, "max_product([-3, -1, -2])")),
    ("Zero then a number", lambda: expect(max_product([0, 2]), 2, "max_product([0, 2])")),
    ("Drop one negative from the end", lambda: expect(max_product([2, -5, -2, -4, 3]), 24, "max_product([2, -5, -2, -4, 3])")),
    ("Large input", lambda: expect(max_product([-1] * 100_000), 1, "max_product([-1] * 100000)")),
]
'''

TRAPS = [
    "Keeping only the running max. A very negative product can become the best after the next negative number.",
    "Not handling zero: it resets both products, which the (x, hi*x, lo*x) candidates already do.",
    "Assuming it works like maximum subarray sum; products need the minimum too.",
]

FOLLOWUPS = [
    {"q": "Is there a two-pass alternative?", "a": "Yes: the best answer is a prefix product or a suffix product between zeros, so scan left to right and right to left, resetting at zeros."},
    {"q": "What about the huge products?", "a": "Python ints don't overflow, but in other languages you'd use big integers or compare in log space (careful with signs)."},
    {"q": "What if the subarray may be empty?", "a": "Return max(best, 0) or 1 depending on the stated rule for an empty product."},
]

FLASHCARDS = [
    {"front": "Max product subarray: what two values do you carry?", "back": "The largest and smallest product of a subarray ending here."},
    {"front": "Max product subarray: why the smallest too?", "back": "A negative number turns the smallest (most negative) product into the largest."},
    {"front": "Max product subarray: the update", "back": "hi, lo = max and min of (x, hi*x, lo*x); best = max(best, hi)."},
]

RELATED = ["maximum-subarray", "house-robber", "longest-increasing-subsequence"]

WALK = {
    "call": "max_product([2, 3, -2, 4])",
    "watch": [
        "nums",
        "x",
        "hi",
        "lo",
        "best"
    ],
    "notes": {
        "hi = lo = best = nums[0]": "Biggest and smallest product ending here, and the best overall.",
        "candidates = (x, hi * x, lo * x)": "Start fresh at x, or extend the biggest or the smallest run.",
        "hi, lo = max(candidates), min(candidates)": "The smallest can become the biggest after a negative, so track both.",
        "best = max(best, hi)": "Only the biggest product ending here can beat the best so far.",
        "return best": "The best product over every subarray."
    }
}

VIDEO = "lXVy6YWFcRM"

LEETCODE = {
    "method": "maxProduct",
    "params": ["nums: List[int]"],
    "returns": "int",
    "ours": "max_product",
    "examples": [['[2,3,-2,4]'], ['[-2,0,-1]']],
}
