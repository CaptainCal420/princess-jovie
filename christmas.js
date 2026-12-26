/* Santa's Christmas Castle: a special level of its own. It never changes the 25 training jewels. Loads last and adds itself to the game. */
const Christmas=(()=>{
 const dir='assets/christmas/',pic=n=>dir+n;
 const w={key:'christmas',title:'Christmas Castle',full:"Santa's Christmas Castle",sub:'Christmas',icon:'🎄',jewel:'⭐',light:'#fff1ec',tile:'#d84c55',edge:'#a92737',dark:'#7b1526',accent:'#c8323f',deep:'#1d6b45',breath:'❄️',breathName:'Snowflake breath',
  items:[['Santa','🎅'],['Reindeer','🦌'],['Boy elf','🧝'],['Girl elf','🧝‍♀️'],['Santa cap','🎅'],['Snowman','⛄'],['Tree','🎄'],['Present','🎁'],['Gingerbread','🍪'],['Candy cane','🍬']],affirm:worlds[0].affirm};
 const moves='sway hop hop rock rock sway sway hop wag rock'.split(' ');
 const lines={welcome:'Welcome to '+w.full+', little Jovie! Turn over two cards and find their match.',wise:'The best gift of all is a kind heart.',cape:"This is your royal Christmas cape. It's soft and warm, just like a great big hug."};
 for(const k in lines)voiceClips[lines[k]]=dir+k+'.mp3';
 const words={cape:'Soft and warm, just like a great big hug.'};
 const mine=()=>data.christmas&&typeof data.christmas==='object'?data.christmas:{};
 const mark=o=>{data.christmas={...mine(),...o};save()};
 const critter=i=>'<i class="critter-shadow go-'+moves[i]+'"></i><i class="critter xmas-critter go-'+moves[i]+'" style="background-position:'+(i%5)*25+'% '+(i>4?100:0)+'%"></i>';
 const face=i=>'<span class="face-art living xmas-face" data-puppet="'+i+'" aria-hidden="true">'+critter(i)+'</span>';
 const snow=n=>'<div class="xmas-snow" aria-hidden="true">'+Array.from({length:n},(_,i)=>'<i style="--x:'+(i*61.8%100).toFixed(1)+'%;--s:'+(3+i*7%6)+'px;--d:'+(7+i*13%8)+'s;--w:-'+(i*3.7%14).toFixed(1)+'s;--o:'+(.45+i*3%5/10)+'"></i>').join('')+'</div>';
 const calm=()=>MagicFX.reduced();

 /* ---- the Christmas Star jewel: a ruby in a golden snowflake with emeralds on its points ---- */
 function star(){
  const T=THREE,o=new T.Group(),g=new T.Group(),gold=Living.metal('#ffc648',.16),bar=(len,r,x,y,a)=>{const m=new T.Mesh(new T.CylinderGeometry(r*.72,r,len,10),gold);m.position.set(x,y,0);m.rotation.z=a;return m};
  for(let i=0;i<6;i++){const arm=new T.Group();arm.rotation.z=i*Math.PI/3;
   arm.add(bar(.8,.062,0,.72,0));for(const s of[-1,1])arm.add(bar(.34,.044,s*.13,.83,-s*.85),bar(.22,.036,s*.09,1.03,-s*.85));
   const e=Living.gem(1,[.04,.62,.22],.15);e.position.set(0,1.24,.04);arm.add(e);
   const c=new T.Mesh(new T.TorusGeometry(.135,.03,8,28),gold);c.position.set(0,1.24,0);c.scale.y=1.2;arm.add(c);
   const d=Living.gem(0,[.85,.94,1],.075);d.position.set(0,.62,.1);d.rotation.z=.5;arm.add(d);g.add(arm)}
  const ring=new T.Mesh(new T.TorusGeometry(.47,.065,12,60),gold);g.add(ring);
  const ruby=Living.gem(0,[.95,.04,.1],.47);ruby.position.z=.04;g.add(ruby);
  o.add(g);o.scale.setScalar(.98);return o}
 function shine(el){
  if(!el||calm()||el.dataset.star)return;el.dataset.star=1;
  try{Living.view(el,{fine:1.4,fov:25,setup(v){v.g=star();v.scene.add(v.g);v.cam.position.set(0,.1,7);v.cam.lookAt(0,0,0);v.tick(v,0)},tick(v,t){const s=Math.max(0,1-t/2.4);v.g.rotation.set(-.08+Math.sin(t*.9)*.12,Math.sin(t*.8)*.55+s*s*12,Math.sin(t*.5)*.06)}})}catch(e){console.warn('Star is resting:',e.message)}}
 const starArt='<span class="real-gem xmas-star"><img class="training-gem" src="'+pic('star.webp')+'" alt="" aria-hidden="true"></span>';

 /* ---- fit into the game ---- */
 const keep={art,crystal,gemArt,warmBoard,musicKind,startGame,finishRound,theme};
 art=(k,i)=>k===w?face(i):keep.art(k,i);
 gemArt=(k,n)=>k===w?'<img class="training-gem" src="'+pic('star.webp')+'" alt="" aria-hidden="true">':keep.gemArt(k,n);
 crystal=(k,all,n)=>k===w?starArt:keep.crystal(k,all,n);
 musicTracks.christmas=new Audio(pic('music.mp3'));musicTracks.christmas.loop=true;musicTracks.christmas.preload='none';musicTracks.christmas.volume=0;
 let on=false;
 musicKind=()=>on&&!musicMoment?'christmas':keep.musicKind();
 const idle=princess.querySelector('.idle-pose'),cheer=princess.querySelector('.cheer-pose'),blue=[idle.src,cheer.src];
 theme=k=>{const now=k===w;if(now!==on){on=now;idle.src=now?pic('jovie.webp'):blue[0];cheer.src=now?pic('jovie-cheer.webp'):blue[1]}document.body.classList.toggle('xmas',now);const s=world.querySelector('.xmas-snow');if(now&&!s&&!calm())world.insertAdjacentHTML('beforeend',snow(22));else if(!now)s?.remove();keep.theme(k)};
 warmBoard=(k,n)=>{if(k!==w)return keep.warmBoard(k,n);Puppets.load();warmImages(['star','hall','castle','sleigh','santa','jovie','jovie-cheer','doll'].map(x=>pic(x+(x==='hall'||x==='castle'?'.jpg':'.webp'))).concat(pic('back.jpg'),'assets/chest.webp','assets/chest-closed.webp'));warmVoice([lines.wise,lines.cape,Gifts.lines.newGift,Gifts.lines.helpReady,Gifts.lines.nextPlayer]);if(!warmed.has(pic('show.mp3'))){const a=new Audio();a.preload='auto';a.src=pic('show.mp3');warmed.set(pic('show.mp3'),a)}};
 /* At least four pairs, so Santa, a reindeer, the elves and the cap turn up. Harder levels stay as hard as she chose. */
 startGame=k=>{if(k!==w)return keep.startGame(k);const was=data.level;data.level=Math.max(8,was);try{keep.startGame(w)}finally{data.level=was}const e=stage.querySelector('.board-head .eyebrow');if(e)e.textContent='🎄 A special Christmas level';wake()};
 /* a character wakes up when its card is turned over, and rests again when the card is hidden */
 function wake(){
  const grid=stage.querySelector('.card-grid');if(!grid)return;
  const see=c=>{const f=c.querySelector('.xmas-face');if(!f)return;clearTimeout(c.nap);if(c.classList.contains('flipped')||c.classList.contains('matched'))Puppets.add(f,+f.dataset.puppet);else c.nap=setTimeout(()=>Puppets.take(f),700)};
  new MutationObserver(l=>{for(const c of new Set(l.map(m=>m.target)))if(c.classList.contains('memory-card'))see(c)}).observe(grid,{subtree:true,attributes:true,attributeFilter:['class']})}
 const pairShow=matchCinema;matchCinema=(k,v,s)=>{const ms=pairShow(k,v,s);if(k===w&&ms){Puppets.pause(true);setTimeout(()=>Puppets.pause(false),ms+100);document.querySelectorAll('.pair-cinema .xmas-face').forEach(f=>Puppets.add(f,v,{glad:true}))}return ms};
 finishRound=g=>{if(g.w!==w)return keep.finishRound(g);reward(g)};

 function reward(g){
  if(game!==g||screen!=='game')return;cleanup();setScreen('celebrate');
  const first=!mine().star,slow=!calm(),best=Math.max(...g.score);data.rounds++;
  if(g.misses>0&&!data.badges.includes('Courageous Princess'))data.badges.push('Courageous Princess');
  if(!data.badges.includes('Christmas Star Princess'))data.badges.push('Christmas Star Princess');
  mark({star:true});badges();sound('chest-charge');
  stage.innerHTML='<div class="panel ceremony reward-ceremony xmas-reward"><span class="eyebrow">🎄 '+(first?'A special Christmas jewel for you!':'Merry Christmas!')+'</span>'+rewardVisual(w,false,g.level)+'<h1>The Christmas Star!</h1>'+(g.players>1?'<div class="team-row">'+g.score.map((n,i)=>'<div class="team-card'+(n===best?' star':'')+'" style="--who:'+Gifts.crests[i].color+'"><span aria-hidden="true">'+Gifts.crests[i].icon+'</span><b>'+esc(Gifts.playerName(data,i))+'</b><small>'+n+(n===1?' pair':' pairs')+'</small></div>').join('')+'</div>':'')+'<p class="wisdom"><small>Words of wisdom</small>'+esc(lines.wise)+'</p><div class="btn-row"><button class="primary" id="xmasGo" '+(slow?'disabled':'')+'>🎁 Open my Christmas surprise</button></div></div>';
  shine(stage.querySelector('.xmas-star'));
  const next=$('#xmasGo');next.onclick=()=>show(()=>gift());
  timer=setTimeout(()=>{if(screen!=='celebrate')return;sound('jewel-reveal');talk([g.players>1?Gifts.lines.teamDone:'You found every match! I’m proud of your hard work, little Jovie!',350,lines.wise]);happy();const r=$('.royal-reward').getBoundingClientRect();MagicFX.confetti(r.left+r.width/2,r.top+r.height*.8);MagicFX.spark(r.left+r.width/2,r.top+r.height*.28,70,1.5);timer=setTimeout(()=>{if(screen==='celebrate'){next.disabled=false;next.classList.add('ready')}},slow?600:0)},slow?1900:0);
 }

 /* ---- the Christmas show: painted layers moved in time with one sound track ---- */
 const cues=/*CUES*/{listen:.9,bells:5.6,look:8.2,hall:13.6,santa:15.6,gem:21.4,star:24.2,merry:32.4,end:39.6}/*END*/;
 const captions=[[cues.listen,'Shhh… listen, little Jovie. Do you hear the sleigh bells?'],[cues.look,'Look, up in the sky! It’s Santa Claus and his reindeer!'],[cues.hall,''],[cues.santa,'Ho ho ho! Merry Christmas, Jovie! You found every single match.'],[cues.gem,'I made this just for you!'],[cues.star,'Oh, Jovie! It’s the Christmas Star jewel! It sparkles brightest for kind hearts, like yours.'],[cues.merry,'Merry Christmas, little Jovie! You are the best gift of all.']];
 function show(done){
  stopRoyalFilm();stopVoice();stopMusic();cutscenePlaying=true;
  const f=document.createElement('div');royalFilm=f;f.className='xmas-film';f.setAttribute('role','dialog');f.setAttribute('aria-modal','true');f.setAttribute('aria-label','Princess Jovie’s Christmas show');
  f.innerHTML='<audio preload="auto"></audio><div class="xf-scene xf-out"><img class="xf-bg" src="'+pic('castle.jpg')+'" alt=""><div class="xf-stars"></div><div class="xf-sleigh"><i class="xf-trail"></i><img src="'+pic('sleigh.webp')+'" alt=""></div></div>'+
   '<div class="xf-scene xf-in"><img class="xf-bg" src="'+pic('hall.jpg')+'" alt=""><div class="xf-lights">'+Array.from({length:14},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'</div><div class="xf-jovie"><img class="a" src="'+pic('jovie.webp')+'" alt=""><img class="b" src="'+pic('jovie-cheer.webp')+'" alt=""></div><div class="xf-santa"><img src="'+pic('santa.webp')+'" alt=""></div><div class="xf-gem"><span class="xf-rays"></span>'+starArt+'</div><h2 class="xf-title"><span>Merry Christmas,</span><b>Jovie!</b></h2></div>'+
   snow(38)+'<div class="xf-shade"></div><p class="xf-caption" hidden></p><button class="journey-control" id="xmasSkip">Skip show</button><button class="primary xf-play" hidden>▶ Play the show</button>';
  document.body.append(f);$('.game-shell').inert=true;
  const a=f.querySelector('audio'),cap=f.querySelector('.xf-caption'),skip=f.querySelector('#xmasSkip'),play=f.querySelector('.xf-play'),quiet=!data.sound||!data.voice;
  let t=0,last=0,raf=0,noAudio=quiet,started=quiet,over=false;const fired=new Set(),begin=performance.now();
  const once=(k,at,fn)=>{if(t>=at&&!fired.has(k)){fired.add(k);fn()}};
  const at=(q)=>{const r=f.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
  function finish(){if(over)return;over=true;cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',seen);const live=royalFilm===f;if(live){stopRoyalFilm();done();startMusic()}}
  function tick(now){
   if(royalFilm!==f){over=true;a.pause();document.removeEventListener('visibilitychange',seen);return}
   raf=requestAnimationFrame(tick);const dt=Math.min(.1,(now-last)/1000||0);last=now;if(document.hidden)return;
   if(!started){if(now-begin>6000&&play.hidden){noAudio=started=true}return}
   if(noAudio)t+=dt;else{t+=dt;const c=a.currentTime;if(Math.abs(c-t)>.12)t=c;if(a.ended)t=Math.max(t,cues.end)}
   let line='';for(const[s,x]of captions)if(t>=s)line=x;if(t>cues.end-1.2)line='';if(cap.textContent!==line){cap.textContent=line;cap.hidden=!line}
   once('fly',cues.bells,()=>f.classList.add('fly'));once('hall',cues.hall,()=>f.classList.add('hall'));once('santa',cues.santa-1.5,()=>f.classList.add('santa'));
   once('gem',cues.gem,()=>{f.classList.add('gem');shine(f.querySelector('.xmas-star'));const[x,y]=at('.xf-gem');MagicFX.spark(x,y,60,1.3)});
   once('gem2',cues.star,()=>{const[x,y]=at('.xf-gem');MagicFX.ring(x,y,260);MagicFX.spark(x,y,90,1.7)});
   once('merry',cues.merry,()=>{f.classList.add('merry');MagicFX.confetti(innerWidth*.3,innerHeight*.7);MagicFX.confetti(innerWidth*.7,innerHeight*.7)});
   once('merry2',cues.merry+2.2,()=>{MagicFX.confetti(innerWidth*.5,innerHeight*.75);MagicFX.spark(innerWidth*.5,innerHeight*.3,80,1.6)});
   if(t>=cues.end)finish();
  }
  function seen(){if(document.hidden)a.pause();else if(started&&!noAudio&&!over)a.play().catch(()=>{noAudio=true})}
  function run(){play.hidden=true;a.play().then(()=>{started=true}).catch(()=>{if(royalFilm===f){play.hidden=false;play.focus({preventScroll:true})}})}
  document.addEventListener('visibilitychange',seen);royalFilmEscape=e=>{if(e.key==='Escape'){e.preventDefault();finish()}};document.addEventListener('keydown',royalFilmEscape);
  a.onerror=()=>{noAudio=started=true;play.hidden=true};skip.onclick=finish;play.onclick=run;skip.focus({preventScroll:true});
  requestAnimationFrame(()=>f.classList.add('on'));raf=requestAnimationFrame(tick);
  if(!quiet){a.src=pic('show.mp3');run()}
 }

 /* ---- the reward: a royal Christmas cape ---- */
 function gift(){
  cleanup();setScreen('coronation');theme(w);mark({star:true,cape:true});
  stage.innerHTML='<div class="panel ceremony royal-coronation xmas-gift"><div class="eyebrow">🎄 Your Christmas present</div><h1>Royal Christmas Cape</h1><div class="gift-stage"><img class="doll doll-before" src="'+Gifts.doll(Gifts.dressed(data))+'" alt=""><img class="doll doll-after" src="'+pic('doll.webp')+'" alt="Little Jovie wearing her red Christmas cape"><div class="gift-reveal"><span class="gift-halo"></span><img src="'+pic('present.webp')+'" alt="A Christmas present"></div></div><p class="wisdom"><small>From Princess Jovie</small>'+esc(words.cape)+'</p><div class="btn-row"><button class="primary" id="xmasDone">Merry Christmas! 🎄</button><button class="secondary" id="xmasAgain">Watch again</button></div></div>';
  $('#xmasDone').onclick=()=>drawHome(false);$('#xmasAgain').onclick=()=>show(gift);
  const st=stage.querySelector('.gift-stage'),wear=()=>{if(!st.isConnected)return;st.classList.add('worn');sound('match');const r=st.getBoundingClientRect();MagicFX.confetti(r.left+r.width/2,r.top+r.height*.7);MagicFX.spark(r.left+r.width/2,r.top+r.height*.45,70,1.5);$('#xmasDone').classList.add('ready')};
  st.classList.add('giving');sound('jewel-reveal');talk([Gifts.lines.newGift,300,lines.cape]);timer=setTimeout(wear,calm()?0:3000);
 }

 /* ---- the door on the map, her cape in the wardrobe, the jewel in the collection, the show in My shows ---- */
 function decorate(){
  const h=stage.querySelector('.castle-menu .panel-heading');
  if(h&&!h.querySelector('.xmas-door')){const b=document.createElement('button');b.className='xmas-door';b.setAttribute('aria-label','Play '+w.full+', a special Christmas level');b.innerHTML=face(1)+face(0)+'<span class="xmas-words"><small>✨ Special level ✨</small>Christmas Castle</span>'+(mine().star?'<img class="xmas-got" src="'+pic('star.webp')+'" alt="Christmas Star earned">':face(4));b.onclick=()=>startGame(w);h.append(b)}
  const row=stage.querySelector('.theater .show-row');
  if(row&&!row.querySelector('.xmas-tile')){const can=mine().cape||data.unlock,b=document.createElement('button');b.className='show xmas-tile'+(can?'':' locked');b.setAttribute('aria-label',can?'Watch the Christmas show':'Christmas show, still to earn');b.innerHTML='<span class="show-screen"><img src="'+pic('theater.webp')+'" alt="">'+(can?'<i class="show-play" aria-hidden="true">▶</i>':'<i class="show-lock" aria-hidden="true">🔒</i>')+'</span><img class="show-gift" src="'+pic('star.webp')+'" alt=""><strong>Christmas</strong>';
   b.onclick=()=>{audioInit();if(can)show(()=>Theater.show());else{b.classList.remove('nudge');void b.offsetWidth;b.classList.add('nudge');sound('tap')}};row.append(b)}
  const box=stage.querySelector('.wardrobe .btn-row');
  if(box&&mine().cape&&!box.querySelector('.xmas-wear')){const b=document.createElement('button');b.className='secondary xmas-wear';const d=stage.querySelector('.wardrobe .doll-after'),plain=d.src;const set=x=>{d.src=x?pic('doll.webp'):plain;b.textContent=x?'👑 My princess outfit':'🎄 My Christmas cape';b.dataset.on=x?1:''};set(false);b.onclick=()=>{const x=!b.dataset.on;set(x);audioInit();sound('hint');const r=d.getBoundingClientRect();MagicFX.spark(r.left+r.width/2,r.top+r.height/2,40,1);if(x)talk(lines.cape)};box.append(b)}
  const col=stage.querySelector('.training-collection .level-collection');
  if(col&&mine().star&&!stage.querySelector('.xmas-keepsake')){const b=document.createElement('button');b.className='tiara-keepsake xmas-keepsake';b.innerHTML='<img class="collection-tiara" src="'+pic('star.webp')+'" alt=""><span>My Christmas Star</span>';b.onclick=()=>{audioInit();sound('hint');const r=b.getBoundingClientRect();MagicFX.spark(r.left+r.width/2,r.top+r.height/2,30,1);talk(lines.wise)};col.before(b)}
 }
 new MutationObserver(decorate).observe(stage,{childList:true});decorate();
 return {world:w,show,gift,star,shine,cues,start:()=>startGame(w)};
})();
