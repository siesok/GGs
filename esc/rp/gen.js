// مولّد ألغاز «محطة رم» الجديدة (بدون ولا حل محفوظ: كل نسخة بتتولّد عشوائي).
/* لغز الشيفرة (تصميم محمد): على شاشة المكتب كلمة من 6 أحرف، وكل حرف فيها بدل حرف ثاني. كل الملفات فيها نفس الرسالة (شرح اللعبة نفسه، 6 أسطر):
   3 ملفات عليها دوائر حمرا (حرفين بكل ملف، الأحرف المكتوبة على الشاشة)، والـ3 الباقية دوائر زرقا (الأحرف الصحيحة). الأحمر والأزرق اللي بنفس السطر هم حرف ومعناه، وبكل سطر زوج واحد بس.
   بالنص: [H] دائرة حمرا، (D) دائرة زرقا. */
// الدوائر على السطر الإنجليزي (الشاشة ولوحة المفاتيح إنجليزي)، وتحته معناه بالعربي بعد « // »، فاللاعب بيفهم الشرح بلغته
export const TEXT=['THE WORD ON THE DESK SCREEN IS FAKE','EVERY SINGLE LETTER WAS SWAPPED','FIND THE SCREEN LETTER MARKED IN RED','BLUE MARKS THE TRUE LETTER BEHIND IT','MATCHING PAIRS KEEP THE SAME LINE','ASK YOUR TEAM AND TYPE THE REAL WORD'],
 TEXTA=['الكلمة على شاشة المكتب ليست حقيقية','كل حرف فيها تبدّل بحرف آخر','الدائرة الحمراء: حرف مكتوب على الشاشة','الدائرة الزرقاء: الحرف الصحيح بدلاً منه','الأحمر والأزرق في السطر نفسه زوج واحد','اسألوا بعضكم، ثم اكتبوا الكلمة الصحيحة'];
const WD='ACTION ANCHOR ARTIST AUTHOR BASKET BRIDGE BRIGHT BROKEN BUTANE CARBON CASTLE CHROME COPIES COUNTY CREDIT DANGER DESIGN DIRECT DOUBLE DRAGON DRIVEN ENGLAND FALCON FAMILY FATHER FINGER FLOWER FOREST FRIDAY FRIEND FROZEN GARDEN GOLDEN GROUND HELMET HUNTER ISLAND KNIGHT LAUNCH LEADER LISTEN MAGNET MARKET MASTER METALS MINUTE MOBILE MONDAY MONKEY MOTHER NATURE NUMBER ORANGE OXYGEN PALACE PENCIL PLANET PLATES POCKET POLICE POWDER PRINCE RECORD REMOTE RESCUE ROCKET SAFETY SAMPLE SECOND SHADOW SIGNAL SILVER SIMPLE SMOKED SPIDER SPRING STREAM STRONG SUNDAY SWITCH SYMBOL TICKET TRAVEL TURKEY VOLUME WINDOW WINTER WONDER YELLOW'.split(' ').filter(w=>w.length===6&&new Set(w).size===6);
export const words=()=>[...WD];
const pk=(a,r)=>a[Math.floor(r()*a.length)],shuf=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// أي سطر بيحمل أي حرف: السطر لازم يكون فيه الحرف المكتوب والحرف الصحيح سوا
export function place(a,m,r=Math.random){const o=Array(6).fill(-1),go=(i,Q)=>{if(i===6)return true;const k=Q[i];for(const l of shuf([0,1,2,3,4,5],r))if(o[l]<0&&TEXT[l].includes(m[k])&&TEXT[l].includes(a[k])){o[l]=k;if(go(i+1,Q))return true;o[l]=-1}return false};const n=k=>TEXT.filter(t=>t.includes(m[k])&&t.includes(a[k])).length;return go(0,[0,1,2,3,4,5].sort((x,y)=>n(x)-n(y)))?o:null}
const mark=(l,ch,b,r)=>{const i=pk([...l].map((x,i)=>x===ch?i:-1).filter(i=>i>=0),r);return l.slice(0,i)+b[0]+ch+b[1]+l.slice(i+1)};
// بيرجّع {a الجواب, m المكتوب على الشاشة, c:{s1..s6} نص كل ملف}. skip = كلمات مستعملة بمكان ثاني
export function cipherGen(r=Math.random,skip=[]){const L=WD.filter(w=>!skip.includes(w));for(let t=0;t<4000;t++){const a=pk(L,r),m=pk(L,r);if(a===m||[...a].some((x,i)=>x===m[i]))continue;const o=place(a,m,r);if(!o)continue;
    // كل ملف سطرين، وتقسيم الأحمر غير تقسيم الأزرق: كل واحد بدّه شخصين
    let R,B;do{R=shuf([0,1,2,3,4,5],r);B=shuf([0,1,2,3,4,5],r)}while([0,2,4].some(i=>[0,2,4].some(j=>[R[i],R[i+1]].every(x=>x===B[j]||x===B[j+1]))));const c={};[0,1,2].forEach(i=>{const T=(P,w,b)=>TEXT.map((l,k)=>k===P[2*i]||k===P[2*i+1]?mark(l,w[o[k]],b,r):l).map((l,k)=>l+' // '+TEXTA[k]).join('\n');c['s'+(2*i+1)]=T(R,m,'[]');c['s'+(2*i+2)]=T(B,a,'()')});if(!cipherOk(m,a,c))return{a,m,c}}return null}
