/* The walkthrough player on each problem page: the code, a note for the line running, and a 3D picture
   of the watched variables, all driven by steps recorded from the real solution (tools/walk.py).
   mountWalk(box, slug) loads walks/<slug>.json and fills box. */
(function () {
  "use strict";
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const isScalar = (x) => x === null || ["number", "string", "boolean"].includes(typeof x);
  const label = (x) => {
    if (x === null) return "None";
    if (typeof x === "boolean") return x ? "True" : "False";
    if (isScalar(x)) return String(x);
    if (Array.isArray(x)) return "(" + x.map(label).join(", ") + ")";
    if (x._tree) return x._tree.length ? String(x._tree[0]) : "None";
    if (x._list) return x._list.length ? x._list.join("→") : "None";
    if ("_node" in x) return String(x._node);
    if (x._set) return "{" + x._set.map(label).join(", ") + "}";
    if (x._map) return "{…}";
    return "?";
  };
  // What kind of picture a value gets.
  function kind(v) {
    if (isScalar(v)) return "scalar";
    if (Array.isArray(v)) {
      if (v.length && v.every((r) => Array.isArray(r) && r.every(isScalar))) return "grid";
      if (v.every(isScalar)) return "row";
      return "items";
    }
    if (v._tree) return "tree";
    if (v._list) return "chain";
    if (v._map) return "map";
    if (v._set) return "set";
    return "scalar";
  }

  // Turns LeetCode level order (with None gaps) into positioned nodes and edges.
  function layoutTree(levels) {
    if (!levels.length || levels[0] === null) return { nodes: [], edges: [] };
    const nodes = levels.map((v) => (v === null ? null : { v, l: null, r: null }));
    let k = 1;
    for (const n of nodes) {
      if (!n) continue;
      if (k < nodes.length) n.l = nodes[k]; k++;
      if (k < nodes.length) n.r = nodes[k]; k++;
    }
    const out = [], edges = [];
    let x = 0;
    (function walk(n, depth, parent) {
      if (!n) return;
      walk(n.l, depth + 1, n);
      n.x = x++; n.y = depth;
      out.push(n);
      walk(n.r, depth + 1, n);
      if (parent) edges.push([parent, n]);
    })(nodes[0], 0, null);
    return { nodes: out, edges };
  }

  function drawRow(name, values, flags, hot, prevValues) {
    const wrap = el("div", "w-block");
    wrap.appendChild(el("span", "w-name", name));
    const cells = el("div", "w-cells");
    values.forEach((x, i) => {
      const t = el("span", "w-tile", label(x));
      if (prevValues && JSON.stringify(prevValues[i]) !== JSON.stringify(x)) t.classList.add("changed");
      if (x === true) t.classList.add("on");
      const here = flags.filter((f) => f.at === i);
      if (here.length) t.classList.add("at");
      t.appendChild(el("span", "w-idx", String(i)));
      if (here.length) t.appendChild(el("span", "w-flag", here.map((f) => f.name).join(" ")));
      cells.appendChild(t);
    });
    if (!values.length) cells.appendChild(el("span", "w-empty", "empty"));
    wrap.appendChild(cells);
    if (hot) wrap.classList.add("hot");
    return wrap;
  }

  function drawGrid(name, rows, flag, hot) {
    const wrap = el("div", "w-block");
    wrap.appendChild(el("span", "w-name", name));
    const board = el("div", "w-grid");
    board.style.gridTemplateColumns = `repeat(${Math.max(...rows.map((r) => r.length))}, 50px)`;
    rows.forEach((row, r) => row.forEach((x, c) => {
      const t = el("span", "w-tile", typeof x === "boolean" ? "" : label(x));
      if (x === true) t.classList.add("on");
      else if (x === "0" || x === 0 || x === false || x === null || x === "." ) t.classList.add("low");
      else t.classList.add("land");
      if (flag && flag.r === r && flag.c === c) { t.classList.add("at"); t.appendChild(el("span", "w-flag", flag.name)); }
      board.appendChild(t);
    }));
    wrap.appendChild(board);
    if (hot) wrap.classList.add("hot");
    return wrap;
  }

  function drawTree(name, levels, markers, hot) {
    const wrap = el("div", "w-block");
    wrap.appendChild(el("span", "w-name", name));
    const { nodes, edges } = layoutTree(levels);
    const W = 60, H = 76;
    const box = el("div", "w-tree");
    const width = Math.max(1, nodes.length) * W, height = (Math.max(0, ...nodes.map((n) => n.y)) + 1) * H;
    box.style.width = width + "px"; box.style.height = height + "px";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", width); svg.setAttribute("height", height);
    for (const [a, b] of edges) {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", a.x * W + W / 2); line.setAttribute("y1", a.y * H + 22);
      line.setAttribute("x2", b.x * W + W / 2); line.setAttribute("y2", b.y * H + 22);
      svg.appendChild(line);
    }
    box.appendChild(svg);
    for (const n of nodes) {
      const ball = el("span", "w-ball", String(n.v));
      ball.style.left = n.x * W + W / 2 - 22 + "px"; ball.style.top = n.y * H + 2 + "px";
      const here = markers.filter((m) => m.val === n.v);
      if (here.length) { ball.classList.add("at"); ball.appendChild(el("span", "w-flag", here.map((m) => m.name).join(" "))); }
      box.appendChild(ball);
    }
    if (!nodes.length) box.appendChild(el("span", "w-empty", "None"));
    wrap.appendChild(box);
    if (hot) wrap.classList.add("hot");
    return wrap;
  }

  function drawChain(name, value, hot) {
    const wrap = el("div", "w-block");
    wrap.appendChild(el("span", "w-name", name));
    const cells = el("div", "w-cells chain");
    value._list.forEach((x, i) => {
      if (i) cells.appendChild(el("span", "w-arrow", "→"));
      const t = el("span", "w-tile", label(x));
      if (i === 0) t.classList.add("at");
      cells.appendChild(t);
    });
    cells.appendChild(el("span", "w-arrow", value._loops ? "↺" : value._list.length ? "→ None" : "None"));
    wrap.appendChild(cells);
    if (hot) wrap.classList.add("hot");
    return wrap;
  }

  function drawPairs(name, entries, hot) {
    const wrap = el("div", "w-block");
    wrap.appendChild(el("span", "w-name", name));
    const box = el("div", "w-pairs");
    for (const e of entries) box.appendChild(el("span", "w-pair", e));
    if (!entries.length) box.appendChild(el("span", "w-empty", "empty"));
    wrap.appendChild(box);
    if (hot) wrap.classList.add("hot");
    return wrap;
  }

  // source: a problem slug (loads walks/<slug>.json) or walkthrough data already in hand (your own code).
  window.mountWalk = async function (box, source, opts = {}) {
    let data = source;
    if (typeof source === "string") {
      try {
        const res = await fetch("walks/" + source + ".json");
        if (!res.ok) throw new Error();
        data = await res.json();
      } catch (_) { box.hidden = true; return; }
    }
    if (box._unmount) box._unmount();
    box.hidden = false;
    box.textContent = "";

    const head = el("div", "section-head");
    head.appendChild(el(opts.level || "h2", "", opts.title || "Walkthrough"));
    head.appendChild(el("span", "small mono w-call", data.call.split("\n").join("; ")));
    box.appendChild(head);
    if (opts.lead) box.appendChild(el("p", "small", opts.lead));

    const run = el("div", "w-run");
    const left = el("div", "w-left"), right = el("div", "w-right");
    const code = el("ol", "code w-code");
    data.code.forEach((line) => code.appendChild(el("li", "", line || " ")));
    const note = el("p", "w-note");
    left.append(code, note);
    const stage = el("div", "w-stage");
    const plane = el("div", "w-plane");
    stage.appendChild(plane);
    const scalars = el("div", "w-scalars");
    right.append(stage, scalars);
    run.append(left, right);
    box.appendChild(run);

    const bar = el("div", "w-bar");
    const back = el("button", "btn", "Back"), play = el("button", "btn primary", "Play"), next = el("button", "btn", "Next");
    [back, play, next].forEach((b) => (b.type = "button"));
    const slider = el("input"); slider.type = "range"; slider.min = 0; slider.max = data.steps.length - 1; slider.value = 0;
    slider.setAttribute("aria-label", "Step");
    const speed = el("select");
    for (const [ms, t] of [[1100, "Slow"], [600, "Normal"], [250, "Fast"]]) { const o = el("option", "", t); o.value = ms; speed.appendChild(o); }
    speed.value = 600;
    speed.setAttribute("aria-label", "Speed");
    const count = el("span", "small mono w-count");
    bar.append(back, play, next, slider, speed, count);
    box.appendChild(bar);

    let at = 0, timer = null;
    const pointerOf = data.pointers || {};

    function render() {
      const s = data.steps[at], prev = data.steps[at - 1];
      [...code.children].forEach((li, i) => li.classList.toggle("now", i + 1 === s.line));
      const now = code.children[s.line - 1];
      if (now) code.scrollTop = now.offsetTop - code.clientHeight / 2;
      let text = data.notes[s.line] || "";
      if (s.d > 1) text = `${text ? text + " " : ""}Inside ${s.fn}, ${s.d} calls deep.`;
      if ("ret" in s) text = `${s.fn} returns ${s.ret}.` + (data.notes[s.line] ? " " + data.notes[s.line] : "");
      const last = at === data.steps.length - 1;
      if (last && data.stopped) text = `Your code stopped here with ${data.stopped}.`;
      if (last && data.cut) text = `That's the first ${data.steps.length} steps. If your code should have finished by now, look for a loop that never ends; otherwise try a smaller test case.`;
      note.textContent = text || "\u00a0";
      count.textContent = `Step ${at + 1} of ${data.steps.length}` + (last && !data.stopped && !data.cut ? ` · answer ${data.answer}` : "");
      slider.value = at;

      plane.textContent = ""; scalars.textContent = "";
      const changed = (n) => prev && JSON.stringify(prev.v[n]) !== JSON.stringify(s.v[n]);
      // Tree pointers: other tree-valued names mark nodes on the biggest tree.
      const trees = data.watch.filter((n) => s.v[n] && kind(s.v[n]) === "tree");
      const mainTree = trees.sort((a, b) => s.v[b]._tree.length - s.v[a]._tree.length)[0];
      for (const name of data.watch) {
        if (!(name in s.v)) continue;
        const v = s.v[name];
        const pointedAt = Object.values(pointerOf).includes(name);
        // A string that a pointer indexes into draws as a row of characters.
        const k = typeof v === "string" && pointedAt ? "row" : kind(v);
        if (Object.keys(pointerOf).some((p) => p === name || p.split(",").includes(name))) {
          if (isScalar(v)) { scalars.appendChild(el("span", "pair" + (changed(name) ? " hit" : ""), `${name} = ${s.t[name]}`)); continue; }
        }
        if (k === "scalar") { scalars.appendChild(el("span", "pair" + (changed(name) ? " hit" : ""), `${name} = ${s.t[name]}`)); continue; }
        if (k === "tree" && name !== mainTree) { scalars.appendChild(el("span", "pair" + (changed(name) ? " hit" : ""), `${name} = ${s.t[name]}`)); continue; }
        if (k === "row") {
          const flags = Object.entries(pointerOf).filter(([p, arr]) => arr === name && !p.includes(",") && Number.isInteger(s.v[p])).map(([p]) => ({ name: p, at: s.v[p] }));
          const items = typeof v === "string" ? [...v] : v;
          const before = prev && (typeof prev.v[name] === "string" ? [...prev.v[name]] : prev.v[name]);
          plane.appendChild(drawRow(name, items, flags, changed(name), before));
        } else if (k === "grid") {
          const pair = Object.entries(pointerOf).find(([p, arr]) => arr === name && p.includes(","));
          let flag = null;
          if (pair) { const [a, b] = pair[0].split(","); if (Number.isInteger(s.v[a]) && Number.isInteger(s.v[b])) flag = { name: pair[0], r: s.v[a], c: s.v[b] }; }
          plane.appendChild(drawGrid(name, v, flag, changed(name)));
        } else if (k === "tree") {
          const markers = trees.filter((n) => n !== name && s.v[n]._tree.length).map((n) => ({ name: n, val: s.v[n]._tree[0] }));
          plane.appendChild(drawTree(name, v._tree, markers, changed(name)));
        } else if (k === "chain") {
          plane.appendChild(drawChain(name, v, changed(name)));
        } else if (k === "map") {
          plane.appendChild(drawPairs(name, v._map.map(([key, x]) => `${key}: ${label(x)}`), changed(name)));
        } else if (k === "set") {
          plane.appendChild(drawPairs(name, v._set.map(label), changed(name)));
        } else {
          plane.appendChild(drawPairs(name, v.map(label), changed(name)));
        }
      }
      // Shrink the picture to fit the stage.
      plane.style.setProperty("--fit", 1);
      const fit = Math.min(1, (stage.clientWidth - 24) / Math.max(1, plane.scrollWidth));
      plane.style.setProperty("--fit", fit.toFixed(3));
    }
    const go = (i) => { at = Math.max(0, Math.min(data.steps.length - 1, i)); render(); };
    const stop = () => { clearInterval(timer); timer = null; play.textContent = "Play"; };
    const start = () => {
      if (at === data.steps.length - 1) go(0);
      play.textContent = "Pause";
      timer = setInterval(() => { if (at >= data.steps.length - 1) stop(); else go(at + 1); }, Number(speed.value));
    };
    play.addEventListener("click", () => (timer ? stop() : start()));
    back.addEventListener("click", () => { stop(); go(at - 1); });
    next.addEventListener("click", () => { stop(); go(at + 1); });
    slider.addEventListener("input", () => { stop(); go(Number(slider.value)); });
    speed.addEventListener("change", () => { if (timer) { stop(); start(); } });
    box.addEventListener("keydown", (e) => {
      if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT" && e.target.type !== "range") return;
      if (e.key === "ArrowRight") { e.preventDefault(); stop(); go(at + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); stop(); go(at - 1); }
    });
    addEventListener("resize", render);
    box._unmount = () => { stop(); removeEventListener("resize", render); };
    render();
  };
})();
