/* ---------- pohledy ---------- */
function vHome(){
 const act=D.active.map(a=>({a,x:byId(a.id)||a.idea})).filter(o=>o.x).sort((p,q)=>(p.a.plan||'9999').localeCompare(q.a.plan||'9999'));const m=memo();
 return `${m?`<button class="memo" data-memo="${m.entry||''}" data-key="${m.key}">${ic('book')}<div><b>${esc(m.t)}</b><span>${esc(m.b)}</span></div><span class="x2" data-a="memoclose" aria-label="Zavřít">×</span></button>`:''}
${act.length?`<section class="now"><div class="active">${act.map(({a,x},ix)=>{const days=Math.max(0,Math.round((pd(today())-pd(a.start))/864e5));const st=a.plan?`<span class="plan">${ic('calendar')}${relDay(a.plan)}${a.time?' v '+a.time:''}</span>`:`<span class="since">Probíhá ${days===0?'od dneška':days===1?'od včera':days+' '+plural(days,'den','dny','dní')}</span>`;return `<button class="mission" data-act="${esc(a.id)}"><div class="th">${scene(x.sc)}<span class="mbadge">${CATS[x.c][0]}</span></div><div class="mbody"><span class="lbl"><i></i>Právě plníte${act.length>1?` · ${ix+1} ze ${act.length}`:''}</span><b>${esc(x.n)}</b>${st}<span class="mq">${ic('star')}Side quest odemčený</span></div><span class="go"><span class="gl">Otevřít</span> ›</span></button>`}).join('')}</div></section>`:''}
<div id="tipc" class="tipc"></div>
${nextBadgeCard()}
<section class="picker"><h2>Nová výprava</h2>
<div class="step"><span class="num">1</span><b>Odkud vyrážíte</b></div>
<div class="locsw" role="radiogroup" aria-label="Odkud vyrážíte">${Object.entries(BASES).map(([k,b])=>`<button role="radio" aria-checked="${loc()===k}" class="${loc()===k?'on':''}" data-loc="${k}">${ic(k==='cz'?'map':'pin')}<span>${b.n}</span></button>`).join('')}</div>
${loc()==='cz'?'<p class="locnote">Po celém Česku nabízíme jen celodenní a víkendové výpravy. Na hodinku se přes republiku nejezdí.</p>':''}
<div class="step"><span class="num">2</span><b>Na jak dlouho</b><span class="ctx">${ic(loc()==='cz'?'map':'pin')}${base().around}</span></div>
<div class="tiles">${Object.entries(CATS).map(([k,c])=>{const n=countCat(k);const off=k==='n'?!showNoc():loc()==='cz'&&!['d','w'].includes(k);if(off)return '';return `<button class="tile t-${k}" data-cat="${k}"><div class="th">${scene(c[2])}</div><div><b>${c[0]}</b><span>${c[1]}</span><em class="tcount">${n} ${plural(n,'nápad','nápady','nápadů')}</em></div><span class="arr">›</span></button>`}).join('')}</div></section>
<div class="duo2"><button class="wheelcta" data-a="wheelhome"><span class="wmini">${wheelSvg(['#1f4230','#c99a3e','#2e5c3f','#4a7a52','#1f4230','#c99a3e','#2e5c3f','#4a7a52'].map(c=>({c})),40)}</span><span><b>Nemůžete se rozhodnout?</b><small>Zatočte kolem štěstí</small></span></button>
<button class="libbtn" data-a="lib"><span class="libart">${['castle','coffee','lookout','tent'].map(k=>`<i>${scene(k)}</i>`).join('')}</span><span><b>Všechny nápady</b><small>${allIdeas().length} nápadů a hledání</small></span></button></div>`}
/* hlavní stránka: odznak na dosah */
function nextBadgeCard(){const nb=nextBadge();if(!nb)return '';const b=BADGES[nb.i];
 return `<button class="nextb" data-badge="${nb.i}">${medal(nb.i,false,'near')}<span class="nbt"><small>Odznak na dosah</small><b>${esc(b[1])}</b><span class="nbp"><span><i style="width:${Math.round(nb.c/nb.t*100)}%"></i></span><em>${nb.c} z ${nb.t}</em></span><span class="nbg">${esc(b[2])}</span></span><span class="arr">›</span></button>`}
