// PausKIT — "Weather" and "Nature near you" sections.
// Your place is kept only on this device (localStorage). Coordinates are rounded to ~1 km
// before being sent to Open-Meteo (weather) and iNaturalist (local wildlife sightings).

import { SEASONS } from "./seasons.js";
import { sourcesLine, askBox } from "./extras.js";

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter((k) => k != null && k !== "")); return n; };
const store = {
  get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};
const K = { place: "pk_place", wxOn: "pk_weather_on", natOn: "pk_nature_on", wx: "pk_wx_cache", nat: "pk_nat_cache", recent: "pk_nat_recent" };
const link = (href, text) => el("a", { href, target: "_blank", rel: "noopener", textContent: text });
const cap = (t) => (t ? t[0].toUpperCase() + t.slice(1) : t);
const r2 = (x) => Math.round(x * 100) / 100;
const dayNum = (iso) => Math.floor(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 864e5);
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const getPlace = () => store.get(K.place);

// ── Moon ─────────────────────────────────────────────────────
const SYNODIC = 29.530588853, NEW_MOON_REF = Date.UTC(2000, 0, 6, 18, 14);
export function moonFor(iso) {
  const t = Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10), 21); // evening of that day
  const age = (((t - NEW_MOON_REF) / 864e5) % SYNODIC + SYNODIC) % SYNODIC;
  const lit = Math.round((1 - Math.cos((2 * Math.PI * age) / SYNODIC)) / 2 * 100);
  const P = [[1.85, "new", "New moon", "🌑"], [5.54, "waxCres", "Waxing crescent", "🌒"], [9.23, "firstQ", "First quarter", "🌓"], [12.92, "waxGib", "Waxing gibbous", "🌔"],
    [16.61, "full", "Full moon", "🌕"], [20.30, "wanGib", "Waning gibbous", "🌖"], [23.99, "lastQ", "Last quarter", "🌗"], [27.68, "wanCres", "Waning crescent", "🌘"], [99, "new", "New moon", "🌑"]];
  const [, key, name, icon] = P.find((p) => age < p[0]);
  return { age, lit, key, name, icon };
}

// How animals live by the moon. Every note is checked against its source.
const MOON_NOTES = [
  { on: ["new", "waxCres", "wanCres"], title: "Beetles that steer by the galaxy",
    text: "On dark, moonless nights, dung beetles in South Africa still roll their dung balls in a straight line: they steer by the faint glow of the Milky Way. In 2013 scientists tested this by fitting beetles with tiny caps that hid the sky, and the beetles lost their way. They were the first animals known to navigate by our galaxy.",
    src: ["National Geographic", "https://www.nationalgeographic.com/animals/article/dung-beetles-milky-way-navigation"] },
  { on: ["wanGib"], title: "Why lions wait for the dark",
    text: "Just after a full moon, the moon rises late, so the first hours of the night are pitch black. A 2011 study led by Craig Packer, using the times of 474 lion attacks in Tanzania, found that this is when lions most often attacked people. Bright moonlit nights make hunting harder, so lions are hungriest just as the dark evenings return.",
    src: ["PLoS ONE (Packer et al., 2011)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3140494"] },
  { on: ["waxGib", "full", "wanGib"], title: "Owls that talk more by moonlight",
    text: "Eurasian eagle-owls have a white patch on the throat that only shows when they call. Spanish researchers found that the owls call more on moonlit nights, when the moon makes that white badge easier to see. Moonlight works like a stage light for their messages.",
    src: ["PLoS ONE (Penteriani et al., 2010)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2808345/"] },
  { on: ["full", "waxGib"], title: "The Arctic's moonlight migration",
    text: "In the Arctic winter the Sun doesn't rise for weeks, yet tiny ocean animals called zooplankton keep migrating up and down, following the Moon instead. Around each full moon, masses of them sink to about 50 metres deep, probably to hide from predators that hunt by moonlight. Scientists described this Arctic-wide pattern in 2016.",
    src: ["Current Biology (Last et al., 2016), via NOAA", "https://repository.library.noaa.gov/view/noaa/59482"] },
  { on: ["full", "wanGib"], title: "The reef's big night",
    text: "On the Great Barrier Reef, corals usually spawn on the nights after the full moons of October, November and December, releasing eggs and sperm into the water at the same time. Warming water and the lunar cycle set the date. Spawning together gives the eggs the best chance of meeting in an enormous ocean.",
    src: ["Great Barrier Reef Marine Park Authority", "https://www.gbrmpa.gov.au/learn/coral-spawning-101"] },
  { on: ["full", "new"], title: "Fish that come ashore to lay eggs",
    text: "In southern California, small silvery fish called grunion swim right out of the waves onto the beach to bury their eggs in the sand. They do it only on 3 or 4 nights after the highest tides that come with each full and new moon, so their eggs stay above the water until the next big tides.",
    src: ["California Department of Fish and Wildlife", "https://wildlife.ca.gov/Fishing/Ocean/Grunion"] },
  { on: ["new", "full"], title: "Horseshoe crabs keep a moon calendar",
    text: "Along the Atlantic coast of North America, horseshoe crabs crawl onto the beaches in May and June to lay millions of tiny eggs, especially at the high tides around new and full moons. Those eggs are a vital meal for migrating shorebirds.",
    src: ["NOAA Fisheries", "https://www.fisheries.noaa.gov/feature-story/horseshoe-crabs-managing-resource-birds-bait-and-blood"] },
  { on: ["lastQ", "wanGib"], title: "A crab march timed by the moon",
    text: "On Christmas Island in the Indian Ocean, tens of millions of red crabs march from the forest to the sea after the first rains of the wet season. The moon sets their schedule: they spawn before dawn on a falling high tide during the moon's last quarter. If the rains come too late, some crabs stay in their burrows and wait for the next month.",
    src: ["Christmas Island National Park", "https://christmasislandnationalpark.gov.au/discover/highlights/red-crab-migration/"] },
  { on: ["firstQ", "lastQ"], title: "Half moon, gentle tides",
    text: "At first and last quarter, the Sun and Moon pull at right angles to each other, so high tides are a little lower and low tides a little higher than usual. These are neap tides. The big 'spring' tides come at new and full moon, and many shore animals, like grunion and horseshoe crabs, time their spawning to them.",
    src: ["NOAA National Ocean Service", "https://oceanservice.noaa.gov/facts/springtide.html"] },
];
const WEATHER_NOTES = {
  rain: { title: "Rainy day? Look down for earthworms",
    text: "Earthworms often come up after rain, and scientists still debate why. Drowning is unlikely: worms breathe through their skin and can survive in water for days. Leading ideas are that wet ground lets them travel further on the surface, and that some species need more oxygen than waterlogged soil can give.",
    src: ["Live Science", "https://www.livescience.com/animals/why-do-worms-come-out-in-the-rain"] },
  cold: { title: "Cold out? Watch the birds puff up",
    text: "On cold days many birds look rounder than usual. Fluffing up their feathers creates hundreds of air pockets that trap body heat, like a down coat. Small birds such as chickadees also eat more: fat can be over 10% of their winter body weight.",
    src: ["Audubon", "https://www.audubon.org/news/how-do-birds-cope-cold-winter-weather"] },
};

