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
