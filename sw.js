const CACHE='htww-v3';
const ASSETS=['./','./index.html','./css/style.css','./js/data.js','./js/data-extra.js','./js/visuals.js','./js/pet3d.js','./js/app.js','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./images/pets/cat.jpg','./images/pets/panda.jpg','./images/pets/dino.jpg','./images/pets/dragon.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;
  }).catch(()=>caches.match('./index.html'))));
});
