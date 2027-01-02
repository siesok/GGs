// لعبة «يلا نهرب» بالتصميم الجديد. الصفحة الرئيسية بتحمّل هالملف أول ما حدا يفتح غرف الهروب
// الحلول مش هون ولا بأي ملف: بتنفحص بقواعد Firebase
import {ref,set,get,update,remove,push,onValue,onChildAdded,onDisconnect,serverTimestamp,increment,query,limitToLast} from './js/fb-10.12.2.js';
const EV=10;
let A,db,UID=null,ISREG=false,ADM=null,T2,t2,N2,esc,$,ic,sheet,shut,avP,iso,msgPg,pg,nav,calm,GM,vib;
export function init(a){A=a;db=a.db;({T2,t2,N2,esc,$,ic,sheet,shut,avP,iso,msgPg,pg,nav,calm,GM,vib}=a);if(!document.getElementById('ezfn')){const l=document.createElement('link');l.id='ezfn';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Aref+Ruqaa:wght@400;700&family=Lalezar&family=Orbitron:wght@700;800&family=Reem+Kufi:wght@600;700&display=swap';document.head.append(l)}}
const sNow=()=>A.now(),who=()=>{const u=A.uid();if(u!==UID)ADM=null;UID=u;ISREG=A.reg()},LG=()=>A.lang(),D=document;
const L$=s=>[...D.querySelectorAll(s)],put=(e,h)=>{if(e&&e._h!==h){e._h=h;e.innerHTML=h;return true}return false},tg=(e,c,o)=>{if(e)e.classList.toggle(c,!!o)};
// نص الغرفة ممكن يكون «عربي¦¦English»: كل لاعب بيشوف لغته
const SEP='¦¦',EMX=/(?:[\u{1F000}-\u{1FAFF}]\uFE0F?|[☀⚖⚠⬇⌨✉↩↘]\uFE0F?)\s*/gu;
const locS=s=>{const i=s.indexOf(SEP);if(i>=0)s=LG()==='en'?s.slice(i+2):s.slice(0,i);return s.length>2?s.replace(EMX,''):s};
const loc=(x,k)=>typeof x==='string'?(k==='e'?x:locS(x)):Array.isArray(x)?x.map(v=>loc(v)):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([q,v])=>[q,loc(v,q)])):x;
// أدوات الألغاز: عناصر بأسماء تنسيق z-…
const pre=c=>String(c).split(' ').filter(Boolean).map(x=>x.startsWith('z-')?x:'z-'+x).join(' ');
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=pre(c);if(x!=null)e.textContent=x;return e};
const btn=(t,f,c)=>{const b=el('button',c===undefined?'btn':c,t);b.type='button';b.onclick=f;return b};
// الصور: مسار بالموقع أو db:معرّف (صورة مرفوعة من المحرّر، بتنحفظ على الجهاز)
const dbImg=src=>A.dbImg(src);
function pic(src,cls){const im=new Image();if(cls)im.className=pre(cls);im.alt='';im.decoding='async';im.draggable=false;if(!src)return im;if(String(src).startsWith('db:')){const c=dbImg(src);if(typeof c==='string')im.src=c;else c.then(v=>{if(v)im.src=v})}else im.src=src;return im}
// نفس الشي لنص HTML: الصورة المرفوعة بتتعبّى أول ما توصل
const imH=(src,a='')=>{if(!src)return '';if(String(src).startsWith('db:')){const c=dbImg(src);if(typeof c==='string')return `<img src="${esc(c)}" alt="" draggable="false" ${a}>`;c.then(v=>{if(v)L$(`img[data-db="${src}"]`).forEach(i=>{i.src=v;i.removeAttribute('data-db')})});return `<img data-db="${esc(src)}" alt="" draggable="false" ${a}>`}return `<img src="${esc(src)}" alt="" draggable="false" ${a}>`};
// رموز الأشياء: صورة مجسّمة إذا عنا إلها صورة، وإلا الرمز نفسه (◆ ■ ★…)
const EMI=new Set('1f319 1f31f 1f335 1f336 1f33f 1f34e 1f381 1f39a 1f39b 1f39e 1f3db 1f3dc 1f3e0 1f3ee 1f3fa 1f42a 1f42b 1f451 1f468-1f3fb-200d-1f52c 1f468-1f3fd-200d-1f52c 1f469-1f3fb-200d-1f52c 1f469-1f3fd-200d-1f52c 1f48e 1f4a1 1f4a7 1f4b0 1f4c4 1f4d2 1f4d5 1f4d7 1f4d8 1f4d9 1f4da 1f4dc 1f4e0 1f4e1 1f4e6 1f4f7 1f4fb 1f506 1f50b 1f50c 1f510 1f511 1f514 1f517 1f522 1f523 1f525 1f526 1f528 1f534 1f535 1f56f 1f570 1f5a5 1f5bc 1f5c2 1f5c4 1f5dd 1f5fa 1f687 1f6aa 1f6b0 1f6e1 1f6e2 1f7e0 1f7e2 1f947 1f985 1f9d1-1f3fb-200d-1f52c 1f9d1-1f3fd-200d-1f52c 1f9e0 1f9e9 1f9ea 1f9ed 1f9f0 1f9f1 1f9f2 1f9f5 1f9f6 1f9f8 1fa99 1fa9b 1fa9c 1fa9e 1faa1 1faa2 1faa8 1fab5 231a 2328 23f0 2600 2622 2694 2696 2699 26a1 26ab 2702 2709 2716 2b07 2b50'.split(' ')),cpOf=e=>[...String(e||'')].map(c=>c.codePointAt(0).toString(16)).filter(c=>c!=='fe0f').join('-');
const emo=(e,c)=>{const k=cpOf(e);if(EMI.has(k)){const i=pic('ui/esc/'+k+'.webp',c||'emo');i.classList.add('z-emo');return i}return el('span',c||null,e||'')};
// ====== الأصوات ======
let AC=null;const actx=()=>{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC};
function tone(f,d,tp,v,at){if(A.muted())return;try{const a=actx(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(at||0);o.type=tp||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.14,t+.02);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
function noise(d,v){if(A.muted())return;try{const a=actx(),n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource(),g=a.createGain();g.gain.value=v||.08;s.buffer=b;s.connect(g);g.connect(a.destination);s.start()}catch(e){}}
const SFX={ok:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.25,'triangle',.13,i*.09)),bad:()=>{[0,.28,.56].forEach(d=>{tone(880,.22,'square',.07,d);tone(587,.22,'square',.07,d+.14)});tone(110,.8,'sawtooth',.08)},tap:()=>tone(720,.05,'triangle',.07),find:()=>[660,990,1320].forEach((f,i)=>tone(f,.2,'sine',.12,i*.07)),door:()=>{tone(70,1.2,'sawtooth',.1);noise(1.1,.06)},tick:()=>{tone(1900,.02,'square',.04);tone(300,.04,'triangle',.08)},win:()=>[523,659,784,659,784,1046].forEach((f,i)=>tone(f,.3,'triangle',.14,i*.14)),lose:()=>[392,330,262,196].forEach((f,i)=>tone(f,.5,'sawtooth',.1,i*.25)),vote:()=>[440,554].forEach((f,i)=>tone(f,.2,'sine',.1,i*.1)),paper:()=>noise(.16,.07),lock:()=>{tone(120,.12,'square',.08);tone(95,.16,'square',.08,.12)},msg:()=>{tone(980,.09,'sine',.06);tone(1310,.12,'sine',.06,.08)}};
// ====== الغرفة ======
const DEFS={};
const DEF=()=>{const m=R.meta,k=m&&m.rm,r=k&&DEFS[k];if(!r)return null;const g='_'+LG();const b=r[g]||(r[g]=loc(r.d));return b.ov&&ovOk()?R.ov.o[g]||(R.ov.o[g]=ovMix(b,loc(R.ov.v))):b};
// إعدادات خاصة بكل نسخة (pub.ov=true): escsec/…/td/ov = {pz:{لغز:{cfg,…}}, sp:{مشهد:{مكان:{x,y}}}} فوق بيانات الغرفة
const ovOk=()=>!!(R.ov&&R.ov.v&&R.ov.k===SECP()),ovMix=(b,o)=>{const d={...b,pz:{...b.pz},scenes:{...b.scenes}};ent(o.pz||{}).forEach(([k,x])=>{const z=b.pz[k];if(z)d.pz[k]={...z,...x,cfg:{...z.cfg,...x.cfg}}});ent(o.sp||{}).forEach(([m,s])=>{const c=b.scenes[m];if(!c)return;const t={...c.spots};ent(s).forEach(([k,q])=>{t[k]={...t[k],...q}});d.scenes[m]={...c,spots:t}});return d};
async function loadOv(){const d=DEF();if(!d||!d.ov||!R.meta.vr||ovOk())return;const k=SECP();if(R.ov&&R.ov.k===k&&R.ov.p)return R.ov.p;const t=R.ov={k,o:{}};return t.p=get(ref(sdb(),k+'/td/ov')).then(v=>{t.v=v.val()||{};if(R.ov===t){R.vk=null;draw()}}).catch(e=>{console.error('ov',e);if(R.ov===t)R.ov=null})}
async function loadDef(rm){if(!DEFS[rm]){const v=(await get(ref(db,'escpub/'+rm))).val();if(!v)return null;DEFS[rm]={d:v}}return DEFS[rm].d}
const pname=u=>iso((R.players&&R.players[u]&&R.players[u].name)||T2('لاعب','Player'));
const seatName=s=>{const d=DEF(),x=d&&d.seats&&d.seats[s];return x?x.n||s:s};
const Pl=u=>(R.players||{})[u]||{};
const pcH=(img,s,c='')=>`<span class="ava pc ${c}" ${s?`style="--s:${s}px"`:''}>${imH(img)}</span>`,avU=(u,s)=>{const c=chOf(u);return c&&c.img?pcH(c.img,s):avP(Pl(u),s)};
const seatPic=s=>{const v=((DEF()||{}).seats||{})[s];return v&&v.img?pic(v.img,'seatav'):emo(v&&v.e,'seatav')};
// إحداثيات اللمس: بتضل صح حتى لو الشاشة ملفوفة بالعرض
const Zq=()=>$('#ez'),isRot=()=>{const z=Zq();return !!z&&z.classList.contains('rot')},xy=e=>isRot()?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
const rc=n=>{const r=n.getBoundingClientRect();if(!isRot())return{x:r.left,y:r.top,w:r.width,h:r.height,left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};const x=r.top,y=innerWidth-r.right;return{x,y,w:r.height,h:r.width,left:x,top:y,right:x+r.height,bottom:y+r.width,width:r.height,height:r.width}};
const zxy=e=>{const p=xy(e),z=rc(Zq());return[p[0]-z.x,p[1]-z.y]},zrc=n=>{const r=rc(n),z=rc(Zq());return{x:r.x-z.x,y:r.y-z.y,w:r.w,h:r.h}};
const uvMv=s=>e=>{const p=xy(e),r=rc(s);s.style.setProperty('--mx',(p[0]-r.x)+'px');s.style.setProperty('--my',(p[1]-r.y)+'px');s.querySelectorAll('.z-uvtxt').forEach(t=>{const q=rc(t);t.style.setProperty('--mx',(p[0]-q.x)+'px');t.style.setProperty('--my',(p[1]-q.y)+'px')});s.classList.add('z-lit')};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ent=o=>o?Object.entries(o).sort((a,b)=>((a[1]&&a[1].o)||0)-((b[1]&&b[1].o)||0)||a[0].localeCompare(b[0],'en',{numeric:true})):[];
const vals=o=>Array.isArray(o)?o.filter(x=>x!=null):o?Object.keys(o).sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).map(k=>o[k]):[];
const RTONES=[330,440,587,784];
const R={};
const sdb=()=>A.rdb(R.id),rr=p=>ref(sdb(),'rooms/'+R.id+(p?'/'+p:''));
const isHost=()=>R.meta&&R.meta.host===UID;
const mySeats=()=>Object.keys(R.xs||{}).filter(s=>R.xs[s]===UID).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
const solved=p=>!!(R.xv&&R.xv[p]);
const reqOk=(pz)=>(!pz.rq||solved(pz.rq))&&(!pz.rq2||solved(pz.rq2))&&(!pz.rq3||solved(pz.rq3));
const itemOk=pz=>!pz.nd||!!(R.xi&&R.xi[pz.nd]);
const pzOpen=p=>{const pz=(DEF().pz||{})[p];return pz&&(pz.sub?true:reqOk(pz))&&itemOk(pz)};
const mainPz=()=>ent(DEF().pz).filter(([,pz])=>!pz.par);
const chOf=u=>{const d=DEF(),c=R.players&&R.players[u]&&R.players[u].ch;return (c&&d&&d.chars&&d.chars[c])||null};
const cname=u=>{const c=chOf(u);return c?iso(c.n):pname(u)};
const needOk=n=>vals(n).every(p=>solved(p));
const SECP=()=>'escsec/'+R.meta.rm+(R.meta.vr?'/v/'+R.meta.vr:'');
const ladder=(k,P)=>k<P.f?0:P.a+Math.floor((k-P.f)/P.s)*P.b;
const penOf=(p,k,m)=>{const P=DEF().pen;return Math.min(P.cap,ladder(k,P)+m*(P.mr||0))};
const thrOf=(L,P)=>P.f+(L-1)*P.s;
const VHC=[10,20,30];
const offFor=s=>{const u=R.xs&&R.xs[s],p=u&&(R.players||{})[u];return p&&p.on===false&&p.off?(sNow()-p.off)/1000:0};
const proxySeats=()=>{const d=DEF();if(!d||!d.prx)return[];return Object.keys(R.xs||{}).filter(s=>R.xs[s]!==UID&&offFor(s)>d.prx)};
const actSeats=()=>[...mySeats(),...proxySeats()];
const deadline=()=>{const d=DEF(),m=R.meta||{};if(!d||!m.x0)return 0;return m.x0+d.mins*60000+(m.xt||0)*60000-(R.xhu||0)*(d.hc||120)*1000-(d.pen?(R.xpt||0)*1000:0)};
// بعد الخسارة: صاحب الغرفة بيقدر يكمّل اللعبة بدون وقت (meta/xt = 900). العملات والإحصائيات انحسبت عند انتهاء الوقت وما بتنحسب مرة ثانية
const NOT=900,OT=()=>((R.meta||{}).xt||0)>=600;
const STALE=36e5,isStale=m=>!!m&&!m.cz&&sNow()-(m.hb||m.createdAt||0)>STALE;
async function czTry(m){if(!isStale(m))return false;try{await set(rr('meta/cz'),{t:serverTimestamp(),r:'a'});m.cz={r:'a'};return true}catch(e){return false}}
const isOwner=()=>!!R.meta&&R.meta.owner===UID&&R.meta.host===UID&&!R.meta.cz;
function hbStart(id){clearInterval(R.hbT);const f=()=>{if(R.id!==id||!R.players||!R.players[UID]||(R.meta&&R.meta.cz))return;set(rr('meta/hb'),serverTimestamp()).catch(()=>{})};R.hbT=setInterval(f,3e5);setTimeout(f,4000)}
function sup(){const m=R.meta,P=R.players;if(!m||!P||!P[UID])return;
  if(R.hSeen&&R.hSeen!==m.host){toast(m.host===UID?T2('أصبحت أنت مدير الغرفة','You are the host now'):T2('انتقلت الإدارة إلى ','The new host is ')+pname(m.host))}R.hSeen=m.host;
  if(m.host===UID){R.gone=0;return}
  if(m.owner===UID&&P[UID].on!==false&&Date.now()-(R.rcT||0)>3000){R.rcT=Date.now();set(rr('meta/host'),UID).catch(()=>{})}
  const h=P[m.host];if(!h||h.on===false){R.gone=R.gone||Date.now();if(Date.now()-R.gone>5000){const c=Object.entries(P).filter(x=>x[1].on!==false).sort((a,b)=>(a[1].j||0)-(b[1].j||0))[0];if(c&&c[0]===UID&&Date.now()-(R.claimT||0)>6000){R.claimT=Date.now();set(rr('meta/host'),UID).catch(()=>{})}}}else R.gone=0}
function hostTick(){if(!isHost()||!R.meta||R.meta.state!=='play'||!DEF()||R.hbusy)return;const d=DEF(),P=R.players||{};
  if(!R.xe){const win=solved(d.fin),dl=deadline();if(win?sNow()>=(((R.xv||{})[d.fin]||{}).t||0)+(d.fw||0)*1000:dl&&sNow()>dl+1500){R.hbusy=1;update(rr(),{xe:{w:!!win,t:serverTimestamp()},'meta/state':'end'}).catch(e=>console.error(e)).finally(()=>{R.hbusy=0});return}}
  R.offT=R.offT||{};const on=Object.keys(P).filter(u=>P[u].on!==false);if(!on.length)return;
  if(!d.prx)for(const [s,u] of Object.entries(R.xs||{})){if(!P[u]||P[u].on===false){R.offT[u]=R.offT[u]||(P[u]?Date.now():1);if(Date.now()-R.offT[u]>20000){const cnt=u2=>Object.values(R.xs).filter(x=>x===u2).length,to=on.slice().sort((a,b)=>cnt(a)-cnt(b))[0];R.hbusy=1;set(rr('xs/'+s),to).then(()=>toast(T2('انتقل ','')+seatName(s)+T2(' إلى ',' moved to ')+pname(to)+T2('، لأن ',', because ')+pname(u)+T2(' غير متصل',' is offline'))).catch(e=>console.error(e)).finally(()=>{R.hbusy=0});return}}else if(P[u])R.offT[u]=0}
  const xs=R.xs||{},xso=R.xso||{},cnt=u=>Object.values(xs).filter(x=>x===u).length,done=(pr,msg)=>{R.hbusy=1;pr.then(()=>toast(msg,4000)).catch(e=>console.error(e)).finally(()=>{R.hbusy=0})};
  for(const [s,o] of Object.entries(xso)){if(xs[s]&&xs[s]!==o&&P[o]&&P[o].on!==false){done(set(rr('xs/'+s),o),''+pname(o)+T2(' عاد وأخذ ',' is back and took ')+seatName(s));return}}
  
  const HD=R.xhd||{},gone=u=>!P[u]||(P[u].on===false&&P[u].off&&sNow()-P[u].off>25000),lost=Object.keys(HD).filter(k=>gone(HD[k]));
  if(lost.length&&Date.now()-(R.itT||0)>8000){R.itT=Date.now();const n=u=>Object.values(HD).filter(x=>x===u).length,to=on.slice().sort((a,b)=>n(a)-n(b))[0];done(update(rr(),Object.fromEntries(lost.map(k=>['xhd/'+k,to]))),T2('انتقلت أغراض ','Items moved from ')+pname(HD[lost[0]])+T2(' إلى ',' to ')+pname(to));return}
  const nw=on.filter(u=>!cnt(u)).sort((a,b)=>(P[a].j||0)-(P[b].j||0))[0];
  if(nw){const rich=on.filter(u=>cnt(u)>1).sort((a,b)=>cnt(b)-cnt(a))[0];if(rich){const ss=Object.keys(xs).filter(q=>xs[q]===rich).sort((a,b)=>a.localeCompare(b,'en',{numeric:true})),s=ss.find(q=>xso[q]!==rich)||ss[ss.length-1],u={['xs/'+s]:nw,['xso/'+s]:nw};
    if(d.chars&&!(P[nw].ch&&d.chars[P[nw].ch])){const used=new Set(Object.values(P).map(x=>x.ch)),c=Object.keys(d.chars).find(k=>!used.has(k));if(c)u['players/'+nw+'/ch']=c}
    done(update(rr(),u),''+pname(nw)+T2(' انضم وأخذ ',' joined and took ')+seatName(s)+T2(' من ',' of ')+pname(rich));return}}
  if(d.prx)for(const [s,u] of Object.entries(xs)){if(!P[u]){const to=on.slice().sort((a,b)=>cnt(a)-cnt(b))[0];done(set(rr('xs/'+s),to),''+seatName(s)+T2(' إلى ',' moved to ')+pname(to));return}}}

function escT(win){const xe=R.xe||{},d=DEF();return(win&&d.fw&&R.xv&&R.xv[d.fin]&&R.xv[d.fin].t)||xe.t||(win&&R.xv&&R.xv[d.fin]&&R.xv[d.fin].t)||(win?sNow():Math.min(sNow(),deadline()))}
async function egStats(){const m=R.meta,d=DEF(),xe=R.xe;if(!isHost()||!m||!d||!xe||!m.x0||m.solo)return;const gid=R.id+'_'+m.x0;if(R.egDone===gid)return;R.egDone=gid;
  const P=R.players||{},pt={},wa={},hp={},cl=n=>Math.max(0,Math.min(21600,Math.round(n)));
  mainPz().forEach(([p])=>{const x=R.xv&&R.xv[p];if(x&&x.t)pt[p]=cl((x.t-m.x0)/1000)});
  Object.keys(R.xh||{}).forEach(p=>{if(d.pz[p])hp[p]=true});Object.entries(R.xwr||{}).forEach(([p,n])=>{if(d.pz[p]&&typeof n==='number')wa[p]=Math.min(999,n)});
  const o={t:serverTimestamp(),rm:String(m.rm).slice(0,20),p:Math.max(1,Math.min(12,Object.keys(P).length)),w:xe.w===true,d:cl((escT(xe.w===true)-m.x0)/1000),h:Math.min(50,R.xhu||0),s:Object.keys(pt).length,xt:Math.min(120,m.xt||0),pt,hp,wa};
  if(d.score){const s_=scoreOf(xe.w===true,Math.max(0,Math.round((deadline()-escT(xe.w===true))/1000)));if(s_)o.sc=s_.total}if(xe.a)o.ad=true;if(m.vr)o.vr=String(m.vr).slice(0,3);const vr=d.vote&&R.xv&&R.xv[d.vote];if(vr&&vr.a)o.v=String(vr.a).slice(0,8);
  try{await set(ref(db,'stats/eg/'+gid),o)}catch(e){console.error('eg stats',e);return}
  const dy=new Date().toISOString().slice(0,10).replace(/-/g,''),u={};
  for(const b of ['stats/daily/'+dy+'/','stats/totals/']){u[b+'eg']=increment(1);u[b+'egp']=increment(o.p);if(o.w)u[b+'egw']=increment(1)}
  update(ref(db),u).catch(e=>console.error('eg daily',e))}

async function loadClues(){const m=R.meta,d=DEF();if(!m||!d||m.state==='lobby')return;await loadOv();R.clues=R.clues||{};
  for(const s of mySeats()){if(R.clues[s]||R.cluesBusy===s)continue;R.cluesBusy=s;try{const cv=(await get(ref(sdb(),SECP()+'/c/'+s))).val()||{};(R.clr=R.clr||{})[s]=cv;(R.clues=R.clues||{})[s]=loc(cv);R.vk=null;draw()}catch(e){console.error('clues',e)}R.cluesBusy=null}}
const fragOf=(p,pz)=>pz.give&&(pz.give.f||(R.frag||{})[p]);
async function loadFrag(p){const pz=(DEF()||{pz:{}}).pz[p]||{};if(!pz.give||pz.give.f)return pz.give&&pz.give.f;if(pz.cfg&&pz.cfg.fo&&!(R.xv&&R.xv[p]&&R.xv[p].u===UID))return null;R.frag=R.frag||{};if(R.frag[p])return R.frag[p];
  try{const v=(await get(ref(sdb(),SECP()+'/f/'+p))).val();if(v!=null){R.frag[p]=String(v);R.vk=null;R.sv=null;draw()}}catch(e){console.error('frag',e)}return R.frag[p]}
async function hintText(p){R.hints=R.hints||{};if(R.hints[p]!=null)return R.hints[p];try{R.hints[p]=loc((await get(ref(sdb(),SECP()+'/h/'+p))).val()||'');}catch(e){R.hints[p]=''}return R.hints[p]}

async function pickVr(d,on){const n=d.nv||0;if(!n)return null;const cnt={};for(let i=1;i<=n;i++)cnt[i]=0;
  await Promise.all(on.map(u=>get(ref(db,'users/'+u+'/xp/'+R.meta.rm)).then(x=>Object.keys(x.val()||{}).forEach(k=>{if(cnt[k]!=null)cnt[k]++})).catch(()=>{})));
  const mn=Math.min(...Object.values(cnt)),c=Object.keys(cnt).filter(k=>cnt[k]===mn);return c[Math.floor(Math.random()*c.length)]}
async function startGame(solo){solo=solo===true&&ADM;const d=DEF(),P=R.players;const on=Object.keys(P).filter(u=>P[u].on!==false).sort((a,b)=>(P[a].j||0)-(P[b].j||0));
  if((!solo&&on.length<d.minP)||on.length>d.maxP||!on.length)return;const xs={};ent(d.seats).forEach(([s],i)=>xs[s]=on[i%on.length]);
  try{if(d.chars){const free=Object.keys(d.chars).filter(k=>!on.some(u=>P[u].ch===k)),fix={};const seen={};on.forEach(u=>{let c=P[u].ch;if(!c||!d.chars[c]||seen[c]){c=free.shift();if(c)fix['players/'+u+'/ch']=c}if(c)seen[c]=1});if(Object.keys(fix).length)await update(rr(),fix)}
    const vr=await pickVr(d,on);await update(rr(),{xs:null,xso:null,xv:null,xa:null,xi:null,xh:null,xvd:null,xvt:null,xw:null,xe:null,xwr:null,'meta/xt':null,'meta/vr':null,xn:null,xq:null,xk:null,xpp:null,xmr:null,xlp:null,xsh:null,xpx:null,xtp:null,xtc:null,xtl:null,xrp:null,xsp:null,xgo:null,xmv:null,xmt:null,xro:null,xhd:null,xpt:null,xhv:null});const st={'meta/state':'play','meta/x0':serverTimestamp(),'meta/solo':solo||null,xs,xso:xs,xhu:0,xpt:0};const rp={};if(vr){st['meta/vr']=vr;await Promise.all(on.map(u=>get(ref(db,'users/'+u+'/xp/'+R.meta.rm+'/'+vr)).then(x=>{if(x.exists())rp[u]=true}).catch(()=>{})))}st['meta/rp']=Object.keys(rp).length?rp:null;await update(rr(),st);return true}catch(e){console.error(e);toast(T2('تعذّر بدء اللعبة [','The game didn’t start [')+((e&&e.code)||'')+']')}}

const MODS={};
function modOf(d){const n=d&&d.mod;if(!n||!/^[a-z0-9]{1,12}$/.test(n))return null;const q=n+'_'+LG();if(!MODS[q]){MODS[q]={wait:1};import(new URL('esc/'+n+'/mod'+(LG()==='en'?'.en':'')+'.js?v='+EV+'.'+A.v,document.baseURI).href).then(m=>{MODS[q]=m.init(MODAPI)||{};draw()}).catch(e=>{console.error(e);MODS[q]={err:1};draw()})}return MODS[q]}
function modUp(){const m=modOf(DEF());if(m&&m.update)try{m.update()}catch(e){console.error(e)}}
const MODAPI={R,get UID(){return UID},DEF,solved,submit,mySeats,seatName,cname,pname,get lang(){return LG()},get muted(){return !!A.muted()},bag:it=>{S.hm=it&&it.n?it:null;hldR()},loc,xy,rc,nw:1,toast,badFx,vib:p=>vib(p),sNow,tdata,rr,set,update,remove,serverTimestamp,openSheet,closeSheet,panel,
  find:it=>update(rr(),{['xi/'+it]:{u:UID,t:serverTimestamp()},['xhd/'+it]:UID}),
  give:(it,u)=>set(rr('xhd/'+it),u),drop:it=>remove(rr('xhd/'+it)),
  swap:(a,it)=>update(rr(),{...Object.fromEntries(a.map(k=>['xhd/'+k,null])),['xi/'+it]:{u:UID,t:serverTimestamp()},['xhd/'+it]:UID}),
  hold:(on,k)=>{const st=mySeats()[0];if(!st)return Promise.resolve();return on?set(rr('xw/'+st),{t:serverTimestamp(),k:String(k)}):remove(rr('xw/'+st))},
  deadline:()=>deadline(),
  pattern:async(p,i)=>String((await get(ref(sdb(),SECP()+'/gp/'+p+'/'+i))).val()||''),
  uv:async(p,k)=>String((await get(ref(sdb(),SECP()+'/uv/'+p+'/'+k))).val()||''),
  
  mem:{see:async(p,s)=>{await set(rr('xmv/'+p+'/'+s),serverTimestamp());return(await get(ref(sdb(),SECP()+'/m/'+s+'/'+p))).val()},read:async(p,s)=>(await get(ref(sdb(),SECP()+'/m/'+s+'/'+p))).val(),
    again:async p=>{const n=(R.xmr||{})[p]||0,old=(R.xpp||{})[p]||0,np=penOf(p,(R.xk||{})[p]||0,n+1);await update(rr(),{['xmr/'+p]:n+1,['xpp/'+p]:np,xlp:p,xpt:(R.xpt||0)+np-old,['xmt/'+p]:serverTimestamp()})},
    left:p=>Math.max(0,((((DEF().pz[p]||{}).cfg||{}).mem||{}).rv||1)-((R.xmr||{})[p]||0)),cost:()=>(DEF().pen||{}).mr||0}};
function sceneOpen(sk){const d=DEF();return ent(d.scenes).some(([k,s])=>ent(s.spots).some(([,sp])=>sp.go===sk&&(!sp.need||needOk(sp.need))&&(k===d.start||R.visited&&R.visited[k])))||(R.visited&&R.visited[sk])}
function subsEl(pz){const d=DEF(),w=el('div','subs');vals(pz.sub).forEach(q=>{const sp=d.pz[q];if(!sp)return;const c=el('div','sub'+(solved(q)?' ok':''));c.append(el('div','st',sp.n+' · '+seatName(sp.own)));
    if(solved(q)){c.append(el('div','sv',String(R.xv[q].a||'✓')))}
    else if(mySeats().includes(sp.own)){const cl=R.clues&&R.clues[sp.own]&&R.clues[sp.own][q];if(cl){const b=el('div','clue');b.append(el('b','who',T2('لغزك: ','Your puzzle: ')),document.createTextNode(cl.t||''));if(cl.big)b.append(el('span','big',cl.big));c.append(b)}c.append(BLOCKS.lock(q,sp))}
    else c.append(el('div','mu',T2('مع ','With ')+(()=>{const u=R.xs&&R.xs[sp.own];return u?cname(u):'—'})()+T2('، وهو وحده يراه ويحلّه.','. Only they can see and solve it.')));w.append(c)});return w}
async function hintLvl(p,L){R.hl=R.hl||{};const k=p+'/'+L;if(R.hl[k]!=null)return R.hl[k];try{R.hl[k]=loc((await get(ref(sdb(),SECP()+'/h/'+p+'/'+L))).val()||'')}catch(e){R.hl[k]=''}return R.hl[k]}
function paintAtt(){const a=document.getElementById('att');if(!a||!R.open)return;const p=R.open;a.replaceChildren(...Object.entries(R.xa||{}).filter(([,v])=>v&&v.p===p&&!solved(p)&&sNow()-v.t<120000).sort((x,y)=>y[1].t-x[1].t).slice(0,4).map(([u,v])=>el('div',null,''+pname(u)+T2(' جرّب: ',' tried: ')+prettyAns(p,v.a))))}
function prettyAns(p,a){const pz=DEF().pz[p];if(pz.t==='order')return String(a).split(',').map(k=>(pz.cfg.it[k]||{}).n||k).join(' ← ');if(pz.t==='seq')return String(a).split(',').map(k=>(pz.cfg.op[k]||{}).e||k).join(' ');if(pz.t==='wires')return String(a).split(',').map(x=>((pz.cfg.w[x[0]]||{}).n||x[0])+'→'+x.slice(1)).join(T2('، ',', '));return a}

function applyXv(){const raw=R.xvRaw||{},f={};Object.keys(raw).forEach(p=>{if(!(R.pend&&R.pend[p]))f[p]=raw[p]});const old=R.xv||{};R.xv=f;onSolved(old,R.xv);Object.keys(R.xv).forEach(p=>loadFrag(p));draw()}
async function putXv(p,val){R.pend=R.pend||{};R.pend[p]=1;try{await set(rr('xv/'+p),val)}catch(e){delete R.pend[p];if(R.xvRaw&&R.xvRaw[p]&&R.xvRaw[p].u===UID&&!(R.xv||{})[p]){R.xvRaw={...R.xvRaw};delete R.xvRaw[p]}applyXv();throw e}delete R.pend[p];applyXv()}
async function already(p){if(solved(p))return true;try{return !!(await get(rr('xv/'+p))).val()}catch(e){return false}}
async function submit(p,a,node){if(solved(p))return true;if(DEF()&&DEF().pen)return ladSubmit(p,a,node);if((R.cool||0)>Date.now()){toast(T2('انتظر ','Wait ')+Math.ceil((R.cool-Date.now())/1000)+T2(' ث',' s'));return false}
  try{await set(rr('xa/'+UID),{p,a,t:serverTimestamp()})}catch(e){if(node!=='quiet')toast(T2('انتظر قليلاً بين كل محاولة وأخرى','Wait a moment between tries'));return false}
  R.cool=Date.now()+5000;
  try{await putXv(p,{u:UID,a,t:serverTimestamp()});return true}
  catch(e){if(await already(p))return true;set(rr('xwr/'+p),increment(1)).catch(()=>{});if(node!=='quiet'){badFx(node);toast(T2('إجابة خاطئة','Wrong answer'))}return false}}
function wrongFx(p,node){set(rr('xwr/'+p),increment(1)).catch(()=>{});badFx(node);toast(T2('إجابة خاطئة','Wrong answer'))}
async function ladSubmit(p,a,node){const P=DEF().pen,n=(R.xn&&R.xn[p])||0,qt=node==='quiet',toast=(t,m)=>{if(!qt)A.toast(t,m)};
  if(n){const lq=((R.xq||{})[p]||{})[n]||{};if(!lq.w){if(lq.u!==UID&&sNow()-(lq.t||0)<20000){toast(T2('توجد محاولة جارية، انتظر ثانية','Another try is in progress, wait a second'));return false}try{await ladClose(p,n)}catch(e){try{await putXv(p,{u:UID,a:String(lq.a||''),t:serverTimestamp()});return true}catch(e2){toast(T2('آخر محاولة كانت صحيحة لكن ينقصها شرط، مثل قطعة ليست معك. أكملوه وجرّبوا.','Your last try was right but something is missing, like a piece you don’t hold. Fix that and try again.'));return false}}}
    const lock=((R.xpp||{})[p]||0)>=P.cap?P.lk*1000:3000,wait=lock-(sNow()-(lq.t||0));if(wait>0){toast(T2('انتظر ','Wait ')+Math.ceil(wait/1000)+T2(' ث',' s'));return false}}
  const k=((R.xn&&R.xn[p])||0)+1;
  try{await update(rr(),{['xn/'+p]:k,['xq/'+p+'/'+k]:{u:UID,a:String(a),t:serverTimestamp()}})}catch(e){console.error(e);toast(T2('انتظر قليلاً ثم جرّب','Wait a moment, then try'));return false}
  try{await putXv(p,{u:UID,a:String(a),t:serverTimestamp()});return true}
  catch(e){if(await already(p))return true;let ok=1;try{await ladClose(p,k)}catch(er){ok=0;console.error('close',er)}if(qt){if(ok){R.cool=Date.now()+(((R.xpp||{})[p]||0)>=P.cap?P.lk*1000:3000);set(rr('xwr/'+p),increment(1)).catch(()=>{})}return false}wrongFx(p,node);return false}}
async function ladClose(p,n){const P=DEF().pen,k=((R.xk&&R.xk[p])||0)+1,m=(R.xmr&&R.xmr[p])||0,old=(R.xpp&&R.xpp[p])||0,np=penOf(p,k,m),nt=(R.xpt||0)+np-old;
  await update(rr(),{['xq/'+p+'/'+n+'/w']:serverTimestamp(),['xk/'+p]:k,['xpp/'+p]:np,xlp:p,xpt:nt});
  R.xq=Object.assign({},R.xq);R.xq[p]=Object.assign({},R.xq[p]);R.xq[p][n]=Object.assign({},R.xq[p][n],{w:Date.now()});
  R.xk=Object.assign({},R.xk,{[p]:k});R.xpp=Object.assign({},R.xpp,{[p]:np});R.xpt=nt;
  const hx=(R.xh||{})[p]||{};let L=0;if(!DEF().mod)for(let l=1;l<=3;l++){if(hx[l])continue;if(k>=thrOf(l,P)&&(l===1||hx[l-1]))L=l;break}
  if(L){try{await set(rr('xh/'+p+'/'+L),{u:UID,t:serverTimestamp()})}catch(e){console.error('autohint',e)}}
  if(np>old)if(L)toast(T2('فُتح التلميح ','Unlocked hint ')+L)}
const inp=(p,v)=>{R.inp=R.inp||{};if(v!==undefined)R.inp[p]=v;return R.inp[p]};
const BLOCKS={
  lock(p,pz){return lockEl(p,pz.cfg||{})},
  order(p,pz){const it=pz.cfg.it||{};let cur=inp(p);if(!cur){cur=pz.cfg.st?vals(pz.cfg.st).filter(k=>it[k]):shuffle(Object.keys(it));if(cur.length!==Object.keys(it).length)cur=shuffle(Object.keys(it));inp(p,cur)}const w=el('div'),list=el('div','olist');
    const paint=()=>{list.replaceChildren(...cur.map((k,i)=>{const r=el('div','oitem');r.dataset.k=k;const ar=el('div','ar');ar.append(btn('▲',e=>{e.stopPropagation();if(i>0){[cur[i-1],cur[i]]=[cur[i],cur[i-1]];SFX.tap();paint()}},null),btn('▼',e=>{e.stopPropagation();if(i<cur.length-1){[cur[i+1],cur[i]]=[cur[i],cur[i+1]];SFX.tap();paint()}},null));
      r.append(el('span','on',String(i+1)),emo(it[k].e,'oe'),el('span','ot',it[k].n||k),ar);dragOrder(r,list,cur,paint);return r}))};paint();
    w.append(list,btn(T2('تأكيد الترتيب','Confirm the order'),()=>submit(p,cur.join(','),list)));return w},
  seq(p,pz){const op=pz.cfg.op||{},len=pz.cfg.len||4,w=el('div');let cur=inp(p)||[];const sq=el('div','sq');const paint=()=>{sq.replaceChildren(...Array.from({length:len},(_,i)=>(()=>{const x=el('span');if(cur[i])x.append(emo(op[cur[i]].e));return x})()))};paint();
    const ops=el('div','ops');Object.entries(op).forEach(([k,o])=>{const b=el('button');b.type='button';b.append(emo(o.e),el('small',null,o.n||''));b.onclick=()=>{if(cur.length<len){cur.push(k);inp(p,cur);SFX.tap();paint()}};ops.append(b)});
    const r=el('div','row');r.append(btn(T2('مسح','Delete'),()=>{cur.pop();inp(p,cur);paint()},'btn ghost'),btn(T2('جرّب','Try it'),async()=>{if(cur.length!==len){toast(T2('يلزم ','It needs ')+len+T2(' رموز',' symbols'));return}const ok=await submit(p,cur.join(','),sq);cur=[];inp(p,cur);paint();void ok}));
    w.append(sq,ops,r);return w},
  wires(p,pz){const W=ent(pz.cfg.w),np=pz.cfg.np||W.length,w=el('div');let cur=inp(p)||{};let sel=null;const box=el('div','wbox'),L=el('div','wcol'),Rc=el('div','wcol');const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    const wb={},pb={};W.forEach(([k,v])=>{const b=el('button','wbtn',v.n);b.type='button';b.style.background=v.c;b.onclick=()=>{sel=k;Object.values(wb).forEach(x=>x.classList.remove('z-sel'));b.classList.add('z-sel');SFX.tap()};wb[k]=b;Rc.append(b)});
    for(let i=1;i<=np;i++){const b=el('button','pbtn',String(i));b.type='button';b.onclick=()=>{if(!sel){toast(T2('اختر سلكاً أولاً','Pick a wire first'));return}Object.keys(cur).forEach(k=>{if(cur[k]===i)delete cur[k]});cur[sel]=i;inp(p,cur);sel=null;Object.values(wb).forEach(x=>x.classList.remove('z-sel'));SFX.tap();lines()};pb[i]=b;L.append(b)}
    const lines=()=>{svg.replaceChildren();Object.entries(cur).forEach(([k,i])=>{const a=wb[k],b=pb[i],x1=a.offsetLeft,y1=a.offsetTop+a.offsetHeight/2,x2=b.offsetLeft+b.offsetWidth,y2=b.offsetTop+b.offsetHeight/2;[['#0009',11],[pz.cfg.w[k].c,7],['#ffffff55',1.5]].forEach(([c,wd])=>{const pth=document.createElementNS('http://www.w3.org/2000/svg','path');pth.setAttribute('d','M'+x1+' '+y1+' C'+(x1-60)+' '+y1+' '+(x2+60)+' '+y2+' '+x2+' '+y2);pth.setAttribute('stroke',c);pth.setAttribute('stroke-width',wd);pth.setAttribute('fill','none');pth.setAttribute('stroke-linecap','round');svg.append(pth)})})};
    box.dir='rtl';box.append(svg,Rc,L);setTimeout(lines,60);
    w.append(box,btn(T2('تشغيل الكهرباء','Turn on the power'),async()=>{if(Object.keys(cur).length!==W.length){toast(T2('وصّل كل الأسلاك أولاً','Connect every wire first'));return}const byPort=[];W.forEach(([k])=>byPort[cur[k]]=k);await submit(p,byPort.map((k,i)=>k?k+i:'').filter(Boolean).join(','),box)}),btn(T2('فك الأسلاك','Undo the wires'),()=>{cur={};inp(p,cur);lines()},'btn ghost'));return w},
  vote(p,pz){const o=pz.cfg.o||{},w=el('div'),my=actSeats(),vd=(R.xvd||{})[p]||{},nS=Object.keys(R.xs||{}).length,nV=Object.keys(vd).length;
    w.append(el('div','mu c',T2('صوّت ','Voted: ')+nV+T2(' من ',' of ')+nS));
    my.forEach(s=>{if(vd[s]){w.append(el('div','shared c',''+seatName(s)+T2(': تم التصويت سراً',': voted in secret')));return}w.append(el('div','mu',T2('صوت ','Vote for ')+seatName(s)+(mySeats().includes(s)?'':T2(' بالنيابة، لأنه غير متصل',' on their behalf, they are offline'))+':'));Object.entries(o).forEach(([k,v])=>{const b=el('button','vopt');b.type='button';b.append(el('b',null,v.t),el('span','mu',v.d||''));b.onclick=async()=>{if(!await ask(v.t,T2('لا يمكنك تغيير صوتك بعد التأكيد.','You can’t change your vote after this.'),T2('تأكيد الصوت','Confirm my vote')))return;try{const u={['xvt/'+p+'/'+s]:k,['xvd/'+p+'/'+s]:true};if(!mySeats().includes(s))u['xpx/'+s+'/'+UID]=true;await update(rr(),u);SFX.vote()}catch(e){console.error(e);toast(T2('تعذّر ذلك','That didn’t work'))}};w.append(b)})});
    if(nV>=nS&&nS)w.append(el('div','mu c',T2('جارٍ حساب النتيجة…','Counting the votes…')));return w},
  sync(p,pz){const w=el('div'),my=actSeats();const lamps=el('div','sws');lamps.id='swl';w.append(lamps);
    my.forEach(s=>{const b=el('div','bigsw');b.append(seatPic(s),el('span',null,''+seatName(s)));b.onclick=async()=>{SFX.tap();vib(40);try{const px=!mySeats().includes(s);await set(rr('xw/'+s),px?{t:serverTimestamp(),px:UID}:{t:serverTimestamp()});if(px)set(rr('xpx/'+s+'/'+UID),true).catch(()=>{});setTimeout(()=>trySync(p),700)}catch(e){console.error(e);toast(T2('تعذّر ذلك','That didn’t work'))}};w.append(b)});
    if(!my.length)w.append(el('div','mu c',T2('لا مفتاح معك، ساعدهم بالعد 3… 2… 1','You have no key. Help by counting 3… 2… 1')));setTimeout(paintSync,0);return w},
  
  pick(p,pz){const o=pz.cfg.o||{},w=el('div','pickg');Object.entries(o).forEach(([k,v])=>{const b=el('button','pkb');b.type='button';b.append(emo(v.e||'','pe'),el('b',null,v.n||k),el('small',null,v.t||''));b.onclick=async()=>{if(!await ask(v.n||k,T2('هل هذا اختياركم؟','Is this your choice?'),T2('نعم','Yes')))return;SFX.tap();await submit(p,k,w)};w.append(b)});return w},
  
  grid(p,pz){const c=pz.cfg||{},C=c.c||5,Rw=c.r||5,L='ABCDEFGH',w=el('div'),path=c.mode==='path';let cur=inp(p);if(!cur){cur=path&&c.start?[c.start]:[];inp(p,cur)}
    const g=el('div','grd');g.style.gridTemplateColumns='26px repeat('+C+',1fr)';g.dir='ltr';
    const paint=()=>{g.replaceChildren(el('span'));for(let x=0;x<C;x++)g.append(el('span','gl',L[x]));for(let y=1;y<=Rw;y++){g.append(el('span','gl',String(y)));for(let x=0;x<C;x++){const id=L[x]+y,i=cur.indexOf(id),b=el('button','gc'+(i>=0?' on':'')+(id===c.start?' st':''));b.type='button';b.dataset.id=id;b.textContent=i>=0&&path?String(i):'';b.onclick=()=>{if(path){if(i>=0)return;if(c.max&&cur.length>=c.max){toast(T2('انتهى طول المسار','The path is full'));return}cur.push(id)}else cur=[id];inp(p,cur);SFX.tap();paint()};g.append(b)}}
      info.textContent=cur.length?(path?T2('المسار: ','Path: '):T2('الخلية: ','Cell: '))+cur.join(' ← '):(path?T2('اضغط الخلايا بالترتيب','Tap the cells in order'):T2('اختر خلية','Pick a cell'))};
    const info=el('div','mu c');paint();const r=el('div','row');
    r.append(btn(T2('تراجع','Undo'),()=>{if(path){if(cur.length>(c.start?1:0))cur.pop()}else cur=[];inp(p,cur);paint()},'btn ghost'),btn(T2('جرّب','Try it'),async()=>{if(!cur.length||(path&&c.max&&cur.length!==c.max)){toast(path&&c.max?T2('طول المسار ','The path needs ')+c.max+T2(' خلايا',' cells'):T2('اختر أولاً','Pick first'));return}const ok=await submit(p,cur.join(','),g);if(!ok&&path){cur=c.start?[c.start]:[];inp(p,cur);paint()}}));
    w.append(g,info,r);return w},
  
  multi(p,pz){const F=pz.cfg.f||[],w=el('div'),v=inp(p)||[],ins=[];const sum=el('div','mu c');
    const upd=()=>{if(pz.cfg.sum){const t=ins.reduce((a,i)=>a+(+nd(i.value)||0),0);sum.textContent=T2('المجموع: ','Total: ')+t+(pz.cfg.sum>1?' / '+pz.cfg.sum:'')}};
    F.forEach((f,i)=>{const r=el('label','mf');r.append(el('span',null,f.l||('#'+(i+1))));const x=el('input');x.inputMode=f.k==='txt'?'text':'numeric';x.dir='ltr';x.value=v[i]||'';x.oninput=()=>{v[i]=x.value;inp(p,v);upd()};ins.push(x);r.append(x);w.append(r)});upd();
    w.append(sum,btn(T2('جرّب','Try it'),async()=>{const a=ins.map(i=>nd(i.value).trim().toUpperCase());if(a.some(x=>!x)){toast(T2('املأ كل الخانات','Fill in every box'));return}await submit(p,a.join(','),w)}));return w},
  
  turn(p,pz){const c=pz.cfg||{},n=c.n||1,done=(R.xtc||{})[p]||0,tp=(R.xtp||{})[p]||{},w=el('div');
    const dots=el('div','tdots');for(let i=0;i<n;i++)dots.append(el('span',i<done?'on':''));w.append(dots);
    if(c.show){const lp=el('div','lights');lp.id='lights';Object.entries(c.opts||{}).forEach(([k,o])=>{const x=el('div','lt');x.dataset.k=k;x.style.setProperty('--c',o.c||'#888');x.append(emo(o.e),el('small',null,o.n||k));lp.append(x)});w.append(lp);
      const sh=((R.xrp||{})[p]||{}).n||0,left=(c.rp||0)+1-sh,att=(R.xn||{})[p];
      if(!att&&left>0)w.append(btn(sh?T2('إعادة العرض للجميع (باقي ','Show it again to everyone (left: ')+left+')':T2('عرض الإشارة للجميع','Show the signal to everyone'),async()=>{try{await set(rr('xrp/'+p),{n:sh+1,t:serverTimestamp()})}catch(e){toast(T2('تعذّر ذلك','That didn’t work'))}},'btn ghost'));
      else if(!sh)w.append(el('div','mu c',T2('لا عرض متاح','No replay available')));}
    const nx=c.ord?vals(c.ord)[done]:null,my=actSeats();
    if(done<n){if(nx)w.append(el('div','shared c',T2('الدور على: ','Next: ')+seatName(nx)+(my.includes(nx)?T2(' (أنت)',' (you)'):'')));
      const press=async(s,k)=>{const i=(R.xtc||{})[p]||0,px=!mySeats().includes(s),u={['xtp/'+p+'/'+i]:{s,k,u:UID,t:serverTimestamp()},['xtc/'+p]:i+1,['xtl/'+p]:serverTimestamp()};if(px)u['xpx/'+s+'/'+UID]=true;SFX.tap();vib(30);
        try{await update(rr(),u);if(i+1===n){const tq=(R.xtp||{})[p]||{},ks=[];for(let j=0;j<i;j++)ks.push((tq[j]||{}).k);ks.push(k);await submit(p,ks.join(','),w)}}
        catch(e){const tq=(R.xtp||{})[p]||{},ks=[];for(let j=0;j<i;j++)ks.push((tq[j]||{}).k);ks.push(k,'x');await submit(p,ks.join(','),w);await update(rr(),{['xtp/'+p]:null,['xtc/'+p]:null,['xtl/'+p]:null}).catch(()=>{});toast(T2('خطأ! عادت السلسلة إلى البداية','Wrong! The sequence starts over'))}};
      if(c.seat&&c.look==='lever'){const {s:sg,ov}=stage(pz,'lvb');const all=ent(DEF().seats).map(([q])=>q),pos=c.pos||{};all.forEach((q,j)=>{const up=Object.values(tp).some(t=>t&&t.s===q),mine=my.includes(q),b=el('button','lever'+(up?' up':'')+(mine?' my':''));b.type='button';b.dataset.s=q;pl(b,pos[q]||{x:90-j*(80/Math.max(1,all.length-1)),y:55});const ltd=c.lab&&R.td&&R.td[p],lab=ltd&&ltd.lab&&ltd.lab[q];if(c.lab&&!(R.td&&R.td[p]!==undefined))tdata(p);if(c.limg){b.classList.add('z-limg');b.append(pic(c.limg,'lvim'))}else b.append(el('i'));b.append(el('small',null,c.lab?(lab||'…'):seatName(q)));if(c.lab)b.title=seatName(q);b.onclick=()=>{if(!mine){toast(T2('هذه رافعة ','This lever belongs to ')+seatName(q));return}if(up)return;press(q,q)};ov.append(b)});
        if(c.ring){const rg=el('div','ring');pl(rg,c.ring);if(c.ring.s)rg.style.width=c.ring.s+'%';rg.style.setProperty('--pc',(done/n*100)+'%');ov.append(rg)}w.append(sg)}
      else if(c.seat){const keys=el('div','sws');my.forEach(s=>{const b=el('div','bigsw');b.append(seatPic(s),el('span',null,''+seatName(s)));const usedS=Object.values(tp).some(t=>t&&t.s===s);if(usedS)b.classList.add('z-used');b.onclick=()=>{if(usedS)return;press(s,s)};keys.append(b)});w.append(keys);if(!my.length)w.append(el('div','mu c',T2('لا مفتاح معك','You have no key')))}
      else{const ok=!nx||my.includes(nx),ops=el('div','ops');Object.entries(c.opts||{}).forEach(([k,o])=>{const b=el('button');b.type='button';b.style.background=o.c||'';b.append(emo(o.e),el('small',null,o.n||k));b.disabled=!ok;b.onclick=()=>press(nx||my[0],k);ops.append(b)});w.append(ops)}
      if(c.gap&&done>0){const t=el('div','mu c');t.id='tgap';w.append(t);const tl=(R.xtl||{})[p];const tick=()=>{if(!document.body.contains(t))return clearInterval(iv);const r=Math.ceil((tl+c.gap*1000-sNow())/1000);t.textContent=r>0?T2('الضغطة التالية خلال ','Next press within ')+r+T2(' ث',' s'):T2('انتهى الوقت، وستُحسب الضغطة التالية خطأ','Too late, the next press will count as wrong')};const iv=setInterval(tick,500);tick()}}
    if(done>=n&&!solved(p))w.append(btn(T2('تأكيد الحل','Confirm'),()=>{const ks=[];for(let j=0;j<n;j++)ks.push((tp[j]||{}).k);submit(p,ks.join(','),w)}));
    return w},
  
  simul(p,pz){const c=pz.cfg||{},sp=(R.xsp||{})[p]||{},go=(R.xgo||{})[p],r=go?'2':'1',rd=sp[r]||{},seats=Object.keys(R.xs||{}),my=actSeats(),w=el('div');
    w.append(el('div','shared c',r==='1'?T2('الجولة 1: اضغطوا جميعاً في اللحظة نفسها. الفرق أقل من ','Round 1: everyone press together, within ')+(c.w1/1000)+T2(' ث',' s'):T2('الجولة 2: انتظروا الإشارة الخضراء ثم اضغطوا. الفرق أقل من ','Round 2: wait for the green light, then press within ')+(c.w2/1000)+T2(' ث',' s')));
    const st=el('div','sws');seats.forEach(s=>{const x=el('div','sw'+(rd[s]?' on':''));x.append(el('div','lamp'),el('div','sn',seatName(s)));st.append(x)});w.append(st);
    const sig=el('div','gosig');if(r==='2'){sig.id='gosig';w.append(sig);const at=go.t+go.d;const tick=()=>{if(!document.body.contains(sig))return clearInterval(iv);const g=sNow()>=at;sig.className=pre('gosig'+(g?' go':''));sig.textContent=g?T2('الآن!','Now!'):T2('انتظر…','Wait…')};const iv=setInterval(tick,50);tick()}
    if(R.meta.solo&&my.length>1&&my.some(s=>!rd[s])){const b=el('div','bigsw');b.append(el('span',null,T2('اضغط عن كل حقائبك (','Press for all of yours (')+my.length+')'));b.onclick=async()=>{vib(30);SFX.tap();const base='xsp/'+p+'/'+r+'/',u={};if(!rd.f)u[base+'f']=serverTimestamp();my.filter(s=>!rd[s]).forEach(s=>u[base+s]=serverTimestamp());try{await update(rr(),u)}catch(e){toast(T2('تعذّر ذلك [','That didn’t work [')+(e.code||'')+']')}};w.append(b)}
    my.forEach(s=>{const b=el('div','bigsw'+(rd[s]?' used':''));b.append(seatPic(s),el('span',null,(rd[s]?'':'')+seatName(s)));b.onclick=async()=>{if(rd[s])return;vib(30);SFX.tap();const px=!mySeats().includes(s),base='xsp/'+p+'/'+r+'/',u={[base+s]:serverTimestamp()};if(px)u['xpx/'+s+'/'+UID]=true;
      try{if(!rd.f)await update(rr(),Object.assign({[base+'f']:serverTimestamp()},u));else await update(rr(),u)}catch(e){try{await update(rr(),u)}catch(e2){console.error(e2);toast(T2('تعذّر ذلك','That didn’t work'))}}};w.append(b)});
    if(R.simMsg&&R.simMsg[p])w.append(el('div','mu c',R.simMsg[p]));return w}
};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));


function fuseSh(p,pz){const c=pz.cfg,F=ent(c.f||{}),n=c.n||6,{s,ov}=stage(pz,'fus fsh'),raw=(R.xfz||{})[p]||{},bd={},my=new Set([...mySeats(),...proxySeats()]);let sel=R.fsel&&R.fsel.p===p?R.fsel.k:null;Object.keys(raw).forEach(k=>{if(raw[k])bd[k]=raw[k]});
  const mine=k=>{const o=((c.f||{})[k]||{}).own;return !o||my.has(o)},who=k=>{const o=((c.f||{})[k]||{}).own;return o&&R.xs&&R.xs[o]?pname(R.xs[o]):T2('لاعب آخر','someone')};
  const fzi=(k,cls)=>{const v=(c.f||{})[k]||{},b=el('div','fzi'+(cls?' '+cls:'')+(v.b?' burnt':''));b.append(pic(v.b?c.bimg:c.img,'fzim'));if(!v.b){const band=el('i','fzb');band.style.background=v.c||'#94a3b8';b.append(band)}return b};
  const put=async(i,k)=>{try{await set(rr('xfz/'+p+'/'+i),k);if(k){tone(1500,.04,'square',.07);setTimeout(()=>tone(2400,.05,'sine',.05),60);vib(25)}else SFX.tap()}catch(e){console.error(e);toast(T2('تعذّر ذلك','That didn’t work'))}};
  const used=new Set(Object.values(bd));
  for(let i=1;i<=n;i++){const ps=(c.pos||{})[i]||{x:50,y:40,w:5,h:20},b=el('button','fsk'+(bd[i]?' on':''));b.type='button';b.dataset.i=i;area(b,ps);b.append(el('span','fno',String(i)));
    if(bd[i])b.append(fzi(bd[i]));
    b.onclick=()=>{if(bd[i]){if(!mine(bd[i])){toast(T2('هذا الفيوز مع ','This fuse is with ')+who(bd[i])+T2('، وهو وحده يزيله','. Only they can take it out'));return}put(i,null);return}
      if(!sel){toast(T2('اختر أولاً فيوزاً من فيوزاتك في الأسفل','Pick one of your fuses below first'));return}if(used.has(sel))return;R.fsel=null;put(i,sel)};ov.append(b)}
  const tr=el('div','ftr');area(tr,c.tray||{x:24,y:71,w:52,h:11});F.filter(([k])=>!used.has(k)).forEach(([k,v])=>{const m=mine(k),b=el('button','ftf'+(m?' my':'')+(sel===k?' sel':''));b.type='button';b.dataset.k=k;b.append(fzi(k));
    b.onclick=()=>{if(!m){toast(T2('هذا الفيوز مع ','This fuse is with ')+who(k)+T2('. اتفقوا أين يركّبه.','. Agree on where it goes.'));return}R.fsel=sel===k?null:{p,k};R.sv=null;SFX.tap();renderSheet()};tr.append(b)});ov.append(tr);
  const full=Object.keys(bd).length>=n,w=el('div');
  w.append(s,el('div','mu c',full?T2('جاهزون؟','Ready?'):T2('فيوزاتك مضيئة. اختر واحداً ثم اضغط خانته.','Your fuses are lit. Pick one, then tap its slot.')),btn(T2('تشغيل اللوحة','Power the board'),async()=>{if(!full){toast(T2('يجب ملء كل الخانات: ','Fill every slot: ')+n);return}await submit(p,Array.from({length:n},(_,i)=>bd[i+1]).join(','),s)},'btn'+(full?'':' ghost')));return w}

function uvMulti(p,pz){const c=pz.cfg,{s,ov}=stage(pz,'uvb uvm'),hd=R.xhd||{},it=DEF().items||{},T=ent(c.tq),mine=T.filter(([k])=>hd[k]===UID);R.uvm=R.uvm||{};
  mine.forEach(([k,q])=>{const key=p+'/'+k;if(R.uvm[key]===undefined){R.uvm[key]=null;get(ref(sdb(),SECP()+'/uv/'+p+'/'+k)).then(v=>{R.uvm[key]=loc(v.val()||'');R.sv=null;renderSheet()}).catch(e=>{console.error(e);R.uvm[key]=''})}
    const t=el('div','uvtxt');t.append(el('span',null,R.uvm[key]||''));area(t,q.area);t.style.setProperty('--uc',q.c||'#c4b5fd');ov.append(t)});
  if(c.bad&&hd[c.bad]===UID&&!mine.length)ov.append(el('div','uvmsg',T2('الكشاف الذي معك مكسور ولا يكشف شيئاً. ابحثوا عن غيره.','Your torch is broken and shows nothing. Find another one.')));
  else if(!mine.length){const who=T.map(([k])=>hd[k]).filter(Boolean);ov.append(el('div','uvmsg',who.length?T2('الكشافات مع: ','The torches are with ')+[...new Set(who)].map(pname).join(T2('، ',', '))+T2('، وهم وحدهم يرون الكتابة.','. Only they can see the writing.'):T2('السبورة فارغة… تحتاجون كشافات فوق بنفسجية.','The board looks empty… you need ultraviolet torches.')))}
  else{ov.append(el('div','uvhint',T2('حرّك إصبعك فوق السبورة','Move your finger over the board')));const mv=uvMv(s);s.onpointermove=mv;s.onpointerdown=mv;s.onpointerleave=()=>s.classList.remove('z-lit')}
  const w=el('div');w.append(s,BLOCKS.lock(p,{cfg:{k:c.k||'num',len:c.len||6}}));return w}

function mapSvg(m){const NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','0 0 300 200');sv.setAttribute('preserveAspectRatio','none');if(!m)return sv;
  const ln=(pts,col,w,da)=>{const l=document.createElementNS(NS,'polyline');l.setAttribute('points',pts.map(q=>q.join(',')).join(' '));l.setAttribute('fill','none');l.setAttribute('stroke',col);l.setAttribute('stroke-width',w);l.setAttribute('stroke-linejoin','round');l.setAttribute('stroke-linecap','round');if(da)l.setAttribute('stroke-dasharray',da);sv.append(l)};
  const tx=(x,y,t,col,sz)=>{const e=document.createElementNS(NS,'text');e.setAttribute('x',x);e.setAttribute('y',y);e.setAttribute('fill',col);e.setAttribute('font-size',sz);e.setAttribute('text-anchor','middle');e.setAttribute('dominant-baseline','central');e.setAttribute('font-weight','900');e.textContent=t;sv.append(e)};
  const cir=(x,y,r,f,st)=>{const e=document.createElementNS(NS,'circle');e.setAttribute('cx',x);e.setAttribute('cy',y);e.setAttribute('r',r);e.setAttribute('fill',f);e.setAttribute('stroke',st);e.setAttribute('stroke-width',1.5);sv.append(e)};
  (m.dec||[]).forEach(d=>ln(d,'#bfdbfe66',2.2,'3 3'));if(m.alt)ln(m.alt,'#e2e8f0aa',4);ln(m.path,'#e0f2fe',5);ln(m.path,'#38bdf8',2.2,'6 5');
  (m.arw||[]).forEach(a=>tx(a[0],a[1],a[2],'#7dd3fc',9));
  (m.v||[]).forEach(v=>{cir(v.x,v.y,8.5,'#0b2a4a','#e0f2fe');tx(v.x,v.y+.5,v.e,v.b?'#fca5a5':'#fde68a',10);if(v.b){ln([[v.x-9,v.y-9],[v.x+9,v.y+9]],'#ef4444',2.5);ln([[v.x+9,v.y-9],[v.x-9,v.y+9]],'#ef4444',2.5)}});
  (m.pm||[]).forEach(q=>{cir(q.x,q.y,q.main?13:10,q.main?'#064e3b':'#1f2937',q.main?'#4ade80':'#64748b');tx(q.x,q.y+.5,'⚙',q.main?'#86efac':'#94a3b8',q.main?15:12)});
  if(m.core){cir(m.core.x,m.core.y,12,'#3b0764','#c084fc');tx(m.core.x,m.core.y+.5,'☢','#e9d5ff',14)}return sv}
function tilesEl(p,pz){const c=pz.cfg,td=R.td&&R.td[p];if(td===undefined)tdata(p);const m=td&&td.map,its=c.it||[],items=DEF().items||{},hd=R.xhd||{},bd=(R.xjp||{})[p]||{},cols=c.cols||3,rows=c.rows||2,{s,ov}=stage(pz,'tlb');
  const fr=el('div','tframe');area(fr,c.area);fr.dir='ltr';fr.style.gridTemplateColumns='repeat('+cols+',1fr)';ov.append(fr);let sel=R.tsel&&R.tsel.p===p?R.tsel.k:null;
  const art=k=>{const i=(items[k]||{}).pi||0,b=el('div','tart'),inner=el('div','tin');inner.style.width=(cols*100)+'%';inner.style.height=(rows*100)+'%';inner.style.left=(-(i%cols)*100)+'%';inner.style.top=(-Math.floor(i/cols)*100)+'%';inner.append(pic(c.img,'tbg'),mapSvg(m));b.append(inner);return b};
  const bySlot={};Object.entries(bd).forEach(([k,v])=>{if(v&&v.s)bySlot[v.s]=[k,v.r||0]});
  const put=async(k,v)=>{try{await set(rr('xjp/'+p+'/'+k),v);tone(1300,.04,'square',.06);vib(15)}catch(e){console.error(e);toast(T2('تعذّر ذلك','That didn’t work'))}};
  for(let i=1;i<=cols*rows;i++){const b=el('button','tslot');b.type='button';b.dataset.i=i;const at=bySlot[i];
    if(at){const [k,r]=at,t=art(k);t.style.transform='rotate('+(r*90)+'deg)';b.append(t);b.classList.add('z-on');if(hd[k]===UID){b.classList.add('z-my');const rt=el('span','tret','↩');rt.title=T2('إعادتها إلى الصندوق','Put it back');rt.onclick=e=>{e.stopPropagation();R.tsel=null;put(k,null)};b.append(rt)}}
    b.onclick=()=>{if(at){const [k,r]=at;if(hd[k]!==UID){toast(T2('هذه القطعة مع ','This piece is with ')+pname(hd[k])+T2('، وهو وحده يلفّها','. Only they can turn it'));return}if(sel===k||!sel){put(k,{s:i,r:(r+1)%4});return}}
      if(!sel){toast(T2('اختر أولاً قطعة من قطعك في الأسفل','Pick one of your pieces below first'));return}if(at&&hd[at[0]]!==UID){toast(T2('في الخانة قطعة لاعب آخر','Another player’s piece is there'));return}const r0=((td&&td.r0)||{})[sel]||1;R.tsel=null;put(sel,{s:i,r:bd[sel]&&bd[sel].r!=null?bd[sel].r:r0});if(at&&at[0]!==sel)put(at[0],null)};fr.append(b)}
  const tray=el('div','ttray');its.forEach(k=>{const h=hd[k];if(bd[k]&&bd[k].s)return;const b=el('button','tpc'+(h===UID?' my':'')+(sel===k?' sel':'')+(h?'':' miss'));b.type='button';b.dataset.k=k;
    if(h){const t=art(k);t.style.transform='rotate('+((((td&&td.r0)||{})[k]||1)*90)+'deg)';b.append(t)}else b.append(el('span',null,'?'));
    b.onclick=()=>{if(!h){toast(T2('هذه القطعة ما زالت مخبأة','This piece is still hidden'));return}if(h!==UID){toast(T2('هذه القطعة مع ','This piece is with ')+pname(h));return}R.tsel=sel===k?null:{p,k};R.sv=null;SFX.tap();renderSheet()};tray.append(b)});
  const full=Object.keys(bySlot).length>=cols*rows,w=el('div');w.append(s,tray,btn(T2('تأكيد المخطط','Confirm the map'),async()=>{if(!full){toast(T2('ضعوا كل القطع أولاً','Place every piece first'));return}await submit(p,Array.from({length:cols*rows},(_,i)=>bySlot[i+1][0]+':'+bySlot[i+1][1]).join(','),s)},'btn'+(full?'':' ghost')));return w}

