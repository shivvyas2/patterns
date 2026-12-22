SUMMARY = "Given a grid of heights, with one ocean touching the top and left edges and another touching the bottom and right edges, find every cell from which water can run to both oceans. Water moves to a neighbour that is the same height or lower."

CUES = [
    "water flows to equal or lower neighbours",
    "two goals: reach both borders",
    "return all cells that satisfy both",
]

IDEA = "Checking each cell on its own repeats a lot of work. Flip the question: start at each ocean's border and move uphill, to neighbours that are equal or higher. The cells reached from the Pacific side and the cells reached from the Atlantic side overlap exactly where water can reach both."

APPROACHES = [
    {"name": "Search from every cell", "idea": "For each cell, run a DFS downhill and see if it touches both oceans.", "time": "O((m * n)^2)", "space": "O(m * n)"},
    {"name": "Search uphill from each ocean", "idea": "BFS from all Pacific border cells going to equal or higher neighbours, the same from the Atlantic border, and intersect the two reached sets.", "time": "O(m * n)", "space": "O(m * n)"},
]

STARTER = '''def pacific_atlantic(heights: list[list[int]]) -> list[list[int]]:
    # Return [row, col] for every cell that can drain to both oceans, in any order.
    pass
'''

SOLUTION = '''from collections import deque


def pacific_atlantic(heights: list[list[int]]) -> list[list[int]]:
    if not heights or not heights[0]:
        return []
    rows, cols = len(heights), len(heights[0])

    def reach(starts):
        seen = set(starts)
        queue = deque(starts)
        while queue:
            r, c = queue.popleft()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if (0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen
                        and heights[nr][nc] >= heights[r][c]):  # going uphill
                    seen.add((nr, nc))
                    queue.append((nr, nc))
        return seen

    pacific = reach([(0, c) for c in range(cols)] + [(r, 0) for r in range(1, rows)])
    atlantic = reach([(rows - 1, c) for c in range(cols)] + [(r, cols - 1) for r in range(rows - 1)])
    return [[r, c] for r, c in pacific & atlantic]
'''

TESTS = '''
def _norm(got):
    return sorted(got)


CASES = [
    ("Mixed heights", lambda: expect(_norm(pacific_atlantic([[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]])), [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]], "5 by 5 grid")),
    ("One cell touches both", lambda: expect(pacific_atlantic([[7]]), [[0, 0]], "pacific_atlantic([[7]])")),
    ("Empty grid", lambda: expect(pacific_atlantic([]), [], "pacific_atlantic([])")),
    ("Flat grid, every cell works", lambda: expect(_norm(pacific_atlantic([[1, 1], [1, 1]])), [[0, 0], [0, 1], [1, 0], [1, 1]], "2 by 2 flat")),
    ("Single row", lambda: expect(_norm(pacific_atlantic([[3, 1, 2]])), [[0, 0], [0, 1], [0, 2]], "one row")),
    ("Single column", lambda: expect(_norm(pacific_atlantic([[1], [5], [2]])), [[0, 0], [1, 0], [2, 0]], "one column")),
    ("Low pit in the middle does not reach", lambda: expect(_norm(pacific_atlantic([[5, 5, 5], [5, 1, 5], [5, 5, 5]])), [[0, 0], [0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2]], "pit")),
    ("Large flat grid", lambda: expect(len(pacific_atlantic([[0] * 150 for _ in range(150)])), 22500, "150 by 150 flat grid")),
]
'''

TRAPS = [
    "Moving downhill from the ocean. Searching from the border means you go to equal or higher cells, the reverse of how water flows.",
    "Forgetting the corners: the top-right and bottom-left cells touch one ocean from each side, and each border row and column needs seeding for both.",
    "Using a strict greater-than. Water flows across equal heights, so use greater-than-or-equal.",
]

FOLLOWUPS = [
    {"q": "Why search from the oceans instead of from each cell?", "a": "Each cell is visited at most once per ocean, so the cost is O(m * n) instead of one full search per cell."},
    {"q": "What would change with three oceans?", "a": "Run one more border search and intersect all three sets."},
    {"q": "Can you do it with DFS?", "a": "Yes, with the same uphill rule, but use an explicit stack on big grids to stay clear of Python's recursion limit."},
]

FLASHCARDS = [
    {"front": "Pacific Atlantic: why start at the borders?", "back": "One search per ocean covers all cells, instead of one search per cell."},
    {"front": "Pacific Atlantic: which direction do you move from the border?", "back": "To neighbours that are equal or higher, the reverse of the flow."},
    {"front": "Pacific Atlantic: how do you get the final answer?", "back": "Intersect the cells reached from the Pacific with those reached from the Atlantic."},
    {"front": "Cue: 'can reach A and also B' in a grid", "back": "Search backwards from A and from B, then intersect."},
]

RELATED = ["number-of-islands", "rotting-oranges", "word-search"]

VIDEO = "s-VkcjHqkGI"

WALK = {
    "call": "pacific_atlantic([[1, 2, 2], [3, 2, 3], [2, 4, 5]])",
    "watch": ["heights", "starts", "seen", "queue", "r", "c"],
    "pointers": {"r,c": "heights"},
    "notes": {
        "def reach(starts)": "Find every cell that water can flow from down to this ocean's edge.",
        "seen = set(starts)": "Start at the ocean's own border cells.",
        "r, c = queue.popleft()": "Take a cell already known to reach this ocean.",
        "heights[nr][nc] >= heights[r][c]": "Search backwards: a neighbour reaches the ocean through us if it is as high or higher.",
        "seen.add((nr, nc))": "Mark it so it is never queued twice.",
        "pacific = reach(": "Pacific is the top and left borders.",
        "atlantic = reach(": "Atlantic is the bottom and right borders.",
        "return [[r, c] for r, c in pacific & atlantic]": "Cells that reach both oceans are the answer."
    },
}


LEETCODE = {
    "method": "pacificAtlantic", "params": ["heights: List[List[int]]"], "returns": "List[List[int]]", "ours": "pacific_atlantic",
    "order": "any", "examples": [["[[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]"], ["[[1]]"]],
}
