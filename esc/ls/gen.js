// «آخر إشارة» (الشكل الجديد): مولّد نسخ الألغاز. ما فيه ولا حل محفوظ: كل نسخة عشوائية وبتنفحص.
export const MODS=[['الراديو','RADIO'],['المضخات','PUMPS'],['الصحن','DISH'],['البوابة','GATE']];
export const PEAKS=[['القمة المكسورة','the broken peak'],['البرج','the tower'],['القمة العالية','the tall peak'],['الصخرة المدوّرة','the round rock']];
export const SCOL=[['أزرق','blue'],['أصفر','yellow'],['أحمر','red']];
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1)),sh=(r,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(r,0,i);[a[i],a[j]]=[a[j],a[i]]}return a},rg=n=>[...Array(n).keys()];
export const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const P4=perms([0,1,2,3]);
// أرقام من نقط 5×8 (كل شريط بيحمل سطرين منها)
const F=['01110 10001 10011 10101 10101 11001 10001 01110','00100 01100 10100 00100 00100 00100 00100 11111','01110 10001 00001 00010 00100 01000 10000 11111','11110 00001 00001 01110 00001 00001 00001 11110','00010 00110 01010 10010 10010 11111 00010 00010','11111 10000 10000 11110 00001 00001 10001 01110','01110 10000 10000 11110 10001 10001 10001 01110','11111 00001 00001 00010 00100 00100 01000 01000','01110 10001 10001 01110 10001 10001 10001 01110','01110 10001 10001 10001 01111 00001 00001 01110'].map(d=>d.split(' ').map(l=>[...l].map(Number)));
export const COLS=23,SHM=6,TLEN=COLS+SHM;            // عرض الشباك المضوي، أكبر إزاحة، طول الشريط
const rowOf=(code,y)=>code.flatMap((d,i)=>[...F[d][y],...(i<3?[0]:[])]);
export const lit=(tape,k)=>tape.map(r=>r.slice(k,k+COLS)); // اللي بيبيّن من الشريط لما ينزاح k خانات
// 4: كم قراءة صحيحة (4 أرقام) ممكن تطلع من كل الترتيبات والإزاحات
export function tapeReads(tapes){const M=tapes.map(t=>[0,1,2,3].map(r=>rg(SHM+1).map(k=>{const L=lit(t,k);
    if(L.some(l=>l[5]||l[11]||l[17]))return null;const m=[0,1,2,3].map(p=>{let b=0;F.forEach((f,d)=>{if([0,1].every(y=>f[r*2+y].every((v,x)=>v===L[y][p*6+x])))b|=1<<d});return b});return m.every(Boolean)?m:null})));
  const out=[];P4.forEach(o=>{const go=(r,m,ks)=>{if(r===4){out.push({o,ks,n:m});return}M[o[r]][r].forEach((q,k)=>{if(!q)return;const z=m.map((v,p)=>v&q[p]);if(z.every(Boolean))go(r+1,z,[...ks,k])})};go(0,[1023,1023,1023,1023],[])});return out}
function tape4(r,code,rail,shift){return[0,1,2,3].map(s=>{const R=rail[s],k=shift[R];return[0,1].map(y=>{const core=rowOf(code,R*2+y);return rg(TLEN).map(x=>x>=k&&x<k+COLS?core[x-k]:+(r()<.5))})})}
// أشرطة لرقم معيّن: بتنعاد القرعة لحد ما يصير في رقم واحد بس ممكن ينقرا
export function tapes(r,code,rail,sh,max=1e9){for(let t=0;t<max;t++){const T=tape4(r,code,rail,sh),q=tapeReads(T);if(q.length===1&&q[0].n.every((b,i)=>b===1<<code[i]))return T}return null}
// 6: شروط ترتيب الوحدات (الخانات من اليسار لليمين 0..3)
export const CT={nx:([a,b],p)=>p[b]===p[a]+1,adj:([a,b],p)=>Math.abs(p[a]-p[b])===1,far:([a,b],p)=>Math.abs(p[a]-p[b])>1,bef:([a,b],p)=>p[a]<p[b],end:([a],p)=>p[a]===0||p[a]===3,mid:([a],p)=>p[a]===1||p[a]===2};
export const ctT={nx:['وحدة «A» لازقة بوحدة «B» من جهة اليسار.','“A” is right beside “B”, on its left.'],adj:['وحدة «A» ووحدة «B» جنب بعض.','“A” and “B” are side by side.'],far:['وحدة «A» ووحدة «B» مش جنب بعض.','“A” and “B” are not side by side.'],bef:['وحدة «A» أبعد لليسار من وحدة «B»، ومش شرط تكون جنبها.','“A” is further left than “B”, but not always right beside it.'],end:['وحدة «A» على طرف من أطراف اللوحة.','“A” is at one end of the panel.'],mid:['وحدة «A» مش على أي طرف.','“A” is not at either end.']};
export const baySol=c=>P4.filter(p=>c.every(([k,a])=>CT[k](a,p)));
export function bays(r,p0){const all=[];rg(4).forEach(a=>{all.push(['end',[a]],['mid',[a]]);rg(4).forEach(b=>{if(a!==b){all.push(['nx',[a,b]],['bef',[a,b]]);if(a<b)all.push(['adj',[a,b]],['far',[a,b]])}})});
  for(;;){const p=p0||sh(r,[0,1,2,3]),c=sh(r,all.filter(([k,a])=>CT[k](a,p))).slice(0,4);if(new Set(c.map(x=>x[0])).size<3)continue;if(baySol(c).length!==1)continue;if(c.some((_,i)=>baySol(c.filter((_,j)=>j!==i)).length===1))continue;return{p,c}}}
// 8: ضغط كل ماسورة من صمامها وجيرانه
export const KV=.3,press=v=>v.map((x,i)=>x+KV*((v[i-1]||0)+(v[i+1]||0)));
// 9: نجوم إلها لون ولمعان وارتفاع وموقع، ولكل صفة نجمة تمويه بتختلف فيها بس
export const starFit=(S,c)=>S.filter(s=>c.every(([k,v])=>s[k]===v));
export function sky(r,t0){const N=[3,2,2,4],t=t0||N.map(n=>ri(r,0,n-1)),S=[t],has=x=>S.some(s=>s.join()===x.join());rg(4).forEach(k=>{const d=[...t];d[k]=(d[k]+ri(r,1,N[k]-1))%N[k];S.push(d)});
  while(S.length<12){const x=N.map(n=>ri(r,0,n-1));if(!has(x)&&S.filter(s=>s[2]===x[2]&&s[3]===x[3]).length<3)S.push(x)}
  const st=sh(r,S);return{st,t:st.findIndex(s=>s===t),c:t.map((v,k)=>[k,v])}}
