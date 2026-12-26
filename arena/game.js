{
const $=i=>document.getElementById(i);
const cv=$('cv'),g=cv.getContext('2d'),mm=$('mm'),mg=mm.getContext('2d');
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v;
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const rint=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const angDiff=(t,a)=>{let d=(t-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};

/* ---------- text ---------- */
const TX={
en:{subtitle:'A camel racing adventure',ageTitle:'How old are you?',ageLbl:'My age',ageNote:'We use this to keep the game safe for you.',day:'Day',month:'Month',year:'Year',continue:'Continue',
ageErrFull:'Please choose your age.',ageErrBad:'That date does not exist. Please check it.',
blkTitle:'Almost ready!',blkBody:'Najm Al Sahra is for players aged 7 and up. Come back on your 7th birthday. Your camel will be waiting for you!',testReset:'Prototype testing only: start over',
race:'Race',raceSub:'Against the computer · 8 camels',explore:'Explore',exploreSub:'Ride and collect cards',shop:'Upgrades',shopSub:'Make your camel faster',online:'Online',team:'Team race',soon:'Coming soon',settings:'Settings',
proto:'Prototype: online play, team races and voices are not built yet. Progress is saved on this device.',
ptsFmt:'{n} points',cardsFmt:'{a}/{b} cards',back:'Back',yalla:'Yalla!',go:'Yalla!',greatStart:'Great start!',
posFmt:'{p} / {n}',lapFmt:'Lap {a} of {b}',you:'You',
up_speed:'Top speed',ud_speed:'Runs faster',up_start:'Quick start',ud_start:'Speeds up faster',up_stamina:'Stamina',ud_stamina:'Bigger Yalla! meter',up_recovery:'Recovery',ud_recovery:'Meter refills faster',
up_turning:'Turning',ud_turning:'Takes corners more sharply',up_sand:'Sand grip',ud_sand:'Less slowdown in deep sand',up_draft:'Draft bonus',ud_draft:'Extra push right behind other camels',up_yalla:'Yalla! boost',ud_yalla:'Stronger, longer boost',
lvlFmt:'Level {n} of 10',buyFmt:'Upgrade · {c}',maxed:'Maxed',
language:'Language',difficulty:'Difficulty',easy:'Easy',normal:'Normal',pro:'Pro',chat:'Chat',chatKid:'Age {a}: friendly phrases only. Typed messages from other players are hidden.',chatFree:'Age {a}: free chat is on.',
controls:'Controls',kb:'Keyboard',kbKeys:'W run · S slow down · A and D steer · Space Yalla! · E talk · Esc pause',pad:'Controller',padKeys:'RT or A run · LT or B slow down · stick steers · X Yalla! · Y talk · Start pause',touchName:'Touch',touchKeys:'Drag the round pad to ride · tap Yalla! to boost',
reset:'Reset progress',resetQ:'Delete all points, upgrades and cards?',resetYes:'Yes, delete',cancel:'Cancel',
resWin:'Najm Al Sahra! You won!',resFmt:'You finished {p}!',earnFmt:'+{n} upgrade points',thPlace:'Place',thCamel:'Camel',thPts:'Points',
sayTitle:'Say something',send:'Send',freePh:'Type a message',again:'Race again',menu:'Menu',paused:'Paused',resume:'Resume',quit:'Quit to menu',
factCard:'Fact card',collectFmt:'Collect card · +20',collected:'Card collected',close:'Close',raceNow:'Start a race',promptFmt:'{p} · press E',cardsHud:'Cards {a} of {b}',exploreHud:'Explore',
padOn:'Controller connected',setupTitle:'Race setup',lapsLbl:'Laps',l1:'1 lap',l2:'2 laps',l3:'3 laps',timeLbl:'Time of day',dayTime:'Daytime',sunset:'Sunset',startRace:'Start race',trackLbl:'Track',tr_oval:'Desert Oval',tr_wadi:'Wadi Bends',tr_fort:'Fort Hairpin',tr_dunes:'Dune Twister',td_oval:'Easy: two long straights and wide curves.',td_wadi:'Medium: snaking S-bends between the rocks.',td_fort:'Hard: a tight hairpin that loops around the fort.',td_dunes:'Hard: the longest track, with sharp twists through the dunes.',sharpTurn:'Sharp turn ahead!',lapPtsFmt:'1st place wins {n} points',lapBonus:'Bonus points for 3 laps!',dates:'Dates!',lead:'{n} is in the lead!',youLead:'You are in the lead!',finalLap:'Final lap!',posUp:'Up to {p}!',wins:'The win goes to {n}!',youWin:'You win! Mabrook!',wrong:'Wrong way!',kmh:'{n} km/h'},
ar:{subtitle:'مغامرة سباق الهجن',ageTitle:'كم عمرك؟',ageLbl:'عمري',ageNote:'نستخدم هذا لنجعل اللعبة آمنة لك.',day:'اليوم',month:'الشهر',year:'السنة',continue:'متابعة',
ageErrFull:'اختر عمرك.',ageErrBad:'هذا التاريخ غير صحيح، تأكد منه.',
blkTitle:'اقتربت كثيرًا!',blkBody:'لعبة نجم الصحراء للاعبين من عمر ٧ سنوات فما فوق. عُد في عيد ميلادك السابع، وسيكون جملك بانتظارك!',testReset:'للتجربة فقط: البدء من جديد',
race:'سباق',raceSub:'ضد الكمبيوتر – ٨ هجن',explore:'استكشاف',exploreSub:'تجوّل واجمع البطاقات',shop:'التطويرات',shopSub:'اجعل جملك أسرع',online:'عبر الإنترنت',team:'سباق الفرق',soon:'قريبًا',settings:'الإعدادات',
proto:'نموذج أولي: اللعب عبر الإنترنت وسباقات الفرق والأصوات لم تُبنَ بعد. يُحفظ تقدّمك على هذا الجهاز.',
ptsFmt:'{n} نقطة',cardsFmt:'{a} من {b} بطاقات',back:'رجوع',yalla:'يلا!',go:'يلا!',greatStart:'انطلاقة رائعة!',
posFmt:'المركز {p} من {n}',lapFmt:'اللفة {a} من {b}',you:'أنت',
up_speed:'السرعة القصوى',ud_speed:'يركض أسرع',up_start:'انطلاقة سريعة',ud_start:'يتسارع بسرعة أكبر',up_stamina:'التحمّل',ud_stamina:'عدّاد «يلا!» أكبر',up_recovery:'استعادة الطاقة',ud_recovery:'يمتلئ العدّاد أسرع',
up_turning:'الانعطاف',ud_turning:'ينعطف في المنحنيات بسهولة',up_sand:'الثبات على الرمل',ud_sand:'يتباطأ أقل في الرمل العميق',up_draft:'الركض خلف المنافس',ud_draft:'دفعة إضافية خلف الهجن الأخرى',up_yalla:'دفعة «يلا!»',ud_yalla:'دفعة أقوى وأطول',
lvlFmt:'المستوى {n} من ١٠',buyFmt:'طوّر – {c}',maxed:'مكتمل',
language:'اللغة',difficulty:'الصعوبة',easy:'سهل',normal:'عادي',pro:'محترف',chat:'الدردشة',chatKid:'العمر {a}: عبارات ودّية فقط. رسائل اللاعبين المكتوبة مخفية.',chatFree:'العمر {a}: الدردشة الحرة مفعّلة.',
controls:'التحكم',kb:'لوحة المفاتيح',kbKeys:'W للركض – S للإبطاء – A و D للتوجيه – المسافة لـ«يلا!» – E للتفاعل – Esc للإيقاف',pad:'وحدة التحكم',padKeys:'RT أو A للركض – LT أو B للإبطاء – العصا للتوجيه – X لـ«يلا!» – Y للتفاعل – Start للإيقاف',touchName:'اللمس',touchKeys:'اسحب الدائرة للتحرك – اضغط «يلا!» للدفعة',
reset:'مسح التقدّم',resetQ:'هل تريد حذف كل النقاط والتطويرات والبطاقات؟',resetYes:'نعم، احذف',cancel:'إلغاء',
resWin:'نجم الصحراء! لقد فزت!',resFmt:'أنهيت في المركز {p}!',earnFmt:'+{n} نقطة تطوير',thPlace:'المركز',thCamel:'الجمل',thPts:'النقاط',
sayTitle:'قل شيئًا',send:'إرسال',freePh:'اكتب رسالة',again:'سباق جديد',menu:'القائمة',paused:'إيقاف مؤقت',resume:'متابعة',quit:'العودة للقائمة',
factCard:'بطاقة معلومة',collectFmt:'اجمع البطاقة – +٢٠',collected:'تم جمع البطاقة',close:'إغلاق',raceNow:'ابدأ سباقًا',promptFmt:'{p} – اضغط E',cardsHud:'البطاقات {a} من {b}',exploreHud:'استكشاف',
padOn:'تم توصيل وحدة التحكم',setupTitle:'إعداد السباق',lapsLbl:'عدد اللفات',l1:'لفة واحدة',l2:'لفتان',l3:'٣ لفات',timeLbl:'وقت السباق',dayTime:'نهار',sunset:'غروب',startRace:'ابدأ السباق',trackLbl:'المضمار',tr_oval:'المضمار البيضاوي',tr_wadi:'منعطفات الوادي',tr_fort:'منعطف الحصن',tr_dunes:'دوّامة الكثبان',td_oval:'سهل: خطّان مستقيمان طويلان ومنحنيات واسعة.',td_wadi:'متوسط: منعطفات متعرجة بين الصخور.',td_fort:'صعب: منعطف حاد يلتف حول الحصن.',td_dunes:'صعب: أطول مضمار بمنعطفات حادة بين الكثبان.',sharpTurn:'منعطف حاد أمامك!',lapPtsFmt:'المركز الأول يربح {n} نقطة',lapBonus:'نقاط إضافية لسباق ٣ لفات!',dates:'تمر!',lead:'{n} في المقدمة!',youLead:'أنت في المقدمة!',finalLap:'اللفة الأخيرة!',posUp:'تقدّمت إلى المركز {p}!',wins:'الفوز لـ{n}!',youWin:'فزت! مبروك!',wrong:'الاتجاه خاطئ!',kmh:'{n} كم/س'}};
const ORD={en:['1st','2nd','3rd','4th','5th','6th','7th','8th'],ar:['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن']};
const MONTHS={en:['January','February','March','April','May','June','July','August','September','October','November','December'],ar:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']};
const NAMES={en:['Barq','Reeh','Sahm','Najma','Ghazal','Shaheen','Sarab','Shams'],ar:['برق','ريح','سهم','نجمة','غزال','شاهين','سراب','شمس']};
const PHRASES={en:['Yalla!','Mabrook!','Good race!','Again?'],ar:['يلا!','مبروك!','سباق رائع!','مرة ثانية؟']};
const RACEFACTS={en:['Racing camels are called hajeen in Arabic.','A racing camel can run at about 40 km/h for a long time, and even faster in a short sprint.','In real races, small robot jockeys ride the camels. Owners steer them by remote control while driving beside the track, just like the white cars in this race.','Camel racing was added to UNESCO\u2019s cultural heritage list in 2020, nominated by Oman and the UAE together.','When the star Suhail rises in late August, people in the Gulf know the hottest days of summer are ending.','Everyone says \u201cMabrook!\u201d to the winner. It means \u201cCongratulations!\u201d'],
ar:['تُسمّى جمال السباق «الهجن».','يستطيع جمل السباق الركض بسرعة نحو ٤٠ كم في الساعة لمسافة طويلة، وأسرع من ذلك في الانطلاقات القصيرة.','في السباقات الحقيقية يركب الهجنَ راكبون آليون صغار، ويتحكم بهم المُلّاك عن بُعد وهم يقودون سياراتهم بجانب المضمار، مثل السيارات البيضاء في هذا السباق.','سُجّل سباق الهجن في قائمة اليونسكو للتراث الثقافي عام ٢٠٢٠ بترشيح مشترك من عُمان والإمارات.','عندما يطلع نجم سهيل في أواخر أغسطس، يعرف أهل الخليج أن أشد أيام الصيف حرارة بدأت تنتهي.','يقول الجميع «مبروك!» للفائز.']};
const PLACES=[{id:'track',x:2700,y:2050,r:210},{id:'oasis',x:1300,y:1060,r:230},{id:'falaj',x:1560,y:640,r:170},{id:'fort',x:2200,y:700,r:250},{id:'souq',x:2300,y:1420,r:220},{id:'majlis',x:1700,y:1650,r:190},{id:'falcon',x:900,y:1650,r:170},{id:'farm',x:650,y:720,r:240},{id:'dunes',x:600,y:2030,r:230},{id:'dhow',x:3540,y:900,r:220},{id:'turtles',x:3540,y:2400,r:230},{id:'frank',x:330,y:1260,r:220},{id:'camp',x:1520,y:2620,r:240},{id:'roses',x:830,y:400,r:200},{id:'pottery',x:1850,y:1200,r:170},{id:'wadi',x:2860,y:690,r:190},{id:'silver',x:3150,y:1500,r:180}];
const PT={en:{
track:['Racetrack','Camel racing was added to UNESCO\u2019s cultural heritage list in 2020, nominated by Oman and the UAE together. Today small robot jockeys ride the racing camels.'],
oasis:['Oasis','In an oasis, water from under the ground lets date palms grow in the middle of the desert. Dates are a favourite food in Oman, and camels love them too.'],
falaj:['Falaj','A falaj is a channel that carries water to villages and farms. Some in Oman are more than 1,000 years old, and five of them are UNESCO World Heritage sites.'],
fort:['Fort','Oman has hundreds of forts and castles. Bahla Fort was the first place in Oman added to UNESCO\u2019s World Heritage list, in 1987.'],
souq:['Souq','A souq is a traditional market. In Omani souqs you can find frankincense, silver, spices and sweet Omani halwa.'],
majlis:['Majlis','A majlis is where family and guests sit together to talk. Guests are welcomed with Omani coffee, called kahwa, and dates.'],
falcon:['Falcons','Falcons have amazing eyesight. People in Arabia have trained falcons for thousands of years, and falconry is on UNESCO\u2019s cultural heritage list.'],
farm:['Camel farm','Racing camels train every morning. A camel\u2019s hump stores fat, not water. The fat gives it energy when food is hard to find.'],
dunes:['Dunes','Camels are made for the desert: wide feet that do not sink in sand, two rows of eyelashes, and nostrils they can close in a sandstorm.'],
dhow:['Dhow harbour','Omani sailors built wooden ships called dhows and sailed them as far as East Africa, India and China. The town of Sur is famous for building them.'],
turtles:['Turtle beach','Green turtles come to the beaches of Ras al Jinz in Oman to lay their eggs in the sand. When the babies hatch, they race to the sea.'],
frank:['Frankincense trees','Frankincense is a sweet-smelling resin from trees that grow in Dhofar, in southern Oman. The Land of Frankincense is a UNESCO World Heritage site.'],
camp:['Bedouin camp','The Bedouin are desert people who have travelled with their camels for hundreds of years. In the Sharqiya Sands, families still welcome visitors to their camps.'],
roses:['Rose terraces','On Jebel Akhdar, the Green Mountain, farmers grow roses on terraces cut into the mountainside. The petals are made into rose water.'],
pottery:['Pottery workshop','Bahla is famous for its pottery. Potters shape clay on a spinning wheel to make jars that keep water cool.'],
wadi:['Wadi','A wadi is a valley that is dry most of the year. After rain, water rushes through it, and some wadis have green pools all year round.'],
silver:['Silversmith','The khanjar is a curved silver dagger that Omani men wear on special occasions. It appears on Oman\u2019s flag and national emblem.']},
ar:{
track:['ميدان السباق','سُجّل سباق الهجن في قائمة اليونسكو للتراث الثقافي عام ٢٠٢٠ بترشيح مشترك من عُمان والإمارات. واليوم يركب هجن السباق راكبون آليون صغار.'],
oasis:['الواحة','في الواحة يسمح الماء الموجود تحت الأرض بنمو النخيل وسط الصحراء. التمر من أحب الأطعمة في عُمان، والجمال تحبه أيضًا.'],
falaj:['الفلج','الفلج قناة تنقل الماء إلى القرى والمزارع. بعض الأفلاج في عُمان عمرها أكثر من ١٠٠٠ سنة، وخمسة منها مسجلة في قائمة اليونسكو للتراث العالمي.'],
fort:['الحصن','في عُمان مئات الحصون والقلاع. كان حصن بهلاء أول موقع عُماني يُسجَّل في قائمة اليونسكو للتراث العالمي عام ١٩٨٧.'],
souq:['السوق','السوق مكان تقليدي للبيع والشراء. في أسواق عُمان تجد اللبان والفضة والبهارات والحلوى العُمانية.'],
majlis:['المجلس','المجلس مكان يجلس فيه الأهل والضيوف للحديث. يُستقبَل الضيوف بالقهوة العُمانية والتمر.'],
falcon:['الصقور','للصقر بصر حاد جدًا. درّب الناس في الجزيرة العربية الصقور منذ آلاف السنين، والصقارة مسجلة في قائمة اليونسكو للتراث الثقافي.'],
farm:['عزبة الهجن','تتدرّب هجن السباق كل صباح. سنام الجمل يخزّن الدهون وليس الماء، وتمنحه هذه الدهون الطاقة عندما يصعب العثور على الطعام.'],
dunes:['الكثبان','الجمل مخلوق للصحراء: أقدام عريضة لا تغوص في الرمل، وصفّان من الرموش، وأنف يستطيع إغلاقه في العواصف الرملية.'],
dhow:['ميناء السفن','بنى البحّارة العُمانيون سفنًا خشبية، وأبحروا بها إلى شرق أفريقيا والهند والصين. ومدينة صور مشهورة بصناعة هذه السفن.'],
turtles:['شاطئ السلاحف','تأتي السلاحف الخضراء إلى شواطئ رأس الجنز في عُمان لتضع بيضها في الرمل، وعندما تفقس الصغار تسابق نحو البحر.'],
frank:['أشجار اللبان','اللبان مادة عطرية تُستخرج من أشجار تنمو في ظفار جنوب عُمان. و«أرض اللبان» مسجلة في قائمة اليونسكو للتراث العالمي.'],
camp:['مخيم البدو','البدو أهل الصحراء، تنقّلوا مع جمالهم منذ مئات السنين. وفي رمال الشرقية ما زالت العائلات ترحّب بالزوار في مخيماتها.'],
roses:['مدرجات الورد','في الجبل الأخضر يزرع المزارعون الورد في مدرجات منحوتة في الجبل، ويصنعون من بتلاته ماء الورد.'],
pottery:['ورشة الفخار','تشتهر بهلاء بصناعة الفخار. يشكّل الفخّاري الطين على عجلة دوّارة ليصنع جِرارًا تحفظ الماء باردًا.'],
wadi:['الوادي','الوادي مجرى يكون جافًا معظم أيام السنة، وبعد المطر يندفع فيه الماء. وفي بعض الأودية برك خضراء طوال العام.'],
silver:['صائغ الفضة','الخنجر العُماني خنجر فضي منحني يلبسه الرجال في المناسبات. ويظهر على علم عُمان وشعارها الوطني.']}};
const UPS=['speed','start','stamina','recovery','turning','sand','draft','yalla'];
const POINTS=[100,75,50,25,10,10,10,10],POINTS3=[150,110,75,40,15,15,15,15];
const ptsFor=i=>(LAPS===3?POINTS3:POINTS)[i];
const COLORS=['#d4202c','#0e7f86','#f2a516','#6a3fb5','#1f8a3b','#e5508a','#2b5fd9','#ff7a1a','#7a4a2a'];
const DIFF={easy:.86,normal:.97,pro:1.05};
const upCost=lv=>40+30*lv;

/* ---------- save ---------- */
const DEF={lang:null,dob:null,ageSet:null,points:0,up:{},cards:[],diff:'normal',laps:2,sunset:false,track:'oval',rev:0};
let S;
/* Progress: IU Arena storage when the game runs on Arena (key progress.v1),
   otherwise the original browser save (localStorage key najm-v1), then memory. */
const iu=globalThis.IUArena,memory=new Map(),KEY=iu?'progress.v1':'najm-v1';
function rawRead(k){if(iu)return iu.storage.getItem(k);try{const v=localStorage.getItem(k);if(v!=null)return v}catch(e){}return memory.get(k)}
let saveWait=[],lastRev=null;
if(iu&&typeof iu.on==='function')iu.on('saved',e=>{lastRev=e&&e.rev;const w=saveWait;saveWait=[];w.forEach(f=>f('saved:'+lastRev))});
const isInt=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
function fresh(){const c=Object.assign({},DEF,{up:{},cards:[]});UPS.forEach(k=>c.up[k]=0);return c}
function sanitize(o){const c=fresh();if(!o||typeof o!=='object'||Array.isArray(o))return c;
  if(o.v!==undefined&&o.v!==1)return c;
  if(o.lang==='en'||o.lang==='ar')c.lang=o.lang;
  if(o.ageSet&&isInt(o.ageSet.a,1,99)&&typeof o.ageSet.t==='number'&&o.ageSet.t>0&&o.ageSet.t<=Date.now()+864e5)c.ageSet={a:o.ageSet.a,t:o.ageSet.t};
  if(o.dob&&isInt(o.dob.d,1,31)&&isInt(o.dob.m,1,12)&&isInt(o.dob.y,1900,new Date().getFullYear()))c.dob={d:o.dob.d,m:o.dob.m,y:o.dob.y};
  if(isInt(o.points,0,1e7))c.points=o.points;
  if(o.up&&typeof o.up==='object')UPS.forEach(k=>{if(isInt(o.up[k],0,10))c.up[k]=o.up[k]});
  if(Array.isArray(o.cards))c.cards=[...new Set(o.cards.filter(id=>typeof id==='string'&&PLACES.some(p=>p.id===id)))];
  if(['easy','normal','pro'].includes(o.diff))c.diff=o.diff;
  if(isInt(o.laps,1,3))c.laps=o.laps;
  c.sunset=o.sunset===true;if(TRACK_IDS.includes(o.track))c.track=o.track;if(isInt(o.rev,0,1e9))c.rev=o.rev;return c}
async function load(d){let o=null;
  if(d&&d.save)o=d.save;
  else{try{const r=await rawRead(KEY);o=typeof r==='string'?JSON.parse(r):null}catch(e){o=null}}
  S=sanitize(o);base=copyState(S)}
/* Another window or device may have saved newer progress since this one loaded ("stale tab").
   Instead of overwriting it, keep its progress and add only what changed here since then. */
let base=null;const copyState=o=>JSON.parse(JSON.stringify(o));
function readStored(){try{const r=rawRead(KEY);if(typeof r!=='string')return null;return sanitize(JSON.parse(r))}catch(e){return null}}
function merged(st){const m=copyState(st),b=base||fresh();
  for(const k of['lang','ageSet','dob','diff','laps','sunset','track'])if(JSON.stringify(S[k])!==JSON.stringify(b[k]))m[k]=copyState(S[k]);
  const added=S.cards.filter(c=>!b.cards.includes(c)),removed=b.cards.filter(c=>!S.cards.includes(c));
  const twice=added.filter(c=>st.cards.includes(c)).length; // a card collected in both windows pays only once
  m.cards=[...new Set([...st.cards,...added])].filter(c=>!removed.includes(c));
  m.points=clamp(st.points+(S.points-b.points)-20*twice,0,1e7);
  UPS.forEach(k=>m.up[k]=clamp(st.up[k]+(S.up[k]-b.up[k]),0,10));return m}
function save(){const st=readStored();
  if(st&&base&&st.rev>base.rev){const m=merged(st);for(const k of Object.keys(S))delete S[k];Object.assign(S,m)}
  S.rev=Math.max(S.rev,st?st.rev:0,base?base.rev:0)+1;base=copyState(S);
  const data=JSON.stringify(Object.assign({v:1},S));
  if(iu)return new Promise(res=>{saveWait.push(res);try{Promise.resolve(iu.storage.setItem(KEY,data)).catch(()=>res('error'))}catch(e){res('error')}setTimeout(()=>res('pending'),5000)});
  try{localStorage.setItem(KEY,data);return Promise.resolve('local')}catch(e){memory.set(KEY,data);return Promise.resolve('memory')}}
const L_=()=>S.lang||'en';
const num=n=>L_()==='ar'?Number(n).toLocaleString('ar-OM'):String(n);
function t(k,v){let s=(TX[L_()][k]??TX.en[k]??k);if(v)for(const x in v)s=s.replace('{'+x+'}',v[x]);return s}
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
    if(nearD(x,y)<W/2+(k==='dune'?230:170)||Math.hypot(x-g0.x,y-g0.y)<650||(d.fort&&Math.hypot(x-d.fort[0],y-d.fort[1])<280))continue;t.deco.push({k,x,y,s:.7+rnd()*.5,r:rnd()*6});got++}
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
EPALMS.push([2500,1900,1],[2900,1900,.9],[400,1500,.9],[1100,1400,.8],[2000,1100,.85],[1900,2100,1]);
const DUNES=[];for(let i=0;i<9;i++)DUNES.push([250+rnd()*800,1820+rnd()*500,70+rnd()*80,rnd()*.6-.3]);
const OBST=[{x:1300,y:1060,r:125},{x:2200,y:700,r:175},{x:1700,y:1640,r:95},{x:900,y:1650,r:30},{x:1420,y:2560,r:70},{x:1620,y:2640,r:60},{x:1905,y:1165,r:32}];
const RED=[];for(let i=0;i<14;i++)RED.push([1000+rnd()*1300,2480+rnd()*480,70+rnd()*90,rnd()*.6-.3]);
const FRANK=[[230,1180,1],[380,1150,.8],[300,1320,.9],[450,1290,1.1],[180,1350,.85],[420,1420,.9]];
const BABY=[0,1,2,3,4].map(i=>({y:2330+i*35,o:i*.21}));

/* ---------- camels ---------- */
function stats(lv){return{top:300*(1+.035*lv.speed),acc:150*(1+.1*lv.start),turn:2.3*(1+.06*lv.turning),smax:100+12*lv.stamina,regen:9*(1+.12*lv.recovery),bm:1.3+.02*lv.yalla,bd:1.2+.1*lv.yalla,sand:Math.min(.9,.58+.03*lv.sand),draft:.05+.012*lv.draft}}
function makeCamel(o){const c=Object.assign({x:0,y:0,a:0,v:0,prog:0,lastS:0,boostT:0,ph:Math.random()*6,amp:0,bub:null,wallCd:0,fin:null,mult:1,lane:0},o);c.st=stats(c.lv);c.stam=c.st.smax;return c}
const cname=c=>c.isP?t('you'):NAMES[L_()][c.nameI];

let mode='attract',camels=[],player=null,race={},cars=[],farm=[],cam={x:0,y:0},paused=false,cur='';
/* Hooks for the optional online module of the website version. Unused when it is not loaded. */
const net={others:[],onFrame:null,onMenu:null,onLang:null};
const COST=40;

function setupRace(attract){
  setTrack(S.track);camels=[];player=null;seed=(Date.now()%99991)+1;
  const avg=UPS.reduce((s,k)=>s+S.up[k],0)/UPS.length;
  const pSlot=attract?-1:5;let ni=0;
  for(let i=0;i<8;i++){const row=i>>2,lane=[-78,-26,26,78][i&3];const p=ptAt(S0-70-row*80,lane);let c;
    if(i===pSlot){c=makeCamel({isP:true,lv:{...S.up},color:COLORS[0],rider:'human'});player=c}
    else{const base=attract?rint(0,5):clamp(Math.round(avg)+rint(-1,1),0,10);const lv={};UPS.forEach(k=>lv[k]=clamp(base+rint(-1,1),0,10));
      c=makeCamel({lv,color:COLORS[ni+1],nameI:ni,rider:'robot',skill:.97+rnd()*.06,lane:(rnd()-.5)*120});ni++}
    c.x=p.x;c.y=p.y;c.a=p.a;c.ti=-1;c.lastS=sOfC(c);c.prog=((c.lastS-S0+P/2)%P+P)%P-P/2;camels.push(c)}
  cars=[0,1,2].map(k=>({s:S0-260-k*90,k}));
  race={state:attract?'run':'cd',t:0,cd:3.6,fin:0,shown:false,early:-9,lastCd:'',leader:null,lastLead:-9,pp:null,lastUp:0,fl:false,won:false,ww:0,lastWW:-9};DATES.forEach(d=>{d.on=true;d.t=0});parts=[];
}
function setupExplore(){
  camels=[];player=makeCamel({isP:true,lv:{...S.up},color:COLORS[0],rider:'human',explore:true});player.x=1500;player.y=1330;player.a=-Math.PI/2;camels.push(player);
  farm=[[590,680,.4,2],[720,770,2.6,4],[560,800,-1.2,6],[1500,2720,-.3,8],[1700,2540,2.2,3]].map(([x,y,a,ci])=>makeCamel({x,y,a,color:COLORS[ci],rider:null,lv:S.up}));
}

/* ---------- input ---------- */
const keys=new Set();let edge={boost:0,act:0};const joy={x:0,y:0,m:0,id:null};
const gpPrev={};let gpIdx=null,earlyPress=false;
addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  if(e.repeat&&!['KeyW','KeyA','KeyS','KeyD'].includes(e.code))return;
  keys.add(e.code);
  const playing=(mode==='race'||mode==='explore')&&!cur;
  if(playing&&['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
  if(e.code==='Space')edge.boost=1;
  if(e.code==='KeyE'||e.code==='Enter'&&playing)edge.act=1;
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
$('tAct').addEventListener('pointerdown',e=>{e.preventDefault();edge.act=1});
const isTouch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
if(isTouch)document.body.classList.add('has-touch');
addEventListener('gamepadconnected',e=>{gpIdx=e.gamepad.index;toast(t('padOn'))});
addEventListener('gamepaddisconnected',()=>{gpIdx=null});
let gp={thr:0,brk:false,steer:0};
function pollPad(){
  gp={thr:0,brk:false,steer:0};let pads=[];try{pads=navigator.getGamepads?navigator.getGamepads()||[]:[]}catch(e){pads=[]}let p=null;
  for(const x of pads)if(x){p=x;break}
  if(!p)return;
  const b=i=>p.buttons[i]?p.buttons[i].value>.3||p.buttons[i].pressed:false;
  const ax=Math.abs(p.axes[0])>.2?p.axes[0]:0,ay=Math.abs(p.axes[1])>.5?p.axes[1]:0;
  gp.thr=Math.max(p.buttons[7]?p.buttons[7].value:0,b(0)?1:0);gp.brk=b(6)||b(1);gp.steer=ax+(b(15)?1:0)-(b(14)?1:0);
  const press=i=>{const now=b(i),was=gpPrev[i];gpPrev[i]=now;return now&&!was};
  const up=press(12)||(ay<0&&!gpPrev.ay),down=press(13)||(ay>0&&!gpPrev.ay);gpPrev.ay=ay!==0;
  const A=press(0),B=press(1),X=press(2),Y=press(3),St=press(9);
  if(cur){ // menu navigation
    const btns=[...document.querySelectorAll('.screen.on button:not(:disabled)')];
    if(up||down){let i=btns.indexOf(document.activeElement);i=i<0?0:(i+(down?1:-1)+btns.length)%btns.length;btns[i]&&btns[i].focus()}
    if(A&&document.activeElement&&btns.includes(document.activeElement))document.activeElement.click();
    if(B)backBtn();if(St&&cur==='pause')resumeGame();
  }else{if(X)edge.boost=1;if(Y)edge.act=1;if(St)pauseGame()}
}
function readInput(){
  let thr=0,brk=false,steer=0,target=null;
  if(keys.has('KeyW')||keys.has('ArrowUp'))thr=1;
  if(keys.has('KeyS')||keys.has('ArrowDown'))brk=true;
  if(keys.has('KeyA')||keys.has('ArrowLeft'))steer-=1;
  if(keys.has('KeyD')||keys.has('ArrowRight'))steer+=1;
  thr=Math.max(thr,gp.thr);brk=brk||gp.brk;steer=clamp(steer+gp.steer,-1,1);
  if(joy.m>.15){target=Math.atan2(joy.y,joy.x);thr=Math.max(thr,Math.min(1,joy.m*1.35))}
  const r={thr,brk,steer,target,boost:!!edge.boost,act:!!edge.act};edge.boost=edge.act=0;return r}

/* ---------- audio ---------- */
let ac=null;
function beep(f,d){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;o.type='triangle';v.gain.setValueAtTime(.12,ac.currentTime);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}

/* ---------- simulation ---------- */
function bubble(c,txt){c.bub={txt,t:1.6}}
function drafting(c){for(const o of camels){if(o===c)continue;const dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy);if(d>22&&d<100&&Math.abs(angDiff(Math.atan2(dy,dx),c.a))<.35)return true}return false}
function rails(c){const r=near(c.x,c.y,c.ti),lim=W/2-14;c.ti=r.i;
  if(Math.abs(r.off)>lim){const p=ptAt(r.s,Math.sign(r.off)*lim);c.x=p.x;c.y=p.y;if(c.wallCd<=0){c.v*=.82;c.wallCd=.4}c.a+=angDiff(p.a,c.a)*.25}}
function step(c,k,dt,track){
  const st=c.st;
  if(k.target!=null)c.a+=clamp(angDiff(k.target,c.a),-st.turn*dt,st.turn*dt);
  if(k.steer)c.a+=k.steer*st.turn*dt;
  if(track&&c.isP&&S.diff==='easy'&&!k.steer&&k.target==null){const p=ptAt(sOfC(c)+150,0);c.a+=clamp(angDiff(Math.atan2(p.y-c.y,p.x-c.x),c.a),-1*dt,1*dt)}
  if(k.boost&&c.stam>=COST&&c.boostT<=0){c.stam-=COST;c.boostT=st.bd;bubble(c,PHRASES[L_()][0])}
  c.boostT-=dt;if(c.boostT<=0)c.stam=Math.min(st.smax,c.stam+st.regen*dt);
  let top=st.top*c.mult*(c.explore?.85:1);
  if(c.boostT>0)top*=st.bm;
  if(track&&inSand(c))top*=st.sand;
  if(track&&drafting(c))top*=1+st.draft;
  const tg=top*k.thr;
  if(k.brk)c.v=Math.max(0,c.v-330*dt);else if(c.v<tg)c.v=Math.min(tg,c.v+st.acc*dt*(c.boostT>0?2.2:1));else c.v=Math.max(tg,c.v-150*dt);
  c.x+=Math.cos(c.a)*c.v*dt;c.y+=Math.sin(c.a)*c.v*dt;
  c.amp=Math.min(1,c.v/140);c.ph+=c.v*dt*.055;
  if(track)rails(c);
  c.wallCd-=dt;if(c.bub){c.bub.t-=dt;if(c.bub.t<=0)c.bub=null}
}
function ai(c){
  const s=sOfC(c),p=ptAt(s+170,c.lane*(.6+.4*Math.sin(race.t*.3+c.ph)));
  let rub=1;
  if(player&&!c.fin&&race.state!=='cd'){const d=c.prog-player.prog;if(d<-380)rub=1.07;else if(d>520)rub=S.diff==='easy'?.9:S.diff==='normal'?.96:1}
  c.mult=(c.skill||1)*(player?DIFF[S.diff]:1)*rub;
  const da=turnAhead(s,60,320),straight=da<.25,thr=da>.7?Math.max(.6,1-(da-.7)*.45):1;
  return{thr,brk:false,steer:0,target:Math.atan2(p.y-c.y,p.x-c.x),boost:straight&&c.stam>=c.st.smax*.95&&Math.random()<.012}
}
function separate(){for(let i=0;i<camels.length;i++)for(let j=i+1;j<camels.length;j++){const a=camels[i],b=camels[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>0&&d<32){const p=(32-d)/2,nx=dx/d,ny=dy/d;a.x-=nx*p;a.y-=ny*p;b.x+=nx*p;b.y+=ny*p}}}
function updRace(dt,inp){
  if(race.state==='cd'){
    race.cd-=dt;const n=Math.ceil(race.cd-.6);const txt=n>0?num(n):'';
    if(txt!==race.lastCd){race.lastCd=txt;$('cd').textContent=txt;if(txt)beep(440,.18)}
    if(inp.thr>0&&race.cd<.95)earlyPress=true;else if(inp.thr===0)earlyPress=false;
    if(race.cd<=.6){race.state='run';$('cd').textContent=t('go');beep(880,.35);setTimeout(()=>{if(race.state!=='cd')$('cd').textContent=''},800);
      if(earlyPress&&player){player.boostT=.9;toast(t('greatStart'))}}
    for(const c of camels){c.amp=0}
    return}
  race.t+=dt;
  for(const c of camels){
    let k;
    if(c.isP&&!c.fin)k=inp;
    else if(c.isP){const p=ptAt(sOfC(c)+150,0);k={thr:.45,brk:false,steer:0,target:Math.atan2(p.y-c.y,p.x-c.x),boost:false}}
    else k=ai(c);
    step(c,k,dt,true)}
  separate();
  for(const c of camels){const s=sOfC(c);let ds=s-c.lastS;if(ds<-P/2)ds+=P;if(ds>P/2)ds-=P;c.prog+=ds;c.lastS=s;c.ds=ds;
    if(mode==='race'&&!c.fin&&c.prog>=LAPS*P)c.fin=race.t}
  for(const d of DATES){if(!d.on){d.t-=dt;if(d.t<=0)d.on=true;continue}
    for(const c of camels)if(Math.hypot(c.x-d.x,c.y-d.y)<30){d.on=false;d.t=7;c.stam=Math.min(c.st.smax,c.stam+c.st.smax*.4);if(c.isP){bubble(c,t('dates'));beep(990,.1)}break}}
  if(mode==='race')commentary(dt);
  // cars follow the leaders on the outer road
  const ord=[...camels].sort((a,b)=>b.prog-a.prog);
  cars.forEach(car=>{const tgt=ord[car.k]?ord[car.k].lastS-30*car.k:car.s;let d=tgt-car.s;if(d<-P/2)d+=P;if(d>P/2)d-=P;car.s+=d*Math.min(1,dt*2)});
  if(mode==='race'&&player.fin&&race.state==='run'){race.state='done';race.fin=0}
  if(race.state==='done'){race.fin+=dt;if(race.fin>1.6&&!race.shown){race.shown=true;showResults()}}
}
function commentary(dt){
  if(T.theme!=='oval'&&!player.fin&&race.t-(race.lastTurn||-9)>6&&turnAhead(player.lastS,250,520)>1.2){race.lastTurn=race.t;com(t('sharpTurn'))}
  const ord=standings(),lead=ord[0],p=ord.indexOf(player);
  if(!race.won){const f=ord[0].fin!=null?ord[0]:null;if(f){race.won=true;com(f.isP?t('youWin'):t('wins',{n:cname(f)}));cheer()}}
  if(!race.won&&race.t>3&&lead!==race.leader&&race.t-race.lastLead>3){race.lastLead=race.t;race.leader=lead;com(lead.isP?t('youLead'):t('lead',{n:cname(lead)}))}
  if(LAPS>1&&!race.fl&&player.prog>=(LAPS-1)*P&&!player.fin){race.fl=true;com(t('finalLap'));beep(660,.25)}
  if(race.pp!=null&&p<race.pp&&race.t>4&&!player.fin&&race.t-race.lastUp>1.2){race.lastUp=race.t;toast(t('posUp',{p:ORD[L_()][p]}))}
  race.pp=p;
  if(!player.fin&&player.v>40&&player.ds<0)race.ww+=dt;else race.ww=0;
  if(race.ww>.8&&race.t-race.lastWW>2.5){race.lastWW=race.t;com(t('wrong'))}
}
let comT=0;function com(m){const e=$('com');e.textContent=m;e.classList.add('on');clearTimeout(comT);comT=setTimeout(()=>e.classList.remove('on'),2200)}
function cheer(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const n=Math.floor(ac.sampleRate*1.6),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);
  const src=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();f.type='bandpass';f.frequency.value=1100;f.Q.value=.5;v.gain.value=.3;src.buffer=b;src.connect(f).connect(v).connect(ac.destination);src.start()}catch(e){}}
let parts=[];const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function dust(dt){if(!calm)for(const c of camels){if(c.v>110&&parts.length<360&&Math.random()<c.v/300*dt*38)parts.push({x:c.x-Math.cos(c.a)*26+(Math.random()-.5)*14,y:c.y-Math.sin(c.a)*26+(Math.random()-.5)*14,vx:-Math.cos(c.a)*30+(Math.random()-.5)*30,vy:-Math.sin(c.a)*30+(Math.random()-.5)*30,l:0,m:.6+Math.random()*.5,r:5+Math.random()*6})}
  for(const p of parts){p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*14}parts=parts.filter(p=>p.l<p.m)}
function drawDust(){for(const p of parts){g.fillStyle=`rgba(214,168,104,${((1-p.l/p.m)*.5).toFixed(3)})`;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}}
function drawDates(){const now=performance.now()/1000;for(const d of DATES){if(!d.on)continue;const k=1+Math.sin(now*4+d.x)*.08;g.save();g.translate(d.x,d.y);g.scale(k,k);
  g.fillStyle='rgba(90,50,20,.25)';g.beginPath();g.ellipse(4,6,18,9,0,0,TAU);g.fill();g.fillStyle='#3fa34a';g.beginPath();g.ellipse(0,0,20,8,.5,0,TAU);g.fill();
  for(const[x,y]of[[-6,-2],[4,-5],[2,5]]){g.fillStyle='#6b2f14';g.beginPath();g.ellipse(x,y,6,8.5,.3,0,TAU);g.fill();g.fillStyle='rgba(255,220,180,.6)';g.beginPath();g.ellipse(x-2,y-3,1.8,3,.3,0,TAU);g.fill()}g.restore()}}
let nearPlace=null;
function updExplore(dt,inp){
  step(player,inp,dt,false);
  player.x=clamp(player.x,60,SEA-70);player.y=clamp(player.y,330,EH-60);
  for(const o of OBST){const dx=player.x-o.x,dy=player.y-o.y,d=Math.hypot(dx,dy);if(d<o.r+18){const k=(o.r+18)/(d||1);player.x=o.x+dx*k;player.y=o.y+dy*k;player.v*=.9}}
  for(const f of farm){f.ph+=dt*.4}
  let best=null,bd=1e9;for(const p of PLACES){const d=Math.hypot(player.x-p.x,player.y-p.y);if(d<p.r&&d<bd){bd=d;best=p}}
  if(best!==nearPlace){nearPlace=best;const pr=$('prompt');pr.hidden=!best;if(best)$('bPrompt').textContent=t('promptFmt',{p:PT[L_()][best.id][0]})}
  if(inp.act&&nearPlace)openCard(nearPlace);
}

/* ---------- drawing ---------- */
let dpr=1,VW=0,VH=0;
function resize(){dpr=Math.min(2,devicePixelRatio||1);VW=cv.clientWidth;VH=cv.clientHeight;cv.width=Math.round(VW*dpr);cv.height=Math.round(VH*dpr)}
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
function drawFort(x,y){g.save();g.translate(x,y);g.fillStyle='rgba(90,50,20,.25)';g.fillRect(-140,-130,300,300);
  g.fillStyle='#c89a6a';g.fillRect(-150,-150,300,300);g.fillStyle='#e8c99c';g.fillRect(-118,-118,236,236);
  g.fillStyle='#b5875a';for(let i=-150;i<150;i+=24){g.fillRect(i,-150,12,10);g.fillRect(i,140,12,10);g.fillRect(-150,i,10,12);g.fillRect(140,i,10,12)}
  for(const[x,y]of[[-150,-150],[150,-150],[-150,150],[150,150]]){g.fillStyle='#b5875a';g.beginPath();g.arc(x,y,50,0,TAU);g.fill();g.fillStyle='#d9b083';g.beginPath();g.arc(x,y,36,0,TAU);g.fill()}
  g.fillStyle='#5a3420';g.beginPath();g.roundRect(-26,130,52,24,8);g.fill();flag(130,-210,1.1);g.restore();}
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
   g.fillStyle='#e9e2d4';g.fillRect(-500,0,1000,110);for(const c of CROWD){g.fillStyle=c.c;g.beginPath();g.arc(c.x,c.y,5,0,TAU);g.fill()}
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
  g.beginPath();FALAJ.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b9a48a';g.lineWidth=28;g.stroke();g.strokeStyle='#3fb6d0';g.lineWidth=14;g.stroke();g.setLineDash([10,26]);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.lineDashOffset=-performance.now()/40;g.stroke();g.setLineDash([]);
  // oasis
  g.fillStyle='#8cc764';g.beginPath();g.ellipse(1300,1060,170,120,0,0,TAU);g.fill();
  const og=g.createRadialGradient(1280,1040,10,1300,1060,130);og.addColorStop(0,'#5fd0e6');og.addColorStop(1,'#1d84aa');g.fillStyle=og;g.beginPath();g.ellipse(1300,1060,125,85,0,0,TAU);g.fill();
  drawFort(2200,700);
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
  const fl=Math.sin(performance.now()/300)*.12;g.fillStyle='#7b5230';for(const s of[-1,1]){g.save();g.scale(s,1);g.rotate(fl);g.beginPath();g.moveTo(4,-4);g.quadraticCurveTo(40,-30,62,-6);g.quadraticCurveTo(40,-8,6,6);g.fill();g.restore()}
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
  const now=performance.now()/1000;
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
function drawCamel(c){
  const sw=Math.sin(c.ph),cw=Math.cos(c.ph),bob=sw*1.5*c.amp;
  g.save();g.translate(c.x,c.y);
  g.save();g.translate(7,9);g.rotate(c.a);g.fillStyle='rgba(90,50,20,.28)';g.beginPath();g.ellipse(4,0,34,13,0,0,TAU);g.fill();g.restore();
  g.rotate(c.a);
  g.strokeStyle='#8a5a2e';g.lineWidth=5;g.lineCap='round';
  for(const[lx,ly,k]of[[13,8,sw],[13,-8,-sw],[-14,8,-sw],[-14,-8,sw]]){g.beginPath();g.moveTo(lx,ly*.8);g.lineTo(lx+k*9*c.amp,ly*1.65);g.stroke()}
  g.lineWidth=3;g.beginPath();g.moveTo(-22,0);g.quadraticCurveTo(-30,cw*3,-34,cw*5*c.amp);g.stroke();
  const bg=g.createLinearGradient(0,-12,0,12);bg.addColorStop(0,'#e3b87e');bg.addColorStop(1,'#b07c45');g.fillStyle=bg;g.beginPath();g.ellipse(0,0,24,12,0,0,TAU);g.fill();
  g.strokeStyle='#c9955a';g.lineWidth=8;g.beginPath();g.moveTo(18,0);g.quadraticCurveTo(28,bob,36,bob);g.stroke();
  g.fillStyle='#6b4423';g.beginPath();g.ellipse(37,bob-5,2.5,1.6,0,0,TAU);g.ellipse(37,bob+5,2.5,1.6,0,0,TAU);g.fill();
  g.fillStyle='#c48f55';g.beginPath();g.ellipse(41,bob,8,5.5,0,0,TAU);g.fill();g.fillStyle='#8f5f33';g.beginPath();g.ellipse(47.5,bob,3,3.6,0,0,TAU);g.fill();
  const hg=g.createRadialGradient(-5,-4,1,-3,0,13);hg.addColorStop(0,'#f6d6a0');hg.addColorStop(1,'#c9955a');g.fillStyle=hg;g.beginPath();g.ellipse(-3,0,12,9,0,0,TAU);g.fill();
  if(c.rider!==undefined&&c.color){g.fillStyle=c.color;g.beginPath();g.roundRect(-13,-11.5,15,23,4);g.fill();g.fillStyle='rgba(255,255,255,.85)';g.fillRect(-13,-3,15,2);g.fillRect(-13,1,15,2);
    g.fillStyle='#fff';for(const yy of[-11,11])for(const xx of[-11,-6,-1]){g.beginPath();g.arc(xx,yy,1.6,0,TAU);g.fill()}}
  if(c.rider==='human'){g.fillStyle='#fdfaf2';g.beginPath();g.ellipse(-9,0,6,9.5,0,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-7,0,5,0,TAU);g.fill();g.fillStyle='#d4202c';for(let i=0;i<6;i++){g.beginPath();g.arc(-7+Math.cos(i)*3.2,Math.sin(i)*3.2,1,0,TAU);g.fill()}}
  else if(c.rider==='robot'){g.fillStyle='#596570';g.beginPath();g.roundRect(-12,-6,9,12,2);g.fill();g.fillStyle=c.color;g.fillRect(-11,-4,7,8);g.strokeStyle='#596570';g.lineWidth=1.5;g.beginPath();g.moveTo(-7,-6);g.lineTo(-4,-13);g.stroke();g.fillStyle='#ffd25a';g.beginPath();g.arc(-4,-13,1.8,0,TAU);g.fill()}
  g.restore()}
function pill(x,y,txt,bg,fg,size=14){g.font=`700 ${size}px 'Baloo Bhaijaan 2',system-ui,sans-serif`;const w=g.measureText(txt).width+16;g.fillStyle=bg;g.beginPath();g.roundRect(x-w/2,y-size*.85,w,size*1.6,size*.8);g.fill();g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,x,y);return w}
function render(){
  if(cv.width!==Math.round(cv.clientWidth*dpr))resize();
  g.setTransform(dpr,0,0,dpr,0,0);
  const base=clamp(Math.min(VW,VH)/720,.55,1.35);const z=base*(mode==='attract'?.8:mode==='explore'?.95:1)*(mode==='race'&&player?1-.14*clamp(player.v/420,0,1):1);
  const vb={x0:cam.x-VW/2/z,x1:cam.x+VW/2/z,y0:cam.y-VH/2/z,y1:cam.y+VH/2/z};
  g.save();g.translate(VW/2,VH/2);g.scale(z,z);g.translate(-cam.x,-cam.y);
  if(mode==='explore'){drawExplore(vb);for(const f of farm)drawCamel(f)}else{drawTrack(vb);drawDates()}
  drawDust();
  [...camels,...net.others].sort((a,b)=>a.y-b.y).forEach(drawCamel);
  g.restore();
  if(mode==='race'&&S.sunset){g.fillStyle='rgba(255,100,40,.2)';g.fillRect(0,0,VW,VH);const vg=g.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.35,VW/2,VH/2,Math.max(VW,VH)*.75);vg.addColorStop(0,'rgba(80,10,40,0)');vg.addColorStop(1,'rgba(80,10,40,.38)');g.fillStyle=vg;g.fillRect(0,0,VW,VH)}
  const scr=(x,y)=>[(x-cam.x)*z+VW/2,(y-cam.y)*z+VH/2];
  if(mode==='explore'){for(const p of PLACES){const[sx,sy]=scr(p.x,p.y-p.r*.55);if(sx<-80||sx>VW+80||sy<-40||sy>VH+40)continue;const got=S.cards.includes(p.id);pill(sx,sy,(got?'\u2605 ':'')+PT[L_()][p.id][0],got?'rgba(14,127,134,.92)':'rgba(58,20,16,.85)','#fff',15)}}
  const used=[];
  if(mode!=='attract')for(const c of [...camels].sort((a,b)=>(b.isP?1:0)-(a.isP?1:0))){const[sx,sy]=scr(c.x,c.y);
    if(mode==='race'&&!used.some(([ux,uy])=>Math.abs(ux-sx)<70&&Math.abs(uy-sy)<26)){used.push([sx,sy]);pill(sx,sy-40*z,cname(c),c.isP?'#d4202c':'rgba(58,20,16,.75)','#fff',c.isP?15:13)}
    if(c.isP&&mode==='race'){g.fillStyle='#d4202c';g.beginPath();g.moveTo(sx-7,sy-40*z+13);g.lineTo(sx+7,sy-40*z+13);g.lineTo(sx,sy-40*z+21);g.fill()}
    if(c.bub){const by=sy-70*z;pill(sx,by,c.bub.txt,'#fff','#d4202c',18)}}
  if(mode==='explore')for(const c of net.others){const[sx,sy]=scr(c.x,c.y);pill(sx,sy-40*z,c.name,c.color,'#fff',14);if(c.bub)pill(sx,sy-70*z,c.bub.txt,'#fff','#d4202c',18)}
  drawMini();
}
function drawMini(){
  if(mode==='attract'||$('hud').hidden)return;const w=mm.width,h=mm.height;mg.setTransform(1,0,0,1,0,0);mg.clearRect(0,0,w,h);
  if(mode==='race'){const s=Math.min((w-28)/(T.x1-T.x0+W),(h-24)/(T.y1-T.y0+W));mg.setTransform(s,0,0,s,w/2-(T.x0+T.x1)/2*s,h/2-(T.y0+T.y1)/2*s);mg.lineJoin='round';mg.strokeStyle='#f7dba6';mg.lineWidth=W*.8;mg.stroke(T.paths.c);
    for(const c of camels){mg.fillStyle=c.isP?'#d4202c':'#fff';mg.beginPath();mg.arc(c.x,c.y,c.isP?95:65,0,TAU);mg.fill();if(c.isP){mg.strokeStyle='#fff';mg.lineWidth=30;mg.stroke()}}}
  else{const s=Math.min((w-16)/EW,(h-16)/EH);mg.setTransform(s,0,0,s,(w-EW*s)/2,(h-EH*s)/2);mg.fillStyle='#efc172';mg.fillRect(0,0,EW,EH);mg.fillStyle='#a5876a';mg.fillRect(0,0,EW,260);mg.fillStyle='#2f9cc4';mg.fillRect(SEA,0,EW-SEA,EH);
    for(const p of PLACES){mg.fillStyle=S.cards.includes(p.id)?'#0e7f86':'#3a1410';mg.beginPath();mg.arc(p.x,p.y,70,0,TAU);mg.fill()}
    for(const c of net.others){mg.fillStyle=c.color;mg.beginPath();mg.arc(c.x,c.y,75,0,TAU);mg.fill()}
    mg.fillStyle='#d4202c';mg.beginPath();mg.arc(player.x,player.y,90,0,TAU);mg.fill();mg.strokeStyle='#fff';mg.lineWidth=30;mg.stroke()}
}
function updHud(){
  if(mode==='race'){const ord=standings();const p=ord.indexOf(player);$('hPos').textContent=t('posFmt',{p:ORD[L_()][p],n:num(8)});$('hLap').textContent=t('lapFmt',{a:num(clamp(Math.floor(player.prog/P)+1,1,LAPS)),b:num(LAPS)})}
  else if(mode==='explore'){$('hPos').textContent=t('exploreHud');$('hLap').textContent=t('cardsHud',{a:num(S.cards.length),b:num(PLACES.length)})}
  if(player){$('spd').textContent=t('kmh',{n:num(Math.round(player.v*40/300))});const f=$('mFill');f.style.width=(player.stam/player.st.smax*100)+'%';f.classList.toggle('boost',player.boostT>0)}
}
function standings(){return[...camels].sort((a,b)=>(a.fin!=null&&b.fin!=null)?a.fin-b.fin:(a.fin!=null?-1:b.fin!=null?1:b.prog-a.prog))}

