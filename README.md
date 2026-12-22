# Sheetcode

Learn LeetCode by pattern. 100 common interview problems, including all of the Blind 75, grouped by the pattern that solves them. Each problem has:

- the cue to listen for in the problem, and the idea in a few sentences
- the first approach and the better one, with their cost
- a Python solution you can run in your browser against real checks (Pyodide, nothing to install)
- the traps people fall into and the follow-up questions interviewers ask next
- flashcards with spaced repetition, saved in your browser

There is also a Pattern lab with twelve step-by-step lessons, a "spot the pattern" quiz, and twelve two-part interview drills.

Problem statements belong to LeetCode, and every problem links there. The summaries, explanations, solutions and checks in this repo are original.

## Run it

It is a static site. Serve the folder and open it:

```sh
python3 -m http.server 8000
```

## Add or change a problem

Each problem is one file in `content/problems/`, listed in `content/manifest.py`. Then:

```sh
python3 tools/build_problems.py two-sum   # check one
python3 tools/build_problems.py           # check all 100 and rebuild problems-data.js
```

Use Python 3.11: the walkthroughs are recorded by tracing each solution, and newer versions report a few lines differently, which CI would flag as an out-of-date build.

The build runs every solution against its checks with the same harness the browser uses, and refuses to write the data file if anything fails. CI runs the same build on every push.

## License

MIT
