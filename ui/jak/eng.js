// محرّك قوانين «جاكارو»: حساب بس (بدون شاشة ولا نت)، فبيستعمله اللاعب والمضيف ولاعب الكمبيوتر وفحص node بنفس الكود.
// خانات كل لاعب على الطريق (بيسه + النقاط لحد البيس الجاي، قول محمد): أربعة 19 (18 نقطة)، ستة 17 (16)، ثمانية 15 (14)، يعني 76 و102 و120. بيس اللاعب s = s*pr(np)، ومدخل بيته قبل البيس بخانتين، والبيت 4 خانات.
// مكان الكرة: -1 مستودع، 0.. على الطريق، 200..203 بالبيت. الكرات m[4×اللاعبين]: كرة i لصاحبها i>>2، فعدد اللاعبين دايماً من طول m.
// الشريك دايماً مقابلك، وكل فريق لاعبين (8 كرات): أربعة = فريقين، وستة = 3 فرق، وثمانية = 4 فرق. عدد اللاعبين جزء من القوانين R.np.
export const pr=np=>np===8?15:np===6?17:19,HOME=200,NPS=[4,6,8];
const cnt=m=>m.length>>2,len=m=>cnt(m)*pr(cnt(m)),PL={76:19,102:17,120:15};
export const RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K','JK'],SU=['s','h','d','c'];
// «ضد الكل» (R.sl، بالفردي بس): بدون شركاء، وكل لاعب فريق لحاله، وR.sl = كم كرة بيته لازم تدخل حتى يفوز (2 أو 3 أو 4). العلم بينحط من القوانين قبل أي حساب (rule)
let SL=0;export const rule=R=>{SL=R&&R.sl||0};
export const own=i=>i>>2,baseOf=(s,np)=>s*pr(np),rel=(s,p,N)=>(p-s*PL[N]+N)%N,mate=(s,np)=>SL?-1:(s+np/2)%np,team=(s,np)=>SL?s:s%(np/2),inHome=p=>p>=HOME,onTrk=p=>p>=0&&p<HOME;
// ===== القوانين =====
// كل ورقة: o تنزيل كرة، f خطوات لقدّام (لحد 2)، b خطوات لورا، sp تنقسم على كم كرة، any أي كرة على اللوح، eat بتاكل كل اللي بطريقها، sw تبديل، bn حرق ورقة ومنع من الدور (1 اللي بعدك، 2 خصم بتختاره)، w أي ورقة
// cl لون القدرة الخاصة (تبديل، حرق، أي كرة، أكل الطريق، تقسيم): 0 كل الألوان، 1 الأحمر بس، 2 الأسود بس. sa التبديل: 0 كرتي مع غيري، 1 أي كرتين
const blank=()=>({o:0,f:[],b:0,sp:0,any:0,eat:0,sw:0,sa:0,bn:0,bp:0,cl:0,w:0});
export const DEF=()=>{const C={};RK.forEach(k=>C[k]=blank());for(let n=2;n<=10;n++)C[n].f=[n];C[4].f=[];C[4].b=4;C[5].any=1;C[7].sp=2;C[10].bn=1;C[10].bp=1;
  Object.assign(C.A,{o:1,f:[1,11]});Object.assign(C.J,{f:[11],sw:1});Object.assign(C.Q,{f:[12],bn:2});Object.assign(C.K,{o:1,f:[13],eat:1});C.JK.w=1;return C};
