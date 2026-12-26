// 🛠️ تعديل ألغاز «بيت جدي» من محرّر الغرف (escedit.html، للأدمن بس).
// هون ما في ولا حل: القيم بتنقرأ من escsec، ولما تتغيّر قيمة بينحسب الحل ونصوص الرسائل لحالهم.
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const clone=o=>JSON.parse(JSON.stringify(o)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const STATIONS=['إذاعة القدس','إذاعة عمّان','صوت العرب','إذاعة دمشق','إذاعة بغداد'],BANDS=['القصيرة','المتوسطة','الطويلة'];
const MOT=['star','tulip','diam','leaf'],MOTN={star:'نجمة',tulip:'وردة',diam:'معيّن',leaf:'ورقة شجر'};
const SYM=['⚪','△','✚','✖'],SYMN={'⚪':'⚪ دائرة','△':'△ مثلّث','✚':'✚ صليب','✖':'✖ إكس'};
const PCOL=[['حمرا','#b3121b'],['زرقا','#1d4e89'],['خضرا','#2d6a4f'],['صفرا','#d9a400']];
const COLS=[['أحمر','#a4161a'],['أزرق','#1d4e89'],['أخضر','#2d6a4f'],['أصفر','#e0b000'],['بنّي','#6f4518'],['أبيض','#f4f1e8']];
const DEC=[['خضرا','#2d6a4f'],['زرقا','#1d4e89']],MONTHS=['شباط','آذار','نيسان'],PV=[10,20,40,80],SEATS=['s1','s2','s3','s4'],WITH=['face','drawer','niche','sew','books','mirror','pipes'];
const FACT=['آخر رقم من سنة ميلاد أكبر ولد','عدد العلامات الحمرا','آخر رقم من ساعة العرس','أول رقم بقفل الدرج'];
const KEEP=['h','redDays','blueDays','red','blue','month','mstart','st','night','band','table','freq','dig','row','decoy','decoyCol','decoyAt','kids','kshow','gpa','gma','bkH','bk0','mk','wy','pv','pcol','ptarget','sf'];
const dot=i=>`<span style="display:inline-block;width:13px;height:13px;border-radius:50%;vertical-align:middle;background:${PCOL[i][1]}"></span>`;

// SHA-256 (نفس بصمة ترتيب الكتب اللي بتفحصها الغرفة)
function sha(t){const K=[],H=[],r=(x,n)=>x>>>n|x<<32-n;for(let p=2,n=0;n<64;p++){let q=2;while(q*q<=p&&p%q)q++;if(q*q>p){const f=x=>(x-Math.floor(x))*4294967296|0;if(n<8)H.push(f(Math.sqrt(p)));K.push(f(Math.cbrt(p)));n++}}
  const b=[...new TextEncoder().encode(t)],L=b.length*8;b.push(128);while(b.length%64!==56)b.push(0);for(let i=7;i>=0;i--)b.push(i>3?0:L>>>i*8&255);
  for(let o=0;o<b.length;o+=64){const w=[];for(let i=0;i<64;i++){if(i<16)w[i]=b[o+i*4]<<24|b[o+i*4+1]<<16|b[o+i*4+2]<<8|b[o+i*4+3];else{const a=w[i-15],c=w[i-2];w[i]=w[i-16]+(r(a,7)^r(a,18)^a>>>3)+w[i-7]+(r(c,17)^r(c,19)^c>>>10)|0}}
    let [a,c,d,e,f,g,h,k]=H;for(let i=0;i<64;i++){const x=k+(r(f,6)^r(f,11)^r(f,25))+(f&g^~f&h)+K[i]+w[i]|0,y=(r(a,2)^r(a,13)^r(a,22))+(a&c^a&d^c&d)|0;k=h;h=g;g=f;f=e+x|0;e=d;d=c;c=a;a=x+y|0}
    [a,c,d,e,f,g,h,k].forEach((x,i)=>H[i]=H[i]+x|0)}
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}

// ---- أدلة البراغي: 6 أشكال، وبينفحص إنها بتوصل لترتيب واحد ----
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));
const CL=[['before','قبل',1],['first','أول واحد'],['last','آخر واحد'],['notfirst','مش أول واحد'],['adj','ورا بعض',1],['notadj','مش جنب بعض',1]];
const clTxt=c=>c.raw!=null?c.raw:({before:`البرغي ${c.a} بينفكّ قبل ${c.b}.`,last:`${c.a} آخر واحد.`,notfirst:`${c.a} مش أول واحد.`,notadj:`${c.a} مش جنب ${c.b} بالترتيب.`,first:`${c.a} أول واحد.`,adj:`${c.a} و${c.b} ورا بعض.`})[c.t];
const clOk=(c,p)=>{const x=p.indexOf(c.a),y=p.indexOf(c.b);return c.t==='before'?x<y:c.t==='first'?x===0:c.t==='last'?x===3:c.t==='notfirst'?x!==0:c.t==='adj'?Math.abs(x-y)===1:c.t==='notadj'?Math.abs(x-y)!==1:true};
function clParse(t){for(const [k,,two] of CL)for(const a of SYM)for(const b of two?SYM:[null]){if(a===b)continue;const c={t:k,a,b};if(clTxt(c)===t)return c}return{raw:String(t||'')}}
const clSols=cs=>perms(SYM).filter(p=>cs.every(c=>clOk(c,p)));
function clGen(order){for(let n=0;n<40000;n++){const cs=[0,0,0,0].map(()=>{const [t,,two]=pick(CL),a=pick(SYM);return{t,a,b:two?pick(SYM.filter(x=>x!==a)):null}});
    if(cs.every(c=>clOk(c,order))&&clSols(cs).length===1&&cs.every((_,i)=>clSols(cs.filter((__,j)=>j!==i)).length>1))return cs}return null}

