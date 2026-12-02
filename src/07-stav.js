/* ---------- stav UI ---------- */
let S={tab:'vypravy',cat:null,lib:false,libCat:'all',q:'',env:'all',free:false,pair:[],month:null};
const relDay=s=>{const n=Math.round((pd(s)-pd(today()))/864e5);if(n===0)return 'Dnes';if(n===1)return 'Zítra';if(n===2)return 'Pozítří';if(n>2&&n<=7)return `Za ${n} ${plural(n,'den','dny','dní')}`;if(n<0)return `Mělo být ${fd(s)}`;return fd(s)};

function pool(){const dn=doneSet(),sn=seasonNow();return allIdeas().filter(x=>x.c===S.cat&&fits(x)&&!dn.has(x.id)&&!isActive(x.id)&&(!x.s||x.s.includes(sn))&&(S.env==='all'||(S.env==='out')===!!x.o)&&(!S.free||!x.p))}
function countCat(k){const dn=doneSet(),sn=seasonNow();return allIdeas().filter(x=>x.c===k&&fits(x)&&!dn.has(x.id)&&!isActive(x.id)&&(!x.s||x.s.includes(sn))).length}
function deal(){const p=pool();if(!p.length){S.pair=[];return}const a=wpick(p);const rest=p.filter(x=>x!==a);const other=rest.filter(x=>kindOf(x)!==kindOf(a));const b=(other.length?other:rest)[Math.floor(Math.random()*(other.length||rest.length))];S.pair=[a,b].filter(Boolean).map(x=>x.id)}
function swap(i){const a=pool().filter(x=>!S.pair.includes(x.id));if(!a.length){S.pair.splice(i,1);render();toast('Další nápady v tomhle výběru došly');return}S.pair[i]=wpick(a).id;render()}

