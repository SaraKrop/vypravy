/* ---------- start ---------- */
(async()=>{
 if(window.PROTO){const M={kv:new Map(),photos:new Map()};Object.assign(DB,{open:async()=>{},get:async(st,k)=>M[st].get(k),put:async(st,k,v)=>{M[st].set(k,v)},del:async(st,k)=>{M[st].delete(k)},keys:async st=>[...M[st].keys()],clear:async st=>{M[st].clear()}})}
 try{await DB.open();const s=await DB.get('kv','state');if(s)D={...blank(),...s};else if(window.PROTO){seedProto();setTimeout(()=>protoPhotos().then(()=>{if(S.tab==='denik')render()}).catch(()=>{}),300)}else await save()}
 catch(err){document.getElementById('app').innerHTML=`<div class="empty" style="margin-top:40px"><b>Úložiště není dostupné</b>${esc(err.message)}. Zkuste aplikaci otevřít mimo anonymní režim.</div>`;return}
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
 if(CLOUD_ON){CLOUD.s=await DB.get('kv','session').catch(()=>null)||null;
  addEventListener('online',()=>cloudSync());setInterval(()=>{if(!document.hidden)cloudSync()},60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)cloudSync()});addEventListener('pageshow',()=>cloudSync());addEventListener('focus',()=>schedSync())}
 reindex();await seenLoad();await celebLoad();await newsLoad();
 /* první vykreslení až s písmem (nejdéle 1,5 s), ať karty po chvilce nemění velikost */
 try{if(document.fonts)await Promise.race([Promise.all(['500','700','800','900'].map(w=>document.fonts.load(w+' 16px "Nunito App"','Aáčř'))),new Promise(r=>setTimeout(r,1500))])}catch(_){}
 render();
 if(window.PROTO){window.__D=()=>D;window.__save=save;const pb=document.createElement('div');pb.className='protobadge';pb.textContent='Prototyp · ukázková data';document.body.appendChild(pb)}
 setInterval(applyTheme,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){applyTheme();if(S.tab==='vypravy'&&!S.cat&&!S.lib)render()}});
 if(CLOUD_ON){if(CLOUD.s)cloudSync();else showGate()}
 if(!D.onboarded){D.onboarded=1;save()}
 checkCeleb();document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkCeleb()});
 if(!window.PROTO&&'serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').then(watchUpdates).catch(()=>{});
})();
/* gesto Zpět na Androidu: aplikace se nezavře, vrátí se o krok (okno, kategorie, záložka) */
(()=>{if(!history.pushState)return;let armed=false;
 const arm=()=>{if(armed)return;try{history.pushState({vz:1},'');armed=true}catch(_){}};
 /* Chrome bere záznam v historii jen po dotyku uživatele, proto se pojistka obnovuje při každém ťuknutí */
 document.addEventListener('pointerdown',arm,{capture:true,passive:true});document.addEventListener('keydown',arm,{capture:true});
 addEventListener('popstate',()=>{armed=false;
  const pv=document.querySelector('.pv');if(pv){const x=pv.querySelector('.pvx');if(x)x.click();else pv.remove()}
  else if(typeof STORY!=='undefined'&&STORY)closeStory();
  else if(document.querySelector('#layer .sheet')&&!document.querySelector('#layer .gate'))closeL();
  else if(S.cat||S.lib){S.cat=null;S.lib=false;S.pair=[];S.anim='b';render();toTop()}
  else if(S.tab!=='vypravy'){S.anim='t';S.tab='vypravy';render();toTop()}
  else{toast('Aplikaci zavřete dalším gestem zpět');return}
  try{history.pushState({vz:1},'')}catch(_){} /* bez dotyku ho Chrome může přeskočit, proto se při dalším ťuknutí přidá ještě jednou */});
})();
})();
/* odezva na stisk: jen když prst chvilku stojí, ne při posouvání (iOS jinak drží :active i během scrollu) */
(()=>{const SEL='.tile,.btn,.chip,.wheelcta,.libbtn,.arow,.yearrow,.tipi,.card,.gph';let el=null,t=null,x0=0,y0=0;
 const clear=()=>{clearTimeout(t);t=null;if(el)el.classList.remove('press');el=null};
 document.addEventListener('touchstart',e=>{clear();if(e.touches.length!==1)return;const c=e.target.closest(SEL);if(!c)return;el=c;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t=setTimeout(()=>{if(el)el.classList.add('press')},90)},{passive:true});
 document.addEventListener('touchmove',e=>{if(!el)return;const p=e.touches[0];if(Math.abs(p.clientX-x0)>6||Math.abs(p.clientY-y0)>6)clear()},{passive:true});
 document.addEventListener('touchend',()=>{if(el&&!el.classList.contains('press')&&t){const c=el;c.classList.add('press');setTimeout(()=>c.classList.remove('press'),120);clearTimeout(t);t=null;el=null}else setTimeout(clear,80)},{passive:true});
 document.addEventListener('touchcancel',clear,{passive:true});
 document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;const c=e.target.closest(SEL);if(c){clear();el=c;c.classList.add('press')}});
 document.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')clear()});
})();
/* klávesnice na iPhonu: pole v okně se po otevření klávesnice posune do viditelné části */
document.addEventListener('focusin',e=>{const f=e.target;if(!f.matches||!f.matches('input[type=text],input[type=email],input[type=password],input:not([type]),textarea'))return;if(!f.closest('.sheet'))return;setTimeout(()=>{try{f.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){}},320)});
