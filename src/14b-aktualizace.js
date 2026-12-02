/* ---------- nová verze: místo „zavřít a dvakrát otevřít“ pruh s tlačítkem Obnovit ---------- */
function watchUpdates(){
 if(!('serviceWorker' in navigator))return;const had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)showUpdate()});
 const check=()=>navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});setInterval(check,30*60e3)}
function showUpdate(){
 if(document.getElementById('upd'))return;const d=document.createElement('div');d.id='upd';d.className='upd';d.setAttribute('role','status');
 d.innerHTML=`<span>${ic('sparkle')}Je tu nová verze aplikace</span><button class="btn sm" id="updb">Obnovit</button><button class="updx" aria-label="Později">×</button>`;
 document.body.appendChild(d);document.getElementById('updb').onclick=()=>location.reload();d.querySelector('.updx').onclick=()=>{d.classList.add('out');setTimeout(()=>d.remove(),250)}}
