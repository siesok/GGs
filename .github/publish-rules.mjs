// نشر database.rules.json على Firebase لحاله بعد كل Merge. بدون أي مكتبة خارجية.
// المفتاح من أسرار GitHub (FIREBASE_KEY) وما بينطبع أبداً: السجل هون عام، فكل رسائل الخطأ مكتوبة بإيدنا.
import {readFileSync} from 'node:fs';
import {createSign} from 'node:crypto';
const PROJECT='gg-gathering-games',DB=process.env.RULES_DB||'https://gg-gathering-games-default-rtdb.europe-west1.firebasedatabase.app',TOK=process.env.RULES_TOKEN_URL||'https://oauth2.googleapis.com/token';
const say=(k,m)=>console.log(`::${k} title=قواعد Firebase::${m}`),stop=m=>{say('error',m);process.exit(1)};
const text=readFileSync('database.rules.json','utf8');let rules;
try{rules=JSON.parse(text)}catch{stop('ملف القواعد فيه خطأ بالصياغة، وما انتشر شي.')}
if(!rules.rules||!rules.rules.rooms||!rules.rules.users)stop('ملف القواعد ناقص، وما انتشر شي.');
const raw=(process.env.FIREBASE_KEY||'').trim();
if(!raw){say('warning','المفتاح FIREBASE_KEY لسا ما انحط بأسرار GitHub، فالقواعد ما انتشرت.');process.exit(0)}
let key;try{key=JSON.parse(raw)}catch{stop('المفتاح مش منسوخ كامل. انسخ الملف كله من أول { لآخر }، وحطه من جديد.')}
if(key.type!=='service_account'||!key.client_email||!key.private_key)stop('هاد مش ملف المفتاح الصح. نزّله من Firebase ← Service accounts ← Generate new private key.');
if(key.project_id!==PROJECT)stop('المفتاح لمشروع Firebase ثاني.');
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url'),now=Math.floor(Date.now()/1000);let jwt;
try{const h=b64({alg:'RS256',typ:'JWT'})+'.'+b64({iss:key.client_email,scope:'https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/firebase.database',aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+600});
  jwt=h+'.'+createSign('RSA-SHA256').update(h).sign(key.private_key,'base64url')}catch{stop('المفتاح مش منسوخ كامل. انسخه وحطه من جديد.')}
const req=async(u,o)=>{for(let i=0;;i++)try{const r=await fetch(u,{...o,signal:AbortSignal.timeout(30000)});if(r.status>=500&&i<3)throw 0;return r}catch{if(i>=3)stop('ما قدرنا نوصل لـFirebase. جرّب بعد شوي من زر Re-run.');await new Promise(r=>setTimeout(r,2000*2**i))}};
const t=await req(TOK,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:jwt})}),tk=(await t.json().catch(()=>({}))).access_token;
if(!tk)stop('Google رفض المفتاح. غالباً انحذف أو انوقف، فنزّل مفتاح جديد.');
const U=DB+'/.settings/rules.json',H={authorization:'Bearer '+tk},same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),live=async()=>{const r=await req(U,{headers:H});if(!r.ok)stop('المفتاح ما إله صلاحية على قواعد قاعدة البيانات ('+r.status+').');try{return JSON.parse(await r.text())}catch{return null}};
if(same(await live(),rules)){say('notice','القواعد المنشورة هي نفسها، ما في شي جديد.');process.exit(0)}
const p=await req(U,{method:'PUT',headers:{...H,'content-type':'application/json'},body:text}),j=await p.json().catch(()=>({}));
if(!p.ok||j.status!=='ok')stop('Firebase رفض القواعد، والقديمة بتضل شغّالة: '+String(j.error||p.status).replace(/\s+/g,' ').slice(0,300));
if(!same(await live(),rules))stop('انبعتت القواعد بس اللي على Firebase مش مطابق. افتح تبويب Rules وتأكد.');
say('notice','تم نشر القواعد الجديدة على Firebase.');
