// «سرّ البتراء ٢: الجمل الضائع»: مولّد نسخ الألغاز. ما فيه ولا حل محفوظ: كل نسخة عشوائية وبتنفحص.
// كل قائمة نصوص [عربي، إنجليزي]. الأماكن دايماً من اليسار لليمين زي ما بتبيّن بالصورة، والصفوف من الأقرب للأبعد.
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1)),sh=(r,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(r,0,i);[a[i],a[j]]=[a[j],a[i]]}return a},rg=n=>[...Array(n).keys()];
export const LCOL=[['الأحمر','red'],['الأزرق','blue'],['الأخضر','green'],['الأصفر','yellow']];          // قناديل: 3 من كل لون
export const TRK=[['زعتر','Zaatar'],['جمل كبير','big camel'],['ماعز','goat'],['حصان','horse']],TR=7,TC=4; // 0 = زعتر
export const MOT=[['جمل','camel'],['نجمة','star'],['نخلة','palm tree'],['شمس','sun'],['جرّة','jar'],['عصفور','bird'],['سمكة','fish'],['زهرة','flower']];
export const HOLE=[['فوق على اليسار','top left'],['فوق بالنص','top middle'],['فوق على اليمين','top right'],['تحت على اليسار','bottom left'],['تحت بالنص','bottom middle'],['تحت على اليمين','bottom right']];
export const PART=[['فم الجرّة','mouth'],['رقبة الجرّة','neck'],['بطن الجرّة','belly'],['قاعدة الجرّة','base']];
export const PCOL=[['أحمر','red',[0]],['أصفر','yellow',[1]],['أزرق','blue',[2]],['برتقالي','orange',[0,1]],['أخضر','green',[1,2]],['بنفسجي','purple',[0,2]]];
export const DOOR=[['الشمس','sun'],['النخلة','palm'],['السمكة','fish'],['الغزال','gazelle']];
export const SR=7,SC=4;                                                                                 // حجارة البركة: 7 صفوف × 4
export const ITEM=[['الجرس','the bell'],['قطعة القماش','the piece of cloth'],['الجرّة','the jar'],['التمر','the dates']];
export const RID=[
  [['ما عندي لسان، بس إذا هزّيتني بحكي رنّ رنّ!','I have no tongue, but shake me and I say ding ding!'],['مربوط برقبة زعتر، وكل ما يمشي بغنّي معه.','I hang on Zaatar’s neck and sing with every step he takes.']],
  [['انولدت خيط فوق خيط، وكنت جزء من بساط.','I was born thread over thread, and I was part of a rug.'],['ناعمة وملوّنة، بتطويني وما بنكسر.','I am soft and colourful. You can fold me and I never break.']],
  [['كنت طين ودرت ودرت، وهلأ بطني كبير وفاضي.','I was mud and I went round and round. Now my belly is big and empty.'],['لوّنتوني بإيديكم، وبحب أشيل المي.','You painted me with your own hands, and I love to carry water.']],
  [['حلو وبنّي وجوّاي نواة، وأمي طويلة كثير.','I am sweet and brown with a stone inside, and my mother is very tall.'],['انولدت فوق على النخلة، وزعتر بيحبني كثير.','I was born high in a palm tree, and Zaatar loves me.']]];
