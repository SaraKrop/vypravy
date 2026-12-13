/* ---------- společný deník přes Supabase: zapnutý (mimo ukázková data prototypu) ---------- */
const CLOUD_ON=!window.PROTO;
const DBNAME='vypravy';
const DB={db:null,
 open(){return new Promise((res,rej)=>{const r=indexedDB.open(DBNAME,1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('kv');d.createObjectStore('photos')};r.onsuccess=()=>{this.db=r.result;res()};r.onerror=()=>rej(r.error)})},
 tx(store,mode,fn){return new Promise((res,rej)=>{const t=this.db.transaction(store,mode);const s=t.objectStore(store);const out=fn(s);t.oncomplete=()=>res(out&&out.result!==undefined?out.result:out);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})},
 get(store,k){return new Promise((res,rej)=>{const r=this.db.transaction(store).objectStore(store).get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
 put(store,k,v){return this.tx(store,'readwrite',s=>{s.put(v,k)})},
 del(store,k){return this.tx(store,'readwrite',s=>{s.delete(k)})},
 keys(store){return new Promise((res,rej)=>{const r=this.db.transaction(store).objectStore(store).getAllKeys();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
 clear(store){return this.tx(store,'readwrite',s=>{s.clear()})}};

const blank=()=>({v:1,entries:[],active:[],tried:[],custom:[],packs:[],rewards:[],memoKey:'',loc:'pisek',theme:'auto',lastBackup:'',me:'',navpos:'auto',lastSync:'',gone:{},created:today()});
let D=blank();
let SAVEREV=0; /* počítadlo uložení: synchronizace nesmí přepsat úpravu udělanou během ní */
const save=()=>(SAVEREV++,DB.put('kv','state',D)).then(()=>{if(typeof schedSync==='function')schedSync()}).catch(e=>toast('Uložení se nepovedlo: '+e.message));

