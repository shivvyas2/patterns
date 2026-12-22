SUMMARY = "Rotate a square grid of numbers a quarter turn clockwise, changing the grid itself instead of making a new one."

CUES = [
    "rotate a square matrix",
    "do it in place",
    "no second matrix allowed",
]

IDEA = "A clockwise quarter turn is the same as flipping the grid over its main diagonal (transpose) and then reversing each row. Both steps work in place."

APPROACHES = [
    {"name": "Build a new rotated grid", "idea": "The cell at row r, column c goes to row c, column n - 1 - r in a fresh matrix. Copy the result back.", "time": "O(n^2)", "space": "O(n^2)"},
    {"name": "Transpose, then reverse each row", "idea": "Swap matrix[r][c] with matrix[c][r] for c > r, then reverse every row. All changes happen in the original grid.", "time": "O(n^2)", "space": "O(1)"},
]

STARTER = '''def rotate(matrix: list[list[int]]) -> None:
    # Rotate the square matrix 90 degrees clockwise by changing it. Return nothing.
    pass
'''

SOLUTION = '''def rotate(matrix: list[list[int]]) -> None:
    n = len(matrix)
    for r in range(n):
        for c in range(r + 1, n):
            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]  # transpose
    for row in matrix:
        row.reverse()
'''

TESTS = '''
def _run(m):
    out = rotate(m)
    expect(out, None, "return value of rotate")
    return m


CASES = [
    ("Three by three", lambda: expect(_run([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [[7, 4, 1], [8, 5, 2], [9, 6, 3]], "3 by 3")),
    ("Four by four", lambda: expect(_run([[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]]), [[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]], "4 by 4")),
    ("One cell", lambda: expect(_run([[7]]), [[7]], "1 by 1")),
    ("Two by two", lambda: expect(_run([[1, 2], [3, 4]]), [[3, 1], [4, 2]], "2 by 2")),
    ("Same row objects are kept", lambda: _same_rows()),
    ("Four turns return the start", lambda: _four_turns()),
    ("Large grid, 300 by 300", lambda: _large()),
]


def _same_rows():
    m = [[1, 2], [3, 4]]
    rows = [id(r) for r in m]
    rotate(m)
    expect([id(r) for r in m], rows, "row objects after rotating in place")


def _four_turns():
    m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
    for _ in range(4):
        rotate(m)
    expect(m, [[1, 2, 3], [4, 5, 6], [7, 8, 9]], "matrix after 4 rotations")


def _large():
    n = 300
    m = [[r * n + c for c in range(n)] for r in range(n)]
    rotate(m)
    expect([m[0][0], m[0][n - 1], m[n - 1][0], m[n - 1][n - 1]], [(n - 1) * n, 0, (n - 1) * n + n - 1, n - 1], "corners after rotating")
'''

TRAPS = [
    "Transposing the whole grid by swapping every pair, which swaps each pair twice and changes nothing. Swap only where c > r.",
    "Reversing the columns or the order of rows instead of reversing each row. That gives a counterclockwise turn or a mirror image.",
    "Assigning a new list to matrix inside the function. The caller's grid is unchanged; change the cells or rows in place.",
]

FOLLOWUPS = [
    {"q": "How would you rotate counterclockwise?", "a": "Transpose, then reverse each column; or reverse each row first, then transpose."},
    {"q": "Is there a one-pass way?", "a": "Yes: rotate four cells at a time, moving each ring from the outside in. It is also O(n^2) time and O(1) space but harder to write."},
    {"q": "What about a non-square grid?", "a": "You can't do it in place, because the shape changes from m by n to n by m. Build a new grid."},
]

FLASHCARDS = [
    {"front": "Rotate Image: clockwise rotation as two simple steps?", "back": "Transpose the matrix, then reverse every row."},
    {"front": "Rotate Image: where does matrix[r][c] end up after a clockwise turn?", "back": "At row c, column n - 1 - r."},
    {"front": "Rotate Image: why does the transpose loop start at c = r + 1?", "back": "Each pair must be swapped once; swapping twice undoes it."},
    {"front": "Rotate Image: extra space for the in-place method?", "back": "O(1)."},
]

RELATED = ["spiral-matrix", "set-matrix-zeroes", "search-a-2d-matrix"]

VIDEO = "fMSJSS7eO1w"

WALK = {
    "call": "m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nrotate(m)\nm",
    "watch": ["matrix", "r", "c"],
    "pointers": {"r,c": "matrix"},
    "notes": {
        "for c in range(r + 1, n)": "Only the cells above the diagonal, so each pair swaps once.",
        "matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]": "Transpose: swap each cell with its mirror across the diagonal.",
        "for row in matrix": "A transpose followed by a mirror is a clockwise turn.",
        "row.reverse()": "Reverse each row to finish the rotation, in place."
    },
}

LEETCODE = {
    "method": "rotate",
    "params": ["matrix: List[List[int]]"],
    "returns": "None",
    "ours": "rotate",
    "inplace": 0,
    "note": "Do not return anything, modify matrix in-place instead.",
    "examples": [["[[1,2,3],[4,5,6],[7,8,9]]"], ["[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]"]],
}
