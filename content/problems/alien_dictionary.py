SUMMARY = "You get a list of words that are sorted according to an unknown alphabet. Work out an ordering of the letters that is consistent with that sorting, or return an empty string if none exists."

CUES = [
    "words sorted in an unknown alphabet",
    "recover the order of letters",
    "return empty if the input is contradictory",
]

IDEA = "Compare each pair of neighbouring words. The first position where they differ gives one rule: this letter comes before that one. Those rules are edges of a directed graph, so a topological sort gives a valid alphabet, and a cycle means there isn't one."

APPROACHES = [
    {"name": "Try permutations of the letters", "idea": "Test every ordering of the letters against the word list.", "time": "O(k! * L)", "space": "O(k)"},
    {"name": "Build a graph, then topological sort", "idea": "Add an edge for the first differing letter of each adjacent pair. Run Kahn's algorithm over all letters. If not every letter is placed, there is a cycle: return an empty string.", "time": "O(L), L = total characters", "space": "O(1) for a bounded alphabet, else O(k + edges)"},
]

STARTER = '''def alien_order(words: list[str]) -> str:
    # Return any order of the letters consistent with the sorted words, or "" if impossible.
    pass
'''

SOLUTION = '''from collections import deque


def alien_order(words: list[str]) -> str:
    after = {c: set() for w in words for c in w}  # letter -> letters that must come later
    waiting = {c: 0 for c in after}  # number of letters that must come before
    for a, b in zip(words, words[1:]):
        for x, y in zip(a, b):
            if x != y:
                if y not in after[x]:
                    after[x].add(y)
                    waiting[y] += 1
                break
        else:
            if len(a) > len(b):
                return ""  # a longer word can't come before its own prefix
    queue = deque(c for c in waiting if waiting[c] == 0)
    order = []
    while queue:
        c = queue.popleft()
        order.append(c)
        for nxt in after[c]:
            waiting[nxt] -= 1
            if waiting[nxt] == 0:
                queue.append(nxt)
    return "".join(order) if len(order) == len(after) else ""
'''

TESTS = '''
def _ok(order, words):
    letters = {c for w in words for c in w}
    if sorted(order) != sorted(letters):
        return False
    rank = {c: i for i, c in enumerate(order)}
    for a, b in zip(words, words[1:]):
        for x, y in zip(a, b):
            if x != y:
                if rank[x] > rank[y]:
                    return False
                break
        else:
            if len(a) > len(b):
                return False
    return True


def _valid(words):
    got = alien_order(words)
    expect(isinstance(got, str) and got != "" and _ok(got, words), True, f"alien_order({words}) returned {got!r}, which breaks a rule or misses a letter")


CASES = [
    ("Several rules chain together", lambda: _valid(["wrt", "wrf", "er", "ett", "rftt"])),
    ("Two words, one rule", lambda: _valid(["za", "zb", "ca", "cb"])),
    ("Two words", lambda: expect(alien_order(["z", "x"]), "zx", "alien_order(['z', 'x'])")),
    ("Contradiction gives empty string", lambda: expect(alien_order(["z", "x", "z"]), "", "z < x < z")),
    ("Longer word before its prefix is invalid", lambda: expect(alien_order(["abc", "ab"]), "", "abc before ab")),
    ("Single word, letters in any order", lambda: _valid(["abc"])),
    ("Prefix first is fine", lambda: _valid(["ab", "abc"])),
    ("Empty list", lambda: expect(alien_order([]), "", "alien_order([])")),
    ("Letters never compared still appear", lambda: _valid(["ab", "ac", "dd"])),
    ("26 letters in a chain", lambda: _valid([chr(97 + i) for i in range(25, -1, -1)])),
]
'''

TRAPS = [
    "Missing the invalid prefix case: if a longer word comes before its own prefix (\"abc\" then \"ab\"), no alphabet works. Return an empty string.",
    "Only adding letters that appear in rules. Every letter in any word must be in the output, even if no rule involves it.",
    "Adding the same edge twice and counting its in-degree twice, or comparing non-adjacent words. Only neighbouring words give rules, and each rule should count once.",
]

FOLLOWUPS = [
    {"q": "What if more than one order is valid?", "a": "Any valid one is accepted. Kahn's algorithm picks one based on queue order; to be deterministic, use a heap or sort ties."},
    {"q": "How do you detect that the input is contradictory?", "a": "A cycle in the graph. Kahn's algorithm then places fewer letters than exist."},
    {"q": "What is the time complexity?", "a": "O(L) to read the words and build edges, where L is the total number of characters, plus O(k + edges) for the sort. The edges are bounded by the number of word pairs."},
]

FLASHCARDS = [
    {"front": "Alien Dictionary: which pairs of words give you rules?", "back": "Only neighbouring words, using the first position where they differ."},
    {"front": "Alien Dictionary: what makes the input invalid?", "back": "A cycle in the letter graph, or a longer word coming before its own prefix."},
    {"front": "Alien Dictionary: why start with every letter in the graph?", "back": "Letters with no rules still belong in the answer."},
    {"front": "Cue: 'recover an order from sorted data'", "back": "Build a directed graph of 'before' rules and topologically sort it."},
]

RELATED = ["course-schedule", "network-delay-time", "graph-valid-tree"]

VIDEO = "6kTZYvNNyps"

WALK = {
    "call": "alien_order([\"wrt\", \"wrf\", \"er\"])",
    "watch": ["after", "waiting", "queue", "order"],
    "notes": {
        "after = {c: set()": "Each letter maps to the letters that must come after it.",
        "for a, b in zip(words, words[1:])": "Only neighbouring words reveal an order.",
        "if x != y": "The first differing letters give a rule: x comes before y.",
        "waiting[y] += 1": "y has one more letter that must come before it.",
        "break": "Later letters in these words say nothing about order.",
        "if len(a) > len(b)": "A longer word before its own prefix is impossible.",
        "queue = deque(": "Letters with nothing that must come before them go first.",
        "order.append(c)": "Place the letter in the alphabet.",
        "if waiting[nxt] == 0": "Everything before nxt is placed, so it is ready.",
        "return \"\".join(order)": "A shortfall means a cycle, so no valid order."
    },
}


LEETCODE = {
    "method": "alienOrder", "params": ["words: List[str]"], "returns": "str", "ours": "alien_order",
    "accept": (
        "def accept(args, got, want):\n"
        "    # Any order that fits the words is right; an impossible list must give \"\".\n"
        "    words = args[0]\n"
        "    if want == '' or not isinstance(got, str):\n"
        "        return got == want\n"
        "    if sorted(got) != sorted(set(''.join(words))):\n"
        "        return False\n"
        "    rank = {c: i for i, c in enumerate(got)}\n"
        "    for a, b in zip(words, words[1:]):\n"
        "        for x, y in zip(a, b):\n"
        "            if x != y:\n"
        "                if rank[x] > rank[y]:\n"
        "                    return False\n"
        "                break\n"
        "    return True\n"
    ),
    "examples": [["[\"wrt\",\"wrf\",\"er\",\"ett\",\"rftt\"]"], ["[\"z\",\"x\"]"], ["[\"z\",\"x\",\"z\"]"]],
}
