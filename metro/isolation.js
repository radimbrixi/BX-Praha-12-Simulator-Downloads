// GitHub Pages cannot configure COOP / COEP. Limit the worker to the game's
// own directory and keep the browser's normal HTTP cache and streaming.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
    event.respondWith(fetch(request).then(response => {
        if (response.status !== 200 || !response.url.startsWith(self.registration.scope)) return response;
        const headers = new Headers(response.headers);
        headers.set('Cross-Origin-Opener-Policy', 'same-origin');
        headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
        const path = new URL(response.url).pathname;
        // Fetch already decoded the HTTP envelope. Pages may gzip a file
        // containing a second gzip stream. Cached loaders use this header
        // to decide whether to skip decoding the application's stream.
        if(path.endsWith('.gz.bin') && headers.has('Content-Encoding')){
            headers.delete('Content-Encoding');
            headers.delete('Content-Length');
        }
        if (path.endsWith('.mjs')) headers.set('Content-Type', 'text/javascript');
        if (path.endsWith('.wasm')) headers.set('Content-Type', 'application/wasm');
        return new Response(response.body, {status:response.status, statusText:response.statusText, headers});
    }));
});
