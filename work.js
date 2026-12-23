/* The problem page's workspace: tabs on the left, code on the right, a divider you can drag between them, and a
   Problem | Code switch where there's only room for one. Layout only: problem.html fills it in. */
(function () {
  const $ = (id) => document.getElementById(id);
  const split = $("split"), divider = $("divider");
  if (!split) return;

  // Things that measure their own box (the 3D walkthrough, the code editors) are told when it changed.
  const remeasure = () => {
    window.dispatchEvent(new Event("resize"));
    for (const id of ["editor", "scratch"]) if ($(id)._cm) $(id)._cm.requestMeasure();
  };

  /** Makes a tab list work: pick(name) shows that tab's panel and hides the rest. Arrow keys move between tabs. */
  function tabs(list, onPick) {
    const all = [...list.querySelectorAll('[role="tab"]')];
    const pick = (name) => {
      for (const t of all) {
        const on = t.dataset.tab === name;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        $(t.getAttribute("aria-controls")).hidden = !on;
      }
      if (onPick) onPick(name);
      remeasure();
    };
    for (const t of all) t.addEventListener("click", () => pick(t.dataset.tab));
    list.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const shown = all.filter((t) => !t.hidden), next = shown[(shown.indexOf(e.target) + step + shown.length) % shown.length];
      e.preventDefault(); pick(next.dataset.tab); next.focus();
    });
    return pick;
  }
  const pickTab = tabs($("work-tabs"), () => { $("pane-body").scrollTop = 0; });

  function show(side) {
    split.dataset.show = side;
    for (const b of $("side-switch").children) b.setAttribute("aria-pressed", String(b.dataset.side === side));
    remeasure();
  }
  for (const b of $("side-switch").children) b.addEventListener("click", () => show(b.dataset.side));

  // The divider: drag it, use the arrow keys, or double-click to go back to the middle. Remembered in this browser.
  const KEY = "sheetcode-split", MIN = 28, MAX = 68, START = 46;
  const saved = () => { try { return Number(localStorage.getItem(KEY)) || START; } catch (_) { return START; } };
  let at = START;
  function setSplit(percent, keep) {
    at = Math.min(MAX, Math.max(MIN, percent));
    split.style.setProperty("--left", at + "%");
    divider.setAttribute("aria-valuenow", String(Math.round(at)));
    if (keep) { try { localStorage.setItem(KEY, at.toFixed(1)); } catch (_) { /* storage off */ } }
    remeasure();
  }
  divider.addEventListener("pointerdown", (e) => {
    e.preventDefault(); divider.focus();
    divider.setPointerCapture(e.pointerId);
    document.body.classList.add("dragging"); // the video would swallow the pointer otherwise
  });
  divider.addEventListener("pointermove", (e) => {
    if (!divider.hasPointerCapture(e.pointerId)) return;
    const box = split.getBoundingClientRect();
    setSplit(((e.clientX - box.left) / box.width) * 100);
  });
  divider.addEventListener("lostpointercapture", () => { document.body.classList.remove("dragging"); setSplit(at, true); });
  divider.addEventListener("dblclick", () => setSplit(START, true));
  divider.addEventListener("keydown", (e) => {
    const to = { ArrowLeft: at - 2, ArrowRight: at + 2, Home: MIN, End: MAX }[e.key];
    if (to == null) return;
    e.preventDefault(); setSplit(to, true);
  });
  setSplit(saved());
  // Folding the sidebar changes the width too, without a window resize.
  new MutationObserver(remeasure).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  if (document.fonts) document.fonts.ready.then(remeasure);

  window.Work = { tabs, pickTab, show };
})();
