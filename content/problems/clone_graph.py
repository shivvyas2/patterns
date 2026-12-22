SUMMARY = "Given one node of a connected undirected graph, return a deep copy of the whole graph. Every node in the copy must be a new object."

CUES = [
    "deep copy a graph",
    "each node holds a list of neighbours",
    "the graph can have cycles",
]

IDEA = "Walk the graph and keep a dictionary from each original node to its copy. When you meet a neighbour, reuse its copy if it exists, or make one and queue it. The dictionary is what stops you looping forever on cycles."

APPROACHES = [
    {"name": "Copy without remembering", "idea": "Recursively copy each node and its neighbours. On any cycle this never stops, so it only works on trees.", "time": "does not terminate on cycles", "space": "O(n)"},
    {"name": "BFS with a dictionary of copies", "idea": "Map original to copy. Pop a node, and for each neighbour make or look up its copy and link it. Queue neighbours you haven't seen.", "time": "O(n + e)", "space": "O(n)"},
]

STARTER = '''class Node:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []


def clone_graph(node: "Node | None") -> "Node | None":
    # Return a deep copy of the graph that starts at node.
    pass
'''

SOLUTION = '''from collections import deque


class Node:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []


def clone_graph(node: "Node | None") -> "Node | None":
    if node is None:
        return None
    copies = {node: Node(node.val)}  # original -> copy
    queue = deque([node])
    while queue:
        cur = queue.popleft()
        for nb in cur.neighbors:
            if nb not in copies:
                copies[nb] = Node(nb.val)
                queue.append(nb)
            copies[cur].neighbors.append(copies[nb])
    return copies[node]
'''

TESTS = '''
def _make(adj):
    # adj[i] lists the neighbours of the node with value i + 1.
    nodes = [Node(i + 1) for i in range(len(adj))]
    for i, nbs in enumerate(adj):
        nodes[i].neighbors = [nodes[j - 1] for j in nbs]
    return nodes


def _reach(start):
    seen, stack = {}, [start]
    while stack:
        n = stack.pop()
        if id(n) in seen:
            continue
        seen[id(n)] = n
        stack.extend(n.neighbors)
    return list(seen.values())


def _shape(start):
    return sorted((n.val, sorted(m.val for m in n.neighbors)) for n in _reach(start))


def _check_copy(adj):
    nodes = _make(adj)
    original = _reach(nodes[0])
    got = clone_graph(nodes[0])
    expect(isinstance(got, Node), True, "result is a Node")
    expect(_shape(got), _shape(nodes[0]), "shape of the copy")
    mine = {id(n) for n in original}
    shared = [n.val for n in _reach(got) if id(n) in mine]
    expect(shared, [], "values of nodes shared with the original")


def _big():
    n = 3000
    adj = [[(i + 1) % n + 1, (i - 1) % n + 1] for i in range(n)]
    _check_copy(adj)


CASES = [
    ("Square with a cycle", lambda: _check_copy([[2, 4], [1, 3], [2, 4], [1, 3]])),
    ("Empty graph", lambda: expect(clone_graph(None), None, "clone_graph(None)")),
    ("One node, no neighbours", lambda: _check_copy([[]])),
    ("Two nodes", lambda: _check_copy([[2], [1]])),
    ("Triangle, fully connected", lambda: _check_copy([[2, 3], [1, 3], [1, 2]])),
    ("Star shape, one hub", lambda: _check_copy([[2, 3, 4], [1], [1], [1]])),
    ("Long ring of 3,000 nodes", _big),
]
'''

TRAPS = [
    "Making a fresh copy every time you see a node. Without the dictionary, a cycle loops forever and shared neighbours get duplicated.",
    "Copying the neighbour list with the original node objects, so the new graph still points into the old one.",
    "Forgetting the empty input: node can be None.",
]

FOLLOWUPS = [
    {"q": "Recursion or a queue?", "a": "Both are O(n + e). Recursion is shorter, but a long chain of nodes can hit Python's recursion limit, so a queue is safer."},
    {"q": "How does it change for a directed graph?", "a": "Almost nothing: copy the outgoing edges only. The dictionary still prevents revisits."},
    {"q": "How would you clone a linked list with random pointers?", "a": "The same idea: a dictionary from original node to copy, filled in one pass and wired in a second (Copy List with Random Pointer)."},
]

FLASHCARDS = [
    {"front": "Clone Graph: what is the dictionary for?", "back": "It maps each original node to its copy, so every node is copied once and cycles end."},
    {"front": "Clone Graph: when do you create a copy?", "back": "The first time you see a node, either as the start or as a neighbour."},
    {"front": "Clone Graph: time and space?", "back": "O(n + e) time, O(n) space."},
]

RELATED = ["number-of-islands", "course-schedule", "graph-valid-tree"]

VIDEO = "mQeF6bN8hMk"

WALK = {
    "call": "a, b, c = Node(1), Node(2), Node(3)\na.neighbors = [b, c]\nb.neighbors = [a, c]\nc.neighbors = [a, b]\ncl = clone_graph(a)\n[cl.val, [x.val for x in cl.neighbors]]",
    "watch": ["copies", "queue", "cur", "nb"],
    "notes": {
        "copies = {node: Node(node.val)}": "Map each original node to its copy. The map also doubles as the visited set.",
        "queue = deque([node])": "Breadth first search from the start node.",
        "cur = queue.popleft()": "Next original node whose neighbours we must wire up.",
        "if nb not in copies": "First time we see this neighbour: it has no copy yet.",
        "copies[nb] = Node(nb.val)": "Make its copy now, then queue it to be visited.",
        "copies[cur].neighbors.append(copies[nb])": "Connect copy to copy, never to an original.",
        "return copies[node]": "The copy of the start node leads to the whole cloned graph."
    },
}

LEETCODE = {
    "method": "cloneGraph",
    "params": ["node: Optional['Node']"],
    "returns": "Optional['Node']",
    "ours": "clone_graph",
    "argnames": ["adjList"],
    "note": "Definition for a Node.\nclass Node:\n    def __init__(self, val = 0, neighbors = None):\n        self.val = val\n        self.neighbors = neighbors if neighbors is not None else []",
    "prelude": (
        "class Node:\n"
        "    def __init__(self, val=0, neighbors=None):\n"
        "        self.val = val\n"
        "        self.neighbors = neighbors if neighbors is not None else []\n"
    ),
    "examples": [["[[2,4],[1,3],[2,4],[1,3]]"], ["[[]]"], ["[]"]],
    "driver": (
        "def drive(ns, args):\n"
        "    adj = args[0]\n"
        "    Node = ns['Node']\n"
        "    nodes = [Node(i + 1) for i in range(len(adj))]\n"
        "    for i, nbs in enumerate(adj):\n"
        "        nodes[i].neighbors = [nodes[j - 1] for j in nbs]\n"
        "    copy = ns['Solution']().cloneGraph(nodes[0] if nodes else None)\n"
        "    if copy is None:\n"
        "        return []\n"
        "    seen, order = {copy.val: copy}, [copy]\n"
        "    for n in order:\n"
        "        if any(n is o for o in nodes):\n"
        "            raise ValueError('returned an original node, not a copy')\n"
        "        for m in n.neighbors:\n"
        "            if m.val not in seen:\n"
        "                seen[m.val] = m\n"
        "                order.append(m)\n"
        "    return [[m.val for m in seen[v].neighbors] for v in sorted(seen)]\n"
    ),
}
