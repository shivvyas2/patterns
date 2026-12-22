SUMMARY = "Design two methods: encode turns a list of strings into one string, and decode turns that string back into the exact same list. The strings can hold any characters."

CUES = [
    "turn a list into one string and back",
    "strings can contain any character, even your separator",
    "decode must return the original list exactly",
]

IDEA = "A separator character is not safe because the strings might contain it. Write the length of each string before it, like 5#hello. When decoding, read the number up to the first #, then take exactly that many characters, whatever they are."

APPROACHES = [
    {"name": "Join with a separator", "idea": "Join with a special character and split on it. It breaks as soon as a string contains that character.", "time": "O(n)", "space": "O(n)"},
    {"name": "Length prefix", "idea": "Write each string as its length, a #, then the string. Decode by reading the length and slicing that many characters.", "time": "O(n) total characters", "space": "O(n)"},
]

STARTER = '''class Codec:
    def encode(self, strs: list[str]) -> str:
        # Return one string that holds the whole list.
        pass

    def decode(self, s: str) -> list[str]:
        # Return the original list from the string encode produced.
        pass
'''

SOLUTION = '''class Codec:
    def encode(self, strs: list[str]) -> str:
        return "".join(f"{len(s)}#{s}" for s in strs)

    def decode(self, s: str) -> list[str]:
        out, i = [], 0
        while i < len(s):
            j = s.index("#", i)       # the length ends at the first '#'
            size = int(s[i:j])
            out.append(s[j + 1:j + 1 + size])
            i = j + 1 + size          # skip the text we just took
        return out
'''

TESTS = '''
def _round(strs):
    codec = Codec()
    encoded = codec.encode(strs)
    return codec.decode(encoded)


CASES = [
    ("Plain words", lambda: expect(_round(["hello", "world"]), ["hello", "world"], 'round trip ["hello", "world"]')),
    ("Empty list", lambda: expect(_round([]), [], "round trip []")),
    ("List with one empty string", lambda: expect(_round([""]), [""], 'round trip [""]')),
    ("Several empty strings", lambda: expect(_round(["", "", "a", ""]), ["", "", "a", ""], "round trip with empty strings")),
    ("Strings that contain the separator", lambda: expect(_round(["a#b", "#", "3#xyz"]), ["a#b", "#", "3#xyz"], "strings with # and digits")),
    ("Spaces and unicode", lambda: expect(_round(["  ", "caf\\u00e9", "\\u4f60\\u597d"]), ["  ", "caf\\u00e9", "\\u4f60\\u597d"], "spaces and unicode")),
    ("Encode returns a string", lambda: expect(type(Codec().encode(["a"])).__name__, "str", "type of encode result")),
    ("Large list", lambda: expect(_round([str(i) + "#" * (i % 3) for i in range(30_000)]), [str(i) + "#" * (i % 3) for i in range(30_000)], "30000 strings")),
]
'''

TRAPS = [
    "Using a separator like ',' or '#' alone. Any separator can appear inside a string.",
    "Splitting the encoded text on '#' when decoding. Read the length, then slice by length instead.",
    "Reading the length with a single digit. Lengths can have many digits, so read up to the first '#'.",
    "Treating the empty list and a list holding one empty string as the same. Your encoding must tell them apart.",
]

FOLLOWUPS = [
    {"q": "Could you use a separator plus escaping?", "a": "Yes: escape the separator inside strings and decode by unescaping. It works but needs more careful code than a length prefix."},
    {"q": "How does this relate to real network protocols?", "a": "Many protocols, such as HTTP bodies and Redis, send a length first so the reader knows how many bytes to take. This is the same idea."},
    {"q": "What if the data is huge and arrives in pieces?", "a": "A length prefix lets you read one string at a time from a stream without loading the whole message."},
]

FLASHCARDS = [
    {"front": "Encode/Decode Strings: why not just join with a comma?", "back": "A string might contain a comma, so the split would be wrong."},
    {"front": "Encode/Decode Strings: what does the length prefix give you?", "back": "Exact boundaries, so the contents can be any characters."},
    {"front": "Encode/Decode Strings: how do you find the length when decoding?", "back": "Read from the current position up to the first '#', then slice that many characters."},
]

RELATED = ["group-anagrams", "valid-anagram", "valid-palindrome"]

WALK = {'call': 'c = Codec()\ne = c.encode(["hi", "yo"])\nc.decode(e)',
 'watch': ['s', 'i', 'j', 'size', 'out'],
 'pointers': {'i': 's', 'j': 's'},
 'notes': {'"".join(f"{len(s)}#{s}" for s in strs)': 'Put the length and a # before each string, so the text '
                                                     'itself never confuses us.',
           'out, i = [], 0': 'i marks where the next length starts.',
           'j = s.index("#", i)': 'The first # after i ends the length number.',
           'size = int(s[i:j])': 'Read how many characters the next string has.',
           'out.append(s[j + 1:j + 1 + size])': 'Take exactly size characters, even if they contain a #.',
           'i = j + 1 + size': 'Jump past that string to the next length.'}}

VIDEO = 'B1k_sxOSgv8'

LEETCODE = {
    "design": "Codec",
    "methods": {"encode": ["strs: List[str]"], "decode": ["s: str"]},
    "returns": {"encode": "str", "decode": "List[str]"},
    "examples": [['["encode","decode"]', '[[["neet","code","love","you"]],[["we","say",":","yes"]]]']],
    "driver": (
        "def drive(ns, args):\n"
        "    out = []\n"
        "    for (strs,) in args[1]:\n"
        "        codec = ns['Codec']()\n"
        "        out.append(codec.decode(codec.encode(strs)))\n"
        "    return out\n"
    ),
}
