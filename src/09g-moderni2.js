/* ---------- návrh: moderní Deník, Úspěchy a Nastavení (zatím jen v prototypu s window.M2) ---------- */
const M2T={denik:'Náš deník',mapa:'Kde všude jsme byli',uspechy:'Naše úspěchy',nast:'Nastavení'};
function heroSub(n){
 return `<div class="hin"><div class="hbar">${HLOGO}<div><h1>Výpravy Sáry a Fíly</h1><small>${n?`${n} ${plural(n,'společná výprava','společné výpravy','společných výprav')}`:'První výprava teprve čeká'}</small></div></div><p class="mtitle">${M2T[S.tab]||''}</p></div>${FOREST}${heroDeco()}`}
/* Nastavení ve skupinách jako v telefonu: Vzhled, Společný deník, Nápady, Záloha */
function nastM(html){
 const t=document.createElement('template');t.innerHTML=html;const f=t.content;const h=f.querySelector('h2');if(h)h.remove();
 const grp=(label,nodes,cls='')=>{const g=document.createElement('section');g.className='mgrp '+cls;if(label){const l=document.createElement('div');l.className='mglab';l.textContent=label;g.appendChild(l)}const c=document.createElement('div');c.className='mgcard';nodes.forEach(n=>n&&c.appendChild(n));g.appendChild(c);return g};
 const out=document.createDocumentFragment();const warn=f.querySelector('.quest');if(warn)out.appendChild(warn);
 f.querySelectorAll('.setblock').forEach(b=>{const l=b.querySelector(':scope>b');const label=l?l.textContent:'';if(l)l.remove();out.appendChild(grp(label,[b]))});
 const rows=[...f.querySelectorAll('.set')];const pick=k=>rows.filter(r=>k.some(s=>r.matches(s)||r.querySelector(s)));
 out.appendChild(grp('Nápady',pick(['[data-a="custom"]','[data-a="customlist"]','#packIn'])));
 out.appendChild(grp('Záloha',pick(['[data-a="backup"]','#restoreIn'])));
 out.appendChild(grp('Pomoc',pick(['[data-a="onb"]'])));
 f.querySelectorAll('.note').forEach(n=>{if(!n.closest('.mgrp'))out.appendChild(n)});
 const d=document.createElement('div');d.appendChild(out);return d.innerHTML}
