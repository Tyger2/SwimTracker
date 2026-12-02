const cachePrefix = "swim-tracker-";
const cacheName = `${cachePrefix}v1`;
const appFiles = [
    "./index.html",
    "./edit-workout.html",
    "./edit-swim-set.html",
    "./index.js",
    "./edit-workout.js",
    "./edit-swim-set.js",
    "./SwimSet.js",
    "./Workout.js",
    "./WrappingNumber.js",
    "./style.css",
    "./waterTile.jpg",
    "./favicon.ico",
    "./manifest.webmanifest",
    "./icon-192.png",
    "./icon-512.png",
    "./icon-180.png",
];

const homeUrl = new URL("./index.html", self.registration.scope).href;
const appUrls = new Set(appFiles.map((file) => new URL(file, self.registration.scope).href));

self.addEventListener("install", (event) => {
    event.waitUntil(caches.open(cacheName).then((cache) =>
        cache.addAll(appFiles.map((file) => new Request(
            new URL(file, self.registration.scope),
            { cache: "reload" }
        )))
    ));
});

self.addEventListener("activate", (event) => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.filter((key) =>
            key.startsWith(cachePrefix) && key !== cacheName
        ).map((key) => caches.delete(key)));
        await self.clients.claim();
    })());
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;

    const url = event.request.mode === "navigate" &&
        event.request.url === self.registration.scope
        ? homeUrl
        : event.request.url;

    if (!appUrls.has(url)) return;

    event.respondWith((async () => {
        const cache = await caches.open(cacheName);
        return (await cache.match(url)) ?? fetch(event.request);
    })());
});
