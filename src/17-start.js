/* ---------- start ---------- */
(async()=>{
 if(window.PROTO){const M={kv:new Map(),photos:new Map()};Object.assign(DB,{open:async()=>{},get:async(st,k)=>M[st].get(k),put:async(st,k,v)=>{M[st].set(k,v)},del:async(st,k)=>{M[st].delete(k)},keys:async st=>[...M[st].keys()],clear:async st=>{M[st].clear()}})}
 try{await DB.open();const s=await DB.get('kv','state');if(s)D={...blank(),...s};else if(window.PROTO)seedProto();else await save()}
 catch(err){document.getElementById('app').innerHTML=`<div class="empty" style="margin-top:40px"><b>Úložiště není dostupné</b>${esc(err.message)}. Zkuste aplikaci otevřít mimo anonymní režim.</div>`;return}
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
 if(CLOUD_ON){CLOUD.s=await DB.get('kv','session').catch(()=>null)||null;
  addEventListener('online',()=>cloudSync());setInterval(()=>{if(!document.hidden)cloudSync()},60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)cloudSync()})}
 reindex();render();
 setInterval(applyTheme,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){applyTheme();if(S.tab==='vypravy'&&!S.cat&&!S.lib)render()}});
 if(CLOUD_ON){if(CLOUD.s)cloudSync();else showGate()}
 if(!D.onboarded&&!D.entries.length)onboarding(0);else if(!D.onboarded){D.onboarded=1;save()}
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').then(watchUpdates).catch(()=>{});
})();
})();
