SUMMARY = "A grid of integers has each row sorted left to right, and every row starts with a number larger than the last number of the row above. Say whether a target is in the grid."

CUES = [
    "rows sorted, and each row continues from the one above",
    "search a grid in O(log(m * n))",
    "treat a grid like one sorted list",
]

IDEA = "Because each row continues where the last one ended, the whole grid read row by row is one sorted list. Binary search over positions 0 to m*n - 1, and turn a position into a cell with row = pos // n and col = pos % n."

APPROACHES = [
    {"name": "Check every cell", "idea": "Loop over all rows and columns.", "time": "O(m * n)", "space": "O(1)"},
    {"name": "Binary search on the flattened grid", "idea": "Search positions 0 to m*n - 1 without building the flat list; map each position to (pos // n, pos % n).", "time": "O(log(m * n))", "space": "O(1)"},
]

STARTER = '''def search_matrix(matrix: list[list[int]], target: int) -> bool:
    # Return True if target appears anywhere in the grid.
    pass
'''

SOLUTION = '''def search_matrix(matrix: list[list[int]], target: int) -> bool:
    if not matrix or not matrix[0]:
        return False
    rows, cols = len(matrix), len(matrix[0])
    lo, hi = 0, rows * cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        value = matrix[mid // cols][mid % cols]
        if value == target:
            return True
        if value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False
'''

TESTS = '''
CASES = [
    ("Found in the middle", lambda: expect(search_matrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3), True, "target 3")),
    ("Missing between rows", lambda: expect(search_matrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13), False, "target 13")),
    ("Single cell, found", lambda: expect(search_matrix([[4]], 4), True, "[[4]], 4")),
    ("Single cell, missing", lambda: expect(search_matrix([[4]], 5), False, "[[4]], 5")),
    ("Single row", lambda: expect(search_matrix([[1, 2, 3, 4, 5]], 5), True, "one row, last value")),
    ("Single column", lambda: expect([search_matrix([[1], [3], [5]], 3), search_matrix([[1], [3], [5]], 4)], [True, False], "one column")),
    ("Smaller than everything", lambda: expect(search_matrix([[5, 6], [7, 8]], 1), False, "target below the grid")),
    ("Empty grid", lambda: expect(search_matrix([[]], 1), False, "[[]]")),
    ("Large grid", lambda: expect(
        [search_matrix([list(range(r * 1000, r * 1000 + 1000)) for r in range(1000)], 999_999),
         search_matrix([list(range(r * 2000, r * 2000 + 1000)) for r in range(1000)], 1500)],
        [True, False], "1,000 by 1,000 grid")),
]
'''

TRAPS = [
    "Dividing by the number of rows instead of columns. Row is pos // cols and column is pos % cols.",
    "Building the flattened list first. It works but costs O(m * n) time and space, which defeats the point.",
    "Not handling an empty grid, so matrix[0] raises an error.",
]

FOLLOWUPS = [
    {"q": "What if rows and columns are each sorted, but rows do not continue from each other?", "a": "The flattening trick fails. Start at the top-right corner: move left if the value is too big, down if too small. O(m + n)."},
    {"q": "Can you do it as two binary searches?", "a": "Yes. First find the row whose first and last values bracket the target, then search inside that row. Still O(log m + log n)."},
    {"q": "What changes if you must return the cell, not a boolean?", "a": "Return (mid // cols, mid % cols) when you find it."},
]

FLASHCARDS = [
    {"front": "Search a 2D Matrix: why can you treat it as one sorted list?", "back": "Each row continues where the previous row ended."},
    {"front": "Search a 2D Matrix: turn position pos into a cell", "back": "row = pos // cols, col = pos % cols."},
    {"front": "Search a 2D Matrix: time complexity", "back": "O(log(m * n))."},
]

RELATED = ["binary-search", "find-minimum-in-rotated-sorted-array", "koko-eating-bananas"]

VIDEO = "Ber2pi2C0j0"

WALK = {
    "call": "search_matrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 16)",
    "watch": [
        "flat = [x for row in matrix for x in row]",
        "lo",
        "hi",
        "mid",
        "value"
    ],
    "pointers": {
        "lo": "flat",
        "hi": "flat",
        "mid": "flat"
    },
    "notes": {
        "rows, cols = len(matrix), len(matrix[0])": "The grid is treated as one sorted line of rows * cols numbers.",
        "lo, hi = 0, rows * cols - 1": "Positions in that imaginary line.",
        "mid = (lo + hi) // 2": "Middle position in the line.",
        "value = matrix[mid // cols][mid % cols]": "Turn a line position back into a row and column.",
        "if value == target": "Found the target.",
        "lo = mid + 1": "Too small: search the later positions.",
        "hi = mid - 1": "Too big: search the earlier positions."
    }
}

LEETCODE = {
    "method": "searchMatrix", "params": ["matrix: List[List[int]]", "target: int"], "returns": "bool", "ours": "search_matrix",
    "examples": [["[[1,3,5,7],[10,11,16,20],[23,30,34,60]]", "3"], ["[[1,3,5,7],[10,11,16,20],[23,30,34,60]]", "13"]],
}
