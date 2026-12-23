/* What Interview prep knows about each company.

   Rules for this file: a stage or tip states only what the company's own page says, and links to it. `checked` is
   the day someone last read those pages. `focus` is Sheetcode's own choice, never a claim about what a company asks:
   0 to 1 for each pattern, and any pattern that isn't listed counts as BASE. */
(function () {
  const HIRE = "https://www.google.com/about/careers/applications/how-we-hire/";
  const TIPS = "https://www.google.com/about/careers/applications/interview-tips";
  const STUDENTS = "https://www.google.com/about/careers/applications/stories/applying-to-google/";

  const SDE = "https://www.amazon.jobs/content/en/how-we-hire/sde-ii-interview-prep";
  const FEE = "https://www.amazon.jobs/content/en/how-we-hire/fee-interview-prep";
  const TOPICS = "https://www.amazon.jobs/content/en/how-we-hire/interview-prep/software-development-topics";
  const APPLE = "https://www.apple.com/careers/us/work-at-apple.html";
  const FEE_STAGES = [
    { title: "Online assessment", text: "90 minutes for two technical questions, then 20 minutes of system design scenarios and a short work style survey.", url: FEE },
    { title: "Phone screen", text: "60 minutes: half on the Leadership Principles, half on front-end coding.", url: FEE },
    { title: "Interview loop", text: "Four interviews of 55 minutes, with at least one question on front-end system design.", url: FEE },
    { title: "Outcome", text: "Within 5 business days.", url: FEE },
  ];

  // Asked the same way almost everywhere, so every company starts from these.
  const PROMPTS = [
    ["lead", "You led without being the leader", "You moved a group forward without the title."],
    ["hard", "A problem that nearly beat you", "What was hard, and what you did about it."],
    ["impact", "Something you made better", "Bring a number: before and after."],
    ["unclear", "A vague task", "How you decided what to do when nobody had spelled it out."],
    ["wrong", "A time you were wrong", "What you believed, what changed your mind, what you do now."],
    ["people", "A disagreement at work", "How you and the other person got to a decision."],
  ].map(([id, title, hint]) => ({ id, title, hint }));
  const CUSTOMER = { id: "customer", title: "Something you did for a customer", hint: "How you knew what they needed." };
  // The same stories, each with the principle it best shows. A story keeps its id, so it follows you between companies.
  const themed = (principles) => [CUSTOMER, ...PROMPTS].map((p) => ({ ...p, theme: principles[p.id] }));

  window.COMPANIES = {
    BASE: 0.4,
    list: [
      {
        id: "google", name: "Google", checked: "2026-12-23",
        focus: { graphs: 1, trees: 1, hashing: 0.9, "dp-1d": 0.7, intervals: 0.7, heap: 0.7, "binary-search": 0.7, "sliding-window": 0.7, backtracking: 0.6, "advanced-graphs": 0.6 },
        focusNote: "Google doesn't publish a list of coding topics. This mix is Sheetcode's choice: a broad base that leans on graphs, trees and hashing.",
        stages: [
          { title: "Assessments", text: "You may get the Google Hiring Assessment, about how you work, and for some roles a coding exercise.", url: HIRE },
          { title: "Recruiter calls", text: "One or two short calls about your key skills, your location preferences and the team. Your recruiter tells you your own timeline.", url: HIRE },
          { title: "Interviews", text: "Several interviews with different Googlers, by video or in person. Everyone going for a role is scored with the same rubrics. No brainteasers.", url: HIRE },
          { title: "Decision", text: "Your application and interviews are reviewed together. The whole process usually takes 6 to 8 weeks.", url: HIRE },
        ],
        tips: [
          { text: "Say your thinking out loud. Interviewers look at how you got there, not only the answer.", url: TIPS },
          { text: "Questions are left open on purpose. Ask what you need to know, and name each assumption you make.", url: TIPS },
          { text: "Practise coding on a whiteboard or in a plain document.", url: STUDENTS },
          { text: "Answer behavioural questions with one real example: situation, task, activity, result.", url: TIPS },
          { text: "AI tools aren't allowed during interviews.", url: HIRE },
        ],
        videos: [
          { title: "How to solve a Google coding interview question", url: "https://www.youtube.com/watch?v=Ti5vfu9arXQ" },
          { title: "How to prepare for Google's technical interview questions", url: "https://www.youtube.com/watch?v=we7ba0slWrc" },
          { title: "How to prepare for Google's non-technical interview questions", url: "https://www.youtube.com/watch?v=TPilhhzHTnU" },
        ],
        prompts: PROMPTS,
      },
      {
        id: "amazon", name: "Amazon", checked: "2026-12-23",
        focus: { hashing: 1, trees: 1, graphs: 0.9, "linked-list": 0.7, stack: 0.7, heap: 0.7, "binary-search": 0.7 },
        focusNote: "Amazon says to know how common data structures work and what they cost, and doesn't rank them. The weights in this mix are Sheetcode's choice.",
        guide: "SDE II",
        stages: [
          { title: "Online assessment", text: "90 minutes for two coding questions, then 20 minutes of system design scenarios and a short work style survey.", url: SDE },
          { title: "Interview loop", text: "Four interviews of 55 minutes. Expect coding, at least one system design question, and two or three questions about your past work from each interviewer.", url: SDE },
          { title: "Outcome", text: "Within 5 business days.", url: SDE },
        ],
        byRole: {
          web: { guide: "front-end engineer", stages: FEE_STAGES },
          ios: { guide: "front-end engineer (it covers native iOS and Android too)", stages: FEE_STAGES },
          android: { guide: "front-end engineer (it covers native iOS and Android too)", stages: FEE_STAGES },
        },
        tips: [
          { text: "Write code that would really run, not pseudocode. Check the edge cases and bad input.", url: SDE },
          { text: "Practise coding outside an IDE.", url: TOPICS },
          { text: "A large part of the loop is about the Leadership Principles. Have examples ready, including ones that failed.", url: SDE },
          { text: "Put numbers in your answers, and use the STAR method.", url: SDE },
          { text: "Ask your recruiter which subjects your interviews will cover.", url: TOPICS },
        ],
        videos: [
          { title: "Amazon coding sample", url: "https://www.youtube.com/watch?v=mjZpZ_wcYFg" },
          { title: "More videos, on Amazon's software topics page", url: TOPICS },
          { title: "The Leadership Principles in full", url: "https://www.amazon.jobs/content/en/our-workplace/leadership-principles" },
        ],
        prompts: themed({
          customer: "Customer Obsession", lead: "Ownership", hard: "Dive Deep", impact: "Deliver Results",
          unclear: "Bias for Action", wrong: "Are Right, A Lot", people: "Have Backbone; Disagree and Commit",
        }),
      },
      {
        id: "apple", name: "Apple", checked: "2026-12-23", focus: {},
        focusNote: "Apple doesn't publish what its interviews cover, so every pattern counts the same here and your sets follow your weak spots.",
        note: "Apple doesn't publish its interview steps. Read the job post closely and ask your recruiter which rounds you'll have. The rounds below are what's common for your role anywhere.",
        stages: [],
        tips: [
          { text: "Apple is organised by specialty, and experts lead experts. Know your own area in depth.", url: APPLE },
          { text: "Apple describes its teamwork as respectful debate. Have a story where you argued for an idea and it got better.", url: APPLE },
        ],
        videos: [{ title: "Search Apple's open roles", url: "https://jobs.apple.com/en-us/search" }],
        prompts: PROMPTS,
      },
      {
        id: "general", name: "Any company", focus: {},
        focusNote: "Every pattern counts the same here, so your sets follow your weak spots.",
        stages: [], tips: [], videos: [], prompts: PROMPTS,
      },
    ],
  };
})();
