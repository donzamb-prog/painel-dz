const CACHE_NAME = "dz-gestao-cache-v4";
const ASSETS = ["./", "./index.html", "./style.css", "./app.js", "./manifest.json", "./robots.txt"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
});

self.addEventListener("fetch", e => {
  // Não intercepta chamadas externas da API do Google Apps Script
  if (e.request.url.includes("script.google.com")) return;
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
