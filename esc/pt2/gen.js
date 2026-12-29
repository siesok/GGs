// «سرّ البتراء ٢: الجمل الضائع»: مولّد نسخ الألغاز. ما فيه ولا حل محفوظ: كل نسخة عشوائية وبتنفحص.
// كل قائمة نصوص [عربي، إنجليزي]. الأماكن دايماً من اليسار لليمين زي ما بتبيّن بالصورة، والصفوف من الأقرب للأبعد.
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1)),sh=(r,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(r,0,i);[a[i],a[j]]=[a[j],a[i]]}return a},rg=n=>[...Array(n).keys()];
export const LCOL=[['الأحمر','red'],['الأزرق','blue'],['الأخضر','green'],['الأصفر','yellow']];          // قناديل: 3 من كل لون
export const TRK=[['زعتر','Zaatar'],['جمل كبير','big camel'],['ماعز','goat'],['حصان','horse']],TR=7,TC=4; // 0 = زعتر
export const MOT=[['جمل','camel'],['نجمة','star'],['نخلة','palm tree'],['شمس','sun'],['جرّة','jar'],['عصفور','bird'],['سمكة','fish'],['زهرة','flower']];
export const HOLE=[['فوق على اليسار','top left'],['فوق بالنص','top middle'],['فوق على اليمين','top right'],['تحت على اليسار','bottom left'],['تحت بالنص','bottom middle'],['تحت على اليمين','bottom right']];
export const PART=[['فم الجرّة','mouth'],['رقبة الجرّة','neck'],['بطن الجرّة','belly'],['قاعدة الجرّة','base']],WID=[2,1,5,3];
export const PCOL=[['أحمر','red',[0]],['أصفر','yellow',[1]],['أزرق','blue',[2]],['برتقالي','orange',[0,1]],['أخضر','green',[1,2]],['بنفسجي','purple',[0,2]]];
export const DOOR=[['الشمس','sun'],['النخلة','palm'],['السمكة','fish'],['الغزال','gazelle']];
export const SR=6,SC=4;                                                                                 // حجارة البركة: 6 صفوف × 4
export const ITEM=[['الجرس','the bell'],['قطعة القماش','the piece of cloth'],['الجرّة','the jar'],['التمر','the dates']];
export const RID=[
  [['ما عندي لسان، بس إذا هزّيتني بحكي رنّ رنّ!','I have no tongue, but shake me and I say ding ding!'],['مربوط برقبة زعتر، وكل ما يمشي بغنّي معه.','I hang on Zaatar’s neck and sing with every step he takes.']],
  [['انولدت خيط فوق خيط، وكنت جزء من بساط.','I was born thread over thread, and I was part of a rug.'],['ناعمة وملوّنة، بتطويني وما بنكسر.','I am soft and colourful. You can fold me and I never break.']],
  [['كنت طين ودرت ودرت، وهلأ بطني كبير وفاضي.','I was mud and I went round and round. Now my belly is big and empty.'],['لوّنتوني بإيديكم، وبحب أشيل المي.','You painted me with your own hands, and I love to carry water.']],
  [['حلو وبنّي وجوّاي نواة، وأمي طويلة كثير.','I am sweet and brown with a stone inside, and my mother is very tall.'],['انولدت فوق على النخلة، وزعتر بيحبني كثير.','I was born high in a palm tree, and Zaatar loves me.']]];
