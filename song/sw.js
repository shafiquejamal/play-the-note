// Published as sw.js beside each page, so it opens without internet after the first visit.
// Uses the newest page when online and the saved copy when not. Each page is saved under its own address,
// because the copy at the top of the site also sees visits to pages in folders below it.
const CACHE = "play-the-note";
const pageOf = (url) => url.split(/[?#]/)[0];
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.add("./")));
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  const page = pageOf(e.request.url);
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(page, copy))); }
    return r;
  }).catch(async () => (await caches.match(page)) || Response.error()));
});
