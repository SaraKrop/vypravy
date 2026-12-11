/* Offline režim: aplikace funguje i bez internetu. Data deníku sem nepatří, ta jsou v IndexedDB. */
const V='vypravy-v35';
const CORE=['./','index.html','app.js?v=35','scenes.js?v=35','ideas.js?v=35','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/nunito-latin.woff2','fonts/nunito-latin-ext.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.hostname.endsWith('tile.openstreetmap.org')||u.hostname.endsWith('cartocdn.com'))return; /* mapové dlaždice necháváme na prohlížeči */
  const local=u.origin===location.origin;
  if(local){
    /* vlastní soubory: nejdřív síť (ať se aktualizace projeví), bez sítě z cache */
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(V).then(ca=>ca.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
  }else if(u.hostname==='unpkg.com'||u.hostname.includes('fonts.g')){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(ca=>ca.put(e.request,c));return n})));
  }
});
