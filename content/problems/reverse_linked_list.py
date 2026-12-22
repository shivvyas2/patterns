SUMMARY = "Reverse a singly linked list so the last node becomes the head, and return the new head."

CUES = [
    "reverse the direction of links",
    "singly linked list, one pass",
    "in place, O(1) extra space",
]

IDEA = "Walk the list and flip each node's next pointer to point at the node before it. Keep a prev pointer, and save the next node before you overwrite the link so you do not lose the rest of the list."

APPROACHES = [
    {"name": "Copy values into a list", "idea": "Read all values into an array, then write them back in reverse order (or build new nodes).", "time": "O(n)", "space": "O(n)"},
    {"name": "Iterative pointer flip", "idea": "Hold prev and curr. For each node: save curr.next, point curr.next at prev, then step both forward.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def reverse_list(head: ListNode | None) -> ListNode | None:
    # Return the head of the reversed list.
    pass
'''

SOLUTION = '''def reverse_list(head: ListNode | None) -> ListNode | None:
    prev = None
    curr = head
    while curr:
        nxt = curr.next  # save before we overwrite it
        curr.next = prev
        prev, curr = curr, nxt
    return prev  # prev is the old tail, the new head
'''

TESTS = '''
def _full(head):
    out = []
    while head is not None:
        out.append(head.val)
        head = head.next
    return out


def _rev(values):
    return to_list(reverse_list(build_list(values)))


CASES = [
    ("Five nodes", lambda: expect(_rev([1, 2, 3, 4, 5]), [5, 4, 3, 2, 1], "reverse [1, 2, 3, 4, 5]")),
    ("Two nodes", lambda: expect(_rev([1, 2]), [2, 1], "reverse [1, 2]")),
    ("One node", lambda: expect(_rev([7]), [7], "reverse [7]")),
    ("Empty list", lambda: expect(reverse_list(None), None, "reverse_list(None)")),
    ("Duplicates and negatives", lambda: expect(_rev([3, -1, 3, 0]), [0, 3, -1, 3], "reverse [3, -1, 3, 0]")),
    ("Very long list", lambda: expect(_full(reverse_list(build_list(list(range(200_000))))) == list(range(199_999, -1, -1)), True, "reverse 200,000 nodes")),
]
'''

TRAPS = [
    "Overwriting curr.next before saving it, which loses the rest of the list.",
    "Returning curr (which is None at the end) instead of prev.",
    "Forgetting that the old head must end up pointing at None. Starting prev as None handles that.",
]

FOLLOWUPS = [
    {"q": "Can you do it recursively?", "a": "Yes: reverse the rest of the list, then make head.next.next = head and head.next = None. It uses O(n) call stack, so it can overflow on long lists."},
    {"q": "How would you reverse only positions left to right?", "a": "Walk to the node before left, reverse the next (right - left + 1) nodes with the same flip, then reconnect both ends. Use a dummy node for the left = 1 case."},
    {"q": "How would you reverse in groups of k?", "a": "Check k nodes exist, reverse that group, link it to the result of the rest, and repeat. Leave a short final group as it is."},
]

FLASHCARDS = [
    {"front": "Reverse linked list: what three pointers do you keep?", "back": "prev, curr, and a saved next."},
    {"front": "Reverse linked list: what must you do before curr.next = prev?", "back": "Save curr.next, or you lose the rest of the list."},
    {"front": "Reverse linked list: what do you return?", "back": "prev, the last node visited."},
]

RELATED = ["reorder-list", "merge-two-sorted-lists", "linked-list-cycle"]

VIDEO = "G0_I-ZF0S38"

WALK = {
    "call": "to_list(reverse_list(build_list([1, 2, 3, 4])))",
    "watch": ["prev", "curr", "nxt"],
    "notes": {
        "prev = None": "The reversed part starts empty.",
        "nxt = curr.next": "Save the rest of the list before cutting the link.",
        "curr.next = prev": "Point this node backwards, onto the reversed part.",
        "prev, curr = curr, nxt": "Step forward: the reversed part grew by one node.",
        "return prev": "When curr runs off the end, prev is the new head.",
    },
}

LEETCODE = {
    "method": "reverseList",
    "params": ["head: Optional[ListNode]"],
    "returns": "Optional[ListNode]",
    "ours": "reverse_list",
    "examples": [["[1,2,3,4,5]"], ["[1,2]"], ["[]"]],
}
