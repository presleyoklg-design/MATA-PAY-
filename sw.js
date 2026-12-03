const CACHE_NAME = "matapay-client-shell-v3";
const APP_SHELL = "./";

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.add(new Request(APP_SHELL, { cache: "reload" })))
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

  // Toujours demander la dernière page au réseau; le cache sert uniquement hors ligne.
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
  }
});