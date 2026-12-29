/* ---------- pohledy ---------- */
/* hlavní stránka je ve 09f-moderni.js (vHomeM) */
/* hlavní stránka: odznak na dosah */
function nextBadgeCard(){const nb=nextBadge();if(!nb)return '';const b=BADGES[nb.i];
 return `<button class="nextb" data-badge="${nb.i}">${medal(nb.i,false,'near')}<span class="nbt"><small>Odznak na dosah</small><b>${esc(b[1])}</b></span><span class="nbp"><span><i style="width:${Math.round(nb.c/nb.t*100)}%"></i></span><em>${nb.c} z ${nb.t}</em></span></button>`}
/* hlavička hlavní stránky: ozdoba podle ročního období */
/* roční období v hlavičce: jaro kytičky a okvětní lístky, léto vítr s chmýřím (večer padající hvězdy), podzim listí, zima sníh */
const heroSeason=()=>window.PROTO&&S.season?S.season:seasonNow();
function heroDeco(){const se=heroSeason(),night=document.documentElement.dataset.theme==='night';let o='';
 if(se==="z")for(let i=0;i<40;i++)o+=`<i class="fl" style="left:${(i*41)%100}%;animation-delay:-${(i*.73)%9}s;animation-duration:${7+(i%5)*1.6}s;--s:${2+(i%3)}px;opacity:${.45+(i%4)*.14}"></i>`;
 else if(se==='p')for(let i=0;i<12;i++)o+=`<i class="lf" style="left:${(i*37)%100}%;animation-delay:-${(i*1.3)%10}s;animation-duration:${9+(i%4)*2}s;background:${['#e8a33d','#d9480f','#b5361c','#c9852a'][i%4]}"></i>`;
 else if(se==='j'){const fc=['#f7b2c4','#fff3b0','#ffffff','#f4a6b8','#ffd27a','#d8b4f8'];
  for(let i=0;i<16;i++){const h=18+(i*7)%16,c=fc[i%fc.length];o+=`<span class="fw" style="left:${(i*6.4+2)%100}%;--h:${h}px;animation-delay:${(i%8)*.12}s,${(i%5)*-.7}s"><svg viewBox="0 0 20 40" aria-hidden="true"><path d="M10 40V14" stroke="#7fbf6a" stroke-width="2"/><path d="M10 30q-6-1-7-7q6 1 7 6" fill="#8fcf74"/><g fill="${c}">${[0,72,144,216,288].map(r=>`<ellipse cx="10" cy="7" rx="3.2" ry="5" transform="rotate(${r} 10 12)"/>`).join('')}</g><circle cx="10" cy="12" r="2.6" fill="#f2c94c"/></svg></span>`}
  for(let i=0;i<8;i++)o+=`<i class="pt" style="left:${(i*29)%100}%;animation-delay:-${(i*1.4)%11}s;animation-duration:${10+(i%3)*2.5}s;background:${fc[i%4]}"></i>`}
 else{for(let i=0;i<14;i++)o+=`<i class="fz" style="top:${10+(i*23)%70}%;animation-delay:-${(i*1.1)%12}s;animation-duration:${8+(i%4)*2.2}s;--s:${3+(i%3)}px"></i>`;
  for(let i=0;i<5;i++)o+=`<i class="wd" style="top:${15+(i*17)%60}%;animation-delay:-${i*1.7}s;animation-duration:${5+(i%3)}s"></i>`;
  if(night)for(let i=0;i<3;i++)o+=`<i class="ss" style="top:${6+i*14}%;left:${20+i*25}%;animation-delay:${i*2.6+1}s"></i>`}
 return o?`<div class="hdeco hd-${se}" aria-hidden="true">${o}</div>`:''}

function vLib(){
 return `<button class="back" data-a="home">‹ Zpět</button><h2>Knihovna nápadů</h2>
<label class="searchbox">${ic('search')}<input type="search" id="libq" placeholder="Hledat: kavárna, Zvíkov, pivo…" value="${esc(S.q)}" autocomplete="off"></label>
<div class="chips">${[['all','Vše'],...Object.entries(CATS).filter(([k])=>k!=='z'&&(k!=='n'||showNoc())).map(([k,c])=>[k,c[0]])].map(([k,l])=>`<button class="chip ${S.libCat===k?'on':''}" data-libcat="${k}">${l}</button>`).join('')}</div>
<div id="libl"></div>`}
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function drawLib(){
 const el=document.getElementById('libl');if(!el)return;const q=norm(S.q),dn=doneSet();
 const arr=allIdeas().filter(x=>(S.libCat==='all'||x.c===S.libCat)&&(!q||norm(x.n+' '+x.d+' '+(x.place||'')+' '+(x.tags||[]).join(' ')).includes(q))).sort((a,b)=>(dn.has(a.id)-dn.has(b.id))||a.n.localeCompare(b.n,'cs'));
 el.innerHTML=arr.length?`<p class="note" style="margin:0 0 8px">${arr.length} ${plural(arr.length,'nápad','nápady','nápadů')}</p>`+arr.map(x=>`<button class="arow lib ${dn.has(x.id)?'done':''}" data-prev="${esc(x.id)}"><div class="th">${sceneSq(x)}</div><div><b>${esc(x.n)}</b><span>${CATS[x.c][0]} · ${esc(kmLabel(x))}${dn.has(x.id)?' · splněno ✓':isActive(x.id)?' · rozpracováno':''}</span></div><span class="go">›</span></button>`).join(''):'<div class="empty"><b>Nic jsme nenašli</b>Zkuste jiné slovo.</div>';
}

function vCat(){
 if(!S.pair.length)deal();const cards=S.pair.map(byId).filter(Boolean);
 return `<button class="back" data-a="home">‹ Zpět na výběr</button>
<div class="cathead"><div><h2>${CATS[S.cat][0]}</h2><div class="ctxline"><button class="ctx" data-a="home" aria-label="Změnit místo">${ic(loc()==='cz'?'map':'pin')}${base().around}</button><span>${CATS[S.cat][1]}</span></div></div>
<div class="filters"><div class="seg">${[['all','Vše'],['out','Venku'],['in','Uvnitř']].map(f=>`<button class="${S.env===f[0]?'on':''}" data-env="${f[0]}">${f[1]}</button>`).join('')}</div><button class="tgl ${S.free?'on':''}" data-a="free"><i></i>Jen zdarma</button></div></div>
<div class="pair">${cards.length?cards.map((x,i)=>`<div class="card${S.cin===i?(S.cdir>0?' cin cinl':' cin'):''}" data-i="${i}" data-id="${esc(x.id)}" role="button" tabindex="0" aria-label="${esc(x.n)}, otevřít detail"><div class="top c-${x.c}">${sceneCard(x)}${whyOf(x)?`<span class="why">${ic('heartfill')}Podle hvězdiček</span>`:''}<span class="env">${ic(x.o?'sun':x.km==='doma'?'home':'pin')}<b>${x.o?'Venku':x.km==='doma'?'Doma':'Uvnitř'}</b></span></div><div class="body"><h4>${esc(x.n)}</h4>${whyOf(x)?`<div class="whyt">${esc(whyOf(x))}</div>`:''}<p>${esc(x.d)}</p><div class="tags"><span class="tag ptsb">+${ideaPts(x)} b.</span>${tagHtml(x)}</div><div class="cfoot"><span class="lock">${ic('lock')} Side quest +${QPTS} b.</span><button class="swapb" data-swap="${i}" aria-label="Ukázat jiný nápad">${ic('refresh')} Jiný</button></div></div></div>`).join(''):emptyCat()}</div>
${cards.length?`<p class="hint">Ťukněte na kartu pro detail · „Jiný“ nebo smetení stranou ji vymění</p>`:''}
${cards.length?`<div class="center"><button class="btn ghost" data-a="shuffle">${ic('shuffle')} Zamíchat</button><button class="btn ghost" data-a="wheel">${ic('wheel')} Kolo štěstí</button></div>`:''}`}

