// BronchoTrainer service worker. Template: vite.config.ts fills in the version and file list at build time.
//  - app shell (html, js, css, icons): precached on install, cache-first (index.html is network-first)
//  - /cases/*: cached on first use. index.json, case.json and tree.json are network-first (cache fallback); big files are cache-first
//    and never precached. The cache name carries a hash of the published case files, so changed data starts a fresh cache.
const VERSION = "8de602480357";
const PRECACHE = ["./","assets/index-0VM1UcEu.css","assets/index-D-Guc9RI.js","credits.html","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","index.html","manifest.webmanifest"];
const SHELL = `bt-shell-${VERSION}`;
const CASES = `bt-cases-d985867700f1`;
const scope = self.registration.scope;
const abs = (p) => new URL(p, scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((c) => c.addAll(PRECACHE.map(abs)))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => ((k.startsWith("bt-shell-") && k !== SHELL) || (k.startsWith("bt-cases-") && k !== CASES))).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && res.status === 200) cache.put(req, res.clone()).catch(() => {});
  return res;
}

// Network-first fetches revalidate with the server ("no-cache"): GitHub Pages lets browsers keep files for
// 10 minutes, which would otherwise serve a stale case list or tree right after a deploy.
async function networkFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(req.url, { cache: "no-cache" });
    if (res.ok && res.status === 200) cache.put(req, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    const hit = await cache.match(req);
    if (hit) return hit;
    throw err;
  }
}

async function networkFirstPage(req) {
  const cache = await caches.open(SHELL);
  try {
    const res = await fetch(req.url, { cache: "no-cache", credentials: "same-origin" });
    if (res.ok) cache.put(abs("index.html"), res.clone()).catch(() => {});
    return res;
  } catch (err) {
    const hit = (await cache.match(abs("index.html"))) || (await cache.match(abs("./")));
    if (hit) return hit;
    throw err;
  }
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(scope)) return;
  if (["planner/", "ebus/"].some((p) => url.href.startsWith(abs(p)))) return; // the other apps ship in these folders: not ours to cache
  if (req.headers.has("range")) return; // let the network handle partial requests
  if (url.href.split(/[?#]/)[0] === abs("credits.html")) {
    event.respondWith(cacheFirst(req, SHELL)); // its own page: must not replace the cached index.html
  } else if (req.mode === "navigate") {
    event.respondWith(networkFirstPage(req));
  } else if (url.pathname.includes("/cases/")) {
    const small = /\/(index|case|tree)\.json$/.test(url.pathname);
    event.respondWith(small ? networkFirst(req, CASES) : cacheFirst(req, CASES));
  } else {
    event.respondWith(cacheFirst(req, SHELL));
  }
});
