// «مصنع الحلويات»: مولّد نسخ الألغاز. ما فيه ولا حل محفوظ: كل نسخة عشوائية وبتنفحص، ولكل لغز حل واحد بس.
// كل قائمة نصوص [عربي، إنجليزي]. الأماكن دايماً من اليسار لليمين زي ما بتبيّن بالصورة.
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1)),sh=(r,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(r,0,i);[a[i],a[j]]=[a[j],a[i]]}return a},rg=n=>[...Array(n).keys()];
const perms=(n,k=n)=>k?perms(n,k-1).flatMap(p=>rg(n).filter(x=>!p.includes(x)).map(x=>[...p,x])):[[]];
export const JAR=[['الكاكاو','cocoa'],['الحليب','milk'],['السكر','sugar'],['البندق','hazelnuts']];
export const FLV=[['الشوكولاتة','chocolate'],['النعناع','mint'],['الفراولة','strawberry'],['الكراميل','caramel'],['التوت','blueberry']];
export const MET=[['النحاسي','copper'],['الفضي','silver'],['الذهبي','gold']],SHP=[['النجمة','star'],['القلب','heart'],['السمكة','fish'],['الوردة','flower']];
export const CND=[['المدوّرة','round'],['القلوب','heart']],CLR=[['الحمرا','red'],['الخضرا','green']],PTN=[['السادة','plain'],['المخططة','striped']]; // رقم السكرة = شكل×4 + لون×2 + نقشة
export const CHO=[['البندق','hazelnut'],['الفستق','pistachio'],['الكراميل','caramel'],['الفراولة','strawberry'],['جوز الهند','coconut'],['خطوط البرتقال','orange stripes'],['حبة القهوة','coffee bean'],['الحبيبات الملوّنة','sprinkles'],['النجمة الذهبية','gold star']];
export const STP=[['الشوكولاتة','chocolates'],['الغطا','lid'],['الورق','paper'],['الشريط','ribbon'],['الختم','stamp']];
export const WHL=[['الحمرا','red'],['الزرقا','blue'],['الصفرا','yellow'],['الخضرا','green']];
export const GN=5;                                                                                      // أرض آلة الذراع 5×5
// شجرة مقارنة: واحد بس مكتوب، والباقي كل واحد بالنسبة لغيره
const tree=(r,n)=>{const o=sh(r,rg(n)),p=[];o.forEach((x,i)=>p[x]=i?o[ri(r,0,i-1)]:-1);return p},treeOk=p=>p.filter(x=>x<0).length===1&&p.every((x,i)=>{let n=0;while(p[i]>=0&&n++<9)i=p[i];return n<9});
// أربع أدلة: مع بعض إلها حل واحد، وكل دليل لازم
const four=(r,all,sat,C)=>{for(let t=0;t<400;t++){const k=sh(r,C).slice(0,4);if(k.length<4)return null;if(all.filter(x=>k.every(c=>sat(c,x))).length===1&&k.every((_,i)=>all.filter(x=>k.every((c,j)=>i===j||sat(c,x))).length>1))return k}return null};
const PP=perms(5),at=(p,f)=>p.indexOf(f);
export const pSat=([t,a,b],p)=>t==='mid'?at(p,a)===2:t==='end'?at(p,a)%4===0:t==='nx'?Math.abs(at(p,a)-at(p,b))===1:t==='rt'?at(p,a)===at(p,b)+1:at(p,a)<at(p,b);
const pAll=[...rg(5).flatMap(a=>[['mid',a],['end',a]]),...perms(5,2).flatMap(([a,b])=>[['rt',a,b],['lf',a,b],...(a<b?[['nx',a,b]]:[])])];
const MP=perms(4,3);
export const mSat=([t,a,b],m)=>t==='no'?!m.includes(a):t==='nm'?m[b]!==a:t==='or'?m.includes(a)&&m[b]!==a:m.includes(a)&&m.includes(b)&&at(m,a)<at(m,b);
const mAll=[...rg(4).map(a=>['no',a]),...rg(4).flatMap(a=>rg(3).flatMap(b=>[['nm',a,b],['or',a,b]])),...perms(4,2).map(([a,b])=>['up',a,b])];
const CX=c=>c%GN,CY=c=>c/GN|0;
export const cSat=([t,o],c,G)=>{const q=o===0?G.t:G.l,x=CX(c),y=CY(c),a=CX(q),b=CY(q);return t==='row'?y===b:t==='col'?x===a:t==='nrow'?y!==b:t==='ncol'?x!==a:t==='l'?x<a:t==='r'?x>a:t==='u'?y<b:t==='d'?y>b:t==='near'?Math.max(Math.abs(x-a),Math.abs(y-b))===1:t==='edge'?x%4===0||y%4===0:x%4>0&&y%4>0};
const cAll=[...['row','col','nrow','ncol','l','r','u','d','near'].flatMap(t=>[[t,0],[t,1]]),['edge',0],['in',0]];
const hit=(u,i)=>(u[0]<0||u[0]===(i>>2))&&(u[1]<0||u[1]===(i>>1&1))&&(u[2]<0||u[2]===(i&1)),RUL=[[0,1],[0,2],[1,2]].flatMap(([a,b])=>[0,1,2,3].map(v=>{const u=[-1,-1,-1];u[a]=v>>1;u[b]=v&1;return u}));
export const keep=M=>rg(8).filter(i=>!M.br.some(u=>hit(u,i)));
// أدلة جديدة لجواب اختاره الأدمن بالمحرّر
export const clue={pipe:M=>{let t=60;do M.pc=four(Math.random,PP,pSat,pAll.filter(c=>pSat(c,M.pf)));while(--t&&(!M.pc||M.pc.filter(c=>c[0]==='mid').length>1));if(!M.pc)throw 0},mold:M=>{if(!(M.mc=four(Math.random,MP,mSat,mAll.filter(c=>mSat(c,M.mo)))))throw 0},claw:M=>{if(!(M.cc=four(Math.random,M.cg.g,(c,x)=>cSat(c,x,M.cg),cAll.filter(c=>cSat(c,M.ck,M.cg)))))throw 0}};
export function gen(r=Math.random){const M={};
  do M.mx=rg(4).map(()=>ri(r,1,5));while(new Set(M.mx).size<3);M.mr=tree(r,4);M.ms=sh(r,rg(4));
  do{M.pf=sh(r,rg(5));M.pc=four(r,PP,pSat,pAll.filter(c=>pSat(c,M.pf)))}while(!M.pc||M.pc.filter(c=>c[0]==='mid').length>1);M.po=sh(r,rg(5)).slice(0,3);
  do M.ht=rg(3).map(()=>ri(r,2,7));while(M.ht[0]===M.ht[1]||M.ht[1]===M.ht[2]);M.hr=tree(r,3);M.hv=r()<.5?1:-1;M.hs=sh(r,rg(4));      // آخر دفتر: اتجاه العجلة
  do{M.mo=sh(r,rg(4)).slice(0,3);M.mc=four(r,MP,mSat,mAll.filter(c=>mSat(c,M.mo)))}while(!M.mc);
  do M.br=sh(r,RUL).slice(0,4);while(keep(M).length<2||keep(M).length>3||M.br.some((u,i)=>!rg(8).some(k=>hit(u,k)&&!M.br.some((w,j)=>j!==i&&hit(w,k)))));
  do M.bo=sh(r,[...rg(8),...sh(r,rg(8)).slice(0,2)]);while(M.bo.some((x,i)=>i&&x===M.bo[i-1]));
  do{const o=sh(r,rg(GN*GN).filter(c=>c!==12));M.cg={t:o[0],l:o[1],g:o.slice(2,12).sort((a,b)=>a-b)};M.ck=M.cg.g[ri(r,0,9)];M.cc=four(r,M.cg.g,(c,x)=>cSat(c,x,M.cg),cAll.filter(c=>cSat(c,M.ck,M.cg)))}while(!M.cc);
  M.bx=sh(r,rg(9));{const E=[];rg(9).forEach(i=>{if(i%3<2)E.push([i,i+1,0]);if(i<6)E.push([i,i+3,1])});const u=rg(9),f=x=>u[x]===x?x:f(u[x]);M.bn=sh(r,E).filter(([a,b])=>{const p=f(a),q=f(b);if(p===q)return false;u[p]=q;return true});M.bn=sh(r,M.bn)}M.bt=sh(r,rg(9));
  do M.wc=rg(5).map(()=>ri(r,1,3));while(new Set(M.wc).size<3);M.wr=tree(r,5);M.ws=sh(r,[0,1,2,3,ri(r,0,3)]);M.wb=sh(r,rg(5));
  do M.dt=rg(4).map(()=>ri(r,1,4)*(r()<.5?1:-1));while(new Set(M.dt.map(Math.abs)).size<3||new Set(M.dt.map(Math.sign)).size<2);M.dr=tree(r,4);do M.ds=sh(r,rg(4));while(M.ds.some((s,i)=>s===i));  // ds[عجلة] = الدفتر اللي فيه سرّها، ومش دفتر صاحبها
  return M}
