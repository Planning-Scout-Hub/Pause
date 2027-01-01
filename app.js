import { CONFIG } from "./config.js";
import { THOUGHTS, PROMPTS, FACTS } from "./content.js";
import { MYSTERIES, MYSTERIES_START, MYSTERY_LINKS } from "./mysteries.js";
import { renderNearby, initNearby, refreshNearbySettings, getWeather, getPlace, moonFor } from "./nearby.js";
import { initForYou, renderForYou, noteCard } from "./foryou.js";
import { footer, initExtras } from "./extras.js";
import * as Sections from "./sections.js";
import { CURATED, CURATED_START, TOPIC_START } from "./curated.js";
import { PROMPTS_DAILY, FACTS_DAILY, DAILY_START, FACTS_SOURCED, FACTS_SOURCED_START } from "./daily.js";
import * as Astro from "./astro.js";
import { InkPad, inkCanvas, hasInk } from "./notebook.js";
import { kv, outbox } from "./localdb.js";

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const SITE_URL = location.origin + location.pathname;
const MAIN_URL = "https://pauskit.com/"; // the address we share (GitHub Pages, DNS only: not affected by Cloudflare blocks in Spain)
const BACKUP_URL = "https://pause-diary.pages.dev/";

// ── Anonymous usage counts (no names, emails or journal text; just "a visit happened", "an entry was saved") ──
const SRC = (() => {
  const q = new URLSearchParams(location.search).get("src");
  const ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
  const now = q || (/instagram/.test(ref) ? "instagram" : ref && !ref.includes(location.hostname) ? ref : "");
  try { if (now && !localStorage.getItem("pk_src")) localStorage.setItem("pk_src", now); return localStorage.getItem("pk_src") || now || "direct"; } catch { return now || "direct"; }
})();
const DEVICE = /iphone|ipad|ipod/i.test(navigator.userAgent) ? "ios" : /android/i.test(navigator.userAgent) ? "android" : "desktop";
function track(name, detail = "") {
  try {
    if (!CONFIG.SUPABASE_URL) return;
    const standaloneNow = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    fetch(`${CONFIG.SUPABASE_URL}/rest/v1/events`, { method: "POST", keepalive: true,
      headers: { apikey: CONFIG.SUPABASE_ANON_KEY, Authorization: `Bearer ${CONFIG.SUPABASE_ANON_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ name, detail: String(detail).slice(0, 60), src: SRC.slice(0, 60), device: DEVICE, installed: !!standaloneNow }) }).catch(() => {});
  } catch {}
}
(() => { try { const d = new Date().toISOString().slice(0, 10); if (localStorage.getItem("pk_visit") !== d) { const first = !localStorage.getItem("pk_visit"); localStorage.setItem("pk_visit", d); track(first ? "first_visit" : "visit"); } } catch {} })();

// ── Safe localStorage helpers ────────────────────────────────
const store = {
  get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};
const K = {
  drafts: "pause_drafts", pending: "pause_pending", after: "pause_after_auth", invite: "pause_invite", knownFriends: "pause_known_friends",
  astro: "pause_astro", demoUser: "pause_demo_user", demoEntries: "pause_demo_entries", demoProfile: "pause_demo_profile",
  lastUser: "pause_last_user", savedAt: "pause_saved_at", newsSeen: "pause_news_seen", newsUsed: "pause_news_used", writeMode: "pause_write_mode",
};
// A first visit on this device: checked before the app saves anything (no closed welcome, no account session, no earlier settings)
const FIRST_VISIT = (() => { try { return !Object.keys(localStorage).some((k) => k === "pk_welcome_done" || k === "pk_seen_features" || k === "pk_sections" || k.startsWith("pause_") || k.startsWith("sb-")); } catch { return false; } })();
if (FIRST_VISIT) store.set(K.astro, false); // astrology is opt-in for new visitors
const inkKey = (date) => "ink:" + date; // handwritten page drafts live in IndexedDB (localdb.js), one per day
try { navigator.storage?.persist?.(); } catch { /* ignore */ }

// ── Dates ────────────────────────────────────────────────────
const pad = (n) => String(n).padStart(2, "0");
const isoDate = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const niceDate = (s, opts = { weekday: "long", day: "numeric", month: "long" }) => parseISO(s).toLocaleDateString("en-GB", opts);
const addDays = (iso, n) => { const d = parseISO(iso); d.setDate(d.getDate() + n); return isoDate(d); };
const dayNum = (iso) => { const d = parseISO(iso); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); };
let TODAY = isoDate(); // the reader's own calendar day; moves on at their local midnight (see "New day" below)
const ordinal = (n) => n + (["th", "st", "nd", "rd"][(n % 100 > 10 && n % 100 < 14) ? 0 : n % 10] || "th");

// ── Backend ──────────────────────────────────────────────────
const DEMO = !CONFIG.SUPABASE_URL || !CONFIG.SUPABASE_ANON_KEY;
let sb = null, user = null, profile = null, friends = [];
let news = null; // good news + word of the day (news.json)

// Small helpers so a slow or blocked connection never leaves the page loading forever
function withTimeout(p, ms) { return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]); }
function loadScript(src, ms = 10000) {
  return withTimeout(new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("load")); document.head.appendChild(s); }), ms);
}
function showNetbar(on) {
  const n = document.getElementById("netbar"); if (!n) return;
  const offline = navigator.onLine === false;
  const msg = document.getElementById("netMsg");
  if (msg) msg.textContent = offline
    ? "You're offline. PausKIT still works: read today's page and write as usual. Anything you save reaches your journal when you're back online."
    : "Your connection can't reach PausKIT right now, so you're seeing the last saved page. Your drafts are safe on this device.";
  n.hidden = !(on || offline);
}
// True when a request failed because there's no connection (rather than the server refusing it)
function isNetErr(err) {
  if (navigator.onLine === false) return true;
  const m = String(err?.message || err || "");
  return /failed to fetch|networkerror|network request failed|load failed|timeout|offline|fetch/i.test(m) || err?.status === 0 || err?.name === "AuthRetryableFetchError";
}
const isDuplicate = (err) => err?.code === "23505" || /duplicate key/i.test(err?.message || "");
// Handwriting needs the "ink" column (supabase-setup.sql, step 8). Until it exists, handwritten pages wait safely on the device.
const isInkMissing = (err) => /\bink\b/i.test(err?.message || "") && (err?.code === "PGRST204" || err?.code === "42703" || /column/i.test(err?.message || ""));
const offlineError = () => Object.assign(new Error("offline"), { offline: true });
const newId = () => (crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)));

// The signed-in account is remembered on this device (id and email only), so someone who opens PausKIT
// offline is still "signed in": what they save waits in the outbox and reaches their journal later.
function rememberUser() { if (user && !user.offline && !DEMO) store.set(K.lastUser, { id: user.id, email: user.email, user_metadata: user.user_metadata || {} }); }
function useRememberedUser() { const last = store.get(K.lastUser); if (last?.id && !user) user = { ...last, offline: true }; return !!user; }

const api = {
  async init() {
    if (DEMO) { user = store.get(K.demoUser); return; }
    await loadScript("vendor/supabase.js"); // hosted with the app, no outside CDN
    if (!sb) {
      sb = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
      sb.auth.onAuthStateChange((_e, session) => {
        if (_e === "PASSWORD_RECOVERY") setTimeout(() => open("#newPassModal"), 0);
        // Offline, the sign-in can't be checked: keep the remembered account until the connection says otherwise
        if (!session && user?.offline && _e !== "SIGNED_OUT") return;
        const changed = (session?.user?.id || null) !== (user?.id || null) || (!!session && !!user?.offline);
        user = session?.user ?? null;
        rememberUser();
        if (changed) setTimeout(onAuthChanged, 0);
      });
    }
    let session = null, netProblem = false;
    try { const { data, error } = await withTimeout(sb.auth.getSession(), 8000); session = data?.session ?? null; if (error && isNetErr(error)) netProblem = true; }
    catch { netProblem = true; }
    user = session?.user ?? null;
    if (!user && (netProblem || navigator.onLine === false)) useRememberedUser();
    rememberUser();
  },
  async signUp(email, password, astro = true) {
    store.set(K.astro, astro);
    if (DEMO) { user = { id: "demo", email }; store.set(K.demoUser, user); return { needsConfirm: false }; }
    const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: SITE_URL, data: { astro } } });
    if (error) throw error;
    // Supabase hides whether an email is taken: an existing account comes back with no identities
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) throw new Error("You already have an account with this email. Tap 'Log in' below and use your password.");
    return { needsConfirm: !data.session };
  },
  async signIn(email, password) {
    if (DEMO) { user = { id: "demo", email }; store.set(K.demoUser, user); return; }
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw new Error(/invalid login/i.test(error.message) ? "That email and password don't match. Try again, or tap 'Forgot your password?' below to set a new one." : /not confirmed/i.test(error.message) ? "This email hasn't been confirmed yet. Try creating the account again." : error.message);
  },
  async resetPassword(email) {
    if (DEMO) return;
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: SITE_URL });
    if (error) throw new Error(/rate limit|security purposes/i.test(error.message) ? "Too many reset requests. Please wait a few minutes and try again." : error.message);
  },
  async setPassword(password) {
    const { error } = await sb.auth.updateUser({ password });
    if (error) throw error;
  },
  async sendFeedback(row) {
    if (DEMO) return;
    const { error } = await sb.from("feedback").insert(row);
    if (error) throw error;
  },
  async setAstro(on) {
    store.set(K.astro, on);
    if (DEMO || !user) return;
    const { data, error } = await sb.auth.updateUser({ data: { astro: on } });
    if (error) throw error;
    if (data?.user) user = data.user;
  },
  async signOut() { store.del(K.lastUser); if (DEMO) store.del(K.demoUser); else if (sb) await sb.auth.signOut().catch(() => {}); user = null; profile = null; friends = []; },
  async listEntries() {
    if (DEMO) return (store.get(K.demoEntries) || []).sort((a, b) => b.created_at.localeCompare(a.created_at));
    const { data, error } = await sb.from("entries").select("*").order("entry_date", { ascending: false }).order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },
  async addEntry(entry) {
    if (!DEMO && (!sb || user?.offline || navigator.onLine === false)) throw offlineError();
    if (DEMO) { const all = store.get(K.demoEntries) || []; const row = { ...entry, id: String(Date.now()), created_at: new Date().toISOString() }; all.push(row); store.set(K.demoEntries, all); return row; }
    const { data, error } = await sb.from("entries").insert(entry).select().single();
    if (error) throw error;
    return data;
  },
  async updateEntry(id, patch) {
    if (DEMO) { const all = store.get(K.demoEntries) || []; const i = all.findIndex((e) => e.id === id); if (i >= 0) { all[i] = { ...all[i], ...patch }; store.set(K.demoEntries, all); return all[i]; } return null; }
    if (!sb || user?.offline || navigator.onLine === false) throw offlineError();
    const { data, error } = await sb.from("entries").update(patch).eq("id", id).select().single();
    if (error) throw error;
    return data;
  },
  async removeEntry(id) {
    if (DEMO) { store.set(K.demoEntries, (store.get(K.demoEntries) || []).filter((e) => e.id !== id)); return; }
    const { error } = await sb.from("entries").delete().eq("id", id);
    if (error) throw error;
  },
  async saveDraft(date, body) {
    if (DEMO || !user) return;
    if (!body.trim()) { await sb.from("drafts").delete().eq("entry_date", date); return; }
    await sb.from("drafts").upsert({ user_id: user.id, entry_date: date, body, updated_at: new Date().toISOString() }, { onConflict: "user_id,entry_date" });
  },
  async listDrafts() { if (DEMO || !user) return []; const { data } = await sb.from("drafts").select("entry_date, body, updated_at"); return data || []; },
  async deleteDraft(date) { if (!DEMO && user) await sb.from("drafts").delete().eq("entry_date", date); },
  async getProfile() {
    if (DEMO) return store.get(K.demoProfile);
    const { data } = await sb.from("profiles").select("*").eq("user_id", user.id).maybeSingle();
    return data;
  },
  async saveProfile(p) {
    if (DEMO) { store.set(K.demoProfile, p); return p; }
    const { data, error } = await sb.from("profiles").upsert({ ...p, user_id: user.id, updated_at: new Date().toISOString() }, { onConflict: "user_id" }).select().single();
    if (error) throw error;
    return data;
  },
  // Friends = accepted invites only
  async listFriends() {
    if (DEMO) return [];
    const { data: rows, error } = await sb.from("friendships").select("*");
    if (error) throw error;
    const ids = rows.map((r) => (r.user_a === user.id ? r.user_b : r.user_a));
    if (!ids.length) return [];
    const { data: profs } = await sb.from("profiles").select("*").in("user_id", ids);
    return ids.map((id) => ({ user_id: id, ...(profs || []).find((p) => p.user_id === id) }));
  },
  async createInvite() {
    if (DEMO) throw new Error("Invites work on the live site once you're signed in.");
    const code = Array.from(crypto.getRandomValues(new Uint8Array(9)), (b) => "abcdefghjkmnpqrstuvwxyz23456789"[b % 31]).join("");
    const { error } = await sb.from("invites").insert({ code, inviter_name: profile?.display_name || null });
    if (error) throw error;
    return code;
  },
  async getInvite(code) {
    if (DEMO) return null;
    const { data, error } = await sb.rpc("get_invite", { p_code: code });
    if (error) throw error;
    return (data || [])[0] || null;
  },
  async acceptInvite(code) { const { data, error } = await sb.rpc("accept_invite", { p_code: code }); if (error) throw error; return data; },
  async removeFriend(id) {
    const [a, b] = [user.id, id].sort();
    const { error } = await sb.from("friendships").delete().eq("user_a", a).eq("user_b", b);
    if (error) throw error;
  },
};

// ── Building one diary page for any date ─────────────────────
const skyCache = {};
function skyFor(iso) {
  if (!(iso in skyCache)) { try { skyCache[iso] = Astro.skyForDay(parseISO(iso)); } catch (e) { console.warn(e); skyCache[iso] = null; } }
  return skyCache[iso];
}
const myChart = () => (profile?.birth_date ? Astro.natalChart(profile) : null);
// Astrology is optional: saved on the account (or on this device for guests)
function astroOn() {
  const m = user && !DEMO ? user.user_metadata?.astro : undefined;
  return m !== undefined ? m !== false : store.get(K.astro) !== false;
}
function applyAstro() { const on = astroOn(); document.querySelectorAll("[data-astro]").forEach((e) => (e.hidden = !on)); }

function buildDay(iso) {
  const n = dayNum(iso);
  const astro = astroOn();
  const sky = astro ? skyFor(iso) : null;
  const chart = astro ? myChart() : null;
  const personal = sky && chart ? Astro.personalTheme(sky, chart) : null;
  // The day's theme comes from the Word of the day, chosen from that day's good news
  const word = newsFor(iso)?.word || null;
  const themes = Object.keys(THOUGHTS);
  const theme = THOUGHTS[word?.theme] ? word.theme : themes[n % themes.length];
  const pick = (arr, o = 0) => arr[(n + o) % arr.length];
  // From 15 Nov 2026, Food for Thought is "the mysteries": one per day, never repeated.
  // Earlier days keep their original thought so saved journals still match.
  const mi = dayNum(iso) - dayNum(MYSTERIES_START);
  const thought = mi >= 0 && mi < MYSTERIES.length ? { ...MYSTERIES[mi], links: MYSTERIES[mi].links || MYSTERY_LINKS[mi] || [] } : pick(THOUGHTS[theme]);
  // From 19 Nov 2026, prompts and facts are one-per-day lists too (never repeated); earlier days unchanged.
  const di = dayNum(iso) - dayNum(DAILY_START);
  const prompt = di >= 0 && di < PROMPTS_DAILY.length ? PROMPTS_DAILY[di] : pick(PROMPTS[theme]);
  // From 9 Dec 2026, random facts come with a topic and a clickable source (FACTS_SOURCED).
  const si = dayNum(iso) - dayNum(FACTS_SOURCED_START);
  const fact = si >= 0 && si < FACTS_SOURCED.length ? FACTS_SOURCED[si]
    : di >= 0 && di < FACTS_DAILY.length ? FACTS_DAILY[di] : pick(FACTS, 6);
  return { iso, sky, theme, word, personal, thought, prompt, fact };
}

let viewISO = TODAY;
let day = buildDay(viewISO);

// ── Render ───────────────────────────────────────────────────
function renderPage() {
  day = buildDay(viewISO);
  $("#appName").textContent = CONFIG.APP_NAME;
  $("#title").textContent = parseISO(viewISO).toLocaleDateString("en-GB", { weekday: innerWidth < 380 ? "short" : "long", day: "numeric", month: "long", year: "numeric" });
  applyAstro();
  const w = day.word;
  $("#word").textContent = w ? w.word : "…";


  $("#thoughtText").textContent = day.thought.text;
  $("#thoughtMore").textContent = day.thought.more;
  $("#thoughtAsk").textContent = day.thought.ask;
  $("#thoughtX").replaceChildren(footer({ section: "Food for Thought", title: day.thought.text, context: `${day.thought.more} Question to think about: ${day.thought.ask}`, sources: day.thought.links || [] }, "thought_link_click") || "");
  $("#factText").textContent = day.fact.text;
  $("#factMore").textContent = day.fact.more;
  $("#factTopic").textContent = day.fact.topic || "";
  $("#factX").replaceChildren(footer({ section: `Random Fact (${day.fact.topic || "trivia"})`, title: day.fact.text, context: day.fact.more || "", sources: day.fact.source?.url ? [day.fact.source] : [] }, "fact_source_click") || "");
  $("#promptText").textContent = day.prompt.text;
  $("#promptWhy").textContent = day.prompt.why;
  const box = $("#starters");
  box.innerHTML = "";
  day.prompt.starters.forEach((s) => box.append(el("button", { type: "button", className: "starter", textContent: s, onclick: () => insertStarter(s) })));

  renderStrip();
  if (day.sky || astroOn()) renderSky();
  renderWriter();
  renderNews();
  renderAINews();
  renderOnThisDay();
  applySections();
  renderNearby(viewISO);
  renderForYou(viewISO);
  renderCuriosities(viewISO);
  $("#jnoteOut").replaceChildren();
  if (DEMO) $("#demoBanner").hidden = false;
}

// ── Good news (prepared a day ahead by a scheduled job → news.json) ──
// news.json is fetched when the page opens, when it comes back into view, when the connection
// returns and every hour while open. The service worker keeps the last copy, and because the job
// prepares tomorrow's story in the afternoon (Spain time), tomorrow's page is usually already on
// the device before midnight, even if the reader is offline then.
let newsFetchedAt = 0;
async function loadNews() {
  let fresh = null;
  try { fresh = await withTimeout(fetch("news.json", { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }), 8000); showNetbar(false); newsFetchedAt = Date.now(); }
  catch { showNetbar(true); }
  const changed = !news || (fresh && fresh.updated !== news.updated);
  if (fresh) news = fresh; else news = news || { days: {} };
  if (changed) renderPage();
}
function refreshNewsIfOld(minutes = 10) { if (Date.now() - newsFetchedAt > minutes * 60000) { loadNews(); loadTopics(); } }

// ── Your sections: what each person chose to see ─────────────
// The reader's own order of sections (Settings → Your sections → Arrange order)
function applyOrder() {
  const ord = Sections.order();
  document.querySelectorAll("#secs [data-sec]").forEach((e) => { const i = ord.indexOf(e.dataset.sec); e.style.order = i < 0 ? 999 : i; });
}
function applySections() {
  for (const s of Sections.SECTIONS) {
    if (s.key === "sky" || s.group === "curious") continue; // sky follows the astrology setting; curiosities are built below
    const e = document.querySelector(`[data-sec="${s.key}"]`);
    if (e) e.hidden = !Sections.isOn(s.key);
  }
  applyOrder();
  const n = Sections.SECTIONS.filter((s) => Sections.isOn(s.key)).length;
  if ($("#setSectionsSub")) $("#setSectionsSub").textContent = `${n} on · choose what you see each day`;
}

// ── Curiosities (one verified fact per topic per day → topics.json; Space from NASA) ──
let topics = store.get("pk_topics_cache") || null;
async function loadTopics() {
  try {
    const t = await withTimeout(fetch("topics.json", { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }), 8000);
    const changed = !topics || t.updated !== topics.updated;
    topics = t; store.set("pk_topics_cache", { days: Object.fromEntries(Object.entries(t.days || {}).slice(-4)), updated: t.updated });
    if (changed) renderCuriosities(viewISO);
  } catch { /* keep what we have */ }
}
function curioSec(s, lead, bodyKids) {
  const d = el("details", { className: "sec curio" },
    el("summary", {}, el("h2", { className: "hand" }, el("span", { className: "ico", ariaHidden: "true", textContent: s.icon }), " " + s.name),
      el("p", { className: "lead", textContent: lead }), el("span", { className: "more-link", textContent: "tell me more" })),
    el("div", { className: "more" }, ...bodyKids));
  d.dataset.sec = s.key; d.style.order = Sections.order().indexOf(s.key);
  return d;
}
const outLink = (href, text, ev) => el("a", { href, target: "_blank", rel: "noopener", textContent: text, onclick: () => track(ev || "curio_link") });
function renderCuriosities(iso) {
  const box = $("#curiosities"); if (!box) return;
  const on = Sections.SECTIONS.filter((s) => s.group === "curious" && Sections.isOn(s.key));
  const openNow = new Set([...box.querySelectorAll("details[open]")].map((d) => d.dataset.sec));
  const items = [];
  for (const s of on) {
    if (s.key === "space") { items.push(spaceSec(s, iso)); continue; }
    // Hand-written, checked items come first (Day N after CURATED_START shows item N)
    const cur = CURATED[s.key];
    if (cur) {
      const n = Math.round((Date.parse(iso) - Date.parse(TOPIC_START[s.key] || CURATED_START)) / 864e5), x = n >= 0 ? cur[n] : null;
      if (x) { items.push(curatedSec(s, x)); continue; }
      if (CURATED_ONLY.has(s.key)) { items.push(curioSec(s, "Today's one is on its way: check back a little later.", [])); continue; }
    }
    // the day's own item; if the reader's date isn't prepared yet (time zones), the latest earlier one
    const days = topics?.days || {};
    const d = [iso, ...Object.keys(days).filter((k) => k < iso).sort().reverse()].find((k) => days[k]?.[s.key]);
    const it = d && days[d][s.key];
    if (!it) { items.push(curioSec(s, "Your first one arrives soon: new facts are added every day.", [el("p", { className: "fine", textContent: "Facts come from Wikipedia's 'Did you know' section, where editors check each one against a source." })])); continue; }
    items.push(curioSec(s, it.text, [
      el("p", { textContent: it.more }),
      footer({ section: s.name, title: it.text, context: it.more || "", sources: [{ name: `Wikipedia: ${it.link.name}`, url: it.link.url }, { name: "Wikipedia: Did you know", url: "https://en.wikipedia.org/wiki/Wikipedia:Did_you_know" }] }, "curio_link_" + s.key)]));
  }
  for (const d of items) if (openNow.has(d.dataset.sec)) d.open = true;
  box.replaceChildren(...items);
}
// Sections written by hand only (Wikipedia's "Did you know" facts weren't catchy enough here)
const CURATED_ONLY = new Set(["past", "countries", "science", "body", "mysteries", "myths", "inventions", "music", "books", "games"]);
function curatedSec(s, x) {
  const go = footer({ section: s.name, title: x.book ? `${x.book.title} by ${x.book.author} (${x.book.year})` : x.text, context: `${x.text} ${x.more} Why it matters: ${x.why}`, sources: [x.source, ...(x.more_sources || [])] }, "curio_link_" + s.key);
  if (x.book) {
    const b = x.book;
    const d = curioSec(s, `${b.title}, by ${b.author} (${b.year}). ${x.text}`, [
      el("p", { className: "book-meta" }, el("span", { textContent: b.genre }), el("span", { textContent: "For: " + b.forWho })),
      el("p", {}, el("b", { textContent: "What it's about: " }), x.more),
      el("p", {}, el("b", { textContent: "Why it's loved: " }), x.why), go]);
    return d;
  }
  return curioSec(s, x.text, [el("p", { textContent: x.more }), el("p", { className: "why" }, el("b", { textContent: "Why it matters: " }), x.why), go]);
}
// Space: a picture with its story (NASA's Astronomy Picture of the Day, or, when NASA's API is down,
// a picture from NASA's own Image Library), plus the latest space news from trusted outlets
// (via the Spaceflight News API) and the next rocket launch (The Space Devs' Launch Library).
const SPACE_Q = ["nebula", "galaxy hubble", "james webb telescope", "aurora from space station", "mars rover", "saturn cassini", "jupiter juno", "earth from orbit", "solar flare", "moon apollo", "comet", "star cluster", "milky way", "astronaut spacewalk"];
const TRUSTED_SPACE = /^(NASA|ESA|SpaceNews|Spaceflight Now|NASASpaceflight|Space\.com|SpacePolicyOnline|Ars ?Technica|The Planetary Society|Planetary Society|European Spaceflight|Reuters|The Verge|CNBC|BBC|The Guardian|Phys\.org|Universe Today|JPL|National Geographic|Smithsonian)/i;
const spaceCache = store.get("pk_space") || {};
const saveSpace = () => { for (const k of Object.keys(spaceCache)) if (spaceCache[k]?.at && Date.now() - spaceCache[k].at > 3 * 864e5) delete spaceCache[k]; store.set("pk_space", spaceCache); };
async function cachedJSON(key, url, maxAgeMs, ms = 8000) {
  const c = spaceCache[key];
  if (c && Date.now() - c.at < maxAgeMs) return c.data;
  try {
    const data = await withTimeout(fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }), ms);
    spaceCache[key] = { at: Date.now(), data }; saveSpace(); return data;
  } catch (e) { if (c) return c.data; throw e; }
}
const firstSents = (t, n = 3) => (t || "").replace(/\s+/g, " ").replace(/([.!?])\s+(?=[A-Z])/g, "$1\u0001").split("\u0001").slice(0, n).join(" ");
async function spacePicture(iso) {
  const d = iso > TODAY ? TODAY : iso;
  for (const day of [d, addDays(d, -1)]) {
    try {
      const a = await cachedJSON("apod_" + day, `https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&thumbs=true&date=${day}`, 30 * 864e5, 6000);
      const img = a.media_type === "image" ? a.url : a.thumbnail_url;
      if (!a.title) continue;
      return { title: a.title, img, text: firstSents(a.explanation), credit: `NASA Astronomy Picture of the Day, ${a.date}${a.copyright ? " · Image: " + a.copyright.trim() : ""}`,
        src: { name: "NASA: Astronomy Picture of the Day", url: `https://apod.nasa.gov/apod/ap${a.date.slice(2, 4)}${a.date.slice(5, 7)}${a.date.slice(8, 10)}.html` } };
    } catch { /* NASA's API is often busy: fall back below */ }
  }
  const n = dayNum(d), q = SPACE_Q[n % SPACE_Q.length];
  const r = await cachedJSON("nasaimg_" + q, `https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=image&year_start=2000`, 14 * 864e5);
  const items = (r.collection?.items || []).filter((x) => x.data?.[0]?.description?.length > 80 && x.links?.[0]?.href);
  if (!items.length) throw new Error("no image");
  const it = items[Math.floor(n / SPACE_Q.length) % items.length], m = it.data[0];
  return { title: m.title, img: it.links[0].href, text: firstSents(m.description.replace(/<[^>]+>/g, "")), credit: `NASA Image and Video Library${m.center ? " · " + m.center : ""}${m.date_created ? ", " + m.date_created.slice(0, 10) : ""}`,
    src: { name: "NASA Image and Video Library", url: `https://images.nasa.gov/details/${encodeURIComponent(m.nasa_id)}` } };
}
function spaceSec(s, iso) {
  const sec = curioSec(s, "Looking up today's sky story…", []);
  const body = sec.querySelector(".more"), lead = sec.querySelector(".lead");
  (async () => {
    const kids = [], sources = [], ctx = [];
    let pic = null;
    try { pic = await spacePicture(iso); } catch { /* shown below */ }
    if (pic) {
      lead.textContent = pic.title;
      kids.push(pic.img ? el("img", { className: "apod", src: pic.img, alt: pic.title, loading: "lazy" }) : "", el("p", { textContent: pic.text }), el("p", { className: "fine", textContent: pic.credit }));
      sources.push(pic.src); ctx.push(pic.text);
    }
    if (iso === TODAY) {
      try {
        const l = await cachedJSON("launch", "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=3&mode=list&hide_recent_previous=true", 3 * 3600e3);
        const x = (l.results || []).find((r) => Date.parse(r.net) > Date.now() - 3600e3);
        if (x) {
          const when = new Date(x.net).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
          kids.push(el("p", { className: "space-launch" }, el("b", { textContent: "🚀 Next launch: " }), `${x.name}${x.lsp_name ? ` (${x.lsp_name})` : ""}, ${when} your time${x.location ? `, from ${x.location}` : ""}.${x.status?.abbrev && x.status.abbrev !== "Go" ? ` Status: ${x.status.name}.` : ""}`));
          sources.push({ name: "The Space Devs: Launch Library", url: `https://thespacedevs.com/llapi` }); ctx.push(kids[kids.length - 1].textContent);
        }
      } catch { /* optional */ }
      try {
        const nw = await cachedJSON("news", "https://api.spaceflightnewsapi.net/v4/articles/?limit=20", 2 * 3600e3);
        const arts = (nw.results || []).filter((x) => TRUSTED_SPACE.test(x.news_site || "")).slice(0, 3);
        if (arts.length) {
          kids.push(el("p", { className: "space-h" }, el("b", { textContent: "Latest from space" })),
            el("ul", { className: "recent" }, ...arts.map((x) => el("li", {}, outLink(x.url, x.title, "space_news"), ` · ${x.news_site}`))));
          if (!pic) lead.textContent = arts[0].title;
          sources.push(...arts.map((x) => ({ name: x.news_site, url: x.url }))); ctx.push("Latest space news: " + arts.map((x) => `${x.title} (${x.news_site}): ${firstSents(x.summary, 2)}`).join(" | "));
        }
      } catch { /* optional */ }
    }
    if (!kids.length) { lead.textContent = "Couldn't reach the space sources just now. Try again later."; return; }
    kids.push(footer({ section: "Space", title: pic?.title || "Today's space news", context: ctx.join(" "), sources }, "space_link"));
    body.replaceChildren(...kids.filter(Boolean));
  })();
  return sec;
}

// ── The section chooser ───────────────────────────────────────
let chooserFrom = "";
function openSections(from = "settings") {
  chooserFrom = from; store.del("pk_choose_after_signup");
  $("#sectionsTitle").textContent = from === "signup" ? "Welcome! Make PausKIT yours" : "Make PausKIT yours";
  let timer;
  const p = Sections.prefs(); p.order = Sections.order(p);
  const changed = () => { clearTimeout(timer); timer = setTimeout(async () => { await Sections.setPrefs(p); applyAstro(); renderPage(); }, 250); };
  Sections.renderChooser($("#chooser"), changed, p);
  const tab = (t) => {
    document.querySelectorAll("[data-ctab]").forEach((b) => { const on = b.dataset.ctab === t; b.classList.toggle("on", on); b.setAttribute("aria-selected", String(on)); });
    $("#chooser").hidden = t !== "pick"; $("#orderer").hidden = t !== "order";
    if (t === "order") Sections.renderOrderer($("#orderer"), p, changed);
    if (t === "pick") Sections.renderChooser($("#chooser"), changed, p);
  };
  document.querySelectorAll("[data-ctab]").forEach((b) => (b.onclick = () => { tab(b.dataset.ctab); track("sections_tab", b.dataset.ctab); }));
  tab(from === "order" ? "order" : "pick");
  open("#sectionsModal"); track("sections_open", from);
}
$("#sectionsDone").onclick = () => {
  close("#sectionsModal"); track("sections_done", Sections.SECTIONS.filter((s) => Sections.isOn(s.key)).map((s) => s.key).join(","));
  if (chooserFrom === "signup") toast("Your page is ready ✎");
};

// One story per day, picked by the reader's own date. If that date has no story on this device yet
// (offline, or the reader's midnight came before Spain's), PausKIT shows a recent story this device
// has never shown: first the spare stories the job keeps for this ("extras"), then earlier days'
// stories the reader missed. The choice is remembered, so the page stays the same all day.
const storyKey = (s) => s.link || s.headline;
const FALLBACK_WORD = { Health: ["Healing", "The Body"], "AI & Tech": ["Ingenuity", "Curiosity"], Planet: ["Renewal", "Nature"], Community: ["Together", "Kindness"],
  Science: ["Wonder", "Small Wonders"], Longevity: ["Vitality", "Time"], Climate: ["Renewal", "Nature"], Demographics: ["Belonging", "Home"],
  "Mind & Brain": ["Awareness", "The Self"], Space: ["Wonder", "Curiosity"] };
function recentStories(iso) {
  const days = news?.days || {}, oldest = addDays(iso, -14), extras = [], missed = [];
  for (const d of Object.keys(days).sort().reverse()) {
    if (d > iso || d < oldest) continue;
    for (const x of days[d].extras || []) if (x && x.headline && x.story && x.link) extras.push({ ...x, word: x.word || null });
    if (d < iso && days[d].headline) missed.push(days[d]);
  }
  return [...extras, ...missed];
}
function newsFor(iso) {
  if (!news) return null;
  const days = news.days || {};
  if (days[iso]) return days[iso];
  if (iso > TODAY) return null;
  const seen = store.get(K.newsSeen) || {};
  const pool = recentStories(iso);
  const withWord = (s) => { if (s.word) return { ...s, fallback: true }; const [w, theme] = FALLBACK_WORD[s.topic] || ["Wonder", "Small Wonders"]; return { ...s, fallback: true, word: { word: w, meaning: `Inspired by today's good news: ${s.headline}`, theme } }; };
  if (seen[iso]) { const s = pool.find((x) => storyKey(x) === seen[iso]); return s ? withWord(s) : null; }
  if (iso !== TODAY) return null;
  const used = new Set([...(store.get(K.newsUsed) || []), ...Object.values(seen)]);
  const pick = pool.find((x) => !used.has(storyKey(x)));
  if (!pick) return null;
  seen[iso] = storyKey(pick);
  store.set(K.newsSeen, Object.fromEntries(Object.entries(seen).sort().slice(-90)));
  return withWord(pick);
}
// Remembers what this device has shown, so a story never comes back as "new" on a later day
function markNewsShown(n) {
  const used = store.get(K.newsUsed) || [], k = storyKey(n);
  if (!used.includes(k)) { used.push(k); store.set(K.newsUsed, used.slice(-300)); }
}
// ── AI News: one important AI story every few hours (ai_news.json, written by .github/workflows/ai_news.yml) ──
let aiNews = store.get("pk_ai_news") || null;
async function loadAINews() {
  try {
    const d = await withTimeout(fetch("ai_news.json", { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }), 8000);
    const changed = !aiNews || d.updated !== aiNews.updated;
    aiNews = { updated: d.updated, stories: (d.stories || []).slice(0, 20) }; store.set("pk_ai_news", aiNews);
    if (changed) renderAINews();
  } catch { /* keep what we have */ }
}
function renderAINews() {
  const lead = $("#aiLead"), body = $("#aiBody");
  if (!lead || !Sections.isOn("ainews")) return;
  const list = aiNews?.stories || [];
  const x = viewISO >= TODAY ? list[0] : list.find((s) => s.date <= viewISO);
  if (!x) { lead.textContent = navigator.onLine === false ? "AI news will load when you're back online." : "The first AI story is on its way: check back soon."; body.replaceChildren(); return; }
  const ago = Math.round((Date.now() - Date.parse(x.at)) / 3600e3);
  lead.textContent = x.headline;
  const earlier = list.filter((s) => s !== x && s.date >= addDays(x.date, -3)).slice(0, 3);
  body.replaceChildren(
    el("p", { className: "fine", textContent: viewISO >= TODAY ? (ago < 1 ? "Updated within the last hour" : ago < 24 ? `Updated ${ago} hour${ago === 1 ? "" : "s"} ago` : `From ${niceDate(x.date)}`) + " · refreshed every few hours" : `From ${niceDate(x.date)}` }),
    el("p", { textContent: x.story }),
    x.why ? el("p", { className: "ask" }, "What it means for us: ", el("em", { textContent: x.why })) : "",
    el("a", { className: "source-link", href: x.link, target: "_blank", rel: "noopener", textContent: `Read the full story at ${x.source} →`, onclick: () => track("ainews_click", x.source) }),
    earlier.length ? el("div", { className: "ai-earlier" }, el("p", { className: "space-h" }, el("b", { textContent: "Earlier in AI" })),
      el("ul", { className: "recent" }, ...earlier.map((e) => el("li", {}, el("a", { href: e.link, target: "_blank", rel: "noopener", textContent: e.headline, onclick: () => track("ainews_earlier") }), ` · ${e.source}`)))) : "",
    footer({ section: "AI News", title: x.headline, context: `${x.story} ${x.why ? "What it means: " + x.why : ""}`, sources: [{ name: x.source, url: x.link }, ...(x.also || []).map((a) => ({ name: a.source, url: a.link }))] }, "ainews_link"));
}
setInterval(() => { if (document.visibilityState === "visible" && Sections.isOn("ainews")) loadAINews(); }, 30 * 60e3);

function renderNews() {
  const n = newsFor(viewISO);
  const show = (on) => { $("#newsBody").hidden = !on; $("#newsMore").hidden = !on; };
  if (!n) {
    $("#newsTopic").textContent = "";
    $("#newsLead").textContent = !news ? "Loading today's good news…" : viewISO > TODAY ? "This day's good news arrives at midnight." : viewISO === TODAY ? (navigator.onLine === false ? "You're offline. Today's good news will appear when you're back online." : "Today's good news is on its way: check back in a little while.") : "No good news was saved for this day.";
    show(false);
    return;
  }
  if (viewISO === TODAY) markNewsShown(n);
  show(true);
  $("#newsTopic").textContent = (n.topic || "") + (n.fallback ? (n.topic ? " · " : "") + "a recent story you haven't seen" : "");
  $("#newsLead").textContent = n.headline;
  $("#newsStory").textContent = n.story || "";
  $("#newsWhy").textContent = n.why || "";
  $("#newsWhyWrap").hidden = !n.why;
  const link = $("#newsLink");
  link.onclick = () => track("news_click");
  link.href = n.link;
  link.textContent = `Read the full story at ${n.source} →`;
  $("#newsX").replaceChildren(footer({ section: `Good News (${n.topic || "news"})`, title: n.headline, context: `${n.story || ""} ${n.why ? "What it means: " + n.why : ""}`, sources: [{ name: n.source, url: n.link }] }, "news_click"), );
}
function renderOnThisDay() {
  const box = $("#onThisDay");
  // Saved per day by the daily job; older news.json files had a single onThisDay block
  const mmdd = viewISO.slice(5);
  const otd = news?.days?.[viewISO]?.otd || (news?.onThisDay?.date === mmdd ? news.onThisDay : null);
  if (!otd || !otd.events?.length) { box.hidden = true; return; }
  const ev = otd.events[dayNum(viewISO) % otd.events.length];
  box.innerHTML = "";
  box.append(el("b", { textContent: `On this day in ${ev.year}: ` }), ev.text, " ", ev.link ? el("a", { href: ev.link, target: "_blank", rel: "noopener", textContent: "Wikipedia" }) : "");
  box.hidden = false;
}

function renderStrip() {
  const strip = $("#dayStrip");
  strip.innerHTML = "";
  for (let i = -5; i <= 5; i++) {
    const iso = addDays(TODAY, i);
    const d = parseISO(iso);
    const b = el("button", { type: "button", className: "day" + (iso === viewISO ? " on" : "") + (i === 0 ? " today" : "") + (i > 0 ? " future" : ""), title: niceDate(iso) },
      el("span", { textContent: i === 0 ? "Today" : d.toLocaleDateString("en-GB", { weekday: "short" }) }), el("b", { textContent: d.getDate() }));
    b.onclick = () => { viewISO = iso; renderPage(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    strip.append(b);
  }
  const on = strip.querySelector(".on");
  if (on) strip.scrollLeft = on.offsetLeft - strip.clientWidth / 2 + on.clientWidth / 2;
}

function renderSky() {
  const sky = day.sky;
  if (!sky) { $("#skyHeadline").textContent = "The sky data couldn't load. Check your connection and refresh."; $("#personal").innerHTML = ""; return; }
  const h = sky.headline;
  $("#skyGlyph").textContent = h.planet ? Astro.glyph(h.planet) : h.type === "phase" ? ["🌑", "🌓", "🌕", "🌗"][h.quarter] : h.type === "eclipse" ? "🌘" : Astro.SIGNS.find((s) => s.name === sky.moon.sign).glyph;
  const seed = Math.floor(Date.parse(viewISO) / 86400000);
  $("#skyHeadline").textContent = Astro.catchyHeadline(sky, seed);
  $("#skyTech").textContent = `In the sky: ${h.title}${sky.events.length > 1 ? ` (plus ${sky.events.length - 1} more)` : ""}`;
  $("#skyExplain").textContent = Astro.explainHeadline(sky);
  const km = Math.round(sky.moon.distanceKm);
  const when = viewISO === TODAY ? "Tonight's" : viewISO < TODAY ? "That night's" : "That night's";
  $("#moonLine").textContent = `${when} Moon: ${sky.moon.phaseName} in ${sky.moon.sign}, ${Math.round(sky.moon.illumination * 100)}% lit, about ${km.toLocaleString("en-GB")} km away. Its light takes ${(km / 299792).toFixed(2)} seconds to reach you.${sky.retros.length ? ` Retrograde: ${sky.retros.join(", ")}.` : ""}`;
  const ul = $("#planetList");
  ul.innerHTML = "";
  Astro.PLANETS.forEach((p) => { const x = sky.pos[p]; ul.append(el("li", { textContent: `${Astro.glyph(p)} ${p}: ${x.deg}° ${x.sign.name}${x.retro ? " (retrograde)" : ""}` })); });
  if (sky.events.length > 1) ul.append(el("li", { textContent: `Also: ${sky.events.slice(1).map((e) => e.title).join("; ")}` }));
  renderPersonal();
}

function renderPersonal() {
  const box = $("#personal");
  box.innerHTML = "";
  const sky = day.sky;
  if (!sky) return;
  if (!user) {
    box.append(el("h3", { textContent: "How does this affect you?" }),
      el("p", { textContent: "Create a free account and add your birth date, time and place. Your daily reading will then come from where today's sky lands in your own chart." }),
      el("button", { className: "share-btn", type: "button", textContent: "See my reading", onclick: () => { store.set(K.after, "birth"); openAuth("signup", "chart"); } }));
    return;
  }
  const chart = myChart();
  if (!chart && user.offline) { box.append(el("p", { className: "fine", textContent: "Your personal reading will appear when you're back online." })); return; }
  if (!chart) {
    box.append(el("h3", { textContent: "Your personal reading" }),
      el("p", { textContent: "Add your birth details to make your daily reading personal." }),
      el("button", { className: "share-btn", type: "button", textContent: "Add birth details", onclick: () => openBirth() }));
    return;
  }
  const pd = Astro.personalDay(sky, chart);
  const big3 = [`☉ ${chart.pos.Sun.sign.name}`, chart.hasTime ? `☽ ${chart.pos.Moon.sign.name}` : null, chart.ascSign ? `↑ ${chart.ascSign.name}` : null].filter(Boolean).join(" · ");
  box.append(el("h3", { textContent: viewISO === TODAY ? "Your day" : `Your day · ${niceDate(viewISO, { weekday: "short", day: "numeric", month: "short" })}` }), el("p", { className: "fine big3", textContent: big3 }));
  const hr = day.personal && Astro.HOUSE_READING[day.personal.house];
  if (hr) box.append(el("p", { textContent: hr.text }));
  if (pd.notes.length) { const ul = el("ul"); pd.notes.forEach((n) => ul.append(el("li", { textContent: Astro.describeTransit(n, sky.pos[n.transit].retro) }))); box.append(ul); }
  if (hr) box.append(el("p", { className: "goodfor" }, el("b", { textContent: "Good for: " }), hr.good, el("br"), el("b", { textContent: "Go easy on: " }), hr.easy));
  if (!chart.hasTime) box.append(el("p", { className: "fine", textContent: "Add your birth time for a more precise reading." }));
}

// ── Writing area & drafts (kept for every date until saved) ──
// Two ways to write the same page: typing, or by hand on lined paper (notebook.js).
// Both are kept per day on this device until saved, and one entry can hold both.
const ta = $("#entry");
const drafts = () => store.get(K.drafts) || {};
function setDraft(date, body) { const d = drafts(); if (body.trim()) d[date] = { body, t: Date.now() }; else delete d[date]; store.set(K.drafts, d); }
function autosize() { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + "px"; }
let lastInputAt = 0;      // used to avoid flipping the page at midnight while someone is writing
let writerDate = null;    // which day the writing area currently shows
let writeMode = store.get(K.writeMode) === "hand" ? "hand" : "type";
const inkPad = new InkPad($("#inkpad"), { onChange: (value) => onInk(value) });
inkPad.date = null;

function setWriteMode(mode, focus = false) {
  writeMode = mode === "hand" ? "hand" : "type";
  store.set(K.writeMode, writeMode);
  document.querySelectorAll("#writeMode button").forEach((b) => { const on = b.dataset.mode === writeMode; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  $(".lined").hidden = writeMode !== "type";
  $("#inkpad").hidden = writeMode !== "hand";
  if (writeMode === "hand") inkPad.resize(true);
  else if (focus && !ta.disabled) ta.focus();
  updateModeDots();
}
document.querySelectorAll("#writeMode button").forEach((b) => (b.onclick = () => setWriteMode(b.dataset.mode, true)));
// A small dot on the other tab when that side of the page has something on it
function updateModeDots() {
  const typed = !!ta.value.trim(), drawn = !inkPad.isEmpty();
  document.querySelector('#writeMode [data-mode="type"]').classList.toggle("has", typed && writeMode !== "type");
  document.querySelector('#writeMode [data-mode="hand"]').classList.toggle("has", drawn && writeMode !== "hand");
}

function renderWriter() {
  const future = viewISO > TODAY;
  ta.disabled = future;
  $("#saveBtn").disabled = future;
  ta.placeholder = future ? `This page opens on ${niceDate(viewISO)}. Come back then to write.` : `Start anywhere… or try: "${day.prompt.starters[0]}"`;
  inkPad.setEnabled(!future);
  inkPad.setHint(future ? `This page opens on ${niceDate(viewISO)}.` : matchMedia("(pointer: coarse)").matches ? "Write here with your finger or a stylus ✎" : "Write here with your mouse or a pen ✎");
  // Re-rendering the same day (new news, sign-in…) must not disturb someone mid-sentence
  if (writerDate !== viewISO) {
    writerDate = viewISO;
    ta.value = future ? "" : (drafts()[viewISO]?.body || "");
    $("#draftNote").textContent = future ? "A sneak peek of a page that hasn't opened yet." : viewISO < TODAY ? `Writing for ${niceDate(viewISO)}.` : "Your words are kept safely as you type.";
    const date = viewISO;
    inkPad.date = date; inkPad.load(null);
    if (!future) kv.get(inkKey(date)).then((v) => { if (inkPad.date === date && inkPad.isEmpty() && v) { inkPad.load(v); updateModeDots(); } }).catch(() => {});
  }
  autosize();
  updateModeDots();
}
let cloudTimer;
function onType() {
  autosize();
  lastInputAt = Date.now();
  const date = viewISO;
  setDraft(date, ta.value);
  $("#draftNote").textContent = user && !user.offline && navigator.onLine !== false ? "Saving your draft…" : "Draft kept on this device.";
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(async () => {
    try { if (!user || user.offline || navigator.onLine === false) throw offlineError(); await api.saveDraft(date, ta.value); $("#draftNote").textContent = "Draft saved to your account."; }
    catch { $("#draftNote").textContent = "Draft kept on this device."; }
  }, 1200);
  updateModeDots();
}
let inkTimer;
function onInk(value) {
  lastInputAt = Date.now();
  const date = inkPad.date;
  if (!date || date > TODAY) return;
  clearTimeout(inkTimer);
  inkTimer = setTimeout(() => {
    (value ? kv.set(inkKey(date), value) : kv.del(inkKey(date)))
      .then(() => { if (inkPad.date === date) $("#draftNote").textContent = "Your page is kept on this device until you save it."; })
      .catch(() => toast("This device is out of storage space, so the page couldn't be kept. Please save it now."));
  }, 300);
  updateModeDots();
}
ta.addEventListener("input", onType);
ta.addEventListener("keydown", (e) => { if ((e.metaKey || e.ctrlKey) && e.key === "Enter") save(); });
function insertStarter(text) {
  if (ta.disabled) return;
  if (writeMode !== "type") setWriteMode("type"); // starters are typed lines
  const sep = ta.value && !ta.value.endsWith("\n") ? "\n\n" : "";
  ta.value += sep + text + " ";
  onType(); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
}
async function showOldDrafts() {
  const cutoff = addDays(TODAY, -5);
  const typed = Object.entries(drafts()).filter(([date, v]) => date < cutoff && v.body.trim()).map(([date]) => date);
  let inked = [];
  try { inked = (await kv.keys("ink:")).map((k) => k.slice(4)).filter((date) => date < cutoff); } catch { /* ignore */ }
  const dates = [...new Set([...typed, ...inked])].sort();
  const bar = $("#draftBanner");
  if (!dates.length) { bar.hidden = true; return; }
  const date = dates[0];
  bar.innerHTML = "";
  bar.append(`You have unsaved writing from ${niceDate(date)}.`,
    el("button", { className: "link", type: "button", textContent: "Save it to my journal", onclick: async () => saveEntryFor(date, drafts()[date]?.body || "", null, await kv.get(inkKey(date)).catch(() => null)) }));
  bar.hidden = false;
}
async function mergeCloudDrafts() {
  try {
    if (!user || user.offline || navigator.onLine === false) return showOldDrafts();
    const cloud = await api.listDrafts();
    const local = drafts();
    const savedAt = store.get(K.savedAt) || {};
    for (const c of cloud) {
      const t = new Date(c.updated_at).getTime();
      // A cloud draft older than an entry saved for that day (e.g. saved offline) is stale: don't bring it back
      if (savedAt[c.entry_date] && t <= savedAt[c.entry_date]) { if (!local[c.entry_date]) api.deleteDraft(c.entry_date).catch(() => {}); continue; }
      const l = local[c.entry_date]; if (!l || t > l.t) local[c.entry_date] = { body: c.body, t };
    }
    store.set(K.drafts, local);
    if (!ta.value.trim() && local[viewISO] && viewISO <= TODAY) { ta.value = local[viewISO].body; autosize(); updateModeDots(); }
    showOldDrafts();
  } catch { /* offline is fine */ }
}

// Saving: straight to the journal when online; otherwise into the outbox on this device,
// which is sent automatically when the connection comes back (see flushOutbox).
let saving = false;
async function clearSavedDraft(date) {
  const savedAt = store.get(K.savedAt) || {}; savedAt[date] = Date.now();
  store.set(K.savedAt, Object.fromEntries(Object.entries(savedAt).sort().slice(-60)));
  setDraft(date, "");
  await kv.del(inkKey(date)).catch(() => {});
  api.deleteDraft(date).catch(() => {});
  if (date === viewISO) { ta.value = ""; autosize(); }
  if (inkPad.date === date) inkPad.load(null);
  updateModeDots();
}
async function persist(entry) {
  if (saving) return;
  saving = true;
  $("#saveBtn").disabled = true;
  try {
    entry = { ...entry };
    if (entry.hasInk) { const ink = await kv.get(inkKey(entry.entry_date)).catch(() => null); if (ink) entry.ink = ink; }
    delete entry.hasInk;
    if (!entry.ink) delete entry.ink; // typed-only entries never need the newer "ink" column
    if (!(entry.body || "").trim() && !entry.ink) { store.del(K.pending); return; }
    entry.id = entry.id || newId(); // our own id, so an entry sent twice (flaky connection) is only stored once
    let where = "journal";
    try { await withTimeout(api.addEntry(entry), 12000); }
    catch (err) {
      if (isDuplicate(err)) { /* already there */ }
      else if (isNetErr(err) || err.offline || isInkMissing(err)) {
        if (DEMO || !user) throw err;
        await outbox.put({ id: entry.id, user_id: user.id, entry, queued_at: new Date().toISOString() });
        where = isInkMissing(err) ? "device-ink" : "device";
      } else throw err;
    }
    store.del(K.pending);
    await clearSavedDraft(entry.entry_date);
    if (where === "journal") {
      $("#draftNote").textContent = "Saved to your journal.";
      toast("Saved to your journal ✎"); track("entry_saved", entry.ink ? "ink" : "");
      maybeOfferReminder();
    } else {
      $("#draftNote").textContent = "Saved on this device.";
      toast(where === "device-ink" ? "Saved on this device ✎ Handwritten pages reach your online journal after a small update on our side." : "Saved on this device ✎ It will reach your journal as soon as you're back online.");
      track("entry_saved", "offline");
    }
    showOldDrafts();
    updateSyncNote();
  } catch (err) {
    toast("Couldn't save: " + (err.message || "please try again.") + " Your draft is still here.");
  } finally { saving = false; $("#saveBtn").disabled = viewISO > TODAY; }
}
function saveEntryFor(date, body, prompt, ink = null) {
  const entry = { entry_date: date, theme: date === viewISO ? (day.word?.word || day.theme) : null, prompt, body: (body || "").trim() };
  if (ink) entry.ink = ink;
  if (user) return persist(entry);
  return saveAsGuest(entry);
}
// Not signed in: the entry is saved in a journal on this device (no sign-up wall). It waits in the
// outbox under GUEST and moves to the person's account automatically if they sign up or log in later.
const GUEST = "guest";
async function guestItems() { try { return (await outbox.all()).filter((x) => x.user_id === GUEST); } catch { return []; } }
async function saveAsGuest(entry) {
  if (saving) return;
  saving = true;
  $("#saveBtn").disabled = true;
  try {
    entry = { ...entry, id: newId() };
    if (!entry.ink) delete entry.ink;
    await outbox.put({ id: entry.id, user_id: GUEST, entry, queued_at: new Date().toISOString() });
    store.del(K.pending);
    await clearSavedDraft(entry.entry_date);
    const n = (await guestItems()).length;
    $("#draftNote").textContent = "Saved in your journal on this device.";
    toast(n === 1 ? "Saved ✎ Your first page is in your journal on this device." : "Saved in your journal ✎");
    track("entry_saved", entry.ink ? "guest-ink" : "guest");
    if (n === 1) maybeOfferReminder();
    else if (n === 2 || (n >= 5 && n % 5 === 0)) setTimeout(() => { if (!user) openAuth("signup", "keep"); }, 1400);
    hideWelcome();
  } catch {
    // Storage blocked (e.g. private browsing): fall back to the account flow so nothing is lost
    const pending = { ...entry }; delete pending.ink; pending.hasInk = !!entry.ink;
    store.set(K.pending, pending);
    openAuth("signup", "save");
  } finally { saving = false; $("#saveBtn").disabled = viewISO > TODAY; }
}
async function save() {
  if (viewISO > TODAY) return;
  const ink = inkPad.date === viewISO ? inkPad.value : null;
  if (ink) { clearTimeout(inkTimer); await kv.set(inkKey(viewISO), ink).catch(() => {}); }
  if (!ta.value.trim() && !ink) {
    const box = writeMode === "hand" ? $("#inkpad") : ta;
    box.classList.add("shake"); if (writeMode === "type") ta.focus(); setTimeout(() => box.classList.remove("shake"), 400); return;
  }
  saveEntryFor(viewISO, ta.value, day.prompt.text, ink);
}
$("#saveBtn").onclick = save;

// ── First-visit welcome: one clear next step for someone who has never written here ──
function hideWelcome() { $("#welcome").hidden = true; try { localStorage.setItem("pk_welcome_done", "1"); } catch { /* ignore */ } }
(() => {
  let done = true;
  try { done = !!localStorage.getItem("pk_welcome_done"); } catch { /* ignore */ }
  if (done) return;
  setTimeout(() => { if (!user) { $("#welcome").hidden = false; track("welcome_shown"); } }, 600);
})();
$("#welcomeX").onclick = () => { hideWelcome(); track("welcome_closed"); };
$("#welcomeGo").onclick = () => {
  hideWelcome(); track("welcome_write");
  $(".page.right").scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => { if (writeMode === "type") ta.focus({ preventScroll: true }); }, 500);
};

// ── Outbox: entries saved without a connection ───────────────
let flushing = false, inkColumnMissing = false;
async function flushOutbox() {
  if (flushing || DEMO || !user || user.offline || !sb || navigator.onLine === false) return;
  flushing = true;
  let sent = 0;
  try {
    const items = (await outbox.all()).filter((x) => x.user_id === user.id).sort((a, b) => a.queued_at.localeCompare(b.queued_at));
    for (const it of items) {
      try { await withTimeout(api.addEntry(it.entry), 15000); inkColumnMissing = inkColumnMissing && !it.entry.ink; }
      catch (err) {
        if (!isDuplicate(err)) {
          if (isInkMissing(err)) { inkColumnMissing = true; continue; } // typed entries behind it can still go
          if (isNetErr(err)) break;
          console.warn("PausKIT: entry kept on this device", err); continue;
        }
      }
      await outbox.del(it.id);
      sent++;
    }
  } catch (e) { console.warn(e); }
  finally { flushing = false; }
  if (sent) { toast(`${sent === 1 ? "A page" : sent + " pages"} you saved offline ${sent === 1 ? "is" : "are"} now in your journal ✎`); track("outbox_synced", String(sent)); }
  updateSyncNote();
}
async function updateSyncNote() {
  const note = $("#syncNote");
  let n = 0;
  try { n = user ? (await outbox.all()).filter((x) => x.user_id === user.id).length : 0; } catch { /* ignore */ }
  note.hidden = !n;
  if (n) note.textContent = `⟳ ${n === 1 ? "1 saved page" : n + " saved pages"} waiting to sync` + (inkColumnMissing ? " (handwriting: after a small update on our side)" : navigator.onLine === false ? " when you're online" : "");
}

// ── Sign up / log in ─────────────────────────────────────────
let authMode = "signup";
function setAuthMode(mode) {
  authMode = mode;
  const up = mode === "signup";
  const reset = mode === "reset";
  $("#password").closest("label").hidden = reset;
  $("#suNameRow").hidden = mode !== "signup";
  $("#forgotRow").hidden = mode !== "login";
  if (reset) {
    $("#authTitle").textContent = "Reset your password";
    $("#authMsg").textContent = "Enter your email and we'll send you a link to choose a new password.";
    $("#authSubmit").textContent = "Send reset link";
    $("#switchText").textContent = "Remembered it?";
    $("#switchMode").textContent = "Log in";
    $("#authErr").hidden = true;
    return;
  }
  if ($("#authTitle").textContent === "Reset your password") { $("#authTitle").textContent = up ? "Start your journal" : "Welcome back"; $("#authMsg").textContent = "Your journal is private to you, organised by month and searchable."; }
  const pending = !!store.get(K.pending);
  $("#authSubmit").textContent = up ? (pending ? "Create account & save" : "Create account") : (pending ? "Log in & save" : "Log in");
  $("#switchText").textContent = up ? "Already have an account?" : "New here?";
  $("#switchMode").textContent = up ? "Log in" : "Create an account";
  $("#password").autocomplete = up ? "new-password" : "current-password";
  $("#authErr").hidden = true;
}
function openAuth(mode, reason = "") {
  track("auth_opened", reason || mode);
  const titles = { keep: "Back up your journal", save: "Keep this entry", chart: "Your personal sky", friends: "Add your people", journal: "Start your journal", invite: "Accept the invite" };
  const msgs = {
    keep: "Your pages are saved on this device. Create a free account to keep them safe and read them on your phone, tablet and computer. It takes a few seconds.",
    save: "Your words are safe. Create a free account and every entry is kept in your own private journal, organised by date.",
    chart: "Create a free account, then add your birth date, time and place to make your daily page personal.",
    friends: "Create a free account to invite friends to PausKIT, so you can share your daily pause.",
    invite: "Create a free account (or log in) to accept the invite. It takes a few seconds.",
  };
  $("#authTitle").textContent = titles[reason] || (mode === "signup" ? "Start your journal" : "Welcome back");
  $("#authMsg").textContent = msgs[reason] || "Your journal is private to you, organised by month and searchable.";
  $("#authForm").hidden = false;
  $("#switchRow").hidden = false;
  setAuthMode(mode);
  open("#authModal");
  setTimeout(() => $("#email").focus(), 50);
}
$("#switchMode").onclick = () => setAuthMode(authMode === "signup" ? "login" : authMode === "reset" ? "login" : "signup");
$("#forgotBtn").onclick = () => setAuthMode("reset");
$("#authForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("#email").value.trim(), password = $("#password").value, err = $("#authErr");
  if (authMode === "reset") {
    if (!email) { err.textContent = "Please enter your email."; err.hidden = false; return; }
    $("#authSubmit").disabled = true;
    try {
      await api.resetPassword(email);
      $("#authTitle").textContent = "Check your inbox";
      $("#authMsg").textContent = `If there's an account for ${email}, a reset link is on its way. Open it on this device, and check your spam folder too.`;
      $("#authForm").hidden = true; $("#forgotRow").hidden = true;
    } catch (ex) { err.textContent = ex.message; err.hidden = false; }
    finally { $("#authSubmit").disabled = false; }
    return;
  }
  if (!email || password.length < 6) { err.textContent = "Please enter your email and a password of at least 6 characters."; err.hidden = false; return; }
  $("#authSubmit").disabled = true;
  try {
    if (authMode === "signup") {
      const chosen = $("#suName").value.trim().slice(0, 40);
      if (chosen) store.set("pause_pending_name", chosen); // set as your name once the account is ready (also after email confirmation)
      const { needsConfirm } = await api.signUp(email, password, Sections.isOn("sky")); track("signup");
      store.set("pk_choose_after_signup", 1);
      if (needsConfirm) {
        $("#authTitle").textContent = "Check your inbox";
        $("#authMsg").textContent = `We've sent a confirmation link to ${email}. Click it and you'll come back here${store.get(K.pending) ? ", and your entry will be saved automatically" : ""}${store.get(K.invite) ? ", and you can finish accepting the invite" : ""}.`;
        $("#authForm").hidden = true; $("#switchRow").hidden = true;
        $("#authMsg").append(" ", el("button", { type: "button", className: "link", textContent: "While you wait, choose what you'd like to read each day ›", onclick: () => { close("#authModal"); openSections("signup"); } }));
        return;
      }
    } else await api.signIn(email, password);
    close("#authModal");
    if (store.get("pk_choose_after_signup")) { store.del("pk_choose_after_signup"); openSections("signup"); }
    if (DEMO) onAuthChanged();
  } catch (ex) { err.textContent = ex.message || "Something went wrong. Please try again."; err.hidden = false; }
  finally { $("#authSubmit").disabled = false; }
});

async function onAuthChanged() {
  $("#authBtn").textContent = user ? "Sign out" : "Log in";
  $("#authBtn").title = "";
  if (user) {
    if (!user.offline) { try { profile = await api.getProfile(); } catch { profile = null; } await loadFriends(); }
    if (!user.offline && !profile?.display_name && store.get("pause_pending_name")) {
      try { await saveMyName(store.get("pause_pending_name")); store.del("pause_pending_name"); } catch { /* try again next time */ }
    }
    showName();
    if (!user.offline && !DEMO && !user.user_metadata?.sections && store.get("pk_sections")) {
      try { await Sections.setPrefs(store.get("pk_sections")); } catch { /* next time */ }
    }
    try {
      const guest = await guestItems();
      for (const it of guest) await outbox.put({ ...it, user_id: user.id });
      if (guest.length) { track("guest_claimed", String(guest.length)); toast(`${guest.length === 1 ? "Your page is" : "Your " + guest.length + " pages are"} moving to your journal ✎`); }
    } catch { /* they stay on the device and can be claimed next time */ }
    const pending = store.get(K.pending);
    if (pending) await persist(pending);
    await mergeCloudDrafts();
    flushOutbox();
    const after = store.get(K.after);
    store.del(K.after);
    if (store.get(K.invite)) { if (store.get(K.invite + "_ok")) continueInvite(); else showInvite(); }
    else if (store.get("pk_choose_after_signup")) openSections("signup");
    else if (after === "birth" && !profile?.birth_date && astroOn()) openBirth();
    else if (after === "friends") openFriends();
  } else friends = [];
  renderPage();
  friendsDot();
  updateSyncNote();
}
$("#authBtn").onclick = async () => { if (user) { await api.signOut(); onAuthChanged(); toast("Signed out"); } else openAuth("login"); };

// ── Daily reminder: adds a repeating event to the person's own calendar (works on iPhone, Android and computers) ──
function reminderICS(hh, mm) {
  const pad = (n) => String(n).padStart(2, "0");
  const d = new Date(); d.setDate(d.getDate() + 1);
  const start = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(hh)}${pad(mm)}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//PausKIT//Daily pause//EN", "BEGIN:VEVENT", `UID:pauskit-daily-${Date.now()}@pauskit`, `DTSTAMP:${stamp}`,
    `DTSTART:${start}`, "DURATION:PT15M", "RRULE:FREQ=DAILY", "SUMMARY:☕ Your PausKIT pause", `DESCRIPTION:15 minutes for you: today's word\\, one good news story and a journal prompt. ${MAIN_URL}?src=reminder`,
    `URL:${MAIN_URL}?src=reminder`, "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY", "DESCRIPTION:Time for your PausKIT pause ☕", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}
function addReminder() {
  const t = ($("#remTime")?.value || "08:30").split(":");
  const blob = new Blob([reminderICS(+t[0], +t[1])], { type: "text/calendar" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "PausKIT-daily-pause.ics"; document.body.appendChild(a); a.click(); a.remove();
  try { localStorage.setItem("pk_reminder", "1"); } catch {}
  track("reminder_added", t.join(":")); close("#reminderModal");
  toast("Open the downloaded file to add your daily pause to your calendar ☕");
}
function maybeOfferReminder() {
  try { if (localStorage.getItem("pk_reminder") || localStorage.getItem("pk_rem_asked")) return; localStorage.setItem("pk_rem_asked", "1"); } catch { return; }
  setTimeout(openReminder, 1200);
}
document.getElementById("remAdd")?.addEventListener("click", addReminder);

// ── Daily notification (Web Push) ────────────────────────────
// One message a day at the chosen hour, a different section each weekday (sent by scripts/send_push.mjs).
const VAPID_PUBLIC = "BOGmgyz0_036k42knAsBDgKyRaWFrA3Wkr3SEzjMQ3ufrQUCJ1jlQrYaFT1y9oybVdygFtfNU-7cLDpNOJaoty0";
const IS_IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const pushSupported = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
const b64ToBytes = (s) => { const p = "=".repeat((4 - (s.length % 4)) % 4); const raw = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(raw, (c) => c.charCodeAt(0)); };
function pushRpc(fn, body) {
  return fetch(`${CONFIG.SUPABASE_URL}/rest/v1/rpc/${fn}`, { method: "POST",
    headers: { apikey: CONFIG.SUPABASE_ANON_KEY, Authorization: `Bearer ${CONFIG.SUPABASE_ANON_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body) }).then((r) => { if (!r.ok) throw new Error("push " + r.status); });
}
const pushIsOn = () => { try { return !!localStorage.getItem("pk_push"); } catch { return false; } };
function refreshPushBox() {
  const on = pushIsOn(), note = $("#pushNote");
  $("#pushOff").hidden = !on;
  $("#pushOn").textContent = on ? "Update notification time" : "Turn on daily notification";
  $("#pushOn").disabled = false;
  if (!pushSupported()) {
    $("#pushOn").disabled = true;
    note.textContent = IS_IOS && !standalone
      ? "On iPhone and iPad, add PausKIT to your Home Screen first (Share ↑, then \"Add to Home Screen\"), open it from there, and come back here."
      : "This browser can't show notifications. The calendar reminder below works everywhere.";
  } else if (!on && Notification.permission === "denied") {
    note.textContent = "Notifications are blocked for PausKIT in your browser settings. Allow them there, then try again.";
  } else note.textContent = on ? "On. It arrives around the time above, in your time zone. 🔔" : "It arrives around the time above, in your time zone. Turn it off anytime.";
}
async function pushTurnOn() {
  const btn = $("#pushOn");
  try {
    btn.disabled = true;
    if ((await Notification.requestPermission()) !== "granted") { refreshPushBox(); return; }
    const reg = await navigator.serviceWorker.ready;
    const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(VAPID_PUBLIC) });
    const j = sub.toJSON(), [h, m] = ($("#remTime")?.value || "08:30").split(":").map(Number);
    const hour = (h + (m >= 30 ? 1 : 0)) % 24;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    await pushRpc("push_subscribe", { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_tz: tz, p_hour: hour });
    try { localStorage.setItem("pk_push", String(hour)); localStorage.setItem("pk_reminder", "1"); } catch {}
    track("push_on", `${hour}h ${tz}`);
    close("#reminderModal");
    toast("Daily notification is on 🔔 See you tomorrow!");
  } catch (e) {
    toast("Couldn't turn on notifications just now. Please try again.");
  } finally { refreshPushBox(); }
}
async function pushTurnOff() {
  try {
    const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription();
    if (sub) { await pushRpc("push_unsubscribe", { p_endpoint: sub.endpoint }).catch(() => {}); await sub.unsubscribe(); }
  } catch {}
  try { localStorage.removeItem("pk_push"); } catch {}
  track("push_off"); refreshPushBox(); toast("Daily notification is off.");
}
function openReminder() { refreshPushBox(); open("#reminderModal"); }
$("#pushOn").onclick = pushTurnOn;
$("#pushOff").onclick = pushTurnOff;
// Opened from a notification: count it and jump to that section
(() => {
  const q = new URLSearchParams(location.search);
  if (q.get("src") !== "push") return;
  const s = q.get("s") || "";
  track("push_open", s);
  history.replaceState(null, "", location.pathname);
  setTimeout(() => {
    const el = s === "word" ? $("#wotd") : document.querySelector(`[data-sec="${s}"]`);
    if (!el) return;
    if (el.tagName === "DETAILS") el.open = true;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 600);
})();

// ── Your name (chosen by you; the login email is never shown) ──
const NAME_KEY = "pause_my_name";
function myName() {
  if (!user) return "";
  const n = (profile?.display_name || "").trim();
  if (n) { const c = store.get(NAME_KEY) || {}; if (c[user.id] !== n) store.set(NAME_KEY, { ...c, [user.id]: n }); return n; }
  return (store.get(NAME_KEY) || {})[user.id] || ""; // remembered on this device, for offline
}
function showName() {
  const n = myName();
  $("#authBtn").title = n;
  if (!$("#settingsModal").hidden) $("#setWho").textContent = !user ? "You're using PausKIT as a guest. Create a free account to keep your journal." : n ? `Signed in as ${n}` : "Signed in. Add your name below so PausKIT knows what to call you.";
}
async function saveMyName(name) {
  name = (name || "").trim().replace(/\s+/g, " ").slice(0, 40);
  if (!name) throw new Error("Please type a name.");
  if (user?.offline || navigator.onLine === false) throw new Error("You're offline. Try again when you're back online.");
  profile = await api.saveProfile({ ...(profile || {}), display_name: name });
  const c = store.get(NAME_KEY) || {}; store.set(NAME_KEY, { ...c, [user.id]: name });
  showName();
  return name;
}

// ── Settings ─────────────────────────────────────────────────
function openSettings() {
  $("#setWho").textContent = !user ? "You're using PausKIT as a guest. Create a free account to keep your journal." : myName() ? `Signed in as ${myName()}` : "Signed in. Add your name below so PausKIT knows what to call you.";
  $("#nameRow").hidden = !user;
  $("#setName").value = myName();
  $("#setAuth").textContent = user ? "Sign out" : "Log in or create an account";
  $("#setInstall").hidden = standalone;
  applyAstro();
  refreshNearbySettings();
  open("#settingsModal");
}
$("#settingsBtn").onclick = openSettings;
$("#setNameSave").onclick = async () => {
  const b = $("#setNameSave"); b.disabled = true;
  try { const n = await saveMyName($("#setName").value); toast(`Nice to meet you, ${n} ✎`); track("name_set"); }
  catch (ex) { toast(ex.message || "Couldn't save your name."); }
  finally { b.disabled = false; }
};
$("#setName").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#setNameSave").click(); } });
document.querySelectorAll("[data-open-settings]").forEach((b) => (b.onclick = (e) => { e.preventDefault(); openSettings(); }));
$("#setSections").onclick = () => { close("#settingsModal"); openSections("settings"); };

const closeSettingsThen = (fn) => () => { close("#settingsModal"); fn(); };
$("#setChart").onclick = closeSettingsThen(() => $("#chartBtn").click());
$("#setJournal").onclick = closeSettingsThen(() => $("#journalBtn").click());
$("#setInstall").onclick = closeSettingsThen(() => openGet());
$("#setShare").onclick = closeSettingsThen(() => openShare("app"));
$("#setReminder").onclick = closeSettingsThen(openReminder);
$("#setContact").onclick = closeSettingsThen(() => $("#contactBtn").click());
$("#setAuth").onclick = closeSettingsThen(async () => { if (user) { await api.signOut(); onAuthChanged(); toast("Signed out"); } else openAuth("signup"); });

// ── Birth details ────────────────────────────────────────────
let picked = null;
function openBirth() {
  picked = null;
  $("#birthTitle").textContent = "Your birth chart";
  $("#birthMsg").textContent = "Your birth date, time and place make your daily reading personal. Only you and friends you accept can see this.";
  const p = profile;
  $("#bName").value = p?.display_name || myName();
  $("#bDate").value = p?.birth_date || "";
  $("#bTime").value = p?.birth_time ? p.birth_time.slice(0, 5) : "";
  $("#bNoTime").checked = !!p && !p.birth_time;
  $("#bTime").disabled = $("#bNoTime").checked;
  $("#bPlace").value = p?.birth_place || "";
  if (p?.lat != null) picked = { name: p.birth_place, lat: p.lat, lon: p.lon, tz: p.tz };
  $("#placePicked").textContent = picked ? `✓ ${picked.name}` : "";
  $("#placeResults").innerHTML = "";
  $("#birthErr").hidden = true;
  open("#birthModal");
}
$("#bNoTime").onchange = () => { $("#bTime").disabled = $("#bNoTime").checked; if ($("#bNoTime").checked) $("#bTime").value = ""; };
let placeTimer;
$("#bPlace").addEventListener("input", () => {
  picked = null; $("#placePicked").textContent = "";
  clearTimeout(placeTimer);
  const q = $("#bPlace").value.trim();
  if (q.length < 2) { $("#placeResults").innerHTML = ""; return; }
  placeTimer = setTimeout(async () => {
    try {
      const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en&format=json`).then((x) => x.json());
      const box = $("#placeResults");
      box.innerHTML = "";
      (r.results || []).forEach((p) => {
        const name = [p.name, p.admin1, p.country].filter(Boolean).join(", ");
        box.append(el("button", { type: "button", textContent: name, onclick: () => { picked = { name, lat: p.latitude, lon: p.longitude, tz: p.timezone }; $("#bPlace").value = name; box.innerHTML = ""; $("#placePicked").textContent = `✓ ${name}`; } }));
      });
      if (!(r.results || []).length) box.append(el("p", { className: "fine", textContent: "No places found. Try the nearest city." }));
    } catch { $("#placeResults").innerHTML = `<p class="fine">Couldn't search places right now.</p>`; }
  }, 350);
});
$("#birthForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = $("#birthErr");
  const name = $("#bName").value.trim(), date = $("#bDate").value, time = $("#bNoTime").checked ? null : ($("#bTime").value || null);
  if (!name) { err.textContent = "Please add your name (friends will see it)."; err.hidden = false; return; }
  if (!date) { err.textContent = "Please add a birth date."; err.hidden = false; return; }
  if (!picked) { err.textContent = "Please choose the birth place from the list (it's needed to work out the time zone)."; err.hidden = false; return; }
  $("#birthSubmit").disabled = true;
  try {
    profile = await api.saveProfile({ ...(profile || {}), display_name: name, birth_date: date, birth_time: time, birth_place: picked.name, lat: picked.lat, lon: picked.lon, tz: picked.tz });
    close("#birthModal");
    renderPage();
    if (store.get(K.invite) && store.get(K.invite + "_ok")) return continueInvite();
    toast("Your chart is ready ✨");
    openChart();
  } catch (ex) { err.textContent = "Couldn't save: " + (ex.message || "please try again."); err.hidden = false; }
  finally { $("#birthSubmit").disabled = false; }
});

// ── New password (after the reset link) ──────────────────────
$("#newPassForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const a = $("#newPass").value, b = $("#newPass2").value, err = $("#newPassErr");
  if (a.length < 6) { err.textContent = "Please use at least 6 characters."; err.hidden = false; return; }
  if (a !== b) { err.textContent = "The two passwords don't match."; err.hidden = false; return; }
  $("#newPassSubmit").disabled = true;
  try { await api.setPassword(a); close("#newPassModal"); history.replaceState(null, "", SITE_URL); toast("Password updated. You're logged in ✨"); }
  catch (ex) { err.textContent = ex.message || "Couldn't update the password."; err.hidden = false; }
  finally { $("#newPassSubmit").disabled = false; }
});

// ── Contact the PausKIT team ───────────────────────────────────
$("#contactBtn").onclick = () => {
  $("#contactForm").hidden = false; $("#contactErr").hidden = true;
  $("#contactTitle").textContent = "Contact the PausKIT team";
  $("#contactMsg").textContent = "Found a problem or have an idea? We read every message.";
  if (user?.email && !$("#cEmail").value) $("#cEmail").value = user.email;
  open("#contactModal");
};
$("#contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = $("#cText").value.trim(), err = $("#contactErr");
  if (text.length < 3) { err.textContent = "Please write a short message."; err.hidden = false; return; }
  $("#contactSubmit").disabled = true;
  try {
    await api.sendFeedback({ kind: $("#cKind").value, message: text, email: $("#cEmail").value.trim() || null, page: viewISO, user_agent: navigator.userAgent.slice(0, 300) });
    $("#cText").value = "";
    $("#contactForm").hidden = true;
    $("#contactTitle").textContent = "Thank you 💛";
    $("#contactMsg").textContent = "Your message reached the PausKIT team. If you left your email, we'll get back to you.";
  } catch (ex) { err.textContent = "Couldn't send right now. Please try again in a moment."; err.hidden = false; }
  finally { $("#contactSubmit").disabled = false; }
});

