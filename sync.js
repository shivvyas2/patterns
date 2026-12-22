/* Sync across devices, for people who sign in. Progress still lives in this browser first; signing in only
   adds a copy in the cloud that every device merges with.

   The auth client (vendor/auth.js, Neon Auth) loads only when someone signs in or is already signed in, so the
   site costs nothing extra for everyone else. One sync: pull the saved copy, merge it into this browser with the
   same rule as Import (nothing here is ever lost), then save the result with the version we pulled. If another
   device saved in between, the server says 409 and we go round again. */
(function () {
  const STATE_KEY = "sheetcode-sync.v1";
  const TOKEN_KEY = "sheetcode-session.v1"; // Neon Auth session token (not exported, not synced)
  const AUTH_URL = "https://ep-polished-dawn-bln8povy.neonauth.c-17.us-east-1.aws.neon.tech/neondb/auth";
  const { read, write } = window.Site;
  const state = () => read(STATE_KEY, {});
  const setState = (patch) => write(STATE_KEY, { ...state(), ...patch });
  let client = null, timer = null, running = null;
  let merging = false; // the merge's own writes aren't new progress, so they don't schedule another sync
  const listeners = new Set();
  const tell = () => listeners.forEach((fn) => fn(state()));

  function auth() {
    if (client) return Promise.resolve(client);
    return new Promise((resolve, reject) => {
      const tag = document.querySelector("script[data-auth]");
      const s = document.createElement("script");
      s.src = tag ? tag.dataset.auth : "vendor/auth.js";
      // Bearer tokens instead of Neon's cookies: those are third-party here and Safari blocks them. The session
      // token arrives in the set-auth-token header; we keep it and send it back with every auth request.
      s.onload = () => {
        client = window.SheetAuth.createAuthClient(AUTH_URL, {
          fetchOptions: {
            auth: { type: "Bearer", token: () => read(TOKEN_KEY, "") || undefined },
            onSuccess: (ctx) => { const t = ctx.response.headers.get("set-auth-token"); if (t) write(TOKEN_KEY, t); },
          },
        });
        resolve(client);
      };
      s.onerror = () => reject(new Error("Couldn't load sign-in. Check your connection."));
      document.head.appendChild(s);
    });
  }

  async function call(method, token, body) {
    const res = await fetch("/api/progress", {
      method,
      headers: { authorization: "Bearer " + token, ...(body ? { "content-type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const out = await res.json().catch(() => ({}));
    return { status: res.status, ...out };
  }

  async function syncNow() {
    if (running) return running;
    running = (async () => {
      const c = await auth();
      const session = await c.getSession();
      const token = session && session.data && session.data.session && session.data.session.token; // a JWT (set-auth-jwt)
      if (!token) { setState({ signedIn: false, error: null }); tell(); return "signed-out"; }
      for (let attempt = 0; attempt < 3; attempt++) {
        const got = await call("GET", token);
        if (got.status === 401) { setState({ signedIn: false, error: null }); tell(); return "signed-out"; }
        if (got.status !== 200) throw new Error(got.error || "Sync failed.");
        if (got.data) { merging = true; try { window.Site.mergeProgress(got.data); } finally { merging = false; } }
        const put = await call("PUT", token, { data: window.Site.snapshot(), base: got.version });
        if (put.status === 409) continue; // another device saved first: pull its copy and merge again
        if (put.status !== 200) throw new Error(put.error || "Sync failed.");
        setState({ signedIn: true, version: put.version, at: Date.now(), error: null });
        tell();
        return "synced";
      }
      throw new Error("Other devices kept saving at the same moment. Try again.");
    })().catch((err) => { setState({ error: err.message }); tell(); return "error"; })
      .finally(() => { running = null; });
    return running;
  }

  // A few seconds after progress changes, save it (one sync for a burst of changes).
  function soon() {
    if (merging || !state().signedIn) return;
    clearTimeout(timer);
    timer = setTimeout(syncNow, 4000);
  }

  async function signIn(mode, email, password, name) {
    const c = await auth();
    const fn = mode === "up" ? c.signUp.email : c.signIn.email;
    const res = await fn({ email, password, name: name || email.split("@")[0] });
    if (res && res.error) throw new Error(res.error.message || "That didn't work.");
    setState({ signedIn: true, email, error: null });
    return syncNow();
  }

  /* Sign out, and take this person's progress off the browser, so the next person to sign in here doesn't get it
     merged into their account. Save first: clear only what the account already has. If that last save fails
     (offline, say), stop and return "unsaved"; calling again with { force: true } signs out and clears anyway. */
  async function signOut({ force = false } = {}) {
    clearTimeout(timer);
    if (state().signedIn) {
      const saved = await syncNow();
      if (saved !== "synced" && saved !== "signed-out" && !force) return "unsaved";
    }
    const c = await auth();
    await c.signOut().catch(() => {});
    localStorage.removeItem(TOKEN_KEY);
    merging = true; // clearing isn't new progress: don't schedule a sync
    try { window.Site.clearProgress(); } finally { merging = false; }
    write(STATE_KEY, { signedIn: false });
    tell();
    return "signed-out";
  }

  // Forgot password: Neon Auth emails a link back to `back` with ?token=…, which resetPassword spends.
  async function requestReset(email, back) {
    const c = await auth();
    const res = await c.requestPasswordReset({ email, redirectTo: back });
    if (res && res.error) throw new Error(res.error.message || "Couldn't send the email. Try again.");
  }
  async function resetPassword(token, newPassword) {
    const c = await auth();
    const res = await c.resetPassword({ token, newPassword });
    if (res && res.error) throw new Error(res.error.message || "Couldn't change the password.");
  }

  window.addEventListener("sheetcode:changed", soon);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && state().signedIn) syncNow(); });
  if (state().signedIn) syncNow();

  window.Sync = { state, syncNow, signIn, signOut, requestReset, resetPassword, onChange: (fn) => { listeners.add(fn); return () => listeners.delete(fn); } };
})();
