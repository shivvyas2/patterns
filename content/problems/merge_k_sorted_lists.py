SUMMARY = "Given a list of k sorted linked lists, merge them all into one sorted linked list and return its head."

CUES = [
    "k sorted lists",
    "merge into one",
    "always need the smallest of several heads",
]

IDEA = "At every step you need the smallest of the k current front nodes. A min-heap gives it in O(log k). Push each list's head, pop the smallest, attach it, and push that node's next."

APPROACHES = [
    {"name": "Merge one list at a time", "idea": "Merge list 1 with list 2, then the result with list 3, and so on. Early nodes get copied past many times.", "time": "O(N * k)", "space": "O(1)"},
    {"name": "Min-heap of the current heads", "idea": "Keep the front node of each list in a heap. Pop the smallest, link it, push its successor.", "time": "O(N log k)", "space": "O(k)"},
    {"name": "Divide and conquer", "idea": "Merge the lists in pairs, then merge the results in pairs, until one list is left. Same time, no heap.", "time": "O(N log k)", "space": "O(1) beyond recursion"},
]

STARTER = '''def merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:
    # Merge all the sorted lists into one sorted list and return its head.
    pass
'''

SOLUTION = '''import heapq


def merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:
    heap = []
    for i, node in enumerate(lists):
        if node:
            heap.append((node.val, i, node))  # i breaks ties so nodes are never compared
    heapq.heapify(heap)
    dummy = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next
'''

TESTS = '''
def _full(head):
    out = []
    while head is not None:
        out.append(head.val)
        head = head.next
    return out


def _merge(lists):
    return to_list(merge_k_lists([build_list(v) for v in lists]))


def _big():
    k, per = 1000, 100
    lists = [build_list([j * k + i for j in range(per)]) for i in range(k)]
    expect(_full(merge_k_lists(lists)) == list(range(k * per)), True, "1,000 lists of 100 nodes")


CASES = [
    ("Three lists", lambda: expect(_merge([[1, 4, 5], [1, 3, 4], [2, 6]]), [1, 1, 2, 3, 4, 4, 5, 6], "merge three lists")),
    ("No lists", lambda: expect(merge_k_lists([]), None, "merge_k_lists([])")),
    ("One empty list", lambda: expect(merge_k_lists([None]), None, "merge_k_lists([None])")),
    ("Some lists empty", lambda: expect(_merge([[], [2, 3], [], [1]]), [1, 2, 3], "empty lists mixed in")),
    ("A single list", lambda: expect(_merge([[1, 2, 3]]), [1, 2, 3], "one list")),
    ("Duplicates across lists", lambda: expect(_merge([[2, 2], [2], [2, 2, 2]]), [2, 2, 2, 2, 2, 2], "all equal")),
    ("Negatives", lambda: expect(_merge([[-5, -1], [-3, 0], [-4]]), [-5, -4, -3, -1, 0], "negatives")),
    ("Many lists, many nodes", _big),
]
'''

TRAPS = [
    "Pushing (value, node) into the heap. When two values tie, Python compares the nodes and raises an error. Add a unique index between them.",
    "Pushing None or an empty list's head onto the heap. Skip empty lists up front.",
    "Merging one list into the running result one by one. The first lists are walked again and again, which makes it O(N * k).",
]

FOLLOWUPS = [
    {"q": "What is the complexity, and why log k?", "a": "N total nodes, each pushed and popped once from a heap of at most k items, so O(N log k)."},
    {"q": "How else could you get O(N log k)?", "a": "Divide and conquer: merge lists in pairs using the two-list merge. Each round halves the number of lists, giving log k rounds of O(N) work."},
    {"q": "What if the lists are too big for memory or arrive as streams?", "a": "The heap only needs one current element per stream, so the same approach works with k open files or iterators."},
]

FLASHCARDS = [
    {"front": "Merge k sorted lists: what goes in the heap?", "back": "The current front node of each list, as (value, list index, node)."},
    {"front": "Merge k sorted lists: why the extra index in the tuple?", "back": "To break ties so Python never compares two nodes."},
    {"front": "Merge k sorted lists: time complexity", "back": "O(N log k) for N total nodes."},
    {"front": "Merge k sorted lists: the heap-free alternative", "back": "Divide and conquer: merge pairs of lists in rounds."},
]

RELATED = ["merge-two-sorted-lists", "median-of-two-sorted-arrays", "find-median-from-data-stream"]

VIDEO = "q5a5OiGbT6Q"

WALK = {
    "call": "to_list(merge_k_lists([build_list([1, 4]), build_list([1, 3]), build_list([2, 6])]))",
    "watch": [
        "node",
        "queued = [(v, i) for v, i, _ in heap]",
        "dummy"
    ],
    "notes": {
        "heap.append((node.val, i, node))": "Put the first node of each list in the heap.",
        "heapq.heapify(heap)": "Arrange so the smallest front node is on top.",
        "while heap": "As long as some list still has nodes.",
        "_, i, node = heapq.heappop(heap)": "Take the smallest front node among all lists.",
        "tail.next = node": "Append it to the result.",
        "if node.next": "Does that list have more nodes?",
        "heapq.heappush(heap, (node.next.val, i, node.next))": "Its next node becomes that list's new front."
    }
}

LEETCODE = {
    "method": "mergeKLists", "params": ["lists: List[Optional[ListNode]]"], "returns": "Optional[ListNode]", "ours": "merge_k_lists",
    "examples": [["[[1,4,5],[1,3,4],[2,6]]"], ["[]"], ["[[]]"]],
}