const walk=(r,n,c)=>{const o=[ri(r,0,c-1)];while(o.length<n){const k=o[o.length-1]+ri(r,-1,1);if(k>=0&&k<c)o.push(k)}return o},turns=p=>p.filter((x,i)=>i&&x!==p[i-1]).length;
export function gen(r=Math.random){const M={};
  M.lan=rg(4).map(()=>ri(r,1,6));M.ls=sh(r,rg(4));                                                      // بتات القناديل الضاوية من كل لون، ومين معه اللون
  do M.path=walk(r,TR,TC);while(turns(M.path)<3);                                                       // أثر زعتر بكل صف
  M.trk=M.path.map((p,i)=>{const o=sh(r,[1,2,3]);return rg(TC).map(c=>c===p?0:o.pop())});
  const m=sh(r,rg(8));M.rug=m.slice(0,6);M.tray=sh(r,m);M.rs=sh(r,[0,1,2,3,...sh(r,rg(4)).slice(0,2)]);
  do M.pot=rg(4).map(()=>ri(r,1,5));while(M.pot.some((w,i)=>i&&w===M.pot[i-1])||new Set(M.pot).size<3||M.pot.join()===WID.join());M.ps=sh(r,rg(4));
  do M.col=sh(r,rg(6)).slice(0,4);while(M.col.filter(c=>c>2).length<2);M.cs=sh(r,rg(4));
  do M.echo=rg(4).map(()=>ri(r,1,4));while(new Set(M.echo).size<3);M.zt=ri(r,0,3);M.es=sh(r,rg(4));
  do M.st=walk(r,SR,SC);while(turns(M.st)<3);M.ss=[...sh(r,rg(4)),...sh(r,rg(4)).slice(0,2)];
  M.lion=sh(r,rg(4));M.rd=rg(4).map(()=>ri(r,0,1));M.is=sh(r,rg(4));                                    // lion[i] = الغرض اللي بدّه الأسد i
  do M.rope=rg(8).map(()=>+(r()<.55));while(!M.rope[0]||ones(M.rope)<4||ones(M.rope)>5||/000|111/.test(M.rope.join('')+M.rope.join('')));M.bs=sh(r,rg(4));
  return M}
const ones=a=>a.reduce((x,y)=>x+y,0);
export const heard=M=>M.echo.map((n,i)=>n+(i===M.zt));
export const sol=M=>({lamps:M.lan.join(),tracks:M.path.join(),rug:M.rug.join(),pot:M.pot.join(),paint:M.col.join(),echo:String(M.zt),stones:M.st.join(),lions:M.lion.join(),rope:M.rope.join('')});
const N1=[['الأول','first'],['الثاني','second'],['الثالث','third'],['الرابع','fourth']],NF=[['الأولى','first'],['الثانية','second'],['الثالثة','third'],['الرابعة','fourth']],SN=[['الأول','first'],['الثاني','second'],['الثالث','third'],['الرابع','fourth'],['الخامس','fifth'],['السادس','sixth']],TM=[['مرة وحدة','once'],['مرتين','twice'],['3 مرات','3 times'],['4 مرات','4 times']];
// دفتر كل لاعب: t = النص (عربي¦¦إنجليزي)، d = بيانات الرسمة اللي بترسمها اللعبة على الصفحة
export function texts(M){const C=[{},{},{},{}],put=(s,k,a,e,d)=>{C[s][k]={t:a+'¦¦'+e,d:JSON.stringify(d)}};
  const on=b=>rg(3).filter(i=>b>>i&1),J=(a,l)=>a.map(i=>N1[i][l]).join(l?' and the ':' و');
  M.lan.forEach((b,c)=>put(M.ls[c],'lamps',`من القناديل باللون ${LCOL[c][0]}، ضوّوا ${J(on(b),0)} من اليسار.`,`Of the ${LCOL[c][1]} lanterns, light the ${J(on(b),1)} from the left.`,{c,b}));
  [['أثر زعتر مدوّر وفيه أصبعين كبار، وما فيه ولا حافر.','Zaatar’s footprint is round with two big toes, and no hoof.'],['زعتر لسا صغير! الأثر الكبير لأمّه، مش إله.','Zaatar is still little! The big print is his mother’s, not his.'],['الماعز أثره شقّين رفاع زي حبتين فاصوليا.','A goat’s print is two thin halves, like two beans.'],['أثر الحصان زي حدوة، وما فيه أصابع.','A horse’s print looks like a horseshoe, with no toes.']].forEach((t,s)=>put(s,'tracks',...t,{k:s}));
  rg(4).forEach(s=>{const h=rg(6).filter(i=>M.rs[i]===s);put(s,'rug',h.map(i=>`${HOLE[i][0]}: ${MOT[M.rug[i]][0]}`).join('، ')+'.',h.map(i=>`${HOLE[i][1]}: ${MOT[M.rug[i]][1]}`).join(', ')+'.',h.map(i=>[i,M.rug[i]]))});
  M.pot.forEach((w,i)=>put(M.ps[i],'pot',`عرض ${PART[i][0]}: ${w}${w>2?' أصابع':w>1?' (أصبعين)':' (أصبع واحد)'}.`,`The ${PART[i][1]} of the jar is ${w} finger${w>1?'s':''} wide.`,[i,w]));
  M.col.forEach((c,i)=>{const m=M.col.filter(x=>x>2),q=m[i%m.length],P=PCOL[q];put(M.cs[i],'paint',`الخط ${N1[i][0]} من فوق لونه ${PCOL[c][0]}. وسرّ الخلط: ${PCOL[P[2][0]][0]} مع ${PCOL[P[2][1]][0]} بيعطوا ${P[0]}.`,`The ${N1[i][1]} stripe from the top is ${PCOL[c][1]}. Mixing secret: ${PCOL[P[2][0]][1]} and ${PCOL[P[2][1]][1]} make ${P[1]}.`,[i,c,q])});
  M.echo.forEach((n,i)=>put(M.es[i],'echo',`ممر ${DOOR[i][0]} بيرد الصوت ${TM[n-1][0]} لما يكون فاضي.`,`The ${DOOR[i][1]} passage echoes ${TM[n-1][1]} when it is empty.`,[i,n]));
  rg(4).forEach(s=>{const h=rg(SR).filter(i=>M.ss[i]===s);put(s,'stones',h.map(i=>`بالصف ${SN[i][0]}، الحجر ${N1[M.st[i]][0]} من اليسار ثابت.`).join('\n'),h.map(i=>`In the ${SN[i][1]} row, the ${N1[M.st[i]][1]} stone from the left is steady.`).join('\n'),h.map(i=>[i,M.st[i]]))});
  M.lion.forEach((t,i)=>{const q=RID[t][M.rd[t]];put(M.is[i],'lions',`الأسد ${N1[i][0]} من اليسار بيقول: «${q[0]}»`,`The ${N1[i][1]} lion from the left says: “${q[1]}”`,[i])});
  rg(4).forEach(k=>{const a=M.rope[k*2],b=M.rope[k*2+1],W=x=>x?['شدّ','pull']:['ارتاح','rest'];put(M.bs[k],'rope',`الدقّتين ${k*2+1} و${k*2+2}: ${W(a)[0]}، ${W(b)[0]}.`,`Beats ${k*2+1} and ${k*2+2}: ${W(a)[1]}, ${W(b)[1]}.`,[k,a,b])});
  [['الجرس عاش هون ألفين سنة. يمكن المكان بيشتاقله.','The bell has lived here for two thousand years. This place may miss it.'],['بالمتحف كل أولاد العالم بيقدروا يشوفوه.','In the museum, children from all over the world could see it.'],['زعتر بينام لما يسمع صوته.','Zaatar falls asleep when he hears it.'],['الدليل بيقول: القرار الحلو هو اللي بتتفقوا عليه.','The guide says: a good decision is one you all agree on.']].forEach((t,s)=>put(s,'end',...t,{}));
  return C}
