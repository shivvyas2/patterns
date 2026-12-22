#!/usr/bin/env python3
"""Builds patterns-data.js for patterns.html.

Run from the practice-page folder:   python3 tools/build_patterns.py

Each pattern below is real Python. Its animation steps are recorded by running that code
under sys.settrace, so the picture on the page cannot disagree with the code.
Every code line is written next to its note, so a note cannot drift to the wrong line.
"""
import collections
import copy
import heapq
import json
import pathlib
import sys


def show(v):
    """Text that looks like Python, for the variables panel."""
    if isinstance(v, collections.deque):
        return "deque([" + ", ".join(show(x) for x in v) + "])"
    if isinstance(v, set):
        return "{" + ", ".join(show(x) for x in sorted(v)) + "}" if v else "set()"
    if isinstance(v, dict):
        return "{" + ", ".join(f"{show(k)}: {show(x)}" for k, x in v.items()) + "}"
    if isinstance(v, list):
        return "[" + ", ".join(show(x) for x in v) + "]"
    if isinstance(v, tuple):
        return "(" + ", ".join(show(x) for x in v) + ("," if len(v) == 1 else "") + ")"
    return repr(v)


def raw(v):
    """The same value in a form JSON can hold, for the 3D view."""
    if isinstance(v, (collections.deque, list, tuple)):
        return [raw(x) for x in v]
    if isinstance(v, set):
        return [raw(x) for x in sorted(v)]
    if isinstance(v, dict):
        return {str(k): raw(x) for k, x in v.items()}
    return v


def trace(source, func_name, args, watch):
    """Run func_name(*args) and record every line it executes, with the watched variables."""
    space = {}
    exec(compile(source, "<pattern>", "exec"), space)
    steps = []

    def snap(frame):
        loc = frame.f_locals
        return ({n: raw(loc[n]) for n in watch if n in loc}, {n: show(loc[n]) for n in watch if n in loc})

    def local(frame, event, arg):
        if event == "line":
            v, t = snap(frame)
            steps.append({"line": frame.f_lineno, "v": v, "t": t})
        elif event == "return":
            v, t = snap(frame)
            steps.append({"line": frame.f_lineno, "v": v, "t": t, "ret": show(arg)})
        return local

    def tracer(frame, event, arg):
        code = frame.f_code
        if code.co_name == func_name and code.co_filename == "<pattern>":
            return local
        return None

    sys.settrace(tracer)
    try:
        result = space[func_name](*copy.deepcopy(args))
    finally:
        sys.settrace(None)
    return steps, result


PATTERNS = []


def pattern(**p):
    lines = p.pop("lines")
    source = "\n".join(code for code, _ in lines)
    steps, result = trace(source, p["func"], p.pop("args"), p["watch"])
    # count_loop=(line of the for statement, hidden name): gives the picture the index of the item the
    # loop is on, without adding an index variable to the code being taught.
    counted = p.pop("count_loop", None)
    if counted:
        for_line, hidden = counted
        turns = 0
        for s in steps:
            if turns >= 1:
                s["v"][hidden] = turns - 1
            if s["line"] == for_line:
                turns += 1
    check = p.pop("check")
    assert check(result), (p["id"], result)
    p["code"] = [code for code, _ in lines]
    p["notes"] = [note for _, note in lines]
    p["steps"] = steps
    p["result"] = show(result)
    for s in steps:
        assert p["code"][s["line"] - 1].strip(), (p["id"], s["line"])
    PATTERNS.append(p)


# ---------------------------------------------------------------- 1. Grid search with a queue
pattern(
    id="flood", group="Graphs and grids", rank=20,
    title="Grid search with a queue",
    cues=["connected cells", "region, island, area", "can you reach", "fewest steps on a grid"],
    idea="Start at one cell, visit every neighbour you can step onto, and never visit a cell twice.",
    problem="How many land cells (X) can you reach from the top-left cell, moving up, down, left and right?",
    approaches=[
        {"name": "Recursion, depth-first", "how": "A function that calls itself on each neighbour.",
         "cost": "O(rows × cols) time", "pick": False,
         "verdict": "Shortest to write, but Python stops near 1,000 nested calls, so a big grid crashes."},
        {"name": "A queue, breadth-first", "how": "Keep a queue of cells to visit. Pop one, add its unvisited neighbours.",
         "cost": "O(rows × cols) time and space", "pick": True,
         "verdict": "No recursion limit, and the same loop also gives shortest distances."},
        {"name": "Union-find", "how": "Join neighbouring land cells into groups.",
         "cost": "About O(rows × cols)", "pick": False,
         "verdict": "Worth it only when cells are added over time and you must answer after each one."},
    ],
    skeleton=[
        "Sizes first: rows and cols.",
        "Two containers, both starting with the first cell: seen (a set) and queue (a deque).",
        "Loop while the queue has cells: pop one and look at its four neighbours.",
        "Skip a neighbour that is off the grid, not land, or already seen. Otherwise mark it and queue it.",
    ],
    func="region_size",
    args=[["XX..X", ".X..X", ".XX..", "...X."], 0, 0],
    watch=["r", "c", "dr", "dc", "nr", "nc", "queue", "seen"],
    check=lambda r: r == 5,
    loop_line=7,
    view={"kind": "grid", "grid": ["XX..X", ".X..X", ".XX..", "...X."], "nbFrom": 11, "nbTo": 16,
          "legend": "Raised and filled: found. Tallest: the cell being explored. Dashed outline: the neighbour being checked. Flat and dashed: water."},
    lines=[
        ("from collections import deque", "deque pops from the left in O(1). A list's pop(0) is O(n)."),
        ("", ""),
        ("def region_size(grid, sr, sc):", "The grid, and the row and column to start from."),
        ("    rows, cols = len(grid), len(grid[0])", "Sizes, used for the bounds check below."),
        ("    seen = {(sr, sc)}", "The cells already found. A set answers 'have I been here?' in O(1). The start goes in right away."),
        ("    queue = deque([(sr, sc)])", "The cells that are found but not yet explored."),
        ("    while queue:", "Each turn of this loop explores one cell. It ends when nothing is left to explore."),
        ("        r, c = queue.popleft()", "Take the oldest cell. Oldest first is what makes this breadth-first."),
        ("        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):", "The four directions as (row change, column change): down, up, right, left."),
        ("            nr, nc = r + dr, c + dc", "The neighbour in that direction."),
        ("            if not (0 <= nr < rows and 0 <= nc < cols):", "Off the grid? This check must come before reading grid[nr][nc]."),
        ("                continue", "Skip this neighbour."),
        ("            if grid[nr][nc] != \"X\" or (nr, nc) in seen:", "Water, or already found? Either way there is nothing to do."),
        ("                continue", "Skip this neighbour."),
        ("            seen.add((nr, nc))", "Mark it now, as it is added, so no other cell can queue it a second time."),
        ("            queue.append((nr, nc))", "It will be explored on a later turn of the loop."),
        ("    return len(seen)", "Every reachable land cell is in seen."),
    ],
)

