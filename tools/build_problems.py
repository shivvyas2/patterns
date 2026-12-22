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


def main(only):
    rows = [p for p in PROBLEMS if not only or p[0] in only]
    out, failed = [], 0
    for slug, number, title, difficulty, pattern, lists, premium in rows:
        module, missing = load(slug)
        errors = [missing] if missing else problems_in(module)
        if not errors:
            errors = run_checks(module)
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
            "related": module.RELATED,
        })
    print(f"\n{len(out)} passed, {failed} failed, {len(rows)} checked")
    if failed:
        sys.exit(1)
    if only:
        return
    data = {"patterns": [{"id": i, "name": n} for i, n in PATTERNS], "helpers": HELPERS, "harness": (ROOT / "tools" / "harness.py").read_text(), "problems": out}
    (ROOT / "problems-data.js").write_text(
        "// Built by tools/build_problems.py from content/. Do not edit by hand.\n"
        f"window.PROBLEMS = {json.dumps(data, ensure_ascii=False, indent=1)};\n"
    )
    print("wrote problems-data.js")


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
