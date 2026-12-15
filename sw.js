/* Guernsey Nursing Pre-Assessment – offline service worker */
var VERSION = 'gpa-v11';
var ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './privacy.html', './apple-touch-icon.png', './favicon.png', './icon-maskable-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // Pages: try network first so updates arrive, fall back to cached app offline.
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone(); var key = /\/privacy\.html$/.test(new URL(req.url).pathname) ? './privacy.html' : './index.html'; caches.open(VERSION).then(function (c) { c.put(key, copy); });
      return res;
    }).catch(function () {
      if (/\/privacy\.html$/.test(new URL(req.url).pathname)) return caches.match('./privacy.html');
      return caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
    }));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    return hit || fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    });
  }));
});