// فحص من نصوص الملفات نفسها. بيرجّع '' إذا تمام
export function cipherOk(m,a,C){const rd={},bl={},K=Object.keys(C);for(const s of K){const L=C[s].split('\n').map(l=>l.split(' // ')[0]);if(L.length!==6)return'أسطر';let n=0;for(let k=0;k<6;k++){if(L[k].replace(/[[\]()]/g,'')!==TEXT[k])return'النص مختلف';for(const x of L[k].matchAll(/\[([A-Z])\]/g)){if(rd[k])return'أحمر مكرر';rd[k]=x[1];n++}for(const x of L[k].matchAll(/\(([A-Z])\)/g)){if(bl[k])return'أزرق مكرر';bl[k]=x[1];n++}}if(n!==2)return'عدد الدوائر'}
  const I={};for(let k=0;k<6;k++){if(!rd[k]||!bl[k])return'سطر ناقص';if(I[rd[k]])return'حرف مكرر';I[rd[k]]=bl[k]}return[...m].map(x=>I[x]||'?').join('')===a?'':'الجواب'}

/* ===== طاولة الليزر =====
   ثلاث أشعة (r g b) من مصادرها لحسّاساتها، و8 مرايا كل وحدة مع ملف. الموشور بيمرّر الشعاع وبيعكس نسخة منه، والزجاج الملوّن بيمرّر لونه بس، والكتلة بتوقّف.
   المولّد بيبني الطرق أول، وبعدها بيجرّب كل أوضاع المرايا (256) وبيتأكد إنه في وضع واحد بس بيضوي الثلاثة. */
export const LC=10,LR=6,LD={R:[1,0],L:[-1,0],U:[0,-1],D:[0,1]},LF=[{R:'U',U:'R',L:'D',D:'L'},{R:'D',D:'R',L:'U',U:'L'}];
const grid=L=>{const g={};L.src.forEach((q,i)=>g[q.x+','+q.y]=['src',i]);L.snr.forEach((q,i)=>g[q.x+','+q.y]=['snr',i]);Object.entries(L.mr).forEach(([m,q])=>g[q.x+','+q.y]=['mr',m]);(L.pr||[]).forEach(q=>g[q.x+','+q.y]=['pr',q.o]);(L.fl||[]).forEach(q=>g[q.x+','+q.y]=['fl',q.c]);(L.wall||[]).forEach(q=>g[q[0]+','+q[1]]=['wall',0]);return g};
export function laserTrace(L,st,g=grid(L)){const lit={},seen=new Set(),pass=new Set(),Q=L.src.map(q=>[q.x,q.y,q.d,q.c]);while(Q.length){let[x,y,d,c]=Q.pop();for(;;){const k0=x+','+y+','+d+','+c;if(seen.has(k0))break;seen.add(k0);x+=LD[d][0];y+=LD[d][1];if(x<0||y<0||x>=LC||y>=LR)break;const t=g[x+','+y];if(!t){pass.add(x+','+y);continue}const[k,v]=t;if(k==='src'||k==='wall')break;if(k==='snr'){(lit[v]=lit[v]||new Set()).add(c);break}if(k==='mr'){d=LF[st[v]||0][d];continue}if(k==='pr'){Q.push([x,y,LF[v][d],c]);continue}if(k==='fl'&&c!==v)break}}
  let n=0;L.snr.forEach((q,i)=>{if(lit[i]&&lit[i].size===1&&lit[i].has(q.c))n++});return{lit,pass,n,ok:n===L.snr.length}}
