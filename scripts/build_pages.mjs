// Builds PausKIT's search-friendly content pages from the app's own content.
// Run from the repo root after changing content.js:   node scripts/build_pages.mjs
// Writes journal-prompts.html, food-for-thought.html, handwriting-journal.html, good-news.html,
// device.html and sitemap.xml. The daily GitHub job re-runs it so good-news.html stays current.
// (GitHub Pages serves them at pauskit.com/journal-prompts etc. without the .html.)

import { readFileSync, writeFileSync } from "node:fs";
import { PROMPTS, THOUGHTS } from "../content.js";
import { PROMPT_SETS } from "./prompt_sets.mjs";

const SITE = "https://pauskit.com";
const today = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Madrid" }); // YYYY-MM-DD in Spain
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const count = (obj) => Object.values(obj).reduce((n, a) => n + a.length, 0);

const CSS = `
:root{--desk:#E9DFCF;--paper:#FFFDF7;--ink:#3A3330;--muted:#857A70;--brown:#8B3A17;--green:#6B7A3A;--rule:#DCE6EE;--margin:#E9A8A0}
*{box-sizing:border-box}html,body{margin:0}
body{color:var(--ink);font:17px/1.65 "Nunito",system-ui,-apple-system,"Segoe UI",sans-serif;background:var(--desk)}
.page{max-width:780px;margin:24px auto;padding:28px 28px 36px 64px;background:var(--paper);border-radius:14px;box-shadow:0 10px 30px rgba(60,40,20,.12);
 background-image:linear-gradient(90deg,transparent 44px,var(--margin) 44px,var(--margin) 46px,transparent 46px)}
nav.top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:18px;font-size:15px}
nav.top a.brand{font:400 28px "Shadows Into Light",cursive;color:var(--brown);text-decoration:none}
a{color:var(--brown)}
h1{font:700 clamp(30px,6vw,44px)/1.15 "Kalam",cursive;color:var(--brown);margin:8px 0 12px}
h2{font:700 26px/1.25 "Kalam",cursive;color:var(--green);margin:34px 0 8px;border-bottom:1px solid var(--rule);padding-bottom:4px}
h3{font:700 19px/1.35 "Nunito",sans-serif;margin:22px 0 6px}
.lead{font-size:19px}
.muted{color:var(--muted);font-size:15px}
.card{border-top:1px dashed var(--rule);padding:14px 0 6px}
.card .why{color:var(--muted);font-size:15.5px}
ul.starters{margin:6px 0 0;padding-left:20px;font-family:"Kalam",cursive;font-size:18px;color:#2E3A59}
.cta{display:inline-block;margin:14px 0 4px;padding:12px 20px;border-radius:999px;background:var(--brown);color:#fff;text-decoration:none;font-weight:800}
.box{background:#F6EEDC;border-radius:12px;padding:16px 18px;margin:22px 0}
.toc{columns:2;font-size:15px;padding-left:18px}
footer{margin-top:34px;font-size:14px;color:var(--muted)}
@media(max-width:560px){.page{margin:0;border-radius:0;padding:20px 16px 30px 40px;background-image:linear-gradient(90deg,transparent 26px,var(--margin) 26px,var(--margin) 28px,transparent 28px)}.toc{columns:1}}
`;

const PAGES = [
  ["/", "Today's page"],
  ["/journal-prompts", "Journal prompts"],
  ["/food-for-thought", "Food for thought"],
  ["/handwriting-journal", "Write by hand"],
  ["/good-news", "Good news"],
  ["/device", "The device"],
  ["/about", "About"],
];

