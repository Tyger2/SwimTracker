const cachePrefix = "swim-tracker-";
const version = "v7"
const cacheName = `${cachePrefix}${version}`;
const appFiles = [
    "./index.html",
    "./pages/edit-workout.html",
    "./pages/edit-swim-set.html",
    "./js/index.js",
    "./js/edit-workout.js",
    "./js/edit-swim-set.js",
    "./js/classes/SwimSet.js",
    "./js/classes/Workout.js",
    "./js/classes/WrappingNumber.js",
    "./css/style.css",
    "./img/waterTile.jpg",
    "./img/favicon.ico",
    "./manifest.json",
    "./img/icon-192.png",
    "./img/icon-512.png",
    "./img/icon-180.png",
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

self.addEventListener("message", (event)=> {
    if (event.data === "GET_VERSION"){
        Event.ports[0]?.postMessage(version);
    }
});