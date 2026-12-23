"""Checks every problem file and writes problems-data.js.

    python3 tools/build_problems.py           # check all, then write
    python3 tools/build_problems.py two-sum   # check one, write nothing

A problem is published only if its solution passes every one of its checks,
its starter code compiles, and every field is filled in. Any failure stops
the build, so a wrong answer never reaches the site.
"""

import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
sys.path.insert(0, str(CONTENT))
sys.path.insert(0, str(ROOT / "tools"))

import harness  # noqa: E402  the same runner the browser uses
import walk  # noqa: E402  records the walkthrough steps
import leetcode  # noqa: E402  LeetCode-style starter, adapter and Run
import portable  # noqa: E402  every check as plain data, for other languages
from manifest import PATTERNS, PROBLEMS  # noqa: E402

HELPERS = (CONTENT / "helpers.py").read_text()
TEXT_LISTS = ("CUES", "TRAPS")
REQUIRED = ("SUMMARY", "CUES", "IDEA", "APPROACHES", "STARTER", "SOLUTION", "TESTS",
            "TRAPS", "FOLLOWUPS", "FLASHCARDS", "RELATED")


def load(slug):
    path = CONTENT / "problems" / f"{slug.replace('-', '_')}.py"
    if not path.exists():
        return None, f"missing file {path.relative_to(ROOT)}"
    spec = importlib.util.spec_from_file_location(slug, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module, None


def problems_in(module):
    """Every way the file can be wrong, as plain sentences."""
    wrong = []
    for name in REQUIRED:
        if not getattr(module, name, None):
            wrong.append(f"{name} is missing or empty")
    if wrong:
        return wrong
    for name in TEXT_LISTS:
        if not all(isinstance(x, str) and x.strip() for x in getattr(module, name)):
            wrong.append(f"{name} must be a list of non-empty strings")
    for a in module.APPROACHES:
        if set(a) != {"name", "idea", "time", "space"}:
            wrong.append("each approach needs exactly name, idea, time, space")
    if len(module.APPROACHES) < 2:
        wrong.append("give at least two approaches: the first idea, then the better one")
    for f in module.FOLLOWUPS:
        if set(f) != {"q", "a"}:
            wrong.append("each follow-up needs exactly q and a")
    for c in module.FLASHCARDS:
        if set(c) != {"front", "back"}:
            wrong.append("each flashcard needs exactly front and back")
    if not 3 <= len(module.FLASHCARDS) <= 5:
        wrong.append("write 3 to 5 flashcards")
    known = {p[0] for p in PROBLEMS}
    for r in module.RELATED:
        if r not in known:
            wrong.append(f"RELATED names {r!r}, which is not in the manifest")
    try:
        compile(HELPERS + "\n" + module.STARTER, "<starter>", "exec")
    except SyntaxError as exc:
        wrong.append(f"STARTER does not compile: {exc}")
    return wrong


def run_checks(module):
    """Runs SOLUTION against TESTS with the browser's harness. Returns failing case names."""
    report = json.loads(harness.run_drill(module.SOLUTION, module.TESTS, HELPERS))
    if report["compile_error"]:
        return [f"SOLUTION: {report['compile_error']}"]
    if len(report["cases"]) < 4:
        return ["write at least 4 checks, including an edge case"]
    return [f"{c['name']}: {c['why']}" for c in report["cases"] if not c["ok"]]


def make_walk(module):
    """The walkthrough for one problem, or an error sentence."""
    spec = getattr(module, "WALK", None)
    if spec is None:
        return None, "WALK is missing: every problem needs a walkthrough"
    if not isinstance(spec, dict) or not {"call", "watch"} <= set(spec) or set(spec) - {"call", "watch", "pointers", "notes", "view"}:
        return None, "WALK needs call and watch, and may have pointers and notes"
    try:
        steps, answer, notes = walk.record(module.SOLUTION, HELPERS, spec)
    except Exception as exc:  # noqa: BLE001  any failure is reported against the file
        return None, f"WALK: {exc}"
    return {"call": spec["call"], "watch": [w.split(" = ", 1)[0] for w in spec["watch"]], "pointers": spec.get("pointers", {}),
            "code": module.SOLUTION.rstrip("\n").split("\n"), "notes": notes, "steps": steps, "answer": answer}, None


def make_leetcode(module):
    """LeetCode setup for one problem, or an error sentence. Tested by running the wrapped reference
    through Run (every example) and Submit (every check)."""
    spec = getattr(module, "LEETCODE", None)
    if spec is None:
        return None, None
    wrong = leetcode.check(spec)
    if wrong:
        return None, "LEETCODE: " + "; ".join(wrong)
    lc_reference = module.SOLUTION + "\n" + leetcode.reference_wrapper(spec)
    prelude = harness.LEETCODE_SETUP + HELPERS + "\n" + spec.get("prelude", "")
    run = json.loads(harness.run_leetcode(lc_reference, json.dumps(leetcode.runtime(spec)),
                                          json.dumps(spec["examples"]), lc_reference, HELPERS))
    if run["compile_error"]:
        return None, f"LEETCODE Run: {run['compile_error']}"
    for case, row in zip(spec["examples"], run["cases"]):
        if not row["ok"]:
            return None, f"LEETCODE Run on {case}: {row['error'] or row['output']}"
    sub = json.loads(harness.run_drill(lc_reference, module.TESTS, prelude, leetcode.submit_shim(spec)))
    if sub["compile_error"]:
        return None, f"LEETCODE Submit: {sub['compile_error']}"
    bad = [c for c in sub["cases"] if not c["ok"]]
    if bad:
        return None, f"LEETCODE Submit: {bad[0]['name']}: {bad[0]['why']}"
    return {"spec": leetcode.runtime(spec), "starter": leetcode.starter(spec), "shim": leetcode.submit_shim(spec),
            "reference": leetcode.reference_wrapper(spec), "solution": leetcode.solution_view(spec, module.SOLUTION)}, None


def stamp_assets():
    """Puts each script's and stylesheet's content hash in its URL in every page (site.js?v=1a2b3c4d).
    Browsers keep these files for hours; a new hash makes them fetch the changed file."""
    import hashlib
    import re
    pages = sorted(ROOT.glob("*.html"))
    for page in pages:
        text = page.read_text()
        def fresh(m):
            attr, name = m.group(1), m.group(2)
            asset = ROOT / name
            if not asset.exists():
                return m.group(0)
            digest = hashlib.sha256(asset.read_bytes()).hexdigest()[:8]
            return f'{attr}="{name}?v={digest}"'
        new = re.sub(r'(src|href|data-auth)="([\w./-]+\.(?:js|css))(?:\?v=\w+)?"', fresh, text)
        if new != text:
            page.write_text(new)


def check_assignment(label, a):
    """The reference must pass every check; the starter must not (or the assignment teaches nothing)."""
    errors = []
    for key in ("func", "prompt", "starter", "solution", "tests"):
        if not a.get(key):
            errors.append(f"{label}: assignment is missing {key}")
    if errors:
        return errors
    good = json.loads(harness.run_drill(a["solution"], a["tests"], HELPERS))
    if good["compile_error"] or not good["cases"] or not all(c["ok"] for c in good["cases"]):
        errors.append(f"{label}: reference fails: {good['compile_error'] or [c for c in good['cases'] if not c['ok']]}")
    bad = json.loads(harness.run_drill(a["starter"], a["tests"], HELPERS))
    if bad["compile_error"]:
        errors.append(f"{label}: starter doesn't compile: {bad['compile_error']}")
    elif all(c["ok"] for c in bad["cases"]):
        errors.append(f"{label}: the starter already passes every check")
    return errors


def make_course(problems):
    """Unit 0 plus one unit per pattern: video, idea, quiz, assignment, then the pattern's problems."""
    import random
    import course
    level = {"Easy": 0, "Medium": 1, "Hard": 2}
    names = dict(PATTERNS)
    units, errors = [], check_assignment("basics", course.BASICS["assignment"])
    b = course.BASICS
    units.append({"id": "basics", "part": 0, "title": b["title"], "video": b["video"], "deeper": b["deeper"],
                  "idea": b["idea"], "quiz": b["quiz"], "assignment": b["assignment"], "problems": []})
    for part, (pid, name) in enumerate(PATTERNS, start=1):
        spec = course.UNITS.get(pid)
        if not spec:
            errors.append(f"{pid}: no unit in content/course.py")
            continue
        errors += check_assignment(pid, spec["assignment"])
        mine = sorted([p for p in problems if p["pattern"] == pid], key=lambda p: (level[p["difficulty"]], problems.index(p)))
        with_video = [p for p in mine if p["video"]]
        if not with_video:
            errors.append(f"{pid}: no problem with a video to lead the unit")
            continue
        lead = with_video[0]
        # Quiz: three flashcards (wrong options are other cards' answers from this pattern) and two
        # "which pattern?" questions from the problems' cues. Seeded, so the build is repeatable.
        rng = random.Random(pid)
        quiz = []
        cards = [(p["slug"], c) for p in mine for c in p["flashcards"]]
        picked, used = [], set()
        for slug, card in cards:
            if slug not in used:
                picked.append((slug, card)); used.add(slug)
            if len(picked) == 3:
                break
        for slug, card in picked:
            wrong = [c["back"] for s, c in cards if c["back"] != card["back"] and s != slug]
            if len(wrong) < 3:
                wrong += [c["back"] for p in problems if p["pattern"] != pid for c in p["flashcards"]][:3 - len(wrong)]
            options = [card["back"]] + rng.sample(wrong, 3)
            rng.shuffle(options)
            quiz.append({"q": card["front"], "options": options, "answer": options.index(card["back"]), "why": card["back"]})
        others = [n for i, n in PATTERNS if i != pid]
        for p in rng.sample(mine, min(2, len(mine))):
            options = [name] + rng.sample(others, 3)
            rng.shuffle(options)
            quiz.append({"q": f"A problem says: “{p['cues'][0]}”. Which pattern fits?", "options": options,
                         "answer": options.index(name), "why": f"{p['title']} is a {name.lower()} problem."})
        units.append({
            "id": pid, "part": part, "title": name,
            "video": {"id": lead["video"], "title": f"{lead['title']}, explained", "channel": "NeetCode"},
            "idea": spec["idea"], "quiz": quiz, "assignment": spec["assignment"],
            "problems": [p["slug"] for p in mine],
        })
    return units, errors


APP_PAGES = {"course.html", "unit.html", "home.html", "problems.html", "problem.html", "patterns.html", "drills.html", "flashcards.html",
             "progress.html", "profile.html", "prep.html"}


# Pages with no link of their own light up the page they belong to.
PARENT = {"problem.html": "problems.html", "unit.html": "course.html"}


def stamp_shell():
    """The sidebar on every app page, from tools/shell.html, with that page's own link marked as current."""
    import re
    template = (ROOT / "tools" / "shell.html").read_text().strip()
    for name in sorted(APP_PAGES):
        page = ROOT / name
        if not page.exists():
            continue
        text = page.read_text()
        link = PARENT.get(name, name)
        shell = template.replace(f'<a href="{link}">', f'<a href="{link}" aria-current="page">', 1)
        if "<!-- shell" in text:
            new = re.sub(r"<!-- shell.*?<!-- /shell -->", lambda _: shell, text, count=1, flags=re.S)
        else:
            new = re.sub(r"<body([^>]*)>", lambda m: f"<body{m.group(1)}>\n{shell}", text, count=1)
        new = re.sub(r'<body(?![^>]*class="[^"]*\bapp\b)([^>]*)>',
                     lambda m: f'<body class="app"{m.group(1)}>' if "class=" not in m.group(1)
                     else "<body" + m.group(1).replace('class="', 'class="app ', 1) + ">", new, count=1)
        if new != text:
            page.write_text(new)


def main(only):
    rows = [p for p in PROBLEMS if not only or p[0] in only]
    out, walks, ported, failed = [], {}, {}, 0
    for slug, number, title, difficulty, pattern, lists, premium in rows:
        module, missing = load(slug)
        errors = [missing] if missing else problems_in(module)
        if not errors:
            errors = run_checks(module)
        walk_data = None
        if not errors:
            walk_data, walk_error = make_walk(module)
            if walk_error:
                errors = [walk_error]
        lc_data = None
        if not errors:
            lc_data, lc_error = make_leetcode(module)
            if lc_error:
                errors = [lc_error]
        video = getattr(module, "VIDEO", "") if not errors else ""
        if video and not (isinstance(video, str) and len(video) == 11):
            errors = ["VIDEO must be an 11-character YouTube id"]
        if errors:
            failed += 1
            print(f"FAIL {slug}")
            for e in errors:
                print(f"     {e}")
            continue
        print(f"ok   {slug}")
        out.append({
            "slug": slug, "number": number, "title": title, "difficulty": difficulty,
            "pattern": pattern, "lists": lists, "premium": premium,
            "url": f"https://leetcode.com/problems/{slug_on_leetcode(slug, title)}/",
            "summary": module.SUMMARY, "cues": module.CUES, "idea": module.IDEA,
            "approaches": module.APPROACHES, "starter": module.STARTER,
            "solution": module.SOLUTION, "tests": module.TESTS, "traps": module.TRAPS,
            "followups": module.FOLLOWUPS, "flashcards": module.FLASHCARDS,
            "related": module.RELATED, "video": video, "walk": walk_data is not None, "leetcode": lc_data,
        })
        if walk_data:
            walks[slug] = walk_data
        port = portable.capture(module, HELPERS)
        if port:
            ported[slug] = port
            out[-1]["leetcode"]["js"] = portable.js_starter(module.LEETCODE)
            out[-1]["leetcode"]["java"] = portable.java_starter(module.LEETCODE)
    print(f"\n{len(out)} passed, {failed} failed, {len(rows)} checked")
    if failed:
        sys.exit(1)
    if only:
        return
    units, course_errors = make_course(out)
    if course_errors:
        print("\nCourse:")
        for e in course_errors:
            print(f"FAIL {e}")
        sys.exit(1)
    (ROOT / "course-data.js").write_text(
        "// Built by tools/build_problems.py from content/course.py. Do not edit by hand.\n"
        f"window.COURSE = {json.dumps({'units': units}, ensure_ascii=False, indent=1)};\n"
    )
    print(f"course: {len(units)} units, every assignment checked")
    data = {"patterns": [{"id": i, "name": n} for i, n in PATTERNS], "helpers": HELPERS, "harness": (ROOT / "tools" / "harness.py").read_text(), "lc_setup": harness.LEETCODE_SETUP, "walker": (ROOT / "tools" / "walk.py").read_text(), "problems": out}
    (ROOT / "problems-data.js").write_text(
        "// Built by tools/build_problems.py from content/. Do not edit by hand.\n"
        f"window.PROBLEMS = {json.dumps(data, ensure_ascii=False, indent=1)};\n"
    )
    folder = ROOT / "walks"
    folder.mkdir(exist_ok=True)
    for old in folder.glob("*.json"):
        if old.stem not in walks:
            old.unlink()
    for slug, data in walks.items():
        (folder / f"{slug}.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False))
    cases_dir = ROOT / "cases"
    cases_dir.mkdir(exist_ok=True)
    for old in cases_dir.glob("*.json"):
        if old.stem not in ported:
            old.unlink()
    for slug, data in ported.items():
        (cases_dir / f"{slug}.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False))
    print(f"cases: {len(ported)} problems can be judged in other languages")
    stamp_shell()
    stamp_assets()
    print(f"wrote problems-data.js and {len(walks)} walkthroughs")


def slug_on_leetcode(slug, title):
    """LeetCode's own slug, where ours is shorter."""
    return LEETCODE_SLUGS.get(slug, slug)


LEETCODE_SLUGS = {
    "two-sum-ii": "two-sum-ii-input-array-is-sorted",
    "lowest-common-ancestor-of-a-bst": "lowest-common-ancestor-of-a-binary-search-tree",
    "construct-binary-tree-from-preorder-and-inorder": "construct-binary-tree-from-preorder-and-inorder-traversal",
    "implement-trie": "implement-trie-prefix-tree",
    "design-add-and-search-words": "design-add-and-search-words-data-structure",
    "number-of-connected-components": "number-of-connected-components-in-an-undirected-graph",
}

if __name__ == "__main__":
    main(set(sys.argv[1:]))