export function gen(r=Math.random){
  const M={};
  // 2: قناة كل شاشة، ومين بيبيّن فيها، ومين معه رقمها
  M.ch=sh(r,rg(11).map(x=>x+2)).slice(0,4);M.who=sh(r,[0,1,2,3]);do M.chp=sh(r,[0,1,2,3]);while(M.chp.some((s,i)=>s===M.who[i]));
  M.rail=sh(r,[0,1,2,3]);                            // شريط العالم s على السكة rail[s] (0 فوق)
  // 3
  M.f=ri(r,3,7);M.a=ri(r,2,5);do M.sh=rg(4).map(()=>ri(r,1,SHM));while(new Set(M.sh).size<3);M.rp=sh(r,[0,1,2,3]);
  // 4
  for(;;){M.code=sh(r,rg(10)).slice(0,4);if(!M.code[0])continue;M.tp=tape4(r,M.code,M.rail,M.sh);const q=tapeReads(M.tp);if(q.length===1&&q[0].n.every((b,i)=>b===1<<M.code[i]))break}
  // 5: 12 صندوق (3 رفوف × 4)، الكاميرا من ورا فاليمين بيصير يسار
  const mir=i=>(i>>2)*4+3-(i&3);do M.box=sh(r,rg(12)).slice(0,4);while(M.box.filter(b=>M.box.includes(mir(b))).length||new Set(M.box.map(b=>b>>2)).size<2);M.cam=M.box.map(mir);
  // 6
  const b=bays(r);M.bay=b.p;M.ct=b.c;M.amp=sh(r,[5,10,15,20]);
  // 7: سلك الخانة i بيوصل للمقبس wire[i]
  do M.wire=sh(r,[0,1,2,3]);while(M.wire.filter((x,i)=>x===i).length>1);
  // 8
  do M.v=rg(4).map(()=>ri(r,2,8));while(new Set(M.v).size<3);M.pr=press(M.v).map(x=>Math.round(x*10)/10);M.vp=sh(r,[0,1,2,3]);
  // 9
  const s=sky(r);M.st=s.st;M.star=s.t;M.sc=s.c;M.sp=sh(r,[0,1,2,3]);
  // 10: نغمة كل قفل، واللحن
  M.tone=sh(r,[0,1,2,3]);do{M.tune=[ri(r,0,3)];while(M.tune.length<6){const x=ri(r,0,3);if(x!==M.tune[M.tune.length-1])M.tune.push(x)}}while(new Set(M.tune).size<4);M.lk=sh(r,[0,1,2,3]);// القفل i بيرد على صاحب المقعد lk[i]
  return M}
