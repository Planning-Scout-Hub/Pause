// PausKIT "Ask about this": a small Cloudflare Worker that answers a reader's question about one
// section of the page. It grounds each answer on (1) the section's own text and sources, sent by the
// page, and (2) the matching Wikipedia article, fetched here. Deployed by .github/workflows/ai.yml.
const ORIGINS = [/^https:\/\/(www\.)?pauskit\.com$/, /^https:\/\/([a-z0-9-]+\.)?pause-diary\.pages\.dev$/, /^http:\/\/localhost(:\d+)?$/, /^http:\/\/127\.0\.0\.1(:\d+)?$/];
const MODELS = ["@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/meta/llama-3.1-8b-instruct-fast"];
const hits = new Map(); // simple per-instance rate limit: 30 questions per IP per hour

const clip = (s, n) => String(s || "").replace(/\s+/g, " ").trim().slice(0, n);

async function wikiExtract(sources, title) {
  try {
    let page = null;
    for (const s of sources || []) {
      const m = /^https:\/\/en\.(?:m\.)?wikipedia\.org\/wiki\/([^#?]+)/.exec(s.url || "");
      if (m) { page = decodeURIComponent(m[1]).replace(/_/g, " "); break; }
    }
    if (!page && title) {
      const q = new URLSearchParams({ action: "query", list: "search", srsearch: clip(title, 120), srlimit: "1", format: "json", formatversion: "2" });
      const r = await fetch(`https://en.wikipedia.org/w/api.php?${q}`, { headers: { "User-Agent": "PausKIT/1.0 (https://pauskit.com)" } }).then((x) => x.json());
      page = r?.query?.search?.[0]?.title || null;
    }
    if (!page) return null;
    const q = new URLSearchParams({ action: "query", prop: "extracts", explaintext: "1", exchars: "6000", redirects: "1", format: "json", formatversion: "2", titles: page });
    const r = await fetch(`https://en.wikipedia.org/w/api.php?${q}`, { headers: { "User-Agent": "PausKIT/1.0 (https://pauskit.com)" } }).then((x) => x.json());
    const p = r?.query?.pages?.[0];
    return p?.extract ? { title: p.title, text: p.extract, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(p.title.replace(/ /g, "_"))}` } : null;
  } catch { return null; }
}

function json(body, status, origin) {
  return new Response(status === 204 ? null : JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", Vary: "Origin" } });
}

// "A note on what I wrote": a short reflection from a thoughtful therapist/philosopher's point of view.
const REFLECT = `You are a warm, wise companion who thinks like a good therapist and a philosopher. A person has shared today's private journal page with you.
Write a short reflective note (110 to 180 words) addressed to them as "you":
- Start by reflecting back, in fresh words, what seems to matter most in what they wrote (feelings, tensions, hopes). Be specific to their words; never generic.
- Offer ONE perspective that opens their thinking: an idea from a real philosopher, psychologist or tradition (for example the Stoics, Buddhism, Viktor Frankl, Carl Rogers, Simone de Beauvoir, Kierkegaard, attachment research). Name the thinker and describe the idea accurately and simply. Never invent quotes; paraphrase unless you are certain of the exact words.
- Do not diagnose, label, lecture or give medical advice. No toxic positivity. Be gentle and honest.
- If they describe serious distress or danger, say kindly that talking to someone they trust or a professional could help.
- Plain language, in the same language they wrote in. No markdown symbols.
After the note, on new lines, write exactly:
ASK: <a deep question for them to journal about next>
ASK: <another deep question>
READ: <the exact English Wikipedia article title for the thinker or idea you mentioned>`;
async function reflect(b, env, origin) {
  const page = clip(b.context, 4000);
  if (page.length < 3) return json({ error: "Write something first." }, 400, origin);
  const history = (Array.isArray(b.history) ? b.history : []).slice(-4).map((m) => ({ role: m?.role === "assistant" ? "assistant" : "user", content: clip(m?.content, 900) }));
  const q = clip(b.question, 400);
  const messages = [{ role: "system", content: REFLECT }, { role: "user", content: `MY JOURNAL PAGE:\n${page}` }, ...history, ...(q && history.length ? [{ role: "user", content: q }] : [])];
  for (const model of MODELS) {
    try {
      const r = await env.AI.run(model, { messages, max_tokens: 520, temperature: 0.5 });
      const raw = String(r?.response || "").trim(); if (!raw) continue;
      const more = [...raw.matchAll(/^\s*ASK:\s*(.+)$/gim)].map((m) => clip(m[1], 160)).slice(0, 3);
      const read = (/^\s*READ:\s*(.+)$/im.exec(raw) || [])[1];
      const answer = raw.replace(/^\s*(ASK|READ):.*$/gim, "").replace(/[*#`]/g, "").trim();
      return json({ answer, more, reference: read ? { name: `Wikipedia: ${clip(read, 80)}`, url: `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(clip(read, 80))}` } : null }, 200, origin);
    } catch { /* next model */ }
  }
  return json({ error: "The AI is resting right now. Please try again later." }, 503, origin);
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const ok = ORIGINS.some((r) => r.test(origin));
    if (req.method === "OPTIONS") return ok ? json({}, 204, origin) : new Response(null, { status: 403 });
    if (req.method === "GET") return new Response("PausKIT AI is running.", { status: 200 });
    if (!ok || req.method !== "POST") return new Response("Forbidden", { status: 403 });

    const ip = req.headers.get("CF-Connecting-IP") || "?", now = Date.now();
    const h = (hits.get(ip) || []).filter((t) => now - t < 3600e3);
    if (h.length >= 30) return json({ error: "You've asked a lot this hour. Try again a bit later." }, 429, origin);
    h.push(now); hits.set(ip, h);

    let b; try { b = JSON.parse(await req.text()); } catch { return json({ error: "Bad request" }, 400, origin); }
    if (b.mode === "reflect") return reflect(b, env, origin);
    const question = clip(b.question, 400);
    if (question.length < 3) return json({ error: "Please type a question." }, 400, origin);
    const section = clip(b.section, 60), title = clip(b.title, 300), context = clip(b.context, 3000);
    const sources = (Array.isArray(b.sources) ? b.sources : []).slice(0, 6).map((s) => ({ name: clip(s?.name, 120), url: clip(s?.url, 400) })).filter((s) => /^https:\/\//.test(s.url));
    const history = (Array.isArray(b.history) ? b.history : []).slice(-4).map((m) => ({ role: m?.role === "assistant" ? "assistant" : "user", content: clip(m?.content, 800) }));

    const wiki = await wikiExtract(sources, title);
    const system = `You answer questions from readers of PausKIT, a calm daily page for curious people with no special knowledge.
The reader is looking at the "${section}" section. Answer ONLY questions related to that section's subject; if the question is unrelated, say briefly that you can only help with this topic.
Rules:
- Be accurate above all. Use the SECTION TEXT and REFERENCE below first, and well-established knowledge second. If you are not sure, or the facts are debated, say so plainly. Never invent numbers, dates, names, quotes, studies or links.
- Plain, friendly English (or the reader's language if they write in another one). 2 to 5 short sentences, no lists unless asked, no markdown symbols.
- No medical, legal or financial advice: for those, give general information and suggest a professional.
- Nothing sexual, gory or cruel.
After the answer, on new lines, write exactly:
MORE: <a short follow-up question the reader might enjoy next>
MORE: <another short follow-up question>`;
    const ref = `SECTION TEXT:\n${title}\n${context}\n\nSOURCES ON THE PAGE:\n${sources.map((s) => `- ${s.name}: ${s.url}`).join("\n") || "(none)"}\n\nREFERENCE (Wikipedia: ${wiki?.title || "none found"}):\n${wiki ? wiki.text : "(none)"}`;
    const messages = [{ role: "system", content: system }, { role: "user", content: ref }, { role: "assistant", content: "Understood. I'll answer from this material, accurately and briefly." }, ...history, { role: "user", content: question }];

    for (const model of MODELS) {
      try {
        const r = await env.AI.run(model, { messages, max_tokens: 420, temperature: 0.2 });
        const raw = String(r?.response || "").trim();
        if (!raw) continue;
        const more = [...raw.matchAll(/^\s*MORE:\s*(.+)$/gim)].map((m) => clip(m[1], 140)).slice(0, 2);
        const answer = raw.replace(/^\s*MORE:.*$/gim, "").replace(/[*#`]/g, "").trim();
        return json({ answer, more, reference: wiki ? { name: `Wikipedia: ${wiki.title}`, url: wiki.url } : null }, 200, origin);
      } catch { /* try the next model */ }
    }
    return json({ error: "The AI is resting right now. Please try again later." }, 503, origin);
  },
};