/* ---------- loop ---------- */
let last=performance.now();
function loop(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;pollPad();
  const inp=readInput();
  if(!paused){
    if(mode==='race'||mode==='attract')updRace(dt,inp);else if(mode==='explore')updExplore(dt,inp);
    dust(dt);
    let tx,ty;
    if(mode==='attract'){const lead=camels.reduce((a,b)=>b.prog>a.prog?b:a);tx=lead.x;ty=lead.y}
    else{tx=player.x+Math.cos(player.a)*player.v*.35;ty=player.y+Math.sin(player.a)*player.v*.35}
    const k=Math.min(1,dt*4);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k;
    updHud()}
  if(net.onFrame)net.onFrame(dt);
  render();requestAnimationFrame(loop)}

/* ---------- UI ---------- */
const screens=['lang','age','blocked','menu','setup','shop','set','confirm','res','pause','card'];
let prevScreen='menu';
const START={lang:'[data-lang="en"]',age:'#bAge',menu:'#bRace',setup:'#bGo',res:'#bAgain',pause:'#bResume',card:'#bCardClose',shop:'[data-back]',set:'[data-back]',confirm:'#bResetNo'};
function show(name){cur=name||'';screens.forEach(s=>$('s-'+s).classList.toggle('on',s===name));
  const playing=(mode==='race'||mode==='explore');
  document.documentElement.dataset.iuPlaying=playing&&!name?'true':'false'; // active play time for IU Arena
  $('shade').classList.toggle('off',!name||(playing&&!name));
  $('hud').hidden=!playing||['menu','shop','set','confirm','res'].includes(name);
  $('touch').hidden=!(playing&&!name&&isTouch);$('tAct').style.display=mode==='explore'?'':'none';
  if(name!=='')$('prompt').hidden=true;else if(mode==='explore'&&nearPlace)$('prompt').hidden=false;
  if(name==='menu')renderMenu();if(name==='setup')renderSetup();if(name==='shop')renderShop();if(name==='set')renderSet();
  document.querySelectorAll('[data-iu-start]').forEach(e=>e.removeAttribute('data-iu-start'));
  const sc=name&&START[name]&&$('s-'+name).querySelector(START[name]);if(sc)sc.setAttribute('data-iu-start','');
  if(name){const b=document.querySelector('.screen.on button:not(:disabled)');const ua=navigator.userActivation;if(b&&!isTouch&&(!ua||ua.isActive))setTimeout(()=>b.focus({preventScroll:true}),30)}}
