/* 인터넷이 잠깐 끊겨도 화면은 열리게 하는 작은 도우미 (서버 주소 요청은 건드리지 않아요) */
var C = 'wj-v32';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) {
    return c.addAll(['./', 'index.html', 'style.css', 'art.js', 'catalog.js', 'themes.js', 'rooms.js', 'app.js', 'demo.js', 'audio.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png']);
  }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    var cp = r.clone();
    caches.open(C).then(function (c) { c.put(e.request, cp); });
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
