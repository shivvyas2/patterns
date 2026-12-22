SUMMARY = "Given a list of ranges, return the fewest ranges you must remove so that no two of the remaining ones overlap. Ranges that only touch at an end are fine."

CUES = [
    "minimum number to remove",
    "no two may overlap",
    "keep as many ranges as possible",
]

IDEA = "Removing the fewest is the same as keeping the most. Sort by end time and keep a range whenever it starts at or after the end of the last kept one. Finishing early leaves the most room for the rest, so picking the earliest end is always safe."

APPROACHES = [
    {"name": "Try every subset to remove", "idea": "Check each combination of ranges to drop and find the smallest one that leaves no overlaps.", "time": "O(2^n * n)", "space": "O(n)"},
    {"name": "Greedy by earliest end", "idea": "Sort by end. Walk the list, keeping a range if it starts at or after the last kept end; otherwise count one removal.", "time": "O(n log n)", "space": "O(1) beyond the sort"},
]

STARTER = '''def erase_overlap_intervals(intervals: list[list[int]]) -> int:
    # Return the minimum number of intervals to remove so the rest don't overlap.
    pass
'''

SOLUTION = '''def erase_overlap_intervals(intervals: list[list[int]]) -> int:
    removed = 0
    last_end = float("-inf")
    for start, end in sorted(intervals, key=lambda iv: iv[1]):
        if start >= last_end:
            last_end = end  # keep it
        else:
            removed += 1  # overlaps the one we kept, which ends no later
    return removed
'''

TESTS = '''
CASES = [
    ("Remove one", lambda: expect(erase_overlap_intervals([[1, 2], [2, 3], [3, 4], [1, 3]]), 1, "drop [1, 3]")),
    ("All the same", lambda: expect(erase_overlap_intervals([[1, 2], [1, 2], [1, 2]]), 2, "three copies")),
    ("Already fine", lambda: expect(erase_overlap_intervals([[1, 2], [2, 3]]), 0, "touching only")),
    ("Empty list", lambda: expect(erase_overlap_intervals([]), 0, "erase_overlap_intervals([])")),
    ("One long range over many short", lambda: expect(erase_overlap_intervals([[0, 100], [1, 2], [3, 4], [5, 6]]), 1, "drop the long one")),
    ("Sorting by start would fail here", lambda: expect(erase_overlap_intervals([[1, 100], [11, 22], [1, 11], [2, 12]]), 2, "keep [1, 11] and [11, 22]")),
    ("Negative values", lambda: expect(erase_overlap_intervals([[-5, -2], [-3, 0], [-1, 1]]), 1, "negative ranges")),
    ("Large list of overlaps", lambda: expect(erase_overlap_intervals([[i, i + 2] for i in range(100_000)]), 50_000, "every other range kept")),
]
'''

TRAPS = [
    "Sorting by start time. A long early range then blocks many short ones. Sort by end time.",
    "Using > to test for overlap, so ranges that touch (like [1, 2] and [2, 3]) get counted as overlapping.",
    "Counting overlapping pairs instead of ranges to remove. One range can overlap several others and still be one removal.",
]

FOLLOWUPS = [
    {"q": "Why is earliest end the right greedy choice?", "a": "Of all ranges that could come next, the one ending first leaves the most room afterwards. Any other choice can be swapped for it without losing a range."},
    {"q": "How is this related to activity selection?", "a": "It is the same problem: keep the maximum number of non-overlapping ranges. The answer here is n minus that maximum."},
    {"q": "What if each range had a weight and you wanted the best total?", "a": "Greedy no longer works. Use dynamic programming over ranges sorted by end, with binary search for the last compatible range (weighted interval scheduling)."},
]

FLASHCARDS = [
    {"front": "Non-overlapping Intervals: what do you sort by?", "back": "End time."},
    {"front": "Non-overlapping Intervals: when do you keep a range?", "back": "When its start is at or after the end of the last kept range."},
    {"front": "Non-overlapping Intervals: what is the answer in terms of what you keep?", "back": "n minus the maximum number of non-overlapping ranges."},
    {"front": "Cue: 'fewest to remove so none overlap'", "back": "Greedy: sort by end and keep the earliest finishers."},
]

RELATED = ["merge-intervals", "meeting-rooms", "meeting-rooms-ii"]

VIDEO = "nONCGxWoUfM"

WALK = {
    "call": "erase_overlap_intervals([[1, 2], [2, 3], [3, 4], [1, 3]])",
    "watch": ["start", "end", "last_end", "removed"],
    "notes": {
        "last_end = float(\"-inf\")": "End of the last interval we kept. Nothing kept yet.",
        "key=lambda iv: iv[1]": "Sort by end time: finishing early leaves the most room for the rest.",
        "if start >= last_end": "It starts after the kept one ends, so no overlap.",
        "last_end = end": "Keep it, and remember where it ends.",
        "removed += 1": "Overlap: drop this one. It ends no earlier than the one we kept.",
        "return removed": "Greedy keeps the most intervals, so this removes the fewest."
    },
}


LEETCODE = {
    "method": "eraseOverlapIntervals", "params": ["intervals: List[List[int]]"], "returns": "int", "ours": "erase_overlap_intervals",
    "examples": [["[[1,2],[2,3],[3,4],[1,3]]"], ["[[1,2],[1,2],[1,2]]"], ["[[1,2],[2,3]]"]],
}
