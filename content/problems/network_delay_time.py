SUMMARY = "A signal starts at one node of a directed, weighted network and travels along edges, each taking some time. Return how long until every node has received it, or -1 if some node never does."

CUES = [
    "shortest travel time along weighted edges",
    "time for everyone to receive the signal",
    "return -1 if unreachable",
]

IDEA = "The signal reaches each node by its shortest path, so run Dijkstra from the start node. The answer is the largest of those shortest times. If fewer than all nodes were reached, return -1."

APPROACHES = [
    {"name": "Bellman-Ford", "idea": "Relax every edge n - 1 times, lowering each node's best known time when a shorter route appears.", "time": "O(V * E)", "space": "O(V)"},
    {"name": "Dijkstra with a heap", "idea": "Keep a min-heap of (time, node). Pop the closest node, skip it if already settled, and push its neighbours with the added edge time.", "time": "O(E log V)", "space": "O(V + E)"},
]

STARTER = '''def network_delay_time(times: list[list[int]], n: int, k: int) -> int:
    # Each [u, v, w] is a directed edge taking w time. Nodes are 1 to n; the signal starts at k.
    # Return the time until all nodes have it, or -1.
    pass
'''

SOLUTION = '''import heapq


def network_delay_time(times: list[list[int]], n: int, k: int) -> int:
    graph = {i: [] for i in range(1, n + 1)}
    for u, v, w in times:
        graph[u].append((v, w))
    best = {}  # node -> shortest time, filled in as nodes are settled
    heap = [(0, k)]
    while heap:
        t, node = heapq.heappop(heap)
        if node in best:
            continue  # a shorter route already settled it
        best[node] = t
        for nxt, w in graph[node]:
            if nxt not in best:
                heapq.heappush(heap, (t + w, nxt))
    return max(best.values()) if len(best) == n else -1
'''

TESTS = '''
CASES = [
    ("Simple chain with a branch", lambda: expect(network_delay_time([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2), 2, "4 nodes from 2")),
    ("Single edge", lambda: expect(network_delay_time([[1, 2, 1]], 2, 1), 1, "1 -> 2")),
    ("Cannot reach the other node", lambda: expect(network_delay_time([[1, 2, 1]], 2, 2), -1, "start at 2, edge goes 1 -> 2")),
    ("Only one node", lambda: expect(network_delay_time([], 1, 1), 0, "network_delay_time([], 1, 1)")),
    ("A shorter path beats a direct edge", lambda: expect(network_delay_time([[1, 2, 10], [1, 3, 1], [3, 2, 2]], 3, 1), 3, "go via 3")),
    ("Cycle in the network", lambda: expect(network_delay_time([[1, 2, 1], [2, 3, 2], [3, 1, 1]], 3, 1), 3, "cycle")),
    ("Disconnected node", lambda: expect(network_delay_time([[1, 2, 1], [2, 1, 1]], 3, 1), -1, "node 3 has no edges")),
    ("Long chain of 20,000 nodes", lambda: expect(network_delay_time([[i, i + 1, 2] for i in range(1, 20_000)], 20_000, 1), 39_998, "chain")),
]
'''

TRAPS = [
    "Returning the sum of the shortest times, or the time to the last node you happened to pop. The answer is the maximum of the shortest times.",
    "Forgetting the -1 case: check that every node was reached, not just that the heap emptied.",
    "Using Dijkstra when a weight is negative. It needs non-negative weights; Bellman-Ford handles negatives.",
]

FOLLOWUPS = [
    {"q": "Why does Dijkstra fail with negative weights?", "a": "It assumes the first time you pop a node is its shortest time. A later negative edge could make a settled node shorter."},
    {"q": "What if all edges take the same time?", "a": "Plain BFS gives the shortest paths, in O(V + E)."},
    {"q": "Why skip a node you've already settled when popping?", "a": "The heap can hold stale, longer entries for it. The first pop is the shortest, so later ones are ignored."},
]

FLASHCARDS = [
    {"front": "Network Delay Time: what is the answer once you have all shortest times?", "back": "The largest one, because the last node to receive the signal sets the finish time."},
    {"front": "Network Delay Time: when do you return -1?", "back": "When fewer than n nodes were reached."},
    {"front": "Network Delay Time: Dijkstra time with a heap?", "back": "O(E log V)."},
    {"front": "Cue: 'shortest time or cost along weighted edges'", "back": "Dijkstra (non-negative weights)."},
]

RELATED = ["course-schedule", "rotting-oranges", "alien-dictionary"]

VIDEO = "EaphyqKU4PQ"

WALK = {
    "call": "network_delay_time([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2)",
    "watch": ["heap", "best", "node", "t"],
    "notes": {
        "graph[u].append((v, w))": "Adjacency list: each node lists where it can send, and how long that takes.",
        "heap = [(0, k)]": "Start at the source at time 0. The heap always gives the earliest time.",
        "t, node = heapq.heappop(heap)": "The earliest unsettled arrival is now final.",
        "if node in best": "Stale entry: a faster route already settled this node.",
        "best[node] = t": "Settle the node: nothing can reach it faster than t.",
        "heapq.heappush(heap, (t + w, nxt))": "Offer each neighbour a route through this node.",
        "return max(best.values())": "The signal finishes when the last node hears it, or -1 if one never does."
    },
}


LEETCODE = {
    "method": "networkDelayTime", "params": ["times: List[List[int]]", "n: int", "k: int"], "returns": "int", "ours": "network_delay_time",
    "examples": [["[[2,1,1],[2,3,1],[3,4,1]]", "4", "2"], ["[[1,2,1]]", "2", "1"], ["[[1,2,1]]", "2", "2"]],
}