# ---------------------------------------------------------------- 2. Dijkstra
pattern(
    id="dijkstra", group="Graphs and grids", rank=21,
    title="Cheapest path with a heap (Dijkstra)",
    cues=["cheapest, shortest, earliest", "steps cost different amounts", "weights on the edges"],
    idea="Always continue from the cheapest place you have reached so far. The first time a node comes off the heap, its cost is final.",
    problem="What is the cheapest cost from A to E?",
    approaches=[
        {"name": "Plain breadth-first search", "how": "Explore one step at a time from the start.",
         "cost": "O(nodes + edges)", "pick": False,
         "verdict": "It counts steps, not cost, so it is wrong as soon as edges cost different amounts."},
        {"name": "Try every path", "how": "Walk all routes and keep the cheapest.",
         "cost": "Exponential", "pick": False,
         "verdict": "Correct, but only usable on a tiny graph. Say it as the simple idea, then move on."},
        {"name": "A heap of (cost, node)", "how": "Pop the cheapest entry, settle that node, push its neighbours.",
         "cost": "O(edges × log edges)", "pick": True,
         "verdict": "Correct when no edge is negative. If one can be, say so and name Bellman-Ford."},
    ],
    skeleton=[
        "A heap holding (cost so far, node), starting with (0, src).",
        "A done set for nodes whose cost is final.",
        "Loop: pop the cheapest. Target? Return. Already done? Skip. Otherwise mark it done.",
        "Push each neighbour with cost + weight.",
    ],
    func="cheapest",
    args=[{"A": [("B", 4), ("C", 1)], "B": [("D", 1)], "C": [("B", 2), ("D", 5)], "D": [("E", 3)], "E": []}, "A", "E"],
    watch=["cost", "node", "nxt", "w", "heap", "done"],
    check=lambda r: r == 7,
    loop_line=6,
    view={"kind": "graph", "width": 470, "height": 290, "directed": True,
          "nodes": {"A": [40, 145], "C": [160, 45], "B": [185, 240], "D": [320, 145], "E": [430, 145]},
          "edges": [["A", "B", 4], ["A", "C", 1], ["C", "B", 2], ["C", "D", 5], ["B", "D", 1], ["D", "E", 3]],
          "roles": {"done": "done", "cur": "node", "nb": "nxt", "pending": "heap", "pendingIndex": 1},
          "nbFrom": 14, "nbTo": 15,
          "legend": "Raised and filled: cost is final. Tallest: the node just popped. Dashed ring: on the heap. Thick arrow: the edge being offered."},
    lines=[
        ("import heapq", "heapq turns a list into a min-heap: the smallest tuple comes out first."),
        ("", ""),
        ("def cheapest(graph, src, dst):", "graph[node] is a list of (neighbour, weight)."),
        ("    heap = [(0, src)]", "Cost goes first in the tuple, because the heap orders by the first item."),
        ("    done = set()", "Nodes whose cheapest cost is settled."),
        ("    while heap:", "Each turn settles at most one node."),
        ("        cost, node = heapq.heappop(heap)", "Take the cheapest entry on the whole heap."),
        ("        if node == dst:", "The target came off the heap, so nothing cheaper can still arrive."),
        ("            return cost", "This is the answer."),
        ("        if node in done:", "A stale entry: this node was already settled by a cheaper route."),
        ("            continue", "Drop it."),
        ("        done.add(node)", "Mark when you pop, not when you push. A cheaper route could still be pushed later."),
        ("        for nxt, w in graph[node]:", "Every edge leaving this node."),
        ("            if nxt not in done:", "A settled neighbour can't be improved."),
        ("                heapq.heappush(heap, (cost + w, nxt))", "Offer a route to the neighbour. Duplicates are fine: the stale check drops the losers."),
        ("    return None", "The heap emptied without reaching the target, so there is no route."),
    ],
)

# ---------------------------------------------------------------- 3. Topological sort
pattern(
    id="topo", group="Graphs and grids", rank=22,
    title="Ordering with prerequisites (topological sort)",
    cues=["must happen before", "depends on, prerequisite", "a valid order", "is there a cycle"],
    idea="Count how many things each item is still waiting for. Anything waiting for nothing can go next.",
    problem="Each arrow a → b means a must come before b. Give a valid order for A to E.",
    approaches=[
        {"name": "Waiting counts and a queue (Kahn)", "how": "Queue everything that waits for nothing. Placing an item lowers the count of what it unlocks.",
         "cost": "O(nodes + edges)", "pick": True,
         "verdict": "Easy to explain out loud, and a cycle shows up by itself: some items never reach zero."},
        {"name": "Depth-first, add after the children", "how": "Recurse into everything an item unlocks, then add the item, then reverse.",
         "cost": "O(nodes + edges)", "pick": False,
         "verdict": "Same cost, but catching a cycle needs three states per node, which is easy to get wrong under pressure."},
        {"name": "Sort by some key", "how": "Give each item a number and sort.",
         "cost": "O(n log n)", "pick": False,
         "verdict": "There is no single number to sort by. Dependencies are a graph."},
    ],
    skeleton=[
        "Two maps: what each item unlocks, and how many items each one is waiting for.",
        "Fill both from the pairs.",
        "Queue everything that waits for nothing.",
        "Loop: pop, add to the result, lower the count of everything it unlocks, queue any that reach zero.",
        "A short result means there was a cycle.",
    ],
    func="valid_order",
    args=[["A", "B", "C", "D", "E"], [("A", "C"), ("B", "C"), ("C", "D"), ("B", "E")]],
    watch=["a", "b", "node", "nxt", "waiting", "queue", "result"],
    check=lambda r: sorted(r) == ["A", "B", "C", "D", "E"] and r.index("A") < r.index("C") < r.index("D") and r.index("B") < r.index("C") and r.index("B") < r.index("E"),
    loop_line=11,
    view={"kind": "graph", "width": 470, "height": 290, "directed": True,
          "nodes": {"A": [50, 60], "B": [50, 230], "C": [210, 130], "D": [400, 70], "E": [330, 240]},
          "edges": [["A", "C", None], ["B", "C", None], ["C", "D", None], ["B", "E", None]],
          "roles": {"done": "result", "cur": "node", "nb": "nxt", "pending": "queue", "badge": "waiting"},
          "nbFrom": 15, "nbTo": 17,
          "legend": "The small number is how many items a node still waits for. Raised and filled: placed in the order. Dashed ring: ready, in the queue."},
    lines=[
        ("from collections import deque", "A queue again, for the items that are ready."),
        ("", ""),
        ("def valid_order(nodes, pairs):", "nodes is every item. Each pair (a, b) means a comes before b."),
        ("    after = {n: [] for n in nodes}", "after[a] will list what a unlocks."),
        ("    waiting = {n: 0 for n in nodes}", "waiting[b] will count how many items b still needs."),
        ("    for a, b in pairs:", "Read each rule once."),
        ("        after[a].append(b)", "b comes after a."),
        ("        waiting[b] += 1", "b now waits for one more item."),
        ("    queue = deque(n for n in nodes if waiting[n] == 0)", "Everything that waits for nothing can start."),
        ("    result = []", "The order, built one item at a time."),
        ("    while queue:", "Each turn places one item."),
        ("        node = queue.popleft()", "Any ready item will do, which is why more than one order can be valid."),
        ("        result.append(node)", "It is placed."),
        ("        for nxt in after[node]:", "Everything this item unlocks."),
        ("            waiting[nxt] -= 1", "One of its prerequisites is now done."),
        ("            if waiting[nxt] == 0:", "Is there nothing left for it to wait for?"),
        ("                queue.append(nxt)", "Then it is ready."),
        ("    return result if len(result) == len(nodes) else []", "Items in a cycle never reach zero, so the result comes up short."),
    ],
)

