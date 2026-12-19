"use strict";

const CACHE_NAME = "unimate-ai-pro-v3-core-1";

const APP_SHELL = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./universities.js",
    "./manifest.webmanifest",
    "./icon.svg"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(names => Promise.all(
                names
                    .filter(name =>
                        name.startsWith("unimate-ai-pro-") &&
                        name !== CACHE_NAME
                    )
                    .map(name => caches.delete(name))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    const request = event.request;

    if (request.method !== "GET") return;

    const url = new URL(request.url);

    if (url.origin !== self.location.origin) return;

    const allowed = APP_SHELL.some(path => {
        const asset = new URL(path, self.registration.scope);

        return asset.pathname === url.pathname;
    });

    if (!allowed) return;

    event.respondWith(
        caches.match(request).then(cached => {
            if (cached) return cached;

            return fetch(request)
                .then(response => {
                    if (response.ok) {
                        const copy = response.clone();

                        event.waitUntil(
                            caches.open(CACHE_NAME)
                                .then(cache =>
                                    cache.put(request, copy)
                                )
                        );
                    }

                    return response;
                })
                .catch(async () => {
                    if (request.mode === "navigate") {
                        const fallback =
                            await caches.match("./index.html");

                        if (fallback) return fallback;

                        return new Response(
                            `<!DOCTYPE html>
                             <html lang="en">
                             <head>
                               <meta name="viewport"
                                 content="width=device-width,initial-scale=1">
                               <title>UniMate Offline</title>
                             </head>
                             <body style="
                               background:#080b16;
                               color:white;
                               font-family:Arial;
                               text-align:center;
                               padding:50px 20px">
                               <h1>UniMate AI Pro</h1>
                               <p>You are offline. Reconnect to finish setup.</p>
                               <button onclick="location.reload()">
                                 Retry
                               </button>
                               <footer style="
                                 font-size:11px;
                                 margin-top:40px">
                                 INNVOVATE BY <strong>ARHAM</strong>
                                 FOR OUR SISTER AND BROTHER
                               </footer>
                             </body>
                             </html>`,
                            {
                                headers: {
                                    "Content-Type":
                                        "text/html;charset=utf-8"
                                }
                            }
                        );
                    }

                    return Response.error();
                });
        })
    );
});