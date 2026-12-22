SUMMARY = "Given a grid of numbers, return all of them in spiral order: across the top row, down the right side, back along the bottom, up the left side, then inward."

CUES = [
    "walk a grid in a spiral",
    "go right, down, left, up, repeat",
    "rows and columns may not be square",
]

IDEA = "Keep four boundaries: top, bottom, left and right. Walk the top row and move the top boundary down; walk the right column and move the right boundary in; and so on. After the top and right sides, check that rows and columns remain before walking back, or you will repeat cells."

APPROACHES = [
    {"name": "Walk with a visited grid and turn on a wall", "idea": "Move in the current direction; turn clockwise when the next cell is outside the grid or already visited.", "time": "O(m * n)", "space": "O(m * n)"},
    {"name": "Shrinking boundaries", "idea": "Track top, bottom, left, right. Take each side in turn, shrink that boundary, and stop when they cross.", "time": "O(m * n)", "space": "O(1) beyond the output"},
]

STARTER = '''def spiral_order(matrix: list[list[int]]) -> list[int]:
    # Return every value in clockwise spiral order, starting at the top-left cell.
    pass
'''

SOLUTION = '''def spiral_order(matrix: list[list[int]]) -> list[int]:
    if not matrix or not matrix[0]:
        return []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    out = []
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            out.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):
            out.append(matrix[r][right])
        right -= 1
        if top <= bottom:  # a row is left to walk back along
            for c in range(right, left - 1, -1):
                out.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:  # a column is left to walk up
            for r in range(bottom, top - 1, -1):
                out.append(matrix[r][left])
            left += 1
    return out
'''

TESTS = '''
CASES = [
    ("Three by three", lambda: expect(spiral_order([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [1, 2, 3, 6, 9, 8, 7, 4, 5], "3 by 3")),
    ("Three by four", lambda: expect(spiral_order([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]), [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7], "3 by 4")),
    ("Single row", lambda: expect(spiral_order([[1, 2, 3]]), [1, 2, 3], "one row")),
    ("Single column", lambda: expect(spiral_order([[1], [2], [3]]), [1, 2, 3], "one column")),
    ("One cell", lambda: expect(spiral_order([[5]]), [5], "one cell")),
    ("Empty matrix", lambda: expect(spiral_order([]), [], "spiral_order([])")),
    ("Tall grid", lambda: expect(spiral_order([[1, 2], [3, 4], [5, 6], [7, 8]]), [1, 2, 4, 6, 8, 7, 5, 3], "4 by 2")),
    ("Large grid visits each cell once", lambda: _large()),
]


def _large():
    m = [[r * 200 + c for c in range(200)] for r in range(150)]
    got = spiral_order(m)
    expect(len(got), 30_000, "length of spiral for 150 by 200")
    expect(sorted(got), list(range(30_000)), "every cell exactly once")
    expect(got[:3], [0, 1, 2], "starts along the top")
'''

TRAPS = [
    "Repeating cells in a single row or a single column. After the top and right sides, check that rows and columns remain before walking back.",
    "Updating a boundary too early or too late, so a side is walked with the wrong start or end.",
    "Assuming the grid is square. Test with a tall one, a wide one, and a single row.",
]

FOLLOWUPS = [
    {"q": "How would you fill an n by n grid in spiral order (Spiral Matrix II)?", "a": "Use the same four boundaries and write a counter instead of reading values."},
    {"q": "How would you walk it counterclockwise?", "a": "Go down the left side first, then right along the bottom, up the right, and left along the top, with the same boundary updates."},
    {"q": "Can you avoid the boundary bookkeeping?", "a": "Use a direction array and a visited marker: turn when the next cell is out of range or visited. It is simpler to reason about but uses extra space."},
]

FLASHCARDS = [
    {"front": "Spiral Matrix: what four values do you track?", "back": "Top, bottom, left and right boundaries."},
    {"front": "Spiral Matrix: why the checks before the last two sides?", "back": "With one row or column left, walking back would repeat cells."},
    {"front": "Spiral Matrix: when does the loop stop?", "back": "When the top passes the bottom or the left passes the right."},
]

RELATED = ["rotate-image", "set-matrix-zeroes", "search-a-2d-matrix"]

VIDEO = "BJnMZNwUk1M"

WALK = {
    "call": "spiral_order([[1, 2, 3], [4, 5, 6], [7, 8, 9]])",
    "watch": ["matrix", "top", "bottom", "left", "right", "r", "c", "out"],
    "pointers": {"r,c": "matrix"},
    "notes": {
        "top, bottom = 0, len(matrix) - 1": "Four borders shrink inward as each side is walked.",
        "while top <= bottom and left <= right": "Keep going while some cells remain inside the borders.",
        "out.append(matrix[top][c])": "Walk the top row, left to right.",
        "top += 1": "That row is done, so the top border moves down.",
        "out.append(matrix[r][right])": "Walk the right column, top to bottom.",
        "if top <= bottom": "Check a row is still left, or we would walk one twice.",
        "out.append(matrix[bottom][c])": "Walk the bottom row, right to left.",
        "if left <= right": "Check a column is still left before walking it.",
        "out.append(matrix[r][left])": "Walk the left column, bottom to top."
    },
}


LEETCODE = {
    "method": "spiralOrder", "params": ["matrix: List[List[int]]"], "returns": "List[int]", "ours": "spiral_order",
    "examples": [["[[1,2,3],[4,5,6],[7,8,9]]"], ["[[1,2,3,4],[5,6,7,8],[9,10,11,12]]"]],
}
