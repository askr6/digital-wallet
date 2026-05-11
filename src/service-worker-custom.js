// Intercepts GET /api/credentials for offline support

const CACHE_NAME = 'credential-cache-v1';
const API_URL = '/api/credentials';

// On install — cache the app shell
self.addEventListener('install', event => {
  self.skipWaiting();
});

// On activate — clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    )
  );
});

// On fetch — intercept /api/credentials
self.addEventListener('fetch', event => {
  if (!event.request.url.includes(API_URL)) return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        // Network success — clone and cache fresh response
        const cloned = response.clone();
        caches.open(CACHE_NAME).then(cache =>
          cache.put(event.request, cloned)
        );
        return response;
      })
      .catch(() => {
        // Offline — serve from Cache Storage
        return caches.match(event.request).then(cached => {
          if (cached) return cached;
          // Never cached before — return empty list
          return new Response(JSON.stringify([]), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          });
        });
      })
  );
});