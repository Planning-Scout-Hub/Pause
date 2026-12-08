// Sends the daily PausKIT notification. Runs every hour from .github/workflows/push.yml.
// Each subscriber gets one message a day, at (or just after) the hour they chose, in their own time zone.
// The message shows a different section each day of the week:
//   Mon prompt · Tue good news · Wed random fact · Thu food for thought · Fri word of the day · Sat good news · Sun prompt
// Needs the GitHub secret VAPID_PRIVATE_KEY. Without it, the script does nothing.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { CONFIG } from "../config.js";
import { PROMPTS_DAILY, DAILY_START, FACTS_DAILY, FACTS_SOURCED, FACTS_SOURCED_START } from "../daily.js";
import { MYSTERIES, MYSTERIES_START } from "../mysteries.js";

export const VAPID_PUBLIC = "BOGmgyz0_036k42knAsBDgKyRaWFrA3Wkr3SEzjMQ3ufrQUCJ1jlQrYaFT1y9oybVdygFtfNU-7cLDpNOJaoty0";
const SITE = "https://pauskit.com/";
const ORDER = { 1: "prompt", 2: "news", 3: "fact", 4: "thought", 5: "word", 6: "news", 7: "prompt" };

const dayNum = (iso) => Math.floor(Date.parse(iso + "T00:00:00Z") / 86400000);
const at = (list, start, iso) => { const i = dayNum(iso) - dayNum(start); return i >= 0 && i < list.length ? list[i] : null; };
const clip = (s, n = 170) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };

let NEWS = {};
try { NEWS = JSON.parse(readFileSync(new URL("../news.json", import.meta.url), "utf8")).days || {}; } catch {}
function newsFor(iso) {
  if (NEWS[iso]) return NEWS[iso];
  const past = Object.keys(NEWS).filter((d) => d <= iso).sort();
  return past.length ? NEWS[past[past.length - 1]] : null;
}

export function messageFor(iso, dow) {
  const want = ORDER[dow] || "prompt";
  const tries = [want, "fact", "prompt", "thought", "news", "word"];
  for (const s of tries) {
    const url = `${SITE}?src=push&s=${s}`;
    if (s === "prompt") { const p = at(PROMPTS_DAILY, DAILY_START, iso); if (p) return { title: "✎ Today's journal prompt", body: clip(p.text), url, section: s }; }
    if (s === "fact") { const f = at(FACTS_SOURCED, FACTS_SOURCED_START, iso) || at(FACTS_DAILY, DAILY_START, iso); if (f) return { title: `🌍 Random fact${f.topic ? " · " + f.topic : ""}`, body: clip(f.text), url, section: s }; }
    if (s === "thought") { const t = at(MYSTERIES, MYSTERIES_START, iso); if (t) return { title: "💭 Food for thought", body: clip(t.text), url, section: s }; }
    if (s === "news") { const n = newsFor(iso); if (n?.headline) return { title: "☀ Today's good news", body: clip(n.headline + (n.why ? ". " + n.why : "")), url, section: s }; }
    if (s === "word") { const w = newsFor(iso)?.word; if (w?.word) return { title: `Word of the day: ${w.word}`, body: clip(w.meaning), url, section: s }; }
  }
  return { title: "PausKIT", body: "Your page for today is ready. Take a little pause ☕", url: SITE + "?src=push", section: "page" };
}

async function rpc(fn, body) {
  const r = await fetch(`${CONFIG.SUPABASE_URL}/rest/v1/rpc/${fn}`, { method: "POST",
    headers: { apikey: CONFIG.SUPABASE_ANON_KEY, Authorization: `Bearer ${CONFIG.SUPABASE_ANON_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body) });
  if (!r.ok) throw new Error(`${fn}: ${r.status} ${await r.text()}`);
  return r.status === 204 ? null : r.json();
}

async function main() {
  const priv = process.env.VAPID_PRIVATE_KEY;
  if (!priv) { console.log("VAPID_PRIVATE_KEY is not set, nothing sent."); return; }
  const { default: webpush } = await import("web-push");
  webpush.setVapidDetails("mailto:hello@pauskit.com", VAPID_PUBLIC, priv);
  const token = createHash("sha256").update("pauskit-push-job:" + priv).digest("hex");
  const due = (await rpc("push_due", { p_token: token })) || [];
  let sent = 0, gone = 0, failed = 0;
  for (const s of due) {
    const msg = messageFor(s.local_date, s.local_dow);
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        JSON.stringify({ ...msg, tag: "pauskit-daily" }), { TTL: 6 * 3600 });
      await rpc("push_mark", { p_token: token, p_endpoint: s.endpoint, p_date: s.local_date, p_gone: false }); sent++;
    } catch (e) {
      const dead = e.statusCode === 404 || e.statusCode === 410;
      if (dead) { await rpc("push_mark", { p_token: token, p_endpoint: s.endpoint, p_date: s.local_date, p_gone: true }); gone++; }
      else { failed++; console.log("send failed:", e.statusCode || "", String(e.body || e.message).slice(0, 120)); }
    }
  }
  console.log(`due ${due.length}, sent ${sent}, removed ${gone}, failed ${failed}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => { console.error(e.message); process.exit(1); });