// ── My chart ─────────────────────────────────────────────────
$("#chartBtn").onclick = () => {
  if (!user) { store.set(K.after, "birth"); return openAuth("signup", "chart"); }
  if (!profile?.birth_date) return openBirth();
  openChart();
};
function openChart() {
  const chart = myChart();
  const body = $("#chartBody");
  body.innerHTML = "";
  if (!chart) return;
  const big = el("div", { className: "chart-big" });
  big.append(
    el("div", {}, el("b", { textContent: `${chart.pos.Sun.sign.glyph} ${chart.pos.Sun.sign.name}` }), el("span", { textContent: "Sun · who you are" })),
    el("div", {}, el("b", { textContent: chart.hasTime ? `${chart.pos.Moon.sign.glyph} ${chart.pos.Moon.sign.name}` : "?" }), el("span", { textContent: chart.hasTime ? "Moon · what you feel" : "Moon · add birth time" })),
    el("div", {}, el("b", { textContent: chart.ascSign ? `${chart.ascSign.glyph} ${chart.ascSign.name}` : "?" }), el("span", { textContent: chart.ascSign ? "Rising · how you show up" : "Rising · add birth time" })));
  const table = el("table", { className: "chart-table" });
  Astro.PLANETS.forEach((p) => {
    const x = chart.pos[p];
    const house = chart.asc != null ? `${ordinal(Astro.wholeSignHouse(x.lon, chart.asc))} house` : "";
    table.append(el("tr", {}, el("td", { textContent: `${Astro.glyph(p)} ${p}` }), el("td", { textContent: `${x.deg}° ${x.sign.name}${x.retro ? " ℞" : ""}` }), el("td", { textContent: house }), el("td", { className: "fine", textContent: Astro.PLANET_MEANING[p] })));
  });
  body.append(
    el("p", { className: "muted", textContent: `${profile.display_name ? profile.display_name + ", born " : "Born "}${niceDate(profile.birth_date, { day: "numeric", month: "long", year: "numeric" })}${profile.birth_time ? " at " + profile.birth_time.slice(0, 5) : " (time unknown)"} in ${profile.birth_place}.` }),
    big, table,
    el("p", { className: "fine", textContent: "Houses use the whole-sign system. Without a birth time, the Moon's sign may be off by one and the Rising sign can't be calculated." }),
    el("div", { className: "friend-actions" },
      el("button", { className: "share-btn", type: "button", textContent: "Share my big three", onclick: () => openShare("chart") }),
      el("button", { className: "link", type: "button", textContent: "Edit birth details", onclick: () => { close("#chartModal"); openBirth(); } })));
  open("#chartModal");
}

