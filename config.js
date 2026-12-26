// ─────────────────────────────────────────────────────────────
//  SETTINGS
//  Leave the two Supabase values empty to run in "preview mode"
//  (entries are kept only in the visitor's browser).
//  Paste your values from Supabase → Project Settings → API to
//  turn on real accounts. The anon key is SAFE to publish: your
//  data is protected by the Row Level Security rules in
//  supabase-setup.sql, not by hiding this key.
// ─────────────────────────────────────────────────────────────

export const CONFIG = {
  APP_NAME: "PausKIT",
  SUPABASE_URL: "https://bxfrgxxwbzeuhyqaydit.supabase.co",
  // "Ask about this" AI (worker/ai.js on Cloudflare). Leave empty to hide the ask boxes.
  AI_URL: "https://pauskit-ai.inger-balaj.workers.dev/",
  SUPABASE_ANON_KEY: "sb_publishable_YQgSRqfTQg_5TX8f5_AzWQ_0YkZ4uom", // public key, safe to publish
};
