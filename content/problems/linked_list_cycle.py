SUMMARY = "Given the head of a linked list, say whether following next pointers ever loops back to a node already visited."

CUES = [
    "does the list loop back",
    "detect a cycle",
    "O(1) extra space",
]

IDEA = "Move two pointers: slow by one step, fast by two. If there is a cycle, fast eventually laps slow and they meet. If there is none, fast reaches the end of the list."

APPROACHES = [
    {"name": "Remember visited nodes", "idea": "Put each node in a set; if you see one again, there is a cycle.", "time": "O(n)", "space": "O(n)"},
    {"name": "Slow and fast pointers", "idea": "Slow moves one step and fast moves two. They meet if and only if there is a cycle.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def has_cycle(head: ListNode | None) -> bool:
    # Return True if the list contains a cycle.
    pass
'''

SOLUTION = '''def has_cycle(head: ListNode | None) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
'''

TESTS = '''
def _nodes(values):
    head = build_list(values)
    out, node = [], head
    while node:
        out.append(node)
        node = node.next
    return head, out


def _make(values, link_to):
    # Link the tail back to the node at index link_to, or leave it open if link_to is None.
    head, nodes = _nodes(values)
    if link_to is not None:
        nodes[-1].next = nodes[link_to]
    return head


CASES = [
    ("Tail links back to the middle", lambda: expect(has_cycle(_make([3, 2, 0, -4], 1)), True, "cycle back to index 1")),
    ("Tail links back to the head", lambda: expect(has_cycle(_make([1, 2], 0)), True, "cycle back to index 0")),
    ("One node pointing at itself", lambda: expect(has_cycle(_make([1], 0)), True, "self loop")),
    ("One node, no cycle", lambda: expect(has_cycle(_make([1], None)), False, "single node")),
    ("Empty list", lambda: expect(has_cycle(None), False, "has_cycle(None)")),
    ("Plain list, no cycle", lambda: expect(has_cycle(_make([1, 2, 3, 4, 5], None)), False, "no cycle")),
    ("Long list with a cycle at the very end", lambda: expect(has_cycle(_make(list(range(200_000)), 199_998)), True, "200,000 nodes, loop of two")),
    ("Long list, no cycle", lambda: expect(has_cycle(_make(list(range(200_000)), None)), False, "200,000 nodes, no loop")),
]
'''

TRAPS = [
    "Checking only fast.next.next without first checking fast.next. When the list has an odd length, that raises an error on None.",
    "Comparing values instead of nodes. Two different nodes can hold the same value; compare with is.",
    "Starting slow and fast at different places and then checking equality before the first move, which makes a one-node list look like a cycle.",
]

FOLLOWUPS = [
    {"q": "How do you find where the cycle starts?", "a": "After slow and fast meet, put one pointer back at the head and move both one step at a time. They meet at the start of the cycle (Linked List Cycle II)."},
    {"q": "How do you find the length of the cycle?", "a": "After they meet, keep one pointer still and move the other until it returns, counting steps."},
    {"q": "Why do the pointers always meet inside a cycle?", "a": "Each step the gap between them shrinks by one, so it must reach zero; fast cannot jump over slow."},
]

FLASHCARDS = [
    {"front": "Cycle detection: what are the two pointers?", "back": "Slow moves 1 step, fast moves 2 steps."},
    {"front": "Cycle detection: loop condition and why", "back": "while fast and fast.next, so fast.next.next never touches None."},
    {"front": "Cycle detection: why do they always meet?", "back": "The gap shrinks by one each step, so it hits zero."},
    {"front": "Cycle detection: space cost versus a visited set", "back": "O(1) instead of O(n)."},
]

RELATED = ["reverse-linked-list", "reorder-list", "remove-nth-node-from-end-of-list"]

VIDEO = "gBTe7lFR3vc"

WALK = {
    "call": "a = build_list([3, 2, 0, -4])\nend = a\nwhile end.next:\n    end = end.next\nend.next = a.next\nhas_cycle(a)",
    "watch": [
        "slow",
        "fast"
    ],
    "notes": {
        "slow = fast = head": "Two walkers start together.",
        "while fast and fast.next": "If fast reaches the end, the list has no cycle.",
        "slow = slow.next": "Slow moves one step.",
        "fast = fast.next.next": "Fast moves two steps, so inside a loop it gains one step per round.",
        "if slow is fast": "They can only meet inside a cycle.",
        "return True": "They met, so there is a cycle.",
        "return False": "Fast fell off the end, so no cycle."
    }
}

LEETCODE = {
    "method": "hasCycle",
    "params": ["head: Optional[ListNode]"],
    "returns": "bool",
    "ours": "has_cycle",
    "argnames": ["head", "pos"],
    "examples": [["[3,2,0,-4]", "1"], ["[1,2]", "0"], ["[1]", "-1"]],
    "driver": (
        "def drive(ns, args):\n"
        "    values, pos = args\n"
        "    head = ns['build_list'](values)\n"
        "    if pos >= 0 and head:\n"
        "        tail, target, i = head, None, 0\n"
        "        node = head\n"
        "        while node:\n"
        "            if i == pos:\n"
        "                target = node\n"
        "            tail, node, i = node, node.next, i + 1\n"
        "        tail.next = target\n"
        "    return ns['Solution']().hasCycle(head)\n"
    ),
}
