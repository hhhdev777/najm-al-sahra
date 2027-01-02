{
const $=i=>document.getElementById(i);
const cv=$('cv'),g=cv.getContext('2d'),mm=$('mm'),mg=mm.getContext('2d');
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v;
/* IU Arena's trailer recorder sets IUArenaRecording before the page starts. Only then does demo.js drive the game, picture by picture,
   with its own clock and its own dice, so every recording is the same. No loop, sound, saves or points. In normal play this is off. */
const REC=globalThis.IUArenaRecording===true;let recMs=0,recSeed=1;
const clock=()=>REC?recMs:performance.now(),rand=()=>REC?(recSeed=recSeed*16807%2147483647)/2147483647:Math.random();
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const rint=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const angDiff=(t,a)=>{let d=(t-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};

/* ---------- text ----------
   Every word the player sees is in lang/<code>.js, one file per language with the same keys.
   The language is the player's own choice, or in Auto what IU Arena (or else the browser) says. */
const LANGS=globalThis.NajmLang,CODES=['en','ru','ar','es'],LNAME={auto:'Auto',en:'English',ru:'\u0420\u0443\u0441\u0441\u043a\u0438\u0439',ar:'\u0627\u0644\u0639\u0631\u0628\u064a\u0629',es:'Espa\u00f1ol'};
const dict=k=>Object.fromEntries(CODES.map(c=>[c,LANGS[c][k]]));
const TX=dict('ui'),ORD=dict('ord'),NAMES=dict('camels'),PHRASES=dict('phrases'),RACEFACTS=dict('raceFacts'),PT=dict('places'),WHERE=dict('photoPlaces');
const isCode=c=>CODES.includes(c);
function autoLang(){if(REC)return'en';const base=v=>String(v||'').toLowerCase().split(/[-_]/)[0],a=base(globalThis.IUArena?.language);if(isCode(a))return a;
  for(const v of navigator.languages?.length?navigator.languages:[navigator.language])if(isCode(base(v)))return base(v);return'en'}
let choice='auto',lng=autoLang();                          // choice: 'auto' or a language the player picked
document.documentElement.lang=lng;document.documentElement.dir=lng==='ar'?'rtl':'ltr';
const L_=()=>lng;
const num=n=>lng==='en'?String(n):Number(n).toLocaleString({ar:'ar-OM',ru:'ru-RU',es:'es'}[lng]);
const PR={};
// A text with {placeholders}. Texts that depend on a number have one form per plural rule of the language.
function fill(d,k,v){let s=d[L_()]?.[k]??d.en[k]??k;if(typeof s==='object'){const n=Number(v?.count??0);s=s[(PR[L_()]??=new Intl.PluralRules(L_())).select(n)]??s.other}
  if(v)for(const x in v)s=s.replace('{'+x+'}',()=>v[x]);return s}
// The fort, in both views and on the Fort Hairpin track: half its length, and the foot of its corner towers.
const FORT={h:240,t:76};
// Real photos for the fact cards (photos/<id>.jpg): who took them and the licence. Full credits are in PHOTOS.md.
const PHOTO={track:["Alex Sergeev","CC BY-SA 3.0"],oasis:["محمد حمدان الحجري","CC BY-SA 4.0"],falaj:["Altaf Habib","CC BY-SA 4.0"],fort:["Flickr user 96701339@N04","CC BY 2.0"],souq:["Paul IJpelaar","CC BY 3.0"],majlis:["Flickr user lawrenceyeah","CC BY-SA 2.0"],falcon:["Denise Chan","CC BY-SA 2.0"],farm:["dronepicr","CC BY 2.0"],dunes:["Francesco Bini","CC BY-SA 4.0"],dhow:["StellarD","CC BY-SA 4.0"],turtles:["F igy","CC BY 3.0"],frank:["Mauro Raffaelli","CC BY-SA 3.0"],camp:["dronepicr","CC BY 2.0"],roses:["Saudi Press Agency (SPA)","CC BY-SA 4.0"],pottery:["Muzn alabri","CC BY 4.0"],wadi:["Ian Sewell","CC BY 2.5"],silver:["Francesco Bini","CC BY-SA 4.0"],kahwa:["Abdulla Al Muhairi","CC BY 2.0"]};
/* Inside the fort the player can ride around: FX,FY is its middle. The great tower stands in the north-west corner of the yard. */
const FX=2200,FY=700,KEEP={x:FX-105,y:FY-105,r:100};
// People to talk to and things to do in the explore world. ch: a chapter of the Culture Atlas (atlas.js); act: something happens.
const SPOTS=[{id:'guard',x:FX-66,y:FY+300,r:62,ch:'fort'},{id:'host',x:FX+112,y:FY+6,r:66,ch:'kahwa'},{id:'store',x:FX+112,y:FY-140,r:66,act:'store'},{id:'well',x:FX-128,y:FY+138,r:70,act:'well'},{id:'tower',x:KEEP.x+20,y:KEEP.y+124,r:58,act:'tower'},
  {id:'halwa',x:2315,y:1282,r:66,ch:'halwa'},{id:'trader',x:2455,y:1282,r:66,ch:'greet'},{id:'elder',x:1700,y:1758,r:70,ch:'majlis'},{id:'elder',x:1520,y:2690,r:80,ch:'family'},{id:'feed',x:650,y:830,r:90,ch:'camel',act:'feed'},{id:'weaver',x:3150,y:1562,r:80,ch:'dress'}];
// People who stand or sit at these spots: x, y, where they look, clothes, sitting?
const WHO=[[FX-66,FY+292,Math.PI/2,'#e3d3b4',0],[FX+186,FY-12,Math.PI,'#fdfaf2',1],[2315,1266,-Math.PI/2,'#f0e2c6',0],[2455,1266,-Math.PI/2,'#dfe9ec',0],[704,800,Math.PI/2,'#fdfaf2',0]];
// Five lost things hidden in the fort
const FINDS=[{id:'dallah',x:FX+40,y:FY-196},{id:'khanjar',x:FX+150,y:FY+128},{id:'burner',x:FX-204,y:FY+20},{id:'coin',x:FX-122,y:FY+190},{id:'key',x:FX+44,y:FY-64}];
const PLACES=[{id:'track',x:2700,y:2050,r:210},{id:'oasis',x:1300,y:1060,r:230},{id:'falaj',x:1560,y:640,r:170},{id:'fort',x:2200,y:700,r:400,h:380},{id:'souq',x:2300,y:1420,r:220},{id:'majlis',x:1700,y:1650,r:190},{id:'falcon',x:900,y:1650,r:170},{id:'farm',x:650,y:720,r:240},{id:'dunes',x:600,y:2030,r:230},{id:'dhow',x:3540,y:900,r:220},{id:'turtles',x:3540,y:2400,r:230},{id:'frank',x:330,y:1260,r:220},{id:'camp',x:1520,y:2620,r:240},{id:'roses',x:830,y:400,r:200},{id:'pottery',x:1850,y:1200,r:170},{id:'wadi',x:2860,y:690,r:190},{id:'silver',x:3150,y:1500,r:180}];
const UPS=['speed','start','stamina','recovery','turning','sand','draft','yalla'];
const POINTS=[100,75,50,25,10,10,10,10],POINTS3=[150,110,75,40,15,15,15,15];
const ptsFor=i=>(LAPS===3?POINTS3:POINTS)[i];
const COLORS=['#d4202c','#0e7f86','#f2a516','#6a3fb5','#1f8a3b','#e5508a','#2b5fd9','#ff7a1a','#7a4a2a'];
const DIFF={easy:.86,normal:.97,pro:1.05};
const upCost=lv=>40+30*lv;
/* Team race: two teams of four. The place points add up to 39, so two teams can never draw. */
const TEAMPTS=[10,8,6,5,4,3,2,1],TEAMBONUS=50,TEAMGRID=[0,1,0,1,1,0,1,0],TEAMC=['#d4202c','#0e7f86'],TEAMMARK=['\u2605','\u25C6'];
const TCOL=[['#d4202c','#ff7a1a','#e5508a','#f2a516'],['#0e7f86','#2b5fd9','#6a3fb5','#1f8a3b']];

/* ---------- save ---------- */
const DEF={lang:null,dob:null,ageSet:null,points:0,up:{},cards:[],atlas:[],finds:[],diff:'normal',laps:2,sunset:false,track:'oval',view:'2d',team:0,rev:0};
let S;
/* Progress: IU Arena storage when the game runs on Arena (key progress.v1),
   otherwise the original browser save (localStorage key najm-v1), then memory. */
const iu=globalThis.IUArena,memory=new Map(),KEY=iu?'progress.v1':'najm-v1';
function rawRead(k){if(iu)return iu.storage.getItem(k);try{const v=localStorage.getItem(k);if(v!=null)return v}catch(e){}return memory.get(k)}
/* The language choice is a setting of its own, apart from the progress. 'auto' clears an earlier choice. */
const LKEY=iu?'settings.v1':'najm-settings';
async function loadChoice(){let c=null;try{const r=await rawRead(LKEY),o=typeof r==='string'?JSON.parse(r):null;if(o&&o.v===1&&(o.lang==='auto'||isCode(o.lang)))c=o.lang}catch(e){}
  chosen=!!(c||S.lang);choice=c||S.lang||'auto';lng=choice==='auto'?autoLang():choice}
function saveChoice(){if(REC)return;const d=JSON.stringify({v:1,lang:choice});if(iu){try{Promise.resolve(iu.storage.setItem(LKEY,d)).catch(()=>{})}catch(e){}return}try{localStorage.setItem(LKEY,d)}catch(e){memory.set(LKEY,d)}}
let chosen=false,tryOut=false;                             // tryOut: IU's language check switches without storing anything
function setLang(c){choice=c==='auto'||isCode(c)?c:'auto';lng=choice==='auto'?autoLang():choice;if(!tryOut){chosen=true;saveChoice()}applyLang()}
let saveWait=[],lastRev=null;
if(iu&&typeof iu.on==='function')iu.on('saved',e=>{lastRev=e&&e.rev;const w=saveWait;saveWait=[];w.forEach(f=>f('saved:'+lastRev))});
const isInt=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
function fresh(){const c=Object.assign({},DEF,{up:{},cards:[],atlas:[],finds:[]});UPS.forEach(k=>c.up[k]=0);return c}
function sanitize(o){const c=fresh();if(!o||typeof o!=='object'||Array.isArray(o))return c;
  if(o.v!==undefined&&o.v!==1)return c;
  if(isCode(o.lang))c.lang=o.lang; // older saves kept the language here; now it has its own entry (LKEY)
  if(o.ageSet&&isInt(o.ageSet.a,1,99)&&typeof o.ageSet.t==='number'&&o.ageSet.t>0&&o.ageSet.t<=Date.now()+864e5)c.ageSet={a:o.ageSet.a,t:o.ageSet.t};
  if(o.dob&&isInt(o.dob.d,1,31)&&isInt(o.dob.m,1,12)&&isInt(o.dob.y,1900,new Date().getFullYear()))c.dob={d:o.dob.d,m:o.dob.m,y:o.dob.y};
  if(isInt(o.points,0,1e7))c.points=o.points;
  if(o.up&&typeof o.up==='object')UPS.forEach(k=>{if(isInt(o.up[k],0,10))c.up[k]=o.up[k]});
  if(Array.isArray(o.cards))c.cards=[...new Set(o.cards.filter(id=>typeof id==='string'&&PLACES.some(p=>p.id===id)))];
  for(const[k,ok]of[['atlas',id=>!!LANGS.en.atlas.ch[id]],['finds',id=>FINDS.some(f=>f.id===id)]])if(Array.isArray(o[k]))c[k]=[...new Set(o[k].filter(id=>typeof id==='string'&&ok(id)))];
  if(['easy','normal','pro'].includes(o.diff))c.diff=o.diff;
  if(isInt(o.laps,1,3))c.laps=o.laps;
  c.sunset=o.sunset===true;if(TRACK_IDS.includes(o.track))c.track=o.track;if(o.view==='3d')c.view='3d';if(isInt(o.team,0,1))c.team=o.team;if(isInt(o.rev,0,1e9))c.rev=o.rev;return c}
async function load(d){let o=null;if(REC){S=fresh();base=copyState(S);return}
  if(d&&d.save)o=d.save;
  else{try{const r=await rawRead(KEY);o=typeof r==='string'?JSON.parse(r):null}catch(e){o=null}}
  S=sanitize(o);base=copyState(S);await loadChoice()}
/* Another window or device may have saved newer progress since this one loaded ("stale tab").
   Instead of overwriting it, keep its progress and add only what changed here since then. */
let base=null;const copyState=o=>JSON.parse(JSON.stringify(o));
function readStored(){try{const r=rawRead(KEY);if(typeof r!=='string')return null;return sanitize(JSON.parse(r))}catch(e){return null}}
function merged(st){const m=copyState(st),b=base||fresh();
  for(const k of['ageSet','dob','diff','laps','sunset','track','view','team'])if(JSON.stringify(S[k])!==JSON.stringify(b[k]))m[k]=copyState(S[k]);
  const added=S.cards.filter(c=>!b.cards.includes(c)),removed=b.cards.filter(c=>!S.cards.includes(c));
  const twice=added.filter(c=>st.cards.includes(c)).length; // a card collected in both windows pays only once
  m.cards=[...new Set([...st.cards,...added])].filter(c=>!removed.includes(c));
  let again=20*twice;for(const[k,pay]of[['atlas',20],['finds',10]]){const add=S[k].filter(c=>!b[k].includes(c)),gone=b[k].filter(c=>!S[k].includes(c));again+=pay*add.filter(c=>st[k].includes(c)).length;m[k]=[...new Set([...st[k],...add])].filter(c=>!gone.includes(c))}
  m.points=clamp(st.points+(S.points-b.points)-again,0,1e7);
  UPS.forEach(k=>m.up[k]=clamp(st.up[k]+(S.up[k]-b.up[k]),0,10));return m}
function save(){if(REC)return Promise.resolve('recording');const st=readStored();
  if(st&&base&&st.rev>base.rev){const m=merged(st);for(const k of Object.keys(S))delete S[k];Object.assign(S,m)}
  S.rev=Math.max(S.rev,st?st.rev:0,base?base.rev:0)+1;base=copyState(S);
  const data=JSON.stringify(Object.assign({v:1},S));
  if(iu)return new Promise(res=>{saveWait.push(res);try{Promise.resolve(iu.storage.setItem(KEY,data)).catch(()=>res('error'))}catch(e){res('error')}setTimeout(()=>res('pending'),5000)});
  try{localStorage.setItem(KEY,data);return Promise.resolve('local')}catch(e){memory.set(KEY,data);return Promise.resolve('memory')}}
function t(k,v){return fill(TX,k,v)}
function age(){if(S.ageSet)return S.ageSet.a+Math.floor((Date.now()-S.ageSet.t)/(365.25*864e5));if(!S.dob)return 0;const n=new Date();let a=n.getFullYear()-S.dob.y;const m=n.getMonth()+1;if(m<S.dob.m||(m===S.dob.m&&n.getDate()<S.dob.d))a--;return a}

/* ---------- track geometry ---------- */
const L=1400,R=430,W=230;let LAPS=2,P=1,S0=0,T=null,DATES=[],SAND=[];
// The classic oval (straights joined by half circles), used to sample the oval track.
function ovalPt(s){let x,y;
  if(s<L){x=s-L/2;y=R}
  else if(s<L+Math.PI*R){const th=Math.PI/2-(s-L)/R;x=L/2+Math.cos(th)*R;y=Math.sin(th)*R}
  else if(s<2*L+Math.PI*R){x=L/2-(s-L-Math.PI*R);y=-R}
  else{const th=-Math.PI/2-(s-2*L-Math.PI*R)/R;x=-L/2+Math.cos(th)*R;y=Math.sin(th)*R}
  return[x,y]}
// Track shapes: control points of a smooth closed curve, all run the same way round.
const TRACKS={
  oval:{theme:'oval'},
  wadi:{theme:'wadi',start:1,pts:[[-1400,500],[-900,680],[-400,460],[100,680],[600,460],[1100,680],[1550,420],[1700,-80],[1350,-480],[850,-300],[350,-560],[-150,-340],[-650,-580],[-1150,-380],[-1650,-80]]},
  fort:{theme:'fort',start:1,fort:[-900,10],pts:[[-1300,620],[0,660],[900,620],[1450,380],[1550,-120],[1250,-580],[750,-700],[400,-520],[330,-150],[60,40],[-220,-150],[-300,-520],[-650,-700],[-1100,-640],[-1550,-300],[-1700,220]]},
  dunes:{theme:'dunes',start:1,pts:[[-1500,350],[-800,720],[0,520],[700,820],[1450,600],[1800,100],[1500,-350],[1050,-230],[560,-330],[300,-660],[380,-1000],[60,-1240],[-500,-1050],[-1100,-1180],[-1700,-720]]}};
const TRACK_IDS=Object.keys(TRACKS);
const crPt=(p0,p1,p2,p3,t)=>{const t2=t*t,t3=t2*t;return[0,1].map(k=>.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3))};
const trkCache={};
function buildTrack(id){if(trkCache[id])return trkCache[id];
  const d=TRACKS[id]||TRACKS.oval,dense=[];
  if(!d.pts){for(let s=0;s<2*L+2*Math.PI*R;s+=4)dense.push(ovalPt(s))}
  else{const p=d.pts,m=p.length;for(let i=0;i<m;i++)for(let k=0;k<40;k++)dense.push(crPt(p[(i-1+m)%m],p[i],p[(i+1)%m],p[(i+2)%m],k/40))}
  const cum=[0];for(let i=1;i<=dense.length;i++){const a=dense[i-1],b=dense[i%dense.length];cum.push(cum[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
  const len=cum[dense.length],n=Math.round(len/12),ds=len/n,xs=[],ys=[];let j=0;
  for(let k=0;k<n;k++){const s=k*ds;while(cum[j+1]<s)j++;const u=(s-cum[j])/((cum[j+1]-cum[j])||1),a=dense[j],b=dense[(j+1)%dense.length];xs.push(a[0]+(b[0]-a[0])*u);ys.push(a[1]+(b[1]-a[1])*u)}
  const as=xs.map((_,i)=>Math.atan2(ys[(i+1)%n]-ys[(i-1+n)%n],xs[(i+1)%n]-xs[(i-1+n)%n]));
  const mk=o=>{const p=new Path2D();for(let i=0;i<n;i++){const x=xs[i]-Math.sin(as[i])*o,y=ys[i]+Math.cos(as[i])*o;i?p.lineTo(x,y):p.moveTo(x,y)}p.closePath();return p};
  const t={id,theme:d.theme,fort:d.fort,n,ds,xs,ys,as,P:len,S0:d.pts?cum[d.start*40]:L/2,
    x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys),
    paths:{c:mk(0),road:mk(W/2+72),rO:mk(W/2+3),rI:mk(-W/2-3),inner:mk(-W/2-10),gro:[-90,-60,-30,30,60,90].map(mk)},corners:[],deco:[]};
  // warning boards on the outside of sharp corners
  for(let i=0;i<n;i+=7){const turn=angDiff(as[(i+16)%n],as[i]);if(Math.abs(turn)>.8){const o=(turn<0?1:-1)*(W/2+20);t.corners.push({x:xs[i]-Math.sin(as[i])*o,y:ys[i]+Math.cos(as[i])*o,a:as[i],dir:Math.sign(turn)})}}
  trkCache[id]=t;
  // scenery away from the track (seeded, so it is the same every time)
  const sv=seed;seed=97+id.length*13;const nearD=(x,y)=>{let b=1e18;for(let i=0;i<n;i+=2){const dx=x-xs[i],dy=y-ys[i],q=dx*dx+dy*dy;if(q<b)b=q}return Math.sqrt(b)};
  const g0=ptAt(t.S0,W/2+190,t);
  const want={oval:[['palm',0]],wadi:[['rock',34],['palm',10]],fort:[['palm',22],['rock',8]],dunes:[['dune',22],['palm',8]]}[d.theme];
  for(const[k,cnt]of want)for(let tries=0,got=0;got<cnt&&tries<cnt*30;tries++){const x=t.x0-500+rnd()*(t.x1-t.x0+1000),y=t.y0-500+rnd()*(t.y1-t.y0+1000);
    if(nearD(x,y)<W/2+(k==='dune'?230:170)||Math.hypot(x-g0.x,y-g0.y)<650||(d.fort&&Math.hypot(x-d.fort[0],y-d.fort[1])<FORT.h*1.42+FORT.t+70))continue;t.deco.push({k,x,y,s:.7+rnd()*.5,r:rnd()*6});got++}
  seed=sv;return t}
function setTrack(id){T=buildTrack(TRACKS[id]?id:'oval');P=T.P;S0=T.S0;
  SAND=[.14,.39,.63,.87].map((f,i)=>{const p=ptAt(S0+f*P,[-40,45,-35,40][i]);return{rx:125,ry:58,x:p.x,y:p.y,a:p.a}});
  DATES=[.08,.17,.3,.4,.53,.63,.78,.9].map((f,i)=>{const p=ptAt(S0+f*P,[-55,0,55][i%3]);return{x:p.x,y:p.y,on:true,t:0}})}
// nearest point on the track: s along the track and the sideways offset (positive = outer side)
function near(x,y,h,t=T){const n=t.n,X=t.xs,Y=t.ys;let bi=0,bd=1e18;
  if(h!=null&&h>=0)for(let k=-50;k<=50;k++){const i=(h+k+n)%n,dx=x-X[i],dy=y-Y[i],q=dx*dx+dy*dy;if(q<bd){bd=q;bi=i}}
  if(h==null||h<0||bd>62500)for(let i=0;i<n;i++){const dx=x-X[i],dy=y-Y[i],q=dx*dx+dy*dy;if(q<bd){bd=q;bi=i}}
  const a=t.as[bi],ca=Math.cos(a),sa=Math.sin(a),dx=x-X[bi],dy=y-Y[bi];
  return{i:bi,s:(((bi*t.ds+dx*ca+dy*sa)%t.P)+t.P)%t.P,off:-dx*sa+dy*ca}}
function sOfC(c){const r=near(c.x,c.y,c.ti);c.ti=r.i;return r.s}
function ptAt(s,off=0,t=T){s=((s%t.P)+t.P)%t.P;const f=s/t.ds,i=Math.floor(f)%t.n,j=(i+1)%t.n,u=f-Math.floor(f);
  const a=t.as[i]+angDiff(t.as[j],t.as[i])*u,x=t.xs[i]+(t.xs[j]-t.xs[i])*u,y=t.ys[i]+(t.ys[j]-t.ys[i])*u;
  return{x:x-Math.sin(a)*off,y:y+Math.cos(a)*off,a}}
function inSand(c){for(const o of SAND){const dx=c.x-o.x,dy=c.y-o.y,ca=Math.cos(o.a),sa=Math.sin(o.a),lx=dx*ca+dy*sa,ly=-dx*sa+dy*ca;if((lx/o.rx)**2+(ly/o.ry)**2<1)return true}return false}
const turnAhead=(s,a0,a1)=>Math.abs(angDiff(ptAt(s+a1).a,ptAt(s+a0).a));

/* ---------- scenery (seeded) ---------- */
seed=5;
const RIP=[];for(let i=0;i<520;i++)RIP.push({x:rnd()*5600-2800,y:rnd()*3600-1900,l:40+rnd()*80});
const EW=4000,EH=3000,SEA=3700;
const ERIP=[];for(let i=0;i<380;i++)ERIP.push({x:rnd()*EW,y:300+rnd()*(EH-300),l:40+rnd()*80});
const TPALMS=[[-500,0,1],[-380,-90,.8],[-300,60,.9],[420,-40,1],[520,70,.85],[300,90,.7],[-1150,620,1],[1150,640,1],[-1500,-200,.9],[1500,-150,.95],[0,-820,1],[-260,-860,.8],[260,-860,.85]];
const CROWD=[];for(let i=0;i<180;i++)CROWD.push({x:-480+rnd()*960,y:20+rnd()*60,c:['#fff','#fff','#fff','#d4202c','#1f8a3b','#2b2b2b','#f2a516'][rint(0,6)]});
const MOUNT=[];for(let x=-100;x<=EW+100;x+=140)MOUNT.push([x,170+rnd()*110]);
const WADI=[[2950,300],[2820,560],[2900,820],[2700,1080],[2780,1320],[2600,1560]];
const FALAJ=[[1700,300],[1650,480],[1560,640],[1480,820],[1380,960]];
const EPALMS=[];for(let i=0;i<12;i++){const a=i/12*TAU;EPALMS.push([1300+Math.cos(a)*190,1060+Math.sin(a)*130,.8+rnd()*.35])}
for(let r=0;r<3;r++)for(let c=0;c<4;c++)EPALMS.push([900+c*80,960+r*90,.75]);
EPALMS.push([FX+112,FY+176,.6],[2500,1900,1],[2900,1900,.9],[400,1500,.9],[1100,1400,.8],[2000,1100,.85],[1900,2100,1]);
const DUNES=[];for(let i=0;i<9;i++)DUNES.push([250+rnd()*800,1820+rnd()*500,70+rnd()*80,rnd()*.6-.3]);
const OBST=[{x:1300,y:1060,r:125},{x:KEEP.x,y:KEEP.y,r:KEEP.r},{x:FX-128,y:FY+138,r:22},{x:1700,y:1640,r:95},{x:900,y:1650,r:30},{x:1420,y:2560,r:70},{x:1620,y:2640,r:60},{x:1905,y:1165,r:32},
  // solid buildings (the same in 2D and 3D): fort towers, walls, stalls, workshop, farm fence, gate posts
  ...[-1,1].flatMap(a=>[-1,1].map(b=>({x:2200+a*FORT.h,y:700+b*FORT.h,r:FORT.t}))),{x:2620,y:1990,r:12},{x:2780,y:1990,r:12}];
const WALLS=[[FX-FORT.h-17,FY-FORT.h-17,2*FORT.h+34,34],[FX-FORT.h-17,FY-FORT.h,34,2*FORT.h],[FX+FORT.h-17,FY-FORT.h,34,2*FORT.h],[FX-FORT.h,FY+FORT.h-17,FORT.h-46,34],[FX+46,FY+FORT.h-17,FORT.h-46,34],[FX-90,FY+FORT.h-36,44,70],[FX+46,FY+FORT.h-36,44,70],[FX+138,FY-FORT.h,102,300],[FX+84,FY+196,124,30],[2145,1305,340,275],[1760,1150,180,110],[3080,1440,140,96],[476,586,348,8],[476,586,8,268],[816,586,8,268]];
const RED=[];for(let i=0;i<14;i++)RED.push([1000+rnd()*1300,2480+rnd()*480,70+rnd()*90,rnd()*.6-.3]);
const FRANK=[[230,1180,1],[380,1150,.8],[300,1320,.9],[450,1290,1.1],[180,1350,.85],[420,1420,.9]];
// tree trunks are solid too, but only push the camel aside
for(const[x,y,,,sit]of WHO)if(!sit)OBST.push({x,y,r:10,soft:true});
for(const[x,y]of EPALMS)OBST.push({x,y,r:9,soft:true});for(const[x,y]of FRANK)OBST.push({x,y,r:12,soft:true});
const BABY=[0,1,2,3,4].map(i=>({y:2330+i*35,o:i*.21}));

/* ---------- camels ---------- */
function stats(lv){return{top:300*(1+.035*lv.speed),acc:150*(1+.1*lv.start),turn:2.3*(1+.06*lv.turning),smax:100+12*lv.stamina,regen:9*(1+.12*lv.recovery),bm:1.3+.02*lv.yalla,bd:1.2+.1*lv.yalla,sand:Math.min(.9,.58+.03*lv.sand),draft:.05+.012*lv.draft}}
function makeCamel(o){const c=Object.assign({x:0,y:0,a:0,v:0,prog:0,lastS:0,boostT:0,ph:rand()*6,amp:0,bub:null,h:0,vh:0,rest:0,wallCd:0,fin:null,mult:1,lane:0},o);c.st=stats(c.lv);c.stam=c.st.smax;return c}
const cname=c=>c.isP?t('you'):c.name||NAMES[L_()][c.nameI];
// name label: text and colour (team races show the team's mark and colour)
const short=n=>{const a=[...n];return a.length>16?a.slice(0,15).join('')+'\u2026':n};   // long nicknames, above the camels only
const tag=c=>c.team!=null?[TEAMMARK[c.team]+' '+cname(c),TEAMC[c.team]]:[cname(c),c.isP?'#d4202c':'rgba(58,20,16,.75)'];
const teamScore=ord=>{const r=[0,0];ord.forEach((c,i)=>r[c.team]+=TEAMPTS[i]);return r};

let mode='attract',camels=[],player=null,race={},cars=[],farm=[],cam={x:0,y:0},paused=false,cur='';
/* Hooks for the optional online module of the website version. Unused when it is not loaded.
   A camel with c.remote set is moved by another player's game: c.net holds its last position (see team.js). */
const net={others:[],onFrame:null,onMenu:null,onLang:null,again:null,say:null};
/* The optional 3D view (view3d.js) registers itself here. It only draws: rules, input and saves stay in this file. */
const gfx={v3:null,register(v3){gfx.v3=v3;bootP.then(()=>{if(S.view==='3d')failed3d=!v3.start();applyView()})}};let failed3d=false;
const in3d=()=>S.view==='3d'&&!!gfx.v3&&!failed3d;
function setView(v){S.view=v;failed3d=false;if(v==='3d'&&!(gfx.v3&&gfx.v3.start())){failed3d=true;S.view='2d';toast(()=>t('no3d'))}save();applyView()}
function toggleView(){setView(S.view==='3d'?'2d':'3d')}
function applyView(){const on=in3d();$('cv3').hidden=!on;if(!on&&gfx.v3)gfx.v3.stop();document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.view==='3d')===on));
  const b=$('bView');b.innerHTML=`<svg viewBox="0 0 96 60" aria-hidden="true"><use href="#ico${on?'2d':'3d'}"/></svg><span>${t(on?'viewSw2':'viewSw3')}</span>`}
