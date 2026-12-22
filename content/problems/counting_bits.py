SUMMARY = "For every number from 0 up to n, count its 1 bits, and return all the counts as a list."

CUES = [
    "answer for every value from 0 to n",
    "count set bits",
    "each answer is related to a smaller one",
]

IDEA = "Let bits[i] be the number of 1 bits in i. Dropping the lowest bit of i gives i >> 1, which is smaller and already solved, so bits[i] = bits[i >> 1] + (i & 1). Fill the list from 0 up."

APPROACHES = [
    {"name": "Count each number separately", "idea": "For each i, count its bits with a loop or bin(i).count('1').", "time": "O(n log n)", "space": "O(1) extra"},
    {"name": "Reuse the answer for i >> 1", "idea": "bits[i] = bits[i >> 1] + (i & 1). Each entry is one lookup and one add.", "time": "O(n)", "space": "O(n) for the output"},
]

STARTER = '''def count_bits(n: int) -> list[int]:
    # Return a list where entry i is the number of 1 bits in i, for i from 0 to n.
    pass
'''

SOLUTION = '''def count_bits(n: int) -> list[int]:
    bits = [0] * (n + 1)
    for i in range(1, n + 1):
        bits[i] = bits[i >> 1] + (i & 1)  # same as i without its last bit, plus that bit
    return bits
'''

TESTS = '''
CASES = [
    ("Up to five", lambda: expect(count_bits(5), [0, 1, 1, 2, 1, 2], "count_bits(5)")),
    ("Just zero", lambda: expect(count_bits(0), [0], "count_bits(0)")),
    ("Up to one", lambda: expect(count_bits(1), [0, 1], "count_bits(1)")),
    ("Past a power of two", lambda: expect(count_bits(9), [0, 1, 1, 2, 1, 2, 2, 3, 1, 2], "count_bits(9)")),
    ("Up to sixteen", lambda: expect(count_bits(16)[-3:], [3, 4, 1], "count_bits(16)[-3:]")),
    ("Large n", lambda: expect(count_bits(200_000), [bin(i).count("1") for i in range(200_001)], "count_bits(200000)")),
]
'''

TRAPS = [
    "Returning n entries instead of n + 1. The list includes 0 through n.",
    "Calling a bit-counting loop for every number, which is O(n log n) when O(n) is possible.",
    "Mixing up the recurrence: it is bits[i >> 1] + (i & 1), not bits[i - 1] + 1.",
]

FOLLOWUPS = [
    {"q": "Is there another recurrence?", "a": "Yes: bits[i] = bits[i & (i - 1)] + 1, since i & (i - 1) is i without its lowest set bit."},
    {"q": "Why does the first recurrence work?", "a": "i >> 1 is i with its last bit removed. Its count plus that last bit (i & 1) is the count for i."},
    {"q": "Can you do it with a power-of-two offset?", "a": "Yes: for i in [2^k, 2^(k+1)), bits[i] = 1 + bits[i - 2^k]."},
]

FLASHCARDS = [
    {"front": "Counting bits: what is bits[i]?", "back": "The number of 1 bits in i."},
    {"front": "Counting bits: the step that builds it", "back": "bits[i] = bits[i >> 1] + (i & 1)."},
    {"front": "Counting bits: time", "back": "O(n), one lookup and one add per number."},
    {"front": "Counting bits: other recurrence", "back": "bits[i] = bits[i & (i - 1)] + 1."},
]

RELATED = ["number-of-1-bits", "climbing-stairs", "reverse-bits"]

WALK = {
    "call": "count_bits(8)",
    "watch": [
        "bits",
        "i",
        "half = i >> 1",
        "last = i & 1"
    ],
    "pointers": {
        "i": "bits",
        "half": "bits"
    },
    "notes": {
        "bits = [0] * (n + 1)": "bits[i] will hold the 1 bits in i. Zero has none.",
        "for i in range(1, n + 1)": "Fill in order, so smaller numbers are already known.",
        "bits[i] = bits[i >> 1] + (i & 1)": "i without its last bit is i >> 1, already solved. Add 1 if the last bit is set.",
        "return bits": "The whole table."
    }
}

VIDEO = "RyBM56RIWrM"

LEETCODE = {
    "method": "countBits",
    "params": ["n: int"],
    "returns": "List[int]",
    "ours": "count_bits",
    "examples": [['2'], ['5']],
}
