const C='may-life-10';
const ASSETS=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "dory-base.png", "dory-ano-novo.png", "dory-verao.png", "dory-pascoa.png", "dory-junina.png", "dory-inverno.png", "dory-halloween.png", "dory-natal.png", "dory-aniversario.png", "dory-full-aniversario.png", "dory-full.png", "banner-principal.png", "dory-tampinha.png", "dory-meia.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
