/* SteadySkies service worker — precache everything so the whole site
   (especially the Panic Kit) works in airplane mode. */
var CACHE = "steadyskies-v1";

var ASSETS = [
  "./",
  "index.html",
  "flight-plan.html",
  "turbulence.html",
  "panic-kit.html",
  "sounds.html",
  "course.html",
  "quiz.html",
  "experts.html",
  "exposure.html",
  "community.html",
  "relax.html",
  "css/styles.css",
  "js/main.js",
  "js/audio.js",
  "js/breathing.js",
  "js/quiz.js",
  "js/flight-plan.js",
  "js/turbulence.js",
  "js/panic-kit.js",
  "js/sounds.js",
  "js/course.js",
  "js/experts.js",
  "js/exposure.js",
  "js/community.js",
  "js/relax.js",
  "icon.svg",
  "manifest.webmanifest"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Cache-first for same-origin GETs; refresh cache in the background. */
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(e.request).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(e.request, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
