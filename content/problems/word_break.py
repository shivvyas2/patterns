SUMMARY = "Given a string and a list of words, decide whether the string can be cut into pieces that are all in the list. Words can be reused."

CUES = [
    "can the string be split into dictionary words",
    "words can be reused",
    "yes or no, not the splits themselves",
]

IDEA = "Let ok[i] be true if the first i characters can be split into words. ok[0] is true. ok[i] is true when some j < i has ok[j] true and s[j:i] is a word. The answer is ok[n]."

APPROACHES = [
    {"name": "Plain recursion", "idea": "Try every word as a prefix and recurse on the rest. Fails slowly on strings like aaaa...b.", "time": "O(2^n)", "space": "O(n)"},
    {"name": "Table over prefixes", "idea": "ok[i] = any(ok[j] and s[j:i] in words). Limit j to the longest word length.", "time": "O(n * L) lookups", "space": "O(n + words)"},
]

STARTER = '''def word_break(s: str, words: list[str]) -> bool:
    # Return True if s can be split into pieces that all appear in words.
    pass
'''

SOLUTION = '''def word_break(s: str, words: list[str]) -> bool:
    vocab = set(words)
    longest = max(map(len, vocab), default=0)
    ok = [True] + [False] * len(s)  # ok[i]: first i characters can be split
    for i in range(1, len(s) + 1):
        for j in range(max(0, i - longest), i):
            if ok[j] and s[j:i] in vocab:
                ok[i] = True
                break
    return ok[len(s)]
'''

TESTS = '''
CASES = [
    ("Two words", lambda: expect(word_break("applepie", ["apple", "pie"]), True, "word_break('applepie', ['apple', 'pie'])")),
    ("Word reused", lambda: expect(word_break("abab", ["ab"]), True, "word_break('abab', ['ab'])")),
    ("Overlap trap", lambda: expect(word_break("abcd", ["a", "abc", "b", "cd"]), True, "word_break('abcd', ['a', 'abc', 'b', 'cd'])")),
    ("Impossible", lambda: expect(word_break("catsandog", ["cats", "dog", "sand", "and", "cat"]), False, "word_break('catsandog', ...)")),
    ("Empty string", lambda: expect(word_break("", ["a"]), True, "word_break('', ['a'])")),
    ("No words", lambda: expect(word_break("a", []), False, "word_break('a', [])")),
    ("Long string with a bad tail", lambda: expect(word_break("a" * 3000 + "b", ["a", "aa", "aaa"]), False, "word_break('a' * 3000 + 'b', ...)")),
    ("Long string that works", lambda: expect(word_break("a" * 3000, ["a", "aa", "aaa"]), True, "word_break('a' * 3000, ...)")),
]
'''

TRAPS = [
    "Greedy matching (take the longest word first) fails: 'abcd' with ['a', 'abc', 'b', 'cd'] needs a+b+cd.",
    "Plain recursion with no memo is exponential on strings like 'aaaaab'.",
    "Looping j over the whole prefix and slicing each time makes it O(n^2) slices; cap j by the longest word.",
]

FOLLOWUPS = [
    {"q": "How would you return all the valid splits?", "a": "Memoise by start index and build sentences from the suffix results. The output itself can be exponential."},
    {"q": "Can a trie help?", "a": "Yes: from each reachable index walk the trie along the string, stopping when no word continues, so you never slice or hash."},
    {"q": "What if the word list is huge but the string is short?", "a": "Put the string's substrings in the lookup rather than scanning every word, or use the trie walk above."},
]

FLASHCARDS = [
    {"front": "Word break: what is ok[i]?", "back": "True if the first i characters can be split into dictionary words."},
    {"front": "Word break: the step that builds it", "back": "ok[i] = true if some j < i has ok[j] and s[j:i] is a word."},
    {"front": "Word break: base case", "back": "ok[0] = True (the empty prefix)."},
    {"front": "Word break: how to speed up the inner loop", "back": "Only try j within the longest word's length of i, and use a set for lookups."},
]

RELATED = ["decode-ways", "coin-change", "longest-increasing-subsequence"]

WALK = {
    "call": "word_break(\"leetcode\", [\"leet\", \"code\"])",
    "watch": [
        "ok",
        "i",
        "j",
        "piece = s[j:i]"
    ],
    "pointers": {
        "i": "ok",
        "j": "ok"
    },
    "notes": {
        "vocab = set(words)": "A set makes each word lookup constant time.",
        "longest = max(map(len, vocab), default=0)": "No word is longer than this, so we never need to look further back.",
        "ok = [True] + [False] * len(s)": "ok[i] is true when the first i letters can be split. The empty start works.",
        "for j in range(max(0, i - longest), i)": "Try each split point j for the piece s[j:i].",
        "if ok[j] and s[j:i] in vocab": "The front part must be splittable and the last piece must be a word.",
        "ok[i] = True": "Found one way, so this prefix works.",
        "                break": "One way is enough, so stop trying splits.",
        "return ok[len(s)]": "Can the whole string be split?"
    }
}

VIDEO = "Sx9NNgInc3A"

LEETCODE = {
    "method": "wordBreak",
    "params": ["s: str", "wordDict: List[str]"],
    "returns": "bool",
    "ours": "word_break",
    "examples": [['"leetcode"', '["leet","code"]'], ['"applepenapple"', '["apple","pen"]'], ['"catsandog"', '["cats","dog","sand","and","cat"]']],
}