// ── Friends: invite → they accept → you're friends ───────────
async function loadFriends() {
  try { friends = await api.listFriends(); } catch { friends = []; return; } // offline: keep the remembered list as it is
  const known = store.get(K.knownFriends) || [];
  const fresh = friends.filter((f) => !known.includes(f.user_id));
  if (known.length && fresh.length) toast(`${fresh.map((f) => f.display_name || "A friend").join(", ")} joined you on PausKIT 🎉`);
  store.set(K.knownFriends, friends.map((f) => f.user_id));
}
$("#friendsBtn").onclick = () => { if (!user) { store.set(K.after, "friends"); return openAuth("signup", "friends"); } openFriends(); };
$("#addFriendBtn").onclick = async () => {
  if (!profile?.display_name) {
    const name = $("#myName").value.trim();
    if (!name) { $("#myNameRow").hidden = false; $("#myName").focus(); return toast("Add your first name so your friend knows the invite is from you."); }
    try { profile = await api.saveProfile({ ...(profile || {}), display_name: name }); $("#myNameRow").hidden = true; } catch (ex) { return toast("Couldn't save your name: " + ex.message); }
  }
  try {
    const code = await api.createInvite();
    openShare("invite", { url: `${MAIN_URL}?invite=${code}` });
  } catch (ex) { toast(ex.message || "Couldn't create an invite."); }
};
function openFriends() {
  const list = $("#friendsList");
  list.innerHTML = "";
  const astro = astroOn();
  const me = astro ? myChart() : null;
  $("#friendsTitle").textContent = astro ? "Friends & Compatibility" : "Friends";
  $("#friendsIntro").textContent = astro
    ? "Invite the people in your life to PausKIT. If you both add birth details, you'll also see your compatibility and what the sky is doing between you each day."
    : "Invite the people in your life to join you on PausKIT: a few calm minutes a day, together.";
  if (astro && !me) list.append(el("p", { className: "fine", textContent: "Want to see compatibility? Add your birth details." }),
    el("button", { className: "share-btn", type: "button", textContent: "✦ Add my birth details", onclick: () => { close("#friendsModal"); openBirth(); } }));
  if (!friends.length) list.append(el("p", { className: "empty", textContent: "No friends yet. Send an invite: once they join, they'll appear here." }));
  friends.forEach((f) => {
    const them = me && f.birth_date ? Astro.natalChart(f) : null;
    const card = el("article", { className: "friend" });
    if (!them) {
      card.append(el("div", { className: "friend-name", textContent: f.display_name || "Your friend" }), el("p", { className: "fine", textContent: "On PausKIT with you." }));
      const delS = el("button", { className: "del", type: "button", textContent: "Remove friend" });
      delS.onclick = async () => {
        if (!delS.classList.contains("confirm")) { delS.classList.add("confirm"); delS.textContent = "Tap again to remove"; return; }
        try { await api.removeFriend(f.user_id); friends = friends.filter((x) => x.user_id !== f.user_id); store.set(K.knownFriends, friends.map((x) => x.user_id)); openFriends(); } catch (ex) { toast("Couldn't remove: " + ex.message); }
      };
      card.append(el("div", { className: "friend-actions" }, delS));
      list.append(card);
      return;
    }
    const c = Astro.compatibility(me, them);
    const score = el("div", { className: "score", textContent: c.score });
    score.style.background = c.score >= 70 ? "var(--green)" : c.score >= 50 ? "#C08A2B" : "var(--brown)";
    card.append(el("div", { className: "friend-head" }, score,
      el("div", {}, el("div", { className: "friend-name", textContent: f.display_name || "Your friend" }),
        el("div", { className: "friend-sub", textContent: `${them.pos.Sun.sign.glyph} Sun in ${them.pos.Sun.sign.name}${them.hasTime ? ` · Moon in ${them.pos.Moon.sign.name}` : ""} · ${c.elements[0]} & ${c.elements[1]}` }))));
    const ul = el("ul");
    c.links.slice(0, 4).forEach((l) => ul.append(el("li", { textContent: `${l.good ? "✓" : "⚡"} Your ${l.pa} ${l.aspect.word} their ${l.pb}: ${l.topic} ${l.good ? "comes naturally" : "takes some work"}.` })));
    if (!c.links.length) ul.append(el("li", { textContent: "Few direct links between your charts: you may be very different, which can be its own kind of interesting." }));
    const sky = skyFor(TODAY);
    card.append(ul, el("p", { className: "today", textContent: `Today between you: ${sky ? Astro.todayBetween(sky, me, them) : "sky data unavailable."}` }));
    const del = el("button", { className: "del", type: "button", textContent: "Remove friend" });
    del.onclick = async () => {
      if (!del.classList.contains("confirm")) { del.classList.add("confirm"); del.textContent = "Tap again to remove"; return; }
      try { await api.removeFriend(f.user_id); friends = friends.filter((x) => x.user_id !== f.user_id); store.set(K.knownFriends, friends.map((x) => x.user_id)); openFriends(); } catch (ex) { toast("Couldn't remove: " + ex.message); }
    };
    card.append(el("div", { className: "friend-actions" }, el("button", { className: "share-btn", type: "button", textContent: "Share our match", onclick: () => openShare("match", { f, c, me, them }) }), del));
    list.append(card);
  });
  open("#friendsModal");
  friendsDot(true);
}
function friendsDot(clear = false) {
  const btn = $("#friendsBtn");
  btn.textContent = "Friends";
  $("#navDot").hidden = true;
  const sky = skyFor(TODAY), me = myChart();
  if (clear || !user || !sky || !me || !friends.length) return;
  const active = friends.filter((f) => { const t = f.birth_date && Astro.natalChart(f); return t && /touches both/.test(Astro.todayBetween(sky, me, t)); });
  if (active.length) { $("#navDot").hidden = false; btn.textContent = "Friends •"; btn.title = `Something's happening today with ${active.map((f) => f.display_name).join(", ")}`; }
}