// ── Weather ──────────────────────────────────────────────────
const WMO = { 0: ["Clear sky", "☀️"], 1: ["Mostly clear", "🌤️"], 2: ["Partly cloudy", "⛅"], 3: ["Cloudy", "☁️"], 45: ["Fog", "🌫️"], 48: ["Freezing fog", "🌫️"],
  51: ["Light drizzle", "🌦️"], 53: ["Drizzle", "🌦️"], 55: ["Heavy drizzle", "🌧️"], 56: ["Freezing drizzle", "🌧️"], 57: ["Freezing drizzle", "🌧️"],
  61: ["Light rain", "🌦️"], 63: ["Rain", "🌧️"], 65: ["Heavy rain", "🌧️"], 66: ["Freezing rain", "🌧️"], 67: ["Freezing rain", "🌧️"],
  71: ["Light snow", "🌨️"], 73: ["Snow", "🌨️"], 75: ["Heavy snow", "❄️"], 77: ["Snow grains", "🌨️"], 80: ["Rain showers", "🌦️"], 81: ["Rain showers", "🌧️"], 82: ["Heavy showers", "⛈️"],
  85: ["Snow showers", "🌨️"], 86: ["Snow showers", "❄️"], 95: ["Thunderstorm", "⛈️"], 96: ["Thunderstorm with hail", "⛈️"], 99: ["Thunderstorm with hail", "⛈️"] };
