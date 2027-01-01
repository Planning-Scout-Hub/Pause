import { sourcesLine, reflectBox, askAvailable } from "./extras.js";
// PausKIT "Just for you": a note matched to your weather, your plans today and (only if you ask)
// what you wrote. Everything is worked out on this device: your plans and your journal text are
// never sent anywhere. Every note is checked against the source it links to.

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter((k) => k != null && k !== "")); return n; };
const ls = {
  get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};
const W = (t) => "https://en.wikipedia.org/wiki/" + t.replace(/ /g, "_");
const DOI = (d) => "https://doi.org/" + d;
const link = (href, text) => el("a", { href, target: "_blank", rel: "noopener", textContent: text });
const card = (n, kicker) => el("div", { className: "fy-card" },
  kicker ? el("p", { className: "fy-kicker", textContent: kicker }) : "",
  el("p", {}, el("b", { textContent: n.title + " " }), n.text),
  n.src ? sourcesLine([{ name: n.src[0], url: n.src[1] }], "foryou_link") : "");

// ── Your weather ─────────────────────────────────────────────
const SKY = {
  thunder: { title: "Thunder about? Count the seconds.", text: "Light reaches you almost instantly, but sound travels only about 1 km in 3 seconds. Count from the flash to the rumble and divide by 3: that's roughly how many kilometres away the storm is.", src: ["Wikipedia: Thunder", W("Thunder")] },
  rain: { title: "That smell after rain has a name: petrichor.", text: "Part of it comes from geosmin, a compound made by soil bacteria, and the human nose is extraordinarily sensitive to it. Rain hitting dry ground launches it into the air.", src: ["Wikipedia: Petrichor", W("Petrichor")] },
  snow: { title: "Snowflakes are six-sided.", text: "Snowflakes grow from ice crystals, and the way water molecules lock together gives them a six-sided shape. Each one's exact pattern depends on the temperature and moisture it meets on the way down.", src: ["Wikipedia: Snowflake", W("Snowflake")] },
  fog: { title: "Walking through fog is walking through a cloud.", text: "Fog is simply a cloud that forms at ground level, made of tiny water droplets hanging in the air.", src: ["Wikipedia: Fog", W("Fog")] },
  hot: { title: "Hot day? Sweat only cools you when it dries.", text: "Sweating cools your body as the water evaporates from your skin. In humid air it evaporates slowly, which is why muggy heat feels so much worse than dry heat.", src: ["Wikipedia: Perspiration", W("Perspiration")] },
  cold: { title: "Cold out? Shivering is your built-in heater.", text: "When you're cold, your muscles contract rapidly over and over. That muscle work makes heat to warm you up.", src: ["Wikipedia: Shivering", W("Shivering")] },
  windy: { title: "Wind is air rushing from high to low pressure.", text: "When the Sun heats some places more than others, differences in air pressure build up, and air flows to even them out. The bigger the difference, the stronger the wind.", src: ["Wikipedia: Wind", W("Wind")] },
  clear: { title: "Blue sky? You're seeing scattered sunlight.", text: "Sunlight contains all colours, but air molecules scatter short, blue wavelengths far more than red ones, so blue light reaches your eyes from every direction of the sky.", src: ["Wikipedia: Rayleigh scattering", W("Rayleigh scattering")] },
  cloudy: { title: "Clouds aren't made of vapour.", text: "Water vapour is invisible. Clouds are made of countless tiny droplets of liquid water or ice crystals, small enough to stay floating in the air.", src: ["Wikipedia: Cloud", W("Cloud")] },
  fullmoon: { title: "The full moon looks bigger near the horizon, but it isn't.", text: "It's the 'moon illusion': photos show the Moon is the same size low in the sky as high up. Your brain is what makes it look huge.", src: ["Wikipedia: Moon illusion", W("Moon illusion")] },
  solstice: { title: "These are the shortest days of the year.", text: "Around 21 December the northern half of the Earth is tilted furthest from the Sun, giving the longest night of the year. From now on, the days slowly get longer again.", src: ["Wikipedia: Winter solstice", W("Winter solstice")] },
};
function skyKey(w, i, iso, moonKey, lat) {
  const md = iso.slice(5), solstice = lat >= 0 ? md >= "12-20" && md <= "12-23" : md >= "06-19" && md <= "06-22";
  if (!w) return solstice ? "solstice" : moonKey === "full" ? "fullmoon" : null;
  const c = w.daily.weather_code[i], f = w.current_units?.temperature_2m === "°F";
  const hi = w.daily.temperature_2m_max[i], lo = w.daily.temperature_2m_min[i], wind = w.daily.wind_speed_10m_max[i];
  if (c >= 95) return "thunder"; // live weather first
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return "snow";
  if (solstice) return "solstice";
  if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) return "rain";
  if (c === 45 || c === 48) return "fog";
  if (f ? hi >= 86 : hi >= 30) return "hot";
  if (f ? lo <= 37 : lo <= 3) return "cold";
  if (wind >= (f ? 25 : 40)) return "windy";
  if (moonKey === "full") return "fullmoon";
  return c <= 1 ? "clear" : "cloudy";
}

// ── What's on today (picked by you, kept on this device) ─────
export const PLANS = [
  ["meeting", "👥", "Meeting", { title: "Try it standing up.", text: "In a 1999 study, groups who met standing reached decisions about a third faster than seated groups, and the decisions were just as good. For any meeting: decide beforehand the one thing you want to leave with.", src: ["Journal of Applied Psychology (Bluedorn et al., 1999)", DOI("10.1037/0021-9010.84.2.277")] }],
  ["presentation", "🎤", "Presentation", { title: "Nervous? Tell yourself 'I'm excited'.", text: "Calming down is hard when your heart is racing. In experiments by Alison Wood Brooks, people who said 'I am excited' before speaking or singing in public performed better than those who tried to calm down: same energy, more useful label.", src: ["J. of Experimental Psychology: General (Brooks, 2014)", DOI("10.1037/a0035325")] }],
  ["exam", "📚", "Exam or study", { title: "Test yourself instead of rereading.", text: "In a classic 2006 study, students who practised recalling a text remembered far more a week later than students who simply reread it. Close the book and try to write down what you know, then check.", src: ["Psychological Science (Roediger & Karpicke, 2006)", DOI("10.1111/j.1467-9280.2006.01693.x")] }],
  ["interview", "💼", "Job interview", { title: "Ask good follow-up questions.", text: "Across several studies, people who asked more questions, especially follow-ups, were liked more by the person they talked to. In an interview, show curiosity about the role and the team, not only answers.", src: ["J. of Personality and Social Psychology (Huang et al., 2017)", DOI("10.1037/pspi0000097")] }],
  ["date", "💛", "A date", { title: "Go a little deeper than small talk.", text: "In Arthur Aron's well-known study, strangers who took turns asking gradually more personal questions felt much closer after just 45 minutes than pairs making small talk.", src: ["Personality and Social Psychology Bulletin (Aron et al., 1997)", DOI("10.1177/0146167297234003")] }],
  ["workout", "🏃", "Workout", { title: "One session already helps your head.", text: "A review of the research found that a single bout of exercise can lift mood and sharpen attention and memory for a while afterwards, not just after months of training.", src: ["Brain Plasticity (Basso & Suzuki, 2016)", DOI("10.3233/BPL-160040")] }],
  ["travel", "✈", "Travelling", { title: "Crossing time zones? Help your body clock catch up.", text: "Jet lag happens because your internal clock is still set to home time and only shifts gradually. Light at the right time of day is one of the main signals that resets it.", src: ["Wikipedia: Jet lag", W("Jet lag")] }],
  ["deadline", "⏳", "Deadline or focus work", { title: "Put your phone in another room.", text: "In a 2017 study, people did worse on attention and memory tests when their phone was simply on the desk, silenced and face down, than when it was in another room.", src: ["J. of the Association for Consumer Research (Ward et al., 2017)", DOI("10.1086/691462")] }],
  ["dayoff", "🌿", "Day off", { title: "Try an 'awe walk'.", text: "In a 2020 study, older adults who took weekly 15-minute walks while looking out for things that amazed them felt more joy and less distress over eight weeks than people who just walked.", src: ["Emotion (Sturm et al.)", DOI("10.1037/emo0000876")] }],
].map(([key, icon, name, note]) => ({ key, icon, name, note }));
const PLAN_KEY = "pk_plans";
const plansFor = (iso) => (ls.get(PLAN_KEY) || {})[iso] || [];
function setPlans(iso, list) {
  const all = ls.get(PLAN_KEY) || {};
  all[iso] = list;
  for (const k of Object.keys(all).sort().slice(0, -10)) delete all[k];
  ls.set(PLAN_KEY, all);
}

let ctx = { isOn: () => true, weather: async () => null, moon: () => ({ key: "" }), place: () => null, today: () => "", track: () => {} };
export function initForYou(c) { ctx = { ...ctx, ...c }; }

