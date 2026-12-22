/* The goal and avatar fields, shared by Sign up (step 2 and 3) and the Profile page. */
(function () {
  const COLORS = ["#D4F34A", "#DCDBFB", "#FFE1D9", "#C8F0E0", "#F7F6F2"];
  const COLOR_NAMES = ["Lime", "Cobalt", "Coral", "Mint", "Paper"];
  const LISTS = [["b75", "Blind 75"], ["nc150", "NeetCode 150"], ["all", "All 100"]];
  const MINUTES = [20, 30, 45, 60, 90];

  function radios(box, name, items, current) {
    box.textContent = "";
    for (const [value, label, swatch] of items) {
      const l = document.createElement("label");
      const input = Object.assign(document.createElement("input"), { type: "radio", name, value, checked: String(value) === String(current) });
      const span = document.createElement("span");
      if (swatch) { span.style.background = swatch; l.title = label; input.setAttribute("aria-label", label); } else span.textContent = label;
      l.append(input, span);
      box.append(l);
    }
  }
  const picked = (box) => { const i = box.querySelector("input:checked"); return i ? i.value : null; };

  // fields: { colors, lists, minutes, date } elements (any may be missing); profile: the saved profile or null
  function fill(fields, profile) {
    const p = profile || {};
    if (fields.colors) radios(fields.colors, "color", COLORS.map((c, i) => [c, COLOR_NAMES[i], c]), p.color || COLORS[0]);
    if (fields.lists) radios(fields.lists, "list", LISTS, p.list || "b75");
    if (fields.minutes) radios(fields.minutes, "minutes", MINUTES.map((m) => [m, `${m} min`]), p.daily_minutes || 30);
    if (fields.date) { fields.date.value = p.interview_date || ""; fields.date.min = new Date().toISOString().slice(0, 10); }
  }
  function read(fields) {
    const out = {};
    if (fields.colors) out.color = picked(fields.colors);
    if (fields.lists) out.list = picked(fields.lists) || "b75";
    if (fields.minutes) out.daily_minutes = Number(picked(fields.minutes)) || 30;
    if (fields.date) out.interview_date = fields.date.value || "";
    return out;
  }
  window.ProfileFields = { fill, read };
})();
