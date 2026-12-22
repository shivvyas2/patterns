SUMMARY = "Given the heads of two sorted linked lists, join them into one sorted list by relinking the existing nodes, and return its head."

CUES = [
    "two sorted lists",
    "merge into one sorted list",
    "splice the nodes, do not copy",
]

IDEA = "Keep a pointer on the front of each list. Repeatedly attach the smaller front node to the result and advance that list. When one list runs out, attach the rest of the other. A dummy head node removes the special case for the first node."

APPROACHES = [
    {"name": "Collect and sort", "idea": "Put all values in an array, sort it, and build a new list.", "time": "O((m + n) log(m + n))", "space": "O(m + n)"},
    {"name": "Two pointers with a dummy node", "idea": "Compare the two fronts, link the smaller, advance it. Link the leftover list at the end.", "time": "O(m + n)", "space": "O(1)"},
]

STARTER = '''def merge_two_lists(list1: ListNode | None, list2: ListNode | None) -> ListNode | None:
    # Return the head of the merged sorted list.
    pass
'''

SOLUTION = '''def merge_two_lists(list1: ListNode | None, list2: ListNode | None) -> ListNode | None:
    dummy = tail = ListNode()
    while list1 and list2:
        if list2.val < list1.val:
            tail.next, list2 = list2, list2.next
        else:  # ties take from list1, which keeps the merge stable
            tail.next, list1 = list1, list1.next
        tail = tail.next
    tail.next = list1 or list2  # attach whichever list still has nodes
    return dummy.next
'''

TESTS = '''
def _full(head):
    out = []
    while head is not None:
        out.append(head.val)
        head = head.next
    return out


def _merge(a, b):
    return to_list(merge_two_lists(build_list(a), build_list(b)))


CASES = [
    ("Interleaved", lambda: expect(_merge([1, 2, 4], [1, 3, 4]), [1, 1, 2, 3, 4, 4], "merge [1, 2, 4] and [1, 3, 4]")),
    ("Both empty", lambda: expect(merge_two_lists(None, None), None, "merge two empty lists")),
    ("First empty", lambda: expect(_merge([], [0]), [0], "merge [] and [0]")),
    ("Second empty", lambda: expect(_merge([5, 6], []), [5, 6], "merge [5, 6] and []")),
    ("One list entirely smaller", lambda: expect(_merge([1, 2, 3], [7, 8]), [1, 2, 3, 7, 8], "no interleaving")),
    ("Negatives and duplicates", lambda: expect(_merge([-3, -3, 0], [-3, 2]), [-3, -3, -3, 0, 2], "negatives")),
    ("Long lists", lambda: expect(_full(merge_two_lists(build_list(list(range(0, 400_000, 2))), build_list(list(range(1, 400_000, 2))))) == list(range(400_000)), True, "merge two 200,000-node lists")),
]
'''

TRAPS = [
    "Forgetting to attach the leftover nodes of the longer list after the loop.",
    "Not using a dummy node, then writing special-case code for which list supplies the head.",
    "Building new nodes instead of relinking. It works but uses extra memory the problem does not need.",
]

FOLLOWUPS = [
    {"q": "Can you do it recursively?", "a": "Yes: pick the smaller head, and set its next to the merge of the rest. Clean, but O(m + n) stack depth, so long lists overflow."},
    {"q": "How would you merge k sorted lists?", "a": "Use a min-heap of the k current heads, or merge pairs in rounds (divide and conquer). Both are O(N log k)."},
    {"q": "What if the lists are sorted in descending order?", "a": "Flip the comparison. Or reverse each list first if you need ascending output."},
]

FLASHCARDS = [
    {"front": "Merge two sorted lists: why a dummy node?", "back": "It gives the result a starting point so the first node needs no special case."},
    {"front": "Merge two sorted lists: what happens after the loop?", "back": "tail.next = whichever list still has nodes."},
    {"front": "Merge two sorted lists: time and space", "back": "O(m + n) time, O(1) extra space by relinking."},
]

RELATED = ["merge-k-sorted-lists", "reverse-linked-list", "add-two-numbers"]

VIDEO = "XIdigk956u0"

WALK = {
    "call": "to_list(merge_two_lists(build_list([1, 2, 4]), build_list([1, 3, 4])))",
    "watch": [
        "list1",
        "list2",
        "dummy"
    ],
    "notes": {
        "dummy = tail = ListNode()": "A placeholder head, so the first append is not a special case.",
        "while list1 and list2": "Compare fronts while both lists have nodes.",
        "if list2.val < list1.val": "Take the smaller front node.",
        "tail.next, list2 = list2, list2.next": "Link the node from list2 and step list2 forward.",
        "tail.next, list1 = list1, list1.next": "Link the node from list1 and step list1 forward.",
        "tail = tail.next": "The tail moves to the node just added.",
        "tail.next = list1 or list2": "One list ran out, so the rest of the other is already sorted: link it whole.",
        "return dummy.next": "Skip the placeholder."
    }
}

LEETCODE = {
    "method": "mergeTwoLists", "params": ["list1: Optional[ListNode]", "list2: Optional[ListNode]"], "returns": "Optional[ListNode]", "ours": "merge_two_lists",
    "examples": [["[1,2,4]", "[1,3,4]"], ["[]", "[]"], ["[]", "[0]"]],
}
