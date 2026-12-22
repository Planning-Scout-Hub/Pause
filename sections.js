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
  ["jnote", "✍", "A note on what I wrote", "An optional button under your journal: a helpful, research-based note about what you wrote (read only on your device)", "daily", true],
  ["word", "✎", "Word of the day", "One word, inspired by today's good news", "daily", true],
  ["news", "☀", "Good News", "One hopeful story from science and the world", "daily", true],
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
export const hasChosen = () => !!(account.get() || ls.get(KEY));
export async function setPrefs(next) {
  const clean = Object.fromEntries(SECTIONS.map((s) => [s.key, !!next[s.key]]));
  ls.set(KEY, clean);
  if (clean.sky !== account.astro()) await account.setAstro(clean.sky).catch(() => {});
  await account.save(clean).catch(() => {});
}

// ── The chooser (used in the first-day sheet and in Settings) ─
export function renderChooser(box, onChange) {
  const p = prefs();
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
