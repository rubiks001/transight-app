// Shows our own page when there is no internet. Everything else always comes fresh from the site.
const NAME = 'offline-6', FILES = ['offline.html', 'base.css', 'theme.js', 'eye.js', 'img/manrope.woff2', 'img/icon.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.includes('/downloads/')) return;
  // Pages are always checked with the site. Otherwise the browser shows its own ten-minute-old copy and nobody learns they're offline.
  e.respondWith((e.request.mode === 'navigate' ? fetch(e.request, { cache: 'no-cache' }) : fetch(e.request)).catch(async () => {
    const c = await caches.open(NAME);
    return (await c.match(e.request)) ?? (e.request.mode === 'navigate' ? await c.match('offline.html') : Response.error());
  }));
});
