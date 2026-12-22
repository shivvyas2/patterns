SUMMARY = "Say whether a binary tree is a valid binary search tree: every value in a node's left subtree is smaller than it, and every value in its right subtree is larger."

CUES = [
    "left smaller, right larger, all the way down",
    "valid ordering, not just parent and child",
    "no duplicates allowed",
]

IDEA = "Checking only each node against its two children is not enough. Pass down an allowed range: going left lowers the upper bound to the parent's value, going right raises the lower bound. Every node must sit strictly inside its range."

APPROACHES = [
    {"name": "In-order traversal, check it is increasing", "idea": "A BST read in order is strictly increasing. Collect the values and check them, or keep just the previous value.", "time": "O(n)", "space": "O(n) with a list, O(h) with a previous value"},
    {"name": "Recurse with a low and a high bound", "idea": "Each call has an open range (low, high). Check the node against it, then narrow the range for each child.", "time": "O(n)", "space": "O(h)"},
]

STARTER = '''def is_valid_bst(root: TreeNode | None) -> bool:
    # Return True if every node is strictly between the bounds set by its ancestors.
    pass
'''

SOLUTION = '''def is_valid_bst(root: TreeNode | None) -> bool:
    def check(node, low, high):
        if node is None:
            return True
        if not (low < node.val < high):
            return False
        return check(node.left, low, node.val) and check(node.right, node.val, high)

    return check(root, float("-inf"), float("inf"))
'''

TESTS = '''
def _bst(lo, hi):
    if lo > hi:
        return None
    mid = (lo + hi) // 2
    return TreeNode(mid, _bst(lo, mid - 1), _bst(mid + 1, hi))


def _large_broken():
    root = _bst(1, 2**14 - 1)
    node = root
    while node.left:
        node = node.left
    node.val = 10**9  # the smallest spot now holds a huge value
    return is_valid_bst(root)


def _chain():
    root = TreeNode(1)
    node = root
    for v in range(2, 501):
        node.right = TreeNode(v)
        node = node.right
    return is_valid_bst(root)


CASES = [
    ("Simple valid tree", lambda: expect(is_valid_bst(build_tree([2, 1, 3])), True, "is_valid_bst([2, 1, 3])")),
    ("Right child too small", lambda: expect(is_valid_bst(build_tree([5, 1, 4, None, None, 3, 6])), False, "is_valid_bst([5, 1, 4, None, None, 3, 6])")),
    ("Deep node breaks an ancestor's rule", lambda: expect(is_valid_bst(build_tree([5, 4, 6, None, None, 3, 7])), False, "is_valid_bst([5, 4, 6, None, None, 3, 7])")),
    ("Empty tree", lambda: expect(is_valid_bst(None), True, "is_valid_bst(None)")),
    ("One node", lambda: expect(is_valid_bst(build_tree([1])), True, "is_valid_bst([1])")),
    ("Duplicates are not allowed", lambda: expect(is_valid_bst(build_tree([2, 2, 2])), False, "is_valid_bst([2, 2, 2])")),
    ("Equal value on the left", lambda: expect(is_valid_bst(build_tree([1, 1])), False, "is_valid_bst([1, 1])")),
    ("Negative values", lambda: expect(is_valid_bst(build_tree([0, -1])), True, "is_valid_bst([0, -1])")),
    ("Very large values", lambda: expect(is_valid_bst(build_tree([2**31 - 1])), True, "is_valid_bst([2**31 - 1])")),
    ("Right chain 500 deep", lambda: expect(_chain(), True, "is_valid_bst(right chain)")),
    ("Large valid BST", lambda: expect(is_valid_bst(_bst(1, 2**14 - 1)), True, "is_valid_bst(16,383 values)")),
    ("Large BST with one bad leaf", lambda: expect(_large_broken(), False, "is_valid_bst(one leaf too big)")),
]
'''

TRAPS = [
    "Comparing each node only to its direct children. In [5, 4, 6, None, None, 3, 7] the 3 is a valid right child of 6 locally but is smaller than the root 5.",
    "Using <= or >= for the bounds. Duplicates are not allowed, so the bounds must be strict.",
    "Starting the bounds at 0 or at the integer limits. Use infinity, since values can be any int.",
]

FOLLOWUPS = [
    {"q": "Can you do it with an in-order traversal?", "a": "Yes. Walk in order and keep the previous value; if any value is not larger than the one before it, return False. O(n) time, O(h) space."},
    {"q": "What if duplicates are allowed on one side?", "a": "Make one bound inclusive, for example left may equal the parent. State the rule before you code."},
    {"q": "How would you find which two nodes were swapped by mistake?", "a": "Do an in-order walk and note the places where the order drops. The first drop's larger node and the last drop's smaller node are the swapped pair."},
]

FLASHCARDS = [
    {"front": "Validate BST: what do you pass down on each call?", "back": "A low and a high bound that the node's value must be strictly between."},
    {"front": "Validate BST: how do the bounds change going left?", "back": "The high bound becomes the parent's value; low stays."},
    {"front": "Validate BST: what does an in-order walk of a valid BST look like?", "back": "Strictly increasing values."},
]

RELATED = ["kth-smallest-element-in-a-bst", "lowest-common-ancestor-of-a-bst", "same-tree"]


WALK = {'call': 'is_valid_bst(build_tree([5, 1, 4, None, None, 3, 6]))',
 'watch': ['node', 'low', 'high'],
 'notes': {'def check(node, low, high):': 'Every node must sit strictly between low and high, which come from its '
                                          'ancestors.',
           'if node is None:': 'An empty spot is always fine.',
           'if not (low < node.val < high):': 'The value breaks a rule set by an ancestor, not just its parent. That '
                                              'is the common mistake.',
           'return check(node.left, low, node.val)': "Going left, the parent's value becomes the new upper limit.",
           'check(node.right, node.val, high)': "Going right, the parent's value becomes the new lower limit.",
           'return check(root, float("-inf"), float("inf"))': 'The root has no limits yet.'}}

VIDEO = 's6ATEkipzow'


LEETCODE = {
    "method": "isValidBST",
    "params": ["root: Optional[TreeNode]"],
    "returns": "bool",
    "ours": "is_valid_bst",
    "examples": [["[2,1,3]"], ["[5,1,4,null,null,3,6]"]],
}