# ---------------------------------------------------------------- 4. Hash map of what you have seen
pattern(
    id="lastseen", group="Basics", rank=8,
    title="Remember where you last saw it (hash map)",
    cues=["seen before", "within the last k", "duplicate, repeat", "the most recent time"],
    idea="Store one fact per value, such as its last position, so each new item needs one lookup and not a scan.",
    problem="Is any value repeated within 2 positions?",
    approaches=[
        {"name": "Compare every pair", "how": "Two nested loops.",
         "cost": "O(n²) time, O(1) space", "pick": False,
         "verdict": "Say it first as the simple idea, with its cost. Then improve it."},
        {"name": "A dict from value to its last index", "how": "One pass. Look the value up, then store where you are.",
         "cost": "O(n) time, O(n) space", "pick": True,
         "verdict": "One lookup replaces the whole inner loop."},
        {"name": "A set of only the last k values", "how": "Add the new value, drop the one that fell out of range.",
         "cost": "O(n) time, O(k) space", "pick": False,
         "verdict": "Same speed with less memory. Keep it ready for 'what if memory is limited?'"},
    ],
    skeleton=[
        "One empty dict.",
        "One pass, with the index and the value together.",
        "Check the dict before you update it.",
        "Update it on every item.",
    ],
    func="repeat_within",
    args=[[3, 7, 9, 3, 5, 7, 5], 2],
    watch=["i", "x", "last"],
    check=lambda r: r is True,
    loop_line=3,
    view={"kind": "array", "values": [3, 7, 9, 3, 5, 7, 5], "pointers": ["i"], "dict": "last", "dictHit": "x",
          "legend": "The flag marks position i. The lower row is the dict: each value and the index where it was last seen."},
    lines=[
        ("def repeat_within(nums, k):", "True if some value appears twice, at most k positions apart."),
        ("    last = {}", "value → the index where it was last seen."),
        ("    for i, x in enumerate(nums):", "enumerate gives the index and the value together."),
        ("        if x in last and i - last[x] <= k:", "Seen before, and close enough? 'x in last' must come first, or last[x] raises KeyError."),
        ("            return True", "One close pair is enough."),
        ("        last[x] = i", "Store the newest index every time. An older position can only be farther away."),
        ("    return False", "No pair was close enough."),
    ],
)

# ---------------------------------------------------------------- 5. Two pointers, in place
pattern(
    id="partition", group="Basics", rank=9,
    title="Two pointers, in place",
    cues=["in place", "move all the … to the front", "no extra memory", "rearrange, partition"],
    idea="One pointer walks in from each end. Left of i is finished, right of j is finished, and they swap when both are stuck.",
    problem="Move the even numbers to the front, in place.",
    approaches=[
        {"name": "Build two new lists and join them", "how": "One list for each group.",
         "cost": "O(n) time, O(n) extra space", "pick": False,
         "verdict": "Simplest, and it keeps the original order. It is not in place, so say that and offer the better one."},
        {"name": "Sort with a key", "how": "nums.sort(key=...)",
         "cost": "O(n log n) time", "pick": False,
         "verdict": "One line, but slower, and not what 'in place with few moves' is asking for."},
        {"name": "Two pointers from both ends", "how": "Advance each pointer past items that are already fine. Swap when both stop.",
         "cost": "O(n) time, O(1) space", "pick": True,
         "verdict": "At most one swap for each pair of misplaced items."},
    ],
    skeleton=[
        "i at the left end, j at the right end.",
        "Loop while they have not met.",
        "Three cases: left is fine (move i), right is fine (move j), both are wrong (swap, move both).",
    ],
    func="evens_first",
    args=[[5, 2, 8, 3, 7, 4]],
    watch=["i", "j", "nums"],
    check=lambda r: [x % 2 for x in r] == sorted(x % 2 for x in r) and sorted(r) == [2, 3, 4, 5, 7, 8],
    loop_line=3,
    view={"kind": "array", "values": [5, 2, 8, 3, 7, 4], "arrVar": "nums", "pointers": ["i", "j"], "band": {"from": "i", "to": "j", "fill": "outside"},
          "legend": "Flags mark i and j. Raised and filled: finished, left of i or right of j."},
    lines=[
        ("def evens_first(nums):", "Rearrange nums so the even numbers come first."),
        ("    i, j = 0, len(nums) - 1", "i guards the finished left part, j the finished right part."),
        ("    while i < j:", "When they meet, everything is in place."),
        ("        if nums[i] % 2 == 0:", "Is the left item already where it belongs?"),
        ("            i += 1", "Then the left part grows."),
        ("        elif nums[j] % 2 == 1:", "Otherwise, is the right item already where it belongs?"),
        ("            j -= 1", "Then the right part grows."),
        ("        else:", "Both are on the wrong side."),
        ("            nums[i], nums[j] = nums[j], nums[i]", "One swap fixes two items."),
        ("            i += 1", "The left one is settled."),
        ("            j -= 1", "The right one is settled."),
        ("    return nums", "Changed in place. Returning it is only a convenience."),
    ],
)