/* hlavička hlavní stránky: drobné úspěchy jako štítky a ozdoba podle ročního období */
function heroChips(){const n=D.entries.length;if(!n)return '';const st=streak(),p=points(),g=BADGES.filter(b=>b[3](E())).length;
 return `<div class="hchips">${st?`<button data-tab="uspechy">${ic('flame')}${st} ${plural(st,'týden','týdny','týdnů')} v řadě</button>`:''}<button data-tab="uspechy">${ic('star')}${p} ${plural(p,'bod','body','bodů')}</button><button data-tab="uspechy">${ic('crown')}${g} ${plural(g,'odznak','odznaky','odznaků')}</button></div>`}
function heroDeco(){const m=new Date().getMonth()+1;let o='';
 if([12,1,2].includes(m))for(let i=0;i<26;i++)o+=`<i class="fl" style="left:${(i*41)%100}%;animation-delay:-${(i*.73)%9}s;animation-duration:${7+(i%5)*1.6}s;--s:${2+(i%3)}px;opacity:${.45+(i%4)*.14}"></i>`;
 else if([9,10,11].includes(m))for(let i=0;i<10;i++)o+=`<i class="lf" style="left:${(i*37)%100}%;animation-delay:-${(i*1.3)%10}s;animation-duration:${9+(i%4)*2}s;background:${['#e8a33d','#d9480f','#b5361c'][i%3]}"></i>`;
 return o?`<div class="hdeco" aria-hidden="true">${o}</div>`:''}

function vLib(){
 return `<button class="back" data-a="home">‹ Zpět</button><h2>Knihovna nápadů</h2>
<label class="searchbox">${ic('search')}<input type="search" id="libq" placeholder="Hledat: kavárna, Zvíkov, pivo…" value="${esc(S.q)}" autocomplete="off"></label>
<div class="chips">${[['all','Vše'],...Object.entries(CATS).filter(([k])=>k!=='n'||showNoc()).map(([k,c])=>[k,c[0]])].map(([k,l])=>`<button class="chip ${S.libCat===k?'on':''}" data-libcat="${k}">${l}</button>`).join('')}</div>
<div id="libl"></div>`}
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function drawLib(){
 const el=document.getElementById('libl');if(!el)return;const q=norm(S.q),dn=doneSet();
 const arr=allIdeas().filter(x=>(S.libCat==='all'||x.c===S.libCat)&&(!q||norm(x.n+' '+x.d+' '+(x.place||'')+' '+(x.tags||[]).join(' ')).includes(q))).sort((a,b)=>(dn.has(a.id)-dn.has(b.id))||a.n.localeCompare(b.n,'cs'));
 el.innerHTML=arr.length?`<p class="note" style="margin:0 0 8px">${arr.length} ${plural(arr.length,'nápad','nápady','nápadů')}</p>`+arr.map(x=>`<button class="arow lib ${dn.has(x.id)?'done':''}" data-prev="${esc(x.id)}"><div class="th">${scene(x.sc)}</div><div><b>${esc(x.n)}</b><span>${CATS[x.c][0]} · ${esc(kmLabel(x))}${dn.has(x.id)?' · splněno ✓':isActive(x.id)?' · rozpracováno':''}</span></div><span class="go">›</span></button>`).join(''):'<div class="empty"><b>Nic jsme nenašli</b>Zkuste jiné slovo.</div>';
}

