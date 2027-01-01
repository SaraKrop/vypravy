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