# ================================================================ Basics track
pattern(
    id="twosum", group="Basics", rank=1,
    title="Two Sum (hash map)",
    cues=["two numbers that add up to", "find a pair", "return their positions"],
    idea="For each number, ask: have I already seen the number that would complete it? A dict answers that in one lookup.",
    problem="Which two positions hold numbers that add up to 10?",
    approaches=[
        {"name": "Check every pair", "how": "Two nested loops over i and j.",
         "cost": "O(n²) time, O(1) space", "pick": False,
         "verdict": "Always say this first. It shows you understand the problem before you speed it up."},
        {"name": "Sort, then two pointers", "how": "Sort and walk in from both ends.",
         "cost": "O(n log n) time", "pick": False,
         "verdict": "Sorting loses the original positions, and the question asks for positions."},
        {"name": "A dict of value → position", "how": "One pass. Look for the number you need, then store the one you have.",
         "cost": "O(n) time, O(n) space", "pick": True,
         "verdict": "Trades memory for speed. The inner loop becomes one lookup."},
    ],
    skeleton=[
        "One empty dict: value → position.",
        "One pass with enumerate.",
        "Work out the number you need: target minus this one.",
        "Look it up first. Only then store the current number.",
    ],
    func="two_sum",
    args=[[3, 8, 11, 4, 6], 10],
    watch=["i", "x", "need", "seen"],
    check=lambda r: r == [3, 4],
    loop_line=3,
    view={"kind": "array", "values": [3, 8, 11, 4, 6], "pointers": ["i"], "dict": "seen", "dictHit": "need",
          "legend": "The flag marks position i. The lower row is the dict. An entry lights up when it is the number you need."},
    lines=[
        ("def two_sum(nums, target):", "Return the two positions whose numbers add up to target."),
        ("    seen = {}", "value → the position where it was seen."),
        ("    for i, x in enumerate(nums):", "enumerate gives the position and the number together."),
        ("        need = target - x", "The only number that could pair with x."),
        ("        if need in seen:", "Has that number already gone past? A dict lookup is O(1)."),
        ("            return [seen[need], i]", "Its position, and the current one."),
        ("        seen[x] = i", "Store x after the check, so a number can never pair with itself."),
        ("    return []", "No pair adds up to target."),
    ],
)

pattern(
    id="pairsorted", group="Basics", rank=2,
    title="Two Sum in a sorted list (two pointers)",
    cues=["the list is sorted", "find a pair", "no extra memory"],
    idea="In a sorted list, the sum of the two ends tells you which end to move: too small, move the left one up; too big, move the right one down.",
    problem="The list is sorted. Which two positions add up to 10?",
    approaches=[
        {"name": "A dict, as in Two Sum", "how": "Ignore the order and use a hash map.",
         "cost": "O(n) time, O(n) space", "pick": False,
         "verdict": "Works, but wastes the fact that the list is sorted. Sorted input is a hint."},
        {"name": "Binary search for each partner", "how": "For each number, binary search for target minus it.",
         "cost": "O(n log n) time, O(1) space", "pick": False,
         "verdict": "Uses the order, but does more work than needed."},
        {"name": "Two pointers from both ends", "how": "Compare the sum of the ends with the target and move one end.",
         "cost": "O(n) time, O(1) space", "pick": True,
         "verdict": "Each step rules out one number for good, so it never misses a pair."},
    ],
    skeleton=[
        "lo at the first position, hi at the last.",
        "Loop while lo is left of hi.",
        "Add the two. Equal: done. Too small: lo goes up. Too big: hi goes down.",
    ],
    func="pair_sorted",
    args=[[1, 3, 4, 6, 8, 11], 10],
    watch=["lo", "hi", "total"],
    check=lambda r: r == [2, 3],
    loop_line=3,
    view={"kind": "array", "values": [1, 3, 4, 6, 8, 11], "pointers": ["lo", "hi"],
          "band": {"from": "lo", "to": "hi", "fill": "outside"},
          "legend": "Flags mark lo and hi. Raised and filled: ruled out for good."},
    lines=[
        ("def pair_sorted(nums, target):", "nums is sorted, smallest first."),
        ("    lo, hi = 0, len(nums) - 1", "The smallest and the largest number."),
        ("    while lo < hi:", "Two different positions are still left to try."),
        ("        total = nums[lo] + nums[hi]", "The sum of the two ends."),
        ("        if total == target:", "Found the pair?"),
        ("            return [lo, hi]", "Their positions."),
        ("        if total < target:", "Too small. nums[hi] is the biggest partner there is, so nums[lo] can't be in any answer."),
        ("            lo += 1", "Drop the left number."),
        ("        else:", "Too big. By the same reasoning, nums[hi] can't be in any answer."),
        ("            hi -= 1", "Drop the right number."),
        ("    return []", "The pointers met without finding a pair."),
    ],
)

pattern(
    id="threesum", group="Basics", rank=3,
    title="3Sum (sort, fix one, then two pointers)",
    cues=["three numbers that add up to zero", "all unique triplets", "no duplicates in the answer"],
    idea="Sort the list. Fix one number, then the rest is Two Sum on a sorted list. Skipping equal neighbours removes duplicate answers.",
    problem="Find every different set of three numbers that adds up to 0.",
    approaches=[
        {"name": "Three nested loops", "how": "Try every triple and put sorted triples in a set.",
         "cost": "O(n³) time", "pick": False,
         "verdict": "Say it as the simple idea. Far too slow beyond a few hundred numbers."},
        {"name": "Fix one, hash map for the other two", "how": "For each number, run Two Sum with a dict on the rest.",
         "cost": "O(n²) time, O(n) space", "pick": False,
         "verdict": "Right speed, but avoiding duplicate triples gets messy."},
        {"name": "Sort, fix one, two pointers", "how": "For each i, move lo and hi inward on the part to its right.",
         "cost": "O(n²) time, O(1) extra space", "pick": True,
         "verdict": "Sorting puts equal numbers side by side, so duplicates are skipped with one comparison."},
    ],
    skeleton=[
        "Sort first.",
        "Outer loop picks the first number at i. Skip it if it equals the one before.",
        "lo starts just right of i, hi at the end.",
        "Sum too small: lo up. Too big: hi down. Zero: record it, move lo, and skip equal values.",
    ],
    func="three_sum",
    args=[[-1, 0, 1, 2, -1, -4]],
    watch=["i", "lo", "hi", "total", "nums", "result"],
    check=lambda r: r == [[-1, -1, 2], [-1, 0, 1]],
    loop_line=7,
    view={"kind": "array", "values": [-1, 0, 1, 2, -1, -4], "arrVar": "nums", "pointers": ["i", "lo", "hi"], "list": "result",
          "legend": "Flags mark i (the fixed number), lo and hi. The lower row is the list of answers found so far."},
    lines=[
        ("def three_sum(nums):", "Return every different triple that adds up to 0."),
        ("    nums.sort()", "Sorting makes two pointers possible and puts duplicates next to each other."),
        ("    result = []", "The triples found so far."),
        ("    for i in range(len(nums) - 2):", "i picks the first number. Stop two short, because two more numbers must follow it."),
        ("        if i > 0 and nums[i] == nums[i - 1]:", "Same first number as last time? It would give the same triples again. 'i > 0' guards nums[i - 1]."),
        ("            continue", "Skip this i."),
        ("        lo, hi = i + 1, len(nums) - 1", "The two pointers cover everything to the right of i."),
        ("        while lo < hi:", "This is Two Sum on a sorted list, with target -nums[i]."),
        ("            total = nums[i] + nums[lo] + nums[hi]", "The sum of the three."),
        ("            if total < 0:", "Too small?"),
        ("                lo += 1", "A bigger left number is needed."),
        ("            elif total > 0:", "Too big?"),
        ("                hi -= 1", "A smaller right number is needed."),
        ("            else:", "Exactly zero."),
        ("                result.append([nums[i], nums[lo], nums[hi]])", "Record the triple."),
        ("                lo += 1", "Move on to look for another pair with the same i."),
        ("                while lo < hi and nums[lo] == nums[lo - 1]:", "Is the new left number the same as the one just used?"),
        ("                    lo += 1", "Skip it, or the same triple would be recorded twice."),
        ("    return result", "All the different triples."),
    ],
)

