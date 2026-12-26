'use strict';
/* Princess Jovie as an app: works offline from the Home Screen and can carry her jewels over from the browser. */
const JovieApp=(()=>{
 const KEY='princess-jovie-v1',BOX='jovie-carry',installed=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
 const apple=/iPad|iPhone/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 const read=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
 const jewels=t=>{try{const d=JSON.parse(t);return Object.values(d.jewelsByLevel||{}).flat().length+(d.rounds||0)+(d.matches||0)}catch(e){return 0}};
 const valid=t=>{try{const d=JSON.parse(t);return d&&typeof d==='object'&&!Array.isArray(d)&&'matches'in d}catch(e){return false}};
 let state={have:0,all:0,done:false,failed:false},prompt=null;const watchers=new Set();
 const tell=()=>watchers.forEach(f=>f());

 /* ---- jewels: the Home Screen app starts with its own empty save, so leave a copy where it may find one ---- */
 async function carry(){
  if(!('caches'in window))return;
  try{const c=await caches.open(BOX);
   if(!installed){const keep=()=>{const t=read();if(t&&valid(t))c.put('./save.json',new Response(t)).catch(()=>{})};keep();addEventListener('pagehide',keep);document.addEventListener('visibilitychange',()=>{if(document.hidden)keep()})}
   else if(!read()||!jewels(read())){const r=await c.match('./save.json'),t=r&&await r.text();if(t&&valid(t)&&jewels(t)&&!(typeof hasEntered!=='undefined'&&hasEntered)){localStorage.setItem(KEY,t);location.reload()}}
  }catch(e){}
 }
 const code=()=>{const b=new TextEncoder().encode(read()||'');let s='';for(const x of b)s+=String.fromCharCode(x);return 'JOVIE-'+btoa(s)};
 function restore(text){
  const m=/JOVIE-([A-Za-z0-9+/=]+)/.exec(text.replace(/\s+/g,''));if(!m)return false;
  try{const t=new TextDecoder().decode(Uint8Array.from(atob(m[1]),c=>c.charCodeAt(0)));if(!valid(t))return false;localStorage.setItem(KEY,t);location.reload();return true}catch(e){return false}
 }

 /* ---- save the whole game on this device ---- */
 async function fill(){
  if(!('serviceWorker'in navigator)||!('caches'in window))return;
  try{
   await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update().catch(()=>{})}).catch(()=>{});await navigator.serviceWorker.ready;
   const notes=await caches.open(BOX),fresh=await fetch('files.json',{cache:'no-cache'}).then(r=>r.ok?r:null,()=>null);if(fresh)await notes.put('./files.json',fresh.clone());
   const from=fresh||await notes.match('./files.json');if(!from)throw 0;
   const list=await from.json(),cache=await caches.open('jovie-game'),root=new URL('./',location.href).href;
   const have=new Set((await cache.keys()).map(r=>r.url)),key=f=>root+f[0]+'?h='+f[1];
   state.all=list.reduce((n,f)=>n+f[2],0);state.have=list.filter(f=>have.has(key(f))).reduce((n,f)=>n+f[2],0);tell();
   const need=list.filter(f=>!have.has(key(f)));if(need.length)navigator.storage?.persist?.().catch(()=>{});
   const queue=[...need];let bad=0;
   await Promise.all([0,1].map(async()=>{for(let f;f=queue.shift();)try{const r=await fetch(key(f));if(r.status!==200)throw 0;await cache.put(key(f),r);state.have+=f[2];tell()}catch(e){bad++}}));
   state.done=!bad;state.failed=!!bad;tell();
  }catch(e){state.failed=true;tell()}
 }
 const mb=n=>Math.round(n/1e6);
 function status(el){
  const show=()=>{if(!el.isConnected){watchers.delete(show);return}const p=state.all?Math.min(100,state.have/state.all*100):0;
   el.innerHTML=state.done?'<p>✅ The whole game is saved here. It works without Wi-Fi.</p>':state.failed?'<p>Not all saved yet. Connect to Wi-Fi and open the game again.</p>':'<p>Saving the game for playing without Wi-Fi… '+mb(state.have)+' of '+(mb(state.all)||'…')+' MB</p><div class="app-bar"><i style="width:'+p+'%"></i></div>'};
  watchers.add(show);show();
 }
 const steps=()=>prompt?'<button data-app="install">Install the app</button>':apple?'<ol><li>Open this page in <b style="display:inline">Safari</b></li><li>Tap the <b style="display:inline">Share</b> button (the square with an arrow pointing up). If you don’t see it, tap <b style="display:inline">•••</b> first.</li><li>Tap <b style="display:inline">Add to Home Screen</b></li><li>If you see <b style="display:inline">Open as Web App</b>, leave it on, then tap <b style="display:inline">Add</b></li></ol>':'<p>Open the browser’s menu and choose <b style="display:inline">Install app</b> or <b style="display:inline">Add to Home screen</b>.</p>';
 function panel(box){
  if(!box)return;
  box.className='app-box';
  box.innerHTML=(installed?'<b>📲 Princess Jovie app</b>':'<b>📲 Put Princess Jovie on this device</b>'+steps())+'<div data-app="status"></div>'+
   (installed?'<b>Bring her jewels from the browser</b><p>In Safari, open the game, then Settings ⚙ and tap Copy her jewels. Then paste here.</p><input data-app="code" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Paste here" aria-label="Paste her jewels code"><button data-app="paste">Bring them in</button>':'<b>Take her jewels with you</b><p>The app starts fresh. Copy her jewels here, then paste them in the app’s Settings ⚙.</p><button data-app="copy">Copy her jewels</button>')+'<p data-app="note" role="status"></p>';
  const q=k=>box.querySelector('[data-app='+k+']'),note=t=>q('note').textContent=t;
  status(q('status'));
  if(q('install'))q('install').onclick=async()=>{const p=prompt;prompt=null;p.prompt();await p.userChoice.catch(()=>{});panel(box)};
  if(q('copy'))q('copy').onclick=async()=>{const t=code();try{await navigator.clipboard.writeText(t);note('Copied! Now open the app and paste it in Settings ⚙.')}catch(e){const i=document.createElement('input');i.type='text';i.readOnly=true;i.value=t;q('copy').after(i);i.select();note('Press and hold the code, then tap Copy.')}};
  if(q('paste'))q('paste').onclick=()=>{const v=q('code').value;if(!v.trim())return note('Paste the code first.');if(jewels(read())>0&&!q('paste').dataset.sure){q('paste').dataset.sure=1;q('paste').textContent='Yes, replace';return note('This replaces the jewels already in the app. Tap again to go ahead.')}if(!restore(v))note('That code didn’t work. Copy it again in Safari.')};
 }
 function sheet(){
  const s=document.createElement('div');s.className='app-sheet';s.innerHTML='<div class="dialog" role="dialog" aria-modal="true" aria-label="Put Princess Jovie on this device"><div></div><div class="btn-row"><button class="primary">Done</button></div></div>';
  document.body.append(s);panel(s.querySelector('.dialog>div'));const close=()=>s.remove();s.querySelector('.primary').onclick=close;s.onclick=e=>{if(e.target===s)close()};s.querySelector('.primary').focus();
 }
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e});
 const get=document.getElementById('getApp');
 if(get&&!installed){get.hidden=false;if(!apple)get.textContent='📲 Get the app';get.onclick=sheet}
 if(installed){document.documentElement.classList.add('installed');for(const t of ['gesturestart','contextmenu'])document.addEventListener(t,e=>{if(!e.target.closest?.('input'))e.preventDefault()})}
 /* ---- a new version: switch to it before she starts, or offer it on the kingdom map. Never in the middle of a game. ---- */
 function updates(){
  if(!('serviceWorker'in navigator))return;
  const sw=navigator.serviceWorker,had=!!sw.controller;let ready=false,going=false;
  const go=()=>{if(!going){going=true;location.reload()}},began=()=>typeof hasEntered!=='undefined'&&hasEntered||!document.getElementById('journey')?.hidden;
  const resting=()=>typeof screen==='undefined'||screen==='home'&&!(typeof cutscenePlaying!=='undefined'&&cutscenePlaying);
  sw.addEventListener('controllerchange',()=>{if(!had||ready)return;ready=true;if(!began())return go();
   const b=document.createElement('button');b.className='app-new';b.textContent='✨ Something new! Tap to see it';b.onclick=go;document.body.append(b)});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(ready&&resting())go()}else sw.getRegistration().then(r=>r?.update()).catch(()=>{})});
 }
 updates();
 addEventListener('load',carry);
 /* let her start playing first; the big films download after the page is ready */
 addEventListener('load',()=>setTimeout(fill,installed?1500:4000));
 return {panel,installed,get state(){return state}};
})();
window.JovieApp=JovieApp;