const COST=40;

let teamRace=false;
const sunNow=()=>race.net?race.sun:S.sunset;
// tm: a team race; tm.net: an online one, where the room decides the grid and every camel is equally strong
function setupRace(attract,tm){
  setTrack(tm&&tm.net?tm.track:S.track);camels=[];player=null;seed=REC?recSeed%99991+1:(Date.now()%99991)+1;
  const avg=UPS.reduce((s,k)=>s+S.up[k],0)/UPS.length;
  const grid=tm?tm.grid||TEAMGRID.map(team=>({team})):null,used=[0,0],pSlot=attract?-1:tm?(tm.net?tm.me:S.team?4:5):5;let ni=0;
  for(let i=0;i<8;i++){const row=i>>2,lane=[-78,-26,26,78][i&3];const p=ptAt(S0-70-row*80,lane);let c;
    const gd=grid&&grid[i],even=()=>Object.fromEntries(UPS.map(k=>[k,4]));
    if(tm&&tm.net){const isP=i===pSlot;c=makeCamel({isP,lv:even(),nameI:gd.nameI,slot:gd.slot,rider:gd.slot>=0?'human':'robot',skill:.97+rnd()*.06,lane:(rnd()-.5)*120});if(isP)player=c}
    else if(i===pSlot){c=makeCamel({isP:true,lv:{...S.up},color:COLORS[0],rider:'human'});player=c}
    else{const base=attract?rint(0,5):clamp(Math.round(avg)+rint(-1,1),0,10);const lv={};UPS.forEach(k=>lv[k]=clamp(base+rint(-1,1),0,10));
      c=makeCamel({lv,color:COLORS[ni+1],nameI:ni,rider:'robot',skill:.97+rnd()*.06,lane:(rnd()-.5)*120});ni++}
    if(gd){c.team=gd.team;c.color=TCOL[gd.team][used[gd.team]++]}
    c.x=p.x;c.y=p.y;c.a=p.a;c.ti=-1;c.lastS=sOfC(c);c.prog=((c.lastS-S0+P/2)%P+P)%P-P/2;camels.push(c)}
  cars=[0,1,2].map(k=>({s:S0-260-k*90,k}));
  race={state:attract?'run':'cd',t:0,cd:3.6,fin:0,shown:false,early:-9,lastCd:'',leader:null,lastLead:-9,pp:null,lastUp:0,fl:false,won:false,ww:0,lastWW:-9,team:!!tm,net:tm&&tm.net||null,sun:!!(tm&&tm.sun),hold:false,order:null};DATES.forEach(d=>{d.on=true;d.t=0});parts=[];
}
function setupExplore(){
  camels=[];player=makeCamel({isP:true,lv:{...S.up},color:COLORS[0],rider:'human',explore:true});player.x=1500;player.y=1330;player.a=-Math.PI/2;camels.push(player);
  farm=[[590,680,.4,2],[720,770,2.6,4],[560,800,-1.2,6],[1500,2720,-.3,8],[1700,2540,2.2,3]].map(([x,y,a,ci])=>makeCamel({x,y,a,color:COLORS[ci],rider:null,lv:S.up}));
}

