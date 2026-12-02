// ─────────────────────────────────────────────────────────────
//  PausKIT notebook: a lined paper page you write on by hand
//  (finger, stylus / Apple Pencil, or mouse).
//
//  Handwriting is stored as vector strokes, not as a picture, so a page is small
//  (typically 5–60 KB), stays sharp on every screen, and looks the same on a phone,
//  a tablet or a computer: every position is measured on a page 1000 units wide.
//
//  Stored format (a string): {"v":1,"h":<page height>,"s":[[colour, size, stylus 0/1, x0, y0, p0, dx1, dy1, dp1, …], …]}
//    x and y are in half units, p (pen pressure) in twentieths; after the first point,
//    each point is stored as the difference from the previous one (smaller numbers).
// ─────────────────────────────────────────────────────────────

export const PAGE_W = 1000;      // logical page width
export const LINE = 76;          // distance between ruled lines (about 30 px on a phone, 50 px on a tablet)
export const TOP = 110;          // first ruled line
export const MARGIN_X = 90;      // red margin line
const START_H = TOP + LINE * 20; // a fresh page has 20 lines
const GROW = LINE * 8;           // paper added when you write near the bottom
const MAX_H = 6000;              // about 92 lines: plenty for one day
export const COLORS = ["#2E3A59", "#8B3A17", "#6B7A3A"];
const COLOR_NAMES = ["Ink blue", "Brown", "Green"];
const SIZES = [3.6, 6.2];        // fine, bold (page units)
const PAPER = "#FFFDF7", RULE = "#DCE6EE", MARGIN = "#E9A8A0";

// ── Encoding ─────────────────────────────────────────────────
export function encodeInk(page) {
  if (!page || !page.strokes.length) return null;
  const s = page.strokes.map((st) => {
    const out = [st.c, st.s, st.pen ? 1 : 0];
    let px = 0, py = 0, pp = 0;
    for (let i = 0; i < st.pts.length; i += 3) {
      const x = Math.round(st.pts[i] * 2), y = Math.round(st.pts[i + 1] * 2), p = Math.round(st.pts[i + 2] * 20);
      if (i === 0) out.push(x, y, p); else out.push(x - px, y - py, p - pp);
      px = x; py = y; pp = p;
    }
    return out;
  });
  return JSON.stringify({ v: 1, h: Math.round(page.h), s });
}

export function decodeInk(str) {
  const page = { h: START_H, strokes: [] };
  if (!str) return page;
  try {
    const d = typeof str === "string" ? JSON.parse(str) : str;
    page.h = Math.min(MAX_H, Math.max(START_H, +d.h || START_H));
    for (const a of d.s || []) {
      if (!Array.isArray(a) || a.length < 6) continue;
      const st = { c: Math.abs(a[0] | 0) % COLORS.length, s: Math.abs(a[1] | 0) % SIZES.length, pen: a[2] === 1, pts: [] };
      let x = 0, y = 0, p = 0;
      for (let i = 3; i + 2 < a.length; i += 3) {
        if (i === 3) { x = a[i]; y = a[i + 1]; p = a[i + 2]; } else { x += a[i]; y += a[i + 1]; p += a[i + 2]; }
        st.pts.push(x / 2, y / 2, Math.max(0, Math.min(1, p / 20)));
      }
      if (st.pts.length) { bbox(st); page.strokes.push(st); }
    }
  } catch { /* unreadable: start a clean page rather than crash */ }
  return page;
}

function bbox(st) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < st.pts.length; i += 3) { const x = st.pts[i], y = st.pts[i + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  st.box = [x0, y0, x1, y1];
}

// ── Drawing ──────────────────────────────────────────────────
function width(st, p) { return SIZES[st.s] * (st.pen ? 0.45 + p * 1.1 : 1); }

export function drawPaper(ctx, h, from = 0, to = h) {
  ctx.fillStyle = PAPER; ctx.fillRect(0, from, PAGE_W, to - from);
  ctx.strokeStyle = RULE; ctx.lineWidth = 2;
  for (let y = TOP; y < to; y += LINE) { if (y < from - 2) continue; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(PAGE_W, y); ctx.stroke(); }
  ctx.strokeStyle = MARGIN; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(MARGIN_X, from); ctx.lineTo(MARGIN_X, to); ctx.stroke();
}

// Draws segment number k of a stroke (k = 1 … n-1), plus the end piece when last is true.
// Each segment is a smooth curve through the midpoints, so lines look like real ink, not zigzags.
function drawSegment(ctx, st, k, last) {
  const P = st.pts, n = P.length / 3;
  ctx.strokeStyle = COLORS[st.c]; ctx.lineCap = "round"; ctx.lineJoin = "round";
  const pt = (i) => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]];
  if (n === 1) {
    const [x, y, p] = pt(0);
    ctx.fillStyle = COLORS[st.c]; ctx.beginPath(); ctx.arc(x, y, width(st, p) / 2, 0, Math.PI * 2); ctx.fill();
    return;
  }
  const mid = (i) => { const a = pt(i), b = pt(i + 1); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  if (k >= 1 && k <= n - 2) {
    const start = k === 1 ? pt(0) : mid(k - 1), c = pt(k), end = mid(k);
    ctx.lineWidth = width(st, c[2]);
    ctx.beginPath(); ctx.moveTo(start[0], start[1]); ctx.quadraticCurveTo(c[0], c[1], end[0], end[1]); ctx.stroke();
  }
  if (last) {
    const start = n === 2 ? pt(0) : mid(n - 2), end = pt(n - 1);
    ctx.lineWidth = width(st, end[2]);
    ctx.beginPath(); ctx.moveTo(start[0], start[1]); ctx.lineTo(end[0], end[1]); ctx.stroke();
  }
}

export function drawStroke(ctx, st) {
  const n = st.pts.length / 3;
  if (n === 1) return drawSegment(ctx, st, 0, true);
  for (let k = 1; k <= n - 2; k++) drawSegment(ctx, st, k, false);
  drawSegment(ctx, st, 0, true);
}

// A finished page as a picture (for "My journal"): cropped to where the writing ends
export function inkCanvas(str, cssWidth) {
  const page = decodeInk(str);
  const bottom = page.strokes.reduce((m, st) => Math.max(m, st.box[3]), 0);
  const h = Math.min(page.h, Math.max(TOP + LINE * 3, Math.ceil((bottom - TOP) / LINE + 1.5) * LINE + TOP));
  const dpr = Math.min(2, self.devicePixelRatio || 1), scale = cssWidth / PAGE_W;
  const cv = document.createElement("canvas");
  cv.width = Math.round(cssWidth * dpr); cv.height = Math.round(h * scale * dpr);
  cv.style.width = cssWidth + "px"; cv.style.height = Math.round(h * scale) + "px";
  cv.className = "ink-thumb";
  cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "Handwritten page");
  const ctx = cv.getContext("2d");
  ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
  drawPaper(ctx, h);
  page.strokes.forEach((st) => drawStroke(ctx, st));
  return cv;
}

export const hasInk = (str) => !!str && decodeInk(str).strokes.length > 0;

// ── The writing pad ──────────────────────────────────────────
export class InkPad {
  constructor(host, { onChange } = {}) {
    this.host = host;
    this.onChange = onChange || (() => {});
    this.page = decodeInk(null);
    this.undoStack = []; this.redoStack = [];
    this.color = 0; this.size = 0; this.tool = "pen";
    this.enabled = true; this.active = null; this.penSeen = false;
    try { this.penSeen = localStorage.getItem("pk_pen") === "1"; this.fingerDraws = localStorage.getItem("pk_finger") !== "scroll"; } catch { this.fingerDraws = true; }
    this.build();
  }

  build() {
    const h = this.host;
    h.innerHTML = "";
    const bar = document.createElement("div");
    bar.className = "ink-tools"; bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "Handwriting tools");
    const btn = (label, title, fn, cls = "") => { const b = document.createElement("button"); b.type = "button"; b.className = "ink-btn " + cls; b.innerHTML = label; b.title = title; b.setAttribute("aria-label", title); b.onclick = fn; bar.append(b); return b; };
    this.colorBtns = COLORS.map((c, i) => { const b = btn(`<span class="dot" style="background:${c}"></span>`, COLOR_NAMES[i], () => { this.color = i; this.tool = "pen"; this.sync(); }, "color"); return b; });
    this.sizeBtn = btn("", "Pen size", () => { this.size = this.size ? 0 : 1; this.tool = "pen"; this.sync(); });
    this.eraserBtn = btn("Eraser", "Eraser: tap or rub over a line to remove it", () => { this.tool = this.tool === "eraser" ? "pen" : "eraser"; this.sync(); });
    this.undoBtn = btn("↶", "Undo", () => this.undo());
    this.redoBtn = btn("↷", "Redo", () => this.redo());
    this.fingerBtn = btn("", "Choose what your finger does on the page", () => { this.fingerDraws = !this.fingerDraws; try { localStorage.setItem("pk_finger", this.fingerDraws ? "draw" : "scroll"); } catch { /* ignore */ } this.sync(); }, "finger");
    this.clearBtn = btn("Clear", "Clear the page", () => this.askClear(), "clear");
    this.fingerBtn.hidden = !(self.matchMedia?.("(pointer: coarse)").matches || navigator.maxTouchPoints > 0);

    const wrap = document.createElement("div");
    wrap.className = "ink-paper";
    const cv = document.createElement("canvas");
    cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "Handwriting page: write with your finger, a stylus or the mouse");
    const hint = document.createElement("div");
    hint.className = "ink-hint"; hint.setAttribute("aria-hidden", "true");
    wrap.append(cv, hint);
    h.append(bar, wrap);
    this.canvas = cv; this.wrap = wrap; this.hint = hint;
    this.ctx = cv.getContext("2d");

    cv.addEventListener("pointerdown", (e) => this.down(e));
    cv.addEventListener("pointermove", (e) => this.move(e));
    cv.addEventListener("pointerup", (e) => this.up(e));
    cv.addEventListener("pointercancel", (e) => this.up(e, true));
    // A stylus should never scroll the page, even when fingers are allowed to (iPad + Apple Pencil, Android pens)
    const stopPenScroll = (e) => { const t = e.touches && e.touches[0]; if (this.enabled && ((this.active && this.active.type === "pen") || (t && t.touchType === "stylus"))) e.preventDefault(); };
    cv.addEventListener("touchstart", stopPenScroll, { passive: false });
    cv.addEventListener("touchmove", stopPenScroll, { passive: false });
    cv.addEventListener("contextmenu", (e) => e.preventDefault());

    if ("ResizeObserver" in self) new ResizeObserver(() => this.resize()).observe(wrap);
    else addEventListener("resize", () => this.resize());
    this.resize();
    this.sync();
  }

  // Which tool is lit, what fingers do, undo availability
  sync() {
    this.colorBtns.forEach((b, i) => b.classList.toggle("on", this.tool === "pen" && this.color === i));
    this.sizeBtn.textContent = this.size ? "Bold" : "Fine";
    this.sizeBtn.classList.toggle("on", false);
    this.eraserBtn.classList.toggle("on", this.tool === "eraser");
    this.undoBtn.disabled = !this.enabled || !this.undoStack.length;
    this.redoBtn.disabled = !this.enabled || !this.redoStack.length;
    this.clearBtn.disabled = !this.enabled || !this.page.strokes.length;
    const fingerScroll = this.penSeen || !this.fingerDraws;
    this.fingerBtn.textContent = fingerScroll ? "✋ Finger scrolls" : "☝ Finger writes";
    this.fingerBtn.title = fingerScroll ? "Your finger scrolls the page (use a stylus to write). Tap to write with your finger." : "Your finger writes on the page. Tap to scroll with your finger instead.";
    if (this.penSeen) this.fingerBtn.hidden = true;
    this.canvas.style.touchAction = this.enabled && !fingerScroll ? "none" : "pan-y";
    this.canvas.style.cursor = !this.enabled ? "default" : this.tool === "eraser" ? "cell" : "crosshair";
    this.hint.hidden = !!this.page.strokes.length;
    this.host.classList.toggle("disabled", !this.enabled);
    this.host.classList.toggle("erasing", this.tool === "eraser");
  }

  setHint(text) { this.hint.textContent = text; }

  load(str) {
    this.page = decodeInk(str);
    this.undoStack = []; this.redoStack = []; this.active = null;
    this.resize(true);
    this.sync();
  }
  get value() { return encodeInk(this.page); }
  isEmpty() { return !this.page.strokes.length; }
  setEnabled(on) { this.enabled = on; if (!on) this.active = null; this.sync(); }

  resize(force = false) {
    const w = this.wrap.clientWidth;
    if (!w) return;
    const dpr = Math.min(3, self.devicePixelRatio || 1);
    const scale = w / PAGE_W, cssH = Math.round(this.page.h * scale);
    if (!force && this.scale === scale && this.cssH === cssH && this.dpr === dpr) return;
    this.scale = scale; this.cssH = cssH; this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(cssH * dpr);
    this.canvas.style.height = cssH + "px";
    this.hint.style.top = Math.round((TOP - LINE * 0.78) * scale) + "px";
    this.hint.style.left = Math.round((MARGIN_X + 16) * scale) + "px";
    this.hint.style.fontSize = Math.max(14, Math.round(LINE * 0.5 * scale)) + "px";
    this.redraw();
  }

  redraw() {
    const c = this.ctx;
    c.setTransform(this.dpr * this.scale, 0, 0, this.dpr * this.scale, 0, 0);
    drawPaper(c, this.page.h);
    this.page.strokes.forEach((st) => drawStroke(c, st));
  }

  pos(e) {
    const r = this.canvas.getBoundingClientRect();
    return [(e.clientX - r.left) / this.scale, (e.clientY - r.top) / this.scale];
  }

  down(e) {
    if (!this.enabled || this.active) return;
    if (e.pointerType === "pen" && !this.penSeen) { this.penSeen = true; try { localStorage.setItem("pk_pen", "1"); } catch { /* ignore */ } this.sync(); }
    if (e.pointerType === "touch" && (this.penSeen || !this.fingerDraws)) return; // fingers scroll; a resting palm doesn't draw
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    try { this.canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    const penEraser = e.pointerType === "pen" && (e.button === 5 || (e.buttons & 32));
    this.active = { id: e.pointerId, type: e.pointerType, erase: this.tool === "eraser" || penEraser, removed: [] };
    const [x, y] = this.pos(e);
    if (this.active.erase) { this.eraseAt(x, y); return; }
    const st = { c: this.color, s: this.size, pen: e.pointerType === "pen", pts: [] };
    this.active.stroke = st;
    this.addPoint(st, x, y, e);
  }

  addPoint(st, x, y, e) {
    x = Math.max(0, Math.min(PAGE_W, x)); y = Math.max(0, Math.min(this.page.h, y));
    const n = st.pts.length;
    if (n) { const dx = x - st.pts[n - 3], dy = y - st.pts[n - 2]; if (dx * dx + dy * dy < 0.8) return; }
    const p = e.pointerType === "pen" ? (e.pressure > 0 ? e.pressure : 0.5) : 0.5;
    st.pts.push(Math.round(x * 2) / 2, Math.round(y * 2) / 2, Math.round(p * 20) / 20);
    const k = st.pts.length / 3 - 2; // the segment that can now be drawn
    if (k >= 1) drawSegment(this.ctx, st, k, false);
  }

  move(e) {
    const a = this.active;
    if (!a || e.pointerId !== a.id) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    for (const ev of evs.length ? evs : [e]) {
      const [x, y] = this.pos(ev);
      if (a.erase) this.eraseAt(x, y); else this.addPoint(a.stroke, x, y, ev);
    }
  }

  up(e, cancelled = false) {
    const a = this.active;
    if (!a || e.pointerId !== a.id) return;
    this.active = null;
    if (a.erase) {
      if (a.removed.length) { this.undoStack.push({ erase: a.removed }); this.redoStack = []; this.changed(); }
      return;
    }
    const st = a.stroke;
    if (cancelled && st.pts.length <= 3) { this.redraw(); return; } // the browser took over (e.g. to scroll)
    drawSegment(this.ctx, st, 0, true);
    bbox(st);
    this.page.strokes.push(st);
    this.undoStack.push({ add: st }); this.redoStack = [];
    if (st.box[3] > this.page.h - LINE * 3 && this.page.h < MAX_H) { this.page.h = Math.min(MAX_H, this.page.h + GROW); this.resize(true); }
    this.changed();
  }

  // Removes every line the eraser touches (whole strokes: quick and predictable)
  eraseAt(x, y) {
    const R = 14, R2 = R * R, list = this.page.strokes;
    let hit = false;
    for (let i = list.length - 1; i >= 0; i--) {
      const st = list[i], b = st.box;
      if (x < b[0] - R || x > b[2] + R || y < b[1] - R || y > b[3] + R) continue;
      const P = st.pts;
      let near = false;
      for (let j = 0; j < P.length && !near; j += 3) {
        const ax = P[j], ay = P[j + 1];
        const bx = j + 3 < P.length ? P[j + 3] : ax, by = j + 3 < P.length ? P[j + 4] : ay;
        const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
        const t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0;
        const ex = ax + t * dx - x, ey = ay + t * dy - y;
        if (ex * ex + ey * ey <= R2) near = true;
      }
      if (near) { this.active.removed.push({ i, st }); list.splice(i, 1); hit = true; }
    }
    if (hit) this.redraw();
  }

  undo() {
    const a = this.undoStack.pop();
    if (!a) return;
    const list = this.page.strokes;
    if (a.add) { const i = list.lastIndexOf(a.add); if (i >= 0) list.splice(i, 1); }
    else if (a.erase) [...a.erase].reverse().forEach(({ i, st }) => list.splice(Math.min(i, list.length), 0, st));
    else if (a.clear) list.push(...a.clear);
    this.redoStack.push(a);
    this.redraw(); this.changed();
  }

  redo() {
    const a = this.redoStack.pop();
    if (!a) return;
    const list = this.page.strokes;
    if (a.add) list.push(a.add);
    else if (a.erase) a.erase.forEach(({ st }) => { const i = list.indexOf(st); if (i >= 0) list.splice(i, 1); });
    else if (a.clear) list.length = 0;
    this.undoStack.push(a);
    this.redraw(); this.changed();
  }

  askClear() {
    const b = this.clearBtn;
    if (!this.page.strokes.length) return;
    if (!b.classList.contains("confirm")) {
      b.classList.add("confirm"); b.textContent = "Tap again to clear";
      clearTimeout(this.clearTimer);
      this.clearTimer = setTimeout(() => { b.classList.remove("confirm"); b.textContent = "Clear"; }, 3000);
      return;
    }
    b.classList.remove("confirm"); b.textContent = "Clear";
    const old = this.page.strokes.slice();
    this.page.strokes.length = 0;
    this.undoStack.push({ clear: old }); this.redoStack = [];
    this.redraw(); this.changed();
  }

  changed() { this.sync(); this.onChange(this.value); }
}
