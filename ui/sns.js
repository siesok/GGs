// لعبة ٦ «اختبر حواسك»: الفردي (اختبار كامل، ضد الوقت، أطول سلسلة). الأسئلة بيولّدها ui/sns/eng.js.
// اللوحات: nfu (من 1000)، n60 n120 n180 nsk (سهل)، ومعها m وسط وh صعب.
// التدرّج (طلب محمد): ضد الوقت والسلسلة جولات، كل جولة سؤال من كل حاسة بنفس المستوى وبعدها المستوى بيزيد 1. الاختبار الكامل بيبدأ من 4 وبيطلع وبينزل لكل حاسة لحالها حسب جواب اللاعب.
// الحفظ والعملات والترتيب بنفس دوال الفردي القديم (A.so). الأرقام القابلة للتعديل من config/sns (A.so.cfg).
export const SNV=1;
let A,E;const T2=(a,b)=>A.T2(a,b),$=s=>document.querySelector(s),N=n=>A.N2(n),P=p=>{try{return JSON.parse(localStorage.getItem(p)||'{}')||{}}catch(e){return {}}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const TS=[60,120,180],L0=4,UP=[3,2,1,1],DN=[2,2,1,1],DF={'':1,m:4,h:7},SC=['v','e','a','m'],SCC={v:'#35a7ff',e:'#ffb52e',a:'#b98cff',m:'#3ecf8e'};
let K={m:'f',t:60,d:'',e:1,c:0};const S={on:0,id:0};
export function init(a,eng){A=a;E=eng;const v=P('gg_sns');K={m:/^[fts]$/.test(v.m)?v.m:'f',t:TS.includes(v.t)?v.t:60,d:v.d in DF?v.d:'',e:v.e===0?0:1,c:v.c?1:0};E.init({T2:(a,b)=>A.T2(a,b),ac:A.ac,calm:A.calm,muted:A.muted,tick:()=>A.sfx('tick')})}
export const on=()=>S.on?'play':'';
// ---------- الجولة محفوظة على الجهاز: تحديث الصفحة بالغلط بيرجّع لنفس المكان (طلب محمد) ----------
const KR='gg_snr',SF=['b','s','pt','lv','qa','rd','sb','ms','bag','lk','qi','Q','rem','old','t0','f','x','dn'],clr=()=>{try{sessionStorage.removeItem(KR)}catch(e){}};
// z السؤال الذي يرجع إليه، go بدأ فعلاً، ov الجولة انتهت ولم تظهر النتيجة بعد
const kp=(z,go,ov)=>{if(!S.on)return;const o={};SF.forEach(k=>o[k]=S[k]);try{sessionStorage.setItem(KR,JSON.stringify({v:A.v,u:A.uid()||'',at:Date.now(),K,S:o,z:z&&{k:z.k,l:z.l,i:z.i},go:go?1:0,ov:ov||!z?1:0,n:S.n||0}))}catch(e){}},
 tk=()=>{let D=null;try{D=JSON.parse(sessionStorage.getItem(KR)||'null')}catch(e){}clr();return D&&D.v===A.v&&D.u===(A.uid()||'')&&Date.now()-D.at<18e5&&(!D.z||E.T[D.z.k])?D:null};
function resume(D){K={...K,...D.K};const id=++S.id;Object.assign(S,D.S,{on:1,P:pool(),ah:0,err:0,cur:null,nx:null,qn:null,n:D.n+(D.go?1:0)});stage();
  if(D.ov||S.s<0)return done();const z=S.nx=mk1(D.z.k,D.z.l,D.z.i);
  // أكثر من 3 مرات بنص سؤال بادئ: السؤال محسوب خطأ، حتى ما يصير التحديث طريقة للهروب من السؤال الصعب
  if(D.go&&S.n>3){S.qn=z;S.nx=null;S.ah=1;S.nx=mkQ();S.ah=0;return end(z,{ok:false,acc:0,left:0,ms:0})}
  A.toast(T2('رجعت إلى جولتك من حيث توقفت','You’re back where you left off'));if(S.id===id)next()}
export function leave(){if(!S.on&&!S.cur)return;S.on=0;S.id++;if(S.cur)S.cur.stop();S.cur=null;A.so.dead();clr()}
export function back(){if($('#sh.xon'))A.shut();else ask()}
const ears=()=>K.e&&!A.muted(),bd=(o=K)=>o.m==='f'?'nfu':(o.m==='s'?'nsk':'n'+o.t)+o.d,dn=d=>({'':T2('سهل','Easy'),m:T2('وسط','Medium'),h:T2('صعب','Hard')})[d],
 mn=t=>({60:T2('دقيقة','1 min'),120:T2('دقيقتان','2 min'),180:T2('3 دقائق','3 min')})[t],md=m=>m==='f'?T2('الاختبار الكامل','The full test'):m==='t'?T2('ضد الوقت','Beat the clock'):T2('أطول سلسلة','Longest streak'),
 im=u=>A.dbH(u,'');
// الأنواع المتاحة لهالجولة
const pool=(m=K.m)=>{const x=A.so.cfg().x;return E.KEYS.filter(k=>{const t=E.T[k];return !x.includes(k)&&!(t.s==='a'&&!ears())&&!(t.cb&&K.c)&&!(m==='t'&&t.z)})},
 shf=L=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L};
