/* ---------- rozložení: lišta dole, nebo vpravo (iPhone Duo, na šířku, tablet) ---------- */
let VH={w:0,h:0};
const isDuo=()=>{const a=Math.min(screen.width,screen.height);return a<=520&&a/Math.max(screen.width,screen.height)>=0.62}; /* iPhone Duo hlásí 466×678 pt složený i rozložený */
function applyLayout(){
 const w=innerWidth;if(w!==VH.w)VH={w,h:innerHeight};else VH.h=Math.max(VH.h,innerHeight); /* klávesnice nesmí přepnout lištu */
 const touch=matchMedia('(pointer:coarse)').matches||matchMedia('(hover:none)').matches;
 const sr=Math.min(screen.width,screen.height)/Math.max(screen.width,screen.height);
 /* iPhone Duo: lišta vždy dole (vpravo je stavový sloupec iOS). Telefon na šířku a tablet: lišta vpravo. */
 const rail=!isDuo()&&touch&&w>=340&&(w/VH.h>=0.8||sr>=0.62);
 const r=document.documentElement;
 r.classList.toggle('narrow',rail&&w<520);if(r.classList.contains('rail')!==rail){r.classList.toggle('rail',rail);if(S.tab==='mapa'&&MAP)setTimeout(()=>MAP.invalidateSize(),50)}
 return rail}
/* Dvojité ťuknutí nesmí přiblížit stránku: druhé rychlé ťuknutí se provede jako normální klik bez zoomu */
let DT={t:0,x:0,y:0},DS=null;
document.addEventListener('touchstart',e=>{DS=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
document.addEventListener('touchend',e=>{
 if(e.defaultPrevented||!DS||e.touches.length)return;const t=e.changedTouches[0];if(Math.hypot(t.clientX-DS.x,t.clientY-DS.y)>10){DT.t=0;return}
 const el=e.target;if(el.closest('input,textarea,select,[contenteditable],#map,.lmap,.wdisc,.story')){DT.t=0;return}
 const n=Date.now();if(n-DT.t<380&&Math.hypot(t.clientX-DT.x,t.clientY-DT.y)<40){if(e.cancelable)e.preventDefault();const c=el.closest('button,a,label,[data-tab],[data-a],[role=button]');if(c)c.click();DT.t=0;return}
 DT={t:n,x:t.clientX,y:t.clientY}},{passive:false});
const relayout=()=>{applyLayout();const a=document.activeElement;if(!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)))try{window.scrollTo(0,0)}catch(e){}};
/* 3.2.6: po otočení iOS (hlavně rozložené Duo) občas drží starou výšku okna. Znovu nastavíme meta viewport,
   tím iOS výšku přepočítá; body je fixed top/bottom 0, takže lišta je vždy na spodku viditelné plochy. */
const vpKick=()=>{const m=document.querySelector('meta[name=viewport]');if(!m)return;const c=m.getAttribute('content');m.setAttribute('content',c+',x=1');requestAnimationFrame(()=>{m.setAttribute('content',c);try{window.scrollTo(0,0)}catch(e){}})};
addEventListener('resize',applyLayout);addEventListener('orientationchange',()=>{setTimeout(relayout,200);setTimeout(relayout,700);setTimeout(vpKick,300);setTimeout(vpKick,900)});addEventListener('pageshow',relayout);
function applyTheme(){applyLayout();const t=themeNow(),root=document.documentElement;if(root.dataset.theme!==t){root.dataset.theme=t;const mc=document.querySelector('meta[name=theme-color]');if(mc)mc.content=t==='night'?'#0b1712':'#2d5f41';if(S.tab==='mapa'&&MAP)drawMap()}return t}
const greet=()=>{const h=new Date().getHours();return h<4?'Dobrou noc':h<10?'Dobré ráno':h<12?'Dobré dopoledne':h<18?'Dobrý den':h<22?'Dobrý večer':'Dobrou noc'};
const FOREST=(()=>{let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;let o='';for(let i=0;i<96;i++){const x=i*17+r()*10,h=24+r()*30,w=h*.46;o+=`<path d="M${x.toFixed(1)} ${(56-h).toFixed(1)}L${(x+w).toFixed(1)} 56H${(x-w).toFixed(1)}Z"/>`}return `<svg class="forest" viewBox="0 0 1640 56" preserveAspectRatio="xMinYMax slice" aria-hidden="true" fill="var(--forest)">${o}</svg>`})();
const HLOGO='<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 42C13 34 5 26 6 16c1-6 7-9 12-6 3 2 5 5 6 9Z" fill="#fbf7ec"/><path d="M24 42c11-8 19-16 18-26-1-6-7-9-12-6-3 2-5 5-6 9Z" fill="#d9a441"/></svg>';

