/* ---------- ukázková data prototypu ---------- */
function seedProto(){
 reindex();const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};const ahead=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
 const E=[[303,90,5,'Rarach se neukázal, ale výhled ze Zvíkova byl úžasný.',1],[330,62,5,'Zámek jak z pohádky, v parku jsme byli do tmy.',1],[201,48,5,'Vajíčka napoprvé dokonalá.',0],[104,34,4,'Brunch super, příště zkusíme jinou kávu.',1],[228,27,2,'Pivo dobré, ale moc hluku.',0],[112,20,4,'Nahoře foukalo, ale stálo to za to.',1],[402,13,5,'Vor po Vltavě byl nejlepší zážitek roku.',1],[203,6,4,'Ty 4 minuty jsme nevydrželi.',0]];
 D.packs=[1,2,3,4].map(h=>({id:'pk_n'+h,c:'n',hot:h,n:'Ukázka Na noc '+h,d:'Ukázkový text pro prototyp. Skutečné nápady jsou jen v soukromém balíčku.',sc:'nanoc',p:h>2?2:0,e:1,km:'doma',o:0,q:'Ukázkový side quest.'}));
 D.entries=E.map(([id,d,st,note,q])=>{const x=byId(id);return {uid:uid(),id:String(id),date:ago(d),stars:st,note,quest:!!q,photos:[],idea:snap(x)}});
 reindex();[['pk_n1',3,5,'Ukázková poznámka.'],['pk_n2',6,4,'Ukázková poznámka.']].forEach(([id,d,st,note])=>D.entries.push({uid:uid(),id,date:ago(d),stars:st,note,quest:true,photos:[],idea:snap(byId(id))}));
 const k=byId(405);D.active=[{id:'405',start:ago(2),plan:ahead(5),time:'08:30',tr:'auto',checked:[],idea:{...snap(k),d:k.d}}];
 D.onboarded=1;
}

/* ukázkové fotky prototypu: vykreslené ilustrace místo skutečných fotek */
async function protoPhotos(){
 const plan=[[0,3],[1,2],[3,1],[5,2],[6,4],[7,1]];let k=0;
 for(const [ix,n] of plan){const e=D.entries[ix];if(!e)continue;
  for(let j=0;j<n;j++){const tall=(k++)%3===1,w=tall?600:800,h=tall?800:600;
   const svg=sceneOf(e.idea).replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `).replace('aria-hidden="true">','aria-hidden="true"><style>.bg{fill:#e4efe0}.bl{fill:#c9e0c3}.ln{fill:none;stroke:#1d4029;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.ac{fill:#d9a441;opacity:.6}</style>');
   const img=new Image();await new Promise(r=>{img.onload=r;img.onerror=r;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
   const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,0,0,w,h);
   g.fillStyle=['rgba(255,190,120,.10)','rgba(120,170,255,.08)','rgba(0,0,0,0)','rgba(255,120,160,.08)'][(ix+j)%4];g.fillRect(0,0,w,h);
   const rg=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.75);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=rg;g.fillRect(0,0,w,h);
   const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));const id='pp'+ix+'_'+j;await DB.put('photos',id,b);e.photos.push(id)}}
}
