// PausKIT: which sections each person sees, the "Make PausKIT yours" chooser, and the
// gentle "What's new" note. Choices are kept on this device and, when signed in, on the account
// (private account settings, never shown to friends).

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter((k) => k != null && k !== "")); return n; };
const ls = {
  get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};
export const SUGGESTED_MAX = 6;

export const GROUPS = [
  ["daily", "Every day"],
  ["around", "Around you"],
  ["curious", "Curiosities: one new fact a day"],
];
// key, icon, name, what it is, group, on by default
export const SECTIONS = [
  ["foryou", "✦", "Just for you", "A note matched to your weather and your plans today", "daily", true],
  ["jnote", "✍", "A note on what I wrote", "An optional button under your journal: a thoughtful reflection on what you wrote, like a wise therapist or philosopher would offer, with questions to go deeper", "daily", true],
  ["word", "✎", "Word of the day", "One word, inspired by today's good news", "daily", true],
  ["news", "☀", "Good News", "One hopeful story from science and the world", "daily", true],
  ["ainews", "🤖", "AI News", "One important AI story a day, explained simply, from trusted outlets", "daily", false],
  ["thought", "✧", "Food for Thought", "A mind-opening mystery and a question to sit with", "daily", true],
  ["fact", "★", "Surprise fact", "A verified fact from any subject", "daily", false],
  ["sky", "☾", "Today in the sky", "Astrology: a daily reading, your birth chart and friend matches", "daily", false],
  ["weather", "☂", "Weather", "Today and the week ahead where you are", "around", true],
  ["wildlife", "🦉", "Wildlife near you", "What local animals are up to this season, and by tonight's moon", "around", true],
  ["plants", "🌿", "Plants & fungi near you", "What's flowering, fruiting or popping up near you right now", "around", false],
  ["space", "🪐", "Space", "NASA's astronomy picture of the day, explained", "curious", false],
  ["history", "🏺", "History's curiosities", "Strange, surprising and controversial moments from the past", "curious", false],
  ["past", "🔥", "How People Used to Live", "From ancient Egypt to 1800: how people slept, ate, loved, healed and travelled", "curious", false],
  ["countries", "🗺", "Countries & cultures", "Surprising, shocking and curious things about countries", "curious", false],
  ["science", "🔬", "Science", "Mind-blowing science, explained simply", "curious", false],
  ["body", "🫀", "Body & medicine", "How your body works, and what science says is good for it", "curious", false],
  ["animals", "🐾", "Animal kingdom", "Wild facts about animals and plants worldwide", "curious", false],
  ["mysteries", "🕯", "Mysteries", "Vanished explorers, lost ships and planes, discoveries that don't add up", "curious", false],
  ["myths", "🐉", "Myths & legends", "The funniest and strangest stories people told", "curious", false],
  ["inventions", "⚙", "Inventions & tech", "The surprising stories behind everyday inventions", "curious", false],
  ["food", "🍜", "Food & drink", "The surprising stories behind what we eat", "curious", false],
  ["words", "💬", "Words & languages", "Where words, names and languages come from", "curious", false],
  ["movies", "🎬", "Movies & TV", "Behind-the-scenes surprises from the screen", "curious", false],
  ["music", "🎵", "Music", "Music history, instruments, creativity and the music industry", "curious", false],
  ["books", "📚", "Books worth reading", "One acclaimed book a day: what it's about and who it's for", "curious", false],
  ["art", "🎨", "Art & architecture", "Paintings, buildings and the people who made them", "curious", false],
  ["games", "🎮", "Games", "Gaming history, big launches, updates and what's coming", "curious", false],
  ["sport", "🏅", "Sport", "Odd records and unlikely stories from sport", "curious", false],
].map(([key, icon, name, blurb, group, def]) => ({ key, icon, name, blurb, group, def }));
export const TOPIC_KEYS = SECTIONS.filter((s) => s.group === "curious" && s.key !== "space").map((s) => s.key);
export const byKey = Object.fromEntries(SECTIONS.map((s) => [s.key, s]));