export const sol=M=>({mix:M.mx.join(),pipe:M.po.map(f=>M.pf.indexOf(f)+1).join(),heat:M.ht.map(x=>x*10).join(),mold:M.mo.join(),belt:keep(M).join(),claw:String(M.ck),box:M.bx.join(),wrap:M.wc.join(),drain:M.dt.join()});
const NTH=[['الأول','first'],['الثاني','second'],['الثالث','third'],['الرابع','fourth'],['الخامس','fifth']];
const SC=n=>n===1?'مغرفة':n===2?'مغرفتين':n+' مغارف',KB=n=>n===1?'كبسة وحدة':n===2?'كبستين':n+' كبسات',TK=n=>n===1?'طقّة وحدة':n===2?'طقّتين':n+' طقّات',es=(n,w)=>n+' '+w+(n>1?(/s$|h$/.test(w)?'es':'s'):'');
// دفتر كل لاعب: t = النص (عربي¦¦إنجليزي)، d = بيانات الرسمة اللي بترسمها اللعبة على الصفحة
export function texts(M){const C=[{},{},{},{}],put=(s,k,a,e,d)=>{C[s][k]=C[s][k]?{t:C[s][k].t.split('¦¦').map((x,i)=>x+'\n'+[a,e][i]).join('¦¦'),d:JSON.stringify([...JSON.parse(C[s][k].d),d])}:{t:a+'¦¦'+e,d:JSON.stringify([d])}};
  M.mx.forEach((n,i)=>{const q=M.mr[i],d=q<0?0:n-M.mx[q],A=JAR[i],B=JAR[q];put(M.ms[i],'mix',q<0?`${A[0]}: ${SC(n)}.`:d?`${A[0]}: ${d>0?'أكثر':'أقل'} من ${B[0]} ب${SC(Math.abs(d)).replace(/^(?=\d)/,'ـ')}.`:`${A[0]}: نفس عدد مغارف ${B[0]}.`,q<0?`The ${A[1]}: ${es(n,'scoop')}.`:d?`The ${A[1]}: ${es(Math.abs(d),'scoop')} ${d>0?'more':'less'} than the ${B[1]}.`:`The ${A[1]}: the same number of scoops as the ${B[1]}.`,q<0?[i,n]:[i,d,q])});
  M.pc.forEach((c,s)=>{const[t,a,b]=c,A=FLV[a],B=FLV[b]||[];put(s,'pipe',{mid:`${A[0]} بالأنبوب الكبير اللي بالنص.`,end:`${A[0]} بأنبوب على الطرف.`,nx:`${A[0]} و${B[0]} بأنبوبين جنب بعض.`,rt:`${A[0]} بأول أنبوب على يمين ${B[0]}.`,lf:`${A[0]} على يسار ${B[0]}، بس مش شرط يكونوا جنب بعض.`}[t],{mid:`The ${A[1]} is in the big pipe in the middle.`,end:`The ${A[1]} is in a pipe at one end.`,nx:`The ${A[1]} and the ${B[1]} are in pipes next to each other.`,rt:`The ${A[1]} is in the first pipe to the right of the ${B[1]}.`,lf:`The ${A[1]} is somewhere to the left of the ${B[1]}, maybe not right next to it.`}[t],c)});
  M.ht.forEach((n,i)=>{const q=M.hr[i],d=q<0?0:(n-M.ht[q])*10,A=NTH[i],B=NTH[q];put(M.hs[i],'heat',q<0?`الحرارة ${['الأولى','الثانية','الثالثة'][i]}: ${n*10}.`:d?`الحرارة ${['الأولى','الثانية','الثالثة'][i]} ${d>0?'أعلى':'أقل'} من ${['الأولى','الثانية','الثالثة'][q]} بـ${Math.abs(d)}.`:`الحرارة ${['الأولى','الثانية','الثالثة'][i]} زي ${['الأولى','الثانية','الثالثة'][q]} بالزبط.`,q<0?`The ${A[1]} heat is ${n*10}.`:d?`The ${A[1]} heat is ${Math.abs(d)} ${d>0?'more':'less'} than the ${B[1]}.`:`The ${A[1]} heat is the same as the ${B[1]}.`,q<0?[i,n*10]:[i,d,q])});
  put(M.hs[3],'heat',`لفّوا العجلة ${M.hv>0?'لليمين':'لليسار'} بتسخن، و${M.hv>0?'لليسار':'لليمين'} بتبرد. واللي ماسك العجلة بيغطّي البخار ميزانه!`,`Turn the wheel ${M.hv>0?'right':'left'} to heat, and ${M.hv>0?'left':'right'} to cool. Steam hides the gauge from whoever holds the wheel!`,['w',M.hv]);
  M.mc.forEach((c,s)=>{const[t,a,b]=c,A=SHP[a],o=rg(3).filter(x=>x!==b);put(s,'mold',{no:`قالب ${A[0]} ما بيلزمنا اليوم.`,nm:`${A[0]} مش بالصف ${(MET[b]||[])[0]}.`,or:`بدنا ${A[0]}: إمّا بالصف ${(MET[o[0]]||[])[0]} أو ${(MET[o[1]]||[])[0]}.`,up:`بدنا ${A[0]} و${(SHP[b]||[])[0]}، و${A[0]} بصف أعلى.`}[t],{no:`We do not need the ${A[1]} today.`,nm:`The ${A[1]} is not in the ${(MET[b]||[])[1]} row.`,or:`We need the ${A[1]}: in the ${(MET[o[0]]||[])[1]} row or the ${(MET[o[1]]||[])[1]} row.`,up:`We need the ${A[1]} and the ${(SHP[b]||[])[1]}, and the ${A[1]} is in a higher row.`}[t],t==='or'?['or',a,...o]:c)});
  M.br.forEach((u,s)=>{const W=[CND,CLR,PTN],k=rg(3).filter(i=>u[i]>=0),n=k.map(i=>W[i][u[i]]);const h=u[0]===1;put(s,'belt',`شيلوا عن السير كل ${h?'القلوب':'السكاكر'} ${n.filter((_,j)=>!(h&&!j)).map(x=>x[0]).join(' ')}.`,`Take all the ${[u[0]===0?'round':'',u[2]<0?'':PTN[u[2]][1],u[1]<0?'':CLR[u[1]][1]].filter(Boolean).join(' ')} ${h?'hearts':'candies'} off the belt.`,u)});
  M.cc.forEach((c,s)=>{const[t,o]=c,N=[['الدبدوب','the teddy bear'],['المصاصة','the lollipop']][o];put(s,'claw',{row:`المفتاح بهدية على نفس صف ${N[0]} (يمين أو شمال).`,col:`المفتاح بهدية على نفس عمود ${N[0]} (فوق أو تحت).`,nrow:`المفتاح مش بصف ${N[0]}.`,ncol:`المفتاح مش بعمود ${N[0]}.`,l:`المفتاح على يسار ${N[0]}، بأي صف.`,r:`المفتاح على يمين ${N[0]}، بأي صف.`,u:`المفتاح بصف أعلى من ${N[0]}.`,d:`المفتاح بصف أوطى من ${N[0]}.`,near:`المفتاح بهدية لازقة بـ${N[0]}، حتى لو من الزاوية.`.replace('بـال','بال'),edge:`المفتاح بهدية على الحافة، لازقة بالإطار الذهبي.`,in:`المفتاح بهدية بعيدة عن الإطار الذهبي.`}[t],{row:`The key is in a present in the same row as ${N[1]}.`,col:`The key is in a present in the same column as ${N[1]}.`,nrow:`The key is not in the row of ${N[1]}.`,ncol:`The key is not in the column of ${N[1]}.`,l:`The key is to the left of ${N[1]}, in any row.`,r:`The key is to the right of ${N[1]}, in any row.`,u:`The key is in a higher row than ${N[1]}.`,d:`The key is in a lower row than ${N[1]}.`,near:`The key is in a present touching ${N[1]}, corners count.`,edge:`The key is in a present at the edge, touching the gold frame.`,in:`The key is in a present away from the gold frame.`}[t],c)});
  M.bn.forEach(([a,b,v],i)=>{const A=CHO[M.bx[a]],B=CHO[M.bx[b]];put(i%4,'box',v?`${A[0]} فوق ${B[0]}.`:`${A[0]} على يسار ${B[0]}.`,v?`The ${A[1]} one is right above the ${B[1]} one.`:`The ${A[1]} one is just to the left of the ${B[1]} one.`,[M.bx[a],M.bx[b],v])});
  M.wc.forEach((n,i)=>{const q=M.wr[i],d=q<0?0:n-M.wc[q],A=STP[i],B=STP[q];put(M.ws[i],'wrap',q<0?`زر ${A[0]}: ${KB(n)}.`:d?`زر ${A[0]}: ${d>0?'أكثر':'أقل'} من زر ${B[0]} ب${KB(Math.abs(d))}.`:`زر ${A[0]}: نفس عدد كبسات زر ${B[0]}.`,q<0?`The ${A[1]} button: ${es(n,'press')}.`:d?`The ${A[1]} button: ${es(Math.abs(d),'press')} ${d>0?'more':'less'} than the ${B[1]} button.`:`The ${A[1]} button: the same number of presses as the ${B[1]} button.`,q<0?[i,n]:[i,d,q])});
  M.dt.forEach((x,i)=>{const n=Math.abs(x),q=M.dr[i],d=q<0?0:n-Math.abs(M.dt[q]),A=WHL[i],B=WHL[q],D=x>0?['لليمين','right']:['لليسار','left'];put(M.ds[i],'drain',`العجلة ${A[0]} بتلف ${D[0]}: ${q<0?TK(n):d?`${d>0?'أكثر':'أقل'} من ${B[0]} ب${TK(Math.abs(d)).replace(/^(?=\d)/,'ـ')}`:`نفس عدد طقّات ${B[0]}`}.`,`The ${A[1]} wheel turns ${D[1]}: ${q<0?es(n,'click'):d?`${es(Math.abs(d),'click')} ${d>0?'more':'less'} than the ${B[1]} one`:`as many clicks as the ${B[1]} one`}.`,q<0?[i,Math.sign(x),n]:[i,Math.sign(x),d,q])});
  [['الوصفة بتخلّي أي شوكولاتة تضحّك اللي بياكلها.','The recipe makes any chocolate bring a smile.'],['الشيف القديم كان يوزّع الشوكولاتة على الجيران كل جمعة.','The old chef gave chocolate to the neighbours every Friday.'],['زنبرك حرس الوصفة مية سنة، وما حكى لحدا.','Zanbarak guarded the recipe for a hundred years and told nobody.'],['أحلى قرار هو اللي بتتفقوا عليه كلكم.','The sweetest decision is the one you all agree on.']].forEach((t,s)=>put(s,'end',...t,{}));
  return C}
