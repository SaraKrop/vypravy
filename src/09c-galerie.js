/* ---------- galerie vzpomínek: všechny fotky po měsících, ťuknutí otevře zápis ---------- */
function vGalerie(){
 const arr=[...D.entries].filter(e=>e.photos&&e.photos.length).sort((a,b)=>b.date.localeCompare(a.date)||String(b.mt).localeCompare(String(a.mt)));
 if(!arr.length)return emptyBox('camera','Zatím tu nejsou žádné fotky','Přidejte fotky k zápisu v deníku a objeví se tady, seřazené po měsících.');
 const groups=[];arr.forEach(e=>{const k=e.date.slice(0,7);let g=groups[groups.length-1];if(!g||g.k!==k){g={k,list:[]};groups.push(g)}e.photos.forEach(p=>g.list.push({e,p}))});
 const n=arr.reduce((s,e)=>s+e.photos.length,0);
 return `<p class="note" style="margin:0 0 6px">${n} ${plural(n,'fotka','fotky','fotek')} z ${arr.length} ${plural(arr.length,'výpravy','výprav','výprav')}</p>${groups.map(g=>{const [y,m]=g.k.split('-');const mn=MONTHS[+m-1];return `<h3 class="gm"><span>${mn.charAt(0).toUpperCase()+mn.slice(1)} ${y}</span><small>${g.list.length} ${plural(g.list.length,'fotka','fotky','fotek')}</small></h3><div class="gal">${g.list.map(({e,p})=>`<button class="gph${e.idea.c==='n'?' noc':''}" data-entry="${e.uid}" aria-label="${esc(e.idea.n)}, ${fd(e.date)}"><img alt="" data-ph="${p}" loading="lazy"><span>${esc(e.idea.n)}</span></button>`).join('')}</div>`}).join('')}`}

/* prázdný stav s ilustrací a případnou akcí */
function emptyBox(icon,title,text,btn){return `<div class="empty2"><span class="eico">${ic(icon)}</span><b>${esc(title)}</b><p>${esc(text)}</p>${btn||''}</div>`}

/* prázdná kategorie: buď je všechno splněné, nebo nic neprošlo filtry */
function emptyCat(){
 const any=allIdeas().some(x=>x.c===S.cat&&fits(x));
 if(any&&countCat(S.cat)===0)return emptyBox('star','Tady máte všechno splněno','Všechny nápady z téhle délky jste už zažili. Přidejte si vlastní nápad, nahrajte nový balíček, nebo zkuste jinou délku.',`<div class="center" style="margin:0"><button class="btn g" data-a="custom">${ic('plus')} Vlastní nápad</button><button class="btn ghost" data-a="home">Jiná délka</button></div>`);
 const filt=S.env!=='all'||S.free;
 return emptyBox('search','Tady je teď prázdno',filt?'Tomuhle výběru teď nic neodpovídá. Zkuste zrušit filtry.':'Zkuste jinou délku, nebo si v Nastavení nahrajte nový balíček nápadů.',filt?`<button class="btn g" data-a="nofilter">Zobrazit vše</button>`:'')}