const walk=(r,n,c)=>{const o=[ri(r,0,c-1)];while(o.length<n){const k=o[o.length-1]+ri(r,-1,1);if(k>=0&&k<c)o.push(k)}return o},turns=p=>p.filter((x,i)=>i&&x!==p[i-1]).length;
// قطع البساط: كل شكل من فتحتين أو ثلاث جنب بعض (بدون صف كامل)، والأربع لازم يتشابكوا ويغطّوا الست
const NB=(a,b)=>(a/3|0)===(b/3|0)?Math.abs(a-b)===1:Math.abs(a-b)===3,FRG=[];for(let b=1;b<64;b++){const h=rg(6).filter(i=>b>>i&1);if((h.length===2&&NB(...h))||(h.length===3&&new Set(h.map(x=>x/3|0)).size===2&&h.filter(x=>h.some(y=>NB(x,y))).length===3))FRG.push(h)}
export const rfOk=F=>{if(F.length!==4||F.some(f=>f.length<2)||F.filter(f=>f.length>2).length!==2)return false;const g=new Set(F[0]);let L=F.slice(1),n;do{n=L.length;L=L.filter(f=>!(f.some(h=>g.has(h))&&(f.forEach(h=>g.add(h)),1)))}while(L.length<n);return!L.length&&g.size===6};
export function gen(r=Math.random){const M={};
  M.lan=rg(4).map(()=>ri(r,1,6));M.ls=sh(r,rg(4));                                                      // بتات القناديل الضاوية من كل لون، ومين معه اللون
  do M.path=walk(r,TR,TC);while(turns(M.path)<3);                                                       // أثر زعتر بكل صف
  M.trk=M.path.map((p,i)=>{const o=sh(r,[1,2,3]);return rg(TC).map(c=>c===p?0:o.pop())});
  const m=sh(r,rg(8));M.rug=m.slice(0,6);M.tray=sh(r,m);do M.rf=sh(r,FRG).slice(0,4);while(!rfOk(M.rf));
  {const a=ri(r,2,4);M.pot=[a,ri(r,1,a-1),ri(r,4,5),ri(r,2,3)]}M.ps=sh(r,rg(4));{const o=sh(r,rg(4));M.pr=[];o.forEach((p,i)=>M.pr[p]=i?o[ri(r,0,i-1)]:-1)}
  do M.col=sh(r,rg(6)).slice(0,4);while(M.col.filter(c=>c>2).length<2);M.cs=sh(r,rg(4));
  do M.echo=rg(4).map(()=>ri(r,1,4));while(new Set(M.echo).size<3);M.zt=ri(r,0,3);M.es=sh(r,rg(4));
  do M.st=walk(r,SR,SC);while(turns(M.st)<3);M.ss=[...sh(r,rg(4)),...sh(r,rg(4)).slice(0,3)];
  M.lion=sh(r,rg(4));M.rd=rg(4).map(()=>ri(r,0,1));M.is=sh(r,rg(4));                                    // lion[i] = الغرض اللي بدّه الأسد i
  do M.rope=rg(8).map(()=>+(r()<.55));while(!M.rope[0]||ones(M.rope)<4||ones(M.rope)>5||/000|111/.test(M.rope.join('')+M.rope.join('')));M.bs=sh(r,rg(4));
  return M}