// New features, newest last. Each one is announced once with a small note, never a pop-up.
export const FEATURES = [
  { id: "sections-2026-12", text: "New: choose your own sections, from Weather and Wildlife near you to History, Space, Music and more.", cta: "Choose" },
  { id: "foryou-2026-12", text: "New: 'Just for you', a note for your weather and your plans today, plus an optional note on what you write.", cta: "Open" },
  { id: "order-2027-01", text: "New: arrange your sections in the order you like, plus an AI News section and a thoughtful note on what you write.", cta: "Arrange" },
];

const KEY = "pk_sections", SEEN = "pk_seen_features";
let account = { get: () => null, save: async () => {}, astro: () => false, setAstro: async () => {} };
export function connectAccount(a) { account = { ...account, ...a }; }

export function defaults() { return Object.fromEntries(SECTIONS.map((s) => [s.key, s.def])); }
export function prefs() {
  const saved = { ...(ls.get(KEY) || {}), ...(account.get() || {}) };
  for (const [from, to] of [["ancient", "past"]]) if (saved[from] !== undefined && saved[to] === undefined) saved[to] = saved[from]; // renamed sections
  const p = { ...defaults(), ...saved };
  p.sky = account.astro();
  return p;
}
export const isOn = (key) => !!prefs()[key];
// The order of sections on the page (the reader can rearrange it). Sections added later go at the end of their default spot.
const PAGE_ORDER = ["foryou", "word", "weather", "news", "ainews", "thought", "sky", "fact", "wildlife", "plants"]; // how the page was laid out
export const ORDERABLE = () => [...PAGE_ORDER.filter((k) => byKey[k]), ...SECTIONS.map((s) => s.key).filter((k) => k !== "jnote" && !PAGE_ORDER.includes(k))];
export function order(p = prefs()) {
  const def = ORDERABLE(), saved = Array.isArray(p.order) ? p.order.filter((k) => def.includes(k)) : [];
  const out = [...new Set(saved)];
  def.forEach((k, i) => { if (!out.includes(k)) { const prev = def.slice(0, i).reverse().find((x) => out.includes(x)); out.splice(prev ? out.indexOf(prev) + 1 : 0, 0, k); } });
  return out;
}
export const hasChosen = () => !!(account.get() || ls.get(KEY));
export async function setPrefs(next) {
  const clean = Object.fromEntries(SECTIONS.map((s) => [s.key, !!next[s.key]]));
  if (Array.isArray(next.order)) clean.order = order(next);
  ls.set(KEY, clean);
  if (clean.sky !== account.astro()) await account.setAstro(clean.sky).catch(() => {});
  await account.save(clean).catch(() => {});
}

// ── The chooser (used in the first-day sheet and in Settings) ─
export function renderChooser(box, onChange, p = prefs()) {
  const count = el("p", { className: "chooser-count" }); count.setAttribute("aria-live", "polite");
  const showCount = () => {
    const n = SECTIONS.filter((s) => p[s.key]).length;
    count.textContent = n > SUGGESTED_MAX
      ? `${n} sections on. We suggest up to ${SUGGESTED_MAX} so your page stays calm, but it's your page.`
      : `${n} of ${SUGGESTED_MAX} suggested sections on. Your journal page is always there.`;
    count.classList.toggle("over", n > SUGGESTED_MAX);
  };
  box.replaceChildren(count);
  for (const [g, label] of GROUPS) {
    const grid = el("div", { className: "chooser-grid" });
    for (const s of SECTIONS.filter((x) => x.group === g)) {
      const b = el("button", { type: "button", className: "chip-card", role: "switch" },
        el("span", { className: "cc-ico", textContent: s.icon, ariaHidden: "true" }),
        el("span", { className: "cc-txt" }, el("b", { textContent: s.name }), el("small", { textContent: s.blurb })),
        el("span", { className: "cc-sw", ariaHidden: "true" }));
      const paint = () => { b.setAttribute("aria-checked", String(!!p[s.key])); b.classList.toggle("on", !!p[s.key]); };
      b.onclick = () => { p[s.key] = !p[s.key]; paint(); showCount(); onChange?.({ ...p }); };
      paint(); grid.append(b);
    }
    box.append(el("h3", { className: "chooser-h", textContent: label }), grid);
  }
  showCount();
}

