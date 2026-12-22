SUMMARY = "You have a number of courses, and some must be taken before others. Say whether it is possible to finish all of them."

CUES = [
    "A must come before B",
    "can everything be completed",
    "dependencies between tasks",
]

IDEA = "Treat each prerequisite as a directed edge. All courses can be finished exactly when the graph has no cycle. Kahn's algorithm finds out: repeatedly take courses with no remaining prerequisites, and if you take all of them, there was no cycle."

APPROACHES = [
    {"name": "DFS with three states", "idea": "Mark each course as unvisited, in progress or done. Reaching an in-progress course while exploring means a cycle.", "time": "O(V + E)", "space": "O(V + E)"},
    {"name": "Kahn's algorithm (BFS)", "idea": "Count incoming edges per course. Queue those with zero, remove them and lower their neighbours' counts. If every course gets removed, it works.", "time": "O(V + E)", "space": "O(V + E)"},
]

STARTER = '''def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    # Each pair [a, b] means course b must be taken before course a.
    pass
'''

SOLUTION = '''from collections import deque


def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    after = [[] for _ in range(num_courses)]  # after[b] = courses unlocked by b
    waiting = [0] * num_courses  # unmet prerequisites per course
    for a, b in prerequisites:
        after[b].append(a)
        waiting[a] += 1
    queue = deque(i for i in range(num_courses) if waiting[i] == 0)
    done = 0
    while queue:
        course = queue.popleft()
        done += 1
        for nxt in after[course]:
            waiting[nxt] -= 1
            if waiting[nxt] == 0:
                queue.append(nxt)
    return done == num_courses
'''

TESTS = '''
CASES = [
    ("One prerequisite", lambda: expect(can_finish(2, [[1, 0]]), True, "can_finish(2, [[1, 0]])")),
    ("Two courses need each other", lambda: expect(can_finish(2, [[1, 0], [0, 1]]), False, "cycle of two")),
    ("No prerequisites", lambda: expect(can_finish(3, []), True, "can_finish(3, [])")),
    ("No courses", lambda: expect(can_finish(0, []), True, "can_finish(0, [])")),
    ("A longer cycle", lambda: expect(can_finish(4, [[1, 0], [2, 1], [3, 2], [1, 3]]), False, "cycle of three inside four courses")),
    ("A course needing itself", lambda: expect(can_finish(1, [[0, 0]]), False, "self loop")),
    ("Diamond shape, no cycle", lambda: expect(can_finish(4, [[1, 0], [2, 0], [3, 1], [3, 2]]), True, "diamond")),
    ("Disconnected pieces, one has a cycle", lambda: expect(can_finish(5, [[1, 0], [3, 4], [4, 3]]), False, "cycle among 3 and 4")),
    ("Long chain of 50,000 courses", lambda: expect(can_finish(50_000, [[i + 1, i] for i in range(49_999)]), True, "chain")),
]
'''

TRAPS = [
    "Reading the pair backwards. In [a, b], b comes first. Getting the direction wrong still detects cycles, but matters as soon as you need an order.",
    "Only exploring from course 0. The graph can be disconnected, so every course needs to be considered.",
    "In DFS, using one visited set. A node reached twice by different paths isn't a cycle; you need the 'in progress' state to tell them apart.",
]

FOLLOWUPS = [
    {"q": "How do you return an actual order to take the courses?", "a": "Record courses in the order Kahn's algorithm removes them. If the count is short, return an empty list (Course Schedule II)."},
    {"q": "Why is a cycle the only way this fails?", "a": "A graph with no cycle always has a node with no incoming edge, so you can always remove one and continue."},
    {"q": "Why avoid recursive DFS on large inputs?", "a": "A chain of tens of thousands of courses blows Python's recursion limit. Kahn's algorithm uses a queue instead."},
]

FLASHCARDS = [
    {"front": "Course Schedule: what is the question in graph terms?", "back": "Does the directed prerequisite graph have a cycle?"},
    {"front": "Course Schedule: how does Kahn's algorithm detect a cycle?", "back": "If fewer courses get removed than exist, the rest are stuck in a cycle."},
    {"front": "Course Schedule: what does the queue start with?", "back": "Every course with zero prerequisites."},
    {"front": "Cue: 'A before B, is it possible'", "back": "Topological sort or cycle detection on a directed graph."},
]

RELATED = ["alien-dictionary", "graph-valid-tree", "number-of-connected-components"]

VIDEO = "EgI5nU9etnU"

WALK = {
    "call": "can_finish(4, [[1, 0], [2, 1], [3, 1], [3, 2]])",
    "watch": ["after", "waiting", "queue", "course", "done"],
    "notes": {
        "after[b].append(a)": "b must come first, so taking b unlocks a.",
        "waiting[a] += 1": "Count each course's unmet prerequisites.",
        "queue = deque(": "Courses with no prerequisites can be taken right away.",
        "course = queue.popleft()": "Take a course that is ready.",
        "done += 1": "Count it as completed.",
        "waiting[nxt] -= 1": "One prerequisite of nxt is now satisfied.",
        "if waiting[nxt] == 0": "All its prerequisites are done, so it is ready too.",
        "return done == num_courses": "If a cycle blocks some courses, they never reach zero and done falls short."
    },
}


LEETCODE = {
    "method": "canFinish", "params": ["numCourses: int", "prerequisites: List[List[int]]"], "returns": "bool", "ours": "can_finish",
    "examples": [["2", "[[1,0]]"], ["2", "[[1,0],[0,1]]"]],
}
