const CACHE_NAME = 'cuadra-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/logo.png' // Add your main CSS/JS files here too
];

// Install the Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Activate and clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker activated');
});

// Fetching strategy: Network first, then Cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});
