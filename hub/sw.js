/* Nimitr app service worker: makes the hub installable, shows alert
   notifications and opens the alerts screen when one is tapped.
   Web Push (alerts while the app is fully closed) plugs in here later. */
const SHELL = 'nimitr-shell-v1';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(['/hub/', '/hub/icon-192.png'])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== SHELL).map((k) => caches.delete(k)))));
  self.clients.claim();
});
// network first for the page so updates show immediately; never cache API or snapshots
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.pathname.startsWith('/api/') || url.pathname.startsWith('/snaps/')) return;
  if (url.pathname === '/hub/' || url.pathname === '/hub/index.html') {
    e.respondWith(fetch(e.request).catch(() => caches.match('/hub/')));
  }
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const hub = all.find((c) => new URL(c.url).pathname.startsWith('/hub'));
    if (hub) { await hub.focus(); hub.postMessage({ type: 'open-alerts' }); return; }
    await self.clients.openWindow('/hub/#alerts');
  })());
});
// future: self.addEventListener('push', ...) for alerts while the app is closed
