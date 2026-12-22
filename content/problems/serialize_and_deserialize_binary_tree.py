SUMMARY = "Write a class that turns a binary tree into a string and turns that string back into the same tree. You choose the string format."

CUES = [
    "turn a tree into a string and back",
    "you design the format",
    "must keep the shape, not just the values",
]

IDEA = "Write the tree level by level, using a marker such as # for a missing child, with commas between tokens. To rebuild, read the tokens in the same order: each node taken from a queue gets the next two tokens as its left and right children."

APPROACHES = [
    {"name": "Preorder values only", "idea": "Write just the values in preorder. This loses the shape, so many trees give the same string and you can't rebuild them.", "time": "O(n)", "space": "O(n)"},
    {"name": "Level order with a marker for None", "idea": "Write every node, including None for missing children, in breadth-first order. Rebuild with a queue, giving each node the next two tokens.", "time": "O(n)", "space": "O(n)"},
]

STARTER = '''class Codec:
    def serialize(self, root: TreeNode | None) -> str:
        # Return a string that describes the whole tree.
        pass

    def deserialize(self, data: str) -> TreeNode | None:
        # Rebuild the same tree from the string that serialize returned.
        pass
'''

SOLUTION = '''from collections import deque


class Codec:
    def serialize(self, root: TreeNode | None) -> str:
        tokens = []
        queue = deque([root])
        while queue:
            node = queue.popleft()
            if node is None:
                tokens.append("#")
            else:
                tokens.append(str(node.val))
                queue.append(node.left)
                queue.append(node.right)
        return ",".join(tokens)

    def deserialize(self, data: str) -> TreeNode | None:
        tokens = data.split(",")
        if tokens[0] == "#":
            return None
        root = TreeNode(int(tokens[0]))
        queue = deque([root])
        i = 1
        while queue:
            node = queue.popleft()
            if tokens[i] != "#":
                node.left = TreeNode(int(tokens[i]))
                queue.append(node.left)
            if tokens[i + 1] != "#":
                node.right = TreeNode(int(tokens[i + 1]))
                queue.append(node.right)
            i += 2
        return root
'''

TESTS = '''
def _round_trip(root):
    data = Codec().serialize(root)
    return to_level_list(Codec().deserialize(data))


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


def _deep():
    out = Codec().deserialize(Codec().serialize(_chain(3000, "left")))
    depth, node = 0, out
    while node:
        depth, node = depth + 1, node.left
    expect(depth, 3000, "depth after a round trip of a 3,000-node chain")


CASES = [
    ("Mixed tree", lambda: expect(_round_trip(build_tree([1, 2, 3, None, None, 4, 5])), [1, 2, 3, None, None, 4, 5], "round trip of [1, 2, 3, None, None, 4, 5]")),
    ("Empty tree", lambda: expect(Codec().deserialize(Codec().serialize(None)), None, "round trip of None")),
    ("One node", lambda: expect(_round_trip(build_tree([7])), [7], "round trip of [7]")),
    ("serialize returns a string", lambda: expect(isinstance(Codec().serialize(build_tree([1, 2])), str), True, "type of serialize result")),
    ("Negative and multi-digit values", lambda: expect(_round_trip(build_tree([-1, 10, 200, None, 3, -45])), [-1, 10, 200, None, 3, -45], "round trip with -1, 10, 200")),
    ("Only a right child", lambda: expect(_round_trip(build_tree([1, None, 2])), [1, None, 2], "round trip of [1, None, 2]")),
    ("Duplicate values", lambda: expect(_round_trip(build_tree([2, 2, 2, 2, None, None, 2])), [2, 2, 2, 2, None, None, 2], "round trip with duplicates")),
    ("Chain 3,000 deep", _deep),
    ("Full tree with 8,191 nodes", lambda: expect(_round_trip(build_tree(list(range(1, 2**13)))), list(range(1, 2**13)), "round trip of a full tree")),
]
'''

TRAPS = [
    "Writing only the values. Without a marker for missing children, different shapes give the same string.",
    "Using a separator that can appear in a value, or forgetting that values can be negative or have several digits.",
    "Keeping state in the object between serialize and deserialize. A fresh Codec must be able to decode the string.",
]

FOLLOWUPS = [
    {"q": "Can you use preorder instead?", "a": "Yes. Preorder with # markers for None works: read the next token, and if it isn't #, build the left subtree and then the right. It is shorter but recurses."},
    {"q": "How would you make the string smaller?", "a": "Drop trailing # markers, or write a binary format with a bit per missing child. For a BST, preorder values alone are enough, since order rebuilds the shape."},
    {"q": "Why does the format need to be self-describing?", "a": "The decoder only gets the string, with no shared state, so every piece of structure has to be in it."},
]

FLASHCARDS = [
    {"front": "Serialize a tree: why mark missing children?", "back": "Without markers, the shape is lost and several trees share one string."},
    {"front": "Deserialize a level-order string: what do you do with each node from the queue?", "back": "Read the next two tokens and make them its left and right children, queueing the real ones."},
    {"front": "Serialize a tree: why choose BFS over recursion?", "back": "It doesn't hit the recursion limit on a deep tree."},
]

RELATED = ["construct-binary-tree-from-preorder-and-inorder", "binary-tree-level-order-traversal", "same-tree"]


WALK = {'call': 'c = Codec()\ns = c.serialize(build_tree([1, 2, 3, None, None, 4, 5]))\nto_level_list(c.deserialize(s))',
 'watch': ['tokens', 'queue = [n.val if n else None for n in queue]', 'i', 'data'],
 'pointers': {'i': 'tokens'},
 'notes': {'tokens = []': 'The pieces of the string are collected here, walking the tree level by level.',
           'tokens.append("#")': 'A missing child is written as #, so the shape is saved too.',
           'tokens.append(str(node.val))': 'Write the value.',
           'return ",".join(tokens)': 'The whole tree is now one string.',
           'tokens = data.split(",")': 'Back to a list of pieces.',
           'root = TreeNode(int(tokens[0]))': 'The first token is the root.',
           'if tokens[i] != "#":': "Read the next two tokens as this node's children.",
           'i += 2': 'Each node consumes exactly two tokens.'}}

VIDEO = 'u4JAi2JJhI8'


LEETCODE = {
    "design": "Codec",
    "methods": {"serialize": ["root: TreeNode"], "deserialize": ["data: str"]},
    "returns": {"serialize": "str", "deserialize": "TreeNode"},
    "argnames": ["root"],
    "examples": [["[1,2,3,null,null,4,5]"], ["[]"]],
    "driver": (
        "def drive(ns, args):\n"
        "    # LeetCode's judge: deserialize(serialize(root)) must give the same tree back.\n"
        "    root = ns['build_tree'](args[0])\n"
        "    return ns['Codec']().deserialize(ns['Codec']().serialize(root)) or []\n"
    ),
}