function vCat(){
 if(!S.pair.length)deal();const cards=S.pair.map(byId).filter(Boolean);
 return `<button class="back" data-a="home">‹ Zpět na výběr</button>
<div class="cathead"><div><h2>${CATS[S.cat][0]}</h2><div class="ctxline"><button class="ctx" data-a="home" aria-label="Změnit místo">${ic(loc()==='cz'?'map':'pin')}${base().around}</button><span>${CATS[S.cat][1]}</span></div></div>
<div class="filters"><div class="seg">${[['all','Vše'],['out','Venku'],['in','Uvnitř']].map(f=>`<button class="${S.env===f[0]?'on':''}" data-env="${f[0]}">${f[1]}</button>`).join('')}</div><button class="tgl ${S.free?'on':''}" data-a="free"><i></i>Jen zdarma</button></div></div>
<div class="pair">${cards.length?cards.map((x,i)=>`<div class="card${S.cin===i?(S.cdir>0?' cin cinl':' cin'):''}" data-i="${i}" data-id="${esc(x.id)}" role="button" tabindex="0" aria-label="${esc(x.n)}, otevřít detail"><div class="top">${scene(x.sc)}${whyOf(x)?`<span class="why">${ic('heartfill')}Podle hvězdiček</span>`:''}<span class="env">${ic(x.o?'sun':x.km==='doma'?'home':'pin')}<b>${x.o?'Venku':x.km==='doma'?'Doma':'Uvnitř'}</b></span></div><div class="body"><h4>${esc(x.n)}</h4>${whyOf(x)?`<div class="whyt">${esc(whyOf(x))}</div>`:''}<p>${esc(x.d)}</p><div class="tags">${tagHtml(x)}</div><div class="cfoot"><span class="lock">${ic('lock')} Side quest čeká</span><button class="swapb" data-swap="${i}" aria-label="Ukázat jiný nápad">${ic('refresh')} Jiný</button></div></div></div>`).join(''):emptyCat()}</div>
${cards.length?`<p class="hint">Ťukněte na kartu pro detail · „Jiný“ nebo smetení stranou ji vymění</p>`:''}
${cards.length?`<div class="center"><button class="btn ghost" data-a="shuffle">${ic('shuffle')} Zamíchat</button><button class="btn ghost" data-a="wheel">${ic('wheel')} Kolo štěstí</button></div>`:''}`}

const entryList=arr=>arr.map(e=>`<button class="entry" data-entry="${e.uid}"><div class="th">${scene(e.idea.sc)}</div><div><b>${esc(e.idea.n)}</b><span>${fd(e.date)}${e.quest?' · quest splněn':''}${e.photos.length?` · ${e.photos.length} ${plural(e.photos.length,'fotka','fotky','fotek')}`:''}</span></div><span class="st">${'★'.repeat(e.stars||0)}</span></button>`).join('');
function vDenik(){
 if(!S.month){const n=new Date();S.month=[n.getFullYear(),n.getMonth()]}
 const [y,m]=S.month,first=new Date(y,m,1),days=new Date(y,m+1,0).getDate(),off=(first.getDay()+6)%7;
 const mk=d=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;const has=new Set(D.entries.map(e=>e.date)),hasN=new Set(D.entries.filter(e=>e.idea&&e.idea.c==='n').map(e=>e.date)),hasO=new Set(D.entries.filter(e=>!e.idea||e.idea.c!=='n').map(e=>e.date));const t=today();
 let g='Po Út St Čt Pá So Ne'.split(' ').map(d=>`<div class="dn">${d}</div>`).join('')+'<div></div>'.repeat(off);
 for(let d=1;d<=days;d++){const k=mk(d);g+=has.has(k)?`<button class="d has${hasN.has(k)?(hasO.has(k)?' both':' noc'):''} ${k===t?'today':''}" data-day="${k}" ${hasN.has(k)?'aria-label="'+d+'. – i výprava Na noc"':''}>${d}</button>`:`<div class="d ${k===t?'today':''}">${d}</div>`}
 const list=[...D.entries].sort((a,b)=>b.date.localeCompare(a.date));
 const dv=S.dview==='gal'?'gal':'cal';
 const head=`<h2>Náš deník</h2>${storyCta('denik')}${D.entries.length?`<div class="seg dseg" role="tablist"><button role="tab" class="${dv==='cal'?'on':''}" aria-selected="${dv==='cal'}" data-a="dview" data-v="cal">${ic('calendar')}Kalendář</button><button role="tab" class="${dv==='gal'?'on':''}" aria-selected="${dv==='gal'}" data-a="dview" data-v="gal">${ic('image')}Galerie</button></div>`:''}`;
 if(dv==='gal')return head+`<div class="gwrap">${vGalerie()}</div>`;
 return `${head}<div class="split"><div class="cal"><div class="calh"><button data-a="prev" aria-label="Předchozí měsíc">‹</button><span>${MONTHS[m]} ${y}</span><button data-a="next" aria-label="Další měsíc">›</button></div><div class="grid7">${g}</div>${D.entries.some(e=>e.idea&&e.idea.c==='n')?'<div class="callg"><span><i></i>Výprava</span><span><i class="n"></i>Na noc</span></div><p class="note">Ťukněte na barevný den a otevře se zápis.</p>':'<p class="note">Ťukněte na zelený den a otevře se zápis.</p>'}</div><div>${list.length?entryList(list):emptyBox('book','Deník je zatím prázdný','První splněná výprava se objeví tady, i s fotkami a hvězdičkami.','<button class="btn g" data-tab="vypravy">'+ic('compass')+' Vybrat výpravu</button>')}</div></div>`}

