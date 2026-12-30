// Answers to the exam questions. Every module has its own key (locked/ID_anpdf.bin and locked/ID_anview.bin, keys a1 to a5 in data/wraps.json).
// The professor opens or closes the answers of one module with one click, on the page of the module, on "Practice questions", in a session or on the Faculty page.
// Counter "ans": bits 0-4 = answers of module 1 to 5 are open. See js/live.js.
const ANS=(()=>{const per=id=>+id[1];let W;const wraps=()=>W??=fetch('data/wraps.json',{cache:'no-cache'}).then(r=>r.json()).catch(e=>{W=null;throw e});
const boss=()=>{const F=SLIDES.fac()&&SLIDES.own();return F&&F.adm&&F.adm.ans?F:null};
async function key(m){const F=boss();return F?OPENER.un(F.keys['a'+m]):OPENER.key('a'+m,(await wraps())['a'+m])}
async function file(id,t){const k=await key(per(id)),r=await fetch(`locked/${id}_${t}.bin`);if(!r.ok)throw Error('The answers could not be loaded. Please try again.');return OPENER.dec(k,await r.arrayBuffer())}
async function pdf(id){const b=await file(id,'anpdf'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([b],{type:'application/pdf'}));a.download=`${id.slice(0,2).toUpperCase()}_${id.slice(2).toUpperCase()}_Answers.pdf`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
// the pages as pictures: number (4 bytes), list of [width, height, bytes], pictures
async function view(id,box,t){const u=await file(id,'anview'),n=new DataView(u.buffer,u.byteOffset).getUint32(0),H=JSON.parse(new TextDecoder().decode(u.slice(4,4+n)));let o=4+n;const U=[];if(!box.isConnected)return;box.replaceChildren(...H.map((p,i)=>{const s=URL.createObjectURL(new Blob([u.slice(o,o+p[2])],{type:'image/webp'}));o+=p[2];U.push(s);const g=new Image(p[0],p[1]);g.src=s;g.alt=`Answers to ${t}, page ${i+1} of ${H.length}. The PDF has the same text.`;return g}));RUN.push(()=>U.forEach(s=>URL.revokeObjectURL(s)))}
async function set(m,on){const F=boss();if(on)await OPENER.release('a'+m,F,true);await OPENER.change('ans',F.adm,b=>OPENER.bit(b,m-1,on));if(!on)await OPENER.release('a'+m,F,false)}
const all=q=>[...document.querySelectorAll(q)];
// the bar of a module: state and button
function bar(e,open,bad,say){const m=+e.dataset.ans,F=boss(),A=h('<span class="note" role="status"></span>'),nm=e.hasAttribute('data-long')?`Module ${m}: ${MODS[m-1][0]}. `:'';A.textContent=bad||say||'';if(!F){if(open&&!bad){e.replaceChildren(h(`<span>The answers of Module ${m} are <b>open</b>.</span>`));return}
  const b=btn('Check again',async()=>{b.disabled=true;OPENER.forget();await fill()});e.replaceChildren(h(`<span class="note">${bad||`The answers of Module ${m} are closed. Try the questions first, your professor will open them.`}</span>`),b);return}
 const b=btn(`${open?'Close':'Open'} answers of Module ${m}`,async()=>{all('[data-ans] button').forEach(x=>x.disabled=true);A.textContent='Saving ...';let t=open?'Closed for students.':'Open. All students can see these answers now.';try{await set(m,!open)}catch(x){t=x.message;OPENER.forget()}await fill({[m]:t})},open?'':'main');
 e.replaceChildren(h(`<span>${nm}Students: <b>${bad?'?':open?'open':'closed'}</b></span>`),b,A)}
// the answers of one session
function one(e,open){const id=e.dataset.an,ok=open||!!boss(),st=ok?'1':'0';if(e.dataset.on===st)return;e.dataset.on=st;if(!ok){e.replaceChildren();return}
 const t=L.find(l=>l.id===id).t,B=h('<div class="anp"></div>'),A=h('<span class="note" role="status"></span>');let on=false;
 const b=btn('Show answers',async()=>{if(on){on=false;B.replaceChildren();b.textContent='Show answers';b.setAttribute('aria-expanded',false);return}b.disabled=true;A.textContent='Loading ...';try{await view(id,B,t);on=true;b.textContent='Hide answers';b.setAttribute('aria-expanded',true);A.textContent=''}catch(x){A.textContent=x.message}b.disabled=false});
 const p=btn('PDF',async()=>{p.disabled=true;A.textContent='Loading ...';try{await pdf(id);A.textContent=''}catch(x){A.textContent=x.message}p.disabled=false});b.setAttribute('aria-expanded',false);b.setAttribute('aria-label','Show answers: '+t);p.setAttribute('aria-label','Download answers as PDF: '+t);b.addEventListener('click',()=>b.removeAttribute('aria-label'));e.replaceChildren(row(b,p,A),B)}
async function fill(say={}){if(!all('[data-ans]').length)return;let b=0n,bad='';try{b=await OPENER.bits('ans')}catch(x){bad=x.message}all('[data-ans]').forEach(e=>bar(e,OPENER.has(b,e.dataset.ans-1),bad,say[e.dataset.ans]));all('[data-an]').forEach(e=>one(e,OPENER.has(b,per(e.dataset.an)-1)))}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!SLIDES.fac())fill()});
const mbar=(m,long)=>`<div class="anb" data-ans="${m}"${long?' data-long':''}></div>`,sbox=id=>`<div data-an="${id}"></div>`;
return{fill,mbar,sbox,boss}})();
