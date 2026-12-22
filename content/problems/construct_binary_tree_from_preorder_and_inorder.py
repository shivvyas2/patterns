SUMMARY = "Rebuild a binary tree from its preorder and inorder traversals. All values in the tree are different."

CUES = [
    "two traversals given, rebuild the tree",
    "preorder tells you the root",
    "all values are unique",
]

IDEA = "The first preorder value is the root. Find it in the inorder list: everything to its left is the left subtree, everything to its right is the right subtree. Repeat on each side, using a dictionary for the inorder positions so each lookup is O(1)."

APPROACHES = [
    {"name": "Slice the lists and search for the root", "idea": "Find the root with list.index, then recurse on slices of both lists. Slicing copies and index scans.", "time": "O(n^2)", "space": "O(n^2) with copies"},
    {"name": "Position dictionary and a preorder iterator", "idea": "Map each value to its inorder index. Recurse on inorder bounds and take the next root from the preorder iterator, building left before right.", "time": "O(n)", "space": "O(n)"},
]

STARTER = '''def construct_tree(preorder: list[int], inorder: list[int]) -> TreeNode | None:
    # Rebuild the tree and return its root, or None if the lists are empty.
    pass
'''

SOLUTION = '''def construct_tree(preorder: list[int], inorder: list[int]) -> TreeNode | None:
    where = {v: i for i, v in enumerate(inorder)}
    roots = iter(preorder)  # preorder hands out roots in the order we need them

    def build(lo, hi):  # builds from inorder[lo:hi]
        if lo >= hi:
            return None
        val = next(roots)
        mid = where[val]
        node = TreeNode(val)
        node.left = build(lo, mid)  # left must come first: preorder visits it first
        node.right = build(mid + 1, hi)
        return node

    return build(0, len(inorder))
'''

TESTS = '''
def _orders(i, n, pre, ino):
    if i > n:
        return
    pre.append(i)
    _orders(2 * i, n, pre, ino)
    ino.append(i)
    _orders(2 * i + 1, n, pre, ino)


def _full():
    n = 2**12 - 1
    pre, ino = [], []
    _orders(1, n, pre, ino)
    expect(to_level_list(construct_tree(pre, ino)), list(range(1, n + 1)), "level order of the rebuilt full tree")


def _left_chain():
    n = 500
    got = construct_tree(list(range(n, 0, -1)), list(range(1, n + 1)))
    depth, node = 0, got
    while node:
        depth, node = depth + 1, node.left
    expect(depth, n, "depth of the rebuilt left chain")


CASES = [
    ("Mixed tree", lambda: expect(to_level_list(construct_tree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])), [3, 9, 20, None, None, 15, 7], "construct_tree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])")),
    ("One node", lambda: expect(to_level_list(construct_tree([1], [1])), [1], "construct_tree([1], [1])")),
    ("Empty lists", lambda: expect(construct_tree([], []), None, "construct_tree([], [])")),
    ("Left chain", lambda: expect(to_level_list(construct_tree([3, 2, 1], [1, 2, 3])), [3, 2, None, 1], "construct_tree([3, 2, 1], [1, 2, 3])")),
    ("Right chain", lambda: expect(to_level_list(construct_tree([1, 2, 3], [1, 2, 3])), [1, None, 2, None, 3], "construct_tree([1, 2, 3], [1, 2, 3])")),
    ("Negative values", lambda: expect(to_level_list(construct_tree([-1, -2, -3], [-2, -1, -3])), [-1, -2, -3], "construct_tree with negatives")),
    ("Left chain 500 deep", _left_chain),
    ("Full tree with 4,095 nodes", _full),
]
'''

TRAPS = [
    "Building the right subtree before the left. Preorder visits the left subtree first, so the iterator hands out left roots first.",
    "Using list.index inside the recursion and copying slices. That makes it O(n^2); precompute positions in a dictionary.",
    "Taking the left subtree size from the wrong list, or mixing up bounds in inorder and preorder.",
]

FOLLOWUPS = [
    {"q": "What changes for inorder and postorder?", "a": "The last postorder value is the root. Walk postorder backwards and build the right subtree before the left."},
    {"q": "Why can't preorder and postorder alone rebuild the tree?", "a": "Without inorder you can't tell whether a lone child is left or right, so several trees fit. They work only for full trees."},
    {"q": "What if values repeat?", "a": "The dictionary of positions breaks down, since one value has many positions. You would need extra information, such as subtree sizes."},
]

FLASHCARDS = [
    {"front": "Preorder + inorder: how do you find the root?", "back": "The first value of the current preorder section."},
    {"front": "Preorder + inorder: what does the inorder list tell you?", "back": "Which values are in the left subtree (before the root) and which are in the right (after it)."},
    {"front": "Why a dictionary of inorder indexes?", "back": "It turns the root's position lookup from O(n) into O(1), so the whole build is O(n)."},
    {"front": "Why build the left subtree first?", "back": "Preorder lists the root, then the whole left subtree, then the right subtree."},
]

RELATED = ["serialize-and-deserialize-binary-tree", "validate-binary-search-tree", "same-tree"]


WALK = {'call': 'to_level_list(construct_tree([3, 9, 20], [9, 3, 20]))',
 'watch': ['lo', 'hi', 'val', 'mid', 'node'],
 'notes': {'where = {v: i for i, v in enumerate(inorder)}': "Where each value sits in inorder, so we can find a root's "
                                                            'position instantly.',
           'roots = iter(preorder)': 'Preorder lists each root before its children, so we just take them one by one.',
           'if lo >= hi:': 'An empty slice of inorder means no node here.',
           'val = next(roots)': 'The next unused preorder value is the root of this slice.',
           'mid = where[val]': 'In inorder, everything left of mid is the left subtree.',
           'node.left = build(lo, mid)': 'Build the left side first, because preorder visits it first.',
           'node.right = build(mid + 1, hi)': 'What is right of mid is the right subtree.'}}

VIDEO = 'ihj4IQGZ2zc'


LEETCODE = {
    "method": "buildTree",
    "params": ["preorder: List[int]", "inorder: List[int]"],
    "returns": "Optional[TreeNode]",
    "ours": "construct_tree",
    "examples": [["[3,9,20,15,7]", "[9,3,15,20,7]"], ["[-1]", "[-1]"]],
}
