SUMMARY = "Given a list of distinct numbers, return every possible subset, including the empty one and the full list. The subsets can come back in any order."

CUES = [
    "return all possible subsets",
    "each element is either in or out",
    "no duplicates in the input",
]

IDEA = "For each number you make one choice: leave it out or put it in. Walk the list making that choice, and every finished path is one subset. A simpler way to see it: start with [[]] and, for each number, add a copy of every existing subset with that number appended."

APPROACHES = [
    {"name": "Backtracking with include or skip", "idea": "Recurse over positions. At each one, try without the number, then with it, then undo the choice. Save a copy of the path when you reach the end.", "time": "O(n * 2^n)", "space": "O(n) for the path, plus the output"},
    {"name": "Grow the answer one number at a time", "idea": "Start with [[]]. For each number, append it to a copy of every subset built so far and add those copies to the result.", "time": "O(n * 2^n)", "space": "O(n * 2^n) for the output"},
]

STARTER = '''def subsets(nums: list[int]) -> list[list[int]]:
    # Return every subset of nums, in any order.
    pass
'''

SOLUTION = '''def subsets(nums: list[int]) -> list[list[int]]:
    result = [[]]
    for n in nums:
        # every existing subset, with and without n
        result += [subset + [n] for subset in result]
    return result
'''

TESTS = '''
def _norm(got):
    return sorted(sorted(s) for s in got)


CASES = [
    ("Three numbers", lambda: expect(_norm(subsets([1, 2, 3])), [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]], "subsets([1, 2, 3])")),
    ("One number", lambda: expect(_norm(subsets([7])), [[], [7]], "subsets([7])")),
    ("Empty input has one subset", lambda: expect(subsets([]), [[]], "subsets([])")),
    ("Two numbers, negatives", lambda: expect(_norm(subsets([-1, 5])), [[], [-1], [-1, 5], [5]], "subsets([-1, 5])")),
    ("Right count, no repeats", lambda: expect(len({tuple(sorted(s)) for s in subsets([1, 2, 3, 4])}), 16, "distinct subsets of 4 numbers")),
    ("Twelve numbers", lambda: expect(len({tuple(sorted(s)) for s in subsets(list(range(12)))}), 4096, "distinct subsets of 12 numbers")),
    ("Returned subsets are separate lists", lambda: expect(len({id(s) for s in subsets([1, 2, 3])}), 8, "distinct list objects")),
]
'''

TRAPS = [
    "Appending the shared path list to the result instead of a copy. Later changes to the path then rewrite every saved subset.",
    "Forgetting the empty subset, or saving subsets only at the leaves and missing the shorter ones.",
    "Changing the result list while looping over it. Build the new subsets first, then add them.",
]

FOLLOWUPS = [
    {"q": "What if the input has duplicate numbers?", "a": "Sort first. In backtracking, skip a number if it equals the previous one and you didn't take the previous one at this level. That is Subsets II."},
    {"q": "Why is the time O(n * 2^n)?", "a": "There are 2^n subsets and copying each one costs up to n."},
    {"q": "Can you do it without recursion?", "a": "Yes. Count from 0 to 2^n - 1 and treat each bit of the counter as 'take this number'."},
]

FLASHCARDS = [
    {"front": "Subsets: how many subsets does a list of n distinct numbers have?", "back": "2^n, because each number is in or out."},
    {"front": "Subsets: the shortest way to build them", "back": "Start with [[]]; for each number, add a copy of every subset with that number appended."},
    {"front": "Subsets: why copy the path before saving it?", "back": "The path list keeps changing as you backtrack, so a saved reference would change too."},
    {"front": "Cue: 'return all possible subsets'", "back": "Backtracking with an include-or-skip choice per element."},
]

RELATED = ["permutations", "word-search", "generate-parentheses"]

VIDEO = "REOH22Xwdkk"

WALK = {
    "call": "subsets([1, 2, 3])",
    "watch": ["nums", "n", "result"],
    "notes": {
        "result = [[]]": "Start with just the empty subset.",
        "for n in nums": "Take the numbers one at a time.",
        "result += [subset + [n] for subset in result]": "Every subset so far is copied with n added. Each number doubles the list: in or out.",
        "return result": "After the last number, every combination of in and out is here."
    },
}

LEETCODE = {
    "method": "subsets",
    "params": ["nums: List[int]"],
    "returns": "List[List[int]]",
    "ours": "subsets",
    "order": "any-nested",
    "examples": [["[1,2,3]"], ["[0]"]],
}
