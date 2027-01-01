"""AI News for PausKIT: every few hours, pick the most important AI story from trusted outlets and
retell it simply (Cloudflare Workers AI, same rules as Good News: only facts from the source).
Writes ai_news.json: {"updated", "stories": [newest first], "errors"}. Run by .github/workflows/ai_news.yml."""
import datetime as dt, email.utils, html, json, os, re, sys, time, urllib.error, urllib.request
import xml.etree.ElementTree as ET

ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(ROOT, "ai_news.json")
UA = {"User-Agent": "PausKITBot/2.0 (+https://pauskit.com/)"}
# Trusted outlets with dedicated AI coverage (general tech feeds are filtered to AI stories)
FEEDS = [
    ("MIT Technology Review", "https://www.technologyreview.com/topic/artificial-intelligence/feed", False),
    ("The Verge", "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", False),
    ("Ars Technica", "https://arstechnica.com/ai/feed/", False),
    ("The Guardian", "https://www.theguardian.com/technology/artificialintelligence/rss", False),
    ("TechCrunch", "https://techcrunch.com/category/artificial-intelligence/feed/", False),
    ("Wired", "https://www.wired.com/feed/tag/ai/latest/rss", False),
    ("BBC News", "https://feeds.bbci.co.uk/news/technology/rss.xml", True),
    ("Reuters", "https://www.reutersagency.com/feed/?best-topics=tech&post_type=best", True),
    ("Google DeepMind", "https://deepmind.google/blog/rss.xml", False),
    ("Google", "https://blog.google/technology/ai/rss/", False),
    ("OpenAI", "https://openai.com/news/rss.xml", False),
]
AI_RE = re.compile(r"\b(AI|A\.I\.|artificial intelligence|machine learning|chatbot|ChatGPT|OpenAI|Anthropic|Claude|Gemini|DeepMind|LLM|language model|neural|robot\w*|Nvidia|Copilot|Llama|Mistral|deepfake)\b", re.I)
SKIP_RE = re.compile(r"\b(deal|discount|sale|coupon|best .* to buy|gift guide|podcast|newsletter|quiz|live blog|liveblog|sponsored)\b", re.I)
CF_ACCOUNT = os.environ.get("CF_ACCOUNT_ID", "").strip()
CF_TOKEN = os.environ.get("CF_API_TOKEN", "").strip()
CF_MODELS = ["@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/meta/llama-3.1-8b-instruct"]
now = dt.datetime.now(dt.timezone.utc)


def get(url, timeout=25):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
        return r.read()


def clean(t, limit=None):
    t = html.unescape(re.sub(r"<[^>]+>", " ", t or ""))
    t = re.sub(r"\s+", " ", t).strip()
    t = re.sub(r"(The post .* appeared first on .*|Continue reading.*|Read more.*)$", "", t).strip()
    return (t[:limit].rsplit(" ", 1)[0] + "…") if limit and len(t) > limit else t


def when(s):
    for f in (lambda x: email.utils.parsedate_to_datetime(x), lambda x: dt.datetime.fromisoformat(x.replace("Z", "+00:00"))):
        try:
            d = f(s)
            return d if d.tzinfo else d.replace(tzinfo=dt.timezone.utc)
        except Exception:
            pass
    return None


def items(xml):
    root = ET.fromstring(xml)
    A = "{http://www.w3.org/2005/Atom}"
    for it in root.iter("item"):
        yield it.findtext("title"), it.findtext("link"), it.findtext("pubDate") or it.findtext("{http://purl.org/dc/elements/1.1/}date"), it.findtext("description")
    for it in root.iter(A + "entry"):
        l = it.find(A + "link")
        yield it.findtext(A + "title"), (l.get("href") if l is not None else ""), it.findtext(A + "published") or it.findtext(A + "updated"), it.findtext(A + "summary") or it.findtext(A + "content")


def article_text(url, limit=3000):
    try:
        page = get(url, 20).decode("utf-8", "ignore")
    except Exception:
        return ""
    meta = re.search(r'<meta[^>]+(?:name|property)="(?:og:)?description"[^>]+content="([^"]+)"', page, re.I)
    paras = [clean(p) for p in re.findall(r"<p[^>]*>(.*?)</p>", page, re.I | re.S)]
    paras = [p for p in paras if len(p) > 80 and not re.search(r"cookie|subscribe|newsletter|all rights reserved|©|sign up", p, re.I)]
    return " ".join(([clean(meta.group(1))] if meta else []) + paras)[:limit]


def words(t):
    return {w for w in re.findall(r"[a-z]{4,}", (t or "").lower())} - {"with", "that", "this", "from", "have", "will", "says", "said", "about", "their", "they", "more", "what", "into", "after", "over"}


def similar(a, b):
    A, B = words(a), words(b)
    return bool(A and B) and len(A & B) / min(len(A), len(B)) >= 0.5


def numbers(s):
    return re.findall(r"\d[\d,.]*%?", s or "")