let seq = 0;
export async function renderForYou(iso) {
  const sec = $('[data-sec="foryou"]'); if (!sec) return;
  sec.hidden = !ctx.isOn("foryou"); if (sec.hidden) return;
  const lead = $("#foryouLead"), body = $("#foryouBody"), me = ++seq;
  const place = ctx.place(), moon = ctx.moon(iso);
  let w = null, i = -1;
  if (place) { try { w = await ctx.weather(place); i = w.daily.time.indexOf(iso); if (i < 0) w = null; } catch { w = null; } }
  if (me !== seq) return;
  const k = skyKey(w, i, iso, moon.key, place?.lat ?? 40);
  const picked = plansFor(iso);
  // Plans picker
  const chips = el("div", { className: "fy-chips", role: "group", ariaLabel: "What's on today?" });
  for (const p of PLANS) {
    const on = picked.includes(p.key);
    chips.append(el("button", { type: "button", className: "fy-chip" + (on ? " on" : ""), ariaPressed: String(on), textContent: `${p.icon} ${p.name}`,
      onclick: () => { const now = plansFor(iso); setPlans(iso, now.includes(p.key) ? now.filter((x) => x !== p.key) : [...now, p.key]); ctx.track("plans_pick", p.key); renderForYou(iso).then(() => { $('[data-sec="foryou"]').open = true; }); } }));
  }
  const tips = PLANS.filter((p) => picked.includes(p.key)).map((p) => card(p.note, `For your ${p.name.toLowerCase()}`));
  const parts = [
    k ? card(SKY[k], place && w && !["solstice", "fullmoon"].includes(k) ? `For today's weather in ${(place.name || "").split(",")[0]}` : "For today") : "",
    el("p", { className: "fy-kicker", textContent: "What's on today? Tap to get a tip (kept only on this device)" }), chips, ...tips,
    !place ? el("p", { className: "fine", textContent: "Add your town in Me → Settings to get notes matched to your weather." }) : "",
    el("p", { className: "fine", textContent: "Tip: after you write, tap 'A note on what I wrote' under your journal." }),
  ];
  const first = tips.length ? PLANS.find((p) => picked.includes(p.key)).note.title : k ? SKY[k].title : "Tell PausKIT what's on today for a tip that fits.";
  lead.textContent = first;
  body.replaceChildren(...parts);
}

