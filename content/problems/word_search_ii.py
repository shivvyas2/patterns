SUMMARY = "Given a grid of letters and a list of words, return every word that can be traced through the grid by moving to neighbouring cells up, down, left or right, using each cell at most once per word."

CUES = [
    "many words searched in one grid",
    "paths through neighbouring cells",
    "prefixes that fail early",
]

IDEA = "Put all the words in a trie. Start a depth-first search from every cell, walking the trie alongside the grid. If the current letters are not a prefix of any word, stop right away. When you reach a word's end, record it."

APPROACHES = [
    {"name": "Run the single-word search for each word", "idea": "For each word, try every starting cell with a depth-first search. Words that share prefixes repeat the same work.", "time": "O(W * m * n * 3^L)", "space": "O(L)"},
    {"name": "Trie plus one depth-first search over the grid", "idea": "Build a trie of the words. From each cell, follow the trie and the grid together, pruning when no word has this prefix. Clear a word once it is found.", "time": "O(m * n * 3^L) in the worst case, much less with pruning", "space": "O(total letters in words)"},
]

STARTER = '''def find_words(board: list[list[str]], words: list[str]) -> list[str]:
    # Return every word in words that can be traced in the grid (any order).
    pass
'''

SOLUTION = '''def find_words(board: list[list[str]], words: list[str]) -> list[str]:
    if not board or not board[0]:
        return []
    root = {}
    for word in words:
        node = root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = word  # store the word itself at its end

    rows, cols = len(board), len(board[0])
    found = []

    def dfs(r, c, parent):
        ch = board[r][c]
        node = parent[ch]
        word = node.pop("$", None)  # popping stops us from adding it twice
        if word:
            found.append(word)
        board[r][c] = "#"  # mark this cell as used on the current path
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] in node:
                dfs(nr, nc, node)
        board[r][c] = ch
        if not node:  # nothing left below this letter, so prune it
            del parent[ch]

    for r in range(rows):
        for c in range(cols):
            if board[r][c] in root:
                dfs(r, c, root)
    return found
'''

TESTS = '''
def _find(board, words):
    return sorted(find_words([row[:] for row in board], words))


def _large():
    board = [[chr(97 + (r * 10 + c) % 26) for c in range(10)] for r in range(10)]
    rows = ["".join(row) for row in board]
    expect(_find(board, rows + ["zzzz", "abcdefghijk" * 2]), sorted(set(rows)), "ten row words in a 10 x 10 grid")


CASES = [
    ("Several words", lambda: expect(_find([["c", "a", "t"], ["x", "r", "s"], ["d", "o", "g"]], ["cat", "cars", "dog", "cart", "sat", "gods"]), ["cars", "cat", "dog"], "find_words(3 x 3 grid, 6 words)")),
    ("A cell can't be reused", lambda: expect(_find([["a", "b"]], ["aba", "ab"]), ["ab"], "find_words([['a', 'b']], ['aba', 'ab'])")),
    ("One cell", lambda: expect(_find([["a"]], ["a", "aa"]), ["a"], "find_words([['a']], ['a', 'aa'])")),
    ("Words that are prefixes of each other", lambda: expect(_find([["a", "b", "c"]], ["a", "ab", "abc", "abcd"]), ["a", "ab", "abc"], "prefix chain in a row")),
    ("No words", lambda: expect(_find([["a", "b"], ["c", "d"]], []), [], "find_words(grid, [])")),
    ("Nothing found", lambda: expect(_find([["a", "b"], ["c", "d"]], ["xyz", "ad"]), [], "diagonal is not a move")),
    ("Path turns a corner", lambda: expect(_find([["a", "b"], ["d", "c"]], ["abcd", "acbd"]), ["abcd"], "find_words(2 x 2, abcd, acbd)")),
    ("Word found from two start cells counts once", lambda: expect(_find([["a", "b", "a"]], ["ab"]), ["ab"], "find_words([['a', 'b', 'a']], ['ab'])")),
    ("Larger grid", _large),
]
'''

TRAPS = [
    "Forgetting to restore the cell after the recursive call, so later paths see a grid with holes in it.",
    "Adding the same word twice when it can be traced from several starting cells. Clear the end mark after the first find.",
    "Not stopping when the current path is not a prefix of any word. That turns the search into the slow word-by-word approach.",
]

FOLLOWUPS = [
    {"q": "Why a trie instead of looping over the words?", "a": "Words with a shared prefix share one walk, and the search stops as soon as no word has the current letters as a prefix."},
    {"q": "How do you speed up further?", "a": "Prune trie branches once all their words are found, as the solution does. You can also skip words that need more of a letter than the grid has."},
    {"q": "What is the worst case?", "a": "Still exponential in word length, about m * n * 3^L, since each step has at most three new directions. The trie only helps by cutting dead ends."},
]

FLASHCARDS = [
    {"front": "Word Search II: why build a trie?", "back": "To check all words at once and to stop a path when no word starts with it."},
    {"front": "Word Search II: how do you avoid reusing a cell?", "back": "Mark it (for example with '#') before recursing and put the letter back after."},
    {"front": "Word Search II: how do you avoid duplicates in the answer?", "back": "Remove the word's end mark from the trie as soon as you add it."},
    {"front": "Cue: 'many words' and 'a grid of letters'", "back": "Trie plus backtracking."},
]

RELATED = ["implement-trie", "design-add-and-search-words", "find-median-from-data-stream"]


WALK = {'call': 'find_words([["o", "a"], ["e", "t"]], ["oat", "eat"])',
 'watch': ['board', 'r', 'c', 'ch', 'found'],
 'pointers': {'r,c': 'board'},
 'notes': {'node["$"] = word': 'Put every word in a trie, saving the word at its last letter.',
           'node = parent[ch]': "Step into the trie with this cell's letter.",
           'word = node.pop("$", None)': 'If a word ends here, take it out so it is found only once.',
           'found.append(word)': 'Record the word.',
           'board[r][c] = "#"': 'Mark the cell used so a path cannot reuse it.',
           'board[nr][nc] in node': 'Only continue if the trie has a word going that way. That is what saves work.',
           'board[r][c] = ch': 'Undo the mark when backing out (backtracking).',
           'del parent[ch]': 'Nothing is left below this letter, so remove it and never search it again.'}}

VIDEO = 'asbcE9mZz_U'


LEETCODE = {
    "method": "findWords",
    "params": ["board: List[List[str]]", "words: List[str]"],
    "returns": "List[str]",
    "ours": "find_words",
    "order": "any",
    "examples": [["[[\"o\",\"a\",\"a\",\"n\"],[\"e\",\"t\",\"a\",\"e\"],[\"i\",\"h\",\"k\",\"r\"],[\"i\",\"f\",\"l\",\"v\"]]", "[\"oath\",\"pea\",\"eat\",\"rain\"]"], ["[[\"a\",\"b\"],[\"c\",\"d\"]]", "[\"abcb\"]"]],
}
