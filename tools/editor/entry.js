// CodeMirror 6 for the site's code boxes. Built into vendor/editor.js (npm run build in this folder).
//
// CodeEditor.upgrade(textarea) puts a Python editor where the textarea was and hides the textarea, which
// keeps working as the page's handle: reading or setting .value, .selectionStart, .setSelectionRange(),
// .focus(), and its "input", "select", "keyup", "click" and "focus" events all go through to the editor.
// So the pages' existing code doesn't change. Keys with Ctrl, Cmd or Alt, and Escape, are offered to the
// textarea's own keydown handlers first (Cmd+Enter to submit); everything else is the editor's.
import { EditorState, Prec, Compartment } from "@codemirror/state";
import {
  EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection,
  highlightSpecialChars,
} from "@codemirror/view";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { indentUnit, indentOnInput, bracketMatching, syntaxHighlighting } from "@codemirror/language";
import { closeBrackets, closeBracketsKeymap } from "@codemirror/autocomplete";
import { searchKeymap, highlightSelectionMatches } from "@codemirror/search";
import { python } from "@codemirror/lang-python";
import { javascript } from "@codemirror/lang-javascript";
import { java } from "@codemirror/lang-java";

const LANGS = { python: () => python(), javascript: () => javascript(), java: () => java() };
import { tags as t, tagHighlighter } from "@lezer/highlight";

// Our own class names, coloured by the page's CSS so light and dark both work.
const colours = tagHighlighter([
  { tag: t.keyword, class: "tok-kw" },
  { tag: [t.string, t.special(t.string)], class: "tok-str" },
  { tag: t.number, class: "tok-num" },
  { tag: [t.bool, t.null], class: "tok-atom" },
  { tag: t.comment, class: "tok-com" },
  { tag: [t.definition(t.variableName), t.function(t.definition(t.variableName))], class: "tok-def" },
  { tag: [t.className, t.definition(t.className)], class: "tok-cls" },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], class: "tok-call" },
  { tag: t.self, class: "tok-self" },
  { tag: t.propertyName, class: "tok-prop" },
  { tag: [t.operator, t.punctuation], class: "tok-op" },
]);

const FRAME = ["borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth", "borderStyle",
  "borderRadius", "marginTop", "marginBottom", "fontSize", "lineHeight"];

function upgrade(ta) {
  if (ta._cm) return ta._cm;
  const cs = getComputedStyle(ta);
  const wrap = document.createElement("div");
  wrap.className = "code-editor";
  for (const k of FRAME) wrap.style[k] = cs[k];
  wrap.style.minHeight = cs.height;
  wrap.style.setProperty("--pad-top", cs.paddingTop);
  // Border colour comes from the page's variables, which change with the light/dark switch.
  const paint = () => { wrap.style.borderColor = getComputedStyle(ta).borderTopColor; };
  paint();
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["data-look"] });

  const label = ta.getAttribute("aria-label") || (ta.labels && ta.labels[0] && ta.labels[0].textContent.trim().slice(0, 80)) || "Code";
  const fire = (type) => ta.dispatchEvent(new Event(type, { bubbles: type === "input" }));
  let quiet = false; // programmatic changes, like setting .value, don't fire "input" (a textarea doesn't either)

  ta._lang = new Compartment();
  const view = new EditorView({
    parent: wrap,
    state: EditorState.create({
      doc: ta.value,
      extensions: [
        lineNumbers(), highlightActiveLineGutter(), highlightActiveLine(), highlightSpecialChars(),
        history(), drawSelection(), indentOnInput(), bracketMatching(), closeBrackets(),
        highlightSelectionMatches(),
        ta._lang.of(python()), syntaxHighlighting(colours),
        indentUnit.of("    "), EditorState.tabSize.of(4),
        keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...searchKeymap, ...historyKeymap, indentWithTab]),
        EditorView.contentAttributes.of({ "aria-label": label, spellcheck: "false", autocapitalize: "off", autocorrect: "off" }),
        EditorView.updateListener.of((u) => {
          if (u.docChanged && !quiet) fire("input");
          if (u.selectionSet || u.docChanged) fire("select");
        }),
        // Highest precedence, so the page's own shortcuts (Cmd+Enter) win over CodeMirror's keymap.
        Prec.highest(EditorView.domEventHandlers({
          keydown(e) {
            if (!(e.ctrlKey || e.metaKey || e.altKey || e.key === "Escape")) return false;
            const copy = new KeyboardEvent("keydown", {
              key: e.key, code: e.code, ctrlKey: e.ctrlKey, metaKey: e.metaKey, altKey: e.altKey,
              shiftKey: e.shiftKey, bubbles: true, cancelable: true,
            });
            ta.dispatchEvent(copy);
            if (copy.defaultPrevented) { e.preventDefault(); return true; }
            return false;
          },
          keyup() { fire("keyup"); return false; },
          mouseup() { setTimeout(() => fire("click")); return false; },
          focus() { fire("focus"); return false; },
        })),
      ],
    }),
  });

  const change = (from, to, insert) => {
    quiet = true;
    try { view.dispatch({ changes: { from, to, insert: String(insert) } }); } finally { quiet = false; }
  };
  Object.defineProperties(ta, {
    value: { configurable: true, get: () => view.state.doc.toString(), set: (v) => change(0, view.state.doc.length, v) },
    selectionStart: { configurable: true, get: () => view.state.selection.main.from },
    selectionEnd: { configurable: true, get: () => view.state.selection.main.to },
  });
  ta.setSelectionRange = (a, b = a) => {
    const n = view.state.doc.length;
    view.dispatch({ selection: { anchor: Math.min(a, n), head: Math.min(b, n) }, scrollIntoView: true });
  };
  ta.setRangeText = (text, from = ta.selectionStart, to = ta.selectionEnd) => change(from, to, text);
  ta.focus = () => view.focus();
  ta.blur = () => view.contentDOM.blur();

  ta.after(wrap);
  ta.hidden = true;
  ta.style.display = "none";
  ta._cm = view;
  return view;
}

