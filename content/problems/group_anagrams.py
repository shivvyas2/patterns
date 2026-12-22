SUMMARY = "Given a list of words, put the words that are anagrams of each other into the same group. Return the groups in any order."

CUES = [
    "group words that are made of the same letters",
    "any order for groups and for words inside a group",
    "need a key that is equal for all anagrams",
]

IDEA = "Anagrams share a signature. The sorted letters of the word, or a count of each letter, is the same for every anagram of it. Use that signature as a dictionary key and collect words under it."

APPROACHES = [
    {"name": "Compare every word with every group", "idea": "For each word, scan the existing groups and test whether it is an anagram of the first word in one.", "time": "O(n^2 * k)", "space": "O(n * k)"},
    {"name": "Group by sorted letters", "idea": "Key each word by its sorted letters. Words with the same key go in one list.", "time": "O(n * k log k)", "space": "O(n * k)"},
    {"name": "Group by letter counts", "idea": "Key by a tuple of 26 counts. This avoids sorting each word.", "time": "O(n * k)", "space": "O(n * k)"},
]

STARTER = '''def group_anagrams(strs: list[str]) -> list[list[str]]:
    # Return the words grouped so each group holds words that are anagrams of each other.
    pass
'''

SOLUTION = '''def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups = {}
    for word in strs:
        key = "".join(sorted(word))  # same for every anagram of word
        groups.setdefault(key, []).append(word)
    return list(groups.values())
'''

TESTS = '''
def _norm(groups):
    return sorted(sorted(g) for g in groups)


CASES = [
    ("Mixed groups", lambda: expect(_norm(group_anagrams(["tea", "tan", "eat", "nat", "bat", "ate"])), [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]], "group_anagrams(tea, tan, eat, nat, bat, ate)")),
    ("Empty string", lambda: expect(_norm(group_anagrams([""])), [[""]], 'group_anagrams([""])')),
    ("One word", lambda: expect(_norm(group_anagrams(["solo"])), [["solo"]], 'group_anagrams(["solo"])')),
    ("No anagrams", lambda: expect(_norm(group_anagrams(["ab", "cd", "ef"])), [["ab"], ["cd"], ["ef"]], "group_anagrams(ab, cd, ef)")),
    ("Repeated words stay", lambda: expect(_norm(group_anagrams(["abc", "abc", "cab"])), [["abc", "abc", "cab"]], "group_anagrams(abc, abc, cab)")),
    ("Same letters, different counts", lambda: expect(_norm(group_anagrams(["aab", "abb", "baa"])), [["aab", "baa"], ["abb"]], "group_anagrams(aab, abb, baa)")),
    ("Large input", lambda: expect(len(group_anagrams([w for i in range(801) for w in ("a" * i + "b" * (800 - i), "b" * (800 - i) + "a" * i)])), 801, "1602 long words in 801 groups")),
]
'''

TRAPS = [
    "Using a list as a dictionary key. Lists can't be keys; use a sorted string or a tuple.",
    "Keying by the set of letters. 'aab' and 'abb' would collide.",
    "Returning the dictionary instead of a list of its values.",
]

FOLLOWUPS = [
    {"q": "Can you avoid sorting each word?", "a": "Yes. Use a tuple of 26 letter counts as the key. That makes each word O(k) instead of O(k log k), for lowercase letters."},
    {"q": "What if words are very long and the list is huge?", "a": "Count-based keys help with long words. For a huge list, shard by key and group each shard separately."},
    {"q": "How is this related to Valid Anagram?", "a": "Same test (same letter counts), but applied to build a key instead of comparing one pair."},
]

FLASHCARDS = [
    {"front": "Group Anagrams: what is the dictionary key?", "back": "The sorted letters of the word, or a tuple of letter counts."},
    {"front": "Group Anagrams: time with sorted keys?", "back": "O(n * k log k) for n words of length up to k."},
    {"front": "Cue: 'group things that are equal under some rule'", "back": "Compute a canonical key and group in a dictionary."},
]

RELATED = ["valid-anagram", "top-k-frequent-elements", "contains-duplicate"]

WALK = {'call': 'group_anagrams(["eat", "tea", "tan", "nat"])',
 'watch': ['word', 'key', 'groups'],
 'notes': {'groups = {}': 'Maps a sorted-letters key to the words that share it.',
           'for word in strs': 'Handle each word once.',
           'key = "".join(sorted(word))': 'Sorting the letters gives the same key to every anagram.',
           'groups.setdefault(key, []).append(word)': 'Make the bucket if it is new, then drop the word in '
                                                      'it.',
           'return list(groups.values())': 'Each bucket is one group of anagrams.'}}

VIDEO = 'vzdNOK2oB2E'

LEETCODE = {
    "method": "groupAnagrams",
    "params": [
        "strs: List[str]"
    ],
    "returns": "List[List[str]]",
    "ours": "group_anagrams",
    "order": "any-nested",
    "examples": [
        [
            "[\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]"
        ],
        [
            "[\"\"]"
        ],
        [
            "[\"a\"]"
        ]
    ]
}
