const CACHE = 'cth-v3';
const ASSETS = ['./index.html', './manifest.json', './icon-192.png', './icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request).catch(() => cached)));
});

let scheduledTimer = null;
self.addEventListener('message', e => {
  if (!e.data) return;
  if (e.data.type === 'CANCEL') { if (scheduledTimer) { clearTimeout(scheduledTimer); scheduledTimer = null; } return; }
  if (e.data.type === 'SCHEDULE') {
    if (scheduledTimer) { clearTimeout(scheduledTimer); scheduledTimer = null; }
    const delay = e.data.fireAt - Date.now();
    if (delay < 0) return;
    scheduledTimer = setTimeout(() => {
      self.registration.showNotification(e.data.title, {
        body: e.data.body, icon: './icon-192.png', badge: './icon-192.png',
        vibrate: [200, 100, 200], tag: 'turno-promemoria', renotify: true
      });
      scheduledTimer = null;
    }, delay);
    return;
  }
  if (e.data.type === 'SHOW') {
    self.registration.showNotification(e.data.title, {
      body: e.data.body, icon: './icon-192.png', badge: './icon-192.png',
      vibrate: [100, 50, 100], tag: 'turno-query', renotify: true
    });
  }
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      if (list.length) return list[0].focus();
      return clients.openWindow('./index.html');
    })
  );
});
