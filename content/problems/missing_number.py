SUMMARY = "A list holds n different numbers taken from 0 to n, so exactly one number in that range is missing. Return it."

CUES = [
    "one value missing from a known range",
    "numbers are distinct",
    "O(1) extra space is possible",
]

IDEA = "XOR cancels equal values. XOR every index 0..n with every number in the list; each present number appears twice and cancels, leaving only the missing one. The sum formula n(n+1)/2 minus the list's sum works the same way."

APPROACHES = [
    {"name": "Sort and scan", "idea": "Sort, then find the first index i where nums[i] != i.", "time": "O(n log n)", "space": "O(1) extra"},
    {"name": "Set lookup", "idea": "Put the numbers in a set and check 0..n for the absent one.", "time": "O(n)", "space": "O(n)"},
    {"name": "XOR or sum formula", "idea": "XOR all indices and values, or subtract the list's sum from n(n+1)/2.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def missing_number(nums: list[int]) -> int:
    # Return the one number from 0..len(nums) that is not in nums.
    pass
'''

SOLUTION = '''def missing_number(nums: list[int]) -> int:
    result = len(nums)  # start with n, the one index the loop doesn't cover
    for i, x in enumerate(nums):
        result ^= i ^ x  # present values cancel against their index
    return result
'''

TESTS = '''
CASES = [
    ("Missing in the middle", lambda: expect(missing_number([3, 0, 1]), 2, "missing_number([3, 0, 1])")),
    ("Missing the top", lambda: expect(missing_number([0, 1]), 2, "missing_number([0, 1])")),
    ("Missing zero", lambda: expect(missing_number([1]), 0, "missing_number([1])")),
    ("Single zero present", lambda: expect(missing_number([0]), 1, "missing_number([0])")),
    ("Unsorted", lambda: expect(missing_number([5, 2, 0, 4, 1]), 3, "missing_number([5, 2, 0, 4, 1])")),
    ("Large input", lambda: expect(missing_number([i for i in range(100_001) if i != 77_777][::-1]), 77_777, "missing_number(range(100001) without 77777)")),
]
'''

TRAPS = [
    "Looping over 0..n-1 only. The missing value may be n itself.",
    "Sorting first when a linear pass is enough.",
    "With the sum formula in other languages, overflow on large n. XOR avoids it.",
]

FOLLOWUPS = [
    {"q": "What if two numbers are missing?", "a": "XOR gives a ^ b; split all numbers by a set bit where a and b differ and XOR each group to recover both."},
    {"q": "What if the list may contain duplicates?", "a": "XOR and sum no longer work. Use a set, or place each value at its own index and look for the empty slot."},
    {"q": "Which is better, XOR or the sum formula?", "a": "Both are O(n) time and O(1) space. The sum can overflow in fixed-width languages; XOR cannot."},
]

FLASHCARDS = [
    {"front": "Missing number: XOR trick", "back": "XOR all indices 0..n and all values; pairs cancel and the missing number is left."},
    {"front": "Missing number: sum formula", "back": "n(n+1)/2 minus the sum of the list."},
    {"front": "x ^ x and x ^ 0", "back": "x ^ x = 0 and x ^ 0 = x."},
    {"front": "Missing number: why start with n?", "back": "The loop covers indices 0..n-1 only; n is the one index with no matching slot."},
]

RELATED = ["number-of-1-bits", "counting-bits", "sum-of-two-integers"]

WALK = {
    "call": "missing_number([3, 0, 1])",
    "watch": [
        "nums",
        "i",
        "x",
        "result"
    ],
    "pointers": {
        "i": "nums"
    },
    "notes": {
        "result = len(nums)": "Start with n, the one index the loop never visits.",
        "for i, x in enumerate(nums)": "Pair each index with the value stored there.",
        "result ^= i ^ x": "XOR cancels equal numbers. Every present value cancels its index, and only the missing one is left.",
        "return result": "The one number that didn't cancel."
    }
}

VIDEO = "WnPLSRLSANE"

LEETCODE = {
    "method": "missingNumber",
    "params": ["nums: List[int]"],
    "returns": "int",
    "ours": "missing_number",
    "examples": [['[3,0,1]'], ['[0,1]'], ['[9,6,4,2,3,5,7,0,1]']],
}