function applyLang(){const l=L_();document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('freeIn').placeholder=t('freePh');buildAge();
  if(cur==='menu')renderMenu();if(cur==='shop')renderShop();if(cur==='set')renderSet();
  if(nearPlace)$('bPrompt').textContent=t('promptFmt',{p:PT[l][nearPlace.id][0]});if(net.onLang)net.onLang()}
function buildAge(){const v=$('dA').value;$('dA').innerHTML='<option value="">\u2014</option>'+Array.from({length:99},(_,i)=>`<option value="${i+1}"${v===String(i+1)?' selected':''}>${num(i+1)}</option>`).join('')}
function renderMenu(){$('cPts').innerHTML='';const b=document.createElement('b');b.textContent=t('ptsFmt',{n:num(S.points)});$('cPts').append(b);$('cCards').textContent=t('cardsFmt',{a:num(S.cards.length),b:num(PLACES.length)})}
function renderShop(){$('shopPts').textContent=t('ptsFmt',{n:num(S.points)});
  $('shopGrid').innerHTML=UPS.map(k=>{const lv=S.up[k],c=upCost(lv),mx=lv>=10;return`<div class="up"><h3>${t('up_'+k)}</h3><p>${t('ud_'+k)}</p><div class="pips">${Array.from({length:10},(_,i)=>`<i class="${i<lv?'on':''}"></i>`).join('')}</div><p>${t('lvlFmt',{n:num(lv)})}</p><button class="btn" data-up="${k}" ${mx||S.points<c?'disabled':''}>${mx?t('maxed'):t('buyFmt',{c:num(c)})}</button></div>`}).join('')}