// قوانين الطاولة: dl التوزيع (0 = قول محمد: أربعة وثمانية لاعبين 4 ثم 4 ثم 5، وستة 4 ثم 5، وبعدها بتنخلط الرزمة كاملة من جديد)، wl الجدار (0 آخر كرة بس، 1 بتتخطى وحدة وبتاكل اللي بعدها)، kw اللي بياكل طريقه بيكسر الجدار، mt أكل كرات الشريك، lp لفّة ثانية، dr كرة غيرك على باب بيتك (1 بتسكّره دايماً، 2 كرة الشريك بتنمرق، 0 ما بتمنع)، وكرتك انت بتسكّره بكل الأحوال،
// pb تحريك كرة خصم عن بيسها، st بلا حركة (0 ورقة، 1 كل الورق)، hp مساعدة الشريك بعد ما تخلص، s1 كرة على البيس من البداية، bh الرجوع من البيس لباب البيت
export const TDEF={dl:0,wl:0,kw:1,mt:1,lp:0,dr:1,pb:0,st:1,s1:0};
export const TOPT={dl:[0,1,2],wl:[0,1],kw:[0,1],mt:[0,1],lp:[0,1],dr:[0,1,2],pb:[0,1],st:[0,1],s1:[0,1]};
export const dls=(R)=>R.t.dl===1?[4]:R.t.dl===2?[5]:R.np===6?[4,5]:[4,4,5];
const it=(v,a,b,d)=>{v=Math.round(+v);return v>=a&&v<=b?v:d};
export function clean(r){const D=DEF(),C={},T={};r=r&&typeof r==='object'?r:{};const rc=r.c||{},rt=r.t||{};
  RK.forEach(k=>{const x=rc[k];if(!x||typeof x!=='object'){C[k]=D[k];return}const f=[...new Set((Array.isArray(x.f)?x.f:[]).map(n=>it(n,1,18,0)).filter(Boolean))].slice(0,2);
    const c={o:x.o?1:0,f,b:it(x.b,0,18,0),sp:it(x.sp,0,4,0),any:x.any?1:0,eat:x.eat?1:0,sw:x.sw?1:0,sa:x.sw&&x.sa?1:0,bn:it(x.bn,0,2,0),bp:x.bn&&x.bp?1:0,cl:k==='JK'?0:it(x.cl,0,2,0),w:k==='JK'&&x.w?1:0};if(c.sp===1)c.sp=0;if(!(c.sw||c.bn||c.any||c.eat||c.sp)||!(c.f.length||c.o||c.b))c.cl=0;
    C[k]=c.o||c.f.length||c.b||c.sw||c.bn||c.w?c:D[k]});
  Object.keys(TDEF).forEach(k=>T[k]=TOPT[k].includes(+rt[k])?+rt[k]:TDEF[k]);
  if(!RK.some(k=>C[k].o))C.A.o=1;if(r.sl&&T.dr===2)T.dr=1;return {c:C,t:T,np:NPS.includes(+r.np)?+r.np:4,...(r.sl?{sl:it(r.sl,2,4,2)}:{})}}
