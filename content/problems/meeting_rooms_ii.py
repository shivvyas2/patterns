SUMMARY = "Given a list of meeting time ranges, return the smallest number of rooms needed so that no two overlapping meetings share a room. A meeting may start the moment another ends."

CUES = [
    "minimum number of rooms",
    "how many overlap at the same time",
    "list of [start, end] pairs",
]

IDEA = "The rooms you need equal the most meetings running at one moment. Sort by start, and keep a min-heap of end times for rooms in use. Before adding a meeting, free any room whose meeting has already ended; the heap's size afterwards is the rooms in use."

APPROACHES = [
    {"name": "Check each meeting against every room", "idea": "For each meeting in start order, scan the rooms for one that is free; otherwise open a new room.", "time": "O(n * rooms)", "space": "O(rooms)"},
    {"name": "Sort plus a min-heap of end times", "idea": "Sort by start. Pop the earliest end if it is at or before the new start, then push the new end. Track the biggest heap size.", "time": "O(n log n)", "space": "O(n)"},
    {"name": "Two sorted lists, sweep", "idea": "Sort starts and ends separately. Walk the starts; when a start comes before the next end, a room is added, otherwise one is reused.", "time": "O(n log n)", "space": "O(n)"},
]

STARTER = '''def min_meeting_rooms(intervals: list[list[int]]) -> int:
    # Each interval is [start, end]. Return the fewest rooms that fit them all.
    pass
'''

SOLUTION = '''import heapq


def min_meeting_rooms(intervals: list[list[int]]) -> int:
    ends = []  # min-heap: when each busy room becomes free
    rooms = 0
    for start, end in sorted(intervals):
        if ends and ends[0] <= start:
            heapq.heapreplace(ends, end)  # reuse the room that frees up first
        else:
            heapq.heappush(ends, end)  # need another room
        rooms = max(rooms, len(ends))
    return rooms
'''

TESTS = '''
CASES = [
    ("Two rooms", lambda: expect(min_meeting_rooms([[0, 30], [5, 10], [15, 20]]), 2, "one long meeting plus two short")),
    ("One room is enough", lambda: expect(min_meeting_rooms([[7, 10], [2, 4]]), 1, "separate meetings")),
    ("No meetings", lambda: expect(min_meeting_rooms([]), 0, "min_meeting_rooms([])")),
    ("Touching meetings share a room", lambda: expect(min_meeting_rooms([[1, 5], [5, 8], [8, 10]]), 1, "back to back")),
    ("All at the same time", lambda: expect(min_meeting_rooms([[1, 4], [1, 4], [1, 4]]), 3, "three at once")),
    ("Unsorted input", lambda: expect(min_meeting_rooms([[10, 20], [1, 12], [11, 15]]), 3, "three overlap around 11 to 12")),
    ("Nested meetings", lambda: expect(min_meeting_rooms([[1, 10], [2, 9], [3, 8]]), 3, "nested")),
    ("Large list, 100 at a time", lambda: expect(min_meeting_rooms([[i // 100, i // 100 + 1] for i in range(100_000)]), 100, "1,000 slots of 100 meetings")),
]
'''

TRAPS = [
    "Reusing a room when the earliest end is after the new start. Free it only when end <= start, since meetings may touch.",
    "Sorting by end time. Process meetings in order of start so the heap holds the rooms that are busy right now.",
    "Returning the final heap size instead of the largest size seen. Rooms free up over time, so track the maximum.",
]

FOLLOWUPS = [
    {"q": "Can you do it without a heap?", "a": "Yes. Sort starts and ends separately, then sweep with two pointers, counting a new room whenever a start comes before the next end."},
    {"q": "How would you also say which room each meeting gets?", "a": "Keep (end, room id) in the heap, and give a new meeting the room id of the entry you pop, or a fresh id if none is free."},
    {"q": "What does this reduce to if you only need to know whether any overlap exists?", "a": "That is Meeting Rooms: sort and compare neighbours, O(n log n) with no heap."},
]

FLASHCARDS = [
    {"front": "Meeting Rooms II: what does the heap hold?", "back": "The end times of meetings currently using a room, smallest on top."},
    {"front": "Meeting Rooms II: when can a new meeting reuse a room?", "back": "When the earliest end time is at or before the new start."},
    {"front": "Meeting Rooms II: what is the answer?", "back": "The largest number of meetings running at once, which is the biggest heap size."},
    {"front": "Cue: 'minimum rooms or machines needed'", "back": "Sort by start and keep a min-heap of end times (or sweep sorted starts and ends)."},
]

RELATED = ["meeting-rooms", "merge-intervals", "non-overlapping-intervals"]

VIDEO = "FdzJmTCVyJU"

WALK = {
    "call": "min_meeting_rooms([[0, 30], [5, 10], [15, 20]])",
    "watch": ["start", "end", "ends", "rooms"],
    "notes": {
        "ends = []": "A min-heap of end times: the root is the room that frees up first.",
        "for start, end in sorted(intervals)": "Handle meetings in order of start time.",
        "if ends and ends[0] <= start": "The earliest room is free by the time this meeting starts.",
        "heapq.heapreplace(ends, end)": "Reuse that room: swap its old end time for the new one.",
        "heapq.heappush(ends, end)": "Every room is busy, so open another.",
        "rooms = max(rooms, len(ends))": "The heap size is how many rooms are in use. Keep the peak."
    },
}


LEETCODE = {
    "method": "minMeetingRooms", "params": ["intervals: List[List[int]]"], "returns": "int", "ours": "min_meeting_rooms",
    "examples": [["[[0,30],[5,10],[15,20]]"], ["[[7,10],[2,4]]"]],
}