// ---------- شاشة الاختيار ----------
export function setup(m){if(!m&&!S.on){const D=tk();if(D)return resume(D)}if(m)K.m=m;leave();
  const tile=(m,i)=>`<button data-sm="${m}" role="radio" class="sq-${m}">${im(i)}<span><b>${md(m)}</b><small></small></span></button>`,tg=(k,l,d)=>`<button type="button" class="sqt1" data-sg1="${k}" role="switch"><span><b>${l}</b><small>${d}</small></span><i></i></button>`;
  A.pg('sns',`<section class="so0 sq0"><div class="soh">${im('ui/img/m_sns.webp')}${A.backB()}${A.rwP('sns')}<div class="sox"><h1>${T2('اختبر حواسك','Test Your Senses')}</h1><p>${T2('نظرك وسمعك وذاكرتك وتقديرك في جولة واحدة','Sight, hearing, memory and judgement in one round')}</p></div></div>
<div class="sow"><div class="som sqm" role="radiogroup" aria-label="${T2('نمط اللعب','Mode')}">${tile('f','ui/img/g_sns.webp')}${tile('t','ui/img/so_t.webp')}${tile('s','ui/img/so_s.webp')}</div>
<div class="xseg wd" id="sqs">${TS.map(t=>`<button data-st="${t}">${mn(t)}</button>`).join('')}</div><div class="xseg wd" id="sqd" role="radiogroup" aria-label="${T2('مستوى البداية','Starting level')}">${Object.keys(DF).map(d=>`<button data-sd="${d}" role="radio">${dn(d)}</button>`).join('')}</div><p class="xhint" id="sqi"></p>
<button class="sor" id="sqr"><span><small>${T2('رقمك القياسي','Your best')}</small><b id="sq1">–</b></span><span><small>${T2('الأول هذا الأسبوع','This week’s leader')}</small><b id="sq2">–</b></span>${A.ic('tr')}</button>
<div class="sqo1">${tg('e',T2('أسئلة السمع','Hearing'),T2('أوقفها إذا كنت لا تستطيع تشغيل الصوت الآن','Turn off if you can’t play sound right now'))}${tg('c',T2('بدون ألوان','No colours'),T2('إذا كان تمييز الألوان صعباً عليك','If telling colours apart is hard for you'))}</div></div>
<div class="mkb"><button class="cta" id="sqg">${T2('ابدأ','Start')}</button></div></section>`,{bare:1,re:()=>setup()});
  let R0={};const T1={};let n=0;
  const top=async b=>{const m=++n,o=$('#sq2'),put=v=>{if(m===n&&o&&o.isConnected)o.innerHTML=v?`<bdi class="xnm">${A.esc(A.clean(v.n)||T2('لاعب','Player'))}</bdi> ${N(v.pts)}`:T2('لا أحد بعد','Nobody yet')};if(b in T1)return put(T1[b]);o.textContent='–';try{T1[b]=await A.so.top(b);put(T1[b])}catch(e){}};
  const draw=()=>{const b=bd();document.querySelectorAll('[data-sm]').forEach(e=>{const m=e.dataset.sm,o=m===K.m,v=R0[bd({...K,m})];e.classList.toggle('xon',o);e.setAttribute('aria-checked',o);e.querySelector('small').textContent=v?T2('رقمك ','Best ')+N(v):m==='f'?T2('16 سؤالاً، ثم بطاقة حواسك','16 questions, then your senses card'):m==='t'?T2('أجب أكثر قبل أن ينتهي','Answer all you can'):T2('أول خطأ ينهيها','One miss ends it')});
    $('#sqs').hidden=K.m!=='t';$('#sqd').hidden=K.m==='f';document.querySelectorAll('[data-sd]').forEach(e=>{const o=e.dataset.sd===K.d;e.classList.toggle('xon',o);e.setAttribute('aria-checked',o)});document.querySelectorAll('[data-st]').forEach(e=>e.classList.toggle('xon',+e.dataset.st===K.t));document.querySelectorAll('[data-sg1]').forEach(e=>{const k=e.dataset.sg1,v=k==='e'?ears():K.c;e.classList.toggle('xon',!!v);e.setAttribute('aria-checked',!!v)});
    const pn=A.so.cfg().pn;$('#sqi').textContent=K.m==='f'?ears()?T2('4 أسئلة لكل حاسة تبدأ من مستوى عادي، ثم تصعب أو تسهل حسب إجاباتك. النتيجة من 1000.','4 questions per sense. They start at an average level, then get harder or easier as you answer. Scored out of 1000.'):T2('بدون السمع ترى نتيجتك، لكنها لا تُحسب رقماً قياسياً.','Without hearing you still get a result, but it won’t count as a record.'):K.m==='t'?T2(`الوقت يمشي وأنت تجيب فقط.${pn?` كل خطأ يخصم ${N(pn)} ${pn===2?'ثانيتين':pn>10||pn===1?'ثانية':'ثوانٍ'}.`:''}`,`The clock only runs while you answer.${pn?` Each miss costs ${pn} s.`:''}`).replace('2 ثانيتين','ثانيتين').replace('1 ثانية','ثانية'):T2('سؤال من كل حاسة، ثم يرتفع المستوى. أول خطأ ينهي السلسلة.','One question per sense, then the level goes up. The first miss ends the streak.');
    $('#sq1').textContent=R0[b]?N(R0[b]):'–';top(b)};
  const keep=()=>{sv('gg_sns',K);A.sfx('click');draw()};
  document.querySelectorAll('[data-sm]').forEach(e=>e.onclick=()=>{K.m=e.dataset.sm;keep()});document.querySelectorAll('[data-st]').forEach(e=>e.onclick=()=>{K.t=+e.dataset.st;keep()});
  document.querySelectorAll('[data-sd]').forEach(e=>e.onclick=()=>{K.d=e.dataset.sd;keep()});document.querySelectorAll('[data-sg1]').forEach(e=>e.onclick=()=>{const k=e.dataset.sg1;if(k==='e'&&A.muted())return A.toast(T2('صوت الموقع متوقف. شغّله من «حسابي» أولاً.','Site sound is off. Turn it on from My account first.'));K[k]=K[k]?0:1;keep()});
  $('#sqr').onclick=()=>A.so.rank(bd());$('#sqg').onclick=()=>{A.ac();start()};draw();A.so.recs().then(r=>{R0=r;if($('.sq0'))draw()}).catch(()=>{})}
