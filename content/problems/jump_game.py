SUMMARY = "Each number in a list is the farthest you can jump forward from that position. Decide whether you can get from the first position to the last."

CUES = [
    "can you reach the end",
    "each value is a maximum jump length",
    "yes or no, not the number of jumps",
]

IDEA = "Keep reach, the farthest index you can get to so far. Walk left to right: if you stand on an index beyond reach, you're stuck; otherwise update reach to max(reach, i + nums[i]). If reach gets to the last index, the answer is yes."

APPROACHES = [
    {"name": "Plain recursion", "idea": "From each index try every jump length from 1 to nums[i] and see if any path reaches the end.", "time": "O(2^n)", "space": "O(n)"},
    {"name": "Table of reachable positions", "idea": "reachable[i] is true if some earlier reachable j has j + nums[j] >= i.", "time": "O(n^2)", "space": "O(n)"},
    {"name": "Greedy farthest reach", "idea": "One pass keeping the farthest reachable index.", "time": "O(n)", "space": "O(1)"},
]

STARTER = '''def can_jump(nums: list[int]) -> bool:
    # Return True if you can reach the last index starting from index 0.
    pass
'''

SOLUTION = '''def can_jump(nums: list[int]) -> bool:
    reach = 0  # farthest index we can get to so far
    for i, step in enumerate(nums):
        if i > reach:
            return False  # an earlier gap we couldn't cross
        reach = max(reach, i + step)
    return True
'''

TESTS = '''
CASES = [
    ("Can reach", lambda: expect(can_jump([2, 3, 1, 1, 4]), True, "can_jump([2, 3, 1, 1, 4])")),
    ("Stuck on a zero", lambda: expect(can_jump([3, 2, 1, 0, 4]), False, "can_jump([3, 2, 1, 0, 4])")),
    ("One element", lambda: expect(can_jump([0]), True, "can_jump([0])")),
    ("Zero at the start", lambda: expect(can_jump([0, 1]), False, "can_jump([0, 1])")),
    ("Zeros block a short jump", lambda: expect(can_jump([2, 0, 0, 1]), False, "can_jump([2, 0, 0, 1])")),
    ("Big jump over zeros", lambda: expect(can_jump([4, 0, 0, 0, 0]), True, "can_jump([4, 0, 0, 0, 0])")),
    ("Long walk", lambda: expect(can_jump([1] * 100_000), True, "can_jump([1] * 100000)")),
    ("Long walk with a wall", lambda: expect(can_jump([1] * 50_000 + [0] + [5] * 50_000), False, "can_jump(wall in the middle)")),
]
'''

TRAPS = [
    "Treating each value as an exact jump length. It is the maximum, so you can jump any shorter distance.",
    "Only checking for zeros. A zero is fine if an earlier jump can go past it.",
    "Using plain recursion, which is exponential on long inputs.",
]

FOLLOWUPS = [
    {"q": "How would you find the fewest jumps to reach the end?", "a": "Greedy with BFS-like levels: track the end of the current jump range and the farthest reachable; each time you pass the range end, count one jump. O(n)."},
    {"q": "Why is the greedy approach correct?", "a": "If index i is reachable, every index before it is too (you can take shorter jumps), so the reachable set is always a prefix and the farthest reach is all you need."},
    {"q": "What if you could also jump backwards?", "a": "Then it becomes a graph search over indices (BFS), since reachable positions are no longer a prefix."},
]

FLASHCARDS = [
    {"front": "Jump game: what do you track?", "back": "reach, the farthest index you can get to so far."},
    {"front": "Jump game: when do you return False?", "back": "When the current index i is greater than reach."},
    {"front": "Jump game: the update", "back": "reach = max(reach, i + nums[i])."},
    {"front": "Jump game: why greedy works", "back": "Reachable indices always form a prefix, since shorter jumps are allowed."},
]

RELATED = ["maximum-subarray", "climbing-stairs", "house-robber"]

WALK = {
    "call": "can_jump([3, 2, 1, 0, 4])",
    "watch": [
        "nums",
        "i",
        "step",
        "reach"
    ],
    "pointers": {
        "i": "nums",
        "reach": "nums"
    },
    "notes": {
        "reach = 0": "The farthest index we know we can get to.",
        "for i, step in enumerate(nums)": "Visit each index in order.",
        "if i > reach": "We can't even land on this index, so everything past it is out of range.",
        "return False": "Stuck behind a gap.",
        "reach = max(reach, i + step)": "Jumping from i can carry us as far as i + step.",
        "return True": "We never got stuck, so the end is reachable."
    }
}

VIDEO = "Yan0cv2cLy8"

LEETCODE = {
    "method": "canJump",
    "params": ["nums: List[int]"],
    "returns": "bool",
    "ours": "can_jump",
    "examples": [['[2,3,1,1,4]'], ['[3,2,1,0,4]']],
}
