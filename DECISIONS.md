# Decisions

## 2026-12-21: One Python file per problem, checked by the build

**What changed:** The site went from a personal study page to a public one with 100 problems. Each problem is one Python file in `content/problems/` (summary, cues, approaches, starter, solution, tests, traps, follow-ups, flashcards, related). `tools/build_problems.py` runs every solution against its tests and only then writes `problems-data.js`. CI runs the same build and fails if the data file is out of date.

**Why:** With 100 problems the biggest risk is a wrong solution or a wrong test. Making the build execute every solution means a broken one can't be published. Plain Python files are easy to review in a pull request.

**Alternatives:** JSON or Markdown per problem (no way to run the code), or a database with an admin page (a server for what is static content).

**Tradeoffs:** Adding a problem means writing tests, which is slower. The data file is large (about 460 KB), loaded once.

## 2026-12-21: Run Python in the browser with Pyodide in a Web Worker

**What changed:** The Run button sends the code to Pyodide inside a worker, using the same harness (`tools/harness.py`) the build uses. A run over 10 seconds kills the worker. The harness ships inside `problems-data.js`, since the static host does not serve `.py` files.

**Why:** No server, no accounts, nothing to pay for, and the browser checks are the same checks the build ran. The worker keeps the page responsive and lets an endless loop be stopped.

**Alternatives:** A judge server (cost, abuse, sandboxing), or JavaScript problems (most interview prep is in Python).

**Tradeoffs:** First run downloads Pyodide (several MB, a few seconds). Python is slower in the browser, so large tests are kept modest.

## 2026-12-21: Leitner boxes for flashcards, stored in the browser

**What changed:** Each card sits in a box from 0 to 6, with waits from 10 minutes to 80 days. Missed sends it to box 0, Got it moves up one box, Easy moves up two. Progress is in localStorage.

**Why:** Simple to explain and to debug, and good enough for a few hundred cards. Storing in the browser means no accounts.

**Alternatives:** SM-2 or FSRS (per-card ease factors; better scheduling, harder to explain), or server sync (needs sign-in).

**Tradeoffs:** Progress doesn't follow you between devices, and clearing site data loses it.

## 2026-12-21: Progress page with an activity log, streaks and export

**What changed:** Every passed problem and every flashcard review is logged with its local calendar day. A Progress page shows totals, a 26-week activity grid, solved counts by pattern and difficulty, and the current and longest streak. A streak badge sits in every page header. Export downloads all saved progress as one JSON file; Import merges it into another browser.

**Why:** People asked to keep and see their progress. Keeping it in the browser ships today with no sign-in and no personal data on a server.

**Alternatives:** Accounts with Supabase now (syncs across devices, but needs auth, a privacy policy and a database).

**Tradeoffs:** Progress doesn't sync on its own; Export/Import is the manual bridge. The log has a date on every entry, so adding accounts later only needs an upload of the same data.

**Streak rule:** Count consecutive active days back from today, or from yesterday if today has nothing yet, so a streak doesn't read 0 every morning before you practise. Days are local dates, not UTC, so a late-evening session counts for that evening.

## 2026-12-22: Walkthroughs recorded by tracing the real solution

**What changed:** Every problem page gets a video and a walkthrough: the solution's code with the running line highlighted, a note for key lines, and a 3D picture of the watched variables (lists as tiles with pointer flags, grids as boards, trees, linked lists, maps and sets). Each problem file has a small WALK spec (an example call, the variables to watch, which ints index which lists, notes). `tools/walk.py` runs the solution under `sys.settrace` and records every line with those variables; the build writes one `walks/<slug>.json` per problem, loaded only when the page opens.

**Why:** Hand-made animations for 100 problems would be slow to write and could disagree with the code. A trace is the code running, so the picture is right by construction, and the build rejects a walkthrough that is too long, names a variable that never appears, or has a note that doesn't match exactly one line.

**Alternatives:** Hand-written step lists per problem (full control of the story, but 100 chances to be wrong); a custom picture per pattern (prettier, much more code); tracing in the browser with Pyodide (no build step, but slow to start and needs Python before anything shows).

**Tradeoffs:** One generic renderer guesses the picture from the value's shape, so some problems look plainer than a custom one would. Objects need a readable form, so the tracer prints plain objects by their simple fields (never memory addresses, which would change every build and break the CI check that the output is current).
