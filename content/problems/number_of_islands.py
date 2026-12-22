SUMMARY = "Given a grid of '1' (land) and '0' (water) characters, count the islands. An island is a group of land cells joined up, down, left or right."

CUES = [
    "count groups of connected cells",
    "a grid of land and water",
    "connected only in four directions",
]

IDEA = "Scan every cell. When you hit unvisited land, that is a new island: add one, then flood fill from it so every cell of that island is marked and never counted again."

APPROACHES = [
    {"name": "Recursive DFS flood fill", "idea": "For each land cell, count one island and recurse into the four neighbours, turning land into water as you go.", "time": "O(m * n)", "space": "O(m * n) call stack in the worst case"},
    {"name": "Iterative BFS flood fill", "idea": "Same scan, but use a queue to spread through the island. No recursion limit to worry about.", "time": "O(m * n)", "space": "O(min(m, n)) for the queue front, up to O(m * n) worst case"},
    {"name": "Union-Find", "idea": "Union each land cell with its right and lower land neighbour, then count the groups.", "time": "O(m * n * alpha(m * n))", "space": "O(m * n)"},
]

STARTER = '''def num_islands(grid: list[list[str]]) -> int:
    # Return how many separate islands of "1" the grid has.
    pass
'''

SOLUTION = '''from collections import deque


def num_islands(grid: list[list[str]]) -> int:
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    seen = [[False] * cols for _ in range(rows)]
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "1" or seen[r][c]:
                continue
            count += 1
            seen[r][c] = True
            queue = deque([(r, c)])
            while queue:
                x, y = queue.popleft()
                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == "1" and not seen[nx][ny]:
                        seen[nx][ny] = True
                        queue.append((nx, ny))
    return count
'''

TESTS = '''
def _g(rows):
    return [list(r) for r in rows]


CASES = [
    ("One big island", lambda: expect(num_islands(_g(["11110", "11010", "11000", "00000"])), 1, "one island")),
    ("Three islands", lambda: expect(num_islands(_g(["11000", "11000", "00100", "00011"])), 3, "three islands")),
    ("Empty grid", lambda: expect(num_islands([]), 0, "num_islands([])")),
    ("One land cell", lambda: expect(num_islands(_g(["1"])), 1, "single 1")),
    ("One water cell", lambda: expect(num_islands(_g(["0"])), 0, "single 0")),
    ("Diagonal cells are separate islands", lambda: expect(num_islands(_g(["10", "01"])), 2, "diagonal")),
    ("All water", lambda: expect(num_islands(_g(["000", "000"])), 0, "all water")),
    ("Checkerboard, 100 by 100", lambda: expect(num_islands([["1" if (r + c) % 2 == 0 else "0" for c in range(100)] for r in range(100)]), 5000, "checkerboard")),
    ("Big all-land grid is one island", lambda: expect(num_islands([["1"] * 300 for _ in range(300)]), 1, "300 by 300 land")),
]
'''

TRAPS = [
    "Counting every land cell instead of every group. You must mark the whole island so the scan doesn't count it again.",
    "Treating diagonal neighbours as connected. Only up, down, left and right count.",
    "Recursing on a large grid. A 300 by 300 island can go 90,000 calls deep; use a queue or explicit stack in Python.",
]

FOLLOWUPS = [
    {"q": "Can you avoid the extra visited grid?", "a": "Yes, by overwriting land with '0' as you visit it, if you're allowed to change the input. Otherwise keep a visited set."},
    {"q": "What if the grid changes over time as land is added one cell at a time?", "a": "Use Union-Find: each new cell makes one island, then every union with a land neighbour reduces the count by one (Number of Islands II)."},
    {"q": "How do you find the largest island?", "a": "Same flood fill, but count the cells it visits and keep the maximum."},
]

FLASHCARDS = [
    {"front": "Number of Islands: what does the outer scan do?", "back": "It finds unvisited land. Each one starts a new island and a flood fill that marks the rest."},
    {"front": "Number of Islands: which neighbours count?", "back": "Up, down, left and right only, not diagonals."},
    {"front": "Number of Islands: time complexity?", "back": "O(m * n): every cell is visited a constant number of times."},
    {"front": "Cue: 'count connected groups on a grid'", "back": "Flood fill (DFS or BFS), or Union-Find."},
]

RELATED = ["rotting-oranges", "pacific-atlantic-water-flow", "number-of-connected-components"]

VIDEO = "pV2kpPD66nE"

WALK = {
    "call": "num_islands([['1', '1', '0', '0'], ['1', '0', '0', '1'], ['0', '0', '1', '1']])",
    "watch": ["grid", "seen", "r", "c", "count", "queue"],
    "pointers": {"r,c": "grid"},
    "notes": {
        "seen = [[False] * cols": "One flag per cell, so no cell is counted twice.",
        "for r in range(rows)": "Scan every cell, row by row.",
        'if grid[r][c] != "1" or seen[r][c]': "Skip water and land that already belongs to an island.",
        "count += 1": "Unvisited land: this starts a new island.",
        "queue = deque([(r, c)])": "Flood the island from here with a queue (BFS).",
        "x, y = queue.popleft()": "Take the oldest cell waiting in the queue.",
        "if 0 <= nx < rows": "A neighbour counts if it's on the grid, is land, and isn't seen yet.",
        "queue.append((nx, ny))": "Mark it now and queue it, so it's never added twice.",
        "return count": "Every island was flooded exactly once.",
    },
}


LEETCODE = {
    "method": "numIslands", "params": ["grid: List[List[str]]"], "returns": "int", "ours": "num_islands",
    "examples": [["[[\"1\",\"1\",\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\"]]"],
                 ["[[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"1\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"1\",\"1\"]]"]],
}
