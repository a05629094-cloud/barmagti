const CACHE = 'barmagti-v1';
const ASSETS = ['./','./index.html','./teacher.html','./assets/style.css','./assets/lessons.js','./assets/core.js','./assets/app.js','./assets/teacher.js','./ali-logo.png','./icon-192.png','./icon-512.png','./vio1.webp','./manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(()=>self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
    const copy = resp.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(()=>{});
    return resp;
  }).catch(() => caches.match('./index.html'))));
});
