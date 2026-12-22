SUMMARY = "Say whether a smaller tree appears inside a bigger tree as a subtree: some node of the big tree whose whole subtree is identical to the small tree."

CUES = [
    "a tree inside another tree",
    "the whole subtree must match, not just the top",
    "compare at every node",
]

IDEA = "Try each node of the big tree as a starting point and run a same-tree check against the small tree. For a faster check, write both trees as strings with a marker for empty children and see if one string is inside the other."

APPROACHES = [
    {"name": "Same-tree check at every node", "idea": "For each node in the big tree, compare its subtree to the small tree with a recursive same-tree function.", "time": "O(m * n)", "space": "O(h)"},
    {"name": "Serialize both and search for the substring", "idea": "Write each tree in preorder with a marker for None and a delimiter before each value, then test whether the small string occurs in the big one.", "time": "O(m + n) with a linear string search", "space": "O(m + n)"},
]

STARTER = '''def is_subtree(root: TreeNode | None, sub_root: TreeNode | None) -> bool:
    # Return True if some node in root has a subtree identical to sub_root.
    pass
'''

SOLUTION = '''def is_subtree(root: TreeNode | None, sub_root: TreeNode | None) -> bool:
    def serialize(node):
        out, stack = [], [node]
        while stack:
            cur = stack.pop()
            if cur is None:
                out.append("#")
            else:
                out.append("^" + str(cur.val))  # ^ keeps 12 from matching 2
                stack.append(cur.right)
                stack.append(cur.left)
        return ",".join(out) + ","

    # The leading comma makes sure we match from the start of a token.
    return "," + serialize(sub_root) in "," + serialize(root)
'''

TESTS = '''
def _sub(a, b):
    return is_subtree(build_tree(a), build_tree(b))


def _big():
    root = build_tree(list(range(1, 2**14)))
    sub = root.left.left.left  # subtree starting at value 8
    return is_subtree(root, sub)


def _big_missing():
    root = build_tree(list(range(1, 2**14)))
    sub = build_tree([8, 16, 17, 32, 33, 34, 35, 64, 65, 66, 67, 68, 69, 70, 0])
    return is_subtree(root, sub)


CASES = [
    ("Subtree is present", lambda: expect(_sub([3, 4, 5, 1, 2], [4, 1, 2]), True, "is_subtree([3, 4, 5, 1, 2], [4, 1, 2])")),
    ("Match at the top isn't enough", lambda: expect(_sub([3, 4, 5, 1, 2, None, None, None, None, 0], [4, 1, 2]), False, "extra node below the match")),
    ("Whole tree is a subtree of itself", lambda: expect(_sub([1, 2, 3], [1, 2, 3]), True, "is_subtree(t, t)")),
    ("Values don't match", lambda: expect(_sub([1], [2]), False, "is_subtree([1], [2])")),
    ("12 is not 2", lambda: expect(_sub([12], [2]), False, "is_subtree([12], [2])")),
    ("Duplicate values", lambda: expect(_sub([1, 1], [1]), True, "is_subtree([1, 1], [1])")),
    ("Duplicate values, other side", lambda: expect(_sub([1, None, 1], [1, 1]), False, "is_subtree([1, None, 1], [1, 1])")),
    ("Same values, different shape", lambda: expect(_sub([1, 2, None, 3], [2, None, 3]), False, "is_subtree([1, 2, None, 3], [2, None, 3])")),
    ("Same shape, nested", lambda: expect(_sub([1, 2, None, 3], [2, 3]), True, "is_subtree([1, 2, None, 3], [2, 3])")),
    ("Large tree, real subtree", lambda: expect(_big(), True, "subtree starting at 8")),
    ("Large tree, one value off", lambda: expect(_big_missing(), False, "subtree with a changed leaf")),
]
'''

TRAPS = [
    "Matching only the root value. The whole subtree below that node has to match too.",
    "Serializing without a None marker, so different shapes give the same string.",
    "Serializing without a delimiter, so the value 2 is found inside 12.",
]

FOLLOWUPS = [
    {"q": "Why is the simple approach O(m * n)?", "a": "For each of the n nodes in the big tree, the same-tree check may walk up to m nodes before it fails."},
    {"q": "Can you get a guaranteed linear time?", "a": "Serialize both trees and use KMP, or hash every subtree bottom-up and look for the small tree's hash, checking for collisions."},
    {"q": "What if the small tree is empty?", "a": "An empty tree is a subtree of any tree by convention. Say so and handle it up front."},
]

FLASHCARDS = [
    {"front": "Subtree: why does the serialization need a None marker?", "back": "Without it, trees with different shapes can produce the same string."},
    {"front": "Subtree: why add a delimiter before each value?", "back": "So that 2 doesn't match inside 12."},
    {"front": "Subtree: the plain approach in one line", "back": "At every node of the big tree, run a same-tree check against the small tree."},
]

RELATED = ["same-tree", "maximum-depth-of-binary-tree", "binary-tree-level-order-traversal"]


WALK = {'call': 'is_subtree(build_tree([3, 4, 5, 1, 2]), build_tree([4, 1, 2]))',
 'watch': ['cur', 'out', 'stack = [n.val if n else None for n in stack]'],
 'notes': {'out, stack = [], [node]': 'Turn a tree into a string of tokens, using a stack for a preorder walk.',
           'cur = stack.pop()': 'Take the next node to write down.',
           'out.append("#")': 'An empty child is written as # so the shape is captured, not just the values.',
           'out.append("^" + str(cur.val))': 'The ^ stops 12 from being mistaken for 2.',
           'stack.append(cur.right)': 'Right goes on first so the left child is popped first.',
           'return ",".join(out) + ","': 'One string describes the whole tree.',
           'return "," + serialize(sub_root) in "," + serialize(root)': "If the small tree's string appears inside the "
                                                                        "big tree's string, it is a subtree."}}

VIDEO = 'E36O5SWp-LE'


LEETCODE = {
    "method": "isSubtree",
    "params": ["root: Optional[TreeNode]", "subRoot: Optional[TreeNode]"],
    "returns": "bool",
    "ours": "is_subtree",
    "examples": [["[3,4,5,1,2]", "[4,1,2]"], ["[3,4,5,1,2,null,null,null,null,0]", "[4,1,2]"]],
}
