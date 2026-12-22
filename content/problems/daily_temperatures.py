SUMMARY = "For each day's temperature, return how many days you must wait to see a warmer one, or 0 if no warmer day ever comes."

CUES = [
    "next greater element",
    "how many days until something larger",
    "for each item, look ahead to the first bigger one",
]

IDEA = "Keep a stack of day indices whose answer is still unknown, with temperatures falling from bottom to top. When today is warmer than the day on top, that day has found its answer, so pop it and record the gap. Then push today."

APPROACHES = [
    {"name": "Scan forward from each day", "idea": "For each day, walk ahead until you find a warmer one.", "time": "O(n^2)", "space": "O(1) beyond the output"},
    {"name": "Monotonic stack", "idea": "Hold indices of days still waiting. On a warmer day, pop every colder waiting day and set its wait to the index difference.", "time": "O(n)", "space": "O(n)"},
]

STARTER = '''def daily_temperatures(temperatures: list[int]) -> list[int]:
    # For each day, return the days until a warmer day, or 0 if none.
    pass
'''

SOLUTION = '''def daily_temperatures(temperatures: list[int]) -> list[int]:
    answer = [0] * len(temperatures)
    waiting = []  # indices of days with no warmer day found yet
    for i, t in enumerate(temperatures):
        while waiting and temperatures[waiting[-1]] < t:
            j = waiting.pop()
            answer[j] = i - j
        waiting.append(i)
    return answer
'''

TESTS = '''
CASES = [
    ("Mixed days", lambda: expect(daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0], "mixed week")),
    ("Always rising", lambda: expect(daily_temperatures([30, 40, 50, 60]), [1, 1, 1, 0], "rising")),
    ("Always falling", lambda: expect(daily_temperatures([60, 50, 40, 30]), [0, 0, 0, 0], "falling")),
    ("One day", lambda: expect(daily_temperatures([50]), [0], "one day")),
    ("Equal temperatures are not warmer", lambda: expect(daily_temperatures([70, 70, 70]), [0, 0, 0], "all equal")),
    ("Negative temperatures", lambda: expect(daily_temperatures([-5, -10, -3]), [2, 1, 0], "below zero")),
    ("Falling for a long time, then a spike", lambda: expect(daily_temperatures(list(range(50_000, 0, -1)) + [60_000])[:3] + [daily_temperatures(list(range(50_000, 0, -1)) + [60_000])[-1]], [50_000, 49_999, 49_998, 0], "50,000 falling days then a spike")),
]
'''

TRAPS = [
    "Pushing temperatures instead of indices. You need the index to compute the gap and to know which answer slot to fill.",
    "Using <= when comparing. A day with the same temperature is not warmer, so use strict less-than.",
    "Forgetting that days left on the stack at the end keep the answer 0.",
]

FOLLOWUPS = [
    {"q": "Why is this O(n) when there is a while loop inside a for loop?", "a": "Each index is pushed once and popped at most once, so total pops are at most n."},
    {"q": "What if you need the previous warmer day instead?", "a": "Scan from the other direction, or keep the stack and read its top before pushing each day."},
    {"q": "What if the array is circular?", "a": "Loop over the array twice (indices modulo n) and only record answers during the first pass."},
]

FLASHCARDS = [
    {"front": "Daily Temperatures: what goes on the stack?", "back": "Indices of days still waiting for a warmer day."},
    {"front": "Daily Temperatures: what happens on a warmer day?", "back": "Pop every colder waiting day and set its answer to the index gap."},
    {"front": "Cue: 'next greater element'", "back": "Monotonic stack, O(n)."},
    {"front": "Why is a monotonic stack O(n)?", "back": "Every index is pushed once and popped at most once."},
]

RELATED = ["largest-rectangle-in-histogram", "min-stack", "valid-parentheses"]

VIDEO = "cTBiBSnjO3c"

WALK = {
    "call": "daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73])",
    "watch": [
        "temperatures",
        "i",
        "t",
        "j",
        "waiting",
        "answer"
    ],
    "pointers": {
        "i": "temperatures",
        "j": "answer"
    },
    "notes": {
        "answer = [0] * len(temperatures)": "Zero means no warmer day, and stays zero if none is found.",
        "waiting = []": "Days still waiting for a warmer day; their temperatures only go down as the stack grows.",
        "while waiting and temperatures[waiting[-1]] < t": "Today is warmer than the newest waiting day, so that day is answered.",
        "j = waiting.pop()": "Take the day that just found its warmer day.",
        "answer[j] = i - j": "The wait is the gap in days.",
        "waiting.append(i)": "Today now waits for its own warmer day."
    }
}

LEETCODE = {
    "method": "dailyTemperatures", "params": ["temperatures: List[int]"], "returns": "List[int]", "ours": "daily_temperatures",
    "examples": [["[73,74,75,71,69,72,76,73]"], ["[30,40,50,60]"], ["[30,60,90]"]],
}
