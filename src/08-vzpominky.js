/* ---------- vzpomínky ---------- */
function memo(){
 const now=new Date(),dow=now.getDay();if(dow!==0&&dow!==6)return null;
 const sat=new Date(now);sat.setDate(now.getDate()-(dow===0?1:0));const key=iso(sat);if(D.memoKey===key)return null;
 const near=(e,months)=>{const t=new Date(now);t.setMonth(t.getMonth()-months);return Math.abs(pd(e.date)-t)<=3*864e5};
 for(const [m,lbl] of [[12,'Před rokem'],[6,'Před půl rokem'],[3,'Před třemi měsíci']]){const e=D.entries.find(x=>near(x,m));if(e)return {key,t:lbl,b:`jste byli na výpravě „${e.idea.n}“${e.stars?` a dali jí ${e.stars} ${plural(e.stars,'hvězdičku','hvězdičky','hvězdiček')}`:''}.`,entry:e.uid}}
 if(D.entries.length){const last=[...D.entries].sort((a,b)=>b.date.localeCompare(a.date))[0];const days=Math.round((pd(today())-pd(last.date))/864e5);if(days>=7)return {key,t:`Už ${days} ${plural(days,'den','dny','dní')} bez výpravy`,b:`Naposledy jste byli na výpravě „${last.idea.n}“. Co takhle dneska něco nového?`}}
 return {key,t:'Je víkend!',b:'Nechcete si dneska dát rande? Vyberte si délku a jdeme na to.'};
}

