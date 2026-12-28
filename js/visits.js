// Visitor numbers, day by day (days of Indian time). They are kept by the free counting service Abacus (abacus.jasoncameron.dev).
// Only numbers are sent: no names, no roll numbers, no cookies. Three counters: v-DAY = visitors of a day (each browser once a day),
// p-DAY = pages opened on a day, n-all = all different browsers. The signed-in teacher and tests on localhost are not counted.
const VISITS=(()=>{const API='https://abacus.jasoncameron.dev/',NS='cmru-4cegc1021-networks-y25',START='2026-12-28';
const day=(back=0)=>new Date(Date.now()+198e5-back*864e5).toISOString().slice(0,10);
const st=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const name=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}),num=n=>n.toLocaleString('en-IN');
// The service allows 30 requests in 10 seconds for one address, and a whole class can share the college address: so wait and try again.
async function ask(what,key){for(let i=0;i<8;i++){const r=await fetch(`${API}${what}/${NS}/${key}`,{cache:'no-store'});if(r.ok)return(await r.json()).value;if(r.status===404)return 0;if(r.status!==429)break;await new Promise(f=>setTimeout(f,2000+Math.random()*9000))}throw Error('The visitor numbers could not be loaded. Please try again in a minute.')}
const live=()=>location.hostname==='sudharshanbabup.github.io'&&!navigator.webdriver&&!SLIDES.own();
async function foot(v,n){const e=document.querySelector('#vc');if(!e)return;v=v??await ask('get','v-'+day());n=n??await ask('get','n-all');e.textContent=`Visitors today: ${num(v)}. All visitors since ${name(START).slice(5)}: ${num(n)}.`;e.hidden=false}
let first=true;
async function open(){const f=first,d=day();first=false;try{let v,n;if(live()){await ask('hit','p-'+d);if(f){if(!st('vis-all')){n=await ask('hit','n-all');st('vis-all','1')}if(st('vis-day')!==d){v=await ask('hit','v-'+d);st('vis-day',d)}}}if(f)await foot(v,n)}catch(e){}}
// The table on the Faculty page: 14 days, and 14 more with each press.
function table(box){let from=0;box.innerHTML=`<p>Each phone or laptop counts once a day as a visitor. Your own visits do not count while you are signed in.</p><p class="read" role="status"></p><table class="vst"><thead><tr><th>Day</th><th>Visitors</th><th>Pages opened</th></tr></thead><tbody></tbody></table><div class="row"></div>`;
const A=box.querySelector('.read'),B=box.querySelector('tbody'),R=box.querySelector('.row'),btn=(t,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;return b};
const more=async()=>{R.replaceChildren();const days=[];while(days.length<14&&day(from)>=START)days.push(day(from++));A.textContent='Loading ...';
try{const got=await Promise.all(days.map(async d=>[d,await ask('get','v-'+d),await ask('get','p-'+d)]));const n=await ask('get','n-all');if(!box.isConnected)return;
for(const[d,v,p]of got){const r=B.insertRow();r.dataset.v=v;r.insertCell().textContent=d===day()?'Today':name(d).replace(/ \d{4}$/,'').replace(/([A-Z][a-z]{2})[a-z]+$/,'$1');r.insertCell().innerHTML=`<i></i>${num(v)}`;r.insertCell().textContent=num(p)}
const max=Math.max(1,...[...B.rows].map(r=>+r.dataset.v));for(const r of B.rows)r.querySelector('i').style.width=r.dataset.v/max*55+'%';
A.innerHTML=`Visitors today: <b>${num(+B.rows[0].dataset.v)}</b>. All visitors since ${name(START).slice(5)}: <b>${num(n)}</b>.`}catch(e){from-=days.length;A.textContent=e.message}
R.append(btn('Refresh',()=>table(box)));if(day(from)>=START)R.append(btn(B.rows.length?'Show older days':'Try again',more))};more()}
return{open,table}})();