/* ---------- input ---------- */
const keys=new Set();let edge={boost:0,act:0,jump:0};const joy={x:0,y:0,m:0,id:null};
const gpPrev={};let gpIdx=null,earlyPress=false;
addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  if(e.repeat&&!['KeyW','KeyA','KeyS','KeyD'].includes(e.code))return;
  keys.add(e.code);
  const playing=(mode==='race'||mode==='explore')&&!cur;
  if(playing&&['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
  if(e.code==='Space')edge.jump=1;
  if(e.code==='KeyF')edge.boost=1;
  if(e.code==='KeyE'||e.code==='Enter'&&playing)edge.act=1;
  if(e.code==='KeyV'&&playing)toggleView();
  if(e.code==='Escape'||e.code==='KeyP'){if(playing)pauseGame();else if(cur==='pause')resumeGame();else backBtn()}
});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',()=>keys.clear());
const pad=$('pad'),knob=$('knob');
function padMove(e){const r=pad.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const m=Math.hypot(dx,dy),mx=r.width/2;if(m>mx){dx*=mx/m;dy*=mx/m}
  joy.x=dx/mx;joy.y=dy/mx;joy.m=Math.min(1,m/mx);knob.style.transform=`translate(${dx}px,${dy}px)`}
pad.addEventListener('pointerdown',e=>{joy.id=e.pointerId;pad.setPointerCapture(e.pointerId);padMove(e)});
pad.addEventListener('pointermove',e=>{if(e.pointerId===joy.id)padMove(e)});
const padEnd=e=>{if(e.pointerId===joy.id){joy.id=null;joy.m=0;knob.style.transform=''}};
pad.addEventListener('pointerup',padEnd);pad.addEventListener('pointercancel',padEnd);
$('tBoost').addEventListener('pointerdown',e=>{e.preventDefault();edge.boost=1;tBoostHeld=true});
let tBoostHeld=false;$('tBoost').addEventListener('pointerup',()=>tBoostHeld=false);
$('tJump').addEventListener('pointerdown',e=>{e.preventDefault();edge.jump=1});
$('tAct').addEventListener('pointerdown',e=>{e.preventDefault();edge.act=1});
const isTouch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
if(isTouch)document.body.classList.add('has-touch');
let keysTold=REC||isTouch;       // once per visit: which key does what
addEventListener('gamepadconnected',e=>{gpIdx=e.gamepad.index;toast(()=>t('padOn'))});
addEventListener('gamepaddisconnected',()=>{gpIdx=null});
let gp={thr:0,brk:false,steer:0,rx:0,ry:0};
function pollPad(){
  gp={thr:0,brk:false,steer:0,rx:0,ry:0};let pads=[];try{pads=navigator.getGamepads?navigator.getGamepads()||[]:[]}catch(e){pads=[]}let p=null;
  for(const x of pads)if(x){p=x;break}
  if(!p)return;
  const b=i=>p.buttons[i]?p.buttons[i].value>.3||p.buttons[i].pressed:false;
  const ax=Math.abs(p.axes[0])>.2?p.axes[0]:0,ay=Math.abs(p.axes[1])>.5?p.axes[1]:0;
  gp.thr=Math.max(p.buttons[7]?p.buttons[7].value:0,b(0)?1:0);gp.brk=b(6)||b(1);gp.steer=ax+(b(15)?1:0)-(b(14)?1:0);
  const dz=v=>Math.abs(v||0)>.18?v:0;gp.rx=dz(p.axes[2]);gp.ry=dz(p.axes[3]);
  const press=i=>{const now=b(i),was=gpPrev[i];gpPrev[i]=now;return now&&!was};
  const up=press(12)||(ay<0&&!gpPrev.ay),down=press(13)||(ay>0&&!gpPrev.ay);gpPrev.ay=ay!==0;
  const A=press(0),B=press(1),X=press(2),Y=press(3),St=press(9),Bk=press(8),Rb=press(5);
  if(cur){ // menu navigation
    const btns=[...document.querySelectorAll('.screen.on button:not(:disabled)')];
    if(up||down){let i=btns.indexOf(document.activeElement);i=i<0?0:(i+(down?1:-1)+btns.length)%btns.length;btns[i]&&btns[i].focus()}
    if(A&&document.activeElement&&btns.includes(document.activeElement))document.activeElement.click();
    if(B)backBtn();if(St&&cur==='pause')resumeGame();
  }else{if(X)edge.boost=1;if(Y)edge.act=1;if(Rb)edge.jump=1;if(St)pauseGame();if(Bk)toggleView()}
}
function readInput(){
  let thr=0,brk=false,steer=0,target=null;
  if(keys.has('KeyW')||keys.has('ArrowUp'))thr=1;
  if(keys.has('KeyS')||keys.has('ArrowDown'))brk=true;
  if(keys.has('KeyA')||keys.has('ArrowLeft'))steer-=1;
  if(keys.has('KeyD')||keys.has('ArrowRight'))steer+=1;
  thr=Math.max(thr,gp.thr);brk=brk||gp.brk;steer=clamp(steer+gp.steer,-1,1);
  if(joy.m>.15){target=in3d()?gfx.v3.yaw+Math.atan2(joy.x,-joy.y):Math.atan2(joy.y,joy.x);thr=Math.max(thr,Math.min(1,joy.m*1.35))}
  const r={thr,brk,steer,target,boost:!!edge.boost,act:!!edge.act,jump:!!edge.jump};edge.boost=edge.act=edge.jump=0;return r}

/* ---------- audio ---------- */
let ac=null;
function beep(f,d){if(REC)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;o.type='triangle';v.gain.setValueAtTime(.12,ac.currentTime);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}

/* ---------- simulation ---------- */
function bubble(c,txt,t=1.6){c.bub={get txt(){return say1(txt)},t}}
const say1=m=>typeof m==='function'?m():m;             // a text, or a function that gives it in the language of the moment
function drafting(c){for(const o of camels){if(o===c)continue;const dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy);if(d>22&&d<100&&Math.abs(angDiff(Math.atan2(dy,dx),c.a))<.35)return o}return null}
function rails(c){const r=near(c.x,c.y,c.ti),lim=W/2-14;c.ti=r.i;
  if(Math.abs(r.off)>lim){const p=ptAt(r.s,Math.sign(r.off)*lim);c.x=p.x;c.y=p.y;if(c.wallCd<=0){c.v*=.82;c.wallCd=.4}c.a+=angDiff(p.a,c.a)*.25}}
/* Jumping: about a metre high and, at racing speed, just long enough to clear a patch of deep sand. In the air a camel steers half as well. */
const JUMP=172,GRAV=425;
function jump(c){if(c.h>0||c.rest>0)return false;c.vh=JUMP;c.h=.01;if(c.isP)beep(360,.12);return true}
function air(c,dt){c.rest-=dt;if(!(c.h>0))return;c.h+=c.vh*dt;c.vh-=GRAV*dt;if(c.h<=0){c.h=c.vh=0;c.rest=.18;if(c.isP)beep(150,.07);if(!calm)for(let i=0;i<9&&parts.length<360;i++){const a=i/9*TAU+rand();parts.push({x:c.x+Math.cos(a)*16,y:c.y+Math.sin(a)*10,vx:Math.cos(a)*70,vy:Math.sin(a)*70,l:0,m:.5+rand()*.4,r:6+rand()*5})}}}
function step(c,k,dt,track){
  const st=c.st,dr=track?drafting(c):null;
  if(k.jump)jump(c);air(c,dt);const turn=st.turn*(c.h>0?.5:1);
  if(k.target!=null)c.a+=clamp(angDiff(k.target,c.a),-turn*dt,turn*dt);
  if(k.steer)c.a+=k.steer*turn*dt;
  if(track&&c.isP&&S.diff==='easy'&&!k.steer&&k.target==null){const p=ptAt(sOfC(c)+150,0);c.a+=clamp(angDiff(Math.atan2(p.y-c.y,p.x-c.x),c.a),-1*dt,1*dt)}
  if(k.boost&&c.stam>=COST&&c.boostT<=0){c.stam-=COST;c.boostT=st.bd;bubble(c,()=>PHRASES[L_()][0])}
  c.boostT-=dt;if(c.boostT<=0){const mate=dr&&c.team!=null&&dr.team===c.team;c.stam=Math.min(st.smax,c.stam+st.regen*(mate?2:1)*dt);if(mate&&c.isP&&!race.mateTip&&race.t>4){race.mateTip=true;toast(()=>t('mate'))}}
  let top=st.top*c.mult*(c.explore?.85:1);
  if(c.boostT>0)top*=st.bm;
  if(track&&!(c.h>0)&&inSand(c))top*=st.sand;
  if(dr)top*=1+st.draft;
  const tg=top*k.thr;
  if(k.brk)c.v=Math.max(0,c.v-330*dt);else if(c.v<tg)c.v=Math.min(tg,c.v+st.acc*dt*(c.boostT>0?2.2:1));else c.v=Math.max(tg,c.v-150*dt);
  c.x+=Math.cos(c.a)*c.v*dt;c.y+=Math.sin(c.a)*c.v*dt;
  c.amp=Math.min(1,c.v/140);c.ph+=c.v*dt*.055;
  if(track)rails(c);
  c.wallCd-=dt;if(c.bub){c.bub.t-=dt;if(c.bub.t<=0)c.bub=null}
}
// a camel moved by another player's game: follow its last reported position
function follow(c,dt){const n=c.net;if(!n)return;n.x+=Math.cos(n.a)*n.v*dt;n.y+=Math.sin(n.a)*n.v*dt;
  const dx=n.x-c.x,dy=n.y-c.y,k=Math.hypot(dx,dy)>350?1:Math.min(1,dt*9);c.x+=dx*k;c.y+=dy*k;c.a+=angDiff(n.a,c.a)*k;c.v=n.v;
  c.amp=Math.min(1,c.v/140);c.ph+=c.v*dt*.055;air(c,dt);c.boostT-=dt;if(c.bub){c.bub.t-=dt;if(c.bub.t<=0)c.bub=null}}