function crewEl(p,pz){const c=pz.cfg,{s,ov}=stage(pz,'crw'),my=new Set(actSeats());let ord=inp(p)||[];const paint=()=>{ov.querySelectorAll('.z-crp').forEach(b=>{const i=ord.indexOf(b.dataset.s);b.classList.toggle('z-pk',i>=0);b.querySelector('.z-cno').textContent=i>=0?String(i+1):''});cnt.textContent=T2('تأكيد الترتيب (','Confirm the order (')+ord.length+'/'+Object.keys(c.ph).length+')'};
  ent(c.ph).forEach(([st,q])=>{const b=el('button','crp'+(my.has(st)?' my':''));b.type='button';b.dataset.s=st;area(b,q);const fr=el('div','cfr');fr.append(pic(q.img,'cim'),el('span','cnm',q.n));b.append(fr,el('b','cno'));
    b.onclick=()=>{const i=ord.indexOf(st);if(i>=0)ord=ord.slice(0,i);else ord=[...ord,st];inp(p,ord);tone(1100,.04,'triangle',.06);paint()};ov.append(b)});
  const w=el('div');let cnt;w.append(s,rowOf(btn('↺',()=>{ord=[];inp(p,ord);paint()},'btn ghost'),cnt=btn(T2('تأكيد الترتيب','Confirm the order'),async()=>{if(ord.length!==Object.keys(c.ph).length){toast(T2('رتّبوا كل الصور أولاً','Put every picture in order first'));return}if(await submit(p,ord.join(','),s)){ord=[];inp(p,ord)}})));setTimeout(paint,0);return w}
const STAGED=new Set(['crew','tiles','glow','lights','cipher','fuse','uv','laser','dial','jig','pipes']);
function stage(pz,cls){const s=el('div','stg'+(cls?' '+cls:'')+(pz.zimg?'':' noimg'));if(pz.zimg)s.append(pic(pz.zimg,'stgimg'));const ov=el('div','stgov');s.append(ov);return{s,ov}}
const pl=(e,q)=>{q=q||{};e.style.right=(q.x??50)+'%';e.style.top=(q.y??50)+'%';return e};
const rowOf=(...k)=>{const r=el('div','row');r.append(...k);return r};
const area=(e,a)=>{a=a||{x:10,y:10,w:80,h:80};e.style.right=a.x+'%';e.style.top=a.y+'%';e.style.width=a.w+'%';e.style.height=a.h+'%';return e};
Object.assign(BLOCKS,{
  
  lights(p,pz){const c=pz.cfg||{},n=c.n||6,{s,ov}=stage(pz,'lgt'),st0=()=>String(c.st||'0'.repeat(n)).split('').map(Number);let st=inp(p);if(!st){st=st0();inp(p,st)}
    const pos=c.pos?vals(c.pos):Array.from({length:n},(_,i)=>({x:90-i*(80/Math.max(1,n-1)),y:50})),cols=c.c?vals(c.c):[],ls=[];
    const paint=()=>ls.forEach((b,i)=>b.classList.toggle('z-on',!!st[i]));
    for(let i=0;i<n;i++){const b=el('button','lamp2');b.type='button';b.style.setProperty('--c',cols[i]||'#fde047');if(c.sz)b.style.width=c.sz+'%';pl(b,pos[i]);b.onclick=()=>{[i-1,i,i+1].forEach(j=>{if(j>=0&&j<n)st[j]^=1});inp(p,st);tone(500+i*90,.08,'square',.05);vib(15);paint()};ls.push(b);ov.append(b)}paint();
    const w=el('div');w.append(s,el('div','mu c',T2('كل ضغطة تقلب الضوء والضوءين بجانبه.','Each tap flips a light and the two next to it.')),rowOf(btn(T2('من البداية','Start over'),()=>{st=st0();inp(p,st);paint()},'btn ghost'),btn(T2('تثبيت النمط','Lock it in'),()=>submit(p,st.join(''),s))));return w},
  
  cipher(p,pz){const c=pz.cfg||{},td=R.td&&R.td[p];if(td===undefined)tdata(p);const {s,ov}=stage(pz,'cph');const scr=el('div','scrt');scr.append(el('span',null,(td&&td.msg)||'…'));scr.style.setProperty('--n',String(((td&&td.msg)||'…').length));area(scr,c.scr||{x:20,y:18,w:60,h:30});ov.append(scr);
    const w=el('div');if(c.disc){const ht=el('button','dhot');ht.type='button';ht.style.width=(c.disc.s||24)+'%';pl(ht,c.disc);ht.append(el('span',null,T2('لفّ القرص','Turn the disc')));ht.onclick=()=>{R.disc=p;R.sv=null;SFX.tap();renderSheet()};ov.append(ht);
      if(R.disc===p){const dv=el('div','dview');if(pz.zimg)dv.append(pic(pz.zimg,'sbg'));const top=el('div','dmsg',(td&&td.msg)||'…');const wh=wheelEl(p,c.disc.ro,c.disc.ri);wh.classList.add('z-big');if(c.disc.clip)wh.style.setProperty('--clip',c.disc.clip+'%');
        if(c.disc.img){wh.classList.add('z-dimg');const im=pic(c.disc.img),sb=()=>{const u='url("'+im.src+'")';wh.style.backgroundImage=u;wh.querySelector('.z-wi').style.backgroundImage=u};im.onload=sb;if(im.src)sb()}
        dv.append(top,wh,btn(T2('الرجوع إلى الشاشة','Back to the screen'),()=>{R.disc=null;R.sv=null;SFX.tap();renderSheet()},'btn ghost dback'));w.append(dv)}
      w.append(s,BLOCKS.lock(p,{cfg:{k:'txt',len:c.len||6}}));return w}
    if(false){const wh=wheelEl(p);wh.classList.add('z-ondisc');wh.style.width=(c.disc.s||24)+'%';if(c.disc.img){wh.classList.add('z-dimg');const im=pic(c.disc.img),sb=()=>{const u='url("'+im.src+'")';wh.style.backgroundImage=u;wh.querySelector('.z-wi').style.backgroundImage=u};im.onload=sb;if(im.src)sb()}pl(wh,c.disc);ov.append(wh);w.append(s,BLOCKS.lock(p,{cfg:{k:'txt',len:c.len||6}}))}else w.append(s,wheelEl(p),BLOCKS.lock(p,{cfg:{k:'txt',len:c.len||6}}));return w},
  
  fuse(p,pz){const c=pz.cfg||{};if(c.sh)return fuseSh(p,pz);const F=ent(c.f||{}),n=c.n||F.length,{s,ov}=stage(pz,'fus');let cur=inp(p)||{};let sel=null;
    const pos=c.pos?vals(c.pos):Array.from({length:n},(_,i)=>({x:50,y:15+i*(70/Math.max(1,n-1))}));const sl=[];
    const g=el('div','gauges');for(let i=0;i<3;i++){const x=el('div','gauge');x.append(el('i'));g.append(x)}area(g,c.gpos||{x:5,y:70,w:40,h:22});ov.append(g);
    const tray=el('div','ftray');const paint=()=>{const used=Object.values(cur);sl.forEach((b,i)=>{const k=cur[i+1];b.replaceChildren(k?fz(k):el('span','mu','—'))});tray.replaceChildren(...F.filter(([k])=>!used.includes(k)).map(([k])=>{const b=fz(k);b.classList.toggle('z-sel',sel===k);b.onclick=()=>{sel=k;SFX.tap();paint()};return b}));
      const f=Object.keys(cur).length;g.querySelectorAll('i').forEach((x,j)=>x.style.transform='rotate('+(-60+f/n*(80+j*15))+'deg)')};
    const fz=k=>{const v=(c.f||{})[k]||{},b=el('button','fz');b.type='button';b.style.setProperty('--c',v.c||'#94a3b8');b.append(el('b',null,v.n||k));return b};
    for(let i=1;i<=n;i++){const b=el('button','fslot');b.type='button';pl(b,pos[i-1]);b.onclick=()=>{if(cur[i]&&!sel){delete cur[i]}else if(sel){Object.keys(cur).forEach(q=>{if(cur[q]===sel)delete cur[q]});cur[i]=sel;sel=null;tone(1600,.05,'square',.06);vib(20)}inp(p,cur);paint()};sl.push(b);ov.append(b)}paint();
    const w=el('div');w.append(s,tray,rowOf(btn(T2('إزالة الكل','Take all out'),()=>{cur={};inp(p,cur);paint()},'btn ghost'),btn(T2('تشغيل','Switch on'),async()=>{if(Object.keys(cur).length!==n){toast(T2('ركّب كل الفيوزات أولاً','Fit every fuse first'));return}await submit(p,Array.from({length:n},(_,i)=>cur[i+1]).join(','),s)})));return w},
  crew(p,pz){return crewEl(p,pz)},
  tiles(p,pz){if(solved(p)){const td=R.td&&R.td[p];if(td===undefined)tdata(p);const {s,ov}=stage(pz,'tlb');const fr=el('div','tframe done');area(fr,pz.cfg.area);const inner=el('div','tin full');inner.append(pic(pz.cfg.img,'tbg'),mapSvg(td&&td.map));fr.append(inner);ov.append(fr);const w=el('div');w.append(s);return w}return tilesEl(p,pz)},
  
  uv(p,pz){const c=pz.cfg||{};if(c.tq)return uvMulti(p,pz);const {s,ov}=stage(pz,'uvb'),h=(R.xhd||{})[pz.nd];
    if(h!==UID){ov.append(el('div','uvmsg',h?T2('الكشاف مع ','The torch is with ')+pname(h)+T2('. اطلبه منه، أو دعه يكشف الكتابة.','. Ask for it, or let them reveal the writing.'):T2('تحتاج إلى الكشاف','You need the torch')))}
    else{R.uv=R.uv||{};if(R.uv[p]===undefined){R.uv[p]=null;get(ref(sdb(),SECP()+'/uv/'+p)).then(v=>{R.uv[p]=loc(v.val()||'');R.sv=null;renderSheet()}).catch(()=>{R.uv[p]=''})}
      const t=el('div','uvtxt',R.uv[p]||'');area(t,c.area||{x:10,y:15,w:80,h:60});ov.append(t);ov.append(el('div','uvhint',T2('حرّك إصبعك فوق السبورة','Move your finger over the board')));
      const mv=uvMv(s);s.onpointermove=mv;s.onpointerdown=mv;s.onpointerleave=()=>s.classList.remove('z-lit')}
    const w=el('div');w.append(s,BLOCKS.lock(p,{cfg:{k:c.k||'num',len:c.len||4}}));return w},
  
  
  glow(p,pz){const c=pz.cfg||{},{s,ov}=stage(pz,'glw'),x=(R.xlr||{})[p],now=sNow(),SH=(c.show||10)*1000,WT=(c.wait||3)*1000,MV=c.mv||3,w=el('div'),info=el('div','glinfo');
    const L=[...Array(9)].map((_,i)=>{const b=el('button','glamp');b.type='button';pl(b,(c.pos||{})[i]||{x:50,y:50});if(c.sz)b.style.width=c.sz+'%';ov.append(b);return b});w.append(s,info);
    const setL=st=>L.forEach((b,i)=>{b.dataset.s=String(st[i]||0)});clearTimeout(R.glT);const later=ms=>{R.glT=setTimeout(()=>{if(R.open===p){R.sv=null;renderSheet()}},Math.max(60,ms))};
    const start=async()=>{const on=Object.keys(R.players||{}).filter(u=>R.players[u].on!==false&&Object.values(R.xs||{}).includes(u)),prev=x&&x.k,cand=on.filter(u=>u!==prev),pool=cand.length?cand:on;if(!pool.length)return;
      try{await set(rr('xlr/'+p),{r:(x?x.r:0)+1,i:Math.floor(Math.random()*(c.np||20)),t:serverTimestamp(),k:pool[Math.floor(Math.random()*pool.length)]});SFX.tap()}catch(e){console.error(e)}};
    if(!x){setL([]);info.append(el('div','mu c',T2('يظهر نمط من الأضواء لمدة ','A pattern of lights shows for ')+(c.show||10)+T2(' ثوانٍ فقط. احفظوه معاً، ثم يكون لكل لاعب ',' seconds only. Memorise it together, then each player gets ')+MV+T2(' حركات لإعادته. كل ضغطة تنقل اللمبة: مطفأة، خافتة، ساطعة.',' moves to rebuild it. Each tap changes a lamp: off, dim, bright.')),btn(T2('نحن جاهزون، اعرض النمط','We’re ready, show the pattern'),start));return w}
    if(x.f){setL([]);s.classList.add('z-gldark');const left=x.f+WT-now;info.append(el('div','glcount',T2('انطفأت… نمط جديد بعد ','It went dark… new pattern in ')+Math.max(0,Math.ceil(left/1000))));
      if(left<=0){if(x.k===UID||left<-4000)setTimeout(start,0);else later(800)}else later(Math.min(left,1000));return w}
    if(now<x.t+SH){const key=p+'/'+x.r,pat=(R.glp||{})[key];
      if(pat==null){R.glp=R.glp||{};R.glp[key]='';get(ref(sdb(),'escsec/'+R.meta.rm+(R.meta.vr?'/v/'+R.meta.vr:'')+'/gp/'+p+'/'+x.i)).then(v=>{R.glp={...R.glp,[key]:String(v.val()||'')};if(R.open===p){R.sv=null;renderSheet()}}).catch(e=>console.error(e));setL([])}
      else setL(String(pat).split('').map(Number));
      const left=x.t+SH-now;s.classList.add('z-glshow');info.append(el('div','glcount',T2('احفظوا! ','Memorise! ')+Math.ceil(left/1000)));later(Math.min(left,1000));return w}
    const B=()=>((R.xlb||{})[p]||{})[x.r]||{},U=()=>((R.xlm||{})[p]||{})[x.r]||{},st=[...Array(9)].map((_,i)=>+(B()[i]||0)),cap=MV*Math.max(1,mySeats().length),mine=U()[UID]||0;setL(st);
    L.forEach((b,i)=>b.onclick=async()=>{const m=U()[UID]||0;if(m>=cap){toast(T2('انتهت حركاتك. دع غيرك يكمل.','You’re out of moves. Let the others finish.'));SFX.bad();return}const cur=+(B()[i]||0);SFX.tick();vib(15);b.dataset.s=String((cur+1)%3);b.classList.remove('z-prs');void b.offsetWidth;b.classList.add('z-prs');
      try{await update(rr(),{['xlb/'+p+'/'+x.r+'/'+i]:(cur+1)%3,['xlm/'+p+'/'+x.r+'/'+UID]:m+1})}catch(e){console.error(e);toast(T2('تعذّر ذلك','That didn’t work'));b.dataset.s=String(cur)}});
    info.append(el('div','mu c',T2('حركاتك: ','Your moves: ')+Math.max(0,cap-mine)+T2(' من ',' of ')+cap+T2(' · استعمل الفريق ',' · the team used ')+Object.values(U()).reduce((a,b)=>a+b,0)+''));
    if(x.k===UID)info.append(btn(T2('إدخال النمط','Enter the pattern'),async()=>{const a=[...Array(9)].map((_,i)=>+(B()[i]||0)).join(''),t0=Date.now();const ok=await submit(p,a,s);if(!ok&&!solved(p)&&(R.badAt||0)>=t0){try{await set(rr('xlr/'+p),{...x,f:serverTimestamp()})}catch(e){console.error(e)}}}));
    else info.append(el('div','mu c',T2('زر الإدخال مع ','The enter button is with ')+cname(x.k)+T2('. أخبروه متى يضغط.','. Tell them when to press.')));
    return w},
  laser(p,pz){if((pz.cfg||{}).td)return laser3(p,pz);const c=pz.cfg||{},C=c.c||6,Rw=c.r||6,{s,ov}=stage(pz,'lsr'),gd=el('div','lgrid');gd.dir='ltr';area(gd,c.area);ov.append(gd);
    const st=()=>Object.assign({},c.st||{},(R.xro||{})[p]||{}),NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 '+C+' '+Rw);svg.setAttribute('preserveAspectRatio','none');gd.append(svg);
    const draw_=()=>{const b=beam(c,st());svg.replaceChildren();const pts=b.pts.map(q=>(q[0]+.5)+','+(q[1]+.5)).join(' ');['#f43f5e66','#fda4af'].forEach((col,i)=>{const l=document.createElementNS(NS,'polyline');l.setAttribute('points',pts);l.setAttribute('fill','none');l.setAttribute('stroke',col);l.setAttribute('stroke-width',i?'.08':'.3');l.setAttribute('stroke-linecap','round');l.setAttribute('stroke-linejoin','round');svg.append(l)});
      [[c.src,'src'],[c.dst,'dst'+(b.hit?' hit':'')]].forEach(([q,k])=>{if(!q)return;const e=el('div','lnode '+k);e.style.left=((q.x+.5)/C*100)+'%';e.style.top=((q.y+.5)/Rw*100)+'%';svg.after(e)});return b};
    ent(c.mr||{}).forEach(([m,q])=>{const o=q.own,mine=!o||actSeats().includes(o),b=el('button','mir'+(mine?' my':''));b.type='button';b.style.left=(q.x/C*100)+'%';b.style.top=(q.y/Rw*100)+'%';b.style.width=(100/C)+'%';b.style.height=(100/Rw)+'%';b.classList.toggle('z-r1',st()[m]===1);
      b.append(el('i'),el('small',null,o?seatName(o):''));b.onclick=async()=>{if(!mine){toast(T2('هذه المرآة مع ','This mirror is with ')+seatName(o));return}const v=st()[m]===1?0:1,u={['xro/'+p+'/'+m]:v};if(o&&!mySeats().includes(o))u['xpx/'+o+'/'+UID]=true;tone(900,.06,'triangle',.07);vib(15);
        try{await update(rr(),u);const n=st();n[m]=v;if(beam(c,n).hit){SFX.ok();setTimeout(()=>submit(p,'ok',s),600)}}catch(e){console.error(e);toast(T2('تعذّر ذلك','That didn’t work'))}};gd.append(b)});
    const b=draw_();const w=el('div');w.append(s,el('div','mu c',b.hit?T2('وصل الشعاع إلى الحسّاس!','The beam reached the sensor!'):T2('كل لاعب يلفّ مرآته. أوصلوا الشعاع إلى الحسّاس.','Everyone turns their own mirror. Guide the beam to the sensor.')));if(b.hit&&!solved(p))w.append(btn(T2('تأكيد','Confirm'),()=>submit(p,'ok',s)));return w},
  
  
  scale(p,pz){const c=pz.cfg||{},W=ent(c.w||{}).filter(([,v])=>v),{s,ov}=stage(pz,'scl');let cur=(inp(p)||[]).filter(k=>W.some(([x])=>x===k));
    const wr=el('div','sclw'),post=el('div','sclpost'),beam=el('div','sclb'),L=el('div','sclp l'),Rp=el('div','sclp r'),lp=el('div','pan'),rp=el('div','pan');
    const chn=()=>{const d=el('div','ch');d.innerHTML='<svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M50 2 L8 58 M50 2 L92 58" stroke="#e8b75a" stroke-width="3" fill="none" stroke-dasharray="6 3"/><circle cx="50" cy="3" r="3" fill="#fde68a"/></svg>';return d};L.append(chn(),lp);Rp.append(chn(),rp);beam.append(el('div','bar'),L,Rp);wr.append(post,beam);ov.append(wr);
    const lo=c.l||{};lp.append(emo(lo.e||''));if(lo.n)lp.append(el('i',null,lo.n));
    const tilt=a=>{beam.style.transform='rotate('+a+'deg)';L.style.transform=Rp.style.transform='rotate('+(-a)+'deg)'};
    const tray=el('div','scltray'),sum=el('div','chips c');
    const paint=()=>{rp.replaceChildren(...cur.map(k=>{const v=(c.w||{})[k]||{};return el('i',null,v.n||k)}));
      tray.replaceChildren(...W.map(([k,v])=>{const b=el('button',cur.includes(k)?'on':'');b.type='button';b.append(el('i','wg',v.n||k));b.onclick=()=>{cur=cur.includes(k)?cur.filter(x=>x!==k):[...cur,k];inp(p,cur);tone(cur.includes(k)?700:500,.06,'triangle',.06);vib(15);paint();tilt(cur.length?-4+Math.sin(cur.length)*3:-12)};return b}));
      sum.textContent=cur.length?(T2('على الكفة: ','On the pan: ')+cur.length+T2(' أوزان',' weights')):T2('اختر أوزاناً من الأسفل','Pick weights below')};
    paint();tilt(cur.length?-4:-12);
    const w=el('div');w.append(s,tray,sum,rowOf(btn(T2('إفراغ الكفة','Empty the pan'),()=>{cur=[];inp(p,cur);paint();tilt(-12)},'btn ghost'),btn(T2('وازن','Weigh'),async()=>{if(!cur.length){toast(T2('ضع أوزاناً أولاً','Add weights first'));return}
      const ok=await submit(p,[...cur].sort().join(','),beam);if(ok){tilt(0)}else{tilt(14);setTimeout(()=>tilt(-12),900)}})));return w},
  dial(p,pz){const c=pz.cfg||{},N=c.max||40,n=c.n||3,{s,ov}=stage(pz,'dlb');let en=inp(p)||[],ang=inp(p+'a')||0;const d=el('div','dial');pl(d,c.pos||{x:50,y:50});
    const face=el('div','dface');for(let i=0;i<N;i+=Math.max(1,Math.round(N/8))){const t=el('span',null,String(i)),a=i*2*Math.PI/N;t.style.left=(50+36*Math.sin(a))+'%';t.style.top=(50-36*Math.cos(a))+'%';t.style.transform='translate(-50%,-50%) rotate('+(i*360/N)+'deg)';face.append(t)}d.append(face,el('div','dmark'));ov.append(d);
    const num=()=>((Math.round(-ang/(360/N))%N)+N)%N,cur=el('div','dnum'),ch=el('div','chips c');
    const paint=()=>{face.style.transform='rotate('+ang+'deg)';cur.textContent=String(num());ch.replaceChildren(...en.map((x,i)=>el('span','chip',(i%2?'↺ ':'↻ ')+x)),...Array.from({length:n-en.length},()=>el('span','chip','·')))};paint();
    let a0=null,last=num();const A=e=>{const r=d.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};const mv=e=>{if(a0==null)return;e.preventDefault();const a=A(e);let dl=a-a0;if(dl>180)dl-=360;if(dl<-180)dl+=360;a0=a;ang+=dl;inp(p+'a',ang);const k=num();if(k!==last){last=k;tone(2400,.015,'square',.04)}paint()},up=()=>{a0=null;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};
    d.onpointerdown=e=>{e.preventDefault();a0=A(e);addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up)};
    const w=el('div');w.append(s,cur,ch,rowOf(btn('⌫',()=>{en.pop();inp(p,en);paint()},'btn ghost'),btn(T2('تثبيت الرقم','Set the number'),()=>{if(en.length>=n)return;en.push(num());inp(p,en);tone(1200,.08,'triangle',.08);vib(25);paint()}),btn(T2('فتح','Open'),async()=>{if(en.length!==n){toast(T2('يلزم ','It needs ')+n+T2(' أرقام',' digits'));return}const ok=await submit(p,en.join(','),d);en=[];inp(p,en);paint();void ok})));return w},
  
  jig(p,pz){const c=pz.cfg||{},its=vals(c.it||[]),cols=c.cols||3,rows=c.rows||2,{s,ov}=stage(pz,'jgb'),fr=el('div','jframe');area(fr,c.area);fr.style.gridTemplateColumns='repeat('+cols+',1fr)';fr.dir='ltr';ov.append(fr);
    let cur=inp(p)||{};let sel=null;const hold=k=>(R.xhd||{})[k],items=DEF().items||{};
    const piece=k=>{const i=(items[k]||{}).pi||0,b=el('button','jpc');b.type='button';const im=pic(c.img,'jim');im.style.width=(cols*100)+'%';im.style.height=(rows*100)+'%';im.style.left=(-(i%cols)*100)+'%';im.style.top=(-Math.floor(i/cols)*100)+'%';b.append(im);return b};
    const tpc=k=>{const g=(items[k]||{}).img;if(!g)return piece(k);const b=el('button','jpc2');b.type='button';b.append(pic(g,'jpi'));return b};const tray=el('div','jtray'),info=el('div','mu c');
    const paint=()=>{fr.replaceChildren();for(let i=0;i<cols*rows;i++){const k=cur[i];const cell=k?piece(k):el('button','jcell');cell.type='button';if(k)cell.classList.add('z-in');cell.onclick=()=>{if(k&&!sel){delete cur[i]}else if(sel){Object.keys(cur).forEach(q=>{if(cur[q]===sel)delete cur[q]});cur[i]=sel;sel=null;tone(700,.06,'triangle',.07);vib(15)}inp(p,cur);paint()};fr.append(cell)}
      const placed=Object.values(cur);tray.replaceChildren(...its.filter(k=>hold(k)===UID&&!placed.includes(k)).map(k=>{const b=tpc(k);b.classList.toggle('z-sel',sel===k);b.onclick=()=>{sel=k;SFX.tap();paint()};return b}));
      const miss=its.filter(k=>hold(k)!==UID);info.textContent=miss.length?T2('معك ','You have ')+(its.length-miss.length)+T2(' من ',' of ')+its.length+'. '+miss.map(k=>hold(k)?(items[k].n||k)+T2(' مع ',' is with ')+pname(hold(k)):(items[k].n||k)+T2(' لم تُوجد بعد',' not found yet')).join(' · '):T2('كل القطع معك!','You have every piece!')};paint();
    const w=el('div');w.append(s,tray,info,rowOf(btn(T2('إزالة القطع','Take apart'),()=>{cur={};inp(p,cur);paint()},'btn ghost'),btn(T2('تأكيد','Confirm'),async()=>{if(Object.keys(cur).length!==cols*rows){toast(T2('ضع كل القطع','Place every piece'));return}const gone=Object.values(cur).filter(k=>hold(k)!==UID);if(gone.length){toast(''+gone.map(k=>(items[k]||{}).n||k).join(T2('، ',', '))+T2(' ليست معك الآن',' isn’t with you now'));return}await submit(p,Array.from({length:cols*rows},(_,i)=>cur[i]).join(','),s)})));return w},
  
  
  beam(p,pz){const c=pz.cfg||{},A=ent(c.m||{}).filter(([,v])=>v),od=c.ord&&vals(c.ord),M=od?od.map(k=>[k,c.m[k]]):A,N=c.n||12,{s,ov}=stage(pz,'bmb');let st=inp(p);if(!st){st=M.map(([k])=>+(((c.st||{})[k])||0));inp(p,st)}
    const NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','0 0 160 90');sv.setAttribute('preserveAspectRatio','none');sv.classList.add('z-bmsv');
    const ln=document.createElementNS(NS,'polyline'),ln2=document.createElementNS(NS,'polyline');ln.classList.add('z-bmg');ln2.classList.add('z-bmc');sv.append(ln,ln2);ov.append(sv);
    const P=q=>[(100-(q.x??50))*1.6,(q.y??50)*.9],dst=el('div','bmt');pl(dst,c.dst||{});ov.append(dst);let sent=false;
    const bs=M.map(([k,v],i)=>{const b=el('button','bmr');b.type='button';pl(b,v);const bar=el('i');b.append(bar);b.onclick=()=>{st[i]=(st[i]+1)%N;inp(p,st);tone(520+i*90,.05,'triangle',.05);vib(12);paint()};ov.append(b);return{b,bar}});
    /* مراية ما إلها دور بهالنسخة */if(od)A.filter(([k])=>!od.includes(k)).forEach(([k,v])=>{const b=el('button','bmr'),bar=el('i');b.type='button';pl(b,v);b.append(bar);let r=+((c.st||{})[k]||0);const f=()=>bar.style.transform='rotate('+(r*180/N)+'deg)';f();b.onclick=()=>{r=(r+1)%N;tone(480,.05,'triangle',.05);vib(12);f()};ov.append(b)});
    const run=()=>{let cur=P(c.src||{}),pts=[cur],nx=M.length?P(M[0][1]):P(c.dst||{}),d=[nx[0]-cur[0],nx[1]-cur[1]];let L=Math.hypot(...d);d=[d[0]/L,d[1]/L];
      for(let i=0;i<=M.length;i++){const T=i<M.length?P(M[i][1]):P(c.dst||{}),v=[T[0]-cur[0],T[1]-cur[1]],l=Math.hypot(...v),cs=(v[0]*d[0]+v[1]*d[1])/l;
        if(cs<Math.cos(15*Math.PI/180)){pts.push([cur[0]+d[0]*400,cur[1]+d[1]*400]);return{pts,hit:i}}
        pts.push(T);cur=T;if(i===M.length)return{pts,hit:i+1};const th=st[i]*Math.PI/N,u=[Math.cos(th),Math.sin(th)],dt=d[0]*u[0]+d[1]*u[1];d=[2*dt*u[0]-d[0],2*dt*u[1]-d[1]]}};
    const msg=el('div','mu c');
    const paint=()=>{bs.forEach(({bar},i)=>bar.style.transform='rotate('+(st[i]*180/N)+'deg)');const r=run(),pt=r.pts.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');ln.setAttribute('points',pt);ln2.setAttribute('points',pt);
      bs.forEach(({b},i)=>b.classList.toggle('z-lit',i<r.hit));const ok=r.hit>M.length;dst.classList.toggle('z-lit',ok);msg.textContent=ok?T2('وصل الشعاع إلى الشمس!','The beam reached the sun!'):T2('اضغط على المرآة لتلفّها، وأوصل الشعاع من مرآة إلى مرآة حتى الشمس المحفورة.','Tap a mirror to turn it. Guide the sunbeam from mirror to mirror to the carved sun.');
      if(ok&&!sent&&!solved(p)){sent=true;SFX.ok();setTimeout(()=>submit(p,st.join(','),s).then(()=>{sent=false}),600)}};
    paint();const w=el('div');w.append(s,msg);return w},
  
  stars(p,pz){const c=pz.cfg||{},S=ent(c.pos||{}).filter(([,v])=>v),n=c.n||S.length,{s,ov}=stage(pz,'srb');let sq=[];
    const NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','0 0 160 90');sv.setAttribute('preserveAspectRatio','none');sv.classList.add('z-bmsv');const ln=document.createElementNS(NS,'polyline');ln.classList.add('z-srl');sv.append(ln);ov.append(sv);
    const P=q=>[(100-(q.x??50))*1.6,(q.y??50)*.9],B={};
    S.forEach(([k,v])=>{const b=el('button','srs');b.type='button';pl(b,v);B[k]=b;b.onclick=async()=>{if(sq.includes(k)||sq.length>=n)return;sq.push(k);tone(660+sq.length*110,.12,'sine',.08);vib(15);paint();
      if(sq.length===n){const ok=await submit(p,sq.join(','),s);if(!ok){s.classList.add('z-shake');setTimeout(()=>{s.classList.remove('z-shake');sq=[];paint()},700)}}};ov.append(b)});
    const msg=el('div','mu c');
    const paint=()=>{ln.setAttribute('points',sq.map(k=>P((c.pos||{})[k]).map(x=>x.toFixed(1)).join(',')).join(' '));S.forEach(([k])=>{const i=sq.indexOf(k);B[k].classList.toggle('z-on',i>=0);B[k].textContent=i>=0?String(i+1):''});msg.textContent=T2('اضغطوا ','Tap ')+n+T2(' نجوم بالترتيب الصحيح (',' stars in the right order (')+sq.length+T2(' من ',' of ')+n+')'};
    paint();const w=el('div');w.append(s,msg,rowOf(btn(T2('مسح الخطوط','Clear the lines'),()=>{sq=[];paint()},'btn ghost')));return w},
  pipes(p,pz){const c=pz.cfg||{},C=c.c||4,Rw=c.r||4,T=String(c.t||'').split(''),{s,ov}=stage(pz,'ppb'),gd=el('div','pgrid');gd.dir='ltr';area(gd,c.area);gd.style.gridTemplateColumns='repeat('+C+',1fr)';ov.append(gd);
    const r0=()=>String(c.st||'').split('').map(Number);let rot=inp(p);if(!rot){rot=r0();inp(p,rot)}
    const paint=()=>{const f=flow(c,T,rot);gd.replaceChildren(...T.map((t,i)=>{const b=el('button','pt'+(f.wet.has(i)?' wet':''));b.type='button';b.append(pipeSvg(t));b.firstChild.style.transform='rotate('+(rot[i]||0)*90+'deg)';
      if(t!=='.'&&t!=='X')b.onclick=()=>{rot[i]=((rot[i]||0)+1)%4;inp(p,rot);tone(300,.05,'square',.05);vib(10);paint();if(flow(c,T,rot).ok){SFX.ok();setTimeout(()=>submit(p,pipeAns(c,T,rot),s),500)}};return b}));msg.textContent=f.ok?T2('وصل الماء!','The water got through!'):T2('لفّ القطع حتى يصل الماء من البداية إلى النهاية.','Turn the pieces until the water flows from start to end.')};
    const msg=el('div','mu c');paint();const w=el('div');w.append(s,msg,rowOf(btn(T2('من البداية','Start over'),()=>{rot=r0();inp(p,rot);paint()},'btn ghost'),btn(T2('تأكيد','Confirm'),()=>submit(p,pipeAns(c,T,rot),s))));return w}
});

function beam(c,st){const C=c.c||6,Rw=c.r||6,mm={};ent(c.mr||{}).forEach(([m,q])=>mm[q.x+','+q.y]=m);const wl=new Set(vals(c.wall||[]));let x=c.src.x,y=c.src.y,d=c.src.d||'R';const pts=[[x,y]];
  const D={R:[1,0],L:[-1,0],U:[0,-1],D:[0,1]};for(let k=0;k<200;k++){x+=D[d][0];y+=D[d][1];if(c.dst&&x===c.dst.x&&y===c.dst.y){pts.push([x,y]);return{pts,hit:true}}
    if(x<0||y<0||x>=C||y>=Rw||wl.has(x+','+y)){pts.push([x,y]);break}const m=mm[x+','+y];if(m!=null){pts.push([x,y]);const o=st[m]||0;d=o===0?{R:'U',U:'R',L:'D',D:'L'}[d]:{R:'D',D:'R',L:'U',U:'L'}[d]}}
  return{pts,hit:false}}

