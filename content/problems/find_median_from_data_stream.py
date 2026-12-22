SUMMARY = "Build a class that accepts numbers one at a time and can return the median of everything added so far. The median is the middle value, or the average of the two middle values when the count is even."

CUES = [
    "median of a stream",
    "numbers keep arriving",
    "add and query many times",
]

IDEA = "Split the numbers into a lower half and an upper half. Keep the lower half in a max-heap and the upper half in a min-heap, with sizes equal or the lower one bigger by one. The median is then the top of one heap or the average of both tops."

APPROACHES = [
    {"name": "Keep a sorted list", "idea": "Insert each number in its sorted position with bisect.insort and read the middle. Inserting shifts items.", "time": "add O(n), find O(1)", "space": "O(n)"},
    {"name": "Two heaps", "idea": "A max-heap for the lower half and a min-heap for the upper half. Each add pushes through both heaps and rebalances their sizes.", "time": "add O(log n), find O(1)", "space": "O(n)"},
]

STARTER = '''class MedianFinder:
    def __init__(self):
        pass

    def add_num(self, num: int) -> None:
        # Add one number to the stream.
        pass

    def find_median(self) -> float:
        # Return the median of all numbers added so far, as a float.
        pass
'''

SOLUTION = '''import heapq


class MedianFinder:
    def __init__(self):
        self.low = []   # max-heap (stored negated): the smaller half
        self.high = []  # min-heap: the larger half

    def add_num(self, num: int) -> None:
        # Send num through low, then move low's largest up to high.
        biggest_low = -heapq.heappushpop(self.low, -num)
        heapq.heappush(self.high, biggest_low)
        # Keep low the same size as high, or one bigger.
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def find_median(self) -> float:
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2
'''

TESTS = '''
def _brute(values):
    s = sorted(values)
    n = len(s)
    return float(s[n // 2]) if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2


def _feed(values):
    m = MedianFinder()
    out = []
    for v in values:
        m.add_num(v)
        out.append(m.find_median())
    return out


def _every_step():
    values = [(i * 7919) % 1009 - 500 for i in range(400)]
    want = [_brute(values[: i + 1]) for i in range(len(values))]
    expect(_feed(values), want, "median after each of 400 adds")


def _large():
    m = MedianFinder()
    for v in range(30000, 0, -1):
        m.add_num(v)
    expect([m.find_median()], [15000.5], "median of 1..30000 added in descending order")


CASES = [
    ("Two then three numbers", lambda: expect(_feed([1, 2, 3]), [1.0, 1.5, 2.0], "medians after adding 1, 2, 3")),
    ("One number is a float", lambda: expect(_feed([5]), [5.0], "median after adding 5")),
    ("Negative numbers", lambda: expect(_feed([-1, -2, -3, -4]), [-1.0, -1.5, -2.0, -2.5], "medians after adding -1, -2, -3, -4")),
    ("Duplicates", lambda: expect(_feed([2, 2, 2, 2]), [2.0, 2.0, 2.0, 2.0], "medians after adding 2 four times")),
    ("Out of order", lambda: expect(_feed([10, 1, 7, 3]), [10.0, 5.5, 7.0, 5.0], "medians after adding 10, 1, 7, 3")),
    ("Average of two middle values", lambda: expect(_feed([1, 2]), [1.0, 1.5], "medians after adding 1, 2")),
    ("Median after every add", _every_step),
    ("30,000 numbers", _large),
]
'''

TRAPS = [
    "Returning an int when the count is odd. The median is a float, so convert it.",
    "Pushing straight into one heap and rebalancing after. A new number may belong in the other half; send it through the first heap, as the solution does.",
    "Forgetting that heapq is a min-heap only. The lower half needs negated values to act as a max-heap.",
]

FOLLOWUPS = [
    {"q": "What if every number is between 0 and 100?", "a": "Keep a count per value and walk the counts to find the middle. add is O(1) and find is O(100)."},
    {"q": "What if 99 percent of numbers are in 0 to 100?", "a": "Use the counts for that range plus two counters for the numbers below and above it, and fall back to a slower search only for the rare outliers."},
    {"q": "How would you support removing a number?", "a": "Use lazy deletion: mark the number as removed and discard it when it reaches the top of a heap, while tracking the sizes of the live halves."},
]

FLASHCARDS = [
    {"front": "Median finder: what do the two heaps hold?", "back": "A max-heap holds the smaller half and a min-heap holds the larger half."},
    {"front": "Median finder: where is the median?", "back": "At the top of the bigger heap, or the average of both tops when the sizes are equal."},
    {"front": "Median finder: time for add and find", "back": "add is O(log n); find_median is O(1)."},
    {"front": "Cue: 'median of a stream'", "back": "Two heaps split at the middle."},
]

RELATED = ["kth-largest-element-in-an-array", "k-closest-points-to-origin", "implement-trie"]


WALK = {'call': 'm = MedianFinder()\nm.add_num(1)\nm.add_num(2)\nm.find_median()\nm.add_num(3)\nm.find_median()',
 'watch': ['num', 'smaller half = sorted(-x for x in self.low)', 'larger half = sorted(self.high)'],
 'notes': {'self.low = []': 'The smaller half, stored negated so the biggest of them sits at the front.',
           'self.high = []': 'The larger half, with its smallest at the front.',
           'biggest_low = -heapq.heappushpop(self.low, -num)': "Push num into the small half and take that half's "
                                                               'largest out.',
           'heapq.heappush(self.high, biggest_low)': 'Move it to the large half, so every small number stays at most '
                                                     'as big as every large one.',
           'if len(self.high) > len(self.low):': 'Keep the small half equal in size, or one bigger.',
           'return float(-self.low[0])': 'Odd count: the middle is the top of the small half.',
           'return (-self.low[0] + self.high[0]) / 2': 'Even count: average the two middles.'}}

VIDEO = 'itmhHWaHupI'


LEETCODE = {
    "design": "MedianFinder",
    "methods": {"__init__": [], "addNum": ["num: int"], "findMedian": []},
    "returns": {"addNum": "None", "findMedian": "float"},
    "rename": {"addNum": "add_num", "findMedian": "find_median"},
    "examples": [['["MedianFinder","addNum","addNum","findMedian","addNum","findMedian"]',
                  '[[],[1],[2],[],[3],[]]']],
}
