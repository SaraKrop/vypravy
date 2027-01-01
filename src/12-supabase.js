/* ---------- společný deník přes Supabase ----------
   Bezpečnost: v aplikaci je jen adresa projektu a veřejný (publishable) klíč. K datům pustí databáze
   jen přihlášené členy páru (Row Level Security). Fotky jsou v neveřejném úložišti. Data zůstávají i v telefonu
   (aplikace funguje offline) a při připojení se obě strany sloučí stejnou logikou jako dřív soubory. */
const SB={url:'https://tnjudqhvwrbxnkjrdzer.supabase.co',key:'sb_publishable_AeSX_H78iz_zx0Wu4WgLYg_xDaYUPTG'};
const CLOUD={s:null,busy:false,pend:false,last:0,err:'',t:null,first:false};
const canon=v=>v===null||typeof v!=='object'?JSON.stringify(v):Array.isArray(v)?'['+v.map(canon).join(',')+']':'{'+Object.keys(v).filter(k=>v[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+canon(v[k])).join(',')+'}';
async function sbAuth(path,body,method='POST',bearer){
 let r;try{r=await fetch(SB.url+'/auth/v1/'+path,{method,headers:{apikey:SB.key,'Content-Type':'application/json',...(bearer?{Authorization:'Bearer '+bearer}:{})},body:JSON.stringify(body)})}
 catch(e){const x=new Error('Bez připojení k internetu');x.offline=true;throw x}
 const j=await r.json().catch(()=>({}));
 if(!r.ok){const m=String(j.error_description||j.msg||j.message||j.error||'').toLowerCase();const x=new Error(m.includes('invalid login')||m.includes('invalid_grant')&&path.includes('password')?'Špatný e-mail nebo heslo':m.includes('rate')||r.status===429?'Moc pokusů, zkuste to za chvíli':m.includes('weak')||m.includes('at least')?'Heslo je moc slabé, zvolte delší':m.includes('same')?'Nové heslo musí být jiné než staré':'Nepovedlo se ('+r.status+')');x.status=r.status;x.code=j.error_code||j.error||'';throw x}
 return j}
async function keepSession(j,extra){CLOUD.s={...(CLOUD.s||{}),at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,uid:j.user?j.user.id:CLOUD.s.uid,email:j.user?j.user.email:CLOUD.s.email,...(extra||{})};await DB.put('kv','session',CLOUD.s)}
async function token(){
 if(!CLOUD.s)throw Object.assign(new Error('Nepřihlášeno'),{nologin:true});
 if(Date.now()<CLOUD.s.exp-90000)return CLOUD.s.at;
 try{await keepSession(await sbAuth('token?grant_type=refresh_token',{refresh_token:CLOUD.s.rt}))}
 catch(e){if(!e.offline&&e.status>=400&&e.status<500){await logout(true);throw Object.assign(new Error('Přihlášení vypršelo'),{nologin:true})}throw e}
 return CLOUD.s.at}
async function sb(path,opt={}){
 const t=await token();let r;
 try{r=await fetch(SB.url+path,{cache:'no-store',...opt,headers:{apikey:SB.key,Authorization:'Bearer '+t,...(opt.headers||{})}})}
 catch(e){throw Object.assign(new Error('Bez připojení k internetu'),{offline:true})}
 if(!r.ok){const x=new Error('Server odpověděl '+r.status);x.status=r.status;x.body=await r.text().catch(()=>'');throw x}
 return r}
async function login(email,pw){
 const j=await sbAuth('token?grant_type=password',{email:email.trim().toLowerCase(),password:pw});
 CLOUD.s=null;await keepSession(j);
 if(!(await DB.get('kv','precloud').catch(()=>null)))await DB.put('kv','precloud',JSON.parse(JSON.stringify(D))); /* pojistka: kopie deníku před prvním srovnáním */
 const m=await (await sb(`/rest/v1/members?select=couple_id,name&user_id=eq.${CLOUD.s.uid}`)).json();
 if(!m.length){await logout(true);throw new Error('Účet není přiřazený k vašemu páru')}
 await keepSession(j,{couple:m[0].couple_id,name:m[0].name});
 D.me=m[0].name==='Sára'?'sara':'fila';await DB.put('kv','state',D);CLOUD.first=true}
async function logout(silent){CLOUD.s=null;await DB.del('kv','session').catch(()=>{});if(!silent){render();showGate()}}
const PRE={entry:'e:',active:'a:',custom:'c:'};
async function pageRows(c){const out=[];for(let off=0;;off+=1000){const a=await (await sb(`/rest/v1/records?select=kind,id,data,deleted,updated_at&couple_id=eq.${c}&order=kind,id&limit=1000&offset=${off}`)).json();out.push(...a);if(a.length<1000)return out}}
async function listPhotos(c){const out=new Map();for(let off=0;;off+=1000){const a=await (await sb('/storage/v1/object/list/photos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefix:c+'/',limit:1000,offset:off,sortBy:{column:'name',order:'asc'}})})).json();for(const o of a)if(o.name&&o.name.endsWith('.jpg'))out.set(o.name.slice(0,-4),o);if(a.length<1000)return out}}
function schedSync(){if(!CLOUD_ON||!CLOUD.s)return;clearTimeout(CLOUD.t);CLOUD.t=setTimeout(()=>cloudSync(),1500)}
async function cloudSync(manual){
 if(!CLOUD_ON||!CLOUD.s||!CLOUD.s.couple)return;
 if(CLOUD.busy){CLOUD.pend=true;return}
 CLOUD.busy=true;const rev0=SAVEREV;const before=canon([D.entries,D.active,D.custom,D.tried,D.packs.length,D.rewards||[],D.cover||0,D.goal||1,D.votes||0,D.fb||0]);
 try{
  const c=CLOUD.s.couple;
  /* 1) stáhnout, co je v cloudu */
  const rows=await pageRows(c);const remote=new Map(rows.map(r=>[r.kind+'|'+r.id,r]));
  const inc={entries:[],active:[],custom:[],tried:[],packs:[],rewards:[],gone:{}};
  for(const r of rows){if(r.deleted){if(PRE[r.kind])inc.gone[PRE[r.kind]+r.id]=Date.parse(r.updated_at)||now();continue}
   if(r.kind==='entry')inc.entries.push(r.data);else if(r.kind==='active')inc.active.push(r.data);else if(r.kind==='custom')inc.custom.push(r.data);else if(r.kind==='tried')inc.tried.push(r.id);else if(r.kind==='pack')inc.packs.push(r.data);else if(r.kind==='setting'&&String(r.id).startsWith('reward-lv'))inc.rewards.push(r.data);else if(r.kind==='setting'&&r.id==='cover')inc.cover=r.data;else if(r.kind==='setting'&&r.id==='home')inc.home=r.data;else if(r.kind==='setting'&&r.id==='goal')inc.goal=r.data;else if(r.kind==='setting'&&String(r.id).startsWith('vote-'))(inc.votes=inc.votes||{})[r.id.slice(5)]=r.data;else if(r.kind==='setting'&&String(r.id).startsWith('fb-'))(inc.fb=inc.fb||[]).push(r.data)}
  /* 2) sloučit s telefonem (nic se nezdvojí, novější úprava vyhrává, smazání se přenáší) */
  const m=mergePlan(inc);
  /* 3) stáhnout fotky, které v telefonu chybí */
  const need=new Set([...m.entries.flatMap(e=>e.photos||[]),...(m.fb||[]).map(f=>f.shot).filter(Boolean),...(m.cover&&m.cover.k?[m.cover.k]:[])]);
  for(const k of need){if(await DB.get('photos',k))continue;try{await DB.put('photos',k,await (await sb(`/storage/v1/object/authenticated/photos/${c}/${encodeURIComponent(k)}.jpg`)).blob())}catch(e){if(e.offline||e.nologin)throw e}}
  /* 4) uložit sloučený stav do telefonu */
  if(SAVEREV!==rev0){CLOUD.pend=true;return} /* mezitím jste něco uložili: srovnat znovu, nic nepřepsat */
  const drop=[];for(const e of D.entries)for(const k of e.photos||[])if(!need.has(k))drop.push(k);
  Object.assign(D,{entries:m.entries,active:m.active,tried:m.tried,custom:m.custom,packs:m.packs,rewards:m.rewards,cover:m.cover,home:m.home,goal:m.goal,goalMt:m.goalMt,votes:m.votes,votesMt:m.votesMt,fb:m.fb,gone:m.G});
  await DB.put('kv','state',D);for(const k of drop)await DB.del('photos',k);
  /* 5) nahrát fotky, které v cloudu chybí */
  const listed=await listPhotos(c);
  for(const k of need){if(listed.has(k))continue;const b=await DB.get('photos',k);if(!b)continue;await sb(`/storage/v1/object/photos/${c}/${encodeURIComponent(k)}.jpg`,{method:'POST',headers:{'Content-Type':'image/jpeg','x-upsert':'true'},body:b})}
  /* 6) poslat záznamy, které se v cloudu liší */
  const out=[];
  const put=(kind,id,data)=>{id=String(id);const r=remote.get(kind+'|'+id);if(!r||r.deleted||canon(r.data)!==canon(data))out.push({couple_id:c,kind,id,data,deleted:false})};
  const del=(kind,id)=>{const r=remote.get(kind+'|'+id);if(!r||!r.deleted)out.push({couple_id:c,kind,id,data:{},deleted:true})};
  D.entries.forEach(e=>put('entry',e.uid,e));D.active.forEach(a=>put('active',a.id+':'+a.start,a));D.custom.forEach(x=>put('custom',x.id,x));
  D.tried.forEach(id=>put('tried',id,{}));D.packs.forEach(x=>put('pack',x.id,x));(D.rewards||[]).forEach(x=>put('setting','reward-lv'+x.lv,x));if(D.cover)put('setting','cover',D.cover);if(D.home)put('setting','home',D.home);if(D.goalMt)put('setting','goal',{g:D.goal||1,mt:D.goalMt});for(const w of ['SKR','FKR'])if(D.votes&&D.votes[w])put('setting','vote-'+w,{v:D.votes[w],mt:(D.votesMt||{})[w]||0});(D.fb||[]).forEach(f=>put('setting','fb-'+f.id,f)); /* odměny z truhel: databáze povoluje jen dané druhy záznamů, proto jako 'setting' */
  for(const k of Object.keys(D.gone||{})){const kind=Object.keys(PRE).find(n=>k.startsWith(PRE[n]));if(kind)del(kind,k.slice(PRE[kind].length))}
  for(let i=0;i<out.length;i+=200)await sb('/rest/v1/records?on_conflict=couple_id,kind,id',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(out.slice(i,i+200))});
  /* 7) uklidit fotky smazaných zápisů (jen starší než 2 dny, ať se nesmaže nic rozpracovaného) */
  const old=[...listed].filter(([k,o])=>!need.has(k)&&Date.now()-Date.parse(o.created_at||o.updated_at||0)>2*864e5).map(([k])=>`${c}/${k}.jpg`);
  if(old.length)await sb('/storage/v1/object/photos',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefixes:old})});
  CLOUD.last=Date.now();CLOUD.err='';
  if(CLOUD.first){CLOUD.first=false;toast('Hotovo, deník je společný')}else if(manual)toast('Srovnáno, máte oba totéž');
  const changed=canon([D.entries,D.active,D.custom,D.tried,D.packs.length,D.rewards||[],D.cover||0,D.goal||1,D.votes||0,D.fb||0])!==before;
  if(changed)reindex();
  const typing=document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if((changed||S.tab==='nast')&&!typing)render();
  if(changed)checkCeleb();
 }catch(e){
  CLOUD.err=e.nologin?'Je potřeba se znovu přihlásit':e.offline?'Bez internetu. Zápisy jsou uložené v telefonu a srovnají se samy.':e.status?'Srovnání se teď nepovedlo, zkusím to znovu za chvíli.':(e.message||'Srovnání se teď nepovedlo, zkusím to znovu za chvíli.');
  if(e.nologin)showGate();else if(manual)toast(CLOUD.err);
  if(S.tab==='nast'&&!(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)))render();
 }finally{CLOUD.busy=false;if(CLOUD.pend){CLOUD.pend=false;schedSync()}}}
