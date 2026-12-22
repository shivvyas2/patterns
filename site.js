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
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* storage may be off */ }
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
      '  if (m.type === "init") { py.runPython(m.harness); self.postMessage({ id: m.id, ok: true }); return; }',
      "  py.globals.set('_user_code', m.code); py.globals.set('_tests_code', m.tests); py.globals.set('_prelude', m.prelude);",
      "  try { self.postMessage({ id: m.id, report: py.runPython('run_drill(_user_code, _tests_code, _prelude)') }); }",
      "  catch (err) { self.postMessage({ id: m.id, error: String(err) }); }",
      "};",
    ].join("\n");
    worker = new Worker(URL.createObjectURL(new Blob([src], { type: "text/javascript" })));
    worker.onmessage = (e) => { const done = waiting.get(e.data.id); if (done) { waiting.delete(e.data.id); done(e.data); } };
    const send = (msg) => new Promise((resolve) => { const id = nextId++; waiting.set(id, resolve); worker.postMessage({ ...msg, id }); });
    ready = fetch("tools/harness.py").then((r) => r.text()).then((harness) => send({ type: "init", harness })).then(() => send);
    return ready;
  }

  // Runs code against checks. A run that takes over 10 seconds is stopped (likely an endless loop).
  async function run(code, tests) {
    const send = await python();
    const helpers = window.PROBLEMS?.helpers || "";
    const timeout = new Promise((resolve) => setTimeout(() => resolve({ timeout: true }), 10000));
    const result = await Promise.race([send({ type: "run", code, tests, prelude: helpers }), timeout]);
    if (result.timeout) {
      worker.terminate();
      worker = null; ready = null; waiting.clear();
      return { compile_error: "Stopped after 10 seconds. Is there a loop that never ends?", cases: [] };
    }
    if (result.error) return { compile_error: result.error, cases: [] };
    return JSON.parse(result.report);
  }

  window.Site = { $, el, read, write, look, PATTERN_NAME, LIST_NAME, solved, markSolved, run, python };
})();
