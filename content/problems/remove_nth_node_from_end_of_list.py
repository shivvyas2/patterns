SUMMARY = "Remove the n-th node counted from the end of a linked list, and return the head of the list. Try to do it in one pass."

CUES = [
    "n-th from the end",
    "one pass over a singly linked list",
    "you do not know the length up front",
]

IDEA = "Start two pointers on a dummy node in front of the head. Move the fast one n + 1 steps ahead, then move both together until fast falls off the end. Now slow sits just before the node to delete, so skip it. The dummy node handles removing the head."

APPROACHES = [
    {"name": "Two passes", "idea": "Count the length first, then walk length - n steps and unlink the next node.", "time": "O(L)", "space": "O(1)"},
    {"name": "Two pointers with a gap", "idea": "Keep fast n steps ahead of slow. When fast reaches the end, slow is right before the target.", "time": "O(L), one pass", "space": "O(1)"},
]

STARTER = '''def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:
    # Remove the n-th node from the end and return the head.
    pass
'''

SOLUTION = '''def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:
    dummy = ListNode(0, head)  # lets us delete the real head without a special case
    slow = fast = dummy
    for _ in range(n + 1):  # open a gap of n nodes between slow and the target
        fast = fast.next
    while fast:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next
'''

TESTS = '''
def _full(head):
    out = []
    while head is not None:
        out.append(head.val)
        head = head.next
    return out


def _remove(values, n):
    return to_list(remove_nth_from_end(build_list(values), n))


CASES = [
    ("Middle node", lambda: expect(_remove([1, 2, 3, 4, 5], 2), [1, 2, 3, 5], "remove 2nd from end of [1, 2, 3, 4, 5]")),
    ("Last node", lambda: expect(_remove([1, 2, 3], 1), [1, 2], "remove 1st from end of [1, 2, 3]")),
    ("The head", lambda: expect(_remove([1, 2, 3], 3), [2, 3], "remove 3rd from end of [1, 2, 3]")),
    ("Only node", lambda: expect(remove_nth_from_end(build_list([1]), 1), None, "remove from [1]")),
    ("Two nodes, remove head", lambda: expect(_remove([1, 2], 2), [2], "remove 2nd from end of [1, 2]")),
    ("Two nodes, remove tail", lambda: expect(_remove([1, 2], 1), [1], "remove 1st from end of [1, 2]")),
    ("Duplicates remove by position", lambda: expect(_remove([5, 5, 5, 5], 2), [5, 5, 5], "remove by position")),
    ("Long list", lambda: expect(_full(remove_nth_from_end(build_list(list(range(200_000))), 100_000)) == list(range(100_000)) + list(range(100_001, 200_000)), True, "remove middle of 200,000 nodes")),
]
'''

TRAPS = [
    "Removing the head. Without a dummy node, slow has no node before it and the code needs a special case.",
    "Off by one in the gap. Slow must stop one node before the target, so fast starts n + 1 steps ahead of slow (from the dummy).",
    "Deleting by value. The list can hold duplicates, so remove the node at the position, not the first node with that value.",
]

FOLLOWUPS = [
    {"q": "Why does the gap trick work?", "a": "The two pointers stay n + 1 nodes apart. When fast is past the last node, slow is exactly n + 1 nodes from the end, which is the node before the target."},
    {"q": "What if n can be larger than the list?", "a": "Check while advancing fast: if it becomes None before n steps, n is too big, so return the list unchanged (or raise)."},
    {"q": "How would you return the n-th node from the end instead of deleting it?", "a": "Same gap with no dummy: advance fast n steps, then move both until fast is None. Slow is on the n-th from the end."},
]

FLASHCARDS = [
    {"front": "Remove n-th from end: why a dummy node?", "back": "So removing the head needs no special case."},
    {"front": "Remove n-th from end: how far ahead does fast start?", "back": "n + 1 steps ahead of slow, with both beginning at the dummy."},
    {"front": "Remove n-th from end: where is slow when fast is None?", "back": "On the node just before the one to delete."},
    {"front": "Cue: 'n-th from the end, one pass'", "back": "Two pointers with a fixed gap."},
]

RELATED = ["linked-list-cycle", "reorder-list", "reverse-linked-list"]

VIDEO = "XVuQxVej6y8"

WALK = {
    "call": "to_list(remove_nth_from_end(build_list([1, 2, 3, 4, 5]), 2))",
    "watch": [
        "dummy",
        "slow",
        "fast"
    ],
    "notes": {
        "dummy = ListNode(0, head)": "A placeholder before the head, so removing the first node works too.",
        "slow = fast = dummy": "Both pointers start at the placeholder.",
        "for _ in range(n + 1)": "Move fast ahead so the gap to slow is n nodes plus one.",
        "while fast:": "Move both together until fast falls off the end.",
        "slow = slow.next": "Slow follows fast at a fixed distance.",
        "slow.next = slow.next.next": "Slow is just before the target, so skip over the target.",
        "return dummy.next": "The real head, even if it was removed."
    }
}

LEETCODE = {
    "method": "removeNthFromEnd", "params": ["head: Optional[ListNode]", "n: int"], "returns": "Optional[ListNode]", "ours": "remove_nth_from_end",
    "examples": [["[1,2,3,4,5]", "2"], ["[1]", "1"], ["[1,2]", "1"]],
}
