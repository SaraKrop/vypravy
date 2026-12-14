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
   ${rw?`<div class="rwgot">${rwById(rw.id)?rwImg(rwById(rw.id)):''}<div><small>Odměnu už jste vybrali</small><b>${esc((rwById(rw.id)||[,'Odměna'])[1])}</b></div></div><div class="center" style="margin-top:14px">${nextBtn}</div>`
   :`<div class="chestw shake">${chestSvg()}</div><p class="muted" style="margin-top:0">Za novou úroveň na vás čeká truhla s ${isBig(li)?'velkou odměnou (do 500 Kč)':'odměnou (do 100 Kč)'}.</p><div class="center" style="margin-top:10px"><button class="btn g" id="copen">Otevřít truhlu</button><button class="btn ghost" id="clater">Později</button></div>`}</div>`);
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
