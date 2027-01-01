// PausKIT — two small helpers used under every section:
//  • sourcesLine(): one quiet line. One source → a direct link; several → "Sources: X + 2 more", tap to see all.
//  • askBox(): "Ask about this" — a reader's question answered by AI, grounded on the section's own text
//    and sources (see worker/ai.js). Answers come with two follow-up questions for rabbit-holing.
import { CONFIG } from "./config.js";

const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter((k) => k != null && k !== "")); return n; };
let track = () => {};
export function initExtras(opts = {}) { track = opts.track || track; }

const clean = (list) => {
  const seen = new Set(), out = [];
  for (const s of list || []) {
    if (!s || !/^https:\/\//.test(s.url || "") || seen.has(s.url)) continue;
    seen.add(s.url); out.push({ name: s.name || new URL(s.url).hostname.replace(/^www\./, ""), url: s.url });
  }
  return out;
};
const a = (s, ev) => el("a", { href: s.url, target: "_blank", rel: "noopener", textContent: s.name + " ↗", onclick: () => track(ev) });

export function sourcesLine(list, ev = "source_click") {
  const src = clean(list);
  if (!src.length) return null;
  if (src.length === 1) return el("p", { className: "srcs one" }, el("span", { textContent: "Source: " }), a(src[0], ev));
  const d = el("details", { className: "srcs" },
    el("summary", {}, el("span", { textContent: "Sources: " }), el("b", { textContent: src[0].name }), ` + ${src.length - 1} more`),
    el("ul", {}, ...src.map((s) => el("li", {}, a(s, ev)))));
  d.addEventListener("toggle", () => d.open && track(ev + "_open"));
  return d;
}

// ── Ask about this ────────────────────────────────────────────
const LIMIT_KEY = "pk_ask_count", DAILY_LIMIT = 25;
function used() { try { const v = JSON.parse(localStorage.getItem(LIMIT_KEY) || "{}"); return v.d === new Date().toDateString() ? v.n : 0; } catch { return 0; } }
function bump() { try { localStorage.setItem(LIMIT_KEY, JSON.stringify({ d: new Date().toDateString(), n: used() + 1 })); } catch { /* ignore */ } }

export const askAvailable = () => !!CONFIG.AI_URL;

// ctx: { section: "Food for Thought", title, context, sources: [{name,url}], placeholder? }
export function askBox(ctx) {
  if (!askAvailable()) return null;
  const history = [];
  const out = el("div", { className: "ask-out", ariaLive: "polite" });
  const input = el("input", { type: "text", maxLength: 300, placeholder: ctx.placeholder || "Ask anything about this…", ariaLabel: `Ask a question about ${ctx.section}` });
  const btn = el("button", { type: "submit", className: "ask-go", textContent: "Ask" });
  const form = el("form", { className: "ask-form" }, input, btn);
  const box = el("details", { className: "askbox" },
    el("summary", {}, el("span", { className: "ask-ico", ariaHidden: "true", textContent: "✨" }), " Ask about this"),
    form, out,
    el("p", { className: "ask-note", textContent: "Answers are written by AI from this section and its sources. AI can make mistakes, so check the sources for anything important." }));
  box.addEventListener("toggle", () => { if (box.open) { track("ask_open", ctx.section); setTimeout(() => input.focus({ preventScroll: true }), 50); } });

  async function ask(q) {
    q = (q || "").trim(); if (q.length < 3) return;
    if (used() >= DAILY_LIMIT) { out.append(el("p", { className: "ask-err", textContent: "That's today's questions used up on this device. More tomorrow!" })); return; }
    const qEl = el("p", { className: "ask-q", textContent: q }), aEl = el("div", { className: "ask-a" }, el("p", { className: "ask-wait", textContent: "Thinking…" }));
    out.append(qEl, aEl); input.value = ""; btn.disabled = true; bump(); track("ask_sent", ctx.section);
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 30000);
      // sent as text/plain so the browser doesn't need a separate "preflight" check first
      const r = await fetch(CONFIG.AI_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, signal: ctl.signal,
        body: JSON.stringify({ section: ctx.section, title: ctx.title, context: ctx.context, sources: clean(ctx.sources), question: q, history }) });
      clearTimeout(t);
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.answer) throw new Error(d.error || "Couldn't get an answer just now.");
      history.push({ role: "user", content: q }, { role: "assistant", content: d.answer });
      aEl.replaceChildren(...d.answer.split(/\n{2,}/).map((p) => el("p", { textContent: p })));
      if (d.reference) aEl.append(el("p", { className: "srcs one" }, el("span", { textContent: "Checked against: " }), a(d.reference, "ask_ref")));
      if (d.more?.length) aEl.append(el("div", { className: "ask-more" }, ...d.more.map((m) => el("button", { type: "button", textContent: m, onclick: () => ask(m) }))));
    } catch (e) {
      aEl.replaceChildren(el("p", { className: "ask-err", textContent: e.name === "AbortError" ? "That took too long. Please try again." : (navigator.onLine === false ? "You're offline. Ask again when you're back online." : e.message) }));
    } finally { btn.disabled = false; }
  }
  form.onsubmit = (e) => { e.preventDefault(); ask(input.value); };
  return box;
}

