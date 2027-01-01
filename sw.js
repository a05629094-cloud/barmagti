/* برمجها صح — service worker: صفحة HTML من الشبكة دايمًا، والملفات من الكاش مع تحديث في الخلفية */
const CACHE = 'sharh-v56';
const ASSETS = ['./', './index.html', './assets/lessons-js-a.js', './assets/lessons-js-b.js', './assets/lessons-js-c.js', './assets/lessons.js', './assets/lessons-python.js', './assets/studio.js', './assets/screens.css', './qlessons.js', './qlessons-py.js', './qlessons-book.js', './assets/lesson-view.js', './vio-wave.png', './vio-read.png', './vio-celebrate.png', './vio-sleep.png', './vio-thumbsup.png', './vio-idea.png', './assets/screens.js', './assets/board.js', './assets/books.js', './assets/quiz-js.js', './assets/quiz-py.js', './assets/exams.js', './ali-logo.png', './apple-touch-icon.png', './favicon-32.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './manifest.json', './icon-wird.png', './icon-derasaty.png', './icon-violingo.png', './icon-aslan.png', './icon-modaty.png', './icon-targemo.png', './icon-melfy.png', './icon-matbakhy.png', './icon-tamrini.png'];

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'skip-waiting') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const isHTML = req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') >= 0;
  if (isHTML) {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(resp => {
        const copy = resp.clone();
        caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(() => {});
        return resp;
      }).catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(resp => {
        if (resp && resp.ok) { const copy = resp.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
        return resp;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
