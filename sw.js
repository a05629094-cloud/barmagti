/* شرح — service worker (الشبكة الأول، والكاش لو مفيش نت) */
const CACHE = 'sharh-v45';
const ASSETS = ['./', './index.html', './assets/lessons-js-a.js', './assets/lessons-js-b.js', './assets/lessons-js-c.js', './assets/lessons.js', './assets/lessons-python.js', './assets/studio.js', './assets/screens.css', './assets/qlessons.js', './assets/lesson-view.js', './vio-wave.png', './vio-read.png', './vio-celebrate.png', './vio-sleep.png', './vio-thumbsup.png', './vio-idea.png', './assets/screens.js', './assets/board.js', './assets/books.js', './assets/quiz-js.js', './assets/quiz-py.js', './assets/exams.js', './ali-logo.png', './apple-touch-icon.png', './favicon-32.png', './icon-192.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './manifest.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(resp => {
    const copy = resp.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    return resp;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