function renderSet(){document.querySelectorAll('[data-setlang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.setlang===L_()));document.querySelectorAll('[data-diff]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.diff===S.diff));
  const a=age();$('chatInfo').textContent=a>=10?t('chatFree',{a:num(a)}):t('chatKid',{a:num(a)})}
let toastT=0;function toast(m){const e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1500)}
function drawPreview(id){const cv2=$('trkPrev'),c2=cv2.getContext('2d'),t2=buildTrack(id),w=cv2.width,h=cv2.height;c2.setTransform(1,0,0,1,0,0);c2.clearRect(0,0,w,h);
  const sc=Math.min((w-40)/(t2.x1-t2.x0+W),(h-30)/(t2.y1-t2.y0+W));c2.setTransform(sc,0,0,sc,w/2-(t2.x0+t2.x1)/2*sc,h/2-(t2.y0+t2.y1)/2*sc);c2.lineJoin='round';
  c2.strokeStyle='#c98f4a';c2.lineWidth=W+60;c2.stroke(t2.paths.c);c2.strokeStyle='#fff6e3';c2.lineWidth=W;c2.stroke(t2.paths.c);
  const p=ptAt(t2.S0,0,t2);c2.fillStyle='#d4202c';c2.beginPath();c2.arc(p.x,p.y,90,0,TAU);c2.fill()}
