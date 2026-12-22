SUMMARY = "Given a list of daily prices, buy on one day and sell on a later day to make the most profit. Return that profit, or 0 if no profit is possible."

CUES = [
    "buy once, sell once, sell after buying",
    "maximise the difference between a later and an earlier value",
    "return 0 if prices only fall",
]

IDEA = "Walk through the days while remembering the lowest price so far. At each day, the best you could do by selling today is today's price minus that lowest price. Keep the largest of those."

APPROACHES = [
    {"name": "Try every buy and sell pair", "idea": "Two loops: for each buy day, check every later sell day.", "time": "O(n^2)", "space": "O(1)"},
    {"name": "One pass tracking the minimum", "idea": "Update the lowest price seen and the best profit as you go.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def max_profit(prices: list[int]) -> int:
    # Return the best profit from one buy then one later sell, or 0.
    pass
'''

SOLUTION = '''def max_profit(prices: list[int]) -> int:
    lowest = float("inf")
    best = 0
    for price in prices:
        lowest = min(lowest, price)
        best = max(best, price - lowest)
    return best
'''

TESTS = '''
CASES = [
    ("Buy low early, sell high later", lambda: expect(max_profit([7, 2, 9, 4, 6, 1, 3]), 7, "max_profit([7, 2, 9, 4, 6, 1, 3])")),
    ("Only falling prices", lambda: expect(max_profit([9, 7, 5, 3]), 0, "max_profit([9, 7, 5, 3])")),
    ("One price", lambda: expect(max_profit([5]), 0, "max_profit([5])")),
    ("Empty", lambda: expect(max_profit([]), 0, "max_profit([])")),
    ("Flat prices", lambda: expect(max_profit([3, 3, 3]), 0, "max_profit([3, 3, 3])")),
    ("Highest price comes before the lowest", lambda: expect(max_profit([10, 1, 4, 3]), 3, "max_profit([10, 1, 4, 3])")),
    ("Large input", lambda: expect(max_profit(list(range(100_000, 0, -1)) + [500_000]), 499_999, "max_profit(falling then one big jump)")),
]
'''

TRAPS = [
    "Taking max(prices) minus min(prices). The sell day must come after the buy day.",
    "Returning a negative number when prices only fall. The answer is 0.",
    "Resetting the minimum in the wrong place so the buy day ends up after the sell day.",
]

FOLLOWUPS = [
    {"q": "What if you can buy and sell many times?", "a": "Add up every positive day-to-day rise. O(n) time. That is Best Time to Buy and Sell Stock II."},
    {"q": "What if you can make at most two trades?", "a": "Track four values as you walk: after first buy, first sell, second buy, second sell. Still O(n)."},
    {"q": "How is this a sliding window?", "a": "The left edge is the lowest price so far and the right edge is today. The window resets when a new low appears."},
]

FLASHCARDS = [
    {"front": "Best Time to Buy and Sell Stock: what two values do you track?", "back": "The lowest price so far and the best profit so far."},
    {"front": "Best Time to Buy and Sell Stock: answer if prices only fall?", "back": "0."},
    {"front": "Best Time to Buy and Sell Stock: time and space?", "back": "O(n) time, O(1) space."},
]

RELATED = ["longest-substring-without-repeating-characters", "container-with-most-water", "trapping-rain-water"]

WALK = {'call': 'max_profit([7, 1, 5, 3, 6, 4])',
 'watch': ['prices', 'price', 'lowest', 'best'],
 'notes': {'lowest = float("inf")': 'Cheapest price so far; starts higher than anything.',
           'best = 0': "Best profit so far; 0 means don't trade.",
           'for price in prices': 'Treat each day as a possible selling day.',
           'lowest = min(lowest, price)': 'Track the cheapest day to have bought before now.',
           'best = max(best, price - lowest)': 'Selling today after buying at the lowest: is that a new '
                                               'best?'}}

VIDEO = '1pkOgXD63yU'

LEETCODE = {
    "method": "maxProfit",
    "params": [
        "prices: List[int]"
    ],
    "returns": "int",
    "ours": "max_profit",
    "examples": [
        [
            "[7,1,5,3,6,4]"
        ],
        [
            "[7,6,4,3,1]"
        ]
    ]
}