// كل لفّة صمام: عدّاده +10 وجيرانه +3
export const gaugeOf=v=>v.map((x,i)=>10*x+3*((v[i-1]||0)+(v[i+1]||0)));
// أسماء العلماء (بترتيب المقاعد s1…s4)، ونصوص الدفاتر: كل دفتر إله سطره من كل لغز
export const WHO=[['د. نعمان','Dr. Numan'],['د. سلمى','Dr. Salma'],['المهندس رائد','Engineer Raed'],['د. هيام','Dr. Hiyam']];
const ORD=[['الأولى','first'],['الثانية','second'],['الثالثة','third'],['الرابعة','fourth']];
export function texts(M){const C=[{},{},{},{}],L=(a,e)=>a+'¦¦'+e,put=(s,k,a,e)=>{C[s][k]={t:L(a,e)}};
  [['أمسك المقبض الخشب ولفّ الدولاب مع عقارب الساعة.','Hold the wooden handle and turn the wheel clockwise.'],['الإبرة لازم تضل جوّا القوس الأخضر.','The needle has to stay inside the green arc.'],['لفّة كل ثانية تقريباً، وبدون توقف.','About one full turn every second, without stopping.'],['إذا استعجلت بيفصل القاطع، وبترجع من الأول.','If you rush it, the breaker trips and you start again.']].forEach((t,s)=>put(s,'gen',...t));
  M.chp.forEach((s,i)=>put(s,'screens',`الشاشة ${ORD[i][0]} من اليسار بدها القناة ${M.ch[i]}.`,`The ${ORD[i][1]} screen from the left is on channel ${M.ch[i]}.`));
  [[`الموجة الصح إلها ${M.f} قمم على الشاشة.`,`The right wave has ${M.f} peaks on the screen.`],[`الموجة الصح ارتفاعها ${M.a===2?'مربعين':M.a+' مربعات'} من خط النص لفوق.`,`The right wave rises ${M.a} squares above the middle line.`],['بعد ما تصفى الموجة بتسمعوا أربع مجموعات صفّات. الأولى للسكة اللي فوق، والرابعة للسكة اللي تحت.','When the wave is clean you hear four groups of beeps. The first is for the top rail, the fourth for the bottom rail.'],['كل صفّة يعني خانة وحدة: قد ما بيصفّر الراديو، قد ما بينسحب الشريط لليسار.','Every beep is one step: pull the tape to the left once for each beep.']].forEach((t,i)=>put(M.rp[i],'radio',...t));
  [['الطاولة ما بتضوي إلا لما تنحط الأشرطة الأربعة.','The table only lights up when all four tapes are on it.'],['شوفوا وجوهنا بالتسجيل: كل واحد فينا حط شريطه على سكته.','Look at our faces in the recording: each of us put our own tape on its rail.'],['الرقم اللي بيطلع على طرف الزجاج هو عدد الخانات اللي انسحبها الشريط لليسار.','The number at the edge of the glass is how many steps the tape has been pulled to the left.'],['لما يترتّبوا صح، الضو بيكتب أربع أرقام. هدول رقم قفل الباب.','When they are in place, the light writes four digits. That is the number of the door lock.']].forEach((t,s)=>put(s,'tape',...t));
  [['خبّينا وحدات الطاقة الأربع بصناديق الرفوف. باقي الصناديق فاضية وعليها إنذار.','We hid the four power units in the boxes on the shelves. The other boxes are empty, and alarmed.'],['ركّبت كاميرا ورا الرفوف، وصورتها بتطلع على شاشات غرفة التحكم.','I put a camera behind the shelves. Its picture shows on the control room screens.'],['الوحدة الشغّالة ضوّها بيطلع من فتحة التهوية، بس من ظهر الصندوق.','A live unit glows through the air vent, but only at the back of the box.'],['لما تحط إيدك على صندوق بيهتز، والكاميرا بتشوفه من الجهة الثانية.','A box shakes when you touch it, and the camera sees it from the other side.']].forEach((t,s)=>put(s,'shelves',...t));
  M.ct.forEach(([k,a],s)=>{const f=(q,l)=>ctT[k][l].replace(/([«“])A/,'$1'+MODS[a[0]][l]).replace(/([«“])B/,'$1'+(a[1]==null?'':MODS[a[1]][l]));put(s,'panel',f(k,0),f(k,1))});
  [['كل خانة باللوحة إلها سلك، بس الأسلاك ملخبطة وما بنعرف وين بيوصل كل واحد.','Every bay on the panel has a cable, but they are tangled and nobody knows where each one ends.'],['إذا شدّيت سلك من تحت اللوحة، بيهتز طرفه الثاني جوّا صندوق الفيوزات.','Pull a cable under the panel, and its other end shakes inside the fuse box.'],['الفيوز لازم يكون بنفس رقم الوحدة اللي على سلكه.','The fuse must have the same number as the unit on its cable.'],['بعد ما تركبوا الفيوزات الأربعة ارفعوا الذراع. إذا في غلط بينفجروا كلهم.','When all four fuses are in, lift the lever. One mistake and they all blow.']].forEach((t,s)=>put(s,'wires',...t));
  const GA=[['الأول','first'],['الثاني','second'],['الثالث','third'],['الرابع','fourth']],pr=gaugeOf(M.v);M.vp.forEach((g,s)=>put(s,'steam',`العدّاد ${GA[g][0]} من اليسار لازم يوقف على ${pr[g]}.`,`The ${GA[g][1]} gauge from the left has to stop at ${pr[g]}.`));
  const DT=[v=>[`النجمة اللي بعتت الإشارة لونها ${SCOL[v][0]}.`,`The star that sent the signal is ${SCOL[v][1]}.`],v=>v?['النجمة اللي بعتت الإشارة بترمش.','The star that sent the signal is blinking.']:['النجمة اللي بعتت الإشارة ضوّها ثابت، ما بترمش.','The star that sent the signal has a steady light. It does not blink.'],v=>v?['النجمة اللي بعتت الإشارة عالية بالسما، من الصف اللي فوق.','The star that sent the signal is high in the sky, in the upper row.']:['النجمة اللي بعتت الإشارة واطية بالسما، من الصف اللي تحت.','The star that sent the signal is low in the sky, in the lower row.'],v=>[`النجمة اللي بعتت الإشارة فوق ${PEAKS[v][0]}.`,`The star that sent the signal is above ${PEAKS[v][1]}.`]];
  M.sc.forEach(([k,v])=>put(M.sp[k],'dish',...DT[k](v)));
  [['بالإشارة لحن من ست نغمات. ما بينسمع إلا من السماعات اللي عند الشباك.','The signal carries a tune of six notes. You can only hear it in the headphones by the window.'],['كل قرص نحاس على البوابة بيرنّ بنغمة. دقّوا نفس اللحن وبنفس الترتيب.','Each brass disc on the gate rings with one note. Knock the same tune, in the same order.'],['إبرة العدّاد بتوقف على علامة من 1 لـ4 مع كل نغمة، والقرص لما يندق بيبيّن حلقات بنفس العدد.','With every note the needle stops at a mark from 1 to 4, and a disc shows the same number of rings when it is knocked.'],['كل قرص بيرد على واحد فيكم بس، والاسم مكتوب تحته بالطباشير. وإذا وقفتوا كثير، الألسنة بترجع.','Each disc answers only one of you: the name is chalked under it. If you wait too long, the bolts slide back.']].forEach((t,s)=>put(s,'bolts',...t));
  [['قضّيت عمري أستنى هالإشارة. إذا ما ردّينا، ما في حدا رح يعرف شو صار فينا.','I waited for this signal all my life. If nobody answers it, no one will ever know what happened to us.'],['الإشارة صارت أقوى كل ليلة. اللي بيبعتها عم يقرّب، والرد رح يدلّه على مكانكم.','The signal grew stronger every night. Whoever sends it is coming closer, and a reply will show them where you are.'],['الجهاز بيبعت لكل الجهات. ما حدا بيقدر يختار مين بيسمع الرد.','The transmitter sends in every direction. Nobody can choose who hears the reply.'],['ما حدا خطفنا. سمعنا الصوت، وفتحنا الباب، ومشينا باتجاهه.','Nobody took us. We heard the sound, opened the door, and walked towards it.']].forEach((t,s)=>put(s,'end',...t));
  return C}
