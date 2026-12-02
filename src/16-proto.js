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

