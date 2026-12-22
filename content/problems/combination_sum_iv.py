SUMMARY = "Given distinct positive numbers and a target, count the ordered sequences of those numbers (reuse allowed) that add up to the target. The same numbers in a different order count as different."

CUES = [
    "count the ways to reach a target sum",
    "different orders count separately",
    "numbers can be reused",
]

IDEA = "Let ways[t] be the number of ordered sequences that sum to t. The last number in a sequence is some x <= t, so ways[t] = sum of ways[t - x] over all x, with ways[0] = 1. The loop over targets goes on the outside, which is what makes order matter."

APPROACHES = [
    {"name": "Plain recursion", "idea": "count(t) = sum of count(t - x) for each number x <= t. Recomputes the same targets many times.", "time": "O(n^t) roughly", "space": "O(t)"},
    {"name": "Table over targets", "idea": "Fill ways[0..target] from small to large, summing over every number at each target.", "time": "O(target * n)", "space": "O(target)"},
]

STARTER = '''def combination_sum4(nums: list[int], target: int) -> int:
    # Return how many ordered sequences of nums (reuse allowed) sum to target.
    pass
'''

SOLUTION = '''def combination_sum4(nums: list[int], target: int) -> int:
    ways = [1] + [0] * target  # ways[t]: ordered sequences summing to t
    for t in range(1, target + 1):
        for x in nums:
            if x <= t:
                ways[t] += ways[t - x]
    return ways[target]
'''

TESTS = '''
CASES = [
    ("Orders count separately", lambda: expect(combination_sum4([1, 2, 3], 4), 7, "combination_sum4([1, 2, 3], 4)")),
    ("Nothing fits", lambda: expect(combination_sum4([9], 3), 0, "combination_sum4([9], 3)")),
    ("Only one way", lambda: expect(combination_sum4([1], 5), 1, "combination_sum4([1], 5)")),
    ("Three orderings of 2, 2, 3", lambda: expect(combination_sum4([2, 3], 7), 3, "combination_sum4([2, 3], 7)")),
    ("Small target", lambda: expect(combination_sum4([1, 2], 3), 3, "combination_sum4([1, 2], 3)")),
    ("Number bigger than target is ignored", lambda: expect(combination_sum4([1, 100], 3), 1, "combination_sum4([1, 100], 3)")),
    ("Large target", lambda: expect(combination_sum4([1, 2, 3], 60), 4680045560037375, "combination_sum4([1, 2, 3], 60)")),
]
'''

TRAPS = [
    "Putting the numbers loop on the outside gives combinations (order ignored), not this problem's count.",
    "Not guarding x <= t, which reads a negative index.",
    "Forgetting ways[0] = 1: the empty sequence is the one way to make 0.",
]

FOLLOWUPS = [
    {"q": "What changes if order does not matter?", "a": "Swap the loops: numbers on the outside, targets on the inside. That is the coin-change counting version."},
    {"q": "What if negative numbers are allowed?", "a": "Sequences can then be infinitely long, so the count is unbounded unless you limit the length. You'd add a maximum length to the state."},
    {"q": "What if the answer is huge?", "a": "Take the remainder modulo a given number at each addition."},
]

FLASHCARDS = [
    {"front": "Combination sum IV: what is ways[t]?", "back": "The number of ordered sequences that sum to t."},
    {"front": "Combination sum IV: the step that builds it", "back": "ways[t] = sum of ways[t - x] over every number x <= t."},
    {"front": "Combination sum IV: loop order for order-matters", "back": "Targets on the outside, numbers on the inside."},
    {"front": "Combination sum IV: base case", "back": "ways[0] = 1."},
]

RELATED = ["coin-change", "climbing-stairs", "partition-equal-subset-sum"]

WALK = {
    "call": "combination_sum4([1, 2, 3], 4)",
    "watch": [
        "ways",
        "t",
        "x"
    ],
    "pointers": {
        "t": "ways"
    },
    "notes": {
        "ways = [1] + [0] * target": "ways[t] counts ordered sequences that sum to t. One way to make 0: pick nothing.",
        "for t in range(1, target + 1)": "Build each total from small to large.",
        "for x in nums": "Any number could be the last one picked, which is why order counts.",
        "if x <= t": "x can't be the last pick if it is bigger than t.",
        "ways[t] += ways[t - x]": "Every way to make t - x, with x added at the end.",
        "return ways[target]": "The count for the full target."
    }
}

VIDEO = "dw2nMCxG0ik"

LEETCODE = {
    "method": "combinationSum4",
    "params": ["nums: List[int]", "target: int"],
    "returns": "int",
    "ours": "combination_sum4",
    "examples": [['[1,2,3]', '4'], ['[9]', '3']],
}
