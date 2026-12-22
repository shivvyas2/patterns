SUMMARY = "Given a grid of letters and a word, say whether the word can be spelled by walking through neighbouring cells (up, down, left, right) without using the same cell twice."

CUES = [
    "find a word in a grid",
    "move to adjacent cells only",
    "a cell can't be reused in one path",
]

IDEA = "Try every cell as a start. From a cell that matches the next letter, mark it as used, try the four neighbours for the following letter, then unmark it. The unmarking is what lets other paths use that cell later."

APPROACHES = [
    {"name": "DFS with a visited set", "idea": "Carry a set of cells on the current path. Copy-free, but each step pays for set lookups and you must remove the cell on the way back.", "time": "O(m * n * 3^L)", "space": "O(L) for the path and recursion"},
    {"name": "DFS marking the grid in place", "idea": "Swap the current cell for a placeholder such as '#' while exploring, then restore it. Add an early exit if the grid doesn't have enough of some letter.", "time": "O(m * n * 3^L)", "space": "O(L) for the recursion"},
]

STARTER = '''def exist(board: list[list[str]], word: str) -> bool:
    # Return True if word can be traced through adjacent cells without reusing one.
    pass
'''

SOLUTION = '''def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0]) if board else 0
    if not word:
        return True

    def dfs(r, c, k):
        if board[r][c] != word[k]:
            return False
        if k == len(word) - 1:
            return True
        saved = board[r][c]
        board[r][c] = "#"  # mark as used on this path
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and dfs(nr, nc, k + 1):
                board[r][c] = saved
                return True
        board[r][c] = saved  # put it back for other paths
        return False

    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))
'''

TESTS = '''
def _grid(rows):
    return [list(r) for r in rows]


CASES = [
    ("Word bends around the grid", lambda: expect(exist(_grid(["ABCE", "SFCS", "ADEE"]), "ABCCED"), True, "ABCCED")),
    ("Word found along a row", lambda: expect(exist(_grid(["ABCE", "SFCS", "ADEE"]), "SEE"), True, "SEE")),
    ("Would need the same cell twice", lambda: expect(exist(_grid(["ABCE", "SFCS", "ADEE"]), "ABCB"), False, "ABCB")),
    ("Single cell, match", lambda: expect(exist(_grid(["A"]), "A"), True, "A in [A]")),
    ("Single cell, word too long", lambda: expect(exist(_grid(["A"]), "AA"), False, "AA in [A]")),
    ("Letter not in the grid", lambda: expect(exist(_grid(["AB", "CD"]), "Z"), False, "Z")),
    ("Diagonal steps are not allowed", lambda: expect(exist(_grid(["AB", "CD"]), "AD"), False, "AD")),
    ("Grid is restored after the search", lambda: _restored()),
    ("Long path in a bigger grid", lambda: _snake()),
]


def _restored():
    g = _grid(["ABCE", "SFCS", "ADEE"])
    exist(g, "ABCCED")
    exist(g, "ABCB")
    expect(g, _grid(["ABCE", "SFCS", "ADEE"]), "grid after searches")


def _snake():
    g = [["A"] * 8 + ["B"] for _ in range(8)]
    expect(exist(g, "A" * 8 + "B"), True, "A's then B")
    expect(exist(g, "AB" * 3), False, "ABABAB needs B to be next to A twice over")
    expect(exist(_grid(["ABCD", "EFGH", "IJKL", "MNOP"]), "ABFJNONJ"), False, "path that reuses cells")
    expect(exist(_grid(["ABCD", "EFGH", "IJKL", "MNOP"]), "ABFJNOPLHD"), True, "winding path")
'''

TRAPS = [
    "Not unmarking a cell when you backtrack. One failed path then blocks a cell that a later path needs.",
    "Checking the bounds after reading the cell, or forgetting the bounds on one side, which gives an IndexError or silently wraps with negative indexes.",
    "Returning from the first start cell that fails. You must try every cell as the start before answering False.",
]

FOLLOWUPS = [
    {"q": "How would you speed it up for hard inputs?", "a": "Count letters first and return False if the grid lacks any. If the last letter of the word is rarer than the first, search for the reversed word."},
    {"q": "What if you have a whole list of words?", "a": "Build a trie of the words and walk the grid once, following the trie. That is Word Search II."},
    {"q": "Why is the time 3^L per start cell and not 4^L?", "a": "After the first step you can't go back to the cell you came from, so there are at most three choices."},
]

FLASHCARDS = [
    {"front": "Word Search: how do you stop a path from reusing a cell?", "back": "Mark it while exploring (a set or a placeholder in the grid), and unmark it when you backtrack."},
    {"front": "Word Search: where does the search start?", "back": "At every cell that matches the first letter."},
    {"front": "Word Search: time complexity?", "back": "O(m * n * 3^L) for an m by n grid and a word of length L."},
    {"front": "Cue: 'adjacent cells, no reuse, spell a word'", "back": "DFS with backtracking on the grid."},
]

RELATED = ["word-search-ii", "number-of-islands", "subsets"]

VIDEO = "pfiQ_PS1g8E"

WALK = {
    "call": "exist([[\"A\", \"B\", \"C\"], [\"D\", \"E\", \"F\"]], \"ABE\")",
    "watch": ["board", "r", "c", "k", "saved"],
    "pointers": {"r,c": "board"},
    "notes": {
        "if board[r][c] != word[k]": "This cell must match the k-th letter of the word, or the path dies here.",
        "if k == len(word) - 1": "Every letter matched: the word exists.",
        "board[r][c] = \"#\"": "Mark the cell used on this path so we can't step on it twice.",
        "for dr, dc in": "Try down, up, right, left.",
        "dfs(nr, nc, k + 1)": "Go to the neighbour and look for the next letter.",
        "board[r][c] = saved  # put it back": "Backtrack: restore the letter so other paths can use this cell.",
        "return any(dfs(r, c, 0)": "The word can start at any cell."
    },
}


LEETCODE = {
    "method": "exist", "params": ["board: List[List[str]]", "word: str"], "returns": "bool", "ours": "exist",
    "examples": [["[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]]", "\"ABCCED\""],
                 ["[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]]", "\"SEE\""],
                 ["[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]]", "\"ABCB\""]],
}
