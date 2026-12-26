// «آخر إشارة» (الشكل الجديد): وحدة لعب خاصة بالغرفة (رسم وحركة وصوت). الحلول مش هون: بتنفحص بقواعد Firebase.
// المحرّك (ui/esc.js) بيدير اللوبي والوقت والمقاعد والشات والمايك والنتيجة.
const W0=2000,H0=1125;
const CSS=`__CSS__`;
export function init(api){
const B=(api.base||'')+'esc/ls/';
if(!document.getElementById('lxcss')){const s=document.createElement('style');s.id='lxcss';s.textContent=CSS.replace(/url\(esc\/ls\//g,'url('+B);document.head.appendChild(s);const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=Cairo:wght@600;700;800&display=swap';document.head.appendChild(l)}
const EN=()=>api.lang==='en',T=(a,e)=>EN()?e:a,E=(c,h)=>{const d=document.createElement('div');if(c)d.className=c;if(h!=null)d.innerHTML=h;return d};
const root=E('lx');root.innerHTML=`<div class="lx-st"><div class="lx-tn"></div><div class="lx-dk"></div><div class="lx-li"></div><button class="lx-ar l" aria-label="‹"><i></i></button><button class="lx-ar r" aria-label="›"><i></i></button><button class="lx-bk" aria-label="↩"><i></i></button><div class="lx-fx"></div><div class="lx-bag"></div><div class="lx-msg"></div><div class="lx-pp"></div></div>`;
const q=s=>root.querySelector(s),ST=q('.lx-st'),TN=q('.lx-tn'),DK=q('.lx-dk'),FX=q('.lx-fx'),BAG=q('.lx-bag'),MSG=q('.lx-msg'),PP=q('.lx-pp');
const RM=()=>api.R,XW=s=>({...((RM().xw||{})[s]||{}),...(pend[s]&&pend[s].t?pend[s].o:{})}),clamp=(v,a,b)=>v<a?a:v>b?b:v,sleep=ms=>new Promise(r=>setTimeout(r,ms)),now=()=>api.sNow(),sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ===== الحالة: المشترك من الغرفة، والشخصي على الجوال ===== */
const KEY=()=>'ls_'+(RM().id||'')+'_'+((RM().meta||{}).x0||0);let U={room:'a',wall:0,f:{}},V=null,vLoad=0;
const loadU=()=>{let u=null;try{u=JSON.parse(localStorage.getItem(KEY()))}catch(e){}U=u&&typeof u==='object'?u:{room:'a',wall:0};U.f=U.f||{};U.x0=(RM().meta||{}).x0||0},save=()=>{try{localStorage.setItem(KEY(),JSON.stringify(U))}catch(e){}};
const once=k=>U.f[k]?false:(U.f[k]=1,save(),true);
const solved=p=>api.solved(p),SE=['s1','s2','s3','s4'],mine=()=>api.mySeats(),me=()=>mine()[0],own=i=>mine().includes(SE[i]),seatU=i=>(RM().xs||{})[SE[i]],nameOf=u=>u?api.cname(u):'';
const crew=()=>{const o=[];SE.forEach((s,i)=>{const u=seatU(i);if(u&&!o.includes(u)&&((RM().players||{})[u]||{}).on!==false)o.push(u)});return o},lead=()=>own(0);
const WHO=[['د. نعمان','Dr. Numan'],['د. سلمى','Dr. Salma'],['المهندس رائد','Engineer Raed'],['د. هيام','Dr. Hiyam']];
// حالة لحظية: كل مقعد بيكتب عن حاله بس، والقيمة المشتركة = آخر وحدة انكتبت (kT)
const pend={};function put(s,o){if(!s)return;const p=pend[s]=pend[s]||{o:{},t:0};Object.assign(p.o,o);const r=RM();r.xw=r.xw||{};r.xw[s]={...(r.xw[s]||{}),...o};if(p.t)return;p.t=setTimeout(()=>{const v=p.o;p.o={};p.t=0;api.update(api.rr('xw/'+s),{t:api.serverTimestamp(),...v}).catch(e=>console.warn('xw',e&&e.message))},90)}
const last=k=>{let b=null,t=-1,w='';SE.forEach(s=>{const v=XW(s);if(v[k]!=null&&(v[k+'T']||0)>t){b=v[k];t=v[k+'T']||0;w=s}});return b==null?null:{v:b,t,s:w}},val=(k,d)=>{const l=last(k);return l?l.v:d},say=(k,v,x)=>put(me(),{[k]:v,[k+'T']:Math.round(now()),...x});
const byMe=l=>l&&mine().includes(l.s);
async function solve(p,a){if(solved(p))return true;for(let i=0;i<4;i++){const w=(RM().cool||0)-Date.now();if(w>0)await sleep(w+150);if(solved(p))return true;const c=RM().cool;if(await api.submit(p,a,'quiet')||solved(p))return true;if(RM().cool!==c)return false;await sleep(1300)}return false}
// المضيف (صاحب s1) بيحكم بالأشياء اللي بدها حكم واحد
const AUTH={};let rqS={};const ask=(k,p)=>{const m=me(),old=String(XW(m).rq||'').split(';').filter(Boolean).slice(-3),id=Math.max(Math.round(now()),rqS[m]||0)+1;rqS[m]=id;put(m,{rq:[...old,id+'~'+k+'~'+p].join(';')})},ast=k=>{try{return JSON.parse(XW('s1')['g_'+k])}catch(e){return null}},aput=(k,s)=>put('s1',{['g_'+k]:JSON.stringify(s)});
/* ===== المقاس: كل الرسم بمساحة 2000×1125 ===== */
let K=1;const fit=()=>{const w=ST.offsetWidth;if(w){K=w/W0;ST.style.setProperty('--k',K)}};new ResizeObserver(fit).observe(ST);
const RC=n=>api.rc?api.rc(n):n.getBoundingClientRect(),PXY=e=>api.xy?api.xy(e):[e.clientX,e.clientY];
const wp=e=>{const r=RC(ST),p=PXY(e);return[(p[0]-r.left)/r.width*W0,(p[1]-r.top)/r.height*H0]};
const I=n=>B+n+'.webp',PRE={};const pre=n=>!n?Promise.resolve(null):PRE[n]||(PRE[n]=new Promise(r=>{const m=new Image();m.onload=()=>{m.ok=1;m.decode?m.decode().then(()=>r(m),()=>r(m)):r(m)};m.onerror=()=>{delete PRE[n];r(null)};m.src=I(n);IMG[n]=m})),IMG={};
const img=n=>{if(!IMG[n])pre(n);const m=IMG[n];return m&&m.ok?m:null};
const ready=(ns,ms=1800)=>Promise.race([Promise.all(ns.filter(Boolean).map(pre)),sleep(ms)]);
const put2=(e,x,y,w,h)=>{e.style.left=x+'px';e.style.top=y+'px';if(w!=null)e.style.width=w+'px';if(h!=null)e.style.height=h+'px';return e};
function pic(n,x,y,w,h){const m=document.createElement('img');m.src=I(n);m.alt='';m.draggable=false;m.className='lx-im';return put2(m,x,y,w,h)}
const cvs=(w,h,x,y,W,H)=>{const k=document.createElement('canvas');k.width=Math.round(w);k.height=Math.round(h);k.className='lx-cv';k.style.pointerEvents='none';return put2(k,x,y,W,H)};
const SV=(h,x,y,w,hh)=>{const d=E('lx-im',`<svg viewBox="${x} ${y} ${w} ${hh}" style="display:block;width:100%;height:100%;overflow:visible">${h}</svg>`);return put2(d,x,y,w,hh)};
function drag(e,o){let on=null;e.style.touchAction='none';e.addEventListener('pointerdown',v=>{if(v.button||busy)return;v.stopPropagation();snd();const p=wp(v);on={id:v.pointerId,p0:p,p,mv:0,t:Date.now()};if(o.start&&o.start(p,on,v)===false){on=null;return}try{e.setPointerCapture(v.pointerId)}catch(x){}});
  e.addEventListener('pointermove',v=>{if(!on||v.pointerId!==on.id)return;const p=wp(v);on.mv=Math.max(on.mv,Math.hypot(p[0]-on.p0[0],p[1]-on.p0[1]));const d=[p[0]-on.p[0],p[1]-on.p[1]];on.p=p;o.move&&o.move(p,on,d)});
  const up=v=>{if(!on||v.pointerId!==on.id)return;const g=on;on=null;if(g.mv<14&&o.tap&&v.type!=='pointercancel')o.tap(g.p,g);o.end&&o.end(g.p,g)};e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);return e}
/* ===== المشاهد: حيط ← تقريب (رزمة طبقات) ===== */
const WALLS={},ZOOMS={},ACT={},DONE={},LIVE=[],TICK=[];let stack=[],busy=0;const cur=()=>stack[stack.length-1],zoomed=()=>stack.length>1;
function mkView(def){const l=E('lx-l'),v={def,l,id:def.id};v.src=typeof def.img==='function'?def.img():def.img;const m=document.createElement('img');m.className='lx-bg';m.src=I(v.src);m.alt='';m.draggable=false;l.append(m);v.bg=m;v.ui=E('lx-ui');l.append(v.ui);(def.hs||[]).forEach(h=>{const d=E('lx-hs');put2(d,h.r[0],h.r[1],h.r[2]-h.r[0],h.r[3]-h.r[1]);d.dataset.h=h.id;v.ui.append(d)});if(def.open)def.open(v);return v}
function swapImg(v,n,ms=1500){if(!v||v.src===n)return;v.src=n;const old=v.bg,m=document.createElement('img');m.className='lx-bg';m.alt='';m.draggable=false;m.src=I(n);m.style.cssText=old.style.cssText;m.style.opacity=0;old.after(m);v.bg=m;pre(n).then(()=>{const a=m.animate([{opacity:0},{opacity:1}],{duration:ms,easing:'ease-in-out'});m.style.opacity=1;a.onfinish=()=>old.remove()})}
function mkWorld(v){const t=E('lx-t'),w=E('lx-w'),c=E('lx-c');c.append(v.l);w.append(c);t.append(w);t._c=c;return t}
const wallsOf=()=>WALLS[U.room]||WALLS.a;
function showWall(){const v=mkView(wallsOf()[U.wall]);stack.forEach(x=>x.def.close&&x.def.close(x));stack=[v];TN.replaceChildren(mkWorld(v));arrows();warm();if(v.def.enter)v.def.enter(v)}
const arrows=()=>root.classList.toggle('zm',zoomed());
function warm(){const w=wallsOf(),n=w.length;[1,n-1].forEach(d=>{const x=w[(U.wall+d)%n];pre(typeof x.img==='function'?x.img():x.img)});setTimeout(()=>{const l=w[U.wall];l&&(l.pre||[]).forEach(pre)},500)}
let tw=null;const TR=(d,p)=>`rotateY(${d*70*p}deg) translateZ(${-200*p}px)`;
function turnPrep(dir){const n=wallsOf().length;if(n<2)return null;const i=(U.wall+dir+n)%n,v=mkView(wallsOf()[i]),t=mkWorld(v),o=TN.firstChild;t.style.transform=TR(dir,1);t.style.opacity=0;TN.append(t);if(v.def.upd)v.def.upd(v);if(v.def.frame)v.def.frame(v,0,performance.now()/1000);return{dir,i,v,t,o,p:0}}
function turnSet(w,p){w.p=p;w.o.style.transform=TR(-w.dir,p);w.o.style.opacity=1-p*p;w.t.style.transform=TR(w.dir,1-p);w.t.style.opacity=p*(2-p)}
function turnEnd(w,go){busy=1;const a=w.p,b=go?1:0,t0=performance.now(),d=Math.max(180,540*Math.abs(b-a));const f=t=>{const x=Math.min(1,(t-t0)/d),y=1-Math.pow(1-x,3);turnSet(w,a+(b-a)*y);if(x<1)return requestAnimationFrame(f);busy=0;if(go){const o=stack[0];o.def.close&&o.def.close(o);w.o.remove();w.t.style.transform='';stack=[w.v];U.wall=w.i;save();warm();if(w.v.def.enter)w.v.def.enter(w.v);refresh()}else{w.t.remove();w.v.def.close&&w.v.def.close(w.v);w.o.style.transform='';w.o.style.opacity=''}};requestAnimationFrame(f)}
function turn(dir){if(busy||zoomed()||tw)return;const w=turnPrep(dir);if(!w)return;SFX.turn();turnEnd(w,true)}
{let s=null;ST.addEventListener('pointerdown',e=>{snd();if(zoomed()||busy||PP.classList.contains('on')||e.target.closest('.lx-bag,.lx-ar,.lx-end'))return;s={id:e.pointerId,p:wp(e),x:0}});
 addEventListener('pointermove',e=>{if(!s||e.pointerId!==s.id||!root.isConnected)return;const p=wp(e),dx=p[0]-s.p[0],dy=p[1]-s.p[1];if(!tw){if(Math.abs(dx)<34||Math.abs(dx)<Math.abs(dy)*1.2)return;tw=turnPrep(dx<0?1:-1);if(!tw){s=null;return}SFX.turn();s.x=dx}
   const g=(dx-s.x)*-tw.dir;if(g<-20){TN.lastChild.remove();turnSet(tw,0);tw.o.style.transform='';tw.o.style.opacity='';tw=null;return}turnSet(tw,clamp(g/1150,0,.97))},{passive:true});
 const up=e=>{if(!s||e.pointerId!==s.id)return;const w=tw,t=Date.now();s=null;tw=null;if(w){swp=t;turnEnd(w,w.p>.13&&e.type!=='pointercancel')}};addEventListener('pointerup',up);addEventListener('pointercancel',up)}
let swp=0;q('.lx-ar.l').onclick=()=>turn(-1);q('.lx-ar.r').onclick=()=>turn(1);q('.lx-bk').onclick=()=>back();
addEventListener('keydown',e=>{if(!root.isConnected||/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))return;if(e.key==='ArrowLeft')turn(-1);if(e.key==='ArrowRight')turn(1);if(e.key==='Escape')back()});
ST.addEventListener('click',e=>{if(Date.now()-swp<350||busy)return;const h=e.target.closest('[data-h]');if(h&&cur().l.contains(h)){const f=ACT[h.dataset.h];if(f){SFX.tap();f(h)}}});
// التقريب: الكاميرا بتقرّب على مكان الشي نفسه، والصورة القريبة بتطلع فوقه بالزبط
const EASE='cubic-bezier(.5,.02,.2,1)';
async function zoom(id){const z=ZOOMS[id];if(!z||busy)return;busy=1;MSG.classList.remove('on');const o=cur(),at=typeof z.at==='function'?z.at(o):z.at,[x,y,w,h]=at;await ready([typeof z.img==='function'?z.img():z.img,...(z.pre||[])],1500);const v=mkView(z),c=TN.lastChild._c,sx=w/W0,sy=h/H0;v.id=id;v.at=at;if(z.upd)z.upd(v);if(z.frame)z.frame(v,0,performance.now()/1000);SFX.zoom();v.l.style.transform=`translate(${x}px,${y}px) scale(${sx},${sy})`;v.l.style.opacity=0;c.append(v.l);stack.push(v);arrows();const D=z.ms||640;
  v.l.animate([{opacity:0},{opacity:1,offset:.45},{opacity:1}],{duration:D,fill:'forwards'});
  await c.animate([{transform:'none'},{transform:`scale(${1/sx},${1/sy}) translate(${-x}px,${-y}px)`}],{duration:D,easing:EASE,fill:'forwards'}).finished.catch(()=>{});
  c.getAnimations().forEach(a=>a.cancel());v.l.getAnimations().forEach(a=>a.cancel());v.l.style.transform='';v.l.style.opacity='';o.l.style.display='none';busy=0;if(z.enter)z.enter(v);refresh()}
async function unzoom(){if(!zoomed()||busy)return;busy=1;MSG.classList.remove('on');const v=stack.pop(),o=cur(),c=TN.lastChild._c,[x,y,w,h]=v.at,sx=w/W0,sy=h/H0;SFX.unzoom();o.l.style.display='';refresh();if(o.def.frame)o.def.frame(o,0,performance.now()/1000);v.l.style.transform=`translate(${x}px,${y}px) scale(${sx},${sy})`;arrows();v.l.animate([{opacity:1},{opacity:1,offset:.4},{opacity:0,offset:.95},{opacity:0}],{duration:520,fill:'forwards'});
  await c.animate([{transform:`scale(${1/sx},${1/sy}) translate(${-x}px,${-y}px)`},{transform:'none'}],{duration:520,easing:EASE,fill:'forwards'}).finished.catch(()=>{});c.getAnimations().forEach(a=>a.cancel());v.def.close&&v.def.close(v);v.l.remove();busy=0;refresh()}
async function goRoom(r,w=0,o={}){if(busy)return;busy=1;const d=E('lx-blk');FX.append(d);if(o.steps)SFX.steps();await d.animate([{opacity:0},{opacity:1}],{duration:o.ms||650,fill:'forwards',easing:'ease-in'}).finished.catch(()=>{});U.room=r;U.wall=w;save();const f=wallsOf()[w];await ready([typeof f.img==='function'?f.img():f.img],2500);busy=0;showWall();refresh();await d.animate([{opacity:1},{opacity:0}],{duration:900,fill:'forwards',easing:'ease-out'}).finished.catch(()=>{});d.remove()}
/* ===== رسائل وشنطة ودفتر ===== */
let mT=0;function msg(t,ms=2800,up){MSG.textContent=t;MSG.classList.toggle('up',!!up);MSG.classList.add('on');clearTimeout(mT);mT=setTimeout(()=>MSG.classList.remove('on'),ms)}
function bad(t){if(t)msg(t,3600);api.badFx(ST);api.vib&&api.vib([90,50,160]);SFX.wrong()}
let bT=0;const peek=(ms=2800)=>{BAG.classList.add('on');clearTimeout(bT);bT=setTimeout(()=>{bT=0;BAG.classList.remove('on')},ms)};
function paper(h,c=''){PP.innerHTML=`<div class="lx-pc ${c}">${h}</div>`;PP.className='lx-pp on '+c;SFX.paper()}
const unpaper=()=>{if(!PP.classList.contains('on'))return;PP.classList.remove('on');SFX.paper()},DO={};
PP.addEventListener('click',e=>{const a=e.target.closest('[data-do]');if(a){const f=DO[a.dataset.do];f&&f(a);return}if(e.target===PP||e.target.closest('[data-x]'))unpaper()});
const PZN=[],unlocked=k=>{const z=((api.DEF()||{}).pz||{})[k];return !!z&&['rq','rq2','rq3'].every(r=>!z[r]||solved(z[r]))};
const loc=t=>String(api.loc?api.loc(t||''):t||'');
function letters(){const my=SE.map((s,i)=>i).filter(own);BAG.classList.remove('on');if(!my.length)return msg(T('ما معك دفتر','You have no notebook'));const C=RM().clues||{},L=PZN.filter(p=>unlocked(p.k)&&!solved(p.k)),done=PZN.filter(p=>solved(p.k)&&my.some(i=>(C[SE[i]]||{})[p.k]));
  const row=(i,p)=>{const c=(C[SE[i]]||{})[p.k];return c?loc(c.t).split('\n').map(t=>`<p class="k">${esc(t)}</p>`).join(''):''};
  paper(my.map((i,j)=>`<div class="lx-pg"><div class="lx-hd"><div class="lx-ph" style="background-position:${i*100/3}% 0"></div><div><h3>${T('دفتر ','The notebook of ')}${T(...WHO[i])}</h3>${j?'':`<small>${T('هاد الدفتر معك أنت بس. اقرأ اللي فيه لفريقك.','Only you have this notebook. Read it to your team.')}</small>`}${L.length?'':`<p>${T('لا يوجد ما تقرؤه الآن.','Nothing to read right now.')}</p>`}</div></div>${L.map(p=>{const r=row(i,p);return r?`<section><h4>${T(...p.n)}</h4>${j?'':`<p class="g">${T(...p.g)}</p>`}${r}</section>`:''}).join('')}</div>`).join('<hr style="border:0;border-top:2px dashed rgba(60,40,20,.35);margin:3cqh 0">')+(done.length?`<div class="lx-pg"><details><summary>${T('صفحات انتهيتم منها','Finished pages')}</summary>${done.map(p=>`<section class="ok"><h4>${T(...p.n)}</h4>${my.map(i=>row(i,p)).join('')}</section>`).join('')}</details></div>`:''),'pg')}
function hintSheet(){const v=cur(),k0=v.def.pz&&(typeof v.def.pz==='function'?v.def.pz():v.def.pz),k=k0&&unlocked(k0)&&!solved(k0)?k0:(PZN.find(p=>unlocked(p.k)&&!solved(p.k))||{}).k,p=PZN.find(x=>x.k===k);if(!p){msg(T('ما ضل ألغاز هون','No puzzles left here'));return}const n=Math.min((U.f['h_'+k]||0)+1,p.h.length);U.f['h_'+k]=n;save();paper(`<div class="lx-pg"><h3>${T(...p.n)}</h3><p class="g">${T(...p.g)}</p>${p.h.slice(0,n).map(h=>`<p>${T(...h)}</p>`).join('')}${n<p.h.length?`<button class="lx-b" data-do="hint">${T('تلميح آخر','Another hint')}</button>`:''}</div>`,'pg')}
DO.hint=()=>hintSheet();
function mark(){cur().l.querySelectorAll('.lx-hs,.lx-tp').forEach(h=>{h.classList.add('gl');setTimeout(()=>h.classList.remove('gl'),1700)});SFX.shim()}
function back(){if(PP.classList.contains('on'))return unpaper();if(BAG.classList.contains('on')){BAG.classList.remove('on');return}if(cur()&&cur().def.lock&&cur().def.lock(cur()))return;unzoom()}
/* ===== الصوت: كله مولّد بالكود ===== */
let AC=null,OUT=null,DRY=null,REV=null,NB=null,LP={};
const live=()=>root.isConnected&&!document.hidden&&!RM().xe&&!api.muted;
function snd(){if(AC){if(AC.state!=='running'&&live())AC.resume().catch(()=>{});return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();OUT=AC.createDynamicsCompressor();OUT.threshold.value=-14;OUT.ratio.value=5;OUT.connect(AC.destination);DRY=AC.createGain();DRY.gain.value=.85;DRY.connect(OUT);
  REV=AC.createConvolver();const n=AC.sampleRate*1.7|0,b=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){l+=.45*((Math.random()*2-1)-l);d[i]=l*Math.pow(1-i/n,3)*1.7}}REV.buffer=b;const w=AC.createGain();w.gain.value=.5;REV.connect(w).connect(OUT);
  const m=AC.sampleRate*2|0;NB=AC.createBuffer(1,m,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<m;i++)d[i]=Math.random()*2-1;
  // أصوات مستمرة: ريح، طنين كهربا، خشخشة شاشات وراديو، مولّد
  const lp=(k,ty,f,Q,src)=>{const g=AC.createGain(),F=AC.createBiquadFilter();if(ty!=='x')F.type=ty;F.frequency.value=f;F.Q.value=Q;g.gain.value=0;let s;if(src){s=AC.createOscillator();s.type=src;s.frequency.value=f}else{s=AC.createBufferSource();s.buffer=NB;s.loop=true}(src?s:s.connect(F)&&F).connect(g);g.connect(DRY);if(!src){const r=AC.createGain();r.gain.value=.25;g.connect(r).connect(REV)}s.start();LP[k]={g:g.gain,f:src?s.frequency:F.frequency}};
  lp('wind','bandpass',260,.7);lp('hum','x',100,1,'triangle');lp('hum2','x',50,1,'sine');lp('fuzz','bandpass',3000,.4);lp('dyn','x',40,1,'sawtooth');lp('dynn','lowpass',420,.8);lp('tone','x',400,1,'sine')}
const lset=(k,v,f,t=.08)=>{const l=LP[k];if(!l||!AC)return;l.g.setTargetAtTime(live()?v:0,AC.currentTime,t);if(f)l.f.setTargetAtTime(f,AC.currentTime,t)};
const bus=(vol,wet=.3,pan=0)=>{const g=AC.createGain();g.gain.value=vol;let o=g;if(pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=pan;g.connect(p);o=p}o.connect(DRY);if(wet){const w=AC.createGain();w.gain.value=wet;o.connect(w).connect(REV)}return g};
const ok=()=>AC&&AC.state==='running'&&live();
function env(g,t,a,h,r,v){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+a+h);g.gain.exponentialRampToValueAtTime(.0001,t+a+h+r)}
function tn(f,d,v=.2,o={}){if(!ok())return;const t=AC.currentTime+(o.at||0),s=AC.createOscillator(),g=AC.createGain();s.type=o.ty||'sine';const F=Array.isArray(f)?f:[f,f];s.frequency.setValueAtTime(F[0],t);if(F[1]!==F[0])s.frequency.exponentialRampToValueAtTime(F[1],t+d);env(g,t,o.a||.004,o.h||0,d,v);s.connect(g);g.connect(bus(1,o.wet==null?.3:o.wet,o.pan||0));s.start(t);s.stop(t+d+(o.h||0)+.1)}
function ns(d,f0,f1,v=.3,o={}){if(!ok())return;const t=AC.currentTime+(o.at||0),s=AC.createBufferSource();s.buffer=NB;s.loop=true;const f=AC.createBiquadFilter();f.type=o.ty||'bandpass';f.Q.value=o.q||1;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);const g=AC.createGain();env(g,t,o.a||.006,(o.h||0),d,v);s.connect(f).connect(g);g.connect(bus(1,o.wet==null?.35:o.wet,o.pan||0));s.start(t,Math.random()*1.5);s.stop(t+d+(o.h||0)+(o.a||0)+.1)}
const clank=(v=.5,f=1,at=0)=>{[410,763,1190,1874,2630].forEach((h,i)=>tn(h*f*(1+Math.random()*.01),.5-.07*i,v*[.3,.26,.2,.12,.08][i],{at,ty:i<2?'triangle':'sine',wet:.55}));ns(.09,2600,900,v*.55,{at,wet:.4});tn([130*f,60],.22,v*.7,{at,wet:.4})},boom=(v=.8,at=0)=>{tn([86,30],1.3,v,{at,wet:.6});ns(.45,190,50,v*.7,{at,ty:'lowpass',wet:.6})};
const SFX={tap:()=>{tn(520,.05,.05,{ty:'triangle',wet:.15});ns(.04,900,500,.06,{wet:.2})},turn:()=>ns(.5,260,900,.09,{q:.6,a:.12}),zoom:()=>ns(.5,300,1300,.08,{q:.5,a:.18}),unzoom:()=>ns(.42,1100,280,.07,{q:.5,a:.1}),paper:()=>{ns(.16,3600,2200,.16,{q:.6,wet:.15});ns(.2,2400,4200,.1,{at:.09,q:.6,wet:.15})},shim:()=>[880,1320,1760].forEach((f,i)=>tn(f,.5,.05,{at:i*.07,wet:.6})),
 wrong:()=>{tn([190,150],.5,.32,{ty:'sawtooth',wet:.3});tn([143,113],.55,.28,{ty:'square',wet:.3})},right:()=>{[523,659,784].forEach((f,i)=>tn(f,.7,.12,{at:i*.09,wet:.5}))},
 ratch:()=>{ns(.03,2400,1500,.2,{q:2,wet:.12});tn(210,.03,.12,{ty:'square',wet:.1})},trip:()=>{clank(.7,1.2);ns(.5,5200,900,.5,{q:.5,wet:.4});tn([900,60],.4,.25,{ty:'sawtooth'});boom(.4,.05)},power:()=>{clank(.6,.7);tn([38,100],1.6,.35,{ty:'sawtooth',a:.5,h:.3,wet:.5});[0,.35,.52,1.1].forEach(t=>ns(.08,6000,3000,.22,{at:.9+t,q:.7,wet:.5}));boom(.5,.1)},
 ch:()=>{ns(.025,2600,1900,.2,{q:1.5,wet:.15});tn(240,.05,.16,{ty:'triangle',wet:.15})},lockin:()=>{tn(620,.3,.12);tn(930,.45,.1,{at:.09});ns(.18,2600,600,.12)},beep:(v=1)=>tn(1020,.13,.2*v,{h:.07,wet:.35}),sw:()=>{clank(.22,1.7);ns(.03,1800,1200,.35,{wet:.2})},
 strip:()=>{ns(.09,1800,900,.22,{q:.8,wet:.2});tn(330,.04,.08,{ty:'triangle',wet:.1})},step:()=>ns(.03,3200,2300,.2,{q:1.4,wet:.12}),lampon:()=>{ns(.05,3000,1500,.3);tn([90,120],.9,.13,{ty:'sawtooth',a:.1,wet:.3})},pop:()=>{ns(.12,4200,700,.6,{q:.5,wet:.5});tn([420,70],.2,.3,{ty:'square'})},
 whl:()=>{clank(.13,1.5);ns(.025,1600,1100,.3,{q:1.2,wet:.2})},lever:()=>{ns(.5,320,180,.3,{q:3,a:.08});clank(.35,.62,.32)},door:()=>{clank(.9,.42);boom(.9,.1);ns(2.1,150,320,.5,{at:.35,q:2.2,a:.5,h:.3,wet:.7});[.5,.95,1.35].forEach(t=>tn([300,210],.45,.07,{at:t,ty:'sawtooth',wet:.8}));boom(.7,2.2)},rattle:()=>{[0,.09,.2].forEach(t=>clank(.3,.6+Math.random()*.1,t))},steps:()=>[0,.42,.84,1.26].forEach((t,i)=>{ns(.09,420,160,.42,{at:t,q:.8,pan:i%2?.25:-.25,wet:.5})})};
