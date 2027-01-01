#!/usr/bin/env python3
"""PausKIT curiosity sections: one fresh, accurate fact per topic per day -> topics.json

Where the facts come from (accuracy first):
  * Wikipedia's "Did you know ...?" (DYK) hooks: every hook was checked by Wikipedia editors
    against a cited source before it appeared on Wikipedia's main page. We take the hooks from
    the monthly DYK archives and only reshape the sentence ("... that X?" -> "X."). Nothing is
    reworded by AI.
  * "more" is the opening of the hook's own Wikipedia article (its summary), and the link points
    to that article, so every item can be checked and explored further.
  * An AI model (Cloudflare Workers AI) is used ONLY to sort hooks into topics and rate how
    surprising they are. It never writes the text the reader sees.

Files:
  data/dyk_pool.json  every hook we have read, with its topic and score once sorted
  topics.json         the day's item for each topic (recent days kept so the day strip works)
"""
import datetime as dt, hashlib, html, json, os, re, sys, time, urllib.parse, urllib.request, urllib.error
from zoneinfo import ZoneInfo

ROOT = os.path.join(os.path.dirname(__file__), "..")
POOL = os.path.join(ROOT, "data", "dyk_pool.json")
OUT = os.path.join(ROOT, "topics.json")
UA = {"User-Agent": "PausKIT-topics/1.0 (+https://pauskit.com/; daily curiosity facts)"}
SPAIN = ZoneInfo("Europe/Madrid")
FIRST_MONTH = (2025, 1)          # how far back the archive is read
SORT_PER_RUN = int(os.environ.get("SORT_PER_RUN", "800"))
BATCH = 20
MIN_SCORE = 3
# Second pass (Inga, 1 Jan 2027): content must be thought-provoking and a conversation starter, not trivia about
# someone's private life. Each usable hook gets a 'depth' score 1-10; only MIN_DEPTH and above are shown.
MIN_DEPTH = 7
DEPTH_PER_RUN = int(os.environ.get("DEPTH_PER_RUN", "700"))

# Only these sections use Wikipedia's "Did you know" facts. The others (How People Used to Live, Countries,
# Science, Body & medicine, Mysteries, Myths, Inventions, Music, Books, Games) are hand-written in curated.js.
TOPICS = {
    "history": "curious, surprising or controversial events and people from history (roughly the last 2,000 years)",
    "animals": "animals, plants, fungi and nature anywhere in the world",
    "movies": "films, television, actors and film-making",
    "art": "art, painting, sculpture, architecture, buildings, design, photography",
    "food": "food, drink, cooking, restaurants, recipes",
    "words": "words, names, languages, writing systems",
    "sport": "sport and athletes",
}


def get(url, timeout=30):
    for attempt in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 503) and attempt < 2:
                time.sleep(5 * (attempt + 1)); continue
            raise


def wiki_api(params):
    q = urllib.parse.urlencode({**params, "format": "json", "formatversion": 2})
    return json.loads(get(f"https://en.wikipedia.org/w/api.php?{q}"))


# ── Reading the DYK archive ──────────────────────────────────
def month_name(y, m):
    return dt.date(y, m, 1).strftime("%B")


def strip_wikitext(t):
    t = re.sub(r"<!--.*?-->", "", t, flags=re.S)
    t = re.sub(r"<ref[^>]*/>|<ref[^>]*>.*?</ref>", "", t, flags=re.S)
    t = re.sub(r"\{\{\s*(?:nowrap|nobr|no ?wrap)\s*\|([^{}]*)\}\}", r"\1", t, flags=re.I)
    t = re.sub(r"\{\{\s*(?:lang|transl)\s*\|[^|{}]*\|([^{}|]*)(?:\|[^{}]*)?\}\}", r"\1", t, flags=re.I)
    t = re.sub(r"\{\{\s*(?:-|nbsp)\s*\}\}", " ", t, flags=re.I)
    if "{{" in t:
        return None  # other templates (conversions etc.) can't be turned into plain text safely: skip the hook
    t = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", t)
    t = re.sub(r"\[https?://\S+ ([^\]]*)\]", r"\1", t)
    t = t.replace("'''", "").replace("''", "")
    t = re.sub(r"<[^>]+>", "", t)
    t = html.unescape(t).replace("&nbsp;", " ")
    return re.sub(r"\s+", " ", t).strip()


