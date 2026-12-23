/* Sign up to practise. Runs in <head>, before the page draws, on every page except the landing page, About, the
   log-in pages and the two trial problems. It only checks the saved "signed in" flag: the problem data is public,
   so this is a nudge to make an account, not a lock. The real check is the server's, on everything it stores. */
(function () {
  var TRIAL = { "two-sum": 1, "number-of-islands": 1 };
  var signedIn = false;
  try { signedIn = !!(JSON.parse(localStorage.getItem("sheetcode-sync.v1") || "{}").signedIn); } catch (_) { /* storage off */ }
  if (signedIn) return;
  var page = location.pathname.split("/").pop() || "index.html";
  if (page.indexOf(".") < 0) page += ".html"; // short addresses: /problems is problems.html (vercel.json)
  var slug = new URLSearchParams(location.search).get("p");
  if (page === "problem.html" && slug && TRIAL[slug]) return;
  var next = page + location.search + location.hash;
  location.replace("signup.html?next=" + encodeURIComponent(next));
})();
