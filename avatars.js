/* Sheetcode's avatars: flat, thick-outlined coders, drawn as SVG from a few parts.

   Avatars.svg(id, { size }) → an <svg> string. Avatars.list → the ids people can pick, in order.
   Each avatar is a recipe: skin, hair style and colour, top, and extras (glasses, headphones, beanie...).
   "shiv" is the maker's portrait on the About page; it isn't in the list. */
(function () {
  const INK = "#17171C";
  const SKIN = { light: "#F6D2B5", warm: "#E8B48F", tan: "#C98D62", brown: "#A86F48", deep: "#7A4B2E" };
  const shade = { light: "#E6B391", warm: "#D29873", tan: "#AE7449", brown: "#8C5935", deep: "#5E371F" };

  const RECIPES = {
    shiv:    { bg: "#3A33E8", skin: "tan", hair: "quiff", hairColor: "#1B1513", top: "hoodie", topColor: "#2A2580", face: "stubble", brows: "thick", look: "steady" },
    debug:   { bg: "#D4F34A", skin: "warm", hair: "short", hairColor: "#2B1D16", top: "tee", topColor: "#17171C", extras: ["glasses"], look: "calm" },
    stack:   { bg: "#DCDBFB", skin: "brown", hair: "curly", hairColor: "#17171C", top: "hoodie", topColor: "#FF6A4D", extras: ["headphones"], look: "smile" },
    heap:    { bg: "#FFE1D9", skin: "light", hair: "bun", hairColor: "#6B3B22", top: "tee", topColor: "#3A33E8", extras: ["glasses"], look: "smile" },
    graph:   { bg: "#C8F0E0", skin: "deep", hair: "buzz", hairColor: "#17171C", top: "hoodie", topColor: "#17171C", face: "beard", look: "calm" },
    trie:    { bg: "#FFE9A8", skin: "tan", hair: "long", hairColor: "#17171C", top: "tee", topColor: "#1F8A5B", extras: ["headphones"], look: "calm" },
    queue:   { bg: "#DCDBFB", skin: "warm", hair: "none", top: "tee", topColor: "#D4F34A", extras: ["beanie", "glasses"], look: "smile" },
    pointer: { bg: "#D4F34A", skin: "brown", hair: "long", hairColor: "#3B2417", top: "hoodie", topColor: "#3A33E8", extras: ["glasses"], look: "smile" },
    bit:     { bg: "#FFE1D9", skin: "light", hair: "short", hairColor: "#C9732E", top: "tee", topColor: "#17171C", face: "stubble", extras: ["cap"], look: "calm" },
    greedy:  { bg: "#C8F0E0", skin: "deep", hair: "curly", hairColor: "#17171C", top: "tee", topColor: "#FF6A4D", extras: ["glasses"], look: "smile" },
  };
  const NAMES = { debug: "Debugger", stack: "Stack", heap: "Heap", graph: "Graph", trie: "Trie", queue: "Queue", pointer: "Pointer", bit: "Bit", greedy: "Greedy", shiv: "Shiv" };

  const s = (strokeW = 5) => `stroke="${INK}" stroke-width="${strokeW}" stroke-linejoin="round" stroke-linecap="round"`;

  // Hair drawn behind the head (long hair falls behind the shoulders).
  function hairBack(r) {
    if (r.hair === "long") return `<path d="M52 92 C48 54 72 34 100 34 C128 34 152 54 148 92 L152 150 C140 156 124 156 116 150 L84 150 C76 156 60 156 48 150 Z" fill="${r.hairColor}" ${s()}/>`;
    if (r.hair === "bun") return `<circle cx="100" cy="30" r="17" fill="${r.hairColor}" ${s()}/>`;
    return "";
  }

  // Hair over the head.
  function hairFront(r) {
    const c = r.hairColor;
    switch (r.hair) {
      case "quiff": {  // forehead clear, hair rising tall and swept up, with an uneven spiky top
        const top = "M60 92 C54 72 52 50 56 34 C58 20 70 10 84 10 C88 4 98 2 104 6 C112 2 124 4 130 12 C142 14 150 28 148 44 C150 60 146 78 140 92 C138 78 134 68 128 64 C112 58 88 58 72 64 C66 68 62 78 60 92 Z";
        return `<path d="${top}" fill="${c}" ${s()}/>` +
               `<path d="M74 40 C80 26 92 20 104 20 M90 34 C98 26 112 24 124 28 M110 42 C118 36 130 36 138 42" ${s(3)} stroke="#4A3B34" fill="none"/>`;
      }
      case "short":
        return `<path d="M56 92 C52 58 74 40 100 40 C128 40 148 58 144 92 C138 80 132 72 128 66 C118 74 96 76 80 68 C70 74 62 82 56 92 Z" fill="${c}" ${s()}/>`;
      case "bun":
        return `<path d="M56 92 C52 58 74 42 100 42 C128 42 148 58 144 92 C136 74 120 62 100 60 C82 62 64 74 56 92 Z" fill="${c}" ${s()}/>`;
      case "long":
        return `<path d="M56 98 C52 60 74 42 100 42 C126 42 148 60 144 98 C138 76 124 64 104 62 C110 70 108 74 100 76 C90 66 70 74 56 98 Z" fill="${c}" ${s()}/>`;
      case "curly": {
        const bumps = [[62, 74, 13], [72, 56, 14], [90, 46, 15], [110, 46, 15], [128, 56, 14], [138, 74, 13], [100, 60, 12], [80, 66, 11], [120, 66, 11]];
        return bumps.map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${c}" ${s()}/>`).join("") +
               bumps.map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr - 2.6}" fill="${c}"/>`).join("");
      }
      case "buzz":
        return `<path d="M58 84 C58 56 76 44 100 44 C124 44 142 56 142 84 C128 70 116 66 100 66 C84 66 72 70 58 84 Z" fill="${c}" ${s(4)}/>`;
      default:
        return "";
    }
  }

  function eyes(r) {
    const brow = r.brows === "thick" ? 7 : 5;
    const browY = r.look === "smile" ? 82 : 84;
    let out = `<path d="M70 ${browY} Q81 ${browY - 5} 92 ${browY}" ${s(brow)} fill="none"/><path d="M108 ${browY} Q119 ${browY - 5} 130 ${browY}" ${s(brow)} fill="none"/>`;
    // Eyes: white with a dark pupil, looking a little to the side, as if reading code.
    for (const x of [81, 119]) {
      out += `<ellipse cx="${x}" cy="98" rx="10" ry="${r.look === "smile" ? 7 : 8}" fill="#fff" ${s(4)}/>`;
      out += `<circle cx="${x + (r.look === "steady" ? 0 : 2.5)}" cy="${r.look === "steady" ? 100 : 99}" r="4.6" fill="${INK}"/>`;
      if (r.look === "steady") out += `<path d="M${x - 12} 96 Q${x} 90 ${x + 12} 96 L${x + 12} 88 L${x - 12} 88 Z" fill="${SKIN[r.skin]}"/><path d="M${x - 11} 96 Q${x} 91 ${x + 11} 96" ${s(4.5)} fill="none"/>`;
    }
    return out;
  }

  function mouth(r) {
    if (r.look === "smile") return `<path d="M90 121 Q100 129 110 121" ${s(4)} fill="none"/>`;
    return `<path d="M92 123 L108 122" ${s(4)} fill="none"/>`;
  }

  function face(r) {
    const tone = shade[r.skin];
    let out = `<ellipse cx="100" cy="111" rx="4.5" ry="3.4" fill="${tone}"/>`;
    if (r.face === "stubble") {
      out += `<path d="M64 112 C66 132 84 141 100 141 C116 141 134 132 136 112 C128 126 116 134 100 134 C84 134 72 126 64 112 Z" fill="${INK}" opacity=".14"/>`;
      out += `<path d="M86 118 Q93 113 100 117 Q107 113 114 118" ${s(5)} fill="none"/>`;  // moustache
    }
    if (r.face === "beard") {
      out += `<path d="M62 104 C62 128 80 144 100 144 C120 144 138 128 138 104 C130 118 120 126 112 126 L88 126 C80 126 70 118 62 104 Z" fill="${r.hairColor}" ${s(4)}/>`;
    }
    return out;
  }

  function top(r) {
    let out = `<path d="M36 200 C36 160 66 146 100 146 C134 146 164 160 164 200 Z" fill="${r.topColor}" ${s()}/>`;
    if (r.top === "hoodie") {
      out += `<path d="M70 150 C78 166 122 166 130 150" ${s(4)} fill="none"/>`;
      out += `<path d="M90 162 L88 186 M110 162 L112 186" ${s(3.5)} stroke="#F7F6F2" fill="none"/>`;
      out += `<circle cx="88" cy="188" r="3" fill="#F7F6F2" ${s(2)}/><circle cx="112" cy="188" r="3" fill="#F7F6F2" ${s(2)}/>`;
    } else {
      out += `<path d="M86 147 Q100 160 114 147" ${s(4)} fill="none"/>`;
    }
    return out;
  }

  function extrasBack(r) {
    const x = r.extras || [];
    return x.includes("headphones") ? `<path d="M52 98 C48 46 76 26 100 26 C124 26 152 46 148 98" ${s(9)} fill="none"/><path d="M52 98 C48 46 76 26 100 26 C124 26 152 46 148 98" stroke="#F7F6F2" stroke-width="3" fill="none" stroke-linecap="round"/>` : "";
  }

  function extrasFront(r) {
    const x = r.extras || [];
    let out = "";
    if (x.includes("beanie")) {
      out += `<path d="M54 84 C52 48 76 30 100 30 C124 30 148 48 146 84 Z" fill="#FF6A4D" ${s()}/>`;
      out += `<rect x="50" y="76" width="100" height="16" rx="7" fill="#FF6A4D" ${s()}/>`;
      out += `<circle cx="100" cy="26" r="9" fill="#F7F6F2" ${s(4)}/>`;
    }
    if (x.includes("cap")) {
      out += `<path d="M56 80 C54 50 76 36 100 36 C124 36 146 50 144 80 Z" fill="#3A33E8" ${s()}/>`;
      out += `<path d="M120 78 C140 74 162 78 170 86 C154 90 132 88 116 86 Z" fill="#3A33E8" ${s()}/>`;
      out += `<text x="100" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="18" fill="#D4F34A">{}</text>`;
    }
    if (x.includes("glasses")) {
      out += `<rect x="66" y="87" width="30" height="23" rx="9" fill="none" ${s(4.5)}/>`;
      out += `<rect x="104" y="87" width="30" height="23" rx="9" fill="none" ${s(4.5)}/>`;
      out += `<path d="M96 96 Q100 92 104 96 M66 96 L58 92 M134 96 L142 92" ${s(4)} fill="none"/>`;
    }
    if (x.includes("headphones")) {
      out += `<rect x="40" y="88" width="20" height="32" rx="9" fill="#FF6A4D" ${s()}/>`;
      out += `<rect x="140" y="88" width="20" height="32" rx="9" fill="#FF6A4D" ${s()}/>`;
    }
    return out;
  }

  function svg(id, { size = 96, title } = {}) {
    const r = RECIPES[id] || RECIPES.debug;
    const skin = SKIN[r.skin];
    const label = title || `${NAMES[id] || "Coder"} avatar`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="${label}">` +
      `<rect width="200" height="200" fill="${r.bg}"/>` +
      hairBack(r) + extrasBack(r) + top(r) +
      `<rect x="86" y="120" width="28" height="34" rx="8" fill="${skin}" ${s()}/>` +
      `<circle cx="58" cy="102" r="12" fill="${skin}" ${s()}/><circle cx="142" cy="102" r="12" fill="${skin}" ${s()}/>` +
      `<path d="M58 82 C58 54 76 42 100 42 C124 42 142 54 142 82 L142 106 C142 130 124 142 100 142 C76 142 58 130 58 106 Z" fill="${skin}" ${s()}/>` +
      hairFront(r) + eyes(r) + face(r) + mouth(r) + extrasFront(r) +
      `</svg>`;
  }

  window.Avatars = { svg, list: Object.keys(RECIPES).filter((k) => k !== "shiv"), names: NAMES };
})();
