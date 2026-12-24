// Keeps a copy of MyLife on the device so it opens without internet.
const C = 'mylife-1.1.0-da70054a2d'; const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mylife-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.open(C).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
self.addEventListener('notificationclick', e => { e.notification.close(); const go = e.notification.data || '#home'; e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus().then(w => w.postMessage({ go })) : self.clients.openWindow('./' + go))); });