function renderSetup(){$('trkSeg').innerHTML=TRACK_IDS.map(id=>`<button class="btn" data-track="${id}" aria-pressed="${id===S.track}">${t('tr_'+id)}</button>`).join('');$('trkDesc').textContent=t('td_'+S.track);drawPreview(S.track);$('lapPts').textContent=t('lapPtsFmt',{n:num(S.laps===3?POINTS3[0]:POINTS[0])})+(S.laps===3?(L_()==='ar'?' – ':' · ')+t('lapBonus'):'');document.querySelectorAll('[data-laps]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.laps===S.laps));document.querySelectorAll('[data-sun]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.sun==='1')===!!S.sunset))}
function backBtn(){if(cur==='setup')show('menu');else if(cur==='shop'||cur==='set')show(prevScreen==='res'?'res':'menu');else if(cur==='confirm')show('set');else if(cur==='card')closeCard();else if(cur==='online')show('menu')}

function startRace(){LAPS=clamp(S.laps|0,1,3);$('com').classList.remove('on');mode='race';setupRace(false);paused=false;$('cd').textContent='';earlyPress=false;show('');cam.x=player.x;cam.y=player.y;beep(1,.01)}
function startExplore(){mode='explore';setupExplore();paused=false;nearPlace=null;show('');cam.x=player.x;cam.y=player.y}
function toMenu(){if(net.onMenu)net.onMenu();$('com').classList.remove('on');mode='attract';setupRace(true);paused=false;$('cd').textContent='';nearPlace=null;$('prompt').hidden=true;show('menu')}
function pauseGame(){paused=true;show('pause')}
function resumeGame(){paused=false;show('')}
function showResults(){
  const ord=standings(),place=ord.indexOf(player),earned=ptsFor(place);S.points+=earned;save();
  $('resTitle').textContent=place===0?t('resWin'):t('resFmt',{p:ORD[L_()][place]});
  $('resEarn').textContent=t('earnFmt',{n:num(earned)});
  const tb=$('resBody');tb.innerHTML='';ord.forEach((c,i)=>{const tr=document.createElement('tr');if(c.isP)tr.className='me';[ORD[L_()][i],cname(c),num(ptsFor(i))].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.append(td)});tb.append(tr)});
  const fs=RACEFACTS[L_()];$('resFact').textContent=fs[Math.floor(Math.random()*fs.length)];
  $('chatLog').innerHTML='';$('phr').innerHTML=PHRASES[L_()].map((p,i)=>`<button class="btn ghost" data-ph="${i}">${p}</button>`).join('');
  $('freeRow').style.display=age()>=10?'flex':'none';
  prevScreen='res';show('res');
  setTimeout(()=>{const w=ord[0];if(!w.isP)chatMsg(cname(w),PHRASES[L_()][2],false);else chatMsg(cname(ord[1]),PHRASES[L_()][1],false)},700);
}
function chatMsg(who,txt,mine){const d=document.createElement('div');if(mine)d.className='mine';const b=document.createElement('b');b.textContent=who+': ';d.append(b,document.createTextNode(txt));$('chatLog').append(d);$('chatLog').scrollTop=1e6}
function cpuReply(){const others=camels.filter(c=>!c.isP);const c=others[Math.floor(Math.random()*others.length)];const ph=PHRASES[L_()];setTimeout(()=>chatMsg(cname(c),ph[Math.floor(Math.random()*ph.length)],false),800)}
let cardPlace=null;
function openCard(p){cardPlace=p;paused=true;const[n,f]=PT[L_()][p.id];$('cardName').textContent=n;$('cardFact').textContent=f;const got=S.cards.includes(p.id);const b=$('bCollect');b.textContent=got?t('collected'):t('collectFmt');b.disabled=got;$('bRaceNow').style.display=p.id==='track'?'':'none';show('card')}
function closeCard(){paused=false;show('')}