const ones=a=>a.reduce((x,y)=>x+y,0);
export const heard=M=>M.echo.map((n,i)=>n+(i===M.zt));
export const sol=M=>({lamps:M.lan.join(),tracks:M.path.join(),rug:M.rug.join(),pot:M.pot.join(),paint:M.col.join(),echo:String(M.zt),stones:M.st.join(),lions:M.lion.join(),rope:M.rope.join('')});
const N1=[['الأول','first'],['الثاني','second'],['الثالث','third'],['الرابع','fourth']],NF=[['الأولى','first'],['الثانية','second'],['الثالثة','third'],['الرابعة','fourth']],SN=[['الأول','first'],['الثاني','second'],['الثالث','third'],['الرابع','fourth'],['الخامس','fifth'],['السادس','sixth'],['السابع','seventh']],TM=[['مرة وحدة','once'],['مرتين','twice'],['3 مرات','3 times'],['4 مرات','4 times']];
// دفتر كل لاعب: t = النص (عربي¦¦إنجليزي)، d = بيانات الرسمة اللي بترسمها اللعبة على الصفحة
export function texts(M){const C=[{},{},{},{}],put=(s,k,a,e,d)=>{C[s][k]={t:a+'¦¦'+e,d:JSON.stringify(d)}};
  const on=b=>rg(3).filter(i=>b>>i&1),J=(a,l)=>a.map(i=>N1[i][l]).join(l?' and the ':' و');
  // القناديل: كم واحد ضاوي ومين مش منهم، والباقي استنتاج
  M.lan.forEach((b,c)=>{const o=on(b),x=[0,1,2].filter(i=>!o.includes(i));put(M.ls[c],'lamps',o.length>1?`من القناديل باللون ${LCOL[c][0]}: اثنين ضاويين، و${N1[x[0]][0]} من اليسار مش منهم.`:`من القناديل باللون ${LCOL[c][0]}: واحد بس ضاوي، وهو لا ${N1[x[0]][0]} ولا ${N1[x[1]][0]} من اليسار.`,o.length>1?`Two of the ${LCOL[c][1]} lanterns are lit. The ${N1[x[0]][1]} from the left is not one of them.`:`Only one ${LCOL[c][1]} lantern is lit. It is not the ${N1[x[0]][1]} or the ${N1[x[1]][1]} from the left.`,{c,n:o.length})});
  [['أثر زعتر مدوّر وفيه أصبعين كبار، وما فيه ولا حافر.','Zaatar’s footprint is round with two big toes, and no hoof.'],['زعتر لسا صغير! الأثر الكبير لأمّه، مش إله.','Zaatar is still little! The big print is his mother’s, not his.'],['الماعز أثره شقّين رفاع زي حبتين فاصوليا.','A goat’s print is two thin halves, like two beans.'],['أثر الحصان زي حدوة، وما فيه أصابع.','A horse’s print looks like a horseshoe, with no toes.']].forEach((t,s)=>put(s,'tracks',...t,{k:s}));
  // البساط: كل دفتر قطعة من الصورة بدون ما يقول وين مكانها، وبتركب مع قطع الباقي من النقشة المشتركة
  M.rf.forEach((f,s)=>{const x0=Math.min(...f.map(h=>h%3)),y0=Math.min(...f.map(h=>h/3|0));put(s,'rug','هاي قطعة من صورة البساط. دوّروا على نفس النقشة بدفاتر الباقي، وركّبوا القطع سوا!','This is a piece of the rug picture. Find the same patch in the other notebooks and fit the pieces together!',f.map(h=>[h%3-x0,(h/3|0)-y0,M.rug[h]]))});
  // الجرّة: دفتر واحد فيه عرض، والباقي مقارنة مع جزء ثاني
  const FA=n=>n===1?'بأصبع':n===2?'بأصبعين':'بـ'+n+' أصابع',FE=n=>n+' finger'+(n>1?'s':'');
  M.pot.forEach((w,i)=>{const r=M.pr[i],P=PART[i],Q=PART[r],d=r<0?0:w-M.pot[r];put(M.ps[i],'pot',r<0?`عرض ${P[0]}: ${w}${w>2?' أصابع':w>1?' (أصبعين)':' (أصبع واحد)'}.`:d?`${P[0]} ${d>0?'أعرض':'أضيق'} من ${Q[0]} ${FA(Math.abs(d))}.`:`عرض ${P[0]} زي عرض ${Q[0]} بالزبط.`,r<0?`The ${P[1]} of the jar is ${FE(w)} wide.`:d?`The ${P[1]} is ${FE(Math.abs(d))} ${d>0?'wider':'narrower'} than the ${Q[1]}.`:`The ${P[1]} is exactly as wide as the ${Q[1]}.`,r<0?[i,w]:[i,d,r])});
  M.col.forEach((c,i)=>{const m=M.col.filter(x=>x>2),q=m[i%m.length],P=PCOL[q];put(M.cs[i],'paint',`الخط ${N1[i][0]} من فوق لونه ${PCOL[c][0]}. وسرّ الخلط: ${PCOL[P[2][0]][0]} مع ${PCOL[P[2][1]][0]} بيعطوا ${P[0]}.`,`The ${N1[i][1]} stripe from the top is ${PCOL[c][1]}. Mixing secret: ${PCOL[P[2][0]][1]} and ${PCOL[P[2][1]][1]} make ${P[1]}.`,[i,c,q])});
  M.echo.forEach((n,i)=>put(M.es[i],'echo',`ممر ${DOOR[i][0]} بيرد الصوت ${TM[n-1][0]} لما يكون فاضي.`,`The ${DOOR[i][1]} passage echoes ${TM[n-1][1]} when it is empty.`,[i,n]));
  // الحجارة: أول صف مكتوب، وكل صف بعده بالمقارنة مع اللي قبله
  rg(4).forEach(s=>{const h=rg(SR).filter(i=>M.ss[i]===s),D=i=>M.st[i]-M.st[i-1];put(s,'stones',h.map(i=>i?`الصف ${SN[i][0]}: ${D(i)?`رقم الحجر ${D(i)>0?'أكبر':'أصغر'} بواحد من`:'نفس رقم الحجر تبع'} الصف ${SN[i-1][0]}.`:`الصف الأول: الحجر رقم ${M.st[0]+1} من اليسار.`).join('\n'),h.map(i=>i?`${SN[i][1][0].toUpperCase()+SN[i][1].slice(1)} row: ${D(i)?`the stone number is one ${D(i)>0?'more':'less'} than in`:'the same stone number as in'} the ${SN[i-1][1]} row.`:`First row: stone number ${M.st[0]+1} from the left.`).join('\n'),h.map(i=>i?[i,D(i),1]:[0,M.st[0],0]))});
  M.lion.forEach((t,i)=>{const q=RID[t][M.rd[t]];put(M.is[i],'lions',`الأسد ${N1[i][0]} من اليسار بيقول: «${q[0]}»`,`The ${N1[i][1]} lion from the left says: “${q[1]}”`,[i])});
  rg(4).forEach(k=>{const a=M.rope[k*2],b=M.rope[k*2+1],W=x=>x?['شدّ','pull']:['ارتاح','rest'];put(M.bs[k],'rope',`الدقّتين ${k*2+1} و${k*2+2}: ${W(a)[0]}، ${W(b)[0]}.`,`Beats ${k*2+1} and ${k*2+2}: ${W(a)[1]}, ${W(b)[1]}.`,[k,a,b])});
  [['الجرس عاش هون ألفين سنة. يمكن المكان بيشتاقله.','The bell has lived here for two thousand years. This place may miss it.'],['بالمتحف كل أولاد العالم بيقدروا يشوفوه.','In the museum, children from all over the world could see it.'],['زعتر بينام لما يسمع صوته.','Zaatar falls asleep when he hears it.'],['الدليل بيقول: القرار الحلو هو اللي بتتفقوا عليه.','The guide says: a good decision is one you all agree on.']].forEach((t,s)=>put(s,'end',...t,{}));
  return C}
