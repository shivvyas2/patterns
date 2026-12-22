/* Page tour: rings one part of the page at a time and reads a short line about it aloud.
   Each page calls Tour.start(steps). A step is { el: "css selector", title, text }.
   A step with no el, or whose element is hidden, is shown without a ring. */
(function () {
  "use strict";

  const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SOUND_KEY = "round1-tour-sound";

  const CSS = `
.tour-ring { position: fixed; z-index: 1000; pointer-events: none; border-radius: 16px;
  outline: 4px solid var(--lime, var(--ink)); box-shadow: 0 0 0 200vmax rgba(0, 0, 0, 0.55); }
:root[data-look="dark"] .tour-ring { box-shadow: 0 0 0 200vmax rgba(0, 0, 0, 0.72); }
.tour-card { position: fixed; z-index: 1001; left: 50%; bottom: 14px; transform: translateX(-50%);
  width: min(580px, calc(100vw - 20px)); box-sizing: border-box; display: grid; gap: 8px;
  padding: 16px 18px; background: var(--surface, var(--bg)); color: var(--ink); border: 2px solid var(--edge, var(--ink)); border-radius: 22px;
  box-shadow: 6px 6px 0 var(--shade, var(--ink));
  font-family: var(--font-body); }
body.tour-open { padding-bottom: 300px; }
body.tour-open .controls { position: static; }
.tour-card p { margin: 0; }
.tour-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.tour-count { font-family: var(--font-code); font-size: 0.8rem; color: var(--muted); font-variant-numeric: tabular-nums; }
.tour-title { font-weight: 800; font-size: 1.15rem; flex: 1; }
.tour-text { font-size: 0.98rem; line-height: 1.45; min-height: 4.2em; }
.tour-bar { height: 4px; background: var(--line); border-radius: 2px; overflow: hidden; }
.tour-bar span { display: block; height: 100%; width: 0; background: var(--accent, var(--ink)); }
.tour-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.tour-card button.btn { min-height: 40px; padding: 6px 14px; }
.tour-card button.tour-close { min-height: 36px; padding: 4px 12px; }
@media (max-width: 640px) {
  .tour-card { bottom: 8px; padding: 12px; }
  .tour-text { font-size: 0.93rem; min-height: 5.6em; }
}`;

  let steps = [], at = 0, open = false, playing = true, sound = true;
  let turn = 0;          // goes up each time the step changes, so a late "speech ended" from an old step is ignored
  let timer = 0, frame = 0, target = null, ui = null, opener = null;

  try { sound = localStorage.getItem(SOUND_KEY) !== "off"; } catch (_) { /* storage may be off */ }

  function make(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function build() {
    const style = make("style"); style.textContent = CSS; document.head.appendChild(style);
    const ring = make("div", "tour-ring"); ring.setAttribute("aria-hidden", "true");
    const card = make("div", "tour-card");
    card.setAttribute("role", "dialog"); card.setAttribute("aria-label", "Page tour");
    const top = make("div", "tour-top");
    const close = make("button", "btn tour-close", "Close tour");
    const count = make("span", "tour-count");
    const title = make("p", "tour-title");
    top.append(title, count, close);
    const text = make("p", "tour-text"); text.setAttribute("aria-live", "polite");
    const bar = make("div", "tour-bar"); const fill = make("span"); bar.appendChild(fill);
    const row = make("div", "tour-row");
    const back = make("button", "btn", "Back");
    const pause = make("button", "btn", "Pause");
    const next = make("button", "btn primary", "Next");
    const snd = make("button", "btn", "Sound on");
    for (const b of [back, pause, next, snd, close]) b.type = "button";
    if (!canSpeak) snd.hidden = true;
    row.append(back, pause, next, snd);
    card.append(top, text, bar, row);
    back.addEventListener("click", () => go(at - 1));
    next.addEventListener("click", () => { if (at >= steps.length - 1) stop(); else go(at + 1); });
    pause.addEventListener("click", toggle);
    close.addEventListener("click", stop);
    snd.addEventListener("click", () => {
      sound = !sound;
      try { localStorage.setItem(SOUND_KEY, sound ? "on" : "off"); } catch (_) { /* storage may be off */ }
      go(at);
    });
    ui = { ring, card, count, title, text, fill, back, pause, next, snd };
  }

  function visible(el) { return !!el && el.getClientRects().length > 0; }

  function hush() {
    clearTimeout(timer); timer = 0; turn += 1;
    if (canSpeak) speechSynthesis.cancel();
  }

  /* Scroll so the element sits in the middle of the space above the card. */
  function bring(el) {
    const room = innerHeight - ui.card.offsetHeight - 28;
    const r = el.getBoundingClientRect();
    const gap = r.height < room - 24 ? (room - r.height) / 2 : 12;
    scrollTo({ top: Math.max(0, scrollY + r.top - gap), behavior: calm ? "auto" : "smooth" });
  }

  function track() {
    if (!open) return;
    const ring = ui.ring;
    if (visible(target)) {
      const r = target.getBoundingClientRect(), pad = 6;
      const left = Math.max(4, r.left - pad), top = Math.max(4, r.top - pad);
      const right = Math.min(innerWidth - 4, r.right + pad), bottom = Math.min(innerHeight - 4, r.bottom + pad);
      ring.style.left = left + "px"; ring.style.top = top + "px";
      ring.style.width = Math.max(0, right - left) + "px"; ring.style.height = Math.max(0, bottom - top) + "px";
      ring.style.outlineWidth = "3px";
    } else {
      ring.style.left = "50%"; ring.style.top = "40%"; ring.style.width = "0"; ring.style.height = "0";
      ring.style.outlineWidth = "0";
    }
    frame = requestAnimationFrame(track);
  }

  /* Say the step's line (or wait about as long as reading it takes), then move on. */
  function present() {
    const mine = turn, s = steps[at];
    const after = () => {
      if (mine !== turn || !open || !playing) return;
      if (at >= steps.length - 1) { playing = false; paint(); return; }
      timer = setTimeout(() => { if (mine === turn) go(at + 1); }, 500);
    };
    const words = s.text.split(/\s+/).length;
    if (sound && canSpeak) {
      const u = new SpeechSynthesisUtterance(s.title + ". " + s.text);
      u.lang = "en-US"; u.rate = 1;
      let done = false;
      const end = () => { if (!done) { done = true; clearTimeout(timer); after(); } };
      u.onend = end; u.onerror = end;
      speechSynthesis.speak(u);
      timer = setTimeout(end, words * 520 + 6000);   // in case the browser never reports the end
    } else {
      timer = setTimeout(after, words * 360 + 2200);
    }
  }

  function paint() {
    const s = steps[at], last = at >= steps.length - 1;
    ui.title.textContent = s.title;
    ui.text.textContent = s.text;
    ui.count.textContent = (at + 1) + " of " + steps.length;
    ui.fill.style.width = ((at + 1) / steps.length * 100) + "%";
    ui.back.disabled = at === 0;
    ui.next.textContent = last ? "Finish" : "Next";
    ui.pause.textContent = playing ? "Pause" : (last ? "Replay" : "Play");
    ui.snd.textContent = sound ? "Sound on" : "Sound off";
    ui.snd.setAttribute("aria-pressed", String(sound));
  }

  function go(n) {
    if (!open) return;
    hush();
    at = Math.min(Math.max(n, 0), steps.length - 1);
    const s = steps[at];
    if (s.before) s.before();
    target = s.el ? document.querySelector(s.el) : null;
    paint();
    if (visible(target)) bring(target);
    if (playing) present();
  }

  function toggle() {
    if (playing) { playing = false; hush(); paint(); return; }
    playing = true;
    go(at >= steps.length - 1 ? 0 : at);
  }

  function stop() {
    if (!open) return;
    open = false; hush(); cancelAnimationFrame(frame);
    ui.ring.remove(); ui.card.remove();
    document.body.classList.remove("tour-open");
    removeEventListener("keydown", keys, true);
    try { localStorage.setItem("round1-tour-seen", "1"); } catch (_) { /* storage may be off */ }
    if (opener) { opener.classList.remove("primary"); opener.focus(); }
  }

  /* Captured before the page's own shortcuts, so Space and the arrows steer the tour while it is open. */
  function keys(e) {
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); stop(); return; }
    const t = e.target;
    if (t && (t.tagName === "TEXTAREA" || t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "BUTTON")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); e.stopImmediatePropagation(); go(at + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); e.stopImmediatePropagation(); go(at - 1); }
    else if (e.key === " ") { e.preventDefault(); e.stopImmediatePropagation(); toggle(); }
  }

  function start(list, button) {
    if (open || !list || !list.length) return;
    if (!ui) build();
    steps = list; opener = button || null; open = true; playing = true;
    document.body.classList.add("tour-open");
    document.body.append(ui.ring, ui.card);
    addEventListener("keydown", keys, true);
    frame = requestAnimationFrame(track);
    go(0);
    ui.next.focus({ preventScroll: true });
  }

  /* Wire a header button: it stands out until the tour has been taken once. */
  function attach(button, list) {
    if (!button) return;
    let seen = false;
    try { seen = localStorage.getItem("round1-tour-seen") === "1"; } catch (_) { /* storage may be off */ }
    if (!seen) button.classList.add("primary");
    button.addEventListener("click", () => start(typeof list === "function" ? list() : list, button));
  }

  addEventListener("pagehide", () => { if (canSpeak) speechSynthesis.cancel(); });
  window.Tour = { start, stop, attach };
})();
