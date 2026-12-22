SUMMARY = "Rearrange a linked list in place from L0, L1, ..., Ln into L0, Ln, L1, Ln-1, L2, and so on, taking alternately from the front and the back. Change the links, not the values."

CUES = [
    "alternate between the front and the back",
    "in place, singly linked",
    "you cannot index backwards",
]

IDEA = "Do three small steps you already know. Find the middle with slow and fast pointers. Reverse the second half. Then weave the two halves together, one node from each in turn."

APPROACHES = [
    {"name": "Copy nodes into an array", "idea": "Store all nodes in a list, then use two indexes from the ends to relink them in the new order.", "time": "O(n)", "space": "O(n)"},
    {"name": "Find middle, reverse second half, merge", "idea": "Split at the middle with slow and fast, reverse the second half in place, then interleave the halves.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def reorder_list(head: ListNode | None) -> None:
    # Reorder in place to L0, Ln, L1, Ln-1, ... Return nothing.
    pass
'''

SOLUTION = '''def reorder_list(head: ListNode | None) -> None:
    if not head or not head.next:
        return
    # 1. find the middle
    slow, fast = head, head
    while fast.next and fast.next.next:
        slow = slow.next
        fast = fast.next.next
    # 2. reverse the second half and cut the list in two
    prev, curr = None, slow.next
    slow.next = None
    while curr:
        nxt = curr.next
        curr.next = prev
        prev, curr = curr, nxt
    # 3. weave: one node from the front half, one from the reversed half
    first, second = head, prev
    while second:
        a, b = first.next, second.next
        first.next = second
        second.next = a
        first, second = a, b
'''

TESTS = '''
def _full(head):
    out = []
    while head is not None:
        out.append(head.val)
        head = head.next
    return out


def _reorder(values):
    head = build_list(values)
    result = reorder_list(head)
    return result, to_list(head)


def _long():
    n = 100_000
    head = build_list(list(range(1, n + 1)))
    reorder_list(head)
    got = _full(head)
    want = [x for i in range(n // 2) for x in (i + 1, n - i)]
    expect(got == want, True, "100,000 nodes reordered")


CASES = [
    ("Four nodes", lambda: expect(_reorder([1, 2, 3, 4])[1], [1, 4, 2, 3], "reorder [1, 2, 3, 4]")),
    ("Five nodes", lambda: expect(_reorder([1, 2, 3, 4, 5])[1], [1, 5, 2, 4, 3], "reorder [1, 2, 3, 4, 5]")),
    ("Empty list", lambda: expect(reorder_list(None), None, "reorder_list(None)")),
    ("One node", lambda: expect(_reorder([9])[1], [9], "reorder [9]")),
    ("Two nodes", lambda: expect(_reorder([1, 2])[1], [1, 2], "reorder [1, 2]")),
    ("Three nodes", lambda: expect(_reorder([1, 2, 3])[1], [1, 3, 2], "reorder [1, 2, 3]")),
    ("Returns nothing", lambda: expect(_reorder([1, 2, 3, 4])[0], None, "return value")),
    ("Long list", _long),
]
'''

TRAPS = [
    "Not cutting the list in two before reversing. The first half still points into the reversed half and you get a cycle.",
    "Picking the wrong middle for even lengths. With fast.next and fast.next.next as the loop test, slow stops at the end of the first half, which is what you want.",
    "Saving the next pointers too late while weaving, which loses nodes. Save both before relinking.",
]

FOLLOWUPS = [
    {"q": "Why not just use an array of nodes?", "a": "It works and is easy, but costs O(n) space. The three-step version is O(1) space, which is usually the point of the question."},
    {"q": "Can you do it recursively?", "a": "Yes: relink head with the tail, then recurse on the middle. It needs O(n) stack and a way to reach the tail, so it is rarely better."},
    {"q": "Which smaller problems does this combine?", "a": "Middle of the Linked List, Reverse Linked List, and a merge of two lists that alternates."},
]

FLASHCARDS = [
    {"front": "Reorder list: what are the three steps?", "back": "Find the middle, reverse the second half, interleave the halves."},
    {"front": "Reorder list: what must you do to the first half before reversing the second?", "back": "Cut it: set slow.next = None."},
    {"front": "Reorder list: space complexity of the best approach", "back": "O(1), all pointer changes in place."},
]

RELATED = ["reverse-linked-list", "linked-list-cycle", "merge-two-sorted-lists"]

VIDEO = "S5bfdUTrKLM"

WALK = {
    "call": "h = build_list([1, 2, 3, 4, 5])\nreorder_list(h)\nto_list(h)",
    "watch": [
        "head",
        "slow",
        "fast",
        "prev",
        "curr",
        "second"
    ],
    "notes": {
        "slow, fast = head, head": "Slow and fast pointers will find the middle.",
        "while fast.next and fast.next.next": "When fast runs out, slow is at the middle.",
        "prev, curr = None, slow.next": "Reverse everything after the middle.",
        "slow.next = None": "Cut the list in two so the front half ends here.",
        "curr.next = prev": "Point this node backwards.",
        "first, second = head, prev": "One pointer per half: front half and reversed back half.",
        "a, b = first.next, second.next": "Save both next nodes before relinking.",
        "first.next = second": "Weave: front node, then back node.",
        "second.next = a": "Then the next front node."
    }
}

LEETCODE = {
    "method": "reorderList", "params": ["head: Optional[ListNode]"], "returns": "None", "ours": "reorder_list",
    "inplace": 0, "note": "Do not return anything, modify head in-place instead.",
    "examples": [["[1,2,3,4]"], ["[1,2,3,4,5]"]],
}
