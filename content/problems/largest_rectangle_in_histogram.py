SUMMARY = "Given bar heights of a histogram where each bar is one unit wide, find the area of the largest rectangle that fits inside the bars."

CUES = [
    "largest area under bars",
    "for each bar, how far can it stretch left and right",
    "next smaller element on each side",
]

IDEA = "A rectangle is limited by its shortest bar. For each bar, ask how far it could extend before meeting a shorter bar on each side. A stack of increasing heights finds that: when a shorter bar arrives, the bars it pops have just found their right edge, and the new stack top is their left edge."

APPROACHES = [
    {"name": "Expand from each bar", "idea": "For each bar, walk left and right while bars are at least as tall, then compute height times width.", "time": "O(n^2)", "space": "O(1)"},
    {"name": "Monotonic stack", "idea": "Keep indices with increasing heights. When a bar is shorter than the top, pop it and compute its area using the new top as the left boundary and the current index as the right boundary. A zero-height sentinel at the end flushes the stack.", "time": "O(n)", "space": "O(n)"},
]

STARTER = '''def largest_rectangle_area(heights: list[int]) -> int:
    # Return the area of the largest rectangle formed by contiguous bars.
    pass
'''

SOLUTION = '''def largest_rectangle_area(heights: list[int]) -> int:
    best = 0
    stack = []  # indices of bars with increasing heights
    for i, h in enumerate(heights + [0]):  # trailing 0 pops everything
        while stack and heights[stack[-1]] >= h:
            height = heights[stack.pop()]
            left = stack[-1] if stack else -1  # first shorter bar on the left
            best = max(best, height * (i - left - 1))
        stack.append(i)
    return best
'''

TESTS = '''
def _slow(heights):
    best = 0
    for i in range(len(heights)):
        low = heights[i]
        for j in range(i, len(heights)):
            low = min(low, heights[j])
            best = max(best, low * (j - i + 1))
    return best


def _random_matches():
    import random
    rng = random.Random(7)
    for _ in range(200):
        h = [rng.randint(0, 9) for _ in range(rng.randint(1, 12))]
        expect(largest_rectangle_area(list(h)), _slow(h), f"largest_rectangle_area({h})")


CASES = [
    ("Mixed bars", lambda: expect(largest_rectangle_area([2, 1, 5, 6, 2, 3]), 10, "[2, 1, 5, 6, 2, 3]")),
    ("Single bar", lambda: expect(largest_rectangle_area([7]), 7, "[7]")),
    ("All equal", lambda: expect(largest_rectangle_area([3, 3, 3, 3]), 12, "[3, 3, 3, 3]")),
    ("Increasing", lambda: expect(largest_rectangle_area([1, 2, 3, 4, 5]), 9, "[1, 2, 3, 4, 5]")),
    ("Decreasing", lambda: expect(largest_rectangle_area([5, 4, 3, 2, 1]), 9, "[5, 4, 3, 2, 1]")),
    ("Zero splits the bars", lambda: expect(largest_rectangle_area([4, 0, 4, 4]), 8, "[4, 0, 4, 4]")),
    ("Matches brute force on random inputs", _random_matches),
    ("Large input", lambda: expect(largest_rectangle_area(list(range(1, 50_001))), 625_025_000, "bars 1..50,000")),
]
'''

TRAPS = [
    "Forgetting the bars left on the stack after the loop. Add a height-0 sentinel at the end, or drain the stack separately.",
    "Computing the width wrongly when the stack is empty. If nothing is left, the bar stretches all the way to index 0, so width is i, not i - 1.",
    "Popping with > instead of >=. It still works but leaves equal bars on the stack, which makes the width logic easy to get wrong; pop equals and let the later bar cover the width.",
]

FOLLOWUPS = [
    {"q": "How would you solve Maximal Rectangle (a grid of 0s and 1s) with this?", "a": "Build a histogram of consecutive 1s for each row, then run this function on every row. O(rows * cols)."},
    {"q": "Can you do it with divide and conquer?", "a": "Split at the shortest bar: the best is the whole width times that height, or the best on its left, or on its right. O(n log n) on average, O(n^2) worst case, so the stack is better."},
    {"q": "Why is the stack version O(n)?", "a": "Each bar is pushed once and popped once."},
]

FLASHCARDS = [
    {"front": "Largest Rectangle: what limits a rectangle's height?", "back": "Its shortest bar."},
    {"front": "Largest Rectangle: what do you store on the stack?", "back": "Indices of bars with increasing heights."},
    {"front": "Largest Rectangle: width of a popped bar", "back": "Current index minus new stack top index minus 1 (or the current index if the stack is empty)."},
    {"front": "Why append a 0 height at the end?", "back": "It forces every bar still on the stack to be popped and measured."},
]

RELATED = ["daily-temperatures", "min-stack", "valid-parentheses"]

VIDEO = "zx5Sw9130L0"

WALK = {
    "call": "largest_rectangle_area([2, 1, 5, 6, 2, 3])",
    "watch": [
        "heights",
        "i",
        "h",
        "stack",
        "best"
    ],
    "pointers": {
        "i": "heights"
    },
    "notes": {
        "stack = []": "Indices of bars, kept in increasing height order.",
        "enumerate(heights + [0])": "A final bar of height 0 forces every remaining bar to be popped.",
        "while stack and heights[stack[-1]] >= h": "A shorter bar ends the rectangles of the taller bars before it.",
        "height = heights[stack.pop()]": "This bar's rectangle can no longer grow to the right.",
        "left = stack[-1] if stack else -1": "The bar below it on the stack is the first shorter bar on the left.",
        "best = max(best, height * (i - left - 1))": "Width is the gap between the two shorter bars on either side.",
        "stack.append(i)": "Push this bar; it may stretch further right."
    }
}

LEETCODE = {
    "method": "largestRectangleArea", "params": ["heights: List[int]"], "returns": "int", "ours": "largest_rectangle_area",
    "examples": [["[2,1,5,6,2,3]"], ["[2,4]"]],
}