const wmo = (c) => WMO[c] || ["—", "🌡️"];
const isRain = (c) => (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95;

export async function getWeather(place) {
  const key = `${r2(place.lat)},${r2(place.lon)}`, c = store.get(K.wx);
  if (c && c.key === key && Date.now() - c.at < 30 * 60e3) return c.data;
  const us = place.cc === "US";
  const q = new URLSearchParams({ latitude: r2(place.lat), longitude: r2(place.lon), timezone: "auto", past_days: 6, forecast_days: 8,
    current: "temperature_2m,apparent_temperature,weather_code,wind_speed_10m,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max,wind_speed_10m_max",
    ...(us ? { temperature_unit: "fahrenheit", wind_speed_unit: "mph" } : {}) });
  const data = await fetch(`https://api.open-meteo.com/v1/forecast?${q}`).then((r) => { if (!r.ok) throw new Error("weather"); return r.json(); });
  store.set(K.wx, { key, at: Date.now(), data });
  return data;
}

// ── Local wildlife and plants (iNaturalist) ──────────────────
// "Seasonal standouts": species seen near you far more often this month than in the rest of
// the year, i.e. the ones doing something special right now (arriving, flowering, breeding...).
const RADIUS_KM = 30;
const INAT = "https://api.inaturalist.org/v1";
const inat = (path, params) => fetch(`${INAT}/${path}?${new URLSearchParams({ lat: placeQ.lat, lng: placeQ.lon, radius: RADIUS_KM, quality_grade: "research", locale: "en", ...params })}`)
  .then((x) => { if (!x.ok) throw new Error("inat"); return x.json(); });
let placeQ = { lat: 0, lon: 0 };
const PLANTISH = ["Plantae", "Fungi"];

async function getStandouts(place, month) {
  const key = `${r2(place.lat)},${r2(place.lon)},${month}`, c = store.get(K.nat);
  if (c && c.v === 3 && c.key === key && Date.now() - c.at < 7 * 864e5) return c.list;
  placeQ = { lat: r2(place.lat), lon: r2(place.lon) };
  const now = await inat("observations/species_counts", { month, per_page: 100 });
  const rows = (now.results || []).filter((x) => x.taxon && x.taxon.rank === "species" && x.taxon.name !== "Homo sapiens");
  if (!rows.length) return [];
  const all = await inat("observations/species_counts", { taxon_id: rows.map((x) => x.taxon.id).join(","), per_page: 100 });
  const year = Object.fromEntries((all.results || []).map((x) => [x.taxon.id, x.count]));
  const sumNow = rows.reduce((a, x) => a + x.count, 0), sumYear = rows.reduce((a, x) => a + (year[x.taxon.id] || x.count), 0);
  const list = rows.filter((x) => x.count >= (x.taxon.iconic_taxon_name === "Mammalia" ? 1 : 4)).map((x) => ({
    id: x.taxon.id, count: x.count, sci: x.taxon.name, name: cap(x.taxon.preferred_common_name || x.taxon.name), group: x.taxon.iconic_taxon_name || "",
    wiki: (x.taxon.wikipedia_url || "").replace(/^http:/, "https:"),
    photo: x.taxon.default_photo?.license_code ? { url: x.taxon.default_photo.square_url, by: x.taxon.default_photo.attribution } : null,
    lift: (x.count / sumNow) / ((year[x.taxon.id] || x.count) / sumYear),
  })).sort((a, b) => b.lift - a.lift);
  store.set(K.nat, { v: 3, key, at: Date.now(), list });
  return list;
}

// Which months people see it here, and what state it's in this month (flowering, larvae...)
function monthsText(ms) {
  const runs = []; // contiguous runs on a circular year
  const on = (m) => ms.includes(((m - 1 + 12) % 12) + 1);
  for (const m of ms) if (!on(m - 1)) { let e = m; while (on(e + 1) && runs.length < 12 && e - m < 11) e++; runs.push([m, ((e - 1) % 12) + 1]); }
  const nm = (m) => MONTHS[m - 1].slice(0, 3);
  return runs.map(([a, b]) => (a === b ? MONTHS[a - 1] : `${nm(a)}–${nm(b)}`)).join(" and ");
}
const STAGE = { Flowering: "in flower", Fruiting: "fruiting", "Flower Budding": "in bud",
  Larva: "mostly seen as larvae (the young stage)", Pupa: "mostly seen as pupae", Egg: "mostly seen as eggs",
  Juvenile: "lots of young ones about", Nymph: "mostly seen as nymphs (the young stage)" };
async function whatNow(t, month) {
  const out = [];
  try {
    const h = await inat("observations/histogram", { taxon_id: t.id, date_field: "observed", interval: "month_of_year" });
    const m = h.results?.month_of_year || {}, tot = Object.values(m).reduce((a, b) => a + b, 0);
    if (tot >= 12) {
      const peak = Object.keys(m).map(Number).filter((k) => m[k] >= 1.5 * tot / 12);
      if (peak.length && peak.length <= 6 && peak.includes(month)) out.push(`it's in season here: people spot it mostly in ${monthsText(peak.sort((a, b) => a - b))}.`);
    }
  } catch { /* optional */ }
  try {
    const f = await inat("observations/popular_field_values", { taxon_id: t.id });
    let best = null, total = 0;
    for (const r of f.results || []) {
      const label = r.controlled_value?.label, n = r.month_of_year?.[month] || 0;
      if (r.controlled_attribute?.label !== (PLANTISH.includes(t.group) ? "Flowers and Fruits" : "Life Stage")) continue;
      total += n; if (STAGE[label] && (!best || n > best.n)) best = { label, n };
    }
    if (best && best.n >= 5 && best.n >= total * 0.5) out.push(`${STAGE[best.label]} (${Math.round(100 * best.n / total)}% of this month's photos near here show it).`);
  } catch { /* optional */ }
  return out;
}

// A fun fact from the species' Wikipedia article: the most surprising sentence, preferring ones about
// what it does at this time of year. The sentence is quoted as Wikipedia wrote it (accuracy first).
const FUN = /\b(only|known for|famous|unusual|unlike|largest|smallest|longest|fastest|oldest|record|able to|despite|invasive|introduced|escaped|toxic|poison|venom|edible|medicin|named after|nickname|symbol|sacred|legend|folklore|believed|mimic|courtship|display|swarm|flock|roost|nests? (in|on|under)|communal|colon(y|ies)|hoard|cache|stores?|disguise|camouflag|lives? (up to|for)|lifespan)\b/i;
const DULL = /\b(genus|subspecies|taxonom|described by|Linnaeus|classified|phylogen|IUCN|binomial|clade|synonym|family [A-Z])\b/;
function seasonWords(month, lat) {
  const north = lat >= 0, m = north ? month : ((month + 5) % 12) + 1; // southern hemisphere: shift 6 months
  const w = [MONTHS[month - 1]];
  if ([12, 1, 2].includes(m)) w.push("winter", "wintering", "hibernat", "overwinter", "cold");
  if ([3, 4, 5].includes(m)) w.push("spring", "breed", "nest", "courtship", "arriv", "flower", "blossom", "bloom");
  if ([6, 7, 8].includes(m)) w.push("summer", "breed", "chicks", "young", "flower", "bloom");
  if ([9, 10, 11].includes(m)) w.push("autumn", "fall", "migrat", "fruit", "berries", "seed", "mushroom", "fruiting");
  if ([12, 1, 2, 9, 10, 11].includes(m)) w.push("migrat");
  return new RegExp(`\\b(${w.join("|")})`, "i");
}
async function funFact(t, month, lat) {
  if (!t.wiki) return null;
  const title = decodeURIComponent(t.wiki.split("/wiki/")[1] || "").replace(/_/g, " ");
  if (!title) return null;
  try {
    const q = new URLSearchParams({ action: "query", prop: "extracts", explaintext: 1, exsectionformat: "plain", exchars: 9000, redirects: 1, format: "json", formatversion: 2, origin: "*", titles: title });
    const d = await fetch(`https://en.wikipedia.org/w/api.php?${q}`).then((r) => (r.ok ? r.json() : null));
    const page = d?.query?.pages?.[0];
    if (!page?.extract) return null;
    const season = seasonWords(month, lat);
    const sents = page.extract.split(/\n+/).filter((l) => l.length > 60).join(" ")
      .replace(/([.!?])\s+(?=[A-Z])/g, "$1\u0001").split("\u0001").map((x) => x.trim()).filter((x) => x.length > 45 && x.length < 240 && !DULL.test(x) && !/[=]{2}|\(\s*\)/.test(x));
    const scored = sents.map((x, i) => ({ x, s: (season.test(x) ? 4 : 0) + (FUN.test(x) ? 3 : 0) + (/\d/.test(x) ? 1 : 0) - (i < 2 ? 2 : 0) }));
    scored.sort((a, b) => b.s - a.s);
    const best = scored[0];
    if (!best || best.s < 3) return null; // nothing genuinely interesting: show no fun fact rather than a dull one
    return { text: best.x, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}` };
  } catch { return null; }
}

// What each local species is doing this month and what's coming next (researched data in seasons.js).
// Months there are northern-hemisphere; south of the equator we shift by 6 months.
const hemi = (m, lat) => (lat >= 0 ? m : ((m + 5) % 12) + 1);
function seasonFor(sci, month, lat) {
  const s = SEASONS[sci]; if (!s) return null;
  const m = hemi(month, lat), ph = s.phases || [];
  const now = ph.find((p) => p.m.includes(m));
  let next = null, best = 13;
  for (const p of ph) {
    if (p === now) continue;
    const d = Math.min(...p.m.map((x) => ((x - m + 12) % 12) || 12));
    if (d < best) { best = d; next = { t: p.t, from: hemi(((m - 1 + d) % 12) + 1, lat) }; }
  }
  return { now: now ? now.t : null, next: next && best <= 4 ? next : null, year: s.year || null, src: s.src || [] };
}

// Mammals people have seen near you at any time of year (wild ones only): the cast for "Wildlife near you".
const NOT_WILD = /^(Homo|Felis catus|Canis familiaris|Canis lupus|Capra hircus|Equus|Bos|Ovis|Sus domesticus|Rattus|Mus musculus|Cavia|Oryctolagus cuniculus domesticus)\b/;
async function localMammals(place) {
  const key = `${r2(place.lat)},${r2(place.lon)}`, ck = "pk_nat_mam", c = store.get(ck);
  if (c && c.v === 1 && c.key === key && Date.now() - c.at < 14 * 864e5) return c.list;
  const r = await inat("observations/species_counts", { iconic_taxa: "Mammalia", per_page: 40 });
  const list = (r.results || []).filter((x) => x.taxon && x.taxon.rank === "species" && !NOT_WILD.test(x.taxon.name)).map((x) => ({
    id: x.taxon.id, count: x.count, sci: x.taxon.name, name: cap(x.taxon.preferred_common_name || x.taxon.name), group: "Mammalia",
    wiki: (x.taxon.wikipedia_url || "").replace(/^http:/, "https:"),
    photo: x.taxon.default_photo?.license_code ? { url: x.taxon.default_photo.square_url, by: x.taxon.default_photo.attribution } : null,
  }));
  store.set(ck, { v: 1, key, at: Date.now(), list });
  return list;
}

// Real-time sightings: what naturalists recorded within RADIUS_KM of you in the last `days` days.
// Refreshed every day (and whenever your place changes).
const ANIMAL_TAXA = "Mammalia,Aves,Reptilia,Amphibia,Insecta,Arachnida,Mollusca,Actinopterygii";
async function recentSpecies(place, iso, taxa, days) {
  const ck = "pk_nat_rt", key = `${r2(place.lat)},${r2(place.lon)},${iso},${taxa},${days}`, all = store.get(ck) || {};
  if (all[key]) return all[key];
  const d1 = new Date(Date.parse(iso) - days * 864e5).toISOString().slice(0, 10);
  const r = await inat("observations", { d1, d2: iso, iconic_taxa: taxa, verifiable: "true", quality_grade: "needs_id,research", per_page: 200, order_by: "observed_on", order: "desc" });
  const by = new Map();
  for (const o of r.results || []) {
    const t = o.taxon; if (!t || t.rank !== "species" || NOT_WILD.test(t.name) || o.captive) continue;
    const x = by.get(t.id) || { id: t.id, sci: t.name, name: cap(t.preferred_common_name || t.name), group: t.iconic_taxon_name || "", count: 0, last: "", obs: o.id,
      wiki: (t.wikipedia_url || "").replace(/^http:/, "https:"),
      photo: t.default_photo?.license_code ? { url: t.default_photo.square_url, by: t.default_photo.attribution } : null };
    x.count++; if ((o.observed_on || "") > x.last) { x.last = o.observed_on || ""; x.obs = o.id; }
    by.set(t.id, x);
  }
  const list = [...by.values()].sort((p, q) => q.count - p.count);
  const keep = Object.fromEntries(Object.entries(all).filter(([k]) => k.includes(`,${iso},`)));
  keep[key] = list; store.set(ck, keep);
  return list;
}
const fmtDay = (d) => (d ? new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "");

async function dayPicks(place, iso, plants) {
  const month = +iso.slice(5, 7), ck = `pk_nat_day_${plants ? "p" : "a"}`, key = `${r2(place.lat)},${r2(place.lon)},${iso}`;
  const c = store.get(ck);
  if (c && c.v === 6 && c.key === key) return c.items;
  placeQ = { lat: r2(place.lat), lon: r2(place.lon) };
  const lat = place.lat, score = (t) => { const s = seasonFor(t.sci, month, lat); return s ? (s.now ? 2 : 0) + (s.next ? 1 : 0) + (s.year ? 1 : 0) : 0; };
  const rot = (arr, n, k) => { const out = []; for (let i = 0; out.length < k && i < arr.length; i++) out.push(arr[(n + i) % arr.length]); return out; };
  const n = dayNum(iso), seenIn = (t, days) => ({ ...t, seen: { days, count: t.count, last: t.last, obs: t.obs } });
  let picks = [];
  if (!plants) {
    const recent = (await recentSpecies(place, iso, ANIMAL_TAXA, 14).catch(() => [])).map((t) => seenIn(t, 14));
    // Mammals: seen in the last 2 weeks first, then the last 2 months, then ones that live here all year
    let mam = recent.filter((t) => t.group === "Mammalia");
    if (mam.length < 3) {
      const more = (await recentSpecies(place, iso, "Mammalia", 60).catch(() => [])).filter((t) => !mam.some((m) => m.id === t.id)).map((t) => seenIn(t, 60));
      mam = mam.concat(more);
    }
    if (mam.length < 3) {
      const resident = (await localMammals(place).catch(() => [])).filter((t) => !mam.some((m) => m.id === t.id) && score(t) >= 2).map((t) => ({ ...t, resident: true }));
      mam = mam.concat(resident);
    }
    // real sightings first (most to tell, then most seen); residents only fill the gaps, rotating daily
    const live = mam.filter((t) => !t.resident).sort((p, q) => score(q) - score(p) || q.count - p.count), res = mam.filter((t) => t.resident);
    picks = live.slice(0, 3).concat(rot(res, n, Math.max(0, 3 - live.length)));
    const others = recent.filter((t) => t.group !== "Mammalia");
    const known = others.filter((t) => score(t) >= 2), rest = others.slice(0, 15);
    picks.push(...rot(known, n, Math.min(1, known.length)));
    picks.push(...rot(rest.filter((t) => !picks.includes(t)), n * 3, 5 - picks.length));
  } else {
    const recent = (await recentSpecies(place, iso, "Plantae,Fungi", 14).catch(() => [])).map((t) => seenIn(t, 14));
    const known = recent.filter((t) => score(t) >= 1);
    picks = rot(known, n, 3);
    picks.push(...rot(recent.filter((t) => !known.includes(t)).slice(0, 15), n * 3, 5 - picks.length));
    if (!picks.length) picks = rot((await getStandouts(place, month).catch(() => [])).filter((x) => PLANTISH.includes(x.group)).slice(0, 12), n, 4);
  }
  const all = await Promise.all(picks.map(async (t) => {
    const s = seasonFor(t.sci, month, lat);
    const now = s?.now ? [s.now] : await whatNow(t, month);
    const fun = s?.year ? { text: s.year } : await funFact(t, month, lat);
    return { ...t, now, next: s?.next || null, src: s?.src || [], fun };
  }));
  const items = all.map((x, i) => ({ x, i, s: (!plants && x.group === "Mammalia" ? 10 : 0) + x.now.length * 2 + (x.next ? 2 : 0) + (x.fun ? 1 : 0) + (x.seen?.days === 14 ? 1 : 0) }))
    .filter((o) => o.x.now.length || o.x.fun || o.x.seen)
    .sort((p, q) => q.s - p.s || p.i - q.i).slice(0, plants ? 3 : 4).map((o) => o.x);
  store.set(ck, { v: 6, key, items });
  return items;
}
async function getRecent(place, todayISO) {
  const key = `${r2(place.lat)},${r2(place.lon)},${todayISO}`, c = store.get(K.recent);
  if (c && c.key === key && Date.now() - c.at < 3 * 3600e3) return c.list;
  placeQ = { lat: r2(place.lat), lon: r2(place.lon) };
  const d1 = new Date(Date.parse(todayISO) - 7 * 864e5).toISOString().slice(0, 10);
  const r = await inat("observations", { d1, photos: "true", per_page: 40, order_by: "observed_on", order: "desc" });
  const list = [];
  const seen = new Set();
  for (const o of r.results || []) {
    const t = o.taxon; if (!t || t.name === "Homo sapiens" || seen.has(t.id)) continue;
    seen.add(t.id);
    list.push({ name: cap(t.preferred_common_name || t.name), sci: t.name, group: t.iconic_taxon_name || "", date: o.observed_on, url: `https://www.inaturalist.org/observations/${o.id}` });
  }
  store.set(K.recent, { key, at: Date.now(), list });
  return list;
}

// ── Rendering ────────────────────────────────────────────────
let ctx = { today: () => "", track: () => {}, openSettings: () => {}, isOn: () => true };
const placeShort = (p) => (p?.name || "").split(",")[0];
function needPlace(box, what) {
  box.replaceChildren(el("p", { className: "fine" }, `Add your town in Settings to see ${what}.`),
    el("button", { type: "button", className: "share-btn", textContent: "📍 Choose my place", onclick: (e) => { e.preventDefault(); ctx.openSettings(); } }));
}
const note = (n) => el("div", { className: "nature-note" }, el("p", {}, el("b", { textContent: n.title + ". " }), n.text), sourcesLine([{ name: n.src[0], url: n.src[1] }], "nature_note_link"));

let wxSeq = 0;
async function renderWeather(iso) {
  const sec = $('[data-sec="weather"]'); if (!sec) return;
  sec.hidden = !ctx.isOn("weather"); if (sec.hidden) return;
  const place = getPlace(), lead = $("#weatherLead"), body = $("#weatherBody"), seq = ++wxSeq;
  if (!place) { lead.textContent = "Add your town to see today's weather."; needPlace(body, "your local weather"); return; }
  lead.textContent = `Checking the sky over ${placeShort(place)}…`;
  try {
    const w = await getWeather(place); if (seq !== wxSeq) return;
    const d = w.daily, i = d.time.indexOf(iso), u = w.current_units?.temperature_2m || "°C", ws = w.current_units?.wind_speed_10m || "km/h";
    if (i < 0) { lead.textContent = `${placeShort(place)}: weather shows for the last few days and the week ahead.`; body.replaceChildren(el("p", { className: "fine", textContent: "Pick a day closer to today to see its forecast." })); return; }
    const [txt, ico] = wmo(d.weather_code[i]), hi = Math.round(d.temperature_2m_max[i]), lo = Math.round(d.temperature_2m_min[i]);
    const isToday = iso === ctx.today() && w.current;
    lead.textContent = isToday
      ? `${wmo(w.current.weather_code)[1]} ${Math.round(w.current.temperature_2m)}${u} and ${wmo(w.current.weather_code)[0].toLowerCase()} in ${placeShort(place)} · high ${hi}°, low ${lo}°`
      : `${ico} ${txt} in ${placeShort(place)} · high ${hi}${u}, low ${lo}${u}`;
    const t = (s) => (s || "").slice(11, 16), rain = d.precipitation_probability_max?.[i];
    const facts = el("ul", { className: "wx-facts" },
      isToday ? el("li", { textContent: `Feels like ${Math.round(w.current.apparent_temperature)}${u}` }) : "",
      rain != null ? el("li", { textContent: `Chance of rain ${rain}%` }) : "",
      el("li", { textContent: `Wind up to ${Math.round(d.wind_speed_10m_max[i])} ${ws}` }),
      d.uv_index_max?.[i] != null ? el("li", { textContent: `UV index ${Math.round(d.uv_index_max[i])}` }) : "",
      el("li", { textContent: `Sunrise ${t(d.sunrise[i])} · sunset ${t(d.sunset[i])}` }));
    const week = el("div", { className: "wx-week" });
    for (let k = i + 1; k < Math.min(d.time.length, i + 6); k++) {
      const day = new Date(d.time[k] + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short" });
      week.append(el("span", { title: wmo(d.weather_code[k])[0] }, el("b", { textContent: day }), ` ${wmo(d.weather_code[k])[1]} ${Math.round(d.temperature_2m_max[k])}°/${Math.round(d.temperature_2m_min[k])}°`));
    }
    body.replaceChildren(facts, week.childElementCount ? week : "",
      el("p", { className: "fine" }, link("https://open-meteo.com/", "Forecast data: Open-Meteo ↗"), " · ",
        el("button", { type: "button", className: "link", textContent: "change place", onclick: (e) => { e.preventDefault(); ctx.openSettings(); } })));
  } catch {
    if (seq === wxSeq) { lead.textContent = `Couldn't load the weather for ${placeShort(place)} just now.`; body.replaceChildren(el("p", { className: "fine", textContent: "Check your connection and try again later." })); }
  }
}

// ── Your nature log: species you've ticked "I saw it!" (kept on this device) ──
const LOG = "pk_nature_log";
const natureLog = () => store.get(LOG) || {};
function toggleSeen(s) {
  const log = natureLog(), today = ctx.today();
  if (log[s.id]?.last === today) { if (log[s.id].count <= 1) delete log[s.id]; else { log[s.id].count--; log[s.id].last = log[s.id].prev || log[s.id].first; } }
  else log[s.id] = { name: s.name, sci: s.sci, group: s.group, first: log[s.id]?.first || today, prev: log[s.id]?.last, last: today, count: (log[s.id]?.count || 0) + 1 };
  store.set(LOG, log);
  ctx.track("nature_seen", s.sci);
  document.querySelectorAll(".nature-log").forEach(paintLog);
  return !!log[s.id] && log[s.id].last === today;
}
function paintLog(box) {
  const log = Object.values(natureLog()).sort((a, b) => b.last.localeCompare(a.last));
  const plants = box.dataset.plants === "1", mine = log.filter((x) => PLANTISH.includes(x.group) === plants);
  box.hidden = !mine.length;
  if (!mine.length) return;
  box.replaceChildren(el("details", {},
    el("summary", {}, el("b", { textContent: `📒 Your ${plants ? "plant" : "nature"} log: ` }), `${mine.length} species spotted`),
    el("ul", {}, ...mine.map((x) => el("li", {}, el("b", { textContent: x.name }), " ", el("i", { textContent: x.sci }), ` · ${x.count === 1 ? "once" : x.count + " times"}, last on ${fmtDay(x.last)}`)))));
}
// Tap a photo to see it bigger
function bigPhoto(s) {
  const url = s.photo.url.replace(/\/square\.(jpe?g|png)/i, "/medium.$1");
  const lb = el("div", { className: "lightbox", role: "dialog", ariaLabel: s.name, onclick: () => lb.remove() },
    el("figure", {}, el("img", { src: url, alt: s.name }), el("figcaption", {}, el("b", { textContent: s.name }), " · ", el("i", { textContent: s.sci }), el("br"), el("small", { textContent: s.photo.by || "" }))),
    el("button", { type: "button", className: "x", ariaLabel: "Close", textContent: "×" }));
  document.body.append(lb); ctx.track("nature_photo", s.sci);
}
const rarity = (s) => s.resident ? null : !s.seen ? null : s.seen.days === 14 && s.seen.count >= 8 ? ["common", "Often seen here right now"] : s.seen.count <= 2 ? ["rare", s.seen.days === 14 ? "A lucky find: rarely spotted" : "Rarely spotted lately"] : null;

function speciesCard(s) {
  const seen = s.seen ? `Seen near you ${s.seen.count === 1 ? "once" : s.seen.count + " times"} in the last ${s.seen.days === 14 ? "2 weeks" : "2 months"}${s.seen.last ? `, latest on ${fmtDay(s.seen.last)}` : ""}.`
    : s.resident ? "Lives around here all year (not spotted in the last 2 months)." : "";
  const src = [...(s.src || []).map(([name, url]) => ({ name: name.replace(/ \(.*\)$/, ""), url })),
    ...(!s.src?.length && s.fun?.url ? [{ name: "Wikipedia", url: s.fun.url }] : !s.src?.length && s.wiki ? [{ name: "Wikipedia", url: s.wiki }] : []),
    s.seen?.obs ? { name: "iNaturalist: latest sighting", url: `https://www.inaturalist.org/observations/${s.seen.obs}` } : null,
    { name: "iNaturalist: photos & map", url: `https://www.inaturalist.org/taxa/${s.id}` }].filter(Boolean);
  return el("div", { className: "sp" },
    s.photo ? el("button", { type: "button", className: "sp-photo", ariaLabel: `See a bigger photo of ${s.name}`, onclick: () => bigPhoto(s) }, el("img", { src: s.photo.url, alt: s.name, loading: "lazy", width: 64, height: 64, title: s.photo.by })) : el("span", { className: "sp-ph", textContent: PLANTISH.includes(s.group) ? "🌿" : s.group === "Aves" ? "🐦" : "🐾" }),
    el("div", {}, el("b", { textContent: s.name }), " ", el("i", { textContent: s.sci }),
      rarity(s) ? el("span", { className: "sp-tag " + rarity(s)[0], textContent: rarity(s)[1] }) : "",
      seen ? el("p", { className: "sp-seen", textContent: seen }) : "",
      ...s.now.map((t) => el("p", { className: "sp-now" }, el("b", { textContent: "Right now: " }), t)),
      s.next ? el("p", { className: "sp-next" }, el("b", { textContent: `Coming up (from ${MONTHS[s.next.from - 1]}): ` }), s.next.t) : "",
      s.fun ? el("p", { className: "sp-fun", textContent: s.fun.text }) : "",
      sourcesLine(src, "nature_link"),
      seenButton(s)));
}
function seenButton(s) {
  const b = el("button", { type: "button", className: "seen-btn" });
  const paint = (on) => { b.classList.toggle("on", on); b.textContent = on ? "✓ Seen today · in your log" : (PLANTISH.includes(s.group) ? "I saw this one!" : "I saw it!"); b.setAttribute("aria-pressed", String(on)); };
  paint(natureLog()[s.id]?.last === ctx.today());
  b.onclick = () => { const on = toggleSeen(s); paint(on); if (on) b.animate?.([{ transform: "scale(1)" }, { transform: "scale(1.08)" }, { transform: "scale(1)" }], { duration: 300 }); };
  return b;
}
const credit = (place) => el("p", { className: "fine" }, "Live sightings shared by naturalists on ",
  link(`https://www.inaturalist.org/observations?lat=${r2(place.lat)}&lng=${r2(place.lon)}&radius=${RADIUS_KM}&order_by=observed_on`, "iNaturalist ↗"),
  ` within ${RADIUS_KM} km of ${placeShort(place)}, refreshed every day. Photos belong to their authors (hover or long-press for credit).`);

const seqs = {};
async function renderLocal(iso, plants) {
  const k = plants ? "plants" : "wildlife", sec = $(`[data-sec="${k}"]`); if (!sec) return;
  sec.hidden = !ctx.isOn(k); if (sec.hidden) return;
  const place = getPlace(), lead = $(`#${k}Lead`), body = $(`#${k}Body`), seq = (seqs[k] = (seqs[k] || 0) + 1);
  const month = +iso.slice(5, 7), moon = moonFor(iso), parts = [], extra = [];
  if (!plants) {
    const notes = MOON_NOTES.filter((x) => x.on.includes(moon.key));
    extra.push(el("div", { className: "moon-box" }, el("p", { className: "moon-now", textContent: `${moon.icon} ${moon.name} tonight · ${moon.lit}% lit` }), note(notes[dayNum(iso) % notes.length])));
  }
  lead.textContent = place
    ? (plants ? `What's flowering, fruiting and popping up around ${placeShort(place)} this ${MONTHS[month - 1]}` : `${moon.icon} ${moon.name} · who's busy around ${placeShort(place)} this ${MONTHS[month - 1]}`)
    : (plants ? "Add your town to see what's in flower near you." : `${moon.icon} ${moon.name} · how animals live by the moon`);
  if (!place) { const b = el("div"); needPlace(b, plants ? "what's growing near you" : "the animals around you"); body.replaceChildren(...extra, b); return; }
  body.replaceChildren(el("p", { className: "fine", textContent: `Looking around ${placeShort(place)}…` }));
  if (!plants) {
    try {
      const w = await getWeather(place), i = w.daily.time.indexOf(iso);
      if (i >= 0) {
        const cold = w.current_units?.temperature_2m === "°F" ? w.daily.temperature_2m_min[i] <= 39 : w.daily.temperature_2m_min[i] <= 4;
        if (isRain(w.daily.weather_code[i]) || (w.daily.precipitation_probability_max?.[i] ?? 0) >= 60) extra.push(note(WEATHER_NOTES.rain));
        else if (cold) extra.push(note(WEATHER_NOTES.cold));
      }
    } catch { /* weather is optional here */ }
  }
  try {
    const items = await dayPicks(place, iso, plants); if (seq !== seqs[k]) return;
    const logBox = el("div", { className: "nature-log" }); logBox.dataset.plants = plants ? "1" : "0"; paintLog(logBox);
    if (items.length && iso === ctx.today()) {
      // Today's challenge: the most-seen species right now, so there's a real chance to find it
      const live = items.filter((x) => x.seen && !x.resident).sort((a, b) => b.seen.count - a.seen.count || a.name.localeCompare(b.name));
      const ch = live[dayNum(iso) % Math.max(1, Math.min(2, live.length))];
      if (ch) parts.push(el("div", { className: "nature-challenge" }, el("b", { textContent: "🔎 Today's challenge: " }),
        `spot ${/^[aeiou]/i.test(ch.name) ? "an" : "a"} ${ch.name.toLowerCase()} ${plants ? "near you" : "when you're out"}. It's been seen ${ch.seen.count === 1 ? "once" : ch.seen.count + " times"} nearby in the last ${ch.seen.days === 14 ? "2 weeks" : "2 months"}. Tick "${plants ? "I saw this one!" : "I saw it!"}" if you find it.`));
    }
    if (items.length) parts.push(el("h3", { className: "nature-h", textContent: plants ? `Growing near you right now` : `Who's around you right now` }),
      el("div", { className: "species" }, ...items.map(speciesCard)), logBox);
    else parts.push(el("p", { className: "fine", textContent: "Not enough local sightings for this month yet. Naturalists near you can add some on iNaturalist." }));
    if (iso === ctx.today()) {
      const recent = (await getRecent(place, iso).catch(() => [])).filter((o) => PLANTISH.includes(o.group) === plants).slice(0, 4); if (seq !== seqs[k]) return;
      if (recent.length) parts.push(el("h3", { className: "nature-h", textContent: "Spotted near you this week" }),
        el("ul", { className: "recent" }, ...recent.map((o) => el("li", {}, link(o.url, o.name), ` · ${new Date(o.date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`))));
    }
    parts.push(...extra, el("p", { className: "fine identify" }, `Saw ${plants ? "a plant" : "an animal"} you can't name? Take a photo and `,
      link("https://www.inaturalist.org/pages/seek_app", "identify it with Seek by iNaturalist ↗"), " (free)."), credit(place));
    const ab = askBox({ section: plants ? "Plants & fungi near you" : "Wildlife near you", title: `${plants ? "Plants and fungi" : "Animals"} seen recently near ${placeShort(place)} in ${MONTHS[month - 1]}`,
      context: items.map((x) => `${x.name} (${x.sci}): ${[...x.now, x.next ? "Coming up: " + x.next.t : "", x.fun?.text || ""].filter(Boolean).join(" ")}`).join(" | "),
      sources: items.flatMap((x) => (x.src || []).map(([name, url]) => ({ name, url }))).slice(0, 6), placeholder: plants ? "e.g. Can I eat strawberry tree fruit?" : "e.g. What should I do if I meet a wild boar?" });
    if (ab) parts.push(ab);
  } catch {
    parts.push(...extra);
    parts.push(el("p", { className: "fine", textContent: "Couldn't load local nature just now. Try again later." }));
  }
  if (seq === seqs[k]) body.replaceChildren(...parts);
}

export function renderNearby(iso) { renderWeather(iso); renderLocal(iso, false); renderLocal(iso, true); if (iso === ctx.today()) followMe(); }

// If you chose "Use my location", PausKIT checks once a day where you are (only if you already allowed
// location for this site, so it never pops up a prompt) and updates your place when you've moved.
const placeName = async (lat, lon) => {
  try {
    const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`).then((x) => x.json());
    return [r.city || r.locality, r.principalSubdivision, r.countryName].filter(Boolean).join(", ").replace(/\s*\[[^\]]*\]/g, "") || null;
  } catch { return null; }
};
let followed = "";
async function followMe() {
  const p = getPlace(), today = ctx.today();
  if (!p?.gps || p.checked === today || followed === today || !navigator.geolocation) return;
  followed = today;
  try { if (navigator.permissions && (await navigator.permissions.query({ name: "geolocation" })).state !== "granted") return; } catch { return; }
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = r2(pos.coords.latitude), lon = r2(pos.coords.longitude);
    const moved = Math.hypot(lat - p.lat, (lon - p.lon) * Math.cos(lat * Math.PI / 180)) > 0.02; // ~2 km
    if (!moved) { store.set(K.place, { ...p, checked: today }); return; }
    const name = (await placeName(lat, lon)) || "My location";
    ctx.setPlace({ name, lat, lon, cc: "", gps: true, checked: today });
  }, () => {}, { enableHighAccuracy: false, timeout: 10000, maximumAge: 3 * 3600e3 });
}

// ── Settings: your place + section toggles ───────────────────
export function initNearby({ today, track, openSettings, rerender, isOn }) {
  ctx = { today, track: track || (() => {}), openSettings: openSettings || (() => {}), isOn: isOn || (() => true) };
  const show = () => { const p = getPlace(); $("#placeNow").textContent = p ? `📍 ${p.name}${p.gps ? " · follows your location daily" : ""}` : "No place set yet."; $("#placeClear").hidden = !p; };
  const setPlace = ctx.setPlace = (p) => { if (p) store.set(K.place, p); else store.del(K.place); store.del(K.wx); store.del(K.nat); store.del(K.recent); store.del("pk_nat_day_a"); store.del("pk_nat_day_p"); store.del("pk_nat_mam"); store.del("pk_nat_rt"); show(); rerender(); };
  $("#placeClear").onclick = () => setPlace(null);
  let timer;
  $("#placeSearch").addEventListener("input", () => {
    clearTimeout(timer);
    const q = $("#placeSearch").value.trim(), box = $("#placeOpts");
    if (q.length < 2) { box.innerHTML = ""; return; }
    timer = setTimeout(async () => {
      try {
        const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en&format=json`).then((x) => x.json());
        box.replaceChildren(...(r.results || []).map((p) => {
          const name = [p.name, p.admin1, p.country].filter(Boolean).join(", ");
          return el("button", { type: "button", textContent: name, onclick: () => { setPlace({ name, lat: r2(p.latitude), lon: r2(p.longitude), cc: p.country_code || "" }); $("#placeSearch").value = ""; box.innerHTML = ""; ctx.track("place_set", "search"); } });
        }));
        if (!(r.results || []).length) box.append(el("p", { className: "fine", textContent: "No places found. Try the nearest town." }));
      } catch { box.innerHTML = `<p class="fine">Couldn't search places right now.</p>`; }
    }, 350);
  });
  $("#placeGeo").onclick = () => {
    if (!navigator.geolocation) { $("#placeNow").textContent = "Your browser can't share your location. Type your town instead."; return; }
    $("#placeNow").textContent = "Finding you…";
    navigator.geolocation.getCurrentPosition(
      async (pos) => { const lat = r2(pos.coords.latitude), lon = r2(pos.coords.longitude); setPlace({ name: (await placeName(lat, lon)) || "My location", lat, lon, cc: "", gps: true, checked: ctx.today() }); ctx.track("place_set", "gps"); },
      () => { $("#placeNow").textContent = "Couldn't get your location. Type your town instead."; },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 3600e3 });
  };
  show();
}
export function refreshNearbySettings() {
  const p = getPlace();
  $("#placeNow").textContent = p ? `📍 ${p.name}` : "No place set yet."; $("#placeClear").hidden = !p;
}