function ai(c){
  const s=sOfC(c),p=ptAt(s+170,c.lane*(.6+.4*Math.sin(race.t*.3+c.ph)));
  let rub=1;
  if(player&&!race.net&&!c.fin&&race.state!=='cd'){const d=c.prog-player.prog;if(d<-380)rub=1.07;else if(d>520)rub=S.diff==='easy'?.9:S.diff==='normal'?.96:1}
  c.mult=(c.skill||1)*(race.net?DIFF.normal:player?DIFF[S.diff]:1)*rub;
  const da=turnAhead(s,60,320),straight=da<.25,thr=da>.7?Math.max(.6,1-(da-.7)*.45):1;
  return{thr,brk:false,steer:0,target:Math.atan2(p.y-c.y,p.x-c.x),boost:straight&&c.stam>=c.st.smax*.95&&rand()<.012}
}
function separate(){for(let i=0;i<camels.length;i++)for(let j=i+1;j<camels.length;j++){const a=camels[i],b=camels[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>0&&d<32){const p=a.remote===b.remote?(32-d)/2:32-d,nx=dx/d,ny=dy/d;if(!a.remote){a.x-=nx*p;a.y-=ny*p}if(!b.remote){b.x+=nx*p;b.y+=ny*p}}}}
function updRace(dt,inp){
  if(race.state==='cd'){
    race.cd-=dt;const n=Math.ceil(race.cd-.6);const txt=n>0?num(n):'';
    if(txt!==race.lastCd){race.lastCd=txt;$('cd').textContent=txt;if(txt)beep(440,.18)}
    if(inp.thr>0&&race.cd<.95)earlyPress=true;else if(inp.thr===0)earlyPress=false;
    if(race.cd<=.6){race.state='run';$('cd').textContent=t('go');race.goTxt=true;beep(880,.35);setTimeout(()=>{race.goTxt=false;if(race.state!=='cd')$('cd').textContent=''},800);
      if(earlyPress&&player){player.boostT=.9;toast(()=>t('greatStart'))}}
    for(const c of camels){c.amp=0}
    return}
  race.t+=dt;
  for(const c of camels){
    let k;if(c.remote){follow(c,dt);continue}
    if(c.isP&&!c.fin)k=inp;
    else if(c.isP){const p=ptAt(sOfC(c)+150,0);k={thr:.45,brk:false,steer:0,target:Math.atan2(p.y-c.y,p.x-c.x),boost:false}}
    else k=ai(c);
    step(c,k,dt,true)}
  separate();
  for(const c of camels){const s=sOfC(c);let ds=s-c.lastS;if(ds<-P/2)ds+=P;if(ds>P/2)ds-=P;c.prog+=ds;c.lastS=s;c.ds=ds;
    if(mode!=='race'||c.fin)continue;
    // a finish reported by another player counts only when this game also saw that camel come round
    if(c.remote){const f=c.net&&c.net.f;if(f&&c.prog>=LAPS*P-400&&f>=LAPS*P/650&&f<=race.t+5)c.fin=f}
    else if(c.prog>=LAPS*P)c.fin=race.t}
  for(const d of DATES){if(!d.on){d.t-=dt;if(d.t<=0)d.on=true;continue}
    for(const c of camels)if(Math.hypot(c.x-d.x,c.y-d.y)<30){d.on=false;d.t=7;c.stam=Math.min(c.st.smax,c.stam+c.st.smax*.4);if(c.isP){bubble(c,()=>t('dates'));beep(990,.1)}break}}
  if(mode==='race')commentary(dt);
  // cars follow the leaders on the outer road
  const ord=[...camels].sort((a,b)=>b.prog-a.prog);
  cars.forEach(car=>{const tgt=ord[car.k]?ord[car.k].lastS-30*car.k:car.s;let d=tgt-car.s;if(d<-P/2)d+=P;if(d>P/2)d-=P;car.s+=d*Math.min(1,dt*2)});
  if(mode==='race'&&race.net&&race.state==='run'){ // online: the race ends for everyone together
    if(player.fin&&!race.waitMsg){race.waitMsg=true;com(()=>t('waitOthers'))}
    else if(!player.fin&&!race.hurry&&camels.some(c=>c.fin)){race.hurry=true;com(()=>t('hurry'))}}
  if(mode==='race'&&race.state==='run'&&(race.net?race.order:player.fin)){race.state='done';race.fin=0}
  if(race.state==='done'){race.fin+=dt;if(race.fin>(race.net?.7:1.6)&&!race.shown){race.shown=true;showResults()}}
}
function commentary(dt){
  if(!keysTold&&race.t>1.2){keysTold=true;com(()=>t('keysTip'))}
  if(T.theme!=='oval'&&!player.fin&&race.t-(race.lastTurn||-9)>6&&turnAhead(player.lastS,250,520)>1.2){race.lastTurn=race.t;com(()=>t('sharpTurn'))}
  const ord=standings(),lead=ord[0],p=ord.indexOf(player);
  if(!race.won){const f=ord[0].fin!=null?ord[0]:null;if(f){race.won=true;com(()=>f.isP?t('youWin'):t('wins',{n:cname(f)}));cheer()}}
  if(!race.won&&race.t>3&&lead!==race.leader&&race.t-race.lastLead>3){race.lastLead=race.t;race.leader=lead;com(()=>lead.isP?t('youLead'):t('lead',{n:cname(lead)}))}
  if(LAPS>1&&!race.fl&&player.prog>=(LAPS-1)*P&&!player.fin){race.fl=true;com(()=>t('finalLap'));beep(660,.25)}
  if(race.pp!=null&&p<race.pp&&race.t>4&&!player.fin&&race.t-race.lastUp>1.2){race.lastUp=race.t;toast(()=>t('posUp',{p:ORD[L_()][p]}))}
  race.pp=p;
  if(!player.fin&&player.v>40&&player.ds<0)race.ww+=dt;else race.ww=0;
  if(race.ww>.8&&race.t-race.lastWW>2.5){race.lastWW=race.t;com(()=>t('wrong'))}
}
let comT=0,comM='',comAt=-1e9,toastAt=-1e9;function com(m){const e=$('com');comM=m;comAt=clock();e.textContent=say1(m);e.classList.add('on');clearTimeout(comT);comT=setTimeout(()=>e.classList.remove('on'),2200)}
function cheer(){if(REC)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const n=Math.floor(ac.sampleRate*1.6),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);
  const src=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();f.type='bandpass';f.frequency.value=1100;f.Q.value=.5;v.gain.value=.3;src.buffer=b;src.connect(f).connect(v).connect(ac.destination);src.start()}catch(e){}}
let parts=[];const calm=!REC&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function dust(dt){if(!calm)for(const c of camels){if(c.v>110&&parts.length<360&&rand()<c.v/300*dt*38)parts.push({x:c.x-Math.cos(c.a)*26+(rand()-.5)*14,y:c.y-Math.sin(c.a)*26+(rand()-.5)*14,vx:-Math.cos(c.a)*30+(rand()-.5)*30,vy:-Math.sin(c.a)*30+(rand()-.5)*30,l:0,m:.6+rand()*.5,r:5+rand()*6})}
  for(const p of parts){p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*14}parts=parts.filter(p=>p.l<p.m)}
function drawDust(){for(const p of parts){g.fillStyle=`rgba(214,168,104,${((1-p.l/p.m)*.5).toFixed(3)})`;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}}
function drawDates(){const now=clock()/1000;for(const d of DATES){if(!d.on)continue;const k=1+Math.sin(now*4+d.x)*.08;g.save();g.translate(d.x,d.y);g.scale(k,k);
  g.fillStyle='rgba(90,50,20,.25)';g.beginPath();g.ellipse(4,6,18,9,0,0,TAU);g.fill();g.fillStyle='#3fa34a';g.beginPath();g.ellipse(0,0,20,8,.5,0,TAU);g.fill();
  for(const[x,y]of[[-6,-2],[4,-5],[2,5]]){g.fillStyle='#6b2f14';g.beginPath();g.ellipse(x,y,6,8.5,.3,0,TAU);g.fill();g.fillStyle='rgba(255,220,180,.6)';g.beginPath();g.ellipse(x-2,y-3,1.8,3,.3,0,TAU);g.fill()}g.restore()}}
let nearPlace=null,nearSpot=null,lookout=false,inFort=false,spotT=0;
const ATL=dict('atlas'),spotName=()=>nearSpot?ATL[L_()].spot[nearSpot.id]:PT[L_()][nearPlace.id][0];
const fillTxt=(s,v)=>{for(const k in v)s=s.replace('{'+k+'}',()=>v[k]);return s};
const huntText=()=>fillTxt(ATL[L_()].msg.hunt,{a:num(S.finds.length),b:num(FINDS.length)});
function showPrompt(){const on=lookout||nearSpot||nearPlace;$('prompt').hidden=!on||!!cur;if(on)$('bPrompt').textContent=t('promptFmt',{p:lookout?ATL[L_()].spot.down:spotName()})}
function useSpot(s){
  if(s.act==='tower'){lookout=true;player.v=0;gfx.v3?.reset?.();com(()=>ATL[L_()].msg.look);return showPrompt()}
  if(s.act==='well'||s.act==='feed'){player.stam=player.st.smax;player.v=0;beep(520,.2)}
  if(s.act==='well')return com(()=>ATL[L_()].msg.well);
  if(s.act==='store'){if(spotT>0)return;spotT=8;player.stam=Math.min(player.st.smax,player.stam+player.st.smax*.5);beep(990,.15);bubble(player,()=>t('dates'));return com(()=>ATL[L_()].msg.store)}
  globalThis.NajmAtlas?.open(s.ch)}
function act(){if(lookout){lookout=false;gfx.v3?.reset?.();showPrompt()}else if(nearSpot)useSpot(nearSpot);else if(nearPlace)openCard(nearPlace)}
function updExplore(dt,inp){
  spotT-=dt;if(lookout){if(inp.steer||joy.m>.15)gfx.v3?.look?.((inp.steer||joy.x)*dt*1.3,0);if(inp.act||inp.jump)act();return}
  step(player,inp,dt,false);
  player.x=clamp(player.x,60,SEA-70);player.y=clamp(player.y,330,EH-60);
  for(const o of OBST){const dx=player.x-o.x,dy=player.y-o.y,d=Math.hypot(dx,dy);if(d<o.r+18){const k=(o.r+18)/(d||1);player.x=o.x+dx*k;player.y=o.y+dy*k;if(!o.soft)player.v*=.9}}
  for(const[wx,wy,ww,wh]of WALLS){const qx=clamp(player.x,wx,wx+ww),qy=clamp(player.y,wy,wy+wh),dx=player.x-qx,dy=player.y-qy,d=Math.hypot(dx,dy);if(d>=18)continue;player.v*=.9;
    if(d>0){player.x=qx+dx*18/d;player.y=qy+dy*18/d}
    else{const l=player.x-wx,r=wx+ww-player.x,u=player.y-wy,b=wy+wh-player.y,m=Math.min(l,r,u,b);if(m===l)player.x=wx-18;else if(m===r)player.x=wx+ww+18;else if(m===u)player.y=wy-18;else player.y=wy+wh+18}}
  if(!keysTold&&player.v>60){keysTold=true;com(()=>t('keysTip'))}
  for(const f of farm){f.ph+=dt*.4}
  let best=null,bd=1e9;for(const p of PLACES){const d=Math.hypot(player.x-p.x,player.y-p.y);if(d<p.r&&d<bd){bd=d;best=p}}
  let spot=null,sd=1e9;for(const p of SPOTS){const d=Math.hypot(player.x-p.x,player.y-p.y);if(d<p.r&&d<sd){sd=d;spot=p}}
  if(best!==nearPlace||spot!==nearSpot){nearPlace=best;nearSpot=spot;showPrompt()}
  const inside=Math.abs(player.x-FX)<FORT.h-10&&Math.abs(player.y-FY)<FORT.h-10;if(inside&&!inFort)com(()=>ATL[L_()].msg.enter);inFort=inside;
  for(const f of FINDS)if(!S.finds.includes(f.id)&&Math.hypot(player.x-f.x,player.y-f.y)<38){S.finds.push(f.id);S.points+=10;save();beep(880,.18);const all=S.finds.length===FINDS.length;com(()=>all?ATL[L_()].msg.all:fillTxt(ATL[L_()].msg.find,{n:ATL[L_()].find[f.id][0]})+' '+ATL[L_()].find[f.id][1]);toast(()=>'+'+num(10))}
  if(inp.act)act();
}

/* ---------- drawing ---------- */
let dpr=1,VW=0,VH=0;
function resize(){if(REC){dpr=1;VW=cv.width=1280;VH=cv.height=720;return}dpr=Math.min(2,devicePixelRatio||1);VW=cv.clientWidth;VH=cv.clientHeight;cv.width=Math.round(VW*dpr);cv.height=Math.round(VH*dpr)}
addEventListener('resize',resize);
function stadium(rad){g.beginPath();g.moveTo(-L/2,rad);g.lineTo(L/2,rad);g.arc(L/2,0,rad,Math.PI/2,-Math.PI/2,true);g.lineTo(-L/2,-rad);g.arc(-L/2,0,rad,-Math.PI/2,Math.PI/2,true);g.closePath()}
function ripples(list,vb){g.lineWidth=3;g.lineCap='round';
  g.beginPath();for(const r of list){if(r.x<vb.x0-100||r.x>vb.x1||r.y<vb.y0-20||r.y>vb.y1+20)continue;g.moveTo(r.x,r.y+3);g.quadraticCurveTo(r.x+r.l/2,r.y-4,r.x+r.l,r.y+3)}g.strokeStyle='rgba(176,112,48,.22)';g.stroke();
  g.beginPath();for(const r of list){if(r.x<vb.x0-100||r.x>vb.x1||r.y<vb.y0-20||r.y>vb.y1+20)continue;g.moveTo(r.x,r.y);g.quadraticCurveTo(r.x+r.l/2,r.y-7,r.x+r.l,r.y)}g.strokeStyle='rgba(255,236,190,.55)';g.stroke()}