// ── A note on what you wrote (read on this device only) ──────
// If someone may be in danger, support comes first, never a tip.
const CRISIS = /\b(suicid\w*|kill myself|end my life|want to die|wanna die|self[- ]?harm|hurt myself|cut myself|no reason to live|quiero morir|matarme|quitarme la vida|autolesi\w*|hacerme daño)\b/i;
const THEMES = [
  { re: /\b(tired|exhausted|sleep\w*|insomnia|awake all night|cansad\w*|dorm\w*|sueño|agotad\w*)\b/i, n: { title: "About sleep:", text: "Going to bed and getting up at regular times, getting daylight early and avoiding caffeine late in the day are among the best-supported sleep habits.", src: ["Wikipedia: Sleep hygiene", W("Sleep hygiene")] } },
  { re: /\b(stress\w*|anxious|anxiety|overwhelm\w*|panic\w*|nervous|worried|worry|estrés|estresad\w*|ansiedad|agobiad\w*|nervios\w*)\b/i, n: { title: "A 1-minute reset for stress:", text: "Try 'cyclic sighing': breathe in through your nose, take a second short sip of air on top, then breathe out slowly through your mouth, for a few minutes. In a 2023 Stanford study, 5 minutes a day of this improved mood more than the same time of mindfulness meditation.", src: ["Cell Reports Medicine (Balban et al., 2023)", DOI("10.1016/j.xcrm.2022.100895")] } },
  { re: /\b(angry|anger|furious|annoyed|argu\w*|fight|fought|frustrat\w*|enfadad\w*|rabia|discut\w*|cabread\w*)\b/i, n: { title: "Naming it helps:", text: "Brain scans show that simply putting a feeling into words ('I feel angry') calms the brain's alarm centre, the amygdala. Writing it down, as you just did, counts.", src: ["Psychological Science (Lieberman et al., 2007)", DOI("10.1111/j.1467-9280.2007.01916.x")] } },
  { re: /\b(lonely|alone|isolated|no one|nobody|miss (him|her|them|you)|sol[oa]|soledad)\b/i, n: { title: "Reaching out is usually better than we expect:", text: "In experiments on trains and buses, people who chatted with a stranger enjoyed their journey more, even though they had predicted the opposite. A small message or chat today can help more than you'd think.", src: ["J. of Experimental Psychology: General (Epley & Schroeder, 2014)", DOI("10.1037/a0037323")] } },
  { re: /\b(sad|cry\w*|cried|down|hurt|heartbroken|grief|griev\w*|triste|llor\w*|pena)\b/i, n: { title: "Writing about it does help:", text: "Psychologist James Pennebaker found that people who wrote about their deepest feelings for 15–20 minutes on a few days tended to have better health and wellbeing afterwards. Keep going, a page at a time.", src: ["Psychological Science (Pennebaker, 1997)", DOI("10.1111/j.1467-9280.1997.tb00403.x")] } },
  { re: /\b(grateful|gratitude|thankful|thank|blessed|agradecid\w*|gracias)\b/i, n: { title: "Gratitude, noticed:", text: "In a 2003 study, people who wrote down things they were grateful for each week felt better about their lives and more optimistic than those who listed hassles.", src: ["J. of Personality and Social Psychology (Emmons & McCullough, 2003)", DOI("10.1037/0022-3514.84.2.377")] } },
  { re: /\b(happy|excited|great news|proud|joy|wonderful|feliz|content[oa]|ilusi\w*|orgullos\w*)\b/i, n: { title: "Make the good news last:", text: "Telling someone about a good thing that happened to you boosts the good feeling even more, a habit researchers call 'capitalising'. Who could you share today's news with?", src: ["J. of Personality and Social Psychology (Gable et al., 2004)", DOI("10.1037/0022-3514.87.2.228")] } },
  { re: /\b(procrastinat\w*|deadline|to-?do|so much to do|behind|busy|work\w*|trabaj\w*|pendiente\w*)\b/i, n: { title: "Turn a plan into 'if–then':", text: "Plans written as 'If it's 9 a.m., then I open the report' make people much more likely to follow through than general intentions, according to a review of 94 studies.", src: ["Advances in Experimental Social Psychology (Gollwitzer & Sheeran, 2006)", DOI("10.1016/S0065-2601(06)38002-1")] } },
  { re: /\b(run|ran|gym|walk\w*|exercis\w*|yoga|swim\w*|workout|deporte|correr|caminar|gimnasio)\b/i, n: { title: "Nice move:", text: "Even a single session of exercise can lift mood and sharpen attention for a while afterwards.", src: ["Brain Plasticity (Basso & Suzuki, 2016)", DOI("10.3233/BPL-160040")] } },
];
export function noteFor(text) {
  const t = (text || "").trim();
  if (CRISIS.test(t)) return { kind: "support" }; // always first, however short the text
  if (!t) return { kind: "empty" };
  const hits = THEMES.filter((x) => x.re.test(t)).slice(0, 2).map((x) => x.n);
  return { kind: "notes", notes: hits };
}
const REFLECT_OK = "pk_reflect_ok";
export function noteCard(text) {
  const r = noteFor(text);
  if (r.kind === "empty") return el("div", { className: "fy-card" }, el("p", { textContent: "Write something on today's page (or save it), then tap again." }));
  if (r.kind === "support") return el("div", { className: "fy-card support" },
    el("p", {}, el("b", { textContent: "You don't have to carry this alone. " }), "If you're having thoughts of ending your life or hurting yourself, please talk to someone now. In Spain, call 024 (free, 24 hours, confidential). If you're in immediate danger, call 112."),
    el("p", {}, "Elsewhere, ", el("a", { href: "https://findahelpline.com", target: "_blank", rel: "noopener", textContent: "findahelpline.com ↗" }), " lists free helplines in your country."),
    el("p", { className: "fine", textContent: "PausKIT read this only on your device. Nothing was sent anywhere." }));
  const wrap = el("div", { className: "fy-notes" });
  const tips = r.notes.map((n) => card(n));
  const showAI = () => { wrap.replaceChildren(reflectBox(text), ...(tips.length ? [el("p", { className: "fine", textContent: "Also, based on words in your page (worked out on your device):" }), ...tips] : [])); };
  if (!askAvailable()) { wrap.append(...(tips.length ? tips : [el("div", { className: "fy-card" }, el("p", { textContent: "Thank you for writing today. Your words speak for themselves." }))])); return wrap; }
  let ok = false; try { ok = localStorage.getItem(REFLECT_OK) === "1"; } catch { /* private mode */ }
  if (ok) { showAI(); return wrap; }
  wrap.append(el("div", { className: "fy-card" },
    el("p", {}, el("b", { textContent: "Get a thoughtful note on your page? " }), "PausKIT's AI reads what you wrote and replies like a wise therapist and philosopher would: what seems to matter most, an idea worth exploring, and questions to go deeper."),
    el("p", { className: "fine", textContent: "To do this, your page is sent to PausKIT's AI helper. It's used only to write your note and isn't stored." }),
    el("button", { type: "button", className: "save", textContent: "Yes, write my note", onclick: () => { try { localStorage.setItem(REFLECT_OK, "1"); } catch { /* ignore */ } showAI(); } }),
    " ",
    el("button", { type: "button", className: "link", textContent: "No thanks", onclick: () => wrap.replaceChildren(...(tips.length ? tips : [el("div", { className: "fy-card" }, el("p", { textContent: "Thank you for writing today. Your words speak for themselves." }))]), el("p", { className: "fine", textContent: "Read only on your device. Nothing was sent anywhere." })) })));
  return wrap;
}
