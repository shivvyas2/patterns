/* Fills in the sidebar that the build stamps into every app page (tools/shell.html): who you are, your
   countdown and today's plan, Log in or Log out, the light/dark switch and the menu on narrow screens. */
(function () {
  const $ = (id) => document.getElementById(id);
  const S = window.Site;
  if (!$("side") || !S) return;

  const initials = (name) => (name || "?").trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "?";

  function todayPlan(profile) {
    const P = window.PROBLEMS;
    if (!window.Plan || !P || !profile) return null;
    const today = S.dayKey();
    const solvedToday = new Set(S.activity().filter((e) => e.type === "solve" && e.day === today).map((e) => e.slug));
    const solved = S.solved();
    return window.Plan.buildPlan({ goal: profile, problems: P.problems, patterns: P.patterns, solved, solvedToday, units: (window.COURSE && window.COURSE.units) || [], unitsDone: new Set(Object.entries(window.Site.courseProgress()).filter(([, u]) => window.Site.unitDone(u)).map(([k]) => k)) });
  }

  // The buttons keep their icon: only the words change, and the tooltip names them when the sidebar is folded.
  const label = (button, text, full = text) => {
    button.querySelector("span").textContent = text;
    button.title = full; button.setAttribute("aria-label", full);
  };

  function draw() {
    const profile = S.profile();
    const sync = window.Sync ? window.Sync.state() : {};
    $("who-name").textContent = (profile && profile.name) || (sync.email ? sync.email.split("@")[0] : "Guest");
    $("who-sub").textContent = sync.signedIn ? (sync.email || "Signed in") : "Not signed in";
    const face = $("who-avatar");
    if (profile && profile.avatar && window.Avatars) {
      face.innerHTML = window.Avatars.svg(profile.avatar, { size: 38 });
      face.classList.add("drawn");
    } else {
      face.classList.remove("drawn");
      face.textContent = initials($("who-name").textContent);
      face.style.background = (profile && profile.color) || "var(--lime)";
    }

    const card = $("goal-card");
    card.textContent = "";
    const days = profile && window.Plan ? window.Plan.daysUntil(profile.interview_date) : null;
    if (days == null || days < 0) {
      card.append(Object.assign(document.createElement("span"), { textContent: profile && profile.list ? "No interview date yet." : "No goal yet." }));
    } else {
      const big = document.createElement("b");
      big.textContent = days === 0 ? "Today" : `${days} day${days === 1 ? "" : "s"}`;
      card.append(big, Object.assign(document.createElement("span"), { textContent: days === 0 ? "Your interview is today. Good luck." : "until your interview" }));
    }
    const plan = todayPlan(profile);
    if (plan && plan.days[0]) {
      const d = plan.days[0], left = d.problems.filter((p) => !p.done).length;
      const line = d.kind === "review" ? "Today: review day" : d.kind === "light" ? "Today: rest and light review"
        : left ? `Today: ${left} thing${left === 1 ? "" : "s"} left` : "Today's plan: done";
      card.append(Object.assign(document.createElement("span"), { textContent: line }));
    }
    const link = Object.assign(document.createElement("a"), { href: profile && profile.list ? "home.html#plan" : "profile.html",
      textContent: profile && profile.list ? "See your plan" : "Set your goal" });
    card.append(link);

    const auth = $("auth-link");
    if (sync.signedIn) { label(auth, "Log out"); auth.href = "#"; auth.onclick = async (e) => {
      e.preventDefault();
      const force = auth.dataset.force === "1";
      label(auth, "Saving…");
      const r = await window.Sync.signOut({ force });
      if (r === "unsaved") { auth.dataset.force = "1"; label(auth, "Couldn't save. Log out anyway?"); return; }
      location.href = "index.html";
    }; }
    else { label(auth, "Log in"); auth.href = "login.html"; auth.onclick = null; }
  }

  // Light/dark: the same saved choice as the old header button (which is still on some pages, hidden).
  function lookLabel() {
    const dark = document.documentElement.getAttribute("data-look") === "dark";
    label($("look-side"), dark ? "Light" : "Dark", dark ? "Switch to light" : "Switch to dark");
  }
  $("look-side").addEventListener("click", () => {
    const old = $("look");
    if (old) old.click();
    else {
      const next = document.documentElement.getAttribute("data-look") === "dark" ? "light" : "dark";
      try { localStorage.setItem("round1-look", next); } catch (_) { /* storage may be off */ }
      document.documentElement.setAttribute("data-look", next);
    }
    lookLabel();
  });
  new MutationObserver(lookLabel).observe(document.documentElement, { attributes: true, attributeFilter: ["data-look"] });

  // Desktop: collapse the sidebar to an icon rail, remembered in this browser.
  const MIN_KEY = "sheetcode-side-min";
  const setMin = (on) => {
    document.body.classList.toggle("side-collapsed", on);
    $("side-min").setAttribute("aria-pressed", String(on));
    const name = on ? "Expand the menu" : "Collapse the menu";
    $("side-min").setAttribute("aria-label", name); $("side-min").title = name;
    for (const a of document.querySelectorAll(".side-nav a")) a.title = on ? a.textContent.trim() : "";
  };
  setMin(document.body.classList.contains("side-collapsed")); // the script in shell.html read the saved choice
  $("side-min").addEventListener("click", () => {
    const on = !document.body.classList.contains("side-collapsed");
    try { localStorage.setItem(MIN_KEY, on ? "1" : "0"); } catch (_) { /* storage off */ }
    setMin(on);
  });

  const openMenu = (open) => {
    $("side").classList.toggle("open", open);
    $("side-toggle").setAttribute("aria-expanded", String(open));
    $("side-toggle").textContent = open ? "Close" : "Menu";
  };
  $("side-toggle").addEventListener("click", () => openMenu(!$("side").classList.contains("open")));
  $("side").addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $("side").classList.contains("open")) { openMenu(false); $("side-toggle").focus(); }
  });

  window.addEventListener("sheetcode:changed", draw);
  if (window.Sync) window.Sync.onChange(draw);
  draw();
  lookLabel();
  window.Shell = { draw };
})();
