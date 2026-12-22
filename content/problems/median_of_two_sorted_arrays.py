SUMMARY = "Given two sorted lists, return the median of all their values combined, without merging them. The time must be logarithmic in the size of the lists."

CUES = [
    "two sorted arrays",
    "median in O(log(m + n))",
    "do not merge",
]

IDEA = "The median splits all values into a left half and a right half of equal size. Binary search how many elements of the smaller list go into the left half; the rest of the left half comes from the other list. A split is right when each side's largest left value is at most the other side's smallest right value."

APPROACHES = [
    {"name": "Merge and take the middle", "idea": "Merge both lists (or concatenate and sort), then read the middle one or two values.", "time": "O(m + n)", "space": "O(m + n)"},
    {"name": "Binary search the partition", "idea": "Search the cut position i in the shorter list. The cut in the longer one is j = half - i. Move i until both left values are at most both right values.", "time": "O(log(min(m, n)))", "space": "O(1)"},
]

STARTER = '''def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:
    # Return the median of the two sorted lists combined, as a float.
    pass
'''

SOLUTION = '''def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:
    a, b = nums1, nums2
    if len(a) > len(b):
        a, b = b, a  # always cut the shorter list
    total = len(a) + len(b)
    half = (total + 1) // 2  # size of the left side
    inf = float("inf")
    lo, hi = 0, len(a)
    while lo <= hi:
        i = (lo + hi) // 2  # elements of a on the left side
        j = half - i  # elements of b on the left side
        a_left = a[i - 1] if i > 0 else -inf
        a_right = a[i] if i < len(a) else inf
        b_left = b[j - 1] if j > 0 else -inf
        b_right = b[j] if j < len(b) else inf
        if a_left <= b_right and b_left <= a_right:
            if total % 2:
                return float(max(a_left, b_left))
            return (max(a_left, b_left) + min(a_right, b_right)) / 2
        if a_left > b_right:
            hi = i - 1  # took too many from a
        else:
            lo = i + 1
    raise ValueError("lists must be sorted")
'''

TESTS = '''
def _brute(a, b):
    m = sorted(a + b)
    n = len(m)
    return float(m[n // 2]) if n % 2 else (m[n // 2 - 1] + m[n // 2]) / 2


def _random_matches():
    import random
    rng = random.Random(3)
    for _ in range(300):
        a = sorted(rng.randint(-20, 20) for _ in range(rng.randint(0, 8)))
        b = sorted(rng.randint(-20, 20) for _ in range(rng.randint(0, 8)))
        if not a and not b:
            continue
        expect(find_median_sorted_arrays(list(a), list(b)), _brute(a, b), f"median of {a} and {b}")


CASES = [
    ("Odd total", lambda: expect(find_median_sorted_arrays([1, 3], [2]), 2.0, "[1, 3] and [2]")),
    ("Even total", lambda: expect(find_median_sorted_arrays([1, 2], [3, 4]), 2.5, "[1, 2] and [3, 4]")),
    ("One list empty", lambda: expect(find_median_sorted_arrays([], [5]), 5.0, "[] and [5]")),
    ("One empty, even length other", lambda: expect(find_median_sorted_arrays([2, 4, 6, 8], []), 5.0, "[2, 4, 6, 8] and []")),
    ("No overlap", lambda: expect(find_median_sorted_arrays([1, 2, 3], [10, 20, 30]), 6.5, "separate ranges")),
    ("Negative numbers and duplicates", lambda: expect(find_median_sorted_arrays([-5, -3, -3], [-3, 0]), -3.0, "with duplicates")),
    ("Matches brute force on random inputs", _random_matches),
    ("Large input", lambda: expect(find_median_sorted_arrays(list(range(0, 2_000_000, 2)), list(range(1, 2_000_001, 2))), 999_999.5, "interleaved two-million-element lists")),
]
'''

TRAPS = [
    "Merging the two lists. It is the obvious answer but O(m + n), and the problem asks for logarithmic time.",
    "Searching the longer list. The other cut j = half - i can go out of range; always binary search the shorter one.",
    "Mishandling the edges. When a cut is at the very start or end of a list, use minus or plus infinity for the missing neighbour.",
]

FOLLOWUPS = [
    {"q": "Why binary search the shorter list?", "a": "It keeps j = half - i inside the longer list, and the time becomes O(log(min(m, n)))."},
    {"q": "What about k sorted lists?", "a": "Binary search on the value, counting how many elements are at most it in each list, or merge with a heap if the lists are small."},
    {"q": "How would you find the k-th smallest of two sorted lists?", "a": "Compare the k/2-th elements of each list, discard the k/2 smaller ones from the list with the smaller value, and repeat with a smaller k."},
]

FLASHCARDS = [
    {"front": "Median of two sorted arrays: what do you binary search?", "back": "The cut position in the shorter array."},
    {"front": "Median of two sorted arrays: when is a cut correct?", "back": "Each left side's largest value is at most the other list's smallest right value."},
    {"front": "Median of two sorted arrays: how to handle a cut at an edge?", "back": "Use -infinity or +infinity for the missing neighbour."},
    {"front": "Median of two sorted arrays: even total", "back": "Average max(left values) and min(right values)."},
]

RELATED = ["binary-search", "find-minimum-in-rotated-sorted-array", "find-median-from-data-stream"]

VIDEO = "q6IEA26hvXc"

WALK = {
    "call": "find_median_sorted_arrays([1, 2, 3], [4, 5])",
    "watch": [
        "a",
        "b",
        "lo",
        "hi",
        "i",
        "j"
    ],
    "pointers": {
        "i": "a",
        "j": "b",
        "lo": "a",
        "hi": "a"
    },
    "notes": {
        "if len(a) > len(b)": "Search a cut position in the shorter list only.",
        "half = (total + 1) // 2": "How many numbers belong on the left side of the cut.",
        "i = (lo + hi) // 2": "Try cutting a after i numbers.",
        "j = half - i": "Then b must give the rest of the left side.",
        "a_left = a[i - 1] if i > 0 else -inf": "Cut edges use infinity so the comparisons still work.",
        "if a_left <= b_right and b_left <= a_right": "Every number on the left is no bigger than every number on the right: a valid cut.",
        "if a_left > b_right": "Too many numbers taken from a.",
        "hi = i - 1": "Move the cut left in a."
    }
}

LEETCODE = {
    "method": "findMedianSortedArrays", "params": ["nums1: List[int]", "nums2: List[int]"], "returns": "float", "ours": "find_median_sorted_arrays",
    "examples": [["[1,3]", "[2]"], ["[1,2]", "[3,4]"]],
}
