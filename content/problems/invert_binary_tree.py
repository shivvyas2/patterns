SUMMARY = "Mirror a binary tree: every node's left and right children swap places, all the way down. Return the root."

CUES = [
    "mirror or flip a tree",
    "do the same thing at every node",
]

IDEA = "A tree problem that is the same at every node is a recursion: swap this node's children, then invert each child. A queue does the same thing level by level if the tree may be too deep to recurse."

APPROACHES = [
    {"name": "Recursion", "idea": "Swap the two children, then invert each one.", "time": "O(n)", "space": "O(h) for the call stack, h = height"},
    {"name": "Queue, level by level", "idea": "Pop a node, swap its children, push the children that exist.", "time": "O(n)", "space": "O(w), w = widest level"},
]

STARTER = '''def invert_tree(root: TreeNode | None) -> TreeNode | None:
    # TreeNode has .val, .left and .right.
    pass
'''

SOLUTION = '''from collections import deque


def invert_tree(root: TreeNode | None) -> TreeNode | None:
    queue = deque([root] if root else [])
    while queue:
        node = queue.popleft()
        node.left, node.right = node.right, node.left
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    return root
'''

TESTS = '''
def _inv(values):
    return to_level_list(invert_tree(build_tree(values)))


def _deep():
    root = build_tree([1])
    node = root
    for v in range(2, 5001):
        node.left = TreeNode(v)
        node = node.left
    out = invert_tree(root)
    depth, node = 0, out
    while node:
        depth, node = depth + 1, node.right
    expect(depth, 5000, "right-side depth after inverting a 5,000-deep left chain")


CASES = [
    ("Full tree", lambda: expect(_inv([4, 2, 7, 1, 3, 6, 9]), [4, 7, 2, 9, 6, 3, 1], "inverted tree")),
    ("Three nodes", lambda: expect(_inv([2, 1, 3]), [2, 3, 1], "inverted tree")),
    ("Empty tree", lambda: expect(invert_tree(None), None, "invert_tree(None)")),
    ("One child only", lambda: expect(_inv([1, 2]), [1, None, 2], "inverted tree")),
    ("Very deep tree", _deep),
]
'''

TRAPS = [
    "Writing root.left = invert(root.right) and then root.right = invert(root.left) reads the left child after you've overwritten it. Swap in one line, or save one side first.",
    "Recursion on a tree thousands of levels deep can hit Python's recursion limit.",
]

FOLLOWUPS = [
    {"q": "Can you check whether a tree is its own mirror?", "a": "Compare the left subtree with the right subtree mirrored: left.left with right.right and left.right with right.left (Symmetric Tree)."},
    {"q": "Recursion or iteration here?", "a": "Recursion is shortest; a queue or stack avoids the recursion limit on very deep trees. Both are O(n)."},
    {"q": "What does it cost in memory?", "a": "O(h) for recursion, which is O(n) for a chain and O(log n) for a balanced tree."},
]

FLASHCARDS = [
    {"front": "Invert Binary Tree: the whole idea in one line", "back": "At every node, swap left and right."},
    {"front": "Invert Binary Tree: why might recursion fail in Python?", "back": "A very deep tree passes the recursion limit; use a queue or stack instead."},
    {"front": "Cue: 'do the same thing at every node' in a tree", "back": "Recursion (DFS), or BFS with a queue if depth is a risk."},
]

RELATED = ["maximum-depth-of-binary-tree", "same-tree", "subtree-of-another-tree"]

VIDEO = "OnSn2XEQ4MY"

WALK = {
    "call": "to_level_list(invert_tree(build_tree([4, 2, 7, 1, 3, 6, 9])))",
    "watch": ["root", "node", "queue"],
    "notes": {
        "queue = deque([root] if root else [])": "Visit the tree level by level with a queue.",
        "node = queue.popleft()": "Take the next node waiting.",
        "node.left, node.right = node.right, node.left": "Swap its two children. Doing this at every node mirrors the tree.",
        "queue.append(node.left)": "Queue the children so they get swapped too.",
        "return root": "The root is the same node; only the links moved.",
    },
}

LEETCODE = {
    "method": "invertTree",
    "params": ["root: Optional[TreeNode]"],
    "returns": "Optional[TreeNode]",
    "ours": "invert_tree",
    "examples": [["[4,2,7,1,3,6,9]"], ["[2,1,3]"], ["[]"]],
}
