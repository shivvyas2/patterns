SUMMARY = "Same as robbing a street, but the houses form a circle, so the first and last houses are neighbours. Find the most money you can take."

CUES = [
    "no two adjacent, but the line wraps around",
    "first and last are neighbours",
    "a known problem with one extra constraint",
]

IDEA = "In a circle you can't rob both the first and last house. So the answer is the larger of two straight-line problems: houses 0 to n-2, and houses 1 to n-1. Each uses the usual rule best[i] = max(best[i-1], best[i-2] + money[i])."

APPROACHES = [
    {"name": "Try every choice", "idea": "Recurse over houses with a flag for whether the first one was robbed.", "time": "O(2^n)", "space": "O(n)"},
    {"name": "Two straight-line passes", "idea": "Solve the line without the last house and the line without the first house, take the max.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def rob_circle(nums: list[int]) -> int:
    # Return the most money you can take when the first and last houses are neighbours.
    pass
'''

SOLUTION = '''def rob_circle(nums: list[int]) -> int:
    if len(nums) == 1:
        return nums[0]

    def line(houses):
        skip, take = 0, 0
        for money in houses:
            skip, take = take, max(take, skip + money)
        return take

    return max(line(nums[:-1]), line(nums[1:]))
'''

TESTS = '''
CASES = [
    ("First and last can't both be taken", lambda: expect(rob_circle([2, 3, 2]), 3, "rob_circle([2, 3, 2])")),
    ("Skip the first", lambda: expect(rob_circle([1, 2, 3, 1]), 4, "rob_circle([1, 2, 3, 1])")),
    ("One house", lambda: expect(rob_circle([6]), 6, "rob_circle([6])")),
    ("Two houses", lambda: expect(rob_circle([4, 9]), 9, "rob_circle([4, 9])")),
    ("Empty", lambda: expect(rob_circle([]), 0, "rob_circle([])")),
    ("Big ends", lambda: expect(rob_circle([10, 1, 1, 10]), 11, "rob_circle([10, 1, 1, 10])")),
    ("Large input", lambda: expect(rob_circle([5, 1] * 50_000), 250_000, "rob_circle([5, 1] * 50000)")),
]
'''

TRAPS = [
    "A single house: both slices are empty, so you must return that house's value directly.",
    "Dropping only one end. You need both cases, without the first and without the last.",
    "Reusing a global table between the two passes instead of starting fresh.",
]

FOLLOWUPS = [
    {"q": "Why is it enough to run only two cases?", "a": "Any valid choice leaves out the first house, the last house, or both. Both slices cover all of those."},
    {"q": "What if the circle also has a rule that you can rob at most k houses?", "a": "Add a count to the state: best[i][j] for the first i houses using j robberies, still run it twice."},
    {"q": "Does this idea apply to other circular problems?", "a": "Often yes: break the circle by fixing one decision at the seam, solve the line, and combine."},
]

FLASHCARDS = [
    {"front": "House robber II: how do you handle the circle?", "back": "Max of two line problems: without the last house, and without the first."},
    {"front": "House robber II: special input to guard", "back": "One house; return its value, since both slices would be empty."},
    {"front": "Cue: a circular array with a no-neighbour rule", "back": "Cut the circle at the seam and solve the straight line twice."},
]

RELATED = ["house-robber", "climbing-stairs", "maximum-subarray"]

WALK = {
    "call": "rob_circle([2, 3, 2, 4])",
    "watch": [
        "houses",
        "money",
        "skip",
        "take"
    ],
    "notes": {
        "if len(nums) == 1": "One house is its own circle; the two-slice trick would give nothing.",
        "def line(houses)": "The plain street problem from House Robber.",
        "skip, take = take, max(take, skip + money)": "Rob this house or not, based on the best two houses back.",
        "return max(line(nums[:-1]), line(nums[1:]))": "First and last are neighbours, so try without the last, then without the first."
    }
}

VIDEO = "rWAJCfYYOvM"

LEETCODE = {
    "method": "rob",
    "params": ["nums: List[int]"],
    "returns": "int",
    "ours": "rob_circle",
    "examples": [['[2,3,2]'], ['[1,2,3,1]'], ['[1,2,3]']],
}
