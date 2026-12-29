// Open and closed, live. The state is kept in public counters of the free service Abacus (abacus.jasoncameron.dev), so one click of the professor
// works at once for the whole class. Everybody can read the counters, only the professor can set them (the write keys are inside data/faculty.json).
// "open" (and "hold" or "labs") = one bit for each item. "k-ID" = 0 while the item is closed, or the number that unlocks its key in data/wraps.json.
// Anybody can add 1 to a counter of this service, so the lowest bits are not used: small additions change nothing.
const OPENER=(()=>{const API='https://abacus.jasoncameron.dev/',NS='cmru-4cegc1021-networks-y25',MB=18n,KB=20n,IT=400000,C={};
const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),nap=t=>new Promise(o=>setTimeout(o,t));
// 30 requests in 10 seconds are allowed for one address, and a class can share the college address: so wait and try again.
async function call(path,o){for(let i=0;i<9;i++){let r;try{r=await fetch(API+path,{cache:'no-store',signal:AbortSignal.timeout(9000),...o})}catch(e){if(i>1)break;await nap(800);continue}if(r.ok)return BigInt(/"value":\s*(-?\d+)/.exec(await r.text())[1]);if(r.status!==429)break;await nap(1200+Math.random()*(o?1500:5000))}throw Error(o?'It could not be saved. Please check the internet and press again.':'The open lectures and labs could not be checked. Please try again in a minute.')}
// after an own click the written number counts for 40 seconds: the service can answer with the old one for a moment
const get=(k,fresh)=>{const c=C[k];if(c&&Date.now()-c.t<(c.own?4e4:fresh?0:2e4))return c.p;const p=call(`get/${NS}/${k}`);C[k]={t:Date.now(),p};p.catch(()=>{if(C[k]?.p===p)delete C[k]});return p};
const put=async(k,v,adm)=>{const r=await call(`set/${NS}/${k}?value=${v}`,{method:'POST',headers:{Authorization:'Bearer '+adm[k]}});if(r!==v)throw Error('It could not be saved. Please press again.');C[k]={t:Date.now(),p:Promise.resolve(v),own:true}};
const bits=async(k,fresh)=>await get(k,fresh)>>MB,has=(b,i)=>!!(b>>BigInt(i)&1n),bit=(b,i,on)=>on?b|1n<<BigInt(i):b&~(1n<<BigInt(i));
const change=async(k,adm,f)=>{const b=f(await bits(k,true));await put(k,b<<MB,adm)};
const release=(id,F,on)=>put('k-'+id,on?BigInt(F.seeds[id])<<KB:0n,F.adm);
const released=async(id,fresh)=>await get('k-'+id,fresh)>>KB;
async function key(id,w){const n=await released(id);if(!n)throw Error('This is not open yet.');const b=await crypto.subtle.importKey('raw',new TextEncoder().encode(String(n)),'PBKDF2',false,['deriveBits']),k=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:un(w.s),iterations:IT,hash:'SHA-256'},b,256));return dec(k,un(w.w).buffer)}
async function dec(raw,buf){const u=new Uint8Array(buf),k=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},k,u.slice(12)))}
const forget=()=>{for(const k in C)if(!C[k].own)delete C[k]};
return{bits,has,bit,change,release,released,key,dec,un,forget}})();