function palm(x,y,s){g.save();g.translate(x,y);g.scale(s,s);
  g.fillStyle='rgba(90,50,20,.22)';g.beginPath();g.ellipse(14,16,46,30,0,0,TAU);g.fill();
  for(let i=0;i<9;i++){g.save();g.rotate(i/9*TAU+.3);g.fillStyle=i%2?'#2f8a3a':'#3fa34a';g.beginPath();g.ellipse(24,0,26,8,0,0,TAU);g.fill();g.strokeStyle='#1f6a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(2,0);g.lineTo(48,0);g.stroke();g.restore()}
  g.fillStyle='#8a5a2e';g.beginPath();g.arc(0,0,7,0,TAU);g.fill();g.fillStyle='#e0a030';for(let i=0;i<5;i++){g.beginPath();g.arc(Math.cos(i*1.3)*9,Math.sin(i*1.3)*9,3,0,TAU);g.fill()}
  g.restore()}
function flag(x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(60,30,10,.25)';g.fillRect(4,4,46,28);
  g.fillStyle='#fff';g.fillRect(0,0,46,9);g.fillStyle='#d4202c';g.fillRect(0,9,46,10);g.fillStyle='#1f8a3b';g.fillRect(0,19,46,9);g.fillStyle='#d4202c';g.fillRect(0,0,13,28);
  g.fillStyle='#fff';g.beginPath();g.arc(6.5,5,2.4,0,TAU);g.fill();g.fillStyle='#5a3a20';g.fillRect(-4,-2,4,34);g.restore()}
function star8(x,y,r,fill){g.save();g.translate(x,y);g.fillStyle=fill;for(let k=0;k<2;k++){g.save();g.rotate(k*Math.PI/4);g.fillRect(-r*.7,-r*.7,r*1.4,r*1.4);g.restore()}g.restore()}
function car(x,y,a){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='rgba(40,30,20,.3)';g.fillRect(-20,-9,46,24);g.fillStyle='#fdfdfb';g.beginPath();g.roundRect(-24,-12,48,24,7);g.fill();g.fillStyle='#38424a';g.beginPath();g.roundRect(4,-10,11,20,3);g.fill();g.beginPath();g.roundRect(-18,-9,9,18,3);g.fill();g.fillStyle='#d4202c';g.fillRect(-6,-12,4,24);g.restore()}
function rock(x,y,sc,r){g.save();g.translate(x,y);g.rotate(r);g.scale(sc,sc);g.fillStyle='rgba(70,45,25,.25)';g.beginPath();g.ellipse(10,10,46,30,0,0,TAU);g.fill();
  g.fillStyle='#9c8370';g.beginPath();g.moveTo(-40,-6);g.quadraticCurveTo(-30,-34,2,-32);g.quadraticCurveTo(38,-28,42,2);g.quadraticCurveTo(30,30,-4,28);g.quadraticCurveTo(-38,24,-40,-6);g.fill();
  g.fillStyle='#b9a18b';g.beginPath();g.moveTo(-28,-8);g.quadraticCurveTo(-20,-26,4,-24);g.quadraticCurveTo(22,-20,24,-4);g.quadraticCurveTo(0,-2,-28,-8);g.fill();g.restore()}
function dune(x,y,sc,r){g.save();g.translate(x,y);g.rotate(r);g.scale(sc,sc);g.fillStyle='#e2a95a';g.beginPath();g.ellipse(0,0,150,95,0,0,TAU);g.fill();g.fillStyle='#f6d28e';g.beginPath();g.ellipse(-36,-22,118,68,0,0,TAU);g.fill();g.restore()}
function chevron(o){g.save();g.translate(o.x,o.y);g.rotate(o.a);g.fillStyle='rgba(60,30,10,.3)';g.fillRect(-15,-5,34,14);g.fillStyle='#d4202c';g.fillRect(-18,-8,36,14);
  g.strokeStyle='#fff';g.lineWidth=3;g.lineJoin='round';for(const dx of[-8,4]){g.beginPath();g.moveTo(dx,-6);g.lineTo(dx+6,-1);g.lineTo(dx,4);g.stroke()}g.restore()}
function drawFort(x,y,open=false){const H=FORT.h,R=FORT.t;g.save();g.translate(x,y);
  const disc=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()},teeth=(x,y,r,n,w,c)=>{g.fillStyle=c;for(let k=0;k<n;k++){g.save();g.translate(x,y);g.rotate(k/n*TAU);g.fillRect(r-8,-w/2,11,w);g.restore()}};
  g.fillStyle='rgba(90,50,20,.26)';g.fillRect(-H+10,-H+14,2*H+44,2*H+44);for(const a of[-1,1])for(const b of[-1,1]){g.beginPath();g.arc(a*H+24,b*H+28,R,0,TAU);g.fill()}
  g.fillStyle='#b98a5b';g.fillRect(-H-17,-H-17,2*H+34,2*H+34);g.fillStyle='#d6ab7c';g.fillRect(-H-7,-H-7,2*H+14,2*H+14);g.fillStyle='#a67a4e';g.fillRect(-H+17,-H+17,2*H-34,2*H-34);g.fillStyle='#ead0a6';g.fillRect(-H+24,-H+26,2*H-41,2*H-43);
  g.fillStyle='#a67a4e';for(let i=-H+12;i<H;i+=27){g.fillRect(i,-H-17,15,11);g.fillRect(i,H+6,15,11);g.fillRect(-H-17,i,11,15);g.fillRect(H+6,i,11,15)}
  // open rooms along the east wall (majlis and date store), the well
  const kx=KEEP.x-FX,ky=KEEP.y-FY;g.fillStyle='rgba(90,50,20,.22)';g.fillRect(130,-214,96,278);g.fillStyle='#b98a5b';g.fillRect(142,-222,84,284);g.fillStyle='#deb98c';g.fillRect(150,-216,70,130);g.fillStyle='#b4232c';g.fillRect(150,-76,70,130);g.fillStyle='#0e7f86';g.fillRect(200,-72,18,122);g.fillStyle='#f2a516';for(let k=0;k<4;k++)g.fillRect(203,-66+k*30,12,20);
  for(let k=0;k<6;k++){disc(164+(k%3)*22,-196+(k>>1)*30,9,'#8a5426');disc(164+(k%3)*22,-196+(k>>1)*30,5,'#3a1a0c')}disc(182,-12,9,'#d9a441');
  disc(-128,138,24,'#8a6a48');disc(-128,138,15,'#2f8fae');g.strokeStyle='#5a3420';g.lineWidth=4;g.beginPath();g.moveTo(-154,138);g.lineTo(-102,138);g.stroke();
  for(let k=0;k<8;k++){g.fillStyle=k%2?'#c99c6c':'#b98a5b';g.fillRect(84+k*15.5,196,15.5,30)}
  // the great round tower
  disc(kx+16,ky+18,KEEP.r+4,'rgba(90,50,20,.28)');disc(kx,ky,KEEP.r,'#b08052');disc(kx,ky,KEEP.r-12,'#d9b083');teeth(kx,ky,KEEP.r-10,20,15,'#b08052');disc(kx,ky,KEEP.r-32,'#c99c6c');disc(kx,ky,KEEP.r-38,'#e2c094');g.fillStyle='#5a3420';g.beginPath();g.roundRect(kx+4,ky+KEEP.r-12,32,18,5);g.fill();
  for(const a of[-1,1])for(const b of[-1,1]){disc(a*H,b*H,R,'#a67a4e');disc(a*H,b*H,R-10,'#d9b083');teeth(a*H,b*H,R-9,14,14,'#a67a4e');disc(a*H,b*H,R-32,'#c99c6c')}
  // the gatehouse; in the explore world its gate stands open
  g.fillStyle='#a67a4e';g.fillRect(-90,H-36,180,70);g.fillStyle='#d6ab7c';g.fillRect(-80,H-26,160,48);g.fillStyle='#a67a4e';for(let i=-80;i<80;i+=27)g.fillRect(i,H-36,15,11);
  if(open){g.fillStyle='#ead0a6';g.fillRect(-46,H-40,92,78);g.fillStyle='rgba(60,30,10,.35)';g.fillRect(-46,H-30,92,56);g.fillStyle='#5a3420';g.fillRect(-52,H-66,8,44);g.fillRect(44,H-66,8,44)}
  else{g.fillStyle='#5a3420';g.beginPath();g.roundRect(-46,H+20,92,20,6);g.fill();g.fillStyle='#d9a441';for(const k of[-30,-10,10,30])g.fillRect(k-2,H+22,4,16)}
  flag(kx,ky-90,1.9);g.restore();}
