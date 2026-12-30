'use strict';
const KEY='missionOfficer';
const day=(d=new Date())=>d.toLocaleDateString('sv');
const $=s=>document.querySelector(s),num=id=>Number($('#'+id).value)||0;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const idb=()=>new Promise(r=>{try{const q=indexedDB.open(KEY,1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch{r(null)}});
function save(){S.saved=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}db?.transaction('s','readwrite').objectStore('s').put(S,'state')}
async function load(){let a,b;try{a=JSON.parse(localStorage.getItem(KEY))}catch{}db=await idb();if(db)b=await new Promise(r=>{const q=db.transaction('s').objectStore('s').get('state');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)});const x=(b?.saved||0)>(a?.saved||0)?b:a;if(x)S={...fresh(),...x}}
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t.h);t.h=setTimeout(()=>t.style.display='none',2800)}
const card=(h,b)=>`<section class="card">${h?`<h2>${h}</h2>`:''}${b}</section>`;
const btn=(a,t,c='',v='')=>`<button class="${c}" data-a="${a}" data-v="${v}">${t}</button>`;
const Q=['जिस दिन मन बहाने बनाए, उसी दिन अपने सपनों की वजह याद करना।','एक मुश्किल दिन तुम्हारी पूरी यात्रा को परिभाषित नहीं करता।','आज की मेहनत उस जिंदगी की नींव है जिसे तुम बनाना चाहते हो।','शुरुआत छोटी हो सकती है, पर आज होनी चाहिए।','हर हल किया सवाल तुम्हें कुर्सी के एक कदम पास लाता है।','रुकना पड़े तो रुको, पर लौटना मत भूलो।','अनुशासन खुद से सज़ा नहीं, खुद का साथ है।','पूरा पहाड़ नहीं, बस अगला कदम देखो।','तलब एक लहर है; उठती है और उतर भी सकती है।','कल का पछतावा नहीं, आज का एक घंटा काम आएगा।','धीरे चलो, पर अपनी दिशा पकड़े रहो।'];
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