PIC = re.compile(r"\s*\([^()]*\b(?:pictured|shown|illustrated|depicted|right|left|above|below)\b[^()]*\)", re.I)
# Kept off a calm daily page, however accurate: sexual content and graphic violence or self-harm.
UNSUITABLE = re.compile(r"\b(sex|sexual|sexually|porn\w*|nude|naked|nipples?|genital\w*|erotic\w*|rape[ds]?|raping|incest|p(a)?edophil\w*|suicide|self-harm|tortur\w*|beheaded|decapitat\w*|dismember\w*|cannibal\w*|massacre[ds]?|lynch\w*|mutilat\w*|gore|corpses?)\b", re.I)


def tidy(text):
    return re.sub(r"\s+([.,;:])", r"\1", PIC.sub("", text)).strip()


def suitable(text):
    return not UNSUITABLE.search(text)


def parse_hook(line):
    m = re.match(r"^\*+\s*(?:\.\.\.|…)\s*that\s+(.*)$", line.strip())
    if not m:
        return None
    raw = m.group(1).strip()
    bold = re.findall(r"'''(.*?)'''", raw)
    arts = []
    for b in bold:
        for l in re.findall(r"\[\[([^|\]#]+)(?:#[^|\]]*)?(?:\|[^\]]*)?\]\]", b):
            l = l.strip()
            if l and not re.match(r"(?i)^(file|image|category):", l) and l not in arts:
                arts.append(l)
    if not arts:
        return None
    text = strip_wikitext(raw)
    if not text or not text.endswith("?"):
        return None
    text = tidy(text)
    text = text[:-1].rstrip() + "."
    if text[:1].islower() and not (len(text) > 1 and text[1].isupper()):
        text = text[0].upper() + text[1:]
    if len(text) < 25 or len(text) > 260:
        return None
    return {"id": hashlib.sha1(text.encode()).hexdigest()[:12], "text": text, "articles": arts[:3]}


def read_month(y, m):
    page = f"Wikipedia:Did you know archive/{y}/{month_name(y, m)}"
    try:
        r = wiki_api({"action": "parse", "page": page, "prop": "wikitext"})
    except Exception as e:
        print("  could not read", page, e); return None
    if "error" in r:
        print("  no page", page, r["error"].get("code")); return None
    out = []
    for line in r["parse"]["wikitext"].split("\n"):
        h = parse_hook(line)
        if h:
            h["month"] = f"{y}-{m:02d}"; out.append(h)
    return out


def refresh_pool(pool, today):
    seen = {h["id"] for h in pool["hooks"]}
    done = set(pool.get("months_done", []))
    y, m = FIRST_MONTH
    while (y, m) <= (today.year, today.month):
        key = f"{y}-{m:02d}"
        current = (y, m) == (today.year, today.month) or (y, m) == ((today.replace(day=1) - dt.timedelta(days=1)).year, (today.replace(day=1) - dt.timedelta(days=1)).month)
        if key not in done or current:
            hooks = read_month(y, m)
            if hooks is not None:
                new = [h for h in hooks if h["id"] not in seen]
                pool["hooks"].extend(new); seen.update(h["id"] for h in new)
                print(f"  {key}: {len(hooks)} hooks, {len(new)} new")
                if not current:
                    done.add(key)
            time.sleep(0.5)
        m += 1
        if m == 13:
            y, m = y + 1, 1
    pool["months_done"] = sorted(done)


# ── Sorting into topics (AI only labels; it never writes text) ─
CF_ACCOUNT = os.environ.get("CF_ACCOUNT_ID", "").strip()
CF_TOKEN = os.environ.get("CF_API_TOKEN", "").strip()
CF_MODELS = ["@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/meta/llama-3.1-8b-instruct"]