function drawFinds(){const now=clock()/1000;for(const f of FINDS){if(S.finds.includes(f.id))continue;const k=1+Math.sin(now*3+f.x)*.1;g.save();g.translate(f.x,f.y);g.scale(k,k);g.fillStyle='rgba(255,235,150,.55)';g.beginPath();g.arc(0,0,20,0,TAU);g.fill();g.fillStyle=f.id==='key'?'#8a8f94':f.id==='khanjar'||f.id==='coin'?'#dfe3e7':'#d9a441';g.strokeStyle='#5a3420';g.lineWidth=2;
  g.beginPath();if(f.id==='coin')g.arc(0,0,9,0,TAU);else if(f.id==='dallah'){g.moveTo(-7,10);g.lineTo(7,10);g.lineTo(4,-2);g.lineTo(6,-8);g.lineTo(-6,-8);g.lineTo(-4,-2);g.closePath();g.moveTo(5,0);g.lineTo(13,-6)}else if(f.id==='khanjar'){g.moveTo(-4,-11);g.lineTo(4,-11);g.lineTo(3,2);g.quadraticCurveTo(4,9,12,8);g.lineTo(10,12);g.quadraticCurveTo(-3,13,-3,2);g.closePath()}else if(f.id==='burner'){g.rect(-8,0,16,10);g.moveTo(-10,0);g.lineTo(10,0);g.lineTo(6,-8);g.lineTo(-6,-8);g.closePath()}else{g.arc(-7,0,5,0,TAU);g.moveTo(-2,0);g.lineTo(12,0);g.lineTo(12,5);g.moveTo(8,0);g.lineTo(8,4)}g.fill();g.stroke();g.restore()}
  // people to talk to
  for(const[x,y,a,robe]of WHO){g.save();g.translate(x,y);g.rotate(a);g.scale(1.6,1.6);sprite('person',robe,0);g.restore()}
  for(const p of SPOTS){const d=Math.hypot(player.x-p.x,player.y-p.y);if(d>420||p===nearSpot)continue;const y=p.y-26-Math.abs(Math.sin(now*2.4+p.x))*5;g.fillStyle='#fff';g.beginPath();g.roundRect(p.x-13,y-12,26,22,9);g.fill();g.fillStyle='#d4202c';g.font="800 17px 'Baloo Bhaijaan 2',system-ui,sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(p.ch?'\u2026':'!',p.x,y-1)}}
function drawTrack(vb){
  const th=T.theme;
  g.fillStyle=th==='wadi'?'#e6bd80':th==='dunes'?'#f0b866':'#efc172';g.fillRect(vb.x0,vb.y0,vb.x1-vb.x0,vb.y1-vb.y0);
  ripples(RIP,vb);
  const vis=o=>o.x>vb.x0-260&&o.x<vb.x1+260&&o.y>vb.y0-260&&o.y<vb.y1+260;
  for(const o of T.deco)if(o.k==='dune'&&vis(o))dune(o.x,o.y,o.s,o.r);
  // road for the owners' cars, then the track
  g.strokeStyle='#a39484';g.lineWidth=74;g.lineJoin='round';g.stroke(T.paths.road);g.setLineDash([26,22]);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.stroke(T.paths.road);g.setLineDash([]);
  g.fillStyle=th==='oval'?'#ebb965':th==='wadi'?'#dcb27a':th==='dunes'?'#eeb060':'#e9be72';g.fill(T.paths.inner);
  g.strokeStyle='#c98f4a';g.lineWidth=W+22;g.stroke(T.paths.c);g.strokeStyle='#f7dba6';g.lineWidth=W;g.stroke(T.paths.c);
  g.strokeStyle='rgba(205,150,85,.3)';g.lineWidth=2;for(const p of T.paths.gro)g.stroke(p);
  for(const o of SAND){g.save();g.translate(o.x,o.y);g.rotate(o.a);g.fillStyle='#dca45a';g.beginPath();g.ellipse(0,0,o.rx,o.ry,0,0,TAU);g.fill();g.strokeStyle='rgba(150,90,35,.35)';g.lineWidth=3;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(-o.rx*.6,k*16);g.quadraticCurveTo(0,k*16-8,o.rx*.6,k*16);g.stroke()}g.restore()}
  // start / finish line
  {const p=ptAt(S0,0);g.save();g.translate(p.x,p.y);g.rotate(p.a);for(let yy=-W/2,i=0;yy<W/2;yy+=14,i++){g.fillStyle=i%2?'#222':'#fff';g.fillRect(-7,yy,7,14);g.fillStyle=i%2?'#fff':'#222';g.fillRect(0,yy,7,14)}g.restore()}
  // rails
  for(const rp of[T.paths.rO,T.paths.rI]){g.save();g.translate(3,4);g.strokeStyle='rgba(90,50,20,.25)';g.lineWidth=6;g.stroke(rp);g.restore();g.strokeStyle='#fff';g.lineWidth=6;g.stroke(rp);g.setLineDash([4,46]);g.strokeStyle='#8a5a2e';g.lineWidth=12;g.stroke(rp);g.setLineDash([])}
  for(const o of T.corners)if(vis(o))chevron(o);
  if(th==='oval'){star8(0,0,170,'rgba(255,224,150,.6)');star8(0,0,110,'rgba(212,32,44,.16)');for(const[x,y,sc]of TPALMS)palm(x,y,sc)}
  if(T.fort)drawFort(T.fort[0],T.fort[1]);
  for(const o of T.deco){if(!vis(o))continue;if(o.k==='palm')palm(o.x,o.y,o.s);else if(o.k==='rock')rock(o.x,o.y,o.s,o.r)}
  // grandstand beside the start line
  {const p=ptAt(S0,W/2+125);g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle='rgba(90,50,20,.25)';g.fillRect(-492,8,1000,110);
   g.fillStyle='#e9e2d4';g.fillRect(-500,0,1000,110);for(const c of CROWD){g.save();g.translate(c.x,c.y);g.rotate(-Math.PI/2);g.scale(.72,.72);sprite('person',c.c,0);g.restore()}
   for(let i=0;i<20;i++){g.fillStyle=i%2?'#d4202c':'#fff';g.fillRect(-500+i*50,80,50,30)}
   flag(-540,-10);flag(500,-10);flag(-40,-40,1.3);g.restore()}
  for(const c of cars){const p=ptAt(c.s,W/2+50+(c.k%2)*30);car(p.x,p.y,p.a)}
}
function drawExplore(vb){
  g.fillStyle='#efc172';g.fillRect(vb.x0,vb.y0,vb.x1-vb.x0,vb.y1-vb.y0);
  ripples(ERIP,vb);
  // mountains
  g.beginPath();g.moveTo(-200,-400);for(const[x,y]of MOUNT)g.lineTo(x,y);g.lineTo(EW+200,-400);g.closePath();
  const mgd=g.createLinearGradient(0,-100,0,280);mgd.addColorStop(0,'#8c6f57');mgd.addColorStop(1,'#b8977a');g.fillStyle=mgd;g.fill();
  g.strokeStyle='#7a5d47';g.lineWidth=4;for(let i=1;i<MOUNT.length-1;i+=2){const[x,y]=MOUNT[i];g.beginPath();g.moveTo(x,y);g.lineTo(x-30,y-140);g.stroke()}
  // wadi
  g.lineCap='round';g.lineJoin='round';g.beginPath();WADI.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#d8b07a';g.lineWidth=96;g.stroke();g.strokeStyle='#cfa36a';g.lineWidth=60;g.stroke();
  g.fillStyle='#a99a8a';for(let i=0;i<60;i++){const k=i/60*(WADI.length-1),a=WADI[Math.floor(k)],b=WADI[Math.min(WADI.length-1,Math.floor(k)+1)],f=k%1;g.beginPath();g.arc(a[0]+(b[0]-a[0])*f+Math.sin(i*7)*30,a[1]+(b[1]-a[1])*f+Math.cos(i*5)*14,5,0,TAU);g.fill()}
  // falaj
  g.beginPath();FALAJ.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b9a48a';g.lineWidth=28;g.stroke();g.strokeStyle='#3fb6d0';g.lineWidth=14;g.stroke();g.setLineDash([10,26]);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.lineDashOffset=-clock()/40;g.stroke();g.setLineDash([]);
  // oasis
  g.fillStyle='#8cc764';g.beginPath();g.ellipse(1300,1060,170,120,0,0,TAU);g.fill();
  const og=g.createRadialGradient(1280,1040,10,1300,1060,130);og.addColorStop(0,'#5fd0e6');og.addColorStop(1,'#1d84aa');g.fillStyle=og;g.beginPath();g.ellipse(1300,1060,125,85,0,0,TAU);g.fill();
  drawFort(FX,FY,true);
  // souq
  const aw=[['#d4202c','#fff'],['#0e7f86','#fff'],['#f2a516','#fff']];
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=2150+c*120,y=1310+r*95;g.fillStyle='rgba(90,50,20,.22)';g.fillRect(x+6,y+6,90,62);
    const[c1,c2]=aw[(r+c)%3];for(let k=0;k<6;k++){g.fillStyle=k%2?c2:c1;g.fillRect(x+k*15,y,15,62)}
    g.fillStyle=['#e0a030','#8a5a2e','#c0c0c0'][(r*3+c)%3];for(let k=0;k<3;k++){g.beginPath();g.arc(x+18+k*27,y+76,8,0,TAU);g.fill()}}
  // majlis tent
  g.save();g.translate(1700,1640);g.fillStyle='rgba(30,20,15,.3)';g.fillRect(-104,-56,220,124);
  g.fillStyle='#2b211d';g.fillRect(-110,-64,220,96);for(let k=0;k<11;k++){g.fillStyle=k%2?'#d4202c':'#fff';g.fillRect(-110+k*20,22,20,10)}
  g.fillStyle='#b4232c';g.fillRect(-90,32,180,60);g.strokeStyle='#f2a516';g.lineWidth=4;g.strokeRect(-80,40,160,44);
  g.fillStyle='#0e7f86';g.fillRect(-90,32,180,10);g.fillStyle='#e0b050';g.beginPath();g.ellipse(0,62,10,12,0,0,TAU);g.fill();g.fillStyle='#c99a30';g.beginPath();g.moveTo(8,56);g.lineTo(22,50);g.lineTo(10,62);g.fill();
  g.fillStyle='#fff';for(const cx of[-30,30]){g.beginPath();g.arc(cx,64,5,0,TAU);g.fill()}g.restore();
  // falcon perch
  g.save();g.translate(900,1650);g.fillStyle='rgba(90,50,20,.25)';g.beginPath();g.ellipse(10,12,60,26,0,0,TAU);g.fill();
  g.fillStyle='#8a5a2e';g.beginPath();g.arc(0,0,16,0,TAU);g.fill();g.fillStyle='#d9a066';g.beginPath();g.arc(0,0,10,0,TAU);g.fill();
  const fl=Math.sin(clock()/300)*.12;g.fillStyle='#7b5230';for(const s of[-1,1]){g.save();g.scale(s,1);g.rotate(fl);g.beginPath();g.moveTo(4,-4);g.quadraticCurveTo(40,-30,62,-6);g.quadraticCurveTo(40,-8,6,6);g.fill();g.restore()}
  g.fillStyle='#6a4426';g.beginPath();g.ellipse(0,0,9,16,0,0,TAU);g.fill();g.fillStyle='#f3e3c3';g.beginPath();g.arc(0,-12,6,0,TAU);g.fill();g.fillStyle='#f2b632';g.beginPath();g.moveTo(-3,-17);g.lineTo(3,-17);g.lineTo(0,-23);g.fill();g.restore();
  // camel farm
  g.strokeStyle='#8a5a2e';g.lineWidth=6;g.setLineDash([14,10]);g.strokeRect(480,590,340,260);g.setLineDash([]);
  g.fillStyle='#9a9a9a';g.fillRect(740,620,60,22);g.fillStyle='#3fb6d0';g.fillRect(745,624,50,14);
  // red Sharqiya-style sands
  for(const[x,y,r,a]of RED){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#d9824a';g.beginPath();g.ellipse(0,0,r*1.3,r,0,0,TAU);g.fill();g.fillStyle='#efa266';g.beginPath();g.ellipse(-r*.25,-r*.2,r*1.05,r*.75,0,0,TAU);g.fill();g.restore()}
  drawNew();
  // track gate
  g.save();g.translate(2700,2050);g.strokeStyle='#f7dba6';g.lineWidth=40;g.beginPath();g.ellipse(0,40,170,80,0,0,TAU);g.stroke();g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.ellipse(0,40,192,102,0,0,TAU);g.stroke();
  g.fillStyle='#d4202c';g.fillRect(-90,-90,20,60);g.fillRect(70,-90,20,60);g.fillStyle='#fff';g.fillRect(-100,-100,200,22);flag(-20,-150);g.restore();
  // dunes
  for(const[x,y,r,a]of DUNES){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#e2a95a';g.beginPath();g.ellipse(0,0,r*1.3,r,0,0,TAU);g.fill();g.fillStyle='#f6d28e';g.beginPath();g.ellipse(-r*.25,-r*.2,r*1.05,r*.75,0,0,TAU);g.fill();g.restore()}
  for(const[x,y,s]of EPALMS)palm(x,y,s);
}
function tent(x,y,w,h){g.fillStyle='rgba(30,20,15,.3)';g.fillRect(x-w/2+8,y-h/2+8,w,h);g.fillStyle='#2b211d';g.fillRect(x-w/2,y-h/2,w,h);
  for(let k=0;k*16<w;k++){g.fillStyle=k%2?'#d4202c':'#fff';g.fillRect(x-w/2+k*16,y+h/2-9,Math.min(16,w-k*16),9)}g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=2;for(let k=1;k<4;k++){g.beginPath();g.moveTo(x-w/2,y-h/2+k*h/4);g.lineTo(x+w/2,y-h/2+k*h/4);g.stroke()}}
function drawNew(){
  const now=clock()/1000;
  // rose terraces on the mountain
  for(let i=0;i<5;i++){const y=150+i*44;g.fillStyle=i%2?'#6a9c43':'#7cae4f';g.beginPath();g.roundRect(600+i*12,y,460-i*24,34,14);g.fill();g.fillStyle='#a88866';g.fillRect(604+i*12,y+30,452-i*24,5);
    g.fillStyle='#ff6fa3';for(let k=0;k<12;k++){g.beginPath();g.arc(625+i*12+k*(410-i*24)/11,y+16+Math.sin(k*3+i)*6,5,0,TAU);g.fill()}}
  // wadi pool
  g.fillStyle='#2bb3a0';g.beginPath();g.ellipse(2865,690,70,40,.3,0,TAU);g.fill();g.fillStyle='#6fd6c4';g.beginPath();g.ellipse(2850,680,40,18,.3,0,TAU);g.fill();
  g.strokeStyle='#3f8a3a';g.lineWidth=4;for(let k=0;k<7;k++){const a=k/7*TAU;g.beginPath();g.moveTo(2865+Math.cos(a)*74,690+Math.sin(a)*44);g.lineTo(2865+Math.cos(a)*90,690+Math.sin(a)*54-8);g.stroke()}
  // frankincense trees
  for(const[x,y,s]of FRANK){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(90,50,20,.2)';g.beginPath();g.ellipse(10,12,44,24,0,0,TAU);g.fill();
    g.strokeStyle='#9c8f82';g.lineWidth=6;g.lineCap='round';for(let k=0;k<5;k++){const a=k*1.3;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(Math.cos(a)*18,Math.sin(a)*18-10,Math.cos(a)*34,Math.sin(a)*30);g.stroke()}
    g.fillStyle='#5f9a3c';for(let k=0;k<5;k++){const a=k*1.3;for(let j=0;j<3;j++){g.beginPath();g.arc(Math.cos(a)*34+Math.cos(j*2)*7,Math.sin(a)*30+Math.sin(j*2)*7,6,0,TAU);g.fill()}}
    g.fillStyle='#f3e6c4';g.beginPath();g.arc(-3,2,3,0,TAU);g.arc(4,-3,2.5,0,TAU);g.fill();g.restore()}
  // pottery workshop
  g.fillStyle='#c98f4a';g.beginPath();g.roundRect(1760,1150,180,110,14);g.fill();
  g.fillStyle='#8a5a2e';g.beginPath();g.arc(1905,1165,30,0,TAU);g.fill();g.fillStyle='#5a3420';g.beginPath();g.arc(1905,1165,12,0,TAU);g.fill();
  g.save();g.translate(1800,1200);g.rotate(now*3);g.fillStyle='#7a6a5a';g.beginPath();g.arc(0,0,18,0,TAU);g.fill();g.fillStyle='#b5653a';g.beginPath();g.arc(0,0,10,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(12,-2,5,4);g.restore();
  for(const[x,y,r]of[[1850,1235,14],[1880,1240,10],[1830,1170,12],[1940,1230,16]]){g.fillStyle='#b5653a';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.fillStyle='#7a3a1e';g.beginPath();g.arc(x,y,r*.45,0,TAU);g.fill()}
  // silversmith
  g.fillStyle='rgba(90,50,20,.22)';g.fillRect(3088,1448,140,96);g.fillStyle='#e9e2d4';g.fillRect(3080,1440,140,96);for(let k=0;k<7;k++){g.fillStyle=k%2?'#0e7f86':'#fff';g.fillRect(3080+k*20,1440,20,30)}
  g.fillStyle='#5a3420';g.fillRect(3095,1485,110,40);
  for(const x of[3115,3150,3185]){g.strokeStyle='#e6e9ec';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(x,1492);g.lineTo(x,1508);g.quadraticCurveTo(x,1520,x+10,1516);g.stroke();g.fillStyle='#f2b632';g.beginPath();g.arc(x,1490,4,0,TAU);g.fill()}
  // Bedouin camp
  tent(1420,2560,150,90);tent(1620,2640,120,74);
  g.fillStyle='#b4232c';g.fillRect(1440,2640,110,60);g.strokeStyle='#f2a516';g.lineWidth=3;g.strokeRect(1448,2648,94,44);
  g.fillStyle='#6b5a4a';g.beginPath();g.arc(1560,2560,22,0,TAU);g.fill();const fl=1+Math.sin(now*12)*.15;g.fillStyle='#ff8a1f';g.beginPath();g.arc(1560,2560,13*fl,0,TAU);g.fill();g.fillStyle='#ffd25a';g.beginPath();g.arc(1560,2560,7*fl,0,TAU);g.fill();
  // beach and sea
  const bg=g.createLinearGradient(SEA-260,0,SEA,0);bg.addColorStop(0,'rgba(247,224,168,0)');bg.addColorStop(1,'#f7e3ae');g.fillStyle=bg;g.fillRect(SEA-260,-400,260,EH+800);
  g.beginPath();g.moveTo(SEA,-400);for(let y=-400;y<=EH+400;y+=40)g.lineTo(SEA+Math.sin(y/90+now)*10,y);g.lineTo(EW+800,EH+400);g.lineTo(EW+800,-400);g.closePath();
  const sg=g.createLinearGradient(SEA,0,EW+400,0);sg.addColorStop(0,'#49c1d6');sg.addColorStop(1,'#16618c');g.fillStyle=sg;g.fill();
  g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=4;g.beginPath();for(let y=-400;y<=EH+400;y+=40){const x=SEA+14+Math.sin(y/90+now)*10;y===-400?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=3;for(let i=0;i<40;i++){const x=SEA+80+(i*137)%600,y=(i*311)%EH+Math.sin(now+i)*8;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+15,y-6,x+30,y);g.stroke()}
  // dhow harbour
  g.fillStyle='rgba(30,40,50,.2)';g.fillRect(3530,894,420,34);g.fillStyle='#9a6a3a';g.fillRect(3520,880,420,30);g.strokeStyle='#7a4f28';g.lineWidth=2;for(let x=3520;x<3940;x+=18){g.beginPath();g.moveTo(x,880);g.lineTo(x,910);g.stroke()}
  for(const[x,y,a]of[[3830,815,.1],[3870,995,-.08],[4010,900,.05]]){g.save();g.translate(x,y+Math.sin(now*1.5+x)*3);g.rotate(a);
    g.fillStyle='rgba(10,40,60,.25)';g.beginPath();g.ellipse(6,8,82,24,0,0,TAU);g.fill();
    g.fillStyle='#8a5328';g.beginPath();g.moveTo(-80,-16);g.quadraticCurveTo(10,-30,86,0);g.quadraticCurveTo(10,30,-80,16);g.closePath();g.fill();
    g.fillStyle='#c48a52';g.beginPath();g.moveTo(-70,-10);g.quadraticCurveTo(10,-20,70,0);g.quadraticCurveTo(10,20,-70,10);g.closePath();g.fill();
    g.fillStyle='#fdf8ec';g.beginPath();g.moveTo(-30,-6);g.quadraticCurveTo(10,-46,50,-8);g.closePath();g.fill();g.fillStyle='#5a3420';g.beginPath();g.arc(8,0,5,0,TAU);g.fill();g.restore()}
  // turtle beach
  const turtle=(x,y,s,a)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.fillStyle='#4f7a3a';for(const[fx,fy]of[[10,-14],[10,14],[-12,-10],[-12,10]]){g.beginPath();g.ellipse(fx,fy,8,4,fx>0?(fy<0?-.6:.6):(fy<0?.6:-.6),0,TAU);g.fill()}
    g.beginPath();g.arc(20,0,6,0,TAU);g.fill();g.fillStyle='#6b5a2e';g.beginPath();g.ellipse(0,0,18,14,0,0,TAU);g.fill();g.strokeStyle='#a7914f';g.lineWidth=1.6;g.beginPath();g.moveTo(-10,0);g.lineTo(10,0);g.moveTo(0,-11);g.lineTo(0,11);g.stroke();g.restore()};
  for(const[x,y]of[[3450,2330],[3420,2470],[3500,2560]]){g.fillStyle='#e8cd92';g.beginPath();g.arc(x,y,22,0,TAU);g.fill();g.fillStyle='#fffbe8';for(let k=0;k<4;k++){g.beginPath();g.arc(x-6+(k%2)*12,y-5+(k>>1)*10,4,0,TAU);g.fill()}}
  turtle(3600,2280,2,-.2);turtle(3560,2520,2,.3);
  for(const b of BABY){const f=(now*.08+b.o)%1;turtle(3480+f*300,b.y+Math.sin(now*4+b.o*9)*3,.8,0)}
}
/* Camels and people seen from above are pictures of the 3D models (sprites2d.js), coloured here for each team or owner. */
const SPR=globalThis.NajmSprites,sheets={};
for(const k in SPR)for(const q of['img','tint']){const im=new Image();im.onload=()=>{SPR[k][q+'I']=im};im.src=SPR[k][q]}
function sheet(kind,color){
  const key=kind+color;if(sheets[key])return sheets[key];const d=SPR[kind];if(!d.imgI||!d.tintI)return null;
  const mk=f=>{const c=document.createElement('canvas');c.width=d.imgI.width;c.height=d.imgI.height;f(c.getContext('2d'),c);return c};
  const paint=mk((x,c)=>{x.drawImage(d.tintI,0,0);x.globalCompositeOperation='source-in';x.fillStyle=color;x.fillRect(0,0,c.width,c.height)});
  return sheets[key]=mk((x,c)=>{if(color==='shadow'){x.drawImage(d.imgI,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#5a3214';x.fillRect(0,0,c.width,c.height);return}
    x.drawImage(d.imgI,0,0);x.globalCompositeOperation='multiply';x.drawImage(paint,0,0);x.globalCompositeOperation='destination-in';x.drawImage(d.imgI,0,0)})}
function sprite(kind,color,i){const im=sheet(kind,color);if(!im)return;const d=SPR[kind],w=d.w*d.px,h=d.h*d.px;g.drawImage(im,i%d.cols*w,Math.floor(i/d.cols)*h,w,h,d.mid-d.w/2,-d.h/2,d.w,d.h)}
function drawCamel(c){
  const kind=c.rider||'farm',turns=c.ph/TAU,f=n=>Math.floor((turns%1+1)%1*n)%n,v=c.rider?c.v:0,i=v<14?0:v<210?1+Math.floor(((turns*2.4)%1+1)%1*8)%8:9+f(12);   // standing, pace, gallop
  const up=c.h||0,big=1.12*(1+up/170);g.save();g.translate(c.x+7+up*.5,c.y+9+up*.7);g.rotate(c.a);g.scale(1.12,1.12);g.globalAlpha*=.3;sprite(kind,'shadow',i);g.restore();
  g.save();g.translate(c.x,c.y-up*.55);g.rotate(c.a);g.scale(big,big);sprite(kind,c.color||'#ffffff',i);g.restore()}
function pill(x,y,txt,bg,fg,size=14){if(x>0&&x<VW&&y>0&&y<VH)drawn.add(txt);g.font=`700 ${size}px 'Baloo Bhaijaan 2',system-ui,sans-serif`;const w=g.measureText(txt).width+16;g.fillStyle=bg;g.beginPath();g.roundRect(x-w/2,y-size*.85,w,size*1.6,size*.8);g.fill();g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,x,y);return w}
/* The names and bubbles drawn on the canvas, for screen readers and IU's language check: exactly what the last picture shows. */
const drawn=new Set();let drawnText='';
function labels(){const s=[...drawn].join(' \u00b7 ');if(s===drawnText)return;drawnText=s;if(s){cv.setAttribute('role','img');cv.setAttribute('aria-label',s)}else{cv.removeAttribute('role');cv.removeAttribute('aria-label')}
  cv.toggleAttribute('data-iu-i18n',new Set(s.match(/\p{L}{2,}/gu)).size>1)}
function render(){drawn.clear();draw();labels()}
function draw(){
  if(!REC&&cv.width!==Math.round(cv.clientWidth*dpr))resize();
  g.setTransform(dpr,0,0,dpr,0,0);
  if(in3d()){g.clearRect(0,0,VW,VH);if(gfx.v3.draw(frameDt)){drawMini();return}failed3d=true;applyView();toast(()=>t('no3d'))}
  const base=clamp(Math.min(VW,VH)/720,.55,1.35);let z=base*(mode==='attract'?.8:mode==='explore'?.95:1)*(mode==='race'&&player?1-.14*clamp(player.v/420,0,1):1);
  if(lookout)z=Math.max(VW/EW,VH/EH)*1.05;
  const vb={x0:cam.x-VW/2/z,x1:cam.x+VW/2/z,y0:cam.y-VH/2/z,y1:cam.y+VH/2/z};
  g.save();g.translate(VW/2,VH/2);g.scale(z,z);g.translate(-cam.x,-cam.y);
  if(mode==='explore'){drawExplore(vb);drawFinds();for(const f of farm)drawCamel(f)}else{drawTrack(vb);drawDates()}
  drawDust();
  [...camels,...net.others].sort((a,b)=>a.y-b.y).forEach(drawCamel);
  g.restore();
  if(mode==='race'&&sunNow()){g.fillStyle='rgba(255,100,40,.2)';g.fillRect(0,0,VW,VH);const vg=g.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.35,VW/2,VH/2,Math.max(VW,VH)*.75);vg.addColorStop(0,'rgba(80,10,40,0)');vg.addColorStop(1,'rgba(80,10,40,.38)');g.fillStyle=vg;g.fillRect(0,0,VW,VH)}
  const scr=(x,y)=>[(x-cam.x)*z+VW/2,(y-cam.y)*z+VH/2];
  if(mode==='explore'){for(const p of PLACES){const[sx,sy]=scr(p.x,p.y-p.r*.55);if(sx<-80||sx>VW+80||sy<-40||sy>VH+40)continue;const got=S.cards.includes(p.id);pill(sx,sy,(got?'\u2605 ':'')+PT[L_()][p.id][0],got?'rgba(14,127,134,.92)':'rgba(58,20,16,.85)','#fff',15)}}
  const used=[];
  if(mode!=='attract')for(const c of [...camels].sort((a,b)=>(b.isP?1:0)-(a.isP?1:0))){const[sx,sy]=scr(c.x,c.y);
    if(mode==='race'&&!used.some(([ux,uy])=>Math.abs(ux-sx)<70&&Math.abs(uy-sy)<26)){used.push([sx,sy]);const[tx,bg]=tag(c);pill(sx,sy-40*z,short(tx),bg,'#fff',c.isP?15:13)}
    if(c.isP&&mode==='race'){g.fillStyle='#d4202c';g.beginPath();g.moveTo(sx-7,sy-40*z+13);g.lineTo(sx+7,sy-40*z+13);g.lineTo(sx,sy-40*z+21);g.fill()}
    if(c.bub){const by=sy-70*z;pill(sx,by,c.bub.txt,'#fff','#d4202c',18)}}
  if(mode==='explore')for(const c of net.others){const[sx,sy]=scr(c.x,c.y);pill(sx,sy-40*z,short(c.name),c.color,'#fff',14);if(c.bub)pill(sx,sy-70*z,c.bub.txt,'#fff','#d4202c',18)}
  drawMini();
}
function drawMini(){
  if(mode==='attract'||$('hud').hidden)return;const w=mm.width,h=mm.height;mg.setTransform(1,0,0,1,0,0);mg.clearRect(0,0,w,h);
  if(mode==='race'){const s=Math.min((w-28)/(T.x1-T.x0+W),(h-24)/(T.y1-T.y0+W));mg.setTransform(s,0,0,s,w/2-(T.x0+T.x1)/2*s,h/2-(T.y0+T.y1)/2*s);mg.lineJoin='round';mg.strokeStyle='#f7dba6';mg.lineWidth=W*.8;mg.stroke(T.paths.c);
    for(const c of camels){mg.fillStyle=c.team!=null?TEAMC[c.team]:c.isP?'#d4202c':'#fff';mg.beginPath();mg.arc(c.x,c.y,c.isP?95:65,0,TAU);mg.fill();if(c.isP){mg.strokeStyle='#fff';mg.lineWidth=30;mg.stroke()}}}
  else{const s=Math.min((w-16)/EW,(h-16)/EH);mg.setTransform(s,0,0,s,(w-EW*s)/2,(h-EH*s)/2);mg.fillStyle='#efc172';mg.fillRect(0,0,EW,EH);mg.fillStyle='#a5876a';mg.fillRect(0,0,EW,260);mg.fillStyle='#2f9cc4';mg.fillRect(SEA,0,EW-SEA,EH);
    for(const p of PLACES){mg.fillStyle=S.cards.includes(p.id)?'#0e7f86':'#3a1410';mg.beginPath();mg.arc(p.x,p.y,70,0,TAU);mg.fill()}
    for(const c of net.others){mg.fillStyle=c.color;mg.beginPath();mg.arc(c.x,c.y,75,0,TAU);mg.fill()}
    mg.fillStyle='#d4202c';mg.beginPath();mg.arc(player.x,player.y,90,0,TAU);mg.fill();mg.strokeStyle='#fff';mg.lineWidth=30;mg.stroke()}
}
function updHud(){
  $('hTeam').hidden=!(mode==='race'&&race.team);
  if(mode==='race'){const ord=standings();const p=ord.indexOf(player);$('hPos').textContent=t('posFmt',{p:ORD[L_()][p],n:num(8)});$('hLap').textContent=t('lapFmt',{a:num(clamp(Math.floor(player.prog/P)+1,1,LAPS)),b:num(LAPS)});
    if(race.team){const s=teamScore(ord);$('hTeam').innerHTML=[0,1].map(i=>`<span class="tm${i}">${TEAMMARK[i]} ${num(s[i])}</span>`).join('')}}
  else if(mode==='explore'){$('hPos').textContent=t('exploreHud');$('hLap').textContent=inFort?huntText():t('cardsHud',{a:num(S.cards.length),b:num(PLACES.length)})}
  if(player){$('spd').textContent=t('kmh',{n:num(Math.round(player.v*40/300))});const f=$('mFill');f.style.width=(player.stam/player.st.smax*100)+'%';f.classList.toggle('boost',player.boostT>0)}
}
function standings(){return race.order?race.order.map(i=>camels[i]):[...camels].sort((a,b)=>(a.fin!=null&&b.fin!=null)?a.fin-b.fin:(a.fin!=null?-1:b.fin!=null?1:b.prog-a.prog))}

/* ---------- loop ---------- */
let last=clock(),frameDt=0;
function loop(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;frameDt=dt;pollPad();
  const inp=readInput();
  // an online race goes on for the others while this player looks at the pause screen; it stops only without a connection
  tick(dt,inp);
  if(net.onFrame)net.onFrame(dt);
  render();requestAnimationFrame(loop)}
function tick(dt,inp){const online=mode==='race'&&race.net;
  if(online?!race.hold:!paused){
    if(mode==='race'||mode==='attract')updRace(dt,online&&paused?{thr:0,brk:true,steer:0,target:null,boost:false,act:false}:inp);else if(mode==='explore')updExplore(dt,inp);
    dust(dt);
    let tx,ty;
    if(mode==='attract'){const lead=camels.reduce((a,b)=>b.prog>a.prog?b:a);tx=lead.x;ty=lead.y}
    else if(lookout){tx=EW/2;ty=EH/2}
    else{tx=player.x+Math.cos(player.a)*player.v*.35;ty=player.y+Math.sin(player.a)*player.v*.35}
    const k=Math.min(1,dt*4);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k;
    updHud()}}

/* ---------- UI ---------- */
const screens=['lang','age','blocked','menu','setup','team','shop','set','confirm','res','pause','card'];
let prevScreen='menu';
const START={lang:'[data-lang="auto"]',age:'#bAge',menu:'#bRace',setup:'#bGo',team:'#tSolo',res:'#bAgain',pause:'#bResume',card:'#bCardClose',shop:'[data-back]',set:'[data-back]',confirm:'#bResetNo'};
function show(name){cur=name||'';screens.forEach(s=>$('s-'+s).classList.toggle('on',s===name));
  const playing=(mode==='race'||mode==='explore');
  document.documentElement.dataset.iuPlaying=playing&&!name?'true':'false'; // active play time for IU Arena
  $('shade').classList.toggle('off',!name||(playing&&!name));
  $('hud').hidden=!playing||['menu','shop','set','confirm','res'].includes(name);
  $('touch').hidden=!(playing&&!name&&isTouch);$('tAct').style.display=mode==='explore'?'':'none';
  if(mode==='explore')showPrompt();else $('prompt').hidden=true;if($('bAtlasHud'))$('bAtlasHud').hidden=mode!=='explore'||!!name;
  if(name==='menu')renderMenu();if(name==='setup')renderSetup();if(name==='team')renderTeam();if(name==='shop')renderShop();if(name==='set')renderSet();
  document.querySelectorAll('[data-iu-start]').forEach(e=>e.removeAttribute('data-iu-start'));
  const sc=name&&START[name]&&$('s-'+name).querySelector(START[name]);if(sc)sc.setAttribute('data-iu-start','');
  if(name){const b=document.querySelector('.screen.on button:not(:disabled)');const ua=navigator.userActivation;if(b&&!isTouch&&(!ua||ua.isActive))setTimeout(()=>b.focus({preventScroll:true}),30)}}
function applyLang(){const l=L_();document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('freeIn').placeholder=t('freePh');$('freeIn').setAttribute('aria-label',t('freePh'));$('bPause').setAttribute('aria-label',t('paused'));
  document.querySelectorAll('[data-lang="auto"],[data-setlang="auto"]').forEach(b=>b.textContent=t('auto'));
  document.querySelectorAll('[data-setlang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.setlang===choice));
  buildAge();applyView();if($('ageErr').textContent)$('ageErr').textContent=t('ageErrFull');
  if(cur==='menu')renderMenu();if(cur==='shop')renderShop();if(cur==='set')renderSet();if(cur==='setup')renderSetup();if(cur==='card')openCard(cardPlace);if(drawResults)drawResults();
  if(player&&mode!=='attract')updHud();if(race.goTxt)$('cd').textContent=t('go');else if(race.state==='cd'&&race.cd>.6&&$('cd').textContent)$('cd').textContent=race.lastCd=num(Math.ceil(race.cd-.6));
  $('com').textContent=say1(comM);$('toast').textContent=say1(toastM);
  if(mode==='explore')showPrompt();if(net.onLang)net.onLang()}
function buildAge(){const v=$('dA').value;$('dA').innerHTML='<option value="">\u2014</option>'+Array.from({length:99},(_,i)=>`<option value="${i+1}"${v===String(i+1)?' selected':''}>${num(i+1)}</option>`).join('')}
function renderMenu(){$('cPts').innerHTML='';const b=document.createElement('b');b.textContent=t('ptsFmt',{n:num(S.points),count:S.points});$('cPts').append(b);$('cCards').textContent=t('cardsFmt',{a:num(S.cards.length),b:num(PLACES.length)})}
function renderShop(){$('shopPts').textContent=t('ptsFmt',{n:num(S.points),count:S.points});
  $('shopGrid').innerHTML=UPS.map(k=>{const lv=S.up[k],c=upCost(lv),mx=lv>=10;return`<div class="up"><h3>${t('up_'+k)}</h3><p>${t('ud_'+k)}</p><div class="pips">${Array.from({length:10},(_,i)=>`<i class="${i<lv?'on':''}"></i>`).join('')}</div><p>${t('lvlFmt',{n:num(lv)})}</p><button class="btn" data-up="${k}" ${mx||S.points<c?'disabled':''}>${mx?t('maxed'):t('buyFmt',{c:num(c)})}</button></div>`}).join('')}
function renderSet(){document.querySelectorAll('[data-diff]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.diff===S.diff));
  const a=age();$('chatInfo').textContent=a>=10?t('chatFree',{a:num(a)}):t('chatKid',{a:num(a)})}
let toastT=0,toastM='';function toast(m){const e=$('toast');toastM=m;toastAt=clock();e.textContent=say1(m);e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1500)}
function drawPreview(id){const cv2=$('trkPrev'),c2=cv2.getContext('2d'),t2=buildTrack(id),w=cv2.width,h=cv2.height;c2.setTransform(1,0,0,1,0,0);c2.clearRect(0,0,w,h);
  const sc=Math.min((w-40)/(t2.x1-t2.x0+W),(h-30)/(t2.y1-t2.y0+W));c2.setTransform(sc,0,0,sc,w/2-(t2.x0+t2.x1)/2*sc,h/2-(t2.y0+t2.y1)/2*sc);c2.lineJoin='round';
  c2.strokeStyle='#c98f4a';c2.lineWidth=W+60;c2.stroke(t2.paths.c);c2.strokeStyle='#fff6e3';c2.lineWidth=W;c2.stroke(t2.paths.c);
  const p=ptAt(t2.S0,0,t2);c2.fillStyle='#d4202c';c2.beginPath();c2.arc(p.x,p.y,90,0,TAU);c2.fill()}
function renderTeam(){document.querySelectorAll('[data-team]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.team===S.team))}
function renderSetup(){$('setupT').textContent=t(teamRace?'team':'setupTitle');$('trkSeg').innerHTML=TRACK_IDS.map(id=>`<button class="btn" data-track="${id}" aria-pressed="${id===S.track}">${t('tr_'+id)}</button>`).join('');$('trkDesc').textContent=t('td_'+S.track);drawPreview(S.track);$('lapPts').textContent=t('lapPtsFmt',{n:num(S.laps===3?POINTS3[0]:POINTS[0]),count:S.laps===3?POINTS3[0]:POINTS[0]})+(S.laps===3?(L_()==='ar'?' – ':' · ')+t('lapBonus'):'');document.querySelectorAll('[data-laps]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.laps===S.laps));document.querySelectorAll('[data-sun]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.sun==='1')===!!S.sunset))}
function backBtn(){if(cur==='setup')show(teamRace?'team':'menu');else if(cur==='team')show('menu');else if(cur==='shop'||cur==='set')show(prevScreen==='res'?'res':'menu');else if(cur==='confirm')show('set');else if(cur==='card')closeCard();else if(cur==='online')show('menu');else if(cur==='atlas'||cur==='chapter')globalThis.NajmAtlas.back()}

function startRace(){LAPS=clamp(S.laps|0,1,3);$('com').classList.remove('on');mode='race';setupRace(false,teamRace?{}:null);paused=false;$('cd').textContent='';earlyPress=false;show('');cam.x=player.x;cam.y=player.y;beep(1,.01)}
// an online team race (team.js): the room gives the track, laps, time of day and both teams
function startNetRace(o){LAPS=clamp(o.laps|0,1,3);$('com').classList.remove('on');mode='race';setupRace(false,o);paused=false;$('cd').textContent='';earlyPress=false;show('');cam.x=player.x;cam.y=player.y;beep(1,.01)}
function backdrop(name){$('com').classList.remove('on');mode='attract';setupRace(true);paused=false;$('cd').textContent='';nearPlace=nearSpot=null;lookout=inFort=false;$('prompt').hidden=true;show(name)}
function startExplore(){parts=[];mode='explore';setupExplore();paused=false;nearPlace=nearSpot=null;lookout=inFort=false;show('');cam.x=player.x;cam.y=player.y}
function toMenu(){if(net.onMenu)net.onMenu();backdrop('menu')}
function pauseGame(){paused=true;show('pause')}
function resumeGame(){paused=false;show('')}
function showResults(){
  const ord=standings(),place=ord.indexOf(player),score=race.team?teamScore(ord):null,won=score&&score[player.team]>score[1-player.team],earned=ptsFor(place)+(won?TEAMBONUS:0);S.points+=earned;save();
  const fact=Math.floor(Math.random()*RACEFACTS.en.length);chatLines=[];
  drawResults=()=>{$('resTitle').textContent=score?(won?t('teamYou'):t('teamLose',{t:t('tm'+(1-player.team))})):place===0?t('resWin'):t('resFmt',{p:ORD[L_()][place]});
  $('resEarn').textContent=(score?t('teamRes',{p:ORD[L_()][place]})+': ':'')+t('earnFmt',{n:num(ptsFor(place)),count:ptsFor(place)})+(won?' '+t('bonusFmt',{n:num(TEAMBONUS)}):'');
  $('resTeams').hidden=!score;if(score)$('resTeams').innerHTML=[0,1].map(i=>`<div class="tm${i}"><b>${TEAMMARK[i]} ${t('tm'+i)}</b><strong>${num(score[i])}</strong></div>`).join('');
  $('thP').textContent=t(score?'thTeam':'thPts');$('bAgain').textContent=t(race.net?'toRoom':'again');
  const tb=$('resBody');tb.innerHTML='';ord.forEach((c,i)=>{const tr=document.createElement('tr');if(c.isP)tr.className='me';[ORD[L_()][i],score?tag(c)[0]:cname(c),num(score?TEAMPTS[i]:ptsFor(i))].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.append(td)});if(score)tr.children[1].style.color=TEAMC[c.team];tb.append(tr)});
  $('resFact').textContent=RACEFACTS[L_()][fact];drawChat();$('phr').innerHTML=PHRASES[L_()].map((p,i)=>`<button class="btn ghost" data-ph="${i}">${p}</button>`).join('')};drawResults();
  $('freeRow').style.display=age()>=10&&!race.net?'flex':'none'; // rooms: friendly phrases only
  prevScreen='res';show('res');
  if(!race.net)setTimeout(()=>{const w=ord[0];if(!w.isP)chatMsg(()=>cname(w),()=>PHRASES[L_()][2],false);else chatMsg(()=>cname(ord[1]),()=>PHRASES[L_()][1],false)},700);
}
let drawResults=null,chatLines=[];
function drawChat(){$('chatLog').innerHTML='';chatLines.forEach(l=>chatLine(...l))}
function chatMsg(who,txt,mine){chatLines.push([who,txt,mine]);chatLine(who,txt,mine)}
function chatLine(who,txt,mine){const d=document.createElement('div');if(mine)d.className='mine';const b=document.createElement('b');b.textContent=say1(who)+': ';d.append(b,document.createTextNode(say1(txt)));$('chatLog').append(d);$('chatLog').scrollTop=1e6}
function cpuReply(){const others=camels.filter(c=>!c.isP);const c=others[Math.floor(Math.random()*others.length)];const i=Math.floor(Math.random()*PHRASES.en.length);setTimeout(()=>chatMsg(()=>cname(c),()=>PHRASES[L_()][i],false),800)}
let cardPlace=null;
const credit=id=>WHERE[L_()][id]+' \u00b7 '+t('photoBy',{by:'\u2068'+PHOTO[id][0]+'\u2069',lic:'\u2068'+PHOTO[id][1]+'\u2069'});
function openCard(p){cardPlace=p;paused=true;const[n,f]=PT[L_()][p.id];$('cardName').textContent=n;$('cardFact').textContent=f;document.querySelectorAll('#cardPic img').forEach(i=>{i.hidden=i.id!=='ph-'+p.id;if(!i.hidden)i.alt=n});$('cardBy').textContent=credit(p.id);const got=S.cards.includes(p.id);const b=$('bCollect');b.textContent=got?t('collected'):t('collectFmt');b.disabled=got;$('bRaceNow').style.display=p.id==='track'?'':'none';show('card')}
function closeCard(){paused=false;show('')}

// the same five buttons on the first screen, age, menu, pause and settings; each language is written in itself
function langRow(root){root.querySelectorAll('[data-langs]').forEach(e=>{const first=e.dataset.langs==='lang';e.textContent='';for(const c of['auto',...CODES]){const b=document.createElement('button');b.className='btn';b.dataset[first?'lang':'setlang']=c;if(c!=='auto')b.lang=c;b.textContent=LNAME[c];
  b.onclick=()=>{setLang(c);if(first)show('age')};e.append(b)}})}
langRow(document);
document.querySelectorAll('[data-diff]').forEach(b=>b.onclick=()=>{S.diff=b.dataset.diff;save();renderSet()});
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));$('bView').onclick=()=>{toggleView();$('bView').blur()};
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=backBtn);
$('bAge').onclick=()=>{const a=+$('dA').value;const e=$('ageErr');
  if(!a){e.textContent=t('ageErrFull');return}
  e.textContent='';S.ageSet={a,t:Date.now()};S.dob=null;save();route()};
