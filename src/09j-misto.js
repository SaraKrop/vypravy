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
