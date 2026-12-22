SUMMARY = "Given a sorted list of distinct integers and a target, return the index of the target, or -1 if it is not there. It must run in logarithmic time."

CUES = [
    "sorted array",
    "must be O(log n)",
    "find a value or its position",
]

IDEA = "Because the list is sorted, one comparison with the middle element tells you which half cannot contain the target. Throw that half away and repeat until you find it or the range is empty."

APPROACHES = [
    {"name": "Linear scan", "idea": "Check each element in order.", "time": "O(n)", "space": "O(1)"},
    {"name": "Binary search", "idea": "Keep a range [lo, hi]. Compare the middle to the target and move lo or hi past the middle.", "time": "O(log n)", "space": "O(1)"},
]

STARTER = '''def search(nums: list[int], target: int) -> int:
    # Return the index of target in the sorted list, or -1.
    pass
'''

SOLUTION = '''def search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
'''

TESTS = '''
CASES = [
    ("Target in the middle", lambda: expect(search([-1, 0, 3, 5, 9, 12], 9), 4, "search([-1, 0, 3, 5, 9, 12], 9)")),
    ("Target missing", lambda: expect(search([-1, 0, 3, 5, 9, 12], 2), -1, "search([-1, 0, 3, 5, 9, 12], 2)")),
    ("Empty list", lambda: expect(search([], 5), -1, "search([], 5)")),
    ("One element, found", lambda: expect(search([5], 5), 0, "search([5], 5)")),
    ("One element, not found", lambda: expect(search([5], 3), -1, "search([5], 3)")),
    ("First element", lambda: expect(search([1, 2, 3, 4], 1), 0, "search([1, 2, 3, 4], 1)")),
    ("Last element", lambda: expect(search([1, 2, 3, 4], 4), 3, "search([1, 2, 3, 4], 4)")),
    ("Larger than everything", lambda: expect(search([1, 2, 3], 10), -1, "search([1, 2, 3], 10)")),
    ("Large input", lambda: expect([search(list(range(0, 2_000_000, 2)), 1_999_998), search(list(range(0, 2_000_000, 2)), 7)], [999_999, -1], "million-element list")),
]
'''

TRAPS = [
    "Writing lo < hi in the loop condition and missing the case where one element is left.",
    "Setting lo = mid or hi = mid instead of mid + 1 or mid - 1, which can loop forever.",
    "Computing mid as (lo + hi) / 2 in languages with fixed-size integers, where the sum can overflow. Use lo + (hi - lo) // 2 there.",
]

FOLLOWUPS = [
    {"q": "What if you need the first position of a value that repeats?", "a": "When you find it, do not return. Record mid and keep searching the left half (hi = mid - 1)."},
    {"q": "What if the target is missing: where would it be inserted?", "a": "After the loop, lo is the insertion point. That is what bisect_left returns."},
    {"q": "What if you do not know the length of the list?", "a": "Double an upper bound (1, 2, 4, 8, ...) until you pass the target, then binary search inside that range."},
]

FLASHCARDS = [
    {"front": "Binary search: loop condition and why", "back": "lo <= hi, so a range of one element is still checked."},
    {"front": "Binary search: how to move the bounds", "back": "lo = mid + 1 or hi = mid - 1, never mid itself."},
    {"front": "Binary search: when the target is missing, what is lo after the loop?", "back": "The index where it would be inserted."},
    {"front": "Cue: 'sorted' and 'O(log n)'", "back": "Binary search."},
]

RELATED = ["search-a-2d-matrix", "find-minimum-in-rotated-sorted-array", "koko-eating-bananas"]

VIDEO = "s4DPM8ct1pI"

WALK = {
    "call": "search([-1, 0, 3, 5, 9, 12], 9)",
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
        "lo, hi = 0, len(nums) - 1": "The target, if present, is somewhere between lo and hi.",
        "while lo <= hi": "Keep going while at least one candidate is left.",
        "mid = (lo + hi) // 2": "Look at the middle of what is left.",
        "return mid": "Found it.",
        "lo = mid + 1": "The middle is too small, so drop it and everything left of it.",
        "hi = mid - 1": "The middle is too big, so drop it and everything right of it.",
        "return -1": "The range emptied without finding the target."
    }
}

LEETCODE = {
    "method": "search", "params": ["nums: List[int]", "target: int"], "returns": "int", "ours": "search",
    "examples": [["[-1,0,3,5,9,12]", "9"], ["[-1,0,3,5,9,12]", "2"]],
}
