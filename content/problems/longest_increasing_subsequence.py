SUMMARY = "Find the length of the longest subsequence of a list whose values strictly increase. The numbers keep their order but need not be next to each other."

CUES = [
    "longest strictly increasing subsequence",
    "subsequence, not contiguous",
    "only the length is asked",
]

IDEA = "Simple DP: best[i] is the longest increasing subsequence ending at index i, which is 1 + max(best[j]) over j < i with nums[j] < nums[i]. For O(n log n), keep tails[k], the smallest possible last value of an increasing subsequence of length k+1, and use binary search to place each number."

APPROACHES = [
    {"name": "Plain recursion", "idea": "For each element, either take it (if bigger than the last taken) or skip it.", "time": "O(2^n)", "space": "O(n)"},
    {"name": "Table of best[i]", "idea": "best[i] = 1 + max(best[j]) over earlier smaller values; answer is max(best).", "time": "O(n^2)", "space": "O(n)"},
    {"name": "Tails with binary search", "idea": "Keep the smallest tail for each length. Each number replaces the first tail that is >= it, or extends the list.", "time": "O(n log n)", "space": "O(n)"},
]

STARTER = '''def length_of_lis(nums: list[int]) -> int:
    # Return the length of the longest strictly increasing subsequence.
    pass
'''

SOLUTION = '''from bisect import bisect_left


def length_of_lis(nums: list[int]) -> int:
    tails = []  # tails[k]: smallest last value of an increasing subsequence of length k + 1
    for x in nums:
        k = bisect_left(tails, x)  # first tail >= x, so equal values don't extend
        if k == len(tails):
            tails.append(x)
        else:
            tails[k] = x
    return len(tails)
'''

TESTS = '''
CASES = [
    ("Mixed values", lambda: expect(length_of_lis([4, 1, 5, 2, 6, 3, 7]), 4, "length_of_lis([4, 1, 5, 2, 6, 3, 7])")),
    ("All equal, strictly increasing needed", lambda: expect(length_of_lis([5, 5, 5]), 1, "length_of_lis([5, 5, 5])")),
    ("Empty", lambda: expect(length_of_lis([]), 0, "length_of_lis([])")),
    ("One element", lambda: expect(length_of_lis([9]), 1, "length_of_lis([9])")),
    ("Descending", lambda: expect(length_of_lis([5, 4, 3, 2, 1]), 1, "length_of_lis([5, 4, 3, 2, 1])")),
    ("Duplicates inside", lambda: expect(length_of_lis([1, 3, 2, 3]), 3, "length_of_lis([1, 3, 2, 3])")),
    ("Negatives", lambda: expect(length_of_lis([-5, -1, -3, 0, -2, 4]), 4, "length_of_lis([-5, -1, -3, 0, -2, 4])")),
    ("Large input", lambda: expect(length_of_lis(list(range(100_000))), 100_000, "length_of_lis(range(100000))")),
]
'''

TRAPS = [
    "Mixing up subsequence and subarray. The values don't have to be next to each other.",
    "In the tails version, treating the tails list as the actual subsequence. Only its length is meaningful.",
    "Using bisect_right instead of bisect_left, which lets equal values extend and gives a non-strict answer.",
]

FOLLOWUPS = [
    {"q": "How do you get the subsequence itself?", "a": "In the O(n^2) table, store a parent index and walk back from the best end. With tails, store the index and a parent pointer for each placement."},
    {"q": "What if equal values are allowed (non-decreasing)?", "a": "Use bisect_right in the tails version, or <= in the table's comparison."},
    {"q": "How would you count the number of longest increasing subsequences?", "a": "Keep a count alongside each best[i] in the O(n^2) DP and add counts from predecessors that tie for the max."},
]

FLASHCARDS = [
    {"front": "LIS: what is best[i] in the table version?", "back": "The length of the longest increasing subsequence ending at index i."},
    {"front": "LIS: the step that builds it", "back": "best[i] = 1 + max(best[j]) over j < i with nums[j] < nums[i]."},
    {"front": "LIS: what does tails[k] mean?", "back": "The smallest possible last value of an increasing subsequence of length k + 1."},
    {"front": "LIS: how to make it strict with bisect", "back": "Use bisect_left so a value equal to a tail replaces it."},
]

RELATED = ["longest-common-subsequence", "maximum-subarray", "house-robber"]

WALK = {
    "call": "length_of_lis([10, 9, 2, 5, 3, 7])",
    "watch": [
        "tails",
        "x",
        "k"
    ],
    "pointers": {
        "k": "tails"
    },
    "notes": {
        "tails = []": "tails[k] is the smallest possible last value of an increasing run of length k + 1.",
        "for x in nums": "Place each number into tails.",
        "k = bisect_left(tails, x)": "Binary search for the first tail that is at least x.",
        "if k == len(tails)": "x is bigger than every tail, so it extends the longest run.",
        "tails.append(x)": "A new longest length.",
        "tails[k] = x": "A smaller tail for that length keeps more room to grow later.",
        "return len(tails)": "Only the length matters, not the contents of tails."
    }
}

VIDEO = "cjWnW0hdF1Y"

LEETCODE = {
    "method": "lengthOfLIS",
    "params": ["nums: List[int]"],
    "returns": "int",
    "ours": "length_of_lis",
    "examples": [['[10,9,2,5,3,7,101,18]'], ['[0,1,0,3,2,3]'], ['[7,7,7,7,7,7,7]']],
}
