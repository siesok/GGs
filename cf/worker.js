// سيرفر GGS على Cloudflare: بيعرض ملفات الموقع زي ما هي، وبيستلم إشعارات الدفع من Paddle على /api/pay/hook
// الأسرار بتنحط من لوحة Cloudflare بس (Settings ← Variables and Secrets)، وممنوع تنكتب هون:
//   FIREBASE_KEY مفتاح Firebase، PADDLE_SECRET توقيع الدفع الحقيقي، PADDLE_SANDBOX_SECRET توقيع التجربة
// السيرفر بيدخل على قاعدة البيانات باسم gg-pay، والقواعد بتسمحله يسجّل عمليات الدفع وعملاتها بس، ولا شي ثاني.
import {PACKS} from '../ui/js/packs.js';
export {Rooms} from './rooms.js';
const DB0='https://gg-gathering-games-default-rtdb.europe-west1.firebasedatabase.app',WHO=encodeURIComponent('{"uid":"gg-pay"}'),T=new TextEncoder();
const say=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const b64=b=>btoa(typeof b==='string'?b:String.fromCharCode(...new Uint8Array(b))).replace(/=+$/,'').replace(/\+/g,'-').replace(/\//g,'_');

// ---------- الدخول على Firebase ----------
let TK=null,TX=0;
async function token(env){
  if(env.DB_TOKEN)return env.DB_TOKEN; // المحاكي بس
  if(TK&&Date.now()<TX)return TK;
  const k=JSON.parse(env.FIREBASE_KEY),n=Math.floor(Date.now()/1000),h=b64('{"alg":"RS256","typ":"JWT"}')+'.'+b64(JSON.stringify({iss:k.client_email,scope:'https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/firebase.database',aud:'https://oauth2.googleapis.com/token',iat:n,exp:n+3600}));
  const der=Uint8Array.from(atob(k.private_key.replace(/-----[^-]+-----|\s/g,'')),c=>c.charCodeAt(0)),key=await crypto.subtle.importKey('pkcs8',der,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['sign']);
  const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:h+'.'+b64(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key,T.encode(h)))})}),j=await r.json().catch(()=>({}));
  if(!j.access_token)throw new Error('google '+r.status);TK=j.access_token;TX=Date.now()+3e6;return TK}
async function db(env,path,method,body){
  const ns=env.DB_NS?'&ns='+env.DB_NS:'';
  return fetch((env.DB_URL||DB0)+'/'+path+'.json?auth_variable_override='+WHO+ns,{method:method||'GET',headers:{authorization:'Bearer '+await token(env)},body:body?JSON.stringify(body):undefined})}
async function val(env,path){const r=await db(env,path);if(!r.ok)throw new Error('read '+r.status);return r.json()}

