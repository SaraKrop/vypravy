/* ---------- vzhled podle slunce ---------- */
function sunTimes(date,lat,lon){
 const rad=Math.PI/180,J=date.getTime()/864e5+2440587.5,n=Math.ceil(J-2451545+0.0008),Js=n-lon/360;
 const M=(357.5291+0.98560028*Js)%360,C=1.9148*Math.sin(M*rad)+0.02*Math.sin(2*M*rad)+0.0003*Math.sin(3*M*rad);
 const lam=(M+C+180+102.9372)%360,Jt=2451545+Js+0.0053*Math.sin(M*rad)-0.0069*Math.sin(2*lam*rad);
 const dec=Math.asin(Math.sin(lam*rad)*Math.sin(23.4397*rad));
 const cw=(Math.sin(-0.833*rad)-Math.sin(lat*rad)*Math.sin(dec))/(Math.cos(lat*rad)*Math.cos(dec));const w=Math.acos(Math.max(-1,Math.min(1,cw)))/rad;
 const t=j=>new Date((j-2440587.5)*864e5);return {rise:t(Jt-w/360),set:t(Jt+w/360)}}
const sunToday=()=>{const ll=(BASES[D.loc]||BASES.pisek).ll;const d=new Date();return sunTimes(new Date(d.getFullYear(),d.getMonth(),d.getDate(),12),ll[0],ll[1])};
const hhmm=d=>`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`;
function themeNow(){const m=D.theme||'auto';if(m==='day'||m==='night')return m;const {rise,set}=sunToday(),now=new Date();return now>=rise&&now<set?'day':'night'}