export function laserCount(L){const g=grid(L),K=Object.keys(L.mr);let n=0,sq=null;for(let b=0;b<1<<K.length;b++){const st={};K.forEach((k,i)=>st[k]=b>>i&1);if(laserTrace(L,st,g).ok){n++;sq=st}}return{n,sq}}
export function laserGen(r=Math.random){const R=n=>Math.floor(r()*n);for(let t=0;t<60000;t++){const occ=new Set(),beam=new Set(),L={src:[],snr:[],mr:{},pr:[],fl:[],wall:[]},sq={},M=[],cnt=shuf([3,3,2],r);let bad=0;
    for(let ci=0;ci<3&&!bad;ci++){const c='rgb'[ci],e=R(4);let x,y,d;if(e===0){x=0;y=R(LR);d='R'}else if(e===1){x=LC-1;y=R(LR);d='L'}else if(e===2){x=1+R(LC-2);y=0;d='D'}else{x=1+R(LC-2);y=LR-1;d='U'}const k=x+','+y;if(occ.has(k)||beam.has(k)){bad=1;break}occ.add(k);L.src.push({x,y,d,c});
      for(let j=0;j<=cnt[ci];j++){const n=1+R(d==='R'||d==='L'?6:4);let ok=1;for(let s=0;s<n;s++){x+=LD[d][0];y+=LD[d][1];const q=x+','+y;if(x<0||y<0||x>=LC||y>=LR||occ.has(q)){ok=0;break}if(s<n-1)beam.add(q)}const q=x+','+y;if(!ok||beam.has(q)){bad=1;break}occ.add(q);if(j<cnt[ci]){const o=R(2);M.push({x,y,o});d=LF[o][d]}else L.snr.push({x,y,c})}}
    if(bad)continue;const ks=shuf(M,r);ks.forEach((m,i)=>{L.mr['m'+(i+1)]={x:m.x,y:m.y};sq['m'+(i+1)]=m.o});let T=laserTrace(L,sq);if(!T.ok)continue;
    // موشورين على الأشعة، وزجاج ملوّن على شعاع من لونه بس، وكتل بالأماكن الفاضية
    const free=()=>{const o=[];for(let y=0;y<LR;y++)for(let x=0;x<LC;x++)if(!occ.has(x+','+y))o.push([x,y]);return shuf(o,r)};let np=0,nf=0;for(const[x,y]of free()){if(np>=2)break;if(!T.pass.has(x+','+y))continue;L.pr.push({x,y,o:R(2)});const q=laserTrace(L,sq);if(q.ok){occ.add(x+','+y);T=q;np++}else L.pr.pop()}
    for(const[x,y]of free()){if(nf>=2)break;if(!T.pass.has(x+','+y))continue;for(const c of shuf(['r','g','b'],r)){L.fl.push({x,y,c});const q=laserTrace(L,sq);if(q.ok){occ.add(x+','+y);T=q;nf++;break}L.fl.pop()}}
    for(const[x,y]of free()){if(L.wall.length>=3)break;if(!T.pass.has(x+','+y)){L.wall.push([x,y]);occ.add(x+','+y)}}
    if(np<2||nf<1)continue;const C=laserCount(L);if(C.n!==1)continue;
    // البداية: ولا حسّاس مضوي، ومعظم المرايا بدها لفّ
    const K=Object.keys(L.mr);let st=null;for(let z=0;z<40;z++){const s={};K.forEach(k=>s[k]=r()<.68?1-sq[k]:sq[k]);if(K.filter(k=>s[k]!==sq[k]).length>=5&&laserTrace(L,s).n===0){st=s;break}}if(!st)continue;L.st=st;return{lz:L,sq}}return null}