// ---------- اللعب ----------
function plan(){const L=pool();if(K.m!=='f')return null;const G=SC.map(s=>shf(L.filter(k=>E.T[k].s===s))),Q=[];for(let i=0;i<4;i++)shf(SC.map((s,j)=>[s,G[j]])).forEach(([s,g])=>{if(g.length)Q.push({k:g[i%g.length],s,i})});for(let i=1;i<Q.length;i++)if(Q[i].s===Q[i-1].s&&Q[i].i>Q[i-1].i&&Q[i+1]&&Q[i+1].i===Q[i].i)[Q[i],Q[i+1]]=[Q[i+1],Q[i]];return Q}
// جولة جديدة: نوع من كل حاسة بالدور (كيس لكل حاسة حتى تمرق كل الأنواع)، والمستوى أعلى بواحد
function rnd(){const l=Math.min(10,DF[K.d]+S.rd++);let R=shf(SC.filter(s=>S.P.some(k=>E.T[k].s===s)));if(R.length>1&&R[0]===S.lk)R.push(R.shift());S.lk=R[R.length-1];return R.map(s=>{const b=S.sb[s]=S.sb[s]&&S.sb[s].length?S.sb[s]:shf(S.P.filter(k=>E.T[k].s===s));return {k:b.shift(),l}})}
function mkQ(){let k,l,i=0;if(S.Q){const q=S.Q[S.qi+S.ah];if(!q)return null;({k,i}=q);l=Math.max(1,Math.min(10,S.lv[q.s]))}else{if(!S.bag.length)S.bag=rnd();({k,l}=S.bag.shift())}
  return mk1(k,l,i)}