pattern(
    id="brackets", group="Basics", rank=4,
    title="Valid Parentheses (stack)",
    cues=["brackets, parentheses", "correctly nested", "matching open and close", "undo the most recent"],
    idea="The bracket opened last must close first. A stack gives you the last one opened in O(1).",
    problem="Is every bracket closed by the right kind, in the right order?",
    approaches=[
        {"name": "Count opens and closes", "how": "One counter per bracket type.",
         "cost": "O(n) time, O(1) space", "pick": False,
         "verdict": "Wrong for mixed types: '([)]' has equal counts but is not valid. Say why, then move on."},
        {"name": "Keep deleting '()', '[]', '{}'", "how": "Replace matched pairs until nothing changes.",
         "cost": "O(n²) time", "pick": False,
         "verdict": "Correct but slow, and it rebuilds the string again and again."},
        {"name": "A stack of open brackets", "how": "Push an open bracket. On a close bracket, pop and compare.",
         "cost": "O(n) time, O(n) space", "pick": True,
         "verdict": "One pass. In Python a list is the stack: append and pop."},
    ],
    skeleton=[
        "A dict from each closing bracket to its opening bracket.",
        "An empty list as the stack.",
        "Opening bracket: push. Closing bracket: the stack must not be empty, and its top must match.",
        "At the end the stack must be empty.",
    ],
    func="is_valid",
    args=["{[]}()"],
    watch=["ch", "stack"],
    check=lambda r: r is True,
    loop_line=4,
    count_loop=(4, "_at"),
    view={"kind": "array", "values": list("{[]}()"), "pointers": [["_at", "ch"]], "list": "stack",
          "legend": "The flag marks the character being read. The lower row is the stack: its right end is the top."},
    lines=[
        ("def is_valid(s):", "True if every bracket in s is closed correctly."),
        ("    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}", "closing → opening. It also tells you whether a character is a closing bracket."),
        ("    stack = []", "The open brackets still waiting to be closed. append pushes, pop takes the newest."),
        ("    for ch in s:", "Read the string once, left to right."),
        ("        if ch in pairs:", "Is this a closing bracket?"),
        ("            if not stack or stack.pop() != pairs[ch]:", "Nothing is open, or the newest open bracket is the wrong kind. 'not stack' comes first so pop is never called on an empty list."),
        ("                return False", "Not valid."),
        ("        else:", "It is an opening bracket."),
        ("            stack.append(ch)", "Remember it until its partner arrives."),
        ("    return not stack", "Anything still on the stack was never closed."),
    ],
)

pattern(
    id="stock", group="Basics", rank=5,
    title="Best Time to Buy and Sell Stock (one pass)",
    cues=["buy once, sell later", "biggest rise", "largest difference where the small one comes first"],
    idea="Walk the days once. Remember the lowest price so far; the best sale today is today's price minus that.",
    problem="Buy on one day and sell on a later day. What is the most profit?",
    approaches=[
        {"name": "Try every buy day with every later sell day", "how": "Two nested loops.",
         "cost": "O(n²) time", "pick": False,
         "verdict": "The simple idea. Say it, with its cost."},
        {"name": "Biggest minus smallest", "how": "max(prices) - min(prices).",
         "cost": "O(n) time", "pick": False,
         "verdict": "Wrong: the highest price may come before the lowest, and you can't sell before you buy."},
        {"name": "One pass with the lowest price so far", "how": "Keep two numbers: the lowest price seen and the best profit seen.",
         "cost": "O(n) time, O(1) space", "pick": True,
         "verdict": "Each day needs only what came before it, so one pass is enough."},
    ],
    skeleton=[
        "Two numbers: lowest so far (start with the first price) and best profit (start with 0).",
        "One pass over the prices.",
        "A new low? Remember it. Otherwise, would selling today beat the best?",
    ],
    func="best_profit",
    args=[[7, 1, 5, 3, 6, 4]],
    watch=["price", "lowest", "best"],
    check=lambda r: r == 5,
    loop_line=4,
    count_loop=(4, "_at"),
    view={"kind": "array", "values": [7, 1, 5, 3, 6, 4], "pointers": [["_at", "price"]], "heights": 7, "marks": [["lowest", "lowest"]],
          "legend": "Each bar is one day and its height is the price. The flag marks today. The filled bar is the lowest price so far."},
    lines=[
        ("def best_profit(prices):", "prices[i] is the price on day i."),
        ("    lowest = prices[0]", "The cheapest day to have bought on, so far."),
        ("    best = 0", "The best profit so far. 0 means never trading."),
        ("    for price in prices:", "One pass, day by day."),
        ("        if price < lowest:", "Is today cheaper than every day before it?"),
        ("            lowest = price", "Then it is the best day to buy from here on."),
        ("        elif price - lowest > best:", "Otherwise, does selling today beat the best profit so far?"),
        ("            best = price - lowest", "A new best."),
        ("    return best", "The most that one buy and one later sale can make."),
    ],
)

