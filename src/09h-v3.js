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
 let photos=ex?ex.photos.slice():[],tags=ex?(ex.tags||[]).slice():[],st=ex?s3(ex.stars):(own?3:0);let yum=ex?!!eYum(ex):false;const added=[];
 layer(`<div class="small zf"><h2>${ex?(own?'Upravit rande':'Upravit zážitek'):own?'Vlastní rande':'Nový zážitek'}</h2><p class="muted" style="margin:0 0 12px">${own?'Rande, které jste vymysleli sami, bez nápadu z appky.':'Cokoli, co se vám stalo nebo co jste spolu podnikli mimo naplánované rande.'}</p>
 ${own?`<label class="fl">Jak dlouho</label><div class="chips" id="zlen">${Object.entries(CATS).filter(([k])=>k!=='z'&&(k!=='n'||showNoc())).map(([k,c])=>`<button type="button" class="chip ${len===k?'on':''}" data-zl="${k}"><span class="sw t-${k}"></span>${esc(c[0])}</button>`).join('')}</div>`:''}
 <label class="fl" for="zn">${own?'Co jste dělali':'Co se stalo?'}</label><input type="text" id="zn" maxlength="80" placeholder="${own?'Třeba: Večeře při svíčkách':'Třeba: Pečení lineckého'}" value="${ex?esc(ex.idea.n):''}">
 <label class="fl">Fotky</label><div class="photos" id="zph"></div><p class="muted zhint" id="zdh">${ex?'':'Datum se doplní samo podle první fotky.'}</p><div class="row2"><div><label class="fl" for="zd">Kdy</label><input id="zd" type="date" value="${ex?ex.date:(o.date||today())}" max="${today()}"></div><div><label class="fl" for="zp">Kde</label><input type="text" id="zp" maxlength="60" placeholder="Doma, Písek…" value="${ex?esc((ex.loc&&ex.loc.place)||''):''}"></div></div>
 <label class="fl">Jak to bylo</label><div class="stars3" id="zs">${[1,2,3].map(i=>`<button type="button" data-s="${i}" class="sw3 ${i===st?'on':''}" aria-label="${['Fajn','Moc hezké','Srdcovka'][i-1]}"><i>${'★'.repeat(i)}</i>${['Fajn','Moc hezké','Srdcovka'][i-1]}</button>`).join('')}</div>
 <label class="fl" for="zt">Tvoje věta <span class="muted">(${ME()})</span></label><textarea id="zt" rows="3" placeholder="Co ti z toho zůstane v hlavě?">${ex?esc((ex.v&&ex.v[ME()])||''):''}</textarea><p class="muted" style="margin:4px 0 0;font-size:13px">${OTHER(ME())} připíše svoji větu u sebe.</p>
 
 <label class="check"><input type="checkbox" id="zmc" ${!ex||(ex.loc&&ex.loc.lat)?'checked':''}><span>Ukázat na mapě<br><span class="muted" style="font-weight:600">Zážitek bude i na Mapě v Deníku</span></span></label><div class="zmap" id="zmap" hidden></div><p class="muted" id="zmh" hidden></p>
 <label class="check"><input type="checkbox" id="zy" ${yum?'checked':''}><span>Ňaminka byla<br><span class="muted" style="font-weight:600">Dobré jídlo, kafe nebo zákusek</span></span></label>
 ${own?'':`<label class="fl">Štítky</label>`}<div class="chips zch" ${own?'hidden':''}>${ZTAGS.map(([k,l])=>`<button type="button" class="chip ${tags.includes(k)?'on':''}" data-zt="${k}">${l}</button>`).join('')}</div>
 <p class="ptsline" id="zpts">${ic('star')}<span>Za ${own?'tohle rande':'zážitek'} ${ex?'máte':'získáte'} <b>${own?PTS[len]:PTS.z} bodů</b> · uvidí ${own?'ho':'ho'} i ${OTHER(ME())}</span></p>
 <div class="center" style="margin-top:12px"><button class="btn g" id="zsave">${ex?'Uložit změny':'Uložit do deníku'}</button><button class="btn ghost" data-a="close">Zrušit</button></div></div>`,async()=>{for(const p of added)if(!photos.includes(p))await DB.del('photos',p)});
 const box=document.getElementById('zph');
 const drawP=async()=>{box.innerHTML=photos.map((p,i)=>`<div class="ph"><img alt="" data-ph="${p}"><button type="button" class="rm" data-rmp="${i}" aria-label="Odebrat">×</button></div>`).join('')+`<label class="addph">+ Přidat fotky<input type="file" accept="image/*,.heic,.heif,image/heic,image/heif" multiple id="zpf"></label>`;await fillPhotos(box);
  document.getElementById('zpf').onchange=ev=>{const fs=[...ev.target.files];if(!fs.length)return;const run=(async()=>{if(!ex&&!dateTouched){const d0=await photoDate(fs[0]);if(d0&&d0<=today()){document.getElementById('zd').value=d0;document.getElementById('zdh').textContent='Datum jsme vzali z fotky.'}}toast('Ukládám fotky…');for(const f of fs){try{const b=await compress(f);const id='ph_'+uid();await DB.put('photos',id,b);photos.push(id);added.push(id)}catch(err){toast(err.message)}}drawP()})();const run2=run.finally(()=>{if(S.phBusy===run2)S.phBusy=null});S.phBusy=run2};
  box.querySelectorAll('[data-rmp]').forEach(b=>b.onclick=()=>{photos.splice(+b.dataset.rmp,1);drawP()})};
 let dateTouched=false;document.getElementById('zd').addEventListener('change',()=>dateTouched=true);
 let zloc=ex&&ex.loc&&ex.loc.lat?{lat:ex.loc.lat,lon:ex.loc.lon}:null,ZM=null,ZK=null;const zmc=document.getElementById('zmc'),zel=document.getElementById('zmap'),zmh=document.getElementById('zmh');
 const zpin=()=>{if(!ZM)return;if(ZK){ZK.remove();ZK=null}if(zloc)ZK=L.marker([zloc.lat,zloc.lon],{icon:L.divIcon({className:'',html:'<div class="pin zp"></div>',iconSize:[22,22],iconAnchor:[11,11]})}).addTo(ZM);zmh.textContent=zloc?'Bodík je na mapě. Ťuknutím ho přesunete.':'Ťukněte do mapy, kde to bylo.'};
 const zmShow=()=>{const on=zmc.checked;zel.hidden=!on;zmh.hidden=!on;if(!on)return;if(!window.L){zel.hidden=true;zmh.textContent='Mapa potřebuje internet. Bodík můžete doplnit později.';return}if(!ZM){ZM=L.map(zel,{zoomControl:false}).setView(zloc?[zloc.lat,zloc.lon]:HOME,zloc?12:8);zel.classList.toggle('darkmap',document.documentElement.dataset.theme==='night');L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(ZM);ZM.on('click',ev=>{zloc={lat:+ev.latlng.lat.toFixed(5),lon:+ev.latlng.lng.toFixed(5)};zpin()})}setTimeout(()=>ZM&&ZM.invalidateSize(),300);zpin()};
 zmc.onchange=zmShow;zmShow();
 drawP();
 document.querySelectorAll('[data-zl]').forEach(b=>b.onclick=()=>{len=b.dataset.zl;document.querySelectorAll('[data-zl]').forEach(c=>c.classList.toggle('on',c===b));const p=document.querySelector('#zpts b');if(p)p.textContent=PTS[len]+' bodů'});
 document.querySelectorAll('[data-zt]').forEach(b=>b.onclick=()=>{const k=b.dataset.zt;tags=tags.includes(k)?tags.filter(x=>x!==k):[...tags,k];b.classList.toggle('on',tags.includes(k))});
 const sb=document.getElementById('zs');sb.onclick=ev=>{const b=ev.target.closest('[data-s]');if(!b)return;st=+b.dataset.s===st?0:+b.dataset.s;sb.querySelectorAll('button').forEach(k=>k.classList.toggle('on',+k.dataset.s===st))};
 document.getElementById('zsave').onclick=async()=>{if(S.phBusy){toast('Ještě ukládám fotky, chvilku…');try{await S.phBusy}catch(e){}}const n=document.getElementById('zn').value.trim();if(!n){toast('Napište, co se stalo');document.getElementById('zn').focus();return}
  const date=document.getElementById('zd').value||today(),vv=document.getElementById('zt').value.trim(),place=document.getElementById('zp').value.trim();yum=document.getElementById('zy').checked;
  if(place&&!(zmc.checked&&zloc)){const g=await geo1(place);if(g){zloc=g;zmc.checked=true}}
  const idea=own?{c:len,n,sc:CATS[len][2]||'picnic',o:0,tags:[],place,kmv:0,q:'',yum:0}:{c:'z',n,sc:zScene(tags),o:0,tags:[],place,kmv:0,q:''};closeHook=null;const note=ex?ex.note||'':'';
  if(ex){/* mezitím mohla synchronizace nahradit zápis novým objektem: uložit do toho, který je teď v deníku */const cur=D.entries.find(k=>k.uid===ex.uid);const X=cur||ex;if(!cur)D.entries.push(X);const removed=(ex.photos||[]).filter(p=>!photos.includes(p));for(const p of removed)await DB.del('photos',p);Object.assign(X,{date,stars:s5(st),note,v:{...(X.v||{}),[ME()]:vv},yum:yum?1:0,photos:[...photos,...(X.photos||[]).filter(k=>!(ex.photos||[]).includes(k)&&!photos.includes(k))],tags:own?[]:tags,idea,loc:zmc.checked&&zloc?{...zloc,place}:{none:1,place},mt:now()});await save();closeL();render();toast(own?'Rande upraveno':'Zážitek upraven');return}
  const before=progress();const u=uid();const ne={uid:u,...(own?{}:{t:'z'}),id:(own?'or_':'z_')+u,date,stars:s5(st),note:'',v:{[ME()]:vv},yum:yum?1:0,quest:false,photos,tags:own?[]:tags,idea,loc:zmc.checked&&zloc?{...zloc,place}:{none:1,place},by:ME(),mt:now()};D.entries.push(ne);await save();closeL();S.selDay=date;render();buzz([15,70,25]);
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
