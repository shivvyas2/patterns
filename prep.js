/* Interview prep: picks the problems for a mock interview, and adds mocks and stories to the day-by-day plan.
   No page and no storage in here: everything comes in as arguments, so it can be tested without a browser. */
(function () {
  const MINUTES = window.Plan.MINUTES;
  const DAY = 86400000;
  const LENGTHS = [45, 60, 90];

  const company = (id) => window.COMPANIES.list.find((c) => c.id === id) || null;

  /* Everything the score can use, for one problem:
       focus      0 to 1: how much this company's mix leans on the pattern
       weak       0 to 1: the share of the pattern's problems you haven't solved
       daysSince  days since you last solved this problem, or null if you never have */
  function facts(problem, { company, problems, solved, activity, now }) {
    const mates = problems.filter((p) => p.pattern === problem.pattern);
    const last = activity.filter((e) => e.type === "solve" && e.slug === problem.slug).reduce((t, e) => Math.max(t, e.t), 0);
    return {
      focus: company.focus[problem.pattern] ?? window.COMPANIES.BASE,
      weak: mates.filter((p) => !solved.has(p.slug)).length / mates.length,
      daysSince: last ? (now - last) / DAY : solved.has(problem.slug) ? Infinity : null,
    };
  }

  /* How much this problem belongs in your next mock interview. Higher is better. The company's focus and your weak
     spots count the same. Solved in the last two weeks: it waits. Solved before that: it can come back, a little
     behind the ones you've never done. */
  function score({ focus, weak, daysSince }) {
    const base = 0.5 * focus + 0.5 * weak;
    if (daysSince === null) return base;
    return daysSince < 14 ? base - 1 : base - 0.2;
  }

  // A small, repeatable shuffle: the same seed gives the same set, and "Another set" moves the seed on.
  function noise(text) {
    let h = 2166136261;
    for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
  }

  /* The set: best score first, as long as it fits the time left, and never two from one pattern.
     `skip` holds the slugs of the set you've just been shown. Returned easiest first, like a real interview. */
  function pickSet({ company, problems, solved, activity = [], minutes = 45, seed = "0", skip = new Set(), now = Date.now() }) {
    const ranked = problems.filter((p) => !skip.has(p.slug))
      .map((p) => { const f = facts(p, { company, problems, solved, activity, now }); return { p, f, s: score(f) + 0.15 * noise(seed + p.slug) }; })
      .sort((a, b) => b.s - a.s);
    const set = [], patterns = new Set();
    let left = minutes;
    // One Medium or Hard first: an interview made only of Easy problems is no practice.
    for (const main of [true, false]) for (const r of ranked) {
      const cost = MINUTES[r.p.difficulty];
      if (cost > left || patterns.has(r.p.pattern) || (main && (set.length || r.p.difficulty === "Easy"))) continue;
      set.push({ slug: r.p.slug, title: r.p.title, difficulty: r.p.difficulty, pattern: r.p.pattern, minutes: cost, ...r.f });
      patterns.add(r.p.pattern); left -= cost;
    }
    return set.sort((a, b) => a.minutes - b.minutes);
  }

  const role = (id) => window.ROLES.find((r) => r.id === id) || window.ROLES[0];
  // The steps for this role: the company's own guide for it if there is one, or its general one.
  const stagesFor = (company, roleId) => (company.byRole && company.byRole[roleId]) || { guide: company.guide, stages: company.stages };

  /* Adds a `practice` item to some of the plan's days. Review days take turns: a mock interview, then a build task
     for your role. The third day of each week is for writing a story (while there are any left to write), and the
     day before is for reading them. */
  function withPractice(plan, { storiesLeft = 0, roleId } = {}) {
    let toWrite = storiesLeft, reviews = 0;
    const build = role(roleId).tasks.find((t) => t.kind === "build");
    const days = plan.days.map((d, i) => {
      if (d.kind === "review" && reviews++ % 2) return { ...d, problems: [], practice: { kind: "build", title: "Build: " + build.title, minutes: build.minutes, href: "prep.html#hands-on" } };
      if (d.kind === "review") return { ...d, problems: [], practice: { kind: "mock", title: "Mock interview", minutes: 45, href: "prep.html#mock" } };
      if (d.kind === "light") return { ...d, practice: { kind: "read", title: "Read your stories", minutes: 10, href: "prep.html#stories" } };
      if (i % 7 === 2 && toWrite > 0) { toWrite--; return { ...d, practice: { kind: "story", title: "Write a story", minutes: 10, href: "prep.html#stories" } }; }
      return d;
    });
    return { ...plan, days };
  }

  // Stories: { [prompt id]: { s, t, a, r } }. One counts as written when all four parts have something in them.
  const STORIES_KEY = "sheetcode-stories.v1";
  const written = (story) => !!story && ["s", "t", "a", "r"].every((k) => (story[k] || "").trim());
  const storiesLeft = (company, stories) => company.prompts.filter((p) => !written(stories[p.id])).length;

  window.Prep = { company, role, stagesFor, facts, score, pickSet, withPractice, written, storiesLeft, LENGTHS, STORIES_KEY, MOCK_KEY: "sheetcode-mock.v1", MOCKS_KEY: "sheetcode-mocks.v1", TASK_KEY: "sheetcode-task.v1" };
})();
