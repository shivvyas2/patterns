"""The 100 problems, in study order: pattern, then difficulty.

Each row: (slug, LeetCode number, title, difficulty, pattern, lists, premium).
lists: b75 = Blind 75, nc150 = NeetCode 150. Problem text is never copied:
each problem page links to LeetCode for the official statement.
"""

PATTERNS = [
    ("hashing", "Arrays and hashing"),
    ("two-pointers", "Two pointers"),
    ("sliding-window", "Sliding window"),
    ("stack", "Stack"),
    ("binary-search", "Binary search"),
    ("linked-list", "Linked list"),
    ("trees", "Trees"),
    ("tries", "Tries"),
    ("heap", "Heap"),
    ("backtracking", "Backtracking"),
    ("graphs", "Graphs"),
    ("advanced-graphs", "Advanced graphs"),
    ("dp-1d", "1-D dynamic programming"),
    ("dp-2d", "2-D dynamic programming"),
    ("greedy", "Greedy"),
    ("intervals", "Intervals"),
    ("matrix", "Matrix"),
    ("bits", "Bit manipulation"),
]

B, N = "b75", "nc150"
PROBLEMS = [
    # Arrays and hashing
    ("contains-duplicate", 217, "Contains Duplicate", "Easy", "hashing", [B, N], False),
    ("valid-anagram", 242, "Valid Anagram", "Easy", "hashing", [B, N], False),
    ("two-sum", 1, "Two Sum", "Easy", "hashing", [B, N], False),
    ("group-anagrams", 49, "Group Anagrams", "Medium", "hashing", [B, N], False),
    ("top-k-frequent-elements", 347, "Top K Frequent Elements", "Medium", "hashing", [B, N], False),
    ("encode-and-decode-strings", 271, "Encode and Decode Strings", "Medium", "hashing", [B, N], True),
    ("product-of-array-except-self", 238, "Product of Array Except Self", "Medium", "hashing", [B, N], False),
    ("longest-consecutive-sequence", 128, "Longest Consecutive Sequence", "Medium", "hashing", [B, N], False),
    # Two pointers
    ("valid-palindrome", 125, "Valid Palindrome", "Easy", "two-pointers", [B, N], False),
    ("two-sum-ii", 167, "Two Sum II - Input Array Is Sorted", "Medium", "two-pointers", [N], False),
    ("3sum", 15, "3Sum", "Medium", "two-pointers", [B, N], False),
    ("container-with-most-water", 11, "Container With Most Water", "Medium", "two-pointers", [B, N], False),
    ("trapping-rain-water", 42, "Trapping Rain Water", "Hard", "two-pointers", [N], False),
    # Sliding window
    ("best-time-to-buy-and-sell-stock", 121, "Best Time to Buy and Sell Stock", "Easy", "sliding-window", [B, N], False),
    ("longest-substring-without-repeating-characters", 3, "Longest Substring Without Repeating Characters", "Medium", "sliding-window", [B, N], False),
    ("longest-repeating-character-replacement", 424, "Longest Repeating Character Replacement", "Medium", "sliding-window", [B, N], False),
    ("permutation-in-string", 567, "Permutation in String", "Medium", "sliding-window", [N], False),
    ("minimum-window-substring", 76, "Minimum Window Substring", "Hard", "sliding-window", [B, N], False),
    ("sliding-window-maximum", 239, "Sliding Window Maximum", "Hard", "sliding-window", [N], False),
    # Stack
    ("valid-parentheses", 20, "Valid Parentheses", "Easy", "stack", [B, N], False),
    ("min-stack", 155, "Min Stack", "Medium", "stack", [N], False),
    ("evaluate-reverse-polish-notation", 150, "Evaluate Reverse Polish Notation", "Medium", "stack", [N], False),
    ("generate-parentheses", 22, "Generate Parentheses", "Medium", "stack", [N], False),
    ("daily-temperatures", 739, "Daily Temperatures", "Medium", "stack", [N], False),
    ("largest-rectangle-in-histogram", 84, "Largest Rectangle in Histogram", "Hard", "stack", [N], False),
    # Binary search
    ("binary-search", 704, "Binary Search", "Easy", "binary-search", [N], False),
    ("search-a-2d-matrix", 74, "Search a 2D Matrix", "Medium", "binary-search", [N], False),
    ("koko-eating-bananas", 875, "Koko Eating Bananas", "Medium", "binary-search", [N], False),
    ("find-minimum-in-rotated-sorted-array", 153, "Find Minimum in Rotated Sorted Array", "Medium", "binary-search", [B, N], False),
    ("search-in-rotated-sorted-array", 33, "Search in Rotated Sorted Array", "Medium", "binary-search", [B, N], False),
    ("median-of-two-sorted-arrays", 4, "Median of Two Sorted Arrays", "Hard", "binary-search", [N], False),
    # Linked list
    ("reverse-linked-list", 206, "Reverse Linked List", "Easy", "linked-list", [B, N], False),
    ("merge-two-sorted-lists", 21, "Merge Two Sorted Lists", "Easy", "linked-list", [B, N], False),
    ("linked-list-cycle", 141, "Linked List Cycle", "Easy", "linked-list", [B, N], False),
    ("reorder-list", 143, "Reorder List", "Medium", "linked-list", [B, N], False),
    ("remove-nth-node-from-end-of-list", 19, "Remove Nth Node From End of List", "Medium", "linked-list", [B, N], False),
    ("add-two-numbers", 2, "Add Two Numbers", "Medium", "linked-list", [N], False),
    ("lru-cache", 146, "LRU Cache", "Medium", "linked-list", [N], False),
    ("merge-k-sorted-lists", 23, "Merge k Sorted Lists", "Hard", "linked-list", [B, N], False),
    # Trees
    ("invert-binary-tree", 226, "Invert Binary Tree", "Easy", "trees", [B, N], False),
    ("maximum-depth-of-binary-tree", 104, "Maximum Depth of Binary Tree", "Easy", "trees", [B, N], False),
    ("diameter-of-binary-tree", 543, "Diameter of Binary Tree", "Easy", "trees", [N], False),
    ("same-tree", 100, "Same Tree", "Easy", "trees", [B, N], False),
    ("subtree-of-another-tree", 572, "Subtree of Another Tree", "Easy", "trees", [B, N], False),
    ("lowest-common-ancestor-of-a-bst", 235, "Lowest Common Ancestor of a Binary Search Tree", "Medium", "trees", [B, N], False),
    ("binary-tree-level-order-traversal", 102, "Binary Tree Level Order Traversal", "Medium", "trees", [B, N], False),
    ("binary-tree-right-side-view", 199, "Binary Tree Right Side View", "Medium", "trees", [N], False),
    ("validate-binary-search-tree", 98, "Validate Binary Search Tree", "Medium", "trees", [B, N], False),
    ("kth-smallest-element-in-a-bst", 230, "Kth Smallest Element in a BST", "Medium", "trees", [B, N], False),
    ("construct-binary-tree-from-preorder-and-inorder", 105, "Construct Binary Tree from Preorder and Inorder Traversal", "Medium", "trees", [B, N], False),
    ("binary-tree-maximum-path-sum", 124, "Binary Tree Maximum Path Sum", "Hard", "trees", [B, N], False),
    ("serialize-and-deserialize-binary-tree", 297, "Serialize and Deserialize Binary Tree", "Hard", "trees", [B, N], False),
    # Tries
    ("implement-trie", 208, "Implement Trie (Prefix Tree)", "Medium", "tries", [B, N], False),
    ("design-add-and-search-words", 211, "Design Add and Search Words Data Structure", "Medium", "tries", [B, N], False),
    ("word-search-ii", 212, "Word Search II", "Hard", "tries", [B, N], False),
    # Heap
    ("kth-largest-element-in-an-array", 215, "Kth Largest Element in an Array", "Medium", "heap", [N], False),
    ("k-closest-points-to-origin", 973, "K Closest Points to Origin", "Medium", "heap", [N], False),
    ("find-median-from-data-stream", 295, "Find Median from Data Stream", "Hard", "heap", [B, N], False),
    # Backtracking
    ("subsets", 78, "Subsets", "Medium", "backtracking", [N], False),
    ("permutations", 46, "Permutations", "Medium", "backtracking", [N], False),
    ("word-search", 79, "Word Search", "Medium", "backtracking", [B, N], False),
    # Graphs
    ("number-of-islands", 200, "Number of Islands", "Medium", "graphs", [B, N], False),
    ("clone-graph", 133, "Clone Graph", "Medium", "graphs", [B, N], False),
    ("pacific-atlantic-water-flow", 417, "Pacific Atlantic Water Flow", "Medium", "graphs", [B, N], False),
    ("rotting-oranges", 994, "Rotting Oranges", "Medium", "graphs", [N], False),
    ("course-schedule", 207, "Course Schedule", "Medium", "graphs", [B, N], False),
    ("graph-valid-tree", 261, "Graph Valid Tree", "Medium", "graphs", [B, N], True),
    ("number-of-connected-components", 323, "Number of Connected Components in an Undirected Graph", "Medium", "graphs", [B, N], True),
    # Advanced graphs
    ("network-delay-time", 743, "Network Delay Time", "Medium", "advanced-graphs", [N], False),
    ("alien-dictionary", 269, "Alien Dictionary", "Hard", "advanced-graphs", [B, N], True),
    # 1-D DP
    ("climbing-stairs", 70, "Climbing Stairs", "Easy", "dp-1d", [B, N], False),
    ("house-robber", 198, "House Robber", "Medium", "dp-1d", [B, N], False),
    ("house-robber-ii", 213, "House Robber II", "Medium", "dp-1d", [B, N], False),
    ("longest-palindromic-substring", 5, "Longest Palindromic Substring", "Medium", "dp-1d", [B, N], False),
    ("palindromic-substrings", 647, "Palindromic Substrings", "Medium", "dp-1d", [B, N], False),
    ("decode-ways", 91, "Decode Ways", "Medium", "dp-1d", [B, N], False),
    ("coin-change", 322, "Coin Change", "Medium", "dp-1d", [B, N], False),
    ("maximum-product-subarray", 152, "Maximum Product Subarray", "Medium", "dp-1d", [B, N], False),
    ("word-break", 139, "Word Break", "Medium", "dp-1d", [B, N], False),
    ("longest-increasing-subsequence", 300, "Longest Increasing Subsequence", "Medium", "dp-1d", [B, N], False),
    ("partition-equal-subset-sum", 416, "Partition Equal Subset Sum", "Medium", "dp-1d", [N], False),
    ("combination-sum-iv", 377, "Combination Sum IV", "Medium", "dp-1d", [B], False),
    # 2-D DP
    ("unique-paths", 62, "Unique Paths", "Medium", "dp-2d", [B, N], False),
    ("longest-common-subsequence", 1143, "Longest Common Subsequence", "Medium", "dp-2d", [B, N], False),
    ("edit-distance", 72, "Edit Distance", "Medium", "dp-2d", [N], False),
    # Greedy
    ("maximum-subarray", 53, "Maximum Subarray", "Medium", "greedy", [B, N], False),
    ("jump-game", 55, "Jump Game", "Medium", "greedy", [B, N], False),
    # Intervals
    ("meeting-rooms", 252, "Meeting Rooms", "Easy", "intervals", [B, N], True),
    ("insert-interval", 57, "Insert Interval", "Medium", "intervals", [B, N], False),
    ("merge-intervals", 56, "Merge Intervals", "Medium", "intervals", [B, N], False),
    ("non-overlapping-intervals", 435, "Non-overlapping Intervals", "Medium", "intervals", [B, N], False),
    ("meeting-rooms-ii", 253, "Meeting Rooms II", "Medium", "intervals", [B, N], True),
    # Matrix
    ("rotate-image", 48, "Rotate Image", "Medium", "matrix", [B, N], False),
    ("spiral-matrix", 54, "Spiral Matrix", "Medium", "matrix", [B, N], False),
    ("set-matrix-zeroes", 73, "Set Matrix Zeroes", "Medium", "matrix", [B, N], False),
    # Bit manipulation
    ("number-of-1-bits", 191, "Number of 1 Bits", "Easy", "bits", [B, N], False),
    ("counting-bits", 338, "Counting Bits", "Easy", "bits", [B, N], False),
    ("reverse-bits", 190, "Reverse Bits", "Easy", "bits", [B, N], False),
    ("missing-number", 268, "Missing Number", "Easy", "bits", [B, N], False),
    ("sum-of-two-integers", 371, "Sum of Two Integers", "Medium", "bits", [B, N], False),
]
