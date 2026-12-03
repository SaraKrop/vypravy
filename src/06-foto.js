/* ---------- foto ---------- */
const urlCache={};
async function photoUrl(id){if(urlCache[id])return urlCache[id];const b=await DB.get('photos',id);if(!b)return '';return urlCache[id]=URL.createObjectURL(b)}
function loadImg(file){return new Promise((res,rej)=>{const img=new Image();const u=URL.createObjectURL(file);img.onload=()=>res([img,u]);img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('Fotku se nepodařilo načíst'))};img.src=u})}
const isHeif=f=>/hei[cf]/i.test(f.type||'')||/\.(heic|heif)$/i.test(f.name||'');
let HEIC=null;const heicLib=()=>HEIC||(HEIC=new Promise((res,rej)=>{const s=document.createElement('script');s.src='heic-to.js?v=1';s.onload=()=>window.HeicTo?res(window.HeicTo):rej(new Error('x'));s.onerror=()=>{HEIC=null;rej(new Error('Převod HEIF potřebuje internet, zkuste to znovu online'))};document.head.appendChild(s)}));
async function compress(file){
 let r;try{r=await loadImg(file)}catch(e){
  if(!isHeif(file))throw e;
  const H=await heicLib();let j;try{j=await H({blob:file,type:'image/jpeg',quality:.9})}catch(_){throw new Error('Fotku HEIF se nepodařilo převést')}
  r=await loadImg(j)}
 const [img,u]=r;const M=1600,s=Math.min(1,M/Math.max(img.naturalWidth||img.width,img.naturalHeight||img.height));const c=document.createElement('canvas');c.width=Math.round((img.naturalWidth||img.width)*s);c.height=Math.round((img.naturalHeight||img.height)*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
 return new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error('foto')),'image/jpeg',.82))}
/* fotky se načítají z telefonu; v galerii až když se blíží na obrazovku (stovky fotek nezahltí paměť) */
let PHIO=null;
async function fillPhotos(root){
 const lazy=[],now=[];root.querySelectorAll('img[data-ph]').forEach(el=>{if(el.getAttribute('src'))return;(el.loading==='lazy'&&'IntersectionObserver' in window?lazy:now).push(el)});
 if(lazy.length){if(!PHIO)PHIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;PHIO.unobserve(e.target);photoUrl(e.target.dataset.ph).then(u=>{if(u)e.target.src=u})}),{rootMargin:'400px 0px'});lazy.forEach(el=>PHIO.observe(el))}
 for(const el of now){const u=await photoUrl(el.dataset.ph);if(u)el.src=u}}

