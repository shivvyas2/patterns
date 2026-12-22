/* Runs Java solutions against a problem's recorded cases (cases/<slug>.json), in the browser.

   Java runs under CheerpJ in a hidden frame (java-host.html), started the first time you run Java on a page.
   The frame compiles your Solution.java with the real javac and calls your method once per case through the
   judge (tools/java/Judge.java, shipped as vendor/java/judge.jar). Answers are compared here, with the same
   rules as JavaScript and Python.

   Java here shares the page's thread, so a JavaScript timer can't interrupt it. The judge adds a time check to
   every loop and method of your code before compiling, and stops the case itself. If the frame still stops
   answering, it is thrown away and the next run starts a fresh one.

   JavaRunner.run(code, port, cases, { timeout, onStatus }) → { compile_error, cases: [{ ok, got, error, stdout, timeout }] } */
(function () {
  "use strict";

  let frame = null, session = null;

  function start(onStatus) {
    if (session) return session;
    onStatus && onStatus("Starting Java in your browser (the first time takes a while)…");
    frame = document.createElement("iframe");
    frame.src = "java-host.html";
    frame.title = "Java runner";
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.style.cssText = "position:fixed;left:-10000px;top:0;width:10px;height:10px;border:0;";
    document.body.appendChild(frame);
    session = new Promise((resolve, reject) => {
      frame.addEventListener("load", () => {
        const host = frame.contentWindow.SheetJava;
        if (!host) { reject(new Error("Java couldn't start.")); return; }
        host.ready.then(resolve, (err) => reject(new Error("Java couldn't start: " + (err && err.message ? err.message : err))));
      }, { once: true });
    });
    session.catch(() => reset());
    return session;
  }

  function reset() {
    if (frame) frame.remove();
    frame = null; session = null;
  }

  const within = (promise, ms) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Object.assign(new Error("timeout"), { timeout: true })), ms);
    promise.then((v) => { clearTimeout(timer); resolve(v); }, (e) => { clearTimeout(timer); reject(e); });
  });

  async function run(code, port, cases, { timeout = 6000, onStatus } = {}) {
    const report = { compile_error: null, cases: [] };
    let java;
    try { java = await within(start(onStatus), 90000); }
    catch (err) { reset(); report.compile_error = err.timeout ? "Java took too long to start. Check your connection and try again." : err.message; return report; }

    onStatus && onStatus("Compiling…");
    let messages;
    try { messages = await within(java.compile(code), 60000); }
    catch (err) { reset(); report.compile_error = "Compiling took too long. Try again."; return report; }
    if (messages) { report.compile_error = String(messages).trim(); return report; }

    onStatus && onStatus("Running…");
    for (let i = 0; i < cases.length; i++) {
      try {
        // The judge stops your loops itself after `timeout` (see Judge.tick); the outer limit is a backstop.
        const out = JSON.parse(await within(java.call(port.method, JSON.stringify(cases[i].args), port.inplace === null || port.inplace === undefined ? -1 : port.inplace, timeout), timeout + 15000));
        if (out.error === "TIME_LIMIT") {
          report.cases.push({ ok: false, got: null, stdout: out.stdout || "", timeout: true, error: `Time limit exceeded: case ${i + 1} ran for more than ${timeout / 1000} seconds. Look for a loop that never ends.` });
          break;
        }
        const row = { ok: false, got: null, error: out.error || null, stdout: out.stdout || "" };
        if (!out.error) { row.got = out.got; row.ok = window.JSRunner.same(out.got, cases[i].expected, port.order); }
        report.cases.push(row);
      } catch (err) {
        reset();  // the frame is still busy with your loop: throw it away
        report.cases.push({ ok: false, got: null, stdout: "", timeout: true,
          error: err.timeout ? `Time limit exceeded: case ${i + 1} ran for more than ${timeout / 1000} seconds. Look for a loop that never ends.` : String(err.message || err) });
        break;
      }
    }
    return report;
  }

  // Start Java early (for example when someone picks Java), so the first Run is faster.
  window.JavaRunner = { run, warm: (onStatus) => { start(onStatus).catch(() => {}); } };
})();
