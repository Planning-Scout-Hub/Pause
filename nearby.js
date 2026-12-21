// PausKIT — "Weather" and "Nature near you" sections.
// Your place is kept only on this device (localStorage). Coordinates are rounded to ~1 km
// before being sent to Open-Meteo (weather) and iNaturalist (local wildlife sightings).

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
export const weatherOn = () => store.get(K.wxOn) !== false;
export const natureOn = () => store.get(K.natOn) !== false;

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

async function getWeather(place) {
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

// ── Local wildlife (iNaturalist) ─────────────────────────────
const RADIUS_KM = 30;
async function getSeasonal(place, month) {
  const key = `${r2(place.lat)},${r2(place.lon)},${month}`, c = store.get(K.nat);
  if (c && c.key === key && Date.now() - c.at < 7 * 864e5) return c.list;
  const q = new URLSearchParams({ lat: r2(place.lat), lng: r2(place.lon), radius: RADIUS_KM, month, quality_grade: "research", per_page: 80, locale: "en" });
  const r = await fetch(`https://api.inaturalist.org/v1/observations/species_counts?${q}`).then((x) => { if (!x.ok) throw new Error("inat"); return x.json(); });
  const list = (r.results || []).filter((x) => x.taxon && x.taxon.name !== "Homo sapiens" && x.taxon.rank === "species").map((x) => ({
    id: x.taxon.id, count: x.count, sci: x.taxon.name, name: cap(x.taxon.preferred_common_name || x.taxon.name), group: x.taxon.iconic_taxon_name || "",
    wiki: x.taxon.wikipedia_url || "", photo: x.taxon.default_photo?.license_code ? { url: x.taxon.default_photo.square_url, by: x.taxon.default_photo.attribution } : null }));
  store.set(K.nat, { key, at: Date.now(), list });
  return list;
}
async function getRecent(place, todayISO) {
  const key = `${r2(place.lat)},${r2(place.lon)},${todayISO}`, c = store.get(K.recent);
  if (c && c.key === key && Date.now() - c.at < 3 * 3600e3) return c.list;
  const d1 = new Date(Date.parse(todayISO) - 7 * 864e5).toISOString().slice(0, 10);
  const q = new URLSearchParams({ lat: r2(place.lat), lng: r2(place.lon), radius: RADIUS_KM, d1, quality_grade: "research", photos: "true", per_page: 30, order_by: "observed_on", order: "desc", locale: "en" });
  const r = await fetch(`https://api.inaturalist.org/v1/observations?${q}`).then((x) => { if (!x.ok) throw new Error("inat"); return x.json(); });
  const seen = new Set(), list = [];
  for (const o of r.results || []) {
    const t = o.taxon; if (!t || t.name === "Homo sapiens" || seen.has(t.id)) continue;
    seen.add(t.id); list.push({ name: cap(t.preferred_common_name || t.name), sci: t.name, date: o.observed_on, url: `https://www.inaturalist.org/observations/${o.id}` });
    if (list.length >= 4) break;
  }
  store.set(K.recent, { key, at: Date.now(), list });
  return list;
}
// Three different species for the day: a plant, a bird and one other living thing, rotating daily.
function pickForDay(list, iso) {
  const n = dayNum(iso), withPhoto = list.filter((x) => x.photo), pool = withPhoto.length >= 6 ? withPhoto : list;
  const groups = [(x) => x.group === "Plantae", (x) => x.group === "Aves", (x) => !["Plantae", "Aves"].includes(x.group)];
  const out = [];
  for (const g of groups) { const g2 = pool.filter(g).slice(0, 25); if (g2.length) out.push(g2[(n * 7 + out.length * 3) % g2.length]); }
  for (let i = 0; out.length < 3 && i < pool.length; i++) { const x = pool[(n + i) % pool.length]; if (!out.includes(x)) out.push(x); }
  return out;
}

// ── Rendering ────────────────────────────────────────────────
let ctx = { today: () => "", track: () => {}, openSettings: () => {} };
const placeShort = (p) => (p?.name || "").split(",")[0];
function needPlace(box, what) {
  box.replaceChildren(el("p", { className: "fine" }, `Add your town in Settings to see ${what}.`),
    el("button", { type: "button", className: "share-btn", textContent: "📍 Choose my place", onclick: (e) => { e.preventDefault(); ctx.openSettings(); } }));
}
const note = (n) => el("div", { className: "nature-note" }, el("p", {}, el("b", { textContent: n.title + ". " }), n.text), link(n.src[1], `Source: ${n.src[0]} ↗`));

let wxSeq = 0;
async function renderWeather(iso) {
  const sec = $('[data-sec="weather"]'); if (!sec) return;
  sec.hidden = !weatherOn(); if (sec.hidden) return;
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

let natSeq = 0;
async function renderNature(iso) {
  const sec = $('[data-sec="nature"]'); if (!sec) return;
  sec.hidden = !natureOn(); if (sec.hidden) return;
  const place = getPlace(), lead = $("#natureLead"), body = $("#natureBody"), seq = ++natSeq;
  const moon = moonFor(iso), month = +iso.slice(5, 7);
  const notes = MOON_NOTES.filter((x) => x.on.includes(moon.key));
  const mn = notes[dayNum(iso) % notes.length];
  const moonBox = el("div", { className: "moon-box" }, el("p", { className: "moon-now", textContent: `${moon.icon} ${moon.name} tonight · ${moon.lit}% lit` }), note(mn));
  lead.textContent = place ? `${moon.icon} ${moon.name} · what's living around ${placeShort(place)} in ${MONTHS[month - 1]}` : `${moon.icon} ${moon.name} · how animals live by the moon`;
  if (!place) { const b = el("div"); needPlace(b, "the plants and animals around you"); body.replaceChildren(moonBox, b); return; }
  body.replaceChildren(moonBox, el("p", { className: "fine", textContent: `Looking for what's around ${placeShort(place)}…` }));
  const parts = [moonBox];
  // Weather-aware note (uses the cached forecast if there is one)
  try {
    const w = await getWeather(place), i = w.daily.time.indexOf(iso);
    if (i >= 0) {
      const cold = w.current_units?.temperature_2m === "°F" ? w.daily.temperature_2m_min[i] <= 39 : w.daily.temperature_2m_min[i] <= 4;
      if (isRain(w.daily.weather_code[i]) || (w.daily.precipitation_probability_max?.[i] ?? 0) >= 60) parts.push(note(WEATHER_NOTES.rain));
      else if (cold) parts.push(note(WEATHER_NOTES.cold));
    }
  } catch { /* weather is optional here */ }
  try {
    const list = await getSeasonal(place, month); if (seq !== natSeq) return;
    const picks = pickForDay(list, iso);
    if (picks.length) {
      const grid = el("div", { className: "species" });
      picks.forEach((s) => grid.append(el("div", { className: "sp" },
        s.photo ? el("img", { src: s.photo.url, alt: s.name, loading: "lazy", width: 64, height: 64, title: s.photo.by }) : el("span", { className: "sp-ph", textContent: s.group === "Plantae" ? "🌿" : s.group === "Aves" ? "🐦" : "🐾" }),
        el("div", {}, el("b", { textContent: s.name }), " ", el("i", { textContent: s.sci }),
          el("small", { textContent: `Spotted ${s.count.toLocaleString("en-GB")} times near here in ${MONTHS[month - 1]} (all years)` }),
          el("span", { className: "sp-links" }, link(`https://www.inaturalist.org/taxa/${s.id}`, "iNaturalist ↗"), s.wiki ? " · " : "", s.wiki ? link(s.wiki.replace(/^http:/, "https:"), "Wikipedia ↗") : "")))));
      parts.push(el("h3", { className: "nature-h", textContent: `In season around ${placeShort(place)}` }), grid);
    }
    if (iso === ctx.today()) {
      const recent = await getRecent(place, iso).catch(() => []); if (seq !== natSeq) return;
      if (recent.length) parts.push(el("h3", { className: "nature-h", textContent: "Spotted near you this week" }),
        el("ul", { className: "recent" }, ...recent.map((o) => el("li", {}, link(o.url, o.name), ` · ${new Date(o.date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`))));
    }
    parts.push(el("p", { className: "fine" }, "Sightings shared by naturalists on ",
      link(`https://www.inaturalist.org/observations?lat=${r2(place.lat)}&lng=${r2(place.lon)}&radius=${RADIUS_KM}&month=${month}&quality_grade=research`, "iNaturalist ↗"),
      ` within ${RADIUS_KM} km. Photos belong to their authors (hover or long-press for credit).`));
  } catch {
    parts.push(el("p", { className: "fine", textContent: "Couldn't load local wildlife just now. Try again later." }));
  }
  if (seq === natSeq) body.replaceChildren(...parts);
}

export function renderNearby(iso) { renderWeather(iso); renderNature(iso); }

// ── Settings: your place + section toggles ───────────────────
export function initNearby({ today, track, openSettings, rerender }) {
  ctx = { today, track: track || (() => {}), openSettings: openSettings || (() => {}) };
  const show = () => { const p = getPlace(); $("#placeNow").textContent = p ? `📍 ${p.name}` : "No place set yet."; $("#placeClear").hidden = !p; };
  const setPlace = (p) => { if (p) store.set(K.place, p); else store.del(K.place); store.del(K.wx); store.del(K.nat); store.del(K.recent); show(); rerender(); };
  $("#wxToggle").checked = weatherOn(); $("#natToggle").checked = natureOn();
  $("#wxToggle").onchange = () => { store.set(K.wxOn, $("#wxToggle").checked); ctx.track("weather_toggle", String($("#wxToggle").checked)); rerender(); };
  $("#natToggle").onchange = () => { store.set(K.natOn, $("#natToggle").checked); ctx.track("nature_toggle", String($("#natToggle").checked)); rerender(); };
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
      (pos) => { setPlace({ name: "My location", lat: r2(pos.coords.latitude), lon: r2(pos.coords.longitude), cc: "" }); ctx.track("place_set", "gps"); },
      () => { $("#placeNow").textContent = "Couldn't get your location. Type your town instead."; },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 3600e3 });
  };
  show();
}
export function refreshNearbySettings() {
  const p = getPlace();
  $("#placeNow").textContent = p ? `📍 ${p.name}` : "No place set yet."; $("#placeClear").hidden = !p;
  $("#wxToggle").checked = weatherOn(); $("#natToggle").checked = natureOn();
}
