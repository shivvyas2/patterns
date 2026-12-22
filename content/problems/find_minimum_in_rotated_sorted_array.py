SUMMARY = "A sorted list of distinct numbers was rotated at some unknown point, for example [1,2,3,4,5] became [3,4,5,1,2]. Return the smallest number in O(log n)."

CUES = [
    "sorted array that has been rotated",
    "distinct values",
    "need O(log n)",
]

IDEA = "Compare the middle to the right end. If nums[mid] is greater than nums[hi], the drop is on the right, so the minimum is after mid. Otherwise the minimum is at mid or before it. Narrow the range until one element is left."

APPROACHES = [
    {"name": "Scan for the smallest", "idea": "Return min(nums), or find the place where the next value is smaller.", "time": "O(n)", "space": "O(1)"},
    {"name": "Binary search against the right end", "idea": "If nums[mid] > nums[hi] move lo to mid + 1, else move hi to mid. The range shrinks to the minimum.", "time": "O(log n)", "space": "O(1)"},
]

STARTER = '''def find_min(nums: list[int]) -> int:
    # Return the smallest value in a rotated sorted list of distinct numbers.
    pass
'''

SOLUTION = '''def find_min(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1  # the drop is to the right of mid
        else:
            hi = mid  # mid could itself be the minimum
    return nums[lo]
'''

TESTS = '''
CASES = [
    ("Rotated in the middle", lambda: expect(find_min([3, 4, 5, 1, 2]), 1, "[3, 4, 5, 1, 2]")),
    ("Another rotation", lambda: expect(find_min([4, 5, 6, 7, 0, 1, 2]), 0, "[4, 5, 6, 7, 0, 1, 2]")),
    ("Not rotated", lambda: expect(find_min([11, 13, 15, 17]), 11, "[11, 13, 15, 17]")),
    ("One element", lambda: expect(find_min([9]), 9, "[9]")),
    ("Two elements, rotated", lambda: expect(find_min([2, 1]), 1, "[2, 1]")),
    ("Two elements, sorted", lambda: expect(find_min([1, 2]), 1, "[1, 2]")),
    ("Negative numbers", lambda: expect(find_min([0, 5, -9, -4]), -9, "[0, 5, -9, -4]")),
    ("Rotated by one", lambda: expect(find_min([2, 3, 4, 5, 1]), 1, "[2, 3, 4, 5, 1]")),
    ("Large input", lambda: expect(find_min(list(range(600_000, 1_000_000)) + list(range(0, 600_000))), 0, "rotated million-element list")),
]
'''

TRAPS = [
    "Comparing the middle to the left end. When the list is not rotated at all, that comparison points the wrong way. Compare to the right end.",
    "Setting hi = mid - 1, which can skip the minimum. When nums[mid] <= nums[hi], mid itself may be the answer, so use hi = mid.",
    "Forgetting the unrotated case, where the first element is the minimum.",
]

FOLLOWUPS = [
    {"q": "What if the list can contain duplicates?", "a": "When nums[mid] == nums[hi] you cannot tell which side the drop is on, so shrink with hi -= 1. Worst case becomes O(n)."},
    {"q": "How would you find how many times the list was rotated?", "a": "It is the index of the minimum."},
    {"q": "How do you then search for a target in this list?", "a": "Either find the minimum first and binary search the correct half, or decide at each step which half is sorted. That is Search in Rotated Sorted Array."},
]

FLASHCARDS = [
    {"front": "Rotated array minimum: what do you compare nums[mid] to?", "back": "nums[hi], the right end."},
    {"front": "Rotated array minimum: if nums[mid] > nums[hi]", "back": "The minimum is to the right: lo = mid + 1."},
    {"front": "Rotated array minimum: otherwise", "back": "mid may be the minimum: hi = mid."},
    {"front": "Rotated array minimum: loop condition", "back": "lo < hi; the answer is nums[lo] when they meet."},
]

RELATED = ["search-in-rotated-sorted-array", "binary-search", "median-of-two-sorted-arrays"]

VIDEO = "nIVW4P8b1VA"

WALK = {
    "call": "find_min([4, 5, 6, 7, 0, 1, 2])",
    "watch": [
        "nums",
        "lo",
        "hi",
        "mid"
    ],
    "pointers": {
        "lo": "nums",
        "hi": "nums",
        "mid": "nums"
    },
    "notes": {
        "while lo < hi": "Narrow down until one position is left.",
        "mid = (lo + hi) // 2": "Look at the middle.",
        "if nums[mid] > nums[hi]": "The middle is bigger than the right end, so the drop is somewhere to the right.",
        "lo = mid + 1": "The minimum is after mid.",
        "hi = mid": "The right half is in order, so the minimum is mid or to its left.",
        "return nums[lo]": "lo and hi met on the smallest value."
    }
}

LEETCODE = {
    "method": "findMin", "params": ["nums: List[int]"], "returns": "int", "ours": "find_min",
    "examples": [["[3,4,5,1,2]"], ["[4,5,6,7,0,1,2]"], ["[11,13,15,17]"]],
}