const entryList=(arr,ed)=>arr.map(e=>`<button class="entry" ${ed?'data-editentry':'data-entry'}="${e.uid}"><div class="th">${sceneSq(e.idea)}</div><div><b>${esc(e.idea.n)}</b><span>${fd(e.date)}${e.idea.q?(e.quest?' · quest splněn':' · quest nesplněn'):''}${e.photos.length?` · ${e.photos.length} ${plural(e.photos.length,'fotka','fotky','fotek')}`:''}</span></div><span class="st">${'★'.repeat(s3(e.stars))}</span></button>`).join('');
function vDenik(){
 if(!S.month){const n=new Date();S.month=[n.getFullYear(),n.getMonth()]}
 const [y,m]=S.month,first=new Date(y,m,1),days=new Date(y,m+1,0).getDate(),off=(first.getDay()+6)%7;
 const mk=d=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;const has=new Set(D.entries.map(e=>e.date)),hasN=new Set(D.entries.filter(e=>e.idea&&e.idea.c==='n').map(e=>e.date)),hasO=new Set(D.entries.filter(e=>!e.idea||e.idea.c!=='n').map(e=>e.date));const t=today();
 let g='Po Út St Čt Pá So Ne'.split(' ').map(d=>`<div class="dn">${d}</div>`).join('')+'<div></div>'.repeat(off);
 for(let d=1;d<=days;d++){const k=mk(d);g+=has.has(k)?`<button class="d has${hasN.has(k)?(hasO.has(k)?' both':' noc'):''} ${k===t?'today':''}" data-day="${k}" ${hasN.has(k)?'aria-label="'+d+'. – i rande Na noc"':''}>${d}</button>`:`<div class="d ${k===t?'today':''}">${d}</div>`}
 const list=[...D.entries].sort((a,b)=>b.date.localeCompare(a.date));
 const dv=S.dview==='gal'?'gal':'cal';
 const head=`<h2>Náš deník</h2>${storyCta('denik')}${D.entries.length?`<div class="seg dseg" role="tablist"><button role="tab" class="${dv==='cal'?'on':''}" aria-selected="${dv==='cal'}" data-a="dview" data-v="cal">${ic('calendar')}Kalendář</button><button role="tab" class="${dv==='gal'?'on':''}" aria-selected="${dv==='gal'}" data-a="dview" data-v="gal">${ic('image')}Galerie</button></div>`:''}`;
 if(dv==='gal')return head+`<div class="gwrap">${vGalerie()}</div>`;
 return `${head}<div class="split"><div class="cal"><div class="calh"><button data-a="prev" aria-label="Předchozí měsíc">‹</button><span>${MONTHS[m]} ${y}</span><button data-a="next" aria-label="Další měsíc">›</button></div><div class="grid7">${g}</div>${D.entries.some(e=>e.idea&&e.idea.c==='n')?'<div class="callg"><span><i></i>Rande</span><span><i class="n"></i>Na noc</span></div><p class="note">Ťukněte na barevný den a otevře se zápis.</p>':'<p class="note">Ťukněte na zelený den a otevře se zápis.</p>'}</div><div>${list.length?entryList(list):emptyBox('book','Deník je zatím prázdný','První rande nebo zážitek se objeví tady, i s fotkami a hvězdičkami.','<button class="btn g" data-tab="vypravy">'+ic('compass')+' Vybrat rande</button>')}</div></div>`}

