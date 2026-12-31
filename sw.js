const C='momentum-v1';
const FILES=['nawyki.html','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js','https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js','https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// najpierw internet (żeby aktualizacje dochodziły), bez internetu z pamięci
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method!='GET'||!(u.origin==location.origin||/cdnjs\.cloudflare|cdn\.jsdelivr|covers\.openlibrary|static\.tvmaze|image\.tmdb/.test(u.host)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:u.origin==location.origin}).then(r=>r||Response.error())))});
