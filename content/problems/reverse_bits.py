SUMMARY = "Treat an integer as 32 bits, reverse the order of those bits, and return the result as an unsigned integer."

CUES = [
    "reverse the bits of a 32-bit number",
    "leading zeros count",
    "unsigned result",
]

IDEA = "Build the answer one bit at a time. For each of the 32 positions, shift the result left by one and put in the lowest bit of n, then shift n right. Bit 0 of the input ends up as bit 31 of the output."

APPROACHES = [
    {"name": "Go through a string", "idea": "Format n as 32 binary digits, reverse the string, parse it back.", "time": "O(32) = O(1)", "space": "O(32) = O(1)"},
    {"name": "Shift bit by bit", "idea": "Loop 32 times: result = (result << 1) | (n & 1); n >>= 1.", "time": "O(32) = O(1)", "space": "O(1)"},
    {"name": "Swap halves", "idea": "Swap 16-bit halves, then 8-bit chunks, then 4, 2 and 1 using masks. A fixed handful of steps.", "time": "O(log 32) = O(1)", "space": "O(1)"},
]

STARTER = '''def reverse_bits(n: int) -> int:
    # Return n with its 32 bits reversed, as an unsigned integer.
    pass
'''

SOLUTION = '''def reverse_bits(n: int) -> int:
    n &= 0xFFFFFFFF  # treat as unsigned 32-bit
    result = 0
    for _ in range(32):
        result = (result << 1) | (n & 1)  # take the lowest bit of n
        n >>= 1
    return result
'''

TESTS = '''
CASES = [
    ("Lowest bit moves to the top", lambda: expect(reverse_bits(1), 2147483648, "reverse_bits(1)")),
    ("Zero", lambda: expect(reverse_bits(0), 0, "reverse_bits(0)")),
    ("All ones", lambda: expect(reverse_bits(2**32 - 1), 2**32 - 1, "reverse_bits(2**32 - 1)")),
    ("Second bit", lambda: expect(reverse_bits(2), 1073741824, "reverse_bits(2)")),
    ("Four low bits", lambda: expect(reverse_bits(0b1011), 0b1101 << 28, "reverse_bits(0b1011)")),
    ("Top bit moves to the bottom", lambda: expect(reverse_bits(2**31), 1, "reverse_bits(2**31)")),
    ("Reversing twice returns the input", lambda: expect(all(reverse_bits(reverse_bits(i * 40_503)) == i * 40_503 for i in range(50_000)), True, "reverse twice over 50000 values")),
]
'''

TRAPS = [
    "Stopping the loop when n becomes 0. Leading zeros matter: always run all 32 steps.",
    "Returning a negative number. Mask to 32 bits so the result is unsigned.",
    "Shifting n left instead of the result, which moves bits the wrong way.",
]

FOLLOWUPS = [
    {"q": "How would you speed it up if called many times?", "a": "Reverse each byte with a 256-entry lookup table and place the four results in swapped positions. Cache results if inputs repeat."},
    {"q": "Can you do it without a loop?", "a": "Yes: swap the two 16-bit halves, then swap bytes within each half, then nibbles, pairs and single bits, each with a mask and shift."},
    {"q": "What about a different width, like 64 bits?", "a": "Change the loop count and mask to the new width; the logic is the same."},
]

FLASHCARDS = [
    {"front": "Reverse bits: loop step", "back": "result = (result << 1) | (n & 1); n >>= 1, repeated 32 times."},
    {"front": "Reverse bits: why always 32 iterations?", "back": "Leading zeros become trailing zeros in the answer."},
    {"front": "Reverse bits: how to get an unsigned 32-bit value in Python", "back": "Mask with 0xFFFFFFFF."},
]

RELATED = ["number-of-1-bits", "counting-bits", "sum-of-two-integers"]

WALK = {
    "call": "reverse_bits(6)",
    "watch": [
        "n_bits = format(n, '032b')",
        "result_bits = format(result, '032b')"
    ],
    "notes": {
        "n &= 0xFFFFFFFF": "Treat n as an unsigned 32-bit number.",
        "for _ in range(32)": "One pass per bit.",
        "result = (result << 1) | (n & 1)": "Shift result left to make room, then drop in n's lowest bit.",
        "n >>= 1": "Move to the next bit of n.",
        "return result": "The bits now appear in the opposite order."
    }
}

VIDEO = "UcoN6UjAI64"

LEETCODE = {
    "method": "reverseBits",
    "params": ["n: int"],
    "returns": "int",
    "ours": "reverse_bits",
    "examples": [['43261596'], ['2147483644']],
}