function beam3(L,st,C,Rw){const D={R:[1,0],L:[-1,0],U:[0,-1],D:[0,1]},RF=[{R:'U',U:'R',L:'D',D:'L'},{R:'D',D:'R',L:'U',U:'L'}],cell={};
  (L.src||[]).forEach((q,i)=>cell[q.x+','+q.y]=['src',i]);(L.snr||[]).forEach((q,i)=>cell[q.x+','+q.y]=['snr',i]);ent(L.mr||{}).forEach(([m,q])=>cell[q.x+','+q.y]=['mr',m]);
  (L.pr||[]).forEach(q=>cell[q.x+','+q.y]=['pr',q.o]);(L.fl||[]).forEach(q=>cell[q.x+','+q.y]=['fl',q.c]);(L.wall||[]).forEach(q=>cell[q[0]+','+q[1]]=['wall',0]);
  const lit={},seen=new Set(),segs=[],Q=(L.src||[]).map(q=>[q.x,q.y,q.d,q.c]);
  while(Q.length){let [x,y,d,c]=Q.pop();const pts=[[x,y]];for(;;){const k0=x+','+y+','+d+','+c;if(seen.has(k0))break;seen.add(k0);x+=D[d][0];y+=D[d][1];
      if(x<0||y<0||x>=C||y>=Rw){pts.push([x,y]);break}const t=cell[x+','+y];if(!t)continue;const [k,v]=t;
      if(k==='src'||k==='wall'){pts.push([x,y]);break}if(k==='snr'){pts.push([x,y]);(lit[v]=lit[v]||new Set()).add(c);break}
      if(k==='mr'){pts.push([x,y]);d=RF[st[v]||0][d];continue}if(k==='pr'){pts.push([x,y]);Q.push([x,y,RF[v][d],c]);continue}
      if(k==='fl'&&c!==v){pts.push([x,y]);break}}segs.push({c,pts})}
  const ok=(L.snr||[]).length>0&&(L.snr||[]).every((q,i)=>lit[i]&&lit[i].size===1&&lit[i].has(q.c));return{segs,lit,ok}}
const LC={r:'#ef4444',g:'#22c55e',b:'#3b82f6'};
function laser3(p,pz){const c=pz.cfg,C=c.c||10,Rw=c.r||6,td=R.td&&R.td[p];if(td===undefined)tdata(p);const L=td&&td.lz;const {s,ov}=stage(pz,'lsr3'),gd=el('div','lgrid3');gd.dir='ltr';area(gd,c.area);ov.append(gd);
  if(!L){gd.append(el('div','mu c','…'));const w=el('div');w.append(s);return w}
  const st=Object.assign({},L.st||{},(R.xro||{})[p]||{}),NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 '+C+' '+Rw);svg.setAttribute('preserveAspectRatio','none');gd.append(svg);
  const b=beam3(L,st,C,Rw);b.segs.forEach(sg=>{const pts=sg.pts.map(q=>(q[0]+.5)+','+(q[1]+.5)).join(' ');[[LC[sg.c]+'55','.34'],[LC[sg.c],'.12'],['#fff','.035']].forEach(([col,w])=>{const l=document.createElementNS(NS,'polyline');l.setAttribute('points',pts);l.setAttribute('fill','none');l.setAttribute('stroke',col);l.setAttribute('stroke-width',w);l.setAttribute('stroke-linecap','round');l.setAttribute('stroke-linejoin','round');svg.append(l)})});
  const at=(e,q)=>{e.style.left=(q.x/C*100)+'%';e.style.top=(q.y/Rw*100)+'%';e.style.width=(100/C)+'%';e.style.height=(100/Rw)+'%';gd.append(e);return e};
  const RT={R:0,D:90,L:180,U:270};(L.src||[]).forEach(q=>{const e=at(el('div','l3n l3src'),q);e.style.setProperty('--c',LC[q.c]);const im=pic(c.eimg,'');im.style.transform='rotate('+(RT[q.d]+(c.erot||0))+'deg)';e.append(im)});
  (L.snr||[]).forEach((q,i)=>{const hit=b.lit[i]&&b.lit[i].has(q.c),bad=b.lit[i]&&[...b.lit[i]].some(x=>x!==q.c),e=at(el('div','l3n l3snr'+(hit&&!bad?' hit':'')+(bad?' bad':'')),q);e.style.setProperty('--c',LC[q.c]);e.append(pic(c.rimg,''))});
  (L.pr||[]).forEach(q=>{const e=at(el('div','l3n l3pr'+(c.pimg?' im':'')),q);if(c.pimg){const im=pic(c.pimg,'');im.style.transform='rotate('+(q.o?0:90)+'deg)';e.append(im)}e.append(el('i','o'+q.o))});(L.fl||[]).forEach(q=>{const e=at(el('div','l3n l3fl'+(c.fimg?' im':'')),q);e.style.setProperty('--c',LC[q.c]);if(c.fimg){const im=pic(c.fimg,'');e.append(im)}});(L.wall||[]).forEach(q=>{const e=at(el('div','l3n l3wl'+(c.wimg?' im':'')),{x:q[0],y:q[1]});if(c.wimg)e.append(pic(c.wimg,''))});
  ent(L.mr||{}).forEach(([m,q])=>{const o=((c.mr||{})[m]||{}).own,mine=!o||actSeats().includes(o),e=at(el('button','l3n l3mr'+(mine?' my':'')+(st[m]===1?' r1':'')),q);e.type='button';e.dataset.m=m;e.append(pic(c.mimg,''),el('i'));
    e.onclick=async()=>{if(!mine){toast(T2('هذه المرآة مع ','This mirror is with ')+seatName(o));return}const v=st[m]===1?0:1,u={['xro/'+p+'/'+m]:v};if(o&&!mySeats().includes(o))u['xpx/'+o+'/'+UID]=true;tone(900,.06,'triangle',.07);vib(15);
      try{await update(rr(),u);const n=Object.assign({},st,{[m]:v});if(beam3(L,n,C,Rw).ok){SFX.ok();setTimeout(()=>submit(p,'ok',s),500)}}catch(e){console.error(e);toast(T2('تعذّر ذلك','That didn’t work'))}}});
  const w=el('div');const n=(L.snr||[]).filter((q,i)=>b.lit[i]&&b.lit[i].has(q.c)).length;w.append(s,el('div','mu c',b.ok?T2('أضاءت الحسّاسات الثلاثة!','All three sensors are lit!'):''+n+T2(' من 3 حسّاسات. لفّ مرآتك المضيئة.',' of 3 sensors. Turn your glowing mirror.')));if(b.ok&&!solved(p))w.append(btn(T2('تأكيد','Confirm'),()=>submit(p,'ok',s)));return w}

const PB={I:[0,2],L:[0,1],T:[0,1,2],X:[0,1,2,3],'.':[]};
function flow(c,T,rot){const C=c.c||4,open=i=>(PB[T[i]]||[]).map(d=>(d+(rot[i]||0))%4),wet=new Set(),q=[];const s=c.src||{x:0,y:0,d:3},e=c.dst||{x:C-1,y:0,d:1};const si=s.y*C+s.x;
  if(open(si).includes(s.d)){wet.add(si);q.push(si)}let ok=false;while(q.length){const i=q.shift(),x=i%C,y=Math.floor(i/C);if(i===e.y*C+e.x&&open(i).includes(e.d))ok=true;
    open(i).forEach(d=>{const nx=x+[0,1,0,-1][d],ny=y+[-1,0,1,0][d];if(nx<0||ny<0||nx>=C||ny>=(c.r||4))return;const j=ny*C+nx;if(wet.has(j))return;if(open(j).includes((d+2)%4)){wet.add(j);q.push(j)}})}return{ok,wet}}
function pipeAns(c,T,rot){return vals(c.path||[]).map(i=>T[i]==='I'?(rot[i]||0)%2:T[i]==='X'?0:(rot[i]||0)).join('')}
function pipeSvg(t){const NS='http://www.w3.org/2000/svg',g=document.createElementNS(NS,'svg');g.setAttribute('viewBox','0 0 10 10');const P={I:'M5 0V10',L:'M5 0V5H10',T:'M5 0V10M5 5H10',X:'M5 0V10M0 5H10','.':''}[t]||'';
  ['pp','pw'].forEach(k=>{const x=document.createElementNS(NS,'path');x.setAttribute('d',P);x.setAttribute('class','z-'+k);g.append(x)});return g}

function wheelEl(p,ro,ri){const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ',w=el('div','wheel'),o=el('div','wr wo'),i=el('div','wr wi');let k=inp(p+'k')||0;
  [...AB].forEach((ch,j)=>{[[o,ro||42],[i,ri||25]].forEach(([r,rad])=>{const t=el('span',null,ch),a=j*2*Math.PI/26;t.style.left=(50+rad*Math.sin(a))+'%';t.style.top=(50-rad*Math.cos(a))+'%';t.style.transform='translate(-50%,-50%) rotate('+(j*360/26)+'deg)';r.append(t)})});const lab=el('div','wlab');
  const paint=()=>{i.style.transform='rotate('+(-k*360/26)+'deg)';lab.textContent=T2('الإزاحة ','Shift ')+k};paint();
  let a0=null,acc=0;const A=e=>{const r=w.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};const up=()=>{a0=null;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};w.onpointerdown=e=>{e.preventDefault();a0=A(e);acc=-k*360/26;addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up)};
  const mv=e=>{if(a0==null)return;e.preventDefault();const a=A(e);let dl=a-a0;if(dl>180)dl-=360;if(dl<-180)dl+=360;a0=a;acc+=dl;const nk=(((-Math.round(acc/(360/26)))%26)+26)%26;if(nk!==k){k=nk;inp(p+'k',k);tone(2200,.012,'square',.03);paint()}};
  w.append(o,i,lab);return w}

const MO={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.'};
function morseEl(p,pz){const c=(pz&&pz.cfg&&pz.cfg.morse)||{};if(c.pos)return morseStg(p,pz,c);const w=el('div','mrs'),lamp=el('div','mlamp'),wave=el('div','mwave'),txt=el('div','mu c mtx'),td=R.td&&R.td[p];if(td===undefined)tdata(p);const m=String((td&&td.mo)||'').toUpperCase();let busy=false,showT=false;
  const play=async()=>{if(busy||!m)return;busy=true;const u=.13;for(const ch of m){if(ch===' '){await sleep(u*7000);continue}for(const s of (MO[ch]||'')){const d=s==='.'?u:u*3;lamp.classList.add('z-on');wave.classList.add('z-on');tone(700,d,'sine',.16);await sleep(d*1000);lamp.classList.remove('z-on');wave.classList.remove('z-on');await sleep(u*1000)}await sleep(u*2000)}busy=false};
  w.append(rowOf(lamp,wave),rowOf(btn(T2('تشغيل الإشارة','Play the signal'),play),btn(T2('عرض النقاط','Show the dots'),()=>{showT=!showT;txt.textContent=showT?[...m].map(ch=>ch===' '?' / ':MO[ch]||'').join('  '):''},'btn ghost')),txt);return w}

function morseStg(p,pz,c){const td=R.td&&R.td[p];if(td===undefined)tdata(p);const m=String((td&&td.mo)||'').toUpperCase(),{s,ov}=stage(pz,'mstg'),lamp=el('div','mlp'),dsp=el('div','mdsp'),bar=el('i');
  lamp.style.width=(c.pos.s||16)+'%';pl(lamp,c.pos);ov.append(lamp);dsp.append(bar);area(dsp,c.disp||{x:31,y:77,w:38,h:8});ov.append(dsp);
  const u=(c.u||.25)*1000,cur=()=>[document.querySelector('#ezz .z-mstg .z-mlp')||lamp,document.querySelector('#ezz .z-mstg .z-mdsp i')||bar],on=(cls,ms,hz)=>{const [L,B]=cur();L.className=pre('mlp '+cls);if(hz)tone(hz,ms/1000,'sine',.16);B.className=pre(cls);B.style.animationDuration=ms+'ms';return sleep(ms).then(()=>{const [L2,B2]=cur();L2.className='z-mlp';B2.className=''})};
  let busy=R.mbusy===p;const b=btn(busy?T2('الإشارة تعمل…','Playing…'):T2('تشغيل الإشارة','Play the signal'),async()=>{if(R.mbusy||!m)return;R.mbusy=p;b.textContent=T2('الإشارة تعمل…','Playing…');b.disabled=true;
    try{for(let i=0;i<m.length;i++){const ch=m[i];if(ch===' '){await sleep(u*7);continue}for(const sy of (MO[ch]||'')){await on(sy==='.'?'dot':'dash',sy==='.'?u:u*3,650);await sleep(u)}
      if(i<m.length-1){await sleep(u);await on('sep',u*2);await sleep(u)}}}finally{R.mbusy=null;b.textContent=T2('تشغيلها مرة أخرى','Play it again');b.disabled=false}});b.disabled=busy;
  const w=el('div');w.append(s,b);return w}

const nd=x=>String(x||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));

async function tdata(p){R.td=R.td||{};if(R.td[p]!==undefined)return R.td[p];R.td[p]=null;try{R.td[p]=loc((await get(ref(sdb(),SECP()+'/td/'+p))).val()||{})}catch(e){R.td[p]={}}if(R.open===p){R.sv=null;renderSheet()}return R.td[p]}

async function showTick(old){const d=DEF();if(!d)return;for(const [p,v] of Object.entries(R.xrp||{})){if(!v||(old[p]&&old[p].n===v.n)||sNow()-v.t>8000)continue;const td=await tdata(p);const sq=(td&&td.sq)||[];if(!sq.length)continue;if(R.open!==p)openSheet(p);await sleep(500);
  const pre=(d.pz[p].cfg||{}).pre||sq.length;for(let i=0;i<sq.length;i++){if(i===pre){toast(T2('بقي المزيد…','There’s more…'));await sleep(900)}const x=document.querySelector('#lights .z-lt[data-k="'+sq[i]+'"]');if(x){x.classList.add('z-fl');const o=(d.pz[p].cfg.opts||{})[sq[i]]||{};tone(o.f||440,.35,'sine',.13)}await sleep(650);if(x)x.classList.remove('z-fl');await sleep(200)}}}

async function simulCheck(){const d=DEF();if(!d||!R.meta||R.meta.state!=='play')return;for(const [p,pz] of ent(d.pz)){if(pz.t!=='simul'||solved(p))continue;
  const sp=(R.xsp||{})[p]||{},go=(R.xgo||{})[p],r=go?'2':'1',rd=sp[r]||{},seats=Object.keys(R.xs||{});if(!seats.length||seats.some(s=>!rd[s])||!rd.f)continue;
  const ts=seats.map(s=>rd[s]),spr=Math.max(...ts)-rd.f,c=pz.cfg||{},W=r==='1'?c.w1:c.w2,early=r==='2'&&ts.some(t=>t<go.t+go.d),ok=spr<=W&&!early;
  R.simMsg=R.simMsg||{};R.simMsg[p]=T2('الجولة ','Round ')+r+T2(': الفرق ',': gap ')+spr+T2(' جزء من ألف من الثانية',' ms')+(early?T2(' · ضغط أحدكم قبل الإشارة',' · someone pressed too early'):'');
  const ls=seats.sort((a,b)=>rd[b]-rd[a])[0],on=Object.keys(R.players||{}).filter(u=>R.players[u].on!==false&&Object.values(R.xs).includes(u)).sort();const actor=(R.players[R.xs[ls]]||{}).on!==false?R.xs[ls]:on[0];
  const sig=p+r+':'+rd.f;if(actor!==UID||R.simSig===sig)continue;R.simSig=sig;
  if(ok&&r==='1'){try{await set(rr('xgo/'+p),{t:serverTimestamp(),d:2000+Math.floor(Math.random()*3000)})}catch(e){console.error(e)}continue}
  const res=await submit(p,ok?'ok':'r'+r);if(!res&&!solved(p)){await update(rr(),{['xsp/'+p]:null,['xgo/'+p]:null}).catch(()=>{});toast(early?T2('ضغط أحدكم قبل الإشارة الخضراء! من البداية','Someone pressed before the green light! Start over'):T2('لم تضغطوا معاً (الفرق ','Not together (gap ')+spr+T2(' جزء من ألف). من البداية',' ms). Start over'))}}}

async function memTick(old){const d=DEF();if(!d||d.mod)return;for(const [p,t] of Object.entries(R.xmt||{})){if(!t||old[p]===t)continue;const ms=((d.pz[p].cfg||{}).mem||{}).s||15;if(sNow()-t>ms*1000)continue;if(R.open!==p)openSheet(p);memShow(p,Object.keys(d.seats||{}),t+ms*1000)}}
async function memShow(p,seats,until){R.mm=R.mm||{};for(const s of seats){try{const v=(await get(ref(sdb(),SECP()+'/m/'+s+'/'+p))).val();if(v)R.mm[p+'/'+s]={v:loc(v),until}}catch(e){}}memPaint(p)}
function memPaint(p){const box=document.getElementById('memb');if(!box)return;box.querySelectorAll('.z-ml:not(.z-dec)').forEach(x=>{const k=p+'/'+x.dataset.s,m=(R.mm||{})[k];const on=m&&sNow()<m.until;x.classList.toggle('z-on',!!on);x.querySelector('.z-mv').textContent=on?((m.v.e||'')+' '+(m.v.t||'')):'?'})}
function plaques(p){const out=[];ent(DEF().pz).forEach(([q,z])=>{const m=z&&z.cfg&&z.cfg.mem;if(!m||!m.camo||m.sat!==p)return;const td=R.td&&R.td[q];if(td===undefined){tdata(q).then(()=>{if(R.open===p){R.sv=null;renderSheet()}});return}
  if(!td||!td.sign)return;const sg=el('div','msign plq');area(sg,m.sign);sg.append(el('i','rv'),el('i','rv'),el('i','rv'),el('i','rv'),el('span',null,td.sign));out.push(sg)});return out}
function memEl(p,pz){const c=pz.cfg.mem,w=el('div','memw'),box=el('div','memb'+(c.camo?' stg mcamo':''));box.id='memb';if(c.img)box.append(pic(c.img,c.camo?'stgimg':'memimg'));
  if(c.camo){const td=R.td&&R.td[p];if(td===undefined)tdata(p);const sty=(x,q)=>{if(q.tf)x.style.setProperty('--tf',q.tf);if(q.pc)x.style.setProperty('--pc',q.pc);x.style.setProperty('--fs',q.fs||1);x.style.setProperty('--r',(q.r||0)+'deg')};(td&&td.dec||[]).forEach(q=>{const x=el('div','ml cm dec on');x.style.right=q.x+'%';x.style.top=q.y+'%';sty(x,q);x.append(el('span','mv',(q.e||'')+' '+(q.t||'')));box.append(x)});
    if(td&&td.sign&&!c.sat){const sg=el('div','msign');area(sg,c.sign);sg.append(el('span',null,td.sign));box.append(sg)}}
  Object.entries(c.loc||{}).forEach(([s,l])=>{const x=el('div','ml'+(c.camo?' cm':''));if(c.camo){if(l.tf)x.style.setProperty('--tf',l.tf);if(l.pc)x.style.setProperty('--pc',l.pc);x.style.setProperty('--fs',l.fs||1);x.style.setProperty('--r',(l.r||0)+'deg')}x.dataset.s=s;x.style.right=l.x+'%';x.style.top=l.y+'%';x.append(el('b',null,String(l.n||'')),el('span','mv','?'));box.append(x)});w.append(box);
  mySeats().forEach(s=>{const seen=((R.xmv||{})[p]||{})[s];if(!seen)w.append(btn(c.camo?''+seatName(s):T2('شاهد موقع ','Look at ')+seatName(s)+' ('+(c.s||15)+T2(' ث فقط)',' s only)'),async()=>{try{await set(rr('xmv/'+p+'/'+s),serverTimestamp());await sleep(400);memShow(p,[s],sNow()+(c.s||15)*1000)}catch(e){toast(T2('تعذّر ذلك','That didn’t work'))}}));
    else w.append(el('div','mu c',''+seatName(s)+T2(': شاهدته',': seen')+(sNow()<seen+(c.s||15)*1000?'':T2('، انتهى الوقت. تحدثوا معاً',', time’s up. Compare what you saw'))))});
  const n=(R.xmr||{})[p]||0;if(DEF().pen&&n<(c.rv||1))w.append(btn(T2('إعادة العرض للجميع (−','Show everyone again (−')+(DEF().pen.mr||45)+T2(' ث',' s'),async()=>{if(!await ask(T2('إعادة العرض للجميع؟','Show everyone again?'),T2(`تُخصم ${N2(DEF().pen.mr||45)} ثانية من الوقت.`,`It takes ${DEF().pen.mr||45} seconds off the clock.`),T2('إعادة العرض','Show again')))return;const P=DEF().pen,k=(R.xk||{})[p]||0,old=(R.xpp||{})[p]||0,np=penOf(p,k,n+1),nt=(R.xpt||0)+np-old;
    try{await update(rr(),{['xmr/'+p]:n+1,['xpp/'+p]:np,xlp:p,xpt:nt,['xmt/'+p]:serverTimestamp()})}catch(e){console.error(e);toast(T2('تعذّر ذلك','That didn’t work'))}},'btn ghost'));
  const iv=setInterval(()=>{if(!document.body.contains(box))return clearInterval(iv);memPaint(p)},500);setTimeout(()=>memPaint(p),0);return w}

function tonesEl(p){const w=el('div','tonesw'),bars=el('div','tbars'),td=R.td&&R.td[p];if(td===undefined)tdata(p);const hz=(td&&td.hz)||[];
  hz.forEach(()=>bars.append(el('span')));const txt=el('div','mu c');let showT=false;
  const play=async()=>{const bs=bars.querySelectorAll('span');for(let i=0;i<hz.length;i++){bs[i].style.height=Math.round(20+hz[i]/10)+'px';bs[i].classList.add('z-on');tone(hz[i],.5,'sine',.14);await sleep(700);bs[i].classList.remove('z-on')}};
  const r=el('div','row');r.append(btn(T2('تشغيل الإشارة','Play the signal'),play),btn(T2('عرض الترددات','Show the frequencies'),()=>{showT=!showT;txt.textContent=showT?hz.map(h=>h+' Hz').join(' · '):''},'btn ghost'));w.append(bars,r,txt);return w}
function dragOrder(r,list,cur,paint){let sy=0,moved=false,idx=0;r.onpointerdown=e=>{if(e.target.closest('.z-ar'))return;sy=xy(e)[1];moved=false;idx=cur.indexOf(r.dataset.k);r.setPointerCapture(e.pointerId);r.classList.add('z-drag')};
  r.onpointermove=e=>{if(!r.classList.contains('z-drag'))return;const dy=xy(e)[1]-sy;r.style.transform='translateY('+dy+'px) scale(1.03)';const h=r.offsetHeight+8,st=Math.round(dy/h);if(st!==0){const ni=Math.max(0,Math.min(cur.length-1,idx+st));if(ni!==idx){moved=true}}};
  r.onpointerup=e=>{if(!r.classList.contains('z-drag'))return;r.classList.remove('z-drag');const dy=xy(e)[1]-sy,h=r.offsetHeight+8,ni=Math.max(0,Math.min(cur.length-1,idx+Math.round(dy/h)));r.style.transform='';if(ni!==idx){const [k]=cur.splice(idx,1);cur.splice(ni,0,k);SFX.tap()}paint()};r.onpointercancel=()=>{r.classList.remove('z-drag');r.style.transform='';paint()}}
function paintSync(){const w=document.getElementById('swl');if(!w)return;const d=DEF();w.replaceChildren(...ent(d.seats).filter(([s])=>R.xs&&R.xs[s]).map(([s,v])=>{const t=(R.xw||{})[s],on=t&&sNow()-t.t<8000;const x=el('div','sw'+(on?' on':''));x.append(el('div','lamp'),el('div','sn',v.n));return x}))}
async function trySync(p){if(solved(p))return;const ts=Object.keys(R.xs||{}).map(s=>(R.xw||{})[s]&&R.xw[s].t);if(ts.some(t=>!t||sNow()-t>15000))return;
  if(DEF().pen){const ls=Object.keys(R.xs).sort((a,b)=>R.xw[b].t-R.xw[a].t)[0],w=R.xw[ls];if(!(w.px?w.px===UID:R.xs[ls]===UID))return;const sig=p+':'+w.t;if(R.syncSig===sig)return;R.syncSig=sig;
    const ok=await ladSubmit(p,'',document.getElementById('swl'));if(!ok&&!solved(p))toast(T2('الترتيب أو التوقيت غير صحيح. جرّبوا معاً من جديد.','Wrong order or timing. Try again together.'));return}
  try{await putXv(p,{u:UID,t:serverTimestamp()})}catch(e){if(await already(p))return;if(R.syncFail!==Math.max(...ts)){R.syncFail=Math.max(...ts);badFx();toast(T2('الترتيب أو التوقيت غير صحيح. جرّبوا معاً من جديد.','Wrong order or timing. Try again together.'))}}}

async function maybeVote(){const d=DEF();if(!d||!R.meta||R.meta.state!=='play')return;for(const [p,pz] of ent(d.pz)){if(pz.t!=='vote'||solved(p))continue;const vd=(R.xvd||{})[p]||{},nS=Object.keys(R.xs||{}).length;if(!nS||Object.keys(vd).length<nS)continue;
  try{const v=(await get(rr('xvt/'+p))).val()||{},c={};Object.values(v).forEach(k=>c[k]=(c[k]||0)+1);const ks=Object.keys(pz.cfg.o);let best=pz.cfg.tie||ks[0],bn=-1;ks.forEach(k=>{const n=c[k]||0;if(n>bn||(n===bn&&k===pz.cfg.tie)){best=k;bn=n}});
    R.vres=R.vres||{};R.vres[p]=c;await putXv(p,{u:UID,a:best,t:serverTimestamp()}).catch(()=>{})}catch(e){console.error(e)}}}

function radioEl(r,powered){const w=el('div','radio');if(!powered){w.append(el('div','mu c',T2('الراديو مطفأ… يحتاج إلى فيوز.','The radio is dead… it needs a fuse.')));return w}
  let f=R.rf||5.0;const fq=el('div','fq',f.toFixed(1)+' MHz');const sl=el('input');sl.type='range';sl.min='0';sl.max='9.9';sl.step='0.1';sl.value=String(f);sl.oninput=()=>{f=+sl.value;R.rf=f;fq.textContent=f.toFixed(1)+' MHz';tone(200+f*40,.05,'sine',.03)};
  const bars=el('div','bars');const bs=[1,2,3,4].map(i=>{const b=el('i');b.style.height=(14+i*10)+'px';bars.append(b);return b});
  const flash=(i,ms,lab)=>{bs.forEach(b=>{b.classList.remove('z-on');b.textContent=''});if(i>=0){bs[i].classList.add('z-on');if(lab)bs[i].textContent=lab}if(ms)setTimeout(()=>bs[i]&&bs[i].classList.remove('z-on'),ms)};
  const ref=btn(T2('نغمات للمقارنة (1 = الأخفض)','Compare tones (1 = lowest)'),()=>{RTONES.forEach((t,i)=>setTimeout(()=>{tone(t,.5,'sine',.16);flash(i,500,String(i+1))},i*700))},'btn ghost sm');
  const sig=btn(T2('استقبال الإشارة','Receive the signal'),()=>{if(Math.abs(f-r.f)>.05){noise(1.2,.07);toast(T2('تشويش… التردد غير صحيح','Static… wrong frequency'));return}const s=vals(r.sig);s.forEach((rk,i)=>setTimeout(()=>{tone(RTONES[rk-1],.6,'sine',.16);flash(-1);bs.forEach(b=>b.classList.add('z-on'));setTimeout(()=>bs.forEach(b=>b.classList.remove('z-on')),400)},400+i*900))},'btn amb sm');
  const rw=el('div','row');rw.style.justifyContent='center';rw.style.flexWrap='wrap';rw.append(ref,sig);w.append(fq,sl,bars,rw);return w}

function curStage(){const S=ent(DEF().stages||{}).filter(([,v])=>v);if(!S.length)return 0;const un=mainPz().filter(([p,z])=>z.stg&&!solved(p)).map(([,z])=>+z.stg);return un.length?Math.min(...un):+S[S.length-1][0]}
function stageStart(n){let t=(R.meta&&R.meta.x0)||0;mainPz().forEach(([p,z])=>{const x=R.xv&&R.xv[p];if(+z.stg<n&&x&&x.t>t)t=x.t});return t}
function roleOf(seat,stg){const d=DEF(),rs=ent(d.roles||{});if(!rs.length)return null;const ss=Object.keys(d.seats||{}).sort((a,b)=>a.localeCompare(b,'en',{numeric:true})),si=Math.max(0,ss.indexOf(seat)),st=Math.max(0,(stg||curStage())-1);return rs[(si+st)%rs.length]}
function stageNudge(){const n=curStage(),s=(DEF().stages||{})[n];if(!s||!s.m)return'';const sec=Math.max(0,Math.round((sNow()-stageStart(n))/1000)),tg=s.m*60;return ''+Math.floor(sec/60)+T2(' من ',' of ')+s.m+T2(' د المقترحة',' min suggested')+(sec>tg?T2(' · تأخرتم قليلاً',' · a little behind'):'')}
function roleCard(){const ss=mySeats().map(s=>[s,roleOf(s)]).filter(x=>x[1]);if(!ss.length)return null;const c=el('div','card role');c.append(el('b',null,T2('دورك في هذه المرحلة','Your role this stage')));
  ss.forEach(([s,[,r]])=>{const row=el('div','rrow2'),t=el('div');t.style.flex='1';t.append(el('b',null,(r.n||'')+(ss.length>1?' · '+seatName(s):'')),el('div','mu',r.d||''));row.append(emo(r.e,'re'),t);if(r.tool)row.append(btn(T2('أداتي','My tool'),()=>pnl('t:'+r.tool),'btn sm'));c.append(row)});
  c.append(el('div','mu',T2('تتبدّل الأدوار كل مرحلة، وأداتك لك وحدك.','Roles change every stage. Your tool is only for you.')));return c}
function toolEl(k){const T={hz:toolHz,calc:toolCalc,grid:toolGrid,sum:toolSum,board:toolBoard,vote:toolVote}[k];return T?T():el('p','mu','')}
function toolHz(){const w=el('div');let f=440;const v=el('div','big c','440 Hz'),r=el('input');r.type='range';r.min=100;r.max=2000;r.step=10;r.value=f;r.oninput=()=>{f=+r.value;v.textContent=f+' Hz'};r.style.width='100%';
  w.append(el('p','mu',T2('اسمع أي تردد وقارنه بالصوت الذي في الغرفة. الأعلى رقمه أكبر.','Listen to any frequency and compare. Higher sounds have bigger numbers.')),v,r,rowOf(btn(T2('اسمع','Listen'),()=>tone(f,.7,'sine',.18)),btn(T2('السلّم','Scale'),async()=>{for(const q of [220,330,440,550,660,880]){v.textContent=q+' Hz';tone(q,.28,'sine',.15);await sleep(330)}v.textContent=f+' Hz'},'btn ghost')));return w}
function toolCalc(){const w=el('div'),o=el('input');o.dir='ltr';o.className='z-calc';o.placeholder='12*4+7';o.inputMode='decimal';const res=el('div','big c');
  const ev=()=>{const x=nd(o.value).replace(/×/g,'*').replace(/÷/g,'/');if(!x.trim()||!/^[\d+\-*/().\s]*$/.test(x)){res.textContent='';return}try{const v=Function('"use strict";return ('+x+')')();res.textContent=Number.isFinite(v)?'= '+Math.round(v*1e6)/1e6:''}catch(e){res.textContent=''}};o.oninput=ev;
  const kp=el('div','ckp');['7','8','9','÷','4','5','6','×','1','2','3','-','0','.','(',')','+'].forEach(k=>kp.append(btn(k,()=>{o.value+=k;ev()},'btn ghost')));kp.append(btn('⌫',()=>{o.value=o.value.slice(0,-1);ev()},'btn ghost'),btn('C',()=>{o.value='';ev()},'btn ghost'));w.append(o,res,kp);return w}
function toolGrid(){const w=el('div');const g=inp('_tg')||{c:5,r:5,m:{}};inp('_tg',g);const gd=el('div','tgrid');gd.dir='ltr';
  const paint=()=>{gd.style.gridTemplateColumns='18px repeat('+g.c+',1fr)';gd.replaceChildren(el('span'),...Array.from({length:g.c},(_,i)=>el('span','tl','ABCDEFGHIJ'[i])));for(let y=0;y<g.r;y++){gd.append(el('span','tl',String(y+1)));for(let x=0;x<g.c;x++){const k=x+','+y,b=el('button','tc s'+(g.m[k]||0),['','●','✕','★'][g.m[k]||0]);b.type='button';b.onclick=()=>{g.m[k]=((g.m[k]||0)+1)%4;paint()};gd.append(b)}}};paint();
  w.append(el('p','mu',T2('ورقة لك وحدك: علّم الخلايا وأنتم تحلّون الشبكات والخرائط.','A sheet just for you. Mark cells while you work on grids and maps.')),rowOf(btn('5×5',()=>{g.c=5;g.r=5;paint()},'btn ghost sm'),btn('10×6',()=>{g.c=10;g.r=6;paint()},'btn ghost sm'),btn(T2('مسح','Clear'),()=>{g.m={};paint()},'btn ghost sm')),gd);return w}
function toolSum(){const w=el('div'),t=el('textarea');t.rows=3;t.dir='ltr';t.placeholder='3 12 7 …';t.value=inp('_ts')||'';const o=el('div','big c');
  const ev=()=>{inp('_ts',t.value);const a=(nd(t.value).match(/-?\d+(\.\d+)?/g)||[]).map(Number);if(!a.length){o.textContent='';return}const s=a.reduce((x,y)=>x+y,0);o.textContent='Σ '+Math.round(s*1000)/1000+T2(' · العدد ',' · count ')+a.length+T2(' · المعدل ',' · average ')+Math.round(s/a.length*100)/100};t.oninput=ev;ev();w.append(el('p','mu',T2('اكتب الأرقام ويظهر المجموع.','Type numbers to get the total.')),t,o);return w}
