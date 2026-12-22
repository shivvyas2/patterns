SUMMARY = "A grid holds empty cells, fresh oranges and rotten oranges. Each minute, every fresh orange next to a rotten one becomes rotten. Return how many minutes until none are fresh, or -1 if some never rot."

CUES = [
    "spreads to neighbours every minute",
    "minimum time until everything is done",
    "many starting points at once",
]

IDEA = "All rotten oranges spread at the same time, so start a BFS with all of them in the queue together. Each round of the queue is one minute. When the queue ends, if any fresh orange is left, the answer is -1."

APPROACHES = [
    {"name": "Re-scan the grid each minute", "idea": "Each minute, loop over the whole grid and rot every fresh orange next to a rotten one. Stop when nothing changes.", "time": "O((m * n)^2)", "space": "O(m * n)"},
    {"name": "Multi-source BFS", "idea": "Queue every rotten orange first, count fresh ones, then process the queue level by level. Each level is a minute.", "time": "O(m * n)", "space": "O(m * n)"},
]

STARTER = '''def oranges_rotting(grid: list[list[int]]) -> int:
    # Cells: 0 empty, 1 fresh, 2 rotten. Return minutes until no fresh orange remains, or -1.
    pass
'''

SOLUTION = '''from collections import deque


def oranges_rotting(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0]) if grid else 0
    cells = [row[:] for row in grid]  # don't change the caller's grid
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if cells[r][c] == 2:
                queue.append((r, c))
            elif cells[r][c] == 1:
                fresh += 1
    minutes = 0
    while queue and fresh:
        for _ in range(len(queue)):  # one minute
            r, c = queue.popleft()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < rows and 0 <= nc < cols and cells[nr][nc] == 1:
                    cells[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))
        minutes += 1
    return -1 if fresh else minutes
'''

TESTS = '''
CASES = [
    ("Spreads over four minutes", lambda: expect(oranges_rotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]), 4, "3 by 3 grid")),
    ("A fresh orange is cut off", lambda: expect(oranges_rotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]), -1, "isolated fresh orange")),
    ("No fresh oranges at the start", lambda: expect(oranges_rotting([[0, 2]]), 0, "nothing to rot")),
    ("Only empty cells", lambda: expect(oranges_rotting([[0, 0], [0, 0]]), 0, "all empty")),
    ("Fresh orange and no rotten one", lambda: expect(oranges_rotting([[1]]), -1, "oranges_rotting([[1]])")),
    ("Two sources spread at once", lambda: expect(oranges_rotting([[2, 1, 1, 1, 2]]), 2, "two rotten ends")),
    ("Empty grid", lambda: expect(oranges_rotting([]), 0, "oranges_rotting([])")),
    ("Large grid, one source in the corner", lambda: expect(oranges_rotting([[2] + [1] * 199] + [[1] * 200 for _ in range(199)]), 398, "200 by 200")),
]
'''

TRAPS = [
    "Starting a separate BFS from each rotten orange. They spread at the same time, so all of them go into one queue first.",
    "Counting minutes per orange instead of per level, which makes the answer too large. Process the queue one level at a time.",
    "Returning the minute count without checking for fresh oranges left over, or returning -1 when there were no fresh oranges at all.",
]

FOLLOWUPS = [
    {"q": "Why BFS and not DFS?", "a": "BFS reaches cells in order of distance, which is exactly the minute they rot. DFS doesn't give shortest times."},
    {"q": "How do you avoid changing the input grid?", "a": "Copy it first, as here, or keep a separate visited set."},
    {"q": "What if the grid is very large and sources are few?", "a": "The BFS still touches each cell once, O(m * n). You can't do less than read the grid."},
]

FLASHCARDS = [
    {"front": "Rotting Oranges: what goes in the queue at the start?", "back": "Every rotten orange, all together."},
    {"front": "Rotting Oranges: what is one minute in the code?", "back": "One full pass over the current contents of the queue."},
    {"front": "Rotting Oranges: when do you return -1?", "back": "When the queue runs out and fresh oranges are still left."},
    {"front": "Cue: 'spreads each step from many sources, how long until done'", "back": "Multi-source BFS, counting levels."},
]

RELATED = ["number-of-islands", "pacific-atlantic-water-flow", "course-schedule"]

VIDEO = "y704fEOx0s0"

WALK = {
    "call": "oranges_rotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]])",
    "watch": ["cells", "queue", "fresh", "minutes", "r", "c"],
    "pointers": {"r,c": "cells"},
    "notes": {
        "if cells[r][c] == 2": "Every rotten orange starts in the queue together.",
        "fresh += 1": "Count fresh oranges, so we know when everything has rotted.",
        "while queue and fresh": "Stop when nothing is left to spread or nothing is left to rot.",
        "for _ in range(len(queue))": "Process exactly the oranges in the queue now: that is one minute.",
        "cells[nr][nc] == 1": "A fresh neighbour is about to rot.",
        "cells[nr][nc] = 2": "Rot it. Marking now stops it being added twice.",
        "minutes += 1": "One full round of spreading is one minute.",
        "return -1 if fresh else minutes": "Fresh oranges left means some were out of reach."
    },
}


LEETCODE = {
    "method": "orangesRotting", "params": ["grid: List[List[int]]"], "returns": "int", "ours": "oranges_rotting",
    "examples": [["[[2,1,1],[1,1,0],[0,1,1]]"], ["[[2,1,1],[0,1,1],[1,0,1]]"], ["[[0,2]]"]],
}