export function check(M){const E=[],perm=a=>new Set(a).size===4&&a.every(x=>x>=0&&x<4),e=(c,k)=>{if(c)E.push(k)};
  e(M.lan.some(b=>b<1||b>6)||!perm(M.ls),'lamps');
  e(M.path.length!==TR||M.trk.some((row,i)=>row.length!==TC||row.filter(x=>x===0).length!==1||row[M.path[i]]!==0)||M.path.some((x,i)=>i&&Math.abs(x-M.path[i-1])>1),'tracks');
  e(new Set(M.rug).size!==6||new Set(M.tray).size!==8||rg(4).some(s=>!M.rs.includes(s)),'rug');
  e(M.pot.some(w=>w<1||w>5)||M.pot.join()===WID.join()||!perm(M.ps),'pot');
  e(new Set(M.col).size!==4||M.col.filter(c=>c>2).length<2||!perm(M.cs),'paint');
  e(M.echo.some(n=>n<1||n>4)||heard(M).filter((n,i)=>n!==M.echo[i]).length!==1||!perm(M.es),'echo');
  e(M.st.length!==SR||M.st.some((x,i)=>x<0||x>=SC||i&&Math.abs(x-M.st[i-1])>1)||rg(4).some(s=>!M.ss.includes(s)),'stones');
  e(!perm(M.lion)||!perm(M.is),'lions');e(M.rope.length!==8||ones(M.rope)<4||!perm(M.bs),'rope');
  const C=texts(M),K=[...Object.keys(sol(M)),'end'];C.forEach((c,s)=>K.forEach(k=>e(!c[k]||c[k].t.split('¦¦').length!==2||/undefined|NaN/.test(c[k].t+c[k].d),'text '+k+' '+s)));
  return E}
