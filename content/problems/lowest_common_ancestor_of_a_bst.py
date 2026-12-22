SUMMARY = "In a binary search tree, find the lowest node that has both of two given values below it. A node counts as being below itself."

CUES = [
    "binary search tree, so the order is known",
    "lowest node that is an ancestor of both",
    "a node can be its own ancestor",
]

IDEA = "Start at the root. If both values are smaller than the node, the answer is in the left subtree. If both are larger, go right. The first node where they split, or equal one of them, is the answer."

APPROACHES = [
    {"name": "Path to each value, then compare", "idea": "Record the path from the root to each value and take the last node the two paths share. It ignores the BST order.", "time": "O(h)", "space": "O(h)"},
    {"name": "Walk down using the BST order", "idea": "Move left when both values are smaller, right when both are larger, and stop at the split. No recursion or extra storage needed.", "time": "O(h)", "space": "O(1)"},
]

STARTER = '''def lowest_common_ancestor(root: TreeNode, p: int, q: int) -> int:
    # p and q are values that exist in the BST. Return the value of their lowest common ancestor.
    pass
'''

SOLUTION = '''def lowest_common_ancestor(root: TreeNode, p: int, q: int) -> int:
    node = root
    while node:
        if p < node.val and q < node.val:
            node = node.left
        elif p > node.val and q > node.val:
            node = node.right
        else:
            return node.val  # they split here, or one of them is this node
    return -1
'''

TESTS = '''
def _bst(lo, hi):
    if lo > hi:
        return None
    mid = (lo + hi) // 2
    return TreeNode(mid, _bst(lo, mid - 1), _bst(mid + 1, hi))


def _lca(values, p, q):
    return lowest_common_ancestor(build_tree(values), p, q)


TREE = [6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]

CASES = [
    ("Split at the root", lambda: expect(_lca(TREE, 2, 8), 6, "lca(2, 8)")),
    ("One value is the ancestor", lambda: expect(_lca(TREE, 2, 4), 2, "lca(2, 4)")),
    ("Deeper split", lambda: expect(_lca(TREE, 3, 5), 4, "lca(3, 5)")),
    ("Values in different subtrees below the root's child", lambda: expect(_lca(TREE, 0, 5), 2, "lca(0, 5)")),
    ("Argument order doesn't matter", lambda: expect(_lca(TREE, 9, 7), 8, "lca(9, 7)")),
    ("Both values the same node", lambda: expect(_lca(TREE, 4, 4), 4, "lca(4, 4)")),
    ("Two nodes", lambda: expect(_lca([2, 1], 2, 1), 2, "lca([2, 1], 2, 1)")),
    ("Negative values", lambda: expect(_lca([0, -5, 5], -5, 5), 0, "lca([0, -5, 5], -5, 5)")),
    ("Large balanced BST", lambda: expect(lowest_common_ancestor(_bst(1, 2**15 - 1), 1, 3), 2, "lca(1, 3) in a BST of 32,767 values")),
]
'''

TRAPS = [
    "Treating it as a plain binary tree and searching everything. The BST order lets you throw away half at each step.",
    "Forgetting that a node can be its own ancestor, so when p equals the current node you stop there.",
    "Using <= and >= in the comparisons, which sends you past the node that equals p or q.",
]

FOLLOWUPS = [
    {"q": "What if it is not a BST?", "a": "Recurse into both children. If both sides return a node, the current node is the answer; otherwise return whichever side found something. O(n)."},
    {"q": "What if the nodes might not be in the tree?", "a": "Check both exist first with a search, since the walk above assumes they do."},
    {"q": "What is the time for an unbalanced BST?", "a": "O(h), which can be O(n) for a chain. The code is the same."},
]

FLASHCARDS = [
    {"front": "BST LCA: when do you stop walking down?", "back": "When p and q are not both smaller or both larger than the current node."},
    {"front": "BST LCA: space used by the iterative walk", "back": "O(1). No stack and no path list."},
    {"front": "Cue: 'ancestor' in a binary search tree", "back": "Use the ordering: compare with the node and go left or right."},
]

RELATED = ["validate-binary-search-tree", "kth-smallest-element-in-a-bst", "same-tree"]


WALK = {'call': 'lowest_common_ancestor(build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 3, 5)',
 'watch': ['node', 'p', 'q'],
 'notes': {'node = root': 'Start at the top and walk down.',
           'if p < node.val and q < node.val:': 'Both targets are smaller, so the answer is in the left subtree.',
           'node = node.left': 'Step left.',
           'elif p > node.val and q > node.val:': 'Both are larger, so go right.',
           'return node.val': 'They are on different sides (or one is this node), so this is where their paths split: '
                              'the lowest common ancestor.'}}

VIDEO = 'gs2LMfuOR9k'


LEETCODE = {
    "method": "lowestCommonAncestor",
    "params": ["root: 'TreeNode'", "p: 'TreeNode'", "q: 'TreeNode'"],
    "returns": "'TreeNode'",
    "ours": "lowest_common_ancestor",
    "argnames": ["root", "p", "q"],
    "examples": [["[6,2,8,0,4,7,9,null,null,3,5]", "2", "8"], ["[6,2,8,0,4,7,9,null,null,3,5]", "2", "4"], ["[2,1]", "2", "1"]],
    "driver": (
        "def drive(ns, args):\n"
        "    values, p, q = args\n"
        "    root = ns['build_tree'](values)\n"
        "    found, stack = {}, [root]\n"
        "    while stack:\n"
        "        node = stack.pop()\n"
        "        if node:\n"
        "            found[node.val] = node\n"
        "            stack += [node.left, node.right]\n"
        "    answer = ns['Solution']().lowestCommonAncestor(root, found[p], found[q])\n"
        "    return getattr(answer, 'val', answer)\n"
    ),
    # LeetCode passes the nodes p and q and wants the node back; ours takes and returns values.
    "wrap": (
        "class Solution:\n"
        "    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':\n"
        "        value = lowest_common_ancestor(root, p.val, q.val)\n"
        "        node = root\n"
        "        while node.val != value:\n"
        "            node = node.left if value < node.val else node.right\n"
        "        return node\n"
    ),
    "unwrap": (
        "if 'lowest_common_ancestor' not in globals():\n"
        "    def lowest_common_ancestor(root, p, q):\n"
        "        def find(node, v):\n"
        "            while node.val != v:\n"
        "                node = node.left if v < node.val else node.right\n"
        "            return node\n"
        "        return Solution().lowestCommonAncestor(root, find(root, p), find(root, q)).val\n"
    ),
}
