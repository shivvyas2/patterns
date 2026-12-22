"""The course: Unit 0 (Python for interviews), then one unit per pattern, in the order of manifest.PATTERNS.

Each unit: a video (checked to exist, by title and channel, on 2026-12-22), a short idea, an assignment you code
and check in the browser, a quiz (Unit 0's is written here; the pattern quizzes are made by the build from the
problems' flashcards and cues), then the pattern's LeetCode problems.

Assignments are smaller than LeetCode problems: each practises the one move the pattern is built on. The build
runs every reference solution against its checks, and checks that the starter does not already pass.
"""

BASICS = {
    "id": "basics",
    "title": "Python for interviews",
    "video": {"id": "0K_eZGS5NsU", "title": "Python for Coding Interviews - Everything you need to Know", "channel": "NeetCode"},
    "deeper": {"id": "rfscVS0vtbw", "title": "Learn Python - Full Course for Beginners", "channel": "freeCodeCamp.org"},
    "idea": [
        "Interview Python is a small toolkit: lists, dictionaries, sets, loops and a few built-ins you reach for every day.",
        "Learn what each costs. Looking something up in a dict or set is O(1) on average; searching a list is O(n).",
    ],
    "quiz": [
        {"q": "What does `len({3, 1, 3, 2})` return?", "options": ["3", "4", "2", "An error"], "answer": 0,
         "why": "A set keeps one copy of each value: {1, 2, 3}."},
        {"q": "Which check is O(1) on average?", "options": ["`x in some_set`", "`x in some_list`", "`some_list.index(x)`", "`sorted(xs)[0] == x`"], "answer": 0,
         "why": "Sets and dicts hash their keys, so a lookup doesn't scan."},
        {"q": "`counts.get(w, 0) + 1` is used to…", "options": ["count a word that may not be in the dict yet", "delete a key", "sort a dict", "copy a dict"], "answer": 0,
         "why": "`get` returns the default 0 the first time a word is seen."},
        {"q": "What does `nums[-1]` give for `nums = [4, 8, 15]`?", "options": ["15", "4", "An IndexError", "None"], "answer": 0,
         "why": "Negative indexes count from the end."},
        {"q": "`for i, x in enumerate(['a', 'b'])` gives…", "options": ["(0, 'a') then (1, 'b')", "('a', 0) then ('b', 1)", "'a' then 'b'", "0 then 1"], "answer": 0,
         "why": "enumerate pairs each value with its position, position first."},
    ],
    "assignment": {
        "func": "word_counts",
        "prompt": "Return a dictionary from each word in `text` to how many times it appears. Treat words case-insensitively and split on spaces.",
        "starter": "def word_counts(text):\n    counts = {}\n    # your code here\n    return counts\n",
        "solution": "def word_counts(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts\n",
        "tests": """
CASES = [
    ("Repeats", lambda: expect(word_counts("the cat and the hat"), {"the": 2, "cat": 1, "and": 1, "hat": 1}, 'word_counts("the cat and the hat")')),
    ("Mixed case", lambda: expect(word_counts("Go go GO"), {"go": 3}, 'word_counts("Go go GO")')),
    ("Empty text", lambda: expect(word_counts(""), {}, 'word_counts("")')),
]
""",
    },
}

