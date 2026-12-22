SUMMARY = "Given a list of bar heights, pick two bars to hold water between them. Return the largest amount of water, which is the gap between the bars times the shorter bar's height."

CUES = [
    "choose two lines, maximise area",
    "area depends on the shorter side and the distance",
    "an O(n^2) answer is too slow",
]

IDEA = "Start with the widest container, the two ends. The shorter bar limits the height, so moving the taller one inward can only make things worse. Move the shorter pointer inward and hope for a taller bar."

APPROACHES = [
    {"name": "Try every pair", "idea": "Two loops compute the area for each pair and keep the maximum.", "time": "O(n^2)", "space": "O(1)"},
    {"name": "Two pointers from the ends", "idea": "Compute the area, then move the pointer at the shorter bar. Width shrinks every step, so the only hope for a bigger area is a taller shorter-side.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def max_area(height: list[int]) -> int:
    # Return the most water any two bars can hold.
    pass
'''

SOLUTION = '''def max_area(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    best = 0
    while left < right:
        h = min(height[left], height[right])
        best = max(best, h * (right - left))
        if height[left] < height[right]:
            left += 1       # the shorter bar can't do better with a smaller width
        else:
            right -= 1
    return best
'''

TESTS = '''
CASES = [
    ("Mixed heights", lambda: expect(max_area([3, 9, 4, 1, 7, 2, 8]), 40, "max_area([3, 9, 4, 1, 7, 2, 8])")),
    ("Two equal bars", lambda: expect(max_area([1, 1]), 1, "max_area([1, 1])")),
    ("Tall ends", lambda: expect(max_area([4, 0, 0, 0, 4]), 16, "max_area([4, 0, 0, 0, 4])")),
    ("Increasing", lambda: expect(max_area([1, 2, 3, 4, 5, 6]), 9, "max_area([1, 2, 3, 4, 5, 6])")),
    ("All zero", lambda: expect(max_area([0, 0, 0]), 0, "max_area([0, 0, 0])")),
    ("Big bars close together", lambda: expect(max_area([1, 1, 1, 50, 50, 1, 1, 1]), 50, "max_area([1, 1, 1, 50, 50, 1, 1, 1])")),
    ("Large input", lambda: expect(max_area(list(range(1, 50_001))), 625_000_000, "max_area(1..50000)")),
]
'''

TRAPS = [
    "Using the taller bar as the height. Water spills over the shorter one.",
    "Moving the taller pointer. The area can't improve because the shorter bar still limits it and the width shrank.",
    "Confusing this with Trapping Rain Water. Here the bars between the two walls are ignored.",
]

FOLLOWUPS = [
    {"q": "Why is it safe to discard the shorter bar?", "a": "Any container using it with a closer partner has less width and the same or lower height, so it can't beat what you already measured."},
    {"q": "How is this different from Trapping Rain Water?", "a": "Here you pick just two walls and ignore the bars between. There, every bar between walls shapes how much water sits above it."},
    {"q": "What if the bars have thickness?", "a": "Subtract thickness from the width term. The two-pointer argument still holds because width still only shrinks."},
]

FLASHCARDS = [
    {"front": "Container With Most Water: area formula?", "back": "min(left height, right height) times the distance between them."},
    {"front": "Container With Most Water: which pointer moves?", "back": "The one at the shorter bar."},
    {"front": "Container With Most Water: time and space?", "back": "O(n) time, O(1) space."},
]

RELATED = ["trapping-rain-water", "two-sum-ii", "3sum"]

WALK = {'call': 'max_area([1, 8, 6, 2, 5, 4, 8])',
 'watch': ['height', 'left', 'right', 'h', 'best'],
 'pointers': {'left': 'height', 'right': 'height'},
 'notes': {'left, right = 0, len(height) - 1': 'Start with the widest container.',
           'h = min(height[left], height[right])': 'Water level is set by the shorter wall.',
           'best = max(best, h * (right - left))': 'Area is level times width.',
           'if height[left] < height[right]': 'The shorter wall is the limit, so it is the one to move.',
           'left += 1': "A smaller width with the same short wall can't win, so drop it.",
           'right -= 1': 'Otherwise drop the right wall.'}}

VIDEO = 'UuiTKBwPgAo'

LEETCODE = {
    "method": "maxArea",
    "params": [
        "height: List[int]"
    ],
    "returns": "int",
    "ours": "max_area",
    "examples": [
        [
            "[1,8,6,2,5,4,8,3,7]"
        ],
        [
            "[1,1]"
        ]
    ]
}