const H=36e5,DAY=24*H;
const fresh=()=>({saved:0,j:{acc:0,since:0,last:0,run:1},best:0,log:[],snd:0,still:0,notif:0});
let S=fresh(),db,tab='Astra',month=new Date();
const fmt=s=>[s/3600|0,(s/60|0)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':');
const time=()=>S.j.acc+(S.j.since?Math.max(0,Date.now()-S.j.since):0);
const hours=()=>Math.min(720,time()/H|0),days=()=>S.best/24|0;
const HR='First Spark,Energy Pulse,Awakening,First Relic,Power Surge,Crystal Resonance,Guardian Signal,Thunder Charge,Azure Flame,Rune Whisper,Iron Will,Half-Day Halo,Silent Storm,Golden Current,Star Thread,Sky Forge,Aegis Light,Comet Trail,Deep Focus,Royal Aura,Tempest Eye,Dawn Gate,Final Ascent,Day Sovereign'.split(',');
const DN='Spark Outline,Golden Rim,Navy Heart,Crystal Seed,Inner Circle,Honour Ribbon,Mission Engraving,Officer Engraving,Rivets of Resolve,Crystal Bloom,Left Thunder,Right Thunder,Storm Aura,Eight-Point Star,Left Laurel,Right Laurel,Royal Border,Sapphire Gems,Guardian Shield,Sovereign Clasp,Crown of Command,Left Wing,Right Wing,Ancient Runes,Astral Orbit,Phoenix Feathers,Constellation,Celestial Ring,Ascension Beams,THE OFFICER’S MEDAL'.split(',');
const R=[['⚡','Thunder Core',4,'Rare','A caged bolt'],['🔥','Eternal Flame',12,'Rare','Fire that never fades'],['🛡️','Celestial Shield',24,'Epic','A wall of starlight'],['💠','Astral Prism',120,'Epic','Seven-fold light'],['👑','Storm Crown',240,'Legendary','Crowned in cloud'],['🗡️','Astral Sword',360,'Legendary','Forged from a comet'],['🪽','Lightning Wings',480,'Mythic','Wings of blue fire'],['🔮','Sky Oracle',600,'Mythic','Sees the last gate'],['🌟','Astra Eternal',720,'Eternal','The final light']];
const STG=['Crystal Awakening','Energy Formation','Thunder Awakening','Storm Ascension','Celestial Power','Ultimate Transformation','ASTRA ETERNAL AWAKENING'];
const stage=d=>STG[d>=30?6:d>=26?5:Math.max(0,Math.ceil(d/5)-1)];
const P=(d,c='#ffd36b',w=3,f='none')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const C=(r,c,w=3,f='none',x='')=>`<circle cx="100" cy="100" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}" ${x}/>`;
const around=(n,r,g)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n} 100 100)">${g(100,100-r)}</g>`).join('');
const txt=(t,y,s=10)=>`<text x="100" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="#ffe6a3">${t}</text>`;
const flip=s=>`<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`;
const bolt=P('M38 55L22 96H36L24 140','#4fd8ff',4),leaf=[0,1,2,3,4,5].map(i=>`<ellipse cx="56" cy="100" rx="4" ry="10" fill="#e8b84a" transform="rotate(${-75+i*30} 100 100)"/>`).join(''),wing=P('M45 80L4 55L18 88L2 96L24 112L12 130L48 122Z','#ffd36b',2,'#1d4e9e');
/* [paint order, svg] for day 1..30 */
const PART=[[5,C(58,'#ffd36b',5,'none','stroke-dasharray="9 5"')+txt('✦',113,38)],[6,C(55,'#d9a633',6)],[4,C(53,'none',0,'#0d2250')],[8,P('M100 80L112 100L100 120L88 100Z','#bff4ff',2,'#35c8ff')],[7,C(44,'#ffd36b',1.5)],[3,P('M76 140L66 196L86 182L100 196L96 150M124 140L134 196L114 182L100 196L104 150','#ffd36b',2,'#153a80')],[9,txt('MISSION',70)],[9,txt('OFFICER',139)],[8,around(12,49,(x,y)=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff1c2"/>`)],[9,P('M100 74L118 100L100 126L82 100Z','#fff',1.5)],[10,bolt],[10,flip(bolt)],[0,C(76,'#35c8ff',12,'none','opacity=".25" class="pulse"')],[7,around(8,40,(x,y)=>P(`M${x} ${y}l5 18h-10z`,'none',0,'#d9a633'))],[11,leaf],[11,flip(leaf)],[5,C(63,'#f5cc62',3)],[12,around(4,59,(x,y)=>`<circle cx="${x}" cy="${y}" r="5" fill="#2f7bff" stroke="#fff"/>`)],[7,P('M78 84H122V104Q120 122 100 130Q80 122 78 104Z','#ffd36b',2,'#1d4e9e88')],[12,P('M88 38V26H112V38','#ffd36b',5)],[13,P('M72 30L68 6L86 18L100 0L114 18L132 6L128 30Z','#fff1c2',2,'#d9a633')],[2,wing],[2,flip(wing)],[6,around(8,67,(x,y)=>`<text x="${x-3}" y="${y+3}" font-size="8" fill="#8fe6ff">ᚱ</text>`)],[1,`<g class="spin"><ellipse cx="100" cy="100" rx="96" ry="42" fill="none" stroke="#8fe6ff"/><circle cx="196" cy="100" r="4" fill="#fff"/></g>`],[1,P('M50 130L6 165L46 154L28 188L70 148M150 130L194 165L154 154L172 188L130 148','#ff9d3c',3)],[13,around(10,88,(x,y)=>`<text x="${x-4}" y="${y+6}" fill="#fff" font-size="10">✦</text>`)],[1,C(92,'#ffd36b',2,'none','stroke-dasharray="2 9" class="spin"')],[0,around(16,70,(x,y)=>P(`M${x} ${y}V${y-28}`,'#8fe6ff',2))],[0,C(80,'#ffd36b',18,'none','opacity=".35" class="pulse"')+txt('✦ ETERNAL ✦',162,9)]];
const medal=(n,cls='')=>`<svg viewBox="0 0 200 200" class="medal ${cls}" role="img" aria-label="Officer medal stage ${n}">${PART.slice(0,n).sort((a,b)=>a[0]-b[0]).map(p=>p[1]).join('')||C(56,'#46557a',2,'none','stroke-dasharray="4 8"')}</svg>`;
let N=0,drag=null;
const fill=()=>hours()>=720?1:(time()%DAY)/DAY;
const castle=c=>`<svg class="castle ${c}" viewBox="0 0 100 120"><path fill="#0a0d2a" stroke="#5b3fc4" d="M0 120V80H8V52L13 36L18 52V70H28V30L34 4L40 30V65H48V48L54 32L60 48V86L78 96L100 120Z"/><path stroke="#ffc85a" stroke-width="3" d="M13 60v7M34 40v8M34 56v8M54 58v7M22 84v7M44 80v7"/></svg>`;
const stream=(id,a,b,d,c)=>`<svg class="stream ${c}" viewBox="0 0 200 200"><linearGradient id="${id}"><stop stop-color="${a}" stop-opacity="0"/><stop offset=".5" stop-color="${a}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></linearGradient><path d="${d}" fill="none" stroke="url(#${id})" stroke-width="7" opacity=".25"/><path d="${d}" fill="none" stroke="url(#${id})" stroke-width="1.8"/></svg>`;
function core(full,cls=''){const d=hours()/24|0,id='c'+(++N),faces='<polygon stroke="#ffffff55" stroke-width=".8" stroke-linejoin="round"/>'.repeat(18);
const shard=(x,y)=>P(`M${x} ${y}l6 14l-6 11l-6-11z`,'#cdb8ff',1,d>19?'#e8b84a':'#6a3fe0');
return`<div class="orb ${full?'full':''} ${cls}">${full?'':castle('cl')+castle('cr')}<i class="zones"></i><i class="arc"></i><i class="aura a1"></i><i class="aura a2"></i><i class="aura a3"></i><i class="halo"></i>${days()&&!full?`<div class="back">${medal(Math.min(30,days()))}</div>`:''}<i class="ped"></i>${stream(id+'s1','#22e8ff','#7b4dff','M14 138C20 70 130 40 184 62','s1')}${stream(id+'s2','#ff45d0','#7b4dff','M188 112C170 172 50 178 18 96','s2')}${stream(id+'s3','#ffd36b','#22e8ff','M60 22C150 6 196 90 150 160','s3')}<i class="dust d1"></i><i class="dust d2"></i><b class="tw t1">✦</b><b class="tw t2">✦</b><b class="tw t3">✦</b><div class="tilt"><svg viewBox="0 0 200 200" class="core" role="img" aria-label="Astra crystal"><defs><clipPath id="${id}"><path class="liq"/></clipPath><radialGradient id="${id}r"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ff7ae0" stop-opacity="0"/></radialGradient></defs>
${around(Math.min(10,d/2|0),82,shard)}${d>=15?C(88,'#ffd36b',1.5,'none','stroke-dasharray="1 11" class="spin"'):''}${d>=10?`<g opacity=".7">${bolt+flip(bolt)}</g>`:''}<g class="dim">${faces}</g><g class="lit" clip-path="url(#${id})">${faces}</g><ellipse class="pulse" cx="100" cy="100" rx="20" ry="46" fill="url(#${id}r)" opacity=".55"/>${Array.from({length:Math.min(30,days())},(_,i)=>`<g transform="rotate(${i*12} 100 100)">${P(i==days()-1?'M100 6l7 9l-7 9l-7-9z':'M100 10l4 5l-4 5l-4-5z','#fff',1,'#ffc233')}</g>`).join('')}<g class="strike">${bolt+flip(bolt)}</g><path d="M34 193H68M132 193H166" stroke="#ffd36b" stroke-width="1"/><text class="pct" x="100" y="196" text-anchor="middle" font-size="10" font-weight="800" fill="#ffe6a3"></text></svg></div><div class="orbit o1"><i></i></div><div class="orbit o2"><i></i></div><div class="orbit o3"><i></i></div></div>`}
/* 3D crystal: 14 points, 18 faces, projected into SVG */
const ringPts=(y,r)=>Array.from({length:6},(_,i)=>[r*Math.cos(i*Math.PI/3),y,r*Math.sin(i*Math.PI/3)]);
const PTS=[[0,-80,0],...ringPts(-36,38),...ringPts(34,31),[0,76,0]];
const FACES=[0,1,2,3,4,5].flatMap(i=>{const j=(i+1)%6;return[[i,[0,1+j,1+i]],[i,[1+i,1+j,7+j,7+i]],[i,[7+i,7+j,13]]]});
function draw(o,ts,still){const a=still?.4:ts/3200+(drag?.o==o?(drag.d||0)/50:0),f=o.classList.contains('full')?1:fill(),gold=days()>24;
const p=PTS.map(([x,y,z])=>{const X=x*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-x*Math.sin(a);return[X,y*.97-Z*.22,Z*.97+y*.22]});
const list=FACES.map(([i,v])=>{const c=[0,1,2].map(k=>v.reduce((t,n)=>t+p[n][k],0)/v.length),l=Math.hypot(...c)||1;return{z:c[2],l:Math.max(0,(-.5*c[0]-.6*c[1]+.62*c[2])/l),h:gold&&i%2?42:250+65*Math.sin(i*Math.PI/3),pts:v.map(n=>`${(100+p[n][0]).toFixed(1)},${(100+p[n][1]).toFixed(1)}`).join(' ')}}).sort((x,y)=>x.z-y.z);
for(const g of['dim','lit'])o.querySelectorAll(`.${g} polygon`).forEach((e,i)=>{const q=list[i];e.setAttribute('points',q.pts);e.setAttribute('fill',g=='lit'?`hsl(${q.h},92%,${36+46*q.l}%)`:`hsl(${q.h},55%,${11+30*q.l}%)`)});
const y=178-f*160;o.querySelector('.liq').setAttribute('d','M0 210L'+Array.from({length:21},(_,i)=>`${i*10} ${(y+(still||f>=1?0:3*Math.sin(i*.8+ts/450))).toFixed(1)}`).join('L')+'L200 210Z');
const q=Math.round(f*100);if(o.dataset.p!=q){o.dataset.p=q;o.dataset.t=Math.min(3,f*4|0);o.style.setProperty('--p',q)}o.querySelector('.pct').textContent=(f*100).toFixed(2)+'%';const e=(.25+.75*Math.sqrt(Math.min(1,time()/(720*H)))).toFixed(2);if(o.dataset.e!=e){o.dataset.e=e;o.style.setProperty('--e',e)}}
const calm=matchMedia('(prefers-reduced-motion:reduce)');let seen=0;
function frame(ts){requestAnimationFrame(frame);if(document.hidden||ts-seen<50)return;seen=ts;document.querySelectorAll('.orb').forEach(o=>{if(!$('#party').hidden&&!o.closest('#party'))return;const r=o.getBoundingClientRect();if(r.height&&r.bottom>0&&r.top<innerHeight)draw(o,ts,S.still||calm.matches)})}
requestAnimationFrame(frame);
const lim=(v,m)=>Math.max(-m,Math.min(m,v));
function burst(o){o.classList.add('zap');navigator.vibrate?.(30);const k=Array.from({length:14},(_,i)=>{const e=document.createElement('i');e.className='spk';e.style.setProperty('--a',i*360/14+'deg');o.append(e);return e});setTimeout(()=>{o.classList.remove('zap');k.forEach(e=>e.remove())},700)}
document.addEventListener('pointerdown',e=>{const o=e.target.closest('.orb');if(!o)return;drag={o,x:e.clientX,y:e.clientY,m:0};o.setPointerCapture(e.pointerId)});
document.addEventListener('pointermove',e=>{if(!drag)return;const x=e.clientX-drag.x,y=e.clientY-drag.y,t=drag.o.firstElementChild;drag.m=Math.max(drag.m,Math.hypot(x,y));drag.d=x;t.style.transition='none';t.style.transform=`translate(${lim(x*.5,60)}px,${lim(y*.4,45)}px) rotateY(${lim(x*.6,45)}deg) rotateX(${lim(-y*.6,40)}deg)`});
const drop=e=>{if(!drag)return;const t=drag.o.firstElementChild;t.style.transition='';t.style.transform='';if(e.type=='pointerup'&&drag.m<8)burst(drag.o);drag=null};
document.addEventListener('pointerup',drop);document.addEventListener('pointercancel',drop);
function sync(){const h=hours(),j=S.j;if(h<=j.last)return null;for(let k=j.last+1;k<=h;k++)S.log.push([j.run,k,Math.round(Date.now()-(time()-k*H))]);const from=j.last;j.last=h;S.best=Math.max(S.best,h);if(h>=720&&j.since){j.acc=720*H;j.since=0}save();return[from,h]}
function boom(){if(!S.snd)return;try{const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.type='sawtooth';o.frequency.setValueAtTime(110,0);o.frequency.exponentialRampToValueAtTime(30,a.currentTime+1.2);g.gain.setValueAtTime(.25,0);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+1.3);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+1.3);o.onended=()=>a.close()}catch{}}
function show(html,hue=0,storm){const p=$('#party');p.innerHTML=`<div class="${storm?'storm':''}" style="--h:${hue}deg"><i class="wave"></i>${html}<p><button>Continue</button></p></div>`;p.hidden=false;const c=p.querySelector('.orb');if(c)burst(c);p.onclick=e=>{if(e.target.tagName!='BUTTON')return;p.hidden=true;const v=$('#view .orb');if(!v)return;burst(v);if(p.querySelector('.orb.day')){$('#view .now')?.classList.add('pop');v.classList.add('new');v.classList.add('day');setTimeout(()=>v.classList.remove('day'),2000)}};if(storm)boom()}
const finale=()=>show(`<div class="final"><div class="f1">${core(true,'day')}</div><div class="f2">${medal(30)}<h2>30 DAYS OF DISCIPLINE — MISSION COMPLETED.</h2><p>ASTRA ASCENSION · 🌟 Astra Eternal</p></div></div>`,0,1);
function celebrate([a,h]){const d=h/24|0,up=d>(a/24|0),name=up?DN[d-1]:HR[(h-1)%24];if(S.notif&&window.Notification?.permission=='granted')navigator.serviceWorker?.ready.then(r=>r.showNotification('PROJECT ASTRA',{body:name+' unlocked',icon:'icons/icon-192.png'}));if(h>=720)return finale();show(up?`${core(true,'day')}${medal(d)}<h2>Day ${d}: ${name}</h2><p>Medal upgrade unlocked. ${stage(d)}</p>`:`${core()}<h2>Hour ${h}: ${name}</h2><p>${h-a>1?`${h-a} hours added while you were away.`:'The core absorbs new energy.'}</p>`,up?40:(h%24)*15,up||h%4==0)}
function nowMedal(){const n=Math.min(30,days());return`<div class="now"><b class="gold">${n?`Level ${n}: ${DN[n-1]}`:`🔒 Level 1: ${DN[0]}`}</b><br><small>${n<30?`Day ${Math.min(30,(time()/DAY|0)+1)} chal raha hai · agla medal <span id="nx"></span> mein`:'Sab 30 level poore'}</small>${n>1?`<div class="shelf">${Array.from({length:n-1},(_,i)=>`<div>${medal(n-1-i)}<small>Level ${n-1-i}</small></div>`).join('')}</div>`:''}</div>`}
const E=(x,y,a,b,c,f='none',w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" stroke="${c}" fill="${f}" stroke-width="${w}"/>`;
const many=(n,g)=>Array.from({length:n},(_,i)=>g(i)).join(''),G='#ffd36b',CY='#5ff0ff',V2='#b88cff',MG='#ff6ad5',O='#ff9d3c';
const lamp=x=>E(x,205,10,4,G,'#7a4a12')+P(`M${x} 182q9 13 0 20q-9-7 0-20z`,O,1,G);
/* name|description|art (centred on the yogi at 100,100) */
const AS=[
['First Ember','One small flame begins the path.',lamp(100).replace(/100/g,'100')],
['Still Water','The restless surface grows calm.',many(3,i=>E(100,200,55+i*24,9+i*4,CY))],
['Lotus Seat','A steady seat opens beneath you.',many(9,i=>`<path d="M100 215Q82 195 100 170Q118 195 100 215Z" fill="#e0559f" opacity=".8" transform="rotate(${(i-4)*21} 100 215)"/>`)],
['Twin Lamps','Light now stands on both sides.',lamp(12)+lamp(188)],
['Dawn Line','First light touches the horizon.',E(100,185,75,75,'none','#ff9d3c66')+P('M-40 185H240',O,2)],
['Mountain Root','Unmoving, like the hills.',P('M-50 190L10 80L50 140L95 60L150 150L185 90L250 190Z','#6f8bd8',2,'#1b2a5cbb')],
['Banyan Shelter','Patience grows wide shade.',many(7,i=>E(-5+i*35,-35+(i%2)*14,32,22,'#3fbf8f','#0f4a3acc'))+P('M-10-30Q10 60 0 190M210-30Q190 60 200 190','#8a6a3a',7)],
['Flowing River','Steady movement, no hurry.',many(4,i=>P(`M-50 ${168+i*12}q40-12 75 0t75 0t75 0t75 0`,CY,2))],
['Stone Circle','Nine stones guard your stillness.',many(9,i=>E(-5+i*26,212-Math.sin(i/8*Math.PI)*16,9,6,'#b9c6ee','#39477a'))],
['First Halo','A quiet ring of radiance.',E(100,52,34,34,G,'#ffd36b22',3)],
['Golden Heart','Strength wakes within.',E(100,108,17,17,'none','#ffd36bcc')+E(100,108,30,30,G)],
['Inner Sun','A warm sun rises behind you.',C(88,O,3,'#ff9d3c44')],
['Thirty-Two Rays','Courage shines in every direction.',around(32,108,(x,y)=>P(`M${x} ${y}v${y%2?16:30}`,G,2))],
['Rising Current','Golden points climb in symbol.',P('M100 175V30',G,2)+many(7,i=>E(100,168-i*21,4,4,'#fff',['#ff5c5c',O,G,'#6dff9a',CY,'#6a7dff',V2][i]))],
['Golden Mandala','Inner order takes a shape.',around(16,92,(x,y)=>P(`M${x} ${y}q15 18 0 34q-15-16 0-34z`,G,1.5,'#ffd36b33'))],
['Moonrise','Calm light replaces heat.',E(178,-22,26,26,'none','#e8f4ff')+E(167,-29,23,23,'none','#14345c')],
['Silent Clouds','Thoughts pass without holding.',[[0,20],[196,55],[10,110],[190,135]].map(([x,y])=>E(x,y,38,11,'none','#bfe9ff55')+E(x+14,y-7,20,11,'none','#bfe9ff55')).join('')],
['Floating Lanterns','Small lights rise around you.',[[5,30],[35,-30],[170,0],[195,80],[20,140],[165,-45]].map(([x,y])=>P(`M${x-7} ${y}h14l-3 18h-8z`,G,1.5,'#ff9d3caa')).join('')],
['Open Sky','Awareness widens ring by ring.',many(4,i=>E(100,100,75+i*24,28+i*13,CY,'none',1.5))],
['Mirror Lake','See clearly, react gently.',many(8,i=>P(`M${25+i*5} ${214+i*9}h${150-i*10}`,CY,3))],
['Indigo Gate','A doorway to clarity appears.',P('M20 200V40Q20-50 100-70Q180-50 180 40V200','#7d6bff',9)+P('M34 200V44Q34-34 100-52Q166-34 166 44V200',V2,2)],
['Point of Light','Attention gathers at one point.',E(100,46,4,4,'none','#fff')+many(8,i=>`<path d="M100 36v-12" stroke="${V2}" stroke-width="2" transform="rotate(${i*45} 100 46)"/>`)],
['Violet Crown','A lotus of light above.',many(7,i=>`<path d="M100 24Q86 2 100-24Q114 2 100 24Z" fill="#b88cffaa" stroke="#fff" transform="rotate(${(i-3)*26} 100 34)"/>`)],
['Clear Prism','Confusion separates into colour.',P('M100-35L205 165H-5Z','#dff6ff',2)+[MG,G,CY].map((c,i)=>P(`M165 90L250 ${55+i*30}`,c,4)).join('')],
['Aurora Veil','The sky answers your calm.',[CY,'#6dff9a',V2,MG].map((c,i)=>P(`M-50 ${-20+i*18}C30 ${-80+i*24} 130 ${40+i*9} 250 ${-50+i*26}`,c+'88',11)).join('')],
['Star Body','You and the night feel close.',[[100,45],[88,92],[113,105],[97,130],[82,160],[122,162],[100,80],[140,182],[62,184]].map(([x,y])=>txt('✦',y,9).replace('x="100"',`x="${x}"`)).join('')],
['Orbit of Worlds','Many worlds, one steady centre.',E(100,110,128,48,V2)+[[-28,110,13,O],[228,110,9,CY],[145,65,6,MG],[40,153,10,G]].map(([x,y,r,c])=>E(x,y,r,r,'#fff',c)).join('')],
['Galaxy Spiral','The cosmos turns around stillness.',many(70,i=>{const a=i*.34,r=22+i*2;return E(100+r*Math.cos(a),90+r*Math.sin(a)*.75,1+i/30,1+i/30,'none',i%2?MG:CY)})],
['Celestial Pillar','Light joins earth and sky.',P('M72-90H128L150 215H50Z','none',0,'#fff6c855')+P('M100-90V20','#fff',4)],
['Astra Ascension','Thirty days complete. The journey is yours.',around(30,118,(x,y)=>txt('✦',y+4,11))+C(104,G,3)+C(112,MG,1.5)+P('M100-88L118-62L100-36L82-62Z','#fff',2,G)]];
const CH=[['Foundation',['#3a1d4f','#0a1030']],['Stability',['#123a63','#07122c']],['Inner Strength',['#8a4a0c','#1a0f2e']],['Calm Awareness',['#0d5c6e','#06142a']],['Clarity',['#35208a','#0c0726']],['Ascension',['#7a1e7a','#05041a']]];
let sel=0;
function scene(n,open){const c=Math.ceil(n/5)-1,[top,bot]=CH[c][1],start=c*5+1;
const list=!open?[]:n==30?[12,15,23,25,28,29,26,27,30]:Array.from({length:n-start+1},(_,i)=>start+i);
const front=[11,14,22,26],art=f=>list.filter(k=>front.includes(k)==f).map(k=>`<g opacity="${k==n?1:.6}">${AS[k-1][2]}</g>`).join('');
return`<div class="scene ${n==30&&open?'finalscene':''}"><svg viewBox="0 0 300 400" role="img" aria-label="Day ${n} scene"><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${open?top:'#111a38'}"/><stop offset="1" stop-color="${bot}"/></linearGradient><rect width="300" height="400" fill="url(#sky)"/>
${many(open?8+n*2:5,i=>E((i*97+n*13)%300,(i*61)%210,i%5?1:2,i%5?1:2,'none','#fff'))}
${open?many(3,i=>E(150,195,45+n*2+i*22,60+n*2+i*24,'none',[G,V2,CY][i]+'1f')):''}<path d="M0 300Q150 ${270-n} 300 300V400H0Z" fill="#070b1d"/>
<g transform="translate(50 90)">${art(false)}
<g fill="#10183a" stroke="${open&&n>10?G:'#7f9bea'}" stroke-width="1.8" stroke-linejoin="round"><circle cx="100" cy="30" r="9"/><circle cx="100" cy="54" r="19"/><path d="M92 71V80Q68 86 62 112L48 156L68 166L80 124L82 164H118L120 124L132 166L152 156L138 112Q132 86 108 80V71Z"/><path d="M38 188Q40 164 82 158H118Q160 164 162 188Q150 204 100 196Q50 204 38 188Z"/><path d="M68 166Q84 158 100 170Q116 158 132 166Q120 184 100 180Q80 184 68 166Z"/></g>
<path d="M92 52q4 3 8 0M104 52q4 3 8 0" transform="translate(-2)" stroke="#aebfff" fill="none"/>${art(true)}</g>
${open?'':txt('🔒',60,34).replace('x="100"','x="150"')}</svg></div>`}
function ascension(){const done=Math.min(30,days()),now=Math.min(30,(time()/DAY|0)+1),n=sel&&sel<=done?sel:done,show=n||1,[name,desc]=AS[show-1];
return`<section class="card asc"><h2>ASTRA ASCENSION</h2><small>The 30-Day Inner Evolution</small>${scene(show,!!n)}<h3 class="gold">Day ${show}: ${name}</h3><p>${n?`${desc}<br>🏵️ Seal of ${name} earned`:'Unlocks after 24 active hours.'}</p><small>${CH[Math.ceil(show/5)-1][0]} · symbolic art only, not a real awakening process or a promise of powers.</small></section>`
+CH.map((c,j)=>card(`Days ${j*5+1}–${j*5+5}: ${c[0]}`,`<div class="path">${many(5,i=>{const k=j*5+i+1;return btn('see',k<=done?k:k==now?`${k}<small>now</small>`:'🔒',`${k<=done?'open':''} ${k==now?'cur':''} ${k==n?'sel':''}`,k)})}</div>`)).join('')}
const V={
Astra(){const h=hours(),d=h/24|0,run=S.j.since,next=Math.min(720,h+1),r=R.filter(x=>S.best>=x[2]);
return`<p class="center gold">Every hour builds discipline. Every day brings me closer to my mission.</p>`
+card('ASTRA CORE',core()+nowMedal()+`<p class="center"><small>Chhuo, ya pakad kar ghumao ✨</small></p><p class="center">${stage(d)}</p><p class="big" id="t"></p><p class="center"><small>${run?'Journey active':time()?'Rest Mode: paused':'Not started'}</small></p>`+(h<720?btn('toggle',run?'🌙 Rest Mode (pause)':time()?'▶ Resume':'▶ Start my commitment','pri wide'):btn('finale','Replay final cinematic','pri wide')))
+(h<720?card('',`<details><summary>➕ Pehle ka poora kiya samay jodo</summary><div class="row"><input id="ah" type="number" min="0" inputmode="numeric" placeholder="Ghante" aria-label="Ghante"><input id="am" type="number" min="0" max="59" inputmode="numeric" placeholder="Minute" aria-label="Minute"></div>${btn('add','Samay jodo','pri wide')}</details>`):'')+card(`30-DAY MISSION: Day ${Math.min(30,d+1)}/30`,`<div class="dial" id="dial"><span id="dt"></span></div><p>Hour cycle <b id="ht"></b></p><div class="bar"><i id="hb"></i></div><small>${h} hours done. Next: ${h<720?`hour ${next}, ${HR[(next-1)%24]}`:'all complete'}</small>`)
+card("OFFICER'S MEDAL",`${medal(days())}<p class="center">${days()}/30 earned permanently</p>`+(days()<30?`<div class="row"><div class="center">${medal(days()+1,'locked')}<small>Next: ${DN[days()]}</small></div><div class="center">${medal(Math.min(30,d+1),'locked')}<small>Today: ${DN[Math.min(29,d)]}</small></div></div>`:''))
+card('Relics earned',r.map(x=>`<span class="badge">${x[0]} ${x[1]}</span>`).join('')||'First relic at hour 4.')
+card('Recent milestones',S.log.slice(-5).reverse().map(x=>`<p class="tl">Hour ${x[1]}: ${HR[(x[1]-1)%24]}</p>`).join('')||'Your timeline starts after hour 1.')
+btn('urge','I AM FACING AN URGE – START 10 MINUTE CHALLENGE','urge')+btn('reset','Reset journey','wide')},
Medal(){return card("OFFICER'S MEDAL",medal(days())+`<p class="center">A symbolic self-development award. Not an SSC qualification or government honour, and no promise of selection.</p>`)+(days()>=30?card('Certificate of Completion',`<div class="cert">PROJECT ASTRA<h2>30 DAYS OF DISCIPLINE — MISSION COMPLETED.</h2>Symbolic personal certificate<br>${new Date((S.log.find(x=>x[1]==720)||[0,0,Date.now()])[2]).toLocaleDateString('en-IN')}</div>`+btn('finale','Replay cinematic','pri wide')):'')+card('30 stages',`<div class="tiles">${DN.map((n,i)=>`<div class="center">${medal(i+1,i<days()?'':'locked')}<small>${i<days()?'':'🔒 '}Day ${i+1}: ${n}</small></div>`).join('')}</div>`)},
Ascend(){return ascension()},
Relics(){return card('ASTRA RELICS',R.map((x,i)=>`<details class="relic ${S.best>=x[2]?x[3]:'locked'}"><summary><b>${x[0]}</b> ${x[1]} · ${x[3]}</summary><p class="reveal">${x[4]}. Unlocks at ${x[2]} active hours.</p></details>`).join(''))},
Log(){const y=month.getFullYear(),m=month.getMonth(),n={};S.log.forEach(x=>{const k=day(new Date(x[2]));n[k]=(n[k]||0)+1});
return card(month.toLocaleString('en',{month:'long',year:'numeric'}),`<div class="row">${btn('mon','‹','',-1)}${btn('mon','›','',1)}</div><div class="cal">${'<span></span>'.repeat(new Date(y,m,1).getDay())}${Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>{const c=n[day(new Date(y,m,i+1))];return`<span class="${c?'done':''}">${i+1}<br><small>${c?c+'h':''}</small></span>`}).join('')}</div>`)+card('Chronicles',S.log.slice(-60).reverse().map(x=>{const h=x[1],d=h/24;return`<p class="tl">Run ${x[0]} · Hour ${h}: ${HR[(h-1)%24]}${h%24?'':`<br>🏅 Day ${d}: ${DN[d-1]}`}${R.filter(r=>r[2]==h).map(r=>`<br>${r[0]} ${r[1]}`).join('')}<br><small>${new Date(x[2]).toLocaleString('en-IN')}</small></p>`}).join('')||'Nothing yet.')},
More(){return card('Settings',btn('set',`Sound: ${S.snd?'On':'Off'}`,'wide','snd')+btn('set',`Reduced motion: ${S.still?'On':'Off'}`,'wide','still')+btn('notify',`Notifications: ${S.notif?'On':'Off'}`,'wide')+'<small>Alerts appear only while the app is running.</small>')+card('Backup',btn('export','Download JSON backup','pri wide')+'<input type="file" id="file" accept=".json" aria-label="Restore backup">')+card('आज का विचार',Q[(Date.now()/864e5|0)%Q.length])+card('Support','Tele-MANAS: <a href="tel:14416">14416</a>')}};
function clocks(){if(!$('#t'))return;if($('#nx'))$('#nx').textContent=fmt(Math.max(0,(days()+1)*DAY-time())/1000|0);const t=Math.min(720*H,time()),s=x=>fmt(x/1000|0);$('#t').textContent=`${t/DAY|0}d ${s(t%DAY)}`;$('#ht').textContent=s(H-t%H)+' left';$('#hb').style.width=t%H/H*100+'%';$('#dt').textContent=s(t%DAY);$('#dial').style.setProperty('--p',t%DAY/DAY*100)}
function render(){document.body.className=S.still?'still':'';$('#view').innerHTML=V[tab]();$('#nav').innerHTML=[['Astra','💎'],['Medal','🏅'],['Ascend','🧘'],['Relics','🔮'],['Log','📜'],['More','⚙️']].map(([n,e])=>btn('tab',e+'<br>'+n,n==tab?'on':'',n)).join('');clocks()}
function tick(){const u=sync();if(u){render();celebrate(u)}clocks();urgeTick()}
const A={tab:v=>{tab=v;scrollTo(0,0)},urge:openUrge,act:activity,close:closeUrge,
check:k=>{const ok=Number($('#ans').value)==U.ans;toast(ok?'Sahi!':'Koi baat nahi, ek aur try karo.');activity(k)},
out:r=>{((S.urges??={})[day()]??=[]).push({r,at:Date.now()});if(r=='Abhi bhi hai'){U.end=Date.now()+6e5;activity('Move')}else closeUrge()},
add:()=>{const h=num('ah'),m=num('am'),ms=h*H+m*6e4;if(!Number.isInteger(h)||!Number.isInteger(m)||h<0||m<0||m>59||!ms||time()+ms>720*H){toast('Sahi ghante aur minute likho');return false}if(!confirm(`${h} ghante ${m} minute jodein? Isse khule medals aur relics hamesha rahenge.`))return false;sync();const first=!S.j.since&&!time();S.j.acc+=ms;if(first)S.j.since=Date.now();const u=sync();if(u)celebrate(u)},
toggle:()=>{const j=S.j;sync();if(j.since){j.acc=time();j.since=0}else j.since=Date.now()},
reset:()=>{if(!confirm('Reset the current journey to zero? Medals, relics and history stay.'))return false;sync();S.j={acc:0,since:0,last:0,run:S.j.run+1}},
set:k=>{S[k]=S[k]?0:1},notify:()=>{if(S.notif)S.notif=0;else window.Notification?.requestPermission().then(p=>{S.notif=p=='granted'?1:0;save();render()})},
finale,see:k=>{if(+k>days()){toast('Yeh din abhi locked hai');return false}sel=+k;scrollTo(0,0)},mon:v=>{month=new Date(month.getFullYear(),month.getMonth()+ +v,1)},
export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download=`astra-${day()}.json`;a.click()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(A[a](b.dataset.v)===false)return;if(!['urge','act','check','close','export','finale','tab','mon'].includes(a))save();if(!['urge','act','check','out','close','export','finale'].includes(a))render()});
document.addEventListener('change',async e=>{if(e.target.id!='file')return;try{const d=JSON.parse(await e.target.files[0].text());if(!d.j&&typeof d.xp!='number')throw 0;if(d.log&&!d.log.every(x=>x.every(Number.isFinite)))throw 0;if(!confirm('Replace current data with this backup?'))return;S={...fresh(),...d};save();render()}catch{toast('Not a valid backup file')}});
load().then(()=>{const u=sync();render();if(u)celebrate(u);setInterval(tick,1000);navigator.storage?.persist?.()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('./service-worker.js');

document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('paused',document.hidden));