UNITS = {
    "hashing": {
        "idea": ["When you'd search a list again and again, remember what you've seen in a set or dict instead.",
                 "One pass with a lookup table turns O(n²) pair checks into O(n)."],
        "assignment": {
            "func": "first_repeat",
            "prompt": "Return the first value in `nums` that you see for a second time, or None if nothing repeats.",
            "starter": "def first_repeat(nums):\n    return None\n",
            "solution": "def first_repeat(nums):\n    seen = set()\n    for x in nums:\n        if x in seen:\n            return x\n        seen.add(x)\n    return None\n",
            "tests": """
CASES = [
    ("Second 3 comes before second 5", lambda: expect(first_repeat([5, 3, 1, 3, 5]), 3, "first_repeat([5, 3, 1, 3, 5])")),
    ("No repeats", lambda: expect(first_repeat([1, 2, 3]), None, "first_repeat([1, 2, 3])")),
    ("Empty", lambda: expect(first_repeat([]), None, "first_repeat([])")),
]
""",
        },
    },
    "two-pointers": {
        "idea": ["On sorted data, start one pointer at each end and move the one that makes the answer better.",
                 "Each step throws away a whole row of pairs, so you check n positions instead of n² pairs."],
        "assignment": {
            "func": "has_pair_sum",
            "prompt": "`nums` is sorted. Return True if two values at different positions add up to `target`.",
            "starter": "def has_pair_sum(nums, target):\n    left, right = 0, len(nums) - 1\n    return False\n",
            "solution": "def has_pair_sum(nums, target):\n    left, right = 0, len(nums) - 1\n    while left < right:\n        total = nums[left] + nums[right]\n        if total == target:\n            return True\n        if total < target:\n            left += 1\n        else:\n            right -= 1\n    return False\n",
            "tests": """
CASES = [
    ("Pair exists", lambda: expect(has_pair_sum([1, 3, 4, 6, 9], 10), True, "has_pair_sum([1, 3, 4, 6, 9], 10)")),
    ("No pair", lambda: expect(has_pair_sum([1, 2, 5], 9), False, "has_pair_sum([1, 2, 5], 9)")),
    ("Same value twice", lambda: expect(has_pair_sum([2, 2], 4), True, "has_pair_sum([2, 2], 4)")),
    ("One value can't pair with itself", lambda: expect(has_pair_sum([5], 10), False, "has_pair_sum([5], 10)")),
]
""",
        },
    },
    "sliding-window": {
        "idea": ["For runs of consecutive items, keep a window and update it as it slides instead of recomputing it.",
                 "Add the item entering, remove the one leaving: each step is O(1)."],
        "assignment": {
            "func": "max_window_sum",
            "prompt": "Return the largest sum of any `k` consecutive values in `nums` (k ≤ len(nums)).",
            "starter": "def max_window_sum(nums, k):\n    window = sum(nums[:k])\n    return window\n",
            "solution": "def max_window_sum(nums, k):\n    window = sum(nums[:k])\n    best = window\n    for i in range(k, len(nums)):\n        window += nums[i] - nums[i - k]\n        best = max(best, window)\n    return best\n",
            "tests": """
CASES = [
    ("Best window at the end", lambda: expect(max_window_sum([1, 2, 3, 9, 8], 2), 17, "max_window_sum([1, 2, 3, 9, 8], 2)")),
    ("Negatives", lambda: expect(max_window_sum([-4, -1, -7, -2], 2), -5, "max_window_sum([-4, -1, -7, -2], 2)")),
    ("Whole list", lambda: expect(max_window_sum([3, 1, 2], 3), 6, "max_window_sum([3, 1, 2], 3)")),
]
""",
        },
    },
    "stack": {
        "idea": ["When the newest thing you've seen is the first one you need to match or undo, use a stack.",
                 "Push as you go; pop when the top pairs up with what's in front of you."],
        "assignment": {
            "func": "remove_pairs",
            "prompt": "Repeatedly remove two equal letters standing next to each other until none are left. Return what remains: \"abbaca\" → \"ca\".",
            "starter": "def remove_pairs(s):\n    stack = []\n    return ''.join(stack)\n",
            "solution": "def remove_pairs(s):\n    stack = []\n    for ch in s:\n        if stack and stack[-1] == ch:\n            stack.pop()\n        else:\n            stack.append(ch)\n    return ''.join(stack)\n",
            "tests": """
CASES = [
    ("Chain reaction", lambda: expect(remove_pairs("abbaca"), "ca", 'remove_pairs("abbaca")')),
    ("Everything cancels", lambda: expect(remove_pairs("aabb"), "", 'remove_pairs("aabb")')),
    ("Nothing to remove", lambda: expect(remove_pairs("abc"), "abc", 'remove_pairs("abc")')),
]
""",
        },
    },
    "binary-search": {
        "idea": ["If the answer is in sorted order, or a yes/no flips once, halve the range each step.",
                 "Get the loop invariant right (what's always true about lo and hi) and the off-by-ones take care of themselves."],
        "assignment": {
            "func": "first_at_least",
            "prompt": "`nums` is sorted. Return the index of the first value ≥ `x`, or len(nums) if there is none.",
            "starter": "def first_at_least(nums, x):\n    lo, hi = 0, len(nums)\n    return lo\n",
            "solution": "def first_at_least(nums, x):\n    lo, hi = 0, len(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < x:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n",
            "tests": """
CASES = [
    ("In the middle", lambda: expect(first_at_least([1, 3, 3, 5, 8], 3), 1, "first_at_least([1, 3, 3, 5, 8], 3)")),
    ("Between values", lambda: expect(first_at_least([1, 3, 5, 8], 6), 3, "first_at_least([1, 3, 5, 8], 6)")),
    ("Bigger than all", lambda: expect(first_at_least([1, 2], 9), 2, "first_at_least([1, 2], 9)")),
    ("Smaller than all", lambda: expect(first_at_least([4, 6], 1), 0, "first_at_least([4, 6], 1)")),
]
""",
        },
    },
    "linked-list": {
        "idea": ["Linked lists are about pointers, not indexes: draw the boxes and arrows before you write a line.",
                 "Two pointers moving at different speeds find the middle, the end, or a loop in one pass."],
        "assignment": {
            "func": "middle_value",
            "prompt": "Return the value of the middle node of the list starting at `head`. With two middles, return the second.",
            "starter": "def middle_value(head):\n    slow = fast = head\n    return slow.val\n",
            "solution": "def middle_value(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    return slow.val\n",
            "tests": """
CASES = [
    ("Odd length", lambda: expect(middle_value(build_list([1, 2, 3, 4, 5])), 3, "middle_value(1→2→3→4→5)")),
    ("Even length: second middle", lambda: expect(middle_value(build_list([1, 2, 3, 4])), 3, "middle_value(1→2→3→4)")),
    ("One node", lambda: expect(middle_value(build_list([7])), 7, "middle_value(7)")),
]
""",
        },
    },
    "trees": {
        "idea": ["Most tree problems are: answer for the left subtree, answer for the right, combine them at the node.",
                 "Write what a function returns for one node and trust the recursion for the rest."],
        "assignment": {
            "func": "height",
            "prompt": "Return the number of nodes on the longest path from `root` down to a leaf (0 for an empty tree).",
            "starter": "def height(root):\n    if root is None:\n        return 0\n    return 1\n",
            "solution": "def height(root):\n    if root is None:\n        return 0\n    return 1 + max(height(root.left), height(root.right))\n",
            "tests": """
CASES = [
    ("Lopsided", lambda: expect(height(build_tree([1, 2, 3, 4, None, None, None, 5])), 4, "height([1, 2, 3, 4, null, null, null, 5])")),
    ("Balanced", lambda: expect(height(build_tree([1, 2, 3])), 2, "height([1, 2, 3])")),
    ("Empty", lambda: expect(height(None), 0, "height(None)")),
]
""",
        },
    },
    "tries": {
        "idea": ["A trie stores words letter by letter, so every word that shares a start shares a path.",
                 "Prefix questions become one walk down the tree, no matter how many words there are."],
        "assignment": {
            "func": "count_with_prefix",
            "prompt": "Build a trie from `words` (dicts of dicts are fine) and return how many of the words start with `prefix`.",
            "starter": "def count_with_prefix(words, prefix):\n    root = {}\n    return 0\n",
            "solution": "def count_with_prefix(words, prefix):\n    root = {}\n    for w in words:\n        node = root\n        for ch in w:\n            node = node.setdefault(ch, {})\n            node['#'] = node.get('#', 0) + 1\n    node = root\n    for ch in prefix:\n        if ch not in node:\n            return 0\n        node = node[ch]\n    return node.get('#', len(words)) if prefix else len(words)\n",
            "tests": """
CASES = [
    ("Shared start", lambda: expect(count_with_prefix(["car", "cart", "cat", "dog"], "ca"), 3, 'count_with_prefix(["car", "cart", "cat", "dog"], "ca")')),
    ("Whole word as prefix", lambda: expect(count_with_prefix(["car", "cart"], "car"), 2, 'count_with_prefix(["car", "cart"], "car")')),
    ("No match", lambda: expect(count_with_prefix(["dog"], "ca"), 0, 'count_with_prefix(["dog"], "ca")')),
    ("Empty prefix matches all", lambda: expect(count_with_prefix(["a", "b"], ""), 2, 'count_with_prefix(["a", "b"], "")')),
]
""",
        },
    },
    "heap": {
        "idea": ["When you keep needing the smallest (or largest) of a changing set, keep it in a heap.",
                 "Python's heapq is a min-heap; for 'top k', keep a heap of size k."],
        "assignment": {
            "func": "k_smallest",
            "prompt": "Return the `k` smallest values in `nums`, smallest first. Use heapq.",
            "starter": "import heapq\n\ndef k_smallest(nums, k):\n    return []\n",
            "solution": "import heapq\n\ndef k_smallest(nums, k):\n    heap = list(nums)\n    heapq.heapify(heap)\n    return [heapq.heappop(heap) for _ in range(min(k, len(heap)))]\n",
            "tests": """
CASES = [
    ("Three smallest", lambda: expect(k_smallest([7, 2, 9, 4, 1], 3), [1, 2, 4], "k_smallest([7, 2, 9, 4, 1], 3)")),
    ("Duplicates", lambda: expect(k_smallest([5, 1, 1], 2), [1, 1], "k_smallest([5, 1, 1], 2)")),
    ("k bigger than the list", lambda: expect(k_smallest([3], 5), [3], "k_smallest([3], 5)")),
]
""",
        },
    },
    "backtracking": {
        "idea": ["Build the answer one choice at a time; when a path is finished or hopeless, undo the last choice and try the next.",
                 "Choose, explore, un-choose: the same three lines in every backtracking solution."],
        "assignment": {
            "func": "bitstrings",
            "prompt": "Return every string of `n` characters made of '0' and '1', in increasing order.",
            "starter": "def bitstrings(n):\n    out = []\n    return out\n",
            "solution": "def bitstrings(n):\n    out, path = [], []\n    def go():\n        if len(path) == n:\n            out.append(''.join(path))\n            return\n        for ch in '01':\n            path.append(ch)\n            go()\n            path.pop()\n    go()\n    return out\n",
            "tests": """
CASES = [
    ("Two bits", lambda: expect(bitstrings(2), ["00", "01", "10", "11"], "bitstrings(2)")),
    ("One bit", lambda: expect(bitstrings(1), ["0", "1"], "bitstrings(1)")),
    ("Zero bits: one empty string", lambda: expect(bitstrings(0), [""], "bitstrings(0)")),
]
""",
        },
    },
    "graphs": {
        "idea": ["Turn the input into neighbours, then visit with DFS or BFS and mark what you've seen.",
                 "Counting how many times you start a fresh search counts the connected pieces."],
        "assignment": {
            "func": "count_groups",
            "prompt": "There are `n` people, numbered 0 to n-1, and `pairs` of friends. Return how many separate friend groups there are.",
            "starter": "def count_groups(n, pairs):\n    friends = {i: [] for i in range(n)}\n    return 0\n",
            "solution": "def count_groups(n, pairs):\n    friends = {i: [] for i in range(n)}\n    for a, b in pairs:\n        friends[a].append(b)\n        friends[b].append(a)\n    seen, groups = set(), 0\n    for start in range(n):\n        if start in seen:\n            continue\n        groups += 1\n        stack = [start]\n        seen.add(start)\n        while stack:\n            for nxt in friends[stack.pop()]:\n                if nxt not in seen:\n                    seen.add(nxt)\n                    stack.append(nxt)\n    return groups\n",
            "tests": """
CASES = [
    ("Two groups", lambda: expect(count_groups(5, [[0, 1], [1, 2], [3, 4]]), 2, "count_groups(5, [[0, 1], [1, 2], [3, 4]])")),
    ("Everyone alone", lambda: expect(count_groups(3, []), 3, "count_groups(3, [])")),
    ("A loop of friends", lambda: expect(count_groups(3, [[0, 1], [1, 2], [2, 0]]), 1, "count_groups(3, [[0, 1], [1, 2], [2, 0]])")),
]
""",
        },
    },
    "advanced-graphs": {
        "idea": ["When edges have costs, BFS isn't enough: always expand the cheapest place you can reach next (Dijkstra).",
                 "A heap of (cost so far, node) does the choosing for you."],
        "assignment": {
            "func": "cheapest",
            "prompt": "`roads` are [a, b, cost] one-way roads between towns 0 to n-1. Return the cheapest total cost from `src` to `dst`, or -1 if you can't get there.",
            "starter": "import heapq\n\ndef cheapest(n, roads, src, dst):\n    return -1\n",
            "solution": "import heapq\n\ndef cheapest(n, roads, src, dst):\n    out = {i: [] for i in range(n)}\n    for a, b, c in roads:\n        out[a].append((b, c))\n    best = {}\n    heap = [(0, src)]\n    while heap:\n        cost, town = heapq.heappop(heap)\n        if town in best:\n            continue\n        best[town] = cost\n        if town == dst:\n            return cost\n        for nxt, c in out[town]:\n            if nxt not in best:\n                heapq.heappush(heap, (cost + c, nxt))\n    return -1\n",
            "tests": """
CASES = [
    ("Two hops beat one", lambda: expect(cheapest(3, [[0, 2, 10], [0, 1, 2], [1, 2, 3]], 0, 2), 5, "cheapest(3, [[0, 2, 10], [0, 1, 2], [1, 2, 3]], 0, 2)")),
    ("Unreachable", lambda: expect(cheapest(3, [[1, 0, 1]], 0, 2), -1, "cheapest(3, [[1, 0, 1]], 0, 2)")),
    ("Already there", lambda: expect(cheapest(2, [], 1, 1), 0, "cheapest(2, [], 1, 1)")),
]
""",
        },
    },
    "dp-1d": {
        "idea": ["If the answer for n is built from answers for smaller n, write that rule down and fill a table from the bottom.",
                 "Usually you only need the last one or two answers, so the table can shrink to a couple of variables."],
        "assignment": {
            "func": "ways",
            "prompt": "You can climb 1, 2 or 3 steps at a time. Return how many different ways there are to climb `n` steps.",
            "starter": "def ways(n):\n    return 1\n",
            "solution": "def ways(n):\n    table = [1, 1, 2]\n    for i in range(3, n + 1):\n        table.append(table[i - 1] + table[i - 2] + table[i - 3])\n    return table[n]\n",
            "tests": """
CASES = [
    ("Four steps", lambda: expect(ways(4), 7, "ways(4)")),
    ("Three steps", lambda: expect(ways(3), 4, "ways(3)")),
    ("Zero steps: one way (stand still)", lambda: expect(ways(0), 1, "ways(0)")),
    ("Ten steps", lambda: expect(ways(10), 274, "ways(10)")),
]
""",
        },
    },
    "dp-2d": {
        "idea": ["With two things changing (a row and a column, two strings), the table becomes a grid.",
                 "Each cell is built from its neighbours above and to the left; fill row by row."],
        "assignment": {
            "func": "paths",
            "prompt": "`grid` has 0 for open and 1 for wall. Moving only right or down, how many paths go from the top-left to the bottom-right?",
            "starter": "def paths(grid):\n    rows, cols = len(grid), len(grid[0])\n    return 0\n",
            "solution": "def paths(grid):\n    rows, cols = len(grid), len(grid[0])\n    table = [[0] * cols for _ in range(rows)]\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == 1:\n                continue\n            if r == 0 and c == 0:\n                table[r][c] = 1\n                continue\n            table[r][c] = (table[r - 1][c] if r else 0) + (table[r][c - 1] if c else 0)\n    return table[-1][-1]\n",
            "tests": """
CASES = [
    ("Open 3×3", lambda: expect(paths([[0, 0, 0], [0, 0, 0], [0, 0, 0]]), 6, "paths(3×3 open)")),
    ("Wall in the middle", lambda: expect(paths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]), 2, "paths(3×3, wall at centre)")),
    ("Blocked start", lambda: expect(paths([[1, 0], [0, 0]]), 0, "paths([[1, 0], [0, 0]])")),
]
""",
        },
    },
    "greedy": {
        "idea": ["Sometimes the best local move is always safe, so you never need to look back.",
                 "The hard part is convincing yourself it's safe: try to break it with a small example first."],
        "assignment": {
            "func": "total_profit",
            "prompt": "You may buy and sell a stock as many times as you like (one share at a time). Return the most profit from `prices`.",
            "starter": "def total_profit(prices):\n    return 0\n",
            "solution": "def total_profit(prices):\n    return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, len(prices)))\n",
            "tests": """
CASES = [
    ("Ups and downs", lambda: expect(total_profit([7, 1, 5, 3, 6, 4]), 7, "total_profit([7, 1, 5, 3, 6, 4])")),
    ("Always rising", lambda: expect(total_profit([1, 2, 3, 4]), 3, "total_profit([1, 2, 3, 4])")),
    ("Always falling", lambda: expect(total_profit([5, 3, 1]), 0, "total_profit([5, 3, 1])")),
]
""",
        },
    },
    "intervals": {
        "idea": ["Sort intervals by start, then walk through them once, comparing each with the last one you kept.",
                 "Overlap is one check: the next start is before the current end."],
        "assignment": {
            "func": "covered",
            "prompt": "Return the total length covered by `intervals` ([start, end] pairs), counting overlapping parts once.",
            "starter": "def covered(intervals):\n    total = 0\n    return total\n",
            "solution": "def covered(intervals):\n    total, end = 0, None\n    for s, e in sorted(intervals):\n        if end is None or s > end:\n            total += e - s\n            end = e\n        elif e > end:\n            total += e - end\n            end = e\n    return total\n",
            "tests": """
CASES = [
    ("Overlap counted once", lambda: expect(covered([[1, 4], [2, 6], [8, 9]]), 6, "covered([[1, 4], [2, 6], [8, 9]])")),
    ("One inside another", lambda: expect(covered([[1, 10], [3, 4]]), 9, "covered([[1, 10], [3, 4]])")),
    ("Unsorted input", lambda: expect(covered([[5, 7], [1, 2]]), 3, "covered([[5, 7], [1, 2]])")),
    ("None", lambda: expect(covered([]), 0, "covered([])")),
]
""",
        },
    },
    "matrix": {
        "idea": ["Matrix problems are index bookkeeping: name the row and column, and write where each cell moves.",
                 "Check your formula on the corners of a small grid before trusting it."],
        "assignment": {
            "func": "transpose",
            "prompt": "Return the transpose of `grid`: row r, column c moves to row c, column r. The grid may not be square.",
            "starter": "def transpose(grid):\n    return grid\n",
            "solution": "def transpose(grid):\n    return [[grid[r][c] for r in range(len(grid))] for c in range(len(grid[0]))]\n",
            "tests": """
CASES = [
    ("2×3 becomes 3×2", lambda: expect(transpose([[1, 2, 3], [4, 5, 6]]), [[1, 4], [2, 5], [3, 6]], "transpose([[1, 2, 3], [4, 5, 6]])")),
    ("Square", lambda: expect(transpose([[1, 2], [3, 4]]), [[1, 3], [2, 4]], "transpose([[1, 2], [3, 4]])")),
    ("One row", lambda: expect(transpose([[7, 8]]), [[7], [8]], "transpose([[7, 8]])")),
]
""",
        },
    },
    "bits": {
        "idea": ["Numbers are bits: & keeps shared bits, | combines, ^ flips, and >> and << shift.",
                 "`n & (n - 1)` clears the lowest set bit, a trick behind several classic problems."],
        "assignment": {
            "func": "is_power_of_two",
            "prompt": "Return True if `n` is a power of two (1, 2, 4, 8, …). Try it without a loop.",
            "starter": "def is_power_of_two(n):\n    return False\n",
            "solution": "def is_power_of_two(n):\n    return n > 0 and n & (n - 1) == 0\n",
            "tests": """
CASES = [
    ("64", lambda: expect(is_power_of_two(64), True, "is_power_of_two(64)")),
    ("One is 2 to the 0", lambda: expect(is_power_of_two(1), True, "is_power_of_two(1)")),
    ("Twelve", lambda: expect(is_power_of_two(12), False, "is_power_of_two(12)")),
    ("Zero", lambda: expect(is_power_of_two(0), False, "is_power_of_two(0)")),
]
""",
        },
    },
}
