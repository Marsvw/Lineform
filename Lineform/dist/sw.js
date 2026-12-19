const cacheName='lineform-20261219-201b';
const paths=['./progression.js','./mistake.js','./i-models.js','./path.css','./route.js','./graduation.js','./tools.js','./companions.js','./variations.js','./evidence.js','./','./index.html','./app.webmanifest','./crane.webp','./chapters.webp','./mark.svg','./library-data.js','./study-plates.js','./research.js','./beginner-depth.js','./intermediate-depth.js','./topic-test.js','./plans.js','./example-pen.js','./example-space.js','./example-light.js','./example-life.js','./study.js','./study.css','./icons.js','./exam.css','./beginner-test.js','./intermediate-test.js','./exam.js','./intermediate.webp','./intermediate.js','./intermediate-plates.js','./style.css','./studio.css','./app.js','./lessons.js','./diagrams.js','./studio.js','./dm-sans.woff2','./fraunces.woff2','./icon-192.png','./icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await Promise.all(paths.map(async url=>{
 const response=await fetch(url,{cache:'reload'});
 if(!response.ok||response.redirected||response.type!=='basic')throw Error('Missing course file');
 await cache.put(url,response)
 }));await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('lineform-')&&k!==cacheName)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!paths.includes(e.request.url))return;
 e.respondWith((async()=>{const c=await caches.open(cacheName);return await c.match(e.request)||fetch(e.request)})())
});








