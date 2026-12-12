/* Green Frog Kids - simple offline cache (PWA) */
const CACHE = "gfk-v1";
const CORE = [
  "./",
  "./index.html",
  "./english.html",
  "./tiny.html",
  "./blocks.html",
  "./python.html",
  "./js.html",
  "./obby.html",
  "./guide.html",
  "./scratch.html",
  "./styles.css",
  "./app.js",
  "./content.js",
  "./english.js",
  "./english-content.js",
  "./tiny.js",
  "./tiny-content.js",
  "./scratch.js",
  "./scratch-content.js",
  "./support.js",
  "./talk-data.js",
  "./manifest.webmanifest",
  "./assets/mascot.svg",
  "./assets/hero-critters.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
