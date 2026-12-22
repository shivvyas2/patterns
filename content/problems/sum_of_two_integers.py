SUMMARY = "Add two integers without using the + or - operators, using only bit operations."

CUES = [
    "add without plus or minus",
    "bitwise operators only",
    "carry handled by shifting",
]

IDEA = "XOR adds each bit without the carry, and AND shifted left by one is the carry. Repeat with (xor, carry) until the carry is zero. Python ints are unbounded, so mask to 32 bits each round and convert back to a signed value at the end."

APPROACHES = [
    {"name": "Cheat with the operator or loops", "idea": "Use a + b directly, or increment one number b times. Fine for a real program, not what is asked, and the loop is far too slow.", "time": "O(b)", "space": "O(1)"},
    {"name": "XOR and carry loop", "idea": "a, b = a ^ b, (a & b) << 1 until b is 0, masking to 32 bits.", "time": "O(32) = O(1)", "space": "O(1)"},
]

STARTER = '''def get_sum(a: int, b: int) -> int:
    # Return a + b using only bitwise operations (no + or -).
    pass
'''

SOLUTION = '''def get_sum(a: int, b: int) -> int:
    mask = 0xFFFFFFFF  # keep values to 32 bits, since Python ints never overflow
    a &= mask
    b &= mask
    while b:
        a, b = (a ^ b) & mask, ((a & b) << 1) & mask  # sum without carry, and the carry
    # If the 32-bit sign bit is set, convert back to a negative Python int.
    return a if a <= 0x7FFFFFFF else ~(a ^ mask)
'''

TESTS = '''
CASES = [
    ("Small positives", lambda: expect(get_sum(1, 2), 3, "get_sum(1, 2)")),
    ("Cancels to zero", lambda: expect(get_sum(-1, 1), 0, "get_sum(-1, 1)")),
    ("Both negative", lambda: expect(get_sum(-2, -3), -5, "get_sum(-2, -3)")),
    ("Mixed signs, negative result", lambda: expect(get_sum(5, -7), -2, "get_sum(5, -7)")),
    ("Zeros", lambda: expect(get_sum(0, 0), 0, "get_sum(0, 0)")),
    ("Long carry chain", lambda: expect(get_sum(2**30 - 1, 1), 2**30, "get_sum(2**30 - 1, 1)")),
    ("Near the 32-bit limit", lambda: expect(get_sum(1_073_741_823, 1_073_741_823), 2_147_483_646, "get_sum(1073741823, 1073741823)")),
    ("Many pairs", lambda: expect(all(get_sum(a, b) == a + b for a in range(-150, 150) for b in range(-150, 150)), True, "get_sum agrees with + on a grid")),
]
'''

TRAPS = [
    "Skipping the mask: with a negative number in Python the carry loop never ends, because the sign bits keep extending.",
    "Forgetting to convert back. A result with bit 31 set must become a negative number.",
    "Shifting the XOR instead of the AND. The carry is (a & b) << 1.",
]

FOLLOWUPS = [
    {"q": "How would you subtract without minus?", "a": "Negate b with two's complement (~b + 1, itself done with this adder) and add."},
    {"q": "Why does the loop finish?", "a": "Each round the carry moves at least one position left, and after at most 32 rounds it is shifted out and becomes 0."},
    {"q": "How does this map to hardware?", "a": "XOR is the half adder's sum bit and AND is its carry bit. A ripple-carry adder chains them."},
]

FLASHCARDS = [
    {"front": "Add with bits: sum without carry", "back": "a ^ b."},
    {"front": "Add with bits: the carry", "back": "(a & b) << 1."},
    {"front": "Add with bits: when to stop", "back": "When the carry is 0."},
    {"front": "Add with bits in Python: why mask to 32 bits?", "back": "Python ints are unbounded, so negatives never overflow; masking makes them behave like 32-bit values, then convert the sign back at the end."},
]

RELATED = ["number-of-1-bits", "reverse-bits", "missing-number"]

WALK = {
    "call": "get_sum(5, 3)",
    "watch": [
        "a_bits = format(a, '04b')",
        "b_bits = format(b, '04b')"
    ],
    "notes": {
        "mask = 0xFFFFFFFF": "Python ints never overflow, so a mask keeps us to 32 bits.",
        "while b": "Carries remain until b is zero.",
        "a, b = (a ^ b) & mask, ((a & b) << 1) & mask": "XOR adds without carrying; AND shifted left is the carry. Repeat until no carry.",
        "return a if a <= 0x7FFFFFFF else ~(a ^ mask)": "If the sign bit is set, turn the 32-bit value back into a negative Python int."
    }
}

VIDEO = "gVUrDV4tZfY"

LEETCODE = {
    "method": "getSum",
    "params": ["a: int", "b: int"],
    "returns": "int",
    "ours": "get_sum",
    "examples": [['1', '2'], ['2', '3']],
}
