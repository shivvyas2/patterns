SUMMARY = "Houses in a row each hold some money, and you can't rob two neighbouring houses. Find the most money you can take."

CUES = [
    "maximum total with a rule about neighbours",
    "choose or skip each item in a line",
    "no two adjacent",
]

IDEA = "Let best[i] be the most money from the first i houses. For house i you either skip it (best[i-1]) or rob it and use best[i-2] for the rest, so best[i] = max(best[i-1], best[i-2] + money[i-1]). Only the last two values matter."

APPROACHES = [
    {"name": "Plain recursion", "idea": "For each house, try robbing it (jump two ahead) and skipping it (move one ahead), and take the larger result.", "time": "O(2^n)", "space": "O(n)"},
    {"name": "Table, bottom-up", "idea": "Fill best[0..n] left to right with the max-of-two rule.", "time": "O(n)", "space": "O(n)"},
    {"name": "Two variables", "idea": "Keep best for the last two prefixes and roll them forward.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def rob(nums: list[int]) -> int:
    # Return the most money you can take without robbing two neighbours.
    pass
'''

SOLUTION = '''def rob(nums: list[int]) -> int:
    skip, take = 0, 0  # best total up to the house before, and up to this house
    for money in nums:
        skip, take = take, max(take, skip + money)
    return take
'''

TESTS = '''
CASES = [
    ("Rob the ends", lambda: expect(rob([2, 9, 3, 8]), 17, "rob([2, 9, 3, 8])")),
    ("Skip two in a row", lambda: expect(rob([5, 1, 1, 5]), 10, "rob([5, 1, 1, 5])")),
    ("Empty street", lambda: expect(rob([]), 0, "rob([])")),
    ("One house", lambda: expect(rob([7]), 7, "rob([7])")),
    ("Two houses, take the larger", lambda: expect(rob([4, 6]), 6, "rob([4, 6])")),
    ("All zeros", lambda: expect(rob([0, 0, 0]), 0, "rob([0, 0, 0])")),
    ("Large input", lambda: expect(rob([3, 1] * 50_000), 150_000, "rob([3, 1] * 50000)")),
]
'''

TRAPS = [
    "Greedy: taking the biggest house first, or every other house, fails (for [5, 1, 1, 5] the best is the two 5s).",
    "Forgetting the empty and one-house inputs.",
    "Reading best[i-2] when i is 1 or 0; starting both rolling values at 0 avoids special cases.",
]

FOLLOWUPS = [
    {"q": "What if the houses form a circle?", "a": "Run the same routine twice, once without the first house and once without the last, and take the larger."},
    {"q": "How do you also return which houses to rob?", "a": "Keep the full table and walk back from the end: if best[i] != best[i-1], house i was robbed, so jump to i-2."},
    {"q": "What if the houses are the nodes of a tree?", "a": "Return a pair per node (best with the node robbed, best without) from a post-order walk."},
]

FLASHCARDS = [
    {"front": "House robber: what is best[i]?", "back": "The most money from the first i houses."},
    {"front": "House robber: the step that builds it", "back": "best[i] = max(best[i-1], best[i-2] + money[i-1])."},
    {"front": "House robber: why only two variables?", "back": "Each entry reads only the previous two entries."},
    {"front": "Cue: pick items in a line, no two neighbours", "back": "1D DP with take-or-skip at each item."},
]

RELATED = ["house-robber-ii", "climbing-stairs", "maximum-subarray"]

WALK = {
    "call": "rob([2, 7, 9, 3, 1])",
    "watch": [
        "nums",
        "money",
        "skip",
        "take"
    ],
    "notes": {
        "skip, take = 0, 0": "Best total before this house (skip) and including this house's choice (take).",
        "for money in nums": "Look at each house once, left to right.",
        "skip, take = take, max(take, skip + money)": "Either keep the old best, or rob this house on top of the best from two houses back.",
        "return take": "The best total after the last house."
    }
}

VIDEO = "73r3KWiEvyk"

LEETCODE = {
    "method": "rob",
    "params": ["nums: List[int]"],
    "returns": "int",
    "ours": "rob",
    "examples": [['[1,2,3,1]'], ['[2,7,9,3,1]']],
}
