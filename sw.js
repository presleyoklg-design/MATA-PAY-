const CACHE_NAME = "matapay-client-shell-v15";
const APP_SHELL = "./";
const CORE_ASSETS = [
  "./",
  "./manifest.webmanifest",
  "./matapay-icon.svg?v=20261216",
  "./matapay-icon-maskable.svg?v=20261216",
  "./matapay-logo.png",
  "./assets/js/app.js",
  "./assets/js/credit.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS.map(url => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith("matapay-client-") && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  // Ne jamais mettre en cache les API, les requêtes non-GET ou les autres domaines.
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request, { cache: "no-store" })
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then(cache => cache.put(APP_SHELL, copy))
            );
          }
          return response;
        })
        .catch(() => caches.match(APP_SHELL))
    );
    return;
  }

  // Cache-first pour les ressources statiques déjà consultées, avec mise à jour en arrière-plan.
  event.respondWith(
    caches.match(request).then(cached => {
      const networkUpdate = fetch(request)
        .then(response => {
          if (response.ok && response.type === "basic") {
            const copy = response.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then(cache => cache.put(request, copy))
            );
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkUpdate;
    })
  );
});
