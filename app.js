'use strict';
const SUB=['Mathematics','Reasoning','English','GK','Computer','Typing / DEST'],KEY='missionOfficer',XPL=700;
const day=(d=new Date())=>d.toLocaleDateString('sv');
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return day(d)};
const $=s=>document.querySelector(s),num=id=>Number($('#'+id).value)||0;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const fresh=()=>({saved:0,xp:0,exam:day(new Date(Date.now()+30*864e5))+'T09:00',targets:[150,90,90,90,60,30],time:{},done:{},mocks:[],topics:[],urges:{},reviews:{},claim:{},tm:{study:50,brk:10,sub:0,phase:'study',left:3000,end:0,last:0}});
let S=fresh(),tab='Home',month=new Date(),pick='',db;
const idb=()=>new Promise(r=>{try{const q=indexedDB.open(KEY,1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch{r(null)}});
function save(){S.saved=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}db?.transaction('s','readwrite').objectStore('s').put(S,'state')}
async function load(){let a,b;try{a=JSON.parse(localStorage.getItem(KEY))}catch{}db=await idb();if(db)b=await new Promise(r=>{const q=db.transaction('s').objectStore('s').get('state');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)});const x=(b?.saved||0)>(a?.saved||0)?b:a;if(x)S={...fresh(),...x}}
const level=()=>Math.min(30,1+Math.floor(S.xp/XPL));
const rank=l=>l>29?'Mission Complete – Officer Mode':l>25?'Final Mission Phase':['Aspirant','Disciplined Candidate','Serious Officer Candidate','Officer in Training','Elite Candidate'][Math.floor((l-1)/5)];
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t.h);t.h=setTimeout(()=>t.style.display='none',2800)}
function xp(n){const l=level();S.xp+=n;toast(level()>l?`🎉 Level ${level()} unlocked: ${rank(level())}`:`+${n} XP`)}
function once(k,n){if(!S.claim[k]){S.claim[k]=1;xp(n)}}
const secs=(d,i)=>S.time[d]?.[i]||0,total=d=>SUB.reduce((a,_,i)=>a+secs(d,i),0);
const hrs=s=>(s/3600).toFixed(1)+' h';
const isDone=(d,i)=>!!S.done[d]?.[i]||(S.targets[i]>0&&secs(d,i)>=S.targets[i]*60);
const active=d=>total(d)>=1800||!!S.reviews[d];
function streak(){let n=0,i=active(day())?0:1;while(active(ago(i))){n++;i++}return n}
const card=(h,b)=>`<section class="card">${h?`<h2>${h}</h2>`:''}${b}</section>`;
const bar=p=>`<div class="bar"><i style="width:${Math.min(100,p)}%"></i></div>`;
const btn=(a,t,c='',v='')=>`<button class="${c}" data-a="${a}" data-v="${v}">${t}</button>`;
const field=(id,label,type='number',v='')=>`<label><small>${label}</small><input id="${id}" type="${type}" value="${esc(v)}" min="0" step="any"></label>`;
const Q=['जिस दिन मन बहाने बनाए, उसी दिन अपने सपनों की वजह याद करना।','एक मुश्किल दिन तुम्हारी पूरी यात्रा को परिभाषित नहीं करता।','आज की मेहनत उस जिंदगी की नींव है जिसे तुम बनाना चाहते हो।','शुरुआत छोटी हो सकती है, पर आज होनी चाहिए।','हर हल किया सवाल तुम्हें कुर्सी के एक कदम पास लाता है।','रुकना पड़े तो रुको, पर लौटना मत भूलो।','अनुशासन खुद से सज़ा नहीं, खुद का साथ है।','पूरा पहाड़ नहीं, बस अगला कदम देखो।','तलब एक लहर है; उठती है और उतर भी सकती है।','कल का पछतावा नहीं, आज का एक घंटा काम आएगा।','धीरे चलो, पर अपनी दिशा पकड़े रहो।'];
function left(){const m=Math.max(0,Math.floor((new Date(S.exam)-Date.now())/6e4))||0;return`${Math.floor(m/1440)} din ${Math.floor(m/60)%24} ghante ${m%60} min`}
const V={
Home(){const l=level(),h=Object.keys(S.time).some(d=>d<ago(1))||Object.keys(S.reviews).some(d=>d<ago(1)),back=h&&!active(ago(1))&&!S.claim['back'+day()];
const items=[['🪑','Office desk',2],['💺','Pro chair',5],['🖥️','Computer',9],['📚','Bookshelf',13],['🪧','Nameplate',18],['🚪','Premium cabin',24],['🏛️','Govt office',30]];
const hours=Object.keys(S.time).reduce((a,d)=>a+total(d),0)/3600;
const badges=[['First hour',hours>=1],['50 hours',hours>=50],['200 hours',hours>=200],['3-day streak',streak()>=3],['7-day streak',streak()>=7],['First mock',S.mocks.length],['10 mocks',S.mocks.length>=10],['Urge handled',Object.keys(S.urges).length],['Officer',l>=30]];
return btn('urge','I AM FACING AN URGE – START 10 MINUTE CHALLENGE','urge')
+card('',`<h2 class="gold">Level ${l}: ${rank(l)}</h2>${bar(l>29?100:S.xp%XPL/XPL*100)}<small>${S.xp} XP · 🔥 ${streak()} din streak · Aaj ${hrs(total(day()))}</small>`)
+card('SSC CGL Mains countdown',`<p class="big" style="font-size:24px" id="cd">${left()}</p>${field('exam','Exam date badlein','datetime-local',S.exam)}`)
+(back?card('Comeback mission',`<p>Wapas aana hi jeet hai. Ek 25-minute session shuru karo. Tumhara XP aur level surakshit hai.</p>`+btn('back','Start comeback','pri')):'')
+card('Aaj ka vichaar',Q[Math.floor((Date.now()+198e5)/864e5)%Q.length])
+card('Tumhara virtual office',`<div class="office ${l>=30?'gov':l>=24?'cab':''}">${items.map(([e,n,u])=>`<div class="${l<u?'off':''}"><b>${e}</b>${n}<br>${l<u?'🔒 L'+u:''}</div>`).join('')}</div>`)
+card('Badges',badges.map(([n,on])=>`<span class="badge ${on?'':'off'}">🏅 ${n}</span>`).join(''))},
Mission(){const d=day();return card('Aaj ke study missions','<small>Target minute mein. Timer se poora hoga, ya khud tick karo. 50 XP each.</small>')+SUB.map((s,i)=>card(`${isDone(d,i)?'✅ ':''}${s}`,`${bar(S.targets[i]?secs(d,i)/(S.targets[i]*60)*100:0)}<small>${Math.floor(secs(d,i)/60)} / ${S.targets[i]} min</small><div class="row"><input type="number" min="0" aria-label="${s} target" data-t="${i}" value="${S.targets[i]}">${btn('done',S.done[d]?.[i]?'Undo':'Mark done','',i)}</div>`)).join('')},
Timer(){const t=S.tm,week=[6,5,4,3,2,1,0].map(ago),max=Math.max(3600,...week.map(total));
return card(t.phase=='study'?'Focus time':'Break time',`<p class="big" id="clock">${clock()}</p><select id="sub">${SUB.map((s,i)=>`<option value="${i}" ${i==t.sub?'selected':''}>${s}</option>`).join('')}</select><div class="row">${btn('go',t.end?'Pause':t.left<(t.phase=='study'?t.study:t.brk)*60?'Resume':'Start','pri')}${btn('reset','Reset')}</div><div class="row">${btn('preset','50 + 10','','50,10')}${btn('preset','25 + 5','','25,5')}</div><div class="row">${field('cs','Study min','number',t.study)}${field('cb','Break min','number',t.brk)}${btn('custom','Set')}</div>`)
+card('Aaj',SUB.map((s,i)=>`<div class="row"><span>${s}</span><b>${Math.floor(secs(day(),i)/60)} min</b></div>`).join(''))
+card(`Last 7 din: ${hrs(week.reduce((a,d)=>a+total(d),0))}`,week.map(d=>`<small>${d.slice(5)}: ${hrs(total(d))}</small>${bar(total(d)/max*100)}`).join(''))},
Mocks(){const m=[...S.mocks].sort((a,b)=>a.date.localeCompare(b.date)),p=m.map(x=>x.got/x.total*100),avg=p.reduce((a,b)=>a+b,0)/p.length;
const pts=p.map((v,i)=>[p.length>1?10+i*280/(p.length-1):150,110-Math.max(0,v)]);
return card('Naya mock',field('mn','Mock name','text')+field('md','Date','date',day())+`<div class="row">${field('mt','Total marks')}${field('mg','Obtained')}</div><div class="row">${field('mc','Correct')}${field('mw','Incorrect')}${field('mm','Minutes')}</div>`+btn('mock','Save mock','pri'))
+card('Score trend (%)',m.length?`<svg viewBox="0 0 300 120"><polyline fill="none" stroke="#2ee6ff" stroke-width="2" points="${pts.join(' ')}"/>${pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#ffc94d"/>`).join('')}</svg><p>Average ${avg.toFixed(1)}%${m.length>1?` · Pichhle se ${(p.at(-1)-p.at(-2)).toFixed(1)} points`:''}</p>`+m.map(x=>`<p><b>${esc(x.name)}</b> (${esc(x.date)})<br><small>${+x.got}/${+x.total}, accuracy ${(x.c/(x.c+x.w)*100||0).toFixed(0)}%, ${+x.c} sahi, ${+x.w} galat, ${+x.mins} min</small> ${btn('delm','Delete','',x.id)}</p>`).reverse().join(''):'Pehla mock save karo, graph yahan banega.')
+card('Weak topics',field('tp','Topic','text')+btn('topic','Add topic','pri')+S.topics.map((x,i)=>`<div class="row"><span>${esc(x.n)}</span>${btn('cycle',['Pending','Revised','Mastered'][x.s],'',i)}${btn('delt','✕','',i)}</div>`).join(''))},
Review(){const d=day(),r=S.reviews[d],y=month.getFullYear(),mo=month.getMonth(),stats=r=>`<p>Padhai ${hrs(+r.secs)} · Missions ${+r.done}/6 · Mocks ${+r.mocks} · Revised ${+r.rev} · Urges handled ${+r.urges}</p>`;
return card('1-minute night review',stats(snap())+field('tom','Kal ek cheez behtar karunga','text',r?.tom||'')+btn('review','Save review','pri'))
+card(month.toLocaleString('en',{month:'long',year:'numeric'}),`<div class="row">${btn('mon','‹ Pichhla','',-1)}${btn('mon','Agla ›','',1)}</div><div class="cal">${'SMTWTFS'.split('').map(x=>`<small>${x}</small>`).join('')}${'<span></span>'.repeat(new Date(y,mo,1).getDay())}${Array.from({length:new Date(y,mo+1,0).getDate()},(_,i)=>{const k=day(new Date(y,mo,i+1));return btn('pick',i+1,S.reviews[k]?'done':'',k)}).join('')}</div>`+(pick?`<p><b>${pick}</b></p>${S.reviews[pick]?stats(S.reviews[pick])+esc(S.reviews[pick].tom):'Is din ka review nahi hai.'}`:''))},
Backup(){return card('Backup aur restore',`<p>Data sirf is phone ke browser mein rehta hai. Har hafte backup lo.</p>${btn('export','Download JSON backup','pri')}<label><small>Restore file chunein</small><input type="file" id="file" accept=".json"></label>`)+card('Akele mat jhelo','<p>Agar aadat ya tension bhaari lage, to counsellor se baat karna samajhdari hai. India mein Tele-MANAS: <a style="color:var(--cy)" href="tel:14416">14416</a></p>')}};
const snap=()=>{const d=day();return{secs:total(d),done:SUB.filter((_,i)=>isDone(d,i)).length,mocks:S.mocks.filter(m=>m.date==d).length,rev:S.topics.filter(t=>t.on==d).length,urges:S.urges[d]?.length||0}};
function render(){$('#view').innerHTML=V[tab]();$('#nav').innerHTML=[['Home','🏠'],['Mission','🎯'],['Timer','⏱️'],['Mocks','📈'],['Review','🌙'],['Backup','💾']].map(([n,e])=>btn('tab',e+'<br>'+n,n==tab?'on':'',n)).join('')}
/* timer: uses timestamps, so it stays correct in background or after restart */
const remain=()=>S.tm.end?Math.max(0,Math.ceil((S.tm.end-Date.now())/1000)):S.tm.left;
const fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`,clock=()=>fmt(remain());
function credit(){const t=S.tm;if(!t.end||t.phase!='study')return;const n=Math.floor((Math.min(Date.now(),t.end)-t.last)/1000);if(n<1)return;const d=day();(S.time[d]??={})[t.sub]=secs(d,t.sub)+n;t.last+=n*1000;
const k='min'+d,m=Math.floor(total(d)/60),g=m-(S.claim[k]||0);if(g>0){S.claim[k]=m;const l=level();S.xp+=g;if(level()>l)toast('🎉 Level '+level())}
if(isDone(d,t.sub))once('m'+d+t.sub,50)}
function phase(p){const t=S.tm;t.phase=p;t.end=0;t.left=(p=='study'?t.study:t.brk)*60}
function start(){const t=S.tm;t.last=Date.now();t.end=t.last+t.left*1000}
function tick(){const t=S.tm;if(t.end){credit();if(!remain()){const w=t.phase;phase(w=='study'?'break':'study');navigator.vibrate?.([300,100,300]);toast(w=='study'?'Shabash! Ab break lo.':'Break khatam. Agla session shuru karo.');save();if(tab=='Timer')render()}else{if($('#clock'))$('#clock').textContent=clock();if(Date.now()-S.saved>5000)save()}}
if($('#cd'))$('#cd').textContent=left();urgeTick()}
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
check:k=>{const ok=Number($('#ans').value)==U.ans;toast(ok?'Sahi!':'Koi baat nahi, ek aur try karo.');activity(k)},
out:r=>{const d=day();(S.urges[d]??=[]).push({r,at:Date.now()});if(S.urges[d].length<=3)xp(30);if(r=='Abhi bhi hai'){U.end=Date.now()+6e5;activity('Move');toast('Theek hai. Jagah badlo, ek round aur.')}else closeUrge()},
done:i=>{const d=day();const x=S.done[d]??={};x[i]=!x[i];if(x[i])once('m'+d+i,50)},
go:()=>{const t=S.tm;if(t.end){credit();t.left=remain();t.end=0}else start()},
reset:()=>{credit();phase('study')},
preset:v=>{credit();[S.tm.study,S.tm.brk]=v.split(',').map(Number);phase('study')},
custom:()=>A.preset(`${Math.min(180,Math.max(1,num('cs')))},${Math.min(60,Math.max(1,num('cb')))}`),
back:()=>{once('back'+day(),60);credit();S.tm.study=25;S.tm.brk=5;phase('study');start();tab='Timer'},
mock:()=>{const m={id:Date.now(),name:$('#mn').value.trim(),date:$('#md').value,total:num('mt'),got:Number($('#mg').value),c:num('mc'),w:num('mw'),mins:num('mm')};if(!m.name||!m.date||m.total<=0||$('#mg').value===''||m.got>m.total){toast('Name, date aur sahi marks bharo');return false}S.mocks.push(m);xp(100)},
delm:v=>{if(!confirm('Mock delete karein?'))return false;S.mocks=S.mocks.filter(m=>m.id!=v)},
topic:()=>{const n=$('#tp').value.trim();if(!n)return false;S.topics.push({n,s:0})},
cycle:i=>{const t=S.topics[i];t.s=(t.s+1)%3;t.on=t.s?day():''},delt:i=>{S.topics.splice(i,1)},
review:()=>{S.reviews[day()]={...snap(),tom:$('#tom').value.trim()};once('r'+day(),40)},
mon:v=>{month=new Date(month.getFullYear(),month.getMonth()+ +v,1)},pick:v=>{pick=v},
export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download=`mission-officer-${day()}.json`;a.click()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(A[a](b.dataset.v)===false)return;save();if(!['urge','act','check','out','close','export'].includes(a))render()});
document.addEventListener('change',async e=>{const x=e.target;
if(x.dataset.t){S.targets[x.dataset.t]=Math.max(0,+x.value||0)}else if(x.id=='exam'&&x.value){S.exam=x.value}else if(x.id=='sub'){credit();S.tm.sub=+x.value}else if(x.id=='file'){try{const d=JSON.parse(await x.files[0].text());if(typeof d.xp!='number'||!Array.isArray(d.mocks)||!d.tm)throw 0;if(!confirm('Abhi ka data badal jayega. Restore karein?'))return;S={...fresh(),...d};toast('Restore ho gaya')}catch{toast('Yeh sahi backup file nahi hai');return}}else return;save();render()});
load().then(()=>{render();tick();setInterval(tick,500);navigator.storage?.persist?.()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){credit();save()}});
if('serviceWorker'in navigator)navigator.serviceWorker.register('./service-worker.js');
