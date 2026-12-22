SUMMARY = "Given a list of distinct numbers, return every way to order them. The orderings can come back in any order."

CUES = [
    "return all possible orderings",
    "every element is used exactly once",
    "order matters",
]

IDEA = "Build one ordering by filling positions left to right. At each position, try every number not used yet, then undo the choice and try the next. When the path is as long as the input, save a copy."

APPROACHES = [
    {"name": "Backtracking with a used set", "idea": "Keep a path and a set of used positions. At each step try every unused number, recurse, then remove it.", "time": "O(n * n!)", "space": "O(n) plus the output"},
    {"name": "Swap in place", "idea": "At position i, swap each later element into i, recurse on i + 1, and swap back. No used set needed.", "time": "O(n * n!)", "space": "O(n) plus the output"},
]

STARTER = '''def permute(nums: list[int]) -> list[list[int]]:
    # Return every ordering of nums, in any order.
    pass
'''

SOLUTION = '''def permute(nums: list[int]) -> list[list[int]]:
    result = []
    path = []
    used = [False] * len(nums)

    def build():
        if len(path) == len(nums):
            result.append(path[:])  # copy, the path keeps changing
            return
        for i, n in enumerate(nums):
            if used[i]:
                continue
            used[i] = True
            path.append(n)
            build()
            path.pop()
            used[i] = False

    build()
    return result
'''

TESTS = '''
def _norm(got):
    return sorted(got)


CASES = [
    ("Three numbers", lambda: expect(_norm(permute([1, 2, 3])), [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]], "permute([1, 2, 3])")),
    ("Two numbers", lambda: expect(_norm(permute([0, 1])), [[0, 1], [1, 0]], "permute([0, 1])")),
    ("One number", lambda: expect(permute([5]), [[5]], "permute([5])")),
    ("Empty input has one ordering", lambda: expect(permute([]), [[]], "permute([])")),
    ("Negative numbers", lambda: expect(_norm(permute([-1, 4])), [[-1, 4], [4, -1]], "permute([-1, 4])")),
    ("Seven numbers", lambda: expect(len({tuple(p) for p in permute(list(range(7)))}), 5040, "distinct orderings of 7 numbers")),
    ("Each ordering uses every number once", lambda: expect(all(sorted(p) == [1, 2, 3, 4] for p in permute([1, 2, 3, 4])), True, "every ordering is a rearrangement")),
]
'''

TRAPS = [
    "Saving the path list itself instead of a copy, so every saved answer ends up empty or identical.",
    "Not undoing the choice after the recursive call (pop the number, clear the used flag). Later branches then see stale state.",
    "Tracking used values instead of used positions. It works for distinct numbers but breaks as soon as duplicates appear.",
]

FOLLOWUPS = [
    {"q": "What if the input has duplicates?", "a": "Sort first, and skip a number if it equals the previous one and the previous one is not currently used. That avoids repeated orderings (Permutations II)."},
    {"q": "How many results are there, and what does that mean for speed?", "a": "n! results, each of length n, so O(n * n!). You can't beat the size of the output."},
    {"q": "How do subsets differ from permutations in the recursion?", "a": "Subsets decide in or out per element and care about no order. Permutations pick which element goes next and care about order."},
]

FLASHCARDS = [
    {"front": "Permutations: how many orderings of n distinct numbers?", "back": "n factorial."},
    {"front": "Permutations: what state does backtracking need?", "back": "The current path and which positions are already used."},
    {"front": "Permutations: what must you do after the recursive call returns?", "back": "Undo the choice: pop from the path and clear the used flag."},
    {"front": "Cue: 'every ordering' or 'every arrangement'", "back": "Backtracking where each step picks any unused element."},
]

RELATED = ["subsets", "word-search", "generate-parentheses"]

VIDEO = "s7AvT7cGdSo"

WALK = {
    "call": "permute([1, 2, 3])",
    "watch": ["nums", "path", "used", "result"],
    "notes": {
        "used = [False] * len(nums)": "Tracks which numbers are already in the current path.",
        "if len(path) == len(nums)": "The path holds every number, so it is one full ordering.",
        "result.append(path[:])": "Save a copy, because the path keeps changing as we backtrack.",
        "if used[i]": "Skip a number this path already holds.",
        "used[i] = True": "Choose n: mark it used.",
        "            build()": "Fill the next position with whatever is still unused.",
        "path.pop()": "Undo the choice so the next number can take this spot.",
        "used[i] = False": "Free n up again for other paths."
    },
}


LEETCODE = {
    "method": "permute", "params": ["nums: List[int]"], "returns": "List[List[int]]", "ours": "permute",
    "order": "any-nested", "examples": [["[1,2,3]"], ["[0,1]"], ["[1]"]],
}
