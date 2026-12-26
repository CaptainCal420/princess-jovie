/* The Christmas characters move like puppets: arms wave, ears twitch, bells swing and eyes blink.
   One picture sheet, bent on the graphics chip. Without WebGL, or with calm motion, the plain pictures stay. */
const Puppets=(()=>{
 const T=window.THREE,rad=Math.PI/180,N=8,G=9;
 /* where each character sits in the sheet, against the coordinates used below */
 const OFF=/*OFF*/[[28,-12],[-366,-8],[-753,-12],[-1172,-10],[-1582,-41],[26,-500],[-363,-493],[-778,-485],[-1187,-481],[-1582,-486]]/*END*/;
 const S=(t,f,p=0)=>Math.sin(t*f+p),pulse=(t,every,len,p=0)=>{const x=((t+p)%every)/len;return x<1?Math.sin(x*Math.PI):0},wave=(t,f,every,len,p=0)=>S(t+p,f)*pulse(t,every,len,p);
 const hop=(t,every,h,p=0)=>{const x=((t+p)%every)/.95;if(x>=1)return{};const u=x<.22?-Math.sin(x/.22*Math.PI)*.07:x<.78?.05*Math.sin((x-.22)/.56*Math.PI):-Math.sin((x-.78)/.22*Math.PI)*.08;return{y:x>.22&&x<.78?Math.sin((x-.22)/.56*Math.PI)*h:0,s:u}};
 /* a joint: [middle x, middle y, reach x, reach y], [pivot x, pivot y], turn in degrees, optional [move x, move y, grow] */
 const gold=[1,.84,.4],ice=[.8,.93,1];
 const cast=[
  {eyes:[[200,160,23,27],[268,150,22,26]],skin:[.96,.76,.63],body:t=>({r:S(t,1.5)*1.6,...hop(t,5.2,16,3)}),
   joints:[[[394,196,78,100],[342,266],t=>-6+S(t,8.5)*17*(.35+.65*pulse(t,3.2,2.3))],[[84,192,58,66],[118,132],t=>S(t,3.1,.8)*11],[[158,320,62,70],[138,262],t=>S(t,5.2)*8],
    [[242,345,150,95],[242,400],()=>0,t=>[0,-Math.abs(S(t,7))*5*pulse(t,3.2,2.2,1.6),1+.045*Math.abs(S(t,7))*pulse(t,3.2,2.2,1.6)]],[[222,165,150,165],[235,300],t=>S(t,1.7,1)*4.5]]},
  {eyes:[[577,245,34,38],[682,245,34,38]],skin:[.72,.45,.24],body:t=>({s:S(t,2.6)*.012,...hop(t,4.6,22,2)}),
   joints:[[[492,190,74,66],[548,208],t=>wave(t,17,2.7,.6)*15+S(t,1.8)*4],[[752,192,74,66],[698,208],t=>-wave(t,17,3.4,.6,1.1)*15-S(t,1.8,.5)*4],[[632,268,40,34],[632,270],()=>0,t=>[S(t,20)*2*pulse(t,2.2,.5),0,1+.1*pulse(t,2.2,.5)]],[[708,398,64,66],[660,350],t=>S(t,3.4)*10],[[508,402,38,34],[540,418],t=>S(t,15)*20*pulse(t,2.4,1.1,.7)],
    [[622,190,215,205],[625,345],t=>S(t,1.9)*6]]},
  {eyes:[[966,208,31,35],[1050,220,30,34]],skin:[.97,.79,.65],body:t=>({r:S(t,2.1)*1.5,...hop(t,4.4,18,1)}),
   joints:[[[868,306,92,104],[944,350],t=>{const x=(t%1.15)/1.15,e=pulse(t,4.6,3.45)>0?1:.25;return e*(x<.45?18*Math.sin(x/.45*1.5708):x<.6?18-40*(x-.45)/.15:-22*(1-(x-.6)/.4))}],[[1176,146,58,86],[1122,82],t=>S(t,4.2)*13],[[1086,466,54,50],[1034,496],t=>-Math.abs(S(t,5.5))*13*pulse(t,2.6,1.8)],
    [[1020,185,180,165],[1005,300],t=>S(t,2.1,.6)*5]]},
  {eyes:[[1383,217,31,36],[1465,223,31,36]],skin:[.98,.82,.7],body:t=>({r:S(t,2)*1.6,...hop(t,4.8,20,2.4)}),glow:(t,s)=>{s(0,1277,262,-46,gold,.35+.65*pulse(t,1.6,1));s(1,1244,234,-24,gold,pulse(t,1.3,.6,.4));s(2,1312,226,-26,[1,1,1],pulse(t,1.7,.6,.9))},
   joints:[[[1282,280,88,100],[1352,340],t=>S(t,3.6)*13-4],[[1556,342,44,74],[1520,282],t=>S(t,3.3,.7)*10],[[1604,150,50,78],[1566,84],t=>S(t,4)*14],[[1515,370,50,40],[1470,345],t=>S(t,6)*10*pulse(t,3,1.6)],[[1400,398,100,54],[1400,345],t=>S(t,3.2)*7],
    [[1425,170,165,175],[1412,305],t=>S(t,2,.5)*5]]},
  {body:t=>({r:S(t,1.9)*6,...hop(t,3.6,34,1.6)}),glow:(t,s)=>{s(0,1760,262,-30,ice,pulse(t,2.1,.8));s(1,1950,330,-34,[1,1,1],pulse(t,2.5,.8,1));s(2,1700,390,-28,ice,pulse(t,2.9,.8,1.7))},
   joints:[[[1972,356,92,104],[1916,268],t=>S(t,3.6)*17],[[1862,245,165,125],[1790,345],t=>S(t,1.9,1)*6]]},
  {eyes:[[202,693,23,28],[277,676,23,27]],skin:[.95,.96,.98],body:t=>({r:S(t,1.6)*2,s:S(t,2.4)*.014}),
   joints:[[[378,740,76,84],[330,800],t=>4+S(t,8)*18*(.3+.7*pulse(t,3,2))],[[88,768,74,84],[146,822],t=>S(t,4)*12],[[150,890,64,78],[185,808],t=>S(t,2.8)*8],[[196,585,130,72],[205,650],t=>S(t,9)*3*pulse(t,3.8,.9,1.4),t=>[0,-26*pulse(t,3.8,.9,1.4),1]],
    [[218,650,155,150],[228,775],t=>S(t,1.6,.9)*6]]},
  {body:t=>({s:S(t,2.2)*.012}),glow:(t,s)=>{const b=[[647,648,.35,.65,1],[551,695,1,.3,.3],[669,755,1,.8,.3],[521,808,.35,.65,1],[742,801,1,.3,.3],[601,861,1,.35,.3],[483,890,1,.8,.3],[729,886,1,.8,.3]];b.forEach((x,i)=>s(i,x[0],x[1],44,x.slice(2),Math.pow(.5+.5*S(t,3.4,i*2.1),2)*1.05));s(8,619,568,-88,[1,.92,.6],.45+.4*S(t,3))},
   joints:[[[620,585,120,110],[620,690],t=>S(t,2.4,.6)*4.5],[[620,690,260,330],[620,990],t=>S(t,2.4)*3.2]]},
  {body:t=>({r:wave(t,26,3,.8)*2.6,...hop(t,3,40,2.2)}),sweep:t=>(t%3.4)/1.1,glow:(t,s)=>{const p=pulse(t,3,1.1,2.1);s(0,930,560,-34,gold,p);s(1,1030,548,-46,[1,1,1],p);s(2,1132,560,-34,gold,p);s(3,890,640,-24,ice,pulse(t,2.3,.7));s(4,1160,650,-24,ice,pulse(t,2.7,.7,1))},
   joints:[[[950,645,96,82],[1026,680],t=>S(t,7)*7*pulse(t,3,1.7,2.4)],[[1110,645,96,82],[1034,680],t=>-S(t,7)*7*pulse(t,3,1.7,2.4)],[[1030,655,260,120],[1030,770],t=>wave(t,22,3,.8)*2,t=>[0,-20*pulse(t,3,.7,2)-6*Math.abs(wave(t,20,3,.8)),1]]]},
  {eyes:[[1405,660,28,32],[1487,650,28,32]],skin:[.82,.52,.25],body:t=>({r:S(t,4.2)*4,...hop(t,2.9,20,1.4)}),
   joints:[[[1322,752,92,84],[1396,772],t=>S(t,8.4)*17],[[1572,742,92,84],[1504,766],t=>S(t,8.4)*17],[[1370,932,86,88],[1428,876],t=>Math.max(0,S(t,4.2))*13],[[1532,922,86,88],[1480,876],t=>Math.min(0,S(t,4.2))*13],[[1440,655,135,135],[1446,768],t=>S(t,4.2,1.2)*7]]},
  {body:t=>({r:S(t,2.3)*6,...hop(t,3.8,24,1.9)}),sweep:t=>(t%2.6)/1.1,glow:(t,s)=>{s(0,1900,585,-44,[1,1,1],pulse(t,2.6,.8));s(1,1760,880,-30,[1,1,1],pulse(t,2.6,.8,1.5));s(2,1960,690,-26,ice,pulse(t,3.1,.7,.6))},
   joints:[[[1752,745,88,120],[1818,748],t=>S(t,5)*9],[[1886,755,84,130],[1820,748],t=>-S(t,5,.5)*9],[[1890,620,140,120],[1810,740],t=>S(t,2.3,.8)*4]]}
 ];
 const vert=`uniform vec4 R[${N}],P[${N}],M[${N}],B;uniform float fit;varying vec2 q;
 void main(){vec2 p=position.xy;q=p;vec2 o=p;
  for(int i=0;i<${N};i++){if(R[i].z<1.)continue;float w=1.-smoothstep(.45,1.,length((o-R[i].xy)/R[i].zw));float a=P[i].z*w,c=cos(a),s=sin(a);vec2 d=p-P[i].xy;p=P[i].xy+mat2(c,s,-s,c)*d*(1.+(M[i].z-1.)*w)+M[i].xy*w;}
  vec2 d=p-vec2(256.,490.);d*=vec2(1.-B.z,1.+B.z)*B.w;float c=cos(B.x),s=sin(B.x);d=mat2(c,s,-s,c)*d;p=vec2(256.,490.)+d-vec2(0.,B.y);
  gl_Position=vec4((p.x-256.)/256.*fit,-(p.y-256.)/256.*fit,0.,1.);}`;
 const frag=`precision highp float;uniform sampler2D map;uniform vec2 cell;uniform vec4 E[2],L[${G}],C[${G}];uniform vec3 skin;uniform float lid,sweep;varying vec2 q;
 void main(){vec4 t=vec4(0.);if(q.x>1.&&q.x<511.&&q.y>1.&&q.y<511.)t=texture2D(map,(cell*512.+q)/vec2(2560.,1024.));
  if(lid>.01)for(int i=0;i<2;i++){if(E[i].z<1.)continue;vec2 e=(q-E[i].xy)/E[i].zw;float in1=1.-smoothstep(.86,1.02,length(e)),edge=-1.15+1.85*lid+.22*(1.-e.x*e.x)*lid,shut=1.-smoothstep(edge-.06,edge+.06,e.y),lash=1.-smoothstep(.06,.15,abs(e.y-edge));
   vec3 k=skin*(1.-.1*smoothstep(-.6,1.,e.y));t.rgb=mix(t.rgb,k*t.a,shut*in1);t.rgb=mix(t.rgb,vec3(.2,.1,.08)*t.a,lash*in1*smoothstep(.0,.3,lid));}
  if(sweep<1.){float b=(q.x+q.y*.45)/740.-sweep*1.2+.1;t.rgb+=t.a*.5*exp(-b*b*420.);}
  vec3 g=vec3(0.);for(int i=0;i<${G};i++){if(C[i].w<=.003)continue;vec2 d=q-L[i].xy;float r=abs(L[i].z);
   if(L[i].z>0.)g+=C[i].rgb*C[i].w*exp(-dot(d,d)/(r*r)*2.2)*(.25+.75*t.a);
   else{vec2 a=abs(d)/r;float f=1.-smoothstep(.7,1.,max(a.x,a.y));g+=f*C[i].w*(mix(C[i].rgb,vec3(1.),.5)*(exp(-a.x*26.-a.y*3.6)+exp(-a.y*26.-a.x*3.6))*1.5+C[i].rgb*exp(-dot(a,a)*9.)*.75);}}
  t.rgb+=g;t.a=max(t.a,min(1.,max(g.r,max(g.g,g.b))*.85));gl_FragColor=vec4(min(t.rgb,vec3(t.a)),t.a);}`;
 let stageSet=null,ready=false,busy=false,waiting=[];
 function build(){
  if(stageSet||!T||!Living.engine())return stageSet;
  const n=36,pos=[],idx=[];for(let y=0;y<=n;y++)for(let x=0;x<=n;x++)pos.push(x/n*512,y/n*512,0);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=y*(n+1)+x;idx.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);
  const v4=n=>Array.from({length:n},()=>new T.Vector4()),map=new T.TextureLoader().load('assets/christmas/puppets.webp',()=>{warm();ready=true;waiting.splice(0).forEach(([e,i,o])=>add(e,i,o))});
  map.flipY=false;map.premultiplyAlpha=true;map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=2;
  const U={map:{value:map},cell:{value:new T.Vector2()},R:{value:v4(N)},P:{value:v4(N)},M:{value:v4(N)},B:{value:new T.Vector4(0,0,0,1)},E:{value:v4(2)},L:{value:v4(G)},C:{value:v4(G)},skin:{value:new T.Vector3()},lid:{value:0},sweep:{value:2},fit:{value:.78}};
  const m=new T.ShaderMaterial({uniforms:U,vertexShader:vert,fragmentShader:frag,transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor});
  const mesh=new T.Mesh(g,m);mesh.frustumCulled=false;const scene=new T.Scene();scene.add(mesh);return stageSet={scene,m,U}}
 /* first use of the picture takes a moment: do it before a card is turned */
 function warm(){try{const gl=Living.engine();gl.setViewport(0,0,8,8);gl.setScissor(0,0,8,8);gl.render(stageSet.scene,new T.PerspectiveCamera())}catch(e){}}
 function pose(i,t,o){
  const c=cast[i],{U,m}=stageSet,[ox,oy]=OFF[i],glad=o.glad?1.45:1,k=t*glad+i*.7;
  U.cell.value.set(i%5,i>4?1:0);
  for(let j=0;j<N;j++){const J=c.joints[j],r=U.R.value[j];if(!J){r.z=0;continue}r.set(J[0][0]+ox,J[0][1]+oy,J[0][2],J[0][3]);U.P.value[j].set(J[1][0]+ox,J[1][1]+oy,J[2](k)*rad*(o.glad?1.6:1.4),0);const d=J[3]?J[3](k):[0,0,1];U.M.value[j].set(d[0],d[1],d[2],0)}
  const b=c.body(k);let grow=1,squash=b.s||0,up=b.y||0;
  if(t<1.1){const x=Math.max(0,t-.1);grow=t<.1?.72:1-.28*Math.exp(-x*7)*Math.cos(x*15);squash+=Math.exp(-x*5)*Math.sin(x*15)*.09}
  if(o.glad)up+=Math.abs(S(t,6.4))*26;
  U.B.value.set((b.r||0)*rad,up,squash,grow);
  for(let j=0;j<2;j++){const e=c.eyes?.[j];if(e)U.E.value[j].set(e[0]+ox,e[1]+oy,e[2],e[3]);else U.E.value[j].z=0}
  if(c.skin)U.skin.value.set(...c.skin);
  const q=(k+i)%3.3,q2=q-.34;U.lid.value=c.eyes&&t>.6?Math.max(0,1-Math.abs(q-.13)/.1,(Math.floor((k+i)/3.3)%2)?1-Math.abs(q2-.1)/.09:0):0;
  for(const x of U.C.value)x.w=0;c.glow?.(k,(j,x,y,r,col,a)=>{U.L.value[j].set(x+ox,y+oy,r,0);U.C.value[j].set(col[0],col[1],col[2],Math.max(0,a))});
  U.sweep.value=c.sweep?c.sweep(k):2;m.uniformsNeedUpdate=true}
 function add(el,i,o={}){
  if(!el?.isConnected||el.querySelector('.puppet')||MagicFX.reduced())return;
  if(!ready){if(build())waiting.push([el,i,o]);return}
  const h=document.createElement('i');h.className='puppet';el.append(h);let n=i;
  const v=Living.view(h,{fine:o.glad?1.5:1.35,keep:true,setup(v){v.scene=stageSet.scene;pose(i,0,o)},tick(v,t){pose(i,t,o)},skip(){if(busy&&!o.glad)return true;return !o.glad&&!!el.closest('.matched')&&(++n)%2===0}});
  if(v)el.classList.add('alive');else h.remove()}
 function take(el){const h=el?.querySelector('.puppet');if(h){h.remove();el.classList.remove('alive')}}
 return {add,take,load:build,cast,pause(x){busy=x},_pose:pose,get set(){return stageSet}};
})();