// بينحفظ بس اللي تغيّر عن الأصل
export function pack(r){r=clean(r);const D=DEF(),o={c:{},t:{}};RK.forEach(k=>{if(JSON.stringify(r.c[k])!==JSON.stringify(D[k]))o.c[k]=r.c[k]});Object.keys(TDEF).forEach(k=>{if(r.t[k]!==TDEF[k])o.t[k]=r.t[k]});if(r.np!==4)o.np=r.np;if(r.sl)o.sl=r.sl;return Object.keys(o.c).length||Object.keys(o.t).length||o.np||o.sl?JSON.stringify(o):''}
export const unpack=s=>{try{return clean(s?JSON.parse(s):{})}catch(e){return clean({})}};
// ===== الورق =====
// أربعة: 52 ورقة بدون جوكر (13 لكل واحد: 4+4+5). ستة: 52 + 2 جوكر = 54 (9 لكل واحد: 4+5). ثمانية: رزمتين كاملتين بدون جوكر = 104 (13 لكل واحد: 4+4+5)، فنفس الورقة ممكن تيجي مرتين
export function deck(rnd=Math.random,np=4){const d=[];for(let r=0;r<(np>6?2:1);r++)SU.forEach(s=>RK.forEach(k=>{if(k!=='JK')d.push(k+s)}));if(np===6)d.push('JKb','JKr');for(let i=d.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d}
export const rk=c=>c.slice(0,2)==='JK'?'JK':c.slice(0,-1),su=c=>c.slice(-1);
// ===== الحركة =====
export const start=(T,np=4)=>{const m=Array(np*4).fill(-1);if(T.s1)for(let s=0;s<np;s++)m[s*4]=baseOf(s,np);return m};
const at=(m,p)=>{for(let i=0;i<m.length;i++)if(m[i]===p)return i;return -1};
export const safe=(m,i)=>m[i]===baseOf(own(i),cnt(m));
const freeOut=(m,s)=>{let r=-1;for(let i=s*4;i<s*4+4;i++)if(m[i]===-1){r=i;break}return r};
export const homeN=(m,s)=>{let n=0;for(let i=s*4;i<s*4+4;i++)if(m[i]>=HOME)n++;return n};
export const won=m=>{const h=cnt(m)/2;if(SL){for(let s=0;s<h*2;s++)if(homeN(m,s)>=SL)return s;return -1}for(let t=0;t<h;t++)if(homeN(m,t)+homeN(m,t+h)===8)return t;return -1};
// مين بيلعب عنه: إذا كراته الأربعة بالبيت بيكمّل بكرات شريكه
export const plays=(m,s)=>!SL&&homeN(m,s)===4?mate(s,cnt(m)):s;
const at4=(m,s,j)=>{for(let i=s*4;i<s*4+4;i++)if(m[i]===HOME+j)return i;return -1};
// كرة بالخانة q جزء من جدار بالنسبة للكرة i الماشية (الماشية نفسها ما بتنحسب)
const wallAt=(m,q,i,N=len(m))=>[at(m,(q+1)%N),at(m,(q-1+N)%N)].some(x=>x>=0&&x!==i);
// خطوات كرة i بمقدار n: كل النهايات المسموحة [{to,path,eat}]. me = صاحب الكرات اللي عم تنلعب، وكرة الخصم (ورقة «أي كرة») ما بتدخل بيتها
function walk(m,i,n,{T,eat,me,back}){const N=len(m),tm=x=>team(x,cnt(m)),ENT=N-2,s=own(i),p=m[i],foe=tm(s)!==tm(me),R=[];if(p<0||n<1)return R;
  if(inHome(p)){const k=p-HOME+n,path=[];if(back||s!==me||k>3)return R;for(let j=p-HOME+1;j<=k;j++){if(at4(m,s,j)>=0)return R;path.push(HOME+j)}return [{to:HOME+k,path,eat:[]}]}
  // المشي على الطريق lim خطوات. end: الخطوة الأخيرة وقوف (مش مرور لباب البيت)
  const go=(lim,end)=>{const path=[],E=[];let run=0;for(let k=1;k<=lim;k++){const q=(p+(back?-k:k)+N)%N,x=at(m,q);path.push(q);if(x<0||x===i){run=0;continue}
      const o=own(x),pal=o!==me&&tm(o)===tm(me);
      if(safe(m,x))return null;
      if(end&&k===lim){if(o===s||o===me||pal&&!T.mt)return null;E.push(x);continue}
      run++;
      if(eat){if(o===s||o===me||pal&&!T.mt||!T.kw&&wallAt(m,q,i))return null;E.push(x);continue}
      if(o===s)return null;// ثابت: ما حدا بيقفز عن كرته (ولا جوّا بيته)
      if(wallAt(m,q,i)&&!(T.wl&&end&&run===1&&k+1===lim))return null}
    return {path,E}};
  if(!back&&!foe){const d=ENT-rel(s,p,N);if(d>=0&&n>d){const k=n-d-1,x=at(m,(s*PL[N]+ENT)%N),shut=T.dr&&!eat&&d>0&&x>=0&&(T.dr===1||tm(own(x))!==tm(me));if(k<=3&&!shut){const a=go(d,false);if(a){let ok=true;for(let j=0;j<=k&&ok;j++){if(at4(m,s,j)>=0)ok=false;a.path.push(HOME+j)}if(ok)R.push({to:HOME+k,path:a.path,eat:a.E})}}
      if(!T.lp)return R}}
  const a=go(n,true);if(a)R.push({to:a.path[n-1],path:a.path,eat:a.E});return R}
const kill=(m,L)=>L.forEach(x=>m[x]=-1);
// تنفيذ حركة على نسخة: x = {k,...}. بيرجّع اللوح الجديد
export function apply(m,x){m=m.slice();if(x.k==='o'){const p=baseOf(own(x.i),cnt(m));const y=at(m,p);if(y>=0)m[y]=-1;m[x.i]=p}else if(x.k==='s'){const t=m[x.i];m[x.i]=m[x.j];m[x.j]=t}else if(x.k==='m')x.p.forEach(q=>{kill(m,q.eat);m[q.i]=q.to});return m}
// كل حركات ورقة وحدة للاعب s. k: o تنزيل، m مشي (جزء أو أكثر)، s تبديل، b حرق
export const red=c=>/[hdr]$/.test(c);
// قدرات الورقة حسب لونها: إذا القدرة للون واحد، الثاني بيمشي عادي بس
export const pow=(R,card)=>{const c=R.c[rk(card)];return c.cl&&red(card)!==(c.cl===1)?{...c,sw:0,bn:0,any:0,eat:0,sp:0}:c};
export function movesOf(R,m,s,card,ctx={}){rule(R);const c=pow(R,card),np=cnt(m),mb=m.length,tm=x=>team(x,np),out=[],seen={};const add=x=>{const y=key(x);if(!seen[y]){seen[y]=1;out.push(x)}};
  const one=(c,as)=>{const T=R.t,me=plays(m,s),wr=as?{as}:{};
    if(c.o){const i=freeOut(m,me),y=at(m,baseOf(me,cnt(m)));if(i>=0&&!(y>=0&&(own(y)===me||tm(own(y))===tm(me)&&!T.mt)))add({k:'o',i,eat:y>=0?[y]:[],...wr})}
    const L=[];for(let i=0;i<mb;i++)if(own(i)===me||c.any&&onTrk(m[i]))L.push(i);
    const st=(i,n,back,eat)=>own(i)!==me&&safe(m,i)&&!T.pb?[]:walk(m,i,n,{T,eat,me,back});
    c.f.forEach(n=>{L.forEach(i=>st(i,n,false,c.eat).forEach(r=>add({k:'m',n,p:[{i,...r}],...wr})));if(c.sp>1)split(n,c.sp,me,c,T).forEach(x=>add({...x,...wr}))});
    if(c.b)L.forEach(i=>st(i,c.b,true,c.eat).forEach(r=>add({k:'m',n:-c.b,p:[{i,...r}],...wr})));
    if(c.sw)for(let i=0;i<mb;i++)if(onTrk(m[i])&&(own(i)===me||c.sa&&!safe(m,i)))for(let j=0;j<mb;j++)if(own(j)!==own(i)&&(own(i)===me||own(j)!==me&&j>i)&&onTrk(m[j])&&!safe(m,j))add({k:'s',i,j,...wr});
    if(c.bn&&ctx.hc){const nx=ctx.nx!==undefined?ctx.nx:(s+1)%np;(c.bn===1?[nx]:ctx.hc.map((_,x)=>x).filter(x=>tm(x)!==tm(s))).forEach(t=>{if(t!==s&&ctx.hc[t]>0&&!(ctx.sk&&ctx.sk[t]))add({k:'b',t,...(c.bp?{bp:1}:{}),...wr})})}};
  // التقسيم: نفس عدد الخطوات على كرتين (أو أكثر) من كراتك، بالترتيب
  const split=(n,mx,me,c,T)=>{const O=[],rec=(mm,left,p,used)=>{if(p.length>=2&&!left){O.push({k:'m',n,p});return}if(!left||p.length>=mx)return;
      for(let i=me*4;i<me*4+4;i++){if(used.includes(i))continue;for(let a=p.length===mx-1?left:1;a<=(p.length?left:left-1);a++)walk(mm,i,a,{T,eat:c.eat,me}).forEach(r=>{const m2=mm.slice();kill(m2,r.eat);m2[i]=r.to;rec(m2,left-a,[...p,{i,...r}],[...used,i])})}};
    rec(m,n,[],[]);return O};
  if(c.w)RK.forEach(k=>{if(k!=='JK'&&(!ctx.as||ctx.as===k))one(R.c[k],k)});else one(c);return out}
export const key=x=>x.k==='o'?'o'+(x.as||''):x.k==='s'?'s'+x.i+'.'+x.j:x.k==='b'?'b'+x.t:'m'+x.p.map(q=>q.i+'>'+q.to+(q.eat.length?'x'+q.eat.join('.'):'')).join(',');
export const moves=(R,m,s,hand,ctx)=>{const r=[];hand.forEach((c,h)=>movesOf(R,m,s,c,ctx).forEach(x=>r.push(Object.assign(x,{h}))));return r};
// ===== الدور والتوزيع =====
export function newGame(R,first,rnd){const z=()=>Array(R.np).fill(0);return {m:start(R.t,R.np),d:deck(rnd,R.np),hd:z().map(()=>[]),di:-1,dl:first,tn:first,sk:z(),pl:'',nh:0}}
// توزيعة جديدة: كل واحد بالدور بيبلّش وحدة. وإذا الورق ما بيكفي بينخلط من جديد
export function dealH(R,g,rnd){const np=R.np,L=dls(R);g.di=(g.di+1)%L.length;const n=L[g.di];if(g.d.length<n*np||L.length>1&&g.di===0)g.d=deck(rnd,np);for(let s=0;s<np;s++)g.hd[s]=g.d.splice(0,n);g.tn=(g.dl+g.nh)%np;g.nh++;g.sk=Array(np).fill(0);return n}
export const ctxOf=(g,s)=>{const hc=g.hd.map(h=>h.length);return {hc,sk:g.sk,nx:(s+1)%hc.length}};
// الدور الجاي: أول لاعب معه ورق. -1 = خلصت التوزيعة
export function next(g,from=g.tn){const np=g.hd.length;for(let k=1;k<=np;k++){const s=(from+k)%np;if(g.hd[s].length)return s}return -1}
// خطوة لعب كاملة: a = {x حركة (فيها h رقم الورقة)} أو {d رقم ورقة للرمي} أو {all:1} رمي كل الورق.
// بتغيّر g وبترجّع وصف اللي صار للعرض: s مين، c ورقة، k (o,m,s,b حركة، d رمى، f حرقها هو باختياره، a رمى كل ورقه)، sp اللي راح دورهم، dl توزيعة جديدة
export function step(R,g,a,rnd=Math.random){rule(R);const s=g.tn,h=g.hd[s];let L={s};
  if(a.x){const {h:hi,...x}=a.x,c=h.splice(hi,1)[0];L={s,c,...x};g.m=apply(g.m,x);g.pl=c;if(x.k==='b'){if(x.bp)g.sk[x.t]=2;else{const v=g.hd[x.t];L.bc=v.splice(x.pi>=0&&x.pi<v.length?x.pi:Math.floor(rnd()*v.length),1)[0];g.sk[x.t]=1}}}
  else if(a.all){L={s,k:'a',n:h.length};h.length=0}else{const c=h.splice(a.d,1)[0];L={s,c,k:g.sk[s]===2?'f':'d'};g.pl=c}
  if(g.sk[s]===2)g.sk[s]=0;g.w=won(g.m);if(g.w>=0)return L;
  let t=next(g,s);const sp=[];while(t>=0&&g.sk[t]===1){g.sk[t]=0;sp.push(t);t=next(g,t)}if(sp.length)L.sp=sp;
  if(t<0)L.dl=dealH(R,g,rnd);else g.tn=t;return L}
// شو لازم يعمل صاحب الدور: play يلعب، drop يرمي ورقة (ما عنده حركة)، all يرمي كل ورقه، fire يرمي ورقة من اختياره بدون لعب
export function must(R,g){const s=g.tn;if(g.sk[s]===2)return 'fire';return moves(R,g.m,s,g.hd[s],ctxOf(g,s)).length?'play':R.t.st?'all':'drop'}
// لعبة الكمبيوتر الكاملة لصاحب الدور
export function botAct(R,g,lvl){const s=g.tn,w=must(R,g);if(w==='all')return {all:1};if(w!=='play')return {d:junk(R,g.hd[s])};return {x:bot(R,g,s,lvl)}}
// الحركة بين اللاعب والمضيف: «ورقة:كـ:رقم» أو «ورقة:رمي»، والرقم مكانها بقائمة movesOf (نفس الترتيب عند الكل)
// وفي السحب من ورق الخصم المقلوب بينضاف رقم الورقة اللي اختارها
export const enc=(c,as,i,pi)=>i===undefined?c+':d':c+':'+(as||'-')+':'+i+(pi===undefined?'':':'+pi);
export function dec(R,g,str){const s=g.tn,[c,as,i,pi]=String(str||'').split(':'),h=g.hd[s].indexOf(c);if(h<0)return null;const w=must(R,g);if(as==='d')return w==='play'?null:w==='all'?{all:1}:{d:h};if(w!=='play')return null;
  const L=movesOf(R,g.m,s,c,{...ctxOf(g,s),as:as==='-'?undefined:as}),x=L[+i];return x?{x:{...x,h,...(x.k==='b'&&!x.bp&&/^\d$/.test(pi||'')?{pi:+pi}:{})}}:null}
// ===== لاعب الكمبيوتر =====
export const prog=(m,i)=>{const p=m[i],s=own(i);return p===-1?0:p>=HOME?92+(p-HOME)*2:p===baseOf(s,cnt(m))?14:10+rel(s,p,len(m))*76/len(m)};
function risk(m,i){// كم خصم وراها بمسافة قريبة
  const p=m[i],s=own(i),N=len(m),np=cnt(m);if(!onTrk(p)||safe(m,i))return 0;let r=0;for(let j=0;j<m.length;j++)if(team(own(j),np)!==team(s,np)&&onTrk(m[j])){const d=(p-m[j]+N)%N;if(d>0&&d<=13)r+=d===4?.5:1;if((m[j]-p+N)%N===4)r+=.7}
  for(let t=0;t<np;t++)if(team(t,np)!==team(s,np)&&p===baseOf(t,np)&&freeOut(m,t)>=0)r+=2;return r}
export function score(m,s){const np=cnt(m),fo=np>4?.5:.8;let v=0;for(let i=0;i<m.length;i++){const f=team(own(i),np)===team(s,np),x=prog(m,i),w=own(i)===s?1:.92;v+=f?x*w:-x*fo;if(f)v-=risk(m,i)*x*.09;if(m[i]>=HOME)v+=f?14:-10}return v}
export function bot(R,g,s,lvl=1){rule(R);const h=g.hd[s],c=ctxOf(g,s),L=moves(R,g.m,s,h,c);if(!L.length)return null;const base=score(g.m,s),me=plays(g.m,s),np=cnt(g.m);let best=null,bv=-1e9;
  L.forEach(x=>{const m=apply(g.m,x);let v=score(m,s)-base;const cr=pow(R,h[x.h]);if(won(m)===team(s,np))v+=1e4;if(x.k==='b')v+=5+(team(x.t,np)!==team(s,np)?3:-14);
    // الأوراق الغالية بتنوفّر لوقتها
    v-=(cr.w?16:0)+(cr.o&&x.k!=='o'?freeOut(g.m,me)>=0?12:3:0)+(cr.sw&&x.k!=='s'?2:0);if(x.k==='o')v+=6;v+=Math.random()*(lvl?2:14);if(v>bv){bv=v;best=x}});return best}
// ورقة الرمي: أقل ورقة فايدة
export function junk(R,h){let b=0,bv=1e9;h.forEach((c,i)=>{const r=R.c[rk(c)],v=(r.w?50:0)+(r.o?20:0)+(r.sw?6:0)+(r.bn?4:0)+(r.sp?5:0)+(r.b?3:0)+Math.random();if(v<bv){bv=v;b=i}});return b}
