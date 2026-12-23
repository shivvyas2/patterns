/* A mock interview on the problem page: a clock, which problem you're on, and the help put away.
   prep.html starts one by saving { company, minutes, startedAt, endAt, slugs } under Prep's MOCK_KEY. */
(function () {
  const { $, el, read, write, activity } = window.Site;
  const KEY = "sheetcode-mock.v1", DONE_KEY = "sheetcode-mocks.v1";
  const mock = read(KEY, null);
  const slug = new URLSearchParams(location.search).get("p");
  const at = mock ? mock.slugs.indexOf(slug) : -1;
  if (at < 0 || !$("split")) return;

  // No ideas, videos or solution until it's over, and nothing that names the pattern.
  document.body.classList.add("mock");

  const bar = el("div", "mock-bar"), clock = el("b", "mock-clock");
  clock.setAttribute("role", "timer");
  bar.append(clock, el("span", "", `Problem ${at + 1} of ${mock.slugs.length}`));
  const step = (to, text) => { const a = el("a", "btn", text); a.href = "problem.html?p=" + mock.slugs[to]; bar.append(a); };
  if (at > 0) step(at - 1, "Previous");
  if (at < mock.slugs.length - 1) step(at + 1, "Next problem");
  const finish = el("button", "btn primary", "Finish");
  finish.type = "button";
  finish.addEventListener("click", () => {
    const now = Date.now();
    const solved = mock.slugs.filter((s) => activity().some((e) => e.type === "solve" && e.slug === s && e.t >= mock.startedAt));
    write(DONE_KEY, [...read(DONE_KEY, []), { ...mock, finishedAt: now, solved }].slice(-50));
    localStorage.removeItem(KEY);
    location.href = "prep.html#mock";
  });
  bar.append(finish);
  document.querySelector(".work-head").after(bar);

  function tick() {
    const left = Math.round((mock.endAt - Date.now()) / 1000), t = Math.abs(left);
    clock.textContent = `${left < 0 ? "+" : ""}${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
    clock.classList.toggle("over", left < 0);
    clock.title = left < 0 ? "Over time" : "Time left";
  }
  tick();
  setInterval(tick, 1000);
})();
