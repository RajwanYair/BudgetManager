/* Service Worker — BudgetManager */
const CACHE_NAME = 'budget-v0.1.0';
const APP_SHELL = [
    '/BudgetManager/',
    '/BudgetManager/index.html',
    '/BudgetManager/manifest.json',
];

self.addEventListener('install', (/** @type {ExtendableEvent} */ e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)),
    );
    self.skipWaiting();
});

self.addEventListener('activate', (/** @type {ExtendableEvent} */ e) => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)),
            ),
        ),
    );
    self.clients.claim();
});

self.addEventListener('fetch', (/** @type {FetchEvent} */ e) => {
    e.respondWith(
        caches.match(e.request).then(cached => cached || fetch(e.request)),
    );
});