function shell({ path, title, description, h1, body, jsonld, script = "" }) {
  const url = SITE + path;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#8B3A17">
<meta property="og:type" content="article">
<meta property="og:site_name" content="PausKIT">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/icons/favicon.png">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="stylesheet" href="/fonts.css">
<style>${CSS.trim()}</style>
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [
    ...jsonld,
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "PausKIT", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: h1, item: url } ] } ] })}</script>
</head>
<body>
<main class="page">
<nav class="top" aria-label="PausKIT pages"><a class="brand" href="/">PausKIT</a><span>${PAGES.filter(([p]) => p !== path).map(([p, n]) => `<a href="${p}">${n}</a>`).join(" · ")}</span></nav>
<h1>${esc(h1)}</h1>
${body}
<div class="box"><b>Try it on today's page.</b> PausKIT is a free daily journal that looks like a paper diary: one good news story, food for thought and a journal prompt every day. Type or write by hand, even offline. No download needed.<br><a class="cta" href="/">Open today's page →</a></div>
<footer>PausKIT is a space for reflection, not a replacement for professional support. If you're struggling, please reach out to someone you trust or a local helpline.<br>© PausKIT · <a href="/">pauskit.com</a></footer>
</main>
${script}
</body>
</html>
`;
}

// ── 1. Journal prompts ──────────────────────────────────────
{
  const n = count(PROMPTS);
  const themes = Object.keys(PROMPTS);
  let body = `<p class="lead">${n} gentle journal prompts, grouped by theme. Each one comes with a short note on why it helps and three sentence starters, so you never stare at a blank page.</p>
<p class="muted">These are the same prompts PausKIT gives you, one a day, on your diary page.</p>
<ul class="toc">${themes.map((t) => `<li><a href="#${slug(t)}">${esc(t)}</a></li>`).join("")}</ul>`;
  let i = 0;
  const items = [];
  for (const t of themes) {
    body += `\n<h2 id="${slug(t)}">Journal prompts about ${esc(t.toLowerCase())}</h2>`;
    for (const p of PROMPTS[t]) {
      i++;
      items.push({ "@type": "ListItem", position: i, name: p.text });
      body += `\n<div class="card"><h3>${i}. ${esc(p.text)}</h3><p class="why">Why it helps: ${esc(p.why)}</p>` +
        (p.starters?.length ? `<ul class="starters">${p.starters.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : "") + `</div>`;
    }
  }
  body += `\n<h2>How to use these prompts</h2>
<p>Pick one that fits your day, set a timer for five or ten minutes, and start with one of the sentence starters. There are no right answers, and you don't need to write much: a few honest lines are enough. If you'd rather write by hand, PausKIT lets you write on a lined page with your finger, a stylus or an Apple Pencil.</p>`;
  body += `\n<div class="box"><b>More journal prompts by theme:</b> ${PROMPT_SETS.map((t) => `<a href="${t.path}">${esc(t.keyword.replace(/ journal prompts$/, ""))}</a>`).join(" · ")}</div>`;
  writeFileSync("journal-prompts.html", shell({
    path: "/journal-prompts",
    title: `${n} Journal Prompts with Sentence Starters (Free) · PausKIT`,
    description: `${n} free journal prompts by theme: time, calm, change, kindness, fear, rest and more. Each has a note on why it helps and three sentence starters to get you writing.`,
    h1: `${n} journal prompts to get you writing`,
    body,
    jsonld: [{ "@type": "ItemList", name: "Journal prompts", numberOfItems: n, itemListElement: items }],
  }));
}

// ── 2. Food for thought ─────────────────────────────────────
{
  const n = count(THOUGHTS);
  const themes = Object.keys(THOUGHTS);
  let body = `<p class="lead">${n} true, mind-bending things about the universe and being human, each with a question to sit with. Every one has been checked against a reliable source.</p>
<p class="muted">PausKIT puts one of these on your diary page every day as "food for thought".</p>
<ul class="toc">${themes.map((t) => `<li><a href="#${slug(t)}">${esc(t)}</a></li>`).join("")}</ul>`;
  for (const t of themes) {
    body += `\n<h2 id="${slug(t)}">${esc(t)}</h2>`;
    for (const th of THOUGHTS[t]) {
      body += `\n<div class="card"><h3>${esc(th.text)}</h3><p>${esc(th.more)}</p>` + (th.ask ? `<p class="why"><b>To think about:</b> ${esc(th.ask)}</p>` : "") + `</div>`;
    }
  }
  writeFileSync("food-for-thought.html", shell({
    path: "/food-for-thought",
    title: `${n} Mind-Blowing Facts About the Universe and Being Human · PausKIT`,
    description: `${n} true, checked facts about time, the body, nature, the mind and the universe, each with a reflective question. Daily food for thought from PausKIT.`,
    h1: `${n} mind-bending facts to think about`,
    body,
    jsonld: [{ "@type": "Article", headline: `${n} mind-bending facts to think about`, dateModified: today, author: { "@type": "Organization", name: "PausKIT" }, publisher: { "@type": "Organization", name: "PausKIT", url: SITE + "/" } }],
  }));
}

// ── 3. Handwriting journal ──────────────────────────────────
{
  const faq = [
    ["Is the PausKIT handwriting journal free?", "Yes. PausKIT is free and runs in your browser. You can also install it on your phone, tablet or computer from \"Get the app\"."],
    ["Does it work with Apple Pencil?", "Yes. You can write with an Apple Pencil or any other stylus, and with your finger or a mouse. With a stylus, lines get thicker as you press harder, and your palm can rest on the screen while you write."],
    ["Can I mix typing and handwriting?", "Yes. One journal entry can hold both typed text and a handwritten page."],
    ["Does it work offline?", "Yes. Today's page is stored on your device, and entries you save without a connection are kept safely and added to your journal when you're back online."],
    ["Will my handwriting look blurry on another device?", "No. PausKIT stores handwriting as pen strokes rather than as a photo, so it stays sharp on a phone, a tablet or a computer screen."],
  ];
  const body = `<p class="lead">Write your journal by hand, on a lined paper page, with your finger, a stylus or an Apple Pencil. Free, in your browser, and it keeps working with no Wi-Fi.</p>
<a class="cta" href="/">Start writing by hand →</a>
<h2>How it works</h2>
<p>Open today's page and tap <b>"By hand"</b> above the writing area. The page turns into a lined notebook. Write, sketch or doodle, then save it to your journal like any other entry.</p>
<h2>What you can do</h2>
<ul>
<li><b>Three inks:</b> ink blue, brown and green, with a fine or a bold pen.</li>
<li><b>Eraser and undo:</b> tap or rub over a line to remove it. With a stylus that has an eraser end, flip it over and erase.</li>
<li><b>Feels like a real pen:</b> with a stylus, lines respond to pressure, and your palm can rest on the screen.</li>
<li><b>Mix both:</b> type a few lines, then add handwriting in the same entry.</li>
<li><b>Room to keep going:</b> the page grows as you write near the bottom.</li>
<li><b>Sharp everywhere:</b> handwriting is saved as pen strokes, so it looks the same on your phone, tablet and computer.</li>
</ul>
<h2>Write anywhere, even offline</h2>
<p>On a plane, in the metro, on a mountain: today's page is already on your device, and anything you save goes to your journal the moment you're back online.</p>
<h2>More than a blank page</h2>
<p>Every day PausKIT gives you a fresh page with one good news story, a word of the day, a piece of <a href="/food-for-thought">food for thought</a> and a <a href="/journal-prompts">journal prompt</a> with sentence starters, so there's always something to write about.</p>
<h2>Questions</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("\n")}`;
  writeFileSync("handwriting-journal.html", shell({
    path: "/handwriting-journal",
    title: "Free Handwriting Journal App for Apple Pencil, Stylus or Finger · PausKIT",
    description: "Write your daily journal by hand on a lined page with Apple Pencil, any stylus or your finger. Mix with typing, works offline, free in your browser. No download needed.",
    h1: "A free handwriting journal, right in your browser",
    body,
    jsonld: [{ "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
  }));
}

// ── 4. Good news (last 30 days from news.json) ──────────────
{
  const news = JSON.parse(readFileSync("news.json", "utf8"));
  const days = Object.keys(news.days || {}).filter((d) => d <= today).sort().reverse().slice(0, 30);
  const fmt = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const items = [];
  let body = `<p class="lead">One good news story a day: real progress in science, health, nature and people helping people. Each one links to the original report.</p>
<p class="muted">Updated every day. The summaries are written with AI from the linked source, which is always credited.</p>`;
  days.forEach((d, i) => {
    const n = news.days[d];
    if (!n?.headline) return;
    items.push({ "@type": "ListItem", position: items.length + 1, name: n.headline, url: n.link || SITE + "/good-news" });
    body += `\n<div class="card">${i === 0 ? `<p class="muted">Today, ${fmt(d)}</p>` : `<p class="muted">${fmt(d)}</p>`}<h3>${esc(n.headline)}</h3><p>${esc(n.story || "")}</p>` +
      (n.why ? `<p class="why"><b>Why it matters:</b> ${esc(n.why)}</p>` : "") +
      (n.link ? `<p class="muted">Source: <a href="${esc(n.link)}" rel="noopener">${esc(n.source || "original report")}</a></p>` : "") + `</div>`;
  });
  writeFileSync("good-news.html", shell({
    path: "/good-news",
    title: "Good News Today: One Positive Story a Day · PausKIT",
    description: "A daily good news story from science, health, nature and kindness, with a link to the original report. Updated every day by PausKIT.",
    h1: "Good news, one story a day",
    body,
    jsonld: [{ "@type": "ItemList", name: "Good news stories", numberOfItems: items.length, itemListElement: items }],
  }));
}

// ── 5. The PausKIT device (waitlist) ────────────────────────
{
  const body = `<p class="lead">We're developing a PausKIT you can hold: a slim, paper-like e-ink journal with a pen. No notifications, no social media. Just today's page.</p>
<p class="muted">In development: no price or release date yet. Join the waitlist to hear first and help shape it.</p>
<h2>What we're designing it to do</h2>
<ul>
<li><b>Feel like paper:</b> a matte e-ink screen you write on with a pen, easy on the eyes and readable in sunlight.</li>
<li><b>A fresh page every day:</b> a journal entry idea, today's good news, a random fact and food for thought.</li>
<li><b>Work offline for weeks:</b> prompts, facts and food for thought are stored on the device, and three weeks of good news download whenever it finds Wi-Fi.</li>
<li><b>Travel light:</b> about the size of a paperback, with a battery that lasts for weeks.</li>
<li><b>Stay in sync:</b> entries can join your PausKIT journal on your phone and computer.</li>
</ul>
<h2>Join the waitlist</h2>
<form id="wl" class="box" style="margin-top:8px">
<label style="display:block;margin-bottom:8px">Email<br><input id="wlEmail" type="email" required autocomplete="email" style="width:100%;max-width:420px;padding:10px;border:1px solid #d9cdb8;border-radius:10px;font:inherit"></label>
<label style="display:block;margin-bottom:8px">What would you use it for? (optional)<br><input id="wlNote" type="text" maxlength="300" style="width:100%;max-width:420px;padding:10px;border:1px solid #d9cdb8;border-radius:10px;font:inherit"></label>
<button class="cta" type="submit" id="wlBtn" style="border:0;cursor:pointer">Join the waitlist</button>
<p class="muted" id="wlMsg" role="status">We'll only use your email to tell you about the PausKIT device. To be removed, just reply to any email.</p>
</form>
<p>Until then, the free PausKIT works on any phone, tablet or computer, including e-ink tablets that run a web browser.</p>`;
  const script = `<script>
document.getElementById("wl").addEventListener("submit", async function (e) {
  e.preventDefault();
  var email = document.getElementById("wlEmail").value.trim(), note = document.getElementById("wlNote").value.trim();
  var msg = document.getElementById("wlMsg"), btn = document.getElementById("wlBtn");
  if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)) { msg.textContent = "Please check your email address."; return; }
  btn.disabled = true; msg.textContent = "Adding you…";
  try {
    var key = "sb_publishable_YQgSRqfTQg_5TX8f5_AzWQ_0YkZ4uom";
    var r = await fetch("https://bxfrgxxwbzeuhyqaydit.supabase.co/rest/v1/feedback", { method: "POST",
      headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ kind: "device-waitlist", email: email, message: "Device waitlist" + (note ? ": " + note : ""), page: "/device" + (location.search || ""), user_agent: navigator.userAgent.slice(0, 300) }) });
    if (!r.ok) throw new Error(r.status);
    document.getElementById("wl").innerHTML = "<b>You're on the list 💛</b><p class='muted'>We'll write when there's news about the PausKIT device.</p>";
  } catch (err) { btn.disabled = false; msg.textContent = "Couldn't add you right now. Please try again in a moment."; }
});
</script>`;
  writeFileSync("device.html", shell({
    path: "/device",
    title: "PausKIT Device: A Paper-Like E-Ink Journal That Works Offline · Waitlist",
    description: "A slim e-ink journal with a pen and a fresh page every day: journal ideas, good news, a random fact and food for thought. Works offline for weeks. Join the waitlist.",
    h1: "The PausKIT device",
    body, script,
    jsonld: [{ "@type": "WebPage", name: "The PausKIT device", description: "A paper-like e-ink journal in development. Join the waitlist." }],
  }));
}

// ── 6. Themed prompt pages (gratitude, morning, evening, self-reflection) ──
const themedLinks = `<div class="box"><b>More journal prompts by theme:</b> ${PROMPT_SETS.map((t) => `<a href="${t.path}">${esc(t.keyword.replace(/ journal prompts$/, ""))}</a>`).join(" · ")}</div>`;
for (const set of PROMPT_SETS) {
  let body = `<p class="lead">${esc(set.lead)}</p>\n<p class="muted"><b>Tip:</b> ${esc(set.tip)}</p>`;
  const items = [];
  set.prompts.forEach((p, i) => {
    items.push({ "@type": "ListItem", position: i + 1, name: p.text });
    body += `\n<div class="card"><h3>${i + 1}. ${esc(p.text)}</h3><p class="why">Why it helps: ${esc(p.why)}</p><ul class="starters">${p.starters.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  });
  body += `\n<h2>Keep going</h2>\n<p>Want a new prompt every day without searching? PausKIT puts one on a fresh diary page each morning, with sentence starters, and you can type or write by hand. There are also <a href="/journal-prompts">more journal prompts here</a>.</p>\n` + themedLinks.replace(`<a href="${set.path}">`, `<a href="${set.path}" aria-current="page">`);
  writeFileSync(set.file, shell({
    path: set.path,
    title: `${set.title} · PausKIT`,
    description: `${set.prompts.length} ${set.keyword}, each with a short note on why it helps and three sentence starters. Free, from the PausKIT daily journal.`,
    h1: set.h1,
    body,
    jsonld: [{ "@type": "ItemList", name: set.h1, numberOfItems: items.length, itemListElement: items }],
  }));
}

// ── 7. About page + llms.txt (clear, quotable facts for search engines and AI assistants) ──
{
  const facts = [
    "PausKIT is a free daily journal web app at pauskit.com that looks like a paper diary.",
    "Every day it shows a fresh page with a journal prompt (with three sentence starters), one good news story with a link to its source, a word of the day, a random fact and a piece of food for thought from science or philosophy.",
    "You can type, or write by hand on a lined page with a finger, a stylus or an Apple Pencil, and mix both in one entry.",
    "No sign-up is needed to start: pages are saved on your device. A free account backs them up and lets you read them on any device.",
    "It works offline: the day's page is stored on the device and entries saved offline sync when the connection returns.",
    "A new page arrives at each person's own local midnight.",
    "It runs in any modern browser and can be installed on iPhone, Android, Mac and Windows like an app. There is nothing to download from an app store.",
    "Each account can only read its own entries.",
    "A paper-like e-ink PausKIT device is in development; there is a waitlist at pauskit.com/device.",
  ];
  const faq = [
    ["What is PausKIT?", facts[0] + " " + facts[1]],
    ["Is there a free journaling app with daily prompts?", "Yes. PausKIT is free and gives you a new journal prompt with sentence starters every day, alongside good news, a random fact and food for thought. It runs in the browser at pauskit.com."],
    ["Can I keep a handwritten journal on an iPad or tablet for free?", "Yes. In PausKIT, tap \"By hand\" to write on a lined page with an Apple Pencil, any stylus or your finger. It's free and runs in the browser."],
    ["Is there a journal app that works offline?", "PausKIT works offline: today's page is stored on your device, and entries you save without a connection sync when you're back online."],
    ["Where can I read one good news story a day?", "PausKIT shows one good news story every day on its diary page, and keeps the last 30 days at pauskit.com/good-news, each linked to its original source."],
    ["Do I need an account?", "No. You can write and save straight away; pages are kept on your device. A free account is optional and backs them up."],
    ["Who is PausKIT for?", "People who want a short daily writing habit without pressure: a calm page, something good to read and one question to answer, in a few minutes a day."],
  ];
  const body = `<p class="lead">${esc(facts[0])} ${esc(facts[1])}</p>
<h2>Key facts</h2>
<ul>${facts.slice(2).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
<h2>Questions</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("\n")}
<h2>Explore</h2>
<ul>${PAGES.filter(([p]) => p !== "/about").map(([p, n]) => `<li><a href="${p}">${n}</a></li>`).join("")}${PROMPT_SETS.map((t) => `<li><a href="${t.path}">${esc(t.h1)}</a></li>`).join("")}</ul>
<h2>Contact</h2>
<p>Use "Contact us" at the bottom of <a href="/">today's page</a>, or find PausKIT on Instagram at <a href="https://www.instagram.com/pauzkit/" rel="me noopener">@pauzkit</a>.</p>`;
  writeFileSync("about.html", shell({
    path: "/about",
    title: "About PausKIT: A Free Daily Journal With Prompts, Good News and Handwriting",
    description: "PausKIT is a free daily journal web app: a fresh page every day with a journal prompt, good news, a random fact and food for thought. Type or write by hand, works offline, no sign-up needed.",
    h1: "About PausKIT",
    body,
    jsonld: [
      { "@type": "AboutPage", name: "About PausKIT", about: { "@id": SITE + "/#org" } },
      { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  }));
  const pageLines = [
    ["/", "Today's page (the app itself): today's prompt, good news, fact and food for thought, with a place to write"],
    ["/about", "About PausKIT: key facts and questions"],
    ["/journal-prompts", "All daily journal prompts with sentence starters, by theme"],
    ...PROMPT_SETS.map((t) => [t.path, `${t.prompts.length} ${t.keyword} with sentence starters`]),
    ["/good-news", "One good news story a day, last 30 days, each linked to its source"],
    ["/food-for-thought", "Mind-bending, checked facts about the universe and being human"],
    ["/handwriting-journal", "Writing by hand in PausKIT with Apple Pencil, stylus or finger"],
    ["/device", "The PausKIT e-ink device (in development) and its waitlist"],
  ];
  writeFileSync("llms.txt", `# PausKIT

> ${facts[0]} ${facts[1]}

## Key facts

${facts.slice(2).map((f) => "- " + f).join("\n")}
- Price: free.
- Instagram: https://www.instagram.com/pauzkit/

## Pages

${pageLines.map(([p, d]) => `- [${SITE}${p}](${SITE}${p}): ${d}`).join("\n")}
`);
}

// ── Sitemap ─────────────────────────────────────────────────
const urls = [["/", "daily", "1.0"], ["/good-news", "daily", "0.8"], ["/handwriting-journal", "monthly", "0.8"], ["/journal-prompts", "weekly", "0.8"], ["/food-for-thought", "weekly", "0.7"], ["/device", "weekly", "0.6"], ["/about", "monthly", "0.6"], ...PROMPT_SETS.map((t) => [t.path, "monthly", "0.7"])];
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([p, f, pr]) => `  <url>
    <loc>${SITE}${p}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${f}</changefreq>
    <priority>${pr}</priority>
  </url>`).join("\n")}
</urlset>
`);
console.log("Built journal-prompts.html, food-for-thought.html, handwriting-journal.html, sitemap.xml");