export const laserOk=(L,sq)=>{const C=laserCount(L);return C.n!==1?'عدد الحلول '+C.n:Object.keys(sq).some(k=>C.sq[k]!==sq[k])?'الحل مختلف':laserTrace(L,L.st).n?'البداية فيها حسّاس مضوي':''};

/* ===== النفق وباب المفاعل =====
   كل ملف إله إشارة (رمز ورقم) بتضوي مرة وحدة، واللافتة فوق السبورة فيها ترتيب الرموز، والجواب الأرقام بهالترتيب. */
export const SGN=['✖','⊕','▼','◇','☐','⬠','✦','◐'];
export function tunnelGen(r=Math.random){const S=shuf(SGN,r),D=()=>String(Math.floor(r()*10)),SE=['s1','s2','s3','s4','s5','s6'],d=SE.map(D),o=shuf([0,1,2,3,4,5],r),m={};SE.forEach((s,i)=>m[s]={e:S[i],t:d[i]});const dec=[6,7].map(i=>({e:S[i],t:D()}));shuf([0,1,2,3,4,5],r).slice(0,2).forEach(i=>dec.push({e:S[i],t:String((+d[i]+1+Math.floor(r()*9))%10)}));return{m,td:{sign:o.map(i=>S[i]).join(' '),dec:shuf(dec,r)},a:o.map(i=>d[i]).join('')}}

/* ===== المخطط =====
   شاشة الطاولة مقسومة 6 أقسام (3×2)، كل قسم بينتقل وبيلف. شبكة 15×10 نقطة (5×5 بكل قسم). p الأنبوب الرئيسي من المضخة (يسار) للقلب (يمين) وبيمر على صمام واحد بكل قسم،
   dp أنابيب مقطوعة عليها صمامات معطّلة، ix القسم الأصلي لكل قطعة، st بدايتها [خانة، لفّة]. */