function toolBoard(){const w=el('div'),d=DEF(),X=R.xsh||{},ps=Object.keys(X).filter(p=>d.pz[p]);w.append(el('p','mu',T2('الأدلة التي شاركها الفريق. ذكّرهم أن يشاركوا أوراقهم.','Clues your team shared. Remind them to share their papers.')));if(!ps.length)w.append(el('p','mu c',T2('لم يشارك أحد دليلاً بعد.','Nobody shared a clue yet.')));
  ps.forEach(p=>{const c=el('div','shared');c.append(el('b',null,(d.pz[p].n||p)+(solved(p)?' ✓':'')));Object.entries(X[p]).forEach(([s,v])=>c.append(el('div','clue',seatName(s)+': '+loc((v&&v.t)||''))));w.append(c)});return w}
const nextHintL=p=>{const hx=(R.xh||{})[p]||{};for(let L=1;L<=3;L++)if(!hx[L])return L;return 0};
function toolVote(){const w=el('div'),d=DEF(),v=R.xhv;if(v&&v.p&&sNow()-(v.t||0)<60000&&!solved(v.p)){w.append(el('p','mu c',T2('تصويت جارٍ على «','A vote is open on “')+((d.pz[v.p]||{}).n||v.p)+'».'));return w}
  w.append(el('p','mu',T2('أنت المنسّق: اختر لغزاً علقتم فيه، ويصوّت الفريق على فتح تلميحه. يخصم نقاطاً لا وقتاً، ويلزم موافقة أكثر من النصف خلال دقيقة.','You coordinate: pick a puzzle you’re stuck on and the team votes on its next hint. It costs points, not time, and more than half must agree within a minute.')));let any=0;
  mainPz().filter(([p])=>!solved(p)&&pzOpen(p)).forEach(([p,z])=>{const L=nextHintL(p);if(!L)return;any=1;w.append(btn((z.n||p)+T2(' · تلميح ',' · hint ')+L+' (−'+VHC[L-1]+')',async()=>{try{await set(rr('xhv'),{p,u:UID,t:serverTimestamp(),y:{[UID]:true}});SFX.tap();pnl()}catch(e){console.error(e);toast(T2('تعذّر ذلك','That didn’t work'))}},'btn ghost'))});
  if(!any)w.append(el('p','mu c',T2('لا يوجد لغز مفتوح يحتاج إلى تلميح.','No open puzzle needs a hint.')));return w}
function voteBar(){const v=R.xhv,d=DEF();if(!v||!v.p||sNow()-(v.t||0)>=60000||solved(v.p))return null;const on=Object.keys(R.players||{}).filter(u=>R.players[u].on!==false),y=Object.values(v.y||{}),yes=y.filter(b=>b===true).length,no=y.length-yes,need=Math.floor(on.length/2)+1,L=nextHintL(v.p);
  const b=el('div','vbar');b.append(el('b',null,cname(v.u)+T2(' يقترح التلميح ',' suggests hint ')+(L||'')+T2(' على «',' for “')+((d.pz[v.p]||{}).n||v.p)+'» (−'+(L?VHC[L-1]:0)+T2(' نقطة)',' points)')),el('div','mu',T2(`وافق ${N2(yes)}، ورفض ${N2(no)}. يلزم ${N2(need)}`,`${yes} yes, ${no} no. ${need} needed`)));
  if((v.y||{})[UID]==null)b.append(rowOf(btn(T2('موافق','Agree'),()=>{set(rr('xhv/y/'+UID),true).catch(()=>{})}),btn(T2('لا','No'),()=>{set(rr('xhv/y/'+UID),false).catch(()=>{})},'btn ghost')));return b}
async function voteCheck(){const v=R.xhv;if(!v||!v.p||R.vbusy)return;const on=Object.keys(R.players||{}).filter(u=>R.players[u].on!==false),y=Object.values(v.y||{}),yes=y.filter(b=>b===true).length,no=y.length-yes,need=Math.floor(on.length/2)+1,age=sNow()-(v.t||0);
  const mine=v.u===UID,stale=age>70000;if(!mine&&!stale)return;R.vbusy=1;try{
    if(yes>=need&&!solved(v.p)&&age<60000){const L=nextHintL(v.p);if(L)await set(rr('xh/'+v.p+'/'+L),{u:UID,t:serverTimestamp(),v:true});await set(rr('xhv'),null);toast(T2('وافق الفريق، وفُتح التلميح ','The team agreed. Unlocked hint ')+L)}
    else if(no>on.length-need||age>=60000||solved(v.p)){await set(rr('xhv'),null);if(mine&&!solved(v.p))toast(T2('لم ينجح التصويت','The vote didn’t pass'))}}catch(e){console.error('vote',e)}R.vbusy=0}
const RATE=()=>[[900,T2('فريق استثنائي','Exceptional team')],[750,T2('فريق محترف','Professional team')],[600,T2('فريق جيد','Good team')],[0,T2('بداية جيدة','A good start')]];
function scoreOf(win,left){const d=DEF(),S=d.score;if(!S)return null;const M=mainPz(),sv=M.filter(([p])=>solved(p)).length;
  const pz=Math.round(600*sv/Math.max(1,M.length)),tb=win&&sv===M.length?Math.round(200*Math.min(1,left/(S.full||900))):0;
  let vh=0;Object.values(R.xh||{}).forEach(h=>Object.entries(h||{}).forEach(([L,x])=>{if(x&&x.v)vh+=VHC[L-1]||0}));const nh=Math.max(0,100-vh);
  const P=Object.keys(R.players||{}),C={};P.forEach(u=>C[u]=0);const add=u=>{if(u in C)C[u]++},su=s=>(R.xs||{})[s];
  Object.entries(R.xv||{}).forEach(([p,x])=>{if(d.pz[p]&&x&&d.pz[p].t!=='vote')add(x.u)});
  Object.values(R.xsh||{}).forEach(o=>Object.values(o||{}).forEach(x=>x&&add(x.u)));Object.values(R.xi||{}).forEach(x=>x&&add(x.u));
  Object.entries(R.xtp||{}).forEach(([p,o])=>{if(solved(p))Object.values(o||{}).forEach(x=>x&&add(x.u))});
  Object.entries(R.xsp||{}).forEach(([p,o])=>{if(solved(p))Object.values(o||{}).forEach(rd=>Object.keys(rd||{}).forEach(s=>{if(s!=='f')add(su(s))}))});
  Object.entries(d.pz).forEach(([p,z])=>{if(z.t==='laser'&&solved(p))Object.values((z.cfg||{}).mr||{}).forEach(m=>m&&m.own&&add(su(m.own)))});Object.keys(R.xw||{}).forEach(s=>add(su(s)));
  const tot=Object.values(C).reduce((a,b)=>a+b,0),exp=Math.max(1,Math.ceil(.5*tot/Math.max(1,P.length))),co=P.length?Math.round(100*P.reduce((a,u)=>a+Math.min(1,C[u]/exp),0)/P.length):0,total=pz+tb+co+nh;
  return{pz,tb,co,nh,vh,total,rate:RATE().find(([m])=>total>=m)[1],C,exp,sv,n:M.length}}
const ICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}]};
function waitIce(pc){return new Promise(r=>{if(pc.iceGatheringState==='complete')return r();const t=setTimeout(r,2500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}})})}
let TURNP=null;function loadTurn(){if(TURNP)return TURNP;TURNP=(async()=>{try{const v=(await get(ref(db,'config/turn'))).val();if(!v)return;const c=JSON.parse(v);let L=[];
  if(c.u){const r=await fetch(c.u);const j=await r.json();L=Array.isArray(j)?j:(j.iceServers||[])}if(Array.isArray(c.s))L=L.concat(c.s);
  L=L.filter(x=>x&&x.urls);if(L.length)ICE.iceServers=ICE.iceServers.filter(x=>String(x.urls).includes('stun:')).concat(L)}catch(e){console.error('turn',e)}})();return TURNP}
const MT={t:0,st:null,pcs:{},subs:[],ac:null,an:null,raf:0,max:0,lp:{},els:{}};
async function mtStart(){if(MT.t||(R.voice||{}).busy)return;{const v=R.voice;if(v&&v.st){const t=v.st;v.st=null;t.getTracks().forEach(x=>{x.onended=null;x.stop()});if(v.mic){v.mic=0;set(rr('xmp/'+UID),vMe(v)).catch(()=>{})}}}let st;try{st=await A.mic()}catch(e){MT.bad=1;toast(T2('المتصفح لم يسمح بالمايك. اسمح للموقع من الإعدادات وجرّب مرة أخرى.','The browser blocked the mic. Allow it in settings and try again.'));mtRender();return}
  await loadTurn();MT.bad=0;MT.st=st;MT.max=0;MT.t=Math.round(sNow());const t=MT.t;
  try{await set(rr('mt/'+UID),{t})}catch(e){console.error(e);mtStop();toast(T2('تعذّر ذلك','That didn’t work'));return}
  try{const AC=window.AudioContext||window.webkitAudioContext;MT.ac=new AC();const src=MT.ac.createMediaStreamSource(st);MT.an=MT.ac.createAnalyser();MT.an.fftSize=512;src.connect(MT.an);const buf=new Uint8Array(MT.an.fftSize);
    const loop=()=>{if(!MT.an)return;MT.an.getByteTimeDomainData(buf);let m=0;for(const v of buf)m=Math.max(m,Math.abs(v-128));MT.max=Math.max(MT.max,m);const b=document.getElementById('mtlv');if(b)b.style.width=Math.min(100,m*1.8)+'%';MT.raf=requestAnimationFrame(loop)};loop()}catch(e){}
  Object.keys(R.players||{}).filter(u=>u!==UID&&R.players[u].on!==false).forEach(u=>mtOffer(u,t));MT.T=setTimeout(mtStop,12000);mtRender()}
async function mtOffer(u,t){const pc=new RTCPeerConnection(ICE);MT.pcs[u]=pc;MT.st.getTracks().forEach(x=>pc.addTrack(x,MT.st));
  try{await pc.setLocalDescription(await pc.createOffer());await waitIce(pc);if(MT.t!==t)return;await set(rr('mt/'+UID+'/o/'+u),pc.localDescription.sdp);
    MT.subs.push(onValue(rr('mt/'+UID+'/a/'+u),async s=>{const a=s.val();if(!a||pc.remoteDescription||MT.t!==t)return;try{await pc.setRemoteDescription({type:'answer',sdp:a})}catch(e){console.error(e)}}))}catch(e){console.error(e)}}
function mtStop(){clearTimeout(MT.T);cancelAnimationFrame(MT.raf);MT.subs.forEach(f=>{try{f()}catch(e){}});MT.subs=[];Object.values(MT.pcs).forEach(p=>{try{p.close()}catch(e){}});MT.pcs={};
  if(MT.st)MT.st.getTracks().forEach(x=>x.stop());MT.st=null;try{MT.ac&&MT.ac.close()}catch(e){}MT.ac=null;MT.an=null;
  if(MT.t){MT.lastMax=MT.max;MT.lastT=MT.t;MT.t=0;if(R.id)set(rr('mt/'+UID+'/e'),true).catch(()=>{})}mtRender()}

function mtSync(){const M=R.mt||{};Object.entries(M).forEach(([u,x])=>{if(u===UID||!x||!x.t)return;const key=u+'_'+x.t,live=!x.e&&Math.abs(sNow()-x.t)<20000;
    if(live&&!MT.lp[key]){MT.lp[key]=1;mtListen(u,x.t,key)}else if(!live&&MT.els[key]){const z=MT.els[key];try{z.pc.close()}catch(e){}z.a.remove();delete MT.els[key]}});mtRender()}
async function mtListen(u,t,key){await loadTurn();const off=onValue(rr('mt/'+u+'/o/'+UID),async s=>{const o=s.val();if(!o||MT.els[key])return;off();const pc=new RTCPeerConnection(ICE),a=document.createElement('audio');a.autoplay=true;a.setAttribute('playsinline','');document.body.append(a);MT.els[key]={pc,a};
    pc.ontrack=e=>{a.srcObject=e.streams&&e.streams[0]?e.streams[0]:new MediaStream([e.track]);a.play().then(()=>{MT.blk=0;mtRender()}).catch(()=>{MT.blk=1;mtRender()})};
    try{await pc.setRemoteDescription({type:'offer',sdp:o});await pc.setLocalDescription(await pc.createAnswer());await waitIce(pc);await set(rr('mt/'+u+'/a/'+UID),pc.localDescription.sdp)}catch(e){console.error(e)}});setTimeout(()=>{try{off()}catch(e){}},20000)}
// المكالمة: الكل بيسمع من أول اللعبة (xmp/{لاعب} = جلسة|0)، وزر المايك بيفتح صوتي أو بيسكّره بس (جلسة|1). نفس باقي الألعاب
const vS=u=>String((R.xmp||{})[u]||'').split('|'),vTalk=u=>vS(u)[1]==='1',vMe=v=>v.sid+'|'+(v.mic?1:0),vTr=v=>v.st&&v.st.getAudioTracks()[0]||null;
async function voiceStart(){if(R.voice||!R.id||!(R.players||{})[UID])return;const v=R.voice={sid:Math.random().toString(36).slice(2,10),mic:0,st:null,pcs:{},els:{},subs:[]};await loadTurn();if(R.voice!==v)return;v.on=1;
  try{onDisconnect(rr('xmp/'+UID)).remove().catch(()=>{});await set(rr('xmp/'+UID),vMe(v))}catch(e){console.error(e);if(R.voice===v)voiceStop(true);return}if(R.voice===v){paintMic();voiceSync()}}
async function voiceMic(){if(!R.voice)await voiceStart();const v=R.voice;if(!v)return toast(T2('تعذّر ذلك','That didn’t work'));if(v.busy)return;if(MT.t)mtStop();
  if(v.mic){v.mic=0;const t=vTr(v);if(t)t.enabled=false;paintMic();toast(T2('أغلقت مايكك، وما زلت تسمع الفريق.','Your mic is off. You can still hear the team.'));return set(rr('xmp/'+UID),vMe(v)).catch(()=>{})}
  v.busy=1;if(!v.st){let st;try{st=await A.mic()}catch(e){v.busy=0;return toast(T2('تعذّر فتح المايك، ويمكنك الاستماع فقط','Your mic didn’t open. You can only listen'))}
    if(R.voice!==v){st.getTracks().forEach(t=>t.stop());return}v.st=st;const t=vTr(v);if(t)t.onended=()=>{if(R.voice!==v||v.st!==st)return;const was=v.mic;v.st=null;v.mic=0;set(rr('xmp/'+UID),vMe(v)).catch(()=>{});paintMic();if(was)setTimeout(()=>{if(R.voice===v&&!v.st&&!v.mic)voiceMic()},900)};
    await Promise.all(Object.values(v.pcs).map(c=>c.tx&&c.tx.sender.replaceTrack(t).catch(e=>console.error(e))))}
  try{actx()}catch(e){}const t=vTr(v);if(t)t.enabled=true;v.mic=1;v.busy=0;await set(rr('xmp/'+UID),vMe(v)).catch(()=>{});if(R.voice!==v)return;voiceSync();paintMic();toast(T2('مايكك مفتوح، والفريق يسمعك.','Your mic is on. The team hears you.'))}
function voiceStop(local){const v=R.voice;if(!v)return;v.subs.forEach(f=>{try{f()}catch(e){}});Object.values(v.pcs).forEach(p=>{try{p.pc.close()}catch(e){}});Object.values(v.els).forEach(a=>a.remove());if(v.st)v.st.getTracks().forEach(t=>t.stop());R.voice=null;if(!local&&R.id)set(rr('xmp/'+UID),null).catch(()=>{});paintMic()}
// بعد رمشة نت السيرفر بيشيلني من المكالمة: برجّع حالي
function voiceKeep(on){const v=R.voice;if(!v||!v.on)return;const o=rr('xmp/'+UID);if(on)onDisconnect(o).remove().catch(()=>{});if(!on&&(R.xmp||{})[UID]===vMe(v))return;clearTimeout(v.kT);v.kT=setTimeout(()=>{if(R.voice===v&&(on||(R.xmp||{})[UID]!==vMe(v)))set(o,vMe(v)).catch(()=>{})},on?0:600)}
function voiceSync(){const v=R.voice;if(!v||!v.on)return;const mp=Object.fromEntries(Object.entries(R.xmp||{}).filter(([u])=>R.players&&R.players[u]));
  Object.keys(v.pcs).forEach(u=>{const c=v.pcs[u];if(mp[u])c.go=0;else if(c.pc.connectionState==='connected'&&(R.players||{})[u]){c.go=c.go||Date.now();if(Date.now()-c.go<12e3){clearTimeout(c.gT);c.gT=setTimeout(()=>{if(R.voice===v&&v.pcs[u]===c)voiceSync()},12100);return}}if(!mp[u]||kBase(v.pcs[u].k)!==pairKey(u)){try{v.pcs[u].pc.close()}catch(e){}if(v.els[u]){v.els[u].remove();delete v.els[u]}delete v.pcs[u]}});
  Object.keys(mp).filter(u=>u!==UID).forEach(u=>{const k=pairKey(u);if(v.pcs[u]&&kBase(v.pcs[u].k)===k)return;if(UID<u){if(v.mic||vTalk(u))voiceOffer(u,k)}else voiceWait(u,k)})}

const kBase=k=>String(k||'').split('#')[0];

function voiceLost(u,k){if(UID<u)voiceRetry(u);else set(rr('xm/'+u+'/'+UID+'/a'),JSON.stringify({k,rq:Date.now()})).catch(()=>{})}
function voiceRetry(u){const v=R.voice;if(!v||!(R.xmp||{})[u])return;v.rt=v.rt||{};v.rt[u]=(v.rt[u]||0)+1;v.sq=(v.sq||0)+1;const k=pairKey(u)+'#'+v.sq;
  setTimeout(()=>{if(R.voice!==v||!(R.xmp||{})[u])return;voiceOffer(u,k)},v.rt[u]===1?300:v.rt[u]<7?2000:10000)}
const pairKey=u=>{const me=(R.voice||{}).sid||'',o=vS(u)[0];return UID<u?me+'_'+o:o+'_'+me};
function mkPc(u,k){const v=R.voice;if(v.pcs[u]){try{v.pcs[u].pc.close()}catch(e){}}const pc=new RTCPeerConnection(ICE);v.pcs[u]={pc,k};let dT=null;
  pc.onconnectionstatechange=()=>{if(R.voice!==v||!v.pcs[u]||v.pcs[u].pc!==pc)return;const st=pc.connectionState;if(st==='connected'){clearTimeout(dT);if(v.rt)v.rt[u]=0}
    else if(st==='disconnected'){clearTimeout(dT);dT=setTimeout(()=>{if(v.pcs[u]&&v.pcs[u].pc===pc&&pc.connectionState!=='connected')voiceLost(u,k)},3000)}else if(st==='failed'){clearTimeout(dT);voiceLost(u,k)}};
  pc.ontrack=e=>{let a=v.els[u];if(!a){a=document.createElement('audio');a.autoplay=true;a.setAttribute('playsinline','');document.body.append(a);v.els[u]=a}a.srcObject=e.streams[0]||new MediaStream([e.track]);a.play&&a.play().catch(()=>{})};return pc}
async function voiceOffer(u,k){const v=R.voice;const pc=mkPc(u,k),c=v.pcs[u];try{c.tx=pc.addTransceiver('audio',{direction:'sendrecv'});const t=vTr(v);if(t)await c.tx.sender.replaceTrack(t);await pc.setLocalDescription(await pc.createOffer());await waitIce(pc);if(R.voice!==v||v.pcs[u]!==c)return;await set(rr('xm/'+UID+'/'+u+'/o'),JSON.stringify({k,s:pc.localDescription.sdp}));
  v.subs.push(onValue(rr('xm/'+UID+'/'+u+'/a'),async s=>{const x=s.val();if(!x||!v.pcs[u]||v.pcs[u].pc!==pc)return;try{const o=JSON.parse(x);if(o.k!==k)return;if(o.rq){voiceRetry(u);return}if(pc.remoteDescription)return;await pc.setRemoteDescription({type:'answer',sdp:o.s})}catch(e){console.error(e)}}))}catch(e){console.error(e)}}
function voiceWait(u,k){const v=R.voice;if(v.waitK&&v.waitK[u]===k)return;v.waitK=v.waitK||{};v.waitK[u]=k;
  v.subs.push(onValue(rr('xm/'+u+'/'+UID+'/o'),async s=>{const x=s.val();if(!x||!R.voice)return;let o;try{o=JSON.parse(x)}catch(e){return}if(kBase(o.k)!==pairKey(u)||(v.pcs[u]&&v.pcs[u].k===o.k))return;
    const pc=mkPc(u,o.k),c=v.pcs[u];try{await pc.setRemoteDescription({type:'offer',sdp:o.s});c.tx=pc.getTransceivers()[0];c.tx.direction='sendrecv';const t=vTr(v);if(t)await c.tx.sender.replaceTrack(t);await pc.setLocalDescription(await pc.createAnswer());await waitIce(pc);await set(rr('xm/'+u+'/'+UID+'/a'),JSON.stringify({k:o.k,s:pc.localDescription.sdp}))}catch(e){console.error(e)}}))}

