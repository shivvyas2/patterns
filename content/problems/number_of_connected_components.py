SUMMARY = "Given a number of nodes labelled from 0 and a list of undirected edges, return how many separate connected groups the graph has."

CUES = [
    "count the groups in an undirected graph",
    "nodes with no edges count as groups too",
    "merge nodes that are linked",
]

IDEA = "Start with every node in its own group, so n groups. Each edge that joins two different groups merges them and lowers the count by one. Union-Find does exactly this, and edges inside a group change nothing."

APPROACHES = [
    {"name": "DFS or BFS from each unvisited node", "idea": "Build an adjacency list. For each unvisited node, search to mark its whole group and add one to the count.", "time": "O(n + e)", "space": "O(n + e)"},
    {"name": "Union-Find", "idea": "Start with a count of n. For each edge, find both roots; if different, union them and subtract one.", "time": "O((n + e) * alpha(n))", "space": "O(n)"},
]

STARTER = '''def count_components(n: int, edges: list[list[int]]) -> int:
    # Return the number of connected components among nodes 0 to n - 1.
    pass
'''

SOLUTION = '''def count_components(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]  # path halving
            x = parent[x]
        return x

    groups = n
    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            groups -= 1
    return groups
'''

TESTS = '''
CASES = [
    ("Two groups", lambda: expect(count_components(5, [[0, 1], [1, 2], [3, 4]]), 2, "two groups")),
    ("All connected", lambda: expect(count_components(5, [[0, 1], [1, 2], [2, 3], [3, 4]]), 1, "path of five")),
    ("No edges", lambda: expect(count_components(4, []), 4, "four lone nodes")),
    ("One node", lambda: expect(count_components(1, []), 1, "count_components(1, [])")),
    ("No nodes", lambda: expect(count_components(0, []), 0, "count_components(0, [])")),
    ("Edges inside a group don't count twice", lambda: expect(count_components(3, [[0, 1], [1, 2], [0, 2], [0, 1]]), 1, "triangle with a repeat")),
    ("Isolated node among a group", lambda: expect(count_components(4, [[0, 1], [1, 2]]), 2, "node 3 alone")),
    ("Large graph of 100,000 nodes in 1,000 groups", lambda: expect(count_components(100_000, [[i, i + 1000] for i in range(99_000)]), 1000, "1,000 chains")),
]
'''

TRAPS = [
    "Counting only the nodes that appear in edges. Nodes with no edges are groups of their own.",
    "Building the adjacency list for one direction only. An undirected edge needs both a to b and b to a.",
    "Subtracting from the count for every edge, instead of only for edges that join two different groups.",
]

FOLLOWUPS = [
    {"q": "DFS or Union-Find, which would you pick?", "a": "Union-Find is shorter here and also works when edges arrive one at a time. DFS or BFS is fine for a static graph."},
    {"q": "What does path compression do?", "a": "It shortens the path to the root each time you call find, so later calls are nearly constant time."},
    {"q": "How do you find the size of the largest group?", "a": "Track a size at each root and add sizes on union, or count nodes per root at the end."},
]

FLASHCARDS = [
    {"front": "Connected Components: what is the starting count in Union-Find?", "back": "n, one group per node."},
    {"front": "Connected Components: when does the count drop?", "back": "Only when an edge joins two nodes with different roots."},
    {"front": "Connected Components: what does find with path compression do?", "back": "Returns the root and shortens the path so later finds are faster."},
    {"front": "Cue: 'how many groups' in an undirected graph", "back": "Union-Find, or DFS from each unvisited node."},
]

RELATED = ["graph-valid-tree", "number-of-islands", "course-schedule"]

VIDEO = "8f1XPm4WOUc"

WALK = {
    "call": "count_components(5, [[0, 1], [1, 2], [3, 4]])",
    "watch": ["parent", "a", "b", "ra", "rb"],
    "pointers": {"a": "parent", "b": "parent"},
    "notes": {
        "parent = list(range(n))": "Every node starts as its own component.",
        "groups = n": "So we start with n components.",
        "parent[x] = parent[parent[x]]": "Shortcut the chain as we climb so later lookups are faster.",
        "ra, rb = find(a), find(b)": "Find each end's component leader.",
        "if ra != rb": "Different leaders: this edge joins two separate components.",
        "parent[ra] = rb": "Merge them under one leader.",
        "groups -= 1": "Two components became one.",
        "return groups": "What remains is the number of components."
    },
}


LEETCODE = {
    "method": "countComponents", "params": ["n: int", "edges: List[List[int]]"], "returns": "int", "ours": "count_components",
    "examples": [["5", "[[0,1],[1,2],[3,4]]"], ["5", "[[0,1],[1,2],[2,3],[3,4]]"]],
}
