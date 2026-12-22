"""Shared shapes for linked-list and tree problems.

These are loaded before your code and before the checks, the same way
LeetCode provides ListNode and TreeNode.
"""


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

    def __repr__(self):
        return f"ListNode({to_list(self)})"


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

    def __repr__(self):
        return f"TreeNode({to_level_list(self)})"


def build_list(values):
    """[1, 2, 3] -> 1 -> 2 -> 3. Returns the head, or None for []."""
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head


def to_list(head, limit=10_000):
    """1 -> 2 -> 3 -> [1, 2, 3]. Stops after `limit` nodes so a cycle can't hang."""
    out = []
    while head is not None and len(out) < limit:
        out.append(head.val)
        head = head.next
    return out


def build_tree(values):
    """Level order with None for gaps, as LeetCode writes trees: [3, 9, 20, None, None, 15, 7]."""
    if not values or values[0] is None:
        return None
    nodes = [None if v is None else TreeNode(v) for v in values]
    kids = iter(nodes[1:])
    for node in nodes:
        if node is None:
            continue
        node.left = next(kids, None)
        node.right = next(kids, None)
    return nodes[0]


def to_level_list(root):
    """The reverse of build_tree, trailing Nones trimmed."""
    out, queue = [], [root]
    while queue:
        node = queue.pop(0)
        if node is None:
            out.append(None)
            continue
        out.append(node.val)
        queue.append(node.left)
        queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out
