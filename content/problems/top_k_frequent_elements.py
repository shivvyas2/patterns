SUMMARY = "Given a list of integers and a number k, return the k values that appear most often. You may return them in any order."

CUES = [
    "the k most frequent values",
    "better than sorting everything, O(n log n)",
    "count first, then pick the top",
]

IDEA = "Count each value with a dictionary. A value can't appear more than n times, so make buckets indexed by count and read them from the highest count down until you have k values."

APPROACHES = [
    {"name": "Count, then sort by count", "idea": "Count with a dictionary, sort the distinct values by their counts, take the first k.", "time": "O(n log n)", "space": "O(n)"},
    {"name": "Count, then a heap", "idea": "Keep a min-heap of size k over the counts. Each push or pop costs log k.", "time": "O(n log k)", "space": "O(n)"},
    {"name": "Count, then bucket by frequency", "idea": "Put each value in a list at index equal to its count. Walk the buckets from high to low.", "time": "O(n)", "space": "O(n)"},
]

STARTER = '''def top_k_frequent(nums: list[int], k: int) -> list[int]:
    # Return the k most frequent values, in any order.
    pass
'''

SOLUTION = '''def top_k_frequent(nums: list[int], k: int) -> list[int]:
    counts = {}
    for n in nums:
        counts[n] = counts.get(n, 0) + 1
    buckets = [[] for _ in range(len(nums) + 1)]  # buckets[c] = values seen c times
    for value, c in counts.items():
        buckets[c].append(value)
    out = []
    for c in range(len(buckets) - 1, 0, -1):
        for value in buckets[c]:
            out.append(value)
            if len(out) == k:
                return out
    return out
'''

TESTS = '''
def _top(nums, k):
    return sorted(top_k_frequent(nums, k))


def _big():
    nums = []
    for v in range(1, 501):
        nums.extend([v] * v)
    return _top(nums, 3)


CASES = [
    ("Clear winners", lambda: expect(_top([5, 5, 5, 2, 2, 9], 2), [2, 5], "top_k_frequent([5, 5, 5, 2, 2, 9], 2)")),
    ("k is one", lambda: expect(_top([8, 8, 1, 1, 1, 4], 1), [1], "top_k_frequent([8, 8, 1, 1, 1, 4], 1)")),
    ("One element", lambda: expect(_top([7], 1), [7], "top_k_frequent([7], 1)")),
    ("k equals number of distinct values", lambda: expect(_top([1, 2, 3, 3], 3), [1, 2, 3], "top_k_frequent([1, 2, 3, 3], 3)")),
    ("Negatives", lambda: expect(_top([-4, -4, -4, 0, 0, 6], 2), [-4, 0], "top_k_frequent([-4, -4, -4, 0, 0, 6], 2)")),
    ("Large input", lambda: expect(_big(), [498, 499, 500], "values 1..500, value v appears v times, k=3")),
]
'''

TRAPS = [
    "Returning the counts instead of the values.",
    "Sorting the whole list of distinct values by count and not noticing that is O(n log n), which is what the question wants you to beat.",
    "Making buckets of size n instead of n + 1. A value can appear n times.",
]

FOLLOWUPS = [
    {"q": "Why might a heap be better than buckets?", "a": "When k is small and the data is a stream, a size-k heap uses O(k) extra space for the top list and works without knowing n up front."},
    {"q": "What if two values tie for the last spot?", "a": "Ask. The usual promise is that the answer is unique. Otherwise any tie-break rule is fine if you state it."},
    {"q": "How would you do this on a stream you can't store?", "a": "Use an approximate counter such as Count-Min Sketch or the Misra-Gries algorithm, and say it trades accuracy for memory."},
]

FLASHCARDS = [
    {"front": "Top K Frequent: three ways and their time?", "back": "Sort by count O(n log n), heap of size k O(n log k), bucket by count O(n)."},
    {"front": "Top K Frequent: why bucket sort works?", "back": "A count is at most n, so counts are small integers you can index by."},
    {"front": "Cue: 'k most frequent' or 'top k'", "back": "Count with a dictionary, then a heap or buckets."},
]

RELATED = ["group-anagrams", "contains-duplicate", "sliding-window-maximum"]

WALK = {'call': 'top_k_frequent([1, 1, 1, 2, 2, 3], 2)',
 'watch': ['counts', 'buckets', 'c', 'out'],
 'notes': {'counts = {}': 'How many times each number appears.',
           'counts[n] = counts.get(n, 0) + 1': "Bump this number's count.",
           'buckets = [[] for _ in range(len(nums) + 1)]': 'One bucket per possible count, so no sorting is '
                                                           'needed.',
           'buckets[c].append(value)': 'File each number under how often it appeared.',
           'for c in range(len(buckets) - 1, 0, -1)': 'Walk from the highest count down, so the most '
                                                      'frequent come first.',
           'if len(out) == k': 'We have k numbers, so we can stop.'}}

VIDEO = 'YPTqKIgVk-k'

LEETCODE = {
    "method": "topKFrequent",
    "params": [
        "nums: List[int]",
        "k: int"
    ],
    "returns": "List[int]",
    "ours": "top_k_frequent",
    "order": "any",
    "examples": [
        [
            "[1,1,1,2,2,3]",
            "2"
        ],
        [
            "[1]",
            "1"
        ],
        [
            "[1,2,1,2,1,2,3,1,3,2]",
            "2"
        ]
    ]
}