pattern(
    id="window", group="Basics", rank=6,
    title="Longest Substring Without Repeats (sliding window)",
    cues=["longest or shortest stretch", "in a row, contiguous, substring", "without repeats, at most k"],
    idea="Keep a window that is always valid. Grow it on the right one item at a time, and move the left edge only when the window breaks.",
    problem="How long is the longest stretch with no repeated letter?",
    approaches=[
        {"name": "Check every substring", "how": "Every start, every end, and a scan for repeats.",
         "cost": "O(n³) time", "pick": False,
         "verdict": "The simple idea. Say it, then notice that neighbouring substrings share almost all their letters."},
        {"name": "Window with a set", "how": "Add on the right. While there is a repeat, remove from the left.",
         "cost": "O(n) time, O(k) space", "pick": False,
         "verdict": "Also fine, and the more general form. It moves the left edge one step at a time."},
        {"name": "Window with a dict of last positions", "how": "When a letter repeats inside the window, jump the left edge past its last position.",
         "cost": "O(n) time, O(k) space", "pick": True,
         "verdict": "One pass and no inner loop. The check that the repeat is inside the window is the part people forget."},
    ],
    skeleton=[
        "A dict: letter → its last position. left = 0, best = 0.",
        "right walks the string with enumerate.",
        "Letter seen before and still inside the window? Move left just past it.",
        "Record the letter's position, then update best with the window's length.",
    ],
    func="longest_unique",
    args=["abcbad"],
    watch=["right", "ch", "left", "best", "last"],
    check=lambda r: r == 4,
    loop_line=5,
    view={"kind": "array", "values": list("abcbad"), "pointers": ["left", "right"], "dict": "last", "dictHit": "ch",
          "band": {"from": "left", "to": "right", "fill": "inside"},
          "legend": "Raised and filled: the window, from left to right. The lower row is the dict of last positions."},
    lines=[
        ("def longest_unique(s):", "Length of the longest stretch of s with no repeated letter."),
        ("    last = {}", "letter → the position where it was last seen."),
        ("    left = 0", "The left edge of the window."),
        ("    best = 0", "The longest valid window so far."),
        ("    for right, ch in enumerate(s):", "The right edge moves one letter at a time."),
        ("        if ch in last and last[ch] >= left:", "Seen before AND still inside the window? An old copy left of the window does not count."),
        ("            left = last[ch] + 1", "Jump the left edge just past the earlier copy."),
        ("        last[ch] = right", "Record this letter's newest position."),
        ("        best = max(best, right - left + 1)", "The window runs from left to right inclusive, hence the + 1."),
        ("    return best", "The longest window that was ever valid."),
    ],
)

pattern(
    id="bsearch", group="Basics", rank=7,
    title="Binary Search",
    cues=["the list is sorted", "find it in O(log n)", "smallest value that still works"],
    idea="Look at the middle. It tells you which half can't hold the answer, so you throw half away each time.",
    problem="The list is sorted. At which position is 23?",
    approaches=[
        {"name": "Scan from the left", "how": "Look at every number.",
         "cost": "O(n) time", "pick": False,
         "verdict": "Correct, but it ignores that the list is sorted."},
        {"name": "Put everything in a set first", "how": "Build a set, then look up.",
         "cost": "O(n) to build", "pick": False,
         "verdict": "Building it already costs O(n), and a set can't tell you the position."},
        {"name": "Halve the range", "how": "Keep lo and hi. Compare the middle and drop a half.",
         "cost": "O(log n) time, O(1) space", "pick": True,
         "verdict": "A million numbers take about 20 steps. Decide up front that lo and hi are both inclusive."},
    ],
    skeleton=[
        "lo and hi are the first and last positions that could still hold the target, both inclusive.",
        "Loop while lo <= hi.",
        "mid is the middle. Equal: done. Middle too small: lo = mid + 1. Too big: hi = mid - 1.",
        "If the loop ends, the target is not there.",
    ],
    func="find",
    args=[[2, 5, 8, 12, 16, 23, 38, 56], 23],
    watch=["lo", "hi", "mid"],
    check=lambda r: r == 5,
    loop_line=3,
    view={"kind": "array", "values": [2, 5, 8, 12, 16, 23, 38, 56], "pointers": ["lo", "mid", "hi"],
          "band": {"from": "lo", "to": "hi", "fill": "inside"},
          "legend": "Raised and filled: positions that could still hold the target. Flags mark lo, mid and hi."},
    lines=[
        ("def find(nums, target):", "nums is sorted. Return the position of target, or -1."),
        ("    lo, hi = 0, len(nums) - 1", "The range that could still hold the target, both ends included."),
        ("    while lo <= hi:", "'<=' because a range of one position still has to be checked."),
        ("        mid = (lo + hi) // 2", "The middle position, rounded down."),
        ("        if nums[mid] == target:", "Is the middle the target?"),
        ("            return mid", "Found it."),
        ("        if nums[mid] < target:", "The middle is too small, so everything left of it is too small as well."),
        ("            lo = mid + 1", "Drop the left half and the middle. The + 1 is what stops an endless loop."),
        ("        else:", "The middle is too big, so everything right of it is too big as well."),
        ("            hi = mid - 1", "Drop the right half and the middle."),
        ("    return -1", "The range became empty, so the target is not in the list."),
    ],
)

PATTERNS.sort(key=lambda p: p["rank"])