function vMapa(){return `<h2>Kde všude jsme byli</h2><div id="map"></div><div class="mappop" id="pop"><p class="muted">Ťukněte na bodík a otevře se vzpomínka. Číslo u bodíku je počet vzpomínek na jednom místě. Zlatý domeček schovává rande doma a výpravy bez místa.</p></div>`}
let MAP=null;
function drawMap(){
 const el=document.getElementById('map');if(!el)return;
 if(!window.L){el.innerHTML=window.PROTO?'<div class="empty" style="height:100%;display:flex;flex-direction:column;justify-content:center"><b>Mapa je v prototypu vypnutá</b>V aplikaci funguje beze změny.</div>':'<div class="empty" style="height:100%;display:flex;flex-direction:column;justify-content:center"><b>Mapa potřebuje internet</b>Připojte se a otevřete záložku znovu.</div>';return}
 if(MAP){MAP.remove();MAP=null}
 MAP=L.map(el,{zoomControl:false,attributionControl:true}).setView(HOME,9);
 const dark=document.documentElement.dataset.theme==='night';
 el.classList.toggle('darkmap',dark);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(MAP);
 const open=(arr,title)=>{if(arr.length===1)return entryDetail(arr[0].uid);layer(`<div class="small"><h2>${esc(title)}</h2><p class="muted" style="margin-top:-4px">${arr.length} ${arr.length<5?'vzpomínky':'vzpomínek'}</p>${entryList(arr.slice().sort((a,b)=>b.date.localeCompare(a.date)))}<div class="center" style="margin-top:16px"><button class="btn ghost" data-a="close">Zavřít</button></div></div>`)};
 const groups={};const homeE=[];D.entries.forEach(e=>{const l=eLoc(e);if(!l){homeE.push(e);return}const k=(+l.lat).toFixed(3)+','+(+l.lon).toFixed(3);(groups[k]=groups[k]||[]).push(e)});
 const pts=[HOME];
 Object.values(groups).forEach(arr=>{const l=eLoc(arr[0]);const p=[+l.lat,+l.lon];pts.push(p);const noc=arr.every(e=>e.idea.c==='n');
  L.marker(p,{icon:L.divIcon({className:'',html:`<div class="pin${noc?' noc':''}">${arr.length>1?`<b>${arr.length}</b>`:''}</div>`,iconSize:[22,22],iconAnchor:[11,11]})}).addTo(MAP).on('click',()=>open(arr,ePlace(arr[0])||arr[0].idea.n))});
 L.marker(HOME,{icon:L.divIcon({className:'',html:`<div class="homepin">${ic('home')}<b>${homeE.length}</b></div>`,iconSize:[34,30],iconAnchor:[17,15]}),zIndexOffset:1000}).addTo(MAP).on('click',()=>{if(!homeE.length)return toast('Zatím žádné rande doma');open(homeE,'Doma a bez místa')});
 if(pts.length>1)MAP.fitBounds(pts,{padding:[40,40],maxZoom:11});
 setTimeout(()=>MAP&&MAP.invalidateSize(),100);
}

