/* ---------- galerie vzpomínek: všechny fotky po měsících, ťuknutí otevře zápis ---------- */
function vGalerie(){
 const arr=[...D.entries].filter(e=>e.photos&&e.photos.length).sort((a,b)=>b.date.localeCompare(a.date)||String(b.mt).localeCompare(String(a.mt)));
 if(!arr.length)return emptyBox('camera','Zatím tu nejsou žádné fotky','Přidejte fotky k zápisu v deníku a objeví se tady, seřazené po měsících.');
 const groups=[];arr.forEach(e=>{const k=e.date.slice(0,7);let g=groups[groups.length-1];if(!g||g.k!==k){g={k,list:[]};groups.push(g)}e.photos.forEach(p=>g.list.push({e,p}))});
 const n=arr.reduce((s,e)=>s+e.photos.length,0);
 return `<p class="note" style="margin:0 0 6px">${n} ${plural(n,'fotka','fotky','fotek')} z ${arr.length} ${plural(arr.length,'výpravy','výprav','výprav')}</p>${groups.map(g=>{const [y,m]=g.k.split('-');const mn=MONTHS[+m-1];return `<h3 class="gm"><span>${mn.charAt(0).toUpperCase()+mn.slice(1)} ${y}</span><small>${g.list.length} ${plural(g.list.length,'fotka','fotky','fotek')}</small></h3><div class="gal">${g.list.map(({e,p})=>`<button class="gph${e.idea.c==='n'?' noc':''}" data-entry="${e.uid}" aria-label="${esc(e.idea.n)}, ${fd(e.date)}"><img alt="" data-ph="${p}" loading="lazy"><span>${esc(e.idea.n)}</span></button>`).join('')}</div>`}).join('')}`}

/* prázdný stav s ilustrací a případnou akcí */
function emptyBox(icon,title,text,btn){return `<div class="empty2"><span class="eico">${ic(icon)}</span><b>${esc(title)}</b><p>${esc(text)}</p>${btn||''}</div>`}
