/*     self.addEventListener('install', event => {
    self.skipWaiting();
    event.waitUntil(
        caches.open('v1')
            .then(cache => {
                cache.addAll([
                    'index.html', // the index.html
                    'script.js', // the main script
                    'obj.png' // local img; same dir as script.js
                ]);
                console.log("Assets cacheados");
            })
            .catch(err => console.log("No se pudo cachear."))
    )
});
    
self.addEventListener('fetch', event => {
    console.log("INTERCEPTED");
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                console.log("V1 The request: ", event.request);
                console.log("V1 Got the response...", response);

 */
self.addEventListener('install', event => {
    self.skipWaiting();
    event.waitUntil(
        caches.open('v1')
            .then(cache => {
                return cache.addAll([
                    'index.html',
                    'script.js', 
                    'obj.png'
                ]);
            })
            .then(() => console.log("Assets cacheados"))
            .catch(err => console.log("No se pudo cachear:", err))
    );
});

self.addEventListener('fetch', event => {
    console.log("INTERCEPTED:", event.request.url);
    
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                console.log("V1 The request:", event.request.url);
                console.log("V1 Got the response:", response ? "CACHE" : "NOT FOUND");
                
                // SOLUCIÓN: Si existe en cache, devuélvelo; si no, haz fetch solo esto se cambio del codigo original

                if (response) {
                    return response;
                }
                
                // Si no está en cache, haz la petición normal
                return fetch(event.request)
                    .then(fetchResponse => {
                        // Opcional: Guardar en cache para próximas peticiones
                        return caches.open('v1')
                            .then(cache => {
                                cache.put(event.request, fetchResponse.clone());
                                return fetchResponse;
                            });
                    })
                    
                /* EJEMPLO 1 */
                // from cache or fetched if not
                //return response || fetch(event.request);

                /* EJEMPLO 2 */
                // target specific request object and respond with different data but same type
                // if (event.request.url === 'http://127.0.0.1:5500/obj.png') {
                //     return fetch('https://picsum.photos/800');
                // } else {
                //     return response;
                // }

                /* EJEMPLO 3 */
                // target specific request object and respond with different data but same type
                // one thing you'll want your service worker to do is to CACHE REQUESTS THAT YOU DON'T ALREADY HAVE STORED LOCALLY
                // if (event.request.url === 'http://127.0.0.1:5500/obj.png') { // obj.png is just a local img in the same directory as the index.html
                //     return fetch('https://picsum.photos/800')
                //         .then(res => {
                //             return caches.open('v1')
                //                 .then(cache => {
                //                     cache.put(event.request, res.clone());
                //                     return res;
                //                 })
                //         });
                // } else {
                //     return response;
                // }

                /* EJEMPLO 4 */
                // return other site - must be non CORS-blocked instead of the initial index.html (index.html always first to be fetched)
                // return fetch('https://jsonplaceholder.typicode.com/todos/1')

                /* EJEMPLO 5 */
                // return an empty RESPONSE object or a RESPONSE object with data inside
                // return new Response();
            })
            .catch(err => {
                console.log("Could not find matching request.");
                return null;
            })
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => {
                keys.forEach(key => {
                    if (key === 'v1') caches.delete(key);
                });
            })
    );
});
