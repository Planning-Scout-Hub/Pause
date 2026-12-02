// ─────────────────────────────────────────────────────────────
//  On-device storage for things that can be big or must never be lost:
//    - handwritten page drafts (one per day)
//    - the "outbox": entries saved while offline, waiting to reach the journal
//  Uses IndexedDB (room for many handwritten pages). If the browser blocks
//  IndexedDB (some private modes), it falls back to localStorage.
//  Nothing here ever leaves the device on its own; app.js decides what to sync.
// ─────────────────────────────────────────────────────────────

const DB_NAME = "pauskit", DB_VERSION = 1;
let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    try {
      if (!("indexedDB" in self)) throw new Error("no indexedDB");
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
        if (!db.objectStoreNames.contains("outbox")) db.createObjectStore("outbox", { keyPath: "id" });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("indexedDB"));
      req.onblocked = () => reject(new Error("indexedDB blocked"));
    } catch (e) { reject(e); }
  }).catch(() => null); // null = use the localStorage fallback
  return dbPromise;
}

function run(store, mode, fn) {
  return openDB().then((db) => {
    if (!db) return undefined;
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, mode);
      const os = tx.objectStore(store);
      let result;
      const req = fn(os);
      if (req) req.onsuccess = () => { result = req.result; };
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error("aborted"));
    });
  });
}

// localStorage fallback (only used when IndexedDB is unavailable)
const LS = {
  get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }, // may throw when full: callers report it
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};
const LS_KV = "pk_kv_", LS_OUTBOX = "pk_outbox";

export const kv = {
  async get(key) {
    const db = await openDB();
    if (!db) return LS.get(LS_KV + key);
    return run("kv", "readonly", (os) => os.get(key));
  },
  async set(key, value) {
    const db = await openDB();
    if (!db) return LS.set(LS_KV + key, value);
    return run("kv", "readwrite", (os) => os.put(value, key));
  },
  async del(key) {
    const db = await openDB();
    if (!db) return LS.del(LS_KV + key);
    return run("kv", "readwrite", (os) => os.delete(key));
  },
  async keys(prefix = "") {
    const db = await openDB();
    if (!db) {
      const out = [];
      try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(LS_KV + prefix)) out.push(k.slice(LS_KV.length)); } } catch { /* ignore */ }
      return out;
    }
    const all = await run("kv", "readonly", (os) => os.getAllKeys());
    return (all || []).filter((k) => typeof k === "string" && k.startsWith(prefix));
  },
};

export const outbox = {
  async all() {
    const db = await openDB();
    if (!db) return LS.get(LS_OUTBOX) || [];
    return (await run("outbox", "readonly", (os) => os.getAll())) || [];
  },
  async put(item) {
    const db = await openDB();
    if (!db) { const list = (LS.get(LS_OUTBOX) || []).filter((x) => x.id !== item.id); list.push(item); return LS.set(LS_OUTBOX, list); }
    return run("outbox", "readwrite", (os) => os.put(item));
  },
  async del(id) {
    const db = await openDB();
    if (!db) return LS.set(LS_OUTBOX, (LS.get(LS_OUTBOX) || []).filter((x) => x.id !== id));
    return run("outbox", "readwrite", (os) => os.delete(id));
  },
};
