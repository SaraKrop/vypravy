/* ---------- okna ---------- */
let closeHook=null;
let LNOC=false; /* další okno patří nápadu Na noc → vínové zvýraznění */
function layer(h,onclose,onLeft){
 const prev=closeHook;closeHook=null;if(prev)prev();closeHook=onclose||null;
 const l=document.getElementById('layer');const nc=LNOC;LNOC=false;const cl=document.querySelectorAll('body>.sheet.closing');cl.forEach(n=>n.remove());const fresh=!l.querySelector('.sheet')&&!cl.length;l.innerHTML=`<div class="sheet${nc?' noc':''}${fresh?' open':''}" id="sh"><div class="pan" id="pan"><div class="grab" aria-hidden="true"></div>${/class="x"|class="pvx"/.test(h)?'':'<button class="x xauto" data-a="close" aria-label="Zavřít">×</button>'}${h}</div></div>`;
 document.getElementById('sh').onclick=e=>{if(e.target.id==='sh')closeL()};fillPhotos(l);document.body.style.overflow='hidden';
 /* zavření tažením dolů; s onLeft i švih zprava doleva (jiný nápad) */
 const pan=document.getElementById('pan');let y0=null,x0=0,dy=0,dx=0,ax=null;
 pan.addEventListener('touchstart',e=>{ax=null;dx=0;dy=0;if(!e.target.closest('input,textarea,select,.scenes,.wdisc,.lmap')&&e.touches.length===1){y0=e.touches[0].clientY;x0=e.touches[0].clientX}else y0=null},{passive:true});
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
 layer(`<div class="hd c-${x.c}">${sceneOf(x)}<div class="cap"><h2>${esc(x.n)}</h2><div>${ex?'Upravit zápis':'Zápis do deníku'}</div></div><button class="x" data-a="close" aria-label="Zavřít">×</button></div>
 <div class="ct"><label class="fl" for="dt">Kdy</label><input type="date" id="dt" value="${ex?ex.date:today()}">
 <label class="fl">Jak to bylo</label><div class="stars stars3" id="stars">${[1,2,3].map(n=>`<button type="button" data-s="${n}" class="sw3 ${n===st?'on':''}" aria-label="${['Fajn','Moc hezké','Srdcovka'][n-1]}"><i>${'★'.repeat(n)}</i>${['Fajn','Moc hezké','Srdcovka'][n-1]}</button>`).join('')}</div>
 ${ex&&ex.note?`<label class="fl">Poznámka z dřívějška</label><p class="oldnote">${esc(ex.note)}</p>`:''}<label class="fl" for="nt">Tvoje věta <span class="muted">(${ME()})</span></label><textarea id="nt" rows="3" placeholder="Co ti z toho zůstane v hlavě?">${esc(ex?((ex.v&&ex.v[ME()])||''):'')}</textarea><p class="muted" style="margin:4px 0 0;font-size:13px">${OTHER(ME())} připíše svoji větu u sebe.</p>
 <label class="fl">Fotky</label><div class="photos" id="phs"></div>
 <label class="fl" for="pl">Kde to bylo</label><div class="plrow"><input type="text" id="pl" value="${esc(ex?ePlace(ex):(x.place||''))}" placeholder="Třeba Lipno, chata u lesa" enterkeyhint="search"><button type="button" class="btn ghost sm" id="plq">${ic('search')}Najít</button></div><div class="plres" id="plres"></div>
 <div class="lmap" id="lmap"></div><div class="lmrow"><span class="muted" id="lmh"></span><button type="button" class="btn ghost sm" id="lmx">Bez místa</button></div>
 ${x.q?`<label class="check"><input type="checkbox" id="qd" ${!ex||ex.quest?'checked':''}><span>Side quest splněn <span class="qpts">+${QPTS} b.</span><br><span class="muted" style="font-weight:600">${esc(x.q)}</span></span></label>`:''}
 <label class="check"><input type="checkbox" id="yd" ${(ex?eYum(ex):x.yum)?'checked':''}><span>Ňaminka byla<br><span class="muted" style="font-weight:600">Dobré jídlo, kafe nebo zákusek</span></span></label>
 <p class="ptsline" id="ptsl"></p><div class="center" style="margin-top:12px;display:flex;gap:10px;justify-content:center"><button class="btn g" id="save">${ex?'Uložit změny':'Uložit do deníku'}</button><button type="button" class="btn ghost" data-a="close">Zrušit</button></div></div>`);
 const box=document.getElementById('phs');
 const drawP=async()=>{box.innerHTML=photos.map((p,i)=>`<div class="ph"><img alt="" data-ph="${p}"><button type="button" class="rm" data-rmp="${i}" aria-label="Odebrat">×</button></div>`).join('')+`<label class="addph">+ Přidat fotky<input type="file" accept="image/*,.heic,.heif,image/heic,image/heif" multiple id="pf"></label>`;await fillPhotos(box);
  document.getElementById('pf').onchange=ev=>{const fs=[...ev.target.files];if(!fs.length)return;const run=(async()=>{toast(fs.some(isHeif)?'Ukládám fotky (HEIF převádím, chvilku to trvá)…':'Ukládám fotky…');for(const f of fs){try{const b=await compress(f);const id='ph_'+uid();await DB.put('photos',id,b);photos.push(id);added.push(id)}catch(err){toast(err.message)}}drawP()})();const run2=run.finally(()=>{if(S.phBusy===run2)S.phBusy=null});S.phBusy=run2};
  box.querySelectorAll('[data-rmp]').forEach(b=>b.onclick=()=>{photos.splice(+b.dataset.rmp,1);drawP()})};
 drawP();
 /* poloha: předvyplněná z nápadu, ťuknutím do mapy se přesune */
 let loc=ex?eLoc(ex):(x.o&&x.lat?{lat:x.lat,lon:x.lon}:null);loc=loc?{lat:+loc.lat,lon:+loc.lon}:null;
 const lmh=document.getElementById('lmh'),lmx=document.getElementById('lmx'),lel=document.getElementById('lmap');let LM=null,MK=null;
 const lmTxt=()=>{lmh.textContent=loc?'Bodík je na mapě. Ťuknutím ho přesunete.':(window.L?'Ťukněte do mapy, kam bodík patří. Napište místo a bodík se najde sám, nebo ťukněte do mapy.':'Mapa potřebuje internet. Místo můžete napsat a bodík doplnit později.');lmx.hidden=!loc};
 const pin=()=>{if(!LM)return;if(MK){MK.remove();MK=null}if(loc)MK=L.marker([loc.lat,loc.lon],{draggable:true,icon:L.divIcon({className:'',html:`<div class="pin${x.c==='n'?' noc':''}"></div>`,iconSize:[22,22],iconAnchor:[11,11]})}).addTo(LM).on('dragend',ev=>{const g=ev.target.getLatLng();loc={lat:+g.lat.toFixed(5),lon:+g.lng.toFixed(5)}})};
 if(window.L){LM=L.map(lel,{zoomControl:false,attributionControl:true}).setView(loc?[loc.lat,loc.lon]:HOME,loc?12:8);lel.classList.toggle('darkmap',document.documentElement.dataset.theme==='night');
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(LM);
  LM.on('click',ev=>{loc={lat:+ev.latlng.lat.toFixed(5),lon:+ev.latlng.lng.toFixed(5)};pin();lmTxt()});pin();setTimeout(()=>LM&&LM.invalidateSize(),350)}
 else lel.hidden=true;
 lmx.onclick=()=>{loc=null;S.plPicked=1;pin();lmTxt()};lmTxt();
 /* hledání místa podle názvu (OpenStreetMap Nominatim, posílá se jen hledaný text) */
 const plq=document.getElementById('plq'),plres=document.getElementById('plres'),plin=document.getElementById('pl');
 const findPlace=async()=>{const q=plin.value.trim();if(q.length<2){toast('Napište, co hledat');return}if(plq.disabled)return;plq.disabled=true;plres.innerHTML='<p class="muted">Hledám…</p>';
  try{const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=cz&accept-language=cs&q=${encodeURIComponent(q)}`,{headers:{'Accept':'application/json'}});if(!r.ok)throw new Error();const js=await r.json();
   if(!js.length){plres.innerHTML='<p class="muted">Nic jsem nenašla. Zkuste jiný název, nebo ťukněte do mapy.</p>';return}
   plres.innerHTML=js.map((g,i)=>{const p=String(g.display_name).split(',').map(t=>t.trim());return `<button type="button" class="plhit" data-i="${i}"><b>${esc(p[0])}</b><span>${esc(p.slice(1,4).join(', '))}</span></button>`}).join('');
   plres.querySelectorAll('.plhit').forEach(b=>b.onclick=()=>{const g=js[+b.dataset.i];const p=String(g.display_name).split(',').map(t=>t.trim());loc={lat:+(+g.lat).toFixed(5),lon:+(+g.lon).toFixed(5)};const nm=p[0]+(p[1]&&!/^(\d|okres|kraj|obvod|Česko|Jihozápad)/i.test(p[1])&&!/kraj$/i.test(p[1])&&p[1]!==p[0]?', '+p[1]:'');plin.value=nm;S.plPicked=1;plres.innerHTML='';if(LM){LM.setView([loc.lat,loc.lon],13);pin()}lmTxt();buzz(8)})}
  catch(e){plres.innerHTML=`<p class="muted">Hledání teď nejde, zkontrolujte internet. ${LM?'Bodík můžete dát ťuknutím do mapy.':'Místo můžete napsat a bodík doplnit později.'}</p>`}
  finally{setTimeout(()=>{plq.disabled=false},1200)}};
 plq.onclick=findPlace;plin.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();findPlace()}});
 {const pl=document.getElementById('ptsl'),qd0=document.getElementById('qd');const up=()=>{const v=(PTS[x.c]||0)+(qd0&&qd0.checked?QPTS:0);pl.innerHTML=`${ic('star')}<span>Za tohle rande ${ex?'máte':'získáte'} <b>${v} ${plural(v,'bod','body','bodů')}</b></span>`};up();if(qd0)qd0.addEventListener('change',up)}
 const sb=document.getElementById('stars');sb.onclick=ev=>{const b=ev.target.closest('[data-s]');if(!b)return;st=+b.dataset.s===st?0:+b.dataset.s;sb.querySelectorAll('button').forEach(k=>k.classList.toggle('on',+k.dataset.s===st))};
 document.getElementById('save').onclick=async()=>{if(S.phBusy){toast('Ještě ukládám fotky, chvilku…');try{await S.phBusy}catch(e){}}
  const qd=document.getElementById('qd');const q=qd?qd.checked:false;const yum=document.getElementById('yd').checked?1:0;const date=document.getElementById('dt').value||today();const note=document.getElementById('nt').value.trim();
  const plc=document.getElementById('pl').value.trim();if(plc&&(!loc||(ex&&plc!==ePlace(ex)&&!S.plPicked))){const g=await geo1(plc);if(g)loc=g}S.plPicked=0;const L2=loc?{lat:loc.lat,lon:loc.lon,place:plc}:{none:1,place:plc};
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


