'use strict';
// Publish shell files atomically. A new worker waits for existing study tabs
// to close. Never intercept credentials, remote scientific sources or API data.
const version='fantomy-shell-15.0';
const models='fantomy-local-models';
const files=['./','index.html','fantomy.css','palette.css','interface.css','latin.woff2','latin-ext.woff2','cyrillic.woff2','fantomy.svg','manifest.webmanifest',
 'icon-192.png','icon-180.png','icon-512.png','icon-maskable.png','privacy.html',
 'model-mode.js','hra-data.js','hra-parts.js','source-meshes.js','term-map.js','terms.js',
 'atlas.js','exam.js','catalog.js','learning.js','renderer.js','account.js','body.js','studio.js','sync.js','nomenclature.js'];
const scope=self.registration.scope,whitelist=new Set(files.map(p=>new URL(p,scope).href));
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(p=>new Request(new URL(p,scope),{cache:'reload'})));
})()));
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('fantomy-shell-')&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',ev=>{
 const req=ev.request;
 if(req.method!=='GET'||!req.url.startsWith(scope))return;
 const local=/^models\/[\w-]+\.js$/.test(req.url.slice(scope.length));
 if(!local&&!whitelist.has(req.url))return;
 ev.respondWith((async()=>{
   const cache=await caches.open(local?models:version),hit=await cache.match(req);
   if(hit)return hit;
   const response=await fetch(req);
   if(local&&response.ok&&!response.redirected&&/javascript/i.test(response.headers.get('content-type')||'')){
     try{await cache.put(req,response.clone())}catch{}
   }
   return response;
 })());
});
