/* Checks for prep.js that hold whatever Prep.score's exact weights are. Run: node --test tools/prep.test.mjs */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root = new URL("..", import.meta.url);
const window = {};
const ctx = vm.createContext({ window });
for (const f of ["problems-data.js", "plan.js", "prep-data.js", "prep-roles.js", "prep.js"]) vm.runInContext(fs.readFileSync(new URL(f, root), "utf8"), ctx);
const { PROBLEMS: P, Prep, Plan, COMPANIES } = window;
const google = Prep.company("google"), NOW = Date.parse("2026-12-23T12:00:00Z");
const pick = (o = {}) => Prep.pickSet({ company: google, problems: P.problems, solved: new Set(), now: NOW, ...o });
const slugs = (set) => [...set].map((p) => p.slug);

test("every set fits its time, repeats no pattern and has a Medium or Hard", () => {
  for (const company of COMPANIES.list) for (const minutes of Prep.LENGTHS) for (let seed = 0; seed < 50; seed++) {
    const set = pick({ company, minutes, seed: String(seed) });
    assert.ok(set.length > 0);
    assert.ok(set.reduce((n, p) => n + p.minutes, 0) <= minutes);
    assert.equal(new Set([...set].map((p) => p.pattern)).size, set.length);
    assert.ok(set.some((p) => p.difficulty !== "Easy"));
  }
});
test("the same seed gives the same set, and another set shares nothing with the last", () => {
  assert.deepEqual(slugs(pick({ minutes: 90, seed: "a" })), slugs(pick({ minutes: 90, seed: "a" })));
  const first = slugs(pick({ minutes: 90, seed: "a" })), next = slugs(pick({ minutes: 90, seed: "b", skip: new Set(first) }));
  assert.ok(!next.some((s) => first.includes(s)));
});
test("a problem solved yesterday loses to one never solved", () => {
  const f = { focus: 0.7, weak: 0.5 };
  assert.ok(Prep.score({ ...f, daysSince: 1 }) < Prep.score({ ...f, daysSince: null }));
});
test("more focus never lowers a score, and neither does being weaker", () => {
  for (const daysSince of [null, 3, 60, Infinity]) {
    const at = (focus, weak) => { const s = Prep.score({ focus, weak, daysSince }); assert.ok(Number.isFinite(s)); return s; };
    assert.ok(at(1, 0.5) >= at(0.4, 0.5));
    assert.ok(at(0.7, 1) >= at(0.7, 0.2));
  }
});
test("there is still a set when everything is solved", () => {
  const solved = new Set(P.problems.map((p) => p.slug));
  assert.ok(pick({ solved, activity: P.problems.map((p) => ({ type: "solve", slug: p.slug, t: NOW - 86400000 })) }).length);
});
test("focus patterns exist, and every stage and tip links to the company's own site", () => {
  const known = new Set(P.patterns.map((p) => p.id));
  for (const c of COMPANIES.list) {
    for (const id of Object.keys(c.focus)) assert.ok(known.has(id), id);
    for (const x of [...c.stages, ...Object.values(c.byRole || {}).flatMap((r) => r.stages), ...c.tips]) assert.match(x.url, new RegExp(`^https://(www\\.)?${c.id}\\.`));
  }
});
test("practice is added to the plan without losing a problem", () => {
  const plan = Plan.buildPlan({ goal: { list: "b75", daily_minutes: 60, interview_date: "2027-02-10" }, problems: P.problems, patterns: P.patterns, solved: new Set(), today: new Date(2026, 11, 23) });
  const out = Prep.withPractice(plan, { storiesLeft: 2 });
  const count = (p) => p.days.filter((d) => d.kind === "learn").reduce((n, d) => n + d.problems.length, 0);
  assert.equal(count(out), count(plan));
  assert.equal(count(out), plan.total);
  const kinds = [...out.days].map((d) => d.practice && d.practice.kind);
  assert.equal(kinds.filter((k) => k === "mock" || k === "build").length, plan.days.filter((d) => d.kind === "review").length);
  assert.ok(kinds.includes("mock") && kinds.includes("build"));
  assert.equal(kinds.filter((k) => k === "story").length, 2);
  assert.equal(kinds.at(-1), "read");
});
test("a plan with a date never drops a problem", () => {
  for (const list of ["b75", "nc150", "all"]) for (const daily_minutes of [20, 30, 45, 60, 90]) for (let d = 8; d <= 110; d += 3) {
    const plan = Plan.buildPlan({ goal: { list, daily_minutes, interview_date: Plan.dayKey(new Date(2026, 11, 23 + d)) }, problems: P.problems, patterns: P.patterns, solved: new Set(), today: new Date(2026, 11, 23) });
    assert.equal(plan.days.filter((x) => x.kind === "learn").reduce((n, x) => n + x.problems.length, 0), plan.total, `${list}, ${daily_minutes} min, ${d} days`);
  }
});
test("every role has rounds, basics, and one task to fix and one to build", () => {
  const ids = window.ROLES.flatMap((r) => r.tasks.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const r of window.ROLES) {
    assert.ok(r.rounds.length >= 4 && r.basics.length >= 4, r.id);
    assert.deepEqual([...r.tasks].map((t) => t.kind), ["fix", "build"], r.id);
    for (const t of r.tasks) assert.ok(t.kind === "fix" ? t.code && t.answers.length > 2 : t.done.length > 3, t.id);
  }
  for (const c of COMPANIES.list) for (const id of Object.keys(c.byRole || {})) assert.equal(Prep.role(id).id, id);
});
test("a story keeps its id at every company, so it isn't lost when you switch", () => {
  const google = Prep.company("google").prompts.map((p) => p.id);
  for (const c of COMPANIES.list) for (const id of google) assert.ok(c.prompts.some((p) => p.id === id), `${c.id} ${id}`);
});