// ---- من القيم للحل والرسائل ----
const fMin=M=>M.redDays.length*5-M.off;
const fCode=M=>M.rule==='rev'?M.dig.slice().reverse():[M.dig[2],M.dig[0],M.dig[1]];
const fTiles=M=>{const q=(M.dir==='r'?M.row.slice().reverse():M.row).filter(x=>x!=='X');return M.rotRule==='lastFirst'?[q[3],q[0],q[1],q[2]]:[q[1],q[2],q[3],q[0]]};
function fBooks(M){const L=Array(6),r=M.gside==='r';L[3]=r?'gpa':'gma';L[2]=r?'gma':'gpa';if(M.bdir==='r'){L[5]='k0';L[4]='k1';L[1]='k2';L[0]='k3'}else{L[0]='k0';L[1]='k1';L[4]='k2';L[5]='k3'}return L}
const fFacts=M=>[(+M.kids[0].y||0)%10,M.redDays.length%10,M.h%10,M.code[0]];
const fSafe=M=>{const F=fFacts(M);return M.scr.map(x=>F[M.sf.indexOf(x)])};
function letters(M){const L={};SEATS.forEach(s=>L[s]={});const put=(k,a)=>a.forEach((t,i)=>L[SEATS[i]][k]=t);
  put('face',['وقّفت ساعة الحيط على <b>ساعة عرسنا</b>. دعوة العرس لسا بجيبة جاكيتي.','<b>الدقايق</b> = عدد الأيام المعلّم عليها بالروزنامة <b>× ٥</b>.','بس عدّ العلامات <b>الحمرا</b>، الزرقا مش إلك. (الروزنامة ما بتبيّن منيح إلا بضو النهار)',`ساعتي كانت <b>مقدّمة ${AR(M.off)} دقايق</b>، فرجّعها.`]);
  put('drawer',[`إذاعتي المفضّلة كانت <b>${M.st}</b>، وجدول الإذاعات بالجريدة اللي تحت الفرشة.`,`كنت أسمعها بس <b>${M.night?'بالليل بعد العشا':'الصبح مع القهوة'}</b>.`,`الراديو لازم يكون على الموجة <b>${BANDS[M.band]}</b>، غيرها بس وشوشة.`,M.rule==='rev'?'الأرقام اللي بتسمعها بالنشرة <b>اقلبها</b> لقفل الدرج.':'من الأرقام اللي بتسمعها بالنشرة، <b>الأخير بيصير أول</b>.']);
  put('niche',['سرّ الطاقة <b>مطرّز ببرواز جدّتك</b>، والبلاطات بالصندوق اللي عالشباك.',`اقرأ صف الرسمات اللي بنص التطريز <b>من ${M.dir==='r'?'اليمين':'الشمال'}</b>.`,`الرسمة ال<b>${M.decoyCol[0]}</b> طرّزتها جدّتك غلط، شيلها.`,M.rotRule==='lastFirst'?'<b>آخر</b> رسمة بتروح على <b>أول</b> خانة، والباقي وراها.':'<b>أول</b> رسمة بتروح على <b>آخر</b> خانة، والباقي قبلها.']);
  put('sew',M.sc.map(clTxt));
  put('books',['كتبنا على الرف الوسطاني بغرفتي: ٤ كتب لأولادنا وكتابي وكتاب جدّتكم. <b>لون كتاب كل ولد</b> مكتوب ورا صورة العيلة.','صفّوا الأولاد <b>من الكبير للصغير</b>، وسنة ميلاد كل واحد ورا الصورة.',`بلّشوا صفّ الأولاد من <b>${M.bdir==='r'?'اليمين':'الشمال'}</b>.`,`كتابي وكتاب جدّتكم <b>بالنص</b>، وكتابي هو اللي على <b>${M.gside==='r'?'اليمين':'الشمال'}</b>.`]);
  put('mirror',['مراية جدّتكم مغبّرة. امسحوها بمحرمة <b>مبلولة بمي الورد</b>، الناشفة ما بتشيل الغبرة.','الكلام على المراية انكتب من ورا الزجاج، فهو <b>مقلوب</b>: اقرأوه من <b>اليمين للشمال</b>.',`بس الحروف اللي ${M.mk==='dot'?'<b>تحتها نقطة</b>':'<b>حواليها دائرة</b>'} هي الكلمة، والباقي لعب ولاد.`,'الكلمة هي كلمة السر لآلتي الكاتبة، بس الآلة <b>بدها شريط حبر</b>، وهو بدرج المكتب.']);
  put('pipes',[0,1,2,3].map(i=>`بالقبو: المحبس اللي بطاقته <b>${PCOL[i][0]}</b> ${dot(i)} قيمته <b>${AR(M.pv[M.pcol.indexOf(i)])}</b>.`));return L}
