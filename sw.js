/* Offline cache for the board. Network first, cache as fallback,
   so edits show up as soon as you are online. Bump VERSION to clear old caches.
   It is installed only from the board, so only after the password. It never
   caches a redirect or a refused file (the lock answers those). */
var VERSION = "board-v14";
var ASSETS = ["./", "index.html", "css/style.css", "js/content.js", "js/art.js", "js/rumi.js", "js/sound.js", "js/app.js", "sounds/car.mp3", "sounds/happy.mp3",
  "lock.html", "css/lock.css", "js/intro-content.js", "js/lock.js"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.indexOf("/api/") === 0) return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      if (res.ok && !res.redirected && res.type === "basic") {
        var copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match("index.html"); });
    })
  );
});
