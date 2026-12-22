SUMMARY = "Imagine standing on the right side of a binary tree. Return the values of the nodes you can see, from top to bottom."

CUES = [
    "what you can see from the right",
    "one value per level",
    "the last node of each row",
]

IDEA = "On each level, the node you can see is the rightmost one. Do a level-by-level traversal and keep the last value of each level. Note that a level's rightmost node can be a left child if the right side is missing."

APPROACHES = [
    {"name": "Level order, keep the last of each level", "idea": "Run a normal breadth-first traversal and take the final node of every round.", "time": "O(n)", "space": "O(w), w = widest level"},
    {"name": "Depth-first, right child first", "idea": "Recurse into the right child before the left. The first node you reach at a new depth is the visible one.", "time": "O(n)", "space": "O(h)"},
]

STARTER = '''def right_side_view(root: TreeNode | None) -> list[int]:
    # Return the rightmost visible value on each level, top to bottom.
    pass
'''

SOLUTION = '''from collections import deque


def right_side_view(root: TreeNode | None) -> list[int]:
    view = []
    queue = deque([root] if root else [])
    while queue:
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        view.append(node.val)  # node is the last one taken from this level
    return view
'''

TESTS = '''
def _chain(n, side):
    root = TreeNode(1)
    node = root
    for v in range(2, n + 1):
        child = TreeNode(v)
        if side == "left":
            node.left = child
        else:
            node.right = child
        node = child
    return root


CASES = [
    ("Mixed tree", lambda: expect(right_side_view(build_tree([1, 2, 3, None, 5, None, 4])), [1, 3, 4], "right_side_view([1, 2, 3, None, 5, None, 4])")),
    ("Left child is visible", lambda: expect(right_side_view(build_tree([1, 2])), [1, 2], "right_side_view([1, 2])")),
    ("Only a right child", lambda: expect(right_side_view(build_tree([1, None, 3])), [1, 3], "right_side_view([1, None, 3])")),
    ("Empty tree", lambda: expect(right_side_view(None), [], "right_side_view(None)")),
    ("One node", lambda: expect(right_side_view(build_tree([7])), [7], "right_side_view([7])")),
    ("Left subtree is deeper", lambda: expect(right_side_view(build_tree([1, 2, 3, 4])), [1, 3, 4], "right_side_view([1, 2, 3, 4])")),
    ("Negative values", lambda: expect(right_side_view(build_tree([-1, -2, -3])), [-1, -3], "right_side_view([-1, -2, -3])")),
    ("Left chain 2,000 deep", lambda: expect(right_side_view(_chain(2000, "left")), list(range(1, 2001)), "right_side_view(left chain)")),
    ("Full tree with 8,191 nodes", lambda: expect(right_side_view(build_tree(list(range(1, 2**13)))), [2 ** (d + 1) - 1 for d in range(13)], "right_side_view(full tree)")),
]
'''

TRAPS = [
    "Only following right children. When a level has no right node, the rightmost visible node is on the left.",
    "Taking node.val before the inner loop ends, so you record the first node of a level or a node from the next level.",
    "In the depth-first version, forgetting to compare depth to len(view), so every node gets added.",
]

FOLLOWUPS = [
    {"q": "How do you get the left side view?", "a": "Keep the first node of each level instead of the last, or recurse left first."},
    {"q": "Which version uses less memory on a skinny tree?", "a": "Depth-first with right first: O(h) versus the queue's O(w). On a wide, shallow tree the reverse is true."},
    {"q": "Can you show the view from the top, looking down?", "a": "That needs horizontal positions for each node. Do BFS with a column number and keep the first node seen in each column."},
]

FLASHCARDS = [
    {"front": "Right side view: which node of each level do you keep?", "back": "The last one when scanning left to right."},
    {"front": "Right side view: how does the DFS version work?", "back": "Visit right before left and add a node when its depth equals len(view)."},
    {"front": "Cue: 'what you can see from one side' in a tree", "back": "One value per level: breadth-first and keep the first or last."},
]

RELATED = ["binary-tree-level-order-traversal", "maximum-depth-of-binary-tree", "diameter-of-binary-tree"]


WALK = {'call': 'right_side_view(build_tree([1, 2, 3, None, 5, None, 4]))',
 'watch': ['queue = [n.val for n in queue]', 'view'],
 'notes': {'queue = deque([root] if root else [])': 'Same level by level walk as level order.',
           'for _ in range(len(queue)):': 'Process exactly the nodes of one level.',
           'node = queue.popleft()': 'Take the next node on this level.',
           'queue.append(node.left)': 'Left children are queued before right ones.',
           'view.append(node.val)': 'The loop is over, so node is the last (rightmost) node of the level. That is what '
                                    'you would see from the right.'}}

VIDEO = 'd4zLyf32e3I'


LEETCODE = {
    "method": "rightSideView",
    "params": ["root: Optional[TreeNode]"],
    "returns": "List[int]",
    "ours": "right_side_view",
    "examples": [["[1,2,3,null,5,null,4]"], ["[1,2,3,4,null,null,null,5]"], ["[1,null,3]"], ["[]"]],
}
