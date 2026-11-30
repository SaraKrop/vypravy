/* Výpravy Sáry a Fíly – aplikace. Všechna data zůstávají v tomto zařízení (IndexedDB). */
(function(){
'use strict';
const {scene,spr}=window.SCENES;
const BUILTIN=(window.IDEAS||[]).map(x=>({...x,id:String(x.id)}));

/* ---------- ikonky ---------- */
const I={
compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
book:'<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4Z"/><path d="M20 4h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5Z"/>',
map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/>',
star:'<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9Z"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
home:'<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
shuffle:'<path d="M3 6h4l10 12h4M3 18h4l3-4M14 10l3-4h4M18 3l3 3-3 3M18 15l3 3-3 3"/>',
tree:'<path d="M12 2 5 12h4l-3 5h12l-3-5h4L12 2Z"/><path d="M12 17v5"/>',
pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6Z"/><path d="M2 10h20M9 6c0-1 1-1 1-2M14 6c0-1 1-1 1-2"/>',
castle:'<path d="M4 21V9h3V6h2v3h2V5h2v4h2V6h2v3h3v12Z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>',
tent:'<path d="M12 3 2 20h20L12 3Z"/><path d="M12 3v17M9 20l3-6 3 6"/>',
flame:'<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8a7 7 0 0 0 7 7Z"/>',
heart:'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11Z"/>',
crown:'<path d="m3 8 4 4 5-7 5 7 4-4-2 11H5Z"/>',
cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6Z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2M8 2v3M12 2v3"/>',
beer:'<path d="M5 8h11v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z"/><path d="M16 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2M5 8a3 3 0 0 1 3-4 3 3 0 0 1 5 0 3 3 0 0 1 3 4M9 12v5M12 12v5"/>',
bike:'<circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/><path d="m6 16 4-8h5l3 8M10 8 8 5H6M12 16l3-8"/>',
fish:'<path d="M3 12c3-5 9-6 13-3l5-3v12l-5-3c-4 3-10 2-13-3Z"/><circle cx="8" cy="11" r=".8"/>',
leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 14 10"/>',
snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>',
flower:'<circle cx="12" cy="9" r="3"/><path d="M12 6a3 3 0 1 1 3 3 3 3 0 1 1-3 3 3 3 0 1 1-3-3 3 3 0 1 1 3-3M12 12v10M12 18c-2-2-5-2-6-1M12 16c2-2 5-2 6-1"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
moon:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10Z"/>',
camera:'<path d="M3 8h4l2-3h6l2 3h4v12H3Z"/><circle cx="12" cy="13" r="4"/>',
pin:'<path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>',
route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h8"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
mask:'<path d="M2 10c4-3 16-3 20 0-1 4-5 6-10 6S3 14 2 10Z"/><path d="M7 10.5h3M14 10.5h3"/>',
coffee:'<path d="M3 9h14v4a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Z"/><path d="M17 10h1a3 3 0 0 1 0 6h-1M7 3c0 1 1 1 1 2M11 3c0 1 1 1 1 2"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
mountain:'<path d="m3 20 6-11 4 6 2-3 6 8Z"/><path d="m8 11 1.5 1.5L11 11"/>',
theatre:'<path d="M4 4h9v6a4.5 4.5 0 0 1-9 0Z"/><path d="M11 10h9v6a4.5 4.5 0 0 1-9 0"/><path d="M7 8h.01M10 8h.01M14 14h.01M17 14h.01"/>',
wine:'<path d="M8 3h8l-1 7a3 3 0 0 1-6 0Z"/><path d="M12 13v7M8 21h8"/>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 21h16"/>',
upload:'<path d="M12 21V9m-5 5 5-5 5 5M4 3h16"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
edit:'<path d="M4 20h4L20 8l-4-4L4 16Z"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
refresh:'<path d="M20 11A8 8 0 0 0 6 6L4 8M4 4v4h4M4 13a8 8 0 0 0 14 5l2-2M20 20v-4h-4"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>'};
const ic=(n,a='')=>`<svg ${a} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||I.star}</svg>`;
const LOGO='<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 42C13 34 5 26 6 16c1-6 7-9 12-6 3 2 5 5 6 9Z" fill="#1f4230"/><path d="M24 42c11-8 19-16 18-26-1-6-7-9-12-6-3 2-5 5-6 9Z" fill="#4a7a52"/><path d="M24 40C20 30 16 22 11 15M24 40c4-10 8-18 13-25" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/></svg>';

/* ---------- konstanty ---------- */
const CATS={h:['Hodinka','do 1 hodiny','river'],v:['Večer doma','2–3 hodiny','talk'],p:['Půl dne','asi 4 hodiny','picnic'],d:['Celý den','od rána do večera','town'],w:['Víkend','2 dny','tent']};
const PTS={h:10,v:15,p:25,d:35,w:50},HRS={h:1,v:3,p:4,d:9,w:30};
const EFF=['','Pohoda','Procházka','Výprava'];
const DIST=['doma','v Písku','do 20 km','do 60 km','dál'];
const SEAS={j:'Jaro',l:'Léto',p:'Podzim',z:'Zima'};
const HOME=[49.3088,14.1475];
const MONTHS=['leden','únor','březen','duben','květen','červen','červenec','srpen','září','říjen','listopad','prosinec'];

/* ---------- úložiště (IndexedDB) ---------- */
const DB={db:null,
 open(){return new Promise((res,rej)=>{const r=indexedDB.open('vypravy',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('kv');d.createObjectStore('photos')};r.onsuccess=()=>{this.db=r.result;res()};r.onerror=()=>rej(r.error)})},
 tx(store,mode,fn){return new Promise((res,rej)=>{const t=this.db.transaction(store,mode);const s=t.objectStore(store);const out=fn(s);t.oncomplete=()=>res(out&&out.result!==undefined?out.result:out);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})},
 get(store,k){return new Promise((res,rej)=>{const r=this.db.transaction(store).objectStore(store).get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
 put(store,k,v){return this.tx(store,'readwrite',s=>{s.put(v,k)})},
 del(store,k){return this.tx(store,'readwrite',s=>{s.delete(k)})},
 keys(store){return new Promise((res,rej)=>{const r=this.db.transaction(store).objectStore(store).getAllKeys();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
 clear(store){return this.tx(store,'readwrite',s=>{s.clear()})}};

const blank=()=>({v:1,entries:[],active:[],tried:[],custom:[],packs:[],memoKey:'',lastBackup:'',created:today()});
let D=blank();
const save=()=>DB.put('kv','state',D).catch(e=>toast('Uložení se nepovedlo: '+e.message));

/* ---------- pomocné ---------- */
function today(){const d=new Date();return iso(d)}
function iso(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
const pd=s=>new Date(s+'T12:00');
const fd=s=>{const d=pd(s);return `${d.getDate()}. ${d.getMonth()+1}. ${d.getFullYear()}`};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plural=(n,a,b,c)=>n==1?a:(n>=2&&n<=4?b:c);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const dots=n=>`<span class="dots">${[1,2,3].map(i=>`<i class="${i>n?'o':''}"></i>`).join('')}</span>`;
const seasonNow=()=>{const m=new Date().getMonth()+1;return m>=3&&m<=5?'j':m>=6&&m<=8?'l':m>=9&&m<=11?'p':'z'};
const mapsUrl=x=>x.lat?`https://maps.apple.com/?ll=${x.lat},${x.lon}&q=${encodeURIComponent(x.place||x.n)}`:`https://maps.apple.com/?q=${encodeURIComponent(x.place)}`;

function allIdeas(){return [...BUILTIN,...D.packs,...D.custom]}
let IDX={};function reindex(){IDX={};allIdeas().forEach(x=>IDX[x.id]=x)}
const byId=id=>IDX[String(id)];
const snap=x=>({n:x.n,sc:x.sc,c:x.c,o:x.o?1:0,lat:x.lat||null,lon:x.lon||null,kmv:x.kmv||0,yum:x.yum?1:0,place:x.place||'',q:x.q||'',tags:x.tags||[]});
const doneSet=()=>new Set(D.entries.map(e=>String(e.id)));
const isActive=id=>D.active.some(a=>String(a.id)===String(id));
const isTried=id=>D.tried.includes(String(id));

const tagHtml=x=>`${x.p?`<span class="tag">${dots(x.p)} Kč</span>`:'<span class="tag free">Zdarma</span>'}<span class="tag">${dots(x.e||1)} ${EFF[x.e||1]}</span><span class="tag">${x.km==='doma'?'Doma':esc(x.km||'')}</span>${x.s&&x.s.length<3?`<span class="tag season">${x.s.split('').map(k=>SEAS[k]).join(', ')}</span>`:''}${x.own?'<span class="tag own">Náš nápad</span>':''}${isTried(x.id)?'<span class="tag tried">Už jsme to zkoušeli</span>':''}`;

/* ---------- foto ---------- */
const urlCache={};
async function photoUrl(id){if(urlCache[id])return urlCache[id];const b=await DB.get('photos',id);if(!b)return '';return urlCache[id]=URL.createObjectURL(b)}
function compress(file){return new Promise((res,rej)=>{const img=new Image();const u=URL.createObjectURL(file);img.onload=()=>{const M=1600,s=Math.min(1,M/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error('foto')),'image/jpeg',.82)};img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('Fotku se nepodařilo načíst'))};img.src=u})}
async function fillPhotos(root){for(const el of root.querySelectorAll('img[data-ph]')){el.src=await photoUrl(el.dataset.ph)}}

/* ---------- stav UI ---------- */
let S={tab:'vypravy',cat:null,lib:false,libCat:'all',q:'',env:'all',free:false,pair:[],month:null};
const relDay=s=>{const n=Math.round((pd(s)-pd(today()))/864e5);if(n===0)return 'Dnes';if(n===1)return 'Zítra';if(n===2)return 'Pozítří';if(n>2&&n<=7)return `Za ${n} ${plural(n,'den','dny','dní')}`;if(n<0)return `Mělo být ${fd(s)}`;return fd(s)};

function pool(){const dn=doneSet(),sn=seasonNow();return allIdeas().filter(x=>x.c===S.cat&&!dn.has(x.id)&&!isActive(x.id)&&(!x.s||x.s.includes(sn))&&(S.env==='all'||(S.env==='out')===!!x.o)&&(!S.free||!x.p))}
function countCat(k){const dn=doneSet(),sn=seasonNow();return allIdeas().filter(x=>x.c===k&&!dn.has(x.id)&&!isActive(x.id)&&(!x.s||x.s.includes(sn))).length}
function deal(){S.pair=pool().sort(()=>Math.random()-.5).slice(0,2).map(x=>x.id)}
function swap(i){const a=pool().filter(x=>!S.pair.includes(x.id));if(!a.length){S.pair.splice(i,1);render();toast('Další nápady v tomhle výběru došly');return}S.pair[i]=a[Math.floor(Math.random()*a.length)].id;render()}

/* ---------- vzpomínky ---------- */
function memo(){
 const now=new Date(),dow=now.getDay();if(dow!==0&&dow!==6)return null;
 const sat=new Date(now);sat.setDate(now.getDate()-(dow===0?1:0));const key=iso(sat);if(D.memoKey===key)return null;
 const near=(e,months)=>{const t=new Date(now);t.setMonth(t.getMonth()-months);return Math.abs(pd(e.date)-t)<=3*864e5};
 for(const [m,lbl] of [[12,'Před rokem'],[6,'Před půl rokem'],[3,'Před třemi měsíci']]){const e=D.entries.find(x=>near(x,m));if(e)return {key,t:lbl,b:`jste byli na výpravě „${e.idea.n}“${e.stars?` a dali jí ${e.stars} ${plural(e.stars,'hvězdičku','hvězdičky','hvězdiček')}`:''}.`,entry:e.uid}}
 if(D.entries.length){const last=[...D.entries].sort((a,b)=>b.date.localeCompare(a.date))[0];const days=Math.round((pd(today())-pd(last.date))/864e5);if(days>=7)return {key,t:`Už ${days} ${plural(days,'den','dny','dní')} bez výpravy`,b:`Naposledy jste byli na výpravě „${last.idea.n}“. Co takhle dneska něco nového?`}}
 return {key,t:'Je víkend!',b:'Nechcete si dneska dát rande? Vyberte si délku a jdeme na to.'};
}

/* ---------- pohledy ---------- */
function vHome(){
 const act=D.active.map(a=>({a,x:byId(a.id)||a.idea})).filter(o=>o.x).sort((p,q)=>(p.a.plan||'9999').localeCompare(q.a.plan||'9999'));const m=memo();
 return `${m?`<button class="memo" data-memo="${m.entry||''}" data-key="${m.key}">${ic('book')}<div><b>${esc(m.t)}</b><span>${esc(m.b)}</span></div><span class="x2" data-a="memoclose" aria-label="Zavřít">×</span></button>`:''}
${act.length?`<div class="secth"><b>Rozpracované výpravy</b><span>${act.length} ze 3</span></div><div class="active">${act.map(({a,x})=>`<button class="arow" data-act="${esc(a.id)}"><div class="th">${scene(x.sc)}</div><div><b>${esc(x.n)}</b>${a.plan?`<span class="plan">${ic('calendar')}${relDay(a.plan)}</span>`:`<span><i class="pulse"></i>${CATS[x.c][0]} · od ${fd(a.start)}</span>`}</div><span class="go">›</span></button>`).join('')}</div>`:''}
<h2>Kam vyrazíme?</h2>
<div class="tiles">${Object.entries(CATS).map(([k,c])=>{const n=countCat(k);return `<button class="tile" data-cat="${k}"><div class="th">${scene(c[2])}</div><div><b>${c[0]}</b><span>${c[1]} · ${n} ${plural(n,'nápad','nápady','nápadů')}</span></div><span class="arr">›</span></button>`}).join('')}</div>
<button class="libbtn" data-a="lib">${ic('grid')}<span>Procházet všechny nápady<small>${allIdeas().length} nápadů, hledání podle názvu i místa</small></span><span class="arr">›</span></button>`}

function vLib(){
 return `<button class="back" data-a="home">‹ Zpět</button><h2>Knihovna nápadů</h2>
<label class="searchbox">${ic('search')}<input type="search" id="libq" placeholder="Hledat: kavárna, Zvíkov, pivo…" value="${esc(S.q)}" autocomplete="off"></label>
<div class="chips">${[['all','Vše'],...Object.entries(CATS).map(([k,c])=>[k,c[0]])].map(([k,l])=>`<button class="chip ${S.libCat===k?'on':''}" data-libcat="${k}">${l}</button>`).join('')}</div>
<div id="libl"></div>`}
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function drawLib(){
 const el=document.getElementById('libl');if(!el)return;const q=norm(S.q),dn=doneSet();
 const arr=allIdeas().filter(x=>(S.libCat==='all'||x.c===S.libCat)&&(!q||norm(x.n+' '+x.d+' '+(x.place||'')+' '+(x.tags||[]).join(' ')).includes(q))).sort((a,b)=>(dn.has(a.id)-dn.has(b.id))||a.n.localeCompare(b.n,'cs'));
 el.innerHTML=arr.length?`<p class="note" style="margin:0 0 8px">${arr.length} ${plural(arr.length,'nápad','nápady','nápadů')}</p>`+arr.map(x=>`<button class="arow lib ${dn.has(x.id)?'done':''}" data-prev="${esc(x.id)}"><div class="th">${scene(x.sc)}</div><div><b>${esc(x.n)}</b><span>${CATS[x.c][0]} · ${x.km==='doma'?'doma':esc(x.km)}${dn.has(x.id)?' · splněno ✓':isActive(x.id)?' · rozpracováno':''}</span></div><span class="go">›</span></button>`).join(''):'<div class="empty"><b>Nic jsme nenašli</b>Zkuste jiné slovo.</div>';
}

function vCat(){
 if(!S.pair.length)deal();const cards=S.pair.map(byId).filter(Boolean);
 return `<button class="back" data-a="home">‹ Všechny délky</button>
<div class="cathead"><div><h2>${CATS[S.cat][0]}</h2><div class="muted" style="font-weight:700">${CATS[S.cat][1]}</div></div>
<div class="filters"><div class="seg">${[['all','Vše'],['out','Venku'],['in','Doma']].map(f=>`<button class="${S.env===f[0]?'on':''}" data-env="${f[0]}">${f[1]}</button>`).join('')}</div><button class="tgl ${S.free?'on':''}" data-a="free"><i></i>Jen zdarma</button></div></div>
<div class="pair">${cards.length?cards.map((x,i)=>`<div class="card" data-i="${i}" data-id="${esc(x.id)}" role="button" tabindex="0" aria-label="${esc(x.n)}, otevřít detail"><div class="top">${scene(x.sc)}<span class="env" title="${x.o?'Venku':'Doma'}">${ic(x.o?'sun':'home')}</span></div><div class="body"><h4>${esc(x.n)}</h4><p>${esc(x.d)}</p><div class="tags">${tagHtml(x)}</div><div class="cfoot"><span class="lock">${ic('lock')} Side quest čeká</span><button class="swapb" data-swap="${i}" aria-label="Ukázat jiný nápad">${ic('refresh')} Jiný</button></div></div></div>`).join(''):`<div class="empty"><b>Tady je teď prázdno</b>Zkuste jiné filtry, nebo si v Nastavení nahrajte nový balíček nápadů.</div>`}</div>
${cards.length?`<p class="hint">Ťukněte na kartu pro detail · „Jiný“ nebo smetení stranou ji vymění</p>`:''}
<div class="center"><button class="btn ghost" data-a="shuffle">${ic('shuffle')} Zamíchat</button></div>`}

const entryList=arr=>arr.map(e=>`<button class="entry" data-entry="${e.uid}"><div class="th">${scene(e.idea.sc)}</div><div><b>${esc(e.idea.n)}</b><span>${fd(e.date)}${e.quest?' · quest splněn':''}${e.photos.length?` · ${e.photos.length} ${plural(e.photos.length,'fotka','fotky','fotek')}`:''}</span></div><span class="st">${'★'.repeat(e.stars||0)}</span></button>`).join('');
function vDenik(){
 if(!S.month){const n=new Date();S.month=[n.getFullYear(),n.getMonth()]}
 const [y,m]=S.month,first=new Date(y,m,1),days=new Date(y,m+1,0).getDate(),off=(first.getDay()+6)%7;
 const mk=d=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;const has=new Set(D.entries.map(e=>e.date));const t=today();
 let g='Po Út St Čt Pá So Ne'.split(' ').map(d=>`<div class="dn">${d}</div>`).join('')+'<div></div>'.repeat(off);
 for(let d=1;d<=days;d++){const k=mk(d);g+=has.has(k)?`<button class="d has ${k===t?'today':''}" data-day="${k}">${d}</button>`:`<div class="d ${k===t?'today':''}">${d}</div>`}
 const list=[...D.entries].sort((a,b)=>b.date.localeCompare(a.date));
 return `<h2>Náš deník</h2><div class="split"><div class="cal"><div class="calh"><button data-a="prev" aria-label="Předchozí měsíc">‹</button><span>${MONTHS[m]} ${y}</span><button data-a="next" aria-label="Další měsíc">›</button></div><div class="grid7">${g}</div><p class="note">Ťukněte na zelený den a otevře se zápis.</p></div><div>${list.length?entryList(list):'<div class="empty"><b>Deník je zatím prázdný</b>První splněná výprava se objeví tady.</div>'}</div></div>`}

function vMapa(){return `<h2>Kde všude jsme byli</h2><div id="map"></div><div class="mappop" id="pop"><p class="muted">Ťukněte na bodík. Zlatý domeček v Písku schovává všechna rande doma.</p></div>`}
let MAP=null;
function drawMap(){
 const el=document.getElementById('map');if(!el)return;
 if(!window.L){el.innerHTML='<div class="empty" style="height:100%;display:flex;flex-direction:column;justify-content:center"><b>Mapa potřebuje internet</b>Připojte se a otevřete záložku znovu.</div>';return}
 if(MAP){MAP.remove();MAP=null}
 MAP=L.map(el,{zoomControl:false,attributionControl:true}).setView(HOME,9);
 const dark=matchMedia('(prefers-color-scheme: dark)').matches;
 if(dark)L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',{maxZoom:18,subdomains:'abcd',attribution:'© OpenStreetMap © CARTO'}).addTo(MAP);
 else L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(MAP);
 const pop=document.getElementById('pop');const show=arr=>{pop.innerHTML=entryList(arr)};
 const groups={};D.entries.filter(e=>e.idea.o&&e.idea.lat).forEach(e=>{const k=e.idea.lat.toFixed(3)+','+e.idea.lon.toFixed(3);(groups[k]=groups[k]||[]).push(e)});
 const pts=[HOME];
 Object.values(groups).forEach(arr=>{const p=[arr[0].idea.lat,arr[0].idea.lon];pts.push(p);L.marker(p,{icon:L.divIcon({className:'',html:'<div class="pin"></div>',iconSize:[22,22],iconAnchor:[11,11]})}).addTo(MAP).on('click',()=>show(arr))});
 const homeE=D.entries.filter(e=>!e.idea.o);
 L.marker(HOME,{icon:L.divIcon({className:'',html:`<div class="homepin">${ic('home')}<b>${homeE.length}</b></div>`,iconSize:[34,30],iconAnchor:[17,15]}),zIndexOffset:1000}).addTo(MAP).on('click',()=>{pop.innerHTML=`<h3 style="margin-top:0">Rande doma (${homeE.length})</h3>${homeE.length?entryList(homeE):'<p class="muted">Zatím žádné.</p>'}`});
 if(pts.length>1)MAP.fitBounds(pts,{padding:[40,40],maxZoom:11});
 setTimeout(()=>MAP&&MAP.invalidateSize(),100);
}

/* úspěchy */
const E=()=>D.entries;const sc=x=>x.idea.sc;
const yums=e=>e.filter(x=>x.idea.yum).length;
const inM=(e,a)=>e.some(x=>a.includes(+x.date.slice(5,7)));
const hasTag=(e,t)=>e.some(x=>(x.idea.tags||[]).includes(t));
function streak(){const base=pd('2024-01-01');const wk=d=>Math.floor((pd(d)-base)/6048e5);const set=new Set(E().map(e=>wk(e.date)));let w=wk(today());if(!set.has(w))w--;let n=0;while(set.has(w)){n++;w--}return n}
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
 return `<h2>Naše úspěchy</h2><div class="lvl"><div style="font-weight:800;opacity:.85">Úroveň ${li+1} z ${LVL.length}</div><div class="n">${LVL[li][1]}</div><div class="bar"><i style="width:${pct}%"></i></div><div style="font-size:14px;font-weight:700">${pts} bodů${nx?` · do úrovně ${esc(nx[1])} zbývá ${nx[0]-pts}`:''}</div><svg class="trees" viewBox="0 0 1100 46" preserveAspectRatio="xMidYMax slice">${tr}</svg></div>
 <div class="stats">${[['compass',e.length,'rande celkem'],['clock',hrs,plural(hrs,'hodina spolu','hodiny spolu','hodin spolu')],['route',km,'km na cestách'],['cup',y,plural(y,'snězená ňaminka','snězené ňaminky','snězených ňaminek')],['target',q,plural(q,'splněný quest','splněné questy','splněných questů')],['flame',st,plural(st,'týden','týdny','týdnů')+' v řadě']].map(s=>`<div class="stat">${ic(s[0])}<div><b>${s[1]}</b><span>${s[2]}</span></div></div>`).join('')}</div>
 <div class="secth" style="margin-top:24px"><b>Odznaky</b><span>${got} z ${BADGES.length}</span></div><div class="badges">${BADGES.map(b=>`<div class="badge ${b[3](e)?'':'off'}"><div class="b">${ic(b[0])}</div>${b[1]}<small>${b[2]}</small></div>`).join('')}</div>`}

function vNast(){
 const nb=D.lastBackup?Math.round((pd(today())-pd(D.lastBackup))/864e5):null;
 return `<h2>Nastavení</h2>
 ${D.entries.length&&(nb===null||nb>30)?`<div class="quest" style="margin:0 0 8px">${ic('download')}<div><b>${nb===null?'Ještě nemáte zálohu':'Poslední záloha je '+nb+' dní stará'}</b>Uložte si deník do souboru, ať o vzpomínky nepřijdete.</div></div>`:''}
 <button class="set" data-a="onb"><div>Jak to funguje<span>Krátký průvodce aplikací</span></div>${ic('help','width="22" height="22"')}</button>
 <button class="set" data-a="custom"><div>Přidat vlastní nápad<span>Název, popis, délka, štítky a side quest</span></div>${ic('plus','width="22" height="22"')}</button>
 ${D.custom.length?`<button class="set" data-a="customlist"><div>Naše vlastní nápady<span>${D.custom.length} ${plural(D.custom.length,'nápad','nápady','nápadů')} · upravit nebo smazat</span></div>›</button>`:''}
 <div class="set"><div>Nahrát nové nápady<span>Balíček od Clauda (soubor .json)</span></div>${ic('upload','width="22" height="22"')}<input type="file" accept=".json,application/json" id="packIn" aria-label="Nahrát balíček"></div>
 <button class="set" data-a="backup"><div>Zálohovat deník<span>${D.lastBackup?'Naposledy '+fd(D.lastBackup):'Uloží zápisy i fotky do jednoho souboru'}</span></div>${ic('download','width="22" height="22"')}</button>
 <div class="set"><div>Obnovit ze zálohy<span>Načte deník ze souboru zálohy</span></div>${ic('upload','width="22" height="22"')}<input type="file" accept=".json,application/json" id="restoreIn" aria-label="Obnovit zálohu"></div>
 <p class="note">V knihovně je ${allIdeas().length} nápadů (${BUILTIN.length} základních${D.packs.length?`, ${D.packs.length} z balíčků`:''}${D.custom.length?`, ${D.custom.length} vlastních`:''}). Splněno ${D.entries.length}.</p>
 <p class="note">Všechno, co do aplikace zapíšete, zůstává jen v tomto telefonu a nikam se neodesílá.</p>`}

/* ---------- okna ---------- */
let closeHook=null;
function layer(h,onclose){
 const prev=closeHook;closeHook=null;if(prev)prev();closeHook=onclose||null;
 const l=document.getElementById('layer');l.innerHTML=`<div class="sheet" id="sh"><div class="pan" id="pan"><div class="grab" aria-hidden="true"></div>${h}</div></div>`;
 document.getElementById('sh').onclick=e=>{if(e.target.id==='sh')closeL()};fillPhotos(l);document.body.style.overflow='hidden';
 /* zavření tažením dolů */
 const pan=document.getElementById('pan');let y0=null,dy=0;
 pan.addEventListener('touchstart',e=>{if(pan.scrollTop<=0&&!e.target.closest('input,textarea,select,.scenes')){y0=e.touches[0].clientY;dy=0}else y0=null},{passive:true});
 pan.addEventListener('touchmove',e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy>0){e.preventDefault();pan.style.transition='none';pan.style.transform=`translateY(${dy}px)`}},{passive:false});
 pan.addEventListener('touchend',()=>{if(y0==null)return;y0=null;pan.style.transition='transform .2s';if(dy>110){pan.style.transform='translateY(100%)';setTimeout(closeL,180)}else pan.style.transform=''});
}
function closeL(){const h=closeHook;closeHook=null;if(h)h();document.getElementById('layer').innerHTML='';document.body.style.overflow=''}
function toast(t){document.querySelectorAll('.toast').forEach(n=>n.remove());const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function confirmBox(title,text,okLabel,onOk,danger){layer(`<div class="small"><h2>${esc(title)}</h2><p class="muted">${text}</p><div class="center" style="margin-top:18px"><button class="btn ${danger?'danger':''}" id="okb">${esc(okLabel)}</button><button class="btn ghost" data-a="close">Zpět</button></div></div>`);document.getElementById('okb').onclick=()=>{closeL();onOk()}}

function ideaDetail(id,from){
 /* from: 'card' (index karty), 'lib' nebo nic */
 const a=D.active.find(k=>String(k.id)===String(id));const x=byId(id)||(a&&a.idea);if(!x)return;const done=doneSet().has(String(id));
 const actions=a?`<div class="center" style="margin-top:24px"><button class="btn g" data-done="${esc(x.id)}">${ic('check')} Splněno, zapsat do deníku</button><button class="btn warn" data-giveup="${esc(x.id)}">Vzdát</button></div>`
  :done?`<p class="note" style="text-align:center;margin-top:20px">Tuhle výpravu už máte v deníku.</p>`
  :`<div class="center" style="margin-top:24px"><button class="btn g" data-start="${esc(x.id)}">${ic('compass')} Jdeme do toho</button>${from!=null&&from!=='lib'?`<button class="btn ghost" data-swapclose="${from}">${ic('refresh')} Jiný nápad</button>`:''}</div>`;
 const startBar=a?`<div class="actbar"><div class="status" style="margin:0"><i class="pulse"></i>Rozpracováno od ${fd(a.start)}</div><label class="planin">${ic('calendar')}<span>${a.plan?relDay(a.plan):'Naplánovat'}</span><input type="date" id="planIn" value="${a.plan||''}" min="${today()}" aria-label="Naplánovat na den"></label></div>`:'';
 layer(`<div class="hd">${scene(x.sc)}<div class="cap"><h2>${esc(x.n)}</h2><div>${esc(x.d||'')}</div></div><button class="x" data-a="close" aria-label="Zavřít">×</button></div>
 <div class="ct">${startBar}<div class="tags" style="margin:12px 0 4px">${tagHtml(x)}</div><div class="cols"><div>${x.steps&&x.steps.length?`<h3>Co dělat</h3><ol>${x.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}
 ${x.place?`<h3>Kam</h3><a class="maplink" href="${mapsUrl(x)}" target="_blank" rel="noopener">${esc(x.place)} · otevřít v mapách</a>`:''}
 ${x.bring&&x.bring.length?`<h3>Vezměte s sebou</h3><ul>${x.bring.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}
 ${x.tip?`<h3>Tip</h3><p style="margin:0">${esc(x.tip)}</p>`:''}</div>
 <div>${x.recipe?`<h3>Ingredience pro 2</h3><ul>${x.recipe.ing.map(b=>`<li>${esc(b)}</li>`).join('')}</ul><h3>Postup</h3><ol>${x.recipe.how.map(b=>`<li>${esc(b)}</li>`).join('')}</ol>`:''}
 ${a||done?`<div class="quest">${ic('star')}<div><b>Side quest</b>${esc(x.q||'Tentokrát bez questu, užijte si to.')}</div></div>`:`<div class="quest locked">${ic('lock')}<div><b>Side quest čeká</b>Odemkne se, až výpravu začnete.</div></div>`}</div></div>
 ${actions}</div>`);
 const pi=document.getElementById('planIn');if(pi)pi.onchange=()=>{a.plan=pi.value||'';save();render();ideaDetail(id);toast(a.plan?'Naplánováno: '+relDay(a.plan):'Plán zrušen')};
}

function start(id){
 if(D.active.length>=3){layer(`<div class="small"><h2>Máte rozběhnuté 3 výpravy</h2><p class="muted">Najednou můžou být rozpracované nejvýš tři. Než začnete novou, nějakou dokončete nebo vzdejte.</p>${D.active.map(a=>{const x=byId(a.id)||a.idea;return `<div class="arow" style="margin-top:8px"><div class="th">${scene(x.sc)}</div><div><b>${esc(x.n)}</b><span>${CATS[x.c][0]}</span></div><button class="btn warn sm" style="margin-left:auto" data-giveup="${esc(a.id)}">Vzdát</button></div>`}).join('')}<div class="center" style="margin-top:18px"><button class="btn ghost" data-a="close">Zpět</button></div></div>`);return}
 const x=byId(id);D.active.push({id:String(id),start:today(),plan:'',idea:{...snap(x),d:x.d}});save();S.pair=S.pair.filter(k=>k!==String(id));render();ideaDetail(id);toast('Výprava začala, side quest je odemčený')}

function giveUp(id){const a=D.active.find(k=>String(k.id)===String(id));const x=byId(id)||(a&&a.idea);
 confirmBox('Vzdát výpravu?',`„${esc(x.n)}“ se vrátí mezi nápady se štítkem <b>Už jsme to zkoušeli</b>. Můžete si ji vybrat znovu kdykoli.`,'Ano, vzdát',()=>{D.active=D.active.filter(k=>String(k.id)!==String(id));if(!D.tried.includes(String(id)))D.tried.push(String(id));save();render();toast('Vzdáno. Výprava se vrátila mezi nápady.')})}

function entryForm(opts){
 /* opts: {id} pro novou, {uid} pro úpravu */
 const ex=opts.uid?D.entries.find(e=>e.uid===opts.uid):null;
 const a=opts.id?D.active.find(k=>String(k.id)===String(opts.id)):null;
 const x=ex?ex.idea:(byId(opts.id)?snap(byId(opts.id)):a.idea);
 let st=ex?ex.stars:5;let photos=ex?ex.photos.slice():[];const added=[];
 layer(`<div class="hd">${scene(x.sc)}<div class="cap"><h2>${esc(x.n)}</h2><div>${ex?'Upravit zápis':'Zápis do deníku'}</div></div><button class="x" data-a="close" aria-label="Zavřít">×</button></div>
 <div class="ct"><label class="fl" for="dt">Datum</label><input type="date" id="dt" value="${ex?ex.date:today()}">
 <label class="fl">Hodnocení</label><div class="stars" id="stars">${[1,2,3,4,5].map(n=>`<button type="button" data-s="${n}" class="${n<=st?'on':''}" aria-label="${n} z 5">★</button>`).join('')}</div>
 ${x.q?`<label class="check"><input type="checkbox" id="qd" ${!ex||ex.quest?'checked':''}><span>Side quest splněn<br><span class="muted" style="font-weight:600">${esc(x.q)}</span></span></label>`:''}
 <label class="fl">Fotky</label><div class="photos" id="phs"></div>
 <label class="fl" for="nt">Poznámka</label><textarea id="nt" rows="3" placeholder="Na co chcete vzpomínat?">${esc(ex?ex.note:'')}</textarea>
 <div class="center" style="margin-top:20px"><button class="btn g" id="save">${ex?'Uložit změny':'Uložit výpravu'}</button></div></div>`);
 const box=document.getElementById('phs');
 const drawP=async()=>{box.innerHTML=photos.map((p,i)=>`<div class="ph"><img alt="" data-ph="${p}"><button type="button" class="rm" data-rmp="${i}" aria-label="Odebrat">×</button></div>`).join('')+`<label class="addph">+ Přidat fotky<input type="file" accept="image/*" multiple id="pf"></label>`;await fillPhotos(box);
  document.getElementById('pf').onchange=async ev=>{const fs=[...ev.target.files];if(!fs.length)return;toast('Ukládám fotky…');for(const f of fs){try{const b=await compress(f);const id='ph_'+uid();await DB.put('photos',id,b);photos.push(id);added.push(id)}catch(err){toast(err.message)}}drawP()};
  box.querySelectorAll('[data-rmp]').forEach(b=>b.onclick=()=>{photos.splice(+b.dataset.rmp,1);drawP()})};
 drawP();
 const sb=document.getElementById('stars');sb.onclick=ev=>{const b=ev.target.closest('[data-s]');if(!b)return;st=+b.dataset.s===st?0:+b.dataset.s;sb.querySelectorAll('button').forEach(k=>k.classList.toggle('on',+k.dataset.s<=st))};
 document.getElementById('save').onclick=async()=>{
  const qd=document.getElementById('qd');const q=qd?qd.checked:false;const date=document.getElementById('dt').value||today();const note=document.getElementById('nt').value.trim();
  closeHook=null;
  if(ex){const removed=ex.photos.filter(p=>!photos.includes(p));for(const p of removed)await DB.del('photos',p);Object.assign(ex,{date,stars:st,note,quest:q,photos});await save();closeL();render();toast('Zápis upraven');return}
  const before=progress();
  const id=String(opts.id);D.entries.push({uid:uid(),id,date,stars:st,note,quest:q,photos,idea:x});D.active=D.active.filter(k=>String(k.id)!==id);D.tried=D.tried.filter(k=>k!==id);await save();
  closeL();S.tab='denik';S.cat=null;S.lib=false;S.pair=[];S.month=[pd(date).getFullYear(),pd(date).getMonth()];render();scrollTo(0,0);
  const pts=(PTS[x.c]||0)+(q?5:0);const after=progress();const nb=after.badges.filter(b=>!before.badges.includes(b));
  if(nb.length||after.li>before.li)celebrate(pts,nb,after.li>before.li?LVL[after.li][1]:null);else toast(`+${pts} bodů, výprava je v deníku`)};
 /* zavření bez uložení: smazat nově přidané fotky */
 closeHook=()=>{added.filter(p=>!(ex?ex.photos:[]).includes(p)).forEach(p=>DB.del('photos',p).catch(()=>{}))};
}

/* oslavy */
function points(){return E().reduce((s,x)=>s+(PTS[x.idea.c]||0)+(x.quest?5:0),0)}
function progress(){const p=points();let li=0;LVL.forEach((l,i)=>{if(p>=l[0])li=i});return {li,badges:BADGES.filter(b=>b[3](E())).map(b=>b[1])}}
function celebrate(pts,badges,level){
 const leaves=Array.from({length:26},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i%9)*.18}s;animation-duration:${2.4+(i%5)*.35}s;background:${['#2e5c3f','#c99a3e','#4a7a52','#a8483b'][i%4]}"></i>`).join('');
 const bs=badges.map(n=>BADGES.find(b=>b[1]===n));
 layer(`<div class="party">${leaves}</div><div class="small celeb">${level?`<div class="lvlup">Nová úroveň</div><h2>${esc(level)}</h2>`:`<h2>${bs.length>1?'Nové odznaky!':'Nový odznak!'}</h2>`}
 ${bs.length?`<div class="badges" style="justify-content:center">${bs.map(b=>`<div class="badge"><div class="b pop">${ic(b[0])}</div>${b[1]}<small>${b[2]}</small></div>`).join('')}</div>`:''}
 <p class="muted" style="text-align:center">+${pts} bodů za výpravu. Jen tak dál!</p>
 <div class="center" style="margin-top:14px"><button class="btn g" data-a="close">Paráda</button><button class="btn ghost" data-a="showach">Úspěchy</button></div></div>`);
}

/* úvodní průvodce */
const ONB=[['compass','Vyberte délku','Hodinka, večer doma, půl dne, celý den nebo víkend. Aplikace vám ukáže dva nápady a vy si spolu vyberete. Když se nelíbí, dejte „Jiný“.','picnic'],
 ['star','Plňte side questy','Po startu výpravy se odemkne malá hravá výzva. Až budete hotoví, zapište výpravu do deníku s fotkami, hvězdičkami a poznámkou. Za všechno sbíráte body a odznaky.','castle'],
 ['download','Data jsou jen vaše','Deník zůstává jen v tomhle telefonu, nikam se neposílá. Proto jednou za čas v Nastavení ťukněte na „Zálohovat deník“.','cabin']];
function onboarding(i=0){
 const [icn,t,b,sc]=ONB[i];
 layer(`<div class="hd">${scene(sc)}</div><div class="small onb"><div class="dotsnav">${ONB.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div><h2>${t}</h2><p class="muted">${b}</p>
 <div class="center" style="margin-top:18px">${i<ONB.length-1?`<button class="btn g" data-onb="${i+1}">Další</button><button class="btn ghost" data-a="onbdone">Přeskočit</button>`:`<button class="btn g" data-a="onbdone">Jdeme na to</button>`}</div></div>`,()=>{if(!D.onboarded){D.onboarded=1;save()}});
}

async function entryDetail(u){
 const e=D.entries.find(k=>k.uid===u);if(!e)return;const x=e.idea;
 layer(`<div class="hd">${scene(x.sc)}<div class="cap"><h2>${esc(x.n)}</h2><div>${fd(e.date)} · ${CATS[x.c]?CATS[x.c][0]:''}</div></div><button class="x" data-a="close" aria-label="Zavřít">×</button></div>
 <div class="ct"><div style="font-size:30px;letter-spacing:2px;margin-top:10px"><span class="gold">${'★'.repeat(e.stars||0)}</span><span style="color:var(--line)">${'★'.repeat(5-(e.stars||0))}</span></div>
 ${e.note?`<p style="font-size:18px;font-weight:700;margin:8px 0 0;white-space:pre-wrap">„${esc(e.note)}“</p>`:'<p class="muted">Bez poznámky.</p>'}
 ${x.q?`<div class="quest">${ic('star')}<div><b>Side quest ${e.quest?'splněn':'nesplněn'}</b>${esc(x.q)}</div></div>`:''}
 <h3>Fotky</h3>${e.photos.length?`<div class="photos">${e.photos.map(p=>`<button class="ph" data-view="${p}"><img alt="" data-ph="${p}"></button>`).join('')}</div>`:'<p class="muted">Žádné fotky.</p>'}
 ${x.place?`<p style="margin-top:16px"><a class="maplink" href="${mapsUrl(x)}" target="_blank" rel="noopener">${esc(x.place)} · v mapách</a></p>`:''}
 <div class="center" style="margin-top:22px"><button class="btn ghost sm" data-editentry="${e.uid}">${ic('edit')} Upravit</button><button class="btn warn sm" data-delentry="${e.uid}">${ic('trash')} Smazat</button></div></div>`)}

function dayList(day){const arr=D.entries.filter(e=>e.date===day);if(arr.length===1)return entryDetail(arr[0].uid);layer(`<div class="small"><h2>${fd(day)}</h2>${entryList(arr)}<div class="center" style="margin-top:16px"><button class="btn ghost" data-a="close">Zavřít</button></div></div>`)}

/* vlastní nápady */
function customForm(editId){
 const ex=editId?D.custom.find(c=>c.id===editId):null;let scn=ex?ex.sc:'forest';
 const sel=(id,opts,v)=>`<select id="${id}">${opts.map(([val,l])=>`<option value="${val}" ${String(val)===String(v)?'selected':''}>${l}</option>`).join('')}</select>`;
 layer(`<div class="small"><h2>${ex?'Upravit nápad':'Nový vlastní nápad'}</h2>
 <label class="fl" for="cn">Název</label><input type="text" id="cn" maxlength="60" value="${esc(ex?ex.n:'')}" placeholder="Třeba Snídaně na střeše">
 <label class="fl" for="cd">Krátký popis</label><textarea id="cd" rows="2" maxlength="200">${esc(ex?ex.d:'')}</textarea>
 <div class="row2"><div><label class="fl" for="cc">Délka</label>${sel('cc',Object.entries(CATS).map(([k,c])=>[k,c[0]]),ex?ex.c:'p')}</div><div><label class="fl" for="co">Kde</label>${sel('co',[[1,'Venku'],[0,'Doma / uvnitř']],ex?ex.o:1)}</div></div>
 <div class="row2"><div><label class="fl" for="cp">Cena</label>${sel('cp',[[0,'Zdarma'],[1,'do 200 Kč'],[2,'do 1000 Kč'],[3,'nad 1000 Kč']],ex?ex.p:0)}</div><div><label class="fl" for="ce">Náročnost</label>${sel('ce',[[1,'Pohoda'],[2,'Procházka'],[3,'Výprava']],ex?ex.e:1)}</div></div>
 <label class="fl" for="ck">Vzdálenost z Písku</label>${sel('ck',DIST.map(d=>[d,d[0].toUpperCase()+d.slice(1)]),ex?ex.km:'v Písku')}
 <label class="fl">Obrázek</label><div class="scenes" id="scs">${window.SCENES.keys.map(k=>`<button type="button" data-sc="${k}" class="${k===scn?'on':''}" aria-label="${k}">${scene(k)}</button>`).join('')}</div>
 <label class="fl" for="cs">Co dělat (každý krok na nový řádek)</label><textarea id="cs" rows="3">${esc(ex?(ex.steps||[]).join('\n'):'')}</textarea>
 <label class="fl" for="cpl">Místo (nepovinné)</label><input type="text" id="cpl" value="${esc(ex?ex.place||'':'')}">
 <label class="fl" for="cq">Side quest</label><input type="text" id="cq" value="${esc(ex?ex.q||'':'')}" placeholder="Malá hravá výzva">
 <label class="check"><input type="checkbox" id="cy" ${ex&&ex.yum?'checked':''}><span>Počítá se jako ňaminka (jídlo, kafe, zákusek)</span></label>
 <div class="center" style="margin-top:20px"><button class="btn g" id="csave">Uložit nápad</button><button class="btn ghost" data-a="close">Zrušit</button></div></div>`);
 document.getElementById('scs').onclick=e=>{const b=e.target.closest('[data-sc]');if(!b)return;scn=b.dataset.sc;document.querySelectorAll('#scs button').forEach(k=>k.classList.toggle('on',k===b))};
 document.getElementById('csave').onclick=()=>{
  const v=id=>document.getElementById(id).value.trim();const n=v('cn');if(!n){toast('Doplňte název');return}
  const o={id:ex?ex.id:'own_'+uid(),own:1,c:v('cc'),sc:scn,n,d:v('cd'),p:+v('cp'),e:+v('ce'),km:v('ck'),kmv:0,o:+v('co'),steps:v('cs').split('\n').map(s=>s.trim()).filter(Boolean),place:v('cpl'),bring:[],q:v('cq'),yum:document.getElementById('cy').checked?1:0,tags:document.getElementById('cy').checked?['jidlo']:[]};
  if(ex)Object.assign(ex,o);else D.custom.push(o);save();reindex();closeL();render();toast(ex?'Nápad upraven':'Nápad přidán mezi ostatní')};
}
function customList(){layer(`<div class="small"><h2>Naše vlastní nápady</h2>${D.custom.map(c=>`<div class="arow" style="margin-top:8px"><div class="th">${scene(c.sc)}</div><div><b>${esc(c.n)}</b><span>${CATS[c.c][0]}</span></div><div style="margin-left:auto;display:flex;gap:6px"><button class="btn ghost sm" data-cedit="${c.id}" aria-label="Upravit">${ic('edit')}</button><button class="btn warn sm" data-cdel="${c.id}" aria-label="Smazat">${ic('trash')}</button></div></div>`).join('')}<div class="center" style="margin-top:18px"><button class="btn ghost" data-a="close">Zavřít</button></div></div>`)}

/* balíčky a záloha */
const validIdea=x=>x&&x.id&&x.n&&CATS[x.c]&&typeof x.d==='string';
async function importPack(file){
 try{const j=JSON.parse(await file.text());const arr=Array.isArray(j)?j:j.ideas;if(!Array.isArray(arr))throw new Error('Soubor neobsahuje nápady');
  const have=new Set(allIdeas().map(x=>x.id));let n=0,bad=0;
  arr.forEach(x=>{if(!validIdea(x)){bad++;return}const id='pk_'+String(x.id);if(have.has(id))return;D.packs.push({...x,id,sc:window.SCENES.keys.includes(x.sc)?x.sc:'forest',steps:x.steps||[],bring:x.bring||[],p:+x.p||0,e:+x.e||1});have.add(id);n++});
  await save();reindex();render();toast(n?`Přidáno ${n} ${plural(n,'nový nápad','nové nápady','nových nápadů')}${bad?`, ${bad} vadných přeskočeno`:''}`:'Žádné nové nápady, tenhle balíček už máte')}
 catch(err){toast('Balíček se nepodařilo načíst: '+err.message)}}
const blobToData=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(b)});
async function backup(){
 toast('Připravuji zálohu…');
 try{const photos={};for(const k of await DB.keys('photos')){const b=await DB.get('photos',k);if(b)photos[k]=await blobToData(b)}
  D.lastBackup=today();await save();
  const blob=new Blob([JSON.stringify({app:'vypravy',version:1,date:today(),state:D,photos})],{type:'application/json'});const name=`vypravy-zaloha-${today()}.json`;
  const file=new File([blob],name,{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Záloha Výprav'});render();toast('Záloha připravena');return}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);render();toast('Záloha uložena do Stažených souborů')}
 catch(err){toast('Záloha se nepovedla: '+err.message)}}
async function restore(file){
 let j;try{j=JSON.parse(await file.text());if(j.app!=='vypravy'||!j.state)throw new Error('Tohle není záloha Výprav')}catch(err){toast('Soubor nejde načíst: '+err.message);return}
 confirmBox('Obnovit ze zálohy?',`Záloha z ${fd(j.date||today())} obsahuje ${j.state.entries.length} ${plural(j.state.entries.length,'zápis','zápisy','zápisů')}. Současný obsah aplikace se nahradí obsahem zálohy.`,'Obnovit',async()=>{
  try{await DB.clear('photos');for(const [k,u] of Object.entries(j.photos||{})){const b=await (await fetch(u)).blob();await DB.put('photos',k,b)}D={...blank(),...j.state};await save();reindex();render();toast('Deník obnoven')}catch(err){toast('Obnova se nepovedla: '+err.message)}},true)}

/* ---------- vykreslení ---------- */
const TABS=[['vypravy','Výpravy','compass'],['denik','Deník','book'],['mapa','Mapa','map'],['uspechy','Úspěchy','star'],['nast','Nastavení','gear']];
function render(){
 const v=S.tab==='vypravy'?(S.lib?vLib():S.cat?vCat():vHome()):{denik:vDenik,mapa:vMapa,uspechy:vUspechy,nast:vNast}[S.tab]();
 const n=D.entries.length;
 if(MAP&&S.tab!=='mapa'){MAP.remove();MAP=null}
 document.getElementById('app').innerHTML=`<header>${LOGO}<div><h1>Výpravy Sáry a Fíly</h1><small>${n?`${n} ${plural(n,'uskutečněná výprava','uskutečněné výpravy','uskutečněných výprav')}`:'První výprava teprve čeká'}</small></div></header>${v}`;
 document.getElementById('nav').innerHTML=TABS.map(t=>`<button class="${S.tab===t[0]?'on':''}" data-tab="${t[0]}">${ic(t[2])}${t[1]}</button>`).join('');
 if(S.tab==='mapa')requestAnimationFrame(drawMap);
 if(S.tab==='vypravy'&&S.lib){drawLib();const q=document.getElementById('libq');q.oninput=()=>{S.q=q.value;drawLib()}}
 if(S.tab==='nast'){const p=document.getElementById('packIn');if(p)p.onchange=e=>{const f=e.target.files[0];if(f)importPack(f);e.target.value=''};const r=document.getElementById('restoreIn');if(r)r.onchange=e=>{const f=e.target.files[0];if(f)restore(f);e.target.value=''}}
 bindCards();
}
function bindCards(){
 document.querySelectorAll('.card').forEach(c=>{
  let sx=null,sy=0,dx=0;
  c.onpointerdown=e=>{if(e.target.closest('[data-swap]')){sx=null;return}sx=e.clientX;sy=e.clientY;dx=0;c.style.transition='none'};
  c.onpointermove=e=>{if(sx==null)return;dx=e.clientX-sx;if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(e.clientY-sy)){c.style.transform=`translateX(${dx}px) rotate(${dx/20}deg)`;c.style.opacity=1-Math.min(Math.abs(dx)/300,.6)}};
  c.onpointerup=e=>{if(sx==null)return;c.style.transition='';const moved=Math.abs(e.clientY-sy);sx=null;if(Math.abs(dx)>90){c.style.transform=`translateX(${dx>0?600:-600}px) rotate(${dx/10}deg)`;c.style.opacity=0;setTimeout(()=>swap(+c.dataset.i),220)}else{c.style.transform='';c.style.opacity='';if(Math.abs(dx)<8&&moved<8)ideaDetail(c.dataset.id,+c.dataset.i)}};
  c.onpointercancel=()=>{sx=null;c.style.transition='';c.style.transform='';c.style.opacity=''};
  c.onkeydown=e=>{if(e.key==='Enter'&&e.target===c)ideaDetail(c.dataset.id,+c.dataset.i)};
 })}

document.addEventListener('click',e=>{
 const t=e.target.closest('[data-tab],[data-cat],[data-env],[data-a],[data-done],[data-act],[data-giveup],[data-entry],[data-day],[data-editentry],[data-delentry],[data-view],[data-cedit],[data-cdel],[data-memo],[data-start],[data-swap],[data-swapclose],[data-prev],[data-libcat],[data-onb]');if(!t)return;const d=t.dataset;
 if(d.tab){S.tab=d.tab;S.cat=null;S.lib=false;S.pair=[];closeL();render();scrollTo(0,0)}
 else if(d.start){closeL();start(d.start)}
 else if(d.swap!==undefined){swap(+d.swap)}
 else if(d.swapclose!==undefined){closeL();swap(+d.swapclose)}
 else if(d.prev)ideaDetail(d.prev,'lib');
 else if(d.libcat){S.libCat=d.libcat;document.querySelectorAll('[data-libcat]').forEach(b=>b.classList.toggle('on',b===t));drawLib()}
 else if(d.onb)onboarding(+d.onb);
 else if(d.cat){S.cat=d.cat;S.pair=[];render();scrollTo(0,0)}
 else if(d.env){S.env=d.env;S.pair=[];render()}
 else if(d.done)entryForm({id:d.done});
 else if(d.act)ideaDetail(d.act);
 else if(d.giveup)giveUp(d.giveup);
 else if(d.entry)entryDetail(d.entry);
 else if(d.day)dayList(d.day);
 else if(d.editentry)entryForm({uid:d.editentry});
 else if(d.delentry){const en=D.entries.find(k=>k.uid===d.delentry);confirmBox('Smazat zápis?',`Zápis „${esc(en.idea.n)}“ z ${fd(en.date)} i jeho fotky zmizí. Výprava se vrátí mezi nápady.`,'Smazat',async()=>{for(const p of en.photos)await DB.del('photos',p);D.entries=D.entries.filter(k=>k!==en);await save();render();toast('Zápis smazán')},true)}
 else if(d.view){photoUrl(d.view).then(u=>{const v=document.createElement('div');v.className='viewer';v.innerHTML=`<img alt="" src="${u}">`;v.onclick=()=>v.remove();document.body.appendChild(v)})}
 else if(d.cedit)customForm(d.cedit);
 else if(d.cdel){const c=D.custom.find(k=>k.id===d.cdel);confirmBox('Smazat nápad?',`„${esc(c.n)}“ zmizí z nabídky. Zápisy v deníku zůstanou.`,'Smazat',()=>{D.custom=D.custom.filter(k=>k!==c);D.active=D.active.filter(a=>a.id!==c.id);save();reindex();render();toast('Nápad smazán')},true)}
 else if(d.memo!==undefined){if(d.memo){entryDetail(d.memo)}else{D.memoKey=d.key;save();render()}}
 else{const a=d.a;
  if(a==='memoclose'){const m=t.closest('[data-memo]');D.memoKey=m.dataset.key;save();render()}
  else if(a==='shuffle'){S.pair=[];render()}else if(a==='close')closeL();
  else if(a==='home'){S.cat=null;S.lib=false;S.pair=[];render();scrollTo(0,0)}
  else if(a==='lib'){S.lib=true;render();scrollTo(0,0)}
  else if(a==='onb')onboarding(0);
  else if(a==='onbdone'){D.onboarded=1;save();closeL()}
  else if(a==='showach'){closeL();S.tab='uspechy';render();scrollTo(0,0)}else if(a==='free'){S.free=!S.free;S.pair=[];render()}
  else if(a==='prev'||a==='next'){let[y,m]=S.month;m+=a==='next'?1:-1;if(m<0){m=11;y--}if(m>11){m=0;y++}S.month=[y,m];render()}
  else if(a==='custom')customForm();else if(a==='customlist')customList();else if(a==='backup')backup()}
});

/* ---------- start ---------- */
(async()=>{
 try{await DB.open();const s=await DB.get('kv','state');if(s)D={...blank(),...s};else await save()}
 catch(err){document.getElementById('app').innerHTML=`<div class="empty" style="margin-top:40px"><b>Úložiště není dostupné</b>${esc(err.message)}. Zkuste aplikaci otevřít mimo anonymní režim.</div>`;return}
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
 reindex();render();
 if(!D.onboarded&&!D.entries.length)onboarding(0);else if(!D.onboarded){D.onboarded=1;save()}
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
})();