function vMapa(){return `<h2>Kde všude jsme byli</h2><div id="map"></div><div id="nolocbar"></div><div class="mappop" id="pop"><p class="muted">Ťukněte na bodík a otevře se vzpomínka. Číslo u bodíku je počet vzpomínek na jednom místě. Zápisy bez místa jsou pod mapou, ťuknutím jim místo doplníte.</p></div>`}
let MAP=null;
function drawMap(){
 const el=document.getElementById('map');if(!el)return;
 /* 3.5: zápis s adresou čekající na bodík (loc.geo) se dohledá sám a uloží */
 if(!S.geoRun&&D.entries.some(e=>e.loc&&e.loc.geo&&e.loc.lat==null&&e.loc.place)){S.geoRun=1;(async()=>{let ch=0;for(const e of D.entries.filter(e=>e.loc&&e.loc.geo&&e.loc.lat==null&&e.loc.place)){const g=await geo1(e.loc.place);if(g){e.loc={lat:g.lat,lon:g.lon,place:e.loc.place};e.mt=now();ch=1}}S.geoRun=0;if(ch){await save();if(document.getElementById('map'))drawMap()}})()}
 {const nl=D.entries.filter(e=>!eLoc(e));const nb=document.getElementById('nolocbar');if(nb){nb.innerHTML=nl.length?`<button class="card noloc" data-a="noloc">${ic('pin')}<span><b>${nl.length} ${plural(nl.length,'zápis zatím nemá','zápisy zatím nemají','zápisů zatím nemá')} místo</b><small>Ťukněte a doplňte, kde to bylo</small></span><span class="chev">›</span></button>`:'';}S.nolocE=nl.map(e=>e.uid)}
 if(!window.L){el.innerHTML=window.PROTO?'<div class="empty" style="height:100%;display:flex;flex-direction:column;justify-content:center"><b>Mapa je v prototypu vypnutá</b>V aplikaci funguje beze změny.</div>':'<div class="empty" style="height:100%;display:flex;flex-direction:column;justify-content:center"><b>Mapa potřebuje internet</b>Připojte se a otevřete záložku znovu.</div>';return}
 if(MAP){MAP.remove();MAP=null}
 MAP=L.map(el,{zoomControl:false,attributionControl:true}).setView(HOME,9);
 const dark=document.documentElement.dataset.theme==='night';
 el.classList.toggle('darkmap',dark);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(MAP);
 const open=(arr,title)=>{if(arr.length===1)return entryDetail(arr[0].uid);layer(`<div class="small"><h2>${esc(title)}</h2><p class="muted" style="margin-top:-4px">${arr.length} ${arr.length<5?'vzpomínky':'vzpomínek'}</p>${entryList(arr.slice().sort((a,b)=>b.date.localeCompare(a.date)))}<div class="center" style="margin-top:16px"><button class="btn ghost" data-a="close">Zavřít</button></div></div>`)};
 const groups={};const homeE=[];D.entries.forEach(e=>{const l=eLoc(e);if(!l){homeE.push(e);return}const k=(+l.lat).toFixed(3)+','+(+l.lon).toFixed(3);(groups[k]=groups[k]||[]).push(e)});
 const pts=[HOME];
 Object.values(groups).forEach(arr=>{const l=eLoc(arr[0]);const p=[+l.lat,+l.lon];pts.push(p);/* barva jako v kalendáři: rande zelená, zážitek terakota, Na noc vínová; víc zápisů na místě = podle posledního */const last=arr.slice().sort((a,b)=>b.date.localeCompare(a.date))[0];const pk=last.idea&&last.idea.c==='n'?' noc':last.t==='z'?' zp':'';
  L.marker(p,{icon:L.divIcon({className:'',html:`<div class="pin${pk}">${arr.length>1?`<b>${arr.length}</b>`:''}</div>`,iconSize:[22,22],iconAnchor:[11,11]})}).addTo(MAP).on('click',()=>open(arr,ePlace(arr[0])||arr[0].idea.n))});

 if(pts.length>1)MAP.fitBounds(pts,{padding:[40,40],maxZoom:11});
 setTimeout(()=>MAP&&MAP.invalidateSize(),100);
}

