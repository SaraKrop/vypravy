/* ---------- počasí (Open-Meteo, bez registrace; posílá se jen poloha) a tip na dnešek ---------- */
const WXC=[[[0],'jasno','sun'],[[1,2],'polojasno','sunc'],[[3],'zataženo','cloud'],[[45,48],'mlha','cloud'],[[51,53,55,56,57,61,63,65,66,67,80,81,82],'déšť','rain'],[[71,73,75,77,85,86],'sníh','snow'],[[95,96,99],'bouřky','rain']];
const wxInfo=c=>{const r=WXC.find(w=>w[0].includes(c));return r?{t:r[1],i:r[2]}:{t:'',i:'cloud'}};
const WX={};
async function weather(lat,lon){
 const k=(+lat).toFixed(2)+','+(+lon).toFixed(2);const c=WX[k];if(c&&Date.now()-c.t<36e5)return c.d;
 try{
  const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${(+lat).toFixed(3)}&longitude=${(+lon).toFixed(3)}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FPrague&forecast_days=3`);
  if(!r.ok)throw new Error('wx');const j=await r.json();
  const d={now:{t:Math.round(j.current.temperature_2m),c:j.current.weather_code},days:j.daily.time.map((t,i)=>({t,c:j.daily.weather_code[i],mx:Math.round(j.daily.temperature_2m_max[i]),mn:Math.round(j.daily.temperature_2m_min[i]),p:j.daily.precipitation_probability_max[i]||0}))};
  WX[k]={t:Date.now(),d};return d}catch(e){return null}}
const badWx=w=>!!w&&(wxInfo(w.days[0].c).i==='rain'||w.days[0].p>=60);
const deg=t=>`${t>0?'':t<0?'−':''}${Math.abs(t)} °C`;

/* počasí v detailu venkovního nápadu: dnes, zítra, pozítří */
async function wxDetail(x){
 const el=document.getElementById('wxd');if(!el)return;const ll=x.lat?[x.lat,x.lon]:base().ll;
 const w=await weather(ll[0],ll[1]);if(!w||!document.body.contains(el)){if(el)el.remove();return}
 const nm=['Dnes','Zítra','Pozítří'];
 el.innerHTML=`<h3>Počasí${x.lat?'':' '+base().in}</h3><div class="wxrow">${w.days.map((d,i)=>{const f=wxInfo(d.c);return `<div class="wxd1">${ic(f.i)}<b>${nm[i]}</b><span>${deg(d.mx)} / ${deg(d.mn)}</span>${d.p>=30?`<small>${f.i==='snow'||d.mx<=0?'sníh':'déšť'} ${d.p} %</small>`:`<small>${f.t}</small>`}</div>`}).join('')}</div>`;
 el.classList.add('on')}

/* tip na dnešek: podle dne, denní doby, počasí a toho, co vás baví */
function tipCats(){const d=new Date(),wd=d.getDay(),h=d.getHours();if(loc()==='cz')return ['d','w'];if(wd===6||wd===0)return h<14?['p','d']:['p','v','h'];if(wd===5&&h>=15)return ['v','p'];return h>=17?['v','h']:['h','v']}
function tipPick(w,skip){
 const dn=doneSet(),sn=seasonNow(),cats=tipCats(),bad=badWx(w);
 let arr=allIdeas().filter(x=>x.c!=='n'&&cats.includes(x.c)&&fits(x)&&!dn.has(x.id)&&!isActive(x.id)&&(!x.s||x.s.includes(sn))&&x.id!==skip);
 if(w){const f=arr.filter(x=>bad?!x.o:(w.days[0].mx>=3?x.o:true));if(f.length>=2)arr=f}
 return arr.length?wpick(arr):null}
function tipWhy(w){
 const d=new Date(),wd=d.getDay(),h=d.getHours();const dn=['V neděli','V pondělí','V úterý','Ve středu','Ve čtvrtek','V pátek','V sobotu'][wd];
 const when=wd===6||wd===0?(h<14?'Volný den':'Volné odpoledne'):h>=17?'Večer':'Na chvilku';
 if(!w)return when+(loc()==='cz'?'':' '+base().in);
 const f=wxInfo(w.days[0].c);return badWx(w)?`${dn} hlásí ${f.t==='sníh'?'sníh':'déšť'}, tak něco pod střechou`:`${when} a ${f.t}, ideální ven`}
function tipInner(){
 const t=S.tip,x=t&&t.id?byId(t.id):null,w=t&&t.w;
 if(!x)return '';
 const f=w?wxInfo(w.now.c):null;
 return `<div class="tipbox tipmini"><button class="tipi" data-a="tip" data-id="${esc(x.id)}" aria-label="Dnes by se hodilo: ${esc(x.n)}"><div class="th">${sceneSq(x)}</div><div><small>${ic('sparkle')}Dnes by se hodilo${w?` · ${ic(f.i)}${deg(w.now.t)}`:''}</small><b>${esc(x.n)}</b><span>${CATS[x.c][0]} · ${esc(tipWhy(w))}</span></div></button><button class="tipn" data-a="tipnext" aria-label="Jiný tip">${ic('refresh')}</button></div>`}
async function tipLoad(){
 const key=today()+'|'+loc()+'|'+new Date().getHours();const el=document.getElementById('tipc');if(!el)return;
 if(S.tip&&S.tip.key===key&&S.tip.id&&byId(S.tip.id)&&!doneSet().has(S.tip.id)&&!isActive(S.tip.id)){if(!el.innerHTML.trim())el.innerHTML=tipInner();return}
 const ll=base().ll;S.tip={key,id:(tipPick(null)||{}).id,w:null};el.innerHTML=tipInner();
 const w=await weather(ll[0],ll[1]);if(!w||!S.tip||S.tip.key!==key)return;
 const id=(tipPick(w)||{}).id||S.tip.id;S.tip={key,id,w};const e2=document.getElementById('tipc');if(e2)e2.innerHTML=tipInner()}
function tipNext(){if(!S.tip)return;const n=tipPick(S.tip.w,S.tip.id);if(!n)return toast('Další tip pro dnešek už nemám');S.tip.id=n.id;const el=document.getElementById('tipc');if(el){el.innerHTML=tipInner();const b=el.querySelector('.tipbox');if(b&&!RM())b.classList.add('cin')}}
