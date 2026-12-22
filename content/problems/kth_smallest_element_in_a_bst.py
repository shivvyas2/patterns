SUMMARY = "Given a binary search tree and a number k, return the k-th smallest value, counting from 1."

CUES = [
    "k-th smallest in a BST",
    "sorted order comes for free",
    "stop early once you have it",
]

IDEA = "Reading a BST in order gives its values from smallest to largest. Walk in order with a stack, count as you visit nodes, and return the value when the count reaches k. You don't need to read the rest of the tree."

APPROACHES = [
    {"name": "Collect everything in order, take index k - 1", "idea": "Do a full in-order traversal into a list and return list[k - 1].", "time": "O(n)", "space": "O(n)"},
    {"name": "Iterative in-order, stop at k", "idea": "Go as far left as possible with a stack, pop a node, count it, then move to its right child. Return on the k-th pop.", "time": "O(h + k)", "space": "O(h)"},
]

STARTER = '''def kth_smallest(root: TreeNode, k: int) -> int:
    # k starts at 1. Return the k-th smallest value in the BST.
    pass
'''

SOLUTION = '''def kth_smallest(root: TreeNode, k: int) -> int:
    stack = []
    node = root
    while stack or node:
        while node:  # go as far left as possible
            stack.append(node)
            node = node.left
        node = stack.pop()
        k -= 1
        if k == 0:
            return node.val
        node = node.right
    return -1
'''

TESTS = '''
def _bst(lo, hi):
    if lo > hi:
        return None
    mid = (lo + hi) // 2
    return TreeNode(mid, _bst(lo, mid - 1), _bst(mid + 1, hi))


def _chain():
    root = TreeNode(1)
    node = root
    for v in range(2, 501):
        node.right = TreeNode(v)
        node = node.right
    return root


CASES = [
    ("Smallest value", lambda: expect(kth_smallest(build_tree([3, 1, 4, None, 2]), 1), 1, "kth_smallest([3, 1, 4, None, 2], 1)")),
    ("Middle value", lambda: expect(kth_smallest(build_tree([5, 3, 6, 2, 4, None, None, 1]), 3), 3, "kth_smallest(..., 3)")),
    ("Largest value", lambda: expect(kth_smallest(build_tree([5, 3, 6, 2, 4, None, None, 1]), 6), 6, "kth_smallest(..., 6)")),
    ("One node", lambda: expect(kth_smallest(build_tree([9]), 1), 9, "kth_smallest([9], 1)")),
    ("Negative values", lambda: expect(kth_smallest(build_tree([0, -3, 3]), 1), -3, "kth_smallest([0, -3, 3], 1)")),
    ("Root is the answer", lambda: expect(kth_smallest(build_tree([2, 1, 3]), 2), 2, "kth_smallest([2, 1, 3], 2)")),
    ("Right chain", lambda: expect(kth_smallest(_chain(), 400), 400, "kth_smallest(right chain, 400)")),
    ("Large balanced BST", lambda: expect(kth_smallest(_bst(1, 2**15 - 1), 12345), 12345, "kth_smallest(32,767 values, 12345)")),
]
'''

TRAPS = [
    "Counting from 0. The k in the problem starts at 1.",
    "Collecting every value even when k is small. Stop as soon as the count reaches k.",
    "Forgetting to move to node.right after popping, so you only ever see the left spine.",
]

FOLLOWUPS = [
    {"q": "What if the tree changes a lot and you ask for k-th smallest often?", "a": "Store the size of each node's subtree. Then at each node compare k with the left size to decide where to go. O(h) per query."},
    {"q": "Why is the iterative version better than recursion here?", "a": "You can return the moment you reach k, and you avoid recursion limits on a deep tree."},
    {"q": "How do you find the k-th largest?", "a": "Do a reverse in-order walk: right, node, left."},
]

FLASHCARDS = [
    {"front": "Kth smallest in a BST: what traversal and why?", "back": "In-order, because it visits values in increasing order."},
    {"front": "Kth smallest: what does the stack hold?", "back": "The path of ancestors still waiting to be visited."},
    {"front": "Kth smallest: how to make repeated queries O(h)?", "back": "Store subtree sizes in each node."},
]

RELATED = ["validate-binary-search-tree", "lowest-common-ancestor-of-a-bst", "kth-largest-element-in-an-array"]


WALK = {'call': 'kth_smallest(build_tree([3, 1, 4, None, 2]), 2)',
 'watch': ['node', 'stack = [n.val for n in stack]', 'k'],
 'notes': {'stack = []': 'Holds the nodes whose left side we are still exploring.',
           'while node:  # go as far left as possible': 'The smallest values are down the left edge.',
           'stack.append(node)': 'Remember the node so we can come back to it.',
           'node = stack.pop()': 'The most recent node is the next smallest in sorted order.',
           'k -= 1': 'One more value visited in order.',
           'if k == 0:': 'We have now visited k values, so this one is the answer.',
           'node = node.right': 'After a node, its right subtree holds the next larger values.'}}

VIDEO = '5LUXSvjmGCw'


LEETCODE = {
    "method": "kthSmallest",
    "params": ["root: Optional[TreeNode]", "k: int"],
    "returns": "int",
    "ours": "kth_smallest",
    "examples": [["[3,1,4,null,2]", "1"], ["[5,3,6,2,4,null,null,1]", "3"]],
}