def call_model(prompt, max_tokens=500, temperature=0.3):
    if not (CF_ACCOUNT and CF_TOKEN):
        return None
    for model in CF_MODELS:
        body = json.dumps({"max_tokens": max_tokens, "temperature": temperature, "messages": [
            {"role": "system", "content": "You are a careful technology journalist writing for a general audience. You never invent facts."},
            {"role": "user", "content": prompt}]}).encode()
        req = urllib.request.Request(f"https://api.cloudflare.com/client/v4/accounts/{CF_ACCOUNT}/ai/run/{model}", data=body, method="POST",
                                     headers={"Authorization": f"Bearer {CF_TOKEN}", "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                res = json.loads(r.read())["result"]["response"]
                return res if isinstance(res, str) else json.dumps(res)
        except Exception as e:
            print("  model", model, "failed:", str(e)[:160])
    return None


def main():
    try:
        old = json.load(open(OUT))
    except Exception:
        old = {}
    stories = old.get("stories", [])
    last = stories[0] if stories else None
    force = os.environ.get("FORCE") == "1"
    if last and not force and now - dt.datetime.fromisoformat(last["at"]) < dt.timedelta(hours=5):
        print("Latest AI story is recent; nothing to do."); return
    errors, cands, counts = [], [], {}
    for name, url, filt in FEEDS:
        try:
            n = 0
            for title, link, date, desc in items(get(url)):
                title, summary = clean(title), clean(desc, 600)
                d = when(date or "")
                if not title or not link or not d or now - d > dt.timedelta(hours=48) or SKIP_RE.search(title):
                    continue
                if filt and not AI_RE.search(title + " " + summary):
                    continue
                cands.append({"title": title, "link": link.strip(), "source": name, "summary": summary, "date": d.isoformat()}); n += 1
            counts[name] = n
        except Exception as e:
            counts[name] = 0; errors.append(f"{name}: {str(e)[:120]}")
    used = [s["headline"] + " " + s.get("orig_title", "") for s in stories[:40]]
    cands = [c for c in cands if not any(similar(c["title"], u) for u in used) and not any(c["link"] == s["link"] for s in stories)]
    # how many outlets cover the same story = a rough sign of importance
    for c in cands:
        c["coverage"] = sum(1 for o in cands if o is not c and o["source"] != c["source"] and similar(o["title"], c["title"])) + 1
    cands.sort(key=lambda c: (c["coverage"], c["date"]), reverse=True)
    short = []
    for c in cands:
        if not any(similar(c["title"], s["title"]) for s in short):
            short.append(c)
        if len(short) >= 12:
            break
    print(f"{len(cands)} candidates; feeds: {counts}")
    if not short:
        errors.append("no fresh AI stories"); save(old, stories, errors, counts); return
    pick = short[0]
    if CF_TOKEN and len(short) > 1:
        listing = "\n".join(f"{i + 1}. [{c['source']}, covered by {c['coverage']}] {c['title']} — {c['summary'][:200]}" for i, c in enumerate(short))
        out = call_model("Pick the ONE AI news story below that matters most to ordinary people: a real development in what AI can do, "
                         "how it affects work, health, safety, rights, society or daily life, or a major decision by companies or governments. "
                         "Avoid pure stock-market or funding gossip, rumours, product deals and opinion pieces.\n\n"
                         f"{listing}\n\nReply with the number only.", 10, 0)
        m = re.search(r"\d+", out or "")
        if m and 1 <= int(m.group()) <= len(short):
            pick = short[int(m.group()) - 1]
    body = article_text(pick["link"])
    src = f"{pick['title']}\n{pick['summary']}\n{body}"
    story = None
    if CF_TOKEN:
        prompt = f"""Explain this AI news story for PausKIT, a calm daily page, to a curious adult with no tech background.
Rules:
- Use ONLY facts stated in the source text. Never add names, numbers, dates or claims that are not in it.
- Plain words: explain any technical term in a few words. No hype ("revolutionary", "game-changing"), no doom.
- If something is a claim by a company, say so ("the company says").
Return JSON only:
{{"headline": "a clear headline, max 12 words",
  "story": "3 to 4 short sentences: what happened and who did it",
  "why": "1 to 2 sentences: what this could mean for ordinary people, honestly, including open questions"}}

Source text:
{src[:3500]}"""
        for _ in range(2):
            try:
                m = re.search(r"\{.*\}", call_model(prompt) or "", re.S)
                d = json.loads(m.group(0)) if m else {}
                if all(isinstance(d.get(k), str) and d[k].strip() for k in ("headline", "story", "why")):
                    allowed = {a.strip(".,") for a in numbers(src)}
                    if all(n.strip(".,") in allowed for k in ("headline", "story", "why") for n in numbers(d[k])):
                        story = {k: d[k].strip() for k in ("headline", "story", "why")}; break
                    errors.append("writer used a number not in the source; retrying")
            except Exception as e:
                errors.append(f"writer: {str(e)[:120]}")
    entry = {"at": now.isoformat(timespec="minutes"), "date": now.date().isoformat(), "headline": (story or {}).get("headline") or pick["title"],
             "story": (story or {}).get("story") or pick["summary"], "why": (story or {}).get("why") or "",
             "source": pick["source"], "link": pick["link"], "orig_title": pick["title"], "written_by": "ai" if story else "source",
             "also": [{"title": c["title"], "source": c["source"], "link": c["link"]} for c in [x for x in short if x is not pick][:3]]}
    stories = [entry] + stories
    save(old, stories[:40], errors, counts)
    print("AI story:", entry["headline"], "|", entry["source"], "|", entry["written_by"])


def save(old, stories, errors, counts):
    json.dump({"updated": now.isoformat(timespec="minutes"), "stories": stories, "feeds": counts, "errors": errors,
               "about": "One important AI story every few hours from trusted outlets, retold simply using only facts from the source."},
              open(OUT, "w"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