$('bRace').onclick=()=>{teamRace=false;show('setup')};$('bTeam').onclick=()=>show('team');$('tSolo').onclick=()=>{teamRace=true;show('setup')};
document.querySelectorAll('[data-team]').forEach(b=>b.onclick=()=>{S.team=+b.dataset.team;save();renderTeam()});
$('bGo').onclick=startRace;
$('trkSeg').onclick=e=>{const b=e.target.closest('[data-track]');if(!b)return;S.track=b.dataset.track;save();renderSetup();const nb=document.querySelector(`[data-track="${S.track}"]`);if(nb&&!isTouch)nb.focus()};
document.querySelectorAll('[data-laps]').forEach(b=>b.onclick=()=>{S.laps=+b.dataset.laps;save();renderSetup()});
document.querySelectorAll('[data-sun]').forEach(b=>b.onclick=()=>{S.sunset=b.dataset.sun==='1';save();renderSetup()});$('bExplore').onclick=startExplore;
$('bShop').onclick=()=>{prevScreen='menu';show('shop')};$('bSet').onclick=()=>{prevScreen='menu';show('set')};
$('bShop2').onclick=()=>{prevScreen='res';show('shop')};
$('shopGrid').onclick=e=>{const b=e.target.closest('[data-up]');if(!b)return;const k=b.dataset.up,c=upCost(S.up[k]);if(S.points>=c&&S.up[k]<10){S.points-=c;S.up[k]++;save();renderShop();beep(660,.12);const nb=document.querySelector(`[data-up="${k}"]`);if(nb&&!nb.disabled&&!isTouch)nb.focus()}};
$('bReset').onclick=()=>show('confirm');$('bResetNo').onclick=()=>show('set');
$('bResetYes').onclick=()=>{S.points=0;S.cards=[];S.atlas=[];S.finds=[];UPS.forEach(k=>S.up[k]=0);save();show('set')};
$('bAgain').onclick=()=>race.net&&net.again?net.again():startRace();$('bMenu2').onclick=toMenu;
$('bPause').onclick=pauseGame;$('bResume').onclick=resumeGame;$('bQuit').onclick=toMenu;
$('phr').onclick=e=>{const b=e.target.closest('[data-ph]');if(!b)return;if(race.net){if(!net.say||!net.say(+b.dataset.ph))return}else cpuReply();const ph=+b.dataset.ph;chatMsg(()=>t('you'),()=>PHRASES[L_()][ph],true)};
const sendFree=()=>{const v=$('freeIn').value.trim();if(!v||age()<10)return;chatMsg(()=>t('you'),v,true);$('freeIn').value='';cpuReply()};
$('bSend').onclick=sendFree;$('freeIn').addEventListener('keydown',e=>{if(e.key==='Enter')sendFree()});
$('bPrompt').onclick=act;
$('bCollect').onclick=()=>{if(cardPlace&&!S.cards.includes(cardPlace.id)){S.cards.push(cardPlace.id);S.points+=20;save();beep(880,.15);toast(()=>'+'+num(20));openCard(cardPlace)}};
$('bCardClose').onclick=closeCard;$('bRaceNow').onclick=()=>{teamRace=false;startRace()};

