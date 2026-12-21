/* Offline režim: aplikace funguje i bez internetu. Data deníku sem nepatří, ta jsou v IndexedDB. */
const V='vypravy-v44';
const CORE=['./','index.html','app.js?v=44','scenes.js?v=44','ideas.js?v=44','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/nunito-latin.woff2','fonts/nunito-latin-ext.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.hostname.endsWith('tile.openstreetmap.org')||u.hostname.endsWith('cartocdn.com'))return; /* mapové dlaždice necháváme na prohlížeči */
  const local=u.origin===location.origin;
  if(local){
    /* vlastní soubory: nejdřív síť (ať se aktualizace projeví), bez sítě z cache */
    /* při slabé síti (ráno po probuzení telefonu) nečekat donekonečna: po 4 s vzít uloženou verzi;
       skripty a styly nikdy nenahrazovat stránkou index.html (to dřív dávalo prázdnou obrazovku) */
    const nav=e.request.mode==='navigate';
    const cached=()=>caches.match(e.request).then(r=>r||caches.match(e.request,{ignoreSearch:true})).then(r=>r||(nav?caches.match('index.html',{ignoreSearch:true}):undefined));
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(V).then(ca=>ca.put(e.request,c))}return r});
    e.respondWith(new Promise(res=>{let done=false;const fin=r=>{if(!done&&r){done=true;res(r)}};
      const t=setTimeout(()=>cached().then(fin),4000);
      net.then(r=>{clearTimeout(t);if(r&&r.ok)fin(r);else cached().then(c=>fin(c||r))}).catch(()=>{clearTimeout(t);cached().then(c=>fin(c||Response.error()))})}));
  }else if(u.hostname==='unpkg.com'||u.hostname.includes('fonts.g')){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(ca=>ca.put(e.request,c));return n})));
  }
});