/* úspěchy */
const E=()=>D.entries.filter(x=>x.t!=='z'); /* rande; zážitky zvlášť (EZ) */const sc=x=>x.idea.sc;
/* ňaminka: u zápisu se dá zaškrtnout („Ňaminka byla“); starší zápisy bez volby berou hodnotu z nápadu */
const eYum=x=>x.yum!==undefined?!!x.yum:!!x.idea.yum;
const yums=e=>e.filter(eYum).length;
const inM=(e,a)=>e.some(x=>a.includes(+x.date.slice(5,7)));
const hasTag=(e,t)=>e.some(x=>(x.idea.tags||[]).includes(t));
function streak(){const base=pd('2024-01-01');const wk=d=>Math.floor(Math.round((pd(d)-base)/864e5)/7); /* přes dny, ať letní čas neposune pondělí do minulého týdne */const set=new Set(E().map(e=>wk(e.date)));let w=wk(today());if(!set.has(w))w--;let n=0;while(set.has(w)){n++;w--}return n}
const BADGES=[
['compass','První rande','1 rande',e=>e.length>=1],['heart','Pětka','5 rande',e=>e.length>=5],['crown','Desítka','10 rande',e=>e.length>=10],['star','Pětadvacítka','25 rande',e=>e.length>=25],['mountain','Padesátka','50 rande',e=>e.length>=50],['flame','Stovka','100 rande',e=>e.length>=100],
['pot','Kuchtíci','uvařit spolu',e=>hasTag(e,'vareni')],['cup','Ňaminkáři','10 ňaminek',e=>yums(e)>=10],['mask','Slepí gurmáni','slepá degustace',e=>hasTag(e,'degustace')],['beer','Na zdraví','pivní rande',e=>hasTag(e,'pivo')],['coffee','Kavárníci','3 kavárny',e=>e.filter(x=>(x.idea.tags||[]).includes('kava')).length>=3],['wine','Sommeliéři','vinné rande',e=>hasTag(e,'vino')],
['castle','Rytíři','hrad nebo zámek',e=>e.some(x=>['castle','chateau'].includes(sc(x)))],['eye','Výhledáři','3 rozhledny a vyhlídky',e=>e.filter(x=>sc(x)==='lookout').length>=3],['tree','Lesní duše','5 rande venku',e=>e.filter(x=>x.idea.o).length>=5],['home','Doma je doma','5 rande doma',e=>e.filter(x=>!x.idea.o).length>=5],['tent','Pod hvězdami','noc venku',e=>e.some(x=>['tent','night'].includes(sc(x)))],['theatre','Kulturní duo','divadlo, kino nebo koncert',e=>hasTag(e,'kultura')],
['bike','Šlapky','výlet na kole',e=>e.some(x=>sc(x)==='bike')],['fish','Rybáři','výlov rybníka',e=>hasTag(e,'vylov')],['flower','Jaro','rande na jaře',e=>inM(e,[3,4,5])],['sun','Léto','rande v létě',e=>inM(e,[6,7,8])],['leaf','Podzim','rande na podzim',e=>inM(e,[9,10,11])],['snow','Zima','rande v zimě',e=>inM(e,[12,1,2])],
['target','Questaři','5 side questů',e=>e.filter(x=>x.quest).length>=5],['check','Legendy questů','25 side questů',e=>e.filter(x=>x.quest).length>=25],['camera','Fotografové','20 fotek',e=>e.reduce((s,x)=>s+x.photos.length,0)>=20],['route','Cestovatelé','500 km',e=>e.reduce((s,x)=>s+(x.idea.kmv||0),0)>=500],['pin','Kouty jihu','10 různých míst',e=>new Set(e.filter(x=>x.idea.lat).map(x=>x.idea.lat.toFixed(2))).size>=10],['moon','Série','4 týdny v řadě',()=>streak()>=4]];
const LVL=[[0,'Začínající poutníci'],[100,'Stopaři'],[250,'Hraničáři'],[450,'Strážci lesa'],[700,'Vlčí smečka'],[1000,'Brodaři řek'],[1350,'Lovci výhledů'],[1750,'Hvězdáři'],[2200,'Horalové'],[2700,'Legendy Šumavy'],[3250,'Strážci jihu'],[3850,'Mistři dobrodružství'],[4500,'Králové lesa'],[5200,'Bájní poutníci'],[6000,'Nesmrtelní poutníci']];
function vUspechy(){
 const e=E(),pts=points();
 let li=0;LVL.forEach((l,i)=>{if(pts>=l[0])li=i});const nx=LVL[li+1];const pct=nx?(pts-LVL[li][0])/(nx[0]-LVL[li][0])*100:100;
 const hrs=e.reduce((s,x)=>s+(HRS[x.idea.c]||0),0),km=e.reduce((s,x)=>s+(x.idea.kmv||0),0),got=BADGES.filter((b,i)=>badgeShown(i)&&b[3](e)).length,st=streak(),y=yums(e),q=e.filter(x=>x.quest).length;
 let tr='';for(let i=0;i<26;i++)tr+=spr(i*44+(i*37%20),46,18+(i*53%22),'rgba(0,0,0,.22)');
 return `<h2>Naše úspěchy</h2>${storyCta('uspechy')}<div class="lvl"><div style="font-weight:800;opacity:.85">Úroveň ${li+1} z ${LVL.length}</div><div class="n">${LVL[li][1]}</div><div class="bar"><i style="width:${pct}%"></i></div><div style="font-size:14px;font-weight:700">${pts} ${plural(pts,'bod','body','bodů')}${nx?` · do úrovně ${esc(nx[1])} zbývá ${nx[0]-pts} ${plural(nx[0]-pts,'bod','body','bodů')}`:''}</div>${nx?`<div class="lvhint">${(()=>{const r=nx[0]-pts,k=Math.ceil(r/(PTS.p+QPTS));return `To je třeba ${k}× Půl dne se side questem.`})()}</div>`:''}${window.PROTO?`<button class="btn ghost sm" data-a="protolvl" style="margin-top:10px;position:relative">Ukázat novou úroveň</button>`:''}<svg class="trees" viewBox="0 0 1100 46" preserveAspectRatio="xMidYMax slice">${tr}</svg></div>
 <div class="stats">${[['compass',e.length,'rande celkem','rande'],['book',EZ().length,plural(EZ().length,'zážitek','zážitky','zážitků'),'zaz'],['clock',hrs,plural(hrs,'hodina spolu','hodiny spolu','hodin spolu'),'rande'],['route',km,'km na cestách','km'],['cup',y,plural(y,'snězená ňaminka','snězené ňaminky','snězených ňaminek'),'yum'],['target',q,plural(q,'splněný quest','splněné questy','splněných questů'),'quest']].map(s=>`<button class="stat" data-stat="${s[3]}">${ic(s[0])}<div><b>${s[1]}</b><span>${s[2]}</span></div><span class="chv">›</span></button>`).join('')}</div>
 ${nearBlock()}
 ${rewardBlock()}
 ${(()=>{const pr=Object.entries(PREF).filter(([k,v])=>v.n).sort((p,q)=>q[1].avg-p[1].avg||q[1].n-p[1].n).slice(0,6);return pr.length?`<div class="secth" style="margin-top:24px"><b>Co vás baví nejvíc</b><span>podle hvězdiček</span></div><div class="likes">${pr.map(([k,v])=>`<div class="like"><span class="ln">${esc(k[0].toUpperCase()+k.slice(1))}<small>${v.n}× rande</small></span><span class="lb"><i style="width:${v.avg/5*100}%"></i></span><b>${(v.avg/5*3).toFixed(1).replace('.',',')} ★</b></div>`).join('')}</div><p class="note">Typy, které hodnotíte výš, vám aplikace nabízí častěji. Pořád ale přimíchává i něco nového.</p>`:''})()}
 <div class="secth" style="margin-top:24px"><b>Odznaky</b><span>${got} z ${BADGES.filter((b,i)=>badgeShown(i)).length}</span></div>${badgeGrid()}`}

