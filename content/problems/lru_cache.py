SUMMARY = "Build a fixed-size cache with get and put that both run in constant time. When it is full, putting a new key throws out the key that was used least recently."

CUES = [
    "get and put in O(1)",
    "evict the least recently used",
    "a fixed capacity",
]

IDEA = "A dictionary finds a key in O(1); a doubly linked list keeps keys in order of use and can move or remove any node in O(1). Together: the dictionary points at list nodes, the most recent use goes to the front, and eviction takes from the back."

APPROACHES = [
    {"name": "Dictionary plus a list of keys", "idea": "Keep keys in a Python list in order of use; moving a key means removing it from the middle.", "time": "O(n) per call", "space": "O(capacity)"},
    {"name": "Dictionary plus doubly linked list", "idea": "Dictionary maps key to node; sentinel head and tail make moving and removing nodes O(1).", "time": "O(1) per call", "space": "O(capacity)"},
]

STARTER = '''class LRUCache:
    def __init__(self, capacity: int):
        pass

    def get(self, key: int) -> int:
        # Return the value, or -1 if the key is missing. Counts as a use.
        pass

    def put(self, key: int, value: int) -> None:
        # Insert or update. If over capacity, remove the least recently used key.
        pass
'''

SOLUTION = '''class _Node:
    __slots__ = ("key", "val", "prev", "next")

    def __init__(self, key=0, val=0):
        self.key, self.val = key, val
        self.prev = self.next = None


class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.nodes = {}
        self.head, self.tail = _Node(), _Node()  # sentinels: head.next is newest
        self.head.next, self.tail.prev = self.tail, self.head

    def _unlink(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def _push_front(self, node):
        node.prev, node.next = self.head, self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        node = self.nodes.get(key)
        if node is None:
            return -1
        self._unlink(node)
        self._push_front(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        node = self.nodes.get(key)
        if node is not None:
            node.val = value
            self._unlink(node)
        else:
            node = _Node(key, value)
            self.nodes[key] = node
            if len(self.nodes) > self.capacity:
                oldest = self.tail.prev
                self._unlink(oldest)
                del self.nodes[oldest.key]
        self._push_front(node)
'''

TESTS = '''
def _run(capacity, ops):
    cache, out = LRUCache(capacity), []
    for op in ops:
        if op[0] == "get":
            out.append(cache.get(op[1]))
        else:
            cache.put(op[1], op[2])
    return out


def _many():
    cache = LRUCache(1000)
    for i in range(50_000):
        cache.put(i, i)
    expect([cache.get(48_999), cache.get(49_000), cache.get(49_999)], [-1, 49_000, 49_999], "gets after 50,000 puts")


CASES = [
    ("The usual example", lambda: expect(_run(2, [("put", 1, 1), ("put", 2, 2), ("get", 1), ("put", 3, 3), ("get", 2), ("put", 4, 4), ("get", 1), ("get", 3), ("get", 4)]), [1, -1, -1, 3, 4], "gets")),
    ("A get counts as a use", lambda: expect(_run(2, [("put", 1, 1), ("put", 2, 2), ("get", 1), ("put", 3, 3), ("get", 1), ("get", 2)]), [1, 1, -1], "gets")),
    ("Updating a key doesn't evict", lambda: expect(_run(2, [("put", 1, 1), ("put", 2, 2), ("put", 1, 10), ("get", 1), ("get", 2)]), [10, 2], "gets")),
    ("Capacity of one", lambda: expect(_run(1, [("put", 1, 1), ("put", 2, 2), ("get", 1), ("get", 2)]), [-1, 2], "gets")),
    ("Missing key", lambda: expect(_run(3, [("get", 7)]), [-1], "gets")),
    ("Many operations stay fast", _many),
]
'''

TRAPS = [
    "Forgetting that get also moves the key to the front.",
    "Updating an existing key's value without moving it, or evicting when the key was already there.",
    "Without sentinel head and tail nodes, every unlink needs special cases for the ends.",
]

FOLLOWUPS = [
    {"q": "Can you do it with the standard library?", "a": "Yes: collections.OrderedDict with move_to_end(key) on use and popitem(last=False) to evict. Say so, then show you can build the list yourself."},
    {"q": "How would you make it safe for many threads?", "a": "One lock around get and put is simplest; for more throughput, split keys into shards, each with its own lock and list."},
    {"q": "What changes for least frequently used (LFU)?", "a": "Track a use count per key and a list per count, plus the current minimum count, to stay O(1)."},
]

FLASHCARDS = [
    {"front": "LRU cache: which two structures, and why each?", "back": "A dictionary for O(1) lookup, a doubly linked list for O(1) reordering and eviction."},
    {"front": "LRU cache: what do the sentinel nodes buy you?", "back": "No special cases for an empty list or the first and last node."},
    {"front": "LRU cache: why does each node store its key?", "back": "So that when the oldest node is evicted you can delete its key from the dictionary."},
]

RELATED = ["min-stack", "implement-trie", "find-median-from-data-stream"]

VIDEO = "7ABFKPK2hD4"

WALK = {
    "call": "c = LRUCache(2)\nc.put(1, 1)\nc.put(2, 2)\nc.get(1)\nc.put(3, 3)\nc.get(2)",
    "view": "def newest_first(cache):\n    out, node = [], cache.head.next\n    while node is not cache.tail:\n        out.append(node.key)\n        node = node.next\n    return out\n",
    "watch": ["key", "recent = newest_first(self)", "stored = sorted(self.nodes)"],
    "notes": {
        "self.nodes = {}": "Key to list node: finds any entry in O(1).",
        "self.head, self.tail = _Node(), _Node()": "Two dummy nodes, so adding and removing never needs a special case.",
        "node.prev.next, node.next.prev": "Unlink: the neighbours point at each other.",
        "node.prev, node.next = self.head, self.head.next": "Insert right after head: this is now the newest.",
        "return -1": "Not in the cache.",
        "return node.val": "A read counts as a use, so the node moved to the front first.",
        "if len(self.nodes) > self.capacity": "Over capacity: something has to go.",
        "oldest = self.tail.prev": "The node just before tail is the least recently used.",
        "del self.nodes[oldest.key]": "Remove it from the dictionary too; that's why nodes store their key.",
    },
}

LEETCODE = {
    "design": "LRUCache",
    "methods": {"__init__": ["capacity: int"], "get": ["key: int"], "put": ["key: int", "value: int"]},
    "returns": {"get": "int", "put": "None"},
    "examples": [['["LRUCache","put","put","get","put","get","put","get","get","get"]',
                  "[[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]"]],
}
