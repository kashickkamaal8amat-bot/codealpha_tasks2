// this is a very basic service worker
// it saves our app files so the app still opens even with no internet

var CACHE_NAME = "quote-app-cache-v1";
var filesToCache = [
  "index.html",
  "manifest.json",
  "icon-192.png",
  "icon-512.png"
];



// when the service worker installs, save our files
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(filesToCache);
    })
  );
});

// when the app asks for a file, give it the saved version if we have one
self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then(function (response) {
      return response || fetch(event.request);
    })
  );
});
