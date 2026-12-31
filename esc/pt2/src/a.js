// «سرّ البتراء ٢: الجمل الضائع»: وحدة لعب خاصة بالغرفة (رسم وحركة وصوت). الأساس من «آخر إشارة». الحلول مش هون: بتنفحص بقواعد Firebase.
// المحرّك (ui/esc.js) بيدير اللوبي والوقت والمقاعد والشات والمايك والنتيجة.
const W0=2000,H0=1125;
const CSS=`__CSS__`;
export function init(api){
const B=(api.base||'')+'esc/pt2/';
if(!document.getElementById('ztcss')){const s=document.createElement('style');s.id='ztcss';s.textContent=CSS.replace(/url\(esc\/pt2\//g,'url('+B);document.head.appendChild(s);const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Lalezar&family=Baloo+Bhaijaan+2:wght@600;700;800&family=Cairo:wght@600;700;800&display=swap';document.head.appendChild(l)}
const EN=()=>api.lang==='en',T=(a,e)=>EN()?e:a,E=(c,h)=>{const d=document.createElement('div');if(c)d.className=c;if(h!=null)d.innerHTML=h;return d};
const root=E('zt');root.innerHTML=`<div class="zt-st"><div class="zt-tn"></div><div class="zt-dk"></div><div class="zt-li"></div><button class="zt-ar l" aria-label="‹"><i></i></button><button class="zt-ar r" aria-label="›"><i></i></button><button class="zt-bk" aria-label="↩"><i></i></button><div class="zt-fx"></div><div class="zt-bag"></div><div class="zt-msg"></div><div class="zt-pp"></div></div>`;
const q=s=>root.querySelector(s),ST=q('.zt-st'),TN=q('.zt-tn'),DK=q('.zt-dk'),FX=q('.zt-fx'),BAG=q('.zt-bag'),MSG=q('.zt-msg'),PP=q('.zt-pp');
const RM=()=>api.R,XW=s=>({...((RM().xw||{})[s]||{}),...(pend[s]&&pend[s].t?pend[s].o:{})}),clamp=(v,a,b)=>v<a?a:v>b?b:v,sleep=ms=>new Promise(r=>setTimeout(r,ms)),now=()=>api.sNow(),sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ===== الحالة: المشترك من الغرفة، والشخصي على الجوال ===== */
const KEY=()=>'pt2_'+(RM().id||'')+'_'+((RM().meta||{}).x0||0);let U={room:'a',wall:0,f:{}},V=null,vLoad=0;
const loadU=()=>{let u=null;try{u=JSON.parse(localStorage.getItem(KEY()))}catch(e){}U=u&&typeof u==='object'?u:{room:'a',wall:0};U.f=U.f||{};U.x0=(RM().meta||{}).x0||0},save=()=>{try{localStorage.setItem(KEY(),JSON.stringify(U))}catch(e){}};
const once=k=>U.f[k]?false:(U.f[k]=1,save(),true);
const solved=p=>api.solved(p),SE=['s1','s2','s3','s4'],mine=()=>api.mySeats(),me=()=>mine()[0],own=i=>mine().includes(SE[i]),seatU=i=>(RM().xs||{})[SE[i]],nameOf=u=>u?api.cname(u):'';
const crew=()=>{const o=[];SE.forEach((s,i)=>{const u=seatU(i);if(u&&!o.includes(u)&&((RM().players||{})[u]||{}).on!==false)o.push(u)});return o},lead=()=>own(0);
const WHO=[['دفتر النجمة','The star notebook'],['دفتر النخلة','The palm notebook'],['دفتر الشمس','The sun notebook'],['دفتر السمكة','The fish notebook']],WM=[1,2,3,6];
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
function pic(n,x,y,w,h){const m=document.createElement('img');m.src=I(n);m.alt='';m.draggable=false;m.className='zt-im';return put2(m,x,y,w,h)}
const cvs=(w,h,x,y,W,H)=>{const k=document.createElement('canvas');k.width=Math.round(w);k.height=Math.round(h);k.className='zt-cv';k.style.pointerEvents='none';return put2(k,x,y,W,H)};
const SV=(h,x,y,w,hh)=>{const d=E('zt-im',`<svg viewBox="${x} ${y} ${w} ${hh}" style="display:block;width:100%;height:100%;overflow:visible">${h}</svg>`);return put2(d,x,y,w,hh)};
function drag(e,o){let on=null;e.style.touchAction='none';e.addEventListener('pointerdown',v=>{if(v.button||busy)return;v.stopPropagation();snd();const p=wp(v);on={id:v.pointerId,p0:p,p,mv:0,t:Date.now()};if(o.start&&o.start(p,on,v)===false){on=null;return}addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);try{e.setPointerCapture(v.pointerId)}catch(x){}});
  e.addEventListener('pointermove',v=>{if(!on||v.pointerId!==on.id)return;const p=wp(v);on.mv=Math.max(on.mv,Math.hypot(p[0]-on.p0[0],p[1]-on.p0[1]));const d=[p[0]-on.p[0],p[1]-on.p[1]];on.p=p;o.move&&o.move(p,on,d)});
  const up=v=>{if(!on||v.pointerId!==on.id)return;const g=on;on=null;removeEventListener('pointerup',up,true);removeEventListener('pointercancel',up,true);if(v.type==='pointercancel')g.p=g.p0;else if(g.mv<14&&o.tap)o.tap(g.p,g);o.end&&o.end(g.p,g)};e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);return e}
/* ===== المشاهد: حيط ← تقريب (رزمة طبقات) ===== */
const WALLS={},ZOOMS={},ACT={},DONE={},LIVE=[],TICK=[];let stack=[],busy=0;const cur=()=>stack[stack.length-1],zoomed=()=>stack.length>1;
function mkView(def){const l=E('zt-l'),v={def,l,id:def.id};v.src=typeof def.img==='function'?def.img():def.img;const m=document.createElement('img');m.className='zt-bg';m.decoding='sync';m.src=I(v.src);m.alt='';m.draggable=false;l.append(m);v.bg=m;v.ui=E('zt-ui');l.append(v.ui);(def.hs||[]).forEach(h=>{const d=E('zt-hs');put2(d,h.r[0],h.r[1],h.r[2]-h.r[0],h.r[3]-h.r[1]);d.dataset.h=h.id;v.ui.append(d)});if(def.open)def.open(v);return v}
function swapImg(v,n,ms=1500){if(!v||v.src===n)return;v.src=n;const old=v.bg,m=document.createElement('img');m.className='zt-bg';m.alt='';m.draggable=false;m.src=I(n);m.style.cssText=old.style.cssText;m.style.opacity=0;old.after(m);v.bg=m;pre(n).then(()=>{const a=m.animate([{opacity:0},{opacity:1}],{duration:ms,easing:'ease-in-out'});m.style.opacity=1;a.onfinish=()=>old.remove()})}
function mkWorld(v){const t=E('zt-t'),w=E('zt-w'),c=E('zt-c');c.append(v.l);w.append(c);t.append(w);t._c=c;return t}
const wallsOf=()=>WALLS[U.room]||WALLS.a;
function showWall(){const v=mkView(wallsOf()[U.wall]);stack.forEach(x=>x.def.close&&x.def.close(x));stack=[v];TN.replaceChildren(mkWorld(v));arrows();warm();if(v.def.enter)v.def.enter(v)}
const arrows=()=>{root.classList.toggle('zm',zoomed());root.classList.toggle('n1',wallsOf().length<2);root.classList.toggle('ar',!EN())};
function warm(){const w=wallsOf(),n=w.length;[1,n-1].forEach(d=>{const x=w[(U.wall+d)%n];pre(typeof x.img==='function'?x.img():x.img)});setTimeout(()=>{const l=w[U.wall];l&&(l.pre||[]).forEach(pre)},500)}
let tw=null;const TR=(d,p)=>`rotateY(${d*70*p}deg) translateZ(${-200*p}px)`;
function turnPrep(dir){const n=wallsOf().length;if(n<2)return null;const i=(U.wall+dir+n)%n,v=mkView(wallsOf()[i]),t=mkWorld(v),o=TN.firstChild;t.style.transform=TR(dir,1);t.style.opacity=0;TN.append(t);if(v.def.upd)v.def.upd(v);if(v.def.frame)v.def.frame(v,0,performance.now()/1000);return{dir,i,v,t,o,p:0}}
function turnSet(w,p){w.p=p;w.o.style.transform=TR(-w.dir,p);w.o.style.opacity=1-p*p;w.t.style.transform=TR(w.dir,1-p);w.t.style.opacity=p*(2-p)}
function turnEnd(w,go){busy=1;const a=w.p,b=go?1:0,t0=performance.now(),d=Math.max(180,540*Math.abs(b-a));const f=t=>{const x=Math.min(1,(t-t0)/d),y=1-Math.pow(1-x,3);turnSet(w,a+(b-a)*y);if(x<1)return requestAnimationFrame(f);busy=0;if(go){const o=stack[0];o.def.close&&o.def.close(o);w.o.remove();w.t.style.transform='';stack=[w.v];U.wall=w.i;save();warm();if(w.v.def.enter)w.v.def.enter(w.v);refresh()}else{w.t.remove();w.v.def.close&&w.v.def.close(w.v);w.o.style.transform='';w.o.style.opacity=''}};requestAnimationFrame(f)}
function turn(dir){if(busy||zoomed()||tw)return;const w=turnPrep(dir);if(!w)return;SFX.turn();turnEnd(w,true)}
{let s=null;ST.addEventListener('pointerdown',e=>{snd();if(zoomed()||busy||PP.classList.contains('on')||e.target.closest('.zt-bag,.zt-ar,.zt-end'))return;s={id:e.pointerId,p:wp(e),x:0}});
 addEventListener('pointermove',e=>{if(!s||e.pointerId!==s.id||!root.isConnected)return;const p=wp(e),dx=p[0]-s.p[0],dy=p[1]-s.p[1];if(!tw){if(Math.abs(dx)<34||Math.abs(dx)<Math.abs(dy)*1.2)return;tw=turnPrep(dx<0?1:-1);if(!tw){s=null;return}SFX.turn();s.x=dx}
   const g=(dx-s.x)*-tw.dir;if(g<-20){TN.lastChild.remove();turnSet(tw,0);tw.o.style.transform='';tw.o.style.opacity='';tw=null;return}turnSet(tw,clamp(g/1150,0,.97))},{passive:true});
 const up=e=>{if(!s||e.pointerId!==s.id)return;const w=tw,t=Date.now();s=null;tw=null;if(w){swp=t;turnEnd(w,w.p>.13&&e.type!=='pointercancel')}};addEventListener('pointerup',up);addEventListener('pointercancel',up)}
let swp=0;q('.zt-ar.l').onclick=()=>turn(-1);q('.zt-ar.r').onclick=()=>turn(1);q('.zt-bk').onclick=()=>back();
addEventListener('keydown',e=>{if(!root.isConnected||/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))return;if(e.key==='ArrowLeft')turn(-1);if(e.key==='ArrowRight')turn(1);if(e.key==='Escape')back()});
ST.addEventListener('click',e=>{if(Date.now()-swp<350||busy)return;const h=e.target.closest('[data-h]');if(h&&cur().l.contains(h)){const f=ACT[h.dataset.h];if(f){SFX.tap();f(h)}}});
// التقريب: الكاميرا بتقرّب على مكان الشي نفسه، والصورة القريبة بتطلع فوقه بالزبط
const EASE='cubic-bezier(.5,.02,.2,1)';
// الحركة: المشهدين طبقتين ثابتات على كرت الشاشة، بيترسموا كاملين قبل ما تبلّش، والحركة محسوبة سلفاً. قبلها الجوال كان يعرض أسود ويرجف بين فريم والثاني
let wk=0;const rafs=n=>new Promise(r=>{const f=()=>n-->0?requestAnimationFrame(f):r();f()}),decAll=l=>Promise.race([Promise.all([...l.querySelectorAll('img')].map(m=>m.decode?m.decode().catch(()=>{}):0)),new Promise(r=>setTimeout(r,600))]);
async function walk(o,v,b,D,op){const[x,y,w,h=w*H0/W0]=v.at,sx=w/W0,sy=h/H0,L=v.l,P=o.l,KP=[],KL=[];for(let i=0;i<=24;i++){const e=b?i/24:1-i/24,ax=1+(1/sx-1)*e,ay=1+(1/sy-1)*e;KP.push({transform:`matrix(${ax},0,0,${ay},${-ax*x*e},${-ay*y*e})`});KL.push({transform:`matrix(${ax*sx},0,0,${ay*sy},${ax*x*(1-e)},${ay*y*(1-e)})`,opacity:Math.max(0,Math.min(1,op(e)))})}
  L.style.opacity=b?.012:.99;await decAll(b?L:P);await rafs(4);wk=1;const q={duration:D,fill:'both',easing:EASE},A=[P.animate(KP,q),L.animate(KL,q)];await Promise.all(A.map(a=>a.finished)).catch(()=>{});wk=0;return()=>{L.style.opacity='';A.forEach(a=>a.cancel())}}
async function zoom(id){const z=ZOOMS[id];if(!z||busy)return;busy=1;MSG.classList.remove('on');const o=cur(),at=typeof z.at==='function'?z.at(o):z.at,[x,y,w,h]=at;await ready([typeof z.img==='function'?z.img():z.img,...(z.pre||[])],1500);const v=mkView(z),c=TN.lastChild._c;v.id=id;v.at=at;if(z.upd)z.upd(v);if(z.frame)z.frame(v,0,performance.now()/1000);SFX.zoom();v.l.style.opacity=.012;c.append(v.l);stack.push(v);arrows();const D=z.ms||640;
  const end=await walk(o,v,1,D,e=>e/.55);end();busy=0;if(z.enter)z.enter(v);refresh();rafs(3).then(()=>{if(stack[stack.length-2]===o)o.l.style.display='none'})}
async function unzoom(){if(!zoomed()||busy)return;busy=1;MSG.classList.remove('on');const v=stack.pop(),o=cur();SFX.unzoom();o.l.style.display='';refresh();if(o.def.frame)o.def.frame(o,0,performance.now()/1000);arrows();
  const end=await walk(o,v,0,520,e=>e/.55);v.def.close&&v.def.close(v);v.l.remove();end();busy=0;refresh()}
async function goRoom(r,w=0,o={}){if(busy)return;busy=1;const d=E('zt-blk');FX.append(d);if(o.steps)SFX.steps();await d.animate([{opacity:0},{opacity:1}],{duration:o.ms||650,fill:'forwards',easing:'ease-in'}).finished.catch(()=>{});U.room=r;U.wall=w;save();const f=wallsOf()[w];await ready([typeof f.img==='function'?f.img():f.img],2500);busy=0;showWall();refresh();await d.animate([{opacity:1},{opacity:0}],{duration:900,fill:'forwards',easing:'ease-out'}).finished.catch(()=>{});d.remove()}
/* ===== رسائل وشنطة ودفتر ===== */
let mT=0;function msg(t,ms=2800,up){MSG.textContent=t;MSG.classList.toggle('up',!!up);MSG.classList.add('on');clearTimeout(mT);mT=setTimeout(()=>MSG.classList.remove('on'),ms);msgAt()}
// رسالتنا اللي فوق بتنزل تحت رسالة الموقع («فلان حلّ…») إذا طلعوا سوا
let mI=0;function msgAt(){clearInterval(mI);const at=()=>{if(!MSG.classList.contains('on')){clearInterval(mI);return}let y='';const q=document.getElementById('est2');if(MSG.classList.contains('up')&&q&&q.classList.contains('xon')){let t=0,e=MSG.offsetParent;while(e&&e.id!=='ez'){t+=e.offsetTop;e=e.offsetParent}y=Math.max(0,q.offsetTop+q.offsetHeight+6-t)+'px'}if(MSG.style.top!==y)MSG.style.top=y};at();mI=setInterval(at,120)}
function bad(t){if(t)msg(t,3600);api.badFx(ST);api.vib&&api.vib([90,50,160]);SFX.wrong()}
let bT=0;const peek=(ms=2800)=>{BAG.classList.add('on');clearTimeout(bT);bT=setTimeout(()=>{bT=0;BAG.classList.remove('on')},ms)};
function paper(h,c=''){PP.innerHTML=`<div class="zt-pc ${c}">${h}</div>`;PP.className='zt-pp on '+c;PP._l=0;SFX.paper()}
const unpaper=()=>{if(!PP.classList.contains('on'))return;PP.classList.remove('on');SFX.paper()},DO={};
PP.addEventListener('click',e=>{const a=e.target.closest('[data-do]');if(a){const f=DO[a.dataset.do];f&&f(a);return}if(e.target===PP||e.target.closest('[data-x]'))unpaper();else if(PP.classList.contains('bk')){const r=RC(PP.firstChild),x=(PXY(e)[0]-r.left)/r.width;if(x<.3||x>.7)bkGo((x<.5)===!EN()?1:-1);else unpaper()}else if(!e.target.closest('button,a,input,textarea,[data-do],[data-give]'))unpaper()});
const PZN=[],unlocked=k=>{const z=((api.DEF()||{}).pz||{})[k];return !!z&&['rq','rq2','rq3'].every(r=>!z[r]||solved(z[r]))};
const loc=t=>String(api.loc?api.loc(t||''):t||'');
const DRAW={};
function letters(){const my=SE.map((s,i)=>i).filter(own);BAG.classList.remove('on');if(!my.length)return msg(T('ليس معك دفتر','You have no notebook'));const C=RM().clues||{},p=PZN.find(p=>unlocked(p.k)&&!solved(p.k));
  const pg=i=>{const c=p&&(C[SE[i]]||{})[p.k];return`<section><h3><i class="mo" style="--m:${WM[i]}"></i>${T(...WHO[i])}</h3>${c?`<div class="dr" data-s="${i}"></div>${loc(c.t).split('\n').map(t=>`<p class="k">${esc(t)}</p>`).join('')}`:`<p>${T('لا يوجد ما تقرؤه الآن.','Nothing to read right now.')}</p>`}</section>`};
  if(p&&my.length<3){const n1=my.length<2,H=`<h2>${T(...p.n)}</h2><p class="g">${T(...p.g)}</p>`,sm=`<small>${T('هذه الصفحة معك أنت فقط. احكِ لأصحابك ما فيها!','Only you have this page. Tell your friends what is on it!')}</small>`;paper(`<div class="zt-pg nb${n1?' n1':''}"><div class="p1">${H}${n1?sm:pg(my[0])}</div><div class="p2">${pg(my[n1?0:1])}</div></div>`,'znbk')}else paper(`<div class="zt-pg">${p?`<h2>${T(...p.n)}</h2><p class="g">${T(...p.g)}</p>`:''}<div class="ps n${my.length}">${my.map(pg).join('')}</div><small>${T('هذه الصفحة معك أنت فقط. احكِ لأصحابك ما فيها!','Only you have this page. Tell your friends what is on it!')}</small></div>`,'pg');
  if(p)PP.querySelectorAll('.dr').forEach(d=>{const c=(C[SE[+d.dataset.s]]||{})[p.k];let o=null;try{o=JSON.parse(c.d)}catch(e){}if(o&&DRAW[p.k])DRAW[p.k](d,o);else d.remove()})}
function hintSheet(){const v=cur(),k0=v.def.pz&&(typeof v.def.pz==='function'?v.def.pz():v.def.pz),k=k0&&unlocked(k0)&&!solved(k0)?k0:(PZN.find(p=>unlocked(p.k)&&!solved(p.k))||{}).k,p=PZN.find(x=>x.k===k);if(!p){msg(T('ما ضل ألغاز هون','No puzzles left here'));return}const n=Math.min((U.f['h_'+k]||0)+1,p.h.length);U.f['h_'+k]=n;save();paper(`<div class="zt-pg"><h3>${T(...p.n)}</h3><p class="g">${T(...p.g)}</p>${p.h.slice(0,n).map(h=>`<p>${T(...h)}</p>`).join('')}${n<p.h.length?`<button class="zt-b" data-do="hint">${T('تلميح آخر','Another hint')}</button>`:''}</div>`,'pg')}
DO.hint=()=>hintSheet();
function mark(){cur().l.querySelectorAll('.zt-hs,.zt-tp').forEach(h=>{h.classList.add('gl');setTimeout(()=>h.classList.remove('gl'),1700)});SFX.shim()}
function back(){if(PP.classList.contains('on'))return unpaper();if(BAG.classList.contains('on')){BAG.classList.remove('on');return}if(cur()&&cur().def.lock&&cur().def.lock(cur()))return;unzoom()}
/* ===== الصوت: كله مولّد بالكود ===== */
let AC=null,OUT=null,DRY=null,REV=null,NB=null,LP={};
const live=()=>root.isConnected&&!document.hidden&&!RM().xe&&!api.muted;
function snd(){if(AC){if(AC.state!=='running'&&live())AC.resume().catch(()=>{});return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();OUT=AC.createDynamicsCompressor();OUT.threshold.value=-14;OUT.ratio.value=5;OUT.connect(AC.destination);DRY=AC.createGain();DRY.gain.value=.85;DRY.connect(OUT);
  REV=AC.createConvolver();const n=AC.sampleRate*1.7|0,b=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){l+=.45*((Math.random()*2-1)-l);d[i]=l*Math.pow(1-i/n,3)*1.7}}REV.buffer=b;const w=AC.createGain();w.gain.value=.5;REV.connect(w).connect(OUT);
  const m=AC.sampleRate*2|0;NB=AC.createBuffer(1,m,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<m;i++)d[i]=Math.random()*2-1;
  // أصوات مستمرة: نسيم وصراصير ليل
  const lp=(k,ty,f,Q,src)=>{const g=AC.createGain(),F=AC.createBiquadFilter();if(ty!=='x')F.type=ty;F.frequency.value=f;F.Q.value=Q;g.gain.value=0;let s;if(src){s=AC.createOscillator();s.type=src;s.frequency.value=f}else{s=AC.createBufferSource();s.buffer=NB;s.loop=true}(src?s:s.connect(F)&&F).connect(g);g.connect(DRY);if(!src){const r=AC.createGain();r.gain.value=.25;g.connect(r).connect(REV)}s.start();LP[k]={g:g.gain,f:src?s.frequency:F.frequency}};
  lp('wind','bandpass',260,.7);lp('whl','bandpass',200,1.2);lp('wat','bandpass',900,.5)}