export function check(M){const E=[],perm=a=>new Set(a).size===4&&a.every(x=>x>=0&&x<4),e=(c,k)=>{if(c)E.push(k)};
  e(M.lan.some(b=>b<1||b>6)||!perm(M.ls),'lamps');
  e(M.path.length!==TR||M.trk.some((row,i)=>row.length!==TC||row.filter(x=>x===0).length!==1||row[M.path[i]]!==0)||M.path.some((x,i)=>i&&Math.abs(x-M.path[i-1])>1),'tracks');
  e(new Set(M.rug).size!==6||new Set(M.tray).size!==8||!rfOk(M.rf),'rug');
  e(M.pot.some(w=>w<1||w>5)||M.pot[1]>=M.pot[0]||M.pot[2]<4||!perm(M.ps)||M.pr.filter(x=>x<0).length!==1||!M.pot.every((w,i)=>{let n=0;while(M.pr[i]>=0&&n++<5)i=M.pr[i];return n<5}),'pot');
  e(new Set(M.col).size!==4||M.col.filter(c=>c>2).length<2||!perm(M.cs),'paint');
  e(M.echo.some(n=>n<1||n>4)||heard(M).filter((n,i)=>n!==M.echo[i]).length!==1||!perm(M.es),'echo');
  e(M.st.length!==SR||M.st.some((x,i)=>x<0||x>=SC||i&&Math.abs(x-M.st[i-1])>1)||rg(4).some(s=>!M.ss.includes(s)),'stones');
  e(!perm(M.lion)||!perm(M.is),'lions');e(M.rope.length!==8||ones(M.rope)<4||!perm(M.bs),'rope');
  const C=texts(M),K=[...Object.keys(sol(M)),'end'];C.forEach((c,s)=>K.forEach(k=>e(!c[k]||c[k].t.split('¦¦').length!==2||/undefined|NaN/.test(c[k].t+c[k].d),'text '+k+' '+s)));
  return E}