// ====== أدوات الشاشة ======
const S={};
const err=(e,x)=>{console.error(e);toast((x||T2('تعذّر ذلك','That didn’t work'))+(e&&e.code?' ['+e.code+']':''))};
const TH=d=>(A.rmFont(d),d)?['gd','hr'].includes(d.mod)?d.mod:({petra:'pt',war:'ls',zero:'rp'})[d.theme]||'def':'def';
const NMS={gd:['بيت جدي','Grandpa’s House'],hr:['الهرم المنسي','The Forgotten Pyramid'],pt:['سرّ البتراء','Secret of Petra'],ls:['آخر إشارة','The Last Signal'],rp:['محطة رم للطاقة','Rum Power Station'],zp:['بروتوكول الصفر','Zero Protocol']};
const rmN=(k,d)=>{const n=(d||{}).n||'';return LG()==='en'&&NMS[k]&&n===NMS[k][0]?NMS[k][1]:n||k};
const DIF=[['سهلة','Easy'],['متوسطة','Medium'],['صعبة','Hard'],['خبراء','Expert']],DFC=['#46d18a','#ffc24b','#ff9b54','#ff8a7d'];
const mnT=n=>T2(`${N2(n)} دقيقة`,`${N2(n)} minutes`),plT=d=>{const a=d.minP||2,b=d.maxP||a;return a===b?T2(`${N2(a)} لاعبين`,`${N2(a)} players`):T2(`${N2(a)}–${N2(b)} لاعبين`,`${N2(a)}–${N2(b)} players`)};
const meta=d=>[plT(d),mnT(d.mins),t2(DIF[(d.diff||1)-1]||DIF[0])].join(' · ');
const mmss=s=>{s=Math.max(0,Math.round(s));return String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const cc=(k,i,l,c='')=>`<button class="back ${c}" data-e="${k}" aria-label="${l}">${ic(i)}</button>`;
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7.500 4.500 11 12 12-7.500 1-11 4.500-12 12-1-7.500-4.500-11-12-12 7.500-1 11-4.500 12-12z"/></svg>';
const EIC={lamp:'<path d="M9 18h6M10 21h4M12 3a6.500 6.500 0 0 0-4 11.600c.7.6 1 1.200 1 2.100V17h6v-.300c0-.900.300-1.500 1-2.100A6.500 6.500 0 0 0 12 3z"/>',bag:'<path d="M8 8V6.500a4 4 0 0 1 8 0V8M5 8h14l1 11.500a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4.500 13h15M10 11.500h4v3h-4z"/>',rot:'<rect x="3.500" y="10" width="17" height="9.500" rx="2"/><path d="M7 6.500A7 7 0 0 1 17 6M17.500 3v3.200h-3.200"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',fold:'<path d="m6 9 6 6 6-6"/>'};
const ei=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${EIC[k]}</svg>`;
// رسالة قصيرة جوّا اللعبة، أو رسالة الموقع برّاها
let STT=0;function toast(x,ms){const e=$('#est2');if(!e)return A.toast(x);e.textContent=x;e.classList.add('xon');clearTimeout(STT);STT=setTimeout(()=>{const q=$('#est2');if(q)q.classList.remove('xon')},ms||3200)}
const paintMic=()=>{if($('#ez'))dockR();else if($('#ezl')&&DEF()){const P=R.players;stg0(Object.keys(P).sort((a,b)=>(P[a].j||0)-(P[b].j||0)),DEF());mtP()}pnR()},mtRender=()=>{if(R.meta&&R.meta.state==='lobby')mtP()},chatIn=v=>{(R.chat=R.chat||[]).push(v);A.heard(R.id,v.u,v.m);if(R.chat.length>60)R.chat.shift();const fresh=v.u!==UID&&sNow()-(v.t||0)<9000&&R.loaded;if(R.meta&&R.meta.state==='lobby'){if(fresh||v.u===UID&&R.loaded)sayOn(v.u,v.m);const c=$('#ecl');if(c)chatR();return}if(!$('#ez'))return;if(S.pn==='chat')chatR();else if(fresh){S.un=(S.un||0)+1;bubble(v)}dockR()};
const send=async m=>{m=String(m||'').trim().slice(0,120);if(!m)return false;try{await push(rr('chat'),{u:UID,n:String(A.name()).slice(0,14),m,t:serverTimestamp()});return true}catch(e){err(e,T2('لم تُرسل الرسالة','Your message wasn’t sent'));return false}};
addEventListener('pointerdown',()=>{if(R.voice)Object.values(R.voice.els).forEach(a=>a.paused&&a.play().catch(()=>{}))},true);
// ====== الدخول والخروج ======
export const on=()=>R.id?(R.meta&&R.meta.state==='play'&&!R.xe&&$('#ez')?'play':'room'):'';
export const id=()=>R.id;
export function leave(){if(R.id&&AC){try{AC.close()}catch(e){}AC=null}clearInterval(R.hbT);try{if(R.id&&R.players&&R.players[UID]&&R.players[UID].on!==false){const o=rr('players/'+UID+'/on');onDisconnect(o).cancel().catch(()=>{});set(o,false).catch(()=>{});set(rr('players/'+UID+'/off'),serverTimestamp()).catch(()=>{})}}catch(e){}
  try{voiceStop();if(MT.t)mtStop()}catch(e){}(R.subs||[]).forEach(f=>{try{f()}catch(e){}});clearInterval(R.tick);clearTimeout(R.glT);A.rmOut(R);Object.keys(R).forEach(k=>delete R[k]);Object.keys(S).forEach(k=>delete S[k]);R.subs=[];D.body.classList.remove('ezp')}
const meP=()=>{const a=A.av();return Object.assign({name:String(A.name()).slice(0,14),e:String(a[0]||'').slice(0,8),c:a[1]||A.hue(A.name()),j:serverTimestamp(),score:0,on:true,rg:ISREG},A.eqP(),ISREG?{vb:A.vb()}:null)};
const link=()=>A.rmLink('esc',R.id),invO=()=>({link:link(),id:R.id,g:GM.esc,has:u=>!!(R.players||{})[u],n:T2('يلا نهرب','Break Out')});
const czMsg=m=>{const r=m&&m.cz&&m.cz.r;return r==='o'?T2('أغلقها صاحب الغرفة.','The owner locked it.'):r==='m'?T2('أغلقتها الإدارة.','It was locked by the site team.'):T2('أُغلقت لأنها بقيت فارغة أكثر من ساعة.','It was locked after being empty for over an hour.')},czScr=m=>msgPg(T2('الغرفة مغلقة','This room is locked'),czMsg(m),'','esc');
const isAdm=async()=>{if(ADM===null){ADM=false;if(ISREG)try{ADM=(await get(ref(db,'admins/'+UID))).val()===true;if(!ADM)ADM=!!(await get(ref(db,'editors/'+UID+'/p/es'))).val()}catch(e){}}return ADM};
export async function enter(id,m){who();leave();R.id=id;A.rmIn(R);if(m.ev!==EV){leave();A.verPg();return}if(m.cz||await czTry(m)){leave();czScr(m);return}
  let d=null;try{d=await loadDef(m.rm)}catch(e){console.error(e)}if(d&&(d.v||0)>EV){leave();A.verPg();return}isAdm().then(x=>{if(x&&R.meta&&R.meta.state==='lobby')draw()});
  let P={};try{P=(await get(rr('players'))).val()||{}}catch(e){err(e)}R.meta=m;const dd=DEF();R.meta=null;if(!P[UID]&&(m.state==='lobby'||m.state==='play'))return invited(id,m,P,dd||{});go(id)}
const cover=(d,k)=>`<picture>${imH(A.rmIm(k,d),'class="bg"')}</picture>`;
function invited(id,m,P,d){const h=P[m.host]||Object.values(P)[0]||{},n=Object.values(P).filter(p=>p.on!==false).length,own=A.own();
  pg('ez',`<section class="full">${cover(d,m.rm)}<div class="tx"><div class="who">${avP(h)}<div><b>${T2(`${esc(iso(h.name)||'صديق')} يدعوك`,`${esc(iso(h.name)||'Your friend')} invited you`)}</b><div class="xmu">${n?T2(`في الغرفة الآن ${N2(n)}`,`${N2(n)} in the room now`):''}</div></div></div><h1>${esc(rmN(m.rm,d))}</h1><p style="font-size:17px;color:var(--i2)">${meta(d)}</p><form id="nf" style="display:grid;gap:11px"><input id="nfn" placeholder="${T2('ما اسمك؟','What’s your name?')}" aria-label="${T2('اسمك','Your name')}" maxlength="14" autocomplete="nickname" ${own?'hidden':''}><button class="cta">${own?T2(`الدخول باسم ${esc(iso(own))}`,`Join as ${esc(iso(own))}`):T2('ادخل والعب','Join the game')}</button></form>${A.acH()}<div class="trust"><span>${ic('ok')}${T2('بدون تحميل','No download')}</span><span>${ic('ok')}${T2('مجاناً','Free')}</span></div></div></section>`,{bare:1,re:()=>invited(id,m,P,d)});
  const i=$('#nfn');i.value=own||A.guest();$('#nf').onsubmit=async e=>{e.preventDefault();const nm=i.value.trim().slice(0,14);if(!nm){i.focus();return}A.setName(nm);A.gate(async()=>{if($('#nf'))$('#nf .cta').disabled=true;
    let seenV=false;if(m.state==='play'&&m.vr)try{seenV=(await get(ref(db,'users/'+UID+'/xp/'+m.rm+'/'+m.vr))).exists()}catch(x){}
    try{for(let n=0;;n++){const sl=(await get(rr('slot'))).val()||{},mx=Math.min(8,d.maxP||8);let k=0;for(let q=1;q<=mx;q++)if(!sl[q]){k=q;break}if(!k){leave();msgPg(T2('الغرفة ممتلئة','The room is full'),T2(`تتسع لـ${N2(mx)} لاعبين فقط.`,`It only fits ${N2(mx)} players.`),'','esc');return}
      // اثنين دخلوا بنفس اللحظة على نفس المكان: جرّب المكان اللي بعده
      try{await update(rr(),{['slot/'+k]:UID,['players/'+UID]:Object.assign(meP(),seenV?{rp:true}:null)});break}catch(x){if(n>4)throw x;await new Promise(r=>setTimeout(r,150+Math.random()*350))}}go(id)}catch(x){err(x);if($('#nf'))$('#nf .cta').disabled=false}},'#room-'+id)}}
async function go(id){R.id=id;A.rmIn(R);try{const u=location.pathname+'#room-'+id;if(!history.state||!history.state.ez){if(!history.state)history.replaceState({k:'home'},'',location.pathname);history.pushState({ez:1},'',u)}else history.replaceState({ez:1},'',u)}catch(e){}
  try{const pr=(await get(rr('players/'+UID))).val();if(pr){if(pr.on===false)await set(rr('players/'+UID+'/on'),true);onDisconnect(rr('players/'+UID+'/on')).set(false);onDisconnect(rr('players/'+UID+'/off')).set(serverTimestamp())}await set(ref(sdb(),'users/'+UID+'/xr'),id)}catch(e){err(e)}
  if(R.id!==id)return;hbStart(id);
  R.subs.push(onValue(ref(sdb(),'.info/connected'),s=>{if(!s.val()||R.id!==id)return;voiceKeep(1);const o=rr('players/'+UID+'/on');get(rr('players/'+UID)).then(x=>{if(!x.exists()||R.id!==id)return;onDisconnect(o).set(false);onDisconnect(rr('players/'+UID+'/off')).set(serverTimestamp());if(x.val().on!==true)set(o,true).catch(()=>{})}).catch(()=>{})}));
  const sub=(p,f)=>R.subs.push(onValue(rr(p),s=>{if(R.id===id)f(s.val())},e=>console.error(p,e)));
  sub('meta',v=>{if(v&&v.cz){leave();czScr(v);return}if(!v){if(R.meta){leave();msgPg(T2('الغرفة انتهت','The room has ended'),T2('أنشئ غرفة جديدة أو ادخل بكود آخر.','Create a new room or join with another code.'),'','esc')}return}
    const old=R.meta;R.meta=v;if(old&&(old.x0!==v.x0||old.vr!==v.vr)){resetG();setTimeout(loadClues,300)}
    if(v.state==='play'&&v.vr&&v.rm&&R.xpK!==v.x0){R.xpK=v.x0;set(ref(db,'users/'+UID+'/xp/'+v.rm+'/'+v.vr),true).catch(()=>{})}
    if(old&&old.state==='lobby'&&v.state==='play'){if($('#egy'))shut();if(v.host!==UID)toast(T2(pname(v.host)+' بدأ اللعبة',pname(v.host)+' started the game'))}
    if(old&&v.state==='play'&&(v.xt||0)>(old.xt||0)&&(v.xt||0)<600&&R.loaded){toast(T2(`أضافت الإدارة ${N2((v.xt||0)-(old.xt||0))} دقائق إلى وقتكم`,`The site team added ${N2((v.xt||0)-(old.xt||0))} minutes to your clock`));SFX.ok()}
    if(!old||old.rm!==v.rm)loadDef(v.rm).then(()=>draw()).catch(()=>{});draw()});
  sub('players',v=>{R.players=A.cleanP(v||{});A.seen(id,'esc',R.players);if(R.players[UID])R.joined=id;else if(R.joined===id){leave();msgPg(T2('خرجت من الغرفة','You left the room'),T2('أزالتك الإدارة من هذه الغرفة.','You were removed from this room.'),'','esc');return}draw()});
  sub('mt',v=>{R.mt=v||{};mtSync()});loadTurn();
  sub('xs',v=>{R.xs=v||{};loadClues();draw()});sub('xso',v=>{R.xso=v||{}});
  sub('xv',v=>{R.xvRaw=v||{};applyXv()});
  sub('xi',v=>{const old=R.xi||{};R.xi=v||{};const d=DEF();if(d)Object.keys(R.xi).filter(k=>!old[k]&&R.loaded&&R.xi[k].u!==UID).forEach(k=>{toast(T2(`${cname(R.xi[k].u)} وجد: ${itN(k)}`,`${cname(R.xi[k].u)} found: ${itN(k)}`));SFX.find()});draw()});
  sub('xh',v=>{R.xh=v||{};draw()});sub('xhu',v=>{R.xhu=v||0;draw()});
  sub('xa',v=>{R.xa=v||{};paintAtt();draw()});sub('xw',v=>{R.xw=v||{};paintSync();modUp()});
  sub('xvd',v=>{R.xvd=v||{};draw();maybeVote()});sub('xe',v=>{R.xe=v||null;if(v)egStats();draw()});sub('xwr',v=>{R.xwr=v||{}});
  ['xn','xq','xk','xpp','xmr','xsh','slot','xro','xhd','xlr','xlb','xlm','xfz','xjp'].forEach(k=>sub(k,v=>{R[k]=v||{};draw()}));
  sub('xpx',v=>{R.xpx=v||{}});sub('xhv',v=>{R.xhv=v||{};draw();voteCheck()});
  ['xtp','xtc','xtl','xrp','xsp','xgo','xmv','xmt'].forEach(k=>sub(k,v=>{const o=R[k];R[k]=v||{};if(R.open)renderSheet();if(k==='xsp'||k==='xgo')setTimeout(simulCheck,400);if(k==='xrp')showTick(o||{});if(k==='xmt')memTick(o||{})}));
  sub('xpt',v=>{R.xpt=v||0;draw()});
  sub('xmp',v=>{const o=R.xmp;R.xmp=v||{};if(o&&R.loaded&&$('#ez,#ezl')){const n=Object.keys(R.xmp).find(u=>vTalk(u)&&!String(o[u]||'').endsWith('|1')&&u!==UID);if(n&&!(R.voice||{}).mic)toast(T2(`${cname(n)} فتح المايك. افتح مايكك لتتحدثوا.`,`${cname(n)} turned on their mic. Turn yours on to talk.`))}voiceKeep();voiceSync();paintMic()});
  R.chat=[];R.subs.push(onChildAdded(query(rr('chat'),limitToLast(40)),s=>{const v=s.val();if(v&&R.id===id)chatIn(v)}));
  setTimeout(()=>{if(R.id===id)R.loaded=1},1500);
  R.tick=setInterval(()=>{try{sup()}catch(e){console.error(e)}try{hostTick()}catch(e){console.error(e)}try{tick()}catch(e){console.error(e)}if(!R.voice&&R.meta&&(R.meta.state==='play'||R.meta.state==='lobby')&&(R.players||{})[UID]&&Date.now()>(R.vNx||0)){R.vNx=Date.now()+5000;voiceStart()}},500)}
// لعبة جديدة بنفس الغرفة: كل اللي بيخص اللعبة القديمة بيروح
function resetG(){['clues','clr','hints','hl','frag','td','uv','uvm','inp','scene','visited','lastStg','glp','mm','tsel','fsel','vres','simMsg','disc','ctmin','open','sv','ended','dl0','pend','syncSig'].forEach(k=>{delete R[k]})}
function draw(){if(!R.id||!R.meta||!R.players)return;if(!DEF())return;const m=R.meta;
  if(m.state==='lobby'){lobby();return}
  if(!R.clues||mySeats().some(s=>!R.clues[s]))loadClues();
  if(m.state==='end'||R.xe){endV();return}
  if(R.ended){R.ended=0;shell();S.seen=1;if(OT()){SFX.door();toast(T2('أكملوا من حيث وقفتم، بدون وقت','Carry on from where you stopped, with no clock'),4200)}}play()}
// ====== اختيار الغرفة ======
// نسبة الهروب (من 3 ألعاب وطالع) وأسرع وقت على بطاقة الغرفة
let EST={};const stH=k=>{const x=EST[k]||{},L=[];if(x.p>2)L.push(`<i>${ic('tr')}${T2('نسبة الهروب','Escape rate')} <bdi dir="ltr">${N2(Math.round(x.w/x.p*100))}%</bdi></i>`);if(x.b)L.push(`<i>${ic('clk')}${T2('أسرع هروب','Fastest')} <bdi dir="ltr">${Math.floor(x.b/60)}:${String(x.b%60).padStart(2,'0')}</bdi></i>`);return L.length?`<em class="erx">${L.join('')}</em>`:''};
export function setup(){who();leave();const re=()=>setup();
  pg('new-esc',`<section class="esl"><header class="mkh"><button class="back" data-nav="g-esc" aria-label="${T2('رجوع','Back')}">${ic('bk','fl')}</button><h1>${T2('اختر الغرفة','Choose your room')}</h1></header><div class="esr" id="esr"><p class="xmu">${T2('جارٍ تحميل الغرف…','Loading the rooms…')}</p></div></section>`,{bare:1,re});
  Promise.all([get(ref(db,'escpub')),isAdm(),get(ref(db,'escst')).then(x=>{EST=x.val()||{}}).catch(()=>{})]).then(([s])=>{const e=$('#esr');if(!e)return;const all=s.val()||{},L=A.rmOrd(ent(all).filter(([,v])=>v&&(v.on!==false||ADM)&&(v.v||0)<=EV),x=>x[0]);if(!L.length&&ent(all).some(([,v])=>v&&(v.v||0)>EV)){A.verPg();return}L.forEach(([k,v])=>{DEFS[k]={d:v}});const w0=A.want();if(w0&&DEFS[w0]&&L.some(([k])=>k===w0))return roomPg(w0);
    e.innerHTML=L.length?L.map(([k,r])=>{const v=loc(r);return `<button class="esc0" data-e="rm" data-r="${esc(k)}">${imH(A.rmSq(k,v),'loading="lazy"')}<em class="rns">${v.on===false?`<i class="rnt tst0">${T2('تجربة، مخفية','Test, hidden')}</i>`:''}${A.rmNts(v)}</em>${A.exH(k,{...v,price:v.price||0})}<span><b>${esc(rmN(k,v))}</b><small>${plT(v)} · ${mnT(v.mins)}</small><em class="rts">${A.rmTg(k,v)}</em>${stH(k)}</span></button>`}).join(''):`<p class="xmu">${T2('لا توجد غرف الآن. عد قريباً.','No rooms right now. Check back soon.')}</p>`}).catch(x=>{const e=$('#esr');if(e)e.innerHTML=`<p class="xmu">${T2('تعذّر تحميل الغرف. تأكد من الإنترنت وجرّب مرة أخرى.','The rooms didn’t load. Check your connection and try again.')}</p>`;console.error(x)})}
// أعلى مكافأة ممكنة للغرفة (هروب سريع وبدون تلميحات)
const epMax=d=>`<button class="epm" data-rw="esc" data-df="${d.diff||2}">${T2('المكافأة حتى','Earn up to')} ${A.cnI}${N2(A.ePay({df:d.diff||2,win:1,left:1,tot:1}).c)}${ic('plus')}</button>`;
function roomPg(k){const r=DEFS[k];if(!r)return setup();const d=loc(r.d),xt=A.exT(k,d);SFX.tap();try{history.pushState({k:'new-esc'},'','#new-esc')}catch(e){}
  pg('new-esc',`<section class="ez pk0" data-rm="${TH(d)}"><div class="epk"><div class="epb">${k==='pt'&&A.rmSq(k,d)!==A.rmIm(k,d)?imH(A.rmSq(k,d),'class="sqt"')+imH(A.rmIm(k,d),'class="sqo"'):imH(A.rmIm(k,d))}</div><button class="back" data-hb aria-label="${T2('رجوع','Back')}">${ic('bk','fl')}</button><div class="epc"><h1>${esc(rmN(k,d))}</h1><p>${esc(d.d||'')}</p><small>${plT(d)} · ${mnT(d.mins)}</small><div class="epw">${A.rmTg(k,d)}${A.rmNts(d)}</div><div id="rst">${stH(k)}</div><div class="epw">${A.exH(k,{...d,price:d.price||0})}${epMax(d)}</div><button class="cta" data-e="mk" data-r="${esc(k)}" >${T2('إنشاء الغرفة','Create the room')}</button>${xt?`<p class="ext">${xt}</p>`:''}</div></div></section>`,{bare:1,re:()=>roomPg(k)});szO()}
// السيرفر الجديد عنده نسخة من الغرفة، ولازم تكون نفس آخر حفظ بلوحة التحكم (sv)، وإلا بتنفتح على Firebase
const synced=async(rm,d2)=>{const [a,b]=await Promise.all([db,d2].map(d=>get(ref(d,'escpub/'+rm+'/sv'))));return !!a.val()&&a.val()===b.val()};
async function create(rm,b){const r=DEFS[rm];if(!r)return;if(b)b.disabled=true;if(!await A.exCan(rm,r.d,rmN(rm,loc(r.d)))){if(b)b.disabled=false;return}leave();
  const id=await A.newId('rte',D2=>synced(rm,D2));
  try{const V={meta:{game:'escape',ev:EV,host:UID,owner:UID,state:'lobby',createdAt:serverTimestamp(),rm,name:String(A.name()).slice(0,14)},players:{[UID]:meP()},slot:{1:UID}};await set(ref(A.rdb(id),'rooms/'+id),V);await A.shNew(id,V);go(id)}
  catch(e){err(e,T2('تعذّر إنشاء الغرفة','We couldn’t create the room'));if(b)b.disabled=false}}
const itN=k=>((DEF().items||{})[k]||{}).n||k;
// ====== غرفة الانتظار ======
const need=n=>T2(n===1?'باقي لاعب واحد':n===2?'باقي لاعبان':`باقي ${N2(n)} لاعبين`,`${N2(n)} more to go`);
function lobby(){const m=R.meta,d=DEF(),h=isHost(),P=R.players;if(!$('#ezl')){const id0=R.id;Object.keys(S).forEach(k=>delete S[k]);S.say={};D.body.classList.remove('ezp');R.story=0;
    A.lob(R.id);const Q=A.say('esc');
    pg('ez',`<section class="lob ezt" id="ezl" data-rm="${TH(d)}"><div class="bgx">${cover(d,m.rm)}</div><div class="xlt">${cc('lv','no',T2('خروج','Leave'))}<button class="lti" data-e="abt"><h2>${esc(rmN(m.rm,d))}</h2><p>${meta(d)}</p></button>${cc('inv','fr',T2('ادعُ أصدقاءك','Invite friends'))}</div><div class="tkt"><button class="shr" data-e="shr" aria-label="${T2('مشاركة','Share')}">${ic('share')}</button><button class="cpb" data-e="cpy" aria-label="${T2('نسخ كود الغرفة','Copy the room code')}"><b>${esc(id0)}</b></button></div>${A.rwP('esc','',` data-df="${d.diff||2}"`)}<div class="stg" id="esg0"></div><div class="dock"><div id="emt"></div>${d.chars?`<h3 class="ech0">${T2('من تكون؟','Who will you be?')}</h3><div class="ecs" id="ecs"></div>`:''}<div class="qk">${Q.map(x=>`<button data-e="qk" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div><form class="xmsg" id="elf"><input id="eli" placeholder="${T2('اكتب شيئاً…','Say something…')}" aria-label="${T2('رسالة','Message')}" maxlength="120" autocomplete="off" enterkeyhint="send"><button aria-label="${T2('إرسال','Send')}">${ic('send','fl')}</button><button type="button" data-e="lch" aria-label="${T2('كل الرسائل','All messages')}">${ic('chat')}</button></form><div id="elg"></div></div></section>`,{bare:1,re:()=>{const e=$('#ezl');if(e)e.remove();relang()}});
    $('#elf').onsubmit=e=>{e.preventDefault();const i=$('#eli'),v=i.value;i.value='';send(v)};A.invites()}
  const ids=Object.keys(P).sort((a,b)=>(P[a].j||0)-(P[b].j||0)),on=ids.filter(u=>P[u].on!==false),n=on.length,me=Pl(UID).ch;stg0(ids,d);
  if(d.chars){const tk={};ids.forEach(u=>{if(P[u].ch&&u!==UID)tk[P[u].ch]=u});put($('#ecs'),ent(d.chars).map(([k,c])=>`<button class="ech ${me===k?'xon':''} ${tk[k]?'tk':''}" data-e="ch" data-k="${esc(k)}" ${tk[k]?'aria-disabled="true"':''} aria-pressed="${me===k}">${pcH(c.img)}<b>${esc(c.n)}</b><span>${tk[k]?esc(pname(tk[k])):me===k?T2('أنت','You'):''}</span></button>`).join(''))}
  const lo=n<d.minP,hi=n>d.maxP,solo=ADM&&h&&!hi;
  put($('#elg'),h?`<button class="cta" data-e="go" ${lo||hi||S.st?'disabled':''}>${lo?T2(`يلزم ${N2(d.minP)} لاعبين، `,`You need ${N2(d.minP)} players, `)+need(d.minP-n):hi?T2(`الحد الأقصى ${N2(d.maxP)} لاعبين`,`${N2(d.maxP)} players at most`):T2('ابدأ الهروب','Start the escape')}</button>${A.exT(m.rm,d)?`<p class="ext">${A.exT(m.rm,d)}</p>`:''}${solo?`<button class="tls" data-e="solo">${T2('تجربة وحدك (للإدارة)','Try it solo (admins)')}</button>`:''}`:`<p class="wtx">${lo?T2(`يلزم ${N2(d.minP)} لاعبين، `,`You need ${N2(d.minP)} players, `)+need(d.minP-n):T2('بانتظار صاحب الغرفة','Waiting for the host to start')}</p>`);mtP()}
function stg0(ids,d){const m=R.meta,P=R.players,n=ids.length,wd=innerWidth>=900,per=wd?8:n<=4?4:n<=6?3:4,M=R.mt||{},L=ids.map(u=>{const p=P[u],h=Object.values((M[u]||{}).h||{}).filter(v=>v===true).length;return `<div class="st ${p.on===false?'off':''}" data-u="${esc(u)}"${u===UID?'':' data-e="pl" role="button" tabindex="0"'}>${S.say&&S.say[u]?`<div class="say">${esc(S.say[u])}</div>`:''}${avU(u)}${h||vTalk(u)?`<i class="mok ${vTalk(u)?'liv':''}" title="${vTalk(u)?T2('مايكه مفتوح','Mic is on'):T2('المايك يعمل','Mic works')}">${ic('mic')}</i>`:''}<em dir="auto" class="xnm">${esc(p.name||'')}</em><small>${u===m.host?T2('صاحب الغرفة','Host'):p.on===false?T2('غير متصل','Offline'):u===UID?T2('أنت','You'):T2('جاهز','Ready')}</small></div>`});
  for(let i=n;i<Math.min(d.maxP||4,n+2);i++)L.push(`<button class="st xe" data-e="inv"><span class="ava">${ic('plus')}</span><em>${T2('ادعُ','Invite')}</em></button>`);const rows=[];for(let i=0;i<L.length;i+=per)rows.push(`<div class="arc">${L.slice(i,i+per).join('')}</div>`);const e=$('#esg0');if(!e)return;e.className='stg n'+(L.length<=4?1:2);if(put(e,rows.join(''))&&S.n&&n>S.n)A.sfx('ping');S.n=n}
function sayOn(u,x){S.say=S.say||{};S.say[u]=x;draw();clearTimeout((S.sayT=S.sayT||{})[u]);S.sayT[u]=setTimeout(()=>{if(S.say){delete S.say[u];if($('#ezl'))draw()}},3800)}
const names=L=>L.map(pname).join(T2('، ',', '));
function mtP(){const e=$('#emt');if(!e||!R.meta)return;const M=R.mt||{},P=R.players||{},live=Object.entries(M).find(([u,x])=>x&&x.t&&!x.e&&Math.abs(sNow()-x.t)<20000&&u!==UID),mine=M[UID]||{},yes=Object.keys(mine.h||{}).filter(l=>mine.h[l]===true);let h;
  if(MT.t)h=`<div class="mtl"><p><b>${T2('تحدّث الآن','Talk now')}</b><small>${yes.length?T2('يسمعك: ','Heard by: ')+names(yes):T2('الشريط يتحرك مع صوتك','The bar moves with your voice')}</small></p><i class="mtr"><b id="mtlv"></b></i><button class="ejb" data-e="mt0">${T2('إيقاف','Stop')}</button></div>`;
  else if(live){const [u,x]=live,me=(x.h||{})[UID];h=`<div class="mtl"><p><b>${T2(pname(u)+' يجرّب المايك',pname(u)+' is testing the mic')}</b><small>${T2('هل تسمعه؟','Can you hear it?')}</small></p>${MT.blk?`<button class="ejb" data-e="mtu">${T2('اضغط لتسمع','Tap to listen')}</button>`:`<div class="hrs"><button class="${me===true?'xon':''}" data-e="mth" data-u="${esc(u)}" data-v="1">${T2('أسمعه','I hear it')}</button><button class="no ${me===false?'xon':''}" data-e="mth" data-u="${esc(u)}" data-v="0">${T2('لا','No')}</button></div>`}</div>`}
  else{const n=Object.keys(P).filter(u=>u!==UID&&P[u].on!==false).length;h=`${(R.voice||{}).mic?'':`<button class="ejb etst" data-e="mt1" aria-label="${T2('تجربة المايك','Test your mic')}">${ic('ear')}<span>${T2('تجربة','Test')}</span></button>`}${A.vx()?`<p class="mtk">${T2('صوتك معدّل: ','Your voice is changed: ')+A.vx()}</p>`:''}${MT.bad?`<p class="mtw">${T2('المايك لم يعمل. اسمح للموقع باستخدامه من إعدادات المتصفح.','The mic didn’t work. Allow it in your browser settings.')}</p>`:MT.lastT?MT.lastMax<3?`<p class="mtw">${T2('المايك لم يلتقط أي صوت. جرّب سمّاعات أخرى.','The mic didn’t pick up any sound. Try another headset.')}</p>`:yes.length?`<p class="mtk">${T2(`سمعك ${N2(yes.length)} من ${N2(n)}`,`Heard by ${N2(yes.length)} of ${N2(n)}`)}</p>`:`<p class="mtw">${T2('لم يؤكد أحد أنه سمعك. جرّب مرة أخرى.','Nobody confirmed they heard you. Try again.')}</p>`:''}`}
  const v=R.voice||{};if(!MT.t)h=`<button class="ejb ${v.mic?'mon':''}" data-e="mic" ${v.on&&!v.busy?'':'disabled'} aria-pressed="${!!v.mic}">${ic(v.mic?'mic':'micx')}${v.mic?T2('مايكك مفتوح','Your mic is on'):T2('افتح مايكك وتحدّث','Turn your mic on')}</button>`+h;
  put(e,h)}
function lvS(){const pl=on()==='play',o=isOwner(),h=`<h2>${pl?T2('الخروج من اللعبة؟','Leave the game?'):T2('الخروج من الغرفة؟','Leave the room?')}</h2><p class="xmu">${pl?T2('يكمل فريقك بدونك، ويمكنك الرجوع من نفس الرابط.','Your team goes on without you. You can come back with the same link.'):T2('يمكنك الرجوع بنفس الكود.','You can come back with the same code.')}${o?' '+T2('وإذا أغلقت الغرفة تنتهي للجميع.','Locking the room ends it for everyone.'):''}</p>`,b=`<button class="cta" data-e="lv2">${T2('خروج','Leave')}</button>${o?`<button class="cta dng" data-e="cz">${T2('إغلاق الغرفة للجميع','Lock the room for everyone')}</button>`:''}`;if($('#ez'))modal(h+b+`<button class="cta alt" data-e="mx">${T2('البقاء هنا','Stay')}</button>${A.rpt(R.id)}`);else sheet(h+b+`<button class="cta alt" data-shut>${T2('البقاء هنا','Stay')}</button>${A.rpt(R.id)}`)}
async function out2(){shut();R.joined=null;try{if(R.meta&&R.meta.state==='lobby'&&!isHost()&&R.players[UID]){const o=rr('players/'+UID+'/on');onDisconnect(o).cancel().catch(()=>{});const k=Object.keys(R.slot||{}).find(x=>R.slot[x]===UID),u={['players/'+UID]:null};if(k)u['slot/'+k]=null;await update(rr(),u);delete R.players[UID]}}catch(e){}leave();nav('home')}
async function czA(){shut();mdX();try{await A.czSet(R.id)}catch(e){err(e,T2('تعذّر إغلاق الغرفة','The room didn’t lock'))}}
// ====== شاشة اللعب: الصورة على الشاشة كلها ======
const lzr=()=>LG()==='ar',CLK=()=>{if(OT())return null;const d=deadline();return d?Math.max(0,Math.round((d-sNow())/1000)):null};
function dims(){const z=Zq(),w=z.offsetWidth,h=z.offsetHeight,o=w<h*1.05?'p':h<560?'l':'d';if(z.dataset.o!==o)z.dataset.o=o;const s=o==='p'?0:o==='l'?84:112,rt=lzr(),t=o==='p'?(S.tabs?116:70):o==='l'?0:0;return{w,h,o,ax:rt?0:s,aw:w-s,ay:t,ah:o==='p'?h-t-104:h}}
function szO(){const z=$('.pk0');if(!z)return;const w=z.offsetWidth,h=z.offsetHeight;z.dataset.o=w<h*1.05?'p':h<560?'l':'d'}
function shell(){const d=DEF(),t=TH(d),sn=S.seen;Object.keys(S).forEach(k=>delete S[k]);S.off=null;S.seen=sn;S.un=0;S.rk={};D.body.classList.add('ezp');
  pg('ez',`<section class="ez" id="ez" data-rm="${t}" data-ph="scene"><div class="est" id="est"><div class="cam" id="cam"></div></div><i class="esh"></i><i class="ebad"></i><header class="mt eh"><button class="back" data-e="out" aria-label="${T2('خروج','Leave')}">${ic('no')}</button><div class="eck"><b id="eck" dir="ltr">--:--</b><i class="esg" id="esg"></i></div><button class="back" data-e="hint" aria-label="${T2('المهمة والتلميحات','Mission and hints')}">${ei('lamp')}</button></header><nav class="esx" id="esx"></nav><div id="evb"></div><p class="est2" id="est2" aria-live="polite"></p><div class="emg" id="emg" aria-live="polite"></div><nav class="dk ed" id="edk"></nav><button class="erot" data-e="rot">${ei('rot')}<span>${T2('بالعرض','Landscape')}</span></button><div id="epn"></div><div id="emd"></div></section>`,{bare:1,re:()=>{const e=$('#ez');if(e)e.remove();S.seen=1;relang()}});
  if(d.mod)$('#ez').classList.add('hasmod')}
function play(){const d=DEF(),m=R.meta;if(!Zq())shell();
  if(!d.mod)R.scene=R.scene&&d.scenes[R.scene]?R.scene:d.start;
  const n=curStage();if(n&&R.lastStg&&n>R.lastStg)stageUp(n);R.lastStg=n;
  if(S.pt!=null&&(R.xpt||0)>S.pt)cost((R.xpt||0)-S.pt);S.pt=R.xpt||0;
  if(S.hu!=null&&(R.xhu||0)>S.hu)cost(((R.xhu||0)-S.hu)*(d.hc||120));S.hu=R.xhu||0;
  if(d.mod)modV();else sceneV();segs();dockR();vbR();if(R.open)renderSheet();pnR();tick();if(!S.seen)story();else put($('.sty .yu'),yuH())}
function modV(){const MD=modOf(DEF()),c=$('#cam'),e=$('#est');let b=$('#emod');if(!b){b=D.createElement('div');b.id='emod';e.append(b);Zq().dataset.ph='mod';dims();if(Zq().dataset.o==='p'&&!noRot())setRot(true)}
  if(MD.root){if(MD.root.parentNode!==b){b.replaceChildren(MD.root)}}else if(!b.firstChild||S.me!==MD.err){S.me=MD.err;b.innerHTML=`<p class="wtx">${MD.err?T2('تعذّر تحميل الغرفة. حدّث الصفحة.','The room didn’t load. Refresh the page.'):T2('جارٍ تحميل الغرفة…','Loading the room…')}</p>`}modUp()}
// أماكن الأشياء: x بالبيانات من اليمين
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sL=s=>cl(100-s.x,6,94),sT=s=>cl(s.y,9,90);
function spots(){const d=DEF();return ent(d.scenes[R.scene].spots).filter(([,s])=>!s.hid)}
function spH([k,s],i){const d=DEF();let c='pz',t='';if(s.go){c='door'+(!s.need||needOk(s.need)?' rdy':' lk0')}else if(s.pz){if(solved(s.pz)){c='dn0';t=T2('، محلول',', solved')}else c=pzOpen(s.pz)?'pz':'lk0'}else c='look';
  const n=s.n||(s.pz&&d.pz[s.pz]||{}).n||'';return `<button class="gln ${c}" style="left:${sL(s)}%;top:${sT(s)}%;--d:${(i*.37%2).toFixed(2)}s" data-sp="${esc(k)}" aria-label="${esc(n+t)}">${c==='dn0'?ic('ok'):STAR}<span>${esc(n)}</span></button>`}
function mateH(){const P=R.players||{},L=spots(),K={};return Object.entries(R.xa||{}).filter(([u,v])=>v&&u!==UID&&P[u]&&P[u].on!==false&&sNow()-v.t<150000&&!solved(v.p)).map(([u,v])=>{const s=L.find(([,x])=>x.pz===v.p||(DEF().pz[x.pz]||{}).sub&&vals(DEF().pz[x.pz].sub).includes(v.p));if(!s)return '';const k=K[s[0]]=(K[s[0]]??-1)+1;return `<div class="cp" style="left:${sL(s[1])}%;top:${sT(s[1])}%;--k:${k}">${avU(u,34)}</div>`}).join('')}
function sceneV(){const d=DEF(),s=d.scenes[R.scene],c=$('#cam');if(S.sc!==R.scene){S.sc=R.scene;S.off=null;const sv=/^db:/.test(s.img||'');const a=imH(s.img,'class="m"');
    c.innerHTML=s.img?`<div class="wl">${sv?'':`<b class="b t" style="background-image:url(${esc(s.img)})"></b><b class="b u" style="background-image:url(${esc(s.img)})"></b><b class="b sl" style="background-image:url(${esc(s.img)})"></b><b class="b sr" style="background-image:url(${esc(s.img)})"></b>`}${a}<div class="esp"></div></div>`:`<div class="wl art"><div class="esp"></div></div>`;S.k0='';if(S.seen)enterFx()}
  put(c.querySelector('.esp'),spots().map(spH).join('')+mateH());
  const T=ent(d.scenes).filter(([k])=>k===d.start||sceneOpen(k)),was=S.tabs;S.tabs=T.length>1;put($('#esx'),S.tabs?T.map(([k,v])=>`<button data-e="gs" data-k="${esc(k)}" class="${k===R.scene?'xon':''}" ${k===R.scene?'aria-current="true"':''}>${esc(v.n)}</button>`).join(''):'');tg(Zq(),'hastabs',S.tabs);elay()}
// القياس: بالطول الصورة أعرض من الشاشة وبتنسحب، وبالعرض بتغطي الشاشة
function elay(){const z=Zq(),c=$('#cam');if(!z)return;const d=dims();if(DEF()&&DEF().mod)return;let W,H,y;if(d.o==='p'){H=Math.min(d.ah,d.h*.66);W=Math.max(H/.5625,d.w);H=W*.5625}else{const cv=Math.max(d.w,d.h/.5625);W=cv*.5625/d.h<1.18?cv:d.h*1.1/.5625;H=W*.5625}
  y=d.o==='p'?d.ay+(d.ah-H)/2-4:(d.h-H)/2;const o0=S.g&&S.off!=null?(S.off+S.g.d.w/2)/S.g.W:null;S.g={W,H,y,d};if(S.off==null){const sp=spots(),t=sp.find(([,s])=>s.pz&&!solved(s.pz)&&pzOpen(s.pz))||sp.find(([,s])=>s.go)||sp[0];S.off=W>d.w?(t?sL(t[1])/100*W:W/2)-d.w/2:0}else if(o0!=null)S.off=o0*W-d.w/2;
  z.style.setProperty('--y0',Math.max(0,y)+'px');z.style.setProperty('--y1',Math.min(d.h,y+H)+'px');c.style.setProperty('--w',W+'px');c.style.setProperty('--h',H+'px');c.style.fontSize=W/100+'px';pan();fitZ()}
function pan(){const g=S.g,l=$('#cam')&&$('#cam').querySelector('.wl');if(!g||!l)return;S.off=g.W>g.d.w?cl(S.off,0,g.W-g.d.w):(g.W-g.d.w)/2;l.style.transform=`translate(${-S.off}px,${g.y}px)`}
function glide(to,ms=480){const a=S.off,t0=performance.now(),id=S.gl=(S.gl||0)+1;(function f(){if(S.gl!==id||!Zq())return;const k=Math.min(1,(performance.now()-t0)/(calm()?1:ms));S.off=a+(to-a)*(1-Math.pow(1-k,3));pan();if(k<1)requestAnimationFrame(f)})()}
let DRG=null;
addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('#est');if(!c||!S.g||R.open||S.bz||DEF()&&DEF().mod)return;const p=zxy(e);DRG={x:p[0],y:p[1],o:S.off,m:0,v:0,t:performance.now(),l:p[0],b:e.target.closest('button')};S.gl=(S.gl||0)+1});
addEventListener('pointermove',e=>{if(!DRG||!Zq())return;const p=zxy(e),dx=p[0]-DRG.x;if(Math.abs(dx)>7)DRG.m=1;if(!DRG.m)return;const n=performance.now();DRG.v=.7*DRG.v+.3*(p[0]-DRG.l)/Math.max(1,n-DRG.t);DRG.l=p[0];DRG.t=n;S.off=DRG.o-dx;pan()});
addEventListener('pointercancel',()=>{DRG=null});
addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#ezz')){const q=$('#est2');if(q)q.classList.remove('xon')}});
addEventListener('pointerup',e=>{const d=DRG;DRG=null;if(!d||!Zq()||R.open)return;if(d.m){S.dk=performance.now();S.sn=1;glide(S.off-d.v*260,520);return}if(!d.b&&!S.pn)tapAt(zxy(e))});
addEventListener('keydown',e=>{const z=Zq();if(!z)return;if(e.key==='Escape'){if($('#emd').firstChild)mdX();else if(S.pn)pnl();else if(R.open)closeSheet();return}if(z.dataset.ph==='scene'&&!R.open&&!S.pn&&/^Arrow(Left|Right)$/.test(e.key)&&!/INPUT/.test((D.activeElement||{}).tagName)){glide(S.off+(e.key==='ArrowRight'?1:-1)*S.g.d.w*.6);SFX.tap()}});
let RZ=0;addEventListener('resize',()=>{cancelAnimationFrame(RZ);RZ=requestAnimationFrame(()=>{szO();const z=Zq();if(!z)return;if(innerWidth>innerHeight&&z.classList.contains('rot'))setRot(false);if(z.dataset.ph!=='end')elay();else dims()})});
// كبسة على مكان فاضي: ممكن يكون في شي مخبّى
function tapAt(p){const g=S.g,x=100-(p[0]+S.off)/g.W*100,y=(p[1]-g.y)/g.H*100;if(x<0||x>100||y<0||y>100)return;const rp=D.createElement('i');rp.className='erp';rp.style.cssText=`left:${p[0]}px;top:${p[1]}px`;Zq().append(rp);setTimeout(()=>rp.remove(),700);
  const d=DEF(),h=ent(d.scenes[R.scene].spots).find(([,s])=>s.hid&&s.item&&!(R.xi||{})[s.item]&&Math.hypot(s.x-x,(s.y-y)*.75)<=(s.r||8));if(!h){SFX.tap();return}const k=h[1].item;
  grab(k,p);update(rr(),{['xi/'+k]:{u:UID,t:serverTimestamp()},['xhd/'+k]:UID}).catch(e=>err(e))}