// Arriving through an invite link
const urlInvite = new URLSearchParams(location.search).get("invite");
if (urlInvite) { store.set(K.invite, urlInvite); history.replaceState(null, "", SITE_URL); }
async function showInvite() {
  const code = store.get(K.invite);
  if (!code) return;
  let inv = null;
  try { inv = await api.getInvite(code); } catch { /* ignore */ }
  if (!inv) { store.del(K.invite); return toast("That invite link isn't valid any more."); }
  if (inv.accepted) { store.del(K.invite); return toast("That invite has already been used. Ask your friend for a new one."); }
  if (inv.is_mine) { store.del(K.invite); return toast("That's your own invite link. Send it to a friend!"); }
  const name = inv.inviter_name || "A friend";
  $("#inviteTitle").textContent = `${name} invited you`;
  $("#inviteMsg").textContent = `${name} invited you to PausKIT: a few calm minutes a day with one piece of good news, a word to carry with you, a question worth thinking about, and a private journal. It's free.`;
  open("#inviteModal");
}
$("#inviteAccept").onclick = () => { store.set(K.invite + "_ok", true); const n = $("#inviteName").value.trim(); if (n) store.set(K.invite + "_name", n); close("#inviteModal"); continueInvite(); };
$("#inviteDecline").onclick = () => { store.del(K.invite); store.del(K.invite + "_ok"); close("#inviteModal"); };
async function continueInvite() {
  const code = store.get(K.invite);
  if (!code) return;
  if (!user) return openAuth("signup", "invite");
  try {
    const myName = store.get(K.invite + "_name");
    if (myName && !profile?.display_name) { try { profile = await api.saveProfile({ ...(profile || {}), display_name: myName }); } catch { /* name is optional */ } }
    store.del(K.invite + "_name");
    const name = await api.acceptInvite(code);
    store.del(K.invite); store.del(K.invite + "_ok");
    await loadFriends();
    toast(`You and ${name || "your friend"} are now friends ✨`);
    openFriends();
  } catch (ex) { store.del(K.invite); store.del(K.invite + "_ok"); toast(ex.message || "Couldn't accept the invite."); }
}

// ── My journal ───────────────────────────────────────────────
let entriesCache = [];
$("#journalBtn").onclick = async () => {
  $("#signOutBtn").hidden = !user;
  if (!user) {
    const g = await guestItems();
    if (!g.length) return openAuth("signup", "journal");
    open("#journalModal");
    $("#search").value = "";
    entriesCache = g.map((x) => ({ ...x.entry, id: x.id, created_at: x.queued_at, _waiting: true, _guest: true }))
      .sort((a, b) => b.entry_date.localeCompare(a.entry_date) || String(b.created_at).localeCompare(String(a.created_at)));
    journalNote = "These pages are saved on this device only. Create a free account to back them up and read them anywhere.";
    $("#signOutBtn").hidden = true;
    return renderEntries();
  }
  open("#journalModal");
  $("#search").value = ""; editingEntry = null;
  $("#entries").innerHTML = `<p class="empty">Opening your journal…</p>`;
  journalNote = "";
  // Pages saved on this device that haven't reached the journal yet are shown too, marked as waiting
  let waiting = [];
  try { waiting = (await outbox.all()).filter((x) => x.user_id === user.id).map((x) => ({ ...x.entry, id: x.id, created_at: x.queued_at, _waiting: true })); } catch { /* ignore */ }
  try {
    if (!DEMO && (user.offline || navigator.onLine === false || !sb)) throw offlineError();
    const rows = await withTimeout(api.listEntries(), 12000);
    const ids = new Set(rows.map((r) => r.id));
    entriesCache = [...waiting.filter((w) => !ids.has(w.id)), ...rows];
  } catch (ex) {
    if (!isNetErr(ex) && !ex.offline) { $("#entries").innerHTML = ""; $("#entries").append(el("p", { className: "empty", textContent: "Couldn't load entries: " + ex.message })); return; }
    entriesCache = waiting;
    journalNote = "You're offline, so your journal will open when you're back online." + (waiting.length ? " Pages you saved on this device are below." : "");
  }
  entriesCache.sort((a, b) => b.entry_date.localeCompare(a.entry_date) || String(b.created_at).localeCompare(String(a.created_at)));
  renderEntries();
};
let journalNote = "";
$("#search").addEventListener("input", renderEntries);
function renderEntries() {
  const q = $("#search").value.trim().toLowerCase();
  const list = entriesCache.filter((e) => !q || [e.body, e.prompt, e.theme].some((t) => (t || "").toLowerCase().includes(q)));
  const box = $("#entries");
  box.innerHTML = "";
  $("#journalMeta").textContent = `${entriesCache.length} entr${entriesCache.length === 1 ? "y" : "ies"} · ${user ? (myName() || "your journal") : "on this device"}`;
  if (journalNote) box.append(el("p", { className: "fine offline-note", textContent: journalNote }));
  if (!user) box.append(el("button", { className: "save wide", type: "button", textContent: "Create a free account to back up", onclick: () => { close("#journalModal"); openAuth("signup", "keep"); } }));
  if (!list.length) { box.append(el("p", { className: "empty", textContent: entriesCache.length ? "No entries match that search." : journalNote ? "" : "Your first page is waiting. Today's journal idea is a good place to start." })); return; }
  const inkW = Math.max(240, Math.min(560, (box.clientWidth || 340) - 32));
  let lastMonth = "";
  list.forEach((e) => {
    const month = parseISO(e.entry_date).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    if (month !== lastMonth) { box.append(el("h3", { className: "month", textContent: month })); lastMonth = month; }
    const card = el("article", { className: "entry" });
    const left = el("div", {}, el("span", { className: "entry-date", textContent: niceDate(e.entry_date) }));
    if (e.theme) left.append(el("span", { className: "entry-theme", textContent: e.theme }));
    if (e._guest) left.append(el("span", { className: "entry-waiting", textContent: "on this device" }));
    else if (e._waiting) left.append(el("span", { className: "entry-waiting", textContent: "⟳ waiting to sync", title: "Saved on this device while offline. It moves to your journal automatically." }));
    const del = el("button", { className: "del", type: "button", textContent: "Delete" });
    del.onclick = async (ev) => {
      ev.stopPropagation();
      if (!del.classList.contains("confirm")) { del.classList.add("confirm"); del.textContent = "Tap again to delete"; return; }
      try {
        if (e._waiting) await outbox.del(e.id); else await api.removeEntry(e.id);
        entriesCache = entriesCache.filter((x) => x.id !== e.id); renderEntries(); updateSyncNote();
      } catch (ex) { toast("Couldn't delete: " + (isNetErr(ex) ? "you're offline. Try again when you're back online." : ex.message)); }
    };
    const edit = el("button", { className: "del", type: "button", textContent: "Edit" });
    edit.onclick = (ev) => { ev.stopPropagation(); editEntry(e, card, inkW); };
    card.append(el("div", { className: "entry-head" }, left, el("div", { className: "entry-actions" }, edit, del)), el("p", { className: "entry-prompt", textContent: e.prompt || "" }));
    if (e.body) card.append(el("p", { className: "entry-body", textContent: e.body, title: "Tap to read the whole entry", onclick: () => card.classList.toggle("expanded") }));
    if (e.ink && hasInk(e.ink)) { try { card.append(el("div", { className: "entry-ink" }, inkCanvas(e.ink, inkW))); } catch { /* skip a page that can't be drawn */ } }
    box.append(card);
  });
}
// Editing a saved page: the typed text in a box, and handwriting on its own pad (same tools as the day's page)
let editingEntry = null;
function editEntry(e, card, inkW) {
  if (editingEntry && editingEntry !== e.id) { toast("Finish the page you're editing first."); return; }
  editingEntry = e.id;
  const hadInk = !!(e.ink && hasInk(e.ink));
  [...card.querySelectorAll(".entry-body, .entry-ink")].forEach((n) => n.remove());
  const box = el("div", { className: "entry-edit" });
  const text = el("textarea", { className: "entry-edit-text", value: e.body || "", placeholder: hadInk ? "Add or change typed notes (optional)…" : "Your page…", rows: 6 });
  text.setAttribute("aria-label", "Edit this journal entry");
  box.append(text);
  let pad = null;
  if (hadInk) {
    const host = el("div", { className: "inkpad entry-inkpad" });
    box.prepend(host);
    pad = new InkPad(host, {});
    pad.load(e.ink);
  }
  const done = () => { editingEntry = null; renderEntries(); };
  const saveB = el("button", { className: "save", type: "button", textContent: "Save changes" });
  const cancelB = el("button", { className: "link", type: "button", textContent: "Cancel", onclick: done });
  saveB.onclick = async () => {
    const body = text.value.trim();
    const ink = pad ? pad.value : null;
    if (!body && !(ink && hasInk(ink))) { toast("This page is now empty. To remove it, use Delete instead."); return; }
    const patch = { body };
    if (pad) patch.ink = ink && hasInk(ink) ? ink : null;
    saveB.disabled = true; saveB.textContent = "Saving…";
    try {
      if (e._waiting) {
        // Not in the online journal yet: update the copy waiting on this device
        const rec = (await outbox.all()).find((x) => x.id === e.id);
        if (rec) await outbox.put({ ...rec, entry: { ...rec.entry, ...patch } });
      } else {
        await withTimeout(api.updateEntry(e.id, patch), 12000);
      }
      Object.assign(e, patch, { edited: true });
      track("entry_edited", pad ? "ink" : "");
      toast("Changes saved ✎");
      done();
    } catch (ex) {
      saveB.disabled = false; saveB.textContent = "Save changes";
      toast("Couldn't save the changes: " + (isNetErr(ex) || ex.offline ? "you're offline. Your edit is still here, try again when you're back online." : ex.message));
    }
  };
  box.append(el("div", { className: "entry-edit-actions" }, saveB, cancelB));
  card.append(box);
  card.classList.add("editing");
  setTimeout(() => { text.focus(); text.style.height = "auto"; text.style.height = Math.max(120, text.scrollHeight) + "px"; }, 0);
  text.addEventListener("input", () => { text.style.height = "auto"; text.style.height = Math.max(120, text.scrollHeight) + "px"; });
}
$("#signOutBtn").onclick = async () => { await api.signOut(); close("#journalModal"); onAuthChanged(); toast("Signed out"); };

