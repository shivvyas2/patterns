SUMMARY = "Given coin values with unlimited supply, find the fewest coins that add up to an amount. Return -1 if no combination works."

CUES = [
    "fewest items that sum to a target",
    "unlimited supply of each value",
    "return -1 if impossible",
]

IDEA = "Let fewest[a] be the minimum coins to make amount a. To make a, take one coin c as the last coin, so fewest[a] = 1 + min(fewest[a - c]) over all coins c <= a. Start with fewest[0] = 0 and treat unreachable amounts as infinity."

APPROACHES = [
    {"name": "Plain recursion", "idea": "For an amount, try each coin and recurse on what is left. The same remainders repeat many times.", "time": "O(coins^amount)", "space": "O(amount)"},
    {"name": "Table, bottom-up", "idea": "Fill fewest[0..amount] from small to large, trying every coin at each amount.", "time": "O(amount * coins)", "space": "O(amount)"},
]

STARTER = '''def coin_change(coins: list[int], amount: int) -> int:
    # Return the fewest coins that make amount, or -1 if it can't be made.
    pass
'''

SOLUTION = '''def coin_change(coins: list[int], amount: int) -> int:
    INF = amount + 1  # more coins than could ever be needed
    fewest = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and fewest[a - c] + 1 < fewest[a]:
                fewest[a] = fewest[a - c] + 1
    return fewest[amount] if fewest[amount] != INF else -1
'''

TESTS = '''
CASES = [
    ("Usual case", lambda: expect(coin_change([1, 2, 5], 11), 3, "coin_change([1, 2, 5], 11)")),
    ("Impossible", lambda: expect(coin_change([2], 3), -1, "coin_change([2], 3)")),
    ("Zero amount", lambda: expect(coin_change([1], 0), 0, "coin_change([1], 0)")),
    ("Greedy fails", lambda: expect(coin_change([1, 3, 4], 6), 2, "coin_change([1, 3, 4], 6)")),
    ("Single coin fits exactly", lambda: expect(coin_change([7], 21), 3, "coin_change([7], 21)")),
    ("No coins", lambda: expect(coin_change([], 5), -1, "coin_change([], 5)")),
    ("Odd coin values", lambda: expect(coin_change([186, 419, 83, 408], 6249), 20, "coin_change([186, 419, 83, 408], 6249)")),
    ("Large amount", lambda: expect(coin_change([1, 5, 10, 25, 50, 100], 100_000), 1000, "coin_change(US coins, 100000)")),
]
'''

TRAPS = [
    "Greedy (always take the biggest coin) is wrong: with coins [1, 3, 4] and amount 6 it gives 4+1+1 (three coins) instead of 3+3.",
    "Initialising the table with 0 or -1 instead of a large value, so impossible amounts look reachable or break the min.",
    "Forgetting to return -1 when the amount stays unreachable.",
]

FOLLOWUPS = [
    {"q": "How would you count the number of combinations instead?", "a": "Loop coins on the outside and amounts on the inside, adding ways[a - c] into ways[a], so each combination is counted once regardless of order."},
    {"q": "What if each coin can be used only once?", "a": "Go through amounts from high to low for each coin, like a 0/1 knapsack, so a coin isn't reused."},
    {"q": "Can you also return which coins?", "a": "Store the last coin chosen for each amount, then walk back from the target subtracting it."},
]

FLASHCARDS = [
    {"front": "Coin change: what is fewest[a]?", "back": "The minimum number of coins that make amount a."},
    {"front": "Coin change: the step that builds it", "back": "fewest[a] = 1 + min(fewest[a - c]) over coins c <= a."},
    {"front": "Coin change: base case and 'impossible' value", "back": "fewest[0] = 0; use infinity (amount + 1) for unreachable."},
    {"front": "Coin change: time and space", "back": "O(amount * coins) time, O(amount) space."},
]

RELATED = ["combination-sum-iv", "climbing-stairs", "partition-equal-subset-sum"]

WALK = {
    "call": "coin_change([1, 2, 5], 7)",
    "watch": [
        "fewest",
        "a",
        "c"
    ],
    "pointers": {
        "a": "fewest"
    },
    "notes": {
        "INF = amount + 1": "A stand-in for impossible: more coins than any real answer could need.",
        "fewest = [0] + [INF] * amount": "fewest[a] is the fewest coins to make a. Zero coins make 0.",
        "for a in range(1, amount + 1)": "Build every amount from small to large.",
        "if c <= a and fewest[a - c] + 1 < fewest[a]": "Using coin c leaves a - c to make; take it if that beats the current best.",
        "fewest[a] = fewest[a - c] + 1": "One more coin on top of the best way to make the rest.",
        "return fewest[amount] if fewest[amount] != INF else -1": "Still INF means no combination works."
    }
}

VIDEO = "H9bfqozjoqs"

LEETCODE = {
    "method": "coinChange",
    "params": ["coins: List[int]", "amount: int"],
    "returns": "int",
    "ours": "coin_change",
    "examples": [['[1,2,5]', '11'], ['[2]', '3'], ['[1]', '0']],
}
