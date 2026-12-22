// Built by tools/build_problems.py from content/course.py. Do not edit by hand.
window.COURSE = {
 "units": [
  {
   "id": "basics",
   "part": 0,
   "title": "Python for interviews",
   "video": {
    "id": "0K_eZGS5NsU",
    "title": "Python for Coding Interviews - Everything you need to Know",
    "channel": "NeetCode"
   },
   "deeper": {
    "id": "rfscVS0vtbw",
    "title": "Learn Python - Full Course for Beginners",
    "channel": "freeCodeCamp.org"
   },
   "idea": [
    "Interview Python is a small toolkit: lists, dictionaries, sets, loops and a few built-ins you reach for every day.",
    "Learn what each costs. Looking something up in a dict or set is O(1) on average; searching a list is O(n)."
   ],
   "quiz": [
    {
     "q": "What does `len({3, 1, 3, 2})` return?",
     "options": [
      "3",
      "4",
      "2",
      "An error"
     ],
     "answer": 0,
     "why": "A set keeps one copy of each value: {1, 2, 3}."
    },
    {
     "q": "Which check is O(1) on average?",
     "options": [
      "`x in some_set`",
      "`x in some_list`",
      "`some_list.index(x)`",
      "`sorted(xs)[0] == x`"
     ],
     "answer": 0,
     "why": "Sets and dicts hash their keys, so a lookup doesn't scan."
    },
    {
     "q": "`counts.get(w, 0) + 1` is used to…",
     "options": [
      "count a word that may not be in the dict yet",
      "delete a key",
      "sort a dict",
      "copy a dict"
     ],
     "answer": 0,
     "why": "`get` returns the default 0 the first time a word is seen."
    },
    {
     "q": "What does `nums[-1]` give for `nums = [4, 8, 15]`?",
     "options": [
      "15",
      "4",
      "An IndexError",
      "None"
     ],
     "answer": 0,
     "why": "Negative indexes count from the end."
    },
    {
     "q": "`for i, x in enumerate(['a', 'b'])` gives…",
     "options": [
      "(0, 'a') then (1, 'b')",
      "('a', 0) then ('b', 1)",
      "'a' then 'b'",
      "0 then 1"
     ],
     "answer": 0,
     "why": "enumerate pairs each value with its position, position first."
    }
   ],
   "assignment": {
    "func": "word_counts",
    "prompt": "Return a dictionary from each word in `text` to how many times it appears. Treat words case-insensitively and split on spaces.",
    "starter": "def word_counts(text):\n    counts = {}\n    # your code here\n    return counts\n",
    "solution": "def word_counts(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts\n",
    "tests": "\nCASES = [\n    (\"Repeats\", lambda: expect(word_counts(\"the cat and the hat\"), {\"the\": 2, \"cat\": 1, \"and\": 1, \"hat\": 1}, 'word_counts(\"the cat and the hat\")')),\n    (\"Mixed case\", lambda: expect(word_counts(\"Go go GO\"), {\"go\": 3}, 'word_counts(\"Go go GO\")')),\n    (\"Empty text\", lambda: expect(word_counts(\"\"), {}, 'word_counts(\"\")')),\n]\n"
   },
   "problems": []
  },
  {
   "id": "hashing",
   "part": 1,
   "title": "Arrays and hashing",
   "video": {
    "id": "3OamzN90kPg",
    "title": "Contains Duplicate, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "When you'd search a list again and again, remember what you've seen in a set or dict instead.",
    "One pass with a lookup table turns O(n²) pair checks into O(n)."
   ],
   "quiz": [
    {
     "q": "Contains Duplicate: which structure and why?",
     "options": [
      "Prefix and suffix arrays, folded into running variables.",
      "Compute a canonical key and group in a dictionary.",
      "A set, because membership checks are O(1) on average.",
      "Every character has the same count in both strings."
     ],
     "answer": 2,
     "why": "A set, because membership checks are O(1) on average."
    },
    {
     "q": "Valid Anagram: what must be true of two anagrams?",
     "options": [
      "Count with a dictionary, then a heap or buckets.",
      "Exact boundaries, so the contents can be any characters.",
      "Every character has the same count in both strings.",
      "Counting only starts at run starts, so each number is visited about once."
     ],
     "answer": 2,
     "why": "Every character has the same count in both strings."
    },
    {
     "q": "Two Sum: what do you store in the dictionary?",
     "options": [
      "Compute a canonical key and group in a dictionary.",
      "Count with a dictionary, then a heap or buckets.",
      "Sort is O(n log n) and simple. Counting is O(n).",
      "Each number seen so far, mapped to its index."
     ],
     "answer": 3,
     "why": "Each number seen so far, mapped to its index."
    },
    {
     "q": "A problem says: “product of everything except the current one”. Which pattern fits?",
     "options": [
      "Bit manipulation",
      "Tries",
      "Stack",
      "Arrays and hashing"
     ],
     "answer": 3,
     "why": "Product of Array Except Self is a arrays and hashing problem."
    },
    {
     "q": "A problem says: “rearrange the letters of one to get the other”. Which pattern fits?",
     "options": [
      "Heap",
      "Arrays and hashing",
      "1-D dynamic programming",
      "Matrix"
     ],
     "answer": 1,
     "why": "Valid Anagram is a arrays and hashing problem."
    }
   ],
   "assignment": {
    "func": "first_repeat",
    "prompt": "Return the first value in `nums` that you see for a second time, or None if nothing repeats.",
    "starter": "def first_repeat(nums):\n    return None\n",
    "solution": "def first_repeat(nums):\n    seen = set()\n    for x in nums:\n        if x in seen:\n            return x\n        seen.add(x)\n    return None\n",
    "tests": "\nCASES = [\n    (\"Second 3 comes before second 5\", lambda: expect(first_repeat([5, 3, 1, 3, 5]), 3, \"first_repeat([5, 3, 1, 3, 5])\")),\n    (\"No repeats\", lambda: expect(first_repeat([1, 2, 3]), None, \"first_repeat([1, 2, 3])\")),\n    (\"Empty\", lambda: expect(first_repeat([]), None, \"first_repeat([])\")),\n]\n"
   },
   "problems": [
    "contains-duplicate",
    "valid-anagram",
    "two-sum",
    "group-anagrams",
    "top-k-frequent-elements",
    "encode-and-decode-strings",
    "product-of-array-except-self",
    "longest-consecutive-sequence"
   ]
  },
  {
   "id": "two-pointers",
   "part": 2,
   "title": "Two pointers",
   "video": {
    "id": "jJXJ16kPFWg",
    "title": "Valid Palindrome, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "On sorted data, start one pointer at each end and move the one that makes the answer better.",
    "Each step throws away a whole row of pairs, so you check n positions instead of n² pairs."
   ],
   "quiz": [
    {
     "q": "Valid Palindrome: which pattern?",
     "options": [
      "Skip a first value equal to the previous one, and skip repeated second values after a hit.",
      "Two pointers moving inward from both ends.",
      "O(n) time, O(1) space.",
      "The left one, to a bigger number."
     ],
     "answer": 1,
     "why": "Two pointers moving inward from both ends."
    },
    {
     "q": "Two Sum II: which pointer moves when the sum is too small?",
     "options": [
      "The left one, to a bigger number.",
      "Sort the list.",
      "The one whose current bar is lower.",
      "Two pointers moving inward from both ends."
     ],
     "answer": 0,
     "why": "The left one, to a bigger number."
    },
    {
     "q": "3Sum: what is the first step?",
     "options": [
      "Any character that is not a letter or digit.",
      "Sort the list.",
      "O(n) time, O(1) space.",
      "O(1) with two pointers."
     ],
     "answer": 1,
     "why": "Sort the list."
    },
    {
     "q": "A problem says: “water held between taller bars”. Which pattern fits?",
     "options": [
      "Sliding window",
      "1-D dynamic programming",
      "Two pointers",
      "Binary search"
     ],
     "answer": 2,
     "why": "Trapping Rain Water is a two pointers problem."
    },
    {
     "q": "A problem says: “choose two lines, maximise area”. Which pattern fits?",
     "options": [
      "Linked list",
      "Stack",
      "Binary search",
      "Two pointers"
     ],
     "answer": 3,
     "why": "Container With Most Water is a two pointers problem."
    }
   ],
   "assignment": {
    "func": "has_pair_sum",
    "prompt": "`nums` is sorted. Return True if two values at different positions add up to `target`.",
    "starter": "def has_pair_sum(nums, target):\n    left, right = 0, len(nums) - 1\n    return False\n",
    "solution": "def has_pair_sum(nums, target):\n    left, right = 0, len(nums) - 1\n    while left < right:\n        total = nums[left] + nums[right]\n        if total == target:\n            return True\n        if total < target:\n            left += 1\n        else:\n            right -= 1\n    return False\n",
    "tests": "\nCASES = [\n    (\"Pair exists\", lambda: expect(has_pair_sum([1, 3, 4, 6, 9], 10), True, \"has_pair_sum([1, 3, 4, 6, 9], 10)\")),\n    (\"No pair\", lambda: expect(has_pair_sum([1, 2, 5], 9), False, \"has_pair_sum([1, 2, 5], 9)\")),\n    (\"Same value twice\", lambda: expect(has_pair_sum([2, 2], 4), True, \"has_pair_sum([2, 2], 4)\")),\n    (\"One value can't pair with itself\", lambda: expect(has_pair_sum([5], 10), False, \"has_pair_sum([5], 10)\")),\n]\n"
   },
   "problems": [
    "valid-palindrome",
    "two-sum-ii",
    "3sum",
    "container-with-most-water",
    "trapping-rain-water"
   ]
  },
  {
   "id": "sliding-window",
   "part": 3,
   "title": "Sliding window",
   "video": {
    "id": "1pkOgXD63yU",
    "title": "Best Time to Buy and Sell Stock, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "For runs of consecutive items, keep a window and update it as it slides instead of recomputing it.",
    "Add the item entering, remove the one leaving: each step is O(1)."
   ],
   "quiz": [
    {
     "q": "Best Time to Buy and Sell Stock: what two values do you track?",
     "options": [
      "The lowest price so far and the best profit so far.",
      "Sliding window: expand right, shrink left when invalid.",
      "When its index is no longer inside the window.",
      "While the window still contains everything t needs."
     ],
     "answer": 0,
     "why": "The lowest price so far and the best profit so far."
    },
    {
     "q": "Longest Substring Without Repeating: what do you store?",
     "options": [
      "Each character's last index.",
      "Always len(s1), a fixed-size window.",
      "O(n + m), since each edge moves right only.",
      "Add the new right character and remove the old left one."
     ],
     "answer": 0,
     "why": "Each character's last index."
    },
    {
     "q": "Character Replacement: validity rule for a window?",
     "options": [
      "Indices of values in decreasing order, so the front is the window max.",
      "O(n + m), since each edge moves right only.",
      "window length minus its most common letter count is at most k.",
      "0."
     ],
     "answer": 2,
     "why": "window length minus its most common letter count is at most k."
    },
    {
     "q": "A problem says: “smallest window that contains all needed characters”. Which pattern fits?",
     "options": [
      "Sliding window",
      "2-D dynamic programming",
      "Greedy",
      "Matrix"
     ],
     "answer": 0,
     "why": "Minimum Window Substring is a sliding window problem."
    },
    {
     "q": "A problem says: “some rearrangement of s1 appears inside s2”. Which pattern fits?",
     "options": [
      "Advanced graphs",
      "Graphs",
      "Sliding window",
      "Arrays and hashing"
     ],
     "answer": 2,
     "why": "Permutation in String is a sliding window problem."
    }
   ],
   "assignment": {
    "func": "max_window_sum",
    "prompt": "Return the largest sum of any `k` consecutive values in `nums` (k ≤ len(nums)).",
    "starter": "def max_window_sum(nums, k):\n    window = sum(nums[:k])\n    return window\n",
    "solution": "def max_window_sum(nums, k):\n    window = sum(nums[:k])\n    best = window\n    for i in range(k, len(nums)):\n        window += nums[i] - nums[i - k]\n        best = max(best, window)\n    return best\n",
    "tests": "\nCASES = [\n    (\"Best window at the end\", lambda: expect(max_window_sum([1, 2, 3, 9, 8], 2), 17, \"max_window_sum([1, 2, 3, 9, 8], 2)\")),\n    (\"Negatives\", lambda: expect(max_window_sum([-4, -1, -7, -2], 2), -5, \"max_window_sum([-4, -1, -7, -2], 2)\")),\n    (\"Whole list\", lambda: expect(max_window_sum([3, 1, 2], 3), 6, \"max_window_sum([3, 1, 2], 3)\")),\n]\n"
   },
   "problems": [
    "best-time-to-buy-and-sell-stock",
    "longest-substring-without-repeating-characters",
    "longest-repeating-character-replacement",
    "permutation-in-string",
    "minimum-window-substring",
    "sliding-window-maximum"
   ]
  },
  {
   "id": "stack",
   "part": 4,
   "title": "Stack",
   "video": {
    "id": "WTzjTskDFMg",
    "title": "Valid Parentheses, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "When the newest thing you've seen is the first one you need to match or undo, use a stack.",
    "Push as you go; pop when the top pairs up with what's in front of you."
   ],
   "quiz": [
    {
     "q": "Valid Parentheses: which structure and why?",
     "options": [
      "It forces every bar still on the stack to be popped and measured.",
      "While closes used is less than opens used.",
      "Stack of operands.",
      "A stack, because the most recent opener must be closed first."
     ],
     "answer": 3,
     "why": "A stack, because the most recent opener must be closed first."
    },
    {
     "q": "Min Stack: what does each stack entry hold?",
     "options": [
      "While opens used is less than n.",
      "Every index is pushed once and popped at most once.",
      "The stack must be empty, or some opener was never closed.",
      "The value and the minimum of everything at or below it."
     ],
     "answer": 3,
     "why": "The value and the minimum of everything at or below it."
    },
    {
     "q": "RPN: what do you do with a number token?",
     "options": [
      "It forces every bar still on the stack to be popped and measured.",
      "While opens used is less than n.",
      "Indices of bars with increasing heights.",
      "Push it on the stack."
     ],
     "answer": 3,
     "why": "Push it on the stack."
    },
    {
     "q": "A problem says: “next greater element”. Which pattern fits?",
     "options": [
      "Bit manipulation",
      "Arrays and hashing",
      "Stack",
      "Advanced graphs"
     ],
     "answer": 2,
     "why": "Daily Temperatures is a stack problem."
    },
    {
     "q": "A problem says: “largest area under bars”. Which pattern fits?",
     "options": [
      "Trees",
      "Graphs",
      "Advanced graphs",
      "Stack"
     ],
     "answer": 3,
     "why": "Largest Rectangle in Histogram is a stack problem."
    }
   ],
   "assignment": {
    "func": "remove_pairs",
    "prompt": "Repeatedly remove two equal letters standing next to each other until none are left. Return what remains: \"abbaca\" → \"ca\".",
    "starter": "def remove_pairs(s):\n    stack = []\n    return ''.join(stack)\n",
    "solution": "def remove_pairs(s):\n    stack = []\n    for ch in s:\n        if stack and stack[-1] == ch:\n            stack.pop()\n        else:\n            stack.append(ch)\n    return ''.join(stack)\n",
    "tests": "\nCASES = [\n    (\"Chain reaction\", lambda: expect(remove_pairs(\"abbaca\"), \"ca\", 'remove_pairs(\"abbaca\")')),\n    (\"Everything cancels\", lambda: expect(remove_pairs(\"aabb\"), \"\", 'remove_pairs(\"aabb\")')),\n    (\"Nothing to remove\", lambda: expect(remove_pairs(\"abc\"), \"abc\", 'remove_pairs(\"abc\")')),\n]\n"
   },
   "problems": [
    "valid-parentheses",
    "min-stack",
    "evaluate-reverse-polish-notation",
    "generate-parentheses",
    "daily-temperatures",
    "largest-rectangle-in-histogram"
   ]
  },
  {
   "id": "binary-search",
   "part": 5,
   "title": "Binary search",
   "video": {
    "id": "s4DPM8ct1pI",
    "title": "Binary Search, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "If the answer is in sorted order, or a yes/no flips once, halve the range each step.",
    "Get the loop invariant right (what's always true about lo and hi) and the off-by-ones take care of themselves."
   ],
   "quiz": [
    {
     "q": "Binary search: loop condition and why",
     "options": [
      "ceil(p / k), written (p + k - 1) // k.",
      "row = pos // cols, col = pos % cols.",
      "If nums[lo] <= nums[mid] the left half is sorted, else the right half is.",
      "lo <= hi, so a range of one element is still checked."
     ],
     "answer": 3,
     "why": "lo <= hi, so a range of one element is still checked."
    },
    {
     "q": "Search a 2D Matrix: why can you treat it as one sorted list?",
     "options": [
      "hi = mid, keeping it as a candidate, and look lower.",
      "mid may be the minimum: hi = mid.",
      "Each row continues where the previous row ended.",
      "lo <= hi, so a range of one element is still checked."
     ],
     "answer": 2,
     "why": "Each row continues where the previous row ended."
    },
    {
     "q": "Koko: what do you binary search over?",
     "options": [
      "Binary search.",
      "The eating speed k, from 1 to max(piles), not the piles.",
      "Check whether the target lies in its range; keep that half if so, otherwise the other.",
      "When lo == mid the left half is a single element and counts as sorted."
     ],
     "answer": 1,
     "why": "The eating speed k, from 1 to max(piles), not the piles."
    },
    {
     "q": "A problem says: “sorted array”. Which pattern fits?",
     "options": [
      "Binary search",
      "Trees",
      "Two pointers",
      "Intervals"
     ],
     "answer": 0,
     "why": "Binary Search is a binary search problem."
    },
    {
     "q": "A problem says: “find the minimum speed or rate that works”. Which pattern fits?",
     "options": [
      "Advanced graphs",
      "Two pointers",
      "Binary search",
      "Sliding window"
     ],
     "answer": 2,
     "why": "Koko Eating Bananas is a binary search problem."
    }
   ],
   "assignment": {
    "func": "first_at_least",
    "prompt": "`nums` is sorted. Return the index of the first value ≥ `x`, or len(nums) if there is none.",
    "starter": "def first_at_least(nums, x):\n    lo, hi = 0, len(nums)\n    return lo\n",
    "solution": "def first_at_least(nums, x):\n    lo, hi = 0, len(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < x:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n",
    "tests": "\nCASES = [\n    (\"In the middle\", lambda: expect(first_at_least([1, 3, 3, 5, 8], 3), 1, \"first_at_least([1, 3, 3, 5, 8], 3)\")),\n    (\"Between values\", lambda: expect(first_at_least([1, 3, 5, 8], 6), 3, \"first_at_least([1, 3, 5, 8], 6)\")),\n    (\"Bigger than all\", lambda: expect(first_at_least([1, 2], 9), 2, \"first_at_least([1, 2], 9)\")),\n    (\"Smaller than all\", lambda: expect(first_at_least([4, 6], 1), 0, \"first_at_least([4, 6], 1)\")),\n]\n"
   },
   "problems": [
    "binary-search",
    "search-a-2d-matrix",
    "koko-eating-bananas",
    "find-minimum-in-rotated-sorted-array",
    "search-in-rotated-sorted-array",
    "median-of-two-sorted-arrays"
   ]
  },
  {
   "id": "linked-list",
   "part": 6,
   "title": "Linked list",
   "video": {
    "id": "G0_I-ZF0S38",
    "title": "Reverse Linked List, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "Linked lists are about pointers, not indexes: draw the boxes and arrows before you write a line.",
    "Two pointers moving at different speeds find the middle, the end, or a loop in one pass."
   ],
   "quiz": [
    {
     "q": "Reverse linked list: what three pointers do you keep?",
     "options": [
      "prev, curr, and a saved next.",
      "n + 1 steps ahead of slow, with both beginning at the dummy.",
      "The current front node of each list, as (value, list index, node).",
      "No special cases for an empty list or the first and last node."
     ],
     "answer": 0,
     "why": "prev, curr, and a saved next."
    },
    {
     "q": "Merge two sorted lists: why a dummy node?",
     "options": [
      "n + 1 steps ahead of slow, with both beginning at the dummy.",
      "You start at the least significant digit, exactly where addition starts.",
      "It gives the result a starting point so the first node needs no special case.",
      "While l1 or l2 or carry is non-zero."
     ],
     "answer": 2,
     "why": "It gives the result a starting point so the first node needs no special case."
    },
    {
     "q": "Cycle detection: what are the two pointers?",
     "options": [
      "Slow moves 1 step, fast moves 2 steps.",
      "O(N log k) for N total nodes.",
      "O(m + n) time, O(1) extra space by relinking.",
      "The current front node of each list, as (value, list index, node)."
     ],
     "answer": 0,
     "why": "Slow moves 1 step, fast moves 2 steps."
    },
    {
     "q": "A problem says: “digits stored in reverse order”. Which pattern fits?",
     "options": [
      "1-D dynamic programming",
      "Linked list",
      "Binary search",
      "Arrays and hashing"
     ],
     "answer": 1,
     "why": "Add Two Numbers is a linked list problem."
    },
    {
     "q": "A problem says: “get and put in O(1)”. Which pattern fits?",
     "options": [
      "Greedy",
      "Linked list",
      "Intervals",
      "Arrays and hashing"
     ],
     "answer": 1,
     "why": "LRU Cache is a linked list problem."
    }
   ],
   "assignment": {
    "func": "middle_value",
    "prompt": "Return the value of the middle node of the list starting at `head`. With two middles, return the second.",
    "starter": "def middle_value(head):\n    slow = fast = head\n    return slow.val\n",
    "solution": "def middle_value(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    return slow.val\n",
    "tests": "\nCASES = [\n    (\"Odd length\", lambda: expect(middle_value(build_list([1, 2, 3, 4, 5])), 3, \"middle_value(1→2→3→4→5)\")),\n    (\"Even length: second middle\", lambda: expect(middle_value(build_list([1, 2, 3, 4])), 3, \"middle_value(1→2→3→4)\")),\n    (\"One node\", lambda: expect(middle_value(build_list([7])), 7, \"middle_value(7)\")),\n]\n"
   },
   "problems": [
    "reverse-linked-list",
    "merge-two-sorted-lists",
    "linked-list-cycle",
    "reorder-list",
    "remove-nth-node-from-end-of-list",
    "add-two-numbers",
    "lru-cache",
    "merge-k-sorted-lists"
   ]
  },
  {
   "id": "trees",
   "part": 7,
   "title": "Trees",
   "video": {
    "id": "OnSn2XEQ4MY",
    "title": "Invert Binary Tree, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "Most tree problems are: answer for the left subtree, answer for the right, combine them at the node.",
    "Write what a function returns for one node and trust the recursion for the rest."
   ],
   "quiz": [
    {
     "q": "Invert Binary Tree: the whole idea in one line",
     "options": [
      "Treat it as 0; don't include that side.",
      "node.val + left gain + right gain, where negative gains count as 0.",
      "At every node, swap left and right.",
      "Height of left subtree + height of right subtree."
     ],
     "answer": 2,
     "why": "At every node, swap left and right."
    },
    {
     "q": "Maximum Depth: the recurrence",
     "options": [
      "depth(node) = 1 + max(depth(left), depth(right)); depth(None) = 0.",
      "Without markers, the shape is lost and several trees share one string.",
      "So that 2 doesn't match inside 12.",
      "At every node, swap left and right."
     ],
     "answer": 0,
     "why": "depth(node) = 1 + max(depth(left), depth(right)); depth(None) = 0."
    },
    {
     "q": "Diameter: what is the longest path through a given node?",
     "options": [
      "Height of left subtree + height of right subtree.",
      "Breadth-first search with a queue.",
      "Both None is True. Exactly one None is False. Different values is False.",
      "Read len(queue) at the start of the round and process exactly that many nodes."
     ],
     "answer": 0,
     "why": "Height of left subtree + height of right subtree."
    },
    {
     "q": "A problem says: “path can start and end at any node”. Which pattern fits?",
     "options": [
      "Binary search",
      "Backtracking",
      "Trees",
      "Sliding window"
     ],
     "answer": 2,
     "why": "Binary Tree Maximum Path Sum is a trees problem."
    },
    {
     "q": "A problem says: “k-th smallest in a BST”. Which pattern fits?",
     "options": [
      "Trees",
      "1-D dynamic programming",
      "Matrix",
      "Stack"
     ],
     "answer": 0,
     "why": "Kth Smallest Element in a BST is a trees problem."
    }
   ],
   "assignment": {
    "func": "height",
    "prompt": "Return the number of nodes on the longest path from `root` down to a leaf (0 for an empty tree).",
    "starter": "def height(root):\n    if root is None:\n        return 0\n    return 1\n",
    "solution": "def height(root):\n    if root is None:\n        return 0\n    return 1 + max(height(root.left), height(root.right))\n",
    "tests": "\nCASES = [\n    (\"Lopsided\", lambda: expect(height(build_tree([1, 2, 3, 4, None, None, None, 5])), 4, \"height([1, 2, 3, 4, null, null, null, 5])\")),\n    (\"Balanced\", lambda: expect(height(build_tree([1, 2, 3])), 2, \"height([1, 2, 3])\")),\n    (\"Empty\", lambda: expect(height(None), 0, \"height(None)\")),\n]\n"
   },
   "problems": [
    "invert-binary-tree",
    "maximum-depth-of-binary-tree",
    "diameter-of-binary-tree",
    "same-tree",
    "subtree-of-another-tree",
    "lowest-common-ancestor-of-a-bst",
    "binary-tree-level-order-traversal",
    "binary-tree-right-side-view",
    "validate-binary-search-tree",
    "kth-smallest-element-in-a-bst",
    "construct-binary-tree-from-preorder-and-inorder",
    "binary-tree-maximum-path-sum",
    "serialize-and-deserialize-binary-tree"
   ]
  },
  {
   "id": "tries",
   "part": 8,
   "title": "Tries",
   "video": {
    "id": "oobqoCJlHA0",
    "title": "Implement Trie (Prefix Tree), explained",
    "channel": "NeetCode"
   },
   "idea": [
    "A trie stores words letter by letter, so every word that shares a start shares a path.",
    "Prefix questions become one walk down the tree, no matter how many words there are."
   ],
   "quiz": [
    {
     "q": "Trie: what does each edge and each node represent?",
     "options": [
      "When the pattern is used up and the node has the end-of-word mark.",
      "To check all words at once and to stop a path when no word starts with it.",
      "Trie plus backtracking.",
      "An edge is one letter; a node is the prefix spelled by the path to it."
     ],
     "answer": 3,
     "why": "An edge is one letter; a node is the prefix spelled by the path to it."
    },
    {
     "q": "Word dictionary: how do you handle a dot?",
     "options": [
      "Remove the word's end mark from the trie as soon as you add it.",
      "O(L), independent of how many words are stored.",
      "An edge is one letter; a node is the prefix spelled by the path to it.",
      "Try every child of the current node and succeed if any branch matches the rest."
     ],
     "answer": 3,
     "why": "Try every child of the current node and succeed if any branch matches the rest."
    },
    {
     "q": "Word Search II: why build a trie?",
     "options": [
      "O(L), independent of how many words are stored.",
      "To check all words at once and to stop a path when no word starts with it.",
      "An edge is one letter; a node is the prefix spelled by the path to it.",
      "Both walk the letters; search also requires the end-of-word mark on the last node."
     ],
     "answer": 1,
     "why": "To check all words at once and to stop a path when no word starts with it."
    },
    {
     "q": "A problem says: “words that share prefixes”. Which pattern fits?",
     "options": [
      "Arrays and hashing",
      "1-D dynamic programming",
      "Tries",
      "Bit manipulation"
     ],
     "answer": 2,
     "why": "Implement Trie (Prefix Tree) is a tries problem."
    },
    {
     "q": "A problem says: “many words searched in one grid”. Which pattern fits?",
     "options": [
      "Arrays and hashing",
      "Backtracking",
      "Tries",
      "2-D dynamic programming"
     ],
     "answer": 2,
     "why": "Word Search II is a tries problem."
    }
   ],
   "assignment": {
    "func": "count_with_prefix",
    "prompt": "Build a trie from `words` (dicts of dicts are fine) and return how many of the words start with `prefix`.",
    "starter": "def count_with_prefix(words, prefix):\n    root = {}\n    return 0\n",
    "solution": "def count_with_prefix(words, prefix):\n    root = {}\n    for w in words:\n        node = root\n        for ch in w:\n            node = node.setdefault(ch, {})\n            node['#'] = node.get('#', 0) + 1\n    node = root\n    for ch in prefix:\n        if ch not in node:\n            return 0\n        node = node[ch]\n    return node.get('#', len(words)) if prefix else len(words)\n",
    "tests": "\nCASES = [\n    (\"Shared start\", lambda: expect(count_with_prefix([\"car\", \"cart\", \"cat\", \"dog\"], \"ca\"), 3, 'count_with_prefix([\"car\", \"cart\", \"cat\", \"dog\"], \"ca\")')),\n    (\"Whole word as prefix\", lambda: expect(count_with_prefix([\"car\", \"cart\"], \"car\"), 2, 'count_with_prefix([\"car\", \"cart\"], \"car\")')),\n    (\"No match\", lambda: expect(count_with_prefix([\"dog\"], \"ca\"), 0, 'count_with_prefix([\"dog\"], \"ca\")')),\n    (\"Empty prefix matches all\", lambda: expect(count_with_prefix([\"a\", \"b\"], \"\"), 2, 'count_with_prefix([\"a\", \"b\"], \"\")')),\n]\n"
   },
   "problems": [
    "implement-trie",
    "design-add-and-search-words",
    "word-search-ii"
   ]
  },
  {
   "id": "heap",
   "part": 9,
   "title": "Heap",
   "video": {
    "id": "XEmy13g1Qxc",
    "title": "Kth Largest Element in an Array, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "When you keep needing the smallest (or largest) of a changing set, keep it in a heap.",
    "Python's heapq is a min-heap; for 'top k', keep a heap of size k."
   ],
   "quiz": [
    {
     "q": "Kth largest: which heap and what size?",
     "options": [
      "A max-heap holds the smaller half and a min-heap holds the larger half.",
      "add is O(log n); find_median is O(1).",
      "A min-heap of size k, so its top is the k-th largest.",
      "Two heaps split at the middle."
     ],
     "answer": 2,
     "why": "A min-heap of size k, so its top is the k-th largest."
    },
    {
     "q": "K closest: why squared distance?",
     "options": [
      "At the top of the bigger heap, or the average of both tops when the sizes are equal.",
      "add is O(log n); find_median is O(1).",
      "It orders points the same way as real distance without a square root.",
      "A max-heap holds the smaller half and a min-heap holds the larger half."
     ],
     "answer": 2,
     "why": "It orders points the same way as real distance without a square root."
    },
    {
     "q": "Median finder: what do the two heaps hold?",
     "options": [
      "It orders points the same way as real distance without a square root.",
      "A max-heap of size k, so its top is the farthest of the k kept.",
      "A max-heap holds the smaller half and a min-heap holds the larger half.",
      "O(n log k) time, O(k) space."
     ],
     "answer": 2,
     "why": "A max-heap holds the smaller half and a min-heap holds the larger half."
    },
    {
     "q": "A problem says: “k-th largest”. Which pattern fits?",
     "options": [
      "Arrays and hashing",
      "Heap",
      "Backtracking",
      "Trees"
     ],
     "answer": 1,
     "why": "Kth Largest Element in an Array is a heap problem."
    },
    {
     "q": "A problem says: “k closest”. Which pattern fits?",
     "options": [
      "Binary search",
      "Bit manipulation",
      "Heap",
      "Backtracking"
     ],
     "answer": 2,
     "why": "K Closest Points to Origin is a heap problem."
    }
   ],
   "assignment": {
    "func": "k_smallest",
    "prompt": "Return the `k` smallest values in `nums`, smallest first. Use heapq.",
    "starter": "import heapq\n\ndef k_smallest(nums, k):\n    return []\n",
    "solution": "import heapq\n\ndef k_smallest(nums, k):\n    heap = list(nums)\n    heapq.heapify(heap)\n    return [heapq.heappop(heap) for _ in range(min(k, len(heap)))]\n",
    "tests": "\nCASES = [\n    (\"Three smallest\", lambda: expect(k_smallest([7, 2, 9, 4, 1], 3), [1, 2, 4], \"k_smallest([7, 2, 9, 4, 1], 3)\")),\n    (\"Duplicates\", lambda: expect(k_smallest([5, 1, 1], 2), [1, 1], \"k_smallest([5, 1, 1], 2)\")),\n    (\"k bigger than the list\", lambda: expect(k_smallest([3], 5), [3], \"k_smallest([3], 5)\")),\n]\n"
   },
   "problems": [
    "kth-largest-element-in-an-array",
    "k-closest-points-to-origin",
    "find-median-from-data-stream"
   ]
  },
  {
   "id": "backtracking",
   "part": 10,
   "title": "Backtracking",
   "video": {
    "id": "REOH22Xwdkk",
    "title": "Subsets, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "Build the answer one choice at a time; when a path is finished or hopeless, undo the last choice and try the next.",
    "Choose, explore, un-choose: the same three lines in every backtracking solution."
   ],
   "quiz": [
    {
     "q": "Subsets: how many subsets does a list of n distinct numbers have?",
     "options": [
      "O(m * n * 3^L) for an m by n grid and a word of length L.",
      "2^n, because each number is in or out.",
      "Mark it while exploring (a set or a placeholder in the grid), and unmark it when you backtrack.",
      "DFS with backtracking on the grid."
     ],
     "answer": 1,
     "why": "2^n, because each number is in or out."
    },
    {
     "q": "Permutations: how many orderings of n distinct numbers?",
     "options": [
      "At every cell that matches the first letter.",
      "Mark it while exploring (a set or a placeholder in the grid), and unmark it when you backtrack.",
      "O(m * n * 3^L) for an m by n grid and a word of length L.",
      "n factorial."
     ],
     "answer": 3,
     "why": "n factorial."
    },
    {
     "q": "Word Search: how do you stop a path from reusing a cell?",
     "options": [
      "Mark it while exploring (a set or a placeholder in the grid), and unmark it when you backtrack.",
      "Undo the choice: pop from the path and clear the used flag.",
      "The current path and which positions are already used.",
      "2^n, because each number is in or out."
     ],
     "answer": 0,
     "why": "Mark it while exploring (a set or a placeholder in the grid), and unmark it when you backtrack."
    },
    {
     "q": "A problem says: “find a word in a grid”. Which pattern fits?",
     "options": [
      "Greedy",
      "Backtracking",
      "Binary search",
      "Graphs"
     ],
     "answer": 1,
     "why": "Word Search is a backtracking problem."
    },
    {
     "q": "A problem says: “return all possible orderings”. Which pattern fits?",
     "options": [
      "Bit manipulation",
      "Graphs",
      "Backtracking",
      "Arrays and hashing"
     ],
     "answer": 2,
     "why": "Permutations is a backtracking problem."
    }
   ],
   "assignment": {
    "func": "bitstrings",
    "prompt": "Return every string of `n` characters made of '0' and '1', in increasing order.",
    "starter": "def bitstrings(n):\n    out = []\n    return out\n",
    "solution": "def bitstrings(n):\n    out, path = [], []\n    def go():\n        if len(path) == n:\n            out.append(''.join(path))\n            return\n        for ch in '01':\n            path.append(ch)\n            go()\n            path.pop()\n    go()\n    return out\n",
    "tests": "\nCASES = [\n    (\"Two bits\", lambda: expect(bitstrings(2), [\"00\", \"01\", \"10\", \"11\"], \"bitstrings(2)\")),\n    (\"One bit\", lambda: expect(bitstrings(1), [\"0\", \"1\"], \"bitstrings(1)\")),\n    (\"Zero bits: one empty string\", lambda: expect(bitstrings(0), [\"\"], \"bitstrings(0)\")),\n]\n"
   },
   "problems": [
    "subsets",
    "permutations",
    "word-search"
   ]
  },
  {
   "id": "graphs",
   "part": 11,
   "title": "Graphs",
   "video": {
    "id": "pV2kpPD66nE",
    "title": "Number of Islands, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "Turn the input into neighbours, then visit with DFS or BFS and mark what you've seen.",
    "Counting how many times you start a fresh search counts the connected pieces."
   ],
   "quiz": [
    {
     "q": "Number of Islands: what does the outer scan do?",
     "options": [
      "Multi-source BFS, counting levels.",
      "n, one group per node.",
      "Every course with zero prerequisites.",
      "It finds unvisited land. Each one starts a new island and a flood fill that marks the rest."
     ],
     "answer": 3,
     "why": "It finds unvisited land. Each one starts a new island and a flood fill that marks the rest."
    },
    {
     "q": "Clone Graph: what is the dictionary for?",
     "options": [
      "Multi-source BFS, counting levels.",
      "It maps each original node to its copy, so every node is copied once and cycles end.",
      "Union-Find, or DFS with parent tracking.",
      "Union-Find, or DFS from each unvisited node."
     ],
     "answer": 1,
     "why": "It maps each original node to its copy, so every node is copied once and cycles end."
    },
    {
     "q": "Pacific Atlantic: why start at the borders?",
     "options": [
      "Returns the root and shortens the path so later finds are faster.",
      "Union-Find, or DFS with parent tracking.",
      "One search per ocean covers all cells, instead of one search per cell.",
      "The first time you see a node, either as the start or as a neighbour."
     ],
     "answer": 2,
     "why": "One search per ocean covers all cells, instead of one search per cell."
    },
    {
     "q": "A problem says: “count groups of connected cells”. Which pattern fits?",
     "options": [
      "Heap",
      "Graphs",
      "Advanced graphs",
      "2-D dynamic programming"
     ],
     "answer": 1,
     "why": "Number of Islands is a graphs problem."
    },
    {
     "q": "A problem says: “is this graph a tree”. Which pattern fits?",
     "options": [
      "Graphs",
      "Linked list",
      "Matrix",
      "Two pointers"
     ],
     "answer": 0,
     "why": "Graph Valid Tree is a graphs problem."
    }
   ],
   "assignment": {
    "func": "count_groups",
    "prompt": "There are `n` people, numbered 0 to n-1, and `pairs` of friends. Return how many separate friend groups there are.",
    "starter": "def count_groups(n, pairs):\n    friends = {i: [] for i in range(n)}\n    return 0\n",
    "solution": "def count_groups(n, pairs):\n    friends = {i: [] for i in range(n)}\n    for a, b in pairs:\n        friends[a].append(b)\n        friends[b].append(a)\n    seen, groups = set(), 0\n    for start in range(n):\n        if start in seen:\n            continue\n        groups += 1\n        stack = [start]\n        seen.add(start)\n        while stack:\n            for nxt in friends[stack.pop()]:\n                if nxt not in seen:\n                    seen.add(nxt)\n                    stack.append(nxt)\n    return groups\n",
    "tests": "\nCASES = [\n    (\"Two groups\", lambda: expect(count_groups(5, [[0, 1], [1, 2], [3, 4]]), 2, \"count_groups(5, [[0, 1], [1, 2], [3, 4]])\")),\n    (\"Everyone alone\", lambda: expect(count_groups(3, []), 3, \"count_groups(3, [])\")),\n    (\"A loop of friends\", lambda: expect(count_groups(3, [[0, 1], [1, 2], [2, 0]]), 1, \"count_groups(3, [[0, 1], [1, 2], [2, 0]])\")),\n]\n"
   },
   "problems": [
    "number-of-islands",
    "clone-graph",
    "pacific-atlantic-water-flow",
    "rotting-oranges",
    "course-schedule",
    "graph-valid-tree",
    "number-of-connected-components"
   ]
  },
  {
   "id": "advanced-graphs",
   "part": 12,
   "title": "Advanced graphs",
   "video": {
    "id": "EaphyqKU4PQ",
    "title": "Network Delay Time, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "When edges have costs, BFS isn't enough: always expand the cheapest place you can reach next (Dijkstra).",
    "A heap of (cost so far, node) does the choosing for you."
   ],
   "quiz": [
    {
     "q": "Network Delay Time: what is the answer once you have all shortest times?",
     "options": [
      "A cycle in the letter graph, or a longer word coming before its own prefix.",
      "The largest one, because the last node to receive the signal sets the finish time.",
      "Letters with no rules still belong in the answer.",
      "Build a directed graph of 'before' rules and topologically sort it."
     ],
     "answer": 1,
     "why": "The largest one, because the last node to receive the signal sets the finish time."
    },
    {
     "q": "Alien Dictionary: which pairs of words give you rules?",
     "options": [
      "When fewer than n nodes were reached.",
      "Only neighbouring words, using the first position where they differ.",
      "Dijkstra (non-negative weights).",
      "The largest one, because the last node to receive the signal sets the finish time."
     ],
     "answer": 1,
     "why": "Only neighbouring words, using the first position where they differ."
    },
    {
     "q": "A problem says: “shortest travel time along weighted edges”. Which pattern fits?",
     "options": [
      "Intervals",
      "Heap",
      "Sliding window",
      "Advanced graphs"
     ],
     "answer": 3,
     "why": "Network Delay Time is a advanced graphs problem."
    },
    {
     "q": "A problem says: “words sorted in an unknown alphabet”. Which pattern fits?",
     "options": [
      "Heap",
      "Advanced graphs",
      "Trees",
      "Two pointers"
     ],
     "answer": 1,
     "why": "Alien Dictionary is a advanced graphs problem."
    }
   ],
   "assignment": {
    "func": "cheapest",
    "prompt": "`roads` are [a, b, cost] one-way roads between towns 0 to n-1. Return the cheapest total cost from `src` to `dst`, or -1 if you can't get there.",
    "starter": "import heapq\n\ndef cheapest(n, roads, src, dst):\n    return -1\n",
    "solution": "import heapq\n\ndef cheapest(n, roads, src, dst):\n    out = {i: [] for i in range(n)}\n    for a, b, c in roads:\n        out[a].append((b, c))\n    best = {}\n    heap = [(0, src)]\n    while heap:\n        cost, town = heapq.heappop(heap)\n        if town in best:\n            continue\n        best[town] = cost\n        if town == dst:\n            return cost\n        for nxt, c in out[town]:\n            if nxt not in best:\n                heapq.heappush(heap, (cost + c, nxt))\n    return -1\n",
    "tests": "\nCASES = [\n    (\"Two hops beat one\", lambda: expect(cheapest(3, [[0, 2, 10], [0, 1, 2], [1, 2, 3]], 0, 2), 5, \"cheapest(3, [[0, 2, 10], [0, 1, 2], [1, 2, 3]], 0, 2)\")),\n    (\"Unreachable\", lambda: expect(cheapest(3, [[1, 0, 1]], 0, 2), -1, \"cheapest(3, [[1, 0, 1]], 0, 2)\")),\n    (\"Already there\", lambda: expect(cheapest(2, [], 1, 1), 0, \"cheapest(2, [], 1, 1)\")),\n]\n"
   },
   "problems": [
    "network-delay-time",
    "alien-dictionary"
   ]
  },
  {
   "id": "dp-1d",
   "part": 13,
   "title": "1-D dynamic programming",
   "video": {
    "id": "Y0lT9Fck7qI",
    "title": "Climbing Stairs, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "If the answer for n is built from answers for smaller n, write that rule down and fill a table from the bottom.",
    "Usually you only need the last one or two answers, so the table can shrink to a couple of variables."
   ],
   "quiz": [
    {
     "q": "Climbing stairs: what is ways[i]?",
     "options": [
      "The number of ways to reach step i.",
      "1D DP with take-or-skip at each item.",
      "When the last two digits form a number from 10 to 26.",
      "Use bisect_left so a value equal to a tail replaces it."
     ],
     "answer": 0,
     "why": "The number of ways to reach step i."
    },
    {
     "q": "House robber: what is best[i]?",
     "options": [
      "O(amount * coins) time, O(amount) space.",
      "The most money from the first i houses.",
      "O(n^2) time, O(1) space.",
      "reach[s] |= reach[s - x], looping s from high to low (or reach |= reach << x)."
     ],
     "answer": 1,
     "why": "The most money from the first i houses."
    },
    {
     "q": "House robber II: how do you handle the circle?",
     "options": [
      "The largest and smallest product of a subarray ending here.",
      "A negative number turns the smallest (most negative) product into the largest.",
      "Use bisect_left so a value equal to a tail replaces it.",
      "Max of two line problems: without the last house, and without the first."
     ],
     "answer": 3,
     "why": "Max of two line problems: without the last house, and without the first."
    },
    {
     "q": "A problem says: “count the number of ways”. Which pattern fits?",
     "options": [
      "Greedy",
      "Intervals",
      "Heap",
      "1-D dynamic programming"
     ],
     "answer": 3,
     "why": "Climbing Stairs is a 1-d dynamic programming problem."
    },
    {
     "q": "A problem says: “contiguous subarray, product not sum”. Which pattern fits?",
     "options": [
      "1-D dynamic programming",
      "Graphs",
      "Two pointers",
      "Linked list"
     ],
     "answer": 0,
     "why": "Maximum Product Subarray is a 1-d dynamic programming problem."
    }
   ],
   "assignment": {
    "func": "ways",
    "prompt": "You can climb 1, 2 or 3 steps at a time. Return how many different ways there are to climb `n` steps.",
    "starter": "def ways(n):\n    return 1\n",
    "solution": "def ways(n):\n    table = [1, 1, 2]\n    for i in range(3, n + 1):\n        table.append(table[i - 1] + table[i - 2] + table[i - 3])\n    return table[n]\n",
    "tests": "\nCASES = [\n    (\"Four steps\", lambda: expect(ways(4), 7, \"ways(4)\")),\n    (\"Three steps\", lambda: expect(ways(3), 4, \"ways(3)\")),\n    (\"Zero steps: one way (stand still)\", lambda: expect(ways(0), 1, \"ways(0)\")),\n    (\"Ten steps\", lambda: expect(ways(10), 274, \"ways(10)\")),\n]\n"
   },
   "problems": [
    "climbing-stairs",
    "house-robber",
    "house-robber-ii",
    "longest-palindromic-substring",
    "palindromic-substrings",
    "decode-ways",
    "coin-change",
    "maximum-product-subarray",
    "word-break",
    "longest-increasing-subsequence",
    "partition-equal-subset-sum",
    "combination-sum-iv"
   ]
  },
  {
   "id": "dp-2d",
   "part": 14,
   "title": "2-D dynamic programming",
   "video": {
    "id": "IlEsdxuD4lY",
    "title": "Unique Paths, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "With two things changing (a row and a column, two strings), the table becomes a grid.",
    "Each cell is built from its neighbours above and to the left; fill row by row."
   ],
   "quiz": [
    {
     "q": "Unique paths: what is paths[r][c]?",
     "options": [
      "If the characters match: dist[i][j] = dist[i-1][j-1], no cost.",
      "Keep only the previous row: O(min(m, n)) space.",
      "If a[i-1] == b[j-1]: lcs[i][j] = lcs[i-1][j-1] + 1.",
      "The number of right/down routes from the start to cell (r, c)."
     ],
     "answer": 3,
     "why": "The number of right/down routes from the start to cell (r, c)."
    },
    {
     "q": "LCS: what is lcs[i][j]?",
     "options": [
      "C(m+n-2, m-1).",
      "dist[i][0] = i and dist[0][j] = j.",
      "Fewest edits to turn the first i characters of a into the first j of b.",
      "The longest common subsequence of the first i characters of a and the first j of b."
     ],
     "answer": 3,
     "why": "The longest common subsequence of the first i characters of a and the first j of b."
    },
    {
     "q": "Edit distance: what is dist[i][j]?",
     "options": [
      "paths[r][c] = paths[r-1][c] + paths[r][c-1].",
      "C(m+n-2, m-1).",
      "Fewest edits to turn the first i characters of a into the first j of b.",
      "Keep only the previous row: O(min(m, n)) space."
     ],
     "answer": 2,
     "why": "Fewest edits to turn the first i characters of a into the first j of b."
    },
    {
     "q": "A problem says: “two strings, longest shared subsequence”. Which pattern fits?",
     "options": [
      "Arrays and hashing",
      "2-D dynamic programming",
      "Greedy",
      "Tries"
     ],
     "answer": 1,
     "why": "Longest Common Subsequence is a 2-d dynamic programming problem."
    },
    {
     "q": "A problem says: “count paths on a grid”. Which pattern fits?",
     "options": [
      "Intervals",
      "Bit manipulation",
      "2-D dynamic programming",
      "Linked list"
     ],
     "answer": 2,
     "why": "Unique Paths is a 2-d dynamic programming problem."
    }
   ],
   "assignment": {
    "func": "paths",
    "prompt": "`grid` has 0 for open and 1 for wall. Moving only right or down, how many paths go from the top-left to the bottom-right?",
    "starter": "def paths(grid):\n    rows, cols = len(grid), len(grid[0])\n    return 0\n",
    "solution": "def paths(grid):\n    rows, cols = len(grid), len(grid[0])\n    table = [[0] * cols for _ in range(rows)]\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == 1:\n                continue\n            if r == 0 and c == 0:\n                table[r][c] = 1\n                continue\n            table[r][c] = (table[r - 1][c] if r else 0) + (table[r][c - 1] if c else 0)\n    return table[-1][-1]\n",
    "tests": "\nCASES = [\n    (\"Open 3×3\", lambda: expect(paths([[0, 0, 0], [0, 0, 0], [0, 0, 0]]), 6, \"paths(3×3 open)\")),\n    (\"Wall in the middle\", lambda: expect(paths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]), 2, \"paths(3×3, wall at centre)\")),\n    (\"Blocked start\", lambda: expect(paths([[1, 0], [0, 0]]), 0, \"paths([[1, 0], [0, 0]])\")),\n]\n"
   },
   "problems": [
    "unique-paths",
    "longest-common-subsequence",
    "edit-distance"
   ]
  },
  {
   "id": "greedy",
   "part": 15,
   "title": "Greedy",
   "video": {
    "id": "5WZl3MMT0Eg",
    "title": "Maximum Subarray, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "Sometimes the best local move is always safe, so you never need to look back.",
    "The hard part is convincing yourself it's safe: try to break it with a small example first."
   ],
   "quiz": [
    {
     "q": "Max subarray: what is best_here[i]?",
     "options": [
      "reach, the farthest index you can get to so far.",
      "The largest sum of a subarray ending at index i.",
      "reach = max(reach, i + nums[i]).",
      "Reachable indices always form a prefix, since shorter jumps are allowed."
     ],
     "answer": 1,
     "why": "The largest sum of a subarray ending at index i."
    },
    {
     "q": "Jump game: what do you track?",
     "options": [
      "Both best_here and best start at nums[0], not 0.",
      "Kadane's algorithm, O(n) time, O(1) space.",
      "reach, the farthest index you can get to so far.",
      "The largest sum of a subarray ending at index i."
     ],
     "answer": 2,
     "why": "reach, the farthest index you can get to so far."
    },
    {
     "q": "A problem says: “largest sum of a contiguous run”. Which pattern fits?",
     "options": [
      "Arrays and hashing",
      "Greedy",
      "Binary search",
      "Graphs"
     ],
     "answer": 1,
     "why": "Maximum Subarray is a greedy problem."
    },
    {
     "q": "A problem says: “can you reach the end”. Which pattern fits?",
     "options": [
      "Matrix",
      "1-D dynamic programming",
      "Stack",
      "Greedy"
     ],
     "answer": 3,
     "why": "Jump Game is a greedy problem."
    }
   ],
   "assignment": {
    "func": "total_profit",
    "prompt": "You may buy and sell a stock as many times as you like (one share at a time). Return the most profit from `prices`.",
    "starter": "def total_profit(prices):\n    return 0\n",
    "solution": "def total_profit(prices):\n    return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, len(prices)))\n",
    "tests": "\nCASES = [\n    (\"Ups and downs\", lambda: expect(total_profit([7, 1, 5, 3, 6, 4]), 7, \"total_profit([7, 1, 5, 3, 6, 4])\")),\n    (\"Always rising\", lambda: expect(total_profit([1, 2, 3, 4]), 3, \"total_profit([1, 2, 3, 4])\")),\n    (\"Always falling\", lambda: expect(total_profit([5, 3, 1]), 0, \"total_profit([5, 3, 1])\")),\n]\n"
   },
   "problems": [
    "maximum-subarray",
    "jump-game"
   ]
  },
  {
   "id": "intervals",
   "part": 16,
   "title": "Intervals",
   "video": {
    "id": "PaJxqZVPhbg",
    "title": "Meeting Rooms, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "Sort intervals by start, then walk through them once, comparing each with the last one you kept.",
    "Overlap is one check: the next start is before the current end."
   ],
   "quiz": [
    {
     "q": "Meeting Rooms: what do you sort by?",
     "options": [
      "n minus the maximum number of non-overlapping ranges.",
      "End time.",
      "Start time.",
      "When the earliest end time is at or before the new start."
     ],
     "answer": 2,
     "why": "Start time."
    },
    {
     "q": "Insert Interval: the three phases of the walk?",
     "options": [
      "When its start is at or after the end of the last kept range.",
      "When its start is at most the merged range's end.",
      "Copy those ending before, merge those overlapping, copy those starting after.",
      "End time."
     ],
     "answer": 2,
     "why": "Copy those ending before, merge those overlapping, copy those starting after."
    },
    {
     "q": "Merge Intervals: what do you sort by?",
     "options": [
      "Start.",
      "Smallest start and largest end of everything merged.",
      "n minus the maximum number of non-overlapping ranges.",
      "When the later one starts before the earlier one ends."
     ],
     "answer": 0,
     "why": "Start."
    },
    {
     "q": "A problem says: “combine overlapping ranges”. Which pattern fits?",
     "options": [
      "Intervals",
      "Sliding window",
      "Binary search",
      "Two pointers"
     ],
     "answer": 0,
     "why": "Merge Intervals is a intervals problem."
    },
    {
     "q": "A problem says: “sorted, non-overlapping intervals”. Which pattern fits?",
     "options": [
      "Stack",
      "Bit manipulation",
      "Intervals",
      "Graphs"
     ],
     "answer": 2,
     "why": "Insert Interval is a intervals problem."
    }
   ],
   "assignment": {
    "func": "covered",
    "prompt": "Return the total length covered by `intervals` ([start, end] pairs), counting overlapping parts once.",
    "starter": "def covered(intervals):\n    total = 0\n    return total\n",
    "solution": "def covered(intervals):\n    total, end = 0, None\n    for s, e in sorted(intervals):\n        if end is None or s > end:\n            total += e - s\n            end = e\n        elif e > end:\n            total += e - end\n            end = e\n    return total\n",
    "tests": "\nCASES = [\n    (\"Overlap counted once\", lambda: expect(covered([[1, 4], [2, 6], [8, 9]]), 6, \"covered([[1, 4], [2, 6], [8, 9]])\")),\n    (\"One inside another\", lambda: expect(covered([[1, 10], [3, 4]]), 9, \"covered([[1, 10], [3, 4]])\")),\n    (\"Unsorted input\", lambda: expect(covered([[5, 7], [1, 2]]), 3, \"covered([[5, 7], [1, 2]])\")),\n    (\"None\", lambda: expect(covered([]), 0, \"covered([])\")),\n]\n"
   },
   "problems": [
    "meeting-rooms",
    "insert-interval",
    "merge-intervals",
    "non-overlapping-intervals",
    "meeting-rooms-ii"
   ]
  },
  {
   "id": "matrix",
   "part": 17,
   "title": "Matrix",
   "video": {
    "id": "fMSJSS7eO1w",
    "title": "Rotate Image, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "Matrix problems are index bookkeeping: name the row and column, and write where each cell moves.",
    "Check your formula on the corners of a small grid before trusting it."
   ],
   "quiz": [
    {
     "q": "Rotate Image: clockwise rotation as two simple steps?",
     "options": [
      "O(m * n).",
      "Transpose the matrix, then reverse every row.",
      "With one row or column left, walking back would repeat cells.",
      "When the top passes the bottom or the left passes the right."
     ],
     "answer": 1,
     "why": "Transpose the matrix, then reverse every row."
    },
    {
     "q": "Spiral Matrix: what four values do you track?",
     "options": [
      "O(1).",
      "The new zeros would be mistaken for original ones and spread further.",
      "Top, bottom, left and right boundaries.",
      "Whether the first row and the first column originally contained a zero."
     ],
     "answer": 2,
     "why": "Top, bottom, left and right boundaries."
    },
    {
     "q": "Set Matrix Zeroes: why not zero a row when you first see a 0?",
     "options": [
      "With one row or column left, walking back would repeat cells.",
      "The new zeros would be mistaken for original ones and spread further.",
      "Each pair must be swapped once; swapping twice undoes it.",
      "When the top passes the bottom or the left passes the right."
     ],
     "answer": 1,
     "why": "The new zeros would be mistaken for original ones and spread further."
    },
    {
     "q": "A problem says: “walk a grid in a spiral”. Which pattern fits?",
     "options": [
      "Stack",
      "Matrix",
      "Sliding window",
      "Trees"
     ],
     "answer": 1,
     "why": "Spiral Matrix is a matrix problem."
    },
    {
     "q": "A problem says: “a zero spreads to its row and column”. Which pattern fits?",
     "options": [
      "Trees",
      "Advanced graphs",
      "Matrix",
      "Intervals"
     ],
     "answer": 2,
     "why": "Set Matrix Zeroes is a matrix problem."
    }
   ],
   "assignment": {
    "func": "transpose",
    "prompt": "Return the transpose of `grid`: row r, column c moves to row c, column r. The grid may not be square.",
    "starter": "def transpose(grid):\n    return grid\n",
    "solution": "def transpose(grid):\n    return [[grid[r][c] for r in range(len(grid))] for c in range(len(grid[0]))]\n",
    "tests": "\nCASES = [\n    (\"2×3 becomes 3×2\", lambda: expect(transpose([[1, 2, 3], [4, 5, 6]]), [[1, 4], [2, 5], [3, 6]], \"transpose([[1, 2, 3], [4, 5, 6]])\")),\n    (\"Square\", lambda: expect(transpose([[1, 2], [3, 4]]), [[1, 3], [2, 4]], \"transpose([[1, 2], [3, 4]])\")),\n    (\"One row\", lambda: expect(transpose([[7, 8]]), [[7], [8]], \"transpose([[7, 8]])\")),\n]\n"
   },
   "problems": [
    "rotate-image",
    "spiral-matrix",
    "set-matrix-zeroes"
   ]
  },
  {
   "id": "bits",
   "part": 18,
   "title": "Bit manipulation",
   "video": {
    "id": "5Km3utixwZs",
    "title": "Number of 1 Bits, explained",
    "channel": "NeetCode"
   },
   "idea": [
    "Numbers are bits: & keeps shared bits, | combines, ^ flips, and >> and << shift.",
    "`n & (n - 1)` clears the lowest set bit, a trick behind several classic problems."
   ],
   "quiz": [
    {
     "q": "n & (n - 1): what does it do?",
     "options": [
      "bits[i] = bits[i & (i - 1)] + 1.",
      "O(n), one lookup and one add per number.",
      "Clears the lowest set bit of n.",
      "When the carry is 0."
     ],
     "answer": 2,
     "why": "Clears the lowest set bit of n."
    },
    {
     "q": "Counting bits: what is bits[i]?",
     "options": [
      "n(n+1)/2 minus the sum of the list.",
      "The number of 1 bits in i.",
      "Python ints are unbounded, so negatives never overflow; masking makes them behave like 32-bit values, then convert the sign back at the end.",
      "Clears the lowest set bit of n."
     ],
     "answer": 1,
     "why": "The number of 1 bits in i."
    },
    {
     "q": "Reverse bits: loop step",
     "options": [
      "The number of 1 bits in i.",
      "a ^ b.",
      "result = (result << 1) | (n & 1); n >>= 1, repeated 32 times.",
      "n(n+1)/2 minus the sum of the list."
     ],
     "answer": 2,
     "why": "result = (result << 1) | (n & 1); n >>= 1, repeated 32 times."
    },
    {
     "q": "A problem says: “reverse the bits of a 32-bit number”. Which pattern fits?",
     "options": [
      "Graphs",
      "2-D dynamic programming",
      "Bit manipulation",
      "Linked list"
     ],
     "answer": 2,
     "why": "Reverse Bits is a bit manipulation problem."
    },
    {
     "q": "A problem says: “count the set bits”. Which pattern fits?",
     "options": [
      "Graphs",
      "Stack",
      "Sliding window",
      "Bit manipulation"
     ],
     "answer": 3,
     "why": "Number of 1 Bits is a bit manipulation problem."
    }
   ],
   "assignment": {
    "func": "is_power_of_two",
    "prompt": "Return True if `n` is a power of two (1, 2, 4, 8, …). Try it without a loop.",
    "starter": "def is_power_of_two(n):\n    return False\n",
    "solution": "def is_power_of_two(n):\n    return n > 0 and n & (n - 1) == 0\n",
    "tests": "\nCASES = [\n    (\"64\", lambda: expect(is_power_of_two(64), True, \"is_power_of_two(64)\")),\n    (\"One is 2 to the 0\", lambda: expect(is_power_of_two(1), True, \"is_power_of_two(1)\")),\n    (\"Twelve\", lambda: expect(is_power_of_two(12), False, \"is_power_of_two(12)\")),\n    (\"Zero\", lambda: expect(is_power_of_two(0), False, \"is_power_of_two(0)\")),\n]\n"
   },
   "problems": [
    "number-of-1-bits",
    "counting-bits",
    "reverse-bits",
    "missing-number",
    "sum-of-two-integers"
   ]
  }
 ]
};