function mk1(k,l,i){const t=E.T[k],q=t.mk(l,E.rng(Math.random()*2**32));const z={k,l,i,q,s:t.s};if(t.pre)z.p=Promise.resolve(t.pre(q)).catch(()=>{z.bad=1});return z}
// سطر الجولة: المستوى ورقم اللاعب
const wl=l=>T2('المستوى ','Level ')+N(l)+(S.old?T2('، رقمك ',', best ')+N(S.old):'');
async function start(){if(!await A.so.gate())return;leave();const id=++S.id,f=K.m==='f',b=f&&!ears()?'':bd(),P0=pool();if(!P0.length)return;
  const R0=await A.so.recs().catch(()=>({}));if(S.id!==id)return;
  Object.assign(S,{on:1,b,s:0,pt:{v:0,e:0,a:0,m:0},lv:{v:L0,e:L0,a:L0,m:L0},qa:{v:0,e:0,a:0,m:0},rd:0,sb:{},ms:[],P:P0,bag:[],lk:'',qi:0,ah:0,Q:plan(),rem:K.t*1000,old:b&&R0[b]||0,t0:Date.now(),f:0,x:0,err:0,cur:null,nx:null,dn:[],n:0});S.nx=mkQ();kp(S.nx);stage();
  const L=()=>S.on&&S.id===id,cd=A.ovA('cd','<span>'+N(3)+'</span>');A.sfx('cd');
  [2,1].forEach((v,i)=>setTimeout(()=>{if(L()){cd.innerHTML=`<span>${N(v)}</span>`;A.sfx('cd')}},(i+1)*700));setTimeout(()=>{cd.remove();if(!L())return;A.sfx('cdgo');S.t0=Date.now();next()},2100)}
// شاشة اللعب نفسها، للجولة الجديدة وللرجوع بعد تحديث الصفحة
function stage(){const f=!!S.Q;
  A.pg('sz',`<section class="sqz" id="sqz"><div class="sqh"><button class="back" id="sqx" aria-label="${T2('إنهاء الجولة','End the round')}">${A.ic('no')}</button><div class="sqp">${f?`<div class="sqd">${S.Q.map((q,i)=>`<i class="${S.dn[i]||''}" style="--c:${SCC[E.T[q.k].s]}"></i>`).join('')}</div>`:`<div class="sqb"><i id="sqb" style="width:${S.old?Math.min(100,S.s/S.old*100):S.s?100:0}%"></i></div>`}<small id="sqw">${f?'':wl(DF[K.d])}</small></div><b class="sqn" id="sqn">${f?N(Math.min(S.Q.length,S.qi+1))+'/'+N(S.Q.length):N(S.s)}</b></div>
<div class="sqk"><div><h2 id="sqq"></h2><p id="sqe"></p></div><div class="sqc" id="sqc"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43"/><circle id="sqa" cx="50" cy="50" r="43" stroke-dasharray="270.2"/></svg><b id="sqv"></b></div></div>${K.m==='t'?'<div class="sqy"><i id="sqy"></i></div>':''}
<div class="sqf"><div id="sqbx"></div></div><div class="sqg" id="sqg0" role="status"></div></section>`,{bare:1,re:()=>setup()});
  $('#sqx').onclick=ask}
const aft=(ms,f)=>{const id=S.id;setTimeout(()=>{if(S.on&&S.id===id)f()},ms)},say=(x,c='')=>{const e=$('#sqg0');if(e){e.className='sqg '+c;e.textContent=x}},
 clk=(l,t,hot)=>{const s=Math.ceil(l/1000),v=$('#sqv');if(!v)return;v.textContent=s>99?N(Math.floor(s/60))+':'+String(s%60).padStart(2,'0'):N(s);$('#sqa').style.strokeDashoffset=270.2*(1-Math.max(0,Math.min(1,l/t)));$('#sqc').classList.toggle('hot',hot);if(hot&&s!==S.ls&&s>0){S.ls=s;A.sfx(s<=2?'tick2':'tick')}};
