SUMMARY = "Given the root of a binary tree, return how many nodes are on the longest path from the root down to a leaf. An empty tree has depth 0."

CUES = [
    "longest path from the root down",
    "height or depth of a tree",
    "the answer for a node depends on its two children",
]

IDEA = "The depth of a tree is 1 plus the deeper of its two subtrees, and an empty tree has depth 0. That is a recursion with one line of real work. Counting levels with a queue gives the same number."

APPROACHES = [
    {"name": "Recursion (depth-first)", "idea": "Return 0 for no node, otherwise 1 + max(depth of left, depth of right).", "time": "O(n)", "space": "O(h) for the call stack, h = height"},
    {"name": "Queue, count the levels", "idea": "Process the tree one level at a time and count how many levels it takes to run out of nodes.", "time": "O(n)", "space": "O(w), w = widest level"},
]

STARTER = '''def max_depth(root: TreeNode | None) -> int:
    # Return the number of nodes on the longest root-to-leaf path.
    pass
'''

SOLUTION = '''def max_depth(root: TreeNode | None) -> int:
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))
'''

TESTS = '''
def _chain(n):
    root = TreeNode(1)
    node = root
    for v in range(2, n + 1):
        node.left = TreeNode(v)
        node = node.left
    return root


CASES = [
    ("Mixed tree", lambda: expect(max_depth(build_tree([3, 9, 20, None, None, 15, 7])), 3, "max_depth([3, 9, 20, None, None, 15, 7])")),
    ("Empty tree", lambda: expect(max_depth(None), 0, "max_depth(None)")),
    ("One node", lambda: expect(max_depth(build_tree([1])), 1, "max_depth([1])")),
    ("Only right children", lambda: expect(max_depth(build_tree([1, None, 2, None, 3])), 3, "max_depth([1, None, 2, None, 3])")),
    ("Negative values don't matter", lambda: expect(max_depth(build_tree([-5, -1, None, -7])), 3, "max_depth([-5, -1, None, -7])")),
    ("Chain 500 deep", lambda: expect(max_depth(_chain(500)), 500, "max_depth(chain of 500)")),
    ("Full tree with 32,767 nodes", lambda: expect(max_depth(build_tree(list(range(1, 2**15)))), 15, "max_depth(full tree, 15 levels)")),
]
'''

TRAPS = [
    "Returning 1 for an empty tree. Depth counts nodes, so None is 0 and a single node is 1.",
    "Counting edges in one place and nodes in another. Pick one and stay with it; here a lone node has depth 1.",
    "Only looking at the left child, or stopping at the first leaf you meet. You need the deeper side.",
]

FOLLOWUPS = [
    {"q": "What if the tree is too deep to recurse?", "a": "Use a queue and count levels, or a stack that stores (node, depth). Both are O(n) and don't use the call stack."},
    {"q": "How would you find the shallowest leaf instead?", "a": "That is Minimum Depth. Use BFS and stop at the first node with no children. Don't just swap max for min, because a node with one child isn't a leaf."},
    {"q": "Can you balance-check the tree with the same idea?", "a": "Return the height, or -1 as soon as a subtree is unbalanced, so one pass is enough. O(n)."},
]

FLASHCARDS = [
    {"front": "Maximum Depth: the recurrence", "back": "depth(node) = 1 + max(depth(left), depth(right)); depth(None) = 0."},
    {"front": "Maximum Depth: what is the stack cost of recursion?", "back": "O(h), the height. That is O(log n) when balanced and O(n) for a chain."},
    {"front": "Cue: 'longest path from the root' in a tree", "back": "Depth-first recursion that combines the answers of the two children."},
]

RELATED = ["diameter-of-binary-tree", "same-tree", "binary-tree-level-order-traversal"]


WALK = {'call': 'max_depth(build_tree([3, 9, 20, None, None, 15, 7]))',
 'watch': ['root'],
 'notes': {'if root is None:': 'An empty spot has depth 0, which ends the recursion.',
           'return 0': 'Nothing here, so it adds nothing to the height.',
           'return 1 + max(max_depth(root.left), max_depth(root.right))': 'This node adds 1 on top of its deeper '
                                                                          'child. The answer builds up as the calls '
                                                                          'return.'}}

VIDEO = 'hTM3phVI6YQ'


LEETCODE = {
    "method": "maxDepth",
    "params": ["root: Optional[TreeNode]"],
    "returns": "int",
    "ours": "max_depth",
    "examples": [["[3,9,20,null,null,15,7]"], ["[1,null,2]"]],
}