/* úspěchy */
const E=()=>D.entries;const sc=x=>x.idea.sc;
const yums=e=>e.filter(x=>x.idea.yum).length;
const inM=(e,a)=>e.some(x=>a.includes(+x.date.slice(5,7)));
const hasTag=(e,t)=>e.some(x=>(x.idea.tags||[]).includes(t));
function streak(){const base=pd('2024-01-01');const wk=d=>Math.floor(Math.round((pd(d)-base)/864e5)/7); /* přes dny, ať letní čas neposune pondělí do minulého týdne */const set=new Set(E().map(e=>wk(e.date)));let w=wk(today());if(!set.has(w))w--;let n=0;while(set.has(w)){n++;w--}return n}
const BADGES=[
['compass','První výprava','1 rande',e=>e.length>=1],['heart','Pětka','5 rande',e=>e.length>=5],['crown','Desítka','10 rande',e=>e.length>=10],['star','Pětadvacítka','25 rande',e=>e.length>=25],['mountain','Padesátka','50 rande',e=>e.length>=50],['flame','Stovka','100 rande',e=>e.length>=100],
['pot','Kuchtíci','uvařit spolu',e=>hasTag(e,'vareni')],['cup','Ňaminkáři','10 ňaminek',e=>yums(e)>=10],['mask','Slepí gurmáni','slepá degustace',e=>hasTag(e,'degustace')],['beer','Na zdraví','pivní rande',e=>hasTag(e,'pivo')],['coffee','Kavárníci','3 kavárny',e=>e.filter(x=>(x.idea.tags||[]).includes('kava')).length>=3],['wine','Sommeliéři','vinné rande',e=>hasTag(e,'vino')],
['castle','Rytíři','hrad nebo zámek',e=>e.some(x=>['castle','chateau'].includes(sc(x)))],['eye','Výhledáři','3 rozhledny a vyhlídky',e=>e.filter(x=>sc(x)==='lookout').length>=3],['tree','Lesní duše','5 rande venku',e=>e.filter(x=>x.idea.o).length>=5],['home','Doma je doma','5 rande doma',e=>e.filter(x=>!x.idea.o).length>=5],['tent','Pod hvězdami','noc venku',e=>e.some(x=>['tent','night'].includes(sc(x)))],['theatre','Kulturní duo','divadlo, kino nebo koncert',e=>hasTag(e,'kultura')],
['bike','Šlapky','výlet na kole',e=>e.some(x=>sc(x)==='bike')],['fish','Rybáři','výlov rybníka',e=>hasTag(e,'vylov')],['flower','Jaro','rande na jaře',e=>inM(e,[3,4,5])],['sun','Léto','rande v létě',e=>inM(e,[6,7,8])],['leaf','Podzim','rande na podzim',e=>inM(e,[9,10,11])],['snow','Zima','rande v zimě',e=>inM(e,[12,1,2])],
['target','Questaři','5 side questů',e=>e.filter(x=>x.quest).length>=5],['check','Legendy questů','25 side questů',e=>e.filter(x=>x.quest).length>=25],['camera','Fotografové','20 fotek',e=>e.reduce((s,x)=>s+x.photos.length,0)>=20],['route','Cestovatelé','500 km',e=>e.reduce((s,x)=>s+(x.idea.kmv||0),0)>=500],['pin','Kouty jihu','10 různých míst',e=>new Set(e.filter(x=>x.idea.lat).map(x=>x.idea.lat.toFixed(2))).size>=10],['moon','Série','4 týdny v řadě',()=>streak()>=4]];
const LVL=[[0,'Začínající poutníci'],[100,'Stopaři'],[300,'Hraničáři'],[600,'Strážci lesa'],[1000,'Legendy Šumavy'],[2000,'Nesmrtelní poutníci']];
function vUspechy(){
 const e=E(),pts=points();
 let li=0;LVL.forEach((l,i)=>{if(pts>=l[0])li=i});const nx=LVL[li+1];const pct=nx?(pts-LVL[li][0])/(nx[0]-LVL[li][0])*100:100;
 const hrs=e.reduce((s,x)=>s+(HRS[x.idea.c]||0),0),km=e.reduce((s,x)=>s+(x.idea.kmv||0),0),got=BADGES.filter(b=>b[3](e)).length,st=streak(),y=yums(e),q=e.filter(x=>x.quest).length;
 let tr='';for(let i=0;i<26;i++)tr+=spr(i*44+(i*37%20),46,18+(i*53%22),'rgba(0,0,0,.22)');
 return `<h2>Naše úspěchy</h2>${storyCta('uspechy')}<div class="lvl"><div style="font-weight:800;opacity:.85">Úroveň ${li+1} z ${LVL.length}</div><div class="n">${LVL[li][1]}</div><div class="bar"><i style="width:${pct}%"></i></div><div style="font-size:14px;font-weight:700">${pts} ${plural(pts,'bod','body','bodů')}${nx?` · do úrovně ${esc(nx[1])} zbývá ${nx[0]-pts}`:''}</div><svg class="trees" viewBox="0 0 1100 46" preserveAspectRatio="xMidYMax slice">${tr}</svg></div>
 <div class="stats">${[['compass',e.length,'rande celkem'],['clock',hrs,plural(hrs,'hodina spolu','hodiny spolu','hodin spolu')],['route',km,'km na cestách'],['cup',y,plural(y,'snězená ňaminka','snězené ňaminky','snězených ňaminek')],['target',q,plural(q,'splněný quest','splněné questy','splněných questů')],['flame',st,plural(st,'týden','týdny','týdnů')+' v řadě']].map(s=>`<div class="stat">${ic(s[0])}<div><b>${s[1]}</b><span>${s[2]}</span></div></div>`).join('')}</div>
 ${(()=>{const pr=Object.entries(PREF).filter(([k,v])=>v.n).sort((p,q)=>q[1].avg-p[1].avg||q[1].n-p[1].n).slice(0,6);return pr.length?`<div class="secth" style="margin-top:24px"><b>Co vás baví nejvíc</b><span>podle hvězdiček</span></div><div class="likes">${pr.map(([k,v])=>`<div class="like"><span class="ln">${esc(k[0].toUpperCase()+k.slice(1))}<small>${v.n}× ${v.n===1?'výprava':v.n<5?'výpravy':'výprav'}</small></span><span class="lb"><i style="width:${v.avg/5*100}%"></i></span><b>${v.avg.toFixed(1).replace('.',',')} ★</b></div>`).join('')}</div><p class="note">Typy, které hodnotíte výš, vám aplikace nabízí častěji. Pořád ale přimíchává i něco nového.</p>`:''})()}
 <div class="secth" style="margin-top:24px"><b>Odznaky</b><span>${got} z ${BADGES.length}</span></div><div class="badges">${BADGES.map((b,i)=>`<button class="badge ${b[3](e)?'':'off'}" data-badge="${i}">${medal(i,b[3](e))}<span class="bn">${b[1]}</span><small>${b[2]}</small></button>`).join('')}</div>`}

