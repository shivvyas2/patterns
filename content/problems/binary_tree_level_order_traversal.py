SUMMARY = "Return the values of a binary tree grouped by level, top to bottom, and left to right within each level."

CUES = [
    "level by level",
    "group nodes by depth",
    "left to right on each row",
]

IDEA = "Use a queue. At the start of each round, the queue holds exactly one level. Take that many nodes off the front, record their values, and push their children for the next round."

APPROACHES = [
    {"name": "Depth-first with a depth argument", "idea": "Recurse, passing the depth, and append each value to the list for that depth, adding a new list when you first reach a depth.", "time": "O(n)", "space": "O(h) stack plus the output"},
    {"name": "Queue, one level per round", "idea": "Record len(queue) at the start of each round and process exactly that many nodes. Children go to the back for the next round.", "time": "O(n)", "space": "O(w), w = widest level"},
]

STARTER = '''def level_order(root: TreeNode | None) -> list[list[int]]:
    # Return one list of values per level, top to bottom.
    pass
'''

SOLUTION = '''from collections import deque


def level_order(root: TreeNode | None) -> list[list[int]]:
    levels = []
    queue = deque([root] if root else [])
    while queue:
        level = []
        for _ in range(len(queue)):  # exactly the nodes of this level
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        levels.append(level)
    return levels
'''

TESTS = '''
def _chain(n):
    root = TreeNode(1)
    node = root
    for v in range(2, n + 1):
        node.right = TreeNode(v)
        node = node.right
    return root


def _large():
    got = level_order(build_tree(list(range(1, 2**13))))
    expect([len(level) for level in got], [2**i for i in range(13)], "level sizes of a full tree")
    expect(got[-1][:3], [4096, 4097, 4098], "start of the last level")


CASES = [
    ("Mixed tree", lambda: expect(level_order(build_tree([3, 9, 20, None, None, 15, 7])), [[3], [9, 20], [15, 7]], "level_order([3, 9, 20, None, None, 15, 7])")),
    ("Empty tree", lambda: expect(level_order(None), [], "level_order(None)")),
    ("One node", lambda: expect(level_order(build_tree([1])), [[1]], "level_order([1])")),
    ("Right chain", lambda: expect(level_order(build_tree([1, None, 2, None, 3])), [[1], [2], [3]], "level_order([1, None, 2, None, 3])")),
    ("Gaps in the middle", lambda: expect(level_order(build_tree([1, 2, 3, None, 4, 5])), [[1], [2, 3], [4, 5]], "level_order([1, 2, 3, None, 4, 5])")),
    ("Negative values", lambda: expect(level_order(build_tree([-1, -2, -3])), [[-1], [-2, -3]], "level_order([-1, -2, -3])")),
    ("Chain 2,000 deep", lambda: expect(len(level_order(_chain(2000))), 2000, "levels of a 2,000-node chain")),
    ("Full tree with 8,191 nodes", _large),
]
'''

TRAPS = [
    "Looping while the queue is non-empty without fixing the level size first. len(queue) changes as you push children, so save it before the loop.",
    "Using a list and pop(0) as the queue. That is O(n) per pop. Use collections.deque.",
    "Returning [[]] for an empty tree instead of [].",
]

FOLLOWUPS = [
    {"q": "How do you get a zigzag order?", "a": "Same traversal, but reverse every other level before you add it to the answer."},
    {"q": "How would you get bottom-up order?", "a": "Collect the levels as usual and reverse the list at the end."},
    {"q": "Can you do it with recursion?", "a": "Yes, pass the depth and append to levels[depth], adding a new list when depth equals len(levels). Still O(n)."},
]

FLASHCARDS = [
    {"front": "Level order: how do you know where one level ends?", "back": "Read len(queue) at the start of the round and process exactly that many nodes."},
    {"front": "Level order: which queue type in Python?", "back": "collections.deque, because popleft is O(1)."},
    {"front": "Cue: 'level by level' or 'row by row'", "back": "Breadth-first search with a queue."},
]

RELATED = ["binary-tree-right-side-view", "maximum-depth-of-binary-tree", "serialize-and-deserialize-binary-tree"]


WALK = {'call': 'level_order(build_tree([3, 9, 20, None, None, 15, 7]))',
 'watch': ['queue = [n.val for n in queue]', 'level', 'levels'],
 'notes': {'queue = deque([root] if root else [])': 'The queue holds nodes waiting to be visited.',
           'for _ in range(len(queue)):': 'Freeze the queue size: this many nodes make up the current level.',
           'node = queue.popleft()': 'Take the next node of this level.',
           'level.append(node.val)': "Record it in this level's row.",
           'queue.append(node.left)': 'Children join the back, so they are handled in the next level.',
           'levels.append(level)': 'The level is finished; store its row.'}}

VIDEO = '6ZnyEApgFYg'


LEETCODE = {
    "method": "levelOrder",
    "params": ["root: Optional[TreeNode]"],
    "returns": "List[List[int]]",
    "ours": "level_order",
    "examples": [["[3,9,20,null,null,15,7]"], ["[1]"], ["[]"]],
}
