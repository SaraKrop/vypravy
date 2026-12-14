/* ---------- konstanty ---------- */
const CATS={h:['Hodinka','do 1 hodiny','cafe'],v:['Večer doma','2–3 hodiny','home'],p:['Půl dne','asi 4 hodiny','picnic'],d:['Celý den','od rána do večera','castle'],w:['Víkend','2 dny','tent'],n:['Na noc','jen pro vás dva','nanoc'],z:['Zážitek','mimo rande','talk']};
const PTS={h:10,v:15,p:25,d:35,w:50,n:20,z:10},HRS={h:1,v:3,p:4,d:9,w:30,n:3,z:0};
const HOT=['','Romantické','Hravé','Odvážné','Pro experty'];
const showNoc=()=>D.shownoc!==false&&allIdeas().some(x=>x.c==='n'); /* kategorie Na noc: jen se soukromým balíčkem a se zapnutým přepínačem */
const EFF=['','Pohoda','Procházka','Dobrodružství'];
const PRICE=['Zdarma','Levné','Střední cena','Dražší'];
const DIST=['doma','v Písku','do 20 km','do 60 km','dál'];
const SEAS={j:'Jaro',l:'Léto',p:'Podzim',z:'Zima'};
const HOME=[49.3088,14.1475];
const BASES={pisek:{od:'od Písku',n:'Písek',ll:[49.3088,14.1475],in:'v Písku',from:'z Písku',around:'kolem Písku',idos:'Písek'},cb:{od:'od Buděk',n:'Buďky',ll:[48.9745,14.4743],in:'v Buďkách',from:'z Buděk',around:'kolem Buděk',idos:'České Budějovice'},cz:{n:'Celé Česko',ll:[49.3088,14.1475],in:'ve městě',from:'z Písku',around:'kdekoliv v Česku',idos:'Písek'}};
const LIMIT={h:8,v:8,p:45,d:110,w:1e9,n:110};
const air=(a,b)=>{const R=6371,r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r;const q=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(q))};
const loc=()=>D.loc||'pisek';const base=()=>BASES[loc()];
const roadKm=x=>x.lat?Math.round(air(base().ll,[x.lat,x.lon])*1.3):null;
function fits(x,l=loc()){
 if(l==='cz')return x.c==='d'||x.c==='w'||x.c==='n';
 if(x.area)return x.area==='cz'||x.area===l;
 if(x.km==='doma')return true;
 if(x.lat){return air(BASES[l].ll,[x.lat,x.lon])<=LIMIT[x.c]}
 const t=(x.place||'')+' '+x.n+' '+x.d;
 if(/Písk|Písec|Písek/.test(t))return l==='pisek';
 if(/Budějovic|Buďk|Buděk/.test(t))return l==='cb';
 if(x.km==='v Budějovicích')return l==='cb';
 return true;
}
const kmLabel=x=>{if(x.km==='doma')return 'Doma';const k=roadKm(x);if(k!=null){return k<5?base().in:`${k<20?k:Math.round(k/5)*5} km${base().od?' '+base().od:''}`}if(x.km==='v Písku'||x.km==='v Budějovicích'){const t=(x.place||'')+' '+x.n+' '+x.d;if(/Budějovic|Buďk|Buděk/.test(t)||x.km==='v Budějovicích')return loc()==='cb'?'v Buďkách':'Buďky';if(/Písk|Písec|Písek/.test(t))return loc()==='pisek'?'v Písku':'Písek';return base().in}return x.km||''};
const MONTHS=['leden','únor','březen','duben','květen','červen','červenec','srpen','září','říjen','listopad','prosinec'];