const itP=k=>{const it=(DEF().items||{})[k]||{};return it.img?imH(it.img):EMI.has(cpOf(it.e))?`<img src="ui/esc/${cpOf(it.e)}.webp" alt="" draggable="false">`:`<b class="emj">${esc(it.e||'?')}</b>`};
function grab(k,q){const z=Zq(),o=D.createElement('div'),later=setTimeout;SFX.find();vib(20);o.className='pick';o.innerHTML=`<i class="ry"></i>${itP(k)}<b>${esc(itN(k))}</b>`;z.append(o);const m=o.children[1],r=zrc(m),f=(x,y,s,a=1)=>({transform:`translate(${x-r.x-r.w/2}px,${y-r.y-r.h/2}px) scale(${s})`,opacity:a});if(!calm())m.animate([f(q[0],q[1],.2,.3),{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.2,1.3,.4,1)'});
  later(()=>{if(!o.isConnected)return;o.classList.add('by');const t=$('#edk [data-e="bag"]'),end=()=>{o.remove();const b=$('#edk [data-e="bag"]');if(b){b.classList.add('pop');setTimeout(()=>b.classList.remove('pop'),600)}tone(240,.12,'triangle',.16)};if(calm()||!t)return end();const g=zrc(t);m.animate([{transform:'none',opacity:1},f(g.x+g.w/2,g.y+g.h/2-6,.14,.8)],{duration:560,easing:'cubic-bezier(.5,-.2,.7,1)',fill:'forwards'}).onfinish=end},1500)}
// تقريب على الشي، ورجوع منه
// sh: فتح لغز (1) أو رجوع منه (2): المشهد بيضل مبيّن وراه، بدون ما تسودّ الشاشة بالنص
function camIn(px,py,mid,back,sh){const c=$('#cam'),q=()=>{S.bz=0};if(calm()||!c||!c.animate){mid();q();return}S.bz=1;
  if(sh){const f=sh===2,a=c.animate(f?[{transform:'scale(1.6)'},{transform:'none'}]:[{transform:'none'},{transform:'scale(2.2)'}],{duration:f?380:340,easing:f?'cubic-bezier(.1,.7,.2,1)':'cubic-bezier(.6,0,.9,.6)',fill:'forwards'});c.style.transformOrigin=f?'50% 45%':`${px}px ${py}px`;if(f){mid();a.onfinish=()=>{a.cancel();q()}}else a.onfinish=()=>{Promise.resolve(mid()).then(()=>setTimeout(()=>{a.cancel();q()},440))};setTimeout(()=>{if(S.bz)q()},2200);return}
  c.style.transformOrigin=`${px}px ${py}px`;const a=c.animate([{transform:'none',opacity:1},{transform:'scale(2.7)',opacity:0}],{duration:back?1:430,easing:'cubic-bezier(.6,0,.9,.6)',fill:'forwards'});a.onfinish=()=>{mid();a.cancel();c.style.transformOrigin='50% 45%';c.animate([{transform:back?'scale(1.5)':'scale(.8)',opacity:0},{transform:'none',opacity:1}],{duration:430,easing:'cubic-bezier(.1,.7,.2,1)'});setTimeout(q,120)};setTimeout(()=>{if(S.bz)q()},1200)}
const nope=b=>{if(b&&b.animate)b.animate([{transform:'translate(-50%,-50%)'},{transform:'translate(-64%,-50%)'},{transform:'translate(-38%,-50%)'},{transform:'translate(-50%,-50%)'}],{duration:260});SFX.lock();vib(50)};
const lst=a=>a.map(p=>'«'+DEF().pz[p].n+'»').join(T2('، ',', '));
function tapSpot(k){if(S.bz||S.dk&&performance.now()-S.dk<120)return;const d=DEF(),s=d.scenes[R.scene].spots[k],b=$(`[data-sp="${CSS.escape(k)}"]`),q=b?zrc(b):{x:S.g.d.w/2,y:S.g.d.h/2,w:0,h:0};if(!s)return;
  if(s.go){if(s.need&&!needOk(s.need)){nope(b);toast(T2('الباب مغلق. حلّوا أولاً: ','The door is locked. Solve first: ')+lst(vals(s.need).filter(p=>!solved(p))));return}(R.visited=R.visited||{})[s.go]=1;SFX.door();vib(40);camIn(q.x+q.w/2,q.y+q.h/2,()=>{R.scene=s.go;play()});return}
  if(s.pz){const z=d.pz[s.pz];if(!solved(s.pz)&&!z.sub&&!reqOk(z)){nope(b);toast(T2('ليس الآن. حلّوا قبله: ','Not yet. Solve first: ')+lst([z.rq,z.rq2,z.rq3].filter(p=>p&&!solved(p))));return}SFX.tap();openSheet(s.pz,q)}}
// اسم المكان أول ما تدخله، وأسماء الأشياء لحظة
function big(h){const z=Zq();L$('.ett').forEach(x=>x.remove());const e=D.createElement('div');e.className='ett';e.innerHTML=h;z.append(e);setTimeout(()=>e.remove(),2400)}
function enterFx(){const s=DEF().scenes[R.scene],z=Zq();big(`<h1>${esc(s.n||'')}</h1>`);clearTimeout(S.nm);S.nm=setTimeout(()=>{if(Zq()!==z)return;z.classList.add('nms');S.nm=setTimeout(()=>z.classList.remove('nms'),5200);if(!S.sn&&S.g&&S.g.W>S.g.d.w+40)toast(T2('اسحب بإصبعك لترى الغرفة كلها، وفتّش كل زاوية.','Swipe to see the whole room, and search every corner.'),3800)},1900)}
function stageUp(n){const s=(DEF().stages||{})[n]||{},r=roleOf(mySeats()[0],n);SFX.win();setTimeout(()=>{if(Zq())big(`<h1>${esc(s.n||'')}</h1>${r?`<p>${T2('دورك الجديد: ','Your new role: ')}${esc(r.n)}</p>`:''}`)},900)}
// الراس: الساعة والتقدّم
function segs(){const p=mainPz(),n=p.filter(([k])=>solved(k)).length;put($('#esg'),p.map((_,i)=>`<i class="${i<n?'xon':i===n?'xnw':''}"></i>`).join(''))}
function cost(s){const e=$('.eck');if(!e||!s||OT())return;const d=D.createElement('b');d.className='mns';d.dir='ltr';d.textContent='-'+mmss(s);e.append(d);setTimeout(()=>d.remove(),1500)}
function tick(){const t=$('#eck');if(!t||!R.meta||R.meta.state!=='play')return;const l=CLK();if(l==null){if(OT()){t.textContent=T2('بلا وقت','No clock');t.dir='auto';tg(Zq(),'low',false);endPre(999);if(R.xhv&&R.xhv.p)voteCheck()}return}t.textContent=mmss(l);tg(Zq(),'low',l<=300);endPre(l);if(R.xhv&&R.xhv.p)voteCheck();if(l<=60&&l>0&&S.lt!==l&&l%10===0){S.lt=l;SFX.tick()}const w=$('#stn');if(w)w.textContent=stageNudge();if(S.tk0!==(S.tk0=Math.floor(Date.now()/20000))&&!DEF().mod&&!R.open){const c=$('#cam .esp');if(c)put(c,spots().map(spH).join('')+mateH())}}
function vbR(){const e=$('#evb');if(!e)return;const k=JSON.stringify([R.xhv,Object.keys(R.players||{}).length]);if(S.vb===k)return;S.vb=k;const v=voteBar();e.replaceChildren(...(v?[v]:[]))}
// الشريط
const deskT=u=>Object.keys(R.xs||{}).filter(s=>R.xs[s]===u).map(seatName).join(' · '),mineI=()=>Object.keys(R.xi||{}).filter(k=>(R.xhd||{})[k]===UID),clueN=p=>mySeats().filter(s=>R.clues&&R.clues[s]&&R.clues[s][p]).length;
function dockR(){const e=$('#edk');if(!e)return;const md=!!DEF().mod,v=!!(R.voice||{}).mic,hot=R.open&&clueN(R.open)&&!solved(R.open)&&!S.rk[R.open],b=(k,i,x,n,c='')=>`<button class="dkb ${c}" data-e="${k}">${n?`<i class="bdn">${N2(n)}</i>`:''}${i}<span>${x}</span></button>`;
  put(e,b('chat',ic('chat'),T2('الشات','Chat'),S.un)+b('bag',ei('bag'),T2('الشنطة','Bag'),mineI().length)+(`<button class="dkr ${hot?'hot':''}" data-e="file"><i class="pap"><u></u><u></u><u></u></i><span>${loc(DEF().pgn)||(md?T2('رسالتي','My letter'):T2('ورقتي','My notes'))}</span></button>`)+b('team',ic('fr'),T2('الفريق','Team'))+b('mic',ic(v?'mic':'micx'),v?T2('مايكك مفتوح','Mic on'):T2('المايك','Mic'),0,v?'live':'xoff'))}
// بيت جدي: أزرار الوحدة بتشتغل من الشريط، والغرض اللي بالإيد بيبيّن تحت
/* ضمّ الأصابع (زوم أوت): من التقريب للمشهد الكبير، ومن الورقة أو القسم المفتوح للمشهد. بكل الغرف، وما بيطلّع حدا من اللعبة */
const PNC={d:0,t:0,p:new Map()},pnD=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
/* data-two: قطع بتنمسك سوا (مقبضين)، فالإصبعين عليهم لعب مش ضمّ */
const pn2=t=>{const[a,b]=[t[0],t[1]].map(x=>x.target.closest('[data-two]'));return !!a&&!!b&&a!==b};
function stepBk(){if(S.pn){pnl();return 1}const u=mui();if(u&&!R.open){if(!u.open())return 0;u.back();return 1}if(R.open){const q=$('#ezz .z-dback');q?q.click():closeSheet();return 1}return 0}
addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.target.closest&&e.target.closest('#ez'))PNC.p.set(e.pointerId,e.target)},true);['pointerup','pointercancel'].forEach(k=>addEventListener(k,e=>PNC.p.delete(e.pointerId),true));
addEventListener('touchstart',e=>{const t=e.touches,n=performance.now();if(t.length===1)PNC.t=n;PNC.d=t.length===2&&n-PNC.t<450&&[...t].every(x=>x.target.closest&&x.target.closest('#ez'))&&!pn2(t)?pnD(t):0},{capture:true,passive:true});
addEventListener('touchmove',e=>{if(!PNC.d||e.touches.length!==2)return;const n=pnD(e.touches),t=e.touches;/* إصبعين على قطعتين مختلفتين (مقبضين مثلاً) = لعب، فلازم ضمّة أوضح */if(n>PNC.d*(t[0].target===t[1].target?.72:.5)||PNC.d-n<44)return;PNC.d=0;/* اللي كان ماسكه الإصبع بيرجع مكانه */[...PNC.p].forEach(([id,el])=>{try{el.dispatchEvent(new PointerEvent('pointercancel',{pointerId:id,bubbles:true,pointerType:'touch'}))}catch(x){}});stepBk()},{capture:true,passive:true});
addEventListener('touchend',()=>{PNC.d=0},{capture:true,passive:true});
addEventListener('wheel',e=>{if(!e.ctrlKey||!$('#ez')||!e.target.closest||!e.target.closest('#ez'))return;e.preventDefault();const n=performance.now();if(e.deltaY>0&&n-(PNC.w||0)>900&&stepBk())PNC.w=n},{passive:false});
const mui=()=>{const d=DEF();if(!d||!d.mod)return null;const m=modOf(d);return m&&m.ui||null};
function hldR(){const z=Zq();if(!z)return;let h=z.querySelector('.hld');if(!S.hm){if(h)h.remove();return}if(!h){h=D.createElement('button');h.className='hld';h.dataset.e='drop';z.append(h)}put(h,(S.hm.img?`<img src="${esc(S.hm.img)}" alt="">`:'')+`<span>${T2('في يدك','In hand')}</span>`)}
function bubble(v){const b=$('#emg');if(!b)return;const d=D.createElement('button');d.className='emb';d.dataset.e='chat';d.innerHTML=`${avU(v.u,38)}<span><b>${esc(R.players[v.u]?cname(v.u):v.n||'')}</b>${esc(v.m)}</span>`;b.prepend(d);[...b.children].slice(2).forEach(e=>e.remove());setTimeout(()=>{d.classList.add('by');setTimeout(()=>d.remove(),300)},6500);SFX.msg()}
// الدوران: على جوال مقفول بالطول، الشاشة كلها بتلفّ
const noRot=()=>{try{return localStorage.getItem('ez_norot')==='1'}catch(e){return false}};
function setRot(on){const z=Zq();if(!z||z.classList.contains('rot')===on)return;z.classList.toggle('rot',on);z.querySelector('.erot span').textContent=on?T2('بالطول','Portrait'):T2('بالعرض','Landscape');elay();R.sv=null;if(R.open)renderSheet()}
// ====== صح وغلط ======
function badFx(n){R.badAt=Date.now();SFX.bad();vib([90,50,90,50,160]);const z=Zq();if(!z)return;z.classList.remove('ebd');void z.offsetWidth;z.classList.add('ebd');clearTimeout(S.bd);S.bd=setTimeout(()=>z.classList.remove('ebd'),1100);const s=(n&&n.isConnected&&n)||$('#ezz')||$('#cam');if(!calm()&&s&&s.animate)s.animate([0,-9,8,-7,6,-4,0].map(x=>({translate:x+'px 0'})),{duration:480})}
function onSolved(old,nw){if(!R.loaded)return;const d=DEF();if(!d)return;Object.keys(nw).filter(p=>!old[p]).forEach(p=>{const pz=d.pz[p]||{},me=nw[p].u===UID,g=pz.give||{};if(g.it&&me&&!(R.xi||{})[g.it])update(rr(),{['xi/'+g.it]:{u:UID,t:serverTimestamp()},['xhd/'+g.it]:UID}).catch(e=>console.error(e));SFX.ok();vib([20,40,20]);const z=Zq();if(z){z.classList.add('eok');setTimeout(()=>z.classList.remove('eok'),900)}
  const msg=me?T2(`حللت «${pz.n||p}»`,`You solved “${pz.n||p}”`):T2(`${cname(nw[p].u)} حلّ «${pz.n||p}»`,`${cname(nw[p].u)} solved “${pz.n||p}”`);if(g.i)loadFrag(p).then(f=>toast(msg+(f?(pz.cfg&&pz.cfg.fo?T2('. رقمك السري: ','. Your secret number: '):T2('. جزء من الكود: ','. Part of the code: '))+f:''),4600));else toast(msg);
  if(R.open===p&&!d.mod)setTimeout(()=>{if(R.open===p){closeSheet();if(g.it&&me&&!d.mod)setTimeout(()=>{if(Zq())grab(g.it,[Zq().offsetWidth/2,Zq().offsetHeight/2])},500)}},g.i?1900:1300)})}
// ====== اللغز عن قرب ======
const isSt=p=>{const z=DEF().pz[p]||{};return !!z.zimg};
// اللغز ما بيبيّن إلا لما تكون صوره جاهزة (حد أقصى ثانية)، حتى ما تطلع شاشة سودا قبله
async function shRdy(){const t=performance.now(),I=()=>[...(($('#ezz')||D).querySelectorAll('#ezz img'))];if($('#ezz.zh')){while(performance.now()-t<1000&&I().some(i=>!i.complete||!i.naturalWidth))await sleep(40);await Promise.race([Promise.all(I().map(i=>i.decode?i.decode().catch(()=>{}):0)),sleep(400)])}const n=$('#ezz');if(n&&n.classList.contains('zh')){n.classList.remove('zh');n.classList.add('zi')}}
function openSheet(p,q){if(!DEF().pz[p]||S.bz)return;if(DEF().ov&&R.meta.vr&&!ovOk()){loadOv().then(()=>{if(ovOk())openSheet(p,q);else toast(T2('الإنترنت بطيء، حاول مرة أخرى','Slow connection, please try again'))});return}S.rk=S.rk||{};pnl();R.open=p;R.sv=null;S.zi=1;S.told=0;const go=()=>{const z=Zq();z.dataset.ph='zoom';dims();if(isSt(p)&&z.dataset.o==='p'&&!noRot()){S.ar=1;setRot(true)}renderSheet();dockR();const rd=shRdy();const d=DEF().pz[p];if(d.d&&!solved(p)&&isSt(p))setTimeout(()=>{if(R.open===p)toast(d.d,5200)},500);return rd};if(q&&!DEF().mod)camIn(q.x+q.w/2,q.y+q.h/2,go,0,1);else go()}
function closeSheet(){const p=R.open;if(!p)return;R.open=null;R.disc=null;pnl();const s=$('#ezz'),z=Zq();if(s){s.id='';s.classList.add('zo');setTimeout(()=>s.remove(),calm()?0:240)}if(!z)return;z.dataset.ph=DEF().mod?'mod':'scene';if(S.ar&&!DEF().mod){S.ar=0;setRot(false)}toast('',1);const e=$('#est2');if(e)e.classList.remove('xon');dockR();if(!DEF().mod){sceneV();camIn(z.offsetWidth/2,z.offsetHeight/2,()=>{},1,2)}}
function renderSheet(){const p=R.open,d=DEF();if(!p||!d||!Zq())return;const pz=d.pz[p],z0=Zq();
  const sk=JSON.stringify([LG(),p,(pz.sub?vals(pz.sub).map(q=>solved(q)):0),solved(p),mySeats(),proxySeats(),R.xvd&&R.xvd[p],R.vres&&R.vres[p],R.xs,(R.xtc||{})[p],(R.xsp||{})[p],(R.xgo||{})[p],(R.xmv||{})[p],(R.xmt||{})[p],(R.xrp||{})[p],R.td&&R.td[p]!=null,(R.xmr||{})[p],(R.xro||{})[p],R.xhd,(R.xlr||{})[p],(R.xlb||{})[p],(R.xlm||{})[p],R.glp,R.uv&&R.uv[p]!=null,R.uvm&&Object.keys(R.uvm).filter(k=>R.uvm[k]!=null).length,(R.xfz||{})[p],R.fsel,(R.xjp||{})[p],R.tsel,Object.keys(R.clues||{}),R.xv&&R.xv[p]&&fragOf(p,pz)]);
  let s=$('#ezz');if(s&&R.sv===sk)return;R.sv=sk;const os=s&&s.querySelector('.ectl'),keep=os?os.scrollTop:0,min=os&&os.classList.contains('min');
  const n=D.createElement('div'),inn=el('div','in');n.id='ezz';n.className='ezz';n.dataset.t=pz.t||'';n.append(inn);const ch=[];
  const add=(...x)=>ch.push(...x.filter(Boolean)),miss=pz.nd&&!(R.xi||{})[pz.nd];
  if(miss)add(el('p','note',T2(`يحتاج إلى «${itN(pz.nd)}». ابحثوا عنه في الغرفة.`,`It needs “${itN(pz.nd)}”. Search the room for it.`)));
  if(!mySeats().length&&!solved(p))add(el('p','note',T2('ساعد فريقك بالحديث معهم.','Help your team by talking with them.')));
  const rad=!solved(p)&&!miss?mySeats().map(st=>R.clues&&R.clues[st]&&R.clues[st][p]).find(c=>c&&c.radio):null;if(rad)add(radioEl(rad.radio,itemOk(pz)));
  if(solved(p)){const x=R.xv[p];if(pz.t==='tiles')add(BLOCKS.tiles(p,pz));const ok=el('div','okb');ok.append(el('b',null,T2(x.u===UID?'محلول! أنت حللته.':`محلول! حلّه ${cname(x.u)}.`,x.u===UID?'Solved! You did it.':`Solved by ${cname(x.u)}!`)));
      if(pz.give&&pz.give.i){const fo=pz.cfg&&pz.cfg.fo;if(fo&&x.u!==UID)ok.append(el('p',null,T2(`ظهر رقم سري لا يراه إلا ${cname(x.u)}. اسألوه عنه.`,`A secret number appeared. Only ${cname(x.u)} can see it, so ask.`)));else ok.append(el('p',null,fo?T2('رقم سري لا يراه غيرك:','A secret number only you can see:'):T2('وجدتم جزءاً من الكود:','You found part of the code:')),el('span','frag',fragOf(p,pz)||'…'))}
      if(pz.t==='vote'){const o=(pz.cfg.o||{})[x.a];if(o)ok.append(el('p',null,T2('قراركم: ','You chose: ')+o.t))}add(ok)}
  else if(!itemOk(pz)){}
  else if(pz.sub&&!reqOk(pz))add(subsEl(pz),el('p','note',T2('حين تُحلّ الألغاز الصغيرة يُفتح القفل الكبير هنا.','Once the small puzzles are solved, the big lock opens here.')));
  else{const c=pz.cfg||{};if(pz.sub)add(subsEl(pz));if(c.mem)add(memEl(p,pz));if(c.tones)add(tonesEl(p));if(c.morse)add(morseEl(p,pz));const f=BLOCKS[pz.t],b=f?f(p,pz):el('p','note',T2('هذا اللغز غير جاهز بعد.','This puzzle isn’t ready yet.'));if(!STAGED.has(pz.t))b.classList.add('z-toctl');add(b)}
  if(!solved(p)){const a=el('div','att');a.id='att';add(a)}
  const has=c=>c.classList&&(c.classList.contains('z-stg')?c:c.querySelector&&c.querySelector('.z-stg')),mn=ch.find(has),ctl=D.createElement('div');
  if(pz.zimg||mn){n.classList.add('sta');const g=mn?has(mn):(()=>{const x=el('div','stg');x.append(pic(pz.zimg,'stgimg'));return x})();const m=D.createElement('div');m.className='esm';m.append(g);inn.append(m);
    if(!pz.zimg&&(d.scenes&&d.scenes[R.scene]||{}).img){const bg=pic(d.scenes[R.scene].img,'x');bg.className='ebg';n.prepend(bg)}ctl.className='ectl '+(pz.cfg&&pz.cfg.ctl||'');ch.forEach(c=>{if(c===g)return;if(c===mn){if(c.childNodes.length)ctl.append(c)}else ctl.append(c)});const hasC=[...ctl.children].some(c=>c.id!=='att');
    if(pz.zimg){const bg=pic(pz.zimg,'sbg');bg.className='ebg';n.prepend(bg)}
    if(hasC){const mb=D.createElement('button');mb.className='emn';mb.dataset.e='ctmin';mb.innerHTML=ei('fold');mb.setAttribute('aria-label',T2('تصغير اللوحة','Fold the panel'));if(min||S.cm&&S.cm[p])ctl.classList.add('min');ctl.prepend(mb)}
    inn.append(ctl);if(!hasC)ctl.classList.add('nob');const pq=plaques(p);if(pq.length&&!solved(p)||pq.length&&!mn)g.append(...pq)}
  else{n.classList.add('obj');const im=pz.img||(d.scenes&&d.scenes[R.scene]||{}).img;if(im){const bg=pic(im,'x');bg.className='ebg'+(pz.img?'':' sc');n.prepend(bg);const sp=ent((d.scenes[R.scene]||{}).spots).find(([,s])=>s.pz===p);if(!pz.img&&sp)n.style.setProperty('--ox',(100-sp[1].x)+'%'),n.style.setProperty('--oy',sp[1].y+'%')}
    ctl.className='epz';const h=D.createElement('header');h.innerHTML=`<h2>${esc(pz.n||'')}</h2>${pz.d&&!solved(p)?`<p>${esc(pz.d)}</p>`:''}${pz.sc&&!solved(p)?`<p class="sc0">${esc(pz.sc)}</p>`:''}`;ctl.append(h,...ch);inn.append(ctl)}
  if(pz.sc&&!solved(p)&&!S.told&&n.classList.contains('sta')){S.told=1;setTimeout(()=>{if(R.open===p)toast(pz.sc,6000)},pz.zimg?5900:700)}
  n.querySelectorAll('.z-dview').forEach(x=>n.append(x));
  if(s){n.querySelectorAll('img').forEach(i=>i.decoding='sync');if(s.classList.contains('zh'))n.classList.add('zh');s.replaceWith(n)}else{const a=$('#edk');if(S.zi&&!calm())n.classList.add('zh');z0.insertBefore(n,a);S.zi=0}
  const nc=n.querySelector('.ectl');if(nc)nc.scrollTop=keep;paintAtt();fitZ()}
function fitZ(){const n=$('#ezz'),g=n&&n.querySelector('.esm .z-stg');if(!g)return;const d=dims(),lz=n.querySelector('.ectl:not(.nob)');let w,x,y;if(d.o==='p'){w=d.w;x=0;y=70}else{const rail=d.o==='l'?84:112;w=Math.min(d.w,d.h*16/9);x=(d.w-w)/2;const fr=lzr()?d.w-rail-w:rail;if(w<=d.w-rail)x=lzr()?Math.max(0,(d.w-rail-w)/2):rail+Math.max(0,(d.w-rail-w)/2);else x=lzr()?0:d.w-w;y=(d.h-w*.5625)/2;void fr;void lz}
  g.style.width=w+'px';g.style.left=x+'px';g.style.top=y+'px';n.style.setProperty('--sh',(y+w*.5625)+'px');g.style.setProperty('--u',w/100+'px');g.style.fontSize=w/100+'px';n.style.setProperty('--gx',x+'px');n.style.setProperty('--gw',w+'px')}
// قفل: عجلات نحاس للأرقام، وخانات ولوحة حروف للكلمات
function lockEl(p,c){const len=c.len||4,w=D.createElement('div');if(c.k==='txt'){w.className='wrd';const cur=()=>(inp(p)||''),dsp=D.createElement('div');dsp.className='wcl';dsp.dir='ltr';const paint=()=>{const v=cur(),n=Math.max(len,v.length);dsp.innerHTML=Array.from({length:n},(_,i)=>`<b class="${i===v.length?'nx':''}">${esc(v[i]||'')}</b>`).join('')};
    const key=k=>{let v=cur();if(k==='<')v=v.slice(0,-1);else if(v.length<len)v+=k;else return;inp(p,v);SFX.tap();paint()},kb=D.createElement('div');kb.className='kbd';kb.dir='ltr';const LY=[['QWERTYUIOP','ASDFGHJKL','~ZXCVBNM<'],['ضصثقفغعهخحج','شسيبلاتنمك','~ئءؤرىةوزظ<','دذطأإآ'],['1234567890','~<']];S.ly=S.ly||0;const kp=()=>{kb.replaceChildren(...LY[S.ly].map(r=>{const x=D.createElement('div');[...r].forEach(k=>{const b=D.createElement('button');b.type='button';if(k==='<'){b.innerHTML=ic('bk');b.className='bksp';b.setAttribute('aria-label',T2('مسح','Delete'));b.onclick=()=>key(k)}else if(k==='~'){b.textContent=['ع','123','ABC'][S.ly];b.className='bksp lyk';b.setAttribute('aria-label',T2('تغيير الحروف','Switch letters'));b.onclick=()=>{S.ly=(S.ly+1)%3;kp()}}else{b.textContent=k;b.onclick=()=>key(k)}x.append(b)});return x}))};kp();
    const go=btn(T2('جرّب','Try it'),async()=>{const v=cur();if(v.length<len){toast(T2(`الكلمة من ${N2(len)} حروف`,`The word has ${N2(len)} letters`));return}if(await submit(p,v,dsp))inp(p,'')});paint();w.append(dsp,kb,go);
    w._key=e=>{if(/^[a-zA-Z]$/.test(e.key))key(e.key.toUpperCase());else if(e.key==='Backspace')key('<');else if(e.key==='Enter')go.click();else return;e.preventDefault()};return w}
  w.className='brs';let W=inp(p);if(!Array.isArray(W)||W.length!==len)W=inp(p,Array(len).fill(0));const row=D.createElement('div');row.className='wls n'+(len>4?6:len);row.dir='ltr';
  W.forEach((_,i)=>{const h=D.createElement('div');h.className='whv';h.tabIndex=0;h.setAttribute('role','spinbutton');h.setAttribute('aria-label',T2('الخانة ','Digit ')+(i+1));h.innerHTML='<i></i>';const N=h.firstChild;let s=null;
    const dr=o=>{N.innerHTML=[-2,-1,0,1,2].map(k=>{const n=Math.round(o)+k,a=(n-o)*.62;return Math.abs(a)>1.45?'':`<b style="transform:translate(-50%,-50%) translateY(${(Math.sin(a)*1.62).toFixed(3)}em) scaleY(${Math.cos(a).toFixed(2)});opacity:${(Math.max(0,Math.cos(a))**1.5).toFixed(2)}">${(n%10+10)%10}</b>`}).join('');h.style.setProperty('--o',(-o*1.05).toFixed(3)+'em');h.setAttribute('aria-valuenow',(Math.round(o)%10+10)%10)},
    snap=v=>{h._t=v;const a=W[i],t0=performance.now(),id=h._id=(h._id||0)+1;(function f(){if(h._id!==id)return;const k=Math.min(1,(performance.now()-t0)/170);W[i]=k<1?a+(v-a)*k:v;dr(W[i]);if(k<1)requestAnimationFrame(f)})();SFX.tick()};dr(W[i]);
    h.onpointerdown=e=>{h.setPointerCapture(e.pointerId);h._id=(h._id||0)+1;s={y:xy(e)[1],o:h._t==null?Math.round(W[i]):h._t,m:0,h:h.offsetHeight,t:(xy(e)[1]-rc(h).y)/h.offsetHeight};W[i]=s.o};
    h.onpointermove=e=>{if(!s)return;const dy=xy(e)[1]-s.y;if(Math.abs(dy)>5)s.m=1;if(!s.m)return;const l=Math.round(W[i]);W[i]=s.o-dy/(s.h*.32);dr(W[i]);if(Math.round(W[i])!==l)SFX.tick()};
    h.onpointerup=h.onpointercancel=()=>{if(!s)return;const q=s;s=null;snap(q.m?Math.round(W[i]):q.o+(q.t<.36?-1:1))};
    h.onkeydown=e=>{const b0=h._t==null?Math.round(W[i]):h._t;if(e.key==='ArrowUp')snap(b0+1);else if(e.key==='ArrowDown')snap(b0-1);else if(/^[0-9]$/.test(e.key)){snap(+e.key);const nx=h.nextElementSibling;if(nx&&nx.focus)nx.focus()}else if(e.key==='Enter'){go.click()}else return;e.preventDefault();e.stopPropagation()};row.append(h)});
  const go=btn(T2('افتح القفل','Open the lock'),()=>submit(p,W.map((o,i)=>{const t=row.children[i]._t;return((t==null?Math.round(o):t)%10+10)%10}).join(''),row));w.append(row,go);return w}
addEventListener('keydown',e=>{const k=$('#ezz .wrd');if(k&&k._key&&!S.pn&&!$('#emd').firstChild&&!/INPUT/.test((D.activeElement||{}).tagName))k._key(e)});
// ====== النوافذ الجانبية ======
function panel(k){pnl(k)}
const X0=()=>`<button class="cx" data-e="x" aria-label="${T2('إغلاق','Close')}">${ic('no')}</button>`,side=(h,x)=>`<div class="ebk" data-e="x"></div><aside class="epnl"><div class="chh"><h2>${h}</h2>${X0()}</div>${x}</aside>`;
function pnl(k){const B=$('#epn');if(!B)return;if(!k||S.pn===k){S.pn='';S.sel='';B._h=null;put(B,'');return}S.pn=k;SFX.tap();B._h=null;pnR(1);if(k==='chat'){const i=$('#eci');if(i&&Zq().dataset.o==='d')i.focus()}}
const chl=()=>(R.chat||[]).length?R.chat.map(v=>`<div class="xcm ${v.u===UID?'mi':''}">${avU(v.u,38)}<p><b>${esc((R.players||{})[v.u]?cname(v.u):v.n||'')}</b>${esc(v.m)}</p></div>`).join(''):`<p class="xmu">${T2('لم يكتب أحد بعد. شاركوا ما في أوراقكم.','Nobody wrote yet. Share what your notes say.')}</p>`;
function chatR(){const c=$('#ecl');if(c&&put(c,chl()))c.scrollTop=1e6}
function chatF(){const f=$('#ecf');if(f)f.onsubmit=e=>{e.preventDefault();const i=$('#eci'),v=i.value;i.value='';send(v)}}
function pnR(f){const B=$('#epn'),k=S.pn;if(!B||!k||S.phE)return;const d=DEF();
  if(k==='chat'){S.un=0;if(f)dockR();if(!$('#ecl')){B.innerHTML=side(T2('الشات','Chat'),`<div class="chl" id="ecl"></div><form class="xmsg c1" id="ecf"><input id="eci" maxlength="120" placeholder="${T2('اكتب لفريقك','Write to your team')}" aria-label="${T2('رسالتك','Your message')}" autocomplete="off" enterkeyhint="send"><button aria-label="${T2('إرسال','Send')}">${ic('send','fl')}</button></form>`);chatF()}chatR();return}
  if(k.startsWith('t:')){if(!f)return;const r=roleOf(mySeats()[0],curStage())||{};B.innerHTML=side(esc(r.n||''),'<div class="etl"></div>');B.querySelector('.etl').append(toolEl(k.slice(2)));return}
  if(k==='team')return put(B,side(T2('الفريق','Team'),teamH()));if(k==='hint'){if(put(B,side(R.open?T2('التلميحات','Hints'):T2('المهمة','Mission'),R.open?hintH(R.open):missH()))){const r=$('#erl');if(r){const c=roleCard();if(c)r.replaceChildren(c)}}return}
  if(k==='file')return put(B,`<div class="ebk" data-e="x"></div><div class="ppr" data-e="x">${fileH()}</div>`);if(k==='bag')return put(B,bagH())}
const WV='<span class="vw"><i></i><i></i><i></i><i></i><i></i></span>';
function teamH(){const P=R.players||{};return `<div class="etm">${Object.keys(P).sort((a,b)=>(P[a].j||0)-(P[b].j||0)).map(u=>{const on=P[u].on!==false,a=(R.xa||{})[u],z=a&&sNow()-a.t<150000&&!solved(a.p)?DEF().pz[a.p]:null,m=vTalk(u);return `<div class="${on?'':'off'}" data-u="${esc(u)}"${u===UID?'':' data-e="pl" role="button" tabindex="0"'}>${avU(u,54)}<p><b>${esc(cname(u))}${u===UID?` <small>${T2('أنت','You')}</small>`:DEF().chars&&P[u].ch?` <small>${esc(pname(u))}</small>`:''}</b><span>${!on?T2('غير متصل','Offline'):z?T2('يحاول في «','Working on “')+esc(z.n||'')+T2('»','”'):esc(deskT(u))||T2('يفتّش الغرفة','Searching the room')}</span></p>${m?WV:ic('micx')}</div>`}).join('')}</div>${Object.keys(P).filter(u=>P[u].on!==false).length<(DEF().maxP||4)?`<button class="cta alt" data-e="inv">${ic('plus')} ${T2('ادعُ لاعباً','Invite a player')}</button>`:''}${A.rpt(R.id)}`}
function missH(){const d=DEF(),p=mainPz(),n=p.filter(([k])=>solved(k)).length,st=curStage(),s=st&&(d.stages||{})[st],fr=ent(d.pz).filter(([,z])=>z.give&&z.give.i).sort((a,b)=>String(a[1].give.i).localeCompare(String(b[1].give.i),'en',{numeric:true}));
  return `<div class="ems">${s?`<div class="esq"><b>${esc(s.n||'')}</b><span>${T2(`المرحلة ${N2(st)} من ${N2(Object.keys(d.stages).length)}`,`Stage ${N2(st)} of ${N2(Object.keys(d.stages).length)}`)}<i id="stn">${esc(stageNudge())}</i></span></div>`:''}<p>${esc(d.story||d.d||'')}</p><p class="xmu">${T2('اضغط على ما يلمع، وفتّش الزوايا فقد تجد أشياء مخبأة.','Tap anything that glints, and search the corners for hidden things.')}</p>${fr.length?`<div class="efr"><b>${T2('أجزاء الكود','Code parts')}</b><div dir="ltr">${fr.map(([k,z])=>`<span class="${solved(k)?'xon':''}">${solved(k)?(z.cfg&&z.cfg.fo&&R.xv[k].u!==UID?ic('lk'):esc(fragOf(k,z)||'…')):'?'}</span>`).join('')}</div></div>`:''}<div id="erl"></div><p class="esn">${T2(`حللتم ${N2(n)} من ${N2(p.length)}`,`Solved ${N2(n)} of ${N2(p.length)}`)}${d.hm?' · '+T2(`التلميحات الباقية ${N2(Math.max(0,d.hm-(R.xhu||0)))}`,`Hints left ${N2(Math.max(0,d.hm-(R.xhu||0)))}`):''}</p><div class="eb2">${d.mod?`<button class="cta alt" data-e="mark">${T2('أين أضغط؟','Where can I tap?')}</button>`:''}${D.fullscreenEnabled?`<button class="cta alt" data-e="full">${ei('full')} ${D.fullscreenElement?T2('إنهاء ملء الشاشة','Exit full screen'):T2('ملء الشاشة','Full screen')}</button>`:''}${Zq().dataset.o==='p'||isRot()?`<button class="cta alt" data-e="rot">${ei('rot')} ${isRot()?T2('بالطول','Portrait'):T2('بالعرض','Landscape')}</button>`:''}</div></div>`}
