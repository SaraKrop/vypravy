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

