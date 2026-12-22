SUMMARY = "Given a list of meeting time ranges, say whether one person can attend all of them. A meeting that ends exactly when another starts does not clash."

CUES = [
    "can a person attend every meeting",
    "any two ranges overlapping",
    "list of [start, end] pairs",
]

IDEA = "Sort the meetings by start time. After that, any clash must be between neighbours: if a meeting starts before the previous one ends, they overlap. One pass over the sorted list is enough."

APPROACHES = [
    {"name": "Compare every pair", "idea": "Check each meeting against every other for overlap.", "time": "O(n^2)", "space": "O(1)"},
    {"name": "Sort, then compare neighbours", "idea": "Sort by start time. Return False if any meeting starts before the one before it ends.", "time": "O(n log n)", "space": "O(1) beyond the sort"},
]

STARTER = '''def can_attend_meetings(intervals: list[list[int]]) -> bool:
    # Each interval is [start, end]. Return True if none of them overlap.
    pass
'''

SOLUTION = '''def can_attend_meetings(intervals: list[list[int]]) -> bool:
    ordered = sorted(intervals)
    for prev, cur in zip(ordered, ordered[1:]):
        if cur[0] < prev[1]:  # starts before the last one ended
            return False
    return True
'''

TESTS = '''
CASES = [
    ("Overlap in the middle", lambda: expect(can_attend_meetings([[0, 30], [5, 10], [15, 20]]), False, "overlapping meetings")),
    ("No overlap", lambda: expect(can_attend_meetings([[7, 10], [2, 4]]), True, "two separate meetings")),
    ("No meetings", lambda: expect(can_attend_meetings([]), True, "can_attend_meetings([])")),
    ("One meeting", lambda: expect(can_attend_meetings([[1, 5]]), True, "one meeting")),
    ("Touching ends are fine", lambda: expect(can_attend_meetings([[1, 5], [5, 8]]), True, "[1, 5] then [5, 8]")),
    ("Unsorted input with a clash", lambda: expect(can_attend_meetings([[10, 12], [1, 3], [2, 4]]), False, "clash after sorting")),
    ("One meeting inside another", lambda: expect(can_attend_meetings([[1, 10], [3, 4]]), False, "nested")),
    ("Large list, back to back", lambda: expect(can_attend_meetings([[i, i + 1] for i in range(100_000)]), True, "100,000 back-to-back meetings")),
    ("Large list, one clash at the end", lambda: expect(can_attend_meetings([[i, i + 1] for i in range(100_000)] + [[99_999, 100_002]]), False, "clash at the end")),
]
'''

TRAPS = [
    "Skipping the sort. Meetings aren't given in order, so comparing neighbours of the raw list misses clashes.",
    "Using <= and calling a meeting that starts exactly when the last ends a clash. Touching ends are allowed.",
    "Sorting by end time instead of start time. The neighbour check only works when the list is ordered by start.",
]

FOLLOWUPS = [
    {"q": "What if you need the number of rooms instead?", "a": "That is Meeting Rooms II: sort the starts and ends separately and sweep, or keep a min-heap of end times."},
    {"q": "Why is checking only neighbours enough after sorting?", "a": "If a meeting overlapped something further along, it would also overlap the meeting right after it in start order."},
    {"q": "Can you beat O(n log n)?", "a": "Not in general, since the sort dominates. With small bounded times, a counting array gives O(n + range)."},
]

FLASHCARDS = [
    {"front": "Meeting Rooms: what do you sort by?", "back": "Start time."},
    {"front": "Meeting Rooms: when do two sorted neighbours overlap?", "back": "When the later one starts before the earlier one ends."},
    {"front": "Meeting Rooms: does [1, 5] clash with [5, 8]?", "back": "No. Touching ends are allowed."},
]

RELATED = ["meeting-rooms-ii", "merge-intervals", "non-overlapping-intervals"]

VIDEO = "PaJxqZVPhbg"

WALK = {
    "call": "can_attend_meetings([[7, 10], [0, 5], [5, 8]])",
    "watch": ["ordered", "prev", "cur"],
    "notes": {
        "ordered = sorted(intervals)": "Sort by start time, so only neighbours can clash.",
        "for prev, cur in zip(ordered, ordered[1:])": "Look at each pair of back to back meetings.",
        "if cur[0] < prev[1]": "The next meeting starts before the last one ends.",
        "return False": "An overlap means one person can't attend both.",
        "return True": "No neighbours overlapped, so none do."
    },
}


LEETCODE = {
    "method": "canAttendMeetings", "params": ["intervals: List[List[int]]"], "returns": "bool", "ours": "can_attend_meetings",
    "examples": [["[[0,30],[5,10],[15,20]]"], ["[[7,10],[2,4]]"]],
}
