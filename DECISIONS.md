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

## 2026-12-21: LeetCode's own setup, Run and Submit

**What changed.** The editor now opens with exactly what LeetCode shows (`class Solution:` with `def twoSum(self, nums: List[int], target: int) -> List[int]:`, or the design class such as `LRUCache` with `get` and `put`). Run tries your code on test cases written in LeetCode's input format (one argument per line, which you can edit or add to) and shows Input, Output, Expected and anything you printed. Submit runs every hidden check and says Accepted or Wrong answer. "Open on LeetCode" sits next to the editor.

**How.** Each problem file has a small `LEETCODE` spec: the method name, parameters, return type, the examples, and flags such as "answer in any order" or "changes the input in place". `tools/leetcode.py` turns it into the starter code and two adapters. One wraps our reference solution in a `class Solution`, so it can produce Expected for any input. The other runs after your code, so the existing checks, which call `two_sum`, reach `Solution().twoSum`. A few problems need more than that: a driver for inputs LeetCode builds specially (a cycle position, an adjacency list, a Codec round trip), an `accept` check for problems with more than one right answer (longest palindrome, alien dictionary), and `wrap` when LeetCode passes nodes but ours takes values (lowest common ancestor).

**Why an adapter.** Rewriting all 100 solutions, checks and walkthroughs in LeetCode style would have meant 100 files of churn, and it could break walkthroughs that already pass. With the adapter, the checks and walkthroughs stay as they are. The build tests every spec by running the wrapped reference through Run (every example) and Submit (every check), so a wrong spec fails the build.