const ago=t=>{if(!t)return 'zatím ne';const m=Math.round((Date.now()-t)/6e4);return m<1?'před chvílí':m<60?`před ${m} min`:`v ${new Date(t).getHours()}:${String(new Date(t).getMinutes()).padStart(2,'0')}`};
function cloudBlock(){const s=CLOUD.s;if(!s)return '';
 return `<div class="setblock sync"><b>Společný deník</b><p class="note" style="margin:4px 0 12px">Přihlášen${s.name==='Sára'?'a':''} ${s.name==='Sára'?'SKR':s.name?'FKR':''} (${esc(s.email||'')}). Deník se sám srovnává s telefonem ${s.name==='Sára'?'FKR':'SKR'}.<br><span class="${CLOUD.err?'cerr':'cok'}">${CLOUD.err?esc(CLOUD.err):'Srovnáno '+ago(CLOUD.last)}</span></p>
 <div class="syncbtns"><button class="btn ghost" data-a="syncnow">${ic('refresh')}Srovnat teď</button><button class="btn ghost" data-a="pwchange">Změnit heslo</button></div><button class="linkb" data-a="logout">Odhlásit se</button></div>`}
function showGate(){if(document.getElementById('gate'))return;const g=document.createElement('div');g.id='gate';g.className='gate';
 g.innerHTML=`<form class="gin" autocomplete="on">${HLOGO}<h1>Výpravy SKR<span class="amp">&amp;</span>FKR</h1><p>Přihlaste se, ať máte deník společný na obou telefonech.</p>
 <label class="fl" for="gem">E-mail</label><input id="gem" type="email" autocomplete="username" inputmode="email" autocapitalize="off" required>
 <label class="fl" for="gpw">Heslo</label><input id="gpw" type="password" autocomplete="current-password" required>
 <p class="gerr" id="gerr" role="alert"></p><button class="btn g" type="submit" id="gbtn">Přihlásit se</button>${D.entries.length?`<button class="btn ghost" type="button" id="gbak">${ic('download')}Nejdřív uložit zálohu do souboru</button>`:''}
 <p class="gnote">Deník je uložený v telefonu i v zabezpečeném úložišti. Přístup k němu máte jen vy dva a aplikace funguje i bez internetu.</p></form>`;
 document.body.appendChild(g);
 const gb=g.querySelector('#gbak');if(gb)gb.onclick=()=>backup();
 g.querySelector('form').onsubmit=async ev=>{ev.preventDefault();const b=g.querySelector('#gbtn'),er=g.querySelector('#gerr');b.disabled=true;b.textContent='Přihlašuji…';er.textContent='';
  try{await login(g.querySelector('#gem').value,g.querySelector('#gpw').value);g.remove();render();toast('Přihlášeno, srovnávám deník…');cloudSync()}
  catch(e){er.textContent=e.message;b.disabled=false;b.textContent='Přihlásit se'}}}
function pwChange(){layer(`<div class="dlg"><h2>Změnit heslo</h2><label class="fl" for="np1">Nové heslo (aspoň 10 znaků)</label><input id="np1" type="password" autocomplete="new-password"><label class="fl" for="np2">Nové heslo znovu</label><input id="np2" type="password" autocomplete="new-password"><p class="gerr" id="nperr"></p><div class="acts"><button class="btn ghost" data-a="close">Zrušit</button><button class="btn g" id="npok">Uložit heslo</button></div></div>`);
 document.getElementById('npok').onclick=async()=>{const a=document.getElementById('np1').value,b=document.getElementById('np2').value,er=document.getElementById('nperr');
  if(a.length<10){er.textContent='Heslo musí mít aspoň 10 znaků';return}if(a!==b){er.textContent='Hesla se neshodují';return}
  try{await sbAuth('user',{password:a},'PUT',await token());closeL();toast('Heslo změněno')}catch(e){er.textContent=e.message}}}