export const sol=M=>({screens:M.ch.join(),radio:M.f+','+M.a,tape:M.code.join(''),shelves:[...M.box].sort((a,b)=>a-b).join(),panel:[0,1,2,3].map(i=>M.bay.indexOf(i)).join(),wires:[0,1,2,3].map(k=>M.amp[M.bay.indexOf(M.wire.indexOf(k))]).join(),steam:M.v.join(),dish:String(M.star),bolts:M.tune.map(t=>M.tone.indexOf(t)).join()});
export function check(M){const E=[],q=tapeReads(M.tp);if(q.length!==1||q[0].n.some((b,i)=>b!==1<<M.code[i]))E.push('tape');else{const[{o,ks}]=q;if(o.some((s,R)=>M.rail[s]!==R)||ks.join()!==M.sh.join())E.push('tape-pos')}
  const P=baySol(M.ct);if(P.length!==1||P[0].join()!==M.bay.join())E.push('panel');M.ct.forEach((_,i)=>{if(baySol(M.ct.filter((_,j)=>j!==i)).length<2)E.push('panel-extra')});
  const c=M.sc,f=starFit(M.st,c);if(f.length!==1||M.st.indexOf(f[0])!==M.star)E.push('dish');c.forEach((_,i)=>{if(starFit(M.st,c.filter((_,j)=>j!==i)).length<2)E.push('dish-extra')});
  if(M.box.some(b=>M.cam.includes(b)))E.push('shelves');if(new Set(M.ch).size<4)E.push('screens');if(new Set(M.tune).size<4||new Set(M.tone).size<4||new Set(M.lk).size<4)E.push('bolts');{const P=gaugeOf(M.v).join();let n=0;for(let i=0;i<1e4;i++)if(gaugeOf([i/1000|0,(i/100|0)%10,(i/10|0)%10,i%10]).join()===P)n++;if(n!==1)E.push('steam')}return E}