**Alternatives.** Rewrite everything in LeetCode style (more honest code, far more work and risk). Or keep plain functions and only link to LeetCode (simpler, but the code you practise isn't the code you type in the interview).

**Tradeoffs.** Expected comes from our reference solution, not from LeetCode, so it is only as right as that solution; the build checks it against the hand-written cases. Premium problems use the commonly given signatures, since their pages can't be checked. Code saved before this change is still loaded, and it still passes Submit, because the adapter only fills in names your code hasn't defined.

## 2026-12-21: Walk through your own code

**What changed.** A "Walk through my code" button traces your code on the selected test case and plays it in the same 3D walkthrough as the reference: your lines, your variable names, pointer arrows, grids, linked lists and trees. If your code crashes, the last step shows the error on the line where it happened. If it runs too long, it stops at 400 steps and says so.

**How.** The tracer that builds the reference walkthroughs (`tools/walk.py`, `sys.settrace`) now also ships to the browser and runs in the Pyodide worker. The reference walkthroughs use hand-picked watch lists and notes. For your code, `record_live` watches every variable your code creates, in the order it first appears (plus `self.` fields for design classes), up to 12. Index-like names (`i`, `left`, `mid`, `slow`…) become pointer arrows into your first list or string argument, and a row and column pair points into a grid. The line notes come from the plain-English explainer that already reads code without running it.

**Alternatives.** Making you declare what to watch (precise, but nobody would). Or showing only the reference walkthrough (it never shows why your version goes wrong).

**Tradeoffs.** Guessing pointers by name can miss (a pointer called `p`) or add noise. Watching everything can crowd the stage on big functions, which is why there's a cap of 12. Tracing in the browser is slower than running normally, which is one more reason for the 400-step cap.

## 2026-12-21: A real code editor (Python colours and indentation)

**What changed.** Every code box (Solve it, the Drills editor, Code along, Pattern lab's recall box) is now a CodeMirror 6 editor. It has Python colours that follow light and dark, line numbers, and indentation that works the way you'd expect: Enter keeps the indent and adds one level after a `:`, Tab and Shift-Tab indent or dedent the selected lines, Backspace removes a whole indent level, and brackets close themselves. It also has undo, search and a highlighted current line.

**How.** `tools/editor/entry.js` is bundled once with esbuild into `vendor/editor.js`, so the site still has no build step and doesn't depend on a CDN (`npm run build` in that folder rebuilds it). `CodeEditor.upgrade(textarea)` puts the editor where the textarea was and keeps the textarea as the page's handle. Its `value`, `selectionStart`, `setSelectionRange()` and `focus()` reach the editor, and the editor fires the textarea's `input`, `select`, `keyup`, `click` and `focus` events. So no page code that reads or watches the box had to change. Keys with Cmd, Ctrl or Alt go to the page's own handlers first, at the highest precedence, so Cmd+Enter still submits instead of inserting a line.

**Alternatives.** A coloured copy of the code drawn under a transparent textarea: no dependency, but the cursor, scrolling and wrapping drift out of line, and indentation would still have to be written by hand. Or loading CodeMirror from a CDN at runtime: no file in the repo, but the editor would break whenever the CDN did.

**Tradeoffs.** 138 KB gzipped (small next to Python itself, which the page already loads). The textarea stand-in only covers the properties the pages use; a page that used something else would need it added to `upgrade`.

## 2026-12-22: Accounts and sync across devices (Neon)

**What changed.** You can create an account on the Progress page. Signed in, your solved problems, activity log (streaks), flashcard boxes and code sync across devices. Without an account everything works as before, in the browser.

**How.** Neon was added through the Vercel Marketplace: a free Postgres database plus Neon Auth (built on Better Auth) for email and password sign-in. The database has one table, `progress(user_id, data jsonb, version)`, with one row per user holding the same JSON as an export file (`tools/db/schema.sql`). One Vercel Function, `api/progress.js`, answers GET (your copy) and PUT (save it). It reads who you are only from your Neon Auth JWT, checked against Neon Auth's public keys, so you can only reach your own row. `sync.js` pulls, merges with the same rule as Import (nothing in the browser is ever lost), and saves. It runs on page load, when the tab comes back into view, and 4 seconds after progress changes. The sign-in client (`vendor/auth.js`, 130 KB gzipped) loads only for people who sign in.

**Two devices at once.** Saves use optimistic concurrency. A save names the version it read, and `UPDATE … WHERE version = $base` only succeeds if nobody saved in between. Otherwise the server answers 409, and the browser pulls, merges and tries again. A version number rather than `updated_at`, because Postgres keeps microseconds and JavaScript dates only milliseconds, so the timestamps would never match.

**Why Neon over Supabase.** Supabase would have let the browser query the database directly, using row-level security, but free Supabase projects pause after a week of no activity and both free slots on the main accounts are taken. Neon sleeps when idle and wakes on the next request. The cost is one small API function, which also keeps the security rule as one readable `WHERE user_id = $1` instead of SQL policies.

**Tradeoffs.** Sessions use bearer tokens kept in localStorage instead of Neon's cookies, because those cookies are third-party on this domain and Safari blocks them. A script injected into the page could read the token, which matters less on a site that renders no user-written HTML. Sync only merges, so something deleted on one device (code cleared with Start over) can come back from another. The site is no longer purely static: it now has a root `package.json` and an `api/` folder.

## 2026-12-22: A home, log in and a study plan, in the SATistics look

**What changed.** Sheetcode now looks and behaves like a sibling of SATistics. There's a landing page with a sign-up call to action, split-screen Log in and Sign up pages (sign-up is three steps: account, name and colour, goal), and a sidebar on every app page with your countdown and today's plan. A new Home page shows today's problems, this week and the whole plan. The goal (interview date, list, minutes a day) is saved with your progress and synced.

**How the plan works.** `plan.js` never stores a plan. It recomputes the plan from today, your goal and what you've solved every time a page draws it, so it adapts on its own: solve ahead and later days move up, miss a day and the rest is spread over the days left. Problems go in the site's pattern order, easiest first inside each pattern. Each problem costs an estimated 20, 35 or 50 minutes by difficulty, and a day fills up to your minutes. Every seventh day is a review day and the day before the interview is light. If the list doesn't fit at your pace, the plan says how many minutes a day would fit it and spreads every problem evenly: problem k goes on the learning day where its running total of minutes falls. Nothing is dropped.

**Why.** A countdown on its own doesn't say what to do today, and a stored schedule goes stale the first day you miss. Deriving the plan from state keeps it right with no sync or migration work. Only the goal is synced, and the newest copy wins.

**Alternatives.** Port Sheetcode to Next.js and Tailwind to share SATistics' components. That would mean one codebase style, but it would rewrite seven working static pages for a look CSS can match. Store the plan in the database and let people edit days: more control, but it needs a re-plan step and conflict rules.

**Tradeoffs.** The time estimates are rough, the same for every problem of a difficulty. The sidebar is stamped into each page by the build from `tools/shell.html` (no framework), so changing it means rebuilding.

## 2026-12-22: Sign-out clears the browser; forgot password

**What changed.** Signing out now saves one last time, then removes your progress, code, goal and test cases from the browser. If that last save fails, sign-out stops and offers "Log out anyway", which clears without saving. There's a "Forgot password?" link on Log in that goes to reset.html: Neon Auth emails a link back to that page with a token, and the page sets the new password with it.

**Why.** Sync merges the browser's progress into the account on sign-in, so that practising before signing up isn't lost. On a shared computer, the same merge would hand the last person's progress to the next person who signs in. Clearing on sign-out closes that. Saving first means clearing only throws away what the account already has.

**Alternatives.** Keep a separate local store per account. That's more complex, and the logged-out practice would still need an owner. Skip the merge entirely on sign-in. Simpler, but anyone who practised before signing up would lose that work.

**Tradeoffs.** Signing out on your own computer also clears it, so the next sign-in pulls everything back from the server. The reset page shows the same message whether or not the email has an account, so it can't be used to find out who's signed up.

## 2026-12-22: Poster-grid front door, About page, sign up to practise

**What changed.** The landing page is now one screen in a poster grid: blue rules, coral labels, a huge condensed headline, and a looping line-art trace of Two Sum in place of an illustration. There's an About page in the same grid with a cobalt duotone portrait, and try.html offers two free problems (Two Sum, Number of Islands). Every other page needs an account: gate.js sits in the `<head>` and sends signed-out visitors to sign-up, keeping where they were headed in `?next=`. Sign-up no longer offers "continue without an account".

**Why.** A landing page full of text explains the site but doesn't get people in. Two real problems show the value, and an account means progress and plans follow you between devices.

**How the portrait was made.** macOS Vision's subject mask (VNGenerateForegroundInstanceMaskRequest) cut out the photo. It was converted to grayscale, contrast boosted, and mapped onto dark-cobalt → cobalt → paper. 45 KB as WebP.

**Alternatives.** Gate on the server. It's a static site, so all problem data ships to the browser anyway, and real protection would mean serving content through an API. That's not worth it for a free learning site. The gate is a nudge, and the server still checks the token on everything it stores.

**Tradeoffs.** Anyone who practised logged out before now has to sign up to see that progress. Signing up merges it in, so nothing is lost. `?next=` only accepts a bare page name, so a crafted link can't send people to another site after sign-in (an open redirect).

## 2026-12-22: The course

**What changed.** There's a course: Part 00 "Python for interviews", then one part per pattern (18). Each part has a video, the idea in two sentences, a five-question quiz (four right passes), an assignment you code and check in the browser, and then that pattern's LeetCode problems. The plan now puts each part in front of its pattern's first problem, at about 25 minutes. Course progress syncs like everything else.

**How it's checked.** The content lives in `content/course.py`. The build runs every assignment's reference solution against its checks, and also runs the starter: if the starter already passes, the build fails, because the assignment would teach nothing. Pattern quizzes are generated from the problems' flashcards and cues. The wrong options are real answers from other problems in the same pattern, so they're plausible. They're seeded by the unit's id, so every build produces the same quiz. Each video was confirmed through YouTube's oEmbed endpoint (title and channel) before going in.

**Merge rule for course progress.** Nothing earned is lost: watched or passed on either device counts on both, the best quiz score wins, and the newer copy of the code wins.

**Alternatives.** Hand-write every quiz question: better questions, but 90 more things to keep correct. Lock the problems until a part is done: more course-like, but it gets in the way of people who already know a pattern.

**Tradeoffs.** In generated questions the right answer is often the longest option, which a sharp student can game. Videos are NeetCode problem walkthroughs, not pattern lectures.

## 2026-12-22: JavaScript on problems

**What changed.** The problem page has a Python3 / JavaScript picker. In JavaScript you get LeetCode's own starter (`var twoSum = function(nums, target)`, with the ListNode/TreeNode comment where needed). Run and Submit judge your code in the browser, and each language keeps its own saved code. 88 of the 100 problems support it.

**How the checks get into JavaScript.** The Python checks call our function directly, so they can't run JS code. Instead, the build runs our reference solution behind the same adapter Submit uses, with a recorder on `Solution.method`. Every call the examples and checks make leaves behind its arguments and the right answer, as LeetCode JSON (lists for linked lists and trees), in `cases/<slug>.json`. The JS runner only needs that file: it builds ListNode/TreeNode from the lists, calls your function, turns the answer back into lists, and compares it with the same rules as the Python judge ("any order", floats within 1e-5).

**Safety and time limits.** Your code runs in a fresh Web Worker for each Run or Submit. A loop that never ends is stopped by ending the worker after 4–6 seconds ("Time limit exceeded"), and the page never freezes.

**Alternatives.** Hand-write JS tests per problem: 100 more test files to keep in sync with the Python ones. Run JS inside Python (a JS engine in Pyodide): heavy and slow. Translate the checks to JS automatically: fragile.

**Tradeoffs.** Checks that inspect something other than the answer (for example, "the list was changed in place") only check the answer in JS. The 12 Python-only problems are the design classes (LRU cache, Trie…), the ones with special drivers (cycle detection, clone graph) and the ones with several right answers. Show the solution in JS shows the Python reference.

## 2026-12-22: Java on problems

**What changed.** Java is the third language in the picker, on the same 88 problems as JavaScript. It uses LeetCode's Java starter (`class Solution { public int[] twoSum(int[] nums, int target) }`), with `java.util` imported for you as on LeetCode.

**How it runs.** The real javac and JVM run in the browser through CheerpJ, inside a hidden frame (`java-host.html`). A small judge (`tools/java/Judge.java`, shipped precompiled as `vendor/java/judge.jar`) compiles your class, then calls your method once per recorded case (`cases/<slug>.json`). It reads your method's declared types by reflection, so `int[]` and `List<Integer>` both work. The answers come back as JSON and are compared with the same `same()` as JavaScript. The first run downloads Java (about 8 seconds); later runs take about a second.

**The hard part: endless loops.** Java under CheerpJ runs on the page's own thread, so a `while (true)` froze the whole tab, and no JavaScript timer could fire to stop it. The fix happens at compile time: the judge parses your code with javac's own tree API and adds `Judge.tick();` at the top of every loop body and method, on the same line so error line numbers still match. `tick()` throws once the time is up. It throws an `Error`, not an `Exception`, so a `catch (Exception e)` in your code can't swallow it.

**Alternatives.** Host Java on another site, so the browser gives it its own process: depends on the browser (Safari doesn't isolate), and needs a second deployment. Bytecode instrumentation: needs ASM, more moving parts. Compile on a server: costs money and needs a sandbox for untrusted code.

**Tradeoffs.** The check runs every 1024 loop passes, so a long stretch of work without loops (none in practice) isn't covered. Exceptions under CheerpJ come without messages or line numbers ("java.lang.NullPointerException"). The CheerpJ community licence asks for the "Built with CheerpJ" credit, which sits under the editor when Java is picked.

## 2026-12-22: Drawn avatars, and a drawing instead of my photo

**What changed.** Avatars are flat, thick-outlined cartoon coders drawn as SVG from parts (`avatars.js`): skin, hair (short, curly, bun, long, buzz), top (tee or hoodie), and extras (glasses, headphones, beanie, a `{}` cap). Sign-up and Profile let you pick one of nine, and the sidebar shows it (it used to show initials on a colour). The About page shows a drawing of me made with the same parts instead of my photo, and the photo files are gone from the site.

**Why code, not image files.** Nine avatars plus the portrait are about 9 KB of JavaScript, sharp at any size, and new ones are a few lines of recipe. Generated pictures would have needed my photo sent to an outside service, and would be harder to keep in one style.

**Tradeoffs.** Drawing by hand in path coordinates is slow to tune (the hair took three tries), and likeness is limited to big features: hair shape, brows, moustache, hoodie.

## 2026-12-22: Watch and try, and a sidebar that folds away

**What changed.** On a problem page, the video and the walkthrough share the left column (Video | Walkthrough tabs), with a scratch pad beside them, so you can try ideas while the explanation plays. The pad has the same colours and indentation as the main editor, follows the language picker, and is kept per problem in this browser (`patterns-scratch.v1`, not synced: it's rough notes). On narrow screens the two stack. The sidebar can fold into an icon rail, which the browser remembers, and that gives the split more room.

**Why a separate pad and not the main editor beside the video.** The main editor sits with Run, Submit and the test-case console, which would be cramped in half a screen. A pad with nothing to run keeps "trying an idea" apart from "submitting an answer"; Copy carries code down when it's ready.

**A detail.** The walkthrough is now built the first time its tab opens, because its 3D view measures its box, and a hidden box measures zero.

## 2026-12-23: A split workspace for problems, and one breakpoint for the sidebar

**What changed.** A problem page is now two sides: the problem on the left (Problem, Learn, Hints and Notes tabs) and your code on the right, with the test cases, Run and Submit always in view. You can drag the divider, and the browser remembers where you left it. Hints start closed. Under 1060px wide there's one side at a time, with a Problem | Code switch. The sidebar fits short windows, works on phones and tablets, and keeps dark mode and log out when it's folded.

**Why.** The page was one long column of about ten equal boxes, and the editor started 1,100px down, so you scrolled between the question and your answer. It also printed the idea and the approaches above the editor, which gave the answer away before you'd tried.

**The sidebar bug worth telling.** The phone layout began at 1060px but the folded layout only ended at 900px, so between the two both applied and the menu was cut off. Folding now lives inside one `min-width: 1061px` block, so it can't reach the phone layout. The broken logo was the same kind of bug: the progress heatmap's `.cell` size also matched the logo's squares, because CSS width and height apply to SVG shapes too.

**Alternatives.** Keep one page and move the editor up: quick, but you still scroll between question and code. Panels you can drag and dock anywhere, like LeetCode: flexible, but a lot more code and awkward on a phone.

**Tradeoffs.** The video is narrower than before (drag the divider to widen it). The scratch pad moved to Notes, so it no longer sits beside the video; the real editor does. The walkthrough has to be told when its side changes width, because it only measures itself on a window resize, so `work.js` sends one.

## 2026-12-23: Interview prep by company

**What changed.** A new Interview prep page. You pick a company (Google, Amazon, Apple or any other) and a role (general software, iOS, Android, front end or back end), and get what to expect, a mock interview, your next 7 days and a place to write behavioural stories. A mock runs on the normal problem page with a clock, and the hints, videos and solution put away until you finish. The plan on Home gains a weekly mock and time to write stories.

**The main choice.** Mocks are picked by rules from the 100 problems already here. AI could write endless new questions, but it needs a server, costs money for each use, and can get a question or its answer wrong. Every problem here already has a solution the build has checked.

**How a set is picked.** Each problem gets a score from how much the company's mix leans on its pattern, how much of that pattern you haven't solved, and how recently you solved it. The best ones that fit the time go in, never two from one pattern, with at least one Medium or Hard. The picker takes everything as arguments and has no page or storage in it, so it's tested without a browser.

**What the page claims.** Facts about a company link to that company's own pages, with the date they were read. Google doesn't publish a list of coding topics, so the page says the mix is ours. I also took the "reported by a candidate" lines and my own practice times off Drills, because nobody else could check them or use them.

**Company and role are kept apart.** A role brings its usual rounds, basics with free links, and two tasks for your own editor: some broken code to fix and a small app to build, like an Xcode round. A company brings its own steps and advice, and can have different steps for a role: Amazon's front-end path has a phone screen that its SDE II guide doesn't. Writing a page for every pair would mean 20 to keep correct, mostly repeating each other. Apple doesn't publish its steps, so its page says so and shows only the role's usual rounds.

**A bug the new tests found.** The plan could leave problems out. It checked that the total minutes fit, but two 35-minute problems don't share a 60-minute day, so the last ones fell past the date. Now it fills the days one by one first, and spreads the problems evenly when they don't pack.

**Tradeoffs.** An evenly spread day can run over your pace, by 40 minutes on the worst day across the 1,050 goals I tried. Stories stay in one browser and don't sync, because they're personal. A company has to be read up on by hand before it's added. The site can't run Swift or Kotlin, so you mark the hands-on tasks yourself against a list.

## 2026-12-28: Drills use the whole screen on wide monitors

**What changed.** On an ultrawide monitor the Drills page now shows Watch, Solve and Check side by side. On a normal wide monitor it shows Watch on the left, with Solve and Check on the right. Laptops and phones keep one column.

**Why.** Every signed-in page is capped at 1180px, so on a 3440px screen about two thirds was empty while you scrolled between the video, the editor and the results. Only lifting the cap would have stretched the boxes and kept the scrolling.

**The main choice.** The number of columns follows the width of the page's content (a CSS container query), not the window. The sidebar folds, so the same window can have two different amounts of room.

**Alternatives.** A window-size media query: more familiar, but it needs separate numbers for the folded sidebar. Reusing the problem page's split workspace: more consistent, but a bigger rewrite, and it has two sides where a drill has three steps.

**Tradeoffs.** Text keeps a readable line length, so some boxes have space on their right. A page opts out of the cap with the `wide` class.

## 2026-12-28: Wide layouts for the other pages

**What changed.** Every signed-in page now uses a wide monitor. Problems and Course show two or three columns of cards. Home puts today's list beside the whole plan. Pattern lab keeps its pinned video and pairs up the short steps next to it. A course part puts the video beside the idea and the quiz questions in columns. Progress puts activity beside the charts. Laptops and phones look the same as before.

**The rule.** Extra room shows more at once; it never makes lines of text longer. So form fields and flashcards stop growing at a comfortable size.

**The main choice.** One "Wide screens" section at the end of `theme.css`, with two steps (1400px and 2300px of content width). Rules inside each page would keep the shared file simpler, but the steps could drift apart.

**A detail worth telling.** Problems uses CSS columns, not a grid, because the groups have very different heights and a grid would leave holes under the short ones. Course uses a grid, because its parts are numbered and should read left to right.

**Tradeoffs.** On Problems you read down a column, then across. The shared stylesheet now knows a little about individual pages. A page has to opt in with the `wide` class.
