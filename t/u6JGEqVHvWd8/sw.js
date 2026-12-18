var C = 'sky-helper-v1';
self.addEventListener('install', function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.add('./'); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin !== location.origin && !/^(fonts\.(googleapis|gstatic)\.com|images\.unsplash\.com)$/.test(u.hostname)) return;
  e.respondWith(fetch(r).then(function (res) {
    if (res.ok || res.type === 'opaque') { var copy = res.clone(); caches.open(C).then(function (c) { c.put(r, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(r, {ignoreSearch: true}).then(function (hit) { return hit || (r.mode === 'navigate' ? caches.match('./') : Response.error()); });
  }));
});
