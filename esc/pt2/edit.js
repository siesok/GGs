// 🛠️ تعديل ألغاز «الجمل الضائع» من محرّر الغرف، ورسم الحلول بلوحة التحكم (للأدمن بس).
// هون ما في ولا حل: القيم بتنقرأ من escsec، والمولّد (gen.js) بيولّد وبيفحص بس.
// النسخة كاملة بـ pr.m (ما بيقراها أي لاعب)، واللي بيلزم الرسم باللعبة بس بـ td.v، والحلول s والدفاتر c بينحسبوا منها.
// رسم الحل = وحدة اللعب نفسها (mod.js) بغرفة وهمية محلولة، فما في أماكن منسوخة.
import * as g from './gen.js?v=1';
const VR=new URL(import.meta.url).search;
export function init(A){
  const {el,btn,mini,F,card,grid}=A,SE=['s1','s2','s3','s4'],clone=o=>JSON.parse(JSON.stringify(o)),rg=n=>[...Array(n).keys()],rnd=Math.random;
  const PUB=['lan','trk','path','rug','tray','pot','col','echo','zt','st','lion','is','rope'],KS=['lamps','tracks','rug','pot','paint','echo','stones','lions','rope'],TX=[...KS,'end'];
  const NTH=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن'],BK=['دفتر النجمة','دفتر الشمس','دفتر النخلة','دفتر السمكة'],N0=L=>L.map(x=>x[0]);
  let DZ=null;const fix=pz=>{DZ=pz},pzs=()=>DZ||(A.P&&A.P()||{}).pz||{},J=JSON.stringify;
  const dec=v=>JSON.parse(v.pr.m),pub=M=>J(Object.fromEntries(PUB.map(k=>[k,M[k]])));
  // كتابة النسخة: الحلول من جديد، ونص الدفتر بيتغيّر بس إذا تغيّر المولّد منه (اللي كتبه الأدمن بإيده بيضل)، والرسمة دايماً على قد اللغز
  const enc=(v,M,O)=>{const C=g.texts(M),P=O&&g.texts(O);v.pr={...(v.pr||{}),m:J(M)};v.td={v:pub(M)};v.s={...(v.s||{}),...g.sol(M)};v.c=v.c||{};SE.forEach((s,i)=>{const c=v.c[s]=v.c[s]||{};TX.forEach(k=>{const n=C[i][k];c[k]={t:!c[k]||!P||P[i][k].t!==n.t?n.t:c[k].t,d:n.d}})});return v};
  const make=()=>{for(;;){const M=g.gen(rnd);if(!g.check(M).length)return enc({},M)}};
  const take=(...ks)=>M=>{const N=g.gen(rnd);ks.forEach(k=>M[k]=N[k])};
  const GEN={lamps:take('lan','ls'),tracks:take('path','trk'),rug:take('rug','tray','rf'),pot:take('pot','ps','pr'),paint:take('col','cs'),echo:take('echo','zt','es'),stones:take('st','ss'),lions:take('lion','rd','is'),rope:take('rope','bs')};
  const WHY={lamps:'كل لون لازم يضوي منه قنديل أو اثنين',tracks:'أثر زعتر بكل عمود لازم يكون قريب من اللي قبله',rug:'النقشات الست لازم تكون مختلفة',pot:'الرقبة لازم تكون أضيق من الفم، والبطن 4 أو 5',paint:'الألوان الأربعة لازم تكون مختلفة، واثنين منهم على الأقل بالخلط',echo:'في غلط بأعداد الصدى',stones:'كل حجر لازم يكون قريب من اللي قبله',lions:'كل أسد إله غرض مختلف',rope:'لازم 4 دقّات شدّ على الأقل'};
  const ed=fn=>{const v=A.V(),b=clone(v);try{const O=dec(v),M=clone(O);fn(M);const e=g.check(M);if(e.length)throw WHY[String(e[0])]||'ما زبط بهالقيم';enc(v,M,O)}catch(e){Object.keys(v).forEach(k=>delete v[k]);Object.assign(v,b);A.toast(typeof e==='string'?e+'. رجّعت القديم':'ما زبط بهالقيم، رجّعت القديم');console.warn(e);A.render();return}A.touch();A.render()};
  const sel=(label,val,opts,fn)=>{const w=el('label','fld');w.append(el('span','fl',label));const s=el('select');opts.forEach(([x,t])=>s.append(new Option(t,x)));s.value=String(val);s.onchange=()=>ed(M=>fn(M,+s.value));w.append(s);return w};
  const note=t=>el('p','mu',t),O=L=>L.map((t,i)=>[i,t]),R=(a,b)=>rg(b-a+1).map(i=>[i+a,String(i+a)]),swap=(a,i,x)=>{const j=a.indexOf(x);if(j>=0)a[j]=a[i];a[i]=x},newB=k=>mini('🎲 لغز جديد',()=>ed(M=>GEN[k](M)));
  // المشي: إذا تغيّرت خطوة، جيرانها بيقرّبوا منها لحالهم
  const pull=(a,i,x)=>{a[i]=x;const f=(j,d)=>{for(;a[j]!=null&&Math.abs(a[j]-a[j-d])>1;j+=d)a[j]=a[j-d]+Math.sign(a[j]-a[j-d])};f(i+1,1);f(i-1,-1)};

  /* ===== 🖼️ الحل مرسوم بوحدة اللعب نفسها ===== */
  const D1=(c,css,h)=>{const e=document.createElement('div');if(c)e.className=c;if(css)e.style.cssText=css;if(h!=null)e.innerHTML=h;return e};
  const css=()=>{if(document.getElementById('ptdr'))return;const e=document.createElement('style');e.id='ptdr';e.textContent=`.ptd{display:grid;gap:10px;margin:8px 0;max-width:680px;user-select:none}.ptd p{margin:0;font:600 15px/1.7 Cairo,system-ui,sans-serif}.pts{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:10px;background:#20130d;direction:ltr;container-type:size}.pts>svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;font-family:Cairo,system-ui,sans-serif}.ptb{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;direction:ltr}.ptb>div{border-radius:10px;padding:8px 2px;text-align:center;font:700 13px/1.5 Cairo,system-ui,sans-serif;color:#fff;background:#3b5563}.ptb>.on{background:#b3401f}.ptb b{display:block;font-size:20px;line-height:1.3}@media(max-width:480px){.ptb{grid-template-columns:repeat(4,1fr)}}`;document.head.append(e)};
  let MD=null;const mod=()=>MD||(MD=import('./mod.js'+VR).catch(e=>{MD=null;throw e}));
  const room=(M,no,xw)=>{const S=g.sol(M),Q={id:'still',meta:{x0:1},players:{A:{name:'',on:true}},xs:Object.fromEntries(SE.map(s=>[s,'A'])),xw:{s1:xw||{}},xv:Object.fromEntries(KS.filter(k=>k!==no).map(k=>[k,{u:'A',a:S[k]}])),xi:{},xhd:{},clues:{}},f=async()=>{};
    return{R:Q,UID:'A',lang:'ar',base:'',DEF:()=>({pz:pzs()}),solved:p=>!!Q.xv[p],muted:true,mySeats:()=>SE,cname:()=>'',seatName:s=>BK[SE.indexOf(s)],loc:t=>String(t).split('¦¦')[0],sNow:()=>Date.now(),deadline:()=>Date.now()+36e5,tdata:async()=>JSON.parse(pub(M)),submit:async()=>true,update:f,set:f,give:f,find:f,toast(){},badFx(){},vib(){},rr:p=>p||'',serverTimestamp:()=>Date.now()}};
  // بترسم لما توصل للشاشة بس، وبتتفضّى لما تبعد
  const view=(id,M,over,no,xw)=>{const b=D1('pts');let m=null,on=0;
    const go=async()=>{if(on)return;on=1;try{const k=await mod();if(!on)return;m=k.init(room(M,no,xw));b.replaceChildren(m.root);if(over)b.append(D1('',null,`<svg viewBox="0 0 2000 1125">${over(m._)}</svg>`).firstChild);const z=m;await z._.still(id,JSON.parse(pub(M)));if(!on)z._.kill()}catch(e){console.warn('still',e);on=0}},stop=()=>{on=0;if(m){m._.kill();m=null}};
    new IntersectionObserver(L=>L[L.length-1].isIntersecting?go():stop(),{rootMargin:'250px 0px'}).observe(b);return b};
  const pill=(x,y,t,z=44,c='#ffd45e')=>{const w=Math.max(z*1.7,String(t).length*z*.56+z*.9),h=z*1.6;return`<g><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="rgba(40,20,10,.9)" stroke="${c}" stroke-width="${z*.09}"/><text x="${x}" y="${y+z*.05}" text-anchor="middle" dominant-baseline="central" direction="rtl" font-weight="800" font-size="${z}" fill="#fff3cf">${t}</text></g>`},ring=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry||rx}" fill="none" stroke="#7dffb0" stroke-width="10"/>`;
  const box=(...k)=>{css();const b=D1('ptd');b.append(...k.filter(Boolean));return b},para=t=>{const p=document.createElement('p');p.textContent=t;return p};
  const PY=[139,245,383,530],line=(L,o)=>`<polyline points="${L.map(p=>p.join()).join(' ')}" fill="none" stroke="#7dffb0" stroke-width="9" stroke-dasharray="22 16" stroke-linecap="round" opacity=".85"/>`+L.map(([x,y],i)=>pill(x,y+o,i+1,40)).join('');
  const beats=M=>{const b=D1('ptb');M.rope.forEach((x,i)=>b.append(D1(x?'on':'',null,`${i+1}<b>${x?'شدّ':'ارتاح'}</b>`)));return b};
  const DRAW={
    lamps:M=>box(view('lan',M,u=>M.lan.map((b,c)=>rg(3).filter(i=>b>>i&1).map(i=>{const r=u.LMP[c][i][5];return`<rect x="${r[0]-12}" y="${r[1]-12}" width="${r[2]-r[0]+24}" height="${r[3]-r[1]+24}" rx="40" fill="none" stroke="#7dffb0" stroke-width="11"/>`}).join('')).join(''),'lamps',Object.fromEntries(M.lan.flatMap((b,c)=>rg(3).flatMap(i=>[['l'+c+i,b>>i&1],['l'+c+i+'T',1]])))),para('اللي عليهم إطار أخضر لازم يضووا، والباقي مطفي.')),
    tracks:M=>box(view('trk',M,u=>line(M.path.map((c,i)=>u.tXY(i,c)),84)),para('من اليمين لليسار.')),
    rug:M=>box(view('rug',M)),
    pot:M=>box(view('pot',M,()=>M.pot.map((w,i)=>pill(1500,PY[i],['الفم','الرقبة','البطن','القاعدة'][i]+': '+w,46)).join(''))),
    paint:M=>box(view('paint',M,()=>M.col.map((c,i)=>pill(1420,300+i*108,g.PCOL[c][0],46)).join(''))),
    echo:M=>box(view('b3',M,u=>M.echo.map((n,i)=>pill(u.DR[i][0],880,(n+(i===M.zt))+'',54)).join('')+ring(u.DR[M.zt][0],590,130,270)),para(`الأرقام = كم مرة بيرد كل ممر باللعبة. زعتر بممر ${g.DOOR[M.zt][0]}، لأنه بيرد مرة زيادة عن المكتوب بالدفتر (${M.echo[M.zt]}).`)),
    stones:M=>box(view('pool',M,u=>line(M.st.map((c,i)=>{const[x,y]=u.ST7[i][c];return[(x-470)/.6,(y-450)/.6]}),0))),
    lions:M=>box(view('lion',M,()=>M.lion.map((t,i)=>pill([348,785,1214,1640][i],1010,g.ITEM[t][0],42)).join(''),'lions',Object.fromEntries(M.lion.flatMap((t,i)=>[['g'+t,i],['g'+t+'T',1]])))),
    rope:M=>box(beats(M),para('8 دقّات بالترتيب: بالأحمر الكل بيكبس، وبالباقي ما حدا بيكبس.'))};
  const SOL={lamps:M=>M.lan.map((b,c)=>g.LCOL[c][0]+': '+rg(3).filter(i=>b>>i&1).map(i=>NTH[i]).join(' و')).join('، '),tracks:M=>'من اليمين لليسار، الصف من فوق: '+M.path.map(x=>x+1).join('، '),rug:M=>M.rug.map((k,h)=>g.HOLE[h][0]+': '+g.MOT[k][0]).join('، '),pot:M=>M.pot.map((w,i)=>g.PART[i][0]+': '+w).join('، '),paint:M=>'من فوق: '+M.col.map(c=>g.PCOL[c][0]).join('، '),echo:M=>'ممر '+g.DOOR[M.zt][0],stones:M=>'من اليسار، من الأقرب: '+M.st.map(x=>x+1).join('، '),lions:M=>M.lion.map((t,i)=>'الأسد '+NTH[i]+': '+g.ITEM[t][0]).join('، '),rope:M=>M.rope.map(x=>x?'شدّ':'ارتاح').join('، ')};
  const sol=(k,v)=>{try{return SOL[k]?SOL[k](dec(v)):null}catch(e){return null}},draw=(k,v)=>{try{return DRAW[k]?DRAW[k](dec(v)):null}catch(e){console.warn(e);return null}};

  /* ===== نماذج التعديل ===== */
  const chips=(L,on,fn)=>{const c=el('div','chips');L.forEach((t,i)=>c.append(btn(t,()=>fn(i),'chip'+(on(i)?' on':''))));return c};
  const FORM={
    lamps(c,M){M.lan.forEach((b,q)=>c.append(el('div','fl','اللون '+g.LCOL[q][0]+' (من اليسار)'),chips(NTH.slice(0,3),i=>b>>i&1,i=>ed(m=>{m.lan[q]^=1<<i}))));c.append(newB('lamps'))},
    tracks(c,M){c.append(note('أثر زعتر بأي صف من فوق، لكل عمود من اليمين. إذا غيّرت واحد، اللي جنبه بيقرّب منه لحاله.'),grid(...M.path.map((p,i)=>sel('العمود '+NTH[i],p,O(NTH.slice(0,4)),(m,x)=>{pull(m.path,i,x);m.trk.forEach((r,j)=>{const a=r.indexOf(0),b=m.path[j];r[a]=r[b];r[b]=0})}))),newB('tracks'))},
    rug(c,M){c.append(grid(...M.rug.map((k,h)=>sel(g.HOLE[h][0],k,O(N0(g.MOT)),(m,x)=>swap(m.rug,h,x)))),newB('rug'))},
    pot(c,M){c.append(note('العرض بالأصابع. الرقبة أضيق من الفم، والبطن 4 أو 5.'),grid(...M.pot.map((w,i)=>sel(g.PART[i][0],w,i===2?R(4,5):R(1,5),(m,x)=>{m.pot[i]=x}))),newB('pot'))},
    paint(c,M){c.append(grid(...M.col.map((k,i)=>sel('الخط '+NTH[i]+' من فوق',k,O(N0(g.PCOL)),(m,x)=>swap(m.col,i,x)))),note('البرتقالي والأخضر والبنفسجي بينعملوا بالخلط، ولازم اثنين منهم على الأقل.'),newB('paint'))},
    echo(c,M){c.append(grid(sel('زعتر بممر',M.zt,O(N0(g.DOOR)),(m,x)=>{m.zt=x}),...M.echo.map((n,i)=>sel('رد ممر '+g.DOOR[i][0]+' وهو فاضي',n,R(1,4),(m,x)=>{m.echo[i]=x}))),newB('echo'))},
    stones(c,M){c.append(note('رقم الحجر من اليسار، من الصف الأقرب. إذا غيّرت واحد، اللي جنبه بيقرّب منه لحاله.'),grid(...M.st.map((x,i)=>sel('الصف '+NTH[i],x,O(['1','2','3','4']),(m,y)=>pull(m.st,i,y)))),newB('stones'))},
    lions(c,M){c.append(grid(...M.lion.map((t,i)=>sel('الأسد '+NTH[i]+' من اليسار',t,O(N0(g.ITEM)),(m,x)=>swap(m.lion,i,x)))),newB('lions'))},
    rope(c,M){c.append(note('اضغط الدقّة لتغييرها: المضوّية شدّ، والباقي راحة.'),chips(rg(8).map(i=>'الدقّة '+(i+1)),i=>M.rope[i],i=>ed(m=>{m.rope[i]^=1})),newB('rope'))},
    end(c){c.append(note('تصويت بدون جواب صح أو غلط. بتقدر تعدّل المكتوب بالدفاتر بس.'))}};
  const OPEN=new Set();
  function tab(b){const p=A.P(),vs=A.VS(),ks=Object.keys(vs).sort((x,y)=>x-y);if(!vs[A.cv()])A.setCv('1');const cv=A.cv();css();
    if(!document.getElementById('ptcss2')){const s=el('style');s.id='ptcss2';s.textContent='.gdpz>summary{font-size:1.05rem;padding:4px 0}';document.head.append(s)}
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
  function one(v,vk){const E=[],nm=k=>nmz(k)+' بنسخة '+vk+': ';let M;try{M=dec(v);if(!M.lan||!M.rope)throw 0}catch(e){return{E:['نسخة '+vk+': ناقصة البيانات (استورد ملف الغرفة من جديد)']}}
    try{g.check(M).forEach(k=>E.push(WHY[k]?nm(k)+WHY[k]:'نسخة '+vk+': '+k));const S=g.sol(M),C=g.texts(M);KS.forEach(k=>{if(String((v.s||{})[k])!==S[k])E.push(nm(k)+'الحل المحفوظ مش زي بيانات اللغز');if(SE.some((s,i)=>String((((v.c||{})[s]||{})[k]||{}).d)!==C[i][k].d))E.push(nm(k)+'رسمة الدفتر مش زي اللغز')});if((v.td||{}).v!==pub(M))E.push('نسخة '+vk+': بيانات اللعب مش زي الحل')}catch(e){console.warn(e);E.push('نسخة '+vk+': في قيمة خربانة')}
    TX.forEach(k=>SE.forEach(s=>{if(!String((((v.c||{})[s]||{})[k]||{}).t||'').trim())E.push(nm(k)+'ناقص نص «'+A.seat(s)+'»')}));return{E}}
  function checks(){const E=[],W=[],seen={};Object.entries(A.VS()).forEach(([vk,v])=>{E.push(...one(v,vk).E);KS.filter(k=>k!=='echo').forEach(k=>{const q=k+'|'+(v.s||{})[k];if(seen[q])W.push(nmz(k)+': نسخة '+seen[q]+' ونسخة '+vk+' نفس الحل');else seen[q]=vk})});Object.entries(A.P().pz).forEach(([k,z])=>{if(!String(z.n||'').trim())E.push('اللغز '+k+' بدون اسم')});return{E,W}}
  return{tab,checks,sol,draw,fix,_t:{make,enc,dec,one,GEN,FORM,g,KS}}}
