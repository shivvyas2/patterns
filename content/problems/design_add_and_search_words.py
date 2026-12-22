SUMMARY = "Build a word store with add_word and search, where search patterns may contain a dot that matches any single letter."

CUES = [
    "dot matches any letter",
    "store words, then search patterns",
    "add and search many times",
]

IDEA = "Store the words in a trie. A normal letter follows one child. A dot has to try every child, so search is a depth-first walk that branches at each dot and succeeds if any branch reaches an end-of-word mark at the end of the pattern."

APPROACHES = [
    {"name": "List of words, compare each", "idea": "Keep all words in lists grouped by length. For a pattern, compare it letter by letter against every word of that length.", "time": "search O(n * L)", "space": "O(total letters)"},
    {"name": "Trie with branching at dots", "idea": "Walk the trie one letter at a time. At a dot, recurse into every child. A letter follows its single child.", "time": "add O(L); search O(L) with no dots, up to O(26^d * L) with d dots", "space": "O(total letters)"},
]

STARTER = '''class WordDictionary:
    def __init__(self):
        pass

    def add_word(self, word: str) -> None:
        # Store the word.
        pass

    def search(self, word: str) -> bool:
        # word may contain "." which matches any single letter. Return True if a stored word matches.
        pass
'''

SOLUTION = '''class WordDictionary:
    def __init__(self):
        self.root = {}  # letter -> child; "$" marks a word end

    def add_word(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True

    def search(self, word: str) -> bool:
        def match(i, node):
            if i == len(word):
                return "$" in node
            ch = word[i]
            if ch == ".":
                return any(match(i + 1, child) for key, child in node.items() if key != "$")
            return ch in node and match(i + 1, node[ch])

        return match(0, self.root)
'''

TESTS = '''
def _make(words):
    d = WordDictionary()
    for w in words:
        d.add_word(w)
    return d


def _plain():
    d = _make(["bad", "dad", "mad"])
    expect([d.search("pad"), d.search("bad"), d.search("ba"), d.search("bads")], [False, True, False, False], "plain searches")


def _dots():
    d = _make(["bad", "dad", "mad"])
    expect([d.search(".ad"), d.search("b.."), d.search("..."), d.search("b.d"), d.search("....")], [True, True, True, True, False], "dot searches")


def _empty():
    d = WordDictionary()
    expect([d.search("a"), d.search(".")], [False, False], "empty dictionary")


def _one_letter():
    d = _make(["a"])
    expect([d.search("."), d.search("a"), d.search(".."), d.search("b")], [True, True, False, False], "single-letter word")


def _prefix_not_word():
    d = _make(["hello"])
    expect([d.search("hell."), d.search("hell"), d.search("h...o")], [True, False, True], "prefix versus word")


def _large():
    d = _make([str(i).zfill(5) for i in range(20000)])
    expect([d.search("....."), d.search("1999."), d.search("20000"), d.search("2...0"), d.search("....7")], [True, True, False, False, True], "20,000 five-digit words")


CASES = [
    ("Exact words", _plain),
    ("Dots in different places", _dots),
    ("Nothing added yet", _empty),
    ("One-letter word", _one_letter),
    ("A prefix is not a word", _prefix_not_word),
    ("Many words with dots", _large),
]
'''

TRAPS = [
    "Treating a dot as a literal letter, or using it to skip to the next letter without trying every child.",
    "Returning True at the end of the pattern without checking the end-of-word mark, so a prefix of a stored word matches.",
    "Trying the end-of-word key as a child when a dot is seen. Skip that key, or the pattern can match a word that is too short.",
]

FOLLOWUPS = [
    {"q": "What is the worst case for search?", "a": "A pattern full of dots visits many branches: up to 26 to the power of the number of dots, bounded by the number of nodes in the trie."},
    {"q": "Can you make dot searches faster?", "a": "Group words by length first so you skip wrong lengths, or keep a set of exact words for patterns with no dots."},
    {"q": "How does this relate to Implement Trie?", "a": "It is the same structure. The only change is that search is recursive and branches at a dot."},
]

FLASHCARDS = [
    {"front": "Word dictionary: how do you handle a dot?", "back": "Try every child of the current node and succeed if any branch matches the rest."},
    {"front": "Word dictionary: how do you handle a normal letter?", "back": "Follow the one child for that letter, or fail if it doesn't exist."},
    {"front": "Word dictionary: when does a search succeed?", "back": "When the pattern is used up and the node has the end-of-word mark."},
]

RELATED = ["implement-trie", "word-search-ii", "find-median-from-data-stream"]


WALK = {'call': "d = WordDictionary()\nd.add_word('bad')\nd.add_word('mad')\nd.search('pad')\nd.search('.ad')",
 'watch': ['i', 'ch', 'options = sorted(node)', 'stored = stored_words(self.root)'],
 'notes': {'self.root = {}': 'A trie: letter to child dictionary.',
           'node = node.setdefault(ch, {})': 'Add the letter if it is not there yet.',
           'node["$"] = True': 'Marks the end of a word.',
           'if i == len(word):': 'Every letter matched; now check that a word really ends here.',
           'if ch == ".":': 'A dot can be any letter, so try every child.',
           'return any(match(i + 1, child)': 'Try each child; one success is enough.',
           'return ch in node and match(i + 1, node[ch])': 'A normal letter has exactly one way forward, or none.'},
 'view': "def stored_words(node, prefix=''):\n"
         '    out = []\n'
         '    for k, v in node.items():\n'
         "        if k == '$':\n"
         '            out.append(prefix)\n'
         '        else:\n'
         '            out += stored_words(v, prefix + k)\n'
         '    return sorted(out)\n'}

VIDEO = 'BTf05gs_8iU'


LEETCODE = {
    "design": "WordDictionary",
    "methods": {"__init__": [], "addWord": ["word: str"], "search": ["word: str"]},
    "returns": {"addWord": "None", "search": "bool"},
    "rename": {"addWord": "add_word"},
    "examples": [['["WordDictionary","addWord","addWord","addWord","search","search","search","search"]',
                  '[[],["bad"],["dad"],["mad"],["pad"],["bad"],[".ad"],["b.."]]']],
}