// ── Sharing ──────────────────────────────────────────────────
function shareContent(kind, extra = {}) {
  const date = parseISO(viewISO).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  const sky = day.sky;
  switch (kind) {
    case "thought": return { label: "Food for Thought", main: day.thought.text, sub: day.thought.ask, text: `${day.thought.text}\n\n${day.thought.ask}` };
    case "news": { const n = newsFor(viewISO); return n ? { label: "Good News", main: n.headline, sub: n.why || n.source, text: `Some good news: ${n.headline}. ${n.why || ""}\nRead it at ${n.source}: ${n.link}\nFound on PausKIT:`, url: SITE_URL } : { label: "Good News", main: "Good things are happening", sub: "", text: "Daily good news on PausKIT:" }; }
    case "word": { const w = day.word; return { label: "Word of the day", main: w ? w.word : "…", sub: "", text: `Today's word: ${w ? w.word : "…"}` }; }
    case "fact": return { label: "Random Fact of the Day", main: day.fact.text, sub: "Wait, really?", text: `Did you know? ${day.fact.text}` };
    case "sky": return { label: `Today in the Sky · ${date}`, main: sky ? Astro.catchyHeadline(sky, Math.floor(Date.parse(viewISO) / 86400000)) : "", sub: sky ? `Moon in ${sky.moon.sign} · ${sky.moon.phaseName}` : "", text: sky ? `${Astro.catchyHeadline(sky, Math.floor(Date.parse(viewISO) / 86400000))}. ${Astro.explainHeadline(sky)}` : "" };
    case "chart": {
      const c = myChart();
      const three = `Sun in ${c.pos.Sun.sign.name}${c.hasTime ? `, Moon in ${c.pos.Moon.sign.name}` : ""}${c.ascSign ? `, ${c.ascSign.name} Rising` : ""}`;
      return { label: "My Big Three", main: three, sub: "What's yours?", text: `My big three: ${three}. What's yours?` };
    }
    case "match": {
      const { f, c, me, them } = extra;
      return { label: "Our Cosmic Match", main: `${me.pos.Sun.sign.glyph} ${me.pos.Sun.sign.name} + ${them.pos.Sun.sign.glyph} ${them.pos.Sun.sign.name}: ${c.score}%`, sub: `Me & ${f.display_name || "my friend"}`, text: `${f.display_name || "My friend"} and I are a ${c.score}% cosmic match (${me.pos.Sun.sign.name} + ${them.pos.Sun.sign.name}). Check yours:` };
    }
    case "invite": return { label: "You're invited", main: `${profile?.display_name || "Your friend"} invited you to take a daily pause`, sub: "Good news, a word for the day, a question to think about, and a private journal", text: `I've started taking a few calm minutes a day with PausKIT ☕ Good news, a word for the day, a question that makes you think, and a private journal. It's free. Join me here:`, url: extra.url, title: "Invite a friend" };
    default: return { label: "PausKIT", main: "A daily diary for your mind", sub: "One good news story, a word for the day, food for thought and a journal idea that helps.", text: "I've been using PausKIT, a daily diary for your mind. A new page every day:" };
  }
}
async function makeCard(c) {
  try { await document.fonts.ready; } catch { /* ignore */ }
  const W = 1080, H = 1350, LH = 76, cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const x = cv.getContext("2d");
  x.fillStyle = "#E9DFCF"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#FFFDF7"; roundRect(x, 50, 50, W - 100, H - 100, 14); x.fill();
  x.strokeStyle = "#DCE6EE"; x.lineWidth = 2;
  for (let y = 380; y < H - 230; y += LH) { x.beginPath(); x.moveTo(50, y + 14); x.lineTo(W - 50, y + 14); x.stroke(); }
  x.strokeStyle = "#E9A8A0"; x.lineWidth = 3; x.beginPath(); x.moveTo(120, 300); x.lineTo(120, H - 230); x.stroke();
  x.font = "700 40px Kalam, cursive";
  const tw = x.measureText(c.label).width + 60;
  x.save(); x.translate(150, 120); x.rotate(-0.025); x.fillStyle = "rgba(232,196,112,.6)"; x.fillRect(0, 0, tw, 66); x.restore();
  x.fillStyle = "#8B3A17"; x.fillText(c.label, 180, 168);
  x.fillStyle = "#8B3A17"; x.font = "800 48px Nunito, sans-serif";
  x.fillText(parseISO(viewISO).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }), 150, 280);
  const size = c.main.length > 150 ? 44 : c.main.length > 90 ? 50 : c.main.length > 50 ? 58 : 68;
  x.fillStyle = "#3A3330"; x.font = `800 ${size}px Nunito, sans-serif`;
  const y = wrap(x, c.main, 150, 380, W - 260, LH);
  if (c.sub) { x.fillStyle = "#2E3A59"; x.font = "44px Kalam, cursive"; wrap(x, c.sub, 150, y + LH * 1.5, W - 260, LH); }
  x.fillStyle = "#8B3A17"; x.font = "76px 'Shadows Into Light', cursive"; x.fillText(CONFIG.APP_NAME, 150, H - 130);
  x.fillStyle = "#857A70"; x.font = "30px Nunito, sans-serif"; x.fillText("a daily diary for your mind · " + MAIN_URL.replace(/^https?:\/\//, "").replace(/\/$/, ""), 150, H - 82);
  return new Promise((res) => cv.toBlob((b) => res(b), "image/png"));
}
function roundRect(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
function wrap(x, text, left, top, maxW, lh) {
  const words = text.split(/\s+/); let line = "", y = top;
  for (const w of words) { const t = line ? line + " " + w : w; if (x.measureText(t).width > maxW && line) { x.fillText(line, left, y); line = w; y += lh; } else line = t; }
  if (line) x.fillText(line, left, y);
  return y;
}
async function openShare(kind, extra) {
  const c = shareContent(kind, extra);
  const text = c.text, url = (c.url && c.url !== SITE_URL ? c.url : MAIN_URL + "?src=share-" + kind), full = `${text}\n${url}`;
  track("share_opened", kind);
  $("#shareTitle").textContent = c.title || "Share";
  const grid = $("#shareGrid");
  grid.innerHTML = "";
  $("#shareImg").removeAttribute("src");
  open("#shareModal");
  const blob = await makeCard(c);
  const file = blob ? new File([blob], "pause.png", { type: "image/png" }) : null;
  if (blob) $("#shareImg").src = URL.createObjectURL(blob);
  const enc = encodeURIComponent;
  if (navigator.share) {
    grid.append(el("button", { className: "wide", type: "button", textContent: "Share… (Instagram, WhatsApp, Messages)", onclick: async () => {
      try { if (file && kind !== "invite" && navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text: full }); else await navigator.share({ title: CONFIG.APP_NAME, text, url }); } catch { /* cancelled */ }
    } }));
  }
  [["WhatsApp", `https://wa.me/?text=${enc(full)}`], ["X / Twitter", `https://twitter.com/intent/tweet?text=${enc(text)}&url=${enc(url)}`], ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`],
    ["Telegram", `https://t.me/share/url?url=${enc(url)}&text=${enc(text)}`], ["Email", `mailto:?subject=${enc(CONFIG.APP_NAME + " · " + c.label)}&body=${enc(full)}`]]
    .forEach(([name, href]) => grid.append(el("a", { href, target: "_blank", rel: "noopener", textContent: name })));
  grid.append(el("button", { type: "button", textContent: kind === "invite" ? "Copy invite link" : "Copy text", onclick: async () => { try { await navigator.clipboard.writeText(kind === "invite" ? url : full); toast("Copied"); } catch { toast("Couldn't copy"); } } }));
  if (blob && kind !== "invite") grid.append(el("a", { href: URL.createObjectURL(blob), download: "pause.png", textContent: "Save image" }));
  if (kind === "invite") grid.append(el("p", { className: "fine wide-note", textContent: "This link works once. When your friend joins, they'll appear in your Friends list." }));
}
document.querySelectorAll("[data-share]").forEach((b) => (b.onclick = () => openShare(b.dataset.share)));
$("#shareAppBtn").onclick = () => openShare("app");

// ── Install as an app ────────────────────────────────────────
let installEvent = null;
const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
if (standalone) $("#installBtn").hidden = true;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvent = e; syncInstall(); });
function syncInstall() {
  document.querySelectorAll("[data-install-now]").forEach((b) => (b.hidden = !installEvent));
  document.querySelectorAll("[data-install-manual]").forEach((b) => (b.hidden = !!installEvent));
}
function showGetTab(name) {
  document.querySelectorAll(".get-tabs button").forEach((b) => b.classList.toggle("on", b.dataset.get === name));
  document.querySelectorAll(".get-pane").forEach((p) => (p.hidden = p.dataset.pane !== name));
}
document.querySelectorAll("[data-install-now]").forEach((b) => (b.onclick = async () => {
  if (!installEvent) return; installEvent.prompt(); const r = await installEvent.userChoice.catch(() => ({})); installEvent = null; syncInstall();
  if (r.outcome === "accepted") { close("#installModal"); toast("PausKIT is installed ✦"); track("install_accepted"); }
}));
window.addEventListener("appinstalled", () => { $("#installBtn").hidden = true; track("app_installed"); });
// Opening, tabs and closing live in the small script in index.html, so "Get the app" works even if this file can't run
function openGet(fromBtn) { if (!fromBtn) window.pkOpenGet?.(); syncInstall(); track("get_opened"); }
document.querySelector('a[download]')?.addEventListener("click", () => track("chrome_addon_download"));
$("#installBtn").onclick = () => openGet(true);
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) navigator.serviceWorker.register("sw.js").catch(() => {});