async function next(){const z=S.nx;if(!z)return done();S.qn=z;kp(z);if(S.Q){document.querySelectorAll('.sqd i').forEach((e,i)=>e.classList.toggle('cu',i===S.qi));$('#sqn').textContent=N(S.qi+1)+'/'+N(S.Q.length);$('#sqw').textContent=T2('المستوى ','Level ')+N(z.l)}else if(!$('#sqz').classList.contains('rec'))$('#sqw').textContent=wl(z.l)
  say('');const t=E.T[z.k],I=E.inf(z.k,z.l),bx=$('#sqbx');$('#sqq').textContent=A.t2(I.n);$('#sqe').textContent=A.t2(I.h);$('#sqz').style.setProperty('--c',SCC[t.s]);if(K.m==='t')clk(S.rem,K.t*1000,false);else clk(t.t(z.l)*1000,t.t(z.l)*1000,false);
  // ولا سؤال بيبلّش لحاله: شرح قبل كل سؤال، وبيستنى اللاعب يكبس (طلب محمد). الساعة ما بتمشي وقت الشرح
  const sn=P('gg_snk'),nw=!sn[I.k],ear=t.s==='a';{await new Promise(r=>{bx.className='';bx.innerHTML=`<div class="sq1"><i style="background:${SCC[t.s]}">${T2(...E.SEC[t.s])}</i><h3>${A.esc(A.t2(I.n))}</h3><p>${A.esc(A.t2(I.h))}</p><button class="cta" id="sq1g">${ear?T2('اسمع الآن','Play the sound'):nw?T2('فهمت، ابدأ','Got it'):T2('ابدأ','Start')}</button></div>`;$('#sq1g').onclick=()=>{A.ac();A.sfx('click');r()}});if(!S.on||S.qn!==z)return;if(nw){sn[I.k]=1;sv('gg_snk',sn)}}
  if(z.p)await z.p;if(!S.on||S.qn!==z)return;
  const bad=()=>{S.cur=null;if(++S.err>8)return quit();const o=S.P.filter(k=>!E.T[k].pic&&(!S.Q||E.T[k].s===z.s)),k=o.length?o[Math.floor(Math.random()*o.length)]:'sum',q=E.T[k].mk(z.l,E.rng(Math.random()*2**32));S.nx={k,l:z.l,i:z.i,q,s:E.T[k].s};next()};if(z.bad)return bad();
  let lt=0;S.ls=-1;live();
  S.cur=E.play(bx,{k:z.k,l:z.l,q:z.q,onErr:bad,onGo:()=>{lt=performance.now();kp(z,1)},onTick:(l,tt)=>{if(!S.on||S.qn!==z)return;if(K.m!=='t')return clk(l,tt,l<4000);const n=performance.now();S.rem-=n-lt;lt=n;if(Math.ceil(S.rem/1000)!==S.ks){S.ks=Math.ceil(S.rem/1000);kp(z,1,S.rem<=0)}const y=$('#sqy');if(y)y.style.transform=`scaleX(${Math.max(0,l/tt)})`;clk(Math.max(0,S.rem),K.t*1000,S.rem<8000);if(S.rem<=0)tout()},onEnd:r=>{if(S.on&&S.qn===z)end(z,r)}});
  S.ah=1;S.nx=mkQ();S.ah=0}
function tout(){const c=S.cur;S.cur=null;S.rem=0;if(c){c.stop();if(c.r&&c.r.show)try{c.r.show()}catch(e){}}S.qn=null;A.sfx('end');A.vib(250);say(T2('انتهى الوقت','Time’s up'),'r');aft(1200,done)}
function end(z,r){S.cur=null;const ok=r.ok;if(ok){S.s++;if(!S.f||r.ms<S.f)S.f=r.ms}else S.ms.push(z.k);
  if(S.Q){S.lv[z.s]=Math.max(0,Math.min(11,S.lv[z.s]+(ok?UP[z.i]:-DN[z.i])));if(ok)S.qa[z.s]+=Math.max(.7,r.acc)*(.7+.3*r.left)/4;S.pt[z.s]=250*(.88*S.lv[z.s]/11+.12*S.qa[z.s]);const d=document.querySelectorAll('.sqd i')[S.qi];if(d)d.classList.add(ok?'ok':'no');S.dn[S.qi]=ok?'ok':'no'}
  else{const c=$('#sqn'),o=S.old;if(ok){c.textContent=N(S.s);c.classList.remove('bmp');void c.offsetWidth;c.classList.add('bmp');$('#sqb').style.width=(o?Math.min(100,S.s/o*100):100)+'%';if(o&&S.s===o+1){$('#sqz').classList.add('rec');$('#sqw').textContent=T2('رقم قياسي جديد!','New record!');A.sfx('win')}}}
  A.sfx(ok?'gain':'bad');A.vib(ok?40:200);let pn=0;if(!ok&&K.m==='t'&&!r.to){pn=A.so.cfg().pn;S.rem-=pn*1000}
  say((ok?T2('صحيح!','Correct!'):r.to?T2('انتهى وقت السؤال','Out of time'):T2('خطأ','Wrong'))+(pn?T2(`، −${N(pn)} ث`,`, −${pn} s`):''),ok?'g':'r');if(r.tx){const e=document.createElement('span');e.innerHTML=r.tx;$('#sqg0').append(' ',e)}
  if(K.m==='t')clk(Math.max(0,S.rem),K.t*1000,false);if(K.m==='s'&&!ok||K.m==='t'&&S.rem<=0){kp(null,0,1);return K.m==='s'?aft(2200,done):aft(1500,()=>tout())}
  S.qi++;kp(S.nx);aft(ok?750:1800,next)}
