SUMMARY = "Given a list of points on a plane and a number k, return the k points closest to the origin (0, 0). The answer may be in any order."

CUES = [
    "k closest",
    "distance to a fixed point",
    "any order is fine",
]

IDEA = "Compare squared distances, x*x + y*y, so you never need a square root. Keep a max-heap of size k holding the closest points so far; when a new point is closer than the farthest one in the heap, swap them."

APPROACHES = [
    {"name": "Sort by distance, take the first k", "idea": "Sort all points by squared distance and slice the first k.", "time": "O(n log n)", "space": "O(n)"},
    {"name": "Max-heap of size k", "idea": "Keep the k closest in a max-heap keyed on distance. A new point replaces the heap's top only if it is closer.", "time": "O(n log k)", "space": "O(k)"},
]

STARTER = '''def k_closest(points: list[list[int]], k: int) -> list[list[int]]:
    # Return the k points nearest to (0, 0), in any order.
    pass
'''

SOLUTION = '''import heapq


def k_closest(points: list[list[int]], k: int) -> list[list[int]]:
    heap = []  # max-heap of the k closest: store negative distance
    for x, y in points:
        dist = x * x + y * y  # no square root needed to compare
        if len(heap) < k:
            heapq.heappush(heap, (-dist, x, y))
        elif -dist > heap[0][0]:  # closer than the farthest we are keeping
            heapq.heapreplace(heap, (-dist, x, y))
    return [[x, y] for _, x, y in heap]
'''

TESTS = '''
def _large():
    points = [[(i * 37) % 2001 - 1000, (i * 91) % 2003 - 1000] for i in range(50000)]
    k = 100
    got = k_closest(points, k)
    dists = sorted(x * x + y * y for x, y in got)
    want = sorted(x * x + y * y for x, y in points)[:k]
    expect(dists, want, "distances of the 100 closest of 50,000 points")


CASES = [
    ("One closest point", lambda: expect(sorted(k_closest([[1, 3], [-2, 2]], 1)), [[-2, 2]], "k_closest([[1, 3], [-2, 2]], 1)")),
    ("Two of three", lambda: expect(sorted(k_closest([[3, 3], [5, -1], [-2, 4]], 2)), [[-2, 4], [3, 3]], "k_closest([[3, 3], [5, -1], [-2, 4]], 2)")),
    ("A point at the origin", lambda: expect(sorted(k_closest([[0, 0], [1, 1]], 1)), [[0, 0]], "k_closest([[0, 0], [1, 1]], 1)")),
    ("k is all the points", lambda: expect(sorted(k_closest([[2, 2], [1, 0]], 2)), [[1, 0], [2, 2]], "k_closest([[2, 2], [1, 0]], 2)")),
    ("One point", lambda: expect(sorted(k_closest([[5, -5]], 1)), [[5, -5]], "k_closest([[5, -5]], 1)")),
    ("Duplicate points", lambda: expect(sorted(k_closest([[1, 1], [1, 1], [5, 5]], 2)), [[1, 1], [1, 1]], "k_closest([[1, 1], [1, 1], [5, 5]], 2)")),
    ("Negative coordinates", lambda: expect(sorted(k_closest([[-10, -10], [-1, -2], [4, 0], [-3, 3]], 2)), [[-1, -2], [4, 0]], "k_closest with negatives")),
    ("Large input", _large),
]
'''

TRAPS = [
    "Taking a square root. It is slow, can introduce float error, and isn't needed to compare distances.",
    "Using a min-heap of size k. To drop the farthest point you need a max-heap, which in Python means negating the distance.",
    "Sorting by x and y separately instead of by x*x + y*y.",
]

FOLLOWUPS = [
    {"q": "Can you do better than O(n log k)?", "a": "Quickselect on the squared distances finds the k-th smallest in O(n) on average and partitions the answer into the first k slots."},
    {"q": "What if the points arrive as a stream?", "a": "Keep the same size-k max-heap. Each new point costs O(log k) and the heap always holds the current k closest."},
    {"q": "What if the target is not the origin?", "a": "Use (x - tx)^2 + (y - ty)^2 as the key. Nothing else changes."},
]

FLASHCARDS = [
    {"front": "K closest: why squared distance?", "back": "It orders points the same way as real distance without a square root."},
    {"front": "K closest: which heap and size?", "back": "A max-heap of size k, so its top is the farthest of the k kept."},
    {"front": "K closest: how to get a max-heap in Python?", "back": "Push the negated key onto heapq's min-heap."},
]

RELATED = ["kth-largest-element-in-an-array", "find-median-from-data-stream", "implement-trie"]


WALK = {'call': 'k_closest([[3, 3], [5, -1], [-2, 4], [1, 1]], 2)',
 'watch': ['points', 'x', 'y', 'dist', 'heap'],
 'notes': {'heap = []': 'A max-heap of the k closest. Python only has min-heaps, so distances are stored negated.',
           'dist = x * x + y * y': 'Squared distance gives the same order, so skip the square root.',
           'heapq.heappush(heap, (-dist, x, y))': 'Fewer than k points so far: keep it.',
           'elif -dist > heap[0][0]:': 'heap[0] is the farthest point we keep. This one is closer than it.',
           'heapq.heapreplace(heap, (-dist, x, y))': 'Swap the farthest out for the new point.',
           'return [[x, y] for _, x, y in heap]': 'Whatever is left is the k closest.'}}

VIDEO = 'rI2EBUEMfTk'


LEETCODE = {
    "method": "kClosest",
    "params": ["points: List[List[int]]", "k: int"],
    "returns": "List[List[int]]",
    "ours": "k_closest",
    "order": "any",
    "examples": [["[[1,3],[-2,2]]", "1"], ["[[3,3],[5,-1],[-2,4]]", "2"]],
}