function route(){applyLang();if(!chosen)return show('lang');if(!S.dob&&!S.ageSet)return show('age');if(age()<7)return show('blocked');toMenu()}

let bootDone;const bootP=new Promise(r=>bootDone=r);
async function boot(d){await load(d);window.claude?.hot?.snapshot?.(()=>({save:S}));resize();setupRace(true);const l=camels[0];cam.x=l.x;cam.y=l.y;route();bootDone();if(REC)return;requestAnimationFrame(t=>{last=t;loop(t)})}
globalThis.NajmGame={REC,clock,save,credit,SPOTS,FINDS,WHO,KEEP,FX,FY,pause(v){paused=v},get lookout(){return lookout},net,t,L_,fill,dict,num,age,toast,show,screens,startExplore,toMenu,makeCamel,COLORS,beep,isTouch,bootP,get player(){return player},get mode(){return mode},get cur(){return cur},
  // for view3d.js: read-only access to what the game draws
  air,jump,langRow,startNetRace,backdrop,chatMsg,renderSetup,tag,sunNow,near,TRACK_IDS,PHRASES,TEAMGRID,TEAMC,TEAMMARK,bubble,short,
  FORT,gfx,cname,ptAt,calm,pill,g,PLACES,PT,W,EW,EH,SEA,WADI,FALAJ,EPALMS,DUNES,RED,FRANK,BABY,TPALMS,CROWD,OBST,WALLS,buildTrack,
  get S(){return S},get T(){return T},get S0(){return S0},get SAND(){return SAND},get DATES(){return DATES},get camels(){return camels},get farm(){return farm},get cars(){return cars},get parts(){return parts},get race(){return race},get gp(){return gp},get size(){return[VW,VH,dpr]}};
if(REC)globalThis.NajmGame.rec={           // for demo.js only
  // start a scene from the same point every time. o: explore, track, laps, sun, team, view, lv (upgrades), s (dice)
  scene(o){recMs=1e6;recSeed=o.s||1;S=fresh();S.view=o.view||'3d';S.track=o.track||'oval';S.sunset=!!o.sun;S.laps=o.laps||1;S.team=o.team||0;UPS.forEach(k=>S.up[k]=o.lv??5);comAt=toastAt=-1e9;failed3d=false;
    if(S.view==='3d'&&!(gfx.v3&&gfx.v3.start()))failed3d=true;if(o.explore)startExplore();else{teamRace=o.team!=null;startRace();race.shown=true}gfx.v3?.reset();applyView()},
  // put a camel on the track: s along it, off sideways, v speed, lap number for the distance
  put(c,s,off,v,lap=0){const p=ptAt(s,off);Object.assign(c,{x:p.x,y:p.y,a:p.a,v,ti:-1,ph:rand()*6,lane:off,amp:Math.min(1,v/140)});c.lastS=sOfC(c);c.prog=((c.lastS-S0+P/2)%P+P)%P-P/2+lap*P},
  go(t=5){race.state='run';race.t=t;race.pp=standings().indexOf(player);race.leader=standings()[0];race.lastLead=t;race.lastUp=t;race.lastTurn=t},
  tick(dt,inp){recMs+=dt*1000;tick(dt,{thr:1,brk:false,steer:0,target:null,boost:false,act:false,jump:false,...inp})},
  render(dt){frameDt=dt;render()},near,cam,standings,teamScore,turnAhead,
  get now(){return recMs},get P(){return P},get LAPS(){return LAPS},
  get banner(){const k=(clock()-comAt)/1000;return k<2.2?[say1(comM),k]:null},get toast(){const k=(clock()-toastAt)/1000;return k<1.5?[say1(toastM),k]:null}};
/* Test hooks used by IU Arena's automatic checks. They only observe the real game. */
globalThis.IUArenaTest={
  /* Opens the real pause screen (during play) or the real menu, presses the language button there and waits until it is drawn.
     Nothing is stored, so the player's own choice and progress stay as they were. Before the age is entered there is no menu
     yet; then it uses the same buttons on the age screen. */
  async setLanguage(code){await bootP;if(code!=='auto'&&!isCode(code))return'unknown language';
    if(cur==='card')$('bCardClose').click();if(mode!=='attract'&&!cur)$('bPause').click();
    if(!['menu','pause','lobby','lang','age','blocked'].includes(cur))toMenu();
    tryOut=true;try{const b=document.querySelector(`#s-${cur} [data-setlang="${code}"]`);if(b)b.click();else document.querySelector(`[data-lang="${code}"]`).click()}finally{tryOut=false}
    const frame=()=>new Promise(r=>{const e=setTimeout(r,400);requestAnimationFrame(()=>{clearTimeout(e);r()})});
    await frame();await Promise.race([document.fonts?.ready,new Promise(r=>setTimeout(r,1500))]);await frame();await frame();return document.documentElement.lang},
  async state(){await bootP;let s='screen:'+(cur||'play')+';mode:'+mode;if(in3d())s+=';view:3d';if(mode==='race')s+=';race:'+race.state+';track:'+T.id+(race.team?';team':'');if(cur==='age'&&$('ageErr').textContent)s+=';ageError';return s},
  async save(){await bootP;return await save()},
  async progress(){await bootP;return JSON.stringify({age:S.ageSet?S.ageSet.a:null,points:S.points,up:UPS.map(k=>S.up[k]).join('.'),cards:S.cards.slice().sort().join('.'),atlas:S.atlas.slice().sort().join('.'),finds:S.finds.slice().sort().join('.'),diff:S.diff,laps:S.laps,sunset:S.sunset,track:S.track,view:S.view,team:S.team})}
};
const H=window.claude?.hot;H&&H.ready?H.ready(boot):boot(window.claude?.hot?.data??{});
}
