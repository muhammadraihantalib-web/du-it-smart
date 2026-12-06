/* Du-it Smart: always load the newest page when online; fall back to the last copy only when offline.
   Google sign-in, Drive and fonts are never cached here. */
const CACHE="duit-smart-shell";
const SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).catch(()=>{}))});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;
  e.respondWith(fetch(r,{cache:"no-store"}).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(CACHE).then(k=>k.put(r,c)).catch(()=>{})}return res}).catch(()=>caches.match(r).then(m=>m||caches.match("index.html"))))});
