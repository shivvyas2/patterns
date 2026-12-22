SUMMARY = "There are piles of bananas and h hours. Each hour you pick one pile and eat up to k bananas from it. Find the smallest k that finishes everything within h hours."

CUES = [
    "find the minimum speed or rate that works",
    "a yes or no check gets easier as the number grows",
    "answer lies in a numeric range",
]

IDEA = "If eating k per hour is fast enough, any bigger k is too. So 'can I finish at speed k' flips from no to yes exactly once. Binary search over k, and test each guess by adding up ceil(pile / k) hours."

APPROACHES = [
    {"name": "Try every speed", "idea": "Test k = 1, 2, 3, ... until the hours fit.", "time": "O(n * max(piles))", "space": "O(1)"},
    {"name": "Binary search on the answer", "idea": "Search k between 1 and max(piles). A guess works if the total hours is at most h; if it works try smaller, otherwise larger.", "time": "O(n log max(piles))", "space": "O(1)"},
]

STARTER = '''def min_eating_speed(piles: list[int], h: int) -> int:
    # Return the smallest whole number of bananas per hour that finishes in h hours.
    pass
'''

SOLUTION = '''def min_eating_speed(piles: list[int], h: int) -> int:
    def hours_needed(k: int) -> int:
        return sum((p + k - 1) // k for p in piles)  # ceiling division

    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if hours_needed(mid) <= h:
            hi = mid  # mid works, so the answer is mid or smaller
        else:
            lo = mid + 1
    return lo
'''

TESTS = '''
CASES = [
    ("Small example", lambda: expect(min_eating_speed([3, 6, 7, 11], 8), 4, "piles [3, 6, 7, 11], 8 hours")),
    ("Tight on hours", lambda: expect(min_eating_speed([30, 11, 23, 4, 20], 5), 30, "5 piles, 5 hours")),
    ("Extra hours", lambda: expect(min_eating_speed([30, 11, 23, 4, 20], 6), 23, "5 piles, 6 hours")),
    ("One pile", lambda: expect(min_eating_speed([10], 5), 2, "one pile of 10, 5 hours")),
    ("One pile, one hour", lambda: expect(min_eating_speed([10], 1), 10, "one pile of 10, 1 hour")),
    ("Speed of one is enough", lambda: expect(min_eating_speed([1, 1, 1], 3), 1, "three piles of 1")),
    ("Plenty of time", lambda: expect(min_eating_speed([5, 5, 5], 1000), 1, "huge h")),
    ("Large piles", lambda: expect(min_eating_speed([10 ** 9] * 5000, 5000 * 2), 500_000_000, "5,000 piles of a billion")),
]
'''

TRAPS = [
    "Using floor division for the hours of a pile. A pile of 7 at speed 4 takes 2 hours, not 1. Use ceiling: (p + k - 1) // k.",
    "Setting the upper bound too low. The answer can be as large as max(piles), when h equals the number of piles.",
    "Using lo <= hi with hi = mid, which loops forever. With hi = mid, loop while lo < hi.",
]

FOLLOWUPS = [
    {"q": "Why is binary search valid here?", "a": "The check 'finishes in h hours' is monotonic: if speed k works, every larger speed works too."},
    {"q": "What is the lowest sensible lower bound?", "a": "ceil(sum(piles) / h), since you cannot beat the total divided by the hours. It saves a few steps but 1 is fine."},
    {"q": "Name another problem with the same shape.", "a": "Capacity to Ship Packages Within D Days, or Split Array Largest Sum: binary search an answer, check it greedily."},
]

FLASHCARDS = [
    {"front": "Koko: what do you binary search over?", "back": "The eating speed k, from 1 to max(piles), not the piles."},
    {"front": "Koko: how many hours does a pile of p take at speed k?", "back": "ceil(p / k), written (p + k - 1) // k."},
    {"front": "Cue: 'minimum rate such that it finishes in time'", "back": "Binary search on the answer with a monotonic yes/no check."},
    {"front": "Koko: when the speed works, what do you do?", "back": "hi = mid, keeping it as a candidate, and look lower."},
]

RELATED = ["binary-search", "search-a-2d-matrix", "median-of-two-sorted-arrays"]

VIDEO = "U2SozAs9RzA"

WALK = {
    "call": "min_eating_speed([3, 6, 7, 11], 8)",
    "watch": [
        "lo",
        "hi",
        "mid",
        "hours = hours_needed(mid)"
    ],
    "notes": {
        "return sum((p + k - 1) // k for p in piles)": "Each pile takes ceil(pile / k) hours.",
        "lo, hi = 1, max(piles)": "The speed is at least 1 and never needs to exceed the biggest pile.",
        "while lo < hi": "Stop when one candidate speed is left.",
        "mid = (lo + hi) // 2": "Try the middle speed.",
        "if hours_needed(mid) <= h": "Fast enough to finish in time.",
        "hi = mid": "mid works, so look for something slower, keeping mid as a candidate.",
        "lo = mid + 1": "Too slow, so the answer must be faster than mid.",
        "return lo": "The smallest speed that still works."
    }
}

LEETCODE = {
    "method": "minEatingSpeed", "params": ["piles: List[int]", "h: int"], "returns": "int", "ours": "min_eating_speed",
    "examples": [["[3,6,7,11]", "8"], ["[30,11,23,4,20]", "5"], ["[30,11,23,4,20]", "6"]],
}
