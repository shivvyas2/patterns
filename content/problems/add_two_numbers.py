SUMMARY = "Two non-negative numbers are stored as linked lists of digits, least significant digit first. Add them and return the sum in the same form."

CUES = [
    "digits stored in reverse order",
    "add two numbers that do not fit in an int",
    "carry from one digit to the next",
]

IDEA = "Because the lowest digit comes first, you can add the way you do on paper: walk both lists together, add the two digits plus the carry, keep the last digit, and carry the rest. Keep going while either list or a carry remains. A dummy head keeps the output building simple."

APPROACHES = [
    {"name": "Convert to integers", "idea": "Turn each list into an integer, add, and rebuild a list. Simple in Python, but it is the thing the problem is meant to avoid and it fails in languages with fixed-size integers.", "time": "O(m + n)", "space": "O(m + n)"},
    {"name": "Digit by digit with a carry", "idea": "Walk both lists, sum = a + b + carry, append sum % 10, carry = sum // 10.", "time": "O(max(m, n))", "space": "O(1) beyond the output"},
]

STARTER = '''def add_two_numbers(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:
    # Digits are stored least significant first. Return the sum in the same form.
    pass
'''

SOLUTION = '''def add_two_numbers(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:
    dummy = tail = ListNode()
    carry = 0
    while l1 or l2 or carry:  # a leftover carry still needs a node
        total = carry
        if l1:
            total += l1.val
            l1 = l1.next
        if l2:
            total += l2.val
            l2 = l2.next
        carry, digit = divmod(total, 10)
        tail.next = ListNode(digit)
        tail = tail.next
    return dummy.next
'''

TESTS = '''
def _full(head):
    out = []
    while head is not None:
        out.append(head.val)
        head = head.next
    return out


def _add(a, b):
    return to_list(add_two_numbers(build_list(a), build_list(b)))


CASES = [
    ("Carry across digits", lambda: expect(_add([2, 4, 3], [5, 6, 4]), [7, 0, 8], "342 + 465")),
    ("Both zero", lambda: expect(_add([0], [0]), [0], "0 + 0")),
    ("Final carry adds a node", lambda: expect(_add([9, 9, 9, 9, 9, 9, 9], [9, 9, 9, 9]), [8, 9, 9, 9, 0, 0, 0, 1], "9999999 + 9999")),
    ("Different lengths", lambda: expect(_add([1], [9, 9]), [0, 0, 1], "1 + 99")),
    ("One number is zero", lambda: expect(_add([5, 6], [0]), [5, 6], "65 + 0")),
    ("Single digits that carry", lambda: expect(_add([5], [5]), [0, 1], "5 + 5")),
    ("Does not need an int", lambda: expect(_full(add_two_numbers(build_list([1] * 50_000), build_list([9] * 50_000))) == [0] + [1] * 49_999 + [1], True, "50,000 digit numbers")),
]
'''

TRAPS = [
    "Dropping the final carry. 5 + 5 needs a second node for the 1, so the loop must continue while carry is non-zero.",
    "Stopping when the shorter list ends. Treat a missing digit as 0 and keep going until both lists and the carry are done.",
    "Reversing the lists first. They are already least significant first, which is exactly what makes digit-by-digit addition easy.",
]

FOLLOWUPS = [
    {"q": "What if the digits are stored most significant first (Add Two Numbers II)?", "a": "Push each list's digits onto a stack, then pop to add from the least significant end, building the result by prepending nodes. Or reverse both lists first."},
    {"q": "Why not convert to an integer?", "a": "In Python it works, but in most languages the numbers overflow, and the interviewer wants to see the carry logic."},
    {"q": "How would you subtract instead?", "a": "Same walk with a borrow instead of a carry, after making sure the larger number is first."},
]

FLASHCARDS = [
    {"front": "Add Two Numbers: why is the reverse order convenient?", "back": "You start at the least significant digit, exactly where addition starts."},
    {"front": "Add Two Numbers: loop condition", "back": "While l1 or l2 or carry is non-zero."},
    {"front": "Add Two Numbers: how to get the digit and the new carry", "back": "carry, digit = divmod(l1_digit + l2_digit + carry, 10)."},
]

RELATED = ["merge-two-sorted-lists", "reverse-linked-list", "remove-nth-node-from-end-of-list"]

VIDEO = "wgFPrzTjm7s"

WALK = {
    "call": "to_list(add_two_numbers(build_list([9, 9]), build_list([1])))",
    "watch": [
        "l1",
        "l2",
        "carry",
        "total",
        "dummy"
    ],
    "notes": {
        "dummy = tail = ListNode()": "A placeholder head for the result.",
        "while l1 or l2 or carry": "Keep going while either list has digits or a carry is left.",
        "total = carry": "Start from the carry of the last column.",
        "total += l1.val": "Add the digit from l1 if it still has one.",
        "l1 = l1.next": "Move on to the next digit.",
        "carry, digit = divmod(total, 10)": "The tens part carries over, the ones part is this digit.",
        "tail.next = ListNode(digit)": "Append the digit to the result.",
        "return dummy.next": "Skip the placeholder."
    }
}

LEETCODE = {
    "method": "addTwoNumbers", "params": ["l1: Optional[ListNode]", "l2: Optional[ListNode]"], "returns": "Optional[ListNode]", "ours": "add_two_numbers",
    "examples": [["[2,4,3]", "[5,6,4]"], ["[0]", "[0]"], ["[9,9,9,9,9,9,9]", "[9,9,9,9]"]],
}