def call_model(prompt, max_tokens=700):
    if not (CF_ACCOUNT and CF_TOKEN):
        return None
    for model in CF_MODELS:
        body = json.dumps({"max_tokens": max_tokens, "temperature": 0.1, "messages": [
            {"role": "system", "content": "You label short facts. Reply only in the requested format."},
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


def sort_hooks(pool):
    for h in pool["hooks"]:
        if "topic" in h and h["topic"] not in TOPICS and h["topic"] != "none":
            h.pop("topic", None); h.pop("score", None)
    todo = [h for h in pool["hooks"] if "topic" not in h]
    todo.sort(key=lambda h: h["month"], reverse=True)  # newest first
    todo = todo[:SORT_PER_RUN]
    keys = "\n".join(f"- {k}: {v}" for k, v in TOPICS.items())
    done = 0
    for i in range(0, len(todo), BATCH):
        part = todo[i:i + BATCH]
        facts = "\n".join(f"{n + 1}. {h['text']}" for n, h in enumerate(part))
        prompt = (f"Put each fact below into ONE category, or 'none' if it fits none well (for example everyday politics or business).\n"
                  f"Categories:\n{keys}\n\nAlso rate how surprising, fun or curiosity-sparking the fact is for a general reader: "
                  f"1 = dull or only interesting to specialists, 3 = nice, 5 = 'wait, really?'.\n\n"
                  f"Facts:\n{facts}\n\nReply with exactly one line per fact, in this form and nothing else:\nnumber|category|score")
        out = call_model(prompt)
        if out is None:
            print("  no model available; sorting skipped"); break
        got = {}
        for line in out.splitlines():
            m = re.match(r"^\s*(\d+)\s*[|.:)-]\s*([a-z]+)\s*\|\s*([1-5])", line.strip().lower())
            if m and 1 <= int(m.group(1)) <= len(part):
                got[int(m.group(1))] = (m.group(2), int(m.group(3)))
        for n, h in enumerate(part, 1):
            if n in got:
                t, s = got[n]
                h["topic"] = t if t in TOPICS else "none"; h["score"] = s; done += 1
        time.sleep(0.3)
    print(f"  sorted {done} hooks this run; {sum('topic' not in h for h in pool['hooks'])} still waiting")


def depth_hooks(pool):
    todo = [h for h in pool["hooks"] if h.get("topic") in TOPICS and h.get("score", 0) >= MIN_SCORE and "depth" not in h]
    todo.sort(key=lambda h: (h.get("score", 0), h["month"]), reverse=True)
    todo = todo[:DEPTH_PER_RUN]
    done = 0
    for i in range(0, len(todo), BATCH):
        part = todo[i:i + BATCH]
        facts = "\n".join(f"{n + 1}. {h['text']}" for n, h in enumerate(part))
        prompt = ("Rate each fact for a calm daily page read by curious adults. Score 1-10 for how THOUGHT-PROVOKING it is and how likely "
                  "it is to start a real conversation ('that changes how I see people, society, nature or the world' / 'what would you have done?').\n"
                  "Score LOW (1-4): trivia about an obscure person's private life, marriages or odd personal details; lists of names, dates, "
                  "awards or statistics; sports results; local politics; anything only specialists care about; anything sad or grim without insight.\n"
                  "Score HIGH (8-10): surprising ideas, inventions, discoveries, social customs or turning points with a wider meaning; "
                  "moral dilemmas; facts that overturn a common belief; nature that makes you see life differently.\n\n"
                  f"Facts:\n{facts}\n\nReply with exactly one line per fact, in this form and nothing else:\nnumber|score")
        out = call_model(prompt)
        if out is None:
            print("  no model available; depth scoring skipped"); break
        for line in out.splitlines():
            m = re.match(r"^\s*(\d+)\s*[|.:)-]\s*(\d{1,2})", line.strip())
            if m and 1 <= int(m.group(1)) <= len(part) and 1 <= int(m.group(2)) <= 10:
                part[int(m.group(1)) - 1]["depth"] = int(m.group(2)); done += 1
        time.sleep(0.3)
    print(f"  depth-scored {done} hooks; {sum(1 for h in pool['hooks'] if h.get('depth', 0) >= MIN_DEPTH)} pass the bar")


# ── Building the day's items ─────────────────────────────────
SUMMARY_CACHE = {}


def summary(title):
    if title in SUMMARY_CACHE:
        return SUMMARY_CACHE[title]
    try:
        d = json.loads(get("https://en.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(title.replace(" ", "_"), safe="")))
    except Exception:
        d = None
    res = None
    if d and d.get("type") == "standard" and d.get("extract"):
        sents = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9\"'(])", d["extract"].strip())
        more = ""
        for s in sents:
            if len(more) + len(s) > 380 and more:
                break
            more = (more + " " + s).strip()
        res = {"title": d.get("title", title), "more": more, "url": d.get("content_urls", {}).get("desktop", {}).get("page")
               or "https://en.wikipedia.org/wiki/" + urllib.parse.quote(title.replace(" ", "_"))}
    SUMMARY_CACHE[title] = res
    return res


def build_day(pool, topics, iso):
    used = set(topics.get("used", []))
    day = topics["days"].setdefault(iso, {})
    taken_articles = {it["link"]["name"] for it in day.values()}
    for key in TOPICS:
        if key in day:
            continue
        cands = [h for h in pool["hooks"] if h.get("topic") == key and h.get("score", 0) >= MIN_SCORE and h.get("depth", 0) >= MIN_DEPTH
                 and h["id"] not in used and suitable(h["text"])]
        # most thought-provoking first, then most surprising; among equals, the most recently featured
        cands.sort(key=lambda h: (h["depth"], h["score"], h["month"]), reverse=True)
        for h in cands[:12]:
            s = summary(h["articles"][0])
            if not s or s["title"] in taken_articles or not suitable(s["more"]):
                continue
            day[key] = {"id": h["id"], "text": h["text"], "more": s["more"], "link": {"name": s["title"], "url": s["url"]},
                        "from": f"Wikipedia's 'Did you know' ({h['month']})"}
            used.add(h["id"]); taken_articles.add(s["title"])
            break
    topics["used"] = sorted(used)


def main():
    now = dt.datetime.now(SPAIN)
    today = now.date()
    pool = json.load(open(POOL)) if os.path.exists(POOL) else {"hooks": [], "months_done": []}
    topics = json.load(open(OUT)) if os.path.exists(OUT) else {"days": {}, "used": []}
    for h in pool["hooks"]:
        h["text"] = tidy(h["text"])
    for iso, day in topics["days"].items():
        if iso >= today.isoformat():
            for k in [k for k, v in day.items() if not suitable(v["text"]) or PIC.search(v["text"])]:
                del day[k]
    print("Reading the Did you know archive…")
    refresh_pool(pool, today)
    print(f"Pool: {len(pool['hooks'])} hooks")
    print("Sorting into topics…")
    sort_hooks(pool)
    print("Scoring depth…")
    depth_hooks(pool)
    # today's and future items that don't meet the depth bar are replaced
    shallow = {h["id"] for h in pool["hooks"] if "depth" in h and h["depth"] < MIN_DEPTH}
    for iso, day in topics["days"].items():
        if iso >= today.isoformat():
            for k in [k for k, v in day.items() if v.get("id") in shallow]:
                del day[k]
    os.makedirs(os.path.dirname(POOL), exist_ok=True)
    json.dump(pool, open(POOL, "w"), ensure_ascii=False, separators=(",", ":"))
    by = {}
    for h in pool["hooks"]:
        if h.get("score", 0) >= MIN_SCORE:
            by[h.get("topic")] = by.get(h.get("topic"), 0) + 1
    print("Usable per topic:", json.dumps(by, sort_keys=True))
    for iso in (today.isoformat(), (today + dt.timedelta(days=1)).isoformat()):
        build_day(pool, topics, iso)
        print(iso, {k: v["text"][:70] for k, v in topics["days"][iso].items()})
    keep = sorted(topics["days"])[-21:]
    topics["days"] = {k: topics["days"][k] for k in keep}
    topics["updated"] = now.isoformat(timespec="minutes")
    topics["about"] = ("Daily curiosity facts from Wikipedia's 'Did you know' (each checked by Wikipedia editors against a cited source "
                       "before appearing on Wikipedia's main page). Text is the hook itself; 'more' is the opening of the linked article.")
    json.dump(topics, open(OUT, "w"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
