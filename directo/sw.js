// Guarda la app para que abra sin internet. Cambia VERSION al publicar cambios.
const VERSION='serpiente-directo-v10';
const CORE=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('serpiente-directo')&&n!==VERSION||n==='serpiente-v1').map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // páginas de otra app (p. ej. /jugar/ desde la raíz) no se tocan
  if(r.mode==='navigate'){if(!u.pathname.startsWith(new URL('./',self.registration.scope).pathname)||(u.pathname.includes('/jugar/')))return;
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put('./',c));return res}).catch(()=>caches.match('./')));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res})));
});
