SUMMARY = "Given a list of numbers and a target, return the positions of the two numbers that add up to the target. There is exactly one answer, and you can't use the same position twice."

CUES = [
    "two numbers that add up to a target",
    "return their indices, not the values",
    "exactly one answer exists",
]

IDEA = "For each number, the partner you need is target minus that number. Keep a dictionary of numbers you've already seen and where, so checking for the partner is one lookup instead of a second loop."

APPROACHES = [
    {"name": "Check every pair", "idea": "Two loops: for each position, try every later position.", "time": "O(n^2)", "space": "O(1)"},
    {"name": "One pass with a dictionary", "idea": "Walk once. Before storing a number, look up target - number among the ones already seen.", "time": "O(n)", "space": "O(n)"},
]

STARTER = '''def two_sum(nums: list[int], target: int) -> list[int]:
    # Return [i, j] with i < j and nums[i] + nums[j] == target.
    pass
'''

SOLUTION = '''def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}  # number -> its index
    for i, n in enumerate(nums):
        partner = target - n
        if partner in seen:
            return [seen[partner], i]
        seen[n] = i
    return []
'''

TESTS = '''
CASES = [
    ("Partner comes first", lambda: expect(two_sum([2, 7, 11, 15], 9), [0, 1], "two_sum([2, 7, 11, 15], 9)")),
    ("Answer in the middle", lambda: expect(two_sum([3, 2, 4], 6), [1, 2], "two_sum([3, 2, 4], 6)")),
    ("Same value twice", lambda: expect(two_sum([3, 3], 6), [0, 1], "two_sum([3, 3], 6)")),
    ("Don't pair a number with itself", lambda: expect(two_sum([3, 2, 4], 6), [1, 2], "two_sum([3, 2, 4], 6)")),
    ("Negative numbers", lambda: expect(two_sum([-3, 4, 3, 90], 0), [0, 2], "two_sum([-3, 4, 3, 90], 0)")),
    ("Large input, answer at the end", lambda: expect(two_sum(list(range(100_000)), 199_997), [99_998, 99_999], "two_sum(range(100000), 199997)")),
]
'''

TRAPS = [
    "Storing the number before checking for its partner lets a number pair with itself (target 6, nums [3, ...]).",
    "Sorting first loses the original indices you have to return.",
]

FOLLOWUPS = [
    {"q": "What if the list is already sorted?", "a": "Use two pointers from both ends: move the left one up if the sum is too small, the right one down if too big. O(n) time, O(1) space."},
    {"q": "What if you need every pair, not just one?", "a": "Count values in a dictionary and walk it; watch the case where a number pairs with a copy of itself."},
    {"q": "What if the data doesn't fit in memory?", "a": "Sort it on disk, then use two pointers over the sorted stream."},
]

FLASHCARDS = [
    {"front": "Two Sum: what do you store in the dictionary?", "back": "Each number seen so far, mapped to its index."},
    {"front": "Two Sum: why check before storing?", "back": "So a number can't use itself as its own partner."},
    {"front": "Cue: 'two values that add up to a target' in an unsorted list", "back": "Hash map of complements, one pass, O(n)."},
]

RELATED = ["two-sum-ii", "3sum", "contains-duplicate"]

VIDEO = "KLlXCFG5TnA"

WALK = {
    "call": "two_sum([2, 7, 11, 15], 9)",
    "watch": ["nums", "i", "n", "partner", "seen"],
    "pointers": {"i": "nums"},
    "notes": {
        "seen = {}": "An empty dictionary: every number we pass goes in here with its index.",
        "for i, n in enumerate(nums)": "Walk the list once, keeping each number's position.",
        "partner = target - n": "The number that would complete the pair with n.",
        "if partner in seen": "One dictionary lookup instead of a second loop.",
        "return [seen[partner], i]": "Found it: the partner's index, then ours.",
        "seen[n] = i": "Store n only after checking, so a number can't pair with itself.",
    },
}

LEETCODE = {
    "method": "twoSum",
    "params": ["nums: List[int]", "target: int"],
    "returns": "List[int]",
    "ours": "two_sum",
    "examples": [["[2,7,11,15]", "9"], ["[3,2,4]", "6"], ["[3,3]", "6"]],
}
