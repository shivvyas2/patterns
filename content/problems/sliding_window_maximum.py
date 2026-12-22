SUMMARY = "Given a list of numbers and a window size k, slide the window one step at a time from left to right and return the largest number inside the window at each step."

CUES = [
    "maximum of every window of size k",
    "windows overlap and move one step",
    "recomputing max per window is too slow",
]

IDEA = "Keep a deque of indices whose values are in decreasing order. The front is always the max of the current window. When a new number arrives, pop smaller numbers from the back, since they can never be the max again. Pop the front if it has left the window."

APPROACHES = [
    {"name": "Take max of each window", "idea": "For each start, call max over k elements.", "time": "O(n * k)", "space": "O(1) beyond the output"},
    {"name": "Monotonic deque", "idea": "Store indices with decreasing values. Remove from the back anything smaller than the new value, and from the front anything outside the window.", "time": "O(n)", "space": "O(k)"},
]

STARTER = '''def max_sliding_window(nums: list[int], k: int) -> list[int]:
    # Return the maximum of each window of size k, left to right.
    pass
'''

SOLUTION = '''from collections import deque


def max_sliding_window(nums: list[int], k: int) -> list[int]:
    out = []
    window = deque()   # indices, values decreasing from front to back
    for i, n in enumerate(nums):
        while window and nums[window[-1]] <= n:
            window.pop()                 # smaller values can never be the max again
        window.append(i)
        if window[0] <= i - k:
            window.popleft()             # front index slid out of the window
        if i >= k - 1:
            out.append(nums[window[0]])
    return out
'''

TESTS = '''
CASES = [
    ("Mixed values", lambda: expect(max_sliding_window([4, 2, 12, 3, 8, 1, 6], 3), [12, 12, 12, 8, 8], "max_sliding_window([4, 2, 12, 3, 8, 1, 6], 3)")),
    ("Window size one", lambda: expect(max_sliding_window([5, 1, 4], 1), [5, 1, 4], "max_sliding_window([5, 1, 4], 1)")),
    ("Window covers everything", lambda: expect(max_sliding_window([2, 9, 4], 3), [9], "max_sliding_window([2, 9, 4], 3)")),
    ("Negatives", lambda: expect(max_sliding_window([-3, -1, -2], 2), [-1, -1], "max_sliding_window([-3, -1, -2], 2)")),
    ("Decreasing", lambda: expect(max_sliding_window([9, 7, 5, 3, 1], 2), [9, 7, 5, 3], "max_sliding_window([9, 7, 5, 3, 1], 2)")),
    ("Equal values", lambda: expect(max_sliding_window([4, 4, 4, 4], 2), [4, 4, 4], "max_sliding_window([4, 4, 4, 4], 2)")),
    ("Large input", lambda: expect(max_sliding_window(list(range(100_000)), 1000), [i + 999 for i in range(99_001)], "max_sliding_window(range(100000), 1000)")),
    ("Large decreasing", lambda: expect(max_sliding_window(list(range(100_000, 0, -1)), 5000), list(range(100_000, 4_999, -1)), "max_sliding_window(100000 down to 1, 5000)")),
]
'''

TRAPS = [
    "Calling max on every window. It is O(n * k) and times out for big k.",
    "Storing values in the deque instead of indices, so you can't tell when the front has left the window.",
    "Forgetting to remove the front when it slides out, or not waiting until the first full window to start recording.",
]

FOLLOWUPS = [
    {"q": "Why is the deque approach O(n)?", "a": "Each index is added once and removed at most once, from either the back or the front."},
    {"q": "Could you use a heap?", "a": "Yes: push (-value, index) and pop the top while its index is outside the window. That is O(n log n)."},
    {"q": "How would you get the minimum instead?", "a": "Flip the comparison so the deque stays increasing. Same code, opposite test."},
]

FLASHCARDS = [
    {"front": "Sliding Window Maximum: what does the deque hold?", "back": "Indices of values in decreasing order, so the front is the window max."},
    {"front": "Sliding Window Maximum: when do you pop from the back?", "back": "When the new value is at least as large as the back value."},
    {"front": "Sliding Window Maximum: when do you pop from the front?", "back": "When its index is no longer inside the window."},
]

RELATED = ["minimum-window-substring", "top-k-frequent-elements", "best-time-to-buy-and-sell-stock"]

WALK = {'call': 'max_sliding_window([1, 3, -1, -3, 5], 3)',
 'watch': ['nums', 'window', 'out', 'i'],
 'pointers': {'i': 'nums'},
 'notes': {'window = deque()': 'Holds indices, with the biggest value at the front.',
           'while window and nums[window[-1]] <= n': 'Smaller values behind a bigger newcomer can never be '
                                                     'the max.',
           'window.pop()': 'Drop them from the back.',
           'window.append(i)': 'Add the new index at the back.',
           'if window[0] <= i - k': 'The front index is older than the window.',
           'window.popleft()': 'Remove it from the front.',
           'out.append(nums[window[0]])': 'The front is always the current maximum.'}}

VIDEO = 'DfljaUwZsOk'

LEETCODE = {
    "method": "maxSlidingWindow",
    "params": [
        "nums: List[int]",
        "k: int"
    ],
    "returns": "List[int]",
    "ours": "max_sliding_window",
    "examples": [
        [
            "[1,3,-1,-3,5,3,6,7]",
            "3"
        ],
        [
            "[1]",
            "1"
        ]
    ]
}