function vNast(){
 const nb=D.lastBackup?Math.round((pd(today())-pd(D.lastBackup))/864e5):null;
 return `<h2>Nastavení</h2>
 <h3 class="setsec">Společné</h3>
 <button class="set" data-a="cover"><div>Společná fotka<span>${coverKey()?'Nahoře na hlavní stránce · změnit':'Vyberte fotku z deníku'}</span></div>${ic('image','width="22" height="22"')}</button>
 ${allIdeas().some(x=>x.c==='n')?`<div class="setblock"><b>Na noc</b><p class="note" style="margin:4px 0 10px">Pikantní nápady jen pro vás dva. Když kategorii skryjete, nebude vidět na hlavní obrazovce ani v knihovně.</p><button class="tgl noctgl ${D.shownoc!==false?'on':''}" data-a="noctgl" role="switch" aria-checked="${D.shownoc!==false}"><i></i>Zobrazovat Na noc</button></div>`:''}
 <button class="set" data-a="custom"><div>Přidat vlastní nápad<span>Název, popis, délka, štítky a side quest</span></div>${ic('plus','width="22" height="22"')}</button>
 ${D.custom.length?`<button class="set" data-a="customlist"><div>Naše vlastní nápady<span>${D.custom.length} ${plural(D.custom.length,'nápad','nápady','nápadů')} · upravit nebo smazat</span></div>${ic('edit','width="22" height="22"')}</button>`:''}
 <div class="set"><div>Nahrát nové nápady<span>Balíček nápadů (soubor .json)</span></div>${ic('upload','width="22" height="22"')}<input type="file" accept=".json,application/json" id="packIn" aria-label="Nahrát balíček"></div>
 <h3 class="setsec">Tento telefon</h3>
 ${(()=>{const {rise,set}=sunToday();const m=D.theme||'auto';return `<div class="setblock"><b>Vzhled</b><div class="themesw" role="radiogroup" aria-label="Vzhled">${[['auto','Podle slunce','linear-gradient(90deg,#f7f1e5 0 50%,#10201a 50%)'],['day','Den','linear-gradient(160deg,#173b26,#f7f1e5)'],['night','Noc','linear-gradient(170deg,#0b1712,#1f4230)']].map(([k,l,g])=>`<button role="radio" aria-checked="${m===k}" class="${m===k?'on':''}" data-theme="${k}"><i style="background:${g}"></i>${l}</button>`).join('')}</div><p class="note" style="margin-top:4px">${m==='auto'?`Přes den světlý vzhled, po západu slunce tmavý. Dnes ${base().from==='z Buděk'?'v Buďkách':'v Písku'}: východ ${hhmm(rise)}, západ ${hhmm(set)}.`:'Vzhled je nastavený ručně.'}</p></div>`})()}
 <h3 class="setsec">Účet a data</h3>
 ${D.entries.length&&(nb===null||nb>30)?`<div class="quest" style="margin:0 0 8px">${ic('download')}<div><b>${nb===null?'Ještě nemáte zálohu do souboru':'Poslední záloha do souboru je '+nb+' dní stará'}</b>Deník je v bezpečí i v úložišti, vlastní kopie se ale hodí jako pojistka navíc.</div></div>`:''}
 ${CLOUD_ON?cloudBlock():(()=>{const o=other();return `<div class="setblock sync"><b>Společný deník</b>${D.me?`<p class="note" style="margin:4px 0 12px">Tenhle telefon je ${esc(WHO[D.me].k)}. Pošlete ${esc(o.to)} soubor třeba přes WhatsApp nebo AirDrop, ten ho načte a deníky se sloučí. Pak to samé obráceně.${D.lastSync?` Naposledy sloučeno ${fd(D.lastSync)}.`:''}</p><div class="syncbtns"><button class="btn g" data-a="sendsync">${ic('download')} Poslat ${esc(o.to)}</button><label class="btn ghost">${ic('upload')} Načíst ${esc(o.from)}<input type="file" accept=".json,application/json" id="syncIn" aria-label="Načíst soubor ${esc(o.from)}"></label></div><button class="linkb" data-me="">Změnit, čí je telefon</button>`:`<p class="note" style="margin:4px 0 12px">Deník můžete mít oba stejný. Nejdřív vyberte, čí je tenhle telefon.</p><div class="syncbtns"><button class="btn ghost" data-me="sara">Telefon SKR</button><button class="btn ghost" data-me="fila">Telefon FKR</button></div>`}</div>`})()}
 <button class="set" data-a="backup"><div>Zálohovat deník<span>${D.lastBackup?'Naposledy '+fd(D.lastBackup):'Uloží zápisy i fotky do jednoho souboru'}</span></div>${ic('download','width="22" height="22"')}</button>
 <div class="set"><div>Obnovit ze zálohy<span>Načte deník ze souboru zálohy</span></div>${ic('upload','width="22" height="22"')}<input type="file" accept=".json,application/json" id="restoreIn" aria-label="Obnovit zálohu"></div>
 <p class="note">Deník se ukládá v telefonu a v zabezpečeném úložišti v EU. Přístup k němu máte po přihlášení jen vy dva.</p>
 <h3 class="setsec">O aplikaci</h3>
 <button class="set" data-a="onb"><div>Jak to funguje<span>Krátký průvodce aplikací</span></div>${ic('help','width="22" height="22"')}</button>
 <p class="note">V knihovně je ${allIdeas().length} nápadů (${BUILTIN.length} základních${D.packs.length?`, ${D.packs.length} z balíčků`:''}${D.custom.length?`, ${D.custom.length} vlastních`:''}). Splněno ${D.entries.length}.</p>`}

