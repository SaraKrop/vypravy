/* ---------- návrh: modernější hlavní stránka (zapne se jen ve variantě prototypu window.MODERN) ---------- */
function vHomeM(){
 const act=D.active.map(a=>({a,x:byId(a.id)||a.idea})).filter(o=>o.x).sort((p,q)=>(p.a.plan||'9999').localeCompare(q.a.plan||'9999'));
 const card=({a,x},ix)=>{const days=Math.max(0,Math.round((pd(today())-pd(a.start))/864e5));
  const when=a.plan?`${relDay(a.plan)}${a.time?' v '+a.time:''}`:`Probíhá ${days===0?'od dneška':days===1?'od včera':days+' '+plural(days,'den','dny','dní')}`;
  return `<button class="mcard" data-act="${esc(a.id)}"><div class="mimg c-${x.c}">${sceneCard(x)}</div>
  <div class="mtxt"><small class="mcat">${CATS[x.c][0]}${act.length>1?` · ${ix+1} z ${act.length}`:''}</small><b>${esc(x.n)}</b><div class="mmeta"><span>${ic(a.plan?'calendar':'clock')}${when}</span>${x.q?`<span class="mq">${ic('star')}Side quest</span>`:''}</div></div><span class="mgo">›</span></button>`};
 return `${act.length&&!window.V3?`<div class="mlab">Právě plníte</div><div class="mstack">${act.map(card).join('')}</div>`:''}
 <section class="mnew">${window.V3?'':'<h2>Nová výprava</h2>'}
 <div class="mlab2">Odkud vyrážíte</div>
 <div class="locsw mloc" role="radiogroup" aria-label="Odkud vyrážíte">${Object.entries(BASES).map(([k,b])=>`<button role="radio" aria-checked="${loc()===k}" class="${loc()===k?'on':''}" data-loc="${k}">${ic(k==='cz'?'map':'pin')}<span>${b.n}</span></button>`).join('')}</div>
 ${loc()==='cz'?'<p class="locnote">Po celém Česku nabízíme jen celodenní a víkendové výpravy. Na hodinku se přes republiku nejezdí.</p>':''}
 <div class="mlab2">Na jak dlouho</div>
 <div class="tiles mtiles">${Object.entries(CATS).filter(([k])=>k!=='z').map(([k,c])=>{const n=countCat(k);const off=k==='n'?!showNoc():loc()==='cz'&&!['d','w'].includes(k);if(off)return '';return `<button class="tile t-${k}" data-cat="${k}"><div class="th">${scene(c[2],k)}</div><div><b>${c[0]}</b><span>${c[1]} · ${n}</span></div></button>`}).join('')}</div></section>
 <div class="mmore"><button data-a="wheelhome">${ic('refresh')}<span>Kolo štěstí</span></button><button data-a="lib">${ic('search')}<span>Všechny nápady</span></button></div>${window.PROTO?`<div class="protoseason"><span>Jen v prototypu – roční období v hlavičce:</span>${[['j','Jaro'],['l','Léto'],['p','Podzim'],['z','Zima']].map(([k,l])=>`<button data-a="season" data-s="${k}" class="${heroSeason()===k?'on':''}">${l}</button>`).join('')}</div>`:''}`}
function heroM(n){
 return `<div class="hin"><div class="hbar">${HLOGO}<div><h1>Výpravy SKR<span class="amp">&amp;</span>FKR</h1><small>${n?`${n} ${plural(n,'společná výprava','společné výpravy','společných výprav')}`:(D.active.length?'První výprava právě běží':'První výprava teprve čeká')}</small></div></div>
 <p class="mhi">${greet()}, kam vyrazíme?</p><div id="tipc" class="tipc"></div></div>${FOREST}${heroDeco()}`}
