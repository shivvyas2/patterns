/* What each role's interviews tend to look like, what to know, and hands-on tasks to try.

   Rules for this file: rounds are what's common for the role, never a claim about one company (company facts live in
   prep-data.js, with links). Resources are free to read, official docs first. Every task is original. */
(function () {
  const KIND = {
    coding: { title: "Coding problem", what: "One or two LeetCode-style problems in a shared editor, often with no autocomplete and sometimes no Run button.",
      tests: "Picking the right idea, clean code, testing it by hand and knowing the cost.", go: ["Run a mock interview", "#mock"] },
    people: { title: "Behavioural", what: "Questions about things you've really done, with follow-ups.",
      tests: "What you did yourself, how you work with people, and what changed because of it.", go: ["Write your stories", "#stories"] },
  };
  const round = (title, what, tests, go) => ({ title, what, tests, go });
  const hands = ["Try one below", "#hands-on"];
  const POSTS = "https://jsonplaceholder.typicode.com/posts";

  window.ROLES = [
    {
      id: "swe", name: "General software",
      rounds: [
        KIND.coding,
        round("Working in existing code", "You get code you haven't seen, and fix a bug or add to it.", "Reading before typing, finding the cause and not only the symptom, small safe changes.", hands),
        round("System design", "Design something like a link shortener on a whiteboard. More common once you have a few years' experience.", "Asking what matters, choosing simple parts, naming what breaks first.", ["Read the System Design Primer", "https://github.com/donnemartin/system-design-primer"]),
        KIND.people,
      ],
      basics: [
        ["Time and space cost, and the main data structures", "Course on this site", "course.html"],
        ["The order to learn patterns in", "NeetCode roadmap", "https://neetcode.io/roadmap"],
        ["Shell, Git and debugging tools", "MIT Missing Semester", "https://missing.csail.mit.edu/"],
        ["How the whole process works, from résumé to offer", "Tech Interview Handbook", "https://www.techinterviewhandbook.org/"],
      ],
      tasks: [
        { id: "swe-fix", kind: "fix", minutes: 20, title: "The visits counter", lang: "Python",
          brief: "It should return each user's latest visit, leaving out visits before time 100. It crashes on some inputs, and gives wrong answers when it's called twice. Find out why, then fix it.",
          code: `def last_visits(events, seen={}):
    for user, time in events:
        if user not in seen or time > seen[user]:
            seen[user] = time
    for user in seen:
        if seen[user] < 100:
            del seen[user]
    return seen`,
          answers: ["`seen={}` is made once and shared, so the second call starts with the first call's users. Use `None` and make a new dict inside.",
            "Deleting while looping over the dict raises an error. Build a new dict of the ones to keep.",
            "Then say how you'd test it: two calls in a row, an old visit, and no events at all."] },
        { id: "swe-build", kind: "build", minutes: 60, title: "A command-line expense tracker", lang: "Any language",
          brief: "Build a small program that adds an expense, lists them and shows the total for each category. Save to a file so they're still there next time.",
          done: ["It works from the first run, when the file doesn't exist yet", "A bad amount gets a clear message, not a crash", "Reading, working out and printing are separate", "There are tests for the totals", "You can say what you'd do for a million expenses"] },
      ],
    },
    {
      id: "ios", name: "iOS",
      rounds: [
        KIND.coding,
        round("Build in Xcode", "Build a small screen in 45 to 90 minutes: load a list, show it, open a detail. Usually Apple's own frameworks only.", "A working slice early, loading and error states, readable Swift, talking as you go.", hands),
        round("Fix a project in Xcode", "Open a small app you haven't seen, then find a bug, tidy a class or add a feature.", "Using the debugger, memory and threads, and explaining the cause.", hands),
        round("App design", "Design a feature such as an offline photo feed: screens, data, caching and syncing.", "Clear layers, what happens with no network, what you'd test.", ["Read Apple's app development tutorials", "https://developer.apple.com/tutorials/app-dev-training"]),
        KIND.people,
      ],
      basics: [
        ["Swift itself: values and references, optionals, protocols", "The Swift Programming Language", "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/"],
        ["Memory: strong, weak and retain cycles", "Swift book, ARC chapter", "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/automaticreferencecounting/"],
        ["async/await, actors and the main actor", "Swift book, Concurrency chapter", "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/"],
        ["SwiftUI views and state", "Apple's SwiftUI tutorials", "https://developer.apple.com/tutorials/swiftui"],
        ["Breakpoints and the debugger", "Apple: Debugging in Xcode", "https://developer.apple.com/documentation/xcode/debugging"],
        ["Tests with Swift Testing", "Apple: Testing", "https://developer.apple.com/documentation/testing"],
        ["Questions to practise out loud", "Hacking with Swift", "https://www.hackingwithswift.com/interview-questions"],
      ],
      tasks: [
        { id: "ios-fix", kind: "fix", minutes: 20, title: "The feed that never loads", lang: "Swift",
          brief: "The table stays empty. Once you fix that, it crashes when you're offline, and the screen is never freed after you leave it. There are four problems.",
          code: `struct Post: Decodable { let title: String }

final class FeedModel {
    var titles: [String] = []
    var onChange: (() -> Void)?

    func load(from url: URL) {
        URLSession.shared.dataTask(with: url) { data, _, _ in
            let posts = try! JSONDecoder().decode([Post].self, from: data!)
            self.titles = posts.map(\\.title)
            self.onChange?()
        }
    }
}

final class FeedViewController: UITableViewController {
    let model = FeedModel()

    override func viewDidLoad() {
        super.viewDidLoad()
        model.onChange = { self.tableView.reloadData() }
        model.load(from: URL(string: "${POSTS}")!)
    }
}`,
          answers: ["The task is never started: it needs `.resume()`.",
            "`try!` and `data!` crash when there's no network or the reply isn't what you expect. Handle the error and show it.",
            "The reply arrives on a background thread, and UIKit must be used on the main one.",
            "The controller owns the model, the model owns the closure, and the closure owns the controller. Capture `[weak self]` to break the cycle."] },
        { id: "ios-build", kind: "build", minutes: 60, title: "A posts reader in Xcode", lang: "Swift, new Xcode project",
          brief: `Load the posts from ${POSTS} and show their titles in a list. Tapping one opens its text. Add a search field. No third-party packages.`,
          done: ["Something is on screen in the first 15 minutes", "There's a loading state, and an error state with Try again", "Search ignores upper and lower case", "The networking can be swapped for a fake one in a test", "It works in dark mode, with large text and with VoiceOver"] },
      ],
    },
    {
      id: "android", name: "Android",
      rounds: [
        KIND.coding,
        round("Build in Android Studio", "Build a small screen that loads and shows data, usually in Kotlin.", "A working slice early, state that survives rotation, loading and error states.", hands),
        round("Fix a project", "Open a small app you haven't seen, then find a bug or add a feature.", "Lifecycle, coroutines and explaining the cause.", hands),
        round("App design", "Design a feature that also works offline: screens, data, caching and syncing.", "Clear layers and one source of truth for the data.", ["Read Google's guide to app architecture", "https://developer.android.com/topic/architecture"]),
        KIND.people,
      ],
      basics: [
        ["Kotlin and Compose from the start", "Android Basics with Compose", "https://developer.android.com/courses/android-basics-compose/course"],
        ["Coroutines and scopes", "Android: Kotlin coroutines", "https://developer.android.com/kotlin/coroutines"],
        ["What happens on rotation and in the background", "Android: Lifecycle", "https://developer.android.com/topic/libraries/architecture/lifecycle"],
        ["State in Compose", "Android: State and Compose", "https://developer.android.com/develop/ui/compose/state"],
        ["The debugger", "Android Studio: Debug your app", "https://developer.android.com/studio/debug"],
      ],
      tasks: [
        { id: "android-fix", kind: "fix", minutes: 20, title: "The feed that forgets", lang: "Kotlin",
          brief: "It sometimes crashes, loads everything again when you rotate the phone, and shows nothing at all when you're offline. Find the causes.",
          code: `class FeedActivity : ComponentActivity() {
    private val api = PostsApi()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        GlobalScope.launch {
            val posts = api.getPosts()
            setContent { PostList(posts) }
        }
    }
}`,
          answers: ["`GlobalScope` keeps running after the activity is gone, and holds on to it. Load in a ViewModel with `viewModelScope`.",
            "`setContent` is called from a background thread. Set the content straight away, and let it follow the state.",
            "Rotation makes a new activity, so the posts load again. A ViewModel survives that.",
            "A failed request is never caught, and there's no loading or error state to show."] },
        { id: "android-build", kind: "build", minutes: 60, title: "A posts reader in Android Studio", lang: "Kotlin, new project",
          brief: `Load the posts from ${POSTS} and show their titles in a list. Tapping one opens its text. Add a search field.`,
          done: ["Something is on screen in the first 15 minutes", "Rotating keeps the list and the search text", "There's a loading state, and an error state with Try again", "The networking can be swapped for a fake one in a test", "It works in dark theme, with large text and with TalkBack"] },
      ],
    },
    {
      id: "web", name: "Front end",
      rounds: [
        KIND.coding,
        round("Build a component", "Build something like an autocomplete, tabs or a data table in 45 to 90 minutes, sometimes without a framework.", "It works with a keyboard, handles slow and failed requests, and the code is easy to follow.", hands),
        round("JavaScript in depth", "Write or explain things like debounce, promises, closures and the event loop.", "Knowing the language under the framework.", ["Read javascript.info", "https://javascript.info/"]),
        round("Front-end design", "Design a feed or a chat page: components, data, loading and speed.", "Where state lives, accessibility, what makes it fast.", ["Read about Web Vitals", "https://web.dev/articles/vitals"]),
        KIND.people,
      ],
      basics: [
        ["HTML, CSS and JavaScript from the start", "MDN: Learn web development", "https://developer.mozilla.org/en-US/docs/Learn_web_development"],
        ["The event loop", "javascript.info", "https://javascript.info/event-loop"],
        ["React, if the job uses it", "react.dev", "https://react.dev/learn"],
        ["Accessibility", "web.dev: Learn accessibility", "https://web.dev/learn/accessibility"],
        ["How a combobox should behave", "W3C patterns", "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/"],
        ["Debugging in the browser", "Chrome DevTools", "https://developer.chrome.com/docs/devtools/javascript"],
      ],
      tasks: [
        { id: "web-fix", kind: "fix", minutes: 20, title: "The search box that shows old results", lang: "JavaScript",
          brief: "Type quickly and you sometimes get results for something you typed earlier. There are more problems than that one. How many can you find?",
          code: `input.addEventListener("input", async () => {
  const res = await fetch("/search?q=" + input.value);
  const items = await res.json();
  list.innerHTML = items.map((i) => "<li>" + i.name + "</li>").join("");
});`,
          answers: ["Replies can arrive out of order, so an old one can overwrite a newer one. Cancel the last request with `AbortController`, or ignore replies that aren't the latest.",
            "`innerHTML` runs any HTML inside a name. Use `textContent`.",
            "The text isn't encoded, so `&` or `#` breaks the address. Use `encodeURIComponent`.",
            "Every key press sends a request. Wait until typing pauses.",
            "A failed request does nothing visible. `fetch` doesn't throw on a 500, so check `res.ok`."] },
        { id: "web-build", kind: "build", minutes: 60, title: "An autocomplete", lang: "Plain JavaScript or your framework",
          brief: `Build a search field that suggests post titles from ${POSTS} as you type. Choosing one fills the field.`,
          done: ["Arrow keys, Enter and Escape all work", "It waits until typing pauses", "Old replies never replace newer ones", "It says when it's loading, failed or found nothing", "A screen reader announces the suggestions"] },
      ],
    },
    {
      id: "backend", name: "Back end",
      rounds: [
        KIND.coding,
        round("Build an API", "Build one or two endpoints with stored data, live or as a take-home.", "Checking input, clear errors, tests and sensible tables.", hands),
        round("Find the bug", "Read a function that goes wrong under load, or a slow query, and fix it.", "Transactions, two requests at once, indexes.", hands),
        round("System design", "Design something like a link shortener or a payments service.", "Rough numbers, data model, what fails and how you'd notice.", ["Read the System Design Primer", "https://github.com/donnemartin/system-design-primer"]),
        KIND.people,
      ],
      basics: [
        ["HTTP: methods, status codes, caching", "MDN: HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP"],
        ["SQL", "PostgreSQL tutorial", "https://www.postgresql.org/docs/current/tutorial.html"],
        ["Transactions running at the same time", "PostgreSQL: Transaction isolation", "https://www.postgresql.org/docs/current/transaction-iso.html"],
        ["Indexes and slow queries", "Use The Index, Luke", "https://use-the-index-luke.com/"],
        ["Running systems that stay up", "Google's SRE books", "https://sre.google/books/"],
        ["Timeouts, retries and queues", "Amazon Builders' Library", "https://aws.amazon.com/builders-library/"],
      ],
      tasks: [
        { id: "backend-fix", kind: "fix", minutes: 20, title: "The transfer that loses money", lang: "Python and SQL",
          brief: "Each transfer looks right on its own, but some accounts end up with the wrong balance. Find everything that could go wrong.",
          code: `def transfer(db, source, target, amount):
    row = db.execute("SELECT balance FROM accounts WHERE id = " + source).fetchone()
    if row[0] >= amount:
        db.execute("UPDATE accounts SET balance = ? WHERE id = ?", (row[0] - amount, source))
        db.execute("UPDATE accounts SET balance = balance + ? WHERE id = ?", (amount, target))
        db.commit()`,
          answers: ["Two transfers at once can read the same balance, and the second write wipes out the first. Lock the row, or take the money in one `UPDATE` that also checks the balance.",
            "A negative amount moves money the wrong way.",
            "The first query is built by joining strings, so it's open to SQL injection.",
            "If the second update fails, nothing rolls the first one back, and a target that doesn't exist loses the money silently.",
            "If the caller tries again after a timeout, it pays twice. Accept a key that makes a repeat harmless."] },
        { id: "backend-build", kind: "build", minutes: 60, title: "A link shortener API", lang: "Your own stack",
          brief: "Two endpoints: one takes a long address and returns a short code, the other redirects a code to its address and counts the visit.",
          done: ["A bad address gets a 400 with a clear message, and an unknown code gets a 404", "Links are still there after a restart", "Two visits at the same moment are both counted", "There's a test for each endpoint", "You can say what you'd change for 1,000 visits a second"] },
      ],
    },
  ];
})();
