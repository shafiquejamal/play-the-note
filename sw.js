// Published as sw.js beside the Play the Note page, so it opens without internet after the first visit.
// Uses the newest page when online and the saved copy when not.
const CACHE = "play-the-note";
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.add("./")));
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put("./", copy))); }
    return r;
  }).catch(() => caches.match("./")));
});
