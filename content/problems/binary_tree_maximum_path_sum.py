SUMMARY = "Find the largest sum you can get from any path in a binary tree. A path follows parent-child links, visits each node at most once, and can start and end anywhere."

CUES = [
    "path can start and end at any node",
    "values may be negative",
    "the best path bends at some node",
]

IDEA = "At every node, the best path that bends there is its value plus the best downward gain from each side, ignoring any side whose gain is negative. A parent can only extend one side, so each node returns its value plus its better side, never less than its own value."

APPROACHES = [
    {"name": "Try every node as the top, with a separate search each time", "idea": "For each node, compute the best downward path on both sides with a helper that is called again for every node.", "time": "O(n^2) worst case", "space": "O(h)"},
    {"name": "One post-order pass", "idea": "A helper returns the best downward path starting at a node, and updates a global best with value + left gain + right gain, where a negative gain counts as 0.", "time": "O(n)", "space": "O(h)"},
]

STARTER = '''def max_path_sum(root: TreeNode) -> int:
    # Return the largest sum of any path. The tree has at least one node.
    pass
'''

SOLUTION = '''def max_path_sum(root: TreeNode) -> int:
    best = root.val

    def gain(node):  # best sum of a path that starts at node and only goes down
        nonlocal best
        if node is None:
            return 0
        left = max(gain(node.left), 0)  # drop a side that would hurt
        right = max(gain(node.right), 0)
        best = max(best, node.val + left + right)  # path that bends here
        return node.val + max(left, right)  # a parent can use only one side

    gain(root)
    return best
'''

TESTS = '''
def _chain(n, val):
    root = TreeNode(val)
    node = root
    for _ in range(n - 1):
        node.left = TreeNode(val)
        node = node.left
    return root


CASES = [
    ("Simple sum of all three", lambda: expect(max_path_sum(build_tree([1, 2, 3])), 6, "max_path_sum([1, 2, 3])")),
    ("Skips a negative root's other side", lambda: expect(max_path_sum(build_tree([-10, 9, 20, None, None, 15, 7])), 42, "max_path_sum([-10, 9, 20, None, None, 15, 7])")),
    ("Single negative node", lambda: expect(max_path_sum(build_tree([-3])), -3, "max_path_sum([-3])")),
    ("All negative", lambda: expect(max_path_sum(build_tree([-2, -1])), -1, "max_path_sum([-2, -1])")),
    ("Positive root, negative child", lambda: expect(max_path_sum(build_tree([2, -1])), 2, "max_path_sum([2, -1])")),
    ("Best path avoids the root", lambda: expect(max_path_sum(build_tree([-5, 4, -6, 3, 5])), 12, "max_path_sum([-5, 4, -6, 3, 5])")),
    ("Big negative in the middle", lambda: expect(max_path_sum(build_tree([1, -100, 1, 50, 50])), 50, "max_path_sum([1, -100, 1, 50, 50])")),
    ("Chain of 500 ones", lambda: expect(max_path_sum(_chain(500, 1)), 500, "max_path_sum(chain of 500 ones)")),
    ("Full tree of ones, 32,767 nodes", lambda: expect(max_path_sum(build_tree([1] * (2**15 - 1))), 29, "max_path_sum(full tree of ones)")),
]
'''

TRAPS = [
    "Initializing the best to 0. If every value is negative the answer is the least negative node, so start from the root's value or negative infinity.",
    "Returning node.val + left + right from the helper. A parent can extend only one side, so return node.val + max(left, right).",
    "Forgetting to ignore negative gains, which drags the sum down when you could just stop.",
]

FOLLOWUPS = [
    {"q": "How is this different from Diameter of a Binary Tree?", "a": "Same shape: one value is returned upward and another is recorded for paths that bend at a node. Here you add values and drop negative sides; there you add edge counts."},
    {"q": "How would you return the path itself?", "a": "Store with each gain which child it came from and remember the best bend node, then walk down both sides from it."},
    {"q": "What if the path must start at the root?", "a": "Then there is no bend. It is the best downward path from the root and is just the helper's return value, with the choice to stop at any node."},
]

FLASHCARDS = [
    {"front": "Max path sum: what does the helper return?", "back": "The best sum of a path that starts at this node and goes down one side only."},
    {"front": "Max path sum: what do you record at each node?", "back": "node.val + left gain + right gain, where negative gains count as 0."},
    {"front": "Max path sum: what do you do with a negative child gain?", "back": "Treat it as 0; don't include that side."},
]

RELATED = ["diameter-of-binary-tree", "maximum-depth-of-binary-tree", "validate-binary-search-tree"]


WALK = {'call': 'max_path_sum(build_tree([-10, 9, 20, None, None, 15, 7]))',
 'watch': ['node', 'left', 'right', 'best'],
 'notes': {'best = root.val': 'Start with the root; a path needs at least one node.',
           'if node is None:': 'No node adds nothing.',
           'left = max(gain(node.left), 0)': "If a side's best path is negative, skip that side.",
           'best = max(best, node.val + left + right)': 'A path bending at this node can use both sides. Compare it to '
                                                        'the best so far.',
           'return node.val + max(left, right)': 'A parent can extend only one side, so pass up the better one.',
           'return best': 'The best bend seen at any node.'}}

VIDEO = 'Hr5cWUld4vU'


LEETCODE = {
    "method": "maxPathSum",
    "params": ["root: Optional[TreeNode]"],
    "returns": "int",
    "ours": "max_path_sum",
    "examples": [["[1,2,3]"], ["[-10,9,20,null,null,15,7]"]],
}