// ── Phone navigation, swiping and typing mode ────────────────
function setNav(name) { document.querySelectorAll("#bottomNav button").forEach((b) => b.classList.toggle("on", b.dataset.nav === name)); }
document.querySelectorAll("#bottomNav button").forEach((b) => (b.onclick = () => {
  const n = b.dataset.nav;
  document.querySelectorAll(".modal:not([hidden])").forEach((m) => (m.hidden = true));
  if (n === "today") { if (viewISO !== TODAY) { viewISO = TODAY; renderPage(); } window.scrollTo({ top: 0, behavior: "smooth" }); }
  else if (n === "write") { $(".page.right").scrollIntoView({ behavior: "smooth", block: "start" }); }
  else if (n === "me") openSettings();
  else ({ journal: "#journalBtn", chart: "#chartBtn", friends: "#friendsBtn" })[n] && $(({ journal: "#journalBtn", chart: "#chartBtn", friends: "#friendsBtn" })[n]).click();
  setNav(n);
}));
// Returning to "Today" highlight when a sheet closes
new MutationObserver(() => { if (!document.querySelector(".modal:not([hidden])")) setNav(window.scrollY > $(".page.right").offsetTop - 200 ? "write" : "today"); })
  .observe(document.body, { subtree: true, attributes: true, attributeFilter: ["hidden"] });