const CSS = `
.code-editor { width: 100%; box-sizing: border-box; overflow: hidden; resize: vertical; display: flex;
  background: var(--editor, #fff); color: var(--ink, #17171c); max-height: 78vh; }
.code-editor:focus-within { box-shadow: 4px 4px 0 var(--accent, #3a33e8); }
.code-editor .cm-editor { flex: 1; min-width: 0; font-size: inherit; background: transparent; color: inherit; }
.code-editor .cm-editor.cm-focused { outline: none; }
.code-editor .cm-scroller { font-family: var(--font-code, ui-monospace, Menlo, monospace); line-height: inherit; }
.code-editor .cm-content { padding-left: 6px; padding-right: 14px; caret-color: var(--ink, #17171c); }
.code-editor .cm-gutters { background: transparent; border: 0; color: var(--muted, #888); padding-left: 6px; }
.code-editor .cm-lineNumbers .cm-gutterElement { padding: 0 6px 0 4px; min-width: 2ch; }
.code-editor .cm-content { padding-top: var(--pad-top, 12px); padding-bottom: 12px; }
.code-editor .cm-activeLine { background: color-mix(in srgb, var(--accent, #3a33e8) 7%, transparent); }
.code-editor .cm-activeLineGutter { background: transparent; color: var(--ink, #17171c); font-weight: 600; }
.code-editor .cm-cursor { border-left: 2px solid var(--ink, #17171c); }
.code-editor .cm-selectionBackground, .code-editor .cm-focused .cm-selectionBackground,
.code-editor .cm-content ::selection { background: color-mix(in srgb, var(--accent, #3a33e8) 28%, transparent) !important; }
.code-editor .cm-matchingBracket { background: color-mix(in srgb, var(--accent, #3a33e8) 22%, transparent); outline: 1px solid color-mix(in srgb, var(--accent, #3a33e8) 55%, transparent); }
.code-editor .cm-selectionMatch { background: color-mix(in srgb, var(--accent, #3a33e8) 12%, transparent); }
.code-editor .cm-panels { background: var(--editor, #fff); color: var(--ink, #17171c); border-color: var(--line, #ccc); }
.code-editor .tok-kw { color: #8a2be2; font-weight: 600; }
.code-editor .tok-str { color: #1d7a3a; }
.code-editor .tok-num, .code-editor .tok-atom { color: #b4530a; }
.code-editor .tok-com { color: #77777f; font-style: italic; }
.code-editor .tok-def { color: #1f5fbf; font-weight: 600; }
.code-editor .tok-cls { color: #0e7490; font-weight: 600; }
.code-editor .tok-call { color: #1f5fbf; }
.code-editor .tok-self { color: #c2410c; font-style: italic; }
.code-editor .tok-prop { color: #3f3f9e; }
.code-editor .tok-op { color: var(--muted, #555); }
:root[data-look="dark"] .code-editor .tok-kw { color: #d7a6ff; }
:root[data-look="dark"] .code-editor .tok-str { color: #9fe3a6; }
:root[data-look="dark"] .code-editor .tok-num, :root[data-look="dark"] .code-editor .tok-atom { color: #ffbe7a; }
:root[data-look="dark"] .code-editor .tok-com { color: #8e8e99; }
:root[data-look="dark"] .code-editor .tok-def, :root[data-look="dark"] .code-editor .tok-call { color: #8ab4ff; }
:root[data-look="dark"] .code-editor .tok-cls { color: #67e8f9; }
:root[data-look="dark"] .code-editor .tok-self { color: #ff9f7a; }
:root[data-look="dark"] .code-editor .tok-prop { color: #c3c3ff; }
`;
const style = document.createElement("style");
style.textContent = CSS;
document.head.appendChild(style);

// Switch an upgraded editor's language: "python", "javascript" or "java". Indent stays four spaces.
function setLanguage(ta, name) {
  if (!ta._cm || !LANGS[name]) return;
  ta._cm.dispatch({ effects: ta._lang.reconfigure(LANGS[name]()) });
}

window.CodeEditor = { upgrade, setLanguage };