# ---------------------------------------------------------------- study extras
# Each lesson also carries a video, the traps people fall into, one quick check and the drill that uses it.
# The videos were checked to exist by title; none was watched. Drills are ids on drills.html.
STUDY = {
    "twosum": {
        "video": ("KLlXCFG5TnA", "Two Sum, LeetCode 1, hash map (Python), by NeetCode"), "drill": None,
        "traps": ["Check for the partner before you store the current number. Store first and a number can pair with itself (target 10, number 5).",
                  "Return what the question asks for: positions or values. Here it is positions.",
                  "Don't sort first. Sorting throws away the original positions."],
        "check": ("You are at the number 4 with target 10, and seen = {3: 0, 8: 1}. What do you look up in seen?",
                  ["6", "4", "10", "14"], "need = target - x = 6. It is not in seen yet, so you store 4 and move on."),
    },
    "pairsorted": {
        "video": ("cQ1Oz4ckceM", "Two Sum II, sorted input, LeetCode 167 (Python), by NeetCode"), "drill": ("3", "Longest word"),
        "traps": ["This only works on a sorted list. Say that out loud before you use it.",
                  "Use while lo < hi, not <=. When lo equals hi you would add a number to itself.",
                  "Move one pointer per step: lo when the total is too small, hi when it is too big."],
        "check": ("The list is sorted. lo points at 1, hi points at 11, and the target is 10. Which pointer moves?",
                  ["hi moves left", "lo moves right", "Both move", "Neither: return the pair"],
                  "1 + 11 = 12 is too big, and the only way to make the total smaller is a smaller right-hand number."),
    },
    "threesum": {
        "video": ("jzZsG8n2R9A", "3Sum, LeetCode 15 (Python), by NeetCode"), "drill": None,
        "traps": ["Sort first. The checks that skip repeats only work when equal numbers sit side by side.",
                  "Write i > 0 before nums[i] == nums[i - 1]. Without it, Python compares the first item with the last one.",
                  "After a hit, move lo past its repeats, or the same triple is added twice."],
        "check": ("Why does 3Sum sort the list first?",
                  ["So two pointers work and equal numbers sit together", "Because a sorted list uses less memory",
                   "So the answer comes out in the original order", "It doesn't need to"],
                  "Two pointers need order to know which way to move, and neighbours that are equal make repeats easy to skip."),
    },
    "brackets": {
        "video": ("WTzjTskDFMg", "Valid Parentheses, stack, LeetCode 20 (Python), by NeetCode"), "drill": ("1", "Decompress"),
        "traps": ["Check not stack before stack.pop(). A closer with nothing open would pop from an empty list and crash.",
                  "Finish with return not stack. Openers left on the stack mean the string is not valid.",
                  "The dict maps each closer to its opener, so the lookup happens when a closer arrives."],
        "check": ("For the string \"(]\", what happens when ] arrives?",
                  ["The pop gives ( but ] needs [, so it returns False", "] is pushed on the stack",
                   "The stack is empty, so it returns False", "It returns True"],
                  "The stack holds (. Popping it gives (, which is not the opener that ] needs."),
    },
    "stock": {
        "video": ("1pkOgXD63yU", "Best Time to Buy and Sell Stock, LeetCode 121 (Python), by NeetCode"), "drill": ("8", "Best trade"),
        "traps": ["You can't sell before you buy. Track the lowest price so far, not the lowest price overall.",
                  "prices[0] crashes on an empty list. Ask whether the list can be empty.",
                  "Start best at 0, so falling prices return 0 and never a negative number."],
        "check": ("Prices are [7, 1, 5, 3]. When the loop reaches 5, what is lowest?",
                  ["1", "7", "5", "3"], "lowest is the smallest price seen so far, which is the 1 from the day before."),
    },
    "window": {
        "video": ("wiGpQwVHdE0", "Longest Substring Without Repeating Characters, LeetCode 3 (Python), by NeetCode"), "drill": None,
        "traps": ["Check last[ch] >= left. A repeat that is already outside the window must not pull left backwards.",
                  "Update last[ch] every time, even when the letter was seen before.",
                  "The length is right - left + 1. Leaving out the + 1 is the usual off-by-one."],
        "check": ("The string is \"abba\". At the second a (position 3), last['a'] is 0 and left is 2. Does left move?",
                  ["No: position 0 is already outside the window", "Yes, to 1", "Yes, to 0", "Yes, to 3"],
                  "last['a'] is 0, which is smaller than left, so that old a is no longer in the window."),
    },
    "bsearch": {
        "video": ("s4DPM8ct1pI", "Binary Search, LeetCode 704 (Python), by NeetCode"), "drill": None,
        "traps": ["Use lo <= hi here. With < a range of one item is never checked.",
                  "Move past mid: lo = mid + 1 or hi = mid - 1. Writing lo = mid can loop forever.",
                  "The list must be sorted. Confirm it with the interviewer; don't assume it."],
        "check": ("nums[mid] is smaller than the target. What changes?",
                  ["lo = mid + 1", "hi = mid - 1", "lo = mid", "mid = mid + 1"],
                  "Everything at mid and to its left is too small, so the search carries on strictly to the right of mid."),
    },
    "lastseen": {
        "video": ("ypn0aZ0nrL4", "Contains Duplicate II, LeetCode 219 (Python)"), "drill": ("4", "Log throttle"),
        "traps": ["Store the latest position every time. An older position gives a gap that is too large.",
                  "Check before you store, or every value matches itself with a gap of 0.",
                  "Read whether the gap is 'within k' (<= k) or 'less than k' (< k)."],
        "check": ("nums = [1, 2, 1] and k = 1. What does it return?",
                  ["False: the two 1s are 2 apart", "True: 1 appears twice", "True: 2 is within 1 of both", "It crashes"],
                  "At position 2 the last 1 was at position 0. The gap is 2, which is more than k."),
    },
    "partition": {
        "video": ("ArrzN7ZJlWQ", "Sort Colors, LeetCode 75, visually explained (Python)"), "drill": ("12", "Valid strings first"),
        "traps": ["Swap only when both pointers are stuck on a wrong item. Otherwise move the pointer whose item is already right.",
                  "Swap with nums[i], nums[j] = nums[j], nums[i]. No temporary variable is needed.",
                  "'In place' means changing the list you were given. Building a new list does not count."],
        "check": ("i points at an odd number and j points at an even number. What happens?",
                  ["Swap them, then move both pointers", "Move i right", "Move j left", "Stop"],
                  "Both items are on the wrong side, so one swap fixes both and each pointer steps inward."),
    },
    "flood": {
        "video": ("81qgDPMgxpo", "Number of Islands, breadth-first search, LeetCode 200 (Python)"), "drill": ("11", "Islands, then lakes"),
        "traps": ["Mark a cell as seen when you add it to the queue, not when you take it out. Otherwise the same cell is queued many times.",
                  "Check the bounds before you read grid[nr][nc]. A row index of -1 quietly reads the last row in Python.",
                  "Use deque and popleft(). list.pop(0) shifts the whole list every time."],
        "check": ("When is a cell added to seen?",
                  ["When it goes into the queue", "When it comes out of the queue", "After all its neighbours are done", "Only if it is water"],
                  "Marking on the way in means no cell can be queued twice by two different neighbours."),
    },
    "dijkstra": {
        "video": ("OHJpOGa_L34", "Network Delay Time and Path with Maximum Probability using Dijkstra, LeetCode 743 and 1514"), "drill": ("5", "Earliest train"),
        "traps": ["Mark a node done when you pop it, not when you push it. A cheaper route may still be pushed later.",
                  "Put the cost first in the tuple: (cost, node). The heap orders by the first item.",
                  "It needs costs that are never negative. Ask about that before you choose it."],
        "check": ("Why is a node marked done when it is popped, not when it is pushed?",
                  ["A cheaper route to it could still be pushed later", "Pushing is slower than popping",
                   "So the heap stays sorted", "Because tuples can't be changed"],
                  "Only the pop guarantees the cheapest cost: nothing left on the heap can beat it."),
    },
    "topo": {
        "video": ("AzA6gS67ijg", "Course Schedule, topological sorting with Kahn's algorithm, LeetCode 207"), "drill": ("6", "Deletion order"),
        "traps": ["Compare len(result) with the number of nodes at the end. If they differ, there is a cycle.",
                  "Give every node an entry in both dicts, even one with no arrows, or it never reaches the queue.",
                  "Lower a node's count when something before it is placed, and queue it only when the count reaches 0."],
        "check": ("The result has 4 nodes but the graph has 5. What does that mean?",
                  ["There is a cycle, so no valid order exists", "One node had no arrows", "The queue was too small", "The order is valid, just short"],
                  "A node inside a cycle never reaches a count of 0, so it is never placed."),
    },
}
assert set(STUDY) == {p["id"] for p in PATTERNS}
for p in PATTERNS:
    extra = STUDY[p["id"]]
    vid, title = extra["video"]
    p["video"] = {"id": vid, "title": title}
    p["traps"] = extra["traps"]
    p["drill"] = {"id": extra["drill"][0], "title": extra["drill"][1]} if extra["drill"] else None
    question, options, why = extra["check"]
    # The right answer is written first above. Turn the list so it lands in a different place per lesson.
    k = p["rank"] % len(options)
    p["check"] = {"question": question, "options": options[-k:] + options[:-k] if k else options, "answer": k, "why": why}
    assert p["check"]["options"][p["check"]["answer"]] == options[0]

