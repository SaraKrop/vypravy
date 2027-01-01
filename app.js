/* Výpravy Sáry a Fíly – aplikace. Data jsou v telefonu (IndexedDB) a ve společném úložišti Supabase. */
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
check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',xmark:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/>',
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
wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v7M12 14v7M3 12h7M14 12h7M5.6 5.6l5 5M13.4 13.4l5 5M5.6 18.4l5-5M13.4 10.6l5-5"/>',
car:'<path d="M5 17h14v-5l-2-5H7l-2 5Z"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/><path d="M5 12h14"/>',
train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l-2-4M15 21l2-4M9 14h.01M15 14h.01"/>',
heartfill:'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11Z" fill="currentColor"/>',
cloud:'<path d="M7 18h10.5a3.5 3.5 0 0 0 .4-7A6 6 0 0 0 6.2 10 4 4 0 0 0 7 18Z"/>',
sunc:'<path d="M8.5 4.5v1M4.6 6.1l.7.7M3 10h1M12.4 6.8l.7-.7"/><path d="M6.3 11.2a3 3 0 0 1 5.2-3"/><path d="M9 19h9a3 3 0 0 0 .3-6 5 5 0 0 0-9.6 1A2.5 2.5 0 0 0 9 19Z"/>',
rain:'<path d="M7 15h10.5a3.5 3.5 0 0 0 .4-7A6 6 0 0 0 6.2 7 4 4 0 0 0 7 15Z"/><path d="M8 18l-1 2.5M12 18l-1 2.5M16 18l-1 2.5"/>',
sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7Z"/>',
image:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>'};
const ic=(n,a='')=>`<svg ${a} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||I.star}</svg>`;
const LOGO='<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 42C13 34 5 26 6 16c1-6 7-9 12-6 3 2 5 5 6 9Z" fill="#1f4230"/><path d="M24 42c11-8 19-16 18-26-1-6-7-9-12-6-3 2-5 5-6 9Z" fill="#4a7a52"/><path d="M24 40C20 30 16 22 11 15M24 40c4-10 8-18 13-25" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/></svg>';

/* ---------- konstanty ---------- */
const CATS={h:['Hodinka','do 1 hodiny','cafe'],v:['Večer doma','2–3 hodiny','home'],p:['Půl dne','asi 4 hodiny','picnic'],d:['Celý den','od rána do večera','castle'],w:['Víkend','2 dny','tent'],n:['Na noc','jen pro vás dva','nanoc'],z:['Zážitek','mimo rande','talk']};
const PTS={h:10,v:15,p:25,d:35,w:50,n:20,z:10},HRS={h:1,v:3,p:4,d:9,w:30,n:3,z:0};
const HOT=['','Romantické','Hravé','Odvážné','Pro experty'];
const showNoc=()=>D.shownoc!==false&&allIdeas().some(x=>x.c==='n'); /* kategorie Na noc: jen se soukromým balíčkem a se zapnutým přepínačem */
const EFF=['','Pohoda','Procházka','Dobrodružství'];
const PRICE=['Zdarma','Levné','Střední cena','Dražší'];
const DIST=['doma','v Písku','do 20 km','do 60 km','dál'];
const SEAS={j:'Jaro',l:'Léto',p:'Podzim',z:'Zima'};
const HOME=[49.3088,14.1475];
const BASES={pisek:{od:'od Písku',n:'Písek',ll:[49.3088,14.1475],in:'v Písku',from:'z Písku',around:'kolem Písku',idos:'Písek'},cb:{od:'od Buděk',n:'Buďky',ll:[48.9745,14.4743],in:'v Buďkách',from:'z Buděk',around:'kolem Buděk',idos:'České Budějovice'},cz:{n:'Celé Česko',ll:[49.3088,14.1475],in:'ve městě',from:'z Písku',around:'kdekoliv v Česku',idos:'Písek'}};
const LIMIT={h:8,v:8,p:45,d:110,w:1e9,n:110};
const air=(a,b)=>{const R=6371,r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r;const q=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(q))};
const loc=()=>D.loc||'pisek';const base=()=>BASES[loc()];
const roadKm=x=>x.lat?Math.round(air(base().ll,[x.lat,x.lon])*1.3):null;
function fits(x,l=loc()){
 if(l==='cz')return x.c==='d'||x.c==='w'||x.c==='n';
 if(x.area)return x.area==='cz'||x.area===l;
 if(x.km==='doma')return true;
 if(x.lat){return air(BASES[l].ll,[x.lat,x.lon])<=LIMIT[x.c]}
 const t=(x.place||'')+' '+x.n+' '+x.d;
 if(/Písk|Písec|Písek/.test(t))return l==='pisek';
 if(/Budějovic|Buďk|Buděk/.test(t))return l==='cb';
 if(x.km==='v Budějovicích')return l==='cb';
 return true;
}
const kmLabel=x=>{if(x.km==='doma')return 'Doma';const k=roadKm(x);if(k!=null){return k<5?base().in:`${k<20?k:Math.round(k/5)*5} km${base().od?' '+base().od:''}`}if(x.km==='v Písku'||x.km==='v Budějovicích'){const t=(x.place||'')+' '+x.n+' '+x.d;if(/Budějovic|Buďk|Buděk/.test(t)||x.km==='v Budějovicích')return loc()==='cb'?'v Buďkách':'Buďky';if(/Písk|Písec|Písek/.test(t))return loc()==='pisek'?'v Písku':'Písek';return base().in}return x.km||''};
const MONTHS=['leden','únor','březen','duben','květen','červen','červenec','srpen','září','říjen','listopad','prosinec'];

/* ---------- úložiště (IndexedDB) ---------- */
/* ---------- společný deník přes Supabase: zapnutý (mimo ukázková data prototypu) ---------- */
const CLOUD_ON=!window.PROTO;
const DBNAME='vypravy';
const DB={db:null,
 open(){return new Promise((res,rej)=>{const r=indexedDB.open(DBNAME,1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('kv');d.createObjectStore('photos')};r.onsuccess=()=>{this.db=r.result;res()};r.onerror=()=>rej(r.error)})},
 tx(store,mode,fn){return new Promise((res,rej)=>{const t=this.db.transaction(store,mode);const s=t.objectStore(store);const out=fn(s);t.oncomplete=()=>res(out&&out.result!==undefined?out.result:out);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})},
 get(store,k){return new Promise((res,rej)=>{const r=this.db.transaction(store).objectStore(store).get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
 put(store,k,v){return this.tx(store,'readwrite',s=>{s.put(v,k)})},
 del(store,k){return this.tx(store,'readwrite',s=>{s.delete(k)})},
 keys(store){return new Promise((res,rej)=>{const r=this.db.transaction(store).objectStore(store).getAllKeys();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
 clear(store){return this.tx(store,'readwrite',s=>{s.clear()})}};

const blank=()=>({v:1,entries:[],active:[],tried:[],custom:[],packs:[],rewards:[],memoKey:'',loc:'pisek',theme:'auto',lastBackup:'',me:'',navpos:'auto',lastSync:'',gone:{},created:today()});
let D=blank();
let SAVEREV=0; /* počítadlo uložení: synchronizace nesmí přepsat úpravu udělanou během ní */
const save=()=>(SAVEREV++,DB.put('kv','state',D)).then(()=>{if(typeof schedSync==='function')schedSync()}).catch(e=>toast('Uložení se nepovedlo: '+e.message));

/* ---------- pomocné ---------- */
function today(){const d=new Date();return iso(d)}
function iso(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
const pd=s=>new Date(s+'T12:00');
const fd=s=>{const d=pd(s);return `${d.getDate()}. ${d.getMonth()+1}. ${d.getFullYear()}`};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plural=(n,a,b,c)=>n==1?a:(n>=2&&n<=4?b:c);
const now=()=>Date.now();const gone=k=>{D.gone=D.gone||{};D.gone[k]=now()};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const dots=n=>`<span class="dots">${[1,2,3].map(i=>`<i class="${i>n?'o':''}"></i>`).join('')}</span>`;
const seasonNow=()=>{const m=new Date().getMonth()+1;return m>=3&&m<=5?'j':m>=6&&m<=8?'l':m>=9&&m<=11?'p':'z'};
const mapsUrl=x=>x.lat?`https://maps.apple.com/?ll=${x.lat},${x.lon}&q=${encodeURIComponent(x.place||x.n)}`:`https://maps.apple.com/?q=${encodeURIComponent(x.place)}`;

const KINDS={castle:'hrady a zámky',chateau:'hrady a zámky',cafe:'kavárny',cook:'vaření a jídlo',bake:'vaření a jídlo',blind:'vaření a jídlo',beer:'pivo a hospody',pub:'pivo a hospody',wine:'víno',vineyard:'víno',lookout:'výhledy',mountains:'hory',forest:'les a příroda',garden:'les a příroda',autumn:'les a příroda',river:'voda',boat:'voda',fish:'voda',tent:'noci venku',night:'noci venku',cabin:'chaty',snow:'zima',spa:'wellness',movie:'kultura',theatre:'kultura',games:'hry a tvoření',paint:'hry a tvoření',letter:'hry a tvoření',talk:'povídání',town:'města',rocks:'skály a jeskyně',cave:'skály a jeskyně',bike:'kolo',picnic:'pikniky',homepicnic:'pikniky'};
const kindOf=x=>KINDS[x.sc]||'ostatní';
function prefs(){const m={};D.entries.forEach(e=>{if(!e.stars)return;const k=kindOf(e.idea);(m[k]=m[k]||{n:0,s:0});m[k].n++;m[k].s+=e.stars});Object.values(m).forEach(v=>v.avg=v.s/v.n);return m}
let PREF={};
const weight=x=>{const k=PREF[kindOf(x)];if(!k)return 1;return Math.max(.15,1+(k.avg-3)*.45*Math.min(k.n,3)/3)};
const whyOf=x=>{const k=PREF[kindOf(x)];return k&&weight(x)>=1.3?`${kindOf(x)[0].toUpperCase()+kindOf(x).slice(1)} hodnotíte průměrně ${k.avg.toFixed(1).replace('.',',')} ★`:''};
function wpick(arr){const t=arr.reduce((s,x)=>s+weight(x),0);let r=Math.random()*t;for(const x of arr){r-=weight(x);if(r<=0)return x}return arr[arr.length-1]}
function allIdeas(){return [...BUILTIN,...D.packs,...D.custom]}
let IDX={};function reindex(){IDX={};allIdeas().forEach(x=>IDX[x.id]=x)}
const byId=id=>IDX[String(id)];
/* poloha zápisu: vlastní (e.loc), jinak z nápadu (venkovní s polohou); {none:1} = bez bodíku */
const eLoc=e=>{const l=e.loc;if(l&&l.none)return null;if(l&&l.lat!=null)return l;const x=e.idea;return x&&x.lat!=null?{lat:x.lat,lon:x.lon,place:x.place}:null};
/* 3.5: napsané místo bez bodíku se najde samo (Nominatim, jen ČR); „doma“ se nehledá */
const HOMEW=/^(doma|u nás|u nas|domov|doma\b.*)$/i;
async function geo1(q){q=String(q||'').trim();if(q.length<2||HOMEW.test(q))return null;const a=await geo0(q);if(a||!q.includes(','))return a;return geo0(q.split(',').slice(1).join(',').trim())}
async function geo0(q){if(q.length<2)return null;try{const c=new AbortController();const t=setTimeout(()=>c.abort(),5000);const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=cz&accept-language=cs&q=${encodeURIComponent(q)}`,{headers:{'Accept':'application/json'},signal:c.signal});clearTimeout(t);if(!r.ok)return null;const js=await r.json();return js[0]?{lat:+(+js[0].lat).toFixed(5),lon:+(+js[0].lon).toFixed(5)}:null}catch(e){return null}}
const ePlace=e=>(e.loc&&e.loc.place)||e.idea.place||'';
/* jednorázové doplnění poloh starších zápisů (Sářino přání 2. 12. 2026) */
const LOCFIX=[[/^Chata jen pro nás$/,{lat:48.63932,lon:14.22933,place:'Lipno nad Vltavou'}],[/pun[čc]/i,{lat:48.9746,lon:14.4744,place:'náměstí Přemysla Otakara II., Buďky'}]];
function fixLocs(){let ch=0;D.entries.forEach(e=>{if(e.loc)return;const f=LOCFIX.find(([re,l])=>re.test(e.idea.n||'')&&(!e.idea.lat||Math.abs(e.idea.lat-l.lat)<.05));if(f){e.loc={...f[1]};e.mt=now();ch++}});if(ch)setTimeout(save,0);return ch}
const snap=x=>({n:x.n,sc:x.sc,c:x.c,o:x.o?1:0,lat:x.lat||null,lon:x.lon||null,kmv:x.kmv||0,yum:x.yum?1:0,place:x.place||'',q:x.q||'',tags:x.tags||[]});
const doneSet=()=>new Set(D.entries.map(e=>String(e.id)));
const isActive=id=>D.active.some(a=>String(a.id)===String(id));
const isTried=id=>D.tried.includes(String(id));

const tagHtml=x=>`${x.c==='n'&&x.hot?`<span class="tag hot h${x.hot}" title="Pikantnost">${'🌶️'.repeat(Math.min(3,x.hot))}${x.hot>3?'🔥':''} ${HOT[x.hot]||''}</span>`:''}${x.p?`<span class="tag" title="Cena">${PRICE[x.p]||PRICE[3]}</span>`:'<span class="tag free">Zdarma</span>'}<span class="tag" title="Náročnost">${EFF[x.e||1]}</span><span class="tag">${esc(kmLabel(x))}</span>${x.s&&x.s.length<3?`<span class="tag season">${x.s.split('').map(k=>SEAS[k]).join(', ')}</span>`:''}${x.own?'<span class="tag own">Náš nápad</span>':''}${isTried(x.id)?'<span class="tag tried">Už jsme to zkoušeli</span>':''}`;

/* krátké zavibrování (Android; iPhone vibraci z webu nepodporuje) */
const buzz=(p=12)=>{try{if(navigator.vibrate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)navigator.vibrate(p)}catch(e){}};
/* ---------- ilustrace nápadů: motiv podle toho, o čem nápad je (aby se obrázky neopakovaly) ---------- */
const MOTIF=[[/lesní koupel/,'forest'],[/lyž|sjezdov|bobov|sáňk|sáně|běžk/,'snow'],[/saun/,'sauna'],[/\bvan[aěuo]|koupel|pěna/,'bath'],[/masá[žz]/,'massage'],[/wellness|lázn|termál|vířivk/,'spa'],
 [/kajak|kanoe|kánoi|splouv|raft/,'kayak'],[/lodičk|loďk|lodí|loď\b|šlapadl|parník|přívoz/,'boat'],[/vodopád/,'waterfall'],[/koupal|koupání|koupat|plav|jezer|zatopen/,'swim'],[/rybník|kachn|labut/,'pond'],[/ryb|výlov|udic/,'fish'],
 [/rozhledn|vyhlídk|výhled/,'lookout'],[/hrad|zřícenin/,'castle'],[/zámek|zámk|zámec/,'chateau'],[/jeskyn|štol|podzem/,'cave'],[/skál|skal/,'rocks'],[/šumav|krkonoš|vrchol|hory\b|horách|hor\b/,'mountains'],
 [/vinic|vinař|vinný sklep/,'vineyard'],[/punč|svařák|svařen/,'punch'],[/\bvín|víno|vínem/,'wine'],[/pivo|piva\b|pivem|pivovar|ležák/,'beer'],[/hospod|koktejl|drink|\bbar\b/,'pub'],[/\bčaj/,'tea'],[/káv|kafe|kavár|espresso|cappu|latté/,'cafe'],
 [/palačink|lívan/,'pancake'],[/pizz/,'pizza'],[/sushi/,'sushi'],[/zmrzl/,'icecream'],[/čokolád|pralin/,'chocolate'],[/dort|zákus|cukrár|dezert|koláč|kolač|buchet|buchty|perník|cukroví|bábovk|vafl/,'cake'],[/pečen|peč\b|pečt|chleb|chléb|kvás/,'bake'],
 [/trh\b|trhy|trhu|farmářsk/,'market'],[/naslepo|slepé|slepá/,'blind'],[/vař|guláš|ohniš|opék|buřt|gril|kotlík|recept/,'cook'],
 [/deskov|kvíz|pexes|\bhry\b|\bhra\b/,'games'],[/puzzle|skládačk/,'puzzle'],[/karet|karty|poker|prší/,'cards'],[/únikov|escape/,'escape'],[/bowling|kuželk/,'bowling'],[/minigolf|golf/,'minigolf'],
 [/kino|film|seriál|promítán/,'movie'],[/divadl|cimrman|představen/,'theatre'],[/koncert|hudb|kytar|písn|vinyl|playlist/,'music'],[/tanc|tanč/,'dance'],[/karaok|zpív/,'karaoke'],[/muze|galeri|výstav/,'museum'],
 [/malov|kresl|obraz|keramik|tvoř/,'paint'],[/fotk|fotit|fotograf|foťák/,'photo'],[/knih|čten|předčít/,'books'],[/dopis|psaní|napište|pohled/,'letter'],[/povídán|otázk|rozhovor|mluvte/,'talk'],
 [/jóg|yog|protaž|meditac/,'yoga'],[/kešk|geocach|poklad/,'geocache'],[/zoo|zvířat|jelen|oboř|alpak|kozy|ovce/,'animals'],[/kůň|koně|koňm|jízdárn/,'horse'],[/statek|farm/,'farm'],
 [/\bkol[oae]\b|cyklo|šlap/,'bike'],[/vlak|nádraž/,'train'],[/autem|\bauto\b|road ?trip/,'car'],
 [/\bstan|kemp|bivak|pod širák/,'tent'],[/hvězd|meteor|obloh/,'stars'],[/chat[auěo]|chalup|srub/,'cabin'],[/sáňk|sáně|bobov/,'snow'],[/brusl/,'skate'],[/vánoc|advent|stromeč/,'christmas'],[/sníh|sněh|zimní/,'snow'],
 [/kytk|květ|kytic/,'flowers'],[/jabl|ovocn|sad\b/,'apple'],[/zahrad|bylink|rostlin/,'garden'],[/podzim|listí/,'autumn'],[/\bles\b|lesem|lesa|lese|houb/,'forest'],
 [/proch|pěšky|túr|stezk|naučn|výšlap/,'walk'],[/město|městem|náměst|uličk/,'town'],[/řek|most|nábřež|otav|vltav|lužnic|malš/,'river'],[/piknik/,'picnic']];
const MOT_C=new Map();
function motifOf(x){if(!x)return 'forest';if(x.own&&x.sc)return x.sc;const k=x.id||x.n;if(MOT_C.has(k))return MOT_C.get(k);
 const nm=(x.n||'').toLowerCase(),t=(nm+' '+(x.d||'')+' '+(x.place||'')+' '+(x.tags||[]).join(' ')).toLowerCase();let m=null;
 /* nejdřív podle názvu, teprve potom podle popisu */
 for(const src of [nm,t]){for(const [re,v] of MOTIF)if(re.test(src)){m=v;break}if(m)break}
 if(!m)m=window.SCENES.keys.includes(x.sc)?x.sc:'forest';MOT_C.set(k,m);return m}
/* zrcadlení podle nápadu, ať dva nápady se stejným motivem nevypadají úplně stejně */
const flipOf=x=>{const s=String((x&&(x.id||x.n))||'');let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))|0;return (h&1)===1};
const sceneOf=x=>scene(motifOf(x),x&&x.c,flipOf(x),0,x&&(x.id||x.n));
/* výřezy: karta (celý motiv na šířku sloupce) a malý čtverec (střed motivu) */
const sceneCard=x=>sceneOf(x); /* výřez dělá preserveAspectRatio slice: v úzkém sloupci střed motivu, v široké kartě celá scéna */
/* malé náhledy bez papírových stínů – lehčí, rychlejší v dlouhých seznamech */
const sceneSq=x=>scene(motifOf(x),x&&x.c,flipOf(x),1,x&&(x.id||x.n));
/* ---------- foto ---------- */
const urlCache={};
async function photoUrl(id){if(urlCache[id])return urlCache[id];const b=await DB.get('photos',id);if(!b)return '';return urlCache[id]=URL.createObjectURL(b)}
function loadImg(file){return new Promise((res,rej)=>{const img=new Image();const u=URL.createObjectURL(file);img.onload=()=>res([img,u]);img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('Fotku se nepodařilo načíst'))};img.src=u})}
const isHeif=f=>/hei[cf]/i.test(f.type||'')||/\.(heic|heif)$/i.test(f.name||'');
let HEIC=null;const heicLib=()=>HEIC||(HEIC=new Promise((res,rej)=>{const s=document.createElement('script');s.src='heic-to.js?v=1';s.onload=()=>window.HeicTo?res(window.HeicTo):rej(new Error('x'));s.onerror=()=>{HEIC=null;rej(new Error('Převod HEIF potřebuje internet, zkuste to znovu online'))};document.head.appendChild(s)}));
async function compress(file){
 let r;try{r=await loadImg(file)}catch(e){
  if(!isHeif(file))throw e;
  const H=await heicLib();let j;try{j=await H({blob:file,type:'image/jpeg',quality:.9})}catch(_){throw new Error('Fotku HEIF se nepodařilo převést')}
  r=await loadImg(j)}
 const [img,u]=r;const M=1600,s=Math.min(1,M/Math.max(img.naturalWidth||img.width,img.naturalHeight||img.height));const c=document.createElement('canvas');c.width=Math.round((img.naturalWidth||img.width)*s);c.height=Math.round((img.naturalHeight||img.height)*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
 return new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error('foto')),'image/jpeg',.82))}
/* fotky se načítají z telefonu; v galerii až když se blíží na obrazovku (stovky fotek nezahltí paměť) */
let PHIO=null;
async function fillPhotos(root){
 const lazy=[],now=[];root.querySelectorAll('img[data-ph]').forEach(el=>{if(el.getAttribute('src'))return;(el.loading==='lazy'&&'IntersectionObserver' in window?lazy:now).push(el)});
 if(lazy.length){if(!PHIO)PHIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;PHIO.unobserve(e.target);photoUrl(e.target.dataset.ph).then(u=>{if(u)e.target.src=u})}),{rootMargin:'400px 0px'});lazy.forEach(el=>PHIO.observe(el))}
 for(const el of now){const u=await photoUrl(el.dataset.ph);if(u)el.src=u}}

/* ---------- stav UI ---------- */
let S={tab:'domu',cat:null,lib:false,libCat:'all',q:'',env:'all',free:false,pair:[],month:null};
const relDay=s=>{const n=Math.round((pd(s)-pd(today()))/864e5);if(n===0)return 'Dnes';if(n===1)return 'Zítra';if(n===2)return 'Pozítří';if(n>2&&n<=7)return `Za ${n} ${plural(n,'den','dny','dní')}`;if(n<0)return `Mělo být ${fd(s)}`;return fd(s)};

function pool(){const dn=doneSet(),sn=seasonNow();return allIdeas().filter(x=>x.c===S.cat&&fits(x)&&!dn.has(x.id)&&!isActive(x.id)&&(!x.s||x.s.includes(sn))&&(S.env==='all'||(S.env==='out')===!!x.o)&&(!S.free||!x.p))}
function countCat(k){const dn=doneSet(),sn=seasonNow();return allIdeas().filter(x=>x.c===k&&fits(x)&&!dn.has(x.id)&&!isActive(x.id)&&(!x.s||x.s.includes(sn))).length}
function deal(){const p=pool();if(!p.length){S.pair=[];return}const a=wpick(p);const rest=p.filter(x=>x!==a);const other=rest.filter(x=>kindOf(x)!==kindOf(a));const b=(other.length?other:rest)[Math.floor(Math.random()*(other.length||rest.length))];S.pair=[a,b].filter(Boolean).map(x=>x.id)}
function swap(i){const a=pool().filter(x=>!S.pair.includes(x.id));if(!a.length){S.pair.splice(i,1);render();toast('Další nápady v tomhle výběru došly');return}S.pair[i]=wpick(a).id;render()}

/* ---------- vzpomínky ---------- */
function memo(){
 const now=new Date(),dow=now.getDay();if(dow!==0&&dow!==6)return null;
 const sat=new Date(now);sat.setDate(now.getDate()-(dow===0?1:0));const key=iso(sat);if(D.memoKey===key)return null;
 const near=(e,months)=>{const t=new Date(now);t.setMonth(t.getMonth()-months);return Math.abs(pd(e.date)-t)<=3*864e5};
 for(const [m,lbl] of [[12,'Před rokem'],[6,'Před půl rokem'],[3,'Před třemi měsíci']]){const e=D.entries.find(x=>near(x,m));if(e)return {key,t:lbl,b:`jste byli na rande „${e.idea.n}“${e.stars?` a dali jí ${e.stars} ${plural(e.stars,'hvězdičku','hvězdičky','hvězdiček')}`:''}.`,entry:e.uid}}
 if(D.entries.length){const last=[...D.entries].sort((a,b)=>b.date.localeCompare(a.date))[0];const days=Math.round((pd(today())-pd(last.date))/864e5);if(days>=7)return {key,t:`Už ${days} ${plural(days,'den','dny','dní')} bez rande`,b:`Naposledy jste byli na rande „${last.idea.n}“. Co takhle dneska něco nového?`}}
 return {key,t:'Je víkend!',b:'Nechcete si dneska dát rande? Vyberte si délku a jdeme na to.'};
}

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

/* ---------- Váš rok jako příběh (rekapitulace ve stylu „Wrapped“) ---------- */
/* Rok, který nabídnout: v lednu a únoru ještě loňský, jinak letošní (když v něm je aspoň jedna výprava). */
function storyYear(){const n=new Date(),y=n.getFullYear();const has=yy=>D.entries.some(e=>e.date.startsWith(yy+'-'));if(n.getMonth()<2&&has(y-1))return y-1;return has(y)?y:null}
/* velká barevná karta jen v sezóně ohlédnutí (prosinec až únor), jinak jen malý řádek v Úspěších */
const storySeason=()=>{const m=new Date().getMonth();return m===11||m<2};
function storyCta(where){const y=storyYear();if(!y)return '';const big=storySeason()&&where==='denik';if(where==='denik'&&!big)return '';const n=D.entries.filter(e=>e.date.startsWith(y+'-')).length;
 if(!big)return `<button class="yearrow" data-a="rok" data-y="${y}"><span class="ysp">${ic('sparkle')}</span><span><b>Váš rok ${y}</b><small>${n} ${plural(n,'zápis','zápisy','zápisů')} jako příběh</small></span><span class="arr">›</span></button>`;
 return `<button class="yearcta" data-a="rok" data-y="${y}"><span class="ysp">${ic('sparkle')}</span><span><b>Váš rok ${y}</b><small>${n} ${plural(n,'zápis','zápisy','zápisů')} jako příběh, ťukněte a listujte</small></span><span class="arr">›</span></button>`}

function storySlides(y){
 const E2=D.entries.filter(e=>e.date.startsWith(y+'-')).sort((a,b)=>a.date.localeCompare(b.date));if(!E2.length)return [];
 const pub=E2.filter(e=>e.idea.c!=='n');const S2=[];const cnt=(arr,f)=>{const m={};arr.forEach(e=>{const k=f(e);if(k)m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])};
 const hrs=E2.reduce((s,e)=>s+(HRS[e.idea.c]||0),0);
 S2.push({c:'s1',h:`<p class="kick">SKR &amp; FKR</p><h1>Váš rok<br>${y}</h1><p class="lead">Příběh vašeho roku. Ťukněte vpravo a pokračujte.</p>`});
 S2.push({c:'s2',h:`<p class="kick">Spolu jste vyrazili na</p><div class="big" data-count="${E2.length}">0</div><p class="lead">${plural(E2.length,'zápis','zápisy','zápisů')}. To je zhruba ${hrs} ${plural(hrs,'hodina','hodiny','hodin')} jen pro vás dva.</p>`});
 const mo=Array(12).fill(0);E2.forEach(e=>mo[+e.date.slice(5,7)-1]++);const mx=Math.max(...mo),best=mo.indexOf(mx);
 const MG=['lednu','únoru','březnu','dubnu','květnu','červnu','červenci','srpnu','září','říjnu','listopadu','prosinci'];
 S2.push({c:'s3',h:`<p class="kick">Nejvíc jste toho stihli v</p><h2>${MG[best]}</h2><div class="bars">${mo.map((v,i)=>`<i style="--h:${mx?Math.max(4,Math.round(v/mx*100)):4}%" class="${i===best?'on':''}"><em>${'LÚBDKČČSZŘLP'[i]}</em></i>`).join('')}</div><p class="lead">${mx} ${plural(mx,'zápis','zápisy','zápisů')} za jediný měsíc.</p>`});
 const cats=cnt(E2,e=>CATS[e.idea.c]?CATS[e.idea.c][0]:'');
 if(cats.length)S2.push({c:'s4',h:`<p class="kick">Nejčastěji jste vyráželi na</p><h2>${esc(cats[0][0])}</h2><div class="pills">${cats.map(([k,v])=>`<span>${esc(k)} <b>${v}×</b></span>`).join('')}</div>`});
 const kinds=cnt(pub,e=>kindOf(e.idea)).filter(k=>k[0]!=='ostatní');
 const places=cnt(pub,e=>{const p=ePlace(e);return p?p.split(',')[0].trim():''});
 if(places.length)S2.push({c:'s5',h:(places[0][1]>1?`<p class="kick">Nejčastěji jste byli</p><h2>${esc(places[0][0])}</h2>`:`<p class="kick">Letos jste byli</p><h2>na ${places.length} ${plural(places.length,'místě','různých místech','různých místech')}</h2>`)+`<ol class="top">${places.slice(0,4).map(([k,v])=>`<li><span>${esc(k)}</span><b>${v}×</b></li>`).join('')}</ol>${kinds.length?`<p class="lead">A nejvíc vás baví ${esc(kinds[0][0])}.</p>`:''}`});
 const top=[...pub].filter(e=>e.stars).sort((a,b)=>b.stars-a.stars||b.date.localeCompare(a.date)).slice(0,3);
 if(top.length)S2.push({c:'s6',h:`<p class="kick">Nejlíp hodnocené</p><div class="tops">${top.map((e,i)=>`<div class="tp"><div class="th">${sceneSq(e.idea)}</div><div><b>${esc(e.idea.n)}</b><span><i class="gold">${'★'.repeat(e.stars)}</i> · ${fd(e.date)}</span></div><em>${i+1}</em></div>`).join('')}</div>`});
 const qAll=E2.filter(e=>e.idea.q),qDone=qAll.filter(e=>e.quest);
 if(qAll.length){const qq=qDone.filter(e=>e.idea.c!=='n');const one=qq.length?qq[Math.floor(Math.random()*qq.length)]:null;
  S2.push({c:'s7',h:`<p class="kick">Side questy</p><div class="big" data-count="${qDone.length}">0</div><p class="lead">splněných z ${qAll.length}.</p>${one?`<blockquote>„${esc(one.idea.q)}“<cite>${esc(one.idea.n)}</cite></blockquote>`:''}`})}
 const ph=[];pub.forEach(e=>e.photos.forEach(p=>ph.push(p)));const phAll=E2.reduce((s,e)=>s+e.photos.length,0);
 if(phAll){const pick=ph.length>6?[...ph].sort(()=>Math.random()-.5).slice(0,6):ph;
  S2.push({c:'s8',h:`<p class="kick">Uložili jste</p><div class="big" data-count="${phAll}">0</div><p class="lead">${plural(phAll,'fotku','fotky','fotek')} na památku.</p>${pick.length?`<div class="coll n${pick.length}">${pick.map(p=>`<img alt="" data-ph="${p}">`).join('')}</div>`:''}`})}
 const notes=pub.filter(e=>e.note&&e.note.length>=8);
 if(notes.length){const e=notes[Math.floor(Math.random()*notes.length)];S2.push({c:'s9',h:`<p class="kick">Jedna vzpomínka za všechny</p><blockquote class="nq">„${esc(e.note.length>220?e.note.slice(0,217)+'…':e.note)}“<cite>${esc(e.idea.n)} · ${fd(e.date)}</cite></blockquote>`})}
 const pts=E2.reduce((s,e)=>s+(PTS[e.idea.c]||0)+(e.quest?QPTS:0),0);const lv=LVL[progress().li][1];
 S2.push({c:'s10',h:`<p class="kick">Letos jste získali</p><div class="big" data-count="${pts}">0</div><p class="lead">${plural(pts,'bod','body','bodů')}. Teď jste ${esc(lv)}.</p>${pub.length?`<p class="lead lsm">První zápis roku: ${esc(pub[0].idea.n)} (${fd(pub[0].date)}).${pub.length>1?` Zatím poslední: ${esc(pub[pub.length-1].idea.n)}.`:''}</p>`:''}`});
 S2.push({c:'s11',h:`<p class="kick">A co dál?</p><h2>Na co se těšíte v roce ${y+1}?</h2><p class="lead">Ať je ještě víc rande, zážitků, questů a fotek.</p><div class="sbtns"><button class="btn g" data-a="rokdal">${ic('compass')} Vybrat další rande</button><button class="btn ghost" data-a="rokzav">Zavřít</button></div>`});
 return S2}

let STORY=null;
function openStory(y){
 const sl=storySlides(y);if(!sl.length)return;closeStory(true);
 const el=document.createElement('div');el.className='story';el.setAttribute('role','dialog');el.setAttribute('aria-label','Váš rok '+y);
 el.innerHTML=`<div class="sbar">${sl.map(()=>'<i><b></b></i>').join('')}</div><button class="sx" data-a="rokzav" aria-label="Zavřít">×</button><div class="sstage">${sl.map((s,i)=>`<section class="sl ${s.c}" data-i="${i}" aria-hidden="true"><div class="sin">${s.h}</div></section>`).join('')}</div><div class="stap l" aria-hidden="true"></div><div class="stap r" aria-hidden="true"></div>`;
 document.body.appendChild(el);document.body.style.overflow='hidden';fillPhotos(el);
 STORY={el,i:-1,n:sl.length,t:null,paused:false,start:0,left:7000};
 const go=d=>{if(!STORY)return;if(STORY.held){STORY.held=false;return}storyGo(STORY.i+d)};
 el.querySelector('.stap.l').onclick=()=>go(-1);el.querySelector('.stap.r').onclick=()=>go(1);
 let hold=null,y0=null;
 el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;if(STORY)STORY.held=false;y0=e.clientY;hold=setTimeout(()=>storyPause(true),220)});
 el.addEventListener('pointerup',e=>{clearTimeout(hold);if(STORY&&STORY.paused){storyPause(false);e.stopPropagation()}if(y0!=null&&e.clientY-y0>90)closeStory();y0=null},true);
 el.addEventListener('pointercancel',()=>{clearTimeout(hold);if(STORY&&STORY.paused)storyPause(false)});
 el.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1);else if(e.key==='Escape')closeStory()});
 el.tabIndex=-1;el.focus();storyGo(0);buzz(10)}
function storyGo(i){
 const s=STORY;if(!s)return;if(i<0)i=0;if(i>=s.n){return}
 clearTimeout(s.t);s.i=i;s.el.classList.toggle('last',i===s.n-1);const secs=s.el.querySelectorAll('.sl');secs.forEach((x,k)=>{x.classList.toggle('on',k===i);x.classList.toggle('past',k<i);x.setAttribute('aria-hidden',k===i?'false':'true')});
 s.el.querySelectorAll('.sbar i').forEach((b,k)=>{b.className=k<i?'done':k===i?'run':'';const f=b.querySelector('b');f.style.animation='none';void f.offsetWidth;f.style.animation=''});
 const cur=secs[i];cur.querySelectorAll('[data-count]').forEach(c=>countUp(c,+c.dataset.count));
 s.left=7000;s.start=Date.now();if(i<s.n-1)s.t=setTimeout(()=>storyGo(s.i+1),s.left)}
function storyPause(p){const s=STORY;if(!s)return;s.paused=p;s.el.classList.toggle('paused',p);if(p){s.held=true;clearTimeout(s.t);s.left=Math.max(500,s.left-(Date.now()-s.start))}else if(s.i<s.n-1){s.start=Date.now();s.t=setTimeout(()=>storyGo(s.i+1),s.left)}}
function closeStory(now){const s=STORY;if(!s)return;clearTimeout(s.t);STORY=null;document.body.style.overflow='';if(now||RM()){s.el.remove();return}s.el.classList.add('out');setTimeout(()=>s.el.remove(),260)}
function countUp(el,to){if(RM()||to<=1){el.textContent=to;return}const t0=performance.now(),d=Math.min(1200,300+to*40);const f=t=>{const k=Math.min(1,(t-t0)/d);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
/* ---------- galerie vzpomínek: všechny fotky po měsících; ťuknutí na fotku ji otevře, na název otevře zápis ---------- */
function vGalerie(){
 const arr=[...D.entries].filter(e=>e.photos&&e.photos.length).sort((a,b)=>b.date.localeCompare(a.date)||String(b.mt).localeCompare(String(a.mt)));
 if(!arr.length)return emptyBox('camera','Zatím tu nejsou žádné fotky','Přidejte fotky k zápisu v deníku a objeví se tady, seřazené po měsících.');
 const groups=[];arr.forEach(e=>{const k=e.date.slice(0,7);let g=groups[groups.length-1];if(!g||g.k!==k){g={k,list:[]};groups.push(g)}e.photos.forEach(p=>g.list.push({e,p}))});
 const n=arr.reduce((s,e)=>s+e.photos.length,0);S.gal=[];
 return `<p class="note" style="margin:0 0 6px">${n} ${plural(n,'fotka','fotky','fotek')} z ${arr.length} ${plural(arr.length,'zápisu','zápisů','zápisů')}</p>${groups.map(g=>{const [y,m]=g.k.split('-');const mn=MONTHS[+m-1];const ents=[];g.list.forEach(o=>{let x=ents[ents.length-1];if(!x||x.e!==o.e){x={e:o.e,ps:[]};ents.push(x)}x.ps.push(o.p)});
  return `<h3 class="gm"><span>${mn.charAt(0).toUpperCase()+mn.slice(1)} ${y}</span><small>${g.list.length} ${plural(g.list.length,'fotka','fotky','fotek')}</small></h3>${ents.map(({e,ps})=>`<button class="gent" data-entry="${e.uid}"><b>${esc(e.idea.n)}</b><span>${fd(e.date)} · ${ps.length} ${plural(ps.length,'fotka','fotky','fotek')} ›</span></button><div class="gal">${ps.map(p=>{const k=S.gal.push({p,e})-1;return `<div class="gph${e.idea.c==='n'?' noc':''}"><button class="gimg" data-gv="${k}" aria-label="Fotka: ${esc(e.idea.n)}, ${fd(e.date)}"><img alt="" data-ph="${p}" loading="lazy"></button></div>`}).join('')}</div>`).join('')}`}).join('')}`}

/* prázdný stav s ilustrací a případnou akcí */
const EMOT={camera:'photo',map:'walk',heart:'nanoc',star:'stars',search:'walk',book:'books',trophy:'castle',calendar:'cabin',pin:'walk'};
function emptyBox(icon,title,text,btn){return `<div class="empty2"><span class="eill">${scene(EMOT[icon]||'forest','p',0,1,'empty-'+icon)}</span><b>${esc(title)}</b><p>${esc(text)}</p>${btn||''}</div>`}

/* prázdná kategorie: buď je všechno splněné, nebo nic neprošlo filtry */
function emptyCat(){
 const any=allIdeas().some(x=>x.c===S.cat&&fits(x));
 if(any&&countCat(S.cat)===0)return emptyBox('star','Tady máte všechno splněno','Všechny nápady z téhle délky jste už zažili. Přidejte si vlastní nápad, nahrajte nový balíček, nebo zkuste jinou délku.',`<div class="center" style="margin:0"><button class="btn g" data-a="custom">${ic('plus')} Vlastní nápad</button><button class="btn ghost" data-a="home">Jiná délka</button></div>`);
 const filt=S.env!=='all'||S.free;
 return emptyBox('search','Tady je teď prázdno',filt?'Tomuhle výběru teď nic neodpovídá. Zkuste zrušit filtry.':'Zkuste jinou délku, nebo si v Nastavení nahrajte nový balíček nápadů.',filt?`<button class="btn g" data-a="nofilter">Zobrazit vše</button>`:'')}

/* prohlížeč fotek přes celou obrazovku: švih do stran listuje, dole název výpravy s odkazem na zápis */
function openViewer(list,start,inEntry){
 if(!list.length)return;document.querySelectorAll('.pv').forEach(n=>n.remove());
 const v=document.createElement('div');v.className='pv';v.setAttribute('role','dialog');v.setAttribute('aria-label','Prohlížení fotek');
 v.innerHTML=`<div class="pvtop"><span class="pvn"></span><button class="pvx" aria-label="Zavřít">×</button></div><div class="pvs">${list.map(o=>`<div class="pvi"><img alt="" data-ph="${o.p}"></div>`).join('')}</div>
 ${list.length>1?'<button class="pva l" aria-label="Předchozí fotka">‹</button><button class="pva r" aria-label="Další fotka">›</button>':''}<div class="pvcap"></div>`;
 document.body.appendChild(v);requestAnimationFrame(()=>v.classList.add('on'));
 const sc=v.querySelector('.pvs'),cap=v.querySelector('.pvcap'),num=v.querySelector('.pvn');let cur=-1;
 const upd=()=>{const i=Math.max(0,Math.min(list.length-1,Math.round(sc.scrollLeft/sc.clientWidth)));if(i===cur)return;cur=i;const o=list[i],e=o.e;
  num.textContent=list.length>1?`${i+1} / ${list.length}`:'';
  cap.innerHTML=e?`<div><b>${esc(e.idea.n)}</b><span>${fd(e.date)}</span></div>${inEntry?'':`<button class="pvgo" data-pvgo="${e.uid}">Otevřít zápis ›</button>`}`:'';
  [i-1,i,i+1].forEach(j=>{const im=sc.children[j]&&sc.children[j].querySelector('img');if(im&&!im.getAttribute('src'))photoUrl(im.dataset.ph).then(u=>{if(u)im.src=u})})};
 const go=d=>sc.scrollTo({left:(cur+d)*sc.clientWidth,behavior:RM()?'auto':'smooth'});
 const close=()=>{document.removeEventListener('keydown',key);v.classList.remove('on');setTimeout(()=>v.remove(),RM()?0:220)};
 const key=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)};
 document.addEventListener('keydown',key);
 sc.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
 v.querySelector('.pvx').onclick=close;
 v.querySelectorAll('.pva').forEach(b=>b.onclick=()=>go(b.classList.contains('r')?1:-1));
 cap.onclick=e=>{const b=e.target.closest('[data-pvgo]');if(b){close();entryDetail(b.dataset.pvgo)}};
 /* tažení dolů zavře */
 let y0=null;sc.addEventListener('touchstart',e=>{y0=e.touches.length===1?e.touches[0].clientY:null},{passive:true});
 sc.addEventListener('touchend',e=>{if(y0!=null&&e.changedTouches[0].clientY-y0>110)close();y0=null},{passive:true});
 sc.scrollLeft=start*sc.clientWidth;requestAnimationFrame(()=>{sc.scrollLeft=start*sc.clientWidth;upd()});
}
/* ---------- počasí (Open-Meteo, bez registrace; posílá se jen poloha) a tip na dnešek ---------- */
const WXC=[[[0],'jasno','sun'],[[1,2],'polojasno','sunc'],[[3],'zataženo','cloud'],[[45,48],'mlha','cloud'],[[51,53,55,56,57,61,63,65,66,67,80,81,82],'déšť','rain'],[[71,73,75,77,85,86],'sníh','snow'],[[95,96,99],'bouřky','rain']];
const wxInfo=c=>{const r=WXC.find(w=>w[0].includes(c));return r?{t:r[1],i:r[2]}:{t:'',i:'cloud'}};
const WX={};
async function weather(lat,lon){
 const k=(+lat).toFixed(2)+','+(+lon).toFixed(2);const c=WX[k];if(c&&Date.now()-c.t<36e5)return c.d;
 try{
  const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${(+lat).toFixed(3)}&longitude=${(+lon).toFixed(3)}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FPrague&forecast_days=3`);
  if(!r.ok)throw new Error('wx');const j=await r.json();
  const d={now:{t:Math.round(j.current.temperature_2m),c:j.current.weather_code},days:j.daily.time.map((t,i)=>({t,c:j.daily.weather_code[i],mx:Math.round(j.daily.temperature_2m_max[i]),mn:Math.round(j.daily.temperature_2m_min[i]),p:j.daily.precipitation_probability_max[i]||0}))};
  WX[k]={t:Date.now(),d};return d}catch(e){return null}}
const badWx=w=>!!w&&(wxInfo(w.days[0].c).i==='rain'||w.days[0].p>=60);
const deg=t=>`${t>0?'':t<0?'−':''}${Math.abs(t)} °C`;

/* počasí v detailu venkovního nápadu: dnes, zítra, pozítří */
async function wxDetail(x){
 const el=document.getElementById('wxd');if(!el)return;const ll=x.lat?[x.lat,x.lon]:base().ll;
 const w=await weather(ll[0],ll[1]);if(!w||!document.body.contains(el)){if(el)el.remove();return}
 const nm=['Dnes','Zítra','Pozítří'];
 el.innerHTML=`<h3>Počasí${x.lat?'':' '+base().in}</h3><div class="wxrow">${w.days.map((d,i)=>{const f=wxInfo(d.c);return `<div class="wxd1">${ic(f.i)}<b>${nm[i]}</b><span>${deg(d.mx)} / ${deg(d.mn)}</span>${d.p>=30?`<small>${f.i==='snow'||d.mx<=0?'sníh':'déšť'} ${d.p} %</small>`:`<small>${f.t}</small>`}</div>`}).join('')}</div>`;
 el.classList.add('on')}

/* tip na dnešek: podle dne, denní doby, počasí a toho, co vás baví */
function tipCats(){const d=new Date(),wd=d.getDay(),h=d.getHours();if(loc()==='cz')return ['d','w'];if(wd===6||wd===0)return h<14?['p','d']:['p','v','h'];if(wd===5&&h>=15)return ['v','p'];return h>=17?['v','h']:['h','v']}
function tipPick(w,skip){
 const dn=doneSet(),sn=seasonNow(),cats=tipCats(),bad=badWx(w);
 let arr=allIdeas().filter(x=>x.c!=='n'&&cats.includes(x.c)&&fits(x)&&!dn.has(x.id)&&!isActive(x.id)&&(!x.s||x.s.includes(sn))&&x.id!==skip);
 if(w){const f=arr.filter(x=>bad?!x.o:(w.days[0].mx>=3?x.o:true));if(f.length>=2)arr=f}
 return arr.length?wpick(arr):null}
function tipWhy(w){
 const d=new Date(),wd=d.getDay(),h=d.getHours();const dn=['V neděli','V pondělí','V úterý','Ve středu','Ve čtvrtek','V pátek','V sobotu'][wd];
 const when=wd===6||wd===0?(h<14?'Volný den':'Volné odpoledne'):h>=17?'Večer':'Na chvilku';
 if(!w)return when+(loc()==='cz'?'':' '+base().in);
 const f=wxInfo(w.days[0].c);return badWx(w)?`${dn} hlásí ${f.t==='sníh'?'sníh':'déšť'}, tak něco pod střechou`:`${when} a ${f.t}, ideální ven`}
function tipInner(){
 const t=S.tip,x=t&&t.id?byId(t.id):null,w=t&&t.w;
 if(!x)return '';
 const f=w?wxInfo(w.now.c):null;
 return `<div class="tipbox tipmini"><button class="tipi" data-a="tip" data-id="${esc(x.id)}" aria-label="Dnes by se hodilo: ${esc(x.n)}"><div class="th">${sceneSq(x)}</div><div><small>${ic('sparkle')}Dnes by se hodilo${w?` · ${ic(f.i)}${deg(w.now.t)}`:''}</small><b>${esc(x.n)}</b><span>${CATS[x.c][0]} · ${esc(tipWhy(w))}</span></div></button><button class="tipn" data-a="tipnext" aria-label="Jiný tip">${ic('refresh')}</button></div>`}
async function tipLoad(){
 const key=today()+'|'+loc()+'|'+new Date().getHours();const el=document.getElementById('tipc');if(!el)return;
 if(S.tip&&S.tip.key===key&&S.tip.id&&byId(S.tip.id)&&!doneSet().has(S.tip.id)&&!isActive(S.tip.id)){if(!el.innerHTML.trim())el.innerHTML=tipInner();return}
 const ll=base().ll;S.tip={key,id:(tipPick(null)||{}).id,w:null};el.innerHTML=tipInner();
 const w=await weather(ll[0],ll[1]);if(!w||!S.tip||S.tip.key!==key)return;
 const id=(tipPick(w)||{}).id||S.tip.id;S.tip={key,id,w};const e2=document.getElementById('tipc');if(e2)e2.innerHTML=tipInner()}
function tipNext(){if(!S.tip)return;const n=tipPick(S.tip.w,S.tip.id);if(!n)return toast('Další tip pro dnešek už nemám');S.tip.id=n.id;const el=document.getElementById('tipc');if(el){el.innerHTML=tipInner();const b=el.querySelector('.tipbox');if(b&&!RM())b.classList.add('cin')}}
/* ---------- odznaky: medaile se stejným zeleno-zlatým rámečkem, uvnitř vlastní obrázek ---------- */
const HEART=(cx,cy,s,c)=>`<path d="M${cx} ${cy+s*.9}C${cx-s*1.7} ${cy-s*.15} ${cx-s*.7} ${cy-s*1.35} ${cx} ${cy-s*.42}C${cx+s*.7} ${cy-s*1.35} ${cx+s*1.7} ${cy-s*.15} ${cx} ${cy+s*.9}Z" fill="${c}"/>`;
const STAR5=(cx,cy,r,c,ri=r*.45)=>{let p='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,R=i%2?ri:r;p+=(i?'L':'M')+(cx+R*Math.cos(a)).toFixed(1)+' '+(cy+R*Math.sin(a)).toFixed(1)}return `<path d="${p}Z" fill="${c}"/>`};
const NUM=(t,x,y,s,c='#fff')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="900" fill="${c}" text-anchor="middle" font-family="inherit">${t}</text>`;
const TWINK=(n,sd)=>{let o='',s=sd;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<n;i++)o+=`<circle cx="${(15+r()*70).toFixed(1)}" cy="${(14+r()*40).toFixed(1)}" r="${(r()*1.1+.5).toFixed(1)}" fill="#fff" opacity="${(.5+r()*.5).toFixed(2)}"/>`;return o};
const PINE=(x,y,h,c)=>`<path d="M${x} ${y-h}L${x+h*.32} ${y-h*.45}H${x+h*.16}L${x+h*.4} ${y}H${x-h*.4}L${x-h*.16} ${y-h*.45}H${x-h*.32}Z" fill="${c}"/>`;
const LEAF=(x,y,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -9C7 -5 7 5 0 9C-7 5 -7 -5 0 -9Z" fill="${c}"/><path d="M0 -8V9" stroke="rgba(0,0,0,.25)" stroke-width="1.2"/></g>`;
const TULIP=(x,c)=>`<path d="M${x} 86V60" stroke="#3f7d3a" stroke-width="3"/><path d="M${x} 74q-8-2-10-10q8 1 10 8" fill="#4f9a48"/><path d="M${x-7} 50q0 12 7 12t7-12l-3.5 4-3.5-6-3.5 6Z" fill="${c}"/>`;
const BADGE_ART=[
/* První výprava */ ()=>`<rect width="100" height="100" fill="#8cc4d4"/><path d="M0 74Q30 62 55 70T100 66V100H0Z" fill="#5f9a62"/><circle cx="50" cy="48" r="21" fill="#fbf3dc" stroke="#8a5c0f" stroke-width="3"/><path d="M50 31V35M50 61V65M33 48H37M63 48H67" stroke="#8a5c0f" stroke-width="2.4" stroke-linecap="round"/><path d="M50 32L56 48H44Z" fill="#c0392b"/><path d="M50 64L56 48H44Z" fill="#2f3b45"/><circle cx="50" cy="48" r="3" fill="#e9b949"/>`,
/* Pětka */ ()=>`<rect width="100" height="100" fill="#f6c2ca"/>${HEART(30,40,8,'#fff')}${HEART(72,70,6,'#fff')}${HEART(50,54,23,'#d6455d')}${NUM(5,50,64,28)}`,
/* Desítka */ ()=>`<rect width="100" height="100" fill="#6d4fa0"/>${TWINK(7,3)}<path d="M28 64L30 38L40 51L50 31L60 51L70 38L72 64Z" fill="#f2c94c"/><rect x="27" y="62" width="46" height="9" rx="2" fill="#d19a1d"/><circle cx="50" cy="31" r="3" fill="#e74c3c"/><circle cx="30" cy="38" r="2.6" fill="#7fd1b9"/><circle cx="70" cy="38" r="2.6" fill="#7fd1b9"/>${NUM(10,50,86,15)}`,
/* Pětadvacítka */ ()=>`<rect width="100" height="100" fill="#1d3557"/>${TWINK(12,7)}${STAR5(50,52,27,'#f2c94c')}${NUM(25,50,59,15,'#1d3557')}`,
/* Padesátka */ ()=>`<rect width="100" height="100" fill="#a9d6ea"/><path d="M8 84L40 36L55 56L66 44L96 84Z" fill="#5d7a6a"/><path d="M40 36L48 48L43 46L37 52L33 47Z" fill="#fff"/><path d="M66 44L73 54L67 52L62 56Z" fill="#fff"/><path d="M40 36V18" stroke="#3b2a1a" stroke-width="2"/><path d="M40 18H56L52 23L56 28H40Z" fill="#d6455d"/>${NUM(50,47,26.5,8)}<rect y="82" width="100" height="18" fill="#6f9a5f"/>`,
/* Stovka */ ()=>`<rect width="100" height="100" fill="#3b221c"/>${TWINK(6,11)}<path d="M50 34C60 46 66 52 62 64C60 72 40 72 38 64C34 52 44 48 50 34Z" fill="#f08a24"/><path d="M50 48C56 56 58 60 55 66C53 70 47 70 45 66C42 60 46 56 50 48Z" fill="#ffd166"/><path d="M30 78L70 68M30 68L70 78" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/>${NUM(100,50,28,13,'#ffd166')}`,
/* Kuchtíci */ ()=>`<rect width="100" height="100" fill="#f4c86e"/><path d="M40 36q-4-6 0-12M50 34q-4-6 0-12M60 36q-4-6 0-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="28" y="44" width="44" height="28" rx="8" fill="#2f4858"/><rect x="25" y="41" width="50" height="7" rx="3" fill="#3f5f73"/><rect x="45" y="36" width="10" height="6" rx="2" fill="#3f5f73"/><path d="M20 52h8M72 52h8" stroke="#2f4858" stroke-width="5" stroke-linecap="round"/><path d="M36 84q4-8 8 0q4-8 8 0q4-8 8 0" fill="#e5552d"/>`,
/* Ňaminkáři */ ()=>`<rect width="100" height="100" fill="#f9cfd9"/><path d="M33 58H67L62 84H38Z" fill="#c98a5a"/><path d="M40 58L42 84M50 58V84M60 58L58 84" stroke="#a96d42" stroke-width="2"/><path d="M30 60C28 48 38 42 44 44C46 34 58 34 60 43C68 40 74 50 70 60Z" fill="#fff4e6"/><path d="M36 52q14 6 28 0" stroke="#f3b6c4" stroke-width="3" fill="none"/><circle cx="52" cy="34" r="6" fill="#d62839"/><path d="M52 28q2-6 8-8" stroke="#3f7d3a" stroke-width="2" fill="none"/>`,
/* Slepí gurmáni */ ()=>`<rect width="100" height="100" fill="#8f6cb9"/><circle cx="46" cy="52" r="22" fill="#fde3c8"/><path d="M23 46H69V56H23Z" fill="#2b2238"/><path d="M69 50l10-5M69 53l10 4" stroke="#2b2238" stroke-width="4" stroke-linecap="round"/><path d="M38 64q8 7 16 0" stroke="#7a3b2e" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="74" cy="72" rx="6" ry="8" fill="#e6e6ef"/><path d="M74 80V94" stroke="#e6e6ef" stroke-width="4" stroke-linecap="round"/>`,
/* Na zdraví */ ()=>`<rect width="100" height="100" fill="#2f6f73"/><g transform="rotate(-14 36 58)"><rect x="22" y="44" width="26" height="34" rx="4" fill="#f2b634"/><path d="M48 52h6a6 6 0 0 1 0 14h-6" stroke="#f9e2a6" stroke-width="4" fill="none"/><path d="M20 46q4-10 10-6q4-8 10-2q6-6 10 4v4H20Z" fill="#fff"/></g><g transform="rotate(14 64 58)"><rect x="52" y="44" width="26" height="34" rx="4" fill="#f2b634"/><path d="M52 52h-6a6 6 0 0 0 0 14h6" stroke="#f9e2a6" stroke-width="4" fill="none"/><path d="M50 46q4-10 10-6q4-8 10-2q6-6 10 4v4H50Z" fill="#fff"/></g><path d="M50 28v6M42 30l3 5M58 30l-3 5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
/* Kavárníci */ ()=>`<rect width="100" height="100" fill="#ead9c1"/><path d="M42 34q-4-6 0-12M54 34q-4-6 0-12" stroke="#a07a55" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="78" rx="30" ry="6" fill="#fff"/><path d="M28 44H72L66 74H34Z" fill="#fff"/><path d="M72 50h4a8 8 0 0 1 0 16h-6" stroke="#fff" stroke-width="5" fill="none"/><ellipse cx="50" cy="45" rx="21" ry="5" fill="#7a4a2a"/>${HEART(50,45,3.4,'#f3e3cc')}`,
/* Sommeliéři */ ()=>`<rect width="100" height="100" fill="#7b2338"/><path d="M34 28H58Q60 54 46 56Q32 54 34 28Z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="2.4"/><path d="M35 40H57Q56 53 46 54Q36 53 35 40Z" fill="#c2185b"/><path d="M46 56V78M36 80H56" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${[[68,52],[76,52],[72,59],[64,59],[80,59],[68,66],[76,66],[72,73]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.6" fill="#9b5de5"/>`).join('')}<path d="M72 48q2-8 8-8" stroke="#6ab04c" stroke-width="2.4" fill="none"/>`,
/* Rytíři */ ()=>`<rect width="100" height="100" fill="#bfe1ec"/><path d="M0 80Q50 62 100 80V100H0Z" fill="#6aa063"/><path d="M30 76V46h8v-6h5v6h4v-6h6v6h4v-6h5v6h8v30Z" fill="#8c96a0"/><rect x="24" y="38" width="12" height="38" fill="#a5afb8"/><rect x="64" y="38" width="12" height="38" fill="#a5afb8"/><path d="M24 38h3v-4h3v4h3v-4h3v4" fill="#a5afb8"/><path d="M22 38L30 26L38 38Z" fill="#c0392b"/><path d="M62 38L70 26L78 38Z" fill="#c0392b"/><path d="M45 76V64a5 5 0 0 1 10 0V76Z" fill="#4a3426"/><path d="M70 26V16l8 3-8 3" fill="#f2c94c" stroke="#5a4636" stroke-width="1.2"/>`,
/* Výhledáři */ ()=>`<defs><linearGradient id="vh%" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6a65b"/><stop offset="1" stop-color="#fbe0a3"/></linearGradient></defs><rect width="100" height="100" fill="url(#vh%)"/><circle cx="72" cy="44" r="10" fill="#fff3c4"/><path d="M0 78Q35 58 70 70T100 68V100H0Z" fill="#35603f"/><path d="M38 72L44 30H50L56 72" stroke="#6b4a2b" stroke-width="3" fill="none"/><path d="M40 60H54M42 46H52" stroke="#6b4a2b" stroke-width="2.4"/><path d="M38 30H56L47 20Z" fill="#a8483b"/>`,
/* Lesní duše */ ()=>`<rect width="100" height="100" fill="#d6ebc9"/><circle cx="72" cy="30" r="8" fill="#fff6cf"/>${PINE(30,82,44,'#3c7a4a')}${PINE(54,84,56,'#1f5133')}${PINE(76,82,40,'#4f9a5c')}<rect y="80" width="100" height="20" fill="#7a5a3a"/><path d="M0 80h100" stroke="#5f9a52" stroke-width="5"/>`,
/* Doma je doma */ ()=>`<rect width="100" height="100" fill="#2c3e66"/>${TWINK(6,5)}<path d="M66 28q-4-6 2-10q-4-6 2-10" stroke="rgba(255,255,255,.5)" stroke-width="3" fill="none"/><rect x="62" y="30" width="8" height="14" fill="#7a3b2e"/><rect x="28" y="50" width="44" height="34" fill="#f3e7d0"/><path d="M22 52L50 28L78 52Z" fill="#c0563f"/><rect x="34" y="58" width="13" height="12" rx="2" fill="#ffd166"/><path d="M40.5 58v12M34 64h13" stroke="#c99a3e" stroke-width="1.6"/><rect x="54" y="62" width="11" height="22" rx="2" fill="#7a4a2a"/>${HEART(40.5,63,2.4,'#e76f51')}`,
/* Pod hvězdami */ ()=>`<rect width="100" height="100" fill="#13213d"/>${TWINK(16,13)}<path d="M74 22a10 10 0 1 0 6 18a8 8 0 1 1-6-18Z" fill="#ffe8a3"/><path d="M0 82Q50 72 100 82V100H0Z" fill="#1f3b2c"/><path d="M26 82L50 44L74 82Z" fill="#e9893a"/><path d="M50 44L58 82H42Z" fill="#7a3b16"/><path d="M50 44V38" stroke="#e9893a" stroke-width="2"/>`,
/* Kulturní duo */ ()=>`<rect width="100" height="100" fill="#3a1520"/><path d="M0 0H30Q24 50 30 100H0Z" fill="#a82c35"/><path d="M100 0H70Q76 50 70 100H100Z" fill="#a82c35"/><path d="M8 0Q4 50 8 100M18 0Q14 50 18 100M92 0Q96 50 92 100M82 0Q86 50 82 100" stroke="#7d1d26" stroke-width="3"/><path d="M34 0L50 70L66 0Z" fill="rgba(255,236,170,.16)"/><g transform="rotate(-12 42 54)"><path d="M30 42h22v10a11 11 0 0 1-22 0Z" fill="#f2c94c"/><circle cx="36" cy="48" r="2.2" fill="#3a1520"/><circle cx="46" cy="48" r="2.2" fill="#3a1520"/><path d="M36 55q5 5 10 0" stroke="#3a1520" stroke-width="2" fill="none"/></g><g transform="rotate(12 60 60)"><path d="M49 48h22v10a11 11 0 0 1-22 0Z" fill="#e8e3d6"/><circle cx="55" cy="54" r="2.2" fill="#3a1520"/><circle cx="65" cy="54" r="2.2" fill="#3a1520"/><path d="M55 63q5-5 10 0" stroke="#3a1520" stroke-width="2" fill="none"/></g>`,
/* Šlapky */ ()=>`<rect width="100" height="100" fill="#bfe4c2"/><path d="M0 80h100" stroke="#8cc18f" stroke-width="20"/><circle cx="30" cy="66" r="14" fill="none" stroke="#24333d" stroke-width="4"/><circle cx="70" cy="66" r="14" fill="none" stroke="#24333d" stroke-width="4"/><path d="M30 66L42 46H64L70 66M42 46L52 66H30M52 66L64 46M40 40H48M62 46L60 38H68" stroke="#e76f51" stroke-width="3.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="52" cy="66" r="3" fill="#24333d"/>`,
/* Rybáři */ ()=>`<rect width="100" height="100" fill="#cfe8f2"/><rect y="56" width="100" height="44" fill="#4f95bd"/><path d="M14 70h18M58 80h24M30 90h20" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/><path d="M14 56V30M20 56V36M84 56V32M90 56V40" stroke="#6b8f3a" stroke-width="3"/><g transform="rotate(-28 52 42)"><path d="M34 42C42 30 60 30 66 42C60 54 42 54 34 42Z" fill="#f08a24"/><path d="M66 42L76 34V50Z" fill="#f08a24"/><circle cx="42" cy="40" r="2" fill="#1d2b33"/></g><path d="M38 62q12-8 24 0" stroke="#fff" stroke-width="2.4" fill="none"/>`,
/* Jaro */ ()=>`<rect width="100" height="100" fill="#e2f3d3"/><circle cx="76" cy="26" r="7" fill="#ffe28a"/>${TULIP(30,'#e63946')}${TULIP(50,'#f48fb1')}${TULIP(70,'#ffb703')}<rect y="84" width="100" height="16" fill="#7cb66b"/><path d="M60 30q4-4 8 0q-4 4-8 0M66 22q4-4 8 0q-4 4-8 0" fill="#fff" opacity=".9"/>`,
/* Léto */ ()=>`<rect width="100" height="100" fill="#ffe08a"/><circle cx="50" cy="44" r="15" fill="#f6a01a"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M${(50+20*Math.cos(a)).toFixed(1)} ${(44+20*Math.sin(a)).toFixed(1)}L${(50+27*Math.cos(a)).toFixed(1)} ${(44+27*Math.sin(a)).toFixed(1)}" stroke="#f6a01a" stroke-width="3.4" stroke-linecap="round"/>`}).join('')}<path d="M0 74q12-6 25 0t25 0t25 0t25 0V100H0Z" fill="#3a86c8"/><path d="M0 84q12-6 25 0t25 0t25 0t25 0V100H0Z" fill="#2a6aa6"/>`,
/* Podzim */ ()=>`<rect width="100" height="100" fill="#f6c58f"/>${LEAF(32,34,-30,'#d9480f')}${LEAF(62,28,40,'#e8a33d')}${LEAF(48,56,10,'#b5361c')}${LEAF(74,60,-50,'#d9480f')}${LEAF(26,68,60,'#8a5a2b')}<path d="M0 86Q50 76 100 86V100H0Z" fill="#a0522d"/>`,
/* Zima */ ()=>`<rect width="100" height="100" fill="#d4e8f6"/><path d="M0 80Q30 68 60 78T100 74V100H0Z" fill="#fff"/><g stroke="#4a8fc4" stroke-width="3.4" stroke-linecap="round">${[0,60,120].map(r=>`<g transform="rotate(${r} 50 44)"><path d="M50 22V66M50 30l-6-6M50 30l6-6M50 58l-6 6M50 58l6 6"/></g>`).join('')}</g><circle cx="20" cy="26" r="2" fill="#fff"/><circle cx="82" cy="32" r="2.4" fill="#fff"/><circle cx="74" cy="62" r="1.8" fill="#fff"/>`,
/* Questaři */ ()=>`<rect width="100" height="100" fill="#6c8f6a"/><path d="M22 26L44 32L60 24L80 30V76L60 70L44 78L22 72Z" fill="#f2e2b6"/><path d="M44 32V78M60 24V70" stroke="#d6c08a" stroke-width="1.6"/><path d="M28 64q10-12 22-6t20-18" stroke="#a8483b" stroke-width="2.4" stroke-dasharray="3 4" fill="none"/><path d="M66 34l8 8M74 34l-8 8" stroke="#c0392b" stroke-width="3.4" stroke-linecap="round"/><circle cx="28" cy="64" r="3" fill="#2e5c3f"/>`,
/* Legendy questů */ ()=>`<rect width="100" height="100" fill="#2e5c3f"/>${TWINK(8,17)}<path d="M34 28H66V44A16 16 0 0 1 34 44Z" fill="#f2c94c"/><path d="M34 32H24a10 10 0 0 0 12 16M66 32H76a10 10 0 0 1-12 16" stroke="#f2c94c" stroke-width="4" fill="none"/><rect x="46" y="58" width="8" height="10" fill="#d19a1d"/><rect x="36" y="68" width="28" height="9" rx="2" fill="#d19a1d"/>${STAR5(50,40,7,'#fff8dc')}`,
/* Fotografové */ ()=>`<rect width="100" height="100" fill="#a3c9de"/><path d="M50 14v8M28 20l5 6M72 20l-5 6" stroke="#ffd166" stroke-width="3.4" stroke-linecap="round"/><rect x="22" y="38" width="56" height="38" rx="7" fill="#2b3a44"/><rect x="38" y="31" width="20" height="9" rx="2" fill="#2b3a44"/><circle cx="50" cy="57" r="13" fill="#566b78"/><circle cx="50" cy="57" r="8" fill="#1a252c"/><circle cx="47" cy="54" r="2.6" fill="#cfe6f2"/><rect x="66" y="43" width="7" height="5" rx="1.5" fill="#ffd166"/>`,
/* Cestovatelé */ ()=>`<rect width="100" height="100" fill="#bfe1f0"/><path d="M0 52Q30 44 60 50T100 48V100H0Z" fill="#7fb36e"/><path d="M46 52H54L84 100H16Z" fill="#6c7378"/><path d="M50 56v6M50 68v8M50 84v12" stroke="#fff" stroke-width="2.6"/><g transform="translate(50 84)"><rect x="-14" y="-8" width="28" height="10" rx="3" fill="#d6455d"/><path d="M-9 -8l4-6h10l4 6Z" fill="#b8344c"/><circle cx="-8" cy="3" r="3" fill="#24333d"/><circle cx="8" cy="3" r="3" fill="#24333d"/></g><circle cx="76" cy="26" r="7" fill="#fff6cf"/>`,
/* Kouty jihu */ ()=>`<rect width="100" height="100" fill="#bcdcab"/><path d="M18 30q10-8 20 0t4 16q-14 6-24-4t0-12Z" fill="#6fb0d6"/><path d="M56 56q12-6 22 4t-4 18q-14 2-20-8t2-14Z" fill="#6fb0d6"/><path d="M24 78q8-4 14 2t-2 8q-10 0-12-10Z" fill="#6fb0d6"/><path d="M10 60q30-10 50-34" stroke="#e9d9a8" stroke-width="3" fill="none"/>${[[44,46],[70,36],[34,70]].map(([x,y])=>`<path d="M${x} ${y}c-7-8-8-12-8-15a8 8 0 0 1 16 0c0 3-1 7-8 15Z" fill="#d6455d"/><circle cx="${x}" cy="${y-15}" r="3" fill="#fff"/>`).join('')}`,
/* Série */ ()=>`<rect width="100" height="100" fill="#f7dcab"/><rect x="24" y="26" width="52" height="52" rx="6" fill="#fff"/><path d="M24 32a6 6 0 0 1 6-6h40a6 6 0 0 1 6 6v8H24Z" fill="#d6455d"/><path d="M36 22v8M64 22v8" stroke="#5a4636" stroke-width="3" stroke-linecap="round"/>${[[37,52],[56,52],[37,68],[56,68]].map(([x,y])=>`<path d="M${x-5} ${y}l4 4l8-9" stroke="#2e7d4f" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}`
];
/* rozpracovanost odznaku: [kolik máte, kolik je potřeba] */
const cnt=(e,f)=>e.filter(f).length,tagN=(e,t)=>cnt(e,x=>(x.idea.tags||[]).includes(t));
const BADGE_PROG=[e=>[e.length,1],e=>[e.length,5],e=>[e.length,10],e=>[e.length,25],e=>[e.length,50],e=>[e.length,100],
 e=>[Math.min(1,tagN(e,'vareni')),1],e=>[yums(e),10],e=>[Math.min(1,tagN(e,'degustace')),1],e=>[Math.min(1,tagN(e,'pivo')),1],e=>[tagN(e,'kava'),3],e=>[Math.min(1,tagN(e,'vino')),1],
 e=>[Math.min(1,cnt(e,x=>['castle','chateau'].includes(sc(x)))),1],e=>[cnt(e,x=>sc(x)==='lookout'),3],e=>[cnt(e,x=>x.idea.o),5],e=>[cnt(e,x=>!x.idea.o),5],e=>[Math.min(1,cnt(e,x=>['tent','night'].includes(sc(x)))),1],e=>[Math.min(1,tagN(e,'kultura')),1],
 e=>[Math.min(1,cnt(e,x=>sc(x)==='bike')),1],e=>[Math.min(1,tagN(e,'vylov')),1],e=>[inM(e,[3,4,5])?1:0,1],e=>[inM(e,[6,7,8])?1:0,1],e=>[inM(e,[9,10,11])?1:0,1],e=>[inM(e,[12,1,2])?1:0,1],
 e=>[cnt(e,x=>x.quest),5],e=>[cnt(e,x=>x.quest),25],e=>[e.reduce((s,x)=>s+x.photos.length,0),20],e=>[e.reduce((s,x)=>s+(x.idea.kmv||0),0),500],e=>[new Set(e.filter(x=>x.idea.lat).map(x=>x.idea.lat.toFixed(2))).size,10],()=>[streak(),4]];
let MEDAL_N=0;
const TIERC={'':['#f7dc8a','#d9a441','#a8741f'],b:['#f3c9a0','#c47a3f','#7e461d'],s:['#ffffff','#c6cfd6','#7d8992'],g:['#fff3b0','#f0b92a','#b57a12']};
function medal(i,on=true,cls=''){
 const k='m'+(++MEDAL_N),art=!on?`<rect width="100" height="100" class="mq0"/><circle cx="50" cy="50" r="24" class="mq1"/><text x="50" y="63" font-size="38" font-weight="900" text-anchor="middle" class="mq2" font-family="inherit">?</text>`:BADGE_ART[i]?BADGE_ART[i]().replace(/%/g,k):''; /* nezískaný odznak: místo obrázku otazník, podoba se ukáže až po odemčení */
 const dots=Array.from({length:16},(_,j)=>{const a=j*Math.PI/8;return `<circle cx="${(50+44.5*Math.cos(a)).toFixed(1)}" cy="${(50+44.5*Math.sin(a)).toFixed(1)}" r="1.25"/>`}).join('');
 return `<svg class="medal ${on?'':'lock'} ${cls}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="g${k}" x1="0" y1="0" x2="1" y2="1">${(TIERC[BADGE_TIER[i]]||TIERC[""]).map((c,j)=>`<stop offset="${[0,.5,1][j]}" stop-color="${c}"/>`).join("")}</linearGradient><clipPath id="c${k}"><circle cx="50" cy="50" r="37"/></clipPath></defs>
 <circle cx="50" cy="50" r="49" class="mr1" fill="url(#g${k})"/><circle cx="50" cy="50" r="41.5" class="mr2"/><g class="mdots">${dots}</g><g class="mart" clip-path="url(#c${k})">${art}</g><circle cx="50" cy="50" r="37" fill="none" class="mr3"/>${on?'<path class="mshine" d="M22 30A34 34 0 0 1 46 15" fill="none"/>':''}</svg>`}
const bIdx=n=>BADGES.findIndex(b=>b[1]===n);
/* kdy jste odznak získali: první zápis, po kterém podmínka platí (u série týdnů se zjistit nedá) */
function badgeWhen(i){const b=BADGES[i];if(/^(Série|Tvůrci|Kronikáři života|Milníky|Rodinná|S přáteli|Legrace|Doma je|Týden v deníku)/.test(b[1]))return null;const arr=[...E()].sort((p,q)=>p.date.localeCompare(q.date));const acc=[];for(const x of arr){acc.push(x);if(b[3](acc))return x}return null}
/* odznak nejblíž k zisku (pro hlavní stránku) */
function nextBadge(){const e=E();let best=null;BADGES.forEach((b,i)=>{if(!badgeShown(i)||b[3](e))return;const [c,t]=BADGE_PROG[i](e);if(t<2||c<=0)return;const r=c/t;if(!best||r>best.r||(r===best.r&&t-c<best.t-best.c))best={i,c,t,r}});return best}
function badgeSheet(i){
 const b=BADGES[i],e=E(),on=b[3](e),[c,t]=BADGE_PROG[i](e),w=on?badgeWhen(i):null;
 if(on&&markSeen(b[1]))render();
 layer(`<div class="small bsheet"><div class="bbig">${medal(i,on)}</div><h2>${esc(b[1])}</h2><p class="bgoal">${esc(b[2][0].toUpperCase()+b[2].slice(1))}</p>
 ${on?`<p class="bgot">${ic('check')}${w?`Získali jste ${fd(w.date)} za ${w.t==='z'?'zážitek':'rande'} ${esc(w.idea.n)}`:'Získali jste ho'}</p>`:t>1?`<div class="bprog"><span><i style="width:${Math.min(100,c/t*100)}%"></i></span><b>${Math.min(c,t)} z ${t}</b></div>`:'<p class="bgot off">Zatím nemáte</p>'}
 <div class="center" style="margin-top:16px">${on&&window.PROTO?`<button class="btn ghost" data-a="protoceleb" data-i="${i}">Ukázat gratulaci</button>`:''}<button class="btn g" data-a="close">Zavřít</button></div></div>`)}
/* gratulace: nový odznak velký uprostřed; víc odznaků se ukazuje postupně */
function celebrate(pts,badges,level){
 const leaves=Array.from({length:30},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i%9)*.16}s;animation-duration:${2.4+(i%5)*.35}s;background:${['#2e5c3f','#e0b056','#4a7a52','#d6455d','#f2c94c'][i%5]}"></i>`).join('');
 const q=badges.map(bIdx).filter(i=>i>=0);
 const show=k=>{const i=q[k],b=BADGES[i],last=k===q.length-1;
  layer(`<div class="party">${leaves}</div><div class="small celeb">${level&&k===0?`<div class="lvlup">Nová úroveň</div><h2 class="lvln">${esc(level)}</h2>`:''}
  ${b?`<div class="ckick">${q.length>1?`Nový odznak · ${k+1} z ${q.length}`:'Nový odznak!'}</div><div class="cmed"><span class="rays"></span>${medal(i,true,'pop')}</div><h2>${esc(b[1])}</h2><p class="bgoal">${esc(b[2][0].toUpperCase()+b[2].slice(1))}</p>`:''}
  ${k===0?`<p class="muted" style="text-align:center">+${pts} ${plural(pts,'bod','body','bodů')} za zápis. Jen tak dál!</p>`:''}
  <div class="center" style="margin-top:14px">${b&&!last?`<button class="btn g" id="cnext">Další odznak ›</button>`:`<button class="btn g" data-a="close">Paráda</button><button class="btn ghost" data-a="showach">Úspěchy</button>`}</div></div>`);
  const n=document.getElementById('cnext');if(n)n.onclick=()=>show(k+1)};
 show(0)}
/* nově získané odznaky: štítek „Nový“, dokud ho na tomhle telefonu neotevřete (každý telefon zvlášť, nesrovnává se) */
let SEEN=null;
const earnedNames=()=>BADGES.filter((b,i)=>badgeShown(i)&&b[3](E())).map(b=>b[1]);
/* přejmenované odznaky (verze 3): stará jména v uložených seznamech převést */
const BREN={'První výprava':'První rande','Pět hvězd':'Tři hvězdy'};const bRen=a=>Array.isArray(a)?a.map(n=>BREN[n]||n):a;
async function seenLoad(){let v=bRen(await DB.get('kv','seenB').catch(()=>null));
 if(!Array.isArray(v)){v=earnedNames();if(window.PROTO)v=v.filter(n=>!['Kulturní duo','Podzim'].includes(n));DB.put('kv','seenB',v).catch(()=>{})}
 SEEN=new Set(v)}
const isNewB=n=>!!SEEN&&!SEEN.has(n);
const anyNewB=()=>!!SEEN&&earnedNames().some(n=>!SEEN.has(n));
function markSeen(n){if(!SEEN||SEEN.has(n))return false;SEEN.add(n);DB.put('kv','seenB',[...SEEN]).catch(()=>{});return true}
/* mřížka odznaků v Úspěších: nejdřív získané (nové úplně první), pod nimi ty, které vás čekají */
function badgeGrid(){const e=E(),cell=(b,i,on)=>`<button class="badge ${on?'':'off'}" data-badge="${i}">${on&&isNewB(b[1])?'<em class="bnew">Nový</em>':''}${medal(i,on)}<span class="bn">${b[1]}</span><small>${b[2]}</small></button>`;
 const all=BADGES.map((b,i)=>({b,i,on:b[3](e)})).filter(o=>badgeShown(o.i)&&(!S.bgrp||S.bgrp==='all'||bGroup(o.b[1])===S.bgrp)),got=all.filter(o=>o.on).sort((p,q)=>isNewB(q.b[1])-isNewB(p.b[1])),rest=all.filter(o=>!o.on);
 return `<div class="bchips">${[['all','Vše'],['r','Rande'],['z','Zážitky'],['s','Spolu'],['t','Sezóny']].map(([k,l])=>`<button class="chip${(S.bgrp||'all')===k?' on':''}" data-bgrp="${k}">${l}</button>`).join('')}</div>${got.length?`<h4 class="bsub">Získané</h4><div class="badges">${got.map(o=>cell(o.b,o.i,true)).join('')}</div>`:''}${rest.length?`<h4 class="bsub">Ještě vás čeká</h4><div class="badges">${rest.map(o=>cell(o.b,o.i,false)).join('')}</div>`:''}`}
/* ---------- další odznaky (2.8): stupně bronz / stříbro / zlato a nové odznaky ---------- */
/* stupeň odznaku: '' = původní zlatý rámeček, b = bronz, s = stříbro, g = zlato */
const BADGE_TIER=[];
const mo=x=>{try{return motifOf(x.idea)}catch(_){return sc(x)}};
const isM=(x,a)=>a.includes(sc(x))||a.includes(mo(x));
const catN=(e,c)=>cnt(e,x=>x.idea.c===c);
const photoN=e=>e.reduce((s,x)=>s+(x.photos||[]).length,0),kmN=e=>e.reduce((s,x)=>s+(x.idea.kmv||0),0);
const WATER=['river','boat','fish','swim','pond','kayak','waterfall'];
const byDate=e=>[...e].sort((p,q)=>p.date.localeCompare(q.date));
const qRun=e=>{let b=0,r=0;for(const x of byDate(e)){if(!x.idea.q)continue;r=x.quest?r+1:0;b=Math.max(b,r)}return b};
const monthsN=e=>new Set(e.map(x=>+x.date.slice(5,7))).size;
const seasYear=e=>{const by={};e.forEach(x=>{const m=+x.date.slice(5,7),y=+x.date.slice(0,4);const s=[12,1,2].includes(m)?'z':m<6?'j':m<9?'l':'p';(by[y]=by[y]||new Set()).add(s)});return Math.max(0,...Object.values(by).map(s=>s.size))};
const onDay=(e,f)=>e.some(x=>f(+x.date.slice(5,7),+x.date.slice(8,10)));
const PLACE={pisek:[49.309,14.147],budky:[48.975,14.474]};
const zoneOf=x=>{const la=x.loc&&x.loc.lat?x.loc:x.idea.lat?{lat:x.idea.lat,lon:x.idea.lon}:null;if(!la)return null;const p=[+la.lat,+la.lon];if(air(p,PLACE.pisek)<=20)return 'p';if(air(p,PLACE.budky)<=20)return 'b';return air(p,PLACE.pisek)>40&&air(p,PLACE.budky)>40?'x':null};
const areasN=e=>new Set(e.map(zoneOf).filter(Boolean)).size;
const ownN=e=>cnt(e,x=>D.custom.some(c=>String(c.id)===String(x.id)));
const sameDay=e=>cnt(e,x=>x.st&&x.st===x.date);
const fiveN=e=>cnt(e,x=>(x.stars||0)>=5);
const noteN=e=>cnt(e,x=>(x.note||'').trim().length>=20);
const outCook=e=>cnt(e,x=>(x.idea.tags||[]).includes('vareni')&&x.idea.o);

/* obrázky nových odznaků (stejný styl jako původní) */
const HOURG=()=>`<rect width="100" height="100" fill="#cfe6ee"/><path d="M34 22H66M34 78H66" stroke="#6b4a2b" stroke-width="5" stroke-linecap="round"/><path d="M37 25Q37 44 50 50Q37 56 37 75H63Q63 56 50 50Q63 44 63 25Z" fill="#fff" stroke="#6b4a2b" stroke-width="3"/><path d="M42 36H58Q55 45 50 48Q45 45 42 36Z" fill="#e0b056"/><path d="M41 74Q43 62 50 58Q57 62 59 74Z" fill="#e0b056"/><path d="M50 50V58" stroke="#e0b056" stroke-width="2"/>`;
const LAMP=()=>`<rect width="100" height="100" fill="#f3d9a6"/><rect x="18" y="18" width="34" height="40" rx="3" fill="#2c3e66"/><path d="M35 18V58M18 38H52" stroke="#f3d9a6" stroke-width="3"/><path d="M44 28a6 6 0 1 0 4 10a5 5 0 1 1-4-10Z" fill="#ffe8a3"/><rect x="14" y="70" width="72" height="6" rx="2" fill="#8a5a34"/><rect x="62" y="52" width="9" height="18" rx="2" fill="#fff4e0"/><path d="M66.5 52q-5-7 0-13q5 6 0 13Z" fill="#f2a33a"/><circle cx="66.5" cy="46" r="10" fill="#ffd166" opacity=".3"/>`;
const HALFDAY=()=>`<rect width="100" height="100" fill="#d9eed0"/><circle cx="72" cy="30" r="12" fill="#ffd166"/><path d="M0 70Q40 58 100 68V100H0Z" fill="#7cb66b"/><path d="M18 84L48 64L84 76L56 98Z" fill="#d6455d"/><path d="M33 74L63 86M48 64L56 98" stroke="#fff" stroke-width="3"/><rect x="44" y="58" width="16" height="11" rx="3" fill="#b98352"/><path d="M47 58q5-7 10 0" stroke="#8a5a34" stroke-width="2.4" fill="none"/>`;
const FULLDAY=()=>`<rect width="100" height="100" fill="#f6d6c3"/><path d="M14 74Q50 6 86 74" stroke="#e8a33d" stroke-width="3" stroke-dasharray="4 5" fill="none"/><circle cx="20" cy="66" r="7" fill="#f6a01a"/><circle cx="50" cy="32" r="10" fill="#ffd166"/><circle cx="80" cy="66" r="7" fill="#d9480f"/><path d="M0 74H100V100H0Z" fill="#6f9a5f"/>${PINE(30,92,22,'#2e5c3f')}${PINE(70,94,26,'#3c7a4a')}`;
const WEEKEND=()=>`<rect width="100" height="100" fill="#dcd6ee"/>${TWINK(6,19)}<path d="M0 80Q50 70 100 80V100H0Z" fill="#5f8a62"/><path d="M20 80L44 40L68 80Z" fill="#e9b949"/><path d="M44 40L52 80H36Z" fill="#a8741f"/><rect x="70" y="56" width="16" height="22" rx="5" fill="#d6455d"/><rect x="73" y="50" width="10" height="8" rx="3" fill="none" stroke="#a8344c" stroke-width="2.4"/><path d="M70 66H86" stroke="#a8344c" stroke-width="2"/>`;
const OWL=()=>`<rect width="100" height="100" fill="#5a2335"/>${TWINK(9,23)}<path d="M74 20a9 9 0 1 0 5 16a7 7 0 1 1-5-16Z" fill="#ffe8a3"/><path d="M18 80H82" stroke="#6b4a2b" stroke-width="5" stroke-linecap="round"/><path d="M32 78Q30 46 50 44Q70 46 68 78Z" fill="#b5835a"/><path d="M34 46L38 36L44 45M66 46L62 36L56 45" fill="#b5835a"/><circle cx="42" cy="56" r="8" fill="#fff4e0"/><circle cx="58" cy="56" r="8" fill="#fff4e0"/><circle cx="42" cy="56" r="3.6" fill="#2b2238"/><circle cx="58" cy="56" r="3.6" fill="#2b2238"/><path d="M47 63L50 68L53 63Z" fill="#e0b056"/>${HEART(50,74,3,'#f3b6c4')}`;
const FIVESTAR=()=>`<rect width="100" height="100" fill="#2e5c3f"/>${TWINK(6,29)}${[18,34,50,66,82].map((x,i)=>STAR5(x,i%2?44:54,i===2?13:9,'#f2c94c')).join('')}<path d="M24 76H76" stroke="#f5d98a" stroke-width="3" stroke-linecap="round"/>`;
const BOOK=()=>`<rect width="100" height="100" fill="#e6d3b3"/><path d="M50 30Q36 22 20 26V76Q36 72 50 80Q64 72 80 76V26Q64 22 50 30Z" fill="#fff"/><path d="M50 30V80" stroke="#c9b28a" stroke-width="2"/><path d="M27 38H44M27 46H44M27 54H40M56 38H73M56 46H73M56 54H69" stroke="#a8a08f" stroke-width="2.4" stroke-linecap="round"/><path d="M66 14L80 60L74 62L60 16Z" fill="#d6455d"/><path d="M74 62L78 70L80 60Z" fill="#2b2238"/>`;
const WAVE=()=>`<rect width="100" height="100" fill="#bfe3f2"/><circle cx="74" cy="26" r="8" fill="#fff6cf"/><path d="M0 54q12-8 25 0t25 0t25 0t25 0V100H0Z" fill="#4a9cd0"/><path d="M0 70q12-8 25 0t25 0t25 0t25 0V100H0Z" fill="#2a6aa6"/><path d="M30 48L44 48L50 40L56 48H70L64 56H36Z" fill="#c0563f"/><path d="M50 40V24L62 34Z" fill="#fff"/><path d="M50 24V48" stroke="#6b4a2b" stroke-width="2"/>`;
const CAVE=()=>`<rect width="100" height="100" fill="#6c7378"/><path d="M0 100V40Q20 14 50 18Q80 14 100 40V100Z" fill="#8f979c"/><path d="M22 100Q22 50 50 46Q78 50 78 100Z" fill="#2b2f33"/><path d="M36 46L40 58L44 46M56 46L60 62L64 46" fill="#8f979c"/><circle cx="50" cy="80" r="6" fill="#ffd166"/><path d="M50 74q-3-6 0-10q3 4 0 10Z" fill="#f2a33a"/><circle cx="50" cy="78" r="16" fill="#ffd166" opacity=".18"/>`;
const MAP3=()=>`<rect width="100" height="100" fill="#d7ebc4"/><path d="M14 30Q40 20 56 36T88 34" stroke="#e9d9a8" stroke-width="4" fill="none"/><path d="M14 30Q30 60 50 66T86 74" stroke="#e9d9a8" stroke-width="4" fill="none"/>${[[22,40,'#d6455d'],[56,46,'#2e5c3f'],[82,84,'#e0a43a']].map(([x,y,c])=>`<path d="M${x} ${y}c-7-8-8-12-8-15a8 8 0 0 1 16 0c0 3-1 7-8 15Z" fill="${c}"/><circle cx="${x}" cy="${y-15}" r="3" fill="#fff"/>`).join('')}`;
const CAL12=()=>`<rect width="100" height="100" fill="#f3e3c3"/><rect x="18" y="20" width="64" height="62" rx="7" fill="#fff"/><path d="M18 27a7 7 0 0 1 7-7h50a7 7 0 0 1 7 7v7H18Z" fill="#2e6b45"/>${Array.from({length:12},(_,i)=>`<circle cx="${30+(i%4)*13.3}" cy="${46+Math.floor(i/4)*12}" r="4.2" fill="${['#e2f3d3','#ffe08a','#f6c58f','#d4e8f6'][Math.floor(((i+1)%12)/3)]}" stroke="#2e6b45" stroke-width="1.6"/>`).join('')}`;
const SEAS4=()=>`<rect width="100" height="100" fill="#fff"/><path d="M50 50L50 0A50 50 0 0 1 100 50Z" fill="#e2f3d3"/><path d="M50 50L100 50A50 50 0 0 1 50 100Z" fill="#ffe08a"/><path d="M50 50L50 100A50 50 0 0 1 0 50Z" fill="#f6c58f"/><path d="M50 50L0 50A50 50 0 0 1 50 0Z" fill="#d4e8f6"/>${[0,72,144,216,288].map(a=>`<circle cx="${(70+6*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(30+6*Math.sin(a*Math.PI/180)).toFixed(1)}" r="4.2" fill="#f48fb1"/>`).join('')}<circle cx="70" cy="30" r="3" fill="#ffd166"/><circle cx="70" cy="70" r="9" fill="#f6a01a"/>${LEAF(30,70,30,'#d9480f')}<g stroke="#4a8fc4" stroke-width="2.6" stroke-linecap="round"><path d="M30 18V42M18 30H42M22 22L38 38M38 22L22 38"/></g>`;
const VALENT=()=>`<rect width="100" height="100" fill="#f6c2ca"/>${HEART(36,46,14,'#d6455d')}${HEART(62,56,16,'#f2546f')}<path d="M16 74L84 34" stroke="#8a5a34" stroke-width="3"/><path d="M84 34L76 32L80 40Z" fill="#8a5a34"/><path d="M16 74L14 66M16 74L22 76" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
const XMAS=()=>`<rect width="100" height="100" fill="#1f3b5c"/>${TWINK(10,31)}${PINE(50,84,62,'#2e7d4f')}${STAR5(50,22,6,'#ffd166')}${[[42,52,'#d6455d'],[58,60,'#ffd166'],[46,70,'#7fd1b9'],[60,76,'#d6455d']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`).join('')}<rect x="46" y="84" width="8" height="8" fill="#6b4a2b"/><rect x="18" y="80" width="16" height="12" rx="2" fill="#d6455d"/><path d="M26 80V92M18 86H34" stroke="#ffd166" stroke-width="2"/>`;
const NYE=()=>`<rect width="100" height="100" fill="#13213d"/>${[[30,32,'#f2c94c'],[70,28,'#d6455d'],[52,50,'#7fd1b9']].map(([x,y,c])=>Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return `<path d="M${x+Math.cos(a)*4} ${y+Math.sin(a)*4}L${(x+Math.cos(a)*13).toFixed(1)} ${(y+Math.sin(a)*13).toFixed(1)}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`}).join('')).join('')}<path d="M34 70H48L45 84H37Z" fill="rgba(255,255,255,.25)" stroke="#fff" stroke-width="2"/><path d="M52 70H66L63 84H55Z" fill="rgba(255,255,255,.25)" stroke="#fff" stroke-width="2"/><path d="M41 84V92M59 84V92" stroke="#fff" stroke-width="2.4"/>`;
const CHAIN=()=>`<rect width="100" height="100" fill="#6c8f6a"/>${[0,1,2,3,4].map(i=>`<circle cx="${18+i*16}" cy="50" r="9" fill="#f2c94c" stroke="#a8741f" stroke-width="2"/><path d="M${14+i*16} 50l3 3l6-7" stroke="#2e5c3f" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}<path d="M18 68H82" stroke="#f5d98a" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 6"/>`;
const PENCIL=()=>`<rect width="100" height="100" fill="#d7ebc4"/><rect x="22" y="22" width="44" height="56" rx="5" fill="#fff"/><path d="M30 36H58M30 46H58M30 56H48" stroke="#a8a08f" stroke-width="2.4" stroke-linecap="round"/><g transform="rotate(40 66 56)"><rect x="60" y="24" width="12" height="44" fill="#ffd166"/><path d="M60 68L66 80L72 68Z" fill="#f3e3c3"/><path d="M64 76L66 80L68 76Z" fill="#2b2238"/><rect x="60" y="20" width="12" height="6" fill="#d6455d"/></g>`;
const IDEAS=()=>`<rect width="100" height="100" fill="#ffe8a3"/><circle cx="50" cy="42" r="18" fill="#fff6cf" stroke="#e0a43a" stroke-width="3"/><rect x="42" y="60" width="16" height="12" rx="3" fill="#8f979c"/><path d="M44 64H56M44 68H56" stroke="#6c7378" stroke-width="1.6"/><path d="M50 14V8M26 24l-4-4M74 24l4-4M20 44h-6M80 44h6" stroke="#e0a43a" stroke-width="3" stroke-linecap="round"/>${NUM(5,50,50,18,'#e0a43a')}`;
const WHEEL=()=>`<rect width="100" height="100" fill="#cfe6ee"/><circle cx="50" cy="52" r="32" fill="#fff"/>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,b=a+Math.PI/4;return `<path d="M50 52L${(50+32*Math.cos(a)).toFixed(1)} ${(52+32*Math.sin(a)).toFixed(1)}A32 32 0 0 1 ${(50+32*Math.cos(b)).toFixed(1)} ${(52+32*Math.sin(b)).toFixed(1)}Z" fill="${['#e2f3d3','#f3e4dc','#e3eef0','#f4ead6'][i%4]}"/>`}).join('')}<circle cx="50" cy="52" r="32" fill="none" stroke="#2e6b45" stroke-width="3"/><circle cx="50" cy="52" r="5" fill="#2e6b45"/><path d="M50 12L44 24H56Z" fill="#d6455d"/>`;
const BOLT=()=>`<rect width="100" height="100" fill="#2c3e66"/>${TWINK(5,37)}<path d="M56 12L28 56H48L40 90L74 42H54Z" fill="#ffd166"/><path d="M56 12L28 56H48" fill="none" stroke="#fff4c4" stroke-width="2" stroke-linejoin="round"/>`;
const FIREPOT=()=>`<rect width="100" height="100" fill="#cfe3c4"/><circle cx="76" cy="22" r="7" fill="#fff6cf"/>${PINE(16,70,30,'#3c7a4a')}${PINE(86,72,26,'#2e5c3f')}<path d="M0 78Q50 70 100 78V100H0Z" fill="#7cb66b"/><path d="M34 56H66L62 74H38Z" fill="#2f4858"/><path d="M30 56H70" stroke="#3f5f73" stroke-width="4" stroke-linecap="round"/><path d="M42 50q-3-6 0-12M52 50q-3-6 0-12" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M40 84q4-9 8-2q2-8 5-2q3-7 7 4Z" fill="#f08a24"/><path d="M36 88L64 80M36 80L64 88" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/>`;

/* nové odznaky: [název, cíl, test, postup, obrázek (funkce nebo název původního odznaku), stupeň, jen s Na noc] */
const NEWB=[
 ['Hodinkáři','3 hodinky',e=>catN(e,'h')>=3,e=>[catN(e,'h'),3],HOURG,'b'],['Hodinkáři · stříbro','10 hodinek',e=>catN(e,'h')>=10,e=>[catN(e,'h'),10],HOURG,'s'],['Hodinkáři · zlato','25 hodinek',e=>catN(e,'h')>=25,e=>[catN(e,'h'),25],HOURG,'g'],
 ['Večerníčci','3 večery doma',e=>catN(e,'v')>=3,e=>[catN(e,'v'),3],LAMP,'b'],['Večerníčci · stříbro','10 večerů doma',e=>catN(e,'v')>=10,e=>[catN(e,'v'),10],LAMP,'s'],['Večerníčci · zlato','25 večerů doma',e=>catN(e,'v')>=25,e=>[catN(e,'v'),25],LAMP,'g'],
 ['Půldenní','3× půl dne',e=>catN(e,'p')>=3,e=>[catN(e,'p'),3],HALFDAY,'b'],['Půldenní · stříbro','10× půl dne',e=>catN(e,'p')>=10,e=>[catN(e,'p'),10],HALFDAY,'s'],['Půldenní · zlato','25× půl dne',e=>catN(e,'p')>=25,e=>[catN(e,'p'),25],HALFDAY,'g'],
 ['Celodenní','3 celé dny',e=>catN(e,'d')>=3,e=>[catN(e,'d'),3],FULLDAY,'b'],['Celodenní · stříbro','10 celých dnů',e=>catN(e,'d')>=10,e=>[catN(e,'d'),10],FULLDAY,'s'],['Celodenní · zlato','20 celých dnů',e=>catN(e,'d')>=20,e=>[catN(e,'d'),20],FULLDAY,'g'],
 ['Víkendáři','2 víkendy',e=>catN(e,'w')>=2,e=>[catN(e,'w'),2],WEEKEND,'b'],['Víkendáři · stříbro','5 víkendů',e=>catN(e,'w')>=5,e=>[catN(e,'w'),5],WEEKEND,'s'],['Víkendáři · zlato','10 víkendů',e=>catN(e,'w')>=10,e=>[catN(e,'w'),10],WEEKEND,'g'],
 ['Noční ptáci','3 noci',e=>catN(e,'n')>=3,e=>[catN(e,'n'),3],OWL,'b',1],['Noční ptáci · stříbro','10 nocí',e=>catN(e,'n')>=10,e=>[catN(e,'n'),10],OWL,'s',1],['Noční ptáci · zlato','25 nocí',e=>catN(e,'n')>=25,e=>[catN(e,'n'),25],OWL,'g',1],
 ['Mistři questů','50 side questů',e=>cnt(e,x=>x.quest)>=50,e=>[cnt(e,x=>x.quest),50],'Legendy questů','g'],
 ['Bez zaváhání','5 questů v řadě',e=>qRun(e)>=5,e=>[qRun(e),5],CHAIN,''],
 ['Fotografové · stříbro','100 fotek',e=>photoN(e)>=100,e=>[photoN(e),100],'Fotografové','s'],['Fotografové · zlato','300 fotek',e=>photoN(e)>=300,e=>[photoN(e),300],'Fotografové','g'],
 ['Ňaminkáři · stříbro','25 ňaminek',e=>yums(e)>=25,e=>[yums(e),25],'Ňaminkáři','s'],['Ňaminkáři · zlato','50 ňaminek',e=>yums(e)>=50,e=>[yums(e),50],'Ňaminkáři','g'],
 ['Cestovatelé · stříbro','2 000 km',e=>kmN(e)>=2000,e=>[kmN(e),2000],'Cestovatelé','s'],['Cestovatelé · zlato','5 000 km',e=>kmN(e)>=5000,e=>[kmN(e),5000],'Cestovatelé','g'],
 ['Vrcholoví','10 rozhleden a vyhlídek',e=>cnt(e,x=>isM(x,['lookout']))>=10,e=>[cnt(e,x=>isM(x,['lookout'])),10],'Výhledáři','s'],
 ['Kavárenští štamgasti','10 kaváren',e=>tagN(e,'kava')>=10,e=>[tagN(e,'kava'),10],'Kavárníci','s'],
 ['Hradní páni','5 hradů a zámků',e=>cnt(e,x=>isM(x,['castle','chateau']))>=5,e=>[cnt(e,x=>isM(x,['castle','chateau'])),5],'Rytíři','s'],
 ['Pivovarníci','5 pivních rande',e=>tagN(e,'pivo')>=5,e=>[tagN(e,'pivo'),5],'Na zdraví','s'],
 ['Série · stříbro','8 týdnů v řadě',()=>streak()>=8,()=>[streak(),8],'Série','s'],['Série · zlato','12 týdnů v řadě',()=>streak()>=12,()=>[streak(),12],'Série','g'],
 ['Tři hvězdy','první rande za 3 hvězdičky',e=>fiveN(e)>=1,e=>[Math.min(1,fiveN(e)),1],FIVESTAR,''],['Zlatý fond','10 rande za 3 hvězdičky',e=>fiveN(e)>=10,e=>[fiveN(e),10],FIVESTAR,'g'],
 ['Kronikáři','10 zápisů s poznámkou',e=>noteN(e)>=10,e=>[noteN(e),10],BOOK,''],
 ['Vodníci','5 rande u vody',e=>cnt(e,x=>isM(x,WATER))>=5,e=>[cnt(e,x=>isM(x,WATER)),5],WAVE,''],
 ['Jeskyňáři','jeskyně nebo podzemí',e=>cnt(e,x=>isM(x,['cave']))>=1,e=>[Math.min(1,cnt(e,x=>isM(x,['cave']))),1],CAVE,''],
 ['Všude dobře','kolem Písku, Buděk i dál',e=>areasN(e)>=3,e=>[areasN(e),3],MAP3,''],
 ['Celý rok','rande v každém měsíci',e=>monthsN(e)>=12,e=>[monthsN(e),12],CAL12,''],
 ['Čtyři roční období','jaro, léto, podzim i zima v jednom roce',e=>seasYear(e)>=4,e=>[seasYear(e),4],SEAS4,''],
 ['Valentýn','rande na Valentýna',e=>onDay(e,(m,d)=>m===2&&d===14),e=>[onDay(e,(m,d)=>m===2&&d===14)?1:0,1],VALENT,''],
 ['Vánoční rande','rande o Vánocích',e=>onDay(e,(m,d)=>m===12&&d>=24&&d<=26),e=>[onDay(e,(m,d)=>m===12&&d>=24&&d<=26)?1:0,1],XMAS,''],
 ['Silvestr','rande na Silvestra',e=>onDay(e,(m,d)=>m===12&&d===31),e=>[onDay(e,(m,d)=>m===12&&d===31)?1:0,1],NYE,''],
 ['Vlastní cesta','splnit vlastní nápad',e=>ownN(e)>=1,e=>[Math.min(1,ownN(e)),1],PENCIL,''],
 ['Tvůrci','5 vlastních nápadů',()=>D.custom.length>=5,()=>[D.custom.length,5],IDEAS,''],
 ['Kolo rozhodlo','3 rande z kola štěstí',e=>cnt(e,x=>x.wh)>=3,e=>[cnt(e,x=>x.wh),3],WHEEL,''],
 ['Spontánní','začít a splnit v jeden den',e=>sameDay(e)>=1,e=>[Math.min(1,sameDay(e)),1],BOLT,''],
 ['Kuchaři pod širákem','5× vaření venku',e=>outCook(e)>=5,e=>[outCook(e),5],FIREPOT,'']];
const NOCB=new Set();
NEWB.forEach(([n,g,t,p,art,tier,noc])=>{const i=BADGES.length;BADGES.push(['medal',n,g,t]);BADGE_PROG.push(p);BADGE_ART.push(typeof art==='function'?art:BADGE_ART[bIdx(art)]);BADGE_TIER[i]=tier||'';if(noc)NOCB.add(n)});
/* Na noc odznaky jen tehdy, když je kategorie v aplikaci zapnutá */
const badgeShown=i=>!NOCB.has(BADGES[i][1])||(D.shownoc!==false&&allIdeas().some(x=>x.c==='n'));
/* ---------- návrh: modernější hlavní stránka (zapne se jen ve variantě prototypu window.MODERN) ---------- */
function vHomeM(){
 const act=D.active.map(a=>({a,x:byId(a.id)||a.idea})).filter(o=>o.x).sort((p,q)=>(p.a.plan||'9999').localeCompare(q.a.plan||'9999'));
 const card=({a,x},ix)=>{const days=Math.max(0,Math.round((pd(today())-pd(a.start))/864e5));
  const when=a.plan?`${relDay(a.plan)}${a.time?' v '+a.time:''}`:`Probíhá ${days===0?'od dneška':days===1?'od včera':days+' '+plural(days,'den','dny','dní')}`;
  return `<button class="mcard" data-act="${esc(a.id)}"><div class="mimg c-${x.c}">${sceneCard(x)}</div>
  <div class="mtxt"><small class="mcat">${CATS[x.c][0]}${act.length>1?` · ${ix+1} z ${act.length}`:''}</small><b>${esc(x.n)}</b><div class="mmeta"><span>${ic(a.plan?'calendar':'clock')}${when}</span>${x.q?`<span class="mq">${ic('star')}Side quest</span>`:''}</div></div><span class="mgo">›</span></button>`};
 return `${act.length&&!window.V3?`<div class="mlab">Právě plníte</div><div class="mstack">${act.map(card).join('')}</div>`:''}
 <section class="mnew">${window.V3?'':'<h2>Nové rande</h2>'}
 <div class="mlab2">Odkud vyrážíte</div>
 <div class="locsw mloc" role="radiogroup" aria-label="Odkud vyrážíte">${Object.entries(BASES).map(([k,b])=>`<button role="radio" aria-checked="${loc()===k}" class="${loc()===k?'on':''}" data-loc="${k}">${ic(k==='cz'?'map':'pin')}<span>${b.n}</span></button>`).join('')}</div>
 ${loc()==='cz'?'<p class="locnote">Po celém Česku nabízíme jen celodenní a víkendová rande. Na hodinku se přes republiku nejezdí.</p>':''}
 <div class="mlab2">Na jak dlouho</div>
 <div class="tiles mtiles">${Object.entries(CATS).filter(([k])=>k!=='z').map(([k,c])=>{const n=countCat(k);const off=k==='n'?!showNoc():loc()==='cz'&&!['d','w'].includes(k);if(off)return '';return `<button class="tile t-${k}" data-cat="${k}"><div class="th">${scene(c[2],k)}</div><div><b>${c[0]}</b><span>${c[1]} · ${n}</span></div></button>`}).join('')}</div></section>
 <div class="mmore"><button data-a="wheelhome">${ic('refresh')}<span>Kolo štěstí</span></button><button data-a="lib">${ic('search')}<span>Všechny nápady</span></button></div>${window.PROTO?`<div class="protoseason"><span>Jen v prototypu – roční období v hlavičce:</span>${[['j','Jaro'],['l','Léto'],['p','Podzim'],['z','Zima']].map(([k,l])=>`<button data-a="season" data-s="${k}" class="${heroSeason()===k?'on':''}">${l}</button>`).join('')}</div>`:''}`}
function heroM(n){
 return `<div class="hin"><div class="hbar">${HLOGO}<div><h1>Výpravy SKR<span class="amp">&amp;</span>FKR</h1><small>${n?`${n} ${plural(n,'společné rande','společná rande','společných rande')}`:(D.active.length?'První rande právě běží':'První rande teprve čeká')}</small></div></div>
 <p class="mhi">${greet()}, kam vyrazíme?</p><div id="tipc" class="tipc"></div></div>${FOREST}${heroDeco()}`}
/* ---------- body, úrovně, truhla s odměnou a oslavy na obou telefonech (2.8) ---------- */
const QPTS=10; /* side quest */
const entryPts=e=>(PTS[e.idea.c]||0)+(e.quest?QPTS:0);
const ideaPts=x=>PTS[x.c]||0;
const lvIdx=p=>{let li=0;LVL.forEach((l,i)=>{if(p>=l[0])li=i});return li};
const isBig=li=>(li+1)%5===0; /* úroveň 5, 10 a 15: velká odměna */
const rwLimit=li=>isBig(li)?'do 500 Kč':'do 100 Kč';
/* výprava, se kterou jste úroveň přeskočili */
function crossEntry(li){const arr=[...E()].sort((p,q)=>p.date.localeCompare(q.date)||(p.mt||0)-(q.mt||0));let s=0;for(const x of arr){s+=entryPts(x);if(s>=LVL[li][0])return x}return null}

/* zásobník odměn: m = měsíce, kdy dává smysl */
const REW=[
 ['zmrzlina','Zmrzlinový pohár pro oba','Cestou z příštího rande se zastavíte na zmrzlinu.','icecream','do 100 Kč',0,[4,5,6,7,8,9,10]],
 ['film','Filmový večer s dobrotami','Popcorn, nachos a oblíbené pití na večer doma.','movie','do 100 Kč',0],
 ['svarak','Svařák a trdelník na trzích','Na adventních trzích si dáte svařák a něco sladkého.','punch','do 100 Kč',0,[11,12]],
 ['masaz','Kupon: masáž od toho druhého','20 minut masáže zad, uplatníte kdykoli.','massage','zdarma',0],
 ['snidane','Kupon: snídaně do postele','Jeden z vás připraví snídani a donese ji až do postele.','pancake','zdarma',0],
 ['kytka','Nová rostlinka do bytu','Vyberete spolu kytku a dáte jí jméno.','flowers','do 100 Kč',0],
 ['sladkosti','Sladkosti na další rande','Pytlík oblíbených dobrot, otevřít až na cestě.','picnic','do 100 Kč',0],
 ['vyber','Kupon: příští rande vybírám já','Kdo kupon uplatní, vybere příští rande bez debaty.','letter','zdarma',0],
 ['piva','Dvě nová piva na večer','Vyberete dvě piva, která jste ještě nepili, a ochutnáte je doma.','beer','do 100 Kč',0],
 ['peceni','Suroviny na sladké pečení','Koupíte, co je potřeba, a upečete spolu něco dobrého.','cake','do 100 Kč',0],
 ['kafe','Kafe s sebou na vyhlídku','Dvě kafe s sebou a lavička s výhledem.','lookout','do 100 Kč',0],
 ['cokolada','Horká čokoláda pod dekou','Poctivá čokoláda na vaření a večer pod dekou.','chocolate','do 100 Kč',0,[10,11,12,1,2,3]],
 ['kino','Kino pro dva s popcornem','Film podle vás a velký popcorn napůl.','movie','do 500 Kč',1],
 ['sauna','Sauna nebo bazén pro dva','Odpoledne v teple, kdy nikam nespěcháte.','sauna','do 500 Kč',1],
 ['bistro','Večeře v novém bistru','Podnik, kde jste ještě nebyli, a útrata do 500 Kč za oba.','pizza','do 500 Kč',1],
 ['degustace','Ochutnávka vín nebo piv domů','Degustační sada a večer s hodnocením naslepo.','wine','do 500 Kč',1],
 ['lodicka','Lodička nebo paddleboard na pár hodin','Půjčíte si něco na vodu a vyrazíte.','kayak','do 500 Kč',1,[5,6,7,8,9]],
 ['deskovka','Nová deskovka','Hra do 500 Kč, kterou rozehrajete ještě ten večer.','games','do 500 Kč',1],
 ['koncert','Koncert nebo divadlo v malém klubu','Lístky pro dva na něco, kam byste jinak nešli.','music','do 500 Kč',1],
 ['fotky','Fotky z deníku na papíře','Necháte vytisknout nejhezčí fotky z deníku.','photo','do 500 Kč',1]];
const rwById=id=>REW.find(r=>r[0]===id);
const rwImg=r=>sceneSq({own:1,sc:r[3],c:'h',n:r[0],id:'rw'+r[0]});
const rwOf=li=>(D.rewards||[]).find(r=>r.lv===li+1&&!(D.gone||{})['r:'+r.lv]);
/* tři odměny pro úroveň: stejné na obou telefonech (podle čísla úrovně), bez těch, které už máte */
function rwOpts(li){const big=isBig(li)?1:0,m=new Date().getMonth()+1,taken=new Set((D.rewards||[]).map(r=>r.id));
 let s=(li+1)*7919;const rnd=()=>(s=s*16807%2147483647)/2147483647;
 const pool=REW.filter(r=>r[5]===big&&!taken.has(r[0]));const ok=pool.filter(r=>!r[6]||r[6].includes(m)),rest=pool.filter(r=>r[6]&&!r[6].includes(m));
 const sh=a=>a.map(r=>[rnd(),r]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
 let out=[...sh(ok),...sh(rest)].slice(0,3);if(out.length<3)out=[...out,...sh(REW.filter(r=>r[5]===big&&!out.includes(r)))].slice(0,3);return out}
const pendingChests=()=>{const li=lvIdx(points()),a=[];for(let i=1;i<=li;i++)if(!rwOf(i))a.push(i);return a};

/* truhla (SVG): víko se při otevření zvedne, z truhly vyjdou paprsky a hvězdičky */
function chestSvg(){return `<svg class="chest" viewBox="0 0 220 170" aria-hidden="true">
 <g class="chrays">${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M110 92L${(110+Math.cos(a)*140).toFixed(1)} ${(92+Math.sin(a)*140).toFixed(1)}L${(110+Math.cos(a+.16)*140).toFixed(1)} ${(92+Math.sin(a+.16)*140).toFixed(1)}Z"/>`}).join('')}</g>
 <circle class="chglow" cx="110" cy="96" r="40"/>
 <g class="chspark">${STAR5(72,60,8,'#ffd166')}${STAR5(150,52,6,'#fff3b0')}${STAR5(112,36,5,'#ffd166')}<circle cx="88" cy="40" r="3" fill="#fff3b0"/><circle cx="136" cy="70" r="2.6" fill="#ffd166"/></g>
 <ellipse cx="110" cy="158" rx="80" ry="7" class="chsh"/>
 <rect x="36" y="96" width="148" height="60" rx="8" class="chb"/><rect x="36" y="96" width="148" height="9" class="chd"/><rect x="36" y="124" width="148" height="5" class="chd"/>
 <rect x="54" y="96" width="14" height="60" class="chg"/><rect x="152" y="96" width="14" height="60" class="chg"/>
 <g class="chlid"><path d="M36 96Q36 58 110 56Q184 58 184 96Z" class="chl"/><path d="M54 96Q54 66 68 61V96Z" class="chg"/><path d="M166 96Q166 66 152 61V96Z" class="chg"/>
 <rect x="98" y="84" width="24" height="24" rx="5" class="chg"/><circle cx="110" cy="94" r="3.6" class="chk"/><rect x="108" y="95" width="4" height="7" rx="2" class="chk"/></g></svg>`}
/* znak úrovně: medaile s číslem */
const lvEmblem=li=>`<svg class="lvemb" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="lvg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#e8b12e"/><stop offset="1" stop-color="#a8741f"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(#lvg)"/><circle cx="50" cy="50" r="39" fill="#1f4a30"/>${Array.from({length:16},(_,j)=>{const a=j*Math.PI/8;return `<circle cx="${(50+43.5*Math.cos(a)).toFixed(1)}" cy="${(50+43.5*Math.sin(a)).toFixed(1)}" r="1.3" fill="#f5d98a"/>`}).join('')}${PINE(30,74,20,'#2e6b45')}${PINE(70,76,24,'#2e6b45')}<text x="50" y="62" font-size="34" font-weight="900" fill="#f5d98a" text-anchor="middle" font-family="inherit">${li+1}</text><path d="M24 32A30 30 0 0 1 44 20" stroke="rgba(255,255,255,.55)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
const confetti=()=>`<div class="party">${Array.from({length:30},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i%9)*.16}s;animation-duration:${2.4+(i%5)*.35}s;background:${['#2e5c3f','#e0b056','#4a7a52','#d6455d','#f2c94c'][i%5]}"></i>`).join('')}</div>`;

/* co už tenhle telefon v oslavě viděl (každý telefon zvlášť) */
let SEENL=null,POPB=null;
async function celebLoad(){
 let l=await DB.get('kv','seenL').catch(()=>null);if(typeof l!=='number'){l=window.PROTO?lvIdx(points()):0;DB.put('kv','seenL',l).catch(()=>{})}SEENL=l;
 let b=bRen(await DB.get('kv','popB').catch(()=>null));if(!Array.isArray(b)){b=(window.PROTO?BADGES:BADGES.slice(0,30)).filter(x=>x[3](E())).map(x=>x[1]);DB.put('kv','popB',b).catch(()=>{})}POPB=new Set(b)}
function celebMark(li,names){if(SEENL==null)return;if(li>SEENL){SEENL=li;DB.put('kv','seenL',li).catch(()=>{})}let ch=0;for(const n of names||[])if(!POPB.has(n)){POPB.add(n);ch=1}if(ch)DB.put('kv','popB',[...POPB]).catch(()=>{})}

/* oslava: nová úroveň (s truhlou), potom nové odznaky jeden po druhém */
function celebFlow(o){
 const steps=[];if(o.to>o.from)steps.push({t:'lvl'});const q=(o.badges||[]).map(bIdx).filter(i=>i>=0);q.forEach((i,k)=>steps.push({t:'b',i,k}));
 if(!steps.length)return;celebMark(o.to,o.badges);
 const fin=()=>`<button class="btn g" data-a="close">Paráda</button><button class="btn ghost" data-a="showach">Úspěchy</button>`;
 const show=n=>{const s=steps[n],last=n===steps.length-1,nextBtn=last?fin():`<button class="btn g" id="cnext">${steps[n+1].t==='b'?'Další odznak ›':'Dál ›'}</button>`;
  if(s.t==='lvl'){const li=o.to,rw=rwOf(li),by=o.by||crossEntry(li);
   layer(`${confetti()}<div class="small celeb lvc"><div class="ckick">Nová úroveň · ${li+1} z ${LVL.length}</div><div class="cmed lvwrap"><span class="rays"></span>${lvEmblem(li)}</div><h2 class="lvn">Jste ${esc(LVL[li][1])}!</h2>
   <p class="muted">${by&&by.idea.c!=='n'?`Za ${by.t==='z'?'zážitek':'rande'} „${esc(by.idea.n)}“ jste přeskočili ${LVL[li][0]} bodů.`:by?`Posledním zápisem jste přeskočili ${LVL[li][0]} bodů.`:`Máte už ${points()} bodů.`}</p>
   <div class="center" style="margin-top:14px">${nextBtn}</div></div>`);
   const op=document.getElementById('copen');if(op)op.onclick=()=>openChest(li,()=>last?(closeL(),render()):show(n+1));
   const lt=document.getElementById('clater');if(lt)lt.onclick=()=>{toast('Truhla počká v Úspěších');last?(closeL(),render()):show(n+1)}}
  else{const b=BADGES[s.i],cntB=q.length;
   layer(`${confetti()}<div class="small celeb"><div class="ckick">${cntB>1?`Nový odznak · ${s.k+1} z ${cntB}`:'Nový odznak!'}</div><div class="cmed"><span class="rays"></span>${medal(s.i,true,'pop')}</div><h2>${esc(b[1])}</h2><p class="bgoal">${esc(b[2][0].toUpperCase()+b[2].slice(1))}</p>
   ${n===0&&o.pts?`<p class="muted" style="text-align:center">+${o.pts} ${plural(o.pts,'bod','body','bodů')} za zápis. Jen tak dál!</p>`:''}<div class="center" style="margin-top:14px">${nextBtn}</div></div>`)}
  const nx=document.getElementById('cnext');if(nx)nx.onclick=()=>show(n+1)};
 show(0)}
/* zpětná kompatibilita (prototyp: Ukázat gratulaci) */
function celebrate(pts,badges){celebFlow({pts,from:0,to:0,badges})}

/* otevření truhly a výběr jedné ze tří odměn */
function openChest(li,after){
 const rw=rwOf(li);if(rw){toast('Odměnu za tuhle úroveň už máte');if(after)after();return}
 const opts=rwOpts(li);let pick=null;
 layer(`<div class="small chsheet">${confetti()}<div class="chestw" id="chw">${chestSvg()}</div><h2 style="text-align:center;margin-top:4px">Vyberte si jednu odměnu</h2>
 <p class="muted" style="text-align:center;margin:0 0 4px">Úroveň ${li+1} · ${esc(LVL[li][1])} · ${rwLimit(li)}. Platí z Fondu odměn. Druhý z vás uvidí, co jste vybrali.</p>
 <div class="rwl">${opts.map((r,k)=>`<button type="button" class="rwc" data-rw="${r[0]}" style="animation-delay:${.55+k*.12}s"><span class="rwi">${rwImg(r)}</span><span class="rwt"><b>${esc(r[1])}</b><small>${esc(r[2])}</small></span><span class="rwp">${r[4]==='zdarma'?'zdarma':r[4].replace('do ','')}</span></button>`).join('')}</div>
 <div class="center" style="margin-top:14px"><button class="btn g" id="rwok" disabled>Vyberte odměnu</button><button class="btn ghost" id="rwlater">Vybereme později</button></div></div>`);
 const w=document.getElementById('chw');requestAnimationFrame(()=>setTimeout(()=>w&&w.classList.add('open'),60));buzz([10,40,20]);
 const ok=document.getElementById('rwok');
 document.querySelectorAll('.rwc').forEach(b=>b.onclick=()=>{document.querySelectorAll('.rwc').forEach(c=>c.classList.toggle('on',c===b));pick=b.dataset.rw;ok.disabled=false;ok.textContent='Vybrat: '+rwById(pick)[1].replace(/^Kupon: /,'')});
 ok.onclick=async()=>{if(!pick)return;D.rewards=(D.rewards||[]).filter(r=>r.lv!==li+1);if(D.gone)delete D.gone['r:'+(li+1)];D.rewards.push({lv:li+1,id:pick,at:today(),used:'',mt:now(),by:ME()});await save();render();buzz([15,60,25]);
  const c=document.querySelector(`.rwc[data-rw="${pick}"]`);if(c)c.classList.add('chosen');
  setTimeout(()=>{toast('Odměna je v Úspěších, užijte si ji');if(after)after();else{closeL();render()}},RM()?0:650)};
 document.getElementById('rwlater').onclick=()=>{toast('Truhla počká v Úspěších');if(after)after();else closeL()}}

/* Úspěchy: blok s odměnami */
function rewardBlock(){
 const li=lvIdx(points()),pend=pendingChests(),rs=[...(D.rewards||[])].sort((p,q)=>(!!p.used-!!q.used)||q.lv-p.lv);
 const row=r=>{const x=rwById(r.id);if(!x)return '';return `<div class="rwrow${r.used?' used':''}"><span class="rwi">${rwImg(x)}</span><span class="rwt"><b>${esc(x[1])}</b><small>Úroveň ${r.lv} · ${esc(LVL[r.lv-1]?LVL[r.lv-1][1]:'')} · ${x[4]}</small></span>${r.used?`<span class="rwst d">Užito ${fd(r.used).replace(/\s?\d{4}$/,'')}</span>`:`<button class="rwst w" data-rwuse="${r.lv}">Máme užito</button>`}</div>`};
 return `<div class="secth" style="margin-top:24px"><b>Naše odměny</b><span>z truhel za úrovně</span></div>
 ${pend.map(i=>`<button class="rwrow chestrow" data-chest="${i}"><span class="rwi chi">${chestSvg()}</span><span class="rwt"><b>Truhla za úroveň ${i+1}</b><small>${esc(LVL[i][1])} · ${rwLimit(i)} · čeká na otevření</small></span><span class="chv">›</span></button>`).join('')}
 ${rs.map(row).join('')}
 ${!pend.length&&!rs.length?`<p class="note">První truhla vás čeká na úrovni 2 (${esc(LVL[1][1])}). Odměnu platíte z Fondu odměn.</p>`:''}`}
async function rewardUse(lv){const r=(D.rewards||[]).find(k=>k.lv===+lv);if(!r)return;r.used=today();r.mt=now();await save();render();toast('Užito! Ať se líbilo')}

/* po otevření aplikace: oslava toho, co přibylo (třeba výprava zapsaná na druhém telefonu) */
let CELEB_T=null;
function checkCeleb(){clearTimeout(CELEB_T);CELEB_T=setTimeout(()=>{
 if(SEENL==null||!POPB)return;
 if(document.querySelector('#layer .sheet')||document.getElementById('gate')||document.querySelector('.pv')||(typeof STORY!=='undefined'&&STORY)||document.hidden)return;
 const li=lvIdx(points()),nb=earnedNames().filter(n=>!POPB.has(n));
 if(li>SEENL||nb.length)celebFlow({from:SEENL,to:Math.max(li,SEENL),badges:nb})},700)}

if(window.PROTO)window.__celeb=()=>{SEENL=0;POPB=new Set(BADGES.slice(0,30).map(b=>b[1]));checkCeleb()};
/* ---------- verze 3: společný deník s kalendářem, zážitky, novinky, nová hlavní stránka ---------- */
window.V3=1;
const ZTAGS=[['doma','Doma','home'],['jidlo','Jídlo','cake'],['vylet','Výlet','lookout'],['rodina','Rodina','home'],['pratele','Přátelé','pub'],['milnik','Milník','flowers'],['legrace','Legrace','games']];
const zScene=tags=>{for(const t of ['milnik','legrace','pratele','vylet','jidlo','rodina','doma'])if((tags||[]).includes(t))return ZTAGS.find(z=>z[0]===t)[2];return 'talk'};
const isZ=e=>e&&e.t==='z';
const EZ=()=>D.entries.filter(isZ);
const ALL=()=>D.entries;
/* kdo zapisuje (podle přihlášení); v prototypu SKR */
const ME=()=>{const n=CLOUD&&CLOUD.s&&CLOUD.s.name;return n?(n==='Sára'?'SKR':'FKR'):'SKR'};
const OTHER=w=>w==='SKR'?'FKR':'SKR';
const typTag=e=>isZ(e)?'<span class="typ z">Zážitek</span>':'<span class="typ r">Rande</span>';
const eImg=e=>isZ(e)?sceneSq({own:1,sc:zScene(e.tags),c:'z',n:e.idea.n,id:e.uid}):sceneSq(e.idea);
const starsTxt=e=>e.stars?`<span class="st3">${'★'.repeat(Math.min(3,s3(e.stars)))}</span>`:'';
/* hodnocení 1–3: staré hodnocení 1–5 se zobrazí převedené (1–2 → 1, 3–4 → 2, 5 → 3) */
const s3=v=>!v?0:v>=5?3:v>=3?2:1;
const s5=n=>[0,1,3,5][n]||0; /* ukládá se dál na stupnici 1–5, aby stará hodnocení zůstala platná */
/* řádek zápisu (rande i zážitek) */
const row3=e=>{const n=e.photos&&e.photos.length;return `<button class="it3" data-entry="${e.uid}"><span class="th c-${isZ(e)?'z':e.idea.c}">${n?`<img alt="" data-ph="${e.photos[0]}">`:eImg(e)}</span><span class="tx"><b>${typTag(e)}${esc(e.idea.n)}</b><small>${fd(e.date)} · ${isZ(e)?(e.by?'zapsal'+(e.by==='SKR'?'a':'')+' '+e.by:'Zážitek'):CATS[e.idea.c][0]} ${starsTxt(e)}</small>${e.note?`<span class="nt">${esc(e.note)}</span>`:''}</span></button>`};

/* novinky: co přidal ten druhý, úrovně a odznaky, vzpomínky, tip na dnešek */
let SEENN=null;
async function newsLoad(){let v=await DB.get('kv','seenN').catch(()=>null);if(typeof v!=='number'){v=window.PROTO?Date.now()-36e5*30:Date.now();DB.put('kv','seenN',v).catch(()=>{})}SEENN=v}
function newsItems(){const me=ME(),out=[];
 for(const e of ALL()){if(e.by&&e.by!==me&&!(e.idea&&e.idea.c==='n'))out.push({t:e.mt||pd(e.date).getTime(),k:'e',u:e.uid,img:eImg(e),c:isZ(e)?'z':e.idea.c,h:`${e.by} ${isZ(e)?'zapsal'+(e.by==='SKR'?'a':'')+' zážitek':'zapsal'+(e.by==='SKR'?'a':'')+' rande'}`,s:e.idea.n}),(e.photos||[]).length&&out.push({t:(e.mt||0)-1,k:'e',u:e.uid,img:eImg(e),c:isZ(e)?'z':e.idea.c,h:`${e.by} přidal${e.by==='SKR'?'a':''} ${e.photos.length} ${plural(e.photos.length,'fotku','fotky','fotek')}`,s:e.idea.n,lo:1})}
 for(const e of ALL()){const r=e.rx&&e.rx[OTHER(me)];if(e.by!==OTHER(me)&&r&&(r.h||r.c))out.push({t:r.mt||0,k:'e',u:e.uid,img:eImg(e),c:isZ(e)?'z':e.idea.c,h:`${OTHER(me)} ${r.c?'napsal'+(OTHER(me)==='SKR'?'a':'')+' komentář':'poslal'+(OTHER(me)==='SKR'?'a':'')+' srdíčko'}`,s:r.c?`„${r.c}“`:e.idea.n})}
 for(const a of D.active){if(a.by&&a.by!==me&&a.idea&&a.idea.c!=='n')out.push({t:a.mt||0,k:'a',id:a.id,img:sceneSq(a.idea),c:a.idea.c,h:`${a.by} rozběhl${a.by==='SKR'?'a':''} rande`,s:a.idea.n})}
/* odměny z truhel Sára zrušila (21. 12.) */ if(0)for(const r of D.rewards||[]){const x=rwById(r.id);if(x)out.push({t:r.mt||0,k:'rw',img:rwImg(x),c:'h',h:r.used?'Odměna užita':(r.by?`${r.by} vybral${r.by==='SKR'?'a':''} odměnu z truhly`:'Vybraná odměna z truhly'),s:x[1]})}
 const li=lvIdx(points());for(let i=1;i<=li;i++){const e=crossEntry(i);out.push({t:e?(e.mt||pd(e.date).getTime())+1:0,k:'lv',img:lvEmblem(i),h:`Nová úroveň ${i+1}`,s:LVL[i][1]})}
 BADGES.forEach((b,i)=>{if(!badgeShown(i)||!b[3](E()))return;const w=badgeWhen(i);out.push({t:w?(w.mt||pd(w.date).getTime()):0,k:'b',i,img:medal(i,true,''),h:'Nový odznak',s:b[1]})});
 /* vzpomínky: stejný den před rokem a před půl rokem (±3 dny) */
 const td=pd(today());for(const [m,l] of [[12,'Před rokem'],[6,'Před půl rokem']]){const ref=new Date(td);ref.setMonth(ref.getMonth()-m);const e=ALL().find(x=>Math.abs(pd(x.date)-ref)<=3*864e5&&!(x.idea&&x.idea.c==='n'));if(e)out.push({t:Date.now()-1000,k:'e',u:e.uid,img:(e.photos||[])[0]?`<img alt="" data-ph="${e.photos[0]}">`:eImg(e),c:isZ(e)?'z':e.idea.c,h:l,s:e.idea.n,mem:1})}
 {const k=monthKey(-1),m=monthStats(k),d1=new Date();d1.setDate(1);d1.setHours(6,0,0,0);if(m.a.length)out.push({t:d1.getTime(),k:'mon',mon:k,img:m.ph[0]?`<img alt="" data-ph="${m.ph[0].p}">`:sceneSq({own:1,sc:'letter',c:'h',n:'m',id:'m'}),c:'h',h:'Měsíc v číslech',s:`${MONTHS[+k.slice(5)-1]}: ${m.r.length} rande · ${m.z.length} ${plural(m.z.length,'zážitek','zážitky','zážitků')} · ${m.ph.length} fotek`})}
 if(S.tip&&S.tip.id&&byId(S.tip.id)){const x=byId(S.tip.id);out.push({t:Date.now()-2000,k:'tip',id:x.id,img:sceneSq(x),c:x.c,h:'Dnes by se hodilo',s:x.n,tip:1})}
 return out.sort((p,q)=>(newsUnread(q)-newsUnread(p))||q.t-p.t)}
const newsUnread=n=>SEENN!=null&&!n.mem&&!n.tip&&n.t>SEENN;
const newsRow=(n,full)=>`<button class="nrow${n.k==='b'||n.k==='lv'?' med':''}" data-news="${n.k}" ${n.mon?`data-m="${n.mon}"`:''} ${n.u?`data-u="${n.u}"`:''} ${n.id?`data-id="${esc(n.id)}"`:''} ${n.i!=null?`data-i="${n.i}"`:''}><span class="ni3 c-${n.c||'h'}">${n.img}</span><span class="tx"><b>${esc(n.h)}</b><small>${esc(n.s)}${full&&n.t>1e12&&!n.mem&&!n.tip?' · '+ago3(n.t):''}</small></span>${newsUnread(n)?'<i class="ndot3"></i>':''}</button>`;
const ago3=t=>{const m=Math.round((Date.now()-t)/6e4);if(m<60)return m<=1?'právě teď':`před ${m} min`;const h=Math.round(m/60);if(h<24)return `před ${h} h`;const d=Math.round(h/24);return d===1?'včera':`před ${d} dny`};
function newsPage(){const all=newsItems(),today0=pd(today()).getTime(),D1=864e5;
 const top=all.filter(n=>n.tip||n.mem||(n.k==='mon'&&+today().slice(8)===1)),rest=all.filter(n=>!top.includes(n));
 const grp=n=>n.t>=today0?'Dnes':n.t>=today0-D1?'Včera':n.t>=today0-6*D1?'Tento týden':'Dříve';
 const gs={};rest.forEach(n=>(gs[grp(n)]=gs[grp(n)]||[]).push(n));
 layer(`<div class="small news3"><h2>Novinky</h2>
 ${top.length?`<div class="ng">Pro dnešek</div>${top.map(n=>newsRow(n,0)).join('')}`:''}
 ${['Dnes','Včera','Tento týden','Dříve'].filter(k=>gs[k]).map(k=>`<div class="ng">${k}</div>${gs[k].map(n=>newsRow(n,1)).join('')}`).join('')||'<p class="muted">Zatím tu nic není.</p>'}
 <div class="center" style="margin-top:14px"><button class="btn g" data-a="close">Zavřít</button></div></div>`);fillPhotos(document.getElementById('layer'));
 SEENN=Date.now();DB.put('kv','seenN',SEENN).catch(()=>{});setTimeout(()=>{if(S.tab==='domu')render()},400)}
function newsOpen(t){const d=t.dataset;if(d.news==='e'&&d.u){closeL();entryDetail(d.u)}else if(d.news==='a'||d.news==='tip'){closeL();ideaDetail(d.id)}else if(d.news==='b'){closeL();badgeSheet(+d.i)}else if(d.news==='mon'){closeL();monthSummary(d.m)}else{closeL();S.tab='uspechy';render();toTop()}}

/* společná fotka: jedna vybraná z fotek v deníku (synchronizuje se jen odkaz na fotku) */
function coverKey(){const k=D.cover&&D.cover.k;if(k&&(D.cover.own||ALL().some(e=>(e.photos||[]).includes(k))))return k;return null}
function coverPick(){const ph=ALL().flatMap(e=>(e.photos||[]).map(p=>({p,e}))).reverse();
 layer(`<div class="small"><h2>Společná fotka</h2><p class="muted" style="margin:0 0 10px">Vyberte fotku z telefonu nebo z deníku. Uvidíte ji oba nahoře v Deníku.</p><label class="btn pri wide cphone" style="position:relative;overflow:hidden;margin:0 0 14px;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:8px">${ic('image','width="20" height="20"')}Vybrat z telefonu<input type="file" id="cfile" accept="image/*,.heic,.heif" style="position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer"></label>${D.cover&&D.cover.own&&coverKey()?`<div class="cpick" style="margin-bottom:12px"><button class="on" data-cover="${D.cover.k}"><img alt="" data-ph="${D.cover.k}"></button></div>`:''}${ph.length?'<p class="muted" style="margin:0 0 8px">Nebo z deníku:</p>':''}${ph.length?`<div class="cpick">${ph.map(o=>`<button data-cover="${o.p}" class="${coverKey()===o.p?'on':''}"><img alt="" data-ph="${o.p}"></button>`).join('')}</div>`:'<p class="muted">V deníku zatím nejsou fotky. Přidejte je k zápisu a pak se sem vraťte.</p>'}<div class="center" style="margin-top:14px"><button class="btn ghost" data-a="close">Zavřít</button></div></div>`);
 fillPhotos(document.getElementById('layer'));
 const fi=document.getElementById('cfile');if(fi)fi.onchange=async ev=>{const f=ev.target.files[0];if(!f)return;try{toast('Nahrávám fotku…');const b=await compress(f);const k='ph_'+uid();await DB.put('photos',k,b);await coverSet(k,1)}catch(e){toast('Tuhle fotku se nepodařilo načíst')}}}
async function coverSet(k,own){const was=D.cover&&D.cover.own&&D.cover.k;D.cover={k,mt:now(),...(own||(was===k)?{own:1}:{})};await save();closeL();render();toast('Společná fotka je nastavená')}

/* hlavní stránka */
function weekDays(){const t=pd(today()),dow=(t.getDay()+6)%7,mon=new Date(t);mon.setDate(t.getDate()-dow);return Array.from({length:7},(_,i)=>{const d=new Date(mon);d.setDate(mon.getDate()+i);return ymd(d)})}
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dotsFor=day=>{const a=ALL().filter(e=>e.date===day);const r=a.filter(e=>!isZ(e)).length,z=a.filter(isZ).length;return `${r?'<i class="d-r"></i>':''}${z?'<i class="d-z"></i>':''}`};
function vDomu(){
 const ck=coverKey(),news=newsItems(),unread=news.filter(newsUnread).length;
 const act=D.active.map(a=>({a,x:byId(a.id)||a.idea})).filter(o=>o.x).sort((p,q)=>(p.a.plan||'9999').localeCompare(q.a.plan||'9999'));
 const big=({a,x})=>{const days=Math.max(0,Math.round((pd(today())-pd(a.start))/864e5));
  return `<div class="mis3" data-act="${esc(a.id)}" role="button" tabindex="0" aria-label="${esc(x.n)}, detail"><span class="im c-${x.c}">${sceneSq(x)}</span><span class="tx"><small>${CATS[x.c][0]} · ${days===0?'od dneška':'od '+fd(a.start).replace(/\s?\d{4}$/,'')}</small><b>${esc(x.n)}</b>${x.q?`<span class="q3l">${ic('star')}<span>${esc(x.q)}</span></span>`:''}</span><button class="done3" data-done="${esc(a.id)}">${ic('check')}Splněno</button></div>`};
 const wk=weekDays(),t=today(),dn=['po','út','st','čt','pá','so','ne'];
 const e=E(),z=EZ(),last=[...ALL()].filter(x=>!(x.idea&&x.idea.c==='n')).sort((p,q)=>q.date.localeCompare(p.date)||(q.mt||0)-(p.mt||0)).slice(0,2);
 const pts=points(),li=lvIdx(pts),nx=LVL[li+1];
 return `<div class="top3"><button class="cph3" data-a="cover" aria-label="Společná fotka">${ck?`<img alt="" data-ph="${ck}">`:`<span class="cph0">${ic('image')}<em>Vybrat společnou fotku</em></span>`}<span class="cpl">${lvEmblem(li)}<span><small>Úroveň ${li+1}</small>${esc(LVL[li][1])}</span></span></button>
 <button class="nw3" data-a="news"><span class="nh"><b>Novinky</b>${unread?`<em>${unread} ${plural(unread,'nová','nové','nových')}</em>`:'<em class="o">Vše ›</em>'}</span>${news.slice(0,4).map(n=>`<span class="nr"><i class="${newsUnread(n)?'':'o'}"></i><span><b>${esc(n.h)}</b> · ${esc(n.s)}</span></span>`).join('')||'<span class="nr"><span>Zatím nic nového</span></span>'}</button></div>
 <div class="sh3"><h3>Právě plníte</h3>${act.length?`<span>${act.length} rande</span>`:''}</div>
 ${act.length?act.map(big).join(''):`<div class="empty3">${ic('compass')}<div><b>Teď nic neplníte</b><span>Vyberte si rande a rozběhněte ho.</span></div><button class="btn g sm" data-tab="vypravy">Vybrat rande</button></div>`}
 <div class="sh3"><h3>Tento týden</h3><button data-tab="denik">Deník ›</button></div>
 <div class="week3">${wk.map((d,i)=>{const a=ALL().filter(x=>x.date===d),hr=a.some(x=>!isZ(x)),hz=a.some(isZ);return `<button data-wday="${d}" class="wd${d===t?' t':''}${hr&&hz?' hrz':hr?' hr':hz?' hz':''}"><span class="wn">${dn[i]}</span><span class="wc">${+d.slice(8)}</span></button>`}).join('')}</div>
 <div class="leg3 sm"><span><i class="d-r"></i>Rande</span><span><i class="d-z"></i>Zážitek</span></div>
 <div class="two3"><button class="a" data-a="zadd">${ic('plus')}Zapsat zážitek</button><button class="b" data-tab="vypravy">${ic('compass')}Naplánovat rande</button></div>
 <div class="sh3"><h3>Tento měsíc</h3><button data-tab="uspechy">Úspěchy ›</button></div>
 ${(()=>{const mk=t.slice(0,7),me=e.filter(x=>x.date.slice(0,7)===mk),mz=z.filter(x=>x.date.slice(0,7)===mk),ph=ALL().filter(x=>x.date.slice(0,7)===mk).reduce((s,x)=>s+(x.photos||[]).length,0);
 return `<div class="mstat"><button data-tab="denik"><b>${me.length}</b><span>rande</span></button><button data-a="zlist"><b>${mz.length}</b><span>${plural(mz.length,'zážitek','zážitky','zážitků')}</span></button><button data-tab="uspechy"><b>${cnt(me,eYum)}</b><span>${plural(cnt(me,eYum),'ňaminka','ňaminky','ňaminek')}</span></button><button data-tab="denik" data-v="gal"><b>${ph}</b><span>${plural(ph,'fotka','fotky','fotek')}</span></button></div>`})()}
 <div class="sh3"><h3>Poslední v deníku</h3><button data-tab="denik">Vše ›</button></div>
 ${last.length?last.map(row3).join(''):'<p class="muted">Deník je zatím prázdný.</p>'}
 ${window.PROTO?`<p class="protonote">Prototyp verze 3 · ukázková data. Zápisy od FKR jsou ukázka toho, co uvidíte od toho druhého.</p>`:''}`}

/* deník: kalendář, seznam, galerie, mapa */
function vDenik3(){
 if(!S.month){const n=new Date();S.month=[n.getFullYear(),n.getMonth()]}
 const dv=['cal','list','gal','map'].includes(S.dview)?S.dview:'cal';
 const seg=`<div class="seg3" role="tablist">${[['cal','Kalendář'],['list','Seznam'],['gal','Galerie'],['map','Mapa']].map(([k,l])=>`<button role="tab" class="${dv===k?'on':''}" aria-selected="${dv===k}" data-a="dview" data-v="${k}">${l}</button>`).join('')}</div>`;
 const head=`<h2>Náš deník</h2>${seg}${storyCta('uspechy')}`;
 if(dv==='gal')return head+`<div class="gwrap">${vGalerie()}</div>`;
 if(dv==='map')return head+`<div id="map" class="map3"></div><div id="nolocbar"></div><div class="mappop" id="pop"><p class="muted">Ťukněte na bodík a otevře se vzpomínka.</p></div>`;
 const all=[...ALL()].sort((p,q)=>q.date.localeCompare(p.date)||(q.mt||0)-(p.mt||0));
 if(dv==='list'){const q=(S.dq||'').trim().toLowerCase(),f=S.df||'all';
  const fl=all.filter(e=>(f==='all'||(f==='r'&&!isZ(e))||(f==='z'&&isZ(e))||(f==='f'&&(e.photos||[]).length))&&(!q||[e.idea.n,e.note,e.loc&&e.loc.place,e.idea.place].join(' ').toLowerCase().includes(q)));
  const tools=`<div class="dsearch">${ic('search')}<input type="search" id="dq" placeholder="Hledat v deníku" value="${esc(S.dq||'')}" enterkeyhint="search"></div><div class="bchips">${[['all','Vše'],['r','Rande'],['z','Zážitky'],['f','S fotkou']].map(([k,l])=>`<button class="chip${f===k?' on':''}" data-df="${k}">${l}</button>`).join('')}</div>`;
  if(all.length&&!fl.length)return head+tools+'<p class="muted" style="text-align:center;margin-top:20px">Nic jsem nenašla.</p>';
  if(!all.length)return head+emptyBox('book','Deník je zatím prázdný','Zapište první zážitek nebo splňte první rande.','<button class="btn g" data-a="zadd">'+ic('plus')+' Zapsat zážitek</button>');
  const by={};fl.forEach(e=>{const k=e.date.slice(0,7);(by[k]=by[k]||[]).push(e)});
  return head+tools+Object.entries(by).map(([k,a])=>`<div class="mh3">${MONTHS[+k.slice(5)-1]} ${k.slice(0,4)} <span>${a.length}</span></div>${a.map(row3).join('')}`).join('')+'<button class="fab3" data-a="zadd" aria-label="Zapsat zážitek">'+ic('plus')+'</button>'}
 const [y,m]=S.month,first=new Date(y,m,1),days=new Date(y,m+1,0).getDate(),off=(first.getDay()+6)%7,t=today();
 const mk=d=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
 const sel=S.selDay&&S.selDay.slice(0,7)===mk(1).slice(0,7)?S.selDay:(mk(1).slice(0,7)===t.slice(0,7)?t:null);
 let g='Po Út St Čt Pá So Ne'.split(' ').map(d=>`<div class="dn">${d}</div>`).join('')+'<div></div>'.repeat(off);
 for(let d=1;d<=days;d++){const k=mk(d);const a=ALL().filter(x=>x.date===k),hr=a.some(x=>!isZ(x)),hz=a.some(isZ);g+=`<button class="d3${hr&&hz?' hrz':hr?' hr':hz?' hz':''}${k===sel?' sel':''}${k===t?' today':''}" data-sday="${k}" data-n="${d}" aria-label="${d}.${hr?', rande':''}${hz?', zážitek':''}">${d}<span class="dots3">${dotsFor(k)}</span></button>`}
 const mcount=ALL().filter(e=>e.date.slice(0,7)===mk(1).slice(0,7)).length;
 const dayL=sel?ALL().filter(e=>e.date===sel):[];
 return `${head}<div class="cal3"><div class="calh"><button data-a="prev" aria-label="Předchozí měsíc">‹</button><span>${MONTHS[m]} ${y}<small>${mcount?` · ${mcount} ${plural(mcount,'zápis','zápisy','zápisů')}`:''}</small></span><button data-a="next" aria-label="Další měsíc">›</button></div><div class="grid3">${g}</div><div class="leg3"><span><i class="d-r"></i>Rande</span><span><i class="d-z"></i>Zážitek</span></div></div>
 ${sel?`<div class="sh3"><h3>${dayName(sel)}</h3></div>${dayL.length?dayL.map(row3).join(''):`<div class="empty3 sm">${ic('calendar')}<div><b>Tento den nemáte zápis</b><span>Stalo se něco hezkého?</span></div><button class="btn ghost sm" data-a="zadd" data-date="${sel}">Zapsat</button></div>`}`:''}
 <button class="fab3" data-a="zadd" ${sel?`data-date="${sel}"`:''} aria-label="Zapsat zážitek">${ic('plus')}</button>`}
const DAYN=['Neděle','Pondělí','Úterý','Středa','Čtvrtek','Pátek','Sobota'];
const dayName=d=>{const x=pd(d);return `${DAYN[x.getDay()]} ${x.getDate()}. ${['ledna','února','března','dubna','května','června','července','srpna','září','října','listopadu','prosince'][x.getMonth()]}`};

/* zápis zážitku (nový i úprava) */
function zForm(o){o=o||{};const ex=o.uid?D.entries.find(e=>e.uid===o.uid):null;const own=ex?!isZ(ex):!!o.own;let len=ex&&own?ex.idea.c:'v';
 const PB=placeBox({loc:ex&&ex.loc&&ex.loc.lat!=null?ex.loc:null,place:ex?((ex.loc&&ex.loc.place)||ex.idea.place||''):'',kind:own?'r':'z'});
 let photos=ex?ex.photos.slice():[],tags=ex?(ex.tags||[]).slice():[],st=ex?s3(ex.stars):(own?3:0);let yum=ex?!!eYum(ex):false;const added=[];
 layer(`<div class="small zf"><h2>${ex?(own?'Upravit rande':'Upravit zážitek'):own?'Vlastní rande':'Nový zážitek'}</h2><p class="muted" style="margin:0 0 12px">${own?'Rande, které jste vymysleli sami, bez nápadu z appky.':'Cokoli, co se vám stalo nebo co jste spolu podnikli mimo naplánované rande.'}</p>
 ${own?`<label class="fl">Jak dlouho</label><div class="chips" id="zlen">${Object.entries(CATS).filter(([k])=>k!=='z'&&(k!=='n'||showNoc())).map(([k,c])=>`<button type="button" class="chip ${len===k?'on':''}" data-zl="${k}"><span class="sw t-${k}"></span>${esc(c[0])}</button>`).join('')}</div>`:''}
 <label class="fl" for="zn">${own?'Co jste dělali':'Co se stalo?'}</label><input type="text" id="zn" maxlength="80" placeholder="${own?'Třeba: Večeře při svíčkách':'Třeba: Pečení lineckého'}" value="${ex?esc(ex.idea.n):''}">
 <label class="fl">Fotky</label><div class="photos" id="zph"></div><p class="muted zhint" id="zdh">${ex?'':'Datum se doplní samo podle první fotky.'}</p><label class="fl" for="zd">Kdy</label><input id="zd" type="date" value="${ex?ex.date:(o.date||today())}" max="${today()}">
 ${PB.html}
 <label class="fl">Jak to bylo</label><div class="stars3" id="zs">${[1,2,3].map(i=>`<button type="button" data-s="${i}" class="sw3 ${i===st?'on':''}" aria-label="${['Fajn','Moc hezké','Srdcovka'][i-1]}"><i>${'★'.repeat(i)}</i>${['Fajn','Moc hezké','Srdcovka'][i-1]}</button>`).join('')}</div>
 <label class="fl" for="zt">Tvoje věta <span class="muted">(${ME()})</span></label><textarea id="zt" rows="3" placeholder="Co ti z toho zůstane v hlavě?">${ex?esc((ex.v&&ex.v[ME()])||''):''}</textarea><p class="muted" style="margin:4px 0 0;font-size:13px">${OTHER(ME())} připíše svoji větu u sebe.</p>
 
 <label class="check"><input type="checkbox" id="zy" ${yum?'checked':''}><span>Ňaminka byla<br><span class="muted" style="font-weight:600">Dobré jídlo, kafe nebo zákusek</span></span></label>
 ${own?'':`<label class="fl">Štítky</label>`}<div class="chips zch" ${own?'hidden':''}>${ZTAGS.map(([k,l])=>`<button type="button" class="chip ${tags.includes(k)?'on':''}" data-zt="${k}">${l}</button>`).join('')}</div>
 <p class="ptsline" id="zpts">${ic('star')}<span>Za ${own?'tohle rande':'zážitek'} ${ex?'máte':'získáte'} <b>${own?PTS[len]:PTS.z} bodů</b> · uvidí ${own?'ho':'ho'} i ${OTHER(ME())}</span></p>
 <div class="center" style="margin-top:12px"><button class="btn g" id="zsave">${ex?'Uložit změny':'Uložit do deníku'}</button><button class="btn ghost" data-a="close">Zrušit</button></div></div>`,async()=>{for(const p of added)if(!photos.includes(p))await DB.del('photos',p)});
 const box=document.getElementById('zph');
 const drawP=async()=>{box.innerHTML=photos.map((p,i)=>`<div class="ph"><img alt="" data-ph="${p}"><button type="button" class="rm" data-rmp="${i}" aria-label="Odebrat">×</button></div>`).join('')+`<label class="addph">+ Přidat fotky<input type="file" accept="image/*,.heic,.heif,image/heic,image/heif" multiple id="zpf"></label>`;await fillPhotos(box);
  document.getElementById('zpf').onchange=ev=>{const fs=[...ev.target.files];if(!fs.length)return;const run=(async()=>{if(!ex&&!dateTouched){const d0=await photoDate(fs[0]);if(d0&&d0<=today()){document.getElementById('zd').value=d0;document.getElementById('zdh').textContent='Datum jsme vzali z fotky.'}}toast('Ukládám fotky…');for(const f of fs){try{const b=await compress(f);const id='ph_'+uid();await DB.put('photos',id,b);photos.push(id);added.push(id)}catch(err){toast(err.message)}}drawP()})();const run2=run.finally(()=>{if(S.phBusy===run2)S.phBusy=null});S.phBusy=run2};
  box.querySelectorAll('[data-rmp]').forEach(b=>b.onclick=()=>{photos.splice(+b.dataset.rmp,1);drawP()})};
 let dateTouched=false;document.getElementById('zd').addEventListener('change',()=>dateTouched=true);
 PB.init();
 drawP();
 document.querySelectorAll('[data-zl]').forEach(b=>b.onclick=()=>{len=b.dataset.zl;document.querySelectorAll('[data-zl]').forEach(c=>c.classList.toggle('on',c===b));const p=document.querySelector('#zpts b');if(p)p.textContent=PTS[len]+' bodů'});
 document.querySelectorAll('[data-zt]').forEach(b=>b.onclick=()=>{const k=b.dataset.zt;tags=tags.includes(k)?tags.filter(x=>x!==k):[...tags,k];b.classList.toggle('on',tags.includes(k))});
 const sb=document.getElementById('zs');sb.onclick=ev=>{const b=ev.target.closest('[data-s]');if(!b)return;st=+b.dataset.s===st?0:+b.dataset.s;sb.querySelectorAll('button').forEach(k=>k.classList.toggle('on',+k.dataset.s===st))};
 document.getElementById('zsave').onclick=async()=>{if(S.phBusy){toast('Ještě ukládám fotky, chvilku…');try{await S.phBusy}catch(e){}}const n=document.getElementById('zn').value.trim();if(!n){toast('Napište, co se stalo');document.getElementById('zn').focus();return}
  const date=document.getElementById('zd').value||today(),vv=document.getElementById('zt').value.trim(),place=PB.text();yum=document.getElementById('zy').checked;
  const LZ=await PB.value();
  const idea=own?{c:len,n,sc:CATS[len][2]||'picnic',o:0,tags:[],place,kmv:0,q:'',yum:0}:{c:'z',n,sc:zScene(tags),o:0,tags:[],place,kmv:0,q:''};closeHook=null;const note=ex?ex.note||'':'';
  if(ex){/* mezitím mohla synchronizace nahradit zápis novým objektem: uložit do toho, který je teď v deníku */const cur=D.entries.find(k=>k.uid===ex.uid);const X=cur||ex;if(!cur)D.entries.push(X);const removed=(ex.photos||[]).filter(p=>!photos.includes(p));for(const p of removed)await DB.del('photos',p);Object.assign(X,{date,stars:s5(st),note,v:{...(X.v||{}),[ME()]:vv},yum:yum?1:0,photos:[...photos,...(X.photos||[]).filter(k=>!(ex.photos||[]).includes(k)&&!photos.includes(k))],tags:own?[]:tags,idea,loc:LZ,mt:now()});await save();closeL();render();toast(own?'Rande upraveno':'Zážitek upraven');return}
  const before=progress();const u=uid();const ne={uid:u,...(own?{}:{t:'z'}),id:(own?'or_':'z_')+u,date,stars:s5(st),note:'',v:{[ME()]:vv},yum:yum?1:0,quest:false,photos,tags:own?[]:tags,idea,loc:LZ,by:ME(),mt:now()};D.entries.push(ne);await save();closeL();S.selDay=date;render();buzz([15,70,25]);
  const after=progress();const nb=after.badges.filter(b=>!before.badges.includes(b)&&!(POPB&&POPB.has(b)));const from=Math.max(before.li,SEENL||0);
  if(nb.length||after.li>from)celebFlow({pts:entryPts(ne),from,to:Math.max(after.li,from),badges:nb,by:ne});else toast(`+${entryPts(ne)} bodů · ${lvl4().next?'do další úrovně zbývá '+lvl4().left:'nejvyšší úroveň'}`)}}

/* odznaky za zážitky */
const ztN=t=>cnt(EZ(),x=>(x.tags||[]).includes(t));
const dayRun=()=>{const s=[...new Set(ALL().map(e=>e.date))].sort();let b=0,r=0,prev=null;for(const d of s){r=prev&&(pd(d)-pd(prev))/864e5===1?r+1:1;b=Math.max(b,r);prev=d}return b};
const ZFLAG=()=>`<rect width="100" height="100" fill="#f6dcc8"/><path d="M0 78Q50 60 100 78V100H0Z" fill="#7cb66b"/><path d="M50 22V72" stroke="#6b4a2b" stroke-width="4" stroke-linecap="round"/><path d="M52 24H80L72 34L80 44H52Z" fill="#d0643c"/>${STAR5(64,34,5,'#ffd166')}<circle cx="50" cy="74" r="6" fill="#b98352"/>`;
const ZFAM=()=>`<rect width="100" height="100" fill="#f3e3c3"/><path d="M14 54L34 36L54 54V78H14Z" fill="#fff"/><path d="M10 56L34 33L58 56" stroke="#d0643c" stroke-width="5" fill="none" stroke-linejoin="round"/><rect x="28" y="62" width="12" height="16" fill="#b98352"/><path d="M52 60L70 44L88 60V80H52Z" fill="#fff"/><path d="M48 62L70 41L92 62" stroke="#2b6a45" stroke-width="5" fill="none" stroke-linejoin="round"/>${HEART(70,64,5,'#d6455d')}<path d="M0 80H100V100H0Z" fill="#7cb66b"/>`;
const ZFRI=()=>`<rect width="100" height="100" fill="#dcefcf"/><g transform="rotate(-14 38 56)"><path d="M28 34H48L46 74H30Z" fill="#fff6cf" stroke="#b98352" stroke-width="3"/><path d="M30 44H46" stroke="#e0b056" stroke-width="10"/></g><g transform="rotate(14 62 56)"><path d="M52 34H72L70 74H54Z" fill="#fff6cf" stroke="#b98352" stroke-width="3"/><path d="M54 44H70" stroke="#e0b056" stroke-width="10"/></g><path d="M44 24l3-8M50 22V13M56 24l-3-8" stroke="#d0643c" stroke-width="3" stroke-linecap="round"/>`;
const ZFUN=()=>`<rect width="100" height="100" fill="#ffe8a3"/><circle cx="50" cy="52" r="28" fill="#ffd166" stroke="#e0a43a" stroke-width="3"/><path d="M38 46q4-6 8 0M54 46q4-6 8 0" stroke="#6b4a2b" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M36 58Q50 76 64 58Z" fill="#6b4a2b"/><path d="M42 64Q50 70 58 64" fill="#d6455d"/>`;
const ZHOME=()=>`<rect width="100" height="100" fill="#f8ecdd"/><path d="M22 52L50 28L78 52V82H22Z" fill="#fff"/><path d="M16 54L50 24L84 54" stroke="#2b6a45" stroke-width="6" fill="none" stroke-linejoin="round"/><rect x="42" y="60" width="16" height="22" rx="2" fill="#b98352"/><rect x="28" y="58" width="10" height="10" fill="#ffe08a"/><rect x="62" y="58" width="10" height="10" fill="#ffe08a"/><path d="M66 18v12" stroke="#8f979c" stroke-width="6"/><path d="M68 12q4-4 0-8" stroke="#c3cbc4" stroke-width="2.4" fill="none"/>`;
const ZWEEK=()=>`<rect width="100" height="100" fill="#e3eef0"/><rect x="14" y="24" width="72" height="54" rx="8" fill="#fff"/><path d="M14 32a8 8 0 0 1 8-8h56a8 8 0 0 1 8 8v6H14Z" fill="#d0643c"/>${Array.from({length:7},(_,i)=>`<circle cx="${22+i*9.4}" cy="58" r="3.8" fill="#2b6a45"/>`).join('')}<path d="M20 70H80" stroke="#e0b056" stroke-width="3" stroke-linecap="round"/>`;
[['Kronikáři života','5 zážitků',()=>EZ().length>=5,()=>[EZ().length,5],'Kronikáři','b'],['Kronikáři života · stříbro','25 zážitků',()=>EZ().length>=25,()=>[EZ().length,25],'Kronikáři','s'],['Kronikáři života · zlato','100 zážitků',()=>EZ().length>=100,()=>[EZ().length,100],'Kronikáři','g'],
 ['Milníky','zážitek se štítkem Milník',()=>ztN('milnik')>=1,()=>[Math.min(1,ztN('milnik')),1],ZFLAG,''],
 ['Rodinná pohoda','3 zážitky s rodinou',()=>ztN('rodina')>=3,()=>[ztN('rodina'),3],ZFAM,''],
 ['S přáteli','3 zážitky s přáteli',()=>ztN('pratele')>=3,()=>[ztN('pratele'),3],ZFRI,''],
 ['Legrace','5 zážitků pro smích',()=>ztN('legrace')>=5,()=>[ztN('legrace'),5],ZFUN,''],
 ['Doma je dobře','5 zážitků doma',()=>ztN('doma')>=5,()=>[ztN('doma'),5],ZHOME,''],
 ['Týden v deníku','zápis 7 dní po sobě',()=>dayRun()>=7,()=>[dayRun(),7],ZWEEK,'']
].forEach(([n,g,t,p,art,tier])=>{const i=BADGES.length;BADGES.push(['medal',n,g,t]);BADGE_PROG.push(p);BADGE_ART.push(typeof art==='function'?art:BADGE_ART[bIdx(art)]);BADGE_TIER[i]=tier||''});

/* ---------- v3 vychytávky (14. 12. večer) ---------- */
/* skupiny odznaků */
const ZB=new Set(['Kronikáři života','Kronikáři života · stříbro','Kronikáři života · zlato','Milníky','Rodinná pohoda','S přáteli','Legrace','Doma je dobře','Týden v deníku']);
function bGroup(n){if(ZB.has(n))return 'z';if(/Valent|Vánoč|Silvestr|Celý rok|Čtyři|Jaro|Jarní|Léto|Letní|Podzim|Zim|Sníh|Advent/.test(n))return 't';
 if(/Hodink|Večerníč|Půlden|Celoden|Víkend|Noční|quest|Quest|zaváh|Cestovat|Vrchol|Kavár|Hradní|Pivovar|Výhled|Rytíř|zdraví|Vodníci|Jeskyň|Všude|Kolo|Spontán|Kuchaři|První|Ňamin|Fotograf/.test(n))return 'r';return 's'}
/* 5 odznaků, ke kterým máte nejblíž: obrázek vidět, lišta a kolik zbývá */
function nearBlock(){const c=[];BADGES.forEach((b,i)=>{if(!badgeShown(i)||b[3](E()))return;let p;try{p=BADGE_PROG[i](E())}catch(_){p=null}if(!p||!p[1])return;c.push({i,b,h:Math.min(p[0],p[1]),n:p[1],r:Math.min(p[0],p[1])/p[1]})});
 const top=c.sort((p,q)=>q.r-p.r||(p.n-p.h)-(q.n-q.h)).slice(0,5);if(!top.length)return '';
 return `<div class="secth" style="margin-top:24px"><b>Nejblíž k odznaku</b><span>ještě kousek</span></div><div class="near3">${top.map(o=>`<button class="nb3" data-badge="${o.i}"><span class="md">${medal(o.i,true,'')}</span><span class="tx"><b>${esc(o.b[1])}</b><small>${esc(o.b[2])}</small><span class="pb"><i style="width:${Math.round(o.r*100)}%"></i></span><em>${o.h} z ${o.n} · zbývá ${o.n-o.h}</em></span></button>`).join('')}</div>`}
/* proklik čísel v Úspěších */
function statList(k){const t={rande:['Všechna rande',E()],zaz:['Všechny zážitky',EZ()],km:['Rande s cestou',E().filter(x=>(x.idea.kmv||0)>0)],yum:['Rande s ňaminkou',E().filter(eYum)],quest:['Splněné side questy',E().filter(x=>x.quest)]}[k];if(!t)return;
 const a=[...t[1]].sort((p,q)=>q.date.localeCompare(p.date));
 layer(`<div class="small"><h2>${t[0]}</h2><p class="muted" style="margin:0 0 10px">${a.length} ${plural(a.length,'zápis','zápisy','zápisů')}${k==='km'?' · '+a.reduce((s,x)=>s+(x.idea.kmv||0),0)+' km':''}</p>${a.map(row3).join('')||'<p class="muted">Zatím nic.</p>'}<div class="center" style="margin-top:12px"><button class="btn g" data-a="close">Zavřít</button></div></div>`);fillPhotos(document.getElementById('layer'))}
/* reakce: srdíčko a komentář k zápisu toho druhého */
async function reactHeart(u){const e=D.entries.find(x=>x.uid===u);if(!e)return;const me=ME();e.rx=e.rx||{};const r=e.rx[me]=e.rx[me]||{};r.h=r.h?0:1;r.mt=now();e.mt=now();await save();buzz(12);closeL();entryDetail(u);if(r.h)toast('Srdíčko odesláno')}
async function reactNote(u,txt){const e=D.entries.find(x=>x.uid===u);if(!e)return;const me=ME();e.rx=e.rx||{};const r=e.rx[me]=e.rx[me]||{};r.c=txt.slice(0,200);r.mt=now();e.mt=now();await save();closeL();entryDetail(u);toast('Komentář uložen')}
const rxHtml=e=>{const me=ME(),o=OTHER(me),rx=e.rx||{},mine=rx[me]||{},their=rx[o]||{};
 return `<div class="rx3">${Object.entries(rx).filter(([w,r])=>r.h||r.c).map(([w,r])=>`<div class="rxi"><b>${w}</b>${r.h?' <span class="hrt">♥</span>':''}${r.c?`<span>„${esc(r.c)}“</span>`:''}</div>`).join('')}
 ${e.by&&e.by!==me?`<div class="rxa"><button class="btn ghost sm${mine.h?' on':''}" data-heart="${e.uid}">${mine.h?'♥ Odebrat srdíčko':'♡ Poslat srdíčko'}</button><input type="text" id="rxc" maxlength="200" placeholder="Napsat ${o} komentář…" value="${esc(mine.c||'')}"><button class="btn g sm" id="rxs" data-u="${e.uid}">Uložit</button></div>`:''}</div>`};
/* vzpomínka dne: zápis se stejným dnem v minulých letech (s fotkou přednostně) */
function memoryCard(){const t=today(),md=t.slice(5);const a=ALL().filter(x=>x.date.slice(5)===md&&x.date<t&&!(x.idea&&x.idea.c==='n')).sort((p,q)=>((q.photos||[]).length>0)-((p.photos||[]).length>0));const e=a[0];if(!e)return '';
 const yrs=+t.slice(0,4)-+e.date.slice(0,4),ph=(e.photos||[])[0];
 return `<button class="mem3" data-entry="${e.uid}">${ph?`<img alt="" data-ph="${ph}">`:`<span class="ms c-${isZ(e)?'z':e.idea.c}">${eImg(e)}</span>`}<span class="mt"><small>Vzpomínka dne · před ${yrs===1?'rokem':yrs+' lety'}</small><b>${esc(e.idea.n)}</b>${e.note?`<span>${esc(e.note)}</span>`:''}</span></button>`}
/* měsíční shrnutí: prvních 7 dní v měsíci karta za minulý měsíc */
function monthKey(off){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+off);return ymd(d).slice(0,7)}
function monthStats(k){const a=ALL().filter(x=>x.date.slice(0,7)===k&&!(x.idea&&x.idea.c==='n'));const r=a.filter(x=>!isZ(x)),z=a.filter(isZ);const ph=a.flatMap(x=>(x.photos||[]).map(p=>({p,s:x.stars||0}))).sort((p,q)=>q.s-p.s);return {a,r,z,y:cnt(r,eYum),ph,pts:a.reduce((s,x)=>s+entryPts(x),0),best:[...a].sort((p,q)=>(q.stars||0)-(p.stars||0))[0]}}
function monthCard(){const day=+today().slice(8);if(day>7&&!window.PROTO)return '';const k=monthKey(-1),m=monthStats(k);if(!m.a.length)return '';
 return `<button class="mon3" data-mon="${k}">${m.ph[0]?`<img alt="" data-ph="${m.ph[0].p}">`:''}<span class="mt"><small>Měsíc v číslech</small><b>${MONTHS[+k.slice(5)-1]} ${k.slice(0,4)}</b><span>${m.r.length} rande · ${m.z.length} ${plural(m.z.length,'zážitek','zážitky','zážitků')} · ${m.ph.length} fotek</span></span><span class="chv">›</span></button>`}
function monthSummary(k){const m=monthStats(k);
 layer(`<div class="small"><div class="ckick">Měsíc v číslech</div><h2>${MONTHS[+k.slice(5)-1]} ${k.slice(0,4)}</h2>
 ${m.ph[0]?`<div class="monph"><img alt="" data-ph="${m.ph[0].p}"></div>`:''}
 <div class="monst">${[[m.r.length,'rande'],[m.z.length,plural(m.z.length,'zážitek','zážitky','zážitků')],[m.y,'ňaminek'],[m.ph.length,'fotek'],[m.pts,'bodů']].map(([n,l])=>`<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>
 ${m.best?`<div class="sh3"><h3>Nejlepší zápis</h3></div>${row3(m.best)}`:''}<div class="sh3"><h3>Všechny zápisy</h3></div>${m.a.sort((p,q)=>p.date.localeCompare(q.date)).map(row3).join('')}
 <div class="center" style="margin-top:12px"><button class="btn g" data-a="close">Zavřít</button></div></div>`);fillPhotos(document.getElementById('layer'))}
/* datum z fotky (EXIF DateTimeOriginal u JPEG) */
async function photoDate(f){try{const b=new DataView(await f.slice(0,131072).arrayBuffer());if(b.getUint16(0)!==0xFFD8)throw 0;let o=2;
 while(o<b.byteLength-4){const m=b.getUint16(o),len=b.getUint16(o+2);if(m===0xFFE1&&b.getUint32(o+4)===0x45786966){const t=o+10,le=b.getUint16(t)===0x4949,g16=x=>b.getUint16(x,le),g32=x=>b.getUint32(x,le);
   const scan=ifd=>{const n=g16(t+ifd);for(let i=0;i<n;i++){const e=t+ifd+2+i*12,tag=g16(e);if(tag===0x8769)return scan(g32(e+8));if(tag===0x9003||tag===0x0132){let s='';const off=t+g32(e+8);for(let j=0;j<10;j++)s+=String.fromCharCode(b.getUint8(off+j));if(/^\d{4}:\d\d:\d\d$/.test(s))return s.replace(/:/g,'-')}}return null};
   const r=scan(g32(t+4));if(r)return r}o+=2+len}}catch(_){}
 return f.lastModified?ymd(new Date(f.lastModified)):null}
/* ---------- „Náš deník“: nová podoba aplikace (podle prototypu Náš deník, 15. 12. 2026) ----------
   Data zůstávají stejná: zápisy (rande i zážitky), fotky, odměny, odznaky, nastavení.
   Nové: věty obou (entry.v = {SKR,FKR}), týdenní cíl (D.goal), hlasování Chceme oba (D.votes), hlášení (D.fb). */
window.ND=1;
const NDP={book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h7M9 12h5"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
 heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
 heartF:'<path fill="currentColor" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
 chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>',
 star:'<path fill="currentColor" stroke="none" d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/>',
 chev:'<path d="M9 6l6 6-6 6"/>',chevL:'<path d="M15 6l-6 6 6 6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 flame:'<path d="M12 22c4 0 7-2.7 7-6.8 0-4.3-3.4-6.6-4.6-10.7-.2-.6-1-.8-1.4-.2C11.5 6.6 11 9 11 9S9.6 7.8 9.3 6.3c-.1-.6-.9-.8-1.3-.3C6.3 8.3 5 11.2 5 15.2 5 19.3 8 22 12 22z"/>',
 photo:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
 cam:'<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h2l1.5-2h6l1.5 2h2A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="3.5"/>',
 wheel:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/>',lib:'<rect x="3" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="7" height="16" rx="2"/>',
 gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 7.5 4 9 8 12 8zM12 8s1.5-5 4.5-4S15 8 12 8z"/>',
 road:'<path d="M5 21L9 3M19 21L15 3M12 6v2M12 11v2M12 16v2"/>',cup:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 6h3a3 3 0 0 1-3 4M7 6H4a3 3 0 0 0 3 4"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',cloud:'<path d="M7 18a5 5 0 1 1 1.2-9.9A6 6 0 0 1 19.5 11 3.5 3.5 0 0 1 18 18z"/>',
 dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',ul:'<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
 pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 shuffle:'<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
 bug:'<rect x="7" y="8" width="10" height="12" rx="5"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8M3 13h4M17 13h4M4 8l3 2M20 8l-3 2M4 19l3-2M20 19l-3-2M12 12v6"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',logout:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L20 3M16 7l3 3M14 9l2 2"/>',sync:'<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3"/>',pin:'<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
 back:'<path d="M15 6l-6 6 6 6"/>'};
const ic4=(k,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NDP[k]||''}</svg>`;
const stars4=n=>`<span class="stars" aria-label="${n} ze 3 hvězdiček">${[0,1,2].map(i=>ic4('star',i<n?'':'off')).join('')}</span>`;
const WH=['SKR','FKR'];
const voiceOf=(e,w)=>(e.v&&e.v[w])||'';
const LENN=c=>(CATS[c]||['Rande'])[0];
const tagLab=e=>isZ(e)?'Zážitek':`Rande · ${LENN(e.idea.c)}`;
/* fotky v kartě příběhu: 1 fotka vyšší, 2 vedle sebe, 3 a víc jako mozaika (velká + dvě menší, +N) */
const ePics=e=>{const ph=e.photos||[];if(!ph.length)return ePic(e);const im=k=>`<img alt="" data-ph="${k}">`;
 if(ph.length===1)return `<div class="pg pg1">${im(ph[0])}</div>`;
 if(ph.length===2)return `<div class="pg pg2">${im(ph[0])}${im(ph[1])}</div>`;
 return `<div class="pg pg3">${im(ph[0])}${im(ph[1])}<div class="pl3">${im(ph[2])}${ph.length>3?`<b>+${ph.length-3}</b>`:''}</div></div>`};
const ePic=e=>{const p=(e.photos||[])[0];return p?`<img alt="" data-ph="${p}">`:(isZ(e)?sceneOf({own:1,sc:zScene(e.tags),c:'z',n:e.idea.n,id:e.uid}):sceneOf(e.idea))};
const hearts=e=>WH.filter(w=>e.rx&&e.rx[w]&&e.rx[w].h);
const comments=e=>WH.filter(w=>e.rx&&e.rx[w]&&e.rx[w].c).map(w=>({w,c:e.rx[w].c}));
const ndPlace=e=>(e.loc&&e.loc.place)||e.idea.place||'';

/* ---------- týdenní cíl a série (rande i zážitky) ---------- */
const wkNo=d=>Math.floor(Math.round((pd(d)-pd('2024-01-01'))/864e5)/7);
function goalInfo(){const g=D.goal||1,cur=wkNo(today()),by={};ALL().forEach(e=>{const w=wkNo(e.date);by[w]=(by[w]||0)+1});
 const done=by[cur]||0;let n=0,w=done>=g?cur:cur-1;while((by[w]||0)>=g){n++;w--}return {g,done,streak:n,ok:done>=g}}

/* ---------- body a úroveň v hlavičce ---------- */
function lvl4(){const p=points(),i=lvIdx(p),nx=LVL[i+1];return {n:i+1,name:LVL[i][1],p,from:LVL[i][0],to:nx?nx[0]:LVL[i][0],next:nx?nx[1]:null,left:nx?nx[0]-p:0,pc:nx?(p-LVL[i][0])/(nx[0]-LVL[i][0]):1}}
function lvlBar(){const L=lvl4();return `<button class="lvbar" data-tab="spolu" aria-label="Úroveň ${L.n}, ${L.p} bodů"><span class="lvn">${L.n}</span><span class="lvt"><span class="lvr"><b>${esc(L.name)}</b><em>${L.p.toLocaleString('cs')} bodů</em></span><span class="lvb"><i style="width:${Math.round(L.pc*100)}%"></i></span><span class="lvs">${L.next?`Ještě <b>${L.left} ${plural(L.left,'bod','body','bodů')}</b> do úrovně ${L.n+1}`:'Nejvyšší úroveň'}</span></span><span class="chev">${ic4('chev')}</span></button>`}
function hdeco4(){const sp=window.SCENES.spr;let t='';[[8,62,34],[30,70,46],[52,64,30],[300,66,40],[322,72,54],[346,62,34],[370,70,44],[392,66,30]].forEach(([x,y,h])=>t+=sp(x,y+40,h,'inherit'));
 return `<svg class="hdeco" viewBox="0 0 400 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" style="stroke:var(--topo,rgba(246,239,224,.07))" stroke-width="1.2"><path d="M-10 30 Q80 10 160 34 T330 26 T420 40"/><path d="M-10 48 Q90 28 170 52 T330 46 T420 58"/><path d="M-10 66 Q100 48 180 70 T330 66 T420 76"/><path d="M220 8 q30-8 60 6 t60 0"/></g><g style="fill:var(--spr,rgba(0,0,0,.28))">${t}</g></svg>`}
function ndHero(){const t=S.tab;
 if(t==='denik'){const ck=coverKey(),un=newsItems().filter(newsUnread).length;
  return `${hdeco4()}<div class="heroin"><div class="hrow"><button class="av" data-a="cover" aria-label="Společná fotka">${ck?`<img alt="" data-ph="${ck}">`:sceneOf({own:1,sc:'cabin',c:'w',n:'av',id:'av'})}</button><div style="flex:1;min-width:0"><h1>Výpravy<small>SKR<span class="amp">&amp;</span>FKR</small></h1><div class="sub">Náš deník · ${ALL().length} ${plural(ALL().length,'zápis','zápisy','zápisů')}</div></div><button class="ibtn" data-a="news" aria-label="Novinky">${ic4('bell')}${un?'<span class="dot"></span>':''}</button></div>${lvlBar()}</div>`}
 if(t==='vypravy'){if(S.lib||S.cat)return `${hdeco4()}<div class="heroin"><div class="hrow"><button class="ibtn" data-a="home" aria-label="Zpět">${ic4('back')}</button><div style="flex:1;min-width:0"><h1>${S.lib?'Knihovna nápadů':esc(CATS[S.cat][0])}</h1><div class="sub">${S.lib?allIdeas().length+' nápadů':esc(CATS[S.cat][1])}</div></div></div></div>`;
  return `${hdeco4()}<div class="heroin"><h1>Kam vyrazíme?</h1><div class="sub">Když nevíte, appka poradí</div></div>`}
 if(t==='spolu')return `${hdeco4()}<div class="heroin"><h1>Spolu</h1><div class="sub">Jak se vám daří ${{'4t':'za 4 týdny','6m':'za 6 měsíců','r':'za rok '+today().slice(0,4)}[S.per||'6m']}</div></div>`;
 return `${hdeco4()}<div class="heroin"><h1>Nastavení</h1><div class="sub">Výpravy SKR&amp;FKR</div></div>`}
function ndNav(){const it=[['denik','book','Deník'],['vypravy','spark','Nápady'],['plus','plus','Zapsat'],['spolu','chart','Spolu'],['nast','gear','Nastavení']];
 return it.map(([k,i,l])=>k==='plus'?`<button class="plus" data-a="add" aria-label="Zapsat"><span class="pi">${ic4(i)}</span>${l}</button>`:`<button class="${S.tab===k?'on':''}" data-tab="${k}" ${S.tab===k?'aria-current="page"':''}><span class="pi">${ic4(i)}</span>${l}</button>`).join('')}

/* ---------- DENÍK ---------- */
function weekCard(){const G=goalInfo(),C=2*Math.PI*26,pc=Math.min(G.done/G.g,1);const wd=['Po','Út','St','Čt','Pá','So','Ne'],wk=weekDays(),t=today();
 return `<button class="card week" data-a="goal"><div class="ring"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="none" stroke="var(--panel)" stroke-width="7"/>${pc?`<circle cx="32" cy="32" r="26" fill="none" stroke="var(--g2)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C*pc} ${C}"/>`:''}</svg><b>${G.ok?ic4('check'):G.done+'/'+G.g}</b></div>
 <div class="wk"><div class="t">${G.ok?'Týdenní cíl splněný':G.done?`Ještě ${G.g-G.done} do cíle`:'Tento týden zatím nic'}</div><div class="s">${ic4('flame')} ${G.ok?`${G.streak} ${plural(G.streak,'týden','týdny','týdnů')} v řadě`:G.streak?`Série ${G.streak} ${plural(G.streak,'týden','týdny','týdnů')}, ať nespadne`:`Cíl: ${G.g} ${plural(G.g,'zápis','zápisy','zápisů')} týdně`}</div>
 <div class="days">${wk.map((d,i)=>{const a=ALL().filter(x=>x.date===d);const c=a.some(x=>!isZ(x))?'r':a.length?'z':'';return `<i class="${d===t?'today':''}"><u class="${c}"></u>${wd[i]}</i>`}).join('')}</div></div></button>`}
function entCard(e){const vs=WH.map(w=>{const v=voiceOf(e,w);return v?`<div class="vc"><span class="who ${w[0]}">${w}</span><span>${esc(v)}</span></div>`:''}).join('');const me=ME(),hs=hearts(e),cs=comments(e),np=(e.photos||[]).length;
 const miss=!voiceOf(e,me)&&!(e.note&&!e.v)?`<div class="vc miss"><span class="who ${me[0]}">${me}</span><span>Doplň svoji větu</span></div>`:'';
 return `<button class="card ent" data-entry="${e.uid}"><div class="pic c-${isZ(e)?'z':e.idea.c}${(e.photos||[]).length?' hasph':''}">${ePics(e)}<span class="tag ${isZ(e)?'z':'r'}">${tagLab(e)}</span>${e.stars?stars4(s3(e.stars)):''}</div>
 <div class="bd"><div class="ti">${esc(e.idea.n)}</div><div class="meta">${fd(e.date)}${ndPlace(e)?' · '+esc(ndPlace(e)):''}</div>${e.note?`<div class="onote">${esc(e.note)}</div>`:''}<div class="voices">${vs}${miss}</div>
 <div class="ft"><span class="${hs.length?'lv':''}">${ic4(hs.length?'heartF':'heart')}${hs.length||''}</span><span>${ic4('chat')}${cs.length||''}</span><span>${ic4('photo')}${np}</span>${!isZ(e)&&e.idea.q?`<span>${ic4(e.quest?'check':'x')}quest</span>`:''}</div></div></button>`}
function memCard(){const t=today(),md=t.slice(5);const e=ALL().filter(x=>x.date.slice(5)===md&&x.date<t&&!(x.idea&&x.idea.c==='n')).sort((p,q)=>((q.photos||[]).length>0)-((p.photos||[]).length>0))[0];if(!e)return '';const y=+t.slice(0,4)-+e.date.slice(0,4);
 return `<button class="mem" data-entry="${e.uid}"><div class="th c-${isZ(e)?'z':e.idea.c}">${ePic(e)}</div><div><div class="k">Vzpomínka dne</div><div class="n">${esc(e.idea.n)}</div><div class="s">Před ${y===1?'rokem':y+' lety'}, ${fd(e.date)}</div></div><span class="chev" style="margin-left:auto;color:var(--terraT)">${ic4('chev')}</span></button>`}
function feed4(){const all=[...ALL()].sort((p,q)=>q.date.localeCompare(p.date)||(q.mt||0)-(p.mt||0));if(!all.length)return memCard()+`<div class="card empty4"><span class="eill">${scene('books','p',0,1,'empty-feed')}</span><b>Deník je zatím prázdný</b><span>Zapište první rande nebo zážitek tlačítkem Zapsat.</span></div>`;
 let h=memCard(),m='';all.forEach(e=>{const k=e.date.slice(0,7);if(k!==m){m=k;const n=all.filter(x=>x.date.slice(0,7)===k),r=n.filter(x=>!isZ(x)).length,z=n.length-r;h+=`<div class="mh"><b>${MONTHS[+k.slice(5)-1]} ${k.slice(0,4)}</b><span>${r} rande${z?` · ${z} ${plural(z,'zážitek','zážitky','zážitků')}`:''}</span></div>`}h+=entCard(e)});return h}
function cal4(){if(!S.month){const n=new Date();S.month=[n.getFullYear(),n.getMonth()]}const [y,m]=S.month,first=new Date(y,m,1),days=new Date(y,m+1,0).getDate(),off=(first.getDay()+6)%7,t=today();
 const mk=d=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
 let g=['Po','Út','St','Čt','Pá','So','Ne'].map(d=>`<div class="dn">${d}</div>`).join('')+'<span class="d e"></span>'.repeat(off);
 for(let d=1;d<=days;d++){const k=mk(d),a=ALL().filter(x=>x.date===k),c=a.some(x=>!isZ(x))?'r':a.length?'z':'',noc=a.length&&a.every(x=>x.idea&&x.idea.c==='n');g+=`<button class="d ${c}${noc?' n':''} ${k===t?'t':''}" ${a.length?`data-cday="${k}"`:''} aria-label="${d}. ${MONTHS[m]}${a.length?', '+a.length+' '+plural(a.length,'zápis','zápisy','zápisů'):''}">${d}</button>`}
 const mc=ALL().filter(x=>x.date.slice(0,7)===mk(1).slice(0,7)).length;
 return `<div class="card cal"><div class="calh"><button data-a="prev" aria-label="Předchozí měsíc">${ic4('chevL')}</button><b>${MONTHS[m]} ${y}${mc?` <small>· ${mc}</small>`:''}</b><button data-a="next" aria-label="Další měsíc">${ic4('chev')}</button></div><div class="cg">${g}</div>
 <div class="leg"><span><i style="background:var(--g2)"></i>Rande</span><span><i style="background:var(--terra)"></i>Zážitek</span>${showNoc()?'<span><i style="background:var(--wine,#9b2335)"></i>Na noc</span>':''}<span><i style="box-shadow:inset 0 0 0 2px var(--gold)"></i>Dnes</span></div></div>`}
function dayList(k){const a=ALL().filter(x=>x.date===k);if(a.length===1){entryDetail(a[0].uid);return}layer(`<div class="small nd4"><h2>${dayName(k)}</h2>${a.map(entCard).join('')}</div>`);fillPhotos(document.getElementById('layer'))}
function vDenik4(){const v=['pribeh','kal','mapa','foto'].includes(S.dv4)?S.dv4:'pribeh';
 const act=D.active.map(a=>({a,x:byId(a.id)||a.idea})).filter(o=>o.x);
 return `<div class="d2"><div class="d2l"><div class="sec">${weekCard()}</div>
 ${act.length?`<div class="sec" style="margin-top:12px">${act.map(({a,x})=>`<div class="card act"><button class="th c-${x.c}" data-act="${esc(a.id)}" aria-label="${esc(x.n)}">${sceneSq(x)}</button><button class="tx" data-act="${esc(a.id)}"><div class="meta" style="margin:0 0 2px;font-weight:900;color:var(--g)">Právě plníte · ${LENN(x.c)}</div><div class="n">${esc(x.n)}</div>${x.q?`<div class="q">${ic4('star')}<span>${esc(x.q)}</span></div>`:''}</button><button class="btn pri sm" data-done="${esc(a.id)}">Hotovo</button></div>`).join('')}</div>`:''}
 <div class="sec" style="margin-top:12px"><button class="ask ask1" data-tab="vypravy"><span class="ic">${ic4('spark')}</span><span><div class="t">Nevíte, kam vyrazit?</div><div class="s">Poradíme podle času a počasí</div></span><span class="chev">${ic4('chev')}</span></button></div></div>
 <div class="d2r"><div class="sec d2tabs" style="margin-top:22px"><div class="seg" role="tablist">${[['pribeh','Příběh'],['kal','Kalendář'],['mapa','Mapa'],['foto','Fotky']].map(([k,l])=>`<button role="tab" aria-selected="${v===k}" class="${v===k?'on':''}" data-dv4="${k}">${l}</button>`).join('')}</div>
 <div style="margin-top:14px">${v==='pribeh'?feed4():v==='kal'?cal4():v==='mapa'?`<div class="card map4 keep"><div id="map"></div></div><div class="leg mleg"><span><i style="background:var(--g2)"></i>Rande</span><span><i style="background:var(--terra)"></i>Zážitek</span>${showNoc()?'<span><i style="background:var(--wine,#9b2335)"></i>Na noc</span>':''}</div><div id="nolocbar" class="keep"></div><div class="mappop keep" id="pop"><p class="mnote">Ťukněte na bodík a otevře se vzpomínka. Číslo = víc vzpomínek na jednom místě, barva podle té poslední.</p></div>`:`<div class="gwrap4 keep">${vGalerie()}</div>`}</div></div></div></div>`}

/* ---------- detail zápisu (rande i zážitek) ---------- */
function entryDetail4(u){const e=D.entries.find(x=>x.uid===u);if(!e)return;const me=ME(),mine=hearts(e).includes(me),np=(e.photos||[]).length,cs=comments(e),myc=(e.rx&&e.rx[me]&&e.rx[me].c)||'';
 const vs=WH.map(w=>{const v=voiceOf(e,w);if(w===me)return `<div class="bub b${w[0]} mine"><b>${w} · tvoje věta</b><div class="cm"><input class="inp" id="myv" maxlength="200" placeholder="Co ti z toho zůstane v hlavě?" value="${esc(v)}"><button class="btn pri sm" id="myvs">${v?'Upravit':'Uložit'}</button></div></div>`;
  return v?`<div class="bub b${w[0]}"><b>${w}</b>${esc(v)}</div>`:`<div class="bub b${w[0]} miss"><b>${w} · ještě nenapsal${w==='SKR'?'a':''}</b>Svoji větu připíše u sebe.</div>`}).join('');
 const L=eLoc(e);
 layer(`<div class="small nd4 ed4"><div class="dpic c-${isZ(e)?'z':e.idea.c}" ${np?'data-a="ephotos"':''}>${ePic(e)}<span class="tag ${isZ(e)?'z':'r'}">${tagLab(e)}</span>${np>1?`<span class="phn">${ic4('photo')}${np}</span>`:''}</div>
 <div class="dt">${esc(e.idea.n)}</div><div class="meta">${fd(e.date)}${ndPlace(e)?' · '+esc(ndPlace(e)):''}${e.by?` · zapsal${e.by==='SKR'?'a':''} ${e.by}`:''}</div>
 <div class="pl">${e.stars?stars4(s3(e.stars)):''}${(e.tags||[]).map(k=>{const z=ZTAGS.find(q=>q[0]===k);return z?`<span>${z[1]}</span>`:''}).join('')}${eYum(e)?'<span>Ňaminka</span>':''}</div>
 ${e.note?`<div class="onote">${esc(e.note)}</div>`:''}

 ${!isZ(e)&&e.idea.q?`<div class="qbox ${e.quest?'ok':''}">${ic4(e.quest?'check':'x')}<span>Side quest ${e.quest?'splněný':'nesplněný'}: ${esc(e.idea.q)}</span></div>`:''}
 <div class="react">${np?`<button class="hb" data-a="ephotos">${ic4('photo')}${np} ${plural(np,'fotka','fotky','fotek')}</button>`:''}${L&&L.lat?`<a class="hb" href="https://mapy.com/?q=${L.lat},${L.lon}" target="_blank" rel="noopener">${ic4('pin')}Mapa</a>`:''}</div>
 <div class="talk">${vs}${cs.filter(c=>c.w!==me).map(c=>`<div class="bub b${c.w[0]} cmt"><b>${c.w} · komentář</b>„${esc(c.c)}“</div>`).join('')}
 <div class="rxrow"><button class="hb2 ${mine?'on':''}" data-heart="${e.uid}" aria-label="Srdíčko">${ic4(mine?'heartF':'heart')}${hearts(e).length?`<span>${hearts(e).length}</span>`:''}</button><input class="inp" id="rxc" maxlength="200" placeholder="Napsat komentář…" aria-label="Komentář" value="${esc(myc)}"><button class="btn pri sm" id="rxs">${myc?'Upravit':'Poslat'}</button></div>
 ${hearts(e).length?`<div class="hnote">${ic4('heartF')} Srdíčko od ${hearts(e).join(' a ')}</div>`:''}</div>
 <div class="acts"><button class="btn sec2" data-editentry="${e.uid}">${ic4('pen')}Upravit</button><button class="btn sec2 dng" data-delentry="${e.uid}">${ic4('trash')}Smazat</button></div></div>`);
 fillPhotos(document.getElementById('layer'));
 document.getElementById('myvs').onclick=async()=>{e.v={...(e.v||{}),[me]:document.getElementById('myv').value.trim()};e.mt=now();await save();render();entryDetail4(u);toast('Věta uložena')};
 document.getElementById('rxs').onclick=()=>reactNote(u,document.getElementById('rxc').value.trim());
 document.querySelectorAll('#layer [data-a="ephotos"]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();openViewer(e.photos.map(p=>({p,e})),0,true)})}

/* ---------- zápis přes ＋ : rande nebo zážitek ---------- */
function addSheet(){const act=D.active.map(a=>({a,x:byId(a.id)||a.idea})).filter(o=>o.x);
 /* 3.6: rande = nápad z appky (i vlastní nápad z Nastavení), zážitek = co jste vymysleli sami */
 layer(`<div class="small nd4 addsh"><h2>Co chcete zapsat?</h2><div class="typ2">
 <button class="tcard r" data-a="pickr"><span class="th">${SCENES.scene('walk','p',0,1,'add-r')}</span><span class="tt"><b>Rande z appky</b><small>Nápad, který vám appka doporučila</small><em>rande · body podle délky</em></span></button>
 <button class="tcard z" data-a="zadd"><span class="th">${SCENES.scene('photo','z',0,1,'add-z')}</span><span class="tt"><b>Zážitek</b><small>Něco, co jste vymysleli a zažili sami</small><em>zážitek · ${PTS.z} bodů</em></span></button></div>
 ${act.length?`<label class="fl">Právě plníte – rovnou zapsat</label>${act.map(({a,x})=>`<button class="arow" data-done="${esc(a.id)}"><span class="th c-${x.c}">${sceneSq(x)}</span><span class="tt"><b>${esc(x.n)}</b><small>${LENN(x.c)} · +${ideaPts(x)} b.${x.q?' · quest +'+QPTS:''}</small></span><span class="hb">Splněno</span></button>`).join('')}`:''}
 <button class="arow" data-a="pickr"><span class="th ico">${ic('search')}</span><span class="tt"><b>Jiné rande z appky</b><small>Vyhledat v nápadech (i vašich vlastních)</small></span><span class="chev">${ic4('chev')}</span></button></div>`)}
/* výběr nápadu, který jste splnili (bez rozběhnutí) */
function pickRande(){const done=doneSet();const all=allIdeas().filter(x=>x.c!=='n'||showNoc());
 const row=x=>`<button class="arow" data-pick="${esc(x.id)}"><span class="th c-${x.c}">${sceneSq(x)}</span><span class="tt"><b>${esc(x.n)}</b><small>${LENN(x.c)} · +${ideaPts(x)} b.${done.has(String(x.id))?' · už jste zažili':''}${x.own?' · váš nápad':''}</small></span></button>`;
 layer(`<div class="small nd4 addsh"><h2>Které rande jste zažili?</h2><div class="pbin">${ic('search')}<input type="text" id="prq" placeholder="Hledat podle názvu nebo místa" autocomplete="off"></div><div id="prl" class="prl"></div></div>`);
 const q=document.getElementById('prq'),l=document.getElementById('prl');
 const draw=()=>{const t=norm(q.value.trim());const arr=t?all.filter(x=>norm(x.n+' '+(x.place||'')).includes(t)):all.slice().sort((a,b)=>(done.has(String(a.id))?1:0)-(done.has(String(b.id))?1:0));l.innerHTML=arr.slice(0,40).map(row).join('')||'<p class="muted" style="padding:8px 4px">Nic takového mezi nápady není. Vymysleli jste to sami? Zapište to jako zážitek.</p>'};
 q.oninput=draw;draw();l.onclick=ev=>{const b=ev.target.closest('[data-pick]');if(!b)return;const id=b.dataset.pick;closeL();setTimeout(()=>entryForm({id}),120)}}
/* vlastní rande bez nápadu: formulář zážitku s volbou délky */
function ownRande(){zForm({own:1})}

/* ---------- NÁPADY ---------- */
const SEASON4=()=>{const m=new Date().getMonth()+1;return m===12||m<=2?'z':m<=5?'j':m<=8?'l':'p'};
const LIKE4={cafe:'kavárny',river:'procházky u vody',cook:'vaření',homepicnic:'piknik doma',talk:'povídání',games:'hry',movie:'filmy',bake:'pečení',wine:'víno',blind:'degustace',cabin:'chaty',spa:'wellness',lookout:'výhledy',beer:'pivo',letter:'psaní dopisů',paint:'tvoření',theatre:'kulturu',castle:'hrady',forest:'les',town:'města'};
function ctx4(){const d=new Date(),h=d.getHours(),wd=d.getDay(),we=wd===0||wd===6;const part=h<11?'ráno':h<17?'odpoledne':'večer';
 return {cs:h>=17||h<7?['v','h']:we?['p','d','h']:['h','v'],label:`${['V neděli','V pondělí','V úterý','Ve středu','Ve čtvrtek','V pátek','V sobotu'][wd]} ${part}`,part,we}}
const okIdea=x=>fits(x)&&(!x.s||x.s.includes(SEASON4()))&&!doneSet().has(String(x.id))&&x.c!=='n';
function recommend4(n=3){const c=ctx4(),liked=Object.entries(PREF||{}).filter(([k,v])=>v.avg>=4).map(([k])=>k);
 const pool=allIdeas().filter(x=>c.cs.includes(x.c)&&okIdea(x)&&!(c.part==='večer'&&x.o===1&&x.c!=='v'));
 const sc=x=>(liked.includes(kindOf?kindOf(x):x.sc)?2:0)+(c.cs[0]===x.c?1:0)+(x.o===0&&SEASON4()==='z'?.6:0)+Math.random()*1.4;
 return pool.map(x=>[sc(x),x]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(a=>a[1])}
function why4(x){const c=ctx4();let t=c.label;if(SEASON4()==='z'&&x.o===0)t+=' a venku je zima, tak radši v teple';else if(x.o===1)t+=' a hodí se ven';t+='.';
 const k=x.sc;if(PREF&&PREF[kindOf?kindOf(x):k]&&PREF[kindOf?kindOf(x):k].avg>=4&&LIKE4[k])t+=` A ${LIKE4[k]} hodnotíte vysoko.`;if(x.p===0)t+=' Navíc je to zdarma.';return t}
let REC4=null;
function moodOk(x){const m=S.mood4;if(!m||!m.size)return true;
 const rom=['wine','spa','letter','talk','night','movie','homepicnic','river','lookout'].includes(x.sc),adv=['cave','rocks','mountains','tent','boat','bike','castle'].includes(x.sc)||x.e===3,chill=x.e===1,yum=x.yum||['cafe','cook','bake','beer','pub','wine','blind'].includes(x.sc)||(x.tags||[]).some(t=>['jidlo','kava','vino','pivo','vareni','degustace'].includes(t));
 return (m.has('rom')&&rom)||(m.has('adv')&&adv)||(m.has('chill')&&chill)||(m.has('yum')&&yum)}
function picked4(){return allIdeas().filter(x=>(!S.len4||x.c===S.len4)&&fits(x)&&(!S.free4||x.p===0)&&(!x.s||x.s.includes(SEASON4()))&&moodOk(x)&&!doneSet().has(String(x.id))&&(x.c!=='n'||(S.len4==='n'&&showNoc())))}
const iRow4=x=>`<button class="card ires" data-idea="${esc(x.id)}"><div class="th c-${x.c}">${sceneSq(x)}</div><div style="min-width:0"><div class="n">${esc(x.n)}</div><div class="d">${esc(x.d||'')}</div><div class="m">${LENN(x.c)} · ${PRICE[x.p]||''} · +${ideaPts(x)} b.</div></div></button>`;
/* Chceme oba: každý hlasuje sám, shoda = oba chtějí */
const votes=w=>(D.votes&&D.votes[w])||{};
const matches=()=>allIdeas().filter(x=>votes('SKR')[x.id]===1&&votes('FKR')[x.id]===1&&!doneSet().has(String(x.id)));
const waitingMe=()=>{const me=ME(),o=votes(OTHER(me)),m=votes(me);return Object.keys(o).filter(id=>!(id in m)).length};
function vNapady4(){const c=ctx4(),res=picked4(),M=matches(),wm=waitingMe(),o=OTHER(ME());
 const lens=Object.entries(CATS).filter(([k])=>k!=='z'&&(k!=='n'||showNoc())&&(loc()!=='cz'||['d','w','n'].includes(k)));
 return `<div class="sec"><button class="now" data-a="now"><div class="nowim">${scene('walk','p',0,0,'now-'+c.label)}</div>
 <div class="in"><div class="k">${c.label}</div><div class="t">Máme čas teď</div><div class="s">Jeden tip šitý na dnešek a dva záložní</div><span class="cta">${ic4('spark')}Poraďte nám</span></div></button></div>
 <div class="sec"><div class="h2"><h2>Chceme oba</h2><button class="more" data-a="vote">Hlasovat</button></div>
 <button class="card vote" data-a="vote"><span class="ic">${ic4('heart')}</span><span><div class="t">${M.length?`${M.length} ${plural(M.length,'shoda','shody','shod')}`:'Zatím žádná shoda'}${wm?` · ${o} čeká na tvůj hlas`:''}</div><div class="s">Každý tajně ohodnotí nápady. Ukážou se jen ty, které chcete oba.</div></span></button>
 ${M.length?`<div class="hs" style="margin-top:10px">${M.map(x=>`<button class="card mt" data-idea="${esc(x.id)}"><div class="p c-${x.c}">${sceneSq(x)}<span class="both">${ic4('heartF')}Oba</span></div><div class="b"><div class="n">${esc(x.n)}</div><div class="m">${LENN(x.c)}</div></div></button>`).join('')}</div>`:''}</div>
 <div class="sec"><div class="h2"><h2>Vybrat sami</h2></div><div class="card pick">
 <div class="lab">Odkud</div><div class="seg">${Object.entries(BASES).map(([k,b])=>`<button class="${loc()===k?'on':''}" data-loc="${k}">${esc(b.n)}</button>`).join('')}</div>
 <div class="lab">Kolik máte času</div><div class="chips">${lens.map(([k,v])=>`<button class="chip ${S.len4===k?'on':''}" data-len4="${k}"><span class="sw t-${k}"></span>${esc(v[0])}</button>`).join('')}</div>
 <div class="lab">Na co máte chuť</div><div class="chips">${[['rom','Romantika'],['adv','Dobrodružství'],['chill','Pohoda'],['yum','Ňaminky']].map(([k,l])=>`<button class="chip ${S.mood4&&S.mood4.has(k)?'on':''}" data-mood4="${k}">${l}</button>`).join('')}<button class="chip ${S.free4?'on':''}" data-a="free4">Jen zdarma</button></div></div>
 <div class="mh"><b>${res.length} ${plural(res.length,'nápad','nápady','nápadů')}</b><span>${S.len4||(S.mood4&&S.mood4.size)||S.free4?'podle výběru':'všechny pro tuto sezónu'}</span></div>
 ${res.slice(0,5).map(iRow4).join('')}${res.length>5?`<button class="btn sec2 wide" data-a="all4">Zobrazit všech ${res.length}</button>`:''}</div>
 <div class="sec"><div class="row2"><button class="card tool" data-a="wheelhome"><span class="ic">${ic4('wheel')}</span><span>Kolo štěstí<small>Ať rozhodne náhoda</small></span></button><button class="card tool" data-a="lib"><span class="ic">${ic4('lib')}</span><span>Knihovna<small>${allIdeas().length} nápadů</small></span></button></div></div>`}
function openNow(){REC4=recommend4(3);if(!REC4.length){toast('Teď nemám tip, zkuste Vybrat sami');return}const x=REC4[0],alt=REC4.slice(1);
 layer(`<div class="small nd4"><div class="dpic c-${x.c}">${sceneOf(x)}</div><div class="ckick" style="text-align:left">Tip na dnešek</div><div class="dt">${esc(x.n)}</div>
 <div class="pl"><span>${LENN(x.c)}</span><span>${PRICE[x.p]||''}</span><span>${x.o?'Venku':'Uvnitř'}</span><span class="pt">+${ideaPts(x)} b. · quest +${QPTS}</span></div>
 <div class="why">${ic4('spark')}<span><b>Proč tenhle:</b> ${why4(x)}</span></div>${x.d?`<div class="desc">${esc(x.d)}</div>`:''}
 <div class="acts"><button class="btn sec2" data-a="now">${ic4('shuffle')}Jiný tip</button><button class="btn sec2" data-idea="${esc(x.id)}">Detail</button><button class="btn pri" data-start="${esc(x.id)}">Jdeme do toho</button></div>
 ${alt.length?`<div class="alt"><div class="lab">Nebo radši</div>${alt.map(iRow4).join('')}</div>`:''}</div>`)}
let VQ=[];
function openVote(){const me=ME(),mv=votes(me),ov=votes(OTHER(me));
 if(!VQ.length){const pool=allIdeas().filter(x=>!(x.id in mv)&&okIdea(x));VQ=[...pool.filter(x=>x.id in ov),...pool.filter(x=>!(x.id in ov)).sort(()=>Math.random()-.5)].slice(0,12)}
 const x=VQ[0];if(!x){layer(`<div class="small nd4"><h2>Chceme oba</h2><div class="match"><div class="dt">Hotovo</div><div class="meta">Až ${OTHER(me)} přidá další hlasy, ukážou se nové shody.</div></div></div>`);return}
 layer(`<div class="small nd4"><h2>Chceme oba</h2><div class="meta" style="text-align:center;margin-bottom:8px">${OTHER(me)} už ohodnotil${OTHER(me)==='SKR'?'a':''} ${Object.keys(ov).length} ${plural(Object.keys(ov).length,'nápad','nápady','nápadů')}. Kdo co chce, uvidíte jen u shody.</div>
 <div class="card vcard"><div class="p c-${x.c}">${sceneOf(x)}</div><div class="b"><div class="dt" style="margin:0 0 4px;font-size:20px">${esc(x.n)}</div><div class="meta">${LENN(x.c)} · ${PRICE[x.p]||''}</div><div class="desc" style="font-size:14px">${esc(x.d||'')}</div></div></div>
 <div class="vbtns"><button class="no" data-vote4="0" aria-label="Nic moc">${ic4('x')}</button><button class="yes" data-vote4="1" aria-label="Chci">${ic4('heartF')}</button></div>
 <div class="hint" style="text-align:center;margin-top:10px">Zbývá ${VQ.length} ${plural(VQ.length,'nápad','nápady','nápadů')} v tomhle kole</div></div>`)}
async function vote4(v){const x=VQ.shift();if(!x)return;const me=ME();D.votes=D.votes||{};D.votes[me]={...(D.votes[me]||{}),[x.id]:v};D.votesMt=D.votesMt||{};D.votesMt[me]=now();await save();
 if(v&&votes(OTHER(me))[x.id]===1){buzz([15,60,25]);layer(`<div class="small nd4"><h2>Chceme oba</h2><div class="match"><div class="big">${ic4('heartF')}</div><div class="dt">Shoda!</div><div class="meta">Oba chcete: <b>${esc(x.n)}</b></div><div class="acts"><button class="btn sec2" data-a="vote">Hlasovat dál</button><button class="btn pri" data-start="${esc(x.id)}">Jdeme do toho</button></div></div></div>`);render();return}
 openVote()}

/* ---------- SPOLU (statistiky podle období) ---------- */
function perRange(per,back){const t=pd(today());let a,b;if(per==='4t'){b=new Date(t);b.setDate(b.getDate()-28*back);a=new Date(b);a.setDate(a.getDate()-27)}else if(per==='6m'){b=new Date(t.getFullYear(),t.getMonth()+1-6*back,0);a=new Date(b.getFullYear(),b.getMonth()-5,1)}else{const y=t.getFullYear()-back;a=new Date(y,0,1);b=new Date(y,11,31)}return [ymd(a),ymd(b)]}
function perStats(per,back){const [a,b]=perRange(per,back),es=ALL().filter(x=>x.date>=a&&x.date<=b),r=es.filter(x=>!isZ(x)),z=es.filter(isZ);
 return {r:r.length,z:z.length,h:r.reduce((s,x)=>s+(HRS[x.idea.c]||0),0),km:r.reduce((s,x)=>s+(x.idea.kmv||0),0),y:cnt(es,eYum),ph:es.reduce((s,x)=>s+(x.photos||[]).length,0)}}
function vSpolu4(){const per=S.per||'6m',cur=perStats(per,0),prev=perStats(per,1),L=lvl4();
 const dl=(a,b)=>a===b||!b?'':(a>b?'+':'−')+Math.abs(a-b);
 const st=[['r','Rande','rande'],['z','Zážitky','zaz'],['h','Hodin spolu','rande'],['km','Km','km'],['y','Ňaminky','yum'],['ph','Fotek','foto']];
 /* sloupce: 4 týdny po týdnech, 6 měsíců a rok po měsících */
 const bars=[];if(per==='4t'){for(let i=3;i>=0;i--){const b=new Date(pd(today()));b.setDate(b.getDate()-7*i);const a=new Date(b);a.setDate(a.getDate()-6);const es=ALL().filter(x=>x.date>=ymd(a)&&x.date<=ymd(b));bars.push([`T${4-i}`,es.filter(x=>!isZ(x)).length,es.filter(isZ).length])}}
 else{const n=per==='6m'?6:12,t=pd(today());for(let i=n-1;i>=0;i--){const d=per==='6m'?new Date(t.getFullYear(),t.getMonth()-i,1):new Date(t.getFullYear(),11-i,1);const k=ymd(d).slice(0,7),es=ALL().filter(x=>x.date.slice(0,7)===k);bars.push([MONTHS[d.getMonth()].slice(0,3),es.filter(x=>!isZ(x)).length,es.filter(isZ).length])}}
 const mx=Math.max(1,...bars.map(b=>b[1]+b[2]));
 const emb=`<svg class="emb" viewBox="0 0 62 62" aria-hidden="true"><circle cx="31" cy="31" r="29" fill="var(--goldSoft)" stroke="var(--gold)" stroke-width="3"/><path d="M14 44l11-17 7 10 5-6 11 13z" fill="var(--g2)"/><circle cx="40" cy="21" r="5" fill="var(--gold)"/></svg>`;
 /* nejblíž k odznaku (3) */
 const near=[];BADGES.forEach((b,i)=>{if(!badgeShown(i)||b[3](E()))return;let p;try{p=BADGE_PROG[i](E())}catch(_){p=null}if(p&&p[1])near.push({i,b,h:Math.min(p[0],p[1]),n:p[1]})});near.sort((p,q)=>q.h/q.n-p.h/p.n);
 /* rekordy */
 const rs=E(),far=[...rs].filter(x=>x.idea.kmv).sort((p,q)=>q.idea.kmv-p.idea.kmv)[0],long=[...rs].sort((p,q)=>(HRS[q.idea.c]||0)-(HRS[p.idea.c]||0))[0];
 const bym={};ALL().forEach(x=>{const k=x.date.slice(0,7);bym[k]=(bym[k]||0)+1});const bm=Object.entries(bym).sort((p,q)=>q[1]-p[1])[0];
 const wks=new Set(ALL().map(x=>wkNo(x.date)));let best=0,run=0;[...wks].sort((p,q)=>p-q).forEach((w,i,a)=>{run=i&&a[i-1]===w-1?run+1:1;best=Math.max(best,run)});
 const rec=[far&&['road','Nejdál od domova',far.idea.n,far.idea.kmv+' km'],long&&['clock','Nejdelší rande',long.idea.n,{h:'hodinka',v:'večer',p:'půl dne',d:'celý den',w:'víkend',n:'noc'}[long.idea.c]||''],bm&&['cal','Nejvíc zápisů za měsíc',`${MONTHS[+bm[0].slice(5)-1]} ${bm[0].slice(0,4)}`,String(bm[1])],best&&['flame','Nejdelší série','týdny s rande nebo zážitkem',`${best} ${plural(best,'týden','týdny','týdnů')}`]].filter(Boolean);
 return `<div class="sec"><div class="seg per">${[['4t','4 týdny'],['6m','6 měsíců'],['r','Rok']].map(([k,l])=>`<button class="${per===k?'on':''}" data-per="${k}">${l}</button>`).join('')}</div></div>
 <div class="sec" style="margin-top:12px"><div class="stats">${st.map(([k,l,s])=>{const d=dl(cur[k],prev[k]);return `<button class="card st" ${s?`data-stat="${s}"`:''}><div class="v">${cur[k].toLocaleString('cs')}</div><div class="l">${l}</div>${d?`<div class="dl ${d.startsWith('−')?'dn dw':'up'}" aria-label="${d.startsWith('−')?'méně':'více'} než v předchozím období o ${d.slice(1)}">${d.startsWith('−')?'▼':'▲'} ${d.slice(1)}</div>`:'<div class="dl dn">&nbsp;</div>'}</button>`}).join('')}</div></div>
 <div class="sec"><div class="card chart"><div class="h2" style="margin:0"><h2 style="font-size:16px">Rande a zážitky</h2><span class="leg" style="margin:0"><span><i style="background:var(--g2)"></i>Rande</span><span><i style="background:var(--terra)"></i>Zážitky</span></span></div>
 <div class="bars">${bars.map(([l,r,z])=>`<div class="c"><em>${r+z||''}</em><div class="s" style="height:${(r+z)/mx*96}px"><i class="r" style="flex:${r}"></i><i class="z" style="flex:${z}"></i></div><b>${l}</b></div>`).join('')}</div></div></div>
 <div class="sec"><div class="h2"><h2>Úroveň</h2></div><div class="card lvl">${emb}<div style="flex:1;min-width:0"><div class="n">${esc(L.name)} · úroveň ${L.n}</div><div class="s">${L.next?`${L.p} z ${L.to} bodů do úrovně ${L.n+1}`:`${L.p} bodů · nejvyšší úroveň`}</div><div class="bar"><i style="width:${Math.round(L.pc*100)}%"></i></div>${L.next?`<div class="s" style="margin-top:6px">Zbývá ${L.left} bodů, třeba ${Math.ceil(L.left/(PTS.h+QPTS))}× Hodinka se side questem.</div>`:''}</div></div></div>
 ${(()=>{const e=E(),got=BADGES.map((b,i)=>({b,i})).filter(o=>badgeShown(o.i)&&o.b[3](e)),tot=BADGES.filter((b,i)=>badgeShown(i)).length;return `<div class="sec"><div class="h2"><h2>Naše odznaky</h2><button class="more" data-a="badges">${got.length} z ${tot}</button></div><button class="card gotb" data-a="badges">${got.length?got.slice(-6).reverse().map(o=>`<span class="md4">${medal(o.i,true,'')}</span>`).join(''):'<span class="s">První odznak získáte za první rande.</span>'}<span class="chev">${ic4('chev')}</span></button></div>`})()}
 <div class="sec"><div class="h2"><h2>Nejblíž k odznaku</h2><button class="more" data-a="badges">Všech ${BADGES.filter((b,i)=>badgeShown(i)).length}</button></div><div class="card">${near.slice(0,3).map(o=>`<button class="lrow" data-badge="${o.i}"><span class="md4">${medal(o.i,true,'')}</span><span class="tx"><div class="n">${esc(o.b[1])}</div><div class="s">${esc(o.b[2])} · ${o.h} z ${o.n}</div><div class="bar"><i style="width:${Math.round(o.h/o.n*100)}%"></i></div></span></button>`).join('')||'<div class="lrow"><span class="tx"><div class="s">Všechny odznaky máte!</div></span></div>'}</div></div>
 ${rec.length?`<div class="sec"><div class="h2"><h2>Vaše rekordy</h2></div><div class="card">${rec.map(([i,n,s,v])=>`<div class="lrow"><span class="ic">${ic4(i)}</span><span class="tx"><div class="n">${n}</div><div class="s">${esc(s)}</div></span><span class="v">${esc(v)}</span></div>`).join('')}</div></div>`:''}
 ${(()=>{const y=storyYear();if(!y)return '';const n=D.entries.filter(e=>e.date.startsWith(y+'-')).length;return `<div class="sec"><div class="card"><button class="lrow" data-a="rok" data-y="${y}"><span class="ic gold">${ic4('spark')}</span><span class="tx"><div class="n">Váš rok ${y}</div><div class="s">${n} ${plural(n,'zápis','zápisy','zápisů')} jako příběh</div></span><span class="chev">${ic4('chev')}</span></button></div></div>`})()}`}
function rewardsPage(){layer(`<div class="small"><h2>Naše odměny</h2>${rewardBlock().replace(/<div class="secth"[^]*?<\/div>/,'')}</div>`)}
function badgesPage(){layer(`<div class="small bdg4"><h2>Odznaky</h2>${badgeGrid()}</div>`)}

/* ---------- NASTAVENÍ ---------- */
function vNast4(){const row=(i,n,s,r,attr)=>`<button class="lrow" ${attr||''}><span class="ic">${ic4(i)}</span><span class="tx"><div class="n">${n}</div>${s?`<div class="s">${s}</div>`:''}</span>${r==null?`<span class="chev">${ic4('chev')}</span>`:r}</button>`;
 const m=D.theme||'auto',fbo=(D.fb||[]).filter(f=>f.s!=='done').length,fbd=(D.fb||[]).filter(f=>f.s==='done').length,{rise,set}=sunToday();
 return `<div class="sec"><div class="lab">Společné</div><div class="card">
 ${row('photo','Společná fotka',coverKey()?'Je nahoře v Deníku · změnit':'Z telefonu nebo z deníku',null,'data-a="cover"')}
 ${row('target','Týdenní cíl',`${D.goal||1} ${plural(D.goal||1,'rande nebo zážitek','rande nebo zážitky','rande nebo zážitků')} týdně`,null,'data-a="goal"')}
 ${allIdeas().some(x=>x.c==='n')?row('moon','Zobrazovat Na noc','Pikantní nápady jen pro vás dva',`<span class="tog ${D.shownoc!==false?'on':''}" aria-hidden="true"></span>`,'data-a="noctgl" role="switch" aria-checked="'+(D.shownoc!==false)+'"'):''}
 ${row('list','Vlastní nápady',D.custom.length?`${D.custom.length} ${plural(D.custom.length,'nápad','nápady','nápadů')} · přidat nebo upravit`:'Přidejte si nápad z hlavy',null,'data-a="customlist"')}
 </div></div>
 <div class="sec"><div class="lab">Tento telefon</div><div class="card" style="padding:12px"><div class="n" style="font-weight:900;margin:0 2px 8px">Vzhled</div><div class="seg themesw">${[['auto','Automaticky'],['day','Za světla'],['night','Noc']].map(([k,l])=>`<button class="${m===k?'on':''}" data-theme="${k}" aria-pressed="${m===k}">${l}</button>`).join('')}</div><div class="mnote" style="text-align:left;margin:8px 2px 0">${m==='auto'?`Za světla od východu (${hhmm(rise)}) do západu slunce (${hhmm(set)}), pak noc.`:'Vzhled je nastavený ručně.'}</div></div></div>
 <div class="sec"><div class="lab">Účet a data</div><div class="card">
 ${CLOUD_ON&&CLOUD.s?row('cloud',CLOUD.err?'Srovnání se nepovedlo':CLOUD.busy?'Srovnávám…':'Srovnáno'+(CLOUD.last?' '+ago3(CLOUD.last):''),'Deník je v telefonu i v zabezpečeném úložišti (v EU), přístup máte jen vy dva.',`<span style="color:var(--g)">${ic4(CLOUD.err?'x':'check')}</span>`,'data-a="syncnow"'):''}
 ${row('dl','Záloha do souboru',D.lastBackup?'Naposledy '+fd(D.lastBackup):'Zápisy i fotky do jednoho souboru',null,'data-a="backup"')}
 <label class="lrow"><span class="ic">${ic4('ul')}</span><span class="tx"><div class="n">Obnovit ze zálohy</div><div class="s">Doplní deník ze souboru, nic nesmaže</div></span><span class="chev">${ic4('chev')}</span><input type="file" accept=".json,application/json" id="restoreIn" class="hidin" aria-label="Obnovit zálohu"></label><label class="lrow"><span class="ic">${ic4('lib')}</span><span class="tx"><div class="n">Nahrát balíček nápadů</div><div class="s">Soubor .json${D.packs.length?` · teď ${D.packs.length} nápadů z balíčků`:''}</div></span><span class="chev">${ic4('chev')}</span><input type="file" accept=".json,application/json" id="packIn" class="hidin" aria-label="Nahrát balíček"></label>
 ${CLOUD_ON&&CLOUD.s?row('key','Změnit heslo','',null,'data-a="pwchange"')+row('logout','Odhlásit se',`Přihlášen${CLOUD.s.name==='Sára'?'á':''} ${ME()}`,null,'data-a="logout"'):''}</div></div>
 <div class="sec"><div class="lab">Vylepšování appky</div><div class="card">${row('bug','Nahlásit chybu nebo nápad','Claude si hlášení přečte a opraví',null,'data-a="fb"')}${row('list','Naše hlášení',`${fbo} ${plural(fbo,'otevřené','otevřená','otevřených')} · ${fbd} ${plural(fbd,'vyřešené','vyřešená','vyřešených')}`,null,'data-a="fbl"')}</div></div>
 <div class="foot">Vytvořeno s láskou · by SKR ❤️<small>verze 3.6 · ${allIdeas().length} nápadů</small></div>`}
function goalSheet(){layer(`<div class="small nd4"><h2>Týdenní cíl</h2><p class="meta">Kolik rande nebo zážitků týdně chcete zapsat. Platí pro oba.</p><div class="seg" style="margin-top:12px">${[1,2,3].map(n=>`<button class="${(D.goal||1)===n?'on':''}" data-goal="${n}">${n} týdně</button>`).join('')}</div></div>`)}
/* hlášení chyb a nápadů: ukládá se do společné databáze (jako nastavení fb-…), Claude je čte */
let FT4='b';
function devName(){const w=innerWidth,h=innerHeight;return document.documentElement.classList.contains('duo')?(w>520?'iPhone Duo rozložený':'iPhone Duo'):/Android/i.test(navigator.userAgent)?'Android':/iPhone/.test(navigator.userAgent)?'iPhone':w<1000?'tablet':'počítač'}
function fbSheet(){const th=document.documentElement.dataset.theme==='night'?'Noc':'Za světla';let shot=null;
 layer(`<div class="small nd4"><h2>Nahlásit chybu nebo nápad</h2><div class="seg">${[['b','Něco nefunguje'],['i','Nápad na vylepšení']].map(([k,l])=>`<button class="${FT4===k?'on':''}" data-fbt="${k}">${l}</button>`).join('')}</div>
 <label class="fl" for="fbx">${FT4==='b'?'Co se stalo?':'Co by se hodilo?'}</label><textarea id="fbx" class="inp" rows="4" placeholder="${FT4==='b'?'Třeba: Po návratu do appky se nenačetl deník. Stalo se to v Nápadech.':'Třeba: Chtěla bych u zápisu vidět počasí z toho dne.'}"></textarea>
 <label class="fl">Snímek obrazovky</label><div class="ph" id="fbph"><label class="add">${ic4('photo')}Přidat<input type="file" accept="image/*" id="fbf" class="hidin"></label></div>
 <div class="why" style="background:var(--panel)">${ic4('info')}<span>Přiloží se samo: verze 3.6, ${devName()}, vzhled ${th}, ${FT4==='b'?'nahlásil':'navrhl'}${ME()==='SKR'?'a':''} ${ME()}. Nic dalšího se neposílá.</span></div>
 <div class="acts"><button class="btn pri wide" id="fbsend">Odeslat</button></div></div>`);
 document.getElementById('fbf').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;try{const b=await compress(f);shot='ph_'+uid();await DB.put('photos',shot,b);const u=URL.createObjectURL(b);document.getElementById('fbph').insertAdjacentHTML('beforeend',`<div class="p"><img alt="" src="${u}"></div>`)}catch(e){toast(e.message)}};
 document.getElementById('fbsend').onclick=async()=>{const x=document.getElementById('fbx').value.trim();if(!x){document.getElementById('fbx').focus();toast('Napište prosím pár slov');return}
  D.fb=D.fb||[];D.fb.unshift({id:uid(),t:FT4,x,by:ME(),d:today(),s:'new',v:'',dev:devName(),th,ver:'3.6',shot,mt:now()});await save();closeL();render();toast('Odesláno. Claude se na to podívá.')}}
function fbList(){const FBS={new:['Nové','var(--gold)'],work:['Řeší se','var(--g2)'],done:['Vyřešeno','var(--mut)']};const a=D.fb||[];
 layer(`<div class="small nd4"><h2>Naše hlášení</h2>${a.length?a.map(f=>`<div class="nw"><span class="ic">${ic4(f.t==='b'?'bug':'spark')}</span><span style="flex:1;min-width:0"><div class="t">${esc(f.x)}</div><div class="w">${f.by} · ${fd(f.d)} · <b style="color:${(FBS[f.s]||FBS.new)[1]}">${(FBS[f.s]||FBS.new)[0]}</b>${f.v?' · '+esc(f.v):''}</div></span></div>`).join(''):'<p class="meta">Zatím žádné hlášení.</p>'}<div class="hint" style="margin-top:12px">Claude si nová hlášení načte, když na appce pracuje. Opravy se nasazují až po Sářině souhlasu.</div></div>`)}

/* ---------- novinky (zvonek) ---------- */
function newsSheet(){const all=newsItems();
 layer(`<div class="small nd4"><h2>Novinky</h2>${all.length?all.map(n=>`<button class="nw ${newsUnread(n)?'un':''}" data-news="${n.k}" ${n.u?`data-u="${n.u}"`:''} ${n.id?`data-id="${esc(n.id)}"`:''} ${n.i!=null?`data-i="${n.i}"`:''} ${n.mon?`data-m="${n.mon}"`:''}><span class="ic im c-${n.c||'h'}">${n.img}</span><span style="flex:1;min-width:0"><div class="t"><b>${esc(n.h)}</b> · ${esc(n.s)}</div><div class="w">${n.t>1e12&&!n.mem&&!n.tip?ago3(n.t):n.tip?'Tip na dnešek':'Vzpomínka'}</div></span></button>`).join(''):'<p class="meta">Zatím tu nic není.</p>'}</div>`);
 fillPhotos(document.getElementById('layer'));SEENN=Date.now();DB.put('kv','seenN',SEENN).catch(()=>{});setTimeout(()=>{if(S.tab==='denik')render()},400)}

/* ---------- vykreslení ---------- */
function renderND(){fixLocs();PREF=prefs();document.documentElement.classList.add('nd');
 if(!['denik','vypravy','spolu','nast'].includes(S.tab))S.tab='denik';
 const v=S.tab==='denik'?vDenik4():S.tab==='vypravy'?(S.lib?vLib():S.cat?vCat():vNapady4()):S.tab==='spolu'?vSpolu4():vNast4();
 const oldv=S.tab==='vypravy'&&(S.lib||S.cat);
 if(MAP&&!(S.tab==='denik'&&S.dv4==='mapa')){MAP.remove();MAP=null}
 document.documentElement.classList.toggle('noc',S.tab==='vypravy'&&S.cat==='n'&&!S.lib);applyTheme();
 const hero=document.getElementById('hero');hero.className='hero';hero.innerHTML=ndHero();
 const appEl=document.getElementById('app');const an=S.anim;S.anim=null;appEl.className='app wrap'+(oldv?' keep oldv':'')+(an&&an!=='cards'?' vin-'+an:'');appEl.innerHTML=v;
 document.getElementById('nav').innerHTML=ndNav();
 if(S.tab==='denik'&&S.dv4==='mapa')requestAnimationFrame(drawMap);
 fillPhotos(hero);fillPhotos(appEl);
 if(S.tab==='vypravy'&&S.lib){drawLib();const q=document.getElementById('libq');if(q)q.oninput=()=>{S.q=q.value;drawLib()}}
 if(S.tab==='nast'){const p=document.getElementById('packIn');if(p)p.onchange=e=>{const f=e.target.files[0];if(f)importPack(f);e.target.value=''};const r=document.getElementById('restoreIn');if(r)r.onchange=e=>{const f=e.target.files[0];if(f)restore(f);e.target.value=''}}
 if(S.tab==='vypravy'&&S.cat)bindCards()}

/* 3.4: při posunu dolů se nahoře ukáže úzká hlavička s názvem stránky */
(function(){let mh=null,raf=0;
 const upd=()=>{raf=0;if(!window.ND)return;const sc=document.querySelector('main.scroller'),h=document.getElementById('hero');if(!sc||!h)return;
  if(!mh){mh=document.createElement('div');mh.className='minihd';mh.setAttribute('aria-hidden','true');document.body.appendChild(mh)}
  const h1=h.querySelector('h1');const t=h1?[...h1.childNodes].map(n=>n.textContent.trim()).filter(Boolean).join(' '):'';if(mh.textContent!==t)mh.textContent=t;
  const on=sc.scrollTop>h.offsetHeight-30&&!!t;document.documentElement.classList.toggle('hmini',on)};
 document.addEventListener('scroll',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('scroller')&&!raf)raf=requestAnimationFrame(upd)},true);
 addEventListener('resize',()=>{if(!raf)raf=requestAnimationFrame(upd)});})();
/* 3.6: jedno pole „Kde to bylo“ pro rande i zážitek.
   Píšete → pod polem návrhy míst (OpenStreetMap Nominatim, posílá se jen hledaný text) → vyberete → malá mapa s bodíkem.
   Do mapy se ťuká jen po „Posunout bodík“. Rychlé volby: Tady, kde jsem (poloha telefonu) a Doma (adresa uložená jednou, D.home). */
function placeBox(o){
 /* o: {loc:{lat,lon}|null, place:'', kind:'r'|'z'|'n', fromIdea:bool, sub:''} */
 let loc=o.loc&&o.loc.lat!=null?{lat:+o.loc.lat,lon:+o.loc.lon}:null,picked=loc?String(o.place||''):null,sub=o.sub||'',homeMode=false,M=null,K=null,moving=false,tm=0,seq=0;
 const pk=o.kind==='z'?' zp':o.kind==='n'?' noc':'';
 const collapsed=!!(o.fromIdea&&loc);
 const html=`<label class="fl" for="pbi">Kde to bylo</label>
 <div class="pbwrap${collapsed?' pbc':''}"><div class="pbin">${ic('search')}<input type="text" id="pbi" maxlength="80" autocomplete="off" enterkeyhint="search" placeholder="Hledat místo nebo adresu" value="${esc(o.place||'')}"><button type="button" class="pbx" id="pbx" aria-label="Smazat místo"${o.place?'':' hidden'}>×</button></div>
 <div class="pbsug" id="pbsug" hidden></div>
 <div class="pbq" id="pbq"><button type="button" class="chip" data-pbq="here">📍 Tady, kde jsem</button><button type="button" class="chip" data-pbq="home">🏠 ${D.home?'Doma':'Doma (nastavit)'}</button></div></div>
 <div class="pbprev" id="pbprev" hidden><div class="pbmap" id="pbmap"></div><div class="pbaddr"><span class="pbpin${pk}">${ic('pin')}</span><span class="pbt"><b id="pbn"></b><small id="pbs"></small></span><button type="button" class="pblink" id="pbmv">Posunout bodík</button></div></div>
 ${collapsed?`<p class="muted pbnote" id="pbnote">Místo je z nápadu. Byli jste jinde? <button type="button" class="pblink" id="pbch">Změnit místo</button></p>`:''}`;
 const $=id=>document.getElementById(id);
 const pinOn=()=>{if(!M)return;if(K){K.remove();K=null}if(loc)K=L.marker([loc.lat,loc.lon],{icon:L.divIcon({className:'',html:`<div class="pin${pk}"></div>`,iconSize:[22,22],iconAnchor:[11,11]})}).addTo(M)};
 const showPrev=()=>{const pv=$('pbprev');if(!pv)return;pv.hidden=!loc;if(!loc)return;$('pbn').textContent=$('pbi').value.trim()||'Bodík na mapě';$('pbs').textContent=sub||'';
  const el=$('pbmap');if(!window.L){el.hidden=true;$('pbmv').hidden=true;return}
  if(!M){M=L.map(el,{zoomControl:false,attributionControl:true,dragging:false,touchZoom:false,scrollWheelZoom:false,doubleClickZoom:false,boxZoom:false,keyboard:false,tap:false}).setView([loc.lat,loc.lon],14);el.classList.toggle('darkmap',document.documentElement.dataset.theme==='night');
   L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(M);
   M.on('click',ev=>{if(!moving)return;loc={lat:+ev.latlng.lat.toFixed(5),lon:+ev.latlng.lng.toFixed(5)};pinOn();buzz(8)})}
  else M.setView([loc.lat,loc.lon],M.getZoom()<12?14:M.getZoom());pinOn();setTimeout(()=>M&&M.invalidateSize(),250)};
 const setMove=on=>{moving=on;const el=$('pbmap'),b=$('pbmv');el.classList.toggle('moving',on);b.textContent=on?'Hotovo':'Posunout bodík';if(M){['dragging','touchZoom','doubleClickZoom'].forEach(k=>M[k]&&M[k][on?'enable':'disable']());setTimeout(()=>M&&M.invalidateSize(),260)}if(on)toast('Ťukněte do mapy, kde to bylo')};
 const pick=(g,name,s2)=>{loc={lat:+(+g.lat).toFixed(5),lon:+(+g.lon).toFixed(5)};$('pbi').value=name;picked=name;sub=s2||'';$('pbsug').hidden=true;$('pbx').hidden=false;
  if(homeMode){homeMode=false;D.home={lat:loc.lat,lon:loc.lon,place:name,mt:now()};$('pbi').value='Doma';picked='Doma';sub=name;const hb=document.querySelector('[data-pbq=home]');if(hb)hb.textContent='🏠 Doma';save();toast('Domov uložen, příště stačí ťuknout na Doma')}
  showPrev();buzz(8)};
 const nice=g=>{const p=String(g.display_name).split(',').map(t=>t.trim());const nm=p[0]+(p[1]&&/^\d/.test(p[0])?' '+p[1]:'');return [nm,p.slice(nm===p[0]?1:2,5).filter(t=>!/^(Česko|obvod)|kraj$|^(Jiho|Severo|Střední|Moravsko)/i.test(t)&&!/^\d{3} ?\d{2}$/.test(t)).slice(0,2).join(', ')]};
 const search=async q=>{const my=++seq;const sg=$('pbsug');sg.hidden=false;sg.innerHTML='<p class="muted pbmsg">Hledám…</p>';
  try{const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=cz&accept-language=cs&q=${encodeURIComponent(q)}`,{headers:{'Accept':'application/json'}});if(!r.ok)throw 0;const js=await r.json();if(my!==seq)return;
   if(!js.length){sg.innerHTML='<p class="muted pbmsg">Nic jsem nenašla. Zkuste jiný název nebo adresu.</p>';return}
   sg.innerHTML=js.map((g,i)=>{const [a,b]=nice(g);return `<button type="button" data-i="${i}"><span class="pbpin${pk}">${ic('pin')}</span><span><b>${esc(a)}</b><small>${esc(b)}</small></span></button>`}).join('');
   sg.querySelectorAll('button').forEach(b=>b.onclick=()=>{const g=js[+b.dataset.i];const [a,s2]=nice(g);pick(g,a,s2)})}
  catch(e){if(my===seq)sg.innerHTML='<p class="muted pbmsg">Hledání teď nejde (internet?). Místo se dohledá samo při uložení.</p>'}};
 function init(){
  const inp=$('pbi');
  inp.addEventListener('input',()=>{const q=inp.value.trim();$('pbx').hidden=!q;if(picked!==null&&q!==picked){loc=null;picked=null;sub='';showPrev()}clearTimeout(tm);if(q.length<3){$('pbsug').hidden=true;return}tm=setTimeout(()=>search(q),450)});
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const q=inp.value.trim();if(q.length>=2){clearTimeout(tm);search(q)}}});
  $('pbx').onclick=()=>{inp.value='';loc=null;picked=null;sub='';homeMode=false;$('pbx').hidden=true;$('pbsug').hidden=true;showPrev();inp.focus()};
  $('pbmv').onclick=()=>setMove(!moving);
  const ch=$('pbch');if(ch)ch.onclick=()=>{document.querySelector('.pbwrap').classList.remove('pbc');$('pbnote').remove();inp.select();inp.focus()};
  $('pbq').onclick=ev=>{const b=ev.target.closest('[data-pbq]');if(!b)return;
   if(b.dataset.pbq==='home'){if(D.home){loc={lat:D.home.lat,lon:D.home.lon};inp.value='Doma';picked='Doma';sub=D.home.place||'';$('pbx').hidden=false;$('pbsug').hidden=true;showPrev();buzz(8)}else{homeMode=true;inp.value='';inp.placeholder='Napište vaši domácí adresu';$('pbsug').hidden=true;inp.focus();toast('Napište domácí adresu a vyberte ji. Uložíme ji jako Doma.')}return}
   if(!navigator.geolocation){toast('Tenhle telefon polohu nezjistí');return}
   toast('Zjišťuji polohu…');navigator.geolocation.getCurrentPosition(async p=>{const g={lat:p.coords.latitude,lon:p.coords.longitude};let nm='Tady',s2='';
    try{const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=16&accept-language=cs&lat=${g.lat}&lon=${g.lon}`,{headers:{'Accept':'application/json'}});if(r.ok){const j=await r.json();if(j&&j.display_name){[nm,s2]=nice(j)}}}catch(e){}
    pick(g,nm,s2)},()=>toast('Polohu se nepodařilo zjistit. Povolte ji v nastavení telefonu, nebo místo napište.'),{enableHighAccuracy:true,timeout:10000,maximumAge:60000})};
  if(loc){if(!collapsed&&!picked)picked=inp.value.trim();showPrev()}
 }
 /* hodnota k uložení; napsané a nevybrané místo se zkusí dohledat */
 async function value(){const t=$('pbi').value.trim();if(t&&!loc){const g=await geo1(t);if(g)loc=g}return loc?{lat:loc.lat,lon:loc.lon,place:t}:{none:1,place:t}}
 return {html,init,value,text:()=>$('pbi').value.trim()};
}
/* ---------- okna ---------- */
let closeHook=null;
let LNOC=false; /* další okno patří nápadu Na noc → vínové zvýraznění */
function layer(h,onclose,onLeft){
 const prev=closeHook;closeHook=null;if(prev)prev();closeHook=onclose||null;
 const l=document.getElementById('layer');const nc=LNOC;LNOC=false;const cl=document.querySelectorAll('body>.sheet.closing');cl.forEach(n=>n.remove());const fresh=!l.querySelector('.sheet')&&!cl.length;l.innerHTML=`<div class="sheet${nc?' noc':''}${fresh?' open':''}" id="sh"><div class="pan" id="pan"><div class="grab" aria-hidden="true"></div>${/class="x"|class="pvx"/.test(h)?'':'<button class="x xauto" data-a="close" aria-label="Zavřít">×</button>'}${h}</div></div>`;
 document.getElementById('sh').onclick=e=>{if(e.target.id==='sh')closeL()};fillPhotos(l);document.body.style.overflow='hidden';
 /* zavření tažením dolů; s onLeft i švih zprava doleva (jiný nápad) */
 const pan=document.getElementById('pan');let y0=null,x0=0,dy=0,dx=0,ax=null;
 pan.addEventListener('touchstart',e=>{ax=null;dx=0;dy=0;if(!e.target.closest('input,textarea,select,.scenes,.wdisc,.lmap,.pbmap.moving')&&e.touches.length===1){y0=e.touches[0].clientY;x0=e.touches[0].clientX}else y0=null},{passive:true});
 pan.addEventListener('touchmove',e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;dx=e.touches[0].clientX-x0;
  if(!ax){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;ax=onLeft&&Math.abs(dx)>Math.abs(dy)*1.2?'x':(pan.scrollTop<=0?'y':'n')}
  if(ax==='x'){e.preventDefault();pan.style.transition='none';const v=dx<0?dx:dx/4;pan.style.transform=`translateX(${v}px) rotate(${v/40}deg)`;pan.style.opacity=1-Math.min(Math.abs(v)/500,.4)}
  else if(ax==='y'&&dy>0){e.preventDefault();pan.style.transition='none';pan.style.transform=`translateY(${dy}px)`}},{passive:false});
 pan.addEventListener('touchend',()=>{if(y0==null)return;y0=null;pan.style.transition='transform .2s,opacity .2s';
  if(ax==='x'&&dx<-80){pan.style.transform='translateX(-110%) rotate(-6deg)';pan.style.opacity='0';setTimeout(onLeft,190)}
  else if(ax==='y'&&dy>110){pan.style.transform='translateY(100%)';setTimeout(closeL,180)}
  else{pan.style.transform='';pan.style.opacity=''}});
}
function closeL(){const h=closeHook;closeHook=null;if(h)h();const l=document.getElementById('layer');const sh=l.querySelector('.sheet');
 if(sh&&!RM()){/* odjezd okna: přesune se mimo #layer, takže nové okno se dá otevřít hned */const pan=sh.querySelector('.pan');const flung=pan&&pan.style.transform;sh.removeAttribute('id');sh.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));sh.classList.remove('open');sh.classList.add('closing');if(flung)sh.classList.add('flung');sh.style.pointerEvents='none';document.body.appendChild(sh);setTimeout(()=>sh.remove(),240)}
 l.innerHTML='';document.body.style.overflow=''}
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function toast(t){document.querySelectorAll('.toast').forEach(n=>n.remove());const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),220)},2400)}
function confirmBox(title,text,okLabel,onOk,danger){layer(`<div class="dlg" role="alertdialog" aria-labelledby="dlgt"><h2 id="dlgt">${esc(title)}</h2><p class="muted">${text}</p><div class="acts"><button class="btn ghost" data-a="close">Zrušit</button><button class="btn ${danger?'danger':''}" id="okb">${esc(okLabel)}</button></div></div>`);document.getElementById('okb').onclick=()=>{closeL();onOk()}}

function ideaDetail(id,from){
 /* from: 'card' (index karty), 'lib' nebo nic */
 const a=D.active.find(k=>String(k.id)===String(id));const x=byId(id)||(a&&a.idea);if(!x)return;const done=doneSet().has(String(id));LNOC=x.c==='n';
 const canSwap=!a&&!done&&typeof from==='number'&&S.pair[from]===x.id;
 const actions=a?`<div class="center" style="margin-top:24px"><button class="btn g" data-done="${esc(x.id)}">${ic('check')} Splněno, zapsat do deníku</button></div><div class="center"><button class="giveup-link" data-giveup="${esc(x.id)}">Vzdát toto rande</button></div>`
  :done?`<p class="note" style="text-align:center;margin-top:20px">Tohle rande už máte v deníku.</p>`
  :`<div class="center" style="margin-top:24px"><button class="btn g" data-start="${esc(x.id)}">${ic('compass')} Jdeme do toho</button>${from!=null&&from!=='lib'?`<button class="btn ghost" data-swapclose="${from}">${ic('refresh')} Jiný nápad</button>`:''}</div>`;
 const startBar=a?`<div class="actbar"><div class="status" style="margin:0"><i class="pulse"></i>Rozpracováno od ${fd(a.start)}</div><button class="planin" data-plan="${esc(x.id)}">${ic('calendar')}<span>${a.plan?relDay(a.plan)+(a.time?' v '+a.time:''):'Naplánovat výlet'}</span></button></div>`:'';
 layer(`<div class="hd c-${x.c}">${sceneOf(x)}<div class="cap"><h2>${esc(x.n)}</h2><div>${esc(x.d||'')}</div></div><button class="x" data-a="close" aria-label="Zavřít">×</button></div>
 <div class="ct">${startBar}<div class="tags" style="margin:12px 0 4px"><span class="tag ptsb">${ic('star')} +${ideaPts(x)} bodů za rande</span>${tagHtml(x)}</div>${x.o&&!done&&x.km!=='doma'?'<div class="wxd" id="wxd"></div>':''}<div class="cols"><div>${x.steps&&x.steps.length?`<h3>Co dělat</h3><ol>${x.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}
 ${x.place?`<h3>Kam</h3><a class="maplink" href="${mapsUrl(x)}" target="_blank" rel="noopener">${esc(x.place)} · otevřít v mapách</a>`:''}
 ${x.bring&&x.bring.length?`<h3>Vezměte s sebou</h3><ul>${x.bring.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}
 ${x.tip?`<h3>Tip</h3><p style="margin:0">${esc(x.tip)}</p>`:''}</div>
 <div>${x.recipe?`<h3>Ingredience pro 2</h3><ul>${x.recipe.ing.map(b=>`<li>${esc(b)}</li>`).join('')}</ul><h3>Postup</h3><ol>${x.recipe.how.map(b=>`<li>${esc(b)}</li>`).join('')}</ol>`:''}
 ${a||done?`<div class="quest${S.qpop?' unlock':''}">${ic('star')}<div><b>Side quest <span class="qpts">+${QPTS} bodů</span></b>${esc(x.q||'Tentokrát bez questu, užijte si to.')}</div></div>`:`<div class="quest locked">${ic('lock')}<div><b>Side quest čeká <span class="qpts">+${QPTS} bodů</span></b>Odemkne se, až rande začnete.</div></div>`}</div></div>
 ${actions}</div>`,null,canSwap?()=>{swap(from);const n=S.pair[from];if(n&&n!==x.id){ideaDetail(n,from);const p=document.getElementById('pan');if(p)p.classList.add('slidein')}else closeL()}:null);
 if(x.o&&!done&&x.km!=='doma')wxDetail(x);
}

function start(id,o){
 if(D.active.length>=3){layer(`<div class="small"><h2>Máte rozběhnutá 3 rande</h2><p class="muted">Najednou můžou být rozpracované nejvýš tři. Než začnete novou, nějakou dokončete nebo vzdejte.</p>${D.active.map(a=>{const x=byId(a.id)||a.idea;return `<div class="arow" style="margin-top:8px"><div class="th">${sceneSq(x)}</div><div><b>${esc(x.n)}</b><span>${CATS[x.c][0]}</span></div><button class="btn warn sm" style="margin-left:auto" data-giveup="${esc(a.id)}">Vzdát</button></div>`}).join('')}<div class="center" style="margin-top:18px"><button class="btn ghost" data-a="close">Zavřít</button></div></div>`);return}
 const x=byId(id);D.active.push({id:String(id),start:today(),plan:'',mt:now(),by:ME(),...(o&&o.wh?{wh:1}:{}),idea:{...snap(x),d:x.d}});save();S.pair=S.pair.filter(k=>k!==String(id));render();S.qpop=1;ideaDetail(id);S.qpop=0;buzz([12,60,18]);toast('Rande začalo, side quest je odemčený')}

function giveUp(id){const a=D.active.find(k=>String(k.id)===String(id));const x=byId(id)||(a&&a.idea);
 confirmBox('Vzdát rande?',`„${esc(x.n)}“ se vrátí mezi nápady se štítkem <b>Už jsme to zkoušeli</b>. Můžete si ji vybrat znovu kdykoli.`,'Vzdát rande',()=>{D.active.filter(k=>String(k.id)===String(id)).forEach(k=>gone('a:'+k.id+':'+k.start));D.active=D.active.filter(k=>String(k.id)!==String(id));if(!D.tried.includes(String(id)))D.tried.push(String(id));save();render();toast('Vzdáno. Rande se vrátilo mezi nápady.')})}

function entryForm(opts){
 /* opts: {id} pro novou, {uid} pro úpravu */
 const ex=opts.uid?D.entries.find(e=>e.uid===opts.uid):null;
 const a=opts.id?D.active.find(k=>String(k.id)===String(opts.id)):null;
 const x=ex?ex.idea:(byId(opts.id)?snap(byId(opts.id)):a.idea);
 let st=ex?s3(ex.stars):3;let photos=ex?ex.photos.slice():[];const added=[];
 const l0=ex?eLoc(ex):(x.lat!=null?{lat:x.lat,lon:x.lon}:null);const PB=placeBox({loc:l0,place:ex?ePlace(ex):(x.place||''),kind:x.c==='n'?'n':'r',fromIdea:!ex&&!!l0,sub:!ex&&l0?'z nápadu':''});
 layer(`<div class="hd c-${x.c}">${sceneOf(x)}<div class="cap"><h2>${esc(x.n)}</h2><div>${ex?'Upravit zápis':'Zápis do deníku'}</div></div><button class="x" data-a="close" aria-label="Zavřít">×</button></div>
 <div class="ct"><label class="fl">Fotky</label><div class="photos" id="phs"></div>
 <label class="fl" for="dt">Kdy</label><input type="date" id="dt" value="${ex?ex.date:today()}">
 ${PB.html}
 <label class="fl">Jak to bylo</label><div class="stars stars3" id="stars">${[1,2,3].map(n=>`<button type="button" data-s="${n}" class="sw3 ${n===st?'on':''}" aria-label="${['Fajn','Moc hezké','Srdcovka'][n-1]}"><i>${'★'.repeat(n)}</i>${['Fajn','Moc hezké','Srdcovka'][n-1]}</button>`).join('')}</div>
 ${ex&&ex.note?`<label class="fl">Poznámka z dřívějška</label><p class="oldnote">${esc(ex.note)}</p>`:''}<label class="fl" for="nt">Tvoje věta <span class="muted">(${ME()})</span></label><textarea id="nt" rows="3" placeholder="Co ti z toho zůstane v hlavě?">${esc(ex?((ex.v&&ex.v[ME()])||''):'')}</textarea><p class="muted" style="margin:4px 0 0;font-size:13px">${OTHER(ME())} připíše svoji větu u sebe.</p>
 ${x.q?`<label class="check"><input type="checkbox" id="qd" ${!ex||ex.quest?'checked':''}><span>Side quest splněn <span class="qpts">+${QPTS} b.</span><br><span class="muted" style="font-weight:600">${esc(x.q)}</span></span></label>`:''}
 <label class="check"><input type="checkbox" id="yd" ${(ex?eYum(ex):x.yum)?'checked':''}><span>Ňaminka byla<br><span class="muted" style="font-weight:600">Dobré jídlo, kafe nebo zákusek</span></span></label>
 <p class="ptsline" id="ptsl"></p><div class="center" style="margin-top:12px;display:flex;gap:10px;justify-content:center"><button class="btn g" id="save">${ex?'Uložit změny':'Uložit do deníku'}</button><button type="button" class="btn ghost" data-a="close">Zrušit</button></div></div>`);
 const box=document.getElementById('phs');
 const drawP=async()=>{box.innerHTML=photos.map((p,i)=>`<div class="ph"><img alt="" data-ph="${p}"><button type="button" class="rm" data-rmp="${i}" aria-label="Odebrat">×</button></div>`).join('')+`<label class="addph">+ Přidat fotky<input type="file" accept="image/*,.heic,.heif,image/heic,image/heif" multiple id="pf"></label>`;await fillPhotos(box);
  document.getElementById('pf').onchange=ev=>{const fs=[...ev.target.files];if(!fs.length)return;const run=(async()=>{toast(fs.some(isHeif)?'Ukládám fotky (HEIF převádím, chvilku to trvá)…':'Ukládám fotky…');for(const f of fs){try{const b=await compress(f);const id='ph_'+uid();await DB.put('photos',id,b);photos.push(id);added.push(id)}catch(err){toast(err.message)}}drawP()})();const run2=run.finally(()=>{if(S.phBusy===run2)S.phBusy=null});S.phBusy=run2};
  box.querySelectorAll('[data-rmp]').forEach(b=>b.onclick=()=>{photos.splice(+b.dataset.rmp,1);drawP()})};
 drawP();
 PB.init();
 {const pl=document.getElementById('ptsl'),qd0=document.getElementById('qd');const up=()=>{const v=(PTS[x.c]||0)+(qd0&&qd0.checked?QPTS:0);pl.innerHTML=`${ic('star')}<span>Za tohle rande ${ex?'máte':'získáte'} <b>${v} ${plural(v,'bod','body','bodů')}</b></span>`};up();if(qd0)qd0.addEventListener('change',up)}
 const sb=document.getElementById('stars');sb.onclick=ev=>{const b=ev.target.closest('[data-s]');if(!b)return;st=+b.dataset.s===st?0:+b.dataset.s;sb.querySelectorAll('button').forEach(k=>k.classList.toggle('on',+k.dataset.s===st))};
 document.getElementById('save').onclick=async()=>{if(S.phBusy){toast('Ještě ukládám fotky, chvilku…');try{await S.phBusy}catch(e){}}
  const qd=document.getElementById('qd');const q=qd?qd.checked:false;const yum=document.getElementById('yd').checked?1:0;const date=document.getElementById('dt').value||today();const note=document.getElementById('nt').value.trim();
  const L2=await PB.value();
  closeHook=null;
  if(ex){/* mezitím mohla synchronizace nahradit zápis novým objektem: uložit do toho, který je teď v deníku */const cur=D.entries.find(k=>k.uid===ex.uid);const X=cur||ex;if(!cur)D.entries.push(X);const removed=(ex.photos||[]).filter(p=>!photos.includes(p));for(const p of removed)await DB.del('photos',p);Object.assign(X,{date,stars:s5(st),v:{...(X.v||{}),[ME()]:note},quest:q,yum,photos:[...photos,...(X.photos||[]).filter(k=>!(ex.photos||[]).includes(k)&&!photos.includes(k))],loc:L2,mt:now()});await save();closeL();render();toast('Zápis upraven');return}
  const before=progress();
  const id=String(opts.id);const ak=D.active.find(k=>String(k.id)===id);const ne={uid:uid(),id,date,stars:s5(st),note:'',v:{[ME()]:note},quest:q,yum,photos,idea:x,loc:L2,mt:now(),by:ME(),...(ak?{st:ak.start}:{}),...(ak&&ak.wh?{wh:1}:{})};D.entries.push(ne);D.active.filter(k=>String(k.id)===id).forEach(k=>gone('a:'+k.id+':'+k.start));D.active=D.active.filter(k=>String(k.id)!==id);D.tried=D.tried.filter(k=>k!==id);await save();
  closeL();S.tab='denik';S.cat=null;S.lib=false;S.pair=[];S.month=[pd(date).getFullYear(),pd(date).getMonth()];render();toTop();
  buzz([15,70,25]);const pts=entryPts(ne);const after=progress();const nb=after.badges.filter(b=>!before.badges.includes(b)&&!(POPB&&POPB.has(b)));const from=Math.max(before.li,SEENL||0);
  if(nb.length||after.li>from)celebFlow({pts,from,to:Math.max(after.li,from),badges:nb,by:ne});else toast(`+${pts} ${plural(pts,'bod','body','bodů')}, rande je v deníku`)};
 /* zavření bez uložení: smazat nově přidané fotky */
 closeHook=()=>{added.filter(p=>!(ex?ex.photos:[]).includes(p)).forEach(p=>DB.del('photos',p).catch(()=>{}))};
}

/* kolo štěstí */
let _cv;function fitText(t,maxW,font){_cv=_cv||document.createElement('canvas');const c=_cv.getContext('2d');c.font=font;if(c.measureText(t).width<=maxW)return t;
 let out=t;while(out.length>1&&c.measureText(out.trim()+'…').width>maxW)out=out.slice(0,-1);
 const sp=out.lastIndexOf(' ');if(sp>0&&out.length-sp<=4)out=out.slice(0,sp); /* raději celé slovo, když se tím moc neztratí */
 return out.replace(/[\s,.:–-]+$/,'')+'…'}
const WC=['#1f4230','#c99a3e','#2e5c3f','#4a7a52'],WCN=['#5b1428','#c98a1c','#8e2a3c','#6e1d31']; /* WCN: kolo v kategorii Na noc */
function wheelSvg(segs,size){
 const n=segs.length,R=size/2,cx=R,cy=R,a=360/n;let o='';
 segs.forEach((g,i)=>{const s0=(i*a-90)*Math.PI/180,s1=((i+1)*a-90)*Math.PI/180;const x0=cx+R*Math.cos(s0),y0=cy+R*Math.sin(s0),x1=cx+R*Math.cos(s1),y1=cy+R*Math.sin(s1);
  o+=`<path d="M${cx} ${cy}L${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z" fill="${g.c||WC[i%4]}"/>`;
  if(g.label){const mid=i*a+a/2;const fill=(g.c||WC[i%4])==='#c99a3e'?'#16301f':'#fbf7ec';const flip=mid>180;o+=`<text transform="rotate(${flip?mid+90:mid-90} ${cx} ${cy})" x="${flip?cx-R+10:cx+R-10}" y="${cy+4}" text-anchor="${flip?"start":"end"}" font-size="12" font-weight="800" fill="${fill}" font-family="Nunito,sans-serif">${esc(g.label)}</text>`}});
 return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">${o}<circle cx="${cx}" cy="${cy}" r="${size*.075}" fill="#fbf7ec" stroke="#1f4230" stroke-width="${size>100?4:2}"/></svg>`}
let W={rot:0,items:[],spinning:false,src:null};
function openWheel(src){
 /* src: 'cat' = z aktuální délky, 'home' = ze všech délek pro zvolenou oblast */
 const dn=doneSet(),sn=seasonNow();
 let p=src==='cat'?pool():allIdeas().filter(x=>x.c!=='n'&&fits(x)&&!dn.has(x.id)&&!isActive(x.id)&&(!x.s||x.s.includes(sn)));
 if(p.length<2){toast('Na kolo je tu málo nápadů, zkuste jiné filtry');return}
 const items=[];const left=p.slice();while(items.length<Math.min(8,p.length)&&left.length){const x=wpick(left);items.push(x);left.splice(left.indexOf(x),1)}
 W={rot:0,items,spinning:false,src};
 const short=t=>fitText(t,110,'800 12px "Nunito App", Nunito, system-ui, sans-serif');
 layer(`<div class="small wheelwrap"><button class="x xs" data-a="close" aria-label="Zavřít">×</button><h2>Kolo štěstí</h2><p class="muted" style="margin-top:-6px">${src==='cat'?CATS[S.cat][0]:'Všechny délky'} · ${base().around}</p>
 <div class="wheelbox"><div class="wpointer" aria-hidden="true"></div><div class="wdisc" id="wdisc">${wheelSvg(items.map((x,i)=>({label:short(x.n),c:(src==='cat'&&S.cat==='n'?WCN:WC)[i%4]})),300)}</div></div>
 <div id="wres" class="wres" aria-live="polite"></div>
 <p class="whint" id="whint">Roztočte kolo švihnutím prstu</p>
 <div class="center" style="margin-top:6px" id="wbtns"></div></div>`);
 bindWheel();
}
/* Kolo se roztáčí prstem: při tažení se otáčí s prstem, po puštění se točí podle rychlosti švihu a plynule zpomalí */
function bindWheel(){
 const d=document.getElementById('wdisc');if(!d)return;let drag=null;
 const ang=e=>{const r=d.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI};
 d.addEventListener('pointerdown',e=>{if(W.spinning)return;e.preventDefault();try{d.setPointerCapture(e.pointerId)}catch(_){}
  d.style.transition='none';drag={a:ang(e),h:[{t:performance.now(),r:W.rot}]};d.classList.add('grab')});
 d.addEventListener('pointermove',e=>{if(!drag)return;const a=ang(e);let da=a-drag.a;if(da>180)da-=360;if(da<-180)da+=360;drag.a=a;W.rot+=da;
  d.style.transform=`rotate(${W.rot}deg)`;const t=performance.now();drag.h.push({t,r:W.rot});while(drag.h.length>2&&t-drag.h[0].t>90)drag.h.shift()});
 const up=()=>{if(!drag)return;const h=drag.h;drag=null;d.classList.remove('grab');const a=h[0],b=h[h.length-1];
  let v=performance.now()-b.t>90?0:(b.r-a.r)/Math.max(8,b.t-a.t); /* stupně za ms */
  if(Math.abs(v)<.3){const w=document.getElementById('whint');if(w){w.textContent='Švihněte prstem rychleji, ať se kolo roztočí';w.classList.remove('shake');void w.offsetWidth;w.classList.add('shake')}return}
  v=Math.sign(v)*Math.min(Math.max(Math.abs(v),.9),4.2);spinFree(v)};
 d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up)}
function spinFree(v){
 W.spinning=true;const d=document.getElementById('wdisc'),n=W.items.length,a=360/n;const at=()=>Math.floor((((360-W.rot)%360)+360)%360/a)%n;
 document.getElementById('wres').innerHTML='';document.getElementById('wbtns').innerHTML='';const hint=document.getElementById('whint');hint.textContent='Točí se…';
 let last=performance.now(),seg=at();const k=matchMedia('(prefers-reduced-motion: reduce)').matches?.004:.00105;
 const step=t=>{const dt=Math.min(40,t-last);last=t;W.rot+=v*dt;v*=Math.exp(-k*dt);d.style.transform=`rotate(${W.rot}deg)`;
  const s2=at();if(s2!==seg){seg=s2;if(navigator.vibrate)try{navigator.vibrate(4)}catch(_){}}
  if(Math.abs(v)>.006)requestAnimationFrame(step);else done()};
 const done=()=>{W.spinning=false;const x=W.items[at()];hint.textContent='Chcete jiný? Roztočte kolo znovu';
  document.getElementById('wres').innerHTML=`<button type="button" class="arow wrow" data-wprev="${esc(x.id)}" aria-label="${esc(x.n)}, otevřít detail"><div class="th">${sceneSq(x)}</div><div><b>${esc(x.n)}</b><span>${CATS[x.c][0]} · ${esc(kmLabel(x))}</span></div><span class="chv">›</span></button>`;
  document.getElementById('wbtns').innerHTML=`<button class="btn g" data-wstart="${esc(x.id)}">${ic('compass')} Jdeme do toho</button><button class="btn ghost" data-wprev="${esc(x.id)}">Detail</button>`};
 requestAnimationFrame(step)}

/* plánovač výletu */
const travel=(x,tr)=>{const k=x.km==='doma'?0:(roadKm(x)??({'v Písku':3,'v Budějovicích':3,'do 20 km':15,'do 60 km':45,'dál':120}[x.km]||10));if(k<5)return {k,min:k?10:0};return {k,min:Math.round(tr==='vlak'?k/45*60+20:k/65*60+5)}};
const hm=m=>{m=((m%1440)+1440)%1440;return `${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`};
const toMin=t=>{const [h,m]=(t||'09:00').split(':').map(Number);return h*60+m};
const dur=m=>m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?' '+m%60+' min':''}`;
const town=x=>{const p=(x.place||'').split(',');return (p.length>1?p[p.length-1]:p[0]).trim()||x.n};
const DEFAULT_BRING={o:['voda','nabitý telefon','něco na zub'],w:['spacák nebo pyžamo','kartáček a hygiena','nabíječka'],tent:['stan','karimatky','čelovky','zápalky']};
function plannerSheet(id){
 const a=D.active.find(k=>String(k.id)===String(id));if(!a)return;const x=byId(id)||a.idea;
 let st={plan:a.plan||'',time:a.time||(x.c==='v'?'18:00':x.c==='h'?'17:00':'09:00'),tr:a.tr||'auto'};
 const items=[...new Set([...(x.bring||[]),...(x.o?DEFAULT_BRING.o:[]),...(x.c==='w'?DEFAULT_BRING.w:[]),...(['tent','night'].includes(x.sc)&&x.c==='w'?DEFAULT_BRING.tent:[])])];
 a.checked=a.checked||[];
 const draw=()=>{
  const t=travel(x,st.tr),H=(HRS[x.c]===30?9:HRS[x.c])*60,act=Math.max(45,H-2*t.min),steps=(x.steps&&x.steps.length?x.steps:['Užijte si to']);const per=Math.round(act/steps.length/15)*15||15;
  let m=toMin(st.time);const rows=[];
  if(t.min){rows.push([m,`Odjezd ${base().from}`,`${st.tr==='vlak'?'Vlakem nebo busem':'Autem'} · asi ${dur(t.min)}${t.k?' · '+t.k+' km':''}`,'go']);m+=t.min}
  steps.forEach((s2,i)=>{rows.push([m,s2,i===0?(t.min?`Na místě${x.place?': '+x.place.split(',')[0]:''}`:'Začátek'):'', 'step']);m+=per});
  if(t.min){rows.push([m,'Cesta domů',`asi ${dur(t.min)}`,'go']);m+=t.min}
  rows.push([m,x.c==='w'?'Konec prvního dne':'Doma, zapsat do deníku','','end']);
  const ll=x.lat?`${x.lat},${x.lon}`:'';const bl=base().ll;
  document.getElementById('plbody').innerHTML=`
  <div class="plrow"><label class="fl" for="plDate">Kdy</label><input type="date" id="plDate" value="${st.plan}" min="${today()}"></div>
  <div class="plrow2"><div><label class="fl" for="plTime">Odjezd</label><input type="time" id="plTime" value="${st.time}"></div>
  ${t.min?`<div><label class="fl">Doprava</label><div class="seg wide">${[['auto','car','Auto'],['vlak','train','Vlak a bus']].map(([k,i,l])=>`<button type="button" class="${st.tr===k?'on':''}" data-tr="${k}">${ic(i)}${l}</button>`).join('')}</div></div>`:''}</div>
  <h3>Harmonogram</h3><ol class="timeline">${rows.map(r=>`<li class="${r[3]}"><span class="tt">${hm(r[0])}</span><div><b>${esc(r[1])}</b>${r[2]?`<small>${esc(r[2])}</small>`:''}</div></li>`).join('')}</ol>
  <p class="note">Časy jsou orientační, cesta je odhad podle vzdálenosti.</p>
  ${t.min?`<div class="links">${x.lat?`<a class="btn ghost sm" href="https://maps.apple.com/?saddr=${bl[0]},${bl[1]}&daddr=${ll}&dirflg=${st.tr==='vlak'?'r':'d'}" target="_blank" rel="noopener">${ic('map')} Apple Mapy</a><a class="btn ghost sm" href="https://mapy.com/fnc/v1/route?start=${bl[1]},${bl[0]}&end=${x.lon},${x.lat}&routeType=${st.tr==='vlak'?'pt':'car_fast'}" target="_blank" rel="noopener">${ic('route')} Mapy.cz</a>`:''}${st.tr==='vlak'?`<a class="btn ghost sm" href="https://idos.cz/vlakyautobusy/spojeni/?f=${encodeURIComponent(base().idos)}&t=${encodeURIComponent(town(x))}" target="_blank" rel="noopener">${ic('train')} Spojení v IDOS</a>`:''}</div>`:''}
  ${items.length?`<h3>Vezměte s sebou <span class="cnt">${a.checked.filter(i=>items.includes(i)).length}/${items.length}</span></h3><div class="checklist">${items.map(i=>`<label class="ck"><input type="checkbox" data-ck="${esc(i)}" ${a.checked.includes(i)?'checked':''}><span>${esc(i)}</span></label>`).join('')}</div>`:''}
  <div class="center" style="margin-top:20px"><button class="btn g" data-a="plsave">Uložit plán</button></div>`;
  const pb=document.getElementById('plbody');
  pb.querySelector('#plDate').onchange=e=>{st.plan=e.target.value};
  pb.querySelector('#plTime').onchange=e=>{st.time=e.target.value||'09:00';draw()};
  pb.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>{st.tr=b.dataset.tr;draw()});
  pb.querySelectorAll('[data-ck]').forEach(c=>c.onchange=()=>{const v=c.dataset.ck;a.checked=a.checked.filter(i=>i!==v);if(c.checked)a.checked.push(v);a.mt=now();save();pb.querySelector('.cnt').textContent=`${a.checked.filter(i=>items.includes(i)).length}/${items.length}`});
  pb.querySelector('[data-a=plsave]').onclick=()=>{Object.assign(a,st,{mt:now()});save();closeL();render();toast(st.plan?`Naplánováno: ${relDay(st.plan)} v ${st.time}`:'Plán uložen')};
 };
 layer(`<div class="hd c-${x.c}">${sceneOf(x)}<div class="cap"><h2>Plán rande</h2><div>${esc(x.n)}</div></div><button class="x" data-a="close" aria-label="Zavřít">×</button></div><div class="ct" id="plbody"></div>`);
 draw();
}

/* oslavy */
function points(){return D.entries.reduce((s,x)=>s+entryPts(x),0)}
function progress(){return {li:lvIdx(points()),badges:earnedNames()}}
/* celebrate() je v 09e-odznaky.js */

/* úvodní průvodce */
const ONB=[['compass','Vyberte délku','Hodinka, večer doma, půl dne, celý den nebo víkend. Aplikace vám ukáže dva nápady a vy si spolu vyberete. Když se nelíbí, dejte „Jiný“.','picnic'],
 ['star','Plňte side questy','Po začátku rande se odemkne malá hravá výzva. Až budete hotoví, zapište rande do deníku s fotkami, hvězdičkami a poznámkou. Za všechno sbíráte body a odznaky.','castle'],
 ['download','Deník máte společný','Co zapíše jeden, uvidí do chvilky i druhý. Deník je v telefonu i v zabezpečeném úložišti, kam máte přístup jen vy dva. Funguje i bez internetu.','cabin']];
function onboarding(i=0){
 const [icn,t,b,sc]=ONB[i];
 layer(`<div class="hd">${scene(sc)}</div><div class="small onb"><div class="dotsnav">${ONB.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div><h2>${t}</h2><p class="muted">${b}</p>
 <div class="center" style="margin-top:18px">${i<ONB.length-1?`<button class="btn g" data-onb="${i+1}">Další</button><button class="btn ghost" data-a="onbdone">Přeskočit</button>`:`<button class="btn g" data-a="onbdone">Jdeme na to</button>`}</div></div>`,()=>{if(!D.onboarded){D.onboarded=1;save()}});
}

async function entryDetail(u){if(window.ND)return entryDetail4(u);
 const e=D.entries.find(k=>k.uid===u);if(!e)return;const x=e.idea;LNOC=x.c==='n';
 layer(`<div class="hd c-${x.c}">${sceneOf(x)}<div class="cap"><h2>${esc(x.n)}</h2><div>${fd(e.date)} · ${CATS[x.c]?CATS[x.c][0]:''}</div></div><button class="x" data-a="close" aria-label="Zavřít">×</button></div>
 <div class="ct"><div style="font-size:30px;letter-spacing:2px;margin-top:10px"><span class="gold">${'★'.repeat(s3(e.stars))}</span><span style="color:var(--line)">${'★'.repeat(3-s3(e.stars))}</span></div>${e.t==='z'?`<div class="ztags">${(e.tags||[]).map(k=>{const z=ZTAGS.find(q=>q[0]===k);return z?`<span>${z[1]}</span>`:''}).join('')}${e.loc&&e.loc.place?`<span class="pl">${ic('pin')}${esc(e.loc.place)}</span>`:''}</div>`:''}${e.by?`<p class="muted" style="margin:6px 0 0">Zapsal${e.by==='SKR'?'a':''} ${e.by}</p>`:''}
 ${e.note?`<p style="font-size:18px;font-weight:700;margin:8px 0 0;white-space:pre-wrap">„${esc(e.note)}“</p>`:'<p class="muted">Bez poznámky.</p>'}
 ${x.q?`<div class="quest ${e.quest?'qok':'qno'}">${ic(e.quest?'check':'xmark')}<div><b>Side quest ${e.quest?'splněn':'nesplněn'}${e.quest?` <span class="qpts">+${QPTS} bodů</span>`:''}</b>${esc(x.q)}</div></div>`:''}
 ${rxHtml(e)}
 <h3>Fotky</h3>${e.photos.length?`<div class="photos">${e.photos.map(p=>`<button class="ph" data-view="${p}"><img alt="" data-ph="${p}"></button>`).join('')}</div>`:'<p class="muted">Žádné fotky.</p>'}
 ${(()=>{const l=eLoc(e),pl=ePlace(e);if(!pl&&!l)return '';const u={n:x.n,place:pl,lat:l?l.lat:null,lon:l?l.lon:null};return `<p style="margin-top:16px"><a class="maplink" href="${mapsUrl(u)}" target="_blank" rel="noopener">${esc(pl||'Místo na mapě')} · v mapách</a></p>`})()}
 <div class="eacts"><button class="btn ghost" data-editentry="${e.uid}">${ic('edit')} Upravit</button><button class="btn warn" data-delentry="${e.uid}">${ic('trash')} Smazat</button></div></div>`);const rs=document.getElementById('rxs');if(rs)rs.onclick=()=>reactNote(u,document.getElementById('rxc').value.trim())}

function dayList(day){const arr=D.entries.filter(e=>e.date===day);if(arr.length===1)return entryDetail(arr[0].uid);layer(`<div class="small"><h2>${fd(day)}</h2>${entryList(arr)}<div class="center" style="margin-top:16px"><button class="btn ghost" data-a="close">Zavřít</button></div></div>`)}

/* vlastní nápady */
const areaOf=t=>/Písk|Písec|Písek/.test(t)?'pisek':/Budějovic|Buďk|Buděk/.test(t)?'cb':null;
function customForm(editId){
 const ex=editId?D.custom.find(c=>c.id===editId):null;let scn=ex?ex.sc:'forest';
 const sel=(id,opts,v)=>`<select id="${id}" hidden>${opts.map(([val,l])=>`<option value="${val}" ${String(val)===String(v)?'selected':''}>${l}</option>`).join('')}</select><div class="chips csel" data-for="${id}" role="radiogroup">${opts.map(([val,l])=>`<button type="button" class="chip${String(val)===String(v)?' on':''}" role="radio" aria-checked="${String(val)===String(v)}" data-v="${val}">${l}</button>`).join('')}</div>`;
 const selSync=id=>{const s=document.getElementById(id),w=document.querySelector(`.csel[data-for="${id}"]`);if(!s||!w)return;w.querySelectorAll('button').forEach(b=>{const on=b.dataset.v===String(s.value);b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})};
 layer(`<div class="small"><h2>${ex?'Upravit nápad':'Nový vlastní nápad'}</h2>
 <label class="fl" for="cn">Název</label><input type="text" id="cn" maxlength="60" value="${esc(ex?ex.n:'')}" placeholder="Třeba Snídaně na střeše">
 <label class="fl" for="cd">Krátký popis</label><textarea id="cd" rows="2" maxlength="200">${esc(ex?ex.d:'')}</textarea>
 <div class="row2"><div><label class="fl" for="cc">Délka</label>${sel('cc',Object.entries(CATS).filter(([k])=>k!=='z').map(([k,c])=>[k,c[0]]),ex?ex.c:'p')}</div><div><label class="fl" for="co">Kde</label>${sel('co',[[1,'Venku'],[0,'Doma / uvnitř']],ex?ex.o:1)}</div></div>
 <div class="row2"><div><label class="fl" for="cp">Cena</label>${sel('cp',[[0,'Zdarma'],[1,'do 200 Kč'],[2,'do 1000 Kč'],[3,'nad 1000 Kč']],ex?ex.p:0)}</div><div><label class="fl" for="ce">Náročnost</label>${sel('ce',[[1,'Pohoda'],[2,'Procházka'],[3,'Dobrodružství']],ex?ex.e:1)}</div></div>
 <label class="fl" for="ca">Kam patří</label>${sel('ca',[['pisek','Písek'],['cb','Buďky'],['cz','Celé Česko (všude)']],ex?(ex.area||areaOf([ex.n,ex.d,ex.place].join(' '))||loc()):loc())}
 <label class="fl" for="ck">Jak daleko</label>${sel('ck',DIST.map(d=>[d,d==='v Budějovicích'?'V Buďkách':d[0].toUpperCase()+d.slice(1)]),ex?ex.km:'v Písku')}
 <label class="fl">Obrázek</label><div class="scenes" id="scs">${window.SCENES.keys.map((k,i)=>`<button type="button" data-sc="${k}" class="${k===scn?'on':''}${i>=12&&k!==scn?' more':''}" aria-label="${k}">${scene(k,'p',0,1,k)}</button>`).join('')}</div><button type="button" class="btn ghost scmore" id="scmore">Další obrázky (${window.SCENES.keys.length-12-(window.SCENES.keys.indexOf(scn)>=12?1:0)})</button>
 <label class="fl" for="cs">Co dělat (každý krok na nový řádek)</label><textarea id="cs" rows="3">${esc(ex?(ex.steps||[]).join('\n'):'')}</textarea>
 <label class="fl" for="cpl">Místo (nepovinné)</label><input type="text" id="cpl" value="${esc(ex?ex.place||'':'')}">
 <label class="fl" for="cq">Side quest</label><input type="text" id="cq" value="${esc(ex?ex.q||'':'')}" placeholder="Malá hravá výzva">
 <label class="check"><input type="checkbox" id="cy" ${ex&&ex.yum?'checked':''}><span>Počítá se jako ňaminka (jídlo, kafe, zákusek)</span></label>
 <div class="center" style="margin-top:20px"><button class="btn g" id="csave">Uložit nápad</button><button class="btn ghost" data-a="close">Zrušit</button></div></div>`);
 document.querySelectorAll('#layer .csel').forEach(w=>w.onclick=ev=>{const b=ev.target.closest('button[data-v]');if(!b)return;const s=document.getElementById(w.dataset.for);s.value=b.dataset.v;s.dispatchEvent(new Event('change'));selSync(w.dataset.for)});
 {const mb=document.getElementById('scmore');if(mb)mb.onclick=()=>{document.getElementById('scs').classList.add('all');mb.remove()}}
 /* oblast se sama předvyplní podle textu, dokud ji uživatel nezmění ručně */
 {const ca=document.getElementById('ca');let touched=!!(ex&&ex.area);ca.onchange=()=>{touched=true};const auto=()=>{if(touched)return;const g=areaOf(['cn','cd','cpl'].map(i=>document.getElementById(i).value).join(' '));if(g){ca.value=g;selSync('ca')}};['cn','cd','cpl'].forEach(i=>document.getElementById(i).addEventListener('input',auto))}
 document.getElementById('scs').onclick=e=>{const b=e.target.closest('[data-sc]');if(!b)return;scn=b.dataset.sc;document.querySelectorAll('#scs button').forEach(k=>k.classList.toggle('on',k===b))};
 document.getElementById('csave').onclick=()=>{
  const v=id=>document.getElementById(id).value.trim();const n=v('cn');if(!n){toast('Doplňte název');return}
  const o={id:ex?ex.id:'own_'+uid(),own:1,mt:now(),c:v('cc'),sc:scn,n,d:v('cd'),p:+v('cp'),e:+v('ce'),km:v('ck'),kmv:0,area:v('ca'),o:+v('co'),steps:v('cs').split('\n').map(s=>s.trim()).filter(Boolean),place:v('cpl'),bring:[],q:v('cq'),yum:document.getElementById('cy').checked?1:0,tags:document.getElementById('cy').checked?['jidlo']:[]};
  if(ex)Object.assign(ex,o);else D.custom.push(o);save();reindex();closeL();render();toast(ex?'Nápad upraven':'Nápad přidán mezi ostatní')};
}
function customList(){layer(`<div class="small"><h2>Vlastní nápady</h2><p class="muted" style="margin:0 0 12px">Nápady, které jste si vymysleli sami. Nabízí se stejně jako ostatní.</p><button class="btn pri wide" data-a="custom" style="margin-bottom:6px">${ic('plus')} Přidat vlastní nápad</button>${D.custom.length?'':'<p class="muted" style="margin-top:12px">Zatím tu žádný není.</p>'}${D.custom.map(c=>`<div class="arow" style="margin-top:8px"><div class="th">${sceneSq(c)}</div><div><b>${esc(c.n)}</b><span>${CATS[c.c][0]}</span></div><div style="margin-left:auto;display:flex;gap:6px;flex:none"><button class="btn ghost sm ib" data-cedit="${c.id}" aria-label="Upravit">${ic('edit')}</button><button class="btn warn sm ib" data-cdel="${c.id}" aria-label="Smazat">${ic('trash')}</button></div></div>`).join('')}<div class="center" style="margin-top:18px"><button class="btn ghost" data-a="close">Zavřít</button></div></div>`)}

/* balíčky a záloha */
const validIdea=x=>x&&x.id&&x.n&&CATS[x.c]&&typeof x.d==='string';
async function importPack(file){
 try{const j=JSON.parse(await file.text());const arr=Array.isArray(j)?j:j.ideas;if(!Array.isArray(arr))throw new Error('Soubor neobsahuje nápady');
  const have=new Set(allIdeas().map(x=>x.id));let n=0,up=0,bad=0;
  arr.forEach(x=>{if(!validIdea(x)){bad++;return}const id='pk_'+String(x.id);const obj={...x,id,sc:window.SCENES.keys.includes(x.sc)?x.sc:'forest',steps:x.steps||[],bring:x.bring||[],p:+x.p||0,e:+x.e||1};
   const ix=D.packs.findIndex(k=>k.id===id);
   if(ix>=0){D.packs[ix]=obj;up++;D.entries.forEach(e=>{if(e.id===id)e.idea={...e.idea,n:obj.n,place:obj.place||'',lat:obj.lat||null,lon:obj.lon||null}});D.active.forEach(a=>{if(a.id===id)a.idea={...a.idea,...snap(obj),d:obj.d}});return}
   if(have.has(id))return;D.packs.push(obj);have.add(id);n++});
  await save();reindex();render();toast(n||up?[n?`Přidáno ${n} ${plural(n,'nový nápad','nové nápady','nových nápadů')}`:'',up?`aktualizováno ${up}`:''].filter(Boolean).join(', ')+(bad?`, ${bad} vadných přeskočeno`:''):'Žádné nové nápady, tenhle balíček už máte')}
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
 if(j.kind==='sync'){readSync(file);return}
 confirmBox('Obnovit ze zálohy?',`Záloha z ${fd(j.date||today())} obsahuje ${j.state.entries.length} ${plural(j.state.entries.length,'zápis','zápisy','zápisů')}. Zápisy a fotky ze zálohy se doplní do společného deníku. Nic, co v něm už je, se nesmaže.`,'Obnovit',async()=>{
  try{for(const [k,u] of Object.entries(j.photos||{})){if(await DB.get('photos',k))continue;const b=await (await fetch(u)).blob();await DB.put('photos',k,b)}
   const r=mergePlan({entries:j.state.entries||[],active:j.state.active||[],tried:j.state.tried||[],custom:j.state.custom||[],packs:j.state.packs||[],rewards:j.state.rewards||[],gone:{}});
   Object.assign(D,{entries:r.entries,active:r.active,tried:r.tried,custom:r.custom,packs:r.packs,rewards:r.rewards,gone:r.G});await save();reindex();render();toast('Záloha doplněna do deníku')}
  catch(err){toast('Obnova se nepovedla: '+err.message)}},true)}


/* ---------- společný deník: synchronizace souborem ---------- */
const WHO={sara:{n:'Sára',k:'SKR',to:'SKR',from:'od SKR',file:'Sary'},fila:{n:'Fíla',k:'FKR',to:'FKR',from:'od FKR',file:'Fily'}};
const other=()=>D.me==='sara'?WHO.fila:D.me==='fila'?WHO.sara:null;
async function sendSync(){
 const me=WHO[D.me];if(!me){toast('Nejdřív vyberte, čí je tenhle telefon');return}
 toast('Připravuji soubor…');
 try{const photos={};for(const k of [...(D.cover&&D.cover.k?[D.cover.k]:[]),...(D.fb||[]).map(f=>f.shot).filter(Boolean)]){const b=await DB.get('photos',k);if(b)photos[k]=await blobToData(b)}for(const e of D.entries)for(const k of e.photos||[]){if(photos[k])continue;const b=await DB.get('photos',k);if(b)photos[k]=await blobToData(b)}
  const state={entries:D.entries,active:D.active,tried:D.tried,custom:D.custom,packs:D.packs,rewards:D.rewards||[],cover:D.cover||null,home:D.home||null,goal:D.goal||1,goalMt:D.goalMt||0,votes:D.votes||{},votesMt:D.votesMt||{},fb:D.fb||[],gone:D.gone||{}};
  const blob=new Blob([JSON.stringify({app:'vypravy',kind:'sync',version:1,date:today(),from:D.me,state,photos})],{type:'application/json'});
  const name=`vypravy-od-${me.file}-${today()}.json`;const file=new File([blob],name,{type:'application/json'});
  const o=other();
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Výpravy pro '+(o?o.to:'druhý telefon')});toast('Soubor připraven');return}catch(e){if(e.name==='AbortError')return}}
  const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download=name;document.body.appendChild(l);l.click();setTimeout(()=>{URL.revokeObjectURL(l.href);l.remove()},4000);toast('Soubor je ve Stažených souborech')}
 catch(err){toast('Soubor se nepovedlo připravit: '+err.message)}}
function mergePlan(inc){
 const G={...(D.gone||{})};for(const [k,v] of Object.entries(inc.gone||{}))G[k]=Math.max(G[k]||0,v);
 const r={G,add:0,upd:0,del:0,ph:[],mine:0};
 const byKey=(arr,key)=>new Map((arr||[]).map(x=>[key(x),x]));
 const mergeList=(loc,remote,key,pre)=>{const L=byKey(loc,key),Rm=byKey(remote,key),out=[];const c=r[pre]={add:0,upd:0,del:0};
  for(const [k,x] of L){if(G[pre+k]){r.del++;c.del++;continue}const y=Rm.get(k);if(y&&(y.mt||0)>(x.mt||0)){out.push(y);r.upd++;c.upd++}else{out.push(x);if(!y)r.mine++}}
  for(const [k,y] of Rm){if(L.has(k)||G[pre+k])continue;out.push(y);r.add++;c.add++}
  return out};
 /* stejná výprava zapsaná na obou telefonech ve stejný den = jeden zápis */
 const loc=D.entries.map(e=>({...e}));const lu=new Set(loc.map(e=>e.uid));let twin=0;
 for(const y of inc.entries||[]){if(lu.has(y.uid)||G['e:'+y.uid])continue;const x=loc.find(e=>String(e.id)===String(y.id)&&e.date===y.date&&!G['e:'+e.uid]);if(!x)continue;
  x.photos=[...new Set([...(x.photos||[]),...(y.photos||[])])];if(y.note&&y.note!==x.note&&!(x.note||'').includes(y.note))x.note=x.note?x.note+'\n\n'+y.note:y.note;x.stars=Math.max(x.stars||0,y.stars||0);x.quest=x.quest||y.quest;x.mt=Date.now();G['e:'+y.uid]=Date.now();twin++}
 r.entries=mergeList(loc,inc.entries,e=>e.uid,'e:');
 {const rxOf=new Map();for(const e of [...loc,...(inc.entries||[])])if(e&&e.rx){const o=rxOf.get(e.uid)||{};for(const [w,x] of Object.entries(e.rx))if(!o[w]||(x.mt||0)>(o[w].mt||0))o[w]=x;rxOf.set(e.uid,o)}
  r.entries=r.entries.map(e=>{const o=rxOf.get(e.uid);if(!o)return e;const cur=JSON.stringify(e.rx||{}),nx=JSON.stringify(o);return cur===nx?e:{...e,rx:o}})}r.upd+=twin;r['e:'].upd+=twin;r.mine+=twin;
 const done=new Set(r.entries.map(e=>String(e.id)));
 r.custom=mergeList(D.custom,inc.custom,c=>c.id,'c:');
 r.active=mergeList(D.active,inc.active,x=>x.id+':'+x.start,'a:').filter(x=>!done.has(String(x.id)));
 const seen=new Set();r.active=r.active.filter(x=>{const k=String(x.id);if(seen.has(k))return false;seen.add(k);return true}).slice(0,3);
 r.tried=[...new Set([...(D.tried||[]),...(inc.tried||[])].map(String))].filter(id=>!done.has(id)&&!r.active.some(x=>String(x.id)===id));
 const pk=byKey(D.packs,x=>x.id);r.packs=[...D.packs];for(const x of inc.packs||[])if(!pk.has(x.id)){r.packs.push(x);r.npk=(r.npk||0)+1}
 /* odměny z truhel: jedna na úroveň, novější výběr nebo „užito“ vyhrává */
 {const m=new Map();for(const x of [...(D.rewards||[]),...(inc.rewards||[])]){const o=m.get(x.lv);if(!o||(x.mt||0)>(o.mt||0))m.set(x.lv,x)}r.rewards=[...m.values()]}
 {const a=D.cover,b=inc.cover;r.cover=!a?b||null:!b?a:((b.mt||0)>(a.mt||0)?b:a)}
 {const a=D.home,b=inc.home;r.home=!a?b||null:!b?a:((b.mt||0)>(a.mt||0)?b:a)}
 /* týdenní cíl, hlasy Chceme oba (každý svoje), hlášení */
 {const g=inc.goal&&typeof inc.goal==='object'?inc.goal:inc.goalMt?{g:inc.goal,mt:inc.goalMt}:null;if(g&&(g.mt||0)>(D.goalMt||0)){r.goal=g.g;r.goalMt=g.mt}else{r.goal=D.goal;r.goalMt=D.goalMt}}
 {r.votes={...(D.votes||{})};r.votesMt={...(D.votesMt||{})};for(const [w,o0] of Object.entries(inc.votes||{})){const o=o0&&o0.v&&typeof o0.v==='object'?o0:{v:o0,mt:(inc.votesMt||{})[w]||0};if((o.mt||0)>(r.votesMt[w]||0)){r.votes[w]=o.v;r.votesMt[w]=o.mt}}}
 {const m=new Map();for(const f of [...(D.fb||[]),...(inc.fb||[])]){const o=m.get(f.id);if(!o||(f.mt||0)>(o.mt||0))m.set(f.id,f)}r.fb=[...m.values()].sort((p,q)=>(q.mt||0)-(p.mt||0))}
 return r}
async function readSync(file){
 let j;try{j=JSON.parse(await file.text());if(j.app!=='vypravy'||!j.state)throw new Error('Tohle není soubor z Výprav')}catch(err){toast('Soubor nejde načíst: '+err.message);return}
 if(j.from&&j.from===D.me){toast('Tenhle soubor je z vašeho vlastního telefonu');return}
 const r=mergePlan(j.state);const src=WHO[j.from]?WHO[j.from].from:'z druhého telefonu';
 const ph=[...r.entries.flatMap(e=>e.photos||[]),...(r.cover&&r.cover.k?[r.cover.k]:[])].filter(k=>j.photos&&j.photos[k]);
 const E=r['e:'],A=r['a:'],C=r['c:'],P=(n,w)=>n?`${n} ${plural(n,...w)}`:'';
 const lines=[P(E.add,['nový zápis v deníku','nové zápisy v deníku','nových zápisů v deníku']),P(E.upd,['upravený zápis','upravené zápisy','upravených zápisů']),P(E.del,['smazaný zápis','smazané zápisy','smazaných zápisů']),
  P(A.add,['rozběhnuté rande','rozběhnutá rande','rozběhnutých rande']),P(A.del,['ukončené rande','ukončená rande','ukončených rande']),A.upd?'upravený plán rande':'',
  P(C.add,['vlastní nápad','vlastní nápady','vlastních nápadů']),P(C.upd,['upravený vlastní nápad','upravené vlastní nápady','upravených vlastních nápadů']),P(C.del,['smazaný vlastní nápad','smazané vlastní nápady','smazaných vlastních nápadů']),
  P(r.npk,['nápad z balíčku','nápady z balíčků','nápadů z balíčků']),P(ph.filter(k=>!D.entries.some(e=>(e.photos||[]).includes(k))).length,['fotka','fotky','fotek'])].filter(Boolean);
 if(!lines.length){D.lastSync=today();await save();render();toast(r.mine?'Od druhého nic nového. Pošlete mu teď svůj soubor.':'Máte oba totéž');return}
 confirmBox('Sloučit deníky?',`Soubor ${esc(src)} z ${fd(j.date||today())} přinese:</p><ul class="mlist">${lines.map(l=>`<li>${l}</li>`).join('')}</ul><p class="muted">Nic se nezdvojí. Když jste stejnou věc upravili oba, platí novější úprava.`,'Sloučit',async()=>{
  try{for(const k of ph){if(await DB.get('photos',k))continue;const b=await (await fetch(j.photos[k])).blob();await DB.put('photos',k,b)}
   const keep=new Set(r.entries.flatMap(e=>e.photos||[]));for(const e of D.entries)for(const k of e.photos||[])if(!keep.has(k))await DB.del('photos',k);
   Object.assign(D,{entries:r.entries,active:r.active,tried:r.tried,custom:r.custom,packs:r.packs,rewards:r.rewards,cover:r.cover,home:r.home,goal:r.goal,goalMt:r.goalMt,votes:r.votes,votesMt:r.votesMt,fb:r.fb,gone:r.G,lastSync:today()});await save();reindex();render();
   const o=other();if(r.mine)layer(`<div class="dlg"><h2>Sloučeno</h2><p class="muted">Máte i věci, které ${o?esc(o.n):'druhý telefon'} ještě nemá. Pošlete ${o?esc(o.to):'mu'} teď svůj soubor, ať máte oba totéž.</p><div class="acts"><button class="btn ghost" data-a="close">Později</button><button class="btn g" data-a="sendsync">Poslat ${o?esc(o.to):''}</button></div></div>`);else toast('Sloučeno, máte oba totéž')}
  catch(err){toast('Sloučení se nepovedlo: '+err.message)}})}


/* ---------- společný deník přes Supabase ----------
   Bezpečnost: v aplikaci je jen adresa projektu a veřejný (publishable) klíč. K datům pustí databáze
   jen přihlášené členy páru (Row Level Security). Fotky jsou v neveřejném úložišti. Data zůstávají i v telefonu
   (aplikace funguje offline) a při připojení se obě strany sloučí stejnou logikou jako dřív soubory. */
const SB={url:'https://tnjudqhvwrbxnkjrdzer.supabase.co',key:'sb_publishable_AeSX_H78iz_zx0Wu4WgLYg_xDaYUPTG'};
const CLOUD={s:null,busy:false,pend:false,last:0,err:'',t:null,first:false};
const canon=v=>v===null||typeof v!=='object'?JSON.stringify(v):Array.isArray(v)?'['+v.map(canon).join(',')+']':'{'+Object.keys(v).filter(k=>v[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+canon(v[k])).join(',')+'}';
async function sbAuth(path,body,method='POST',bearer){
 let r;try{r=await fetch(SB.url+'/auth/v1/'+path,{method,headers:{apikey:SB.key,'Content-Type':'application/json',...(bearer?{Authorization:'Bearer '+bearer}:{})},body:JSON.stringify(body)})}
 catch(e){const x=new Error('Bez připojení k internetu');x.offline=true;throw x}
 const j=await r.json().catch(()=>({}));
 if(!r.ok){const m=String(j.error_description||j.msg||j.message||j.error||'').toLowerCase();const x=new Error(m.includes('invalid login')||m.includes('invalid_grant')&&path.includes('password')?'Špatný e-mail nebo heslo':m.includes('rate')||r.status===429?'Moc pokusů, zkuste to za chvíli':m.includes('weak')||m.includes('at least')?'Heslo je moc slabé, zvolte delší':m.includes('same')?'Nové heslo musí být jiné než staré':'Nepovedlo se ('+r.status+')');x.status=r.status;x.code=j.error_code||j.error||'';throw x}
 return j}
async function keepSession(j,extra){CLOUD.s={...(CLOUD.s||{}),at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,uid:j.user?j.user.id:CLOUD.s.uid,email:j.user?j.user.email:CLOUD.s.email,...(extra||{})};await DB.put('kv','session',CLOUD.s)}
async function token(){
 if(!CLOUD.s)throw Object.assign(new Error('Nepřihlášeno'),{nologin:true});
 if(Date.now()<CLOUD.s.exp-90000)return CLOUD.s.at;
 try{await keepSession(await sbAuth('token?grant_type=refresh_token',{refresh_token:CLOUD.s.rt}))}
 catch(e){if(!e.offline&&e.status>=400&&e.status<500){await logout(true);throw Object.assign(new Error('Přihlášení vypršelo'),{nologin:true})}throw e}
 return CLOUD.s.at}
async function sb(path,opt={}){
 const t=await token();let r;
 try{r=await fetch(SB.url+path,{cache:'no-store',...opt,headers:{apikey:SB.key,Authorization:'Bearer '+t,...(opt.headers||{})}})}
 catch(e){throw Object.assign(new Error('Bez připojení k internetu'),{offline:true})}
 if(!r.ok){const x=new Error('Server odpověděl '+r.status);x.status=r.status;x.body=await r.text().catch(()=>'');throw x}
 return r}
async function login(email,pw){
 const j=await sbAuth('token?grant_type=password',{email:email.trim().toLowerCase(),password:pw});
 CLOUD.s=null;await keepSession(j);
 if(!(await DB.get('kv','precloud').catch(()=>null)))await DB.put('kv','precloud',JSON.parse(JSON.stringify(D))); /* pojistka: kopie deníku před prvním srovnáním */
 const m=await (await sb(`/rest/v1/members?select=couple_id,name&user_id=eq.${CLOUD.s.uid}`)).json();
 if(!m.length){await logout(true);throw new Error('Účet není přiřazený k vašemu páru')}
 await keepSession(j,{couple:m[0].couple_id,name:m[0].name});
 D.me=m[0].name==='Sára'?'sara':'fila';await DB.put('kv','state',D);CLOUD.first=true}
async function logout(silent){CLOUD.s=null;await DB.del('kv','session').catch(()=>{});if(!silent){render();showGate()}}
const PRE={entry:'e:',active:'a:',custom:'c:'};
async function pageRows(c){const out=[];for(let off=0;;off+=1000){const a=await (await sb(`/rest/v1/records?select=kind,id,data,deleted,updated_at&couple_id=eq.${c}&order=kind,id&limit=1000&offset=${off}`)).json();out.push(...a);if(a.length<1000)return out}}
async function listPhotos(c){const out=new Map();for(let off=0;;off+=1000){const a=await (await sb('/storage/v1/object/list/photos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefix:c+'/',limit:1000,offset:off,sortBy:{column:'name',order:'asc'}})})).json();for(const o of a)if(o.name&&o.name.endsWith('.jpg'))out.set(o.name.slice(0,-4),o);if(a.length<1000)return out}}
function schedSync(){if(!CLOUD_ON||!CLOUD.s)return;clearTimeout(CLOUD.t);CLOUD.t=setTimeout(()=>cloudSync(),1500)}
async function cloudSync(manual){
 if(!CLOUD_ON||!CLOUD.s||!CLOUD.s.couple)return;
 if(CLOUD.busy){CLOUD.pend=true;return}
 CLOUD.busy=true;const rev0=SAVEREV;const before=canon([D.entries,D.active,D.custom,D.tried,D.packs.length,D.rewards||[],D.cover||0,D.goal||1,D.votes||0,D.fb||0]);
 try{
  const c=CLOUD.s.couple;
  /* 1) stáhnout, co je v cloudu */
  const rows=await pageRows(c);const remote=new Map(rows.map(r=>[r.kind+'|'+r.id,r]));
  const inc={entries:[],active:[],custom:[],tried:[],packs:[],rewards:[],gone:{}};
  for(const r of rows){if(r.deleted){if(PRE[r.kind])inc.gone[PRE[r.kind]+r.id]=Date.parse(r.updated_at)||now();continue}
   if(r.kind==='entry')inc.entries.push(r.data);else if(r.kind==='active')inc.active.push(r.data);else if(r.kind==='custom')inc.custom.push(r.data);else if(r.kind==='tried')inc.tried.push(r.id);else if(r.kind==='pack')inc.packs.push(r.data);else if(r.kind==='setting'&&String(r.id).startsWith('reward-lv'))inc.rewards.push(r.data);else if(r.kind==='setting'&&r.id==='cover')inc.cover=r.data;else if(r.kind==='setting'&&r.id==='home')inc.home=r.data;else if(r.kind==='setting'&&r.id==='goal')inc.goal=r.data;else if(r.kind==='setting'&&String(r.id).startsWith('vote-'))(inc.votes=inc.votes||{})[r.id.slice(5)]=r.data;else if(r.kind==='setting'&&String(r.id).startsWith('fb-'))(inc.fb=inc.fb||[]).push(r.data)}
  /* 2) sloučit s telefonem (nic se nezdvojí, novější úprava vyhrává, smazání se přenáší) */
  const m=mergePlan(inc);
  /* 3) stáhnout fotky, které v telefonu chybí */
  const need=new Set([...m.entries.flatMap(e=>e.photos||[]),...(m.fb||[]).map(f=>f.shot).filter(Boolean),...(m.cover&&m.cover.k?[m.cover.k]:[])]);
  for(const k of need){if(await DB.get('photos',k))continue;try{await DB.put('photos',k,await (await sb(`/storage/v1/object/authenticated/photos/${c}/${encodeURIComponent(k)}.jpg`)).blob())}catch(e){if(e.offline||e.nologin)throw e}}
  /* 4) uložit sloučený stav do telefonu */
  if(SAVEREV!==rev0){CLOUD.pend=true;return} /* mezitím jste něco uložili: srovnat znovu, nic nepřepsat */
  const drop=[];for(const e of D.entries)for(const k of e.photos||[])if(!need.has(k))drop.push(k);
  Object.assign(D,{entries:m.entries,active:m.active,tried:m.tried,custom:m.custom,packs:m.packs,rewards:m.rewards,cover:m.cover,home:m.home,goal:m.goal,goalMt:m.goalMt,votes:m.votes,votesMt:m.votesMt,fb:m.fb,gone:m.G});
  await DB.put('kv','state',D);for(const k of drop)await DB.del('photos',k);
  /* 5) nahrát fotky, které v cloudu chybí */
  const listed=await listPhotos(c);
  for(const k of need){if(listed.has(k))continue;const b=await DB.get('photos',k);if(!b)continue;await sb(`/storage/v1/object/photos/${c}/${encodeURIComponent(k)}.jpg`,{method:'POST',headers:{'Content-Type':'image/jpeg','x-upsert':'true'},body:b})}
  /* 6) poslat záznamy, které se v cloudu liší */
  const out=[];
  const put=(kind,id,data)=>{id=String(id);const r=remote.get(kind+'|'+id);if(!r||r.deleted||canon(r.data)!==canon(data))out.push({couple_id:c,kind,id,data,deleted:false})};
  const del=(kind,id)=>{const r=remote.get(kind+'|'+id);if(!r||!r.deleted)out.push({couple_id:c,kind,id,data:{},deleted:true})};
  D.entries.forEach(e=>put('entry',e.uid,e));D.active.forEach(a=>put('active',a.id+':'+a.start,a));D.custom.forEach(x=>put('custom',x.id,x));
  D.tried.forEach(id=>put('tried',id,{}));D.packs.forEach(x=>put('pack',x.id,x));(D.rewards||[]).forEach(x=>put('setting','reward-lv'+x.lv,x));if(D.cover)put('setting','cover',D.cover);if(D.home)put('setting','home',D.home);if(D.goalMt)put('setting','goal',{g:D.goal||1,mt:D.goalMt});for(const w of ['SKR','FKR'])if(D.votes&&D.votes[w])put('setting','vote-'+w,{v:D.votes[w],mt:(D.votesMt||{})[w]||0});(D.fb||[]).forEach(f=>put('setting','fb-'+f.id,f)); /* odměny z truhel: databáze povoluje jen dané druhy záznamů, proto jako 'setting' */
  for(const k of Object.keys(D.gone||{})){const kind=Object.keys(PRE).find(n=>k.startsWith(PRE[n]));if(kind)del(kind,k.slice(PRE[kind].length))}
  for(let i=0;i<out.length;i+=200)await sb('/rest/v1/records?on_conflict=couple_id,kind,id',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(out.slice(i,i+200))});
  /* 7) uklidit fotky smazaných zápisů (jen starší než 2 dny, ať se nesmaže nic rozpracovaného) */
  const old=[...listed].filter(([k,o])=>!need.has(k)&&Date.now()-Date.parse(o.created_at||o.updated_at||0)>2*864e5).map(([k])=>`${c}/${k}.jpg`);
  if(old.length)await sb('/storage/v1/object/photos',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefixes:old})});
  CLOUD.last=Date.now();CLOUD.err='';
  if(CLOUD.first){CLOUD.first=false;toast('Hotovo, deník je společný')}else if(manual)toast('Srovnáno, máte oba totéž');
  const changed=canon([D.entries,D.active,D.custom,D.tried,D.packs.length,D.rewards||[],D.cover||0,D.goal||1,D.votes||0,D.fb||0])!==before;
  if(changed)reindex();
  const typing=document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if((changed||S.tab==='nast')&&!typing)render();
  if(changed)checkCeleb();
 }catch(e){
  CLOUD.err=e.nologin?'Je potřeba se znovu přihlásit':e.offline?'Bez internetu. Zápisy jsou uložené v telefonu a srovnají se samy.':e.status?'Srovnání se teď nepovedlo, zkusím to znovu za chvíli.':(e.message||'Srovnání se teď nepovedlo, zkusím to znovu za chvíli.');
  if(e.nologin)showGate();else if(manual)toast(CLOUD.err);
  if(S.tab==='nast'&&!(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)))render();
 }finally{CLOUD.busy=false;if(CLOUD.pend){CLOUD.pend=false;schedSync()}}}
const ago=t=>{if(!t)return 'zatím ne';const m=Math.round((Date.now()-t)/6e4);return m<1?'před chvílí':m<60?`před ${m} min`:`v ${new Date(t).getHours()}:${String(new Date(t).getMinutes()).padStart(2,'0')}`};
function cloudBlock(){const s=CLOUD.s;if(!s)return '';
 return `<div class="setblock sync"><b>Společný deník</b><p class="note" style="margin:4px 0 12px">Přihlášen${s.name==='Sára'?'a':''} ${s.name==='Sára'?'SKR':s.name?'FKR':''} (${esc(s.email||'')}). Deník se sám srovnává s telefonem ${s.name==='Sára'?'FKR':'SKR'}.<br><span class="${CLOUD.err?'cerr':'cok'}">${CLOUD.err?esc(CLOUD.err):'Srovnáno '+ago(CLOUD.last)}</span></p>
 <div class="syncbtns"><button class="btn ghost" data-a="syncnow">${ic('refresh')}Srovnat teď</button><button class="btn ghost" data-a="pwchange">Změnit heslo</button></div><button class="linkb" data-a="logout">Odhlásit se</button></div>`}
function showGate(){if(document.getElementById('gate'))return;const g=document.createElement('div');g.id='gate';g.className='gate';
 g.innerHTML=`<form class="gin" autocomplete="on">${HLOGO}<h1>Výpravy SKR<span class="amp">&amp;</span>FKR</h1><p>Přihlaste se, ať máte deník společný na obou telefonech.</p>
 <label class="fl" for="gem">E-mail</label><input id="gem" type="email" autocomplete="username" inputmode="email" autocapitalize="off" required>
 <label class="fl" for="gpw">Heslo</label><input id="gpw" type="password" autocomplete="current-password" required>
 <p class="gerr" id="gerr" role="alert"></p><button class="btn g" type="submit" id="gbtn">Přihlásit se</button>${D.entries.length?`<button class="btn ghost" type="button" id="gbak">${ic('download')}Nejdřív uložit zálohu do souboru</button>`:''}
 <p class="gnote">Deník je uložený v telefonu i v zabezpečeném úložišti. Přístup k němu máte jen vy dva a aplikace funguje i bez internetu.</p></form>`;
 document.body.appendChild(g);
 const gb=g.querySelector('#gbak');if(gb)gb.onclick=()=>backup();
 g.querySelector('form').onsubmit=async ev=>{ev.preventDefault();const b=g.querySelector('#gbtn'),er=g.querySelector('#gerr');b.disabled=true;b.textContent='Přihlašuji…';er.textContent='';
  try{await login(g.querySelector('#gem').value,g.querySelector('#gpw').value);g.remove();render();toast('Přihlášeno, srovnávám deník…');cloudSync()}
  catch(e){er.textContent=e.message;b.disabled=false;b.textContent='Přihlásit se'}}}
function pwChange(){layer(`<div class="dlg"><h2>Změnit heslo</h2><label class="fl" for="np1">Nové heslo (aspoň 10 znaků)</label><input id="np1" type="password" autocomplete="new-password"><label class="fl" for="np2">Nové heslo znovu</label><input id="np2" type="password" autocomplete="new-password"><p class="gerr" id="nperr"></p><div class="acts"><button class="btn ghost" data-a="close">Zrušit</button><button class="btn g" id="npok">Uložit heslo</button></div></div>`);
 document.getElementById('npok').onclick=async()=>{const a=document.getElementById('np1').value,b=document.getElementById('np2').value,er=document.getElementById('nperr');
  if(a.length<10){er.textContent='Heslo musí mít aspoň 10 znaků';return}if(a!==b){er.textContent='Hesla se neshodují';return}
  try{await sbAuth('user',{password:a},'PUT',await token());closeL();toast('Heslo změněno')}catch(e){er.textContent=e.message}}}

/* ---------- vzhled podle slunce ---------- */
function sunTimes(date,lat,lon){
 const rad=Math.PI/180,J=date.getTime()/864e5+2440587.5,n=Math.ceil(J-2451545+0.0008),Js=n-lon/360;
 const M=(357.5291+0.98560028*Js)%360,C=1.9148*Math.sin(M*rad)+0.02*Math.sin(2*M*rad)+0.0003*Math.sin(3*M*rad);
 const lam=(M+C+180+102.9372)%360,Jt=2451545+Js+0.0053*Math.sin(M*rad)-0.0069*Math.sin(2*lam*rad);
 const dec=Math.asin(Math.sin(lam*rad)*Math.sin(23.4397*rad));
 const cw=(Math.sin(-0.833*rad)-Math.sin(lat*rad)*Math.sin(dec))/(Math.cos(lat*rad)*Math.cos(dec));const w=Math.acos(Math.max(-1,Math.min(1,cw)))/rad;
 const t=j=>new Date((j-2440587.5)*864e5);return {rise:t(Jt-w/360),set:t(Jt+w/360)}}
const sunToday=()=>{const ll=(BASES[D.loc]||BASES.pisek).ll;const d=new Date();return sunTimes(new Date(d.getFullYear(),d.getMonth(),d.getDate(),12),ll[0],ll[1])};
const hhmm=d=>`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`;
function themeNow(){const m=D.theme||'auto';if(m==='day'||m==='night')return m;const {rise,set}=sunToday(),now=new Date();return now>=rise&&now<set?'day':'night'}
/* ---------- rozložení: lišta dole, nebo vpravo (iPhone Duo, na šířku, tablet) ---------- */
let VH={w:0,h:0};
const isDuo=()=>{const a=Math.min(screen.width,screen.height);return a<=520&&a/Math.max(screen.width,screen.height)>=0.62}; /* iPhone Duo hlásí 466×678 pt složený i rozložený */
function applyLayout(){
 const w=innerWidth;if(w!==VH.w)VH={w,h:innerHeight};else VH.h=Math.max(VH.h,innerHeight); /* klávesnice nesmí přepnout lištu */
 const touch=matchMedia('(pointer:coarse)').matches||matchMedia('(hover:none)').matches;
 const sr=Math.min(screen.width,screen.height)/Math.max(screen.width,screen.height);
 /* iPhone Duo: lišta vždy dole (vpravo je stavový sloupec iOS). Telefon na šířku a tablet: lišta vpravo. */
 const rail=!isDuo()&&touch&&w>=340&&(w/VH.h>=0.8||sr>=0.62);
 const r=document.documentElement;
 r.classList.toggle('narrow',rail&&w<520);if(r.classList.contains('rail')!==rail){r.classList.toggle('rail',rail);if(S.tab==='mapa'&&MAP)setTimeout(()=>MAP.invalidateSize(),50)}
 return rail}
/* Dvojité ťuknutí nesmí přiblížit stránku: druhé rychlé ťuknutí se provede jako normální klik bez zoomu */
let DT={t:0,x:0,y:0},DS=null;
document.addEventListener('touchstart',e=>{DS=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
document.addEventListener('touchend',e=>{
 if(e.defaultPrevented||!DS||e.touches.length)return;const t=e.changedTouches[0];if(Math.hypot(t.clientX-DS.x,t.clientY-DS.y)>10){DT.t=0;return}
 const el=e.target;if(el.closest('input,textarea,select,[contenteditable],#map,.lmap,.wdisc,.story')){DT.t=0;return}
 const n=Date.now();if(n-DT.t<380&&Math.hypot(t.clientX-DT.x,t.clientY-DT.y)<40){if(e.cancelable)e.preventDefault();const c=el.closest('button,a,label,[data-tab],[data-a],[role=button]');if(c)c.click();DT.t=0;return}
 DT={t:n,x:t.clientX,y:t.clientY}},{passive:false});
const relayout=()=>{applyLayout();const a=document.activeElement;if(!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)))try{window.scrollTo(0,0)}catch(e){}};
/* 3.2.6: po otočení iOS (hlavně rozložené Duo) občas drží starou výšku okna. Znovu nastavíme meta viewport,
   tím iOS výšku přepočítá; body je fixed top/bottom 0, takže lišta je vždy na spodku viditelné plochy. */
const vpKick=()=>{const m=document.querySelector('meta[name=viewport]');if(!m)return;const c=m.getAttribute('content');m.setAttribute('content',c+',x=1');requestAnimationFrame(()=>{m.setAttribute('content',c);try{window.scrollTo(0,0)}catch(e){}})};
addEventListener('resize',applyLayout);addEventListener('orientationchange',()=>{setTimeout(relayout,200);setTimeout(relayout,700);setTimeout(vpKick,300);setTimeout(vpKick,900)});addEventListener('pageshow',relayout);
function applyTheme(){applyLayout();const t=themeNow(),root=document.documentElement;if(root.dataset.theme!==t){root.dataset.theme=t;const mc=document.querySelector('meta[name=theme-color]');if(mc)mc.content=t==='night'?'#0b1712':'#2d5f41';if(S.tab==='mapa'&&MAP)drawMap()}return t}
const greet=()=>{const h=new Date().getHours();return h<4?'Dobrou noc':h<10?'Dobré ráno':h<12?'Dobré dopoledne':h<18?'Dobrý den':h<22?'Dobrý večer':'Dobrou noc'};
const FOREST=(()=>{let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;let o='';for(let i=0;i<96;i++){const x=i*17+r()*10,h=24+r()*30,w=h*.46;o+=`<path d="M${x.toFixed(1)} ${(56-h).toFixed(1)}L${(x+w).toFixed(1)} 56H${(x-w).toFixed(1)}Z"/>`}return `<svg class="forest" viewBox="0 0 1640 56" preserveAspectRatio="xMinYMax slice" aria-hidden="true" fill="var(--forest)">${o}</svg>`})();
const HLOGO='<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 42C13 34 5 26 6 16c1-6 7-9 12-6 3 2 5 5 6 9Z" fill="#fbf7ec"/><path d="M24 42c11-8 19-16 18-26-1-6-7-9-12-6-3 2-5 5-6 9Z" fill="#d9a441"/></svg>';

/* ---------- nová verze: místo „zavřít a dvakrát otevřít“ pruh s tlačítkem Obnovit ---------- */
function watchUpdates(){
 if(!('serviceWorker' in navigator))return;const had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)showUpdate()});
 const check=()=>navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});setInterval(check,30*60e3)}
function showUpdate(){
 if(document.getElementById('upd'))return;const d=document.createElement('div');d.id='upd';d.className='upd';d.setAttribute('role','status');
 d.innerHTML=`<span>${ic('sparkle')}Je tu nová verze aplikace</span><button class="btn sm" id="updb">Obnovit</button><button class="updx" aria-label="Později">×</button>`;
 document.body.appendChild(d);document.getElementById('updb').onclick=()=>location.reload();d.querySelector('.updx').onclick=()=>{d.classList.add('out');setTimeout(()=>d.remove(),250)}}
/* ---------- vykreslení ---------- */
const toTop=()=>{const sc=document.getElementById('scroller');if(sc)sc.scrollTop=0};
const TABS=[['domu','Domů','home'],['denik','Deník','book'],['vypravy','Rande','compass'],['uspechy','Úspěchy','star'],['nast','Nastavení','gear']];
function render(){
 if(window.ND)return renderND();
 fixLocs();PREF=prefs();
 let v=S.tab==='vypravy'?(S.lib?vLib():S.cat?vCat():vHomeM()):{domu:vDomu,denik:vDenik3,mapa:vMapa,uspechy:vUspechy,nast:vNast}[S.tab]();
 const n=E().length;
 if(MAP&&!(S.tab==='denik'&&S.dview==='map')){MAP.remove();MAP=null}
 document.documentElement.classList.toggle('noc',S.tab==='vypravy'&&S.cat==='n'&&!S.lib);applyTheme();const homeV=false,domV=S.tab==='domu';const hero=document.getElementById('hero');hero.className='hero'+(homeV?' big':'');hero.innerHTML=`<div class="hin"><div class="hbar">${HLOGO}<div><h1>Výpravy SKR<span class="amp">&amp;</span>FKR</h1>${homeV?`<small>${n?`${n} ${plural(n,'společné rande','společná rande','společných rande')}`:(D.active.length?'První rande právě běží':'První rande teprve čeká')}</small>`:`<small>${n?`${n} ${plural(n,'uskutečněné rande','uskutečněná rande','uskutečněných rande')}`:(D.active.length?'První rande právě běží':'První rande teprve čeká')}${n&&D.active.length?` · ${D.active.length} právě ${D.active.length===1?'běží':'běží'}`:''}</small>`}</div></div>${homeV?`<div class="hi">${greet()},<br class="nb"> kam vyrazíme?</div>`:''}</div>${homeV?heroDeco():''}${FOREST}`;
 if(domV){hero.className='hero mod sub dom3';hero.innerHTML=`<div class="hin"><div class="h3row"><h1 class="mtitle">Výpravy SKR<span class="amp">&amp;</span>FKR</h1><span class="hi3">${greet()}</span></div></div>${FOREST}${heroDeco()}`}
 else{/* ostatní stránky: stejná hlavička s lesem a ročním obdobím, nižší a jen s nadpisem stránky */
  const ttl=S.tab==='vypravy'?(S.lib?'Knihovna nápadů':S.cat?CATS[S.cat][0]:'Naplánovat rande'):{denik:'Náš deník',mapa:'Kde všude jsme byli',uspechy:'Naše úspěchy',nast:'Nastavení'}[S.tab]||'';
  hero.className='hero mod sub';hero.innerHTML=`<div class="hin"><h1 class="mtitle">${esc(ttl)}</h1></div>${FOREST}${heroDeco()}`;
  v=v.replace(/<h2>[^<]*<\/h2>/,'')}
 const appEl=document.getElementById('app');const an=S.anim;S.anim=null;appEl.className='app'+(S.tab==='vypravy'&&!S.cat&&!S.lib?' mod':'')+(domV?' dom3':'')+(an&&an!=='cards'?' vin-'+an:'')+(an&&an!=='b'?' deal':'');appEl.innerHTML=`${v}<footer class="credit">Vytvořeno s láskou · by SKR ❤️<br><span class="ver">verze 3.0 · prototyp</span></footer>`;
 const bump=D.active.length>(S.lastBadge??D.active.length);S.lastBadge=D.active.length;
 document.getElementById('nav').innerHTML=TABS.map(t=>`<button class="${S.tab===t[0]?'on'+(an==='t'?' pill':''):''}" data-tab="${t[0]}" ${S.tab===t[0]?'aria-current="page"':''}>${ic(t[2])}${t[0]==='uspechy'&&anyNewB()?'<i class="ndot" aria-label="Nový odznak"></i>':''}${t[0]==='domu'&&D.active.length?`<i class="nbadge${bump?' bump':''}" aria-label="${D.active.length} rozpracované">${D.active.length}</i>`:''}${t[1]}</button>`).join('');
 if(S.tab==='mapa'||(S.tab==='denik'&&S.dview==='map'))requestAnimationFrame(drawMap);
 if(domV||S.tab==='denik')fillPhotos(appEl);
 {const dq=document.getElementById('dq');if(dq)dq.oninput=()=>{S.dq=dq.value;clearTimeout(window.__dqT);window.__dqT=setTimeout(()=>{render();const n=document.getElementById('dq');if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length)}},300)}}
 if(domV&&!S.tip){const tc=document.createElement('div');tc.id='tipc';tc.hidden=true;appEl.appendChild(tc);tipLoad().then(()=>{if(S.tab==='domu')render()}).catch(()=>{})}
 if(S.tab==='vypravy'&&S.lib){drawLib();const q=document.getElementById('libq');q.oninput=()=>{S.q=q.value;drawLib()}}
 if(S.tab==='nast'){const p=document.getElementById('packIn');if(p)p.onchange=e=>{const f=e.target.files[0];if(f)importPack(f);e.target.value=''};const sy=document.getElementById('syncIn');if(sy)sy.onchange=e=>{const f=e.target.files[0];if(f)readSync(f);e.target.value=''};const r=document.getElementById('restoreIn');if(r)r.onchange=e=>{const f=e.target.files[0];if(f)restore(f);e.target.value=''}}
 bindCards();
 if(homeV)tipLoad();
 if(S.tab==='denik'&&S.dview==='gal')fillPhotos(appEl);
}
/* FLIP: ostatní karty po výměně plynule dojedou na nové místo místo skoku */
function flipRec(){S.flip={};document.querySelectorAll('.card').forEach(c=>{S.flip[c.dataset.i]=c.getBoundingClientRect().top})}
function flipPlay(){const f=S.flip;S.flip=null;if(!f||RM())return;document.querySelectorAll('.card').forEach(c=>{if(c.classList.contains('cin'))return;const o=f[c.dataset.i];if(o==null)return;const d=o-c.getBoundingClientRect().top;if(Math.abs(d)<1)return;
 c.style.transition='none';c.style.transform=`translateY(${d}px)`;requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transition='transform .4s cubic-bezier(.2,.8,.2,1)';c.style.transform='';setTimeout(()=>{c.style.transition=''},420)}))})}
function bindCards(){
 flipPlay();
 document.querySelectorAll('.card').forEach(c=>{
  /* švih do strany vymění jen tuhle kartu; dotyk přes touch události (spolehlivé na iOS), myš přes pointer */
  let sx=null,sy=0,dx=0,ax=null,tch=false;
  const i=+c.dataset.i;
  const move=(x,y,e)=>{if(sx==null)return;dx=x-sx;const dy=y-sy;
   if(!ax){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;ax=Math.abs(dx)>Math.abs(dy)?'x':'y';if(ax==='x')c.style.transition='none'}
   if(ax!=='x')return;if(e&&e.cancelable)e.preventDefault();c.style.transform=`translateX(${dx}px) rotate(${dx/20}deg)`;c.style.opacity=1-Math.min(Math.abs(dx)/300,.6)};
  const end=()=>{if(sx==null)return;sx=null;const was=ax;ax=null;c.style.transition='';
   if(was==='x'&&Math.abs(dx)>70){c.style.transform=`translateX(${dx>0?120:-120}%) rotate(${dx>0?14:-14}deg)`;c.style.opacity=0;setTimeout(()=>{S.cin=i;S.cdir=dx>0?1:-1;flipRec();buzz(8);swap(i)},150)}
   else{c.style.transform='';c.style.opacity='';if(!was)ideaDetail(c.dataset.id,i)}};
  const reset=()=>{sx=null;ax=null;c.style.transition='';c.style.transform='';c.style.opacity=''};
  c.addEventListener('touchstart',e=>{tch=true;if(e.touches.length!==1||e.target.closest('[data-swap]')){sx=null;return}sx=e.touches[0].clientX;sy=e.touches[0].clientY;dx=0;ax=null},{passive:true});
  c.addEventListener('touchmove',e=>{if(sx==null)return;if(e.touches.length!==1){reset();return}move(e.touches[0].clientX,e.touches[0].clientY,e)},{passive:false});
  c.addEventListener('touchend',e=>{if(sx==null)return;if(!ax&&e.cancelable)e.preventDefault();end()},{passive:false});
  c.addEventListener('touchcancel',reset);
  c.onpointerdown=e=>{if(e.pointerType!=='mouse'||tch||e.target.closest('[data-swap]'))return;sx=e.clientX;sy=e.clientY;dx=0;ax=null;try{c.setPointerCapture(e.pointerId)}catch(_){}};
  c.onpointermove=e=>{if(e.pointerType==='mouse')move(e.clientX,e.clientY,null)};
  c.onpointerup=e=>{if(e.pointerType==='mouse')end()};
  c.onpointercancel=e=>{if(e.pointerType==='mouse')reset()};
  c.onkeydown=e=>{if(e.key==='Enter'&&e.target===c)ideaDetail(c.dataset.id,i)};
 });S.cin=null}

document.addEventListener('click',e=>{
 const t=e.target.closest('[data-me],[data-tab],[data-cat],[data-env],[data-a],[data-done],[data-act],[data-giveup],[data-entry],[data-day],[data-editentry],[data-delentry],[data-view],[data-cedit],[data-cdel],[data-memo],[data-start],[data-swap],[data-swapclose],[data-prev],[data-libcat],[data-onb],[data-loc],[data-theme],[data-wstart],[data-wprev],[data-plan],[data-badge],[data-gv],[data-chest],[data-rwuse],[data-news],[data-cover],[data-wday],[data-sday],[data-stat],[data-bgrp],[data-df],[data-heart],[data-mon],[data-dv4],[data-cday],[data-vote4],[data-len4],[data-mood4],[data-per],[data-goal],[data-fbt],[data-idea]');if(!t)return;const d=t.dataset;
 if(d.tab){S.anim=S.tab===d.tab?null:'t';S.tab=d.tab;if(d.v)S.dview=d.v;S.cat=null;S.lib=false;S.pair=[];closeL();render();toTop()}
 else if(d.start){closeL();start(d.start);if(window.ND){S.tab='denik';render();toTop()}}
 else if(d.idea!==undefined)ideaDetail(d.idea,'lib');
 else if(d.dv4){S.dv4=d.dv4;render()}
 else if(d.cday)dayList(d.cday);
 else if(d.vote4!==undefined)vote4(+d.vote4);
 else if(d.len4){S.len4=S.len4===d.len4?null:d.len4;render()}
 else if(d.mood4){S.mood4=S.mood4||new Set();S.mood4.has(d.mood4)?S.mood4.delete(d.mood4):S.mood4.add(d.mood4);render()}
 else if(d.per){S.per=d.per;render()}
 else if(d.goal){D.goal=+d.goal;D.goalMt=now();save();closeL();render();toast('Týdenní cíl: '+d.goal+' týdně')}
 else if(d.fbt){FT4=d.fbt;fbSheet()}
 else if(d.swap!==undefined){S.cin=+d.swap;S.cdir=-1;flipRec();swap(+d.swap)}
 else if(d.swapclose!==undefined){closeL();swap(+d.swapclose)}
 else if(d.prev)ideaDetail(d.prev,'lib');
 else if(d.libcat){S.libCat=d.libcat;document.querySelectorAll('[data-libcat]').forEach(b=>b.classList.toggle('on',b===t));drawLib()}
 else if(d.onb)onboarding(+d.onb);
 else if(d.loc){D.loc=d.loc;save();S.pair=[];S.anim='cards';render()}
 else if(d.theme&&t.closest('.themesw')){D.theme=d.theme;save();render();toast(d.theme==='auto'?'Vzhled se řídí sluncem':d.theme==='day'?'Vzhled: Den':'Vzhled: Noc')}
 else if(d.wstart){closeL();start(d.wstart,{wh:1})}
 else if(d.wprev){ideaDetail(d.wprev,'lib')}
 else if(d.plan){plannerSheet(d.plan)}
 else if(d.badge!==undefined)badgeSheet(+d.badge);
 else if(d.chest!==undefined)openChest(+d.chest);
 else if(d.news!==undefined)newsOpen(t);
 else if(d.cover!==undefined)coverSet(d.cover);
 else if(d.wday){S.tab='denik';S.dview='cal';S.selDay=d.wday;const x=pd(d.wday);S.month=[x.getFullYear(),x.getMonth()];S.anim='t';render();toTop()}
 else if(d.sday){S.selDay=d.sday;render()}
 else if(d.stat==='foto'){layer(`<div class="small phsheet"><h2>Všechny fotky</h2>${vGalerie()}</div>`);fillPhotos(document.getElementById('layer'))}
 else if(d.stat)statList(d.stat);
 else if(d.bgrp){S.bgrp=d.bgrp;const bw=document.querySelector('#layer .bdg4');if(bw){bw.innerHTML='<h2>Odznaky</h2>'+badgeGrid()}else render()}
 else if(d.df){S.df=d.df;render()}
 else if(d.heart)reactHeart(d.heart);
 else if(d.mon)monthSummary(d.mon);
 else if(d.rwuse!==undefined)rewardUse(d.rwuse);
 else if(d.gv!==undefined)openViewer(S.gal||[],+d.gv);
 else if(d.cat){S.cat=d.cat;S.pair=[];S.anim='f';render();toTop()}
 else if(d.env){S.env=d.env;S.pair=[];S.anim='cards';render()}
 else if(d.done)entryForm({id:d.done});
 else if(d.act)ideaDetail(d.act);
 else if(d.giveup)giveUp(d.giveup);
 else if(d.entry)entryDetail(d.entry);
 else if(d.day)dayList(d.day);
 else if(d.editentry){const en=D.entries.find(k=>k.uid===d.editentry);closeL();if(en&&(en.t==='z'||String(en.id).startsWith('or_')))zForm({uid:en.uid});else entryForm({uid:d.editentry})}
 else if(d.delentry){const en=D.entries.find(k=>k.uid===d.delentry);confirmBox('Smazat zápis?',`Zápis „${esc(en.idea.n)}“ z ${fd(en.date)} i jeho fotky zmizí. Rande se vrátí mezi nápady.`,'Smazat',async()=>{for(const p of en.photos)await DB.del('photos',p);gone('e:'+en.uid);D.entries=D.entries.filter(k=>k!==en);await save();render();toast('Zápis smazán')},true)}
 else if(d.view){const en=D.entries.find(k=>k.photos.includes(d.view));const l=en?en.photos.map(p=>({p,e:en})):[{p:d.view}];openViewer(l,Math.max(0,l.findIndex(o=>o.p===d.view)),true)}
 else if(d.cedit)customForm(d.cedit);
 else if(d.cdel){const c=D.custom.find(k=>k.id===d.cdel);confirmBox('Smazat nápad?',`„${esc(c.n)}“ zmizí z nabídky. Zápisy v deníku zůstanou.`,'Smazat',()=>{gone('c:'+c.id);D.active.filter(a=>a.id===c.id).forEach(k=>gone('a:'+k.id+':'+k.start));D.custom=D.custom.filter(k=>k!==c);D.active=D.active.filter(a=>a.id!==c.id);save();reindex();render();toast('Nápad smazán')},true)}

 else if(d.me!==undefined){D.me=d.me;save();render()}
 else if(d.memo!==undefined){if(d.memo){entryDetail(d.memo)}else{D.memoKey=d.key;save();render()}}
 else{const a=d.a;
  if(a==='memoclose'){const m=t.closest('[data-memo]');D.memoKey=m.dataset.key;save();render()}
  else if(a==='rok'){openStory(+t.dataset.y)}else if(a==='rokzav'){closeStory()}else if(a==='rokdal'){closeStory();closeL();S.anim='t';S.tab='vypravy';S.cat=null;S.lib=false;S.pair=[];render();toTop()}
  else if(a==='tip'){ideaDetail(t.dataset.id,'lib')}else if(a==='tipnext'){tipNext()}
  else if(a==='dview'){S.dview=t.dataset.v;S.anim='cards';render()}
  else if(a==='noloc'){const arr=D.entries.filter(e=>!eLoc(e)).sort((x,y)=>y.date.localeCompare(x.date));layer(`<div class="small"><h2>Zápisy bez místa</h2><p class="muted" style="margin-top:-4px">Ťukněte na zápis, napište nebo najděte „Kde to bylo“ a uložte. Pak bude mít na mapě svůj bodík.</p>${entryList(arr,1)}<div class="center" style="margin-top:16px"><button class="btn ghost" data-a="close">Zavřít</button></div></div>`)}
  else if(a==='cover')coverPick();else if(a==='news')(window.ND?newsSheet:newsPage)();else if(a==='add')addSheet();else if(a==='addr'||a==='pickr')pickRande();else if(a==='goal')goalSheet();else if(a==='now')openNow();else if(a==='vote')openVote();else if(a==='free4'){S.free4=!S.free4;render()}else if(a==='all4')layer(`<div class="small nd4"><h2>Nápady podle výběru</h2>${picked4().map(iRow4).join('')}</div>`);else if(a==='rewards')rewardsPage();else if(a==='badges')badgesPage();else if(a==='fb'){FT4='b';fbSheet()}else if(a==='fbl')fbList();else if(a==='zadd')zForm({date:t.dataset.date});else if(a==='zlist'){S.tab='denik';S.dview='list';S.anim='t';render();toTop()}
  else if(a==='nofilter'){S.env='all';S.free=false;S.pair=[];S.anim='cards';render()}
  else if(a==='shuffle'){S.pair=[];S.anim='cards';render()}else if(a==='close')closeL();
  else if(a==='season'){S.season=t.dataset.s;render()}
  else if(a==='protoceleb'){celebrate(25,[BADGES[+t.dataset.i][1]],null)}else if(a==='protolvl'){const li=Math.max(1,lvIdx(points()));celebFlow({pts:35,from:li-1,to:li,badges:[]})}
  else if(a==='home'){S.cat=null;S.lib=false;S.pair=[];S.anim='b';render();toTop()}
  else if(a==='lib'){S.lib=true;S.anim='f';render();toTop()}
  else if(a==='wheel')openWheel('cat');else if(a==='wheelhome')openWheel('home');
  else if(a==='onb')onboarding(0);
  else if(a==='onbdone'){D.onboarded=1;save();closeL()}
  else if(a==='showach'){closeL();S.anim='t';S.tab='uspechy';render();toTop()}else if(a==='free'){S.free=!S.free;S.pair=[];S.anim='cards';render()}
  else if(a==='prev'||a==='next'){let[y,m]=S.month;m+=a==='next'?1:-1;if(m<0){m=11;y--}if(m>11){m=0;y++}S.month=[y,m];render()}
  else if(a==='custom')customForm();else if(a==='customlist')customList();else if(a==='backup')backup();else if(a==='noctgl'){D.shownoc=D.shownoc===false;save();render();toast(D.shownoc?'Na noc se zobrazuje':'Na noc je skryté')}else if(a==='syncnow')cloudSync(true);else if(a==='pwchange')pwChange();else if(a==='logout')confirmBox('Odhlásit se?','Deník v tomhle telefonu zůstane, jen se přestane srovnávat. Pro další použití se bude potřeba znovu přihlásit.','Odhlásit',()=>logout());else if(a==='sendsync'){closeL();sendSync()}}
});

/* ---------- ukázková data prototypu ---------- */
function seedProto(){
 reindex();const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};const ahead=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
 const E=[[303,90,5,'Rarach se neukázal, ale výhled ze Zvíkova byl úžasný.',1],[330,62,5,'Zámek jak z pohádky, v parku jsme byli do tmy.',1],[201,48,5,'Vajíčka napoprvé dokonalá.',0],[104,34,4,'Brunch super, příště zkusíme jinou kávu.',1],[228,27,2,'Pivo dobré, ale moc hluku.',0],[112,20,4,'Nahoře foukalo, ale stálo to za to.',1],[402,13,5,'Vor po Vltavě byl nejlepší zážitek roku.',1],[203,6,4,'Ty 4 minuty jsme nevydrželi.',0]];
 D.packs=[1,2,3,4].map(h=>({id:'pk_n'+h,c:'n',hot:h,n:'Ukázka Na noc '+h,d:'Ukázkový text pro prototyp. Skutečné nápady jsou jen v soukromém balíčku.',sc:'nanoc',p:h>2?2:0,e:1,km:'doma',o:0,q:'Ukázkový side quest.'}));
 D.entries=E.map(([id,d,st,note,q])=>{const x=byId(id);return {uid:uid(),id:String(id),date:ago(d),stars:st,note,quest:!!q,photos:[],idea:snap(x)}});
 reindex();[['pk_n1',3,5,'Ukázková poznámka.'],['pk_n2',6,4,'Ukázková poznámka.']].forEach(([id,d,st,note])=>D.entries.push({uid:uid(),id,date:ago(d),stars:st,note,quest:true,photos:[],idea:snap(byId(id))}));
 const k=byId(405);D.active=[{id:'405',start:ago(2),plan:ahead(5),time:'08:30',tr:'auto',checked:[],idea:{...snap(k),d:k.d}}];
 /* verze 3: kdo zapsal, zážitky mimo rande, dvě rozběhnuté mise, odměna od FKR */
 const H=36e5,T=Date.now();D.entries.forEach((e,i)=>{e.by=i%3===1?'FKR':'SKR';e.mt=T-(i+3)*24*H});
 if(D.entries[0]){D.entries[0].by='FKR';D.entries[0].mt=T-2*H}
 const Z=[[1,'Pečení lineckého','Půl plechu spálené, druhá půlka dokonalá. FKR tvrdí, že to byl záměr.',['doma','jidlo'],5,'SKR','Doma'],[4,'Večeře u rodičů','Babička naučila SKR dělat vanilkové rohlíčky.',['rodina','jidlo'],5,'FKR','U rodičů'],[9,'Zimní procházka kolem Otavy','Labutě, mráz a horký čaj z termosky.',['vylet'],3,'SKR','Písek'],[16,'Výročí – rok spolu','Kytka, dopis a večer bez telefonů.',['milnik'],5,'FKR','Doma'],[20,'Karaoke s přáteli','Nikdo neumí zpívat, všichni zpívali.',['pratele','legrace'],3,'SKR','Písek']];
 Z.forEach(([d,n,note,tags,st,by,place],i)=>{const u=uid();D.entries.push({uid:u,t:'z',id:'z_'+u,date:ago(d),stars:st,note,photos:[],tags,idea:{c:'z',n,sc:zScene(tags),o:0,tags:[],place,kmv:0,q:''},loc:{none:1,place},by,mt:T-(i===1?5*H:(d+1)*24*H)})});
 {const y=new Date();y.setFullYear(y.getFullYear()-1);const u=uid();D.entries.push({uid:u,t:'z',id:'z_'+u,date:iso(y),stars:5,note:'První společné bruslení, FKR spadl jen dvakrát.',photos:[],tags:['legrace','vylet'],idea:{c:'z',n:'První bruslení',sc:'games',o:0,tags:[],place:'Zimní stadion',kmv:0,q:''},loc:{none:1,place:'Zimní stadion'},by:'SKR',mt:T-400*24*H})}
 {const s=D.entries.find(e=>e.t==='z'&&e.by==='SKR');if(s)s.rx={FKR:{h:1,c:'Ten linecký byl stejně nejlepší.',mt:T-1*H}}}
 D.active[0].by='SKR';const k2=byId(104);if(k2)D.active.push({id:'104',start:ago(1),plan:'',mt:T-3*H,by:'FKR',idea:{...snap(k2),d:k2.d}});
 D.rewards=[{lv:2,id:'film',at:ago(1),used:'',mt:T-4*H,by:'FKR'}];
 D.onboarded=1;
}

/* ukázkové fotky prototypu: vykreslené ilustrace místo skutečných fotek */
async function protoPhotos(){
 const plan=[[0,3],[1,2],[3,1],[5,2],[6,4],[7,1],[D.entries.findIndex(e=>e.t==='z'&&e.idea.n==='První bruslení'),2]];let k=0;
 for(const [ix,n] of plan){const e=D.entries[ix];if(!e)continue;
  for(let j=0;j<n;j++){const tall=(k++)%3===1,w=tall?600:800,h=tall?800:600;
   const tmp=document.createElement('div');tmp.style.cssText='position:fixed;left:-9999px;top:0;width:320px;height:150px';tmp.innerHTML=sceneOf(e.idea);document.body.appendChild(tmp);
   tmp.querySelectorAll('svg *').forEach(el=>{const cs=getComputedStyle(el);if(cs.fill&&cs.fill!=='none')el.setAttribute('fill',cs.fill);else if(cs.fill==='none')el.setAttribute('fill','none');if(cs.stroke&&cs.stroke!=='none'){el.setAttribute('stroke',cs.stroke);el.setAttribute('stroke-width',cs.strokeWidth)}if(cs.opacity!=='1')el.setAttribute('opacity',cs.opacity)});
   const sv0=tmp.querySelector('svg');sv0.querySelectorAll('.psh').forEach(g=>g.setAttribute('transform','translate(0 -2.2)'));const svg=sv0.outerHTML.replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `);tmp.remove();
   const img=new Image();await new Promise(r=>{img.onload=r;img.onerror=r;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
   const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,0,0,w,h);
   g.fillStyle=['rgba(255,190,120,.10)','rgba(120,170,255,.08)','rgba(0,0,0,0)','rgba(255,120,160,.08)'][(ix+j)%4];g.fillRect(0,0,w,h);
   const rg=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.75);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=rg;g.fillRect(0,0,w,h);
   const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));const id='pp'+ix+'_'+j;await DB.put('photos',id,b);e.photos.push(id)}}
 if(!D.cover){const f=D.entries.find(e=>e.photos.length);if(f)D.cover={k:f.photos[f.photos.length-1],mt:now()}}
}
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
