SUMMARY = "Given a list of ranges in any order, merge every group of overlapping ranges and return the resulting non-overlapping ranges."

CUES = [
    "combine overlapping ranges",
    "intervals in no particular order",
    "return the merged list",
]

IDEA = "Sort by start. Then overlapping ranges sit next to each other. Keep a current merged range; if the next one starts at or before its end, stretch the end, otherwise finish the current one and start a new one."

APPROACHES = [
    {"name": "Merge repeatedly until nothing changes", "idea": "Compare every pair, merge any that overlap, and repeat until no merge happens.", "time": "O(n^2) or worse", "space": "O(n)"},
    {"name": "Sort, then sweep", "idea": "Sort by start. Walk the list, extending the last merged range's end when the next range overlaps it, or appending a new range when it doesn't.", "time": "O(n log n)", "space": "O(n) for the output"},
]

STARTER = '''def merge(intervals: list[list[int]]) -> list[list[int]]:
    # Return the merged, non-overlapping intervals, sorted by start.
    pass
'''

SOLUTION = '''def merge(intervals: list[list[int]]) -> list[list[int]]:
    merged = []
    for start, end in sorted(intervals):
        if merged and start <= merged[-1][1]:  # overlaps the last one
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
'''

TESTS = '''
CASES = [
    ("Some overlap, one apart", lambda: expect(merge([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]], "mixed")),
    ("Touching ranges merge", lambda: expect(merge([[1, 4], [4, 5]]), [[1, 5]], "[1, 4] and [4, 5]")),
    ("Empty list", lambda: expect(merge([]), [], "merge([])")),
    ("One interval", lambda: expect(merge([[2, 3]]), [[2, 3]], "merge([[2, 3]])")),
    ("Unsorted input", lambda: expect(merge([[8, 10], [1, 3], [2, 6]]), [[1, 6], [8, 10]], "unsorted")),
    ("One range holds the others", lambda: expect(merge([[1, 10], [2, 3], [4, 5]]), [[1, 10]], "nested")),
    ("Does not shrink the end", lambda: expect(merge([[1, 10], [2, 3]]), [[1, 10]], "later range ends earlier")),
    ("Identical ranges", lambda: expect(merge([[1, 2], [1, 2], [1, 2]]), [[1, 2]], "duplicates")),
    ("Large input chains into one", lambda: expect(merge([[i, i + 2] for i in range(100_000)]), [[0, 100_001]], "100,000 overlapping ranges")),
]
'''

TRAPS = [
    "Setting the merged end to the new range's end instead of the larger of the two. A range inside the last one would shrink it.",
    "Not sorting first. Overlapping ranges aren't guaranteed to be neighbours otherwise.",
    "Using < so that ranges which touch (like [1, 4] and [4, 5]) are left separate, when the usual rule is to merge them.",
]

FOLLOWUPS = [
    {"q": "What if the intervals are already sorted?", "a": "Skip the sort and the whole thing is O(n)."},
    {"q": "What if you only want the total length covered?", "a": "Merge, then sum end - start over the merged ranges."},
    {"q": "How would you handle a stream of intervals arriving over time?", "a": "Keep them in a sorted structure such as a balanced tree, and merge with neighbours on insert."},
]

FLASHCARDS = [
    {"front": "Merge Intervals: what do you sort by?", "back": "Start."},
    {"front": "Merge Intervals: when does the next range overlap the last merged one?", "back": "When its start is at most the merged range's end."},
    {"front": "Merge Intervals: how do you update the end on overlap?", "back": "Take the larger of the two ends."},
    {"front": "Cue: 'overlapping ranges' in any order", "back": "Sort by start, then sweep once."},
]

RELATED = ["insert-interval", "meeting-rooms", "non-overlapping-intervals"]

VIDEO = "44H3cEC2fFM"

WALK = {
    "call": "merge([[8, 10], [1, 3], [2, 6], [15, 18]])",
    "watch": ["start", "end", "merged"],
    "notes": {
        "for start, end in sorted(intervals)": "Sorted by start, an overlap can only be with the last merged interval.",
        "if merged and start <= merged[-1][1]": "It starts before the last one ends, so they overlap.",
        "merged[-1][1] = max(merged[-1][1], end)": "Stretch the last interval. max handles one fully inside another.",
        "merged.append([start, end])": "No overlap: start a new interval."
    },
}


LEETCODE = {
    "method": "merge", "params": ["intervals: List[List[int]]"], "returns": "List[List[int]]", "ours": "merge",
    "examples": [["[[1,3],[2,6],[8,10],[15,18]]"], ["[[1,4],[4,5]]"], ["[[4,7],[1,4]]"]],
}