function vNast(){
 const nb=D.lastBackup?Math.round((pd(today())-pd(D.lastBackup))/864e5):null;
 return `<h2>Nastavení</h2>
 ${D.entries.length&&(nb===null||nb>30)?`<div class="quest" style="margin:0 0 8px">${ic('download')}<div><b>${nb===null?'Ještě nemáte zálohu do souboru':'Poslední záloha do souboru je '+nb+' dní stará'}</b>Deník je v bezpečí i v úložišti, vlastní kopie se ale hodí jako pojistka navíc.</div></div>`:''}
 ${(()=>{const {rise,set}=sunToday();const m=D.theme||'auto';return `<div class="setblock"><b>Vzhled</b><div class="themesw" role="radiogroup" aria-label="Vzhled">${[['auto','Podle slunce','linear-gradient(90deg,#eef3ec 0 50%,#10201a 50%)'],['day','Šalvěj','linear-gradient(160deg,#2d5f41,#eef3ec)'],['night','Lesní noc','linear-gradient(170deg,#0b1712,#1f4230)']].map(([k,l,g])=>`<button role="radio" aria-checked="${m===k}" class="${m===k?'on':''}" data-theme="${k}"><i style="background:${g}"></i>${l}</button>`).join('')}</div><p class="note" style="margin-top:4px">${m==='auto'?`Přes den šalvěj, po západu slunce lesní noc. Dnes ${base().from==='z Buděk'?'v Buďkách':'v Písku'}: východ ${hhmm(rise)}, západ ${hhmm(set)}.`:'Vzhled je nastavený ručně.'}</p></div>`})()}

 ${allIdeas().some(x=>x.c==='n')?`<div class="setblock"><b>Na noc</b><p class="note" style="margin:4px 0 10px">Pikantní nápady jen pro vás dva. Když kategorii skryjete, nebude vidět na hlavní obrazovce ani v knihovně.</p><button class="tgl noctgl ${D.shownoc!==false?'on':''}" data-a="noctgl" role="switch" aria-checked="${D.shownoc!==false}"><i></i>Zobrazovat Na noc</button></div>`:''}
 ${CLOUD_ON?cloudBlock():(()=>{const o=other();return `<div class="setblock sync"><b>Společný deník</b>${D.me?`<p class="note" style="margin:4px 0 12px">Tenhle telefon je ${esc(WHO[D.me].n==='Sára'?'Sářin':'Fílův')}. Pošlete ${esc(o.to)} soubor třeba přes WhatsApp nebo AirDrop, ${esc(o.n==='Sára'?'ona':'on')} ho načte a deníky se sloučí. Pak to samé obráceně.${D.lastSync?` Naposledy sloučeno ${fd(D.lastSync)}.`:''}</p><div class="syncbtns"><button class="btn g" data-a="sendsync">${ic('download')} Poslat ${esc(o.to)}</button><label class="btn ghost">${ic('upload')} Načíst ${esc(o.from)}<input type="file" accept=".json,application/json" id="syncIn" aria-label="Načíst soubor ${esc(o.from)}"></label></div><button class="linkb" data-me="">Změnit, čí je telefon</button>`:`<p class="note" style="margin:4px 0 12px">Deník můžete mít oba stejný. Nejdřív vyberte, čí je tenhle telefon.</p><div class="syncbtns"><button class="btn ghost" data-me="sara">Sářin telefon</button><button class="btn ghost" data-me="fila">Fílův telefon</button></div>`}</div>`})()}
 <button class="set" data-a="onb"><div>Jak to funguje<span>Krátký průvodce aplikací</span></div>${ic('help','width="22" height="22"')}</button>
 <button class="set" data-a="custom"><div>Přidat vlastní nápad<span>Název, popis, délka, štítky a side quest</span></div>${ic('plus','width="22" height="22"')}</button>
 ${D.custom.length?`<button class="set" data-a="customlist"><div>Naše vlastní nápady<span>${D.custom.length} ${plural(D.custom.length,'nápad','nápady','nápadů')} · upravit nebo smazat</span></div>${ic('edit','width="22" height="22"')}</button>`:''}
 <div class="set"><div>Nahrát nové nápady<span>Balíček nápadů (soubor .json)</span></div>${ic('upload','width="22" height="22"')}<input type="file" accept=".json,application/json" id="packIn" aria-label="Nahrát balíček"></div>
 <button class="set" data-a="backup"><div>Zálohovat deník<span>${D.lastBackup?'Naposledy '+fd(D.lastBackup):'Uloží zápisy i fotky do jednoho souboru'}</span></div>${ic('download','width="22" height="22"')}</button>
 <div class="set"><div>Obnovit ze zálohy<span>Načte deník ze souboru zálohy</span></div>${ic('upload','width="22" height="22"')}<input type="file" accept=".json,application/json" id="restoreIn" aria-label="Obnovit zálohu"></div>
 <p class="note">V knihovně je ${allIdeas().length} nápadů (${BUILTIN.length} základních${D.packs.length?`, ${D.packs.length} z balíčků`:''}${D.custom.length?`, ${D.custom.length} vlastních`:''}). Splněno ${D.entries.length}.</p>
 <p class="note">Deník se ukládá v telefonu a v zabezpečeném úložišti v EU. Přístup k němu máte po přihlášení jen vy dva.</p>`}