// One quiet footer for a section: sources line + ask box
export function footer(ctx, ev) {
  const f = el("div", { className: "xtra" }, sourcesLine(ctx.sources, ev), askBox(ctx));
  return f.childElementCount ? f : null;
}

// ── A note on what I wrote: reflection from a therapist/philosopher's point of view ──
// The page is sent to PausKIT's AI helper only when the reader taps the button; it isn't stored there.
const REFLECT_Q = "Please write me a short, warm reflection on my journal page, the way a wise therapist and philosopher would: reflect back what seems to matter most in what I wrote, share one idea from a real philosopher or psychologist that could open up my thinking (name them and explain it simply), and end with a deep question for me to think about.";
export function reflectBox(page, opts = {}) {
  const history = [];
  const out = el("div", { className: "reflect" });
  const note = el("p", { className: "ask-note", textContent: "Written by AI from your page, which is sent only for this and not stored. It's food for thought, not therapy." });
  async function go(q) {
    if (used() >= DAILY_LIMIT) { out.append(el("p", { className: "ask-err", textContent: "That's today's AI notes used up on this device. More tomorrow!" })); return; }
    const box = el("div", { className: "ask-a" }, el("p", { className: "ask-wait", textContent: q ? "Thinking about that…" : "Reading your page thoughtfully…" }));
    if (q) out.append(el("p", { className: "ask-q", textContent: q }));
    out.append(box); bump(); track(q ? "reflect_more" : "reflect");
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 40000);
      const r = await fetch(CONFIG.AI_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, signal: ctl.signal,
        body: JSON.stringify({ mode: "reflect", section: "Your journal page (a reflection)", title: "", context: page, sources: [], question: q || REFLECT_Q, history }) });
      clearTimeout(t);
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.answer) throw new Error(d.error || "Couldn't write a note just now.");
      history.push({ role: "user", content: q || REFLECT_Q }, { role: "assistant", content: d.answer });
      box.replaceChildren(...d.answer.split(/\n{2,}|\n/).filter((x) => x.trim()).map((p) => el("p", { textContent: p })));
      if (d.reference) box.append(el("p", { className: "srcs one" }, el("span", { textContent: "Go deeper: " }), a(d.reference, "reflect_read")));
      if (d.more?.length) box.append(el("p", { className: "ask-more-h", textContent: "Questions to explore (tap one to keep going, or write about it):" }),
        el("div", { className: "ask-more" }, ...d.more.map((m) => el("button", { type: "button", textContent: m, onclick: () => go(m) }))));
    } catch (e) {
      box.replaceChildren(el("p", { className: "ask-err", textContent: e.name === "AbortError" ? "That took too long. Please try again." : (navigator.onLine === false ? "You're offline. Try again when you're back online." : e.message) }));
    }
  }
  go();
  return el("div", { className: "fy-card reflect-card" }, el("p", { className: "reflect-h" }, el("b", { textContent: "A note on your page" })), out, note);
}