const bitsOk=(p,n)=>p.length===n&&new Set(p).size===n&&p.every(x=>x>=0&&x<n);
export function check(M){const E=[],e=(c,k)=>{if(c)E.push(k)},uniq=(A,s,C,x)=>{const o=A.filter(y=>C.every(c=>s(c,y)));return o.length===1&&String(o[0])===String(x)};
  e(M.mx.some(n=>n<1||n>5)||!treeOk(M.mr)||!bitsOk(M.ms,4),'mix');
  e(!bitsOk(M.pf,5)||new Set(M.po).size!==3||!uniq(PP,pSat,M.pc,M.pf),'pipe');
  e(M.ht.some(n=>n<2||n>7)||M.ht[0]===M.ht[1]||M.ht[1]===M.ht[2]||!treeOk(M.hr)||!bitsOk(M.hs,4)||Math.abs(M.hv)!==1,'heat');
  e(new Set(M.mo).size!==3||!uniq(MP,mSat,M.mc,M.mo),'mold');
  e(keep(M).length<2||keep(M).length>3||M.bo.length!==10||rg(8).some(i=>!M.bo.includes(i)),'belt');
  e(M.cg.g.length!==10||!M.cg.g.includes(M.ck)||new Set([M.cg.t,M.cg.l,...M.cg.g]).size!==12||!uniq(M.cg.g,(c,x)=>cSat(c,x,M.cg),M.cc,M.ck),'claw');
  e(!bitsOk(M.bx,9)||M.bn.length!==8||!bitsOk(M.bt,9)||(()=>{const p={0:[0,0]};for(let k=0;k<9;k++)M.bn.forEach(([a,b,v])=>{if(p[a]&&!p[b])p[b]=[p[a][0]+1-v,p[a][1]+v];if(p[b]&&!p[a])p[a]=[p[b][0]-1+v,p[b][1]-v]});return rg(9).some(i=>!p[i]||p[i][0]!==i%3||p[i][1]!==(i/3|0))})(),'box');
  e(M.wc.some(n=>n<1||n>3)||!treeOk(M.wr)||rg(4).some(s=>!M.ws.includes(s))||!bitsOk(M.wb,5),'wrap');
  e(M.dt.some(x=>!x||Math.abs(x)>4)||!treeOk(M.dr)||!bitsOk(M.ds,4)||M.ds.some((s,i)=>s===i),'drain');
  if(E.length)return E;const C=texts(M),K=[...Object.keys(sol(M)),'end'];C.forEach((c,s)=>K.forEach(k=>e(!c[k]||c[k].t.split('¦¦').length!==2||/undefined|NaN/.test(c[k].t+c[k].d),'text '+k+' '+s)));
  return E}
