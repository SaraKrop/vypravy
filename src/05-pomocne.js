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