const live=()=>{if(S.b&&!A.ofl())A.so.live({b:S.b,t:S.t0,s:S.Q?Math.round(pts()):S.s,o:S.old,m:S.ms.length,q:E.T[S.qn.k].n[0]+'، مستوى '+S.qn.l})},pts=()=>SC.reduce((a,k)=>a+S.pt[k],0);
function ask(){if(!S.on)return;const f=!!S.Q;A.sheet(`<h2>${T2('إنهاء الجولة؟','End the round?')}</h2><p class="xmu">${f?T2('إذا خرجت الآن لا تُحسب نتيجة الاختبار.','Leave now and this test won’t be scored.'):T2(`إذا أنهيت الآن تُحسب لك إجاباتك حتى هنا: ${N(S.s)}.`,`End now and you keep your ${S.s} so far.`)}</p><button class="cta" data-shut>${T2('متابعة اللعب','Keep playing')}</button><button class="cta alt" id="sqz1">${T2('إنهاء الجولة','End the round')}</button>`);$('#sqz1').onclick=()=>{A.shut();if(!S.on)return;if(f)return quit();S.x=1;if(S.cur)S.cur.stop();done()}}
const quit=()=>{leave();setup()};
// ---------- النتيجة ----------
function done(){if(!S.on)return;const Q=S.Q,b=S.b,s=Q?Math.min(1000,Math.round(pts()*4/new Set(Q.map(q=>E.T[q.k].s)).size)):S.s,L={m:S.ms.length,q:S.s,f:Math.round(S.f),x:S.x,d:Math.max(0,Math.min(86400,Math.round((Date.now()-S.t0)/1000)))},pf=Q?SC.filter(k=>Q.some(q=>E.T[q.k].s===k)).map(k=>[k,Math.round(S.pt[k]/2.5)]):null,o0=S.old,ms=[...new Set(S.ms)];
  S.on=0;S.cur=null;S.id++;clr();A.so.dead();A.so.ad();endPg(b,s,o0,L,pf,ms)}
const RK=s=>s>=850?T2('حواس خارقة','Superhuman senses'):s>=700?T2('حواس حادّة','Razor-sharp senses'):s>=550?T2('حواس قوية','Strong senses'):s>=400?T2('حواس يقظة','Alert senses'):T2('حواس تحتاج تدريباً','Senses in training'),
 BT={v:['عين الصقر','Hawk eye'],e:['ميزان دقيق','Perfect judge'],a:['أذن موسيقية','Musical ear'],m:['ذاكرة حديدية','Iron memory']};