const txt=(v,s,k)=>(((v.c||{})[s]||{})[k]||{}).t||'';

// بيقرا نسخة محفوظة ويرجّع كل القيم (اللي مش مكتوبة بالبيانات بتنعرف من الحل ومن نص الرسائل)
function dec(v){const M=clone(v.td.v),s=v.s;M.blueDays=M.blueDays||[];M.red=M.redDays.length;M.off=M.red*5-(+String(s.face).split(':')[1]||0);
  const best=(opts,fit,cells)=>{let b=null,bs=-1;opts.forEach(o=>{const T=Object.assign({},M,o);if(!fit(T))return;const n=cells(T).filter(([q,k,t])=>txt(v,q,k)===t).length;if(n>bs){b=o;bs=n}});return Object.assign(M,b||opts[0])};
  const tl=(q,k)=>T=>[[q,k,letters(Object.assign({sc:[],code:[0]},T,{sc:[{raw:''},{raw:''},{raw:''},{raw:''}]}))[q][k]]];
  best([{rule:'rev'},{rule:'rot'}],T=>fCode(T).join('')===String(s.drawer),tl('s4','drawer'));M.code=fCode(M);
  best(['r','l'].flatMap(dir=>['lastFirst','firstLast'].map(rotRule=>({dir,rotRule}))),T=>fTiles(T).join(',')===String(s.niche),T=>[...tl('s2','niche')(T),...tl('s4','niche')(T)]);
  const bk=String(s.books).split(',');M.bdir=bk[5]==='k0'?'r':'l';M.gside=bk[3]==='gpa'?'r':'l';
  M.scr=String(s.sew).split(',');M.sc=SEATS.map(q=>clParse(txt(v,q,'sew')));
  M.word=String(s.type||'');M.mpos=(M.mrow||[]).map((o,i)=>o.r?i:-1).filter(i=>i>=0);M.dw=(M.mrow||[]).filter(o=>!o.r).map(o=>o.c).join('').replace(/\?/g,'');
  M.open=String(s.pipes).split('').map(x=>x==='1');return M}
