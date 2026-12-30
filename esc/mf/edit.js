// 🛠️ تعديل ألغاز «مصنع الحلويات» من محرّر الغرف، ورسم الحلول بلوحة التحكم (للأدمن بس).
// هون ما في ولا حل: القيم بتنقرأ من escsec، والمولّد (gen.js) بيولّد وبيفحص بس.
// النسخة كاملة بـ pr.m (ما بيقراها أي لاعب)، واللي بيلزم الرسم باللعبة بس بـ td.v، والحلول s والدفاتر c بينحسبوا منها.
// رسم الحل = وحدة اللعب نفسها (mod.js) بغرفة وهمية محلولة، فما في أماكن منسوخة.
import * as g from './gen.js?v=1';
const VR=new URL(import.meta.url).search;
export function init(A){
  const {el,btn,mini,F,card,grid}=A,SE=['s1','s2','s3','s4'],clone=o=>JSON.parse(JSON.stringify(o)),rg=n=>[...Array(n).keys()],rnd=Math.random;
  const PUB=['mx','pf','po','ht','hv','mo','br','bo','cg','ck','bx','bt','wc','wb','dt'],KS=['mix','pipe','heat','mold','belt','claw','box','wrap','drain'],TX=[...KS,'end'];
  const NTH=['الأول','الثاني','الثالث','الرابع','الخامس'],BK=['دفتر النجمة','دفتر القلب','دفتر السمكة','دفتر الوردة'],N0=L=>L.map(x=>x[0]);
  let DZ=null;const fix=pz=>{DZ=pz},pzs=()=>DZ||(A.P&&A.P()||{}).pz||{},J=JSON.stringify;
  const dec=v=>JSON.parse(v.pr.m),pub=M=>J(Object.fromEntries(PUB.map(k=>[k,M[k]])));
  // كتابة النسخة: الحلول من جديد، ونص الدفتر بيتغيّر بس إذا تغيّر المولّد منه (اللي كتبه الأدمن بإيده بيضل)، والرسمة دايماً على قد اللغز
  const enc=(v,M,O)=>{const C=g.texts(M),P=O&&g.texts(O);v.pr={...(v.pr||{}),m:J(M)};v.td={v:pub(M)};v.s={...(v.s||{}),...g.sol(M)};v.c=v.c||{};SE.forEach((s,i)=>{const c=v.c[s]=v.c[s]||{};TX.forEach(k=>{const n=C[i][k];c[k]={t:!c[k]||!P||P[i][k].t!==n.t?n.t:c[k].t,d:n.d}})});return v};
  const make=()=>{for(;;){const M=g.gen(rnd);if(!g.check(M).length)return enc({},M)}};
  const take=(...ks)=>M=>{const N=g.gen(rnd);ks.forEach(k=>M[k]=N[k])};
  const GEN={mix:take('mx','mr','ms'),pipe:take('pf','po','pc'),heat:take('ht','hr','hv','hs'),mold:take('mo','mc'),belt:take('br','bo'),claw:take('cg','ck','cc'),box:take('bx','bn','bt'),wrap:take('wc','wr','ws','wb'),drain:take('dt','dr','ds')};
  const WHY={mix:'عدد المغارف من 1 لـ5',pipe:'النكهات الخمس لازم تكون مختلفة',heat:'كل درجة لازم تختلف عن اللي قبلها',mold:'كل صف إله شكل مختلف',belt:'لازم يضل نوعين أو ثلاثة بالسلة',claw:'المفتاح لازم يكون بهدية',box:'كل حبة بتنحط مرة وحدة',wrap:'كل زر من كبسة لثلاث',drain:'كل عجلة من طقّة لأربع'};
  const ed=fn=>{const v=A.V(),b=clone(v);try{const O=dec(v),M=clone(O);fn(M);const e=g.check(M);if(e.length)throw WHY[String(e[0])]||'ما زبط بهالقيم';enc(v,M,O)}catch(e){Object.keys(v).forEach(k=>delete v[k]);Object.assign(v,b);A.toast(typeof e==='string'?e+'. رجّعت القديم':'ما زبط بهالقيم، رجّعت القديم');console.warn(e);A.render();return}A.touch();A.render()};
  const sel=(label,val,opts,fn)=>{const w=el('label','fld');w.append(el('span','fl',label));const s=el('select');opts.forEach(([x,t])=>s.append(new Option(t,x)));s.value=String(val);s.onchange=()=>ed(M=>fn(M,+s.value));w.append(s);return w};
  const note=t=>el('p','mu',t),O=L=>L.map((t,i)=>[i,t]),R=(a,b)=>rg(b-a+1).map(i=>[i+a,String(i+a)]),swap=(a,i,x)=>{const j=a.indexOf(x);if(j>=0)a[j]=a[i];a[i]=x},newB=k=>mini('🎲 لغز جديد',()=>ed(M=>GEN[k](M)));

  /* ===== 🖼️ الحل مرسوم بوحدة اللعب نفسها ===== */
  const D1=(c,css,h)=>{const e=document.createElement('div');if(c)e.className=c;if(css)e.style.cssText=css;if(h!=null)e.innerHTML=h;return e};
  const css=()=>{if(document.getElementById('mfdr'))return;const e=document.createElement('style');e.id='mfdr';e.textContent=`.ptd{display:grid;gap:10px;margin:8px 0;max-width:680px;user-select:none}.ptd p{margin:0;font:600 15px/1.7 Cairo,system-ui,sans-serif}.pts{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:10px;background:#20130d;direction:ltr;container-type:size}.pts>svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;font-family:Cairo,system-ui,sans-serif}.mfb{display:flex;flex-wrap:wrap;align-items:center;gap:8px;direction:rtl;background:#fff1e4;color:#5a2d17;border-radius:12px;padding:10px}.ptd .mfb b{flex:1 0 100%;color:#5a2d17!important;font:700 14px Cairo,system-ui,sans-serif}.mfb i{width:58px;height:58px;display:block}`;document.head.append(e)};
  let MD=null;const mod=()=>MD||(MD=import('./mod.js'+VR).catch(e=>{MD=null;throw e}));
  const room=(M,no,xw)=>{const S=g.sol(M),Q={id:'still',meta:{x0:1},players:{A:{name:'',on:true}},xs:Object.fromEntries(SE.map(s=>[s,'A'])),xw:{s1:xw||{}},xv:Object.fromEntries(KS.filter(k=>k!==no).map(k=>[k,{u:'A',a:S[k]}])),xi:{},xhd:{},clues:{}},f=async()=>{};
    return{R:Q,UID:'A',lang:'ar',base:'',DEF:()=>({pz:pzs()}),solved:p=>!!Q.xv[p],muted:true,mySeats:()=>SE,cname:()=>'',seatName:s=>BK[SE.indexOf(s)],loc:t=>String(t).split('¦¦')[0],sNow:()=>Date.now(),deadline:()=>Date.now()+36e5,tdata:async()=>JSON.parse(pub(M)),submit:async()=>true,update:f,set:f,give:f,find:f,toast(){},badFx(){},vib(){},rr:p=>p||'',serverTimestamp:()=>Date.now()}};
  // بترسم لما توصل للشاشة بس، وبتتفضّى لما تبعد
  const view=(id,M,over,no,xw)=>{const b=D1('pts');let m=null,on=0;
    const go=async()=>{if(on)return;on=1;try{const k=await mod();if(!on)return;m=k.init(room(M,no,xw));b.replaceChildren(m.root);if(over)b.append(D1('',null,`<svg viewBox="0 0 2000 1125">${over(m._)}</svg>`).firstChild);const z=m;await z._.still(id,JSON.parse(pub(M)));if(!on)z._.kill()}catch(e){console.warn('still',e);on=0}},stop=()=>{on=0;if(m){m._.kill();m=null}};
    new IntersectionObserver(L=>L[L.length-1].isIntersecting?go():stop(),{rootMargin:'250px 0px'}).observe(b);return b};
  const pill=(x,y,t,z=44,c='#ffd45e')=>{const w=Math.max(z*1.7,String(t).length*z*.56+z*.9),h=z*1.6;return`<g><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="rgba(40,20,10,.9)" stroke="${c}" stroke-width="${z*.09}"/><text x="${x}" y="${y+z*.05}" text-anchor="middle" dominant-baseline="central" direction="rtl" font-weight="800" font-size="${z}" fill="#fff3cf">${t}</text></g>`},ring=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry||rx}" fill="none" stroke="#7dffb0" stroke-width="10"/>`;
  const box=(...k)=>{css();const b=D1('ptd');b.append(...k.filter(Boolean));return b},para=t=>{const p=document.createElement('p');p.textContent=t;return p};
  const cnd=i=>`<i style="background:url(esc/mf/cnd.webp) ${i%4*100/3}% ${(i>>2)*100}%/400% 200%"></i>`;
  const DRAW={
    mix:M=>box(view('jar',M)),
    pipe:M=>box(view('pipe',M,()=>M.pf.map((f,i)=>pill([598,785,1002,1215,1402][i],i%2?500:445,g.FLV[f][0],36,'#fff')).join('')+M.po.map((f,n)=>pill([598,785,1002,1215,1402][M.pf.indexOf(f)],240,n+1,58)).join('')),para('الأرقام الكبيرة فوق = ترتيب الصب.')),
    heat:M=>box(view('heat',M,()=>M.ht.map((t,i)=>pill(640+i*330,120,(i+1)+': '+t*10+'°',58)).join('')),para('العجلة بتسخّن لما تلف '+(M.hv>0?'لليمين':'لليسار')+'.')),
    mold:M=>box(view('mold',M)),
    belt:M=>box(D1('mfb',null,'<b>بيضل بالسلة</b>'+g.keep(M).map(cnd).join('')),D1('mfb',null,'<b>لازم ينشال</b>'+rg(8).filter(i=>!g.keep(M).includes(i)).map(cnd).join(''))),
    claw:M=>box(view('cflr',M,()=>ring(503+(M.ck%5+.5)*198.8,75+((M.ck/5|0)+.5)*194.6,96),'claw',{cx:0,cxT:1,cy:0,cyT:1}),para('المفتاح بالهدية اللي عليها دائرة خضرا.')),
    box:M=>box(view('box',M)),
    wrap:M=>box(view('wrap',M,u=>M.wb.map((k,i)=>pill(u.BTX[i],430,(k+1)+'',40)+pill(u.BTX[i],690,'×'+M.wc[k],44,'#fff')).join('')),para('الرقم فوق الزر = دوره بالترتيب، وتحته كم كبسة.')),
    drain:M=>box(view('whl',M),para('العدد والسهم فوق كل عجلة = كم طقّة ولأي جهة.'))};
  const D_=x=>Math.abs(x)+(x>0?' لليمين':' لليسار'),SOL={mix:M=>M.mx.map((n,i)=>g.JAR[i][0]+': '+n).join('، '),pipe:M=>M.po.map(f=>g.FLV[f][0]+' (أنبوب '+(M.pf.indexOf(f)+1)+')').join(' ثم '),heat:M=>M.ht.map(t=>t*10).join(' ثم '),mold:M=>M.mo.map((x,i)=>g.MET[i][0]+': '+g.SHP[x][0]).join('، '),belt:M=>'بيضل بالسلة: '+g.keep(M).map(i=>[g.CND[i>>2],g.CLR[i>>1&1],g.PTN[i&1]].map(x=>x[0]).join(' ')).join('، '),claw:M=>'الصف '+NTH[M.ck/5|0]+' من فوق، العمود '+NTH[M.ck%5]+' من اليسار',box:M=>[0,1,2].map(r=>'الصف '+NTH[r]+': '+M.bx.slice(r*3,r*3+3).map(i=>g.CHO[i][0]).join('، ')).join(' | '),wrap:M=>M.wc.map((n,i)=>g.STP[i][0]+' ×'+n).join(' ثم '),drain:M=>M.dt.map((x,i)=>g.WHL[i][0]+': '+D_(x)).join('، ')};
  const sol=(k,v)=>{try{return SOL[k]?SOL[k](dec(v)):null}catch(e){return null}},draw=(k,v)=>{try{return DRAW[k]?DRAW[k](dec(v)):null}catch(e){console.warn(e);return null}};

  /* ===== نماذج التعديل ===== */
  const chips=(L,on,fn)=>{const c=el('div','chips');L.forEach((t,i)=>c.append(btn(t,()=>fn(i),'chip'+(on(i)?' on':''))));return c};
  const FORM={
    mix(c,M){c.append(note('كم مغرفة من كل برطمان.'),grid(...M.mx.map((n,i)=>sel(g.JAR[i][0],n,R(1,5),(m,x)=>{m.mx[i]=x}))),newB('mix'))},
    pipe(c,M){c.append(el('div','fl','نكهة كل أنبوب (من اليسار)'),grid(...M.pf.map((f,i)=>sel('الأنبوب '+(i+1),f,O(N0(g.FLV)),(m,x)=>{swap(m.pf,i,x);g.clue.pipe(m)}))),el('div','fl','ترتيب الصب'),grid(...M.po.map((f,i)=>sel(NTH[i],f,O(N0(g.FLV)),(m,x)=>swap(m.po,i,x)))),newB('pipe'))},
    heat(c,M){c.append(grid(...M.ht.map((t,i)=>sel('الدرجة '+(i+1),t,rg(6).map(j=>[j+2,String((j+2)*10)]),(m,x)=>{m.ht[i]=x})),sel('العجلة بتسخّن',M.hv,[[1,'لليمين'],[-1,'لليسار']],(m,x)=>{m.hv=x})),newB('heat'))},
    mold(c,M){c.append(grid(...M.mo.map((k,i)=>sel('الصف '+g.MET[i][0],k,O(N0(g.SHP)),(m,x)=>{swap(m.mo,i,x);g.clue.mold(m)}))),newB('mold'))},
    belt(c){c.append(note('القواعد الأربعة لازم تتركّب سوا، فبتتغيّر كلها بلغز جديد.'),newB('belt'))},
    claw(c,M){c.append(grid(sel('المفتاح بالهدية',M.ck,M.cg.g.map(k=>[k,'صف '+((k/5|0)+1)+'، عمود '+(k%5+1)]),(m,x)=>{m.ck=x;g.clue.claw(m)})),newB('claw'))},
    box(c,M){c.append(note('من اليسار لليمين، والصف الأول فوق. إذا اخترت حبة موجودة، بتتبدّل معها.'),grid(...M.bx.map((k,i)=>sel('صف '+((i/3|0)+1)+'، خانة '+(i%3+1),k,O(N0(g.CHO)),(m,x)=>swap(m.bx,i,x)))),newB('box'))},
    wrap(c,M){c.append(note('عدد الكبسات، بترتيب الشغل.'),grid(...M.wc.map((n,i)=>sel(g.STP[i][0],n,R(1,3),(m,x)=>{m.wc[i]=x}))),newB('wrap'))},
    drain(c,M){c.append(grid(...M.dt.map((x,i)=>sel('العجلة '+g.WHL[i][0],x,[-4,-3,-2,-1,1,2,3,4].map(n=>[n,D_(n)]),(m,y)=>{m.dt[i]=y}))),newB('drain'))},
    end(c){c.append(note('تصويت بدون جواب صح أو غلط. بتقدر تعدّل المكتوب بالدفاتر بس.'))}};
  const OPEN=new Set();
  function tab(b){const p=A.P(),vs=A.VS(),ks=Object.keys(vs).sort((x,y)=>x-y);if(!vs[A.cv()])A.setCv('1');const cv=A.cv();css();
    if(!document.getElementById('mfcss2')){const s=el('style');s.id='mfcss2';s.textContent='.gdpz>summary{font-size:1.05rem;padding:4px 0}';document.head.append(s)}
    const ch=el('div','chips');ks.forEach(k=>ch.append(btn('نسخة '+k,()=>{A.setCv(k);A.render()},'chip'+(cv===k?' on':''))));const add=v=>{const n=String(ks.length+1);vs[n]=v;p.nv=+n;A.setCv(n);A.touch();A.render()};
    if(ks.length<20)ch.append(btn('➕ انسخ الحالية',()=>add(clone(vs[cv])),'chip'),btn('🎲 نسخة عشوائية',()=>{add(make());A.toast('✓ نسخة جديدة بألغاز كلها جديدة')},'chip'));
    if(ks.length>1)ch.append(btn('🗑️ احذف نسخة '+cv,()=>{if(!confirm('حذف نسخة '+cv+'؟'))return;const a=ks.filter(k=>k!==cv).map(k=>vs[k]);ks.forEach(k=>delete vs[k]);a.forEach((x,i)=>vs[String(i+1)]=x);p.nv=a.length;A.setCv('1');A.touch();A.render()},'chip bad'));
    b.append(card('🔀 النسخ',note('كل نسخة إلها ألغازها، واللعبة بتختار نسخة ما لعبها الفريق. غيّر أي قيمة، والحل والدفاتر بيتحدّثوا لحالهم.'),ch));
    const v=vs[cv];let M;try{M=dec(v)}catch(e){b.append(card('⚠️',note('بيانات هالنسخة ناقصة. استورد ملف الغرفة من جديد.')));return}
    const er=one(v,cv).E;if(er.length)b.append(card('⚠️ لازم تصلّح بنسخة '+cv,...er.map(t=>el('div','er','❌ '+t))));
    Object.entries(p.pz).sort((x,y)=>x[1].o-y[1].o).forEach(([k,z])=>{const e=el('details','gdpz');e.open=OPEN.has(k);e.dataset.pz=k;e.append(el('summary',null,z.o+'. '+String(z.n||'').split('¦¦')[0]));const body=el('div');let dn=0;
      const fill=()=>{if(dn)return;dn=1;const d=draw(k,v);if(d)body.append(d);if(FORM[k])FORM[k](body,M);
        if(TX.includes(k)){const L=el('details');L.open=OPEN.has('L'+k);L.ontoggle=()=>L.open?OPEN.add('L'+k):OPEN.delete('L'+k);L.append(el('summary',null,'📜 المكتوب بالدفاتر لهاللغز'));SE.forEach(s=>{const c=v.c[s]=v.c[s]||{};c[k]=c[k]||{t:''};L.append(F(A.seat(s),c[k],'t',{rows:3,on:()=>A.touch()}))});body.append(L)}body.append(F('اسم اللغز',z,'n',{ml:40}))};
      if(e.open)fill();e.ontoggle=q=>{if(q.target!==e)return;if(e.open){OPEN.add(k);fill()}else OPEN.delete(k)};e.append(body);const c=el('div','card');c.append(e);b.append(c)})}
  const nmz=k=>'«'+String((pzs()[k]||{}).n||k).split('¦¦')[0]+'»';
  function one(v,vk){const E=[],nm=k=>nmz(k)+' بنسخة '+vk+': ';let M;try{M=dec(v);if(!M.mx||!M.dt)throw 0}catch(e){return{E:['نسخة '+vk+': ناقصة البيانات (استورد ملف الغرفة من جديد)']}}
    try{g.check(M).forEach(k=>E.push(WHY[k]?nm(k)+WHY[k]:'نسخة '+vk+': '+k));const S=g.sol(M),C=g.texts(M);KS.forEach(k=>{if(String((v.s||{})[k])!==S[k])E.push(nm(k)+'الحل المحفوظ مش زي بيانات اللغز');if(SE.some((s,i)=>String((((v.c||{})[s]||{})[k]||{}).d)!==C[i][k].d))E.push(nm(k)+'رسمة الدفتر مش زي اللغز')});if((v.td||{}).v!==pub(M))E.push('نسخة '+vk+': بيانات اللعب مش زي الحل')}catch(e){console.warn(e);E.push('نسخة '+vk+': في قيمة خربانة')}
    TX.forEach(k=>SE.forEach(s=>{if(!String((((v.c||{})[s]||{})[k]||{}).t||'').trim())E.push(nm(k)+'ناقص نص «'+A.seat(s)+'»')}));return{E}}
  function checks(){const E=[],W=[],seen={};Object.entries(A.VS()).forEach(([vk,v])=>{E.push(...one(v,vk).E);KS.filter(k=>!['mold','belt','claw'].includes(k)).forEach(k=>{const q=k+'|'+(v.s||{})[k];if(seen[q])W.push(nmz(k)+': نسخة '+seen[q]+' ونسخة '+vk+' نفس الحل');else seen[q]=vk})});Object.entries(A.P().pz).forEach(([k,z])=>{if(!String(z.n||'').trim())E.push('اللغز '+k+' بدون اسم')});return{E,W}}
  return{tab,checks,sol,draw,fix,_t:{make,enc,dec,one,GEN,FORM,g,KS}}}