// Hide the bottom bar while the keyboard is up
ta.addEventListener("focus", () => document.body.classList.add("typing"));
ta.addEventListener("blur", () => setTimeout(() => document.body.classList.remove("typing"), 100));
document.querySelectorAll("form input").forEach((i) => { i.addEventListener("focus", () => document.body.classList.add("typing")); i.addEventListener("blur", () => document.body.classList.remove("typing")); });
// Swipe left/right on the page to move between days (within the 5-day window)
let touch = null;
$(".book").addEventListener("touchstart", (e) => {
  if (e.target.closest("textarea, .day-strip, .planets, input, .inkpad")) { touch = null; return; }
  touch = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() };
}, { passive: true });
$(".book").addEventListener("touchend", (e) => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.x, dy = e.changedTouches[0].clientY - touch.y;
  if (Math.abs(dx) > 70 && Math.abs(dy) < 45 && Date.now() - touch.t < 600) {
    const next = addDays(viewISO, dx < 0 ? 1 : -1);
    if (next >= addDays(TODAY, -5) && next <= addDays(TODAY, 5)) { viewISO = next; renderPage(); toast(niceDate(viewISO)); }
  }
  touch = null;
}, { passive: true });

// ── Modal + toast helpers ────────────────────────────────────
function open(sel) { $(sel).hidden = false; }
function close(sel) { $(sel).hidden = true; }
document.querySelectorAll(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m || e.target.hasAttribute("data-close")) m.hidden = true; }));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.querySelectorAll(".modal:not([hidden])").forEach((m) => (m.hidden = true)); });
let toastTimer;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3200); }

// ── Start ────────────────────────────────────────────────────
document.getElementById("netRetry")?.addEventListener("click", () => location.reload());
// PausKIT lives at two addresses (GitHub Pages = main, Cloudflare = backup). The notice links to the other one.
(() => { const alt = document.getElementById("netAlt"); if (!alt) return;
  const other = location.hostname.endsWith("pages.dev") ? MAIN_URL : BACKUP_URL;
  alt.href = other + location.search; })();
if (new URLSearchParams(location.search).has("get")) syncInstall();
// ── New day at the reader's own midnight ──────────────────────
// The page moves to the new date at 00:00 local time, even if the app stays open (or the phone
// slept through midnight). If someone is in the middle of writing, we don't pull the page away:
// a small note offers the new page instead.
function isWriting() { return document.activeElement === ta || !!inkPad.active || Date.now() - lastInputAt < 90000; }
function goToToday() { $("#newDayBanner").hidden = true; viewISO = TODAY; renderPage(); window.scrollTo({ top: 0, behavior: "smooth" }); }
function checkNewDay() {
  const now = isoDate();
  if (now === TODAY) return;
  const wasViewingToday = viewISO === TODAY;
  TODAY = now;
  if (wasViewingToday && !isWriting()) { viewISO = TODAY; renderPage(); }
  else { renderPage(); if (wasViewingToday) $("#newDayBanner").hidden = false; }
  showOldDrafts();
  loadNews();
}
$("#newDayOpen").onclick = goToToday;
let midnightTimer;
function scheduleMidnight() {
  clearTimeout(midnightTimer);
  const n = new Date(), next = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0, 2);
  midnightTimer = setTimeout(() => { checkNewDay(); scheduleMidnight(); }, Math.min(next - n, 6 * 3600000));
}
scheduleMidnight();
setInterval(() => { checkNewDay(); if (document.visibilityState === "visible") refreshNewsIfOld(60); }, 60000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState !== "visible") return; checkNewDay(); scheduleMidnight(); refreshNewsIfOld(10); flushOutbox(); });
addEventListener("pageshow", () => { checkNewDay(); scheduleMidnight(); });
addEventListener("online", () => {
  showNetbar(false); loadNews();
  if (!DEMO && (!sb || user?.offline)) api.init().then(onAuthChanged).catch(() => {});
  else flushOutbox();
  updateSyncNote();
});
addEventListener("offline", () => { showNetbar(true); updateSyncNote(); renderNews(); });

setWriteMode(writeMode);
Sections.connectAccount({
  get: () => (user && !DEMO ? user.user_metadata?.sections || null : null),
  save: async (p) => { if (!user || DEMO || user.offline || !sb) return; const { data, error } = await sb.auth.updateUser({ data: { sections: p } }); if (error) throw error; if (data?.user) user = data.user; },
  astro: astroOn,
  setAstro: (on) => api.setAstro(on),
});
(() => { // brand-new visitors start with everything marked as seen; regular visitors get a one-line note about new things
  if (FIRST_VISIT) Sections.markAllSeen();
  Sections.showWhatsNew(() => { openSettings(); $("#setSections").classList.add("pulse"); setTimeout(() => $("#setSections").classList.remove("pulse"), 2500); });
})();
initNearby({ today: () => TODAY, track, openSettings, rerender: () => { renderNearby(viewISO); renderForYou(viewISO); }, isOn: Sections.isOn });
initExtras({ track });
initForYou({ isOn: Sections.isOn, weather: getWeather, place: getPlace, moon: moonFor, today: () => TODAY, track });
// A note on what I wrote: reads today's typed page, or what was already saved for this day
async function pageTextFor(date) {
  const typed = ta.value.trim();
  if (typed) return typed;
  let rows = entriesCache.filter((e) => e.entry_date === date);
  if (!rows.length) {
    try { rows = (await guestItems()).map((x) => x.entry).filter((e) => e.entry_date === date); } catch { /* none */ }
    if (!rows.length && user && !user.offline) { try { rows = (await withTimeout(api.listEntries(), 8000)).filter((e) => e.entry_date === date); } catch { /* offline */ } }
  }
  return rows.map((e) => (e.body || "").trim()).filter(Boolean).join("\n\n");
}
$("#jnoteBtn").onclick = async () => {
  const out = $("#jnoteOut");
  if (out.childElementCount) { out.replaceChildren(); return; }
  if (writeMode === "hand" && !ta.value.trim()) { out.replaceChildren(el("div", { className: "fy-card" }, el("p", { textContent: "Notes work with typed pages for now: PausKIT can't read handwriting yet." }))); return; }
  out.replaceChildren(el("p", { className: "fine", textContent: "Reading your page…" }));
  out.replaceChildren(noteCard(await pageTextFor(viewISO))); track("journal_note");
};
renderPage();
showOldDrafts();
loadNews();
loadAINews();
loadTopics();
showNetbar(false);
api.init()
  .then(async () => { await onAuthChanged(); if (store.get(K.invite) && !user) showInvite(); })
  .catch(() => {
    if (useRememberedUser()) { onAuthChanged(); return; }
    toast("Couldn't connect to the journal service. You can keep writing: your draft is kept on this device.");
  });
