/* Your study plan, worked out from your goal: interview date, which list, minutes a day.

   The plan is never stored. It is recomputed from today, your goal and what you've solved, every time a page
   shows it. So it adapts by itself: solve ahead and later days move up; miss a day and the rest are spread
   over the days you have left. Only the goal is saved (and synced).

   Order: the list's problems that you haven't solved, pattern by pattern in the site's teaching order, easier
   first inside each pattern, because each pattern's easy problem teaches the idea its harder ones use.
   Each problem costs an estimated number of minutes by difficulty. A day takes problems in order until its
   minutes run out (always at least one, so a big problem still gets a day). Every seventh day is a review
   day: flashcards and two problems you've already solved, no new ones. The day before the interview is
   left light.

   If the problems don't fit before the date at your pace, the plan says how many minutes a day would fit them
   (it never quietly drops problems). */
(function () {
  const MINUTES = { Easy: 20, Medium: 35, Hard: 50 };
  const UNIT_MINUTES = 25; // a course part: the video, the quiz and the assignment
  const REVIEW_EVERY = 7; // every 7th day is a review day
  const LISTS = { b75: "Blind 75", nc150: "NeetCode 150", all: "All 100" };
  const DAY = 86400000;

  const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const atNoon = (key) => { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d, 12); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  function daysUntil(dateKey, today = new Date()) {
    if (!dateKey) return null;
    return Math.round((atNoon(dateKey) - atNoon(dayKey(today))) / DAY);
  }

  // The list's problems, in teaching order: pattern order, then Easy → Medium → Hard, then the site's order.
  function queue(problems, patterns, list) {
    const patternAt = Object.fromEntries(patterns.map((p, i) => [p.id, i]));
    const level = { Easy: 0, Medium: 1, Hard: 2 };
    return problems
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => list === "all" || (p.lists || []).includes(list))
      .sort((a, b) => (patternAt[a.p.pattern] - patternAt[b.p.pattern]) || (level[a.p.difficulty] - level[b.p.difficulty]) || (a.i - b.i))
      .map(({ p }) => p);
  }

  /* goal:   { interview_date: "2027-02-01" | "", list: "b75" | "nc150" | "all", daily_minutes: 30 }
     solved: Set of slugs solved before today; solvedToday: Set solved today (they stay in today's slots, ticked)
     Returns { days: [{ date, kind: "learn" | "review" | "light", problems: [{ slug, title, difficulty, minutes, done }] }],
               left, total, fits, needMinutes, daysLeft } */
  function buildPlan({ goal, problems, patterns, solved, solvedToday = new Set(), today = new Date(), horizon = 120,
    units = [], unitsDone = new Set() }) {
    const list = goal.list || "b75";
    const pace = Math.max(10, Number(goal.daily_minutes) || 30);
    const all = queue(problems, patterns, list);
    const left = all.filter((p) => !solved.has(p.slug) || solvedToday.has(p.slug));
    // Course parts go in front of their pattern's first problem still to do (and the basics part first of all),
    // unless that part is already done. They count as items, so they take a day's minutes like problems.
    const unitFor = Object.fromEntries(units.map((u) => [u.id, u]));
    const asItem = (u) => ({ slug: u.id, title: `Part ${u.part}: ${u.title}`, difficulty: "Course", unit: true });
    const todo = [];
    if (unitFor.basics && !unitsDone.has("basics")) todo.push(asItem(unitFor.basics));
    let lastPattern = null;
    for (const p of left) {
      if (p.pattern !== lastPattern && unitFor[p.pattern] && !unitsDone.has(p.pattern)) todo.push(asItem(unitFor[p.pattern]));
      lastPattern = p.pattern;
      todo.push(p);
    }
    const daysLeft = daysUntil(goal.interview_date, today);
    const lastDay = daysLeft != null && daysLeft > 0 ? daysLeft - 1 : null; // the day before the interview stays light
    const cost = (p) => (p.unit ? UNIT_MINUTES : MINUTES[p.difficulty] || 35);

    // Does it fit? Count the learning days before the interview and the minutes the queue needs.
    const learnDays = (n) => { let c = 0; for (let i = 0; i < n; i++) if ((i + 1) % REVIEW_EVERY !== 0) c++; return c; };
    const needTotal = todo.reduce((s, p) => s + cost(p), 0);
    let fits = true, needMinutes = null;
    if (lastDay != null) {
      const avail = learnDays(lastDay);
      fits = avail > 0 && needTotal <= avail * pace;
      if (!fits) needMinutes = avail > 0 ? Math.ceil(needTotal / avail / 5) * 5 : null;
    }

    // The minutes can fit in total and still not fit day by day: two 35-minute problems don't share a 60-minute day,
    // so 25 minutes of it go unused. Fill the days one by one to find out.
    const packs = () => {
      let day = 1, used = 0;
      for (const p of todo) {
        if (used && used + cost(p) > pace) { day++; used = 0; }
        used += cost(p);
      }
      return day <= learnDays(lastDay);
    };

    // Too much for your pace, or it won't pack into the days: spread every problem evenly over the learning days you have (and say so), rather
    // than drop the ones past the date. Problem k goes on the learning day where its running total of minutes
    // falls, so each day carries about the same load and the last problem lands on the last learning day.
    const perDay = fits ? pace : (needMinutes || pace);
    let spread = null;
    if (lastDay != null && learnDays(lastDay) > 0 && (!fits || !packs())) {
      const avail = learnDays(lastDay);
      spread = [];
      let before = 0;
      for (const p of todo) { spread.push(Math.min(avail - 1, Math.floor((before / needTotal) * avail))); before += cost(p); }
    }
    let learnIndex = 0;
    const days = [];
    let next = 0;
    const end = lastDay != null ? Math.min(lastDay + 1, horizon) : horizon;
    for (let i = 0; i < end && (next < todo.length || lastDay != null); i++) {
      const date = dayKey(addDays(today, i));
      if (lastDay != null && i === lastDay) { days.push({ date, kind: "light", problems: [] }); continue; }
      if ((i + 1) % REVIEW_EVERY === 0) {
        const done = all.filter((p) => solved.has(p.slug)).slice(-2);
        days.push({ date, kind: "review", problems: done.map((p) => ({ slug: p.slug, title: p.title, difficulty: p.difficulty, minutes: cost(p), done: false })) });
        continue;
      }
      const day = { date, kind: "learn", problems: [] };
      let used = 0;
      const takeNext = () => spread ? spread[next] === learnIndex : (day.problems.length === 0 || used + cost(todo[next]) <= perDay);
      while (next < todo.length && takeNext()) {
        const p = todo[next++];
        used += cost(p);
        day.problems.push({ slug: p.slug, title: p.title, difficulty: p.difficulty, minutes: cost(p), unit: !!p.unit, done: !p.unit && solvedToday.has(p.slug) && i === 0 });
      }
      learnIndex++;
      if (!day.problems.length) {
        if (lastDay == null) break;
        // Everything is learned before the date: the remaining days go to practice on what you've solved.
        const done = all.filter((p) => solved.has(p.slug) || solvedToday.has(p.slug));
        const pick = done.slice((i * 2) % Math.max(1, done.length)).concat(done).slice(0, 2);
        days.push({ date, kind: "review", problems: pick.map((p) => ({ slug: p.slug, title: p.title, difficulty: p.difficulty, minutes: cost(p), done: false })) });
        continue;
      }
      days.push(day);
    }
    return { days, left: todo.filter((p) => !p.unit).length - [...solvedToday].filter((s) => todo.some((p) => p.slug === s)).length, partsLeft: todo.filter((p) => p.unit).length,
      total: all.length, fits, needMinutes, daysLeft, listName: LISTS[list] || list, pace, perDay };
  }

  window.Plan = { buildPlan, daysUntil, dayKey, LISTS, MINUTES };
})();