# ---------------------------------------------------------------- Spot-the-pattern quiz
NAMES = {
    "bfs": "BFS with a queue",
    "dijkstra": "Dijkstra with a heap",
    "multibfs": "BFS from every source at once",
    "topo": "Topological sort",
    "enclosed": "Flood fill, tracking the edge",
    "unionfind": "Union-find",
    "intervals": "Sort by start, heap of end times",
    "stack": "Stack",
    "window": "Sliding window",
    "heap": "Heap for the top K",
    "trie": "Trie",
    "bsearch": "Binary search on the answer",
    "hashmap": "Hash map of what you have seen",
    "twoptr": "Two pointers, in place",
}
TELLS = {
    "bfs": "Every step costs the same, so the first time you reach a place is the shortest way.",
    "dijkstra": "Steps cost different amounts, so always continue from the cheapest place reached so far.",
    "multibfs": "Start the queue with every source. Each cell is then reached first by its nearest one.",
    "topo": "Something must come before something else. Count what each item is waiting for.",
    "enclosed": "Fill each region and remember whether the fill touched the border.",
    "unionfind": "Connections arrive over time and you must answer in between.",
    "intervals": "Sort by start time and keep the earliest end time on a heap.",
    "stack": "The most recently opened thing must close first.",
    "window": "A stretch in a row that grows on the right and shrinks on the left.",
    "heap": "You only need the best K, not a full sort.",
    "trie": "Many words share beginnings. Walk one letter at a time.",
    "bsearch": "If a value works, every larger one works too, so search for the boundary.",
    "hashmap": "One lookup per item replaces a scan of everything before it.",
    "twoptr": "Rearranging or comparing from both ends with no extra memory.",
}
CARDS = [
    ("Fewest moves for a knight to reach a given square on a chessboard.", "bfs", "Fewest moves"),
    ("Fewest one-letter changes to turn the word 'hit' into 'cog'.", "bfs", "Fewest one-letter changes"),
    ("Cheapest route between two cities when every flight has its own price.", "dijkstra", "its own price"),
    ("Earliest time a signal reaches every server, when links have different delays.", "dijkstra", "different delays"),
    ("For every empty room, the distance to the nearest exit.", "multibfs", "nearest exit"),
    ("Minutes until every orange is rotten, when rot spreads from all rotten oranges at once.", "multibfs", "from all rotten oranges at once"),
    ("A valid order to install packages that depend on each other.", "topo", "depend on each other"),
    ("Can every course be finished, given the list of prerequisites?", "topo", "prerequisites"),
    ("Which regions of 'O' are completely surrounded by 'X'?", "enclosed", "completely surrounded"),
    ("Count the patches of forest that never touch the border of the map.", "enclosed", "never touch the border"),
    ("After each new friendship, how many separate friend groups are there?", "unionfind", "After each new friendship"),
    ("From a log of friendships with timestamps, when did everyone first become connected?", "unionfind", "when did everyone first become connected"),
    ("Fewest meeting rooms needed for a list of meetings.", "intervals", "meeting rooms"),
    ("The most people in the building at the same time, from entry and exit times.", "intervals", "at the same time"),
    ("Is this string of brackets correctly nested?", "stack", "correctly nested"),
    ("Expand '3[a2[c]]' into 'accaccacc'.", "stack", "3[a2[c]]"),
    ("Longest stretch of a string with no repeated character.", "window", "Longest stretch"),
    ("Shortest run of numbers in a row that adds up to at least 50.", "window", "in a row"),
    ("The 10 most frequent words in a huge log.", "heap", "10 most frequent"),
    ("The k closest points to the origin, out of millions.", "heap", "k closest"),
    ("Suggest every saved word that starts with what the user has typed.", "trie", "starts with"),
    ("Answer many lookups of 'does any stored word begin with this prefix?'", "trie", "prefix"),
    ("Smallest ship capacity that still delivers every package within 5 days.", "bsearch", "Smallest ship capacity that still"),
    ("Slowest eating speed that still finishes all the bananas in 8 hours.", "bsearch", "Slowest eating speed that still"),
    ("Does the list hold the same value twice within 3 positions?", "hashmap", "the same value twice"),
    ("The first character in a string that never appears again.", "hashmap", "never appears again"),
    ("Move every zero to the end of the list, in place.", "twoptr", "in place"),
    ("Is this string a palindrome, ignoring punctuation?", "twoptr", "palindrome"),
]
for prompt, key, cue in CARDS:
    assert key in NAMES and cue in prompt, (prompt, cue)
# Quiz answer → the lab lesson that shows it running, where one exists.
LESSONS = {"hashmap": "twosum", "twoptr": "pairsorted", "stack": "brackets", "window": "window", "bsearch": "bsearch",
           "bfs": "flood", "dijkstra": "dijkstra", "topo": "topo"}
assert all(k in NAMES and any(p["id"] == v for p in PATTERNS) for k, v in LESSONS.items())

data = {
    "patterns": PATTERNS,
    "quiz": {"names": NAMES, "tells": TELLS, "lessons": LESSONS, "cards": [{"prompt": p, "answer": k, "cue": c} for p, k, c in CARDS]},
}
out = pathlib.Path(__file__).resolve().parent.parent / "patterns-data.js"
out.write_text("// Generated by tools/build_patterns.py. Edit that file, not this one.\nwindow.PATTERN_LAB = "
               + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
for p in PATTERNS:
    print(f'{p["id"]:<10} {len(p["steps"]):>3} steps, returns {p["result"]}')
print(f"wrote {out.name}: {out.stat().st_size // 1024} KB, {len(CARDS)} quiz cards")