document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{S.lang=b.dataset.lang;save();applyLang();show('age')});
document.querySelectorAll('[data-setlang]').forEach(b=>b.onclick=()=>{S.lang=b.dataset.setlang;save();applyLang()});
document.querySelectorAll('[data-diff]').forEach(b=>b.onclick=()=>{S.diff=b.dataset.diff;save();renderSet()});
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=backBtn);
$('bAge').onclick=()=>{const a=+$('dA').value;const e=$('ageErr');
  if(!a){e.textContent=t('ageErrFull');return}
  e.textContent='';S.ageSet={a,t:Date.now()};S.dob=null;save();route()};
$('bRace').onclick=()=>show('setup');$('bGo').onclick=startRace;
$('trkSeg').onclick=e=>{const b=e.target.closest('[data-track]');if(!b)return;S.track=b.dataset.track;save();renderSetup();const nb=document.querySelector(`[data-track="${S.track}"]`);if(nb&&!isTouch)nb.focus()};
document.querySelectorAll('[data-laps]').forEach(b=>b.onclick=()=>{S.laps=+b.dataset.laps;save();renderSetup()});
document.querySelectorAll('[data-sun]').forEach(b=>b.onclick=()=>{S.sunset=b.dataset.sun==='1';save();renderSetup()});$('bExplore').onclick=startExplore;
$('bShop').onclick=()=>{prevScreen='menu';show('shop')};$('bSet').onclick=()=>{prevScreen='menu';show('set')};
$('bShop2').onclick=()=>{prevScreen='res';show('shop')};
$('shopGrid').onclick=e=>{const b=e.target.closest('[data-up]');if(!b)return;const k=b.dataset.up,c=upCost(S.up[k]);if(S.points>=c&&S.up[k]<10){S.points-=c;S.up[k]++;save();renderShop();beep(660,.12);const nb=document.querySelector(`[data-up="${k}"]`);if(nb&&!nb.disabled&&!isTouch)nb.focus()}};
$('bReset').onclick=()=>show('confirm');$('bResetNo').onclick=()=>show('set');
$('bResetYes').onclick=()=>{S.points=0;S.cards=[];UPS.forEach(k=>S.up[k]=0);save();show('set')};
$('bAgain').onclick=startRace;$('bMenu2').onclick=toMenu;
$('bPause').onclick=pauseGame;$('bResume').onclick=resumeGame;$('bQuit').onclick=toMenu;
$('phr').onclick=e=>{const b=e.target.closest('[data-ph]');if(!b)return;chatMsg(t('you'),PHRASES[L_()][+b.dataset.ph],true);cpuReply()};
const sendFree=()=>{const v=$('freeIn').value.trim();if(!v||age()<10)return;chatMsg(t('you'),v,true);$('freeIn').value='';cpuReply()};
$('bSend').onclick=sendFree;$('freeIn').addEventListener('keydown',e=>{if(e.key==='Enter')sendFree()});
$('bPrompt').onclick=()=>{if(nearPlace)openCard(nearPlace)};
$('bCollect').onclick=()=>{if(cardPlace&&!S.cards.includes(cardPlace.id)){S.cards.push(cardPlace.id);S.points+=20;save();beep(880,.15);toast('+'+num(20));openCard(cardPlace)}};
$('bCardClose').onclick=closeCard;$('bRaceNow').onclick=startRace;

function route(){applyLang();if(!S.lang)return show('lang');if(!S.dob&&!S.ageSet)return show('age');if(age()<7)return show('blocked');toMenu()}

let bootDone;const bootP=new Promise(r=>bootDone=r);
async function boot(d){await load(d);window.claude?.hot?.snapshot?.(()=>({save:S}));resize();setupRace(true);const l=camels[0];cam.x=l.x;cam.y=l.y;route();bootDone();requestAnimationFrame(t=>{last=t;loop(t)})}
globalThis.NajmGame={net,t,L_,num,age,toast,show,screens,startExplore,toMenu,makeCamel,COLORS,beep,isTouch,bootP,get player(){return player},get mode(){return mode},get cur(){return cur}};
/* Test hooks used by IU Arena's automatic checks. They only observe the real game. */
globalThis.IUArenaTest={
  async state(){await bootP;let s='screen:'+(cur||'play')+';mode:'+mode;if(mode==='race')s+=';race:'+race.state+';track:'+T.id;if(cur==='age'&&$('ageErr').textContent)s+=';ageError';return s},
  async save(){await bootP;return await save()},
  async progress(){await bootP;return JSON.stringify({lang:S.lang,age:S.ageSet?S.ageSet.a:null,points:S.points,up:UPS.map(k=>S.up[k]).join('.'),cards:S.cards.slice().sort().join('.'),diff:S.diff,laps:S.laps,sunset:S.sunset,track:S.track})}
};
const H=window.claude?.hot;H&&H.ready?H.ready(boot):boot(window.claude?.hot?.data??{});
}

/* Najm Al Sahra – connection through IU Arena rooms (IU Arena build).
   Same game messages as the website's server; only the transport differs.
   online.js uses globalThis.NajmNet; the website version uses net-ws.js instead. */
{
const iu = globalThis.IUArena
if (iu && typeof iu.join === 'function' && typeof iu.on === 'function') {
  const MODE = 'explore', LIMIT = 8
  let h = null, code = '', active = false, joined = false, everJoined = false, self = null, mySlot = -1, wantSlot = -1, waitT = 0
  let roster = []                      // ids in the IU room
  const slots = new Map()              // id -> slot, learned from each player's "hi"
  const okId = v => typeof v === 'string' || Number.isInteger(v)
  const free = () => { const used = new Set(slots.values()); if (wantSlot >= 0 && !used.has(wantSlot)) return wantSlot; let s = 0; while (used.has(s)) s++; return s }

  // Each player picks the lowest free slot (colour and preset name) and tells the others with "hi".
  function finishJoin() {
    clearTimeout(waitT); if (!active || joined) return
    mySlot = free(); wantSlot = mySlot; joined = true
    iu.send({ t: 'hi', slot: mySlot })
    h.joined({ code, self, slot: mySlot, players: [...slots].map(([id, slot]) => ({ id, slot })), again: everJoined })
    everJoined = true
  }
  iu.on('room', r => {
    if (!active || !r || !Array.isArray(r.players)) return
    self = r.self
    const now = r.players.map(p => p && p.id).filter(okId)
    for (const id of roster) if (!now.includes(id) && slots.has(id)) { slots.delete(id); if (joined) h.left(id) }
    roster = now
    if (!joined) {                     // ask the players already here which slots they use
      iu.send({ t: 'hello' })
      clearTimeout(waitT)
      if (roster.filter(id => id !== self).every(id => slots.has(id))) finishJoin()
      else waitT = setTimeout(finishJoin, 1500)
    }
  })
  iu.on('message', e => {
    if (!active || !e || !okId(e.from) || e.from === self || !roster.includes(e.from)) return
    const d = e.data; if (!d || typeof d !== 'object' || typeof d.t !== 'string') return
    if (d.t === 'hello') { if (joined && typeof iu.sendTo === 'function') iu.sendTo(e.from, { t: 'hi', slot: mySlot }); return }
    if (d.t === 'hi') {
      if (!Number.isInteger(d.slot) || d.slot < 0 || d.slot > 7) return
      const had = slots.get(e.from); slots.set(e.from, d.slot)
      if (!joined) { if (roster.filter(id => id !== self).every(id => slots.has(id))) finishJoin(); return }
      if (had === undefined) h.player({ id: e.from, slot: d.slot })
      else if (had !== d.slot) { h.left(e.from); h.player({ id: e.from, slot: d.slot }) }
      if (d.slot === mySlot && String(e.from) < String(self)) {   // two players picked the same slot at once
        mySlot = free(); wantSlot = mySlot; iu.send({ t: 'hi', slot: mySlot }); h.reslot(mySlot)
      }
      return
    }
    if ((d.t === 'pos' || d.t === 'phrase') && slots.has(e.from)) h.msg(e.from, d)
  })
  iu.on('offline', () => { if (!active || !joined) return; joined = false; slots.clear(); h.lost() })   // IU reconnects by itself
  iu.on('roomError', e => {
    if (!active) return
    const fatal = everJoined; active = false; joined = false
    const r = e && (e.reason || e.code)
    h.error(r === 'full' ? 'full' : fatal ? 'failed' : 'noroom', fatal)
  })

  globalThis.NajmNet = {
    ready: () => '',
    pool: true,                        // can join the public pool of this game's explore rooms
    codeLen: 12,
    clean: v => String(v).toLowerCase().replace(/[^0-9a-f]/g, '').slice(0, 12),
    show: c => c ? String(c).replace(/(.{4})(?=.)/g, '$1 ') : '—',
    open(action, handlers) {           // action: {t:'create'}, {t:'join', code} or {t:'join', code:''} for the public pool
      h = handlers; active = true; joined = false; everJoined = false; slots.clear(); roster = []; wantSlot = -1
      code = action.t === 'create' ? iu.roomCode() : action.code
      try { iu.join(code ? { mode: MODE, limit: LIMIT, code } : { mode: MODE, limit: LIMIT }) }
      catch (e) { active = false; h.error('failed', false) }
    },
    send(data) { if (active && joined) iu.send(data) },
    close() { if (!active) return; active = false; joined = false; slots.clear(); roster = []; clearTimeout(waitT); try { iu.leave() } catch (e) {} }
  }
}
}

/* Najm Al Sahra – online "explore with friends". Shared by both versions:
   the website connects through net-ws.js (the game's own server), the IU Arena build through net-iu.js (IU rooms).
   Players only see preset names and preset phrases; there is no free chat or voice in rooms. */
{
const G = globalThis.NajmGame, NET = globalThis.NajmNet
if (G && NET) {
const $ = i => document.getElementById(i)
const TAU = Math.PI * 2
const angDiff = (t, a) => { let d = (t - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d }

/* ---------- text ---------- */
const OT = {
  en: {
    onlineSub: 'Explore with friends', title: 'Play with friends', back: 'Back',
    intro: 'Make a room and give its code to your friends, or type a friend\'s code. Then explore the desert together.',
    create: 'Make a room', joinT: 'Join a friend', codePh: 'Room code', join: 'Join',
    connecting: 'Connecting…', noServer: 'Online play needs the game server, and this website doesn\'t have one yet.',
    failed: 'Couldn\'t reach the game server. Try again later.', noroom: 'There is no room with that code.', full: 'That room is full (8 players).',
    badCode: 'A room code has {n} letters and numbers.', wait: 'Too many wrong codes. Wait a minute and try again.', lost: 'Connection lost. Trying again…',
    chatNote: 'In rooms, everyone talks with friendly phrases.',
    room: 'Room', share: 'Give this code to your friends.', you: 'You', leave: 'Leave room',
    joined: '{n} joined', left: '{n} left', say: 'Say:', inRoom: 'You are in a room with your friends',
    proto: 'Prototype: online racing, team races and recorded voices are not built yet. Progress is saved on this device.'
  },
  ar: {
    onlineSub: 'استكشف مع أصدقائك', title: 'العب مع أصدقائك', back: 'رجوع',
    intro: 'أنشئ غرفة وأعطِ رمزها لأصدقائك، أو اكتب رمز غرفة صديقك. ثم استكشفوا الصحراء معًا.',
    create: 'أنشئ غرفة', joinT: 'انضم إلى صديق', codePh: 'رمز الغرفة', join: 'انضمام',
    connecting: 'جارٍ الاتصال…', noServer: 'اللعب عبر الإنترنت يحتاج إلى خادم اللعبة، وهذا الموقع ليس فيه خادم بعد.',
    failed: 'تعذّر الوصول إلى خادم اللعبة. حاول لاحقًا.', noroom: 'لا توجد غرفة بهذا الرمز.', full: 'هذه الغرفة ممتلئة (٨ لاعبين).',
    badCode: 'رمز الغرفة {n} حروف وأرقام.', wait: 'رموز خاطئة كثيرة. انتظر دقيقة ثم حاول مرة أخرى.', lost: 'انقطع الاتصال. نحاول مرة أخرى…',
    chatNote: 'في الغرف يتحدث الجميع بعبارات ودّية.',
    room: 'غرفة', share: 'أعطِ هذا الرمز لأصدقائك.', you: 'أنت', leave: 'مغادرة الغرفة',
    joined: 'انضم {n}', left: 'غادر {n}', say: 'قل:', inRoom: 'أنت في غرفة مع أصدقائك',
    proto: 'نموذج أولي: السباق عبر الإنترنت وسباقات الفرق والأصوات المسجّلة لم تُبنَ بعد. يُحفظ تقدّمك على هذا الجهاز.'
  }
}
const tt = (k, v) => { let s = (OT[G.L_()] || OT.en)[k] ?? OT.en[k]; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s }
// Riders get preset names, so nobody shares a real name.
const NAMES = { en: ['Falcon', 'Oryx', 'Gazelle', 'Sail', 'Palm', 'Star', 'Dune', 'Pearl'], ar: ['صقر', 'مها', 'غزال', 'شراع', 'نخلة', 'نجمة', 'كثيب', 'لؤلؤة'] }
const PH = { en: ['Hala! (Hi!)', 'Follow me!', 'Yalla!', 'Wait for me!', 'Look here!', 'Mabrook!'], ar: ['هلا!', 'اتبعني!', 'يلا!', 'انتظرني!', 'شوف هنا!', 'مبروك!'] }
const nm = slot => NAMES[G.L_()][slot % 8]

/* ---------- interface ---------- */
const st = document.createElement('style')
st.textContent = `
#oCodeRow{display:flex;gap:8px}#oCode{flex:1;min-width:0;min-height:52px;border-radius:14px;border:3px solid #d8b88a;padding:4px 14px;font:800 22px/1 'Baloo Bhaijaan 2',system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--deep);background:#fff;direction:ltr}
#oCode:focus{outline:3px solid var(--teal)}
#room{position:absolute;top:calc(max(12px,env(safe-area-inset-top)) + 84px);inset-inline-start:14px;z-index:5;max-width:min(320px,calc(100vw - 28px))}
#room[hidden],#roomPanel[hidden]{display:none}
.has-touch #room{top:calc(max(12px,env(safe-area-inset-top)) + 150px)}
#roomChip{border:0;border-radius:999px;background:rgba(58,20,16,.88);color:#fff;font:800 16px 'Baloo Bhaijaan 2',system-ui,sans-serif;padding:6px 14px;cursor:pointer;min-height:40px}
#roomPanel{margin-top:8px;background:var(--paper);color:var(--ink);border-radius:18px;padding:12px 14px;max-height:min(62vh,520px);overflow:auto;box-shadow:0 8px 24px rgba(0,0,0,.25)}
#roomPanel h3{margin:4px 0 6px;font-size:16px}
#roomCodeBig{font-size:24px;font-weight:800;letter-spacing:.1em;color:var(--red);direction:ltr;display:inline-block;text-transform:uppercase}
#roster{list-style:none;margin:6px 0 10px;padding:0}
#roster li{display:flex;align-items:center;gap:8px;padding:4px 0;font-weight:700}
#roster li i{width:14px;height:14px;border-radius:50%;flex:none}
#roomPanel .btn{font-size:17px;min-height:46px;padding:6px 14px}
#oPhr{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}#oPhr .btn{flex:1 1 40%;min-height:40px;font-size:15px}`
document.head.append(st)

const app = $('app')
const scr = document.createElement('section')
scr.className = 'screen'; scr.id = 's-online'
scr.innerHTML = `<div class="panel"><div class="hdr"><h2 data-ot="title"></h2><button class="btn ghost" id="oBack" data-ot="back"></button></div>
<p id="oInfo"></p>
<div class="set-sec"><button class="btn" id="oCreate" style="width:100%" data-ot="create"></button></div>
<div class="set-sec"><h3 data-ot="joinT"></h3><div id="oCodeRow"><input id="oCode" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label=""><button class="btn alt" id="oJoin" data-ot="join"></button></div></div>
<p class="err" id="oErr" role="status"></p><p class="note" data-ot="chatNote"></p></div>`
app.append(scr)
G.screens.push('online')

const roomEl = document.createElement('div')
roomEl.id = 'room'; roomEl.hidden = true
roomEl.innerHTML = `<button id="roomChip" aria-expanded="false" aria-controls="roomPanel"></button>
<div id="roomPanel" hidden><div><span data-ot="codePh"></span><br><b id="roomCodeBig"></b><p id="roomShare" data-ot="share" style="font-size:14px;margin:2px 0 0"></p></div>
<ul id="roster"></ul><h3 data-ot="say"></h3><div id="oPhr"></div><button class="btn ghost" id="leaveBtn" style="width:100%" data-ot="leave"></button></div>`
app.append(roomEl)

// The menu note no longer says online play is missing.
const protoNote = document.querySelector('#s-menu [data-t="proto"]')
if (protoNote) { protoNote.removeAttribute('data-t'); protoNote.dataset.ot = 'proto' }
// The menu's "Online" button was "Coming soon"; it now opens this screen.
const menuBtn = document.querySelector('#s-menu [data-t="online"]')?.closest('button')
if (menuBtn) {
  menuBtn.disabled = false; menuBtn.id = 'bOnline'
  const sm = menuBtn.querySelector('small'); if (sm) { sm.removeAttribute('data-t'); sm.dataset.ot = 'onlineSub' }
  menuBtn.onclick = openScreen
}

/* ---------- state ---------- */
let room = null, busy = false, self = null, slot = 0, sendT = 0, heard = 0, seq = 0   // seq numbers our messages so repeats are ignored
const others = new Map()      // id -> {id, slot, camel, tx, ty, ta, tv, seen}
const syncOthers = () => { G.net.others.length = 0; for (const o of others.values()) G.net.others.push(o.camel) }

function applyTexts() {
  document.querySelectorAll('[data-ot]').forEach(e => { e.textContent = tt(e.dataset.ot) })
  $('oCode').placeholder = tt('codePh'); $('oCode').setAttribute('aria-label', tt('codePh'))
  for (const o of others.values()) o.camel.name = nm(o.slot)
  if (G.cur === 'online') renderScreen()
  renderRoom()
}
G.net.onLang = applyTexts

function renderScreen() {
  const why = NET.ready()
  $('oInfo').textContent = why ? tt(why) : tt('intro')
  $('oCreate').disabled = $('oJoin').disabled = !!why || busy
}
function openScreen() { $('oErr').textContent = ''; G.show('online'); renderScreen() }
const err = k => { $('oErr').textContent = k ? tt(k, { n: G.num(NET.codeLen) }) : '' }

/* ---------- room events from the transport ---------- */
const handlers = {
  joined(j) {
    busy = false; room = j.code; self = j.self; slot = j.slot
    others.clear(); for (const p of j.players) addOther(p)
    if (!j.again) {
      G.startExplore()
      const pl = G.player; pl.x += (slot % 4) * 130 - 195; pl.y += (slot >> 2) * 110
      G.toast(tt('inRoom'))
    }
    if (G.player) G.player.color = G.COLORS[slot % G.COLORS.length]
    syncOthers(); renderRoom()
  },
  player(p) { addOther(p); syncOthers(); renderRoom(); G.toast(tt('joined', { n: nm(p.slot) })); G.beep(740, .08) },
  left(id) { const o = others.get(id); if (!o) return; others.delete(id); syncOthers(); renderRoom(); G.toast(tt('left', { n: nm(o.slot) })) },
  reslot(s) { slot = s; if (G.player) G.player.color = G.COLORS[slot % G.COLORS.length]; renderRoom() },
  lost() {
    others.clear(); syncOthers(); renderRoom(); G.toast(tt('lost'))
    const pb = document.getElementById('bPause')   // pause while the connection is down (the normal pause screen)
    if (G.mode === 'explore' && !G.cur && pb && pb.checkVisibility()) pb.click()
  },
  error(key, fatal) {
    busy = false
    if (fatal) { leaveRoom(); G.toMenu(); G.toast(tt(key)); return }
    err(key); renderScreen()
  },
  msg(id, m) {
    const o = others.get(id); if (!o) return
    if (!Number.isInteger(m.n) || m.n <= o.lastN) return          // repeated or out-of-date message
    o.lastN = m.n
    if (m.t === 'pos') {
      for (const k of ['x', 'y', 'a', 'v']) if (typeof m[k] !== 'number' || !Number.isFinite(m[k])) return
      const x = Math.min(10000, Math.max(0, m.x)), y = Math.min(10000, Math.max(0, m.y)), v = Math.min(1000, Math.max(0, m.v))
      if (!o.seen) { o.camel.x = x; o.camel.y = y; o.camel.a = m.a; o.seen = true }
      o.tx = x; o.ty = y; o.ta = m.a; o.tv = v
    } else if (m.t === 'phrase' && Number.isInteger(m.i) && m.i >= 0 && m.i < PH.en.length) {
      o.camel.bub = { txt: PH[G.L_()][m.i], t: 2.5 }; heard++
    }
  }
}
function addOther(p) {
  if (p.id === self || !Number.isInteger(p.slot) || p.slot < 0 || p.slot > 7) return
  const lv = { speed: 0, start: 0, turning: 0, stamina: 0, recovery: 0, yalla: 0, sand: 0, draft: 0 }
  const camel = G.makeCamel({ color: G.COLORS[p.slot % G.COLORS.length], rider: 'human', lv, x: 1305 + (p.slot % 4) * 130, y: 1330 + (p.slot >> 2) * 110, a: -Math.PI / 2 })
  camel.name = nm(p.slot)
  others.set(p.id, { id: p.id, slot: p.slot, camel, tx: camel.x, ty: camel.y, ta: camel.a, tv: 0, seen: false, lastN: 0 })
}
function openRoom(action) {
  const why = NET.ready(); if (why) return err(why)
  busy = true; $('oErr').textContent = tt('connecting'); renderScreen()
  NET.open(action, handlers)
}
function leaveRoom() {
  if (room === null && !busy) return
  room = null; busy = false; NET.close()
  others.clear(); syncOthers(); roomEl.hidden = true; $('roomPanel').hidden = true; $('roomChip').setAttribute('aria-expanded', 'false')
}
G.net.onMenu = leaveRoom

/* ---------- room panel ---------- */
function renderRoom() {
  if (room === null) return
  $('roomChip').textContent = `${tt('room')} · \u{1F465} ${G.num(others.size + 1)}`
  $('roomCodeBig').textContent = NET.show(room)
  $('oPhr').innerHTML = ''
  PH[G.L_()].forEach((txt, i) => { const b = document.createElement('button'); b.className = 'btn ghost'; b.textContent = txt; b.onclick = () => sayPhrase(i); $('oPhr').append(b) })
  const ul = $('roster'); ul.innerHTML = ''
  const row = (color, label) => {
    const li = document.createElement('li'), dot = document.createElement('i'), sp = document.createElement('span')
    dot.style.background = color; sp.textContent = label; li.append(dot, sp); ul.append(li)
  }
  row(G.COLORS[slot % G.COLORS.length], `${tt('you')} – ${nm(slot)}`)
  for (const o of [...others.values()].sort((a, b) => a.slot - b.slot)) row(o.camel.color, nm(o.slot))
}
function sayPhrase(i) {
  if (room === null) return false
  NET.send({ t: 'phrase', i, n: ++seq })
  if (G.player) G.player.bub = { txt: PH[G.L_()][i], t: 2.5 }
  return true
}

/* ---------- controls ---------- */
$('oBack').onclick = () => G.show('menu')
$('oCreate').onclick = () => { err(''); openRoom({ t: 'create' }) }
const join = () => {
  const code = NET.clean($('oCode').value)
  if (code.length !== NET.codeLen) return err('badCode')
  err(''); openRoom({ t: 'join', code })
}
$('oJoin').onclick = join
$('oCode').maxLength = NET.codeLen + 4
$('oCode').addEventListener('keydown', e => { if (e.key === 'Enter') join() })
$('oCode').addEventListener('input', () => { const v = NET.clean($('oCode').value); if (v !== $('oCode').value.replace(/\s/g, '')) $('oCode').value = v })
$('roomChip').onclick = () => { const p = $('roomPanel'); p.hidden = !p.hidden; $('roomChip').setAttribute('aria-expanded', String(!p.hidden)) }
$('leaveBtn').onclick = () => G.toMenu()

/* ---------- every frame ---------- */
G.net.onFrame = dt => {
  if (room === null) return
  if (G.mode !== 'explore') { leaveRoom(); return }        // e.g. "Race now" from the racetrack card
  const k = Math.min(1, dt * 10)
  for (const o of others.values()) {
    const c = o.camel
    c.x += (o.tx - c.x) * k; c.y += (o.ty - c.y) * k; c.a += angDiff(o.ta, c.a) * k; c.v = o.tv
    c.amp = Math.min(1, c.v / 140); c.ph += c.v * dt * .055
    if (c.bub) { c.bub.t -= dt; if (c.bub.t <= 0) c.bub = null }
  }
  sendT -= dt
  if (sendT <= 0 && G.player) { sendT = .1; const p = G.player; NET.send({ t: 'pos', x: Math.round(p.x), y: Math.round(p.y), a: Math.round(p.a * 100) / 100, v: Math.round(p.v), n: ++seq }) }
  const show = !G.cur
  if (roomEl.hidden === show) roomEl.hidden = !show
}

/* ---------- multiplayer test hooks for IU Arena's checks (they use the real room logic) ---------- */
const T = globalThis.IUArenaTest
if (T) {
  // join(code): joins the room with that code; without a code, the shared public test pool (IU rooms) or a new room (own server).
  T.join = async code => {
    await G.bootP
    if (room !== null) return 'joined'
    if (G.cur === 'blocked') return 'blocked by age'   // a player who entered an age under 7 stays blocked
    // From a fresh start (IU runs its room check right after the solo start), fill in the real
    // language and age screens the way a player would: English, age 10. Nothing is skipped.
    const click = sel => { const e = document.querySelector(sel); if (e) e.click() }
    if (G.cur === 'lang') click('[data-lang="en"]')
    if (G.cur === 'age') { const a = document.getElementById('dA'); a.value = '10'; a.dispatchEvent(new Event('change', { bubbles: true })); click('#bAge') }
    if (G.cur !== 'menu') return 'age screen not finished'
    if (G.cur !== 'menu' && G.cur !== 'online') G.toMenu()
    const c = code ? NET.clean(code) : ''
    openRoom(c ? { t: 'join', code: c } : NET.pool ? { t: 'join', code: '' } : { t: 'create' })
    const end = Date.now() + 8000
    while (room === null && Date.now() < end) await new Promise(r => setTimeout(r, 100))
    return room === null ? 'not joined' : 'joined'
  }
  T.send = async () => sayPhrase(0) ? 'sent' : 'not in a room'   // a preset phrase, a normal player action
  T.received = async () => heard                                // phrases from other players handled here
}

G.bootP.then(applyTexts)   // after the save has loaded (the language comes from it)
}
}
