SUMMARY = "Return the k-th largest value in a list of numbers, counting duplicates, so the 1st largest is the maximum. You don't need to sort the whole list."

CUES = [
    "k-th largest",
    "you don't need a full sort",
    "only the top k matter",
]

IDEA = "Keep a min-heap that holds the k largest numbers seen so far. When it grows past k, pop the smallest. After one pass, the smallest in the heap is the k-th largest overall."

APPROACHES = [
    {"name": "Sort and index", "idea": "Sort in descending order and take the item at position k - 1.", "time": "O(n log n)", "space": "O(1) to O(n)"},
    {"name": "Min-heap of size k", "idea": "Push each number; if the heap has more than k items, remove the smallest. The top of the heap is the answer.", "time": "O(n log k)", "space": "O(k)"},
    {"name": "Quickselect", "idea": "Partition around a pivot and only continue into the side that holds the k-th largest. Average linear, worst case quadratic.", "time": "O(n) average, O(n^2) worst", "space": "O(1)"},
]

STARTER = '''def find_kth_largest(nums: list[int], k: int) -> int:
    # k starts at 1: k = 1 means the largest number. Duplicates count separately.
    pass
'''

SOLUTION = '''import heapq


def find_kth_largest(nums: list[int], k: int) -> int:
    heap = []  # min-heap holding the k largest numbers so far
    for n in nums:
        heapq.heappush(heap, n)
        if len(heap) > k:
            heapq.heappop(heap)  # drop the smallest of the k + 1
    return heap[0]
'''

TESTS = '''
def _large():
    nums = [(i * 7919) % 100003 for i in range(100000)]
    expect(find_kth_largest(nums, 500), sorted(nums)[-500], "find_kth_largest(100,000 numbers, 500)")


CASES = [
    ("Usual case", lambda: expect(find_kth_largest([3, 2, 1, 5, 6, 4], 2), 5, "find_kth_largest([3, 2, 1, 5, 6, 4], 2)")),
    ("Duplicates count", lambda: expect(find_kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 4, "find_kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)")),
    ("One number", lambda: expect(find_kth_largest([7], 1), 7, "find_kth_largest([7], 1)")),
    ("k is the length: the minimum", lambda: expect(find_kth_largest([5, 1, 9, 3], 4), 1, "find_kth_largest([5, 1, 9, 3], 4)")),
    ("k is 1: the maximum", lambda: expect(find_kth_largest([5, 1, 9, 3], 1), 9, "find_kth_largest([5, 1, 9, 3], 1)")),
    ("All equal", lambda: expect(find_kth_largest([2, 2, 2, 2], 3), 2, "find_kth_largest([2, 2, 2, 2], 3)")),
    ("Negative numbers", lambda: expect(find_kth_largest([-1, -5, 0, -3], 2), -1, "find_kth_largest([-1, -5, 0, -3], 2)")),
    ("Large input", _large),
]
'''

TRAPS = [
    "Using a max-heap of everything and popping k times. That works, but the size-k min-heap is smaller and faster for small k.",
    "Treating duplicates as one value. The list [5, 5, 4] has 5 as both its 1st and 2nd largest.",
    "Off-by-one on k. It starts at 1, so the answer sits at index k - 1 of the descending order.",
]

FOLLOWUPS = [
    {"q": "When is quickselect better than a heap?", "a": "When you have all the data in memory and want average O(n) with O(1) extra space. The heap wins on streams, since it never needs the whole list at once."},
    {"q": "What if the numbers arrive one at a time?", "a": "Keep the size-k min-heap. Each new number costs O(log k), and the top is always the current k-th largest."},
    {"q": "Why a min-heap for the largest values?", "a": "The smallest of the top k is the one that gets kicked out when a bigger number arrives, and a min-heap gives it in O(1)."},
]

FLASHCARDS = [
    {"front": "Kth largest: which heap and what size?", "back": "A min-heap of size k, so its top is the k-th largest."},
    {"front": "Kth largest: time and space of the heap approach", "back": "O(n log k) time, O(k) space."},
    {"front": "Kth largest: what is the no-heap average-linear method?", "back": "Quickselect: partition and recurse into one side only."},
]

RELATED = ["k-closest-points-to-origin", "find-median-from-data-stream", "kth-smallest-element-in-a-bst"]


WALK = {'call': 'find_kth_largest([3, 2, 1, 5, 6, 4], 2)',
 'watch': ['nums', 'n', 'heap'],
 'notes': {'heap = []': 'A min-heap whose size is capped at k.',
           'heapq.heappush(heap, n)': 'Add the number; the smallest is always at the front.',
           'if len(heap) > k:': 'Too many: one number must go.',
           'heapq.heappop(heap)': 'Remove the smallest, so only the k largest stay.',
           'return heap[0]': 'The smallest of the k largest is the kth largest.'}}

VIDEO = 'XEmy13g1Qxc'


LEETCODE = {
    "method": "findKthLargest",
    "params": ["nums: List[int]", "k: int"],
    "returns": "int",
    "ours": "find_kth_largest",
    "examples": [["[3,2,1,5,6,4]", "2"], ["[3,2,3,1,2,4,5,5,6]", "4"]],
}
