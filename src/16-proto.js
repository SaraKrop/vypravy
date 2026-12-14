/* ---------- ukázková data prototypu ---------- */
function seedProto(){
 reindex();const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};const ahead=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
 const E=[[303,90,5,'Rarach se neukázal, ale výhled ze Zvíkova byl úžasný.',1],[330,62,5,'Zámek jak z pohádky, v parku jsme byli do tmy.',1],[201,48,5,'Vajíčka napoprvé dokonalá.',0],[104,34,4,'Brunch super, příště zkusíme jinou kávu.',1],[228,27,2,'Pivo dobré, ale moc hluku.',0],[112,20,4,'Nahoře foukalo, ale stálo to za to.',1],[402,13,5,'Vor po Vltavě byl nejlepší zážitek roku.',1],[203,6,4,'Ty 4 minuty jsme nevydrželi.',0]];
 D.packs=[1,2,3,4].map(h=>({id:'pk_n'+h,c:'n',hot:h,n:'Ukázka Na noc '+h,d:'Ukázkový text pro prototyp. Skutečné nápady jsou jen v soukromém balíčku.',sc:'nanoc',p:h>2?2:0,e:1,km:'doma',o:0,q:'Ukázkový side quest.'}));
 D.entries=E.map(([id,d,st,note,q])=>{const x=byId(id);return {uid:uid(),id:String(id),date:ago(d),stars:st,note,quest:!!q,photos:[],idea:snap(x)}});
 reindex();[['pk_n1',3,5,'Ukázková poznámka.'],['pk_n2',6,4,'Ukázková poznámka.']].forEach(([id,d,st,note])=>D.entries.push({uid:uid(),id,date:ago(d),stars:st,note,quest:true,photos:[],idea:snap(byId(id))}));
 const k=byId(405);D.active=[{id:'405',start:ago(2),plan:ahead(5),time:'08:30',tr:'auto',checked:[],idea:{...snap(k),d:k.d}}];
 /* verze 3: kdo zapsal, zážitky mimo rande, dvě rozběhnuté mise, odměna od FKR */
 const H=36e5,T=Date.now();D.entries.forEach((e,i)=>{e.by=i%3===1?'FKR':'SKR';e.mt=T-(i+3)*24*H});
 if(D.entries[0]){D.entries[0].by='FKR';D.entries[0].mt=T-2*H}
 const Z=[[1,'Pečení lineckého','Půl plechu spálené, druhá půlka dokonalá. FKR tvrdí, že to byl záměr.',['doma','jidlo'],5,'SKR','Doma'],[4,'Večeře u rodičů','Babička naučila SKR dělat vanilkové rohlíčky.',['rodina','jidlo'],5,'FKR','U rodičů'],[9,'Zimní procházka kolem Otavy','Labutě, mráz a horký čaj z termosky.',['vylet'],3,'SKR','Písek'],[16,'Výročí – rok spolu','Kytka, dopis a večer bez telefonů.',['milnik'],5,'FKR','Doma'],[20,'Karaoke s přáteli','Nikdo neumí zpívat, všichni zpívali.',['pratele','legrace'],3,'SKR','Písek']];
 Z.forEach(([d,n,note,tags,st,by,place],i)=>{const u=uid();D.entries.push({uid:u,t:'z',id:'z_'+u,date:ago(d),stars:st,note,photos:[],tags,idea:{c:'z',n,sc:zScene(tags),o:0,tags:[],place,kmv:0,q:''},loc:{none:1,place},by,mt:T-(i===1?5*H:(d+1)*24*H)})});
 {const y=new Date();y.setFullYear(y.getFullYear()-1);const u=uid();D.entries.push({uid:u,t:'z',id:'z_'+u,date:iso(y),stars:5,note:'První společné bruslení, FKR spadl jen dvakrát.',photos:[],tags:['legrace','vylet'],idea:{c:'z',n:'První bruslení',sc:'games',o:0,tags:[],place:'Zimní stadion',kmv:0,q:''},loc:{none:1,place:'Zimní stadion'},by:'SKR',mt:T-400*24*H})}
 {const s=D.entries.find(e=>e.t==='z'&&e.by==='SKR');if(s)s.rx={FKR:{h:1,c:'Ten linecký byl stejně nejlepší.',mt:T-1*H}}}
 D.active[0].by='SKR';const k2=byId(104);if(k2)D.active.push({id:'104',start:ago(1),plan:'',mt:T-3*H,by:'FKR',idea:{...snap(k2),d:k2.d}});
 D.rewards=[{lv:2,id:'film',at:ago(1),used:'',mt:T-4*H,by:'FKR'}];
 D.onboarded=1;
}

/* ukázkové fotky prototypu: vykreslené ilustrace místo skutečných fotek */
async function protoPhotos(){
 const plan=[[0,3],[1,2],[3,1],[5,2],[6,4],[7,1],[D.entries.findIndex(e=>e.t==='z'&&e.idea.n==='První bruslení'),2]];let k=0;
 for(const [ix,n] of plan){const e=D.entries[ix];if(!e)continue;
  for(let j=0;j<n;j++){const tall=(k++)%3===1,w=tall?600:800,h=tall?800:600;
   const tmp=document.createElement('div');tmp.style.cssText='position:fixed;left:-9999px;top:0;width:320px;height:150px';tmp.innerHTML=sceneOf(e.idea);document.body.appendChild(tmp);
   tmp.querySelectorAll('svg *').forEach(el=>{const cs=getComputedStyle(el);if(cs.fill&&cs.fill!=='none')el.setAttribute('fill',cs.fill);else if(cs.fill==='none')el.setAttribute('fill','none');if(cs.stroke&&cs.stroke!=='none'){el.setAttribute('stroke',cs.stroke);el.setAttribute('stroke-width',cs.strokeWidth)}if(cs.opacity!=='1')el.setAttribute('opacity',cs.opacity)});
   const sv0=tmp.querySelector('svg');sv0.querySelectorAll('.psh').forEach(g=>g.setAttribute('transform','translate(0 -2.2)'));const svg=sv0.outerHTML.replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `);tmp.remove();
   const img=new Image();await new Promise(r=>{img.onload=r;img.onerror=r;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
   const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,0,0,w,h);
   g.fillStyle=['rgba(255,190,120,.10)','rgba(120,170,255,.08)','rgba(0,0,0,0)','rgba(255,120,160,.08)'][(ix+j)%4];g.fillRect(0,0,w,h);
   const rg=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.75);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=rg;g.fillRect(0,0,w,h);
   const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));const id='pp'+ix+'_'+j;await DB.put('photos',id,b);e.photos.push(id)}}
 if(!D.cover){const f=D.entries.find(e=>e.photos.length);if(f)D.cover={k:f.photos[f.photos.length-1],mt:now()}}
}
