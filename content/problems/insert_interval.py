SUMMARY = "You have a sorted list of non-overlapping ranges and one new range. Add the new range, merging it with anything it overlaps, and return the list, still sorted."

CUES = [
    "sorted, non-overlapping intervals",
    "insert one more and merge",
    "return the updated list",
]

IDEA = "The list is already sorted, so walk it once in three parts. First copy every interval that ends before the new one starts. Then merge every interval that overlaps the new one into it. Finally copy the rest."

APPROACHES = [
    {"name": "Append, sort, merge", "idea": "Add the new interval to the list, sort, then run the usual merge.", "time": "O(n log n)", "space": "O(n)"},
    {"name": "One pass in three phases", "idea": "Copy intervals ending before the new one. Widen the new one to cover each overlapping interval. Copy the intervals starting after it ends.", "time": "O(n)", "space": "O(n)"},
]

STARTER = '''def insert(intervals: list[list[int]], new_interval: list[int]) -> list[list[int]]:
    # intervals is sorted and has no overlaps. Return it with new_interval added and merged.
    pass
'''

SOLUTION = '''def insert(intervals: list[list[int]], new_interval: list[int]) -> list[list[int]]:
    result = []
    start, end = new_interval
    i, n = 0, len(intervals)
    while i < n and intervals[i][1] < start:  # entirely before the new one
        result.append(intervals[i])
        i += 1
    while i < n and intervals[i][0] <= end:  # overlaps the new one
        start = min(start, intervals[i][0])
        end = max(end, intervals[i][1])
        i += 1
    result.append([start, end])
    result.extend(intervals[i:])  # entirely after
    return result
'''

TESTS = '''
CASES = [
    ("Merges with one interval", lambda: expect(insert([[1, 3], [6, 9]], [2, 5]), [[1, 5], [6, 9]], "insert([[1, 3], [6, 9]], [2, 5])")),
    ("Swallows several intervals", lambda: expect(insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]), [[1, 2], [3, 10], [12, 16]], "swallows three")),
    ("Empty list", lambda: expect(insert([], [5, 7]), [[5, 7]], "insert([], [5, 7])")),
    ("Goes at the start", lambda: expect(insert([[4, 6]], [1, 2]), [[1, 2], [4, 6]], "before everything")),
    ("Goes at the end", lambda: expect(insert([[1, 2]], [4, 6]), [[1, 2], [4, 6]], "after everything")),
    ("Goes in a gap", lambda: expect(insert([[1, 2], [8, 9]], [4, 5]), [[1, 2], [4, 5], [8, 9]], "between")),
    ("Touching ends merge", lambda: expect(insert([[1, 3], [6, 9]], [3, 6]), [[1, 9]], "touches both sides")),
    ("New one inside an existing one", lambda: expect(insert([[1, 10]], [3, 4]), [[1, 10]], "contained")),
    ("Large list", lambda: expect(insert([[i * 2, i * 2 + 1] for i in range(50_000)], [1, 99_998]), [[0, 99_999]], "joins all 50,000 ranges")),
]
'''

TRAPS = [
    "Using < instead of <= when testing for overlap, so intervals that touch at one point aren't merged.",
    "Appending the new interval inside the merge loop, or forgetting to append it at all when nothing overlaps.",
    "Forgetting to widen both sides: take the min of the starts and the max of the ends.",
]

FOLLOWUPS = [
    {"q": "Could you use binary search?", "a": "Yes, to find where the overlapping part begins and ends, but copying the result is O(n) anyway, so the total stays O(n)."},
    {"q": "What if the input isn't sorted?", "a": "Sort first, or use the general merge approach: append the new one and merge. That costs O(n log n)."},
    {"q": "How does this relate to Merge Intervals?", "a": "Same overlap test and same widening. Here the sorted order lets you skip the sort."},
]

FLASHCARDS = [
    {"front": "Insert Interval: the three phases of the walk?", "back": "Copy those ending before, merge those overlapping, copy those starting after."},
    {"front": "Insert Interval: how do two ranges overlap?", "back": "The first's start is at most the second's end, and the second's start is at most the first's end."},
    {"front": "Insert Interval: when merging, what is the new range?", "back": "Smallest start and largest end of everything merged."},
    {"front": "Insert Interval: time complexity?", "back": "O(n), one pass, because the input is sorted."},
]

RELATED = ["merge-intervals", "non-overlapping-intervals", "meeting-rooms"]

VIDEO = "A8NUOmlwOlM"

WALK = {
    "call": "insert([[1, 2], [3, 5], [6, 7], [8, 10]], [4, 8])",
    "watch": ["intervals", "i", "start", "end", "result"],
    "pointers": {"i": "intervals"},
    "notes": {
        "start, end = new_interval": "The new interval grows as we absorb overlaps.",
        "while i < n and intervals[i][1] < start": "These end before the new one starts: keep them as they are.",
        "while i < n and intervals[i][0] <= end": "These touch the new one: merge them in.",
        "start = min(start, intervals[i][0])": "The merged interval starts at the earliest start.",
        "end = max(end, intervals[i][1])": "And ends at the latest end.",
        "result.append([start, end])": "Place the merged interval once, after all overlaps are absorbed.",
        "result.extend(intervals[i:])": "Everything left starts after it, so copy it over."
    },
}


LEETCODE = {
    "method": "insert", "params": ["intervals: List[List[int]]", "newInterval: List[int]"], "returns": "List[List[int]]", "ours": "insert",
    "examples": [["[[1,3],[6,9]]", "[2,5]"], ["[[1,2],[3,5],[6,7],[8,10],[12,16]]", "[4,8]"]],
}
