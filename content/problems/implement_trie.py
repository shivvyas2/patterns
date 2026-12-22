SUMMARY = "Build a prefix tree that stores words. It should insert a word, check whether a whole word was inserted, and check whether any inserted word starts with a given prefix."

CUES = [
    "words that share prefixes",
    "starts with",
    "many lookups by prefix",
]

IDEA = "Make a tree where each edge is a letter and each path from the root spells a prefix. Mark the node where a stored word ends. Searching and prefix checks both walk the letters; they differ only in whether the last node must be marked."

APPROACHES = [
    {"name": "A set of words", "idea": "Store words in a set. Whole-word lookup is fast, but a prefix check has to scan every word.", "time": "search O(L), starts_with O(n * L)", "space": "O(total letters)"},
    {"name": "Trie of nested dictionaries", "idea": "Each node maps a letter to a child node. A special key marks the end of a word. All three operations walk one node per letter.", "time": "O(L) per operation", "space": "O(total letters)"},
]

STARTER = '''class Trie:
    def __init__(self):
        pass

    def insert(self, word: str) -> None:
        # Add the word to the trie.
        pass

    def search(self, word: str) -> bool:
        # Return True only if this exact word was inserted.
        pass

    def starts_with(self, prefix: str) -> bool:
        # Return True if any inserted word begins with prefix.
        pass
'''

SOLUTION = '''class Trie:
    def __init__(self):
        self.root = {}  # each node: letter -> child node; "$" marks a word end

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True

    def _walk(self, text):
        node = self.root
        for ch in text:
            node = node.get(ch)
            if node is None:
                return None
        return node

    def search(self, word: str) -> bool:
        node = self._walk(word)
        return node is not None and "$" in node

    def starts_with(self, prefix: str) -> bool:
        return self._walk(prefix) is not None
'''

TESTS = '''
def _basic():
    t = Trie()
    t.insert("car")
    expect([t.search("car"), t.search("ca"), t.starts_with("ca")], [True, False, True], "after insert('car'): search car, search ca, starts_with ca")
    t.insert("ca")
    expect(t.search("ca"), True, "search('ca') after insert('ca')")


def _prefix_words():
    t = Trie()
    for w in ["app", "apple", "apply"]:
        t.insert(w)
    expect([t.search("app"), t.search("appl"), t.starts_with("appl"), t.search("apples"), t.starts_with("b")], [True, False, True, False, False], "app / apple / apply")


def _empty():
    t = Trie()
    expect([t.search("a"), t.starts_with("a")], [False, False], "nothing inserted")


def _single():
    t = Trie()
    t.insert("a")
    expect([t.search("a"), t.starts_with("a"), t.search("aa"), t.starts_with("aa")], [True, True, False, False], "single letter")


def _dupes():
    t = Trie()
    t.insert("hello")
    t.insert("hello")
    expect([t.search("hello"), t.search("hell"), t.starts_with("hell")], [True, False, True], "duplicate insert")


def _many():
    t = Trie()
    for i in range(0, 20000, 2):
        t.insert(str(i))
    even = all(t.search(str(i)) for i in range(0, 20000, 2))
    odd = any(t.search(str(i)) for i in range(1, 20000, 2))
    expect([even, odd, t.starts_with("199"), t.starts_with("20000")], [True, False, True, False], "20,000 numbers as words")


CASES = [
    ("Insert, search, prefix", _basic),
    ("Words that are prefixes of each other", _prefix_words),
    ("Empty trie", _empty),
    ("One-letter word", _single),
    ("Inserting twice is harmless", _dupes),
    ("Many words", _many),
]
'''

TRAPS = [
    "Making search and starts_with the same check. A prefix is not a word unless you marked where a word ends.",
    "Using a missing-key lookup like node[ch] without handling a missing child, which raises KeyError for words that are not stored.",
    "Storing the whole word in each node instead of one letter per edge, which wastes the sharing that makes a trie useful.",
]

FOLLOWUPS = [
    {"q": "When is a trie better than a hash set?", "a": "When you need prefix questions: autocomplete, starts-with, longest common prefix. A set can't answer those without scanning."},
    {"q": "How would you delete a word?", "a": "Unmark its end. Optionally walk back up and remove child nodes that now have no children and no end mark."},
    {"q": "How do you reduce memory for a large alphabet?", "a": "Use dictionaries instead of fixed arrays of 26 or more, or compress chains of single-child nodes into one edge (a radix tree)."},
]

FLASHCARDS = [
    {"front": "Trie: what does each edge and each node represent?", "back": "An edge is one letter; a node is the prefix spelled by the path to it."},
    {"front": "Trie: how do search and starts_with differ?", "back": "Both walk the letters; search also requires the end-of-word mark on the last node."},
    {"front": "Trie: time to insert or look up a word of length L", "back": "O(L), independent of how many words are stored."},
    {"front": "Cue: 'starts with' over many words", "back": "A trie."},
]

RELATED = ["design-add-and-search-words", "word-search-ii", "find-median-from-data-stream"]


WALK = {'call': "t = Trie()\nt.insert('app')\nt.insert('apple')\nt.search('app')\nt.starts_with('ap')\nt.search('ap')",
 'watch': ['word', 'ch', 'stored = stored_words(self.root)'],
 'notes': {'self.root = {}': 'Each node is a dictionary from a letter to the next node.',
           'node = node.setdefault(ch, {})': 'Follow the letter, creating the node if it is new. Shared prefixes share '
                                             'nodes.',
           'node["$"] = True': "Mark that a whole word ends here. 'app' passes through this spot but 'ap' does not.",
           'node = node.get(ch)': 'Follow the letters; missing means no word has this prefix.',
           'return node is not None and "$" in node': 'The path must exist and a word must end there.',
           'return self._walk(prefix) is not None': 'A prefix only needs the path to exist.'},
 'view': "def stored_words(node, prefix=''):\n"
         '    out = []\n'
         '    for k, v in node.items():\n'
         "        if k == '$':\n"
         '            out.append(prefix)\n'
         '        else:\n'
         '            out += stored_words(v, prefix + k)\n'
         '    return sorted(out)\n'}

VIDEO = 'oobqoCJlHA0'


LEETCODE = {
    "design": "Trie",
    "methods": {"__init__": [], "insert": ["word: str"], "search": ["word: str"], "startsWith": ["prefix: str"]},
    "returns": {"insert": "None", "search": "bool", "startsWith": "bool"},
    "rename": {"startsWith": "starts_with"},
    "examples": [['["Trie","insert","search","search","startsWith","insert","search"]',
                  '[[],["apple"],["apple"],["app"],["app"],["app"],["app"]]']],
}
