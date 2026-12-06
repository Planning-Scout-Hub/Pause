# Pause — a daily diary for your mind

**Live site:** https://pauskit.com/ (GitHub Pages, custom domain; DNS at Cloudflare in DNS-only mode). Backup: https://pause-diary.pages.dev/ (Cloudflare Pages). The old planning-scout-hub.github.io/Pause/ address forwards to pauskit.com.

A one-page, installable web app that looks like an open diary. Every day has a **theme chosen by what's happening in the sky** (the Moon's sign, a New or Full Moon, a planet changing sign or turning retrograde, an eclipse). The theme ties together:

- **Food for Thought**: a true, mind-bending fact about the universe or being human, with a question to sit with.
- **Today in the Sky**: the day's main astrological event, calculated live from real astronomical positions, plus a personal reading for signed-in users who add their birth date, time and place.
- **Random Fact of the Day**: history, science or anthropology worth telling people about.
- **Journal Entry Idea**: a creative, therapeutic prompt with tap-to-insert sentence starters.

Signed-in users also get **My chart** (Sun, Moon, Rising, every planet and house), **Friends** (compatibility and "today between you" for people they add) and **My journal** (every entry by date, searchable). Everything has share buttons, including a diary-style image for Instagram and TikTok stories.

## SEO & sharing

- `index.html` has the search title/description, canonical link, link-preview tags and structured data (WebApplication + FAQ) that Google can show as rich results. Update the `featureList` and FAQ when a big feature ships.
- The footer's short "What is PausKIT?" paragraph gives search engines real text to read (the rest of the page is built by JavaScript).
- `robots.txt` and `sitemap.xml` sit at the site root. After a big update, submit `https://pauskit.com/sitemap.xml` in Google Search Console.
- Extra search pages (`journal-prompts.html`, `food-for-thought.html`, `handwriting-journal.html`, `good-news.html`, `device.html`) and `sitemap.xml` are generated from `content.js` and `news.json` by `node scripts/build_pages.mjs`. The daily job re-runs it, so the good news archive updates itself; re-run it by hand after adding prompts or thoughts.
- Device waitlist sign-ups land in Supabase → Table Editor → `feedback`, with kind `device-waitlist`.
- The site is verified in Google Search Console (meta tag in `index.html`; don't remove it). The 32-character `.txt` file at the root is the IndexNow key for Bing; keep it too.
- Instagram posts are prepared in `ig/` with `scripts/ig_slides.py`; `ig/posts-log.json` lists each one and whether it was posted.

## Files

| File | What it does |
|---|---|
| `index.html`, `styles.css` | Layout and diary look |
| `app.js` | The app: saving, accounts, chart, friends, sharing, install |
| `astro.js` | Astronomy + astrology engine (positions, events, charts, compatibility) |
| `content.js` | Food for thought and journal ideas by theme, plus daily facts. **Add content here.** |
| `config.js` | App name + Supabase connection |
| `supabase-setup.sql` | Database tables and privacy rules (already run) |
| `notebook.js` | The "✍ By hand" notebook page: write with a finger, stylus/Apple Pencil or mouse (pressure, 3 inks, eraser, undo) |
| `localdb.js` | On-device storage (IndexedDB) for handwritten drafts and for pages saved while offline (the "outbox") |
| `manifest.webmanifest`, `sw.js`, `icons/` | Makes it installable on phones and computers, and lets it work fully offline |
| `og-image.png` | Preview image shown when the link is shared |

## How data is kept safe

- Saved entries, drafts, birth details and friends are stored in your Supabase database. Row Level Security means each account can only ever read its own rows.
- While someone is writing, the draft is saved on the device on every keystroke and, when signed in, to their account about a second later. Shutting the laptop or closing the tab loses nothing; unsaved drafts from earlier days are offered back with a one-tap "Save it to my journal".

## Writing by hand, offline use and the daily refresh

- **Type or write by hand.** Above the writing area, "⌨ Type / ✍ By hand" switches between the keyboard and a lined notebook page. One entry can hold both. Handwriting is saved as pen strokes (usually 5–60 KB a page), so it stays sharp and looks the same on any screen. With a stylus, fingers scroll and a resting palm doesn't draw; without one, "☝ Finger writes / ✋ Finger scrolls" chooses.
- **New page at the reader's own midnight.** The page changes at 00:00 in the reader's time zone, even if the app is left open. If they're writing at that moment, a note offers the new page instead of pulling the old one away.
- **Works offline.** Every day's content (mysteries, prompts, facts) ships with the app, and the service worker keeps the last `news.json`. The daily job prepares tomorrow's story in the afternoon (Spain time), so it's usually on the device before midnight.
- **Good news never repeats.** If the reader's date has no story on their device (offline, or their midnight comes before Spain's), they get a recent story *that device has never shown*: first a spare story the job writes for this (`extras`), then a story from a day they missed. The choice is remembered for the whole day.
- **Saving offline.** A signed-in person can save without a connection: the entry goes to the outbox on the device and is sent automatically when the connection returns (each entry has its own id, so a flaky connection can't save it twice). "My journal" shows those pages marked "waiting to sync".
- **Database step for handwriting:** run step 8 at the end of `supabase-setup.sql` once (Supabase → SQL Editor). Until then, handwritten pages wait safely on the writer's device and are sent automatically afterwards; typed entries are unaffected.

## Adding daily content

Open `content.js`. `THOUGHTS` and `PROMPTS` are grouped by theme; `FACTS` is one list that rotates daily. The Moon stays in each sign for 2–3 days, so each theme needs at least 3 thoughts and 2–3 prompts to avoid repeats; more is better. On GitHub you can edit straight in the browser (open the file → ✏️ → edit → **Commit changes**).

Which sky event maps to which theme is set in `astro.js` (`SIGN_THEME` and `themeFor`).

A few rules that keep the quality up:

- **Food for thought**: one surprising true thing about the universe, life or being human, then a short paragraph on what we know and don't know, then one personal question.
- **Fact**: something people will want to repeat at dinner. Check it against a reliable source (museum, university, NASA, a published study) before adding it.
- **Prompt**: simple enough for someone who never writes, with a creative twist and three sentence starters.

## Good to know about the free plans

- **Supabase Free**: 50,000 monthly active users and 500 MB of database, which is a lot of journal text. A free project is **paused after about a week with very little activity**; a few visits a day keeps it awake. If it ever pauses, you'll get an email and can restore it from the Supabase dashboard.
- **GitHub Pages**: free for public repositories.
- **Custom domain (optional)**: buy one from any registrar (Cloudflare, Porkbun, Namecheap), then in GitHub **Settings → Pages → Custom domain**, and follow GitHub's DNS instructions.

## Ideas for later

- **Morning email/notification** with just the food for thought (free tiers: Supabase Edge Functions + Resend, or a simple Buttondown newsletter).
- **"On this day"**: show what the user wrote exactly one month or one year ago.
- **Theme archive**: let people browse past days by theme.
- **Letter to future you**: an entry that stays locked until a date they choose.
- **Install to phone home screen** (a PWA manifest) so it feels like an app.
- **Export my journal** as a text/PDF file.
- **Translations** (Spanish, Romanian…) by duplicating `content.js`.
