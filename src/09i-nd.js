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