function endPg(b,s,o0,L,pf,ms){const g=!A.reg(),K0={...K},best=pf&&pf.slice().sort((a,b)=>b[1]-a[1])[0];
  A.pg('sns-end',`<section class="soe sqe"><div class="bgx">${im('ui/img/m_sns.webp')}</div><div class="soc0"><p class="som0">${T2('اختبر حواسك','Test Your Senses')}${T2('، ',', ')}${md(K0.m)}${K0.m==='t'?T2('، ',', ')+mn(K0.t):''}${pf?'':T2('، ',', ')+dn(K0.d)}</p><b class="son" id="son">${N(0)}</b><p class="sol0">${pf?RK(s):T2('إجابة صحيحة','right answers')}</p><p class="sob0" id="sob0"></p><p class="sop0" id="sop0" hidden></p></div>
${pf?`<div class="sqr0">${pf.map(([k,v],i)=>`<div style="--c:${SCC[k]}"><span>${T2(...E.SEC[k])}</span><u><i style="--v:${v}%;animation-delay:${i*.12}s"></i></u><b><bdi dir="ltr">${N(v)}%</bdi></b></div>`).join('')}${best[1]>0?`<p>${T2('أقوى حواسك: ','Your strongest: ')}<b>${T2(...BT[best[0]])}</b></p>`:''}<button class="cta alt" id="sqsh">${A.ic('shr')||''}${T2('شارك بطاقة حواسك','Share your senses card')}</button></div>`:''}
<div class="soy" id="soy"></div>${!pf&&ms.length?`<p class="sqm0">${T2('أخطأت في: ','You missed: ')}${ms.slice(0,8).map(k=>A.esc(A.t2(E.T[k].n))).join(T2('، ',', '))}</p>`:''}${A.pm('e')}
<div class="mkb"><button class="cta" id="sag">${T2('جولة أخرى','Play again')}</button><button class="cta alt" id="sch">${T2('تغيير الخيارات','Change options')}</button></div></section>`,{bare:1,re:()=>setup()});
  $('#sag').onclick=()=>{A.ac();start()};$('#sch').onclick=()=>setup();if(pf)$('#sqsh').onclick=()=>card(s,pf,best);
  const nn=$('#son'),t0=performance.now(),D=A.calm()?1:pf?1100:Math.min(1100,200+s*60),st=()=>{if(!nn.isConnected)return;const p=Math.min(1,(performance.now()-t0)/D);nn.textContent=N(Math.round(s*p));if(p<1)requestAnimationFrame(st)};st();
  const y=()=>$('#soy'),one=(h,p,x='')=>{const e=y();if(e)e.innerHTML=`<div class="one"><div><b>${h}</b><span>${p}</span></div>${x}</div>`};
  if(!b){$('#sob0').textContent=T2('بدون السمع، لا تُحسب رقماً قياسياً','Played without hearing, so no record');return}
  const paint=(o,c,of)=>{const e=$('#sob0'),n=s>o;if(!e)return;e.className='sob0'+(n?' xon':'');e.innerHTML=n?A.ic('tr')+(o?T2(`رقم قياسي جديد! السابق ${N(o)}`,`New record! It was ${N(o)}`):T2('رقمك القياسي الأول','Your first record')):s===o&&s?T2('عادلت رقمك القياسي','You matched your best'):o?T2(`رقمك القياسي ${N(o)}، ينقصك ${N(o-s+1)} لكسره`,`Your best is ${N(o)}. ${N(o-s+1)} more to beat it`):T2('لا بأس، جرّب مرة أخرى','No luck this time, try again');if(n&&s){A.sfx('win');A.conf(70)}
    if(of)return one(T2('نتيجتك محفوظة على جهازك','Your result is saved on this device'),of===2?T2('عند عودة الإنترنت تُضاف عملاتك ورقمك إلى حسابك وحدها.','When you’re back online, your coins and record are added to your account.'):T2('سجّل مجاناً عند عودة الإنترنت لتكسب العملات.','Sign up free when you’re back online to earn coins.'));
    if(g){one(T2('رقمك محفوظ على هذا الجهاز فقط','Your record is only on this device'),T2('سجّل مجاناً لتكسب العملات ويظهر اسمك في الترتيب.','Sign up free to earn coins and get on the board.'),`<button class="cta" id="srg">${T2('تسجيل حسابي','Create my account')}</button>`);$('#srg').onclick=()=>A.so.reg('#sns');return}
    const p=A.so.pay(b,o,s),m=A.mul(),z=v=>A.so.cn(Math.round(v*m)),q=A.so.cfg(),rw=A.so.rw,x=pf?T2(`كل ${N(q.fd)} نقطة`,`every ${q.fd} points`):'';if(y())y().innerHTML=s?`${p.a?rw((n?T2('حتى رقمك القديم','Up to your old best'):pf?T2('نتيجتك','Your score'):T2('إجاباتك','Right answers'))+(pf?T2(`، ${x} ×`,`, ${x} ×`)+' '+N(q.o):`: ${N(p.a/q.o)} × ${N(q.o)}`),z(p.a)):''}${p.n?rw((o?T2('فوق رقمك القديم','Past your old best'):pf?T2('نتيجتك','Your score'):T2('إجاباتك','Right answers'))+(pf?T2(`، ${x} ×`,`, ${x} ×`)+' '+N(q.n):`: ${N(p.n/q.n)} × ${N(q.n)}`),z(p.n)):''}${p.r?rw(T2('رقم قياسي جديد','New record'),z(p.r)):''}<div class="rwc sum0"><span>${T2('ربحت','You earned')}</span><b>${z((p.a+p.n+p.r))}</b></div>`:''};
  let pr=A.so.save(b,s,o0,L);const go=()=>pr.then(r=>{paint(r.o,r.c,r.of);if(!g&&s&&!r.of)A.so.place(b).then(i=>{const e=$('#sop0');if(i&&e){e.hidden=false;e.innerHTML=`<button>${T2(`مركزك هذا الأسبوع: ${N(i)}`,`Your place this week: ${N(i)}`)}${A.ic('bk')}</button>`;e.firstChild.onclick=()=>A.so.rank(b)}}).catch(()=>{})}).catch(e=>{console.error(e);if(!y())return;one(T2('لم تُحفظ نتيجتك','Your result wasn’t saved'),T2('تأكد من الإنترنت ثم أعد المحاولة.','Check your connection and try again.'),`<button class="cta" id="srt">${T2('إعادة المحاولة','Try again')}</button>`);$('#srt').onclick=()=>{y().innerHTML='';pr=A.so.save(b,s,o0,L);go()}});
  if(!g&&y())y().innerHTML=`<p class="xmu" style="text-align:center">${T2('جارٍ الحفظ…','Saving…')}</p>`;go()}
