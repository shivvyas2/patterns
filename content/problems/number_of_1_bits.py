SUMMARY = "Given a non-negative integer treated as a 32-bit unsigned number, count how many of its bits are 1."

CUES = [
    "count the set bits",
    "an integer viewed as 32 bits",
    "no need to build a string",
]

IDEA = "The expression n & (n - 1) clears the lowest set bit of n. Repeat until n is zero and count the repeats: the loop runs once per set bit, not once per bit."

APPROACHES = [
    {"name": "Check each of the 32 bits", "idea": "Shift right 32 times and add (n & 1) each time.", "time": "O(32) = O(1)", "space": "O(1)"},
    {"name": "Clear the lowest set bit", "idea": "Do n &= n - 1 until n is 0, counting the steps. Runs once per set bit.", "time": "O(k) for k set bits", "space": "O(1)"},
]

STARTER = '''def hamming_weight(n: int) -> int:
    # Return the number of 1 bits in n, read as an unsigned 32-bit integer.
    pass
'''

SOLUTION = '''def hamming_weight(n: int) -> int:
    n &= 0xFFFFFFFF  # treat as unsigned 32-bit
    count = 0
    while n:
        n &= n - 1  # drops the lowest set bit
        count += 1
    return count
'''

TESTS = '''
CASES = [
    ("Three bits", lambda: expect(hamming_weight(11), 3, "hamming_weight(11)")),
    ("Zero", lambda: expect(hamming_weight(0), 0, "hamming_weight(0)")),
    ("Single bit", lambda: expect(hamming_weight(128), 1, "hamming_weight(128)")),
    ("All 32 bits", lambda: expect(hamming_weight(2**32 - 1), 32, "hamming_weight(2**32 - 1)")),
    ("Top bit only", lambda: expect(hamming_weight(2**31), 1, "hamming_weight(2**31)")),
    ("One less than a power of two", lambda: expect(hamming_weight(2**20 - 1), 20, "hamming_weight(2**20 - 1)")),
    ("Many calls", lambda: expect(sum(hamming_weight(i) for i in range(100_000)), sum(bin(i).count("1") for i in range(100_000)), "sum over range(100000)")),
]
'''

TRAPS = [
    "Shifting a negative number right keeps the sign bit in some languages, so the loop never ends. Mask to 32 bits first.",
    "Looping while n > 0 with a signed type, which skips values whose top bit is set.",
    "Forgetting that n & (n - 1) removes the lowest set bit, not the highest.",
]

FOLLOWUPS = [
    {"q": "How would you do it if this function is called millions of times?", "a": "Precompute a 256-entry table of bit counts and add up four lookups, one per byte."},
    {"q": "How do you test whether n is a power of two?", "a": "n > 0 and n & (n - 1) == 0, since a power of two has exactly one set bit."},
    {"q": "Is there a built-in?", "a": "Yes: int.bit_count() in Python 3.10+, or bin(n).count('1'). Mention them, then show the loop."},
]

FLASHCARDS = [
    {"front": "n & (n - 1): what does it do?", "back": "Clears the lowest set bit of n."},
    {"front": "Number of 1 bits: loop count with n &= n - 1", "back": "One iteration per set bit."},
    {"front": "Power of two test", "back": "n > 0 and n & (n - 1) == 0."},
]

RELATED = ["counting-bits", "reverse-bits", "missing-number"]

WALK = {
    "call": "hamming_weight(11)",
    "watch": [
        "bits = bin(n)",
        "count"
    ],
    "notes": {
        "n &= 0xFFFFFFFF": "Python ints are unbounded, so cut it to 32 bits.",
        "while n": "Stop when no 1 bits are left.",
        "n &= n - 1": "Subtracting 1 flips the lowest 1 bit and everything below it, so AND clears just that bit.",
        "count += 1": "One 1 bit removed, one counted.",
        "return count": "The number of 1 bits."
    }
}

VIDEO = "5Km3utixwZs"

LEETCODE = {
    "method": "hammingWeight",
    "params": ["n: int"],
    "returns": "int",
    "ours": "hamming_weight",
    "examples": [['11'], ['128'], ['2147483645']],
}