// بيكتب القيم على النسخة: البيانات والحلول والبصمة
function enc(M,v){M.red=M.redDays.length;M.blue=M.blueDays.length;M.code=fCode(M);M.freq=(M.table.find(t=>t.s===M.st)||{})[M.night?'pm':'am'];M.ptarget=M.pv.reduce((t,x,i)=>t+(M.open[i]?x:0),0);
  const bk=fBooks(M).join(','),t=v.td.v,old=String(v.s.books||'');if(M.bk0.some((x,i)=>x===bk.split(',')[i])){let p;do{p=shuf(['k0','k1','k2','k3','gpa','gma'])}while(p.some((x,i)=>x===bk.split(',')[i]));M.bk0=p}
  KEEP.forEach(k=>t[k]=clone(M[k]));let wi=0,di=0;t.mrow=Array.from({length:9},(_,i)=>M.mpos.includes(i)?{c:M.word[wi++]||'?',r:1}:{c:M.dw[di++]||'?',r:0});
  if(old!==bk||!t.hx||!t.hx.books){t.salt=[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('');t.hx={books:sha(t.salt+'|'+bk)}}
  Object.assign(v.s,{face:(M.h%12)+':'+fMin(M),drawer:M.code.join(''),niche:fTiles(M).join(','),sew:M.scr.join(','),books:bk,type:M.word,pipes:M.open.map(x=>x?1:0).join(''),safe:fSafe(M).join('')})}
// نسخة عشوائية (الكلمة بيكتبها الأدمن)
function fresh(){const M={h:1+rnd(12),off:pick([5,10,15]),month:pick(MONTHS),mstart:rnd(7),st:pick(STATIONS),night:rnd(2)===1,band:rnd(3),rule:pick(['rev','rot']),dig:[1+rnd(9),rnd(10),rnd(10)],dir:pick(['r','l']),rotRule:pick(['lastFirst','firstLast']),decoy:pick(MOT),decoyAt:rnd(5),decoyCol:pick(DEC),wy:1970+rnd(2),bdir:pick(['r','l']),gside:pick(['r','l']),kshow:shuf([0,1,2,3]),bkH:Array.from({length:6},()=>76+rnd(22)),word:'',mk:pick(['dot','ring']),pv:shuf(PV),pcol:shuf([0,1,2,3]),sf:shuf(SYM)};
  const d=shuf(Array.from({length:28},(_,i)=>i+1)),r=4+rnd(6);M.redDays=d.slice(0,r);M.blueDays=d.slice(r,r+3+rnd(4));
  const fr=new Set(),f=()=>{let x;do{x=(55+rnd(100))*10}while(fr.has(x));fr.add(x);return x};M.table=STATIONS.map(s=>({s,am:f(),pm:f()}));
  M.row=shuf(MOT);M.row.splice(M.decoyAt,0,'X');do{M.scr=shuf(SYM);M.sc=clGen(M.scr)}while(!M.sc);
  const g=shuf(['ليلى','هدى','منى','سلمى','نوال','سعاد']),c=shuf(COLS);let y=1972;M.kids=['سامي',g[0],g[1],g[2]].map((n,i)=>({n,y:i?(y+=2+rnd(3)):y,c:c[i]}));M.gpa=c[4];M.gma=c[5];
  M.bk0=fBooks(M);M.mpos=shuf([0,1,2,3,4,5,6,7,8]).slice(0,5).sort((a,b)=>a-b);M.dw=shuf([...'ABCDEFGHIKLMNOPRSTUW']).slice(0,4).join('');const o=shuf([0,1,2,3]).slice(0,2+rnd(2));M.open=[0,1,2,3].map(i=>o.includes(i));return M}

export function init(A){const {el,btn,mini,F,card,grid}=A,OPEN=new Set();let LIVE=[];
  const plain=h=>String(h||'').replace(/<span[^>]*><\/span>/g,'●').replace(/<\/?b>/g,'*').replace(/<[^>]*>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
  const rich=(t,i)=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\*([^*]+)\*/g,'<b>$1</b>').replace(/●/g,dot(i));
  const setTxt=(v,s,k,t)=>{v.c=v.c||{};v.c[s]=v.c[s]||{};v.c[s][k]={t}};
  // أي تعديل: القيم ← الحل + الرسائل (إلا الرسالة اللي كتبها الأدمن بإيده)
  function ed(fn,quiet){const v=A.V(),M=dec(v),a=letters(M),mine=[];SEATS.forEach(s=>WITH.forEach(k=>{if(txt(v,s,k)!==a[s][k])mine.push(s+k)}));fn(M);enc(M,v);const b=letters(M);SEATS.forEach(s=>WITH.forEach(k=>{if(!mine.includes(s+k))setTxt(v,s,k,b[s][k])}));A.touch();quiet?LIVE.forEach(f=>f()):A.render()}
  const sel=(label,val,opts,fn,hint)=>{const w=el('label','fld');w.append(el('span','fl',label));const s=el('select');opts.forEach(([x,t])=>s.append(new Option(t,x)));s.value=String(val);s.onchange=()=>ed(M=>fn(M,s.value));w.append(s);if(hint)w.append(el('span','fh',hint));return w};
  const inp=(label,val,fn,o={})=>{const w=el('label','fld');w.append(el('span','fl',label));const i=el('input');if(o.num){i.type='number';i.step=o.step||1}if(o.dir)i.dir=o.dir;if(o.ml)i.maxLength=o.ml;i.value=val;i.oninput=()=>{if(o.fix){const f=o.fix(i.value);if(f!==i.value)i.value=f}ed(M=>fn(M,o.num?+i.value||0:i.value),true)};w.append(i);if(o.hint)w.append(el('span','fh',o.hint));return w};
  const swap=(a,i,x)=>{const j=a.findIndex(y=>same(y,x));if(j>=0)a[j]=a[i];a[i]=x};
  const note=t=>el('p','mu',t);
  const RES={face:M=>'الساعة '+M.h+':'+String(fMin(M)).padStart(2,'0')+' ('+M.redDays.length+' علامات حمرا × 5 − '+M.off+')',drawer:M=>'القفل '+fCode(M).join('')+' · التردد '+((M.table.find(t=>t.s===M.st)||{})[M.night?'pm':'am']),niche:M=>fTiles(M).map((x,i)=>(i+1)+' '+MOTN[x]).join('، '),sew:M=>M.scr.join(' ← '),
    books:M=>'من الشمال لليمين: '+fBooks(M).map(k=>k==='gpa'?'الجد':k==='gma'?'الجدّة':M.kids[+k[1]].n).join('، '),type:M=>M.word||'—',mirror:M=>M.word||'—',pipes:M=>'العدّاد '+M.pv.reduce((t,x,i)=>t+(M.open[i]?x:0),0)+' · مفتوح: '+(M.open.map((x,i)=>x?i+1:0).filter(Boolean).join('، ')||'ولا واحد'),safe:M=>fSafe(M).join('')+' (من فوق لتحت)'};
  const HOW={gdoor:'بيفتح بالمفتاح اللي بيلاقوه.',gdrawer:'بيفتح بالمفتاح الصغير.',hatch:'لاعبين اثنين بيمسكوا الحلقتين سوا من جوالين.'};
  // الحل بكلام مفهوم للوحة التحكم (مراقبة الغرفة)
  const sol=(k,v)=>{try{return RES[k]?RES[k](dec(v)):HOW[k]||null}catch(e){return null}};

  const FORM={
    face(c,M){c.append(grid(sel('🕰️ ساعة العرس (مكتوبة بالدعوة)',M.h,Array.from({length:12},(_,i)=>[i+1,i+1]),(m,x)=>m.h=+x),sel('الساعة مقدّمة كم دقيقة',M.off,[5,10,15].map(x=>[x,x]),(m,x)=>m.off=+x),inp('سنة العرس',M.wy,(m,x)=>m.wy=x,{num:1})),
        grid(sel('شهر الروزنامة',M.month,MONTHS.map(x=>[x,x]),(m,x)=>m.month=x),sel('يوم 1 بأي خانة من السطر الأول',M.mstart,[0,1,2,3,4,5,6].map(x=>[x,x+1]),(m,x)=>m.mstart=+x)),el('div','fl','الروزنامة: اكبس على اليوم (أحمر ← أزرق ← بدون)'));
      const g=el('div','gdcal');for(let i=0;i<35;i++){const d=i-M.mstart+1;if(d<1||d>28){g.append(el('i'));continue}const r=M.redDays.includes(d),b=M.blueDays.includes(d);const q=btn(String(d),()=>ed(m=>{m.redDays=m.redDays.filter(x=>x!==d);m.blueDays=m.blueDays.filter(x=>x!==d);if(r)m.blueDays.push(d);else if(!b)m.redDays.push(d)}),r?'r':b?'b':'');g.append(q)}c.append(g)},
    drawer(c,M){c.append(grid(sel('📻 الإذاعة المفضّلة',M.st,M.table.map(t=>[t.s,t.s]),(m,x)=>m.st=x),sel('وقت الاستماع',M.night?1:0,[[0,'الصبح'],[1,'بالليل']],(m,x)=>m.night=x==='1'),sel('الموجة',M.band,BANDS.map((b,i)=>[i,b]),(m,x)=>m.band=+x)),el('div','fl','الأرقام اللي بيقولها الراديو'),
        grid(...M.dig.map((x,i)=>sel(['الأول','الثاني','الثالث'][i],x,Array.from({length:10},(_,q)=>[q,q]),(m,q)=>m.dig[i]=+q))),sel('كيف بتتحوّل لرقم القفل',M.rule,[['rev','بتنقلب'],['rot','الأخير بيصير أول']],(m,x)=>m.rule=x));
      const d=el('details');d.append(el('summary',null,'📰 جدول الترددات بالجريدة'));M.table.forEach((t,i)=>d.append(grid(el('b',null,t.s),inp('الصبح',t.am,(m,x)=>m.table[i].am=x,{num:1,step:10}),inp('بالليل',t.pm,(m,x)=>m.table[i].pm=x,{num:1,step:10}))));c.append(d)},
    niche(c,M){const real=M.row.filter(x=>x!=='X');const setRow=(m,f)=>{const r=m.row.filter(x=>x!=='X');f(r);r.splice(m.decoyAt,0,'X');m.row=r};
      c.append(el('div','fl','🧶 الرسمات بالتطريز من الشمال لليمين (بدون الغلط)'),grid(...real.map((x,i)=>sel('رسمة '+(i+1),x,MOT.map(q=>[q,MOTN[q]]),(m,q)=>setRow(m,r=>swap(r,i,q))))),
        grid(sel('الرسمة الغلط',M.decoy,MOT.map(q=>[q,MOTN[q]]),(m,x)=>m.decoy=x),sel('لونها',M.decoyCol[0],DEC.map(q=>[q[0],q[0]]),(m,x)=>m.decoyCol=DEC.find(q=>q[0]===x)),sel('مكانها من الشمال',M.decoyAt,[0,1,2,3,4].map(x=>[x,x+1]),(m,x)=>setRow(Object.assign(m,{decoyAt:+x}),()=>{}))),
        grid(sel('بينقرأ من',M.dir,[['r','اليمين'],['l','الشمال']],(m,x)=>m.dir=x),sel('التحويل',M.rotRule,[['lastFirst','آخر رسمة على أول خانة'],['firstLast','أول رسمة على آخر خانة']],(m,x)=>m.rotRule=x)))},
    sew(c,M){c.append(el('div','fl','🧵 ترتيب فك البراغي (إذا غيّرته بتتولّد أدلة جديدة)'),grid(...M.scr.map((x,i)=>sel((i+1)+'.',x,SYM.map(q=>[q,SYMN[q]]),(m,q)=>{swap(m.scr,i,q);m.sc=clGen(m.scr)}))),el('div','fl','الدليل بكل رسالة'));
      M.sc.forEach((q,i)=>{const two=(CL.find(x=>x[0]===q.t)||[])[2];c.append(grid(sel(A.seat(SEATS[i]),q.a||'',(q.raw!=null?[['','(نص كاتبه إنت)']]:[]).concat(SYM.map(s=>[s,SYMN[s]])),(m,x)=>{if(!x)return;const o=m.sc[i];m.sc[i]=o.raw!=null?{t:'notfirst',a:x,b:null}:Object.assign(o,{a:x,b:o.b===x?SYM.find(s=>s!==x):o.b})}),
        ...(q.raw!=null?[]:[sel('الشرط',q.t,CL.map(x=>[x[0],x[1]]),(m,x)=>{const t2=CL.find(y=>y[0]===x)[2],o=m.sc[i];m.sc[i]={t:x,a:o.a,b:t2?o.b||SYM.find(s=>s!==o.a):null}}),...(two?[sel('مع',q.b,SYM.filter(s=>s!==q.a).map(s=>[s,SYMN[s]]),(m,x)=>m.sc[i].b=x)]:[])])))});
      c.append(mini('🎲 أدلة ثانية لنفس الترتيب',()=>ed(m=>{m.sc=clGen(m.scr)})))},
    books(c,M){const cur=[...M.kids.map(k=>k.c),M.gpa,M.gma],col=(i)=>sel('لون الكتاب',cur[i][0],COLS.map(q=>[q[0],q[0]]),(m,x)=>{const a=[...m.kids.map(k=>k.c),m.gpa,m.gma];swap(a,i,COLS.find(q=>q[0]===x));m.kids.forEach((k,j)=>k.c=a[j]);m.gpa=a[4];m.gma=a[5]});
      c.append(note('الأولاد من الكبير للصغير (مكتوبين ورا صورة العيلة: ولد وبعده 3 بنات).'));M.kids.forEach((k,i)=>c.append(grid(inp((i+1)+'. الاسم',k.n,(m,x)=>m.kids[i].n=x,{ml:14,fix:x=>x.replace(/[<>&"]/g,'')}),inp('سنة الميلاد',k.y,(m,x)=>m.kids[i].y=x,{num:1}),col(i))));
      c.append(grid(el('b',null,'كتاب الجد'),col(4)),grid(el('b',null,'كتاب الجدّة'),col(5)),grid(sel('الأولاد بيبلّشوا من',M.bdir,[['r','اليمين'],['l','الشمال']],(m,x)=>m.bdir=x),sel('كتاب الجد بالنص على',M.gside,[['r','اليمين'],['l','الشمال']],(m,x)=>m.gside=x)),mini('🎲 خربط ترتيب الأسماء ورا الصورة',()=>ed(m=>{m.kshow=shuf(m.kshow)})))},
    mirror(c,M){const up=n=>x=>x.toUpperCase().replace(/[^A-Z]/g,'').slice(0,n);c.append(grid(inp('🪞 الكلمة (5 حروف إنجليزي)',M.word,(m,x)=>m.word=x,{dir:'ltr',ml:5,fix:up(5),hint:'هي كلمة السر للآلة الكاتبة'}),inp('حروف التمويه (4)',M.dw,(m,x)=>m.dw=x,{dir:'ltr',ml:4,fix:up(4)}),sel('علامة حروف الكلمة',M.mk,[['dot','نقطة تحت الحرف'],['ring','دائرة حوالين الحرف']],(m,x)=>m.mk=x)));
      const r=el('div','seqv');r.style.direction='rtl';const paint=()=>{const m=A.V().td.v;r.replaceChildren(...(m.mrow||[]).map(o=>{const s=el('span','pill',o.c);if(o.r)s.style.cssText='background:#e9c46a;color:#1a1206;font-weight:900';return s}))};paint();LIVE.push(paint);c.append(r,mini('🎲 وزّع الحروف من جديد',()=>ed(m=>{m.mpos=shuf([0,1,2,3,4,5,6,7,8]).slice(0,5).sort((a,b)=>a-b)})))},
    type(c){c.append(note('كلمة السر هي كلمة المراية. غيّرها من لغز المراية.'))},
    pipes(c,M){M.pv.forEach((x,i)=>{const l=el('label','chk'),k=el('input');k.type='checkbox';k.checked=M.open[i];k.onchange=()=>ed(m=>{m.open[i]=k.checked});l.append(k,document.createTextNode(' مفتوح بالحل'));c.append(grid(el('b',null,'🚰 المحبس '+(i+1)),sel('قيمته',x,PV.map(q=>[q,q]),(m,q)=>swap(m.pv,i,+q)),sel('لون بطاقته',M.pcol[i],PCOL.map((q,j)=>[j,q[0]]),(m,q)=>swap(m.pcol,i,+q)),l))})},
    safe(c,M){c.append(note('الأرقام بترتيب فك البراغي. كل علامة إلها معلومة (مكتوبة بالورقة الملفوفة):'));M.sf.forEach((x,i)=>c.append(sel(FACT[i]+' ('+fFacts(M)[i]+')',x,SYM.map(q=>[q,SYMN[q]]),(m,q)=>swap(m.sf,i,q))))}};

  function lettersEd(c,k){const d=el('details');if(OPEN.has('L'+k))d.open=true;d.ontoggle=()=>d.open?OPEN.add('L'+k):OPEN.delete('L'+k);d.append(el('summary',null,'✉️ نص الدليل بالرسائل الأربعة'),el('span','fh','النص بيتحدّث لحاله مع القيم. إذا كتبته بإيدك بيضل زي ما كتبته. الكلمة بين *نجمتين* بتطلع غامقة.'));
    SEATS.forEach((s,i)=>{const w=el('label','fld'),h=el('span','fl'),t=el('textarea');t.rows=2;const rs=mini('↺ النص التلقائي',()=>{const v=A.V(),M=dec(v);if(k==='sew'){M.sc=clGen(M.scr);SEATS.forEach((q,j)=>setTxt(v,q,k,clTxt(M.sc[j])))}else setTxt(v,s,k,letters(M)[s][k]);A.touch();A.render()});
      const paint=()=>{const v=A.V(),a=letters(dec(v))[s][k],mine=k==='sew'?clParse(txt(v,s,k)).raw!=null:txt(v,s,k)!==a;h.textContent=A.seat(s)+(mine?' · ✍️ كاتبه إنت':'');rs.style.display=mine?'':'none';if(document.activeElement!==t)t.value=plain(txt(v,s,k))};
      t.oninput=()=>{setTxt(A.V(),s,k,rich(t.value.trim(),i));A.touch();LIVE.forEach(f=>f())};paint();LIVE.push(paint);w.append(h,t);d.append(w,rs)});c.append(d)}

  function tab(b){LIVE=[];const p=A.P(),vs=A.VS(),ks=Object.keys(vs).sort((x,y)=>x-y);if(!vs[A.cv()])A.setCv('1');const cv=A.cv();
    if(!document.getElementById('gdcss')){const s=el('style');s.id='gdcss';s.textContent='.gdcal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:6px 0}.gdcal button{margin:0;height:40px;padding:0;box-shadow:none;border-radius:8px;border:1px solid var(--bd);background:rgba(0,0,0,.25);color:var(--tx);font:inherit}.gdcal .r{background:#b3121b;color:#fff}.gdcal .b{background:#1d4e89;color:#fff}.gdpz>summary{font-size:1.05rem;padding:4px 0}.gdans{color:#fde68a;font-size:.9rem;margin:2px 0 6px}';document.head.append(s)}
    const ch=el('div','chips');ks.forEach(k=>ch.append(btn('نسخة '+k,()=>{A.setCv(k);A.render()},'chip'+(cv===k?' on':''))));const add=v=>{const n=String(ks.length+1);vs[n]=v;p.nv=+n;A.setCv(n);A.touch();A.render()};
    if(ks.length<20){ch.append(btn('➕ انسخ الحالية',()=>add(clone(vs[cv])),'chip'),btn('🎲 نسخة عشوائية',()=>{const v={s:{gdoor:'-',mirror:'-',gdrawer:'-',hatch:'-'},c:{},h:{},f:{},td:{v:{}}},M=fresh();enc(M,v);const L=letters(M);SEATS.forEach(s=>WITH.forEach(k=>setTxt(v,s,k,L[s][k])));OPEN.add('mirror');add(v);A.toast('✓ نسخة جديدة: اكتب كلمة المراية')},'chip'))}
    if(ks.length>1)ch.append(btn('🗑️ احذف نسخة '+cv,()=>{if(!confirm('حذف نسخة '+cv+'؟'))return;const a=ks.filter(k=>k!==cv).map(k=>vs[k]);ks.forEach(k=>delete vs[k]);a.forEach((x,i)=>vs[String(i+1)]=x);p.nv=a.length;A.setCv('1');A.touch();A.render()},'chip bad'));
    b.append(card('🔀 النسخ',note('كل نسخة إلها أرقامها وحلولها، واللعبة بتختار نسخة ما لعبها الفريق. غيّر أي قيمة، والحل ونصوص الرسائل بيتحدّثوا لحالهم.'),ch));
    const er=el('div','chk-l'),eb=card('⚠️ لازم تصلّح بنسخة '+cv,er);const pe=()=>{const e=one(A.VS()[cv],cv).E;eb.style.display=e.length?'':'none';er.replaceChildren(...e.map(t=>el('div','er','❌ '+t)))};pe();LIVE.push(pe);b.append(eb);
    const M=dec(vs[cv]);Object.entries(p.pz).sort((x,y)=>x[1].o-y[1].o).forEach(([k,z])=>{const d=el('details','gdpz');d.open=OPEN.has(k);d.dataset.pz=k;d.ontoggle=e=>{if(e.target===d)d.open?OPEN.add(k):OPEN.delete(k)};const sm=el('summary',null,(z.e||'')+' '+z.n);d.append(sm);
      const body=el('div');if(z.t==='vote'){body.append(F('السؤال',z,'d',{rows:2}));Object.entries(z.cfg.o).forEach(([q,o])=>body.append(F(q==='keep'?'الخيار الأول':'الخيار الثاني',o,'t',{ml:60})));body.append(note('نص وصورة كل نهاية من تبويب «النهايات».'))}
      else{const a=el('div','gdans');if(RES[k]){const pa=()=>{a.textContent='🔑 الحل: '+RES[k](dec(A.V()))};pa();LIVE.push(pa);d.append(a)}if(FORM[k])FORM[k](body,M);if(HOW[k])body.append(note(HOW[k]+' ما إله أرقام تتغيّر.'));if(WITH.includes(k))lettersEd(body,k)}
      const nm=F('اسم اللغز',z,'n',{ml:30});nm.querySelector('input').addEventListener('input',()=>{sm.textContent=(z.e||'')+' '+(z.n||'')});body.append(nm);d.append(body);const c=el('div','card');c.append(d);b.append(c)})}

  function one(v,vk){const E=[],W=[],e=(k,t)=>E.push('«'+((A.P().pz[k]||{}).n||k)+'» بنسخة '+vk+': '+t),w=(k,t)=>W.push('«'+((A.P().pz[k]||{}).n||k)+'» بنسخة '+vk+': '+t);
    if(!v||!v.s||!v.td||!v.td.v){E.push('نسخة '+vk+': ناقصة البيانات (استورد ملف الغرفة من جديد)');return{E,W}}
    let M;try{M=dec(v)}catch(x){E.push('نسخة '+vk+': البيانات خربانة (استورد ملف الغرفة من جديد)');return{E,W}}
    const m=fMin(M);if(m<0||m>55)e('face','الدقايق طلعت '+m+' (لازم بين 0 و55). غيّر عدد العلامات الحمرا أو التقديم');if(!M.redDays.length||!M.blueDays.length)e('face','لازم علامة حمرا وعلامة زرقا على الأقل');
    const fr=M.table.flatMap(t=>[t.am,t.pm]);if(fr.some(x=>!(x>=550&&x<=1600&&x%10===0)))e('drawer','كل تردد لازم بين 550 و1600 وآخره صفر');if(new Set(fr).size!==fr.length)e('drawer','في تردد مكرر بالجدول');
    if(M.sc.some(c=>c.raw!=null))w('sew','في دليل كاتبه بإيدك، تأكد إنه الأدلة بتوصل لترتيب واحد');else{const q=clSols(M.sc);if(!M.sc.every(c=>clOk(c,M.scr)))e('sew','في دليل عكس الترتيب');else if(q.length!==1)e('sew','الأدلة بتوصل لـ'+q.length+' ترتيبات، لازم واحد بس')}
    if(M.kids.some(k=>!String(k.n||'').trim()))e('books','في ولد بدون اسم');if(new Set(M.kids.map(k=>k.n)).size!==4)e('books','في اسمين زي بعض');if(M.kids.some((k,i)=>!(k.y>=1900&&k.y<=2020)||i&&k.y<=M.kids[i-1].y))e('books','سنين الميلاد لازم بالترتيب من الكبير للصغير');else if(M.kids[0].y<=M.wy)w('books','أكبر ولد مولود قبل ما تخلص سنة العرس');
    if(!/^[A-Z]{5}$/.test(M.word))e('mirror','اكتب كلمة من 5 حروف إنجليزي');if(!/^[A-Z]{4}$/.test(M.dw))e('mirror','اكتب 4 حروف تمويه');
    if(!M.open.some(Boolean))e('pipes','افتح محبس واحد على الأقل');
    const a=letters(M);WITH.forEach(k=>SEATS.forEach(s=>{const t=txt(v,s,k);if(!plain(t).trim())e(k,'ناقص نص «'+A.seat(s)+'»');else if(k!=='sew'&&t!==a[s][k])w(k,'نص «'+A.seat(s)+'» كاتبه بإيدك، تأكد إنه بيطابق القيم')}));return{E,W}}
  function checks(){const E=[],W=[],seen={},p=A.P();Object.entries(A.VS()).forEach(([vk,v])=>{const r=one(v,vk);E.push(...r.E);W.push(...r.W);['face','drawer','niche','sew','type','pipes','safe'].forEach(k=>{const q=k+'|'+(v.s||{})[k];if(seen[q])W.push('«'+((p.pz[k]||{}).n||k)+'»: نسخة '+seen[q]+' ونسخة '+vk+' نفس الحل');else seen[q]=vk})});
    Object.entries(p.pz).forEach(([k,z])=>{if(!String(z.n||'').trim())E.push('اللغز '+k+' بدون اسم');if(z.t==='vote'&&(!String(z.d||'').trim()||Object.values(z.cfg.o).some(o=>!String(o.t||'').trim())))E.push('التصويت: اكتب السؤال والخيارين')});return{E,W}}
  return{tab,checks,sol,_t:{dec,enc,letters,sha,fresh,clSols,one}}}
