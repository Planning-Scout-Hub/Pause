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
      const r = await fetch(CONFIG.AI_URL, { method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl.signal,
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