// ---------- بطاقة الحواس كصورة ----------
async function card(s,pf,best){const c=document.createElement('canvas'),W=1080,H=1350,x=c.getContext('2d');c.width=W;c.height=H;const rtl=A.lang()!=='en',F=(z,w=700)=>`${w} ${z}px ${getComputedStyle(document.body).fontFamily}`;
  try{const i=new Image();i.src='ui/img/g_sns.webp';await i.decode();const k=Math.max(W/i.width,760/i.height);x.fillStyle='#111113';x.fillRect(0,0,W,H);x.drawImage(i,(W-i.width*k)/2,0,i.width*k,i.height*k)}catch(e){x.fillStyle='#111113';x.fillRect(0,0,W,H)}
  const gr=x.createLinearGradient(0,120,0,620);gr.addColorStop(0,'#11111300');gr.addColorStop(1,'#111113');x.fillStyle=gr;x.fillRect(0,0,W,620);x.fillStyle='#111113';x.fillRect(0,619,W,H-619);
  x.direction=rtl?'rtl':'ltr';const a=rtl?W-80:80,z=rtl?80:W-80,t=(v,px,py,f,col='#fff',al)=>{x.font=f;x.fillStyle=col;x.textAlign=al||'center';x.fillText(v,px,py)};
  t(A.name(),W/2,500,F(46,700));t(String(s),W/2,660,F(190,800),'#ffd873');t(RK(s)+(best[1]?T2('، ',', ')+T2(...BT[best[0]]):''),W/2,742,F(44,700));
  pf.forEach(([k,v],i)=>{const Y=830+i*100;t(T2(...E.SEC[k]),a,Y,F(36,600),'#e9e6ef',rtl?'right':'left');x.direction='ltr';t(v+'%',z,Y,F(36,800),SCC[k],rtl?'left':'right');x.direction=rtl?'rtl':'ltr';x.fillStyle='#2c2c34';x.beginPath();x.roundRect?x.roundRect(80,Y+18,W-160,18,9):x.rect(80,Y+18,W-160,18);x.fill();const w=Math.max(18,(W-160)*v/100);x.fillStyle=SCC[k];x.beginPath();const l=rtl?W-80-w:80;x.roundRect?x.roundRect(l,Y+18,w,18,9):x.rect(l,Y+18,w,18);x.fill()});
  x.direction='ltr';t('play-ggs.com',W/2,1300,F(40,700),'#b9b6c0');const tx=T2(`نتيجتي في «اختبر حواسك»: ${s} من 1000. تقدر تغلبني؟`,`I scored ${s}/1000 in Test Your Senses. Can you beat me?`)+' https://play-ggs.com/#sns';
  const bl=await new Promise(r=>c.toBlob(r,'image/png'));try{const f=new File([bl],'ggs-senses.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:tx});return}}catch(e){if(e&&e.name==='AbortError')return}
  const l=document.createElement('a');l.href=URL.createObjectURL(bl);l.download='ggs-senses.png';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),4000);A.toast(T2('حُفظت البطاقة صورة على جهازك','Saved as a picture on your device'))}
