SUMMARY = "A sorted list of distinct numbers was rotated at an unknown point. Return the index of a target, or -1, in O(log n)."

CUES = [
    "rotated sorted array",
    "search for a target",
    "need O(log n)",
]

IDEA = "At any middle point, at least one half of the range is sorted. Work out which half is sorted by comparing nums[lo] to nums[mid], then check whether the target lies inside that sorted half. If it does, search there; if not, search the other half."

APPROACHES = [
    {"name": "Linear scan", "idea": "Look at every element.", "time": "O(n)", "space": "O(1)"},
    {"name": "Binary search, find the sorted half", "idea": "If nums[lo] <= nums[mid], the left half is sorted: keep it if the target is inside its range. Otherwise the right half is sorted and gets the same test.", "time": "O(log n)", "space": "O(1)"},
]

STARTER = '''def search_rotated(nums: list[int], target: int) -> int:
    # Return the index of target, or -1 if it is not in the list.
    pass
'''

SOLUTION = '''def search_rotated(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:  # left half is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:  # right half is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1
'''

TESTS = '''
CASES = [
    ("Target in the right part", lambda: expect(search_rotated([4, 5, 6, 7, 0, 1, 2], 0), 4, "target 0")),
    ("Target missing", lambda: expect(search_rotated([4, 5, 6, 7, 0, 1, 2], 3), -1, "target 3")),
    ("Target in the left part", lambda: expect(search_rotated([4, 5, 6, 7, 0, 1, 2], 6), 2, "target 6")),
    ("One element, found", lambda: expect(search_rotated([1], 1), 0, "[1], 1")),
    ("One element, missing", lambda: expect(search_rotated([1], 0), -1, "[1], 0")),
    ("Two elements, rotated", lambda: expect(search_rotated([3, 1], 1), 1, "[3, 1], 1")),
    ("Not rotated", lambda: expect(search_rotated([1, 2, 3, 4, 5], 4), 3, "[1, 2, 3, 4, 5], 4")),
    ("Negative numbers", lambda: expect(search_rotated([2, 5, -8, -3, 0], -3), 3, "[2, 5, -8, -3, 0], -3")),
    ("Large input", lambda: expect(
        [search_rotated(list(range(600_000, 1_000_000)) + list(range(0, 600_000)), 5),
         search_rotated(list(range(600_000, 1_000_000)) + list(range(0, 600_000)), 999_999),
         search_rotated(list(range(600_000, 1_000_000)) + list(range(0, 600_000)), 2_000_000)],
        [400_005, 399_999, -1], "rotated million-element list")),
]
'''

TRAPS = [
    "Using nums[lo] < nums[mid] to decide the left half is sorted. When lo == mid the halves are the same element, so use <=.",
    "Checking only one end of the sorted half's range. The target must be between both ends, and mid is already ruled out, so one side is strict.",
    "Finding the pivot first and then searching with an index shift. It works, but it is easy to get the offsets wrong; the one-pass version is simpler.",
]

FOLLOWUPS = [
    {"q": "What if duplicates are allowed?", "a": "If nums[lo], nums[mid], nums[hi] are all equal you cannot tell which half is sorted, so shrink both ends by one. Worst case O(n)."},
    {"q": "Can you solve it as two steps instead?", "a": "Yes: find the index of the minimum (the pivot), then binary search the half where the target could be, or search the whole list with an index shift of pivot."},
    {"q": "Why is one half always sorted?", "a": "The rotation creates only one drop. The middle can put that drop in only one half, so the other half has no drop and is sorted."},
]

FLASHCARDS = [
    {"front": "Rotated search: how do you find the sorted half?", "back": "If nums[lo] <= nums[mid] the left half is sorted, else the right half is."},
    {"front": "Rotated search: what do you do once you know the sorted half?", "back": "Check whether the target lies in its range; keep that half if so, otherwise the other."},
    {"front": "Rotated search: why <= and not < when comparing nums[lo] and nums[mid]?", "back": "When lo == mid the left half is a single element and counts as sorted."},
]

RELATED = ["find-minimum-in-rotated-sorted-array", "binary-search", "search-a-2d-matrix"]

VIDEO = "U8XENwh8Oy8"

WALK = {
    "call": "search_rotated([4, 5, 6, 7, 0, 1, 2], 0)",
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
        "mid = (lo + hi) // 2": "Look at the middle.",
        "if nums[mid] == target": "Found it.",
        "if nums[lo] <= nums[mid]": "If the left end is not above the middle, the left half is in order.",
        "if nums[lo] <= target < nums[mid]": "The target is inside the sorted left half, so keep that half.",
        "else:  # right half is sorted": "Otherwise the right half is the sorted one.",
        "if nums[mid] < target <= nums[hi]": "The target is inside the sorted right half, so keep that half.",
        "return -1": "No half could hold the target."
    }
}

LEETCODE = {
    "method": "search", "params": ["nums: List[int]", "target: int"], "returns": "int", "ours": "search_rotated",
    "examples": [["[4,5,6,7,0,1,2]", "0"], ["[4,5,6,7,0,1,2]", "3"], ["[1]", "0"]],
}