export const ICO=['drop','flame','bolt','snow','fan','wave','sun','moon'];
const PC=5,NX=15,NY=10,tileOf=(x,y)=>Math.floor(y/PC)*3+Math.floor(x/PC);
// حواف كل قسم: فوق ويمين وتحت ويسار، وعليها أماكن قطع الأنابيب (m رئيسي، d مقطوع)
export function mapEdges(M){const E=Array.from({length:6},()=>[[],[],[],[]]),ad=(L,c)=>{for(let i=0;i<L.length-1;i++){const[a,b]=[L[i],L[i+1]],x=a%NX,y=a/NX|0,u=b%NX,v=b/NX|0,t=tileOf(x,y),w=tileOf(u,v);if(t===w)continue;if(y===v){const o=y%PC,l=x<u?t:w,k=x<u?w:t;E[l][1].push(c+o);E[k][3].push(c+o)}else{const o=x%PC,l=y<v?t:w,k=y<v?w:t;E[l][2].push(c+o);E[k][0].push(c+o)}}};ad(M.p,'m');M.dp.forEach(L=>ad(L,'d'));E[tileOf(0,M.p[0]/NX|0)][3].push('m'+(M.p[0]/NX|0)%PC);const z=M.p[M.p.length-1];E[tileOf(NX-1,z/NX|0)][1].push('m'+(z/NX|0)%PC);return E.map(e=>e.map(s=>s.sort()))}
const rev=s=>s.map(k=>k[0]+(PC-1-k[1])).sort(),rot1=e=>[rev(e[3]),e[0],rev(e[1]),e[2]];
export const rotE=(e,r)=>{for(let i=0;i<((r%4)+4)%4;i++)e=rot1(e);return e};
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
// كم ترتيب بيوصل كل الأنابيب ببعض وبالمضخة والقلب (بيوقف عند 2)
export function mapCount(M){const E=mapEdges(M),O=E.map(e=>[0,1,2,3].map(r=>rotE(e,r))),a=M.p[0]/NX|0,b=M.p[M.p.length-1]/NX|0,need=(s,k)=>k===3&&s%3===0?(Math.floor(s/3)===Math.floor(a/PC)?['m'+a%PC]:[]):k===1&&s%3===2?(Math.floor(s/3)===Math.floor(b/PC)?['m'+b%PC]:[]):k===0&&s<3?[]:k===2&&s>2?[]:null,P=[];let n=0;const go=s=>{if(n>1)return;if(s===6){n++;return}for(let t=0;t<6;t++)if(!P.some(p=>p[0]===t))for(let r=0;r<4;r++){const e=O[t][r];let ok=1;for(let k=0;k<4&&ok;k++){const q=need(s,k);if(q&&!eq(e[k],q))ok=0}if(ok&&s%3&&!eq(e[3],O[P[s-1][0]][P[s-1][1]][1]))ok=0;if(ok&&s>2&&!eq(e[0],O[P[s-3][0]][P[s-3][1]][2]))ok=0;if(ok){P.push([t,r]);go(s+1);P.pop()}}};go(0);return n}
export function mapGen(r=Math.random){const R=n=>Math.floor(r()*n),nb=n=>{const x=n%NX,y=n/NX|0,o=[];if(x)o.push(n-1);if(x<NX-1)o.push(n+1);if(y)o.push(n-NX);if(y<NY-1)o.push(n+NX);return o};
  for(let t=0;t<20000;t++){const y1=R(NY),y2=R(NY),A=y1*NX,Z=y2*NX+NX-1,par={[A]:-1},S=[A];while(S.length){const n=S[S.length-1],o=nb(n).filter(q=>par[q]==null);if(!o.length){S.pop();continue}const q=pk(o,r);par[q]=n;S.push(q)}
    const p=[];for(let n=Z;n!==-1;n=par[n])p.unshift(n);if(p.length<38||p.length>66)continue;const vs=[...Array(6)].map(()=>[]);p.forEach((n,i)=>{if(!i||i===p.length-1)return;const a=p[i-1],b=p[i+1],x=n%NX,y=n/NX|0;if(b-n===n-a&&x%PC>0&&x%PC<4&&y%PC>0&&y%PC<4)vs[tileOf(x,y)].push(n)});if(vs.some(v=>!v.length))continue;
    const ic=shuf(ICO,r),used=new Set(p),v=vs.map(L=>pk(L,r)).sort((a,b)=>p.indexOf(a)-p.indexOf(b)).map((n,i)=>({n,i:ic[i]})),dp=[],x=[];
    for(let q=0;q<60&&dp.length<3;q++){let n=R(NX*NY);if(used.has(n))continue;const L=[n];used.add(n);while(L.length<13){const o=nb(n).filter(z=>!used.has(z));if(!o.length)break;const f=2*L[L.length-1]-(L[L.length-2]??-99);n=o.includes(f)&&r()<.6?f:pk(o,r);used.add(n);L.push(n)}
      const c=L.filter((n,i)=>i&&i<L.length-1&&L[i+1]-n===n-L[i-1]&&n%PC>0&&n%NX%PC>0&&n%NX%PC<4&&(n/NX|0)%PC>0&&(n/NX|0)%PC<4);if(L.length<5||(x.length<2&&!c.length)){continue}dp.push(L);if(x.length<2)x.push({n:pk(c,r),i:ic[6+x.length]})}
    if(dp.length<2||x.length<2)continue;const Vn=[...v,...x].map(o=>[o.n%NX,o.n/NX|0]);if(Vn.some((a,i)=>Vn.some((b,j)=>j<i&&Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))<2)))continue;const M={p,v,dp,x,sd:1+R(9999)};if(mapCount(M)!==1)continue;
    const ix=shuf([0,1,2,3,4,5],r);let st;do{const s=shuf([0,1,2,3,4,5],r);st=ix.map((t,j)=>[s[j],R(4)])}while(st.filter((q,j)=>q[0]===ix[j]).length>1||st.some((q,j)=>q[1]===0&&q[0]===ix[j])||st.filter(q=>q[1]===0).length>1);M.ix=ix;M.st=st;return M}return null}
export const mapAns=M=>[0,1,2,3,4,5].map(t=>'p'+(M.ix.indexOf(t)+1)+':0').join(',');
/* الرافعات: كل رافعة عليها رمز صمام، والترتيب = ترتيب الصمامات على الأنبوب من المضخة للقلب */
export function leverGen(M,r=Math.random){const S=shuf(['s1','s2','s3','s4','s5','s6'],r),lab={};M.v.forEach((v,i)=>lab[S[i]]=v.i);return{lab,sq:S,a:S.join(',')}}