// التلميحات: حسب نظام الغرفة
function hintH(p){const d=DEF(),x=(R.xh||{})[p],re=()=>pnR();if(solved(p))return `<p class="xmu">${T2('هذا اللغز محلول.','This puzzle is solved.')}</p>`;
  if(!d.pen){if(x){const t=R.hints&&R.hints[p];if(t==null)hintText(p).then(re);return `<div class="ehs"><div class="xon"><i>${N2(1)}</i><p>${esc(t==null?'…':t)}</p></div></div>`}const l=(d.hm||0)-(R.xhu||0);if(l<=0)return `<p class="xmu">${d.hm?T2('استعملتم كل التلميحات.','You used every hint.'):T2('لا تلميحات في هذه الغرفة.','This room has no hints.')}</p>`;return `<p>${T2(`بقي لفريقك ${N2(l)} من التلميحات.`,`Your team has ${N2(l)} hints left.`)}</p><button class="cta" data-e="hb">${T2('افتح التلميح','Open the hint')} <b dir="ltr">-${mmss(d.hc||120)}</b></button>`}
  const P=d.pen,h=x||{},k=(R.xk||{})[p]||0;let nx=0;const L=[1,2,3].map(l=>{const v=h[l],t=R.hl&&R.hl[p+'/'+l];if(v){if(t==null)hintLvl(p,l).then(re);return `<div class="xon"><i>${N2(l)}</i><p>${esc(t==null?'…':t)}</p></div>`}nx=nx||l;return `<div><i>${N2(l)}</i><p>${T2(['من أين تبدؤون','كيف تفكرون','ماذا تفعلون بالضبط'][l-1],['Where to start','How to think','Exactly what to do'][l-1])}</p></div>`}).join('');const lf=nx?thrOf(nx,P)-k:0;
  return `<div class="ehs">${L}</div>${nx&&lf>0?`<p class="xmu">${T2(`يُفتح التلميح ${N2(nx)} وحده بعد ${N2(lf)} إجابات خاطئة أخرى.`,`Hint ${N2(nx)} opens by itself after ${N2(lf)} more wrong answers.`)}</p>`:''}${nx?`<button class="cta" data-e="hv" data-l="${nx}">${T2(`افتح التلميح ${N2(nx)} الآن`,`Open hint ${N2(nx)} now`)} <b dir="ltr">-${VHC[nx-1]}</b></button><p class="xmu">${T2('يخصم نقاطاً لا وقتاً.','It costs points, not time.')}</p>`:''}`}
// الورقة السرّية: كلام كل مكاتبي عن اللغز المفتوح، أو عن كل الألغاز المفتوحة
function fileH(){const d=DEF(),p=R.open,my=mySeats(),to=esc(cname(UID)),cl1=(q,hot)=>my.map(s=>{const c=R.clues&&R.clues[s]&&R.clues[s][q];if(!c||!(c.t||c.big))return '';const sh=((R.xsh||{})[q]||{})[s];return `<li class="${hot?'hot':''}">${my.length>1?`<small>${esc(seatName(s))}</small>`:''}${esc(c.t||'')}${c.big?`<b class="big" dir="ltr">${esc(c.big)}</b>`:''}${d.share&&c.t&&!sh?`<button class="shb" data-e="shc" data-p="${esc(q)}" data-s="${esc(s)}">${T2('مشاركة مع الفريق','Share with the team')}</button>`:''}</li>`}).join('');
  const st=`<p class="stp">${T2('سرّي','Secret')}</p>`,ft=`<small>${T2('هذه الورقة لا يراها غيرك. أخبر فريقك بما فيها.','Only you have this page. Tell your team what it says.')}</small>`;
  if(p){const z=d.pz[p],L=cl1(p,1),sh=ent((R.xsh||{})[p]);return `<div class="pin"><h2>${esc(z.n||'')}</h2>${L?st:''}${z.d?`<p class="pd">${esc(z.d)}</p>`:''}${z.sc?`<p class="pd">${esc(z.sc)}</p>`:''}${L?`<ol>${L}</ol>`:`<p>${T2('لا شيء في ورقتك عن هذا اللغز. اسأل فريقك.','Your page says nothing about this one. Ask your team.')}</p>`}${sh.length?`<h3>${T2('شاركها الفريق','Shared by the team')}</h3><ol>${sh.map(([s,v])=>`<li><small>${esc(seatName(s))}</small>${esc(loc(v.t||''))}</li>`).join('')}</ol>`:''}</div>${L?ft:''}`}
  const Q=ent(d.pz).filter(([k,z])=>!solved(k)&&(z.own?my.includes(z.own)&&pzOpen(k):pzOpen(k))&&clueN(k));
  return `<div class="pin"><h2>${T2('إلى ','To ')}${to}</h2>${st}${deskT(UID)?`<p class="pd">${esc(deskT(UID))}</p>`:''}${Q.length?Q.map(([k,z])=>`<h3>${esc(z.n||'')}</h3><ol>${cl1(k)}</ol>`).join(''):`<p>${T2('لا شيء جديد في ورقتك الآن.','Nothing new on your page right now.')}</p>`}</div>${ft}`}
// الشنطة: الأغراض طالعة منها
function bagH(){const M=mineI(),O=Object.keys(R.xi||{}).filter(k=>!M.includes(k)),P=R.players||{},s=M.includes(S.sel)?S.sel:'',us=Object.keys(P).filter(u=>u!==UID);S.sel=s;
  return `<div class="ebk" data-e="x"></div><div class="sat"><div class="siz">${M.length?M.map((k,i)=>`<button class="itm ${k===s?'xon':''}" data-ei="${esc(k)}" style="--r:${[-7,5,-3,8,-5][i%5]}deg" aria-label="${esc(itN(k))}">${itP(k)}</button>`).join(''):`<p>${T2('الشنطة فارغة','The bag is empty')}</p>`}</div><div class="skn"><i class="bkl"></i><b>${esc(s?itN(s):cname(UID))}</b></div><div class="sac">${s&&us.length?`<div class="giv"><span>${T2('أعطه إلى','Give it to')}</span>${us.map(u=>`<button data-gv="${esc(u)}" class="${P[u].on===false?'off':''}" aria-label="${esc(cname(u))}">${avU(u,46)}<small>${esc(cname(u))}</small></button>`).join('')}</div>`:M.length&&us.length?`<p>${T2('اضغط على غرض لتعطيه لأحد.','Tap an item to give it away.')}</p>`:''}${O.length?`<p class="oth">${O.map(k=>`<span>${esc(itN(k))} <b>${(R.xhd||{})[k]?T2('مع ','with ')+esc(cname(R.xhd[k])):T2('استُعمل','used')}</b></span>`).join('')}</p>`:''}</div></div>`}
async function giveTo(u){const k=S.sel;if(!k)return;try{await set(rr('xhd/'+k),u);SFX.tap();pnl();toast(T2(`أعطيت ${cname(u)}: ${itN(k)}`,`You gave ${cname(u)}: ${itN(k)}`))}catch(e){err(e)}}
// نافذة سؤال جوّا اللعبة
function modal(h){const m=$('#emd');if(m)m.innerHTML=`<div class="ebk" data-e="mx"></div><div class="emo0">${h}</div>`}
function mdX(){const m=$('#emd');if(m)m.innerHTML='';if(S.md){const f=S.md;S.md=null;f(false)}}
const ask=(t,x,yes,no)=>new Promise(r=>{if(S.md)S.md(false);S.md=r;modal(`<h2>${esc(t||'')}</h2><p>${esc(x)}</p><button class="cta" data-e="my">${esc(yes)}</button><button class="cta alt" data-e="mx">${esc(no||T2('رجوع','Go back'))}</button>`)});
// القصة قبل أول مشهد
const yuH=()=>{const my=deskT(UID);return `${avU(UID,58)}<p><b>${esc(cname(UID))}</b>${my?`<span>${T2('معك أوراق: ','You hold the notes of: ')}${esc(my)}</span>`:''}</p>`};
function story(){S.seen=1;const d=DEF(),k='xs_'+R.id+'_'+R.meta.x0;let was=0;try{was=sessionStorage.getItem(k)}catch(e){}if(was){if(!d.mod)enterFx();return}const z=Zq();z.dataset.ph0='story';const o=D.createElement('div');o.className='epk sty';o.innerHTML=`<div class="epb">${imH(d.img)}</div><div class="epc"><h1>${esc(rmN(R.meta.rm,d))}</h1><p class="sty0">${esc(d.intro||d.d||d.story||'')}</p><div class="yu">${yuH()}</div><button class="cta" data-e="st0">${T2('ابدؤوا البحث','Start searching')}</button></div>`;z.append(o);S.sty=()=>{try{sessionStorage.setItem(k,1)}catch(e){}SFX.door();{const u=mui();if(u)u.start()}delete z.dataset.ph0;o.classList.add('by');setTimeout(()=>o.remove(),450);if(!d.mod)enterFx()}}
// ====== النهاية ======
// الأوسمة: كل لاعب بيحسب لعبته مرة وحدة، وتجربة الأدمن لحاله ما بتنحسب
function msEnd(win,used,hn){const m=R.meta,xe=R.xe||{};if(!ISREG||!m||m.solo||!m.x0||xe.a||!(R.players||{})[UID]||(xe.t&&sNow()-xe.t>6e5)||!A.once('e'+R.id+m.x0))return;
  A.sn(win);const es=Object.values(R.xv||{}).filter(x=>x&&x.u===UID).length;A.ms({eg:1,ew:win?1:0,es,en:win&&!hn?1:0,ef:win&&used<=DEF().mins*30?1:0,ho:m.owner===UID?1:0},null,win?{['erm/'+m.rm]:true}:null,4200)}
// ====== عملات الهروب: المضيف بيكتب النتيجة مرة وحدة، وكل لاعب مسجّل بيستلم حصته ======
const payId=()=>R.id+'_'+R.meta.x0;
function payOf(u,win,T,hn){const d=DEF(),m=R.meta,p=(R.players||{})[u],x0=m.x0;if(!p||!p.rg)return null;const st=Math.max(x0,p.j||0),en=p.on===false?Math.min(T,p.off||x0):T,q=T>x0?Math.max(0,Math.min(1,(en-st)/(T-x0))):0,M=mainPz(),
  o=A.ePay({df:d.diff||2,win,left:Math.max(0,deadline()-T)/1000,tot:d.mins*60,hints:hn,sv:M.filter(([z])=>solved(z)).length,all:M.length,rep:!!((m.rp||{})[u]||p.rp)}),r5=x=>Math.round(x*q/5)*5;
  if(q<.95){o.b=r5(o.b);o.t=r5(o.t);o.h=r5(o.h);o.l=r5(o.l);o.c=o.b+o.t+o.h+o.l;o.q=q}o.rep=!!((m.rp||{})[u]||p.rp);return o}
// الرقم القياسي للغرفة: بس فوز ضمن الوقت، ولا حدا من الفريق لعب نفس النسخة قبل
const recOk=()=>{const m=R.meta||{},P=R.players||{};return (R.xe||{}).w===true&&m.xt!==NOT&&!m.solo&&Object.keys(P).length>1&&!Object.keys(P).some(u=>P[u].rp||(m.rp||{})[u])};
async function recW(id,T){const rm=R.meta.rm,w=(R.xe||{}).w===true,f=await recF(id,T);
  // عدّاد الغرفة العام (نسبة الهروب وأسرع وقت): escst/{غرفة}={p ألعاب، w هروب، b أسرع ثواني، l آخر نتيجة انحسبت}
  for(let i=0;i<4;i++)try{const o=(await get(ref(db,'escst/'+rm))).val()||{};if(o.l===id)return;const n={...o,p:(o.p||0)+1,w:(o.w||0)+(w?1:0),l:id};if(f&&!(o.b<=f))n.b=f;await set(ref(db,'escst/'+rm),n);return}catch(e){if(i===3)console.error('escst',e);await new Promise(r=>setTimeout(r,500+Math.random()*900))}}
async function recF(id,T){if(!recOk())return 0;const m=R.meta,f=Math.max(1,Math.round((T-m.x0)/1000)),b='escr/'+m.rm+'/'+id+'/';try{await update(ref(db),{[b+'f']:f,[b+'t']:serverTimestamp(),[b+'z']:Math.min(12,Object.keys(R.players||{}).length)});return f}catch(e){console.error('escr',e);return 0}}
async function payW(win,T,hn){const m=R.meta,xe=R.xe;if(!xe||!isHost()||m.solo||xe.a||!m.x0||(xe.t&&sNow()-xe.t>6e5)||R.pyK===payId())return;const id=R.pyK=payId(),P=R.players||{},ids=Object.keys(P),p={};let rg=0;
  ids.forEach(u=>{const o=payOf(u,win,T,hn);if(P[u].rg)rg++;p[u]=Object.assign({k:1,s:0,rg:!!P[u].rg},o?{c:o.c}:null)});if(!rg)return;
  for(let i=0;;i++)try{if(/^9/.test(R.id)){/* نسخة Firebase: قاعدة النتائج بتفحص المضيف ووقت البداية والنهاية منها */if(R.id+'_'+m.x0!==id)return;await update(ref(db,'rooms/'+R.id),{'meta/state':'end','meta/x0':m.x0,'meta/solo':null,xe:{w:xe.w===true,t:serverTimestamp()}})}if((await get(ref(db,'results/'+id+'/ok'))).exists())return;await set(ref(db,'results/'+id),{t:serverTimestamp(),r:R.id,k:'normal',n:Math.max(1,Math.min(40,ids.length)),rg,ok:false,p});recW(id,T);return}catch(e){console.error('pay',e);if(i>4||!R.id||!R.meta||payId()!==id||(R.xe||{}).a)return;await new Promise(r=>setTimeout(r,1500))}}
async function payC(){const id=payId();if(!ISREG||R.pyC===id)return;R.pyC=id;R.pyV=null;const rm=R.id;
  for(let i=0;i<20;i++){try{const [a,b]=await Promise.all([get(ref(db,'results/'+id+'/p/'+UID)),get(ref(db,'users/'+UID+'/claims/'+id))]),v=a.val();if(v&&recOk())A.esMe(R.meta.rm,id);if(b.exists()){R.pyV=b.val();break}if(v){const c=v.c||0,u={['users/'+UID+'/claims/'+id]:c};if(c>0)u['users/'+UID+'/w/e']=increment(c);await update(ref(db),u);R.pyV=c;if(c>0)SFX.ok();break}}catch(e){console.error('claim',e)}
    await new Promise(r=>setTimeout(r,900));if(R.id!==rm||!R.meta||payId()!==id)return}
  if(R.id===rm&&Zq()&&R.meta&&payId()===id&&S.pyR)S.pyR()}
// صندوق المكافأة بشاشة النهاية: من وين إجت العملات
function payH(win,T,hn){const m=R.meta,xe=R.xe||{};if(m.solo||xe.a||!m.x0)return '';if(!ISREG)return `<div class="epy"><p>${T2('سجّل حسابك لتكسب عملات من كل غرفة.','Sign up to earn coins from every room.')}</p></div>`;
  if(OT()){const c=R.pyC===payId()&&R.pyV||0;return `<div class="epy ${c?'xon':''}">${c?`<b>${A.cnI}<bdi dir="ltr">+${N2(c)}</bdi></b><small>${T2('أضيفت إلى محفظتك','Added to your wallet')}</small>`:''}<p>${T2('العملات محسوبة حتى لحظة انتهاء الوقت.','Coins are counted up to the moment the clock ran out.')}</p></div>`}
  const o=payOf(UID,win,T,hn);if(!o)return '';const ok=R.pyC===payId()&&R.pyV!=null,c=ok?R.pyV:o.c;if(!c)return '';
  return `<div class="epy ${ok?'xon':''}"><b>${A.cnI}<bdi dir="ltr">+${N2(c)}</bdi></b><small>${ok?T2('أضيفت إلى محفظتك','Added to your wallet'):T2('تُضاف إلى محفظتك','Adding to your wallet')}</small><div>${[[T2('الهروب','Escape'),o.b],[T2('الوقت الباقي','Time left'),o.t],[T2('بدون تلميحات','No hints'),o.h],[T2('الألغاز المحلولة','Puzzles solved'),o.l]].filter(x=>x[1]>0).map(x=>`<span>${x[0]} <bdi dir="ltr">+${N2(x[1])}</bdi></span>`).join('')}</div>${o.rep?`<p>${T2('لعبت هذه الألغاز من قبل، فالمكافأة خُمس القيمة.','You’ve played these puzzles before, so it pays a fifth.')}</p>`:o.q!=null?`<p>${T2('المكافأة بقدر الوقت الذي لعبته مع الفريق.','You’re paid for the time you played with the team.')}</p>`:''}</div>`}
// صور النهاية بتنزل قبل وقتها (آخر لغز أو آخر دقيقة ونص)
function endPre(l){const d=DEF(),k=R.id+'_'+(R.meta.x0||0);if(S.enP===k||(l>90&&mainPz().filter(([p])=>!solved(p)).length>1))return;S.enP=k;const e=d.end||{};S.enI=[...new Set([e.wi,e.li,...Object.values(e.vi||{})])].filter(Boolean).map(x=>pic(x))}
function endV(){A.lobEnd();const d=DEF(),xe=R.xe||{},win=xe.w===true||solved(d.fin),m=R.meta;if(!Zq()){shell();S.seen=1}const z=Zq(),P=R.players||{};
  const T=escT(win),used=m.x0?Math.max(0,Math.round(((win||xe.a?T:Math.min(T,deadline()))-m.x0)/1000)):0,left=Math.max(0,Math.round((deadline()-T)/1000)),vr=d.vote&&R.xv&&R.xv[d.vote],ed=d.end||{},src=win?(vr&&ed.vi&&ed.vi[vr.a])||ed.wi:ed.li,pt=R.xpt||0,tot=mainPz().length,sv=mainPz().filter(([p])=>solved(p)).length,hn=d.pen?Object.values(R.xh||{}).reduce((a,h)=>a+Object.keys(h||{}).length,0):R.xhu||0;
  if(!R.ended){R.ended=1;msEnd(win,used,hn);R.open=null;const s=$('#ezz');if(s)s.remove();pnl();mdX();L$('.sty,.pick,.ett').forEach(e=>e.remove());const rt=isRot();if(rt)setRot(false);z.dataset.ph='end';/* المشهد بيضل وراها لحد ما تظهر شاشة النهاية، حتى ما يبين سواد بينهم */{const c=$('#cam'),go=()=>{z.removeAttribute('data-fo');if(z.dataset.ph==='end')c.innerHTML=''};if(rt||calm()||!c.firstChild)go();else{z.dataset.fo='1';setTimeout(go,800)}}S.sc='';$('#emg').innerHTML='';const v=$('#evb');v.innerHTML='';win?SFX.win():SFX.lose();if(win)setTimeout(()=>A.win(),700);try{if(R.voice&&!R.meta)voiceStop()}catch(e){}}
  S.pyR=()=>{const b=$('#epy');if(b)b.innerHTML=payH(win,T,hn)};if(m.x0){payW(win,T,hn);payC()}
  const C={};const ad=(u,k)=>{if(u&&P[u]){C[u]=C[u]||{s:0,i:0,h:0};C[u][k]++}};Object.values(R.xv||{}).forEach(x=>ad(x&&x.u,'s'));Object.values(R.xi||{}).forEach(x=>ad(x&&x.u,'i'));Object.values(R.xsh||{}).forEach(o=>Object.values(o||{}).forEach(x=>ad(x&&x.u,'h')));
  const wh=u=>{const c=C[u];if(!c)return '';return c.s?T2(`حلّ ${N2(c.s)}`,`Solved ${N2(c.s)}`):c.i?T2(`وجد ${N2(c.i)}`,`Found ${N2(c.i)}`):c.h?T2(`شارك ${N2(c.h)}`,`Shared ${N2(c.h)}`):''},ids=Object.keys(P).filter(u=>P[u].on!==false||C[u]).sort((a,b)=>((C[b]||{}).s||0)-((C[a]||{}).s||0)),sc=OT()?null:scoreOf(win,left),h=isHost(),ot=OT(),dg=mmss(used),tx=win?(vr&&ed.v&&ed.v[vr.a])||ed.w:xe.a?T2('أنهت الإدارة هذه اللعبة.','The site team ended this game.'):ed.l;
  put($('#epn'),`<div class="een ${win?'xw':'xx'}"><div class="eei"><div class="eim">${imH(src||d.img,'decoding="sync"')}</div><div class="eec"><h1>${win?T2('هربتم!','You escaped!'):xe.a?T2('انتهت اللعبة','Game over'):T2('انتهى الوقت','Time’s up')}</h1><div class="dgc" dir="ltr" aria-label="${dg}">${[...dg].map((c,i)=>`<b style="--i:${i}" class="${c===':'?'xcl':''}">${c}</b>`).join('')}</div><p class="eot">${win&&ot?T2('أكملتم اللعبة بعد انتهاء الوقت','You finished after the clock ran out'):win?T2(`وقت الهروب، من أصل ${N2(d.mins)} دقيقة`,`Escape time, out of ${N2(d.mins)} minutes`):T2(`حللتم ${N2(sv)} من ${N2(tot)}`,`You solved ${N2(sv)} of ${N2(tot)}`)}</p>${pt||hn||win?`<p class="esn">${[win&&!ot?T2('الوقت الباقي ','Time left ')+`<bdi dir="ltr">${mmss(left)}</bdi>`:'',pt?T2('خصم الأخطاء ','Mistakes cost ')+`<bdi dir="ltr">${mmss(pt)}</bdi>`:'',hn?T2(`التلميحات ${N2(hn)}`,`Hints ${N2(hn)}`):''].filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</p>`:''}<div id="epy">${payH(win,T,hn)}</div>${tx?`<p class="etx">${esc(tx)}</p>`:''}${sc?`<div class="esc1"><b>${N2(sc.total)}</b><span>${esc(sc.rate)}</span><div>${[[T2('الألغاز','Puzzles'),sc.pz,600],[T2('الوقت','Time'),sc.tb,200],[T2('المساهمة','Teamwork'),sc.co,100],[T2('بلا تلميحات','No hints'),sc.nh,100]].map(([n,v,mx])=>`<p><span>${n}</span><i><u style="width:${v/mx*100}%"></u></i><b>${N2(v)}</b></p>`).join('')}</div></div>`:''}<div class="etr n${Math.min(6,ids.length)}">${ids.map((u,i)=>`<div style="--i:${i}"${u===UID?'':` data-e="pl" data-u="${esc(u)}" role="button" tabindex="0"`}>${avU(u,62)}<b>${esc(cname(u))}</b>${wh(u)?`<small>${wh(u)}</small>`:''}</div>`).join('')}</div>${A.pm('e')}<div class="bt2${h&&!win&&!xe.a&&!ot?' tri':''}">${h&&!win&&!xe.a&&!ot?`<button class="cta cnt" data-e="cont">${T2('أكملوا اللعبة بدون وقت','Finish it with no clock')}</button>`:''}<button class="cta alt" data-e="home">${T2('الرئيسية','Home')}</button>${h?`<button class="cta" data-e="again">${win?T2('العب مرة أخرى','Play again'):T2('جرّبوا مرة أخرى','Try again')}</button>`:`<p class="wtx">${T2('بانتظار صاحب الغرفة','Waiting for the host')}</p>`}</div>${A.rw('esc')}</div></div></div>`)}
async function cont(){if(!isHost())return;try{await update(rr(),{'meta/xt':NOT,'meta/state':'play',xe:null})}catch(e){err(e)}}
async function again(){const n=null,u={'meta/state':'lobby','meta/xt':n};['xs','xso','xv','xa','xi','xh','xhu','xvd','xvt','xw','xe','xwr','xn','xq','xk','xpp','xmr','xlp','xsh','xpx','xtp','xtc','xtl','xrp','xsp','xgo','xmv','xmt','xro','xhd','xpt','xhv','xlr','xlb','xlm','xfz','xjp'].forEach(k=>u[k]=n);try{await update(rr(),u);resetG()}catch(e){err(e)}}
// تأكيد البدء: ضغطة بالغلط ما بتبلّش اللعبة على الكل
function goAsk(solo){return new Promise(r=>{const P=R.players,on=Object.keys(P).filter(u=>P[u].on!==false);sheet(`<h2>${solo?T2('تجربة وحدك الآن؟','Try it solo now?'):T2('هل الجميع جاهز؟','Is everyone ready?')}</h2><p class="xmu">${solo?T2('تبدأ اللعبة عند كل من في الغرفة.','The game starts for everyone in the room.'):T2('يبدأ الوقت فوراً. في الغرفة الآن: ','The clock starts right away. In the room now: ')+on.map(u=>esc(pname(u))).join(T2('، ',', '))}</p><button class="cta" id="egy">${T2('نعم، ابدأ','Yes, start')}</button><button class="cta alt" data-shut>${T2('ليس بعد','Not yet')}</button>`);const b=$('#egy'),iv=setInterval(()=>{if(!b.isConnected){clearInterval(iv);r(false)}},200);b.onclick=()=>{clearInterval(iv);shut();r(true)}})}
// ====== الكبسات ======
async function act(k,b){const p=R.open;
  if(k==='rm')return roomPg(b.dataset.r);if(k==='mk')return create(b.dataset.r,b);if(k==='lv')return lvS();if(k==='lv2'){mdX();return out2()}if(k==='cz')return czA();
  if(k==='pl')return A.pl(b.dataset.u,Pl(b.dataset.u),R.id);if(k==='inv')return A.invite(invO());if(k==='shr')return A.share(invO());if(k==='cpy')return A.copy(R.id);
  if(k==='abt'){const d=DEF();return sheet(`<h2>${esc(rmN(R.meta.rm,d))}</h2><p>${esc(d.story||d.d||'')}</p><p class="xmu">${meta(d)}</p>${A.rw('esc')}${isHost()?`<button class="cta alt" data-e="chg">${T2('تغيير الغرفة','Change the room')}</button>`:''}<button class="cta" data-shut>${T2('حسناً','Got it')}</button>`)}
  if(k==='chg'){shut();try{const r=(await get(ref(db,'escpub'))).val()||{},n=Object.keys(R.players).filter(u=>Pl(u).on!==false).length,L0=ent(r).filter(([q,v])=>v&&(v.on!==false||ADM)&&(v.v||0)<=EV&&q!==R.meta.rm&&(v.maxP||4)>=n),nw=/^9/.test(R.id)?(await Promise.all(L0.map(([q])=>synced(q,sdb()).catch(()=>false)))):null,L=nw?L0.filter((x,i)=>nw[i]):L0;sheet(`<h2>${T2('تغيير الغرفة','Change the room')}</h2>${L.map(([q,v])=>{const x=loc(v);DEFS[q]={d:v};return `<button class="cta alt" data-e="chr" data-r="${esc(q)}">${esc(rmN(q,x))}<small>${meta(x)}${v.price?' · '+A.exT(q,v):''}</small></button>`}).join('')||`<p class="xmu">${T2('لا توجد غرفة أخرى تناسب عددكم.','No other room fits your group.')}</p>`}`)}catch(e){err(e)}return}
  if(k==='chr'){shut();try{const u={'meta/rm':b.dataset.r};Object.keys(R.players).forEach(x=>{if(Pl(x).ch)u['players/'+x+'/ch']=null});await update(rr(),u)}catch(e){err(e)}return}
  if(k==='qk')return send(b.dataset.v);if(k==='lch')return sheet(`<h2>${T2('الرسائل','Messages')}</h2><div class="chl" id="ecl">${chl()}</div>`);
  if(k==='ch'){if(b.getAttribute('aria-disabled'))return toast(T2('اختارها لاعب آخر.','Another player picked that one.'));SFX.tap();return set(rr('players/'+UID+'/ch'),b.dataset.k).catch(e=>err(e))}
  if(k==='go'||k==='solo'){if(S.st)return;S.st=1;b.disabled=true;let q0=0;try{const rm=R.meta.rm,d=DEF(),q0_=k==='solo'?{k:'z'}:A.exQ(rm,d),q=q0_.k!=='p'&&!await goAsk(k==='solo')?null:k==='solo'?{}:await A.exPay(rm,d,rmN(rm,d));q0=!q;if(q&&R.meta&&R.meta.rm===rm&&isHost()&&await startGame(k==='solo')&&k==='go')await A.exUse(rm,q)}finally{setTimeout(()=>{S.st=0;if(b.isConnected)b.disabled=false;if(R.meta&&R.meta.state==='lobby')draw()},q0?0:900)}return}
  if(k==='mt1')return mtStart();if(k==='mt0')return mtStop();if(k==='mtu'){MT.blk=0;mtListen&&Object.values(MT.els||{}).forEach(a=>a.play&&a.play().catch(()=>{}));if(MT.el)MT.el.play().catch(()=>{});return mtP()}if(k==='mth')return set(rr('mt/'+b.dataset.u+'/h/'+UID),b.dataset.v==='1').catch(e=>err(e));
  if(k==='home'){leave();return nav('home')}if(k==='cont')return cont();if(k==='again')return again();if(k==='st0')return S.sty&&S.sty();
  if(k==='out'){if(S.pn)return pnl();{const u=mui();if(u&&u.open()&&!R.open)return u.back()}if(R.open){const q=$('#ezz .z-dback');return q?q.click():closeSheet()}return lvS()}if(k==='x')return pnl();if(k==='mx')return mdX();if(k==='my'){const f=S.md;S.md=null;mdX();return f&&f(true)}
  if(k==='drop'){const u=mui();if(u)u.drop();return}if(k==='mark'){pnl();const u=mui();if(u)u.mark();return}
  if(k==='rot'){const on=!isRot();try{on?localStorage.removeItem('ez_norot'):localStorage.setItem('ez_norot','1')}catch(e){}S.ar=0;if(S.pn)pnl();return setRot(on)}
  if(k==='full'){pnl();try{if(D.fullscreenElement)await D.exitFullscreen();else await D.documentElement.requestFullscreen()}catch(e){}return}
  if(k==='mic'){SFX.tap();await voiceMic();if($('#ez'))dockR();return}
  if(k==='gs'){const q=b.dataset.k;if(q===R.scene||S.bz)return;SFX.tap();const z=Zq();return camIn(z.offsetWidth/2,z.offsetHeight/2,()=>{R.scene=q;play()},1)}
  if(k==='ctmin'){const c=b.parentNode,o=c.classList.toggle('min');(S.cm=S.cm||{})[p]=o;SFX.tap();return}
  if(k==='shc'){const {p:q,s}=b.dataset,c=((R.clr||{})[s]||{})[q];if(!c)return;b.disabled=true;try{await set(rr('xsh/'+q+'/'+s),{t:c.t,u:UID,at:serverTimestamp()});SFX.tap();toast(T2('شاركت الورقة مع الفريق.','Shared with your team.'))}catch(e){err(e);b.disabled=false}return}
  if(k==='hb'){const d=DEF();if(!p)return;if(!OT()&&!await ask(T2('فتح التلميح؟','Open the hint?'),T2(`يُخصم ${mmss(d.hc||120)} من وقتكم.`,`It takes ${mmss(d.hc||120)} off your clock.`),T2('نعم، افتحه','Yes, open it')))return;try{await update(rr(),{['xh/'+p]:true,xhu:(R.xhu||0)+1});SFX.tap()}catch(e){err(e)}return}
  if(k==='hv'){const l=+b.dataset.l;if(!p)return;if(!await ask(T2(`فتح التلميح ${N2(l)}؟`,`Open hint ${N2(l)}?`),T2(`يُخصم ${N2(VHC[l-1])} من نقاط الفريق.`,`It takes ${N2(VHC[l-1])} points off your score.`),T2('نعم، افتحه','Yes, open it')))return;try{await set(rr('xh/'+p+'/'+l),{u:UID,t:serverTimestamp(),v:true});SFX.tap()}catch(e){err(e)}return}
  if(k==='chat'||k==='bag'||k==='team'||k==='hint'||k==='file'){const u=mui();if(u&&!R.open){if(k==='bag'||k==='file'){if(S.pn)pnl();return k==='bag'?u.bag():u.letters()}if(k==='hint'&&u.zoomed())return u.hint()}if(k==='file'&&R.open){S.rk[R.open]=1;dockR()}return pnl(k)}}
D.addEventListener('click',e=>{const q=e.target.closest&&e.target.closest('[data-e],[data-sp],[data-ei],[data-gv]');if(!q||q.disabled)return;const d=q.dataset;if(d.sp!==undefined)return tapSpot(d.sp);if(d.ei!==undefined){S.sel=S.sel===d.ei?'':d.ei;SFX.tap();return pnR()}if(d.gv!==undefined)return giveTo(d.gv);act(d.e,q).catch(x=>console.error(x))});
export const back=()=>{if($('#emd')&&$('#emd').firstChild){mdX();return}if(S.pn){pnl();return}if(R.open){const q=$('#ezz .z-dback');if(q){q.click();return}closeSheet();return}{const u=mui();if(u&&u.open()){u.back();return}}lvS()};
export const relang=()=>{if(!R.id)return;R.clues=null;R.hints=null;R.hl=null;R.td=null;R.mm=null;R.uv=null;R.uvm=null;R.frag=null;R.sv=null;loadClues();draw()};
