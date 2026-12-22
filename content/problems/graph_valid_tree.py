SUMMARY = "Given a number of nodes labelled from 0 and a list of undirected edges, say whether those edges form a tree: everything connected and no cycles."

CUES = [
    "is this graph a tree",
    "connected and no cycle",
    "undirected edges",
]

IDEA = "A tree on n nodes has exactly n - 1 edges and is connected. So if the edge count isn't n - 1, answer False. Otherwise use Union-Find: if any edge joins two nodes already in the same group, that edge makes a cycle."

APPROACHES = [
    {"name": "DFS from node 0", "idea": "Search while remembering each node's parent. Seeing a visited node that isn't the parent means a cycle. At the end, every node must be visited.", "time": "O(n + e)", "space": "O(n + e)"},
    {"name": "Count edges, then Union-Find", "idea": "Reject if edges != n - 1. Then union each edge; if the two ends already share a root, return False. With n - 1 edges and no cycle, the graph must be connected.", "time": "O(n * alpha(n))", "space": "O(n)"},
]

STARTER = '''def valid_tree(n: int, edges: list[list[int]]) -> bool:
    # Return True if the n nodes and these undirected edges form a tree.
    pass
'''

SOLUTION = '''def valid_tree(n: int, edges: list[list[int]]) -> bool:
    if len(edges) != n - 1:
        return False
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]  # path halving
            x = parent[x]
        return x

    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return False  # already connected, so this edge closes a cycle
        parent[ra] = rb
    return True
'''

TESTS = '''
CASES = [
    ("A simple tree", lambda: expect(valid_tree(5, [[0, 1], [0, 2], [0, 3], [1, 4]]), True, "5 nodes, 4 edges")),
    ("Has a cycle", lambda: expect(valid_tree(5, [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4]]), False, "cycle through 1, 2, 3")),
    ("One node, no edges", lambda: expect(valid_tree(1, []), True, "valid_tree(1, [])")),
    ("Two nodes, no edge", lambda: expect(valid_tree(2, []), False, "valid_tree(2, [])")),
    ("Right edge count but disconnected", lambda: expect(valid_tree(4, [[0, 1], [0, 1], [2, 3]]), False, "duplicate edge leaves 2, 3 apart")),
    ("A path of nodes", lambda: expect(valid_tree(4, [[0, 1], [1, 2], [2, 3]]), True, "path")),
    ("Too many edges", lambda: expect(valid_tree(3, [[0, 1], [1, 2], [0, 2]]), False, "triangle")),
    ("Long path of 100,000 nodes", lambda: expect(valid_tree(100_000, [[i, i + 1] for i in range(99_999)]), True, "long path")),
    ("Long path with one far edge closed into a ring", lambda: expect(valid_tree(100_000, [[i, i + 1] for i in range(99_999)] + [[99_999, 0]]), False, "ring")),
]
'''

TRAPS = [
    "Checking only for a cycle. A graph with no cycle can still be disconnected, which is a forest, not a tree.",
    "In DFS on an undirected graph, treating the edge back to the parent as a cycle. Skip the parent.",
    "Forgetting the edge count shortcut: more or fewer than n - 1 edges settles it immediately.",
]

FOLLOWUPS = [
    {"q": "Why does n - 1 edges plus no cycle imply connected?", "a": "Each union of two separate groups reduces the group count by one. Starting at n groups, n - 1 successful unions leaves exactly one."},
    {"q": "How would you do it with DFS or BFS?", "a": "Search from node 0 with parent tracking, fail on a revisit that isn't the parent, and require that all n nodes were reached."},
    {"q": "How does this differ from Course Schedule?", "a": "Course Schedule is a directed graph and asks for no cycle. Here the graph is undirected and also has to be connected."},
]

FLASHCARDS = [
    {"front": "Graph Valid Tree: how many edges does a tree on n nodes have?", "back": "Exactly n - 1."},
    {"front": "Graph Valid Tree: what tells Union-Find there is a cycle?", "back": "An edge whose two ends already have the same root."},
    {"front": "Graph Valid Tree: two conditions for a tree?", "back": "Connected and no cycles."},
    {"front": "Cue: 'undirected, connected, no cycle'", "back": "Union-Find, or DFS with parent tracking."},
]

RELATED = ["number-of-connected-components", "course-schedule", "number-of-islands"]

VIDEO = "bXsUuownnoQ"

WALK = {
    "call": "valid_tree(5, [[0, 1], [1, 2], [2, 3], [1, 4]])",
    "watch": ["parent", "a", "b", "ra", "rb"],
    "pointers": {"a": "parent", "b": "parent"},
    "notes": {
        "if len(edges) != n - 1": "A tree on n nodes has exactly n - 1 edges. Any other count fails at once.",
        "parent = list(range(n))": "Union-Find: every node starts as its own group.",
        "parent[x] = parent[parent[x]]": "Shortcut the chain as we climb so later lookups are faster.",
        "ra, rb = find(a), find(b)": "Find each end's group leader.",
        "if ra == rb": "Both ends are already connected, so this edge would make a cycle.",
        "parent[ra] = rb": "Different groups: merge them.",
        "return True": "n - 1 edges and no cycle means connected: a tree."
    },
}


LEETCODE = {
    "method": "validTree", "params": ["n: int", "edges: List[List[int]]"], "returns": "bool", "ours": "valid_tree",
    "examples": [["5", "[[0,1],[0,2],[0,3],[1,4]]"], ["5", "[[0,1],[1,2],[2,3],[1,3],[1,4]]"]],
}
