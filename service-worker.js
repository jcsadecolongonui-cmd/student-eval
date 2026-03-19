self.addEventListener("install", function(e) {
    e.waitUntil (
        caches.open("survey-cache").then(function(cache) {
            return cache.addAll (
            );
        })
    );
});

self.addEventListener("fetch", function(e) {
    e.respondwith (
        caches.match(e.resquest).then(function(response) {
            return response || fetch(e.resquest);
        })
    );
});