'use strict';
const KEY='missionOfficer';
const D=`The Recruit|Apna "kyun" likho|Jagne ke 30 min tak phone nahi|Bistar theek karo|Officer kyun banna hai?
The Disciplined Beginner|Kal ka plan banao|Social apps 1 ghanta band|Tay samay par utho|Kaunsa bahana sabse aam hai?
The Focused Mind|25 min ek hi kaam|Kaam ke waqt phone doosre kamre mein|Mez saaf karo|Dhyan kab tootta hai?
The Self-Control Trainee|Apne 3 triggers pehchano|Ek ichha 10 min taalo|20 min chalo|Ruk kar kya mehsoos hua?
The Consistent Candidate|Ek chhota vaada nibhao|Bina wajah scroll nahi|Sona ka samay tay karo|Consistency kahan aasaan lagi?
The Early Riser|Subah ka routine banao|Raat ko phone bistar se door|Alarm snooze nahi|Subah kaisi rahi?
The Week Warrior|Hafte ki samiksha|1 ghanta bina screen|Kamra saaf karo|Sabse badi jeet kya thi?
The Patient Cadet|Ek mushkil kaam dheere karo|Gusse mein jawab se pehle 5 saans|Line mein bina phone ruko|Sabr kab toota?
The Promise Keeper|Kisi se kiya vaada poora karo|Jo mana kiya, na karo|Samay par khana|Kaunsa vaada khud se hai?
The Digital Guard|Faltu notifications band karo|Phone bedroom ke bahar|Home screen saaf karo|Kaunsa app waqt khaata hai?
The Calm Observer|Urge ya bechaini ko bas dekho|Turant react nahi|10 min maun|Lehar utri to kaisa laga?
The Body Builder|30 min vyayam|Akele bore hon to bahar niklo|Paani bharpoor piyo|Sharir ne kya kaha?
The Honest Mind|Apne din ka sach likho|Trigger wali jagah se door|Kaam poora karke uthho|Khud se kya chhupate ho?
The Humble Learner|Kisi se kuch seekho|Behas jeetne ki zid chhodo|Kisi ka dhanyavaad karo|Kisse kya seekha?
The Halfway Officer|15 din ki samiksha|Shaam ka khali samay pehle se bharo|Routine dohrao|Tum kaise badle?
The Steady Hand|Sabse taala hua kaam shuru karo|Multitasking nahi|Samay par pahuncho|Taalne ki wajah?
The Good Company|Ek achhe dost se baat karo|Galat sangati wala content hatao|Parivaar ko 30 min do|Kiske saath behtar bante ho?
The Silent Strength|Ek achha kaam chupchap karo|Taarif ki chahat rokna|15 min maun|Bina dekhe achha kyun?
The Resilient One|Ek purani galti se sabak likho|Khud ko kosna nahi|Aaj phir shuru karo|Girkar kaise uthte ho?
The Time Keeper|Din ko blocks mein baanto|Screen time dekho aur ghatao|Har block samay par|Waqt kahan gaya?
The Elite Disciple|Teen sabse zaroori kaam|Ek pasandida distraction aaj chhodo|Subah routine poora|Chhodkar kya mila?
The Compassionate Leader|Kisi ki madad karo|Kisi ki burai nahi|Ghar ka ek kaam lo|Officer mein daya kyun zaroori?
The Fearless Mind|Ek darr wala kaam karo|Bechaini mein phone nahi, saans|Sahi posture|Darr se kya seekha?
The Integrity Officer|Akele mein bhi niyam rakho|Chhupkar koi niyam nahi todna|Hisaab likho|Koi na dekhe tab tum kaun ho?
The Decision Maker|Ek atka faisla lo|Faisle se pehle ruko|Plan par tike raho|Achha faisla kaise hota hai?
The Iron Routine|Poora routine nibhao|Raat ko screen 30 min pehle band|Samay par so|Kaunsi aadat ab aasaan hai?
The Mentor|Seekhi baat kisi ko sikhao|Beech mein tokna nahi|Waada likhkar nibhao|Doosron ko kya doge?
The Guardian of Self|Aage ka trigger plan likho|Mushkil ghadi mein madad maango|Mez aur phone saaf|Kaun saath dega?
The Final Candidate|Khud ko chitthi likho|Poora din soch-samajh kar phone|Har vaada nibhao|30 din pehle wale se kya kahoge?
THE OFFICER|30 din ki yatra dohrao aur agla lakshya likho|Aaj bhi wahi sanyam|Aage ka routine banao|Andar ka officer kaisa hai?`.split('\n').map(x=>x.split('|'));
const ACH=[['⏱️','1 Hour of Focus'],['🛡️','Distraction Resisted'],['🤝','Promise Kept'],['🌊','Calm Mind'],['⏳','Patience Master'],['📵','Digital Discipline'],['🏆','Self-Control Victory']];
const CHK=['Distraction par control','Faaltu phone use roka','Aaj ke lakshya par tika','Mushkil mein sabr','Impulse sambhala','Khud se vaada nibhaya','Raat ki samiksha'];
const CALM=[['2 min breathing',120,'4 sec saans lo, 6 sec chhodo.'],['5 min maun',300,'Phone rakho. Chup baitho.'],['Mindful pause',60,'Ruko. Sharir, saans aur man ko dekho.'],['25 min focus',1500,'Ek hi kaam. Screen se door.']];
const U1='https://navbharatlive.com/religion/want-progress-and-peace-of-mind-saint-premanand-ji-maharaj-says-give-up-these-two-habits-today-1580797.html',U2='https://www.patrika.com/religion-and-spirituality/premanand-ji-maharaj-latest-video-prashansa-hai-jahar-ninda-hai-amrit-spiritual-life-lessons-hindi-20486827',U3='https://navbharatlive.com/religion/remember-this-one-thing-during-difficult-times-shri-premanand-ji-maharaj-has-shown-us-the-path-to-true-happiness-1526530.html',U4='https://www.aajtak.in/religion/news/story/premanand-maharaj-brahma-muhurta-routine-naam-jaap-sadhana-rules-tvisg-dskc-2649832-2026-09-22',U5='https://zeenews.india.com/hindi/india/up-uttarakhand/mathura/kailash-kher-bhakti-at-premanand-maharaj-darbar-vrindavan-shiv-bhajan-meera-pad-in-mathura/3218873';
const T=[['जीवन बदलने वाली सीख','सुनने के साथ उपदेश को जीवन में उतारें।','जानकारी तभी काम की है जब आचरण बने।','आज एक सीख पर अमल करें।','कौन-सी बात सिर्फ़ सुनी है, अपनाई नहीं?',U4],
['मनुष्य जीवन किसमें व्यर्थ होता है?','अहंकार और दूसरों के दोष देखना हमें गिराते हैं; समय अनमोल है।','जो ध्यान दूसरों पर जाता है, वह खुद के सुधार से हटता है।','आज किसी की निंदा न करें।','आज मेरा समय कहाँ व्यर्थ गया?',U1],
['इच्छाओं और भटकाव पर संयम','मोबाइल का उपयोग सत्संग के लिए हो, कुसंग के लिए नहीं।','जो देखते हैं, वही मन में बैठता है।','भटकाने वाली चीज़ें हटाएँ।','मेरा फ़ोन आज किसका संग दे रहा है?',U2],
['नाम जप और भक्ति','काम छोड़े बिना भी नाम जप किया जा सकता है।','काम करते हुए मन में नाम का स्मरण रखें।','चलते समय कुछ मिनट नाम लें।','दिन में कब स्मरण कर सकता हूँ?',U5],
['विनम्रता और धैर्य','प्रशंसा से सावधान रहें; निंदा को सुधार का अवसर मानें।','आलोचना सुनकर तुरंत क्रोध न करें।','जवाब देने से पहले पाँच साँस लें।','किस आलोचना से मैं सीख सकता हूँ?',U2],
['कठिन समय में शांति','विवेक से गलत को छोड़ें और भगवान के नाम का आश्रय लें।','पकड़ और अहंकार ढीले होने पर मन हल्का होता है।','घबराहट में रुककर नाम लें।','मैं किस चीज़ को ज़रूरत से ज़्यादा पकड़े हूँ?',U3],
['अनुशासन और सत्संग','अच्छी संगति और निरंतर साधना को महत्व दें।','संगति आदतें बनाती है।','आज 10 मिनट सत्संग या अच्छी पुस्तक।','मेरी संगति मुझे किधर ले जा रही है?',U1]];
const fresh=()=>({saved:0,xp:0,days:{},hour:[],check:{},grat:{},urges:{},reviews:{},claim:{},timer:null});
let S=fresh(),tab='Home',db,month=new Date(),info='';
const day=(d=new Date())=>d.toLocaleDateString('sv');
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return day(d)};
const $=s=>document.querySelector(s),num=id=>Number($('#'+id).value)||0;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const idb=()=>new Promise(r=>{try{const q=indexedDB.open(KEY,1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch{r(null)}});
function save(){S.saved=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}db?.transaction('s','readwrite').objectStore('s').put(S,'state')}
async function load(){let a,b;try{a=JSON.parse(localStorage.getItem(KEY))}catch{}db=await idb();if(db)b=await new Promise(r=>{const q=db.transaction('s').objectStore('s').get('state');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)});const x=(b?.saved||0)>(a?.saved||0)?b:a;if(x)S={...fresh(),...x}}
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t.h);t.h=setTimeout(()=>t.style.display='none',2800)}
const card=(h,b)=>`<section class="card">${h?`<h2>${h}</h2>`:''}${b}</section>`;
const bar=p=>`<div class="bar"><i style="width:${Math.min(100,p)}%"></i></div>`;
const btn=(a,t,c='',v='')=>`<button class="${c}" data-a="${a}" data-v="${v}">${t}</button>`;
const Q=['जिस दिन मन बहाने बनाए, उसी दिन अपने सपनों की वजह याद करना।','एक मुश्किल दिन तुम्हारी पूरी यात्रा को परिभाषित नहीं करता।','आज की मेहनत उस जिंदगी की नींव है जिसे तुम बनाना चाहते हो।','शुरुआत छोटी हो सकती है, पर आज होनी चाहिए।','हर हल किया सवाल तुम्हें कुर्सी के एक कदम पास लाता है।','रुकना पड़े तो रुको, पर लौटना मत भूलो।','अनुशासन खुद से सज़ा नहीं, खुद का साथ है।','पूरा पहाड़ नहीं, बस अगला कदम देखो।','तलब एक लहर है; उठती है और उतर भी सकती है।','कल का पछतावा नहीं, आज का एक घंटा काम आएगा।','धीरे चलो, पर अपनी दिशा पकड़े रहो।'];
const level=()=>1+Math.floor(S.xp/300);
function xp(n){const l=level();S.xp+=n;toast(level()>l?`🎉 Level ${level()}!`:`+${n} XP`)}
function once(k,n){if(!S.claim[k]){S.claim[k]=1;xp(n)}}
const fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
const done=()=>Object.values(S.days).filter(x=>x.done).length;
const todayDone=()=>Object.values(S.days).some(x=>x.done==day());
const cur=()=>todayDone()?done():Math.min(30,done()+1);
function rec(){const n=cur(),r=S.days[n]??={on:day(),c:[0,0,0],ref:''};if(!r.done&&r.on!=day()){r.on=day();r.c=[0,0,0]}return r}
const hrsToday=()=>S.hour.filter(x=>x.d==day());
const checks=d=>Object.values(S.check[d]||{}).filter(Boolean).length;
const active=d=>checks(d)>0||!!S.reviews[d]||S.hour.some(x=>x.d==d)||Object.values(S.days).some(x=>x.done==d);
function streak(){let n=0,i=active(day())?0:1;while(active(ago(i))){n++;i++}return n}
const ring=(v,max,t)=>`<div class="ring" style="--p:${Math.min(100,v/max*100)}"><span>${t}</span></div>`;
const go=(t,label)=>btn('tab',label,'',t);
function missions(){const n=cur(),r=rec(),[t,m,s,d,q]=D[n-1];return card(`Day ${n}: ${t}`,[['Mission',m],['Self-control',s],['Discipline',d]].map(([a,b],i)=>btn('tick',`${r.c[i]?'✅':'⬜'} <small>${a}</small><br>${b}`,'wide',i)).join('')+`<label>${q}<textarea id="ref" ${r.done?'disabled':''}>${esc(r.ref)}</textarea></label>`+(r.done?'<p class="ok">Aaj ka din poora. Agla level kal. Ab aaram karo.</p>':btn('finish',`Din poora karein (+${n==30?500:100+n*5} XP)`,'pri wide')))}
function teach(t){return`<p class="big2">${t[1]}</p><small>शिक्षा का सार (सीधा उद्धरण नहीं)</small><p><b>सरल अर्थ:</b> ${t[2]}</p><p><b>जीवन में:</b> ${t[3]}</p><p><b>चिंतन:</b> ${t[4]}</p><a href="${t[5]}" target="_blank" rel="noopener">स्रोत पढ़ें</a>`}
const V={
Home(){const n=cur(),k=done(),r=rec(),c=checks(day()),h=new Date().getHours(),old=S.xp>0||Object.keys(S.reviews).length;
const tile=(t,e,l)=>btn('tab',`<b>${e}</b>${l}`,'tile',t),stat=(v,l)=>`<div><b>${v}</b><small>${l}</small></div>`;
return`<section class="card hero"><small>${h<12?'सुप्रभात':h<17?'नमस्ते':'शुभ संध्या'}, future officer 🙏</small>${ring(k,30,`${k}/30`)}<h2>Day ${n}: ${D[n-1][0]}</h2><p>${k>=30?'30 din poore. Andar ka officer jaag chuka hai.':'30-day transformation jaari hai'}</p>
<div class="stats two">${stat('<span id="hm"></span>','Is ghante mein baaki')}${stat('<span id="hn"></span>','Safar ka ghanta')}</div><div class="bar"><i id="hb"></i></div><small>30 din mein baaki samay</small><p class="big2" id="el"></p>${h>=23||h<5?'<small>Aaram ka samay hai. Phone rakho, so jao.</small>':''}</section>`
+`<div class="card stats">${stat(S.xp,'XP')}${stat(level(),'Level')}${stat('🔥'+streak(),'Streak')}${stat(hrsToday().length,'Aaj ki jeet')}</div>`
+btn('urge','I AM FACING AN URGE – START 10 MINUTE CHALLENGE','urge')
+(old&&!active(day())&&!active(ago(1))?card('Shanti se wapsi',`<p>Jo poora kiya, woh surakshit hai.</p>${go('Calm','2 minute saans lo')}`):'')
+card(`Aaj ke missions (${r.c.filter(Boolean).length}/3)`,[1,2,3].map((i,j)=>`<p class="tl">${r.c[j]?'✅':'⬜'} ${D[n-1][i]}</p>`).join('')+btn('tab','Missions poore karo','pri wide','Journey'))
+`<div class="tiles">${tile('Rewards','🏅','Hourly jeet')}${tile('Command','🛡️',`Self-control ${c}/7`)}${tile('Calm','🧘','Calm Mind')}${tile('Vichar','🪔','महाराज जी')}</div>`
+card('आज का विचार',Q[Math.floor((Date.now()+198e5)/864e5)%Q.length]+'<br><small>Lakshya: SSC CGL se officer.</small>')+go('Backup','💾 Backup')},
Journey(){const k=done(),items=[['🪑','Desk',1],['💺','Chair',5],['🖥️','Computer',9],['📚','Books',13],['🪧','Nameplate',18],['🚪','Cabin',24],['🏛️','Office',30]];
return missions()+card('30 din ka safar',`<div class="cal">${D.map((x,i)=>btn('info',S.days[i+1]?.done?'✓':i+1,S.days[i+1]?.done?'done':i+1==cur()?'now':'off',i)).join('')}</div><p>${info===''?'':esc(`Day ${+info+1}: ${D[info][0]}. ${D[info][1]}`)}</p>`)
+card('Virtual office',`<div class="office ${k>=30?'gov':k>=24?'cab':''}">${items.map(([e,a,u])=>`<div class="${k<u?'off':''}"><b>${e}</b>${a}</div>`).join('')}</div>`)},
Rewards(){const h=new Date().getHours(),rest=h>=23||h<5,used=hrsToday().some(x=>x.h==h);
return card('Is ghante ki jeet',rest?'<p>Ab aaram ka samay hai. Neend bhi anushasan hai.</p>':used?'<p class="ok">Is ghante ki jeet darj ho gayi. Phone rakh do.</p>':`<input id="note" placeholder="Sach mein kya kiya? (likhna zaroori)">${ACH.map(([e,a],i)=>btn('ach',`${e} ${a} +10`,'wide',i)).join('')}`)
+card(`Aaj ki timeline (${hrsToday().length})`,hrsToday().map(x=>`<p class="tl">${x.h}:00 ${ACH[x.t][0]} ${ACH[x.t][1]}<br><small>${esc(x.n)}</small></p>`).join('')||'Pehli sachchi jeet yahan dikhegi.')
+card('Badges',ACH.map(([e,a],i)=>{const c=S.hour.filter(x=>x.t==i).length;return`<span class="badge ${c?'':'off'}">${e} ${a} ×${c}</span>`}).join(''))},
Command(){const d=day(),r=S.reviews[d],y=month.getFullYear(),m=month.getMonth();
return card('COMMAND YOURSELF',ring(checks(d),7,`${checks(d)}/7`)+CHK.map((x,i)=>btn('chk',`${S.check[d]?.[i]?'✅':'⬜'} ${x}`,'wide',i)).join(''))
+card('Pichhle 7 din',[6,5,4,3,2,1,0].map(ago).map(k=>`<small>${k.slice(5)}: ${checks(k)}/7</small>${bar(checks(k)/7*100)}`).join(''))
+card('Raat ki samiksha',`<textarea id="good" placeholder="Aaj kya achha kiya?">${esc(r?.good)}</textarea><textarea id="tom" placeholder="Kal ek cheez behtar">${esc(r?.tom)}</textarea>${btn('review','Save (+40 XP)','pri')}`)
+card(month.toLocaleString('en',{month:'long',year:'numeric'}),`<div class="row">${btn('mon','‹','',-1)}${btn('mon','›','',1)}</div><div class="cal">${'<span></span>'.repeat(new Date(y,m,1).getDay())}${Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>`<span class="${active(day(new Date(y,m,i+1)))?'done':''}">${i+1}</span>`).join('')}</div>`)},
Calm(){const t=S.timer;return card('THE ART OF INNER PEACE',t?`<p>${CALM[t.i][2]}</p>${t.i<2?'<div class="breath"></div>':''}<p class="big" id="clock">${fmt(Math.max(0,Math.ceil((t.end-Date.now())/1000)))}</p>${btn('stop','Rokein')}`:CALM.map((c,i)=>btn('start',`${c[0]} (+20 XP)`,'wide',i)).join(''))
+card('Gratitude',`<textarea id="grat" placeholder="3 cheezein jinke liye shukriya">${esc(S.grat[day()])}</textarea>${btn('grat','Save (+15 XP)')}`)
+card('Tanav mein','Pair zameen par tikao, lambi saans chhodo, aur poochho: abhi mere haath mein kya hai? Sirf woh karo.')
+card('Positive self-talk','"Main ruk sakta hoon." "Ek mushkil pal poora din nahi hai." "Main phir shuru kar sakta hoon."')
+card('Raat ka chintan',go('Command','Samiksha likho'))},
Vichar(){const i=Math.floor((Date.now()+198e5)/864e5)%T.length;return card('प्रेमानंद जी महाराज – जीवन के अनमोल विचार',`<h2>आज की सीख: ${T[i][0]}</h2>${teach(T[i])}`)+T.map(t=>card('',`<details><summary>${t[0]}</summary>${teach(t)}</details>`)).join('')},
Backup(){return card('Backup aur restore',`${btn('export','Download JSON backup','pri')}<label><small>Restore file</small><input type="file" id="file" accept=".json"></label>`)+card('Akele mat jhelo','Aadat ya tension bhaari lage to counsellor se baat karo. Tele-MANAS: <a href="tel:14416">14416</a>')}};
function render(){document.body.className=tab=='Vichar'?'guru':'';$('#view').innerHTML=V[tab]();times();$('#nav').innerHTML=[['Home','🏠'],['Journey','🗺️'],['Rewards','🏅'],['Command','🛡️'],['Calm','🧘'],['Vichar','🪔']].map(([n,e])=>btn('tab',e+'<br>'+n,n==tab?'on':'',n)).join('')}
function times(){if(!$('#hm'))return;const now=new Date(),past=now.getMinutes()*60+now.getSeconds(),gone=Math.max(0,Date.now()-S.start),left=Math.max(0,30*864e5-gone)/1000|0;
$('#hm').textContent=fmt(3600-past);$('#hn').textContent=Math.min(720,(gone/36e5|0)+1)+'/720';$('#hb').style.width=past/36+'%';$('#el').textContent=left?`${left/86400|0} din ${left/3600%24|0} ghante ${fmt(left%3600)}`:'30 din ka samay poora. Aaram se safar jaari rakho.'}
function tick(){times();const t=S.timer;if(t){const s=Math.ceil((t.end-Date.now())/1000);if(s<=0){S.timer=null;once('calm'+day()+t.i,20);navigator.vibrate?.(300);save();render()}else if($('#clock'))$('#clock').textContent=fmt(s)}urgeTick()}
function party(n){const p=$('#party');p.innerHTML=`<div><b>${n==30?'🎖️':'⭐'}</b><h2>${n==30?'THE OFFICER':'Day '+n+' poora'}</h2><p>${n==30?'30 din ka sanyam tumne khud kamaya hai.':D[n-1][0]}</p></div>`;p.hidden=false;p.onclick=()=>p.hidden=true}
/* urge challenge */
let U=null;
const M=['Tum is pal se bade ho. Bas agle 10 minute.','Urge aana galti nahi hai. Tum ruk kar chun rahe ho, yahi taaqat hai.','Lambi saans lo. Jaldi kuch nahi hai.','Phone rakh sako to kamre se bahar niklo ya kisi se baat karo.'];
function activity(k){let h='';if(k=='Breathe')h='<div class="breath"></div><p>Gola bade to saans lo (4 sec), chhota ho to dheere chhodo (6 sec).</p>';
if(k=='Math'){const a=11+Math.random()*80|0,b=3+Math.random()*9|0;U.ans=a*b;h=`<p class="big">${a} × ${b}</p><input id="ans" type="number">${btn('check','Check','pri','Math')}`}
if(k=='Memory'){U.ans=String(100000+Math.random()*9e5|0);h=`<p class="big" id="mem">${U.ans}</p><p>4 second yaad rakho.</p><input id="ans" type="number">${btn('check','Check','pri','Memory')}`;setTimeout(()=>{if($('#mem'))$('#mem').textContent='••••••'},4000)}
if(k=='Move')h='<p>Khade ho jao. 10 squats, 10 arm circles, phir paani piyo. Jo sharir ke liye aaram-dayak ho, wahi karo.</p>';
if(k=='Focus')h='<p>Aas-paas dekho: 5 cheezein dekho, 4 chhuo, 3 awaazein suno, 2 khushboo, 1 gehri saans.</p>';
$('#act').innerHTML=h}
function openUrge(){U={end:Date.now()+6e5};const u=$('#urge');u.hidden=false;u.innerHTML=`<h2>10 minute challenge</h2><p class="big" id="uc">10:00</p><p id="um">${M[0]}</p><div class="row">${['Breathe','Math','Memory','Move','Focus'].map(k=>btn('act',k,'',k)).join('')}</div><div id="act" style="margin:16px 0"></div><h2>Ab kaisa hai?</h2><div class="row">${['Kam hua','Chala gaya','Abhi bhi hai'].map(r=>btn('out',r,'',r)).join('')}</div><p>${btn('close','Band karein')}</p>`;activity('Breathe')}
function urgeTick(){if(!U)return;const s=Math.max(0,Math.ceil((U.end-Date.now())/1000));$('#uc').textContent=fmt(s);$('#um').textContent=s?M[Math.floor(s/60)%M.length]:'10 minute poore. Tumne khud ko waqt diya.'}
function closeUrge(){U=null;$('#urge').hidden=true}
const A={
tab:v=>{tab=v;scrollTo(0,0)},urge:openUrge,act:activity,close:closeUrge,
tick:i=>{const r=rec();if(r.done)return false;r.c[i]^=1},
finish:()=>{const n=cur(),r=rec();r.ref=$('#ref').value;if(r.done||todayDone())return false;if(!r.c.every(Boolean)||r.ref.trim().length<3){toast('Teeno mission tick karo aur sawal ka jawab likho');return false}r.done=day();once('day'+n,n==30?500:100+n*5);party(n)},
info:v=>{info=+v},
ach:i=>{const h=new Date().getHours(),note=$('#note').value.trim();if(h>=23||h<5||hrsToday().some(x=>x.h==h))return;if(note.length<3){toast('Pehle likho: kya kiya?');return false}S.hour.push({d:day(),h,t:+i,n:note});xp(10)},
chk:i=>{const d=day(),c=S.check[d]??={};c[i]=!c[i];if(c[i])once('c'+d+i,5)},
review:()=>{const good=$('#good').value.trim(),tom=$('#tom').value.trim();if(!good&&!tom){toast('Ek line likho');return false}S.reviews[day()]={...S.reviews[day()],good,tom};once('r'+day(),40)},
start:i=>{S.timer={i:+i,end:Date.now()+CALM[i][1]*1000}},stop:()=>{S.timer=null},
grat:()=>{const g=$('#grat').value.trim();if(!g)return false;S.grat[day()]=g;once('g'+day(),15)},
mon:v=>{month=new Date(month.getFullYear(),month.getMonth()+ +v,1)},
check:k=>{const ok=Number($('#ans').value)==U.ans;toast(ok?'Sahi!':'Koi baat nahi, ek aur try karo.');activity(k)},
out:r=>{const d=day();(S.urges[d]??=[]).push({r,at:Date.now()});if(S.urges[d].length<=3)xp(30);if(r=='Abhi bhi hai'){U.end=Date.now()+6e5;activity('Move');toast('Theek hai. Jagah badlo, ek round aur.')}else closeUrge()},
export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download=`mission-officer-${day()}.json`;a.click()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(A[a](b.dataset.v)===false)return;save();if(!['urge','act','check','out','close','export'].includes(a))render()});
document.addEventListener('change',async e=>{const x=e.target;if(x.id=='ref'){rec().ref=x.value;save()}
if(x.id=='file'){try{const d=JSON.parse(await x.files[0].text());if(typeof d.xp!='number')throw 0;if(!confirm('Abhi ka data badal jayega. Restore karein?'))return;S={...fresh(),...d};migrate();render();toast('Restore ho gaya')}catch{toast('Sahi backup file nahi hai')}}});
function migrate(){if(!S.v){try{if(S.saved)localStorage.setItem(KEY+'_v1_backup',JSON.stringify(S))}catch{}S.v=2}S.start??=Math.min(Date.now(),...Object.values(S.days).map(x=>Date.parse(x.on+'T00:00')));save()}
load().then(()=>{migrate();render();tick();setInterval(tick,500);navigator.storage?.persist?.()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('./service-worker.js');
