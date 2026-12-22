SUMMARY = "A string of digits stands for a message where 1 to 26 map to the letters A to Z. Count how many different ways the digits can be split into valid letters."

CUES = [
    "count the ways to split a string",
    "each piece is one or two characters",
    "a leading zero is not allowed",
]

IDEA = "Let ways[i] be the number of ways to decode the first i digits. The last digit can be a letter by itself (if it isn't '0'), adding ways[i-1], and the last two digits can be a letter together (if they form 10 to 26), adding ways[i-2]."

APPROACHES = [
    {"name": "Plain recursion", "idea": "At each position try a one-digit piece and a two-digit piece, and add up the counts.", "time": "O(2^n)", "space": "O(n)"},
    {"name": "Table, bottom-up", "idea": "ways[0] = 1 (empty prefix). For each i, add ways[i-1] if the last digit is not '0', and ways[i-2] if the last two digits are 10 to 26.", "time": "O(n)", "space": "O(n)"},
    {"name": "Two variables", "idea": "Each entry reads only the previous two, so keep two numbers.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def num_decodings(s: str) -> int:
    # Return how many ways the digit string s can be decoded.
    pass
'''

SOLUTION = '''def num_decodings(s: str) -> int:
    prev, cur = 0, 1  # ways for the prefix two back, and one back (starts at the empty prefix)
    for i, ch in enumerate(s):
        nxt = cur if ch != "0" else 0
        if i > 0 and 10 <= int(s[i - 1:i + 1]) <= 26:
            nxt += prev
        prev, cur = cur, nxt
    return cur
'''

TESTS = '''
CASES = [
    ("Two ways", lambda: expect(num_decodings("12"), 2, "num_decodings('12')")),
    ("Three ways", lambda: expect(num_decodings("226"), 3, "num_decodings('226')")),
    ("Leading zero", lambda: expect(num_decodings("06"), 0, "num_decodings('06')")),
    ("Single zero", lambda: expect(num_decodings("0"), 0, "num_decodings('0')")),
    ("Zero is the tail of 10 or 20", lambda: expect(num_decodings("2010"), 1, "num_decodings('2010')")),
    ("Too big for a pair", lambda: expect(num_decodings("27"), 1, "num_decodings('27')")),
    ("Double zero", lambda: expect(num_decodings("1001"), 0, "num_decodings('1001')")),
    ("Large input", lambda: expect(num_decodings("1" * 90), 4660046610375530309, "num_decodings('1' * 90)")),
]
'''

TRAPS = [
    "Treating '0' as a letter. It is only valid as the second digit of 10 or 20.",
    "Allowing pairs like '06' or '27'. The two-digit value must be 10 to 26.",
    "Using plain recursion without a memo; it blows up on long strings of 1s and 2s.",
]

FOLLOWUPS = [
    {"q": "What if the digit string can be very long?", "a": "The count grows like Fibonacci, so return it modulo a number if asked. The O(1)-space loop already handles any length."},
    {"q": "What if '*' can stand for any digit 1 to 9?", "a": "Same states, but each transition multiplies by how many digits the '*' could be (9 alone, 9 or 15 in pairs depending on the neighbour)."},
    {"q": "How would you list the decodings, not count them?", "a": "Backtrack with the same two choices; the output can be exponential, so the count alone is the cheap question."},
]

FLASHCARDS = [
    {"front": "Decode ways: what is ways[i]?", "back": "The number of ways to decode the first i digits."},
    {"front": "Decode ways: when do you add ways[i-1]?", "back": "When the last digit is not '0'."},
    {"front": "Decode ways: when do you add ways[i-2]?", "back": "When the last two digits form a number from 10 to 26."},
    {"front": "Decode ways: base case", "back": "ways[0] = 1, the empty prefix has one way."},
]

RELATED = ["climbing-stairs", "word-break", "house-robber"]

WALK = {
    "call": "num_decodings(\"226\")",
    "watch": [
        "s",
        "i",
        "prev",
        "cur",
        "nxt"
    ],
    "pointers": {
        "i": "s"
    },
    "notes": {
        "prev, cur = 0, 1": "Ways for the prefix two back and one back. The empty prefix has one way.",
        "nxt = cur if ch != \"0\" else 0": "A single digit works unless it is 0; then it adds the ways before it.",
        "if i > 0 and 10 <= int(s[i - 1:i + 1]) <= 26": "Two digits also work as one letter when they make 10 to 26.",
        "nxt += prev": "Add the ways that end two digits back.",
        "prev, cur = cur, nxt": "Slide the window forward one digit.",
        "return cur": "Ways to decode the whole string."
    }
}

VIDEO = "6aEyTjOwlJU"

LEETCODE = {
    "method": "numDecodings",
    "params": ["s: str"],
    "returns": "int",
    "ours": "num_decodings",
    "examples": [['"12"'], ['"226"'], ['"06"']],
}
