SUMMARY = "Given a list of numbers, return a list where each position holds the product of all the other numbers. Do not use division."

CUES = [
    "product of everything except the current one",
    "no division allowed",
    "result at i depends on what is left and right of i",
]

IDEA = "The answer at i is the product of everything to its left times the product of everything to its right. Fill the result with left products in one pass, then walk back from the end multiplying in a running right product."

APPROACHES = [
    {"name": "Multiply the others for each position", "idea": "For each index, loop over all other indices and multiply.", "time": "O(n^2)", "space": "O(1) extra"},
    {"name": "Prefix and suffix products", "idea": "Result starts as left products. A second pass from the right multiplies in a running product of everything to the right.", "time": "O(n)", "space": "O(1) extra besides the output"},
]

STARTER = '''def product_except_self(nums: list[int]) -> list[int]:
    # Return out where out[i] is the product of every number in nums except nums[i].
    pass
'''

SOLUTION = '''def product_except_self(nums: list[int]) -> list[int]:
    n = len(nums)
    out = [1] * n
    left = 1
    for i in range(n):
        out[i] = left          # product of everything left of i
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        out[i] *= right        # times product of everything right of i
        right *= nums[i]
    return out
'''

TESTS = '''
CASES = [
    ("Positive numbers", lambda: expect(product_except_self([2, 3, 4, 5]), [60, 40, 30, 24], "product_except_self([2, 3, 4, 5])")),
    ("One zero", lambda: expect(product_except_self([3, 0, 2, 4]), [0, 24, 0, 0], "product_except_self([3, 0, 2, 4])")),
    ("Two zeros", lambda: expect(product_except_self([0, 5, 0, 2]), [0, 0, 0, 0], "product_except_self([0, 5, 0, 2])")),
    ("Negatives", lambda: expect(product_except_self([-1, 2, -3]), [-6, 3, -2], "product_except_self([-1, 2, -3])")),
    ("Two elements", lambda: expect(product_except_self([6, 7]), [7, 6], "product_except_self([6, 7])")),
    ("Large input of ones", lambda: expect(product_except_self([1] * 99_999 + [2]), [2] * 99_999 + [1], "product_except_self([1] * 99999 + [2])")),
]
'''

TRAPS = [
    "Dividing the total product by each number. It is banned, and it fails when a number is zero.",
    "Letting the left running product include the current number before storing it. Store first, then multiply.",
    "Building two full extra arrays when you can reuse the output list for one of them.",
]

FOLLOWUPS = [
    {"q": "How would division change the answer, and what breaks?", "a": "Total product divided by nums[i] works unless there are zeros. With one zero, only its own slot is nonzero. With two or more, everything is zero."},
    {"q": "Can you use O(1) extra space?", "a": "Yes, apart from the output. Store left products in the output, then multiply in the right product as you walk back."},
    {"q": "What about very large products?", "a": "Python ints don't overflow, but in other languages you would need modular arithmetic or big integers."},
]

FLASHCARDS = [
    {"front": "Product Except Self: what are the two passes?", "back": "Left to right storing product of everything before i, then right to left multiplying in product of everything after i."},
    {"front": "Product Except Self: how many zeros can you survive?", "back": "Any number, if you use prefix and suffix products instead of division."},
    {"front": "Cue: 'for each i, combine everything except i'", "back": "Prefix and suffix arrays, folded into running variables."},
]

RELATED = ["trapping-rain-water", "best-time-to-buy-and-sell-stock", "two-sum"]

WALK = {'call': 'product_except_self([1, 2, 3, 4])',
 'watch': ['nums', 'out', 'left', 'right', 'i'],
 'pointers': {'i': 'nums'},
 'notes': {'out = [1] * n': 'The answer array, filled in by two passes.',
           'out[i] = left': 'Store the product of everything to the left of i.',
           'left *= nums[i]': 'Grow the left product for the next position.',
           'out[i] *= right': 'Multiply in the product of everything to the right of i.',
           'right *= nums[i]': 'Grow the right product, walking backwards.',
           'for i in range(n - 1, -1, -1)': 'Second pass runs right to left.'}}

VIDEO = 'bNvIQI2wAjk'

LEETCODE = {
    "method": "productExceptSelf",
    "params": [
        "nums: List[int]"
    ],
    "returns": "List[int]",
    "ours": "product_except_self",
    "examples": [
        [
            "[1,2,3,4]"
        ],
        [
            "[-1,1,0,-3,3]"
        ]
    ]
}
