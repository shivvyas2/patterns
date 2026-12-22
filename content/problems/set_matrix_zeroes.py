SUMMARY = "If any cell of a grid is 0, set that cell's whole row and whole column to 0. Change the grid itself instead of returning a new one."

CUES = [
    "a zero spreads to its row and column",
    "change the matrix in place",
    "don't use extra rows or columns of memory",
]

IDEA = "You can't zero a row the moment you see a 0, or you will create new zeros that look original. Record first, change later. To save memory, use the first row and first column as the notes, with two flags to remember whether those themselves held a zero."

APPROACHES = [
    {"name": "Record rows and columns in sets", "idea": "First pass: note every row and column containing a zero. Second pass: zero every cell in a noted row or column.", "time": "O(m * n)", "space": "O(m + n)"},
    {"name": "Use the first row and column as markers", "idea": "Remember if the first row and first column had zeros. Mark zeros by writing 0 into the first row and column. Zero the inner cells using those marks, then fix the first row and column from the flags.", "time": "O(m * n)", "space": "O(1)"},
]

STARTER = '''def set_zeroes(matrix: list[list[int]]) -> None:
    # If a cell is 0, make its whole row and column 0. Change matrix in place; return nothing.
    pass
'''

SOLUTION = '''def set_zeroes(matrix: list[list[int]]) -> None:
    rows, cols = len(matrix), len(matrix[0]) if matrix else 0
    first_row = any(matrix[0][c] == 0 for c in range(cols))
    first_col = any(matrix[r][0] == 0 for r in range(rows))
    # Use the first row and column as notes for the rest of the grid.
    for r in range(1, rows):
        for c in range(1, cols):
            if matrix[r][c] == 0:
                matrix[r][0] = 0
                matrix[0][c] = 0
    for r in range(1, rows):
        for c in range(1, cols):
            if matrix[r][0] == 0 or matrix[0][c] == 0:
                matrix[r][c] = 0
    if first_row:
        for c in range(cols):
            matrix[0][c] = 0
    if first_col:
        for r in range(rows):
            matrix[r][0] = 0
'''

TESTS = '''
def _run(m):
    expect(set_zeroes(m), None, "return value of set_zeroes")
    return m


CASES = [
    ("Zero in the middle", lambda: expect(_run([[1, 1, 1], [1, 0, 1], [1, 1, 1]]), [[1, 0, 1], [0, 0, 0], [1, 0, 1]], "centre zero")),
    ("Zeros on the first row and column", lambda: expect(_run([[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]), [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]], "top row zeros")),
    ("No zeros", lambda: expect(_run([[1, 2], [3, 4]]), [[1, 2], [3, 4]], "unchanged")),
    ("One cell, zero", lambda: expect(_run([[0]]), [[0]], "[[0]]")),
    ("One cell, not zero", lambda: expect(_run([[5]]), [[5]], "[[5]]")),
    ("Zero only in first column", lambda: expect(_run([[1, 2], [0, 4], [5, 6]]), [[0, 2], [0, 0], [0, 6]], "first column")),
    ("Zero only in first row", lambda: expect(_run([[1, 0, 3], [4, 5, 6]]), [[0, 0, 0], [4, 0, 6]], "first row")),
    ("New zeros must not spread again", lambda: expect(_run([[1, 0, 1], [1, 1, 1], [1, 1, 1]]), [[0, 0, 0], [1, 0, 1], [1, 0, 1]], "no chain reaction")),
    ("Single row", lambda: expect(_run([[1, 0, 2]]), [[0, 0, 0]], "one row")),
    ("Large grid with one zero", lambda: _large()),
]


def _large():
    m = [[1] * 300 for _ in range(300)]
    m[150][200] = 0
    set_zeroes(m)
    expect(sum(map(sum, m)), 299 * 299, "cells left as 1 after one zero")
'''

TRAPS = [
    "Zeroing a row or column as soon as you find a 0. The new zeros then look original, and the whole grid fills with zeros.",
    "Using the first row and column as markers without remembering whether they held a zero themselves. You lose that information.",
    "Zeroing the first row and column before processing the inner cells, which wipes out the notes you still need.",
]

FOLLOWUPS = [
    {"q": "What is the simple version, and what does it cost?", "a": "Collect the rows and columns with zeros in two sets, then zero them. O(m + n) extra space."},
    {"q": "Why do the first row and column need separate flags?", "a": "They are used as marker storage, so a zero written there could be a real zero or a marker. The flags record what was real."},
    {"q": "Why process the inner cells before the first row and column?", "a": "The first row and column hold the notes. Zeroing them early would mark every row and column as zero."},
]

FLASHCARDS = [
    {"front": "Set Matrix Zeroes: why not zero a row when you first see a 0?", "back": "The new zeros would be mistaken for original ones and spread further."},
    {"front": "Set Matrix Zeroes: where does the O(1) space version store its notes?", "back": "In the first row and first column of the matrix itself."},
    {"front": "Set Matrix Zeroes: what extra two values does it need?", "back": "Whether the first row and the first column originally contained a zero."},
    {"front": "Set Matrix Zeroes: time complexity?", "back": "O(m * n)."},
]

RELATED = ["rotate-image", "spiral-matrix", "number-of-islands"]

VIDEO = "T41rL0L3Pnw"

WALK = {
    "call": "m = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]\nset_zeroes(m)\nm",
    "watch": ["matrix", "first_row", "first_col", "r", "c"],
    "pointers": {"r,c": "matrix"},
    "notes": {
        "first_row = any(": "The first row doubles as notes, so remember if it had a zero itself.",
        "first_col = any(": "Same for the first column.",
        "if matrix[r][c] == 0": "Found a zero: its row and column must be wiped.",
        "                matrix[r][0] = 0": "Leave a note on the left edge for this row.",
        "                matrix[0][c] = 0": "And a note on the top edge for this column.",
        "if matrix[r][0] == 0 or matrix[0][c] == 0": "A note for this cell's row or column says to zero it.",
        "if first_row": "Only now is it safe to zero the first row, as the notes are used up.",
        "if first_col": "Same for the first column."
    },
}


LEETCODE = {
    "method": "setZeroes", "params": ["matrix: List[List[int]]"], "returns": "None", "ours": "set_zeroes",
    "inplace": 0, "note": "Do not return anything, modify matrix in-place instead.",
    "examples": [["[[1,1,1],[1,0,1],[1,1,1]]"], ["[[0,1,2,0],[3,4,5,2],[1,3,1,5]]"]],
}
