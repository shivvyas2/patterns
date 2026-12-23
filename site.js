/* Shared by problems.html, problem.html and flashcards.html. */
(function () {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (_) { return fallback; }
  };
  const SYNCED = new Set(["patterns-solved.v1", "patterns-code.v1", "patterns-code.v2", "patterns-cards.v1", "patterns-log.v1", "sheetcode-profile.v1", "sheetcode-course.v1"]);
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* storage may be off */ }
    if (SYNCED.has(key)) window.dispatchEvent(new Event("sheetcode:changed")); // sync.js saves it soon after
  };

  // The same light/dark switch as the other pages, sharing their saved choice.
  function look(button) {
    let mode = "light";
    try { mode = localStorage.getItem("round1-look") === "dark" ? "dark" : "light"; } catch (_) { /* storage may be off */ }
    const apply = () => {
      document.documentElement.setAttribute("data-look", mode);
      if (button) button.textContent = mode === "dark" ? "Switch to light" : "Switch to dark";
    };
    if (button) button.addEventListener("click", () => {
      mode = mode === "dark" ? "light" : "dark";
      try { localStorage.setItem("round1-look", mode); } catch (_) { /* storage may be off */ }
      apply();
    });
    apply();
  }

  const PATTERN_NAME = () => Object.fromEntries((window.PROBLEMS?.patterns || []).map((p) => [p.id, p.name]));
  const LIST_NAME = { b75: "Blind 75", nc150: "NeetCode 150" };

  // Solved problems, kept in this browser only.
  const SOLVED_KEY = "patterns-solved.v1";
  const solved = () => new Set(read(SOLVED_KEY, []));
  function markSolved(slug) {
    const s = solved();
    s.add(slug);
    write(SOLVED_KEY, [...s]);
  }

  // Python in the browser: Pyodide in a worker, running the same harness the build uses.
  const PY_BASE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  let worker = null, ready = null, nextId = 1;
  const waiting = new Map();
  function python() {
    if (ready) return ready;
    const src = [
      'importScripts("' + PY_BASE + 'pyodide.js");',
      "let py = null;",
      'const boot = (async () => { py = await loadPyodide({ indexURL: "' + PY_BASE + '" }); })();',
      "self.onmessage = async (e) => {",
      "  const m = e.data; await boot;",
      '  if (m.type === "init") {',
      '    py.globals.set("_walker", m.walker || "");',
      '    py.runPython("import sys, types\\n_w = types.ModuleType(\'walk\')\\nexec(_walker, _w.__dict__)\\nsys.modules[\'walk\'] = _w");',
      '    py.runPython(m.harness); self.postMessage({ id: m.id, ok: true }); return;',
      '  }',
      "  py.globals.set('_user_code', m.code); py.globals.set('_tests_code', m.tests || ''); py.globals.set('_prelude', m.prelude || '');",
      "  py.globals.set('_postlude', m.postlude || ''); py.globals.set('_spec', m.spec || ''); py.globals.set('_cases', m.cases || ''); py.globals.set('_reference', m.reference || '');",
      "  const call = m.type === 'leetcode' ? 'run_leetcode(_user_code, _spec, _cases, _reference, _prelude)' : m.type === 'walk' ? 'walk_mine(_user_code, _spec, _cases, _prelude)' : 'run_drill(_user_code, _tests_code, _prelude, _postlude)';",
      "  try { self.postMessage({ id: m.id, report: py.runPython(call) }); }",
      "  catch (err) { self.postMessage({ id: m.id, error: String(err) }); }",
      "};",
    ].join("\n");
    worker = new Worker(URL.createObjectURL(new Blob([src], { type: "text/javascript" })));
    worker.onmessage = (e) => { const done = waiting.get(e.data.id); if (done) { waiting.delete(e.data.id); done(e.data); } };
    const send = (msg) => new Promise((resolve) => { const id = nextId++; waiting.set(id, resolve); worker.postMessage({ ...msg, id }); });
    ready = send({ type: "init", harness: window.PROBLEMS.harness, walker: window.PROBLEMS.walker }).then(() => send);
    return ready;
  }

  // Runs code in the worker. A run that takes over 10 seconds is stopped (likely an endless loop).
  async function ask(msg) {
    const send = await python();
    const timeout = new Promise((resolve) => setTimeout(() => resolve({ timeout: true }), 10000));
    const result = await Promise.race([send(msg), timeout]);
    if (result.timeout) {
      worker.terminate();
      worker = null; ready = null; waiting.clear();
      return { compile_error: "Stopped after 10 seconds. Is there a loop that never ends?", cases: [] };
    }
    if (result.error) return { compile_error: result.error, cases: [] };
    return JSON.parse(result.report);
  }
  // The problem's checks. With a LeetCode setup, the adapter connects class Solution to them.
  function run(code, tests, lc) {
    const helpers = window.PROBLEMS?.helpers || "";
    if (!lc) return ask({ type: "run", code, tests, prelude: helpers });
    const prelude = window.PROBLEMS.lc_setup + helpers + "\n" + (lc.spec.prelude || "");
    return ask({ type: "run", code, tests, prelude, postlude: lc.shim });
  }
  // Traces your code on one test case, for the walkthrough player.
  function walkMine(code, testCase, lc) {
    return ask({ type: "walk", code, spec: JSON.stringify(lc.spec), cases: JSON.stringify(testCase),
      prelude: window.PROBLEMS?.helpers || "" });
  }
  // LeetCode's Run: each case is a list of input lines; Expected comes from the reference solution.
  function runCases(code, cases, lc, solution) {
    return ask({ type: "leetcode", code, spec: JSON.stringify(lc.spec), cases: JSON.stringify(cases),
      reference: solution + "\n" + lc.reference, prelude: window.PROBLEMS?.helpers || "" });
  }

  // Activity log: one entry per solve or card review, keyed by the local calendar day.
  const LOG_KEY = "patterns-log.v1";
  const dayKey = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const activity = () => read(LOG_KEY, []);
  function logActivity(type, slug) {
    const log = activity();
    log.push({ type, slug, day: dayKey(), t: Date.now() });
    write(LOG_KEY, log.slice(-5000));
  }
  function perDay(log = activity()) {
    const counts = {};
    for (const e of log) counts[e.day] = (counts[e.day] || 0) + 1;
    return counts;
  }
  // Current streak: consecutive active days ending today, or ending yesterday if today is still empty.
  // Longest streak: the longest run of consecutive active days ever.
  function streaks(log = activity(), today = new Date()) {
    const days = new Set(log.map((e) => e.day));
    const back = (d, n) => { const x = new Date(d); x.setDate(x.getDate() - n); return x; };
    let start = days.has(dayKey(today)) ? today : back(today, 1);
    let current = 0;
    while (days.has(dayKey(back(start, current)))) current++;
    let longest = 0;
    for (const day of days) {
      const [y, m, dd] = day.split("-").map(Number);
      const d = new Date(y, m - 1, dd);
      if (days.has(dayKey(back(d, 1)))) continue; // not the start of a run
      let n = 1;
      while (days.has(dayKey(back(d, -n)))) n++;
      longest = Math.max(longest, n);
    }
    return { current, longest, activeToday: days.has(dayKey(today)) };
  }

  // Everything this site saves, for moving progress to another browser.
  // Your name, avatar colour and goal (interview date, list, minutes a day). Synced; the newer copy wins.
  const PROFILE_KEY = "sheetcode-profile.v1";
  const profile = () => read(PROFILE_KEY, null);
  const saveProfile = (patch) => { const p = { ...(profile() || {}), ...patch, updated: Date.now() }; write(PROFILE_KEY, p); return p; };

  // The course: per unit, { watched, quiz (best score of 5), done (assignment passed), code (your assignment) }.
  const COURSE_KEY = "sheetcode-course.v1";
  const courseProgress = () => read(COURSE_KEY, {});
  const saveUnit = (id, patch) => { const all = courseProgress(); all[id] = { ...(all[id] || {}), ...patch, t: Date.now() }; write(COURSE_KEY, all); return all[id]; };
  const unitDone = (u) => !!(u && u.done && (u.quiz || 0) >= 4);

  const KEYS = ["patterns-solved.v1", "patterns-code.v1", "patterns-code.v2", "patterns-cards.v1", LOG_KEY, PROFILE_KEY, COURSE_KEY];
  // Signing out on a shared browser: forget this person's progress here (it's safe in their account).
  function clearProgress() {
    for (const k of [...KEYS, "patterns-cases.v1", "sheetcode-mock.v1", "sheetcode-mocks.v1", "sheetcode-task.v1"]) { try { localStorage.removeItem(k); } catch (_) { /* storage may be off */ } }
    window.dispatchEvent(new Event("sheetcode:changed"));
  }

  // Everything worth keeping, as one object: the export file and the synced copy have this shape.
  function snapshot() {
    const data = { app: "sheetcode", version: 1, exported: new Date().toISOString() };
    for (const k of KEYS) data[k] = read(k, null);
    return data;
  }
  function exportProgress() {
    const data = snapshot();
    const a = el("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
    a.download = `sheetcode-progress-${dayKey()}.json`;
    a.click();
  }
  // Merges an export into this browser: solved sets and logs are combined, cards keep the later review.
  async function importProgress(file) {
    mergeProgress(JSON.parse(await file.text()));
  }
  // The merge rule, shared by import and sync: nothing in this browser is ever lost.
  function mergeProgress(data) {
    if (!data || (data.app !== "sheetcode" && data.app !== "seetcode")) throw new Error("This is not Sheetcode progress.");
    write("patterns-code.v2", { ...(data["patterns-code.v2"] || {}), ...read("patterns-code.v2", {}) });
    const theirs = data[PROFILE_KEY], mine = profile();
    if (theirs && (!mine || (theirs.updated || 0) > (mine.updated || 0))) write(PROFILE_KEY, theirs); // one goal: newest wins
    write("patterns-solved.v1", [...new Set([...read("patterns-solved.v1", []), ...(data["patterns-solved.v1"] || [])])]);
    write("patterns-code.v1", { ...(data["patterns-code.v1"] || {}), ...read("patterns-code.v1", {}) });
    const cards = read("patterns-cards.v1", {});
    for (const [id, c] of Object.entries(data["patterns-cards.v1"] || {})) if (!cards[id] || c.due > cards[id].due) cards[id] = c;
    write("patterns-cards.v1", cards);
    // Course: nothing earned on either device is lost. Watched or passed on one counts on both; the best quiz
    // score wins; the code kept is the newer copy.
    const course = courseProgress();
    for (const [id, theirs] of Object.entries(data[COURSE_KEY] || {})) {
      const mine = course[id] || {};
      const newer = (theirs.t || 0) > (mine.t || 0) ? theirs : mine;
      course[id] = { watched: !!(mine.watched || theirs.watched), done: !!(mine.done || theirs.done),
        quiz: Math.max(mine.quiz || 0, theirs.quiz || 0), code: newer.code ?? mine.code ?? theirs.code, t: Math.max(mine.t || 0, theirs.t || 0) };
    }
    write(COURSE_KEY, course);
    const seen = new Set(activity().map((e) => e.t + e.slug));
    const log = [...activity(), ...(data[LOG_KEY] || []).filter((e) => !seen.has(e.t + e.slug))].sort((a, b) => a.t - b.t);
    write(LOG_KEY, log);
  }

  // A small streak badge in every page header.
  function badge() {
    const bar = document.querySelector(".top-row .bar, .top-row .row");
    if (!bar) return;
    const s = streaks();
    const a = el("a", "pill streak" + (s.activeToday ? " on" : ""), s.current ? `${s.current}-day streak` : "Start a streak");
    a.href = "progress.html";
    a.title = s.activeToday ? "You practised today." : "Solve a problem or review cards today to keep it going.";
    bar.prepend(a);
  }
  document.addEventListener("DOMContentLoaded", badge);

  window.Site = { $, el, read, write, look, PATTERN_NAME, LIST_NAME, solved, markSolved, run, runCases, walkMine, python,
    dayKey, activity, logActivity, perDay, streaks, exportProgress, importProgress, snapshot, mergeProgress, profile, saveProfile, clearProgress, courseProgress, saveUnit, unitDone };
})();
