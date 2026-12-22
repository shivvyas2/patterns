SUMMARY = "Return the length, counted in edges, of the longest path between any two nodes in a binary tree. The path doesn't have to pass through the root."

CUES = [
    "longest path between any two nodes",
    "the path may skip the root",
    "length in edges, not nodes",
]

IDEA = "Every path has a highest node. At that node the best path is (height of left) + (height of right). Compute heights bottom-up with one recursion, and at each node update a running best with that sum."

APPROACHES = [
    {"name": "Height at every node", "idea": "For each node, call a height function on both children and add the results. Heights get recomputed again and again.", "time": "O(n^2) worst case", "space": "O(h)"},
    {"name": "One pass, update a best while computing heights", "idea": "The height function also records left height + right height in a running maximum before returning.", "time": "O(n)", "space": "O(h)"},
]

STARTER = '''def diameter_of_binary_tree(root: TreeNode | None) -> int:
    # Return the number of edges on the longest path between any two nodes.
    pass
'''

SOLUTION = '''def diameter_of_binary_tree(root: TreeNode | None) -> int:
    best = 0

    def height(node):  # nodes on the longest path down from node
        nonlocal best
        if node is None:
            return 0
        left, right = height(node.left), height(node.right)
        best = max(best, left + right)  # path bending at this node, in edges
        return 1 + max(left, right)

    height(root)
    return best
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
    ("Bends at the root", lambda: expect(diameter_of_binary_tree(build_tree([1, 2, 3, 4, 5])), 3, "diameter([1, 2, 3, 4, 5])")),
    ("One child", lambda: expect(diameter_of_binary_tree(build_tree([1, 2])), 1, "diameter([1, 2])")),
    ("One node", lambda: expect(diameter_of_binary_tree(build_tree([1])), 0, "diameter([1])")),
    ("Empty tree", lambda: expect(diameter_of_binary_tree(None), 0, "diameter(None)")),
    ("Longest path skips the root", lambda: expect(diameter_of_binary_tree(build_tree([1, 2, None, 3, 4, 5, None, None, 6])), 4, "diameter([1, 2, None, 3, 4, 5, None, None, 6])")),
    ("Chain 500 deep", lambda: expect(diameter_of_binary_tree(_chain(500)), 499, "diameter(chain of 500)")),
    ("Full tree with 32,767 nodes", lambda: expect(diameter_of_binary_tree(build_tree(list(range(1, 2**15)))), 28, "diameter(full tree, 15 levels)")),
]
'''

TRAPS = [
    "Assuming the longest path goes through the root. Check every node as the bend point.",
    "Returning left + right from the helper. The helper must return the height (1 + max), while the sum only updates the best.",
    "Counting nodes instead of edges. A single node has diameter 0.",
]

FOLLOWUPS = [
    {"q": "Why is the first approach slow?", "a": "It recomputes the height of the same subtrees for every ancestor. On a chain that is O(n^2). Returning the height while updating a best removes the repeats."},
    {"q": "How would you return the path itself?", "a": "Also return the node list or store the best bend node along with the child that gave each height, then walk down both sides."},
    {"q": "What if edges had weights?", "a": "Same shape: return the best downward weight from each node and combine the top two child values at the bend. Negative weights need a max with 0."},
]

FLASHCARDS = [
    {"front": "Diameter: what is the longest path through a given node?", "back": "Height of left subtree + height of right subtree."},
    {"front": "Diameter: why does the helper return a different value than the answer?", "back": "It returns height (a path going one way) while the answer is a path bending at a node."},
    {"front": "Cue: 'longest path between any two nodes'", "back": "Post-order recursion that updates a global best at every node."},
]

RELATED = ["maximum-depth-of-binary-tree", "binary-tree-maximum-path-sum", "same-tree"]


WALK = {'call': 'diameter_of_binary_tree(build_tree([1, 2, 3, 4, 5]))',
 'watch': ['node', 'left', 'right', 'best'],
 'notes': {'best = 0': 'The longest path seen so far, counted in edges.',
           'nonlocal best': 'Lets the inner function update best, the single answer shared by every call.',
           'if node is None:': 'No node means height 0.',
           'left, right = height(node.left), height(node.right)': 'Ask both children how tall they are before deciding '
                                                                  'anything here.',
           'best = max(best, left + right)': 'A path that bends at this node uses the left height plus the right '
                                             'height. Try it at every node.',
           'return 1 + max(left, right)': 'Going up to the parent, a path can only continue down one side, so return '
                                          'the taller one.',
           'return best': 'The best bend found anywhere.'}}

VIDEO = 'bkxqA8Rfv04'


LEETCODE = {
    "method": "diameterOfBinaryTree",
    "params": ["root: Optional[TreeNode]"],
    "returns": "int",
    "ours": "diameter_of_binary_tree",
    "examples": [["[1,2,3,4,5]"], ["[1,2]"]],
}
