SUMMARY = "Given the heights of bars side by side, return how many units of water stay trapped on top of them after rain."

CUES = [
    "water held between taller bars",
    "each position depends on the tallest bar on its left and on its right",
    "a single pass with O(1) space is the goal",
]

IDEA = "Water above a bar equals min(tallest on left, tallest on right) minus its own height, never below zero. With two pointers you track the left max and right max, and always settle the side with the smaller max, because that side's limit is already known."

APPROACHES = [
    {"name": "Prefix and suffix maximums", "idea": "Build an array of the tallest bar to the left of each index and one for the right. Sum min(left, right) - height.", "time": "O(n)", "space": "O(n)"},
    {"name": "Two pointers", "idea": "Move inward from both ends. Whichever side has the lower max is limited by itself, so its water is known right now.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def trap(height: list[int]) -> int:
    # Return the total units of water trapped.
    pass
'''

SOLUTION = '''def trap(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    left_max = right_max = 0
    water = 0
    while left < right:
        if height[left] < height[right]:
            left_max = max(left_max, height[left])
            water += left_max - height[left]   # right side is at least as tall
            left += 1
        else:
            right_max = max(right_max, height[right])
            water += right_max - height[right]
            right -= 1
    return water
'''

TESTS = '''
CASES = [
    ("Several pools", lambda: expect(trap([0, 2, 0, 1, 0, 3, 0, 1]), 6, "trap([0, 2, 0, 1, 0, 3, 0, 1])")),
    ("One deep pool", lambda: expect(trap([5, 1, 2, 1, 5]), 11, "trap([5, 1, 2, 1, 5])")),
    ("Empty", lambda: expect(trap([]), 0, "trap([])")),
    ("Too few bars", lambda: expect(trap([4, 7]), 0, "trap([4, 7])")),
    ("Rising only", lambda: expect(trap([1, 2, 3, 4]), 0, "trap([1, 2, 3, 4])")),
    ("Falling only", lambda: expect(trap([4, 3, 2, 1]), 0, "trap([4, 3, 2, 1])")),
    ("Single dip", lambda: expect(trap([3, 0, 3]), 3, "trap([3, 0, 3])")),
    ("Large flat pool", lambda: expect(trap([1000] + [0] * 100_000 + [1000]), 100_000_000, "trap([1000] + [0] * 100000 + [1000])")),
    ("Large valley with sloped sides", lambda: expect(trap(list(range(2000, 0, -1)) + list(range(1, 2001))), 3_998_000, "trap(2000 down to 1 then 1 up to 2000)")),
]
'''

TRAPS = [
    "Adding negative water when a bar is taller than its limit. Water above a bar is never below zero.",
    "Using only the tallest bar overall instead of the tallest on each side of the position.",
    "Moving the wrong pointer. Always move the side whose current bar is lower, because its max is the true limit.",
]

FOLLOWUPS = [
    {"q": "Can you solve it with a stack?", "a": "Yes. Keep a stack of decreasing bars. When a taller bar arrives, pop and add the water bounded by the new bar and the one beneath. O(n) time and space."},
    {"q": "Why does the two-pointer version work?", "a": "If the left bar is shorter than the right, the water at left is set by left_max, since something at least as tall exists on the right. So you can finish that position."},
    {"q": "How would you do this in two dimensions?", "a": "Use a min-heap on the boundary and flood inward, always expanding from the lowest wall. That is Trapping Rain Water II."},
]

FLASHCARDS = [
    {"front": "Trapping Rain Water: water above bar i?", "back": "min(max left of i, max right of i) minus height[i], at least 0."},
    {"front": "Trapping Rain Water: which side do you advance?", "back": "The one whose current bar is lower."},
    {"front": "Trapping Rain Water: space of the best solution?", "back": "O(1) with two pointers."},
]

RELATED = ["container-with-most-water", "product-of-array-except-self", "two-sum-ii"]

WALK = {'call': 'trap([3, 0, 2, 0, 4])',
 'watch': ['height', 'left', 'right', 'left_max', 'right_max', 'water'],
 'pointers': {'left': 'height', 'right': 'height'},
 'notes': {'left, right = 0, len(height) - 1': 'Two pointers moving inward.',
           'left_max = right_max = 0': 'Tallest wall seen from each side.',
           'if height[left] < height[right]': 'The shorter side is the safe one: its water level is known.',
           'left_max = max(left_max, height[left])': 'Update the tallest wall on the left.',
           'water += left_max - height[left]': 'Water above this bar is the wall minus the bar.',
           'right_max = max(right_max, height[right])': 'Same on the right side.',
           'water += right_max - height[right]': 'Add the water above this bar.'}}

VIDEO = 'ZI2z5pq0TqA'

LEETCODE = {
    "method": "trap",
    "params": [
        "height: List[int]"
    ],
    "returns": "int",
    "ours": "trap",
    "examples": [
        [
            "[0,1,0,2,1,0,1,3,2,1,2,1]"
        ],
        [
            "[4,2,0,3,2,5]"
        ]
    ]
}