// ---------- التوقيع: مين بعت الإشعار ----------
const same=(a,b)=>{if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0};
async function hmac(secret,msg){const k=await crypto.subtle.importKey('raw',T.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return [...new Uint8Array(await crypto.subtle.sign('HMAC',k,T.encode(msg)))].map(x=>x.toString(16).padStart(2,'0')).join('')}
// بيرجّع 'live' أو 'test' أو '' (توقيع غلط أو إشعار قديم أكثر من 5 دقائق)
async function signedBy(env,head,raw){
  const P=String(head||'').split(';').map(x=>x.split('=')),ts=(P.find(x=>x[0]==='ts')||[])[1],H=P.filter(x=>x[0]==='h1').map(x=>x[1]||'');
  if(!/^\d{9,12}$/.test(ts||'')||!H.length||Math.abs(Date.now()/1000-ts)>300)return '';
  for(const [k,s] of [['live',env.PADDLE_SECRET],['test',env.PADDLE_SANDBOX_SECRET]])if(s){const m=await hmac(s,ts+':'+raw);if(H.some(h=>same(h,m)))return k}
  return ''}

// ---------- الإشعارات ----------
const ID=x=>/^[a-z]{3}_[a-z0-9]{10,40}$/.test(x||'');
async function bought(env,d,test){
  const u=(d.custom_data||{}).uid;if(!ID(d.id))return say({e:'id'},400);
  if(!/^[A-Za-z0-9]{10,64}$/.test(u||'')){console.error('دفعة بدون لاعب',d.id);return say({e:'uid'},422)}
  let cf={};try{cf=JSON.parse(await val(env,'config/pay')||'{}')}catch(e){if(!(e instanceof SyntaxError))throw e}
  const ids=(test?cf.idt:cf.id)||{};let c=0,i=0;const k=[],pk={};
  for(const it of d.items||[]){const p=PACKS.find(x=>ids[x.k]&&ids[x.k]===((it.price||{}).id||it.price_id)),q=Number(it.quantity);if(!p||!(q>=1&&q<=10&&q%1===0)){console.error('سعر غير معروف',d.id);return say({e:'price'},422)}c+=p.c*q;{const o=(cf.ps||{})[p.k]||[p.g,p.h],g=Math.min(10000,(Number(o[0])||0)*q),h=(Number(o[1])||0)*q;if(g||h)pk['users/'+u+'/pk/'+d.id+(i?'_'+i:'')]={n:g||-1,o:g,z:h?Date.now()+h*36e5:0,t:{'.sv':'timestamp'}};i++}k.push(p.k+(q>1?q:''))}
  if(!c)return say({e:'empty'},422);
  const tt=((d.details||{}).totals)||{},rec={u,c,k:k.join(',').slice(0,20),m:Number(tt.total)||0,cu:String(d.currency_code||tt.currency_code||'USD').slice(0,3),t:{'.sv':'timestamp'}};if(test)rec.x=true;
  // كتابة وحدة: سجل العملية مع العملات. القاعدة بترفض نفس العملية مرة ثانية، فالإشعار المكرر ما بيزيد شي
  const r=await db(env,'','PATCH',{['pays/'+d.id]:rec,['users/'+u+'/w/p']:{'.sv':{increment:c}},...pk});
  if(r.ok)return say({ok:1,c});
  const o=await val(env,'pays/'+d.id);if(o)return say({ok:1,dup:1});
  console.error('ما انحفظت الدفعة',d.id,r.status);return say({e:'save'},500)}
async function adjusted(env,a){
  const back=a.action==='chargeback_reverse';if(!ID(a.id)||!ID(a.transaction_id)||a.status!=='approved'||!(back||a.action==='refund'||a.action==='chargeback'))return say({ok:1,skip:1});
  const o=await val(env,'pays/'+a.transaction_id);if(!o)return say({e:'later'},409); // الإرجاع وصل قبل الشراء: Paddle بيعيد
  const L=Object.values(o.a||{}).reduce((x,y)=>x+y,0),left=o.c+L,amt=Number((a.totals||{}).total)||0,part=o.m>0&&amt>0?Math.min(1,amt/o.m):1,n=back?Math.min(Math.round(o.c*part),-L):-Math.min(Math.round(o.c*part),left);
  if((o.a||{})[a.id]!=null)return say({ok:1,dup:1});if(!n)return say({ok:1,skip:1});
  // إرجاع كامل: ميزات الباقة بتوقف مع العملات
  const pk={};if(!back&&part===1)for(let i=0;i<9;i++)pk['users/'+o.u+'/pk/'+a.transaction_id+(i?'_'+i:'')]=null;
  const r=await db(env,'','PATCH',{...pk,['pays/'+a.transaction_id+'/a/'+a.id]:n,['users/'+o.u+'/w/p']:{'.sv':{increment:n}}});
  if(r.ok)return say({ok:1,c:n});if((await val(env,'pays/'+a.transaction_id+'/a/'+a.id))!=null)return say({ok:1,dup:1});
  console.error('ما انحفظ الإرجاع',a.id,r.status);return say({e:'save'},500)}
async function hook(req,env){
  if(req.method!=='POST')return say({e:'method'},405);const raw=await req.text();if(raw.length>200000)return say({e:'big'},413);
  const by=await signedBy(env,req.headers.get('paddle-signature'),raw);if(!by)return say({e:'sign'},401);
  let j;try{j=JSON.parse(raw)}catch(e){return say({e:'json'},400)}const d=j.data||{};
  if(j.event_type==='transaction.completed')return bought(env,d,by==='test');
  if(j.event_type==='adjustment.created'||j.event_type==='adjustment.updated')return adjusted(env,d);
  return say({ok:1,skip:1})}
// فحص من لوحة التحكم: أي سر محطوط (نعم أو لا بس، بدون ولا قيمة) وهل الدخول على Firebase شغّال
async function check(env){let f=false;if(env.FIREBASE_KEY||env.DB_TOKEN)try{f=(await db(env,'pays/txn_000000000000')).ok}catch(e){}return say({ok:1,firebase:f,live:!!env.PADDLE_SECRET,test:!!env.PADDLE_SANDBOX_SECRET})}

export default {async fetch(req,env){
  const p=new URL(req.url).pathname;
  // غرف اللعب المباشر (cf/rooms.js): سيرفر واحد لكل الغرف، قريب من الشرق الأوسط
  if(p==='/.ws'){if(req.headers.get('upgrade')!=='websocket')return say({e:'ws'},426);const o=req.headers.get('origin')||'';if(!/^(https:\/\/(www\.)?play-ggs\.com|https:\/\/play-ggs\.siesok\.workers\.dev|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/.test(o))return say({e:'origin'},403);return env.ROOMS.get(env.ROOMS.idFromName('s0'),{locationHint:'me'}).fetch(req)}
  try{if(p==='/api/pay/hook')return await hook(req,env);if(p==='/api/pay/check')return await check(env)}catch(e){console.error('pay',e&&e.message);return say({e:'server'},500)}
  if(p.startsWith('/api/'))return say({e:'none'},404);
  return env.ASSETS.fetch(req)}};
