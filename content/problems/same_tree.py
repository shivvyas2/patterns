SUMMARY = "Say whether two binary trees are the same: same shape and the same value at every matching position."

CUES = [
    "compare two trees",
    "same structure and same values",
    "walk both trees at the same time",
]

IDEA = "Two trees are the same if both are empty, or both have a node with equal values and their left subtrees match and their right subtrees match. Walk both trees together and stop at the first difference."

APPROACHES = [
    {"name": "Compare the level-order lists", "idea": "Write each tree as a list with None for gaps and compare the lists. It works but builds extra lists.", "time": "O(n)", "space": "O(n)"},
    {"name": "Recurse on both trees together", "idea": "Handle the None cases first, compare values, then recurse on both left children and both right children.", "time": "O(n)", "space": "O(h)"},
]

STARTER = '''def is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:
    # Return True if both trees have the same shape and the same values.
    pass
'''

SOLUTION = '''def is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:
    if p is None and q is None:
        return True
    if p is None or q is None or p.val != q.val:
        return False
    return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)
'''

TESTS = '''
def _same(a, b):
    return is_same_tree(build_tree(a), build_tree(b))


CASES = [
    ("Identical trees", lambda: expect(_same([1, 2, 3], [1, 2, 3]), True, "same([1, 2, 3], [1, 2, 3])")),
    ("Same values, different shape", lambda: expect(_same([1, 2], [1, None, 2]), False, "same([1, 2], [1, None, 2])")),
    ("Same shape, different values", lambda: expect(_same([1, 2, 1], [1, 1, 2]), False, "same([1, 2, 1], [1, 1, 2])")),
    ("Both empty", lambda: expect(is_same_tree(None, None), True, "same(None, None)")),
    ("One empty", lambda: expect(is_same_tree(None, build_tree([1])), False, "same(None, [1])")),
    ("Negative values", lambda: expect(_same([-1, -2, None, -3], [-1, -2, None, -3]), True, "same with negatives")),
    ("Large equal trees", lambda: expect(_same(list(range(1, 2**15)), list(range(1, 2**15))), True, "same(full tree, full tree)")),
    ("Large trees, last leaf differs", lambda: expect(_same(list(range(1, 2**15)), list(range(1, 2**15 - 1)) + [0]), False, "same(full tree, tree with one changed leaf)")),
]
'''

TRAPS = [
    "Checking only the values with a traversal that skips None. [1, 2] and [1, None, 2] then look the same.",
    "Calling p.val when one of the nodes is None. Handle the None cases before you touch .val.",
    "Comparing the nodes with == or is. That checks identity, not contents.",
]

FOLLOWUPS = [
    {"q": "How would you do it without recursion?", "a": "Keep a stack or queue of (p, q) pairs. Pop a pair, compare, and push the child pairs. Same O(n) time."},
    {"q": "How do you check whether a tree is symmetric?", "a": "Compare the tree with a mirrored copy of itself: left.left with right.right and left.right with right.left."},
    {"q": "How does this help with Subtree of Another Tree?", "a": "Run this same-tree check at every node of the big tree, using the small tree as the other side."},
]

FLASHCARDS = [
    {"front": "Same Tree: the three base cases", "back": "Both None is True. Exactly one None is False. Different values is False."},
    {"front": "Same Tree: why recurse on both trees at once?", "back": "Each pair of positions must match, so you move down the same side of both trees together."},
    {"front": "Cue: 'compare two trees'", "back": "A recursion with two arguments, one per tree."},
]

RELATED = ["subtree-of-another-tree", "maximum-depth-of-binary-tree", "validate-binary-search-tree"]


WALK = {'call': 'is_same_tree(build_tree([1, 2, 3]), build_tree([1, 2, 4]))',
 'watch': ['p', 'q'],
 'notes': {'if p is None and q is None:': 'Both ran out together: this part matches.',
           'if p is None or q is None or p.val != q.val:': 'Only one is empty, or the values differ: the trees are '
                                                           'different.',
           'return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)': 'Both sides must match. The and '
                                                                                     'stops at the first mismatch, so '
                                                                                     'the rest is skipped.'}}

VIDEO = 'vRbbcKXCxOw'


LEETCODE = {
    "method": "isSameTree",
    "params": ["p: Optional[TreeNode]", "q: Optional[TreeNode]"],
    "returns": "bool",
    "ours": "is_same_tree",
    "examples": [["[1,2,3]", "[1,2,3]"], ["[1,2]", "[1,null,2]"], ["[1,2,1]", "[1,1,2]"]],
}
