/* Runs JavaScript solutions against a problem's recorded cases (cases/<slug>.json, made by tools/portable.py).

   Your code runs in a fresh Web Worker each time, so a loop that never ends is stopped by ending the worker,
   and nothing it does can touch the page. Inputs arrive as LeetCode writes them; linked lists and trees are
   built for you as ListNode and TreeNode, and answers are turned back into lists to compare.

   JSRunner.run(code, port, cases, { timeout }) → { compile_error, cases: [{ ok, got, error, stdout }] }
   where cases are [{ args: [...], expected }] and port is the problem's case file (method, params, order…). */
(function () {
  "use strict";

  function text(v) { return JSON.stringify(v); }
  // Same rule as the Python judge (_lc_same): "any" order compares as sorted lists, "any-nested" sorts the
  // inner lists too, and numbers that aren't whole are equal within 1e-5.
  function same(got, want, order) {
    if (order === "any" && Array.isArray(got) && Array.isArray(want)) return text(got.map(text).sort()) === text(want.map(text).sort());
    if (order === "any-nested" && Array.isArray(got) && Array.isArray(want)) {
      const norm = (xs) => xs.map((x) => text(Array.isArray(x) ? [...x].sort((a, b) => (text(a) < text(b) ? -1 : text(a) > text(b) ? 1 : 0)) : x)).sort();
      return text(norm(got)) === text(norm(want));
    }
    if (typeof got === "number" && typeof want === "number") return Math.abs(got - want) < 1e-5;
    return text(got) === text(want);
  }

  // Everything below runs inside the worker (text and same are added to it as source).
  function worker() {
    function ListNode(val, next) { this.val = val === undefined ? 0 : val; this.next = next === undefined ? null : next; }
    function TreeNode(val, left, right) { this.val = val === undefined ? 0 : val; this.left = left === undefined ? null : left; this.right = right === undefined ? null : right; }

    const buildList = (xs) => { let head = null; for (let i = (xs || []).length - 1; i >= 0; i--) head = new ListNode(xs[i], head); return head; };
    function buildTree(xs) {
      if (!xs || !xs.length || xs[0] === null) return null;
      const nodes = xs.map((v) => (v === null ? null : new TreeNode(v)));
      let k = 1;
      for (const node of nodes) {
        if (!node) continue;
        node.left = k < nodes.length ? nodes[k++] : null;
        node.right = k < nodes.length ? nodes[k++] : null;
      }
      return nodes[0];
    }
    function build(value, kind) {
      if (kind.includes("ListNode")) return kind.replace("Optional[", "").startsWith("List[") ? value.map(buildList) : buildList(value);
      if (kind.includes("TreeNode")) return buildTree(value);
      return JSON.parse(JSON.stringify(value)); // a copy, so in-place changes don't leak between cases
    }
    // Your answer, as LeetCode prints it.
    function plain(v, depth = 0) {
      if (v === undefined) return null;
      if (v instanceof ListNode) { const out = []; while (v && out.length < 10000) { out.push(v.val); v = v.next; } return out; }
      if (v instanceof TreeNode) {
        const out = [], queue = [v];
        while (queue.length) { const n = queue.shift(); if (!n) { out.push(null); continue; } out.push(n.val); queue.push(n.left, n.right); }
        while (out.length && out[out.length - 1] === null) out.pop();
        return out;
      }
      if (Array.isArray(v)) return depth > 50 ? "…" : v.map((x) => plain(x, depth + 1));
      if (typeof v === "number" && !Number.isInteger(v)) return Math.round(v * 1e5) / 1e5;
      if (v instanceof Set || v instanceof Map) return plain([...v], depth + 1);
      return v;
    }
    // "line 3: TypeError: x is undefined", with the line in your code (new Function adds two lines on top).
    function describe(err) {
      const m = /<anonymous>:(\d+):(\d+)/.exec(String(err && err.stack));
      const where = m ? `line ${Number(m[1]) - 2}: ` : "";
      return where + (err && err.name ? `${err.name}: ${err.message}` : String(err));
    }

    self.onmessage = (e) => {
      const { code, method, kinds, inplace, order, cases } = e.data;
      const logs = [];
      const show = (a) => (typeof a === "string" ? a : (() => { try { return JSON.stringify(plain(a)); } catch (_) { return String(a); } })());
      console.log = console.info = console.warn = console.error = (...a) => logs.push(a.map(show).join(" "));
      let fn;
      try {
        fn = new Function("ListNode", "TreeNode", `${code}\n;return typeof ${method} === "function" ? ${method} : undefined;`)(ListNode, TreeNode);
      } catch (err) {
        self.postMessage({ type: "compile", error: describe(err) });
        return;
      }
      if (typeof fn !== "function") {
        self.postMessage({ type: "compile", error: `Couldn't find a function called ${method}. Keep the name LeetCode gives it.` });
        return;
      }
      cases.forEach((c, i) => {
        logs.length = 0;
        const row = { type: "case", i, ok: false, got: null, error: null, stdout: "" };
        try {
          const args = c.args.map((a, j) => build(a, kinds[j]));
          const out = fn(...args);
          row.got = plain(inplace !== null && inplace !== undefined ? args[inplace] : out);
          row.ok = same(row.got, c.expected, order);
        } catch (err) {
          row.error = describe(err);
        }
        row.stdout = logs.join("\n").slice(-2000);
        self.postMessage(row);
      });
      self.postMessage({ type: "done" });
    };
  }

  const source = `${text.toString()}\n${same.toString()}\n(${worker.toString()})();`;
  const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));

  function run(code, port, cases, { timeout = 6000 } = {}) {
    return new Promise((resolve) => {
      const w = new Worker(url);
      const report = { compile_error: null, cases: [] };
      let timer;
      const finish = () => { clearTimeout(timer); w.terminate(); resolve(report); };
      const arm = () => { clearTimeout(timer); timer = setTimeout(() => {
        // The case running now never finished: probably a loop that doesn't end.
        report.cases.push({ ok: false, got: null, error: `Time limit exceeded: case ${report.cases.length + 1} ran for more than ${timeout / 1000} seconds. Look for a loop that never ends.`, stdout: "", timeout: true });
        finish();
      }, timeout); };
      w.onmessage = (e) => {
        const m = e.data;
        if (m.type === "compile") { report.compile_error = m.error; finish(); return; }
        if (m.type === "case") { report.cases.push(m); arm(); return; }
        if (m.type === "done") finish();
      };
      w.onerror = (e) => { e.preventDefault(); report.compile_error = e.message || "Your code couldn't run."; finish(); };
      arm();
      w.postMessage({ code, method: port.method, kinds: port.params.map((p) => p.split(":").slice(1).join(":").trim()),
        inplace: port.inplace, order: port.order, cases });
    });
  }

  const cache = {};
  const loadCases = (slug) => cache[slug] || (cache[slug] = fetch(`cases/${slug}.json`).then((r) => { if (!r.ok) throw new Error("No JavaScript checks for this problem yet."); return r.json(); }));

  window.JSRunner = { run, loadCases, same };
})();
