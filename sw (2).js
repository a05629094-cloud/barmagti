/* برمجتي — service worker (الشبكة الأول، والكاش لو مفيش نت) */
const CACHE = 'barmagti-v2';
const ASSETS = ['./','./index.html','./teacher.html','./assets/style.css','./assets/lessons.js','./assets/core.js','./assets/app.js','./assets/teacher.js','./ali-logo.png','./icon-192.png','./icon-512.png','./vio1.webp','./manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(resp => {
      const copy = resp.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return resp;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
