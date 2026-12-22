SUMMARY = "Decide whether a list of positive integers can be split into two groups with the same sum."

CUES = [
    "split into two equal-sum groups",
    "each number goes in exactly one group",
    "yes or no answer",
]

IDEA = "If the total is odd, the answer is no. Otherwise ask: can some subset sum to total / 2? Let reach[s] be true if some subset adds up to s; for each number x, anything reachable before is also reachable after adding x, so reach[s] |= reach[s - x]. Loop s downward so x isn't used twice."

APPROACHES = [
    {"name": "Plain recursion", "idea": "For each number, put it in the subset or leave it out, looking for the target sum.", "time": "O(2^n)", "space": "O(n)"},
    {"name": "Boolean table over sums", "idea": "Keep reach[0..target]; for each number update from high sums down to low.", "time": "O(n * target)", "space": "O(target)"},
    {"name": "Bitset as one integer", "idea": "Store reach as the bits of an int and do reach |= reach << x. Same idea, much faster in Python.", "time": "O(n * target / wordsize)", "space": "O(target)"},
]

STARTER = '''def can_partition(nums: list[int]) -> bool:
    # Return True if nums can be split into two groups with equal sums.
    pass
'''

SOLUTION = '''def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    reach = 1  # bit s is set when some subset sums to s; sum 0 is always possible
    for x in nums:
        reach |= reach << x
    return bool((reach >> target) & 1)
'''

TESTS = '''
CASES = [
    ("Splits evenly", lambda: expect(can_partition([1, 5, 11, 5]), True, "can_partition([1, 5, 11, 5])")),
    ("Even total but no split", lambda: expect(can_partition([1, 2, 3, 5]), False, "can_partition([1, 2, 3, 5])")),
    ("Odd total", lambda: expect(can_partition([1, 2, 4]), False, "can_partition([1, 2, 4])")),
    ("One number", lambda: expect(can_partition([4]), False, "can_partition([4])")),
    ("Two equal numbers", lambda: expect(can_partition([2, 2]), True, "can_partition([2, 2])")),
    ("One big number", lambda: expect(can_partition([10, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]), True, "can_partition([10, 1 x10])")),
    ("Large yes", lambda: expect(can_partition([100] * 200), True, "can_partition([100] * 200)")),
    ("Large no, even total", lambda: expect(can_partition([2] * 199 + [4]), False, "can_partition([2] * 199 + [4])")),
]
'''

TRAPS = [
    "Forgetting the odd-total check, or not realising the real question is 'can some subset reach total / 2'.",
    "Updating the table from low sums to high, which lets one number be used twice. Go downward (or use the bitset shift).",
    "Recursing over both groups at once instead of searching for one subset with the target sum.",
]

FOLLOWUPS = [
    {"q": "What if the numbers can be zero or negative?", "a": "Zeros are harmless. With negatives the reachable sums can be below zero, so offset the table or use a set of sums."},
    {"q": "What if the sums are huge but there are few numbers?", "a": "Use meet in the middle: split the list in half, list each half's subset sums, and look for a pair that hits the target."},
    {"q": "How would you find the actual two groups?", "a": "Keep the full 2D table (or a parent for each sum) and walk back from the target."},
]

FLASHCARDS = [
    {"front": "Partition equal subset sum: first check", "back": "If the total is odd, return False."},
    {"front": "Partition equal subset sum: what is reach[s]?", "back": "True if some subset of the numbers seen so far adds up to s."},
    {"front": "Partition equal subset sum: the update", "back": "reach[s] |= reach[s - x], looping s from high to low (or reach |= reach << x)."},
    {"front": "Cue: split into two equal sums", "back": "It is a 0/1 knapsack: find a subset that sums to total / 2."},
]

RELATED = ["coin-change", "combination-sum-iv", "house-robber"]

WALK = {
    "call": "can_partition([1, 5, 11, 5])",
    "watch": [
        "x",
        "target",
        "sums = sums_of(reach)"
    ],
    "notes": {
        "total = sum(nums)": "Both halves must be equal, so the total decides everything.",
        "if total % 2": "An odd total can never split evenly.",
        "target = total // 2": "We need a subset that adds up to half.",
        "reach = 1": "A number is a row of bits: bit s on means some subset sums to s. Start with just 0.",
        "reach |= reach << x": "Shifting by x adds x to every reachable sum. OR keeps the old ones too.",
        "return bool((reach >> target) & 1)": "Is the half-total bit switched on?"
    },
    "view": "def sums_of(r):\n    out, s = [], 0\n    while r >> s:\n        if (r >> s) & 1:\n            out.append(s)\n        s += 1\n    return out\n"
}

VIDEO = "IsvocB5BJhw"

LEETCODE = {
    "method": "canPartition",
    "params": ["nums: List[int]"],
    "returns": "bool",
    "ours": "can_partition",
    "examples": [['[1,5,11,5]'], ['[1,2,3,5]']],
}
