/* ---------- Váš rok jako příběh (rekapitulace ve stylu „Wrapped“) ---------- */
/* Rok, který nabídnout: v lednu a únoru ještě loňský, jinak letošní (když v něm je aspoň jedna výprava). */
function storyYear(){const n=new Date(),y=n.getFullYear();const has=yy=>D.entries.some(e=>e.date.startsWith(yy+'-'));if(n.getMonth()<2&&has(y-1))return y-1;return has(y)?y:null}
/* velká barevná karta jen v sezóně ohlédnutí (prosinec až únor), jinak jen malý řádek v Úspěších */
const storySeason=()=>{const m=new Date().getMonth();return m===11||m<2};
function storyCta(where){const y=storyYear();if(!y)return '';const big=storySeason()&&where==='denik';if(where==='denik'&&!big)return '';const n=D.entries.filter(e=>e.date.startsWith(y+'-')).length;
 if(!big)return `<button class="yearrow" data-a="rok" data-y="${y}"><span class="ysp">${ic('sparkle')}</span><span><b>Váš rok ${y}</b><small>${n} ${plural(n,'výprava','výpravy','výprav')} jako příběh</small></span><span class="arr">›</span></button>`;
 return `<button class="yearcta" data-a="rok" data-y="${y}"><span class="ysp">${ic('sparkle')}</span><span><b>Váš rok ${y}</b><small>${n} ${plural(n,'výprava','výpravy','výprav')} jako příběh, ťukněte a listujte</small></span><span class="arr">›</span></button>`}

function storySlides(y){
 const E2=D.entries.filter(e=>e.date.startsWith(y+'-')).sort((a,b)=>a.date.localeCompare(b.date));if(!E2.length)return [];
 const pub=E2.filter(e=>e.idea.c!=='n');const S2=[];const cnt=(arr,f)=>{const m={};arr.forEach(e=>{const k=f(e);if(k)m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])};
 const hrs=E2.reduce((s,e)=>s+(HRS[e.idea.c]||0),0);
 S2.push({c:'s1',h:`<p class="kick">SKR &amp; FKR</p><h1>Váš rok<br>${y}</h1><p class="lead">Příběh vašich výprav. Ťukněte vpravo a pokračujte.</p>`});
 S2.push({c:'s2',h:`<p class="kick">Spolu jste vyrazili na</p><div class="big" data-count="${E2.length}">0</div><p class="lead">${plural(E2.length,'výpravu','výpravy','výprav')}. To je zhruba ${hrs} ${plural(hrs,'hodina','hodiny','hodin')} jen pro vás dva.</p>`});
 const mo=Array(12).fill(0);E2.forEach(e=>mo[+e.date.slice(5,7)-1]++);const mx=Math.max(...mo),best=mo.indexOf(mx);
 const MG=['lednu','únoru','březnu','dubnu','květnu','červnu','červenci','srpnu','září','říjnu','listopadu','prosinci'];
 S2.push({c:'s3',h:`<p class="kick">Nejvíc jste toho stihli v</p><h2>${MG[best]}</h2><div class="bars">${mo.map((v,i)=>`<i style="--h:${mx?Math.max(4,Math.round(v/mx*100)):4}%" class="${i===best?'on':''}"><em>${'LÚBDKČČSZŘLP'[i]}</em></i>`).join('')}</div><p class="lead">${mx} ${plural(mx,'výprava','výpravy','výprav')} za jediný měsíc.</p>`});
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
 S2.push({c:'s10',h:`<p class="kick">Letos jste získali</p><div class="big" data-count="${pts}">0</div><p class="lead">${plural(pts,'bod','body','bodů')}. Teď jste ${esc(lv)}.</p>${pub.length?`<p class="lead lsm">První výprava roku: ${esc(pub[0].idea.n)} (${fd(pub[0].date)}).${pub.length>1?` Zatím poslední: ${esc(pub[pub.length-1].idea.n)}.`:''}</p>`:''}`});
 S2.push({c:'s11',h:`<p class="kick">A co dál?</p><h2>Na co se těšíte v roce ${y+1}?</h2><p class="lead">Ať je ještě víc výprav, questů a fotek.</p><div class="sbtns"><button class="btn g" data-a="rokdal">${ic('compass')} Vybrat další výpravu</button><button class="btn ghost" data-a="rokzav">Zavřít</button></div>`});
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