// ── Arrange order: the sections that are on, with move up / down (and drag on a computer) ─
export function renderOrderer(box, p, onChange) {
  const draw = () => {
    const ord = order(p), on = ord.filter((k) => p[k]);
    const list = el("ol", { className: "order-list" });
    on.forEach((k, i) => {
      const s = byKey[k];
      const move = (to) => {
        if (to < 0 || to >= on.length) return;
        const full = order(p), a = full.indexOf(on[i]), b = full.indexOf(on[to]);
        full.splice(a, 1); full.splice(b, 0, on[i]);
        p.order = full; draw(); onChange?.({ ...p });
        box.querySelector(`[data-k="${k}"] .${to < i ? "up" : "down"}`)?.focus();
      };
      const li = el("li", { className: "order-row", draggable: true },
        el("span", { className: "grip", ariaHidden: "true", textContent: "⋮⋮" }),
        el("span", { className: "cc-ico", ariaHidden: "true", textContent: s.icon }),
        el("span", { className: "order-name", textContent: s.name }),
        el("button", { type: "button", className: "ob top", title: "Move to the top", ariaLabel: `Move ${s.name} to the top`, textContent: "⤒", disabled: i === 0, onclick: () => move(0) }),
        el("button", { type: "button", className: "ob up", ariaLabel: `Move ${s.name} up`, textContent: "↑", disabled: i === 0, onclick: () => move(i - 1) }),
        el("button", { type: "button", className: "ob down", ariaLabel: `Move ${s.name} down`, textContent: "↓", disabled: i === on.length - 1, onclick: () => move(i + 1) }));
      li.dataset.k = k;
      li.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", String(i)); li.classList.add("dragging"); });
      li.addEventListener("dragend", () => li.classList.remove("dragging"));
      li.addEventListener("dragover", (e) => e.preventDefault());
      li.addEventListener("drop", (e) => { e.preventDefault(); const from = +e.dataTransfer.getData("text/plain"); if (from !== i) { const keep = i; i = from; move(keep); } });
      list.append(li);
    });
    box.replaceChildren(
      el("p", { className: "muted small", textContent: "Put your favourites first. Use the arrows (or drag on a computer). Only sections that are switched on are listed." }),
      on.length ? list : el("p", { textContent: "Switch some sections on first." }),
      el("button", { type: "button", className: "link", textContent: "Reset to the original order", onclick: () => { delete p.order; p.order = ORDERABLE(); draw(); onChange?.({ ...p }); } }));
  };
  draw();
}

// ── What's new: a quiet one-line note, shown once per feature ─
export function markAllSeen() { ls.set(SEEN, FEATURES.map((f) => f.id)); }
export function unseen() {
  const seen = ls.get(SEEN);
  if (seen === null) return FEATURES; // existing visitors who have never seen a note
  return FEATURES.filter((f) => !seen.includes(f.id));
}
export function showWhatsNew(onCta) {
  const box = $("#whatsNew"), f = unseen().slice(-1)[0];
  const dots = [$("#setDot"), $("#meDot")].filter(Boolean);
  dots.forEach((d) => (d.hidden = !f));
  if (!box) return;
  if (!f) { box.hidden = true; return; }
  const done = () => { ls.set(SEEN, [...new Set([...(ls.get(SEEN) || []), ...FEATURES.map((x) => x.id)])]); box.hidden = true; dots.forEach((d) => (d.hidden = true)); };
  box.replaceChildren(el("span", { textContent: "✨ " + f.text }),
    el("button", { type: "button", className: "wn-cta", textContent: f.cta, onclick: () => { done(); onCta(); } }),
    el("button", { type: "button", className: "wn-x", ariaLabel: "Dismiss", textContent: "×", onclick: done }));
  box.hidden = false;
}