const lset=(k,v,f,t=.08)=>{const l=LP[k];if(!l||!AC)return;l.g.setTargetAtTime(live()?v:0,AC.currentTime,t);if(f)l.f.setTargetAtTime(f,AC.currentTime,t)};
const bus=(vol,wet=.3,pan=0)=>{const g=AC.createGain();g.gain.value=vol;let o=g;if(pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=pan;g.connect(p);o=p}o.connect(DRY);if(wet){const w=AC.createGain();w.gain.value=wet;o.connect(w).connect(REV)}return g};
const ok=()=>AC&&AC.state==='running'&&live();
function env(g,t,a,h,r,v){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+a+h);g.gain.exponentialRampToValueAtTime(.0001,t+a+h+r)}
function tn(f,d,v=.2,o={}){if(!ok())return;const t=AC.currentTime+(o.at||0),s=AC.createOscillator(),g=AC.createGain();s.type=o.ty||'sine';const F=Array.isArray(f)?f:[f,f];s.frequency.setValueAtTime(F[0],t);if(F[1]!==F[0])s.frequency.exponentialRampToValueAtTime(F[1],t+d);env(g,t,o.a||.004,o.h||0,d,v);s.connect(g);g.connect(bus(1,o.wet==null?.3:o.wet,o.pan||0));s.start(t);s.stop(t+d+(o.h||0)+.1)}
function ns(d,f0,f1,v=.3,o={}){if(!ok())return;const t=AC.currentTime+(o.at||0),s=AC.createBufferSource();s.buffer=NB;s.loop=true;const f=AC.createBiquadFilter();f.type=o.ty||'bandpass';f.Q.value=o.q||1;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);const g=AC.createGain();env(g,t,o.a||.006,(o.h||0),d,v);s.connect(f).connect(g);g.connect(bus(1,o.wet==null?.35:o.wet,o.pan||0));s.start(t,Math.random()*1.5);s.stop(t+d+(o.h||0)+(o.a||0)+.1)}
const SFX={tap:()=>{tn(520,.05,.05,{ty:'triangle',wet:.15});ns(.04,900,500,.06,{wet:.2})},turn:()=>ns(.5,260,900,.09,{q:.6,a:.12}),zoom:()=>ns(.5,300,1300,.08,{q:.5,a:.18}),unzoom:()=>ns(.42,1100,280,.07,{q:.5,a:.1}),paper:()=>{ns(.16,3600,2200,.16,{q:.6,wet:.15});ns(.2,2400,4200,.1,{at:.09,q:.6,wet:.15})},shim:()=>[880,1320,1760].forEach((f,i)=>tn(f,.5,.05,{at:i*.07,wet:.6})),
 // نغمات لعوبة: الغلط «بوينغ» بيضحّك، والصح جرس صغير
 wrong:()=>{tn([330,150],.32,.22,{ty:'triangle',wet:.2});tn([170,260],.2,.16,{ty:'sine',at:.17,wet:.2});tn([260,120],.3,.14,{ty:'triangle',at:.32,wet:.2})},right:()=>[659,784,988,1319].forEach((f,i)=>bell(f,.16,i*.1)),
 puff:()=>{ns(.09,900,2600,.16,{q:.6,wet:.2});tn([300,620],.12,.1,{ty:'sine',wet:.2})},off:()=>{ns(.14,2200,500,.13,{q:.6,wet:.2});tn([520,240],.13,.07,{wet:.2})},step:i=>{ns(.07,500,240,.3,{q:.9,wet:.2});tn(392*Math.pow(2,[0,2,4,7,9,12,14][i%7]/12),.3,.1,{ty:'triangle',wet:.4})},
 pick:()=>{ns(.08,1500,2600,.12,{q:.6,wet:.15});tn(420,.06,.06,{ty:'triangle'})},drop:()=>{ns(.09,700,300,.26,{q:.7,wet:.15});tn(196,.1,.14,{ty:'triangle',wet:.2})},roll:()=>{ns(1.2,400,1500,.2,{q:.6,a:.3,wet:.3});[0,.2,.4,.6,.8].forEach((t,i)=>tn(330+i*70,.12,.06,{at:t,ty:'triangle'}))},
 bell:()=>[0,.16,.34].forEach((t,i)=>bell(1480+i*60,.2,t)),steps:()=>[0,.34,.68,1.02].forEach((t,i)=>ns(.08,520,200,.3,{at:t,q:.8,pan:i%2?.25:-.25,wet:.3})),
 baa:()=>{[0,.045,.09,.135,.18,.225].forEach((t,i)=>tn([520-i*8,470-i*8],.05,.11,{at:t,ty:'sawtooth',h:.02,wet:.15}))},neigh:()=>{for(let i=0;i<9;i++)tn([980-i*62,880-i*62],.06,.08,{at:i*.06,ty:'sawtooth',wet:.2})},grunt:()=>{tn([150,96],.55,.24,{ty:'sawtooth',a:.05,wet:.25});tn([152,100],.5,.12,{ty:'square',a:.05})},
 whl:()=>{ns(.16,260,150,.22,{q:1.4,wet:.2});tn(118,.1,.1,{ty:'triangle',wet:.2})},squish:n=>{ns(.1,520+n*90,260,.3,{q:2.4,wet:.12});tn(160+n*34,.09,.1,{ty:'triangle',wet:.15})},dip:()=>{ns(.13,900,340,.28,{q:2,wet:.15});tn([300,520],.1,.1,{wet:.2})},brush:()=>{ns(.32,1700,2600,.2,{q:.7,a:.05,wet:.15})},magic:()=>[523,659,784,1047,1319].forEach((f,i)=>bell(f,.11,i*.08)),rumble:()=>{ns(1.8,120,70,.6,{ty:'lowpass',a:.3,wet:.4});[0,.3,.6,.9,1.2].forEach(t=>tn([180,120],.18,.08,{at:t,ty:'triangle',wet:.4}))},
 hoot:()=>{tn([360,330],.28,.2,{a:.05,wet:.6});tn([340,300],.6,.2,{at:.4,a:.08,wet:.6})},meow:()=>{tn([520,820],.22,.12,{ty:'triangle',a:.04});tn([820,430],.45,.12,{ty:'triangle',at:.22,wet:.4})},snuf:()=>[0,.13,.26,.5].forEach(t=>ns(.08,1400,900,.2,{at:t,q:1.6,wet:.3})),
 drum:s=>{tn([s?190:130,s?90:52],s?.16:.3,s?.22:.5,{wet:.25});ns(.05,s?1800:700,300,s?.08:.2,{wet:.2})},plop:()=>{tn([260,720],.13,.24,{a:.01,wet:.3});tn([200,560],.12,.16,{at:.14,wet:.3});ns(.5,900,260,.3,{at:.03,q:.7,wet:.3})},pull:()=>{ns(.22,420,700,.24,{q:3,a:.03,wet:.2});tn([210,300],.16,.08,{ty:'triangle',wet:.2})},gulp:()=>[0,.3,.6].forEach(t=>tn([300,170],.13,.16,{at:t,a:.02,wet:.2})),big:()=>[0,.9,1.8].forEach((t,i)=>{bell(392,.26-i*.06,t);bell(588,.1,t+.02)}),
 gig:()=>[0,.1,.2,.34].forEach((t,i)=>tn([540+i*50,720+i*40],.08,.11,{at:t,ty:'triangle',a:.012,wet:.3}))};
function bell(f,v=.2,at=0){tn(f,1.1,v,{at,wet:.5});tn(f*2.76,.5,v*.4,{at,wet:.5});tn(f*5.4,.2,v*.2,{at,wet:.4})}
