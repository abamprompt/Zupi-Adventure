// ZUPI Adventure - basic service worker, needed only so the game can be installed as an app.
// It caches nothing (no offline mode): every request goes to the network exactly as before.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
// A fetch listener is kept for browsers that still require one before offering "Install".
// It does not call respondWith, so the browser handles every request normally.
self.addEventListener("fetch", () => {});
