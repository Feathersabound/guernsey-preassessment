/* Guernsey Nursing Pre-Assessment – offline service worker */
var VERSION = 'gpa-v13';
var ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './privacy.html', './apple-touch-icon.png', './favicon.png', './icon-maskable-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ASSETS); }));
});

self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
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
    // Pinned version: serve from this version's cache first, never silently overwrite active app files.
    var key = /\/privacy\.html$/.test(new URL(req.url).pathname) ? './privacy.html' : './index.html';
    e.respondWith(caches.open(VERSION).then(function (c) {
      return c.match(key).then(function (hit) {
        return hit || c.match('./').then(function (r) { return r || fetch(req); });
      });
    }));
    return;
  }
  e.respondWith(caches.open(VERSION).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); c.put(req, copy); }
        return res;
      });
    });
  }));
});
