// 🎮 سيرفر الغرف: بيحكي نفس لغة Firebase Realtime Database (WebSocket)، فمكتبة Firebase الموجودة بالموقع بتشتغل معه زي ما هي.
// غرفة = كائن بالذاكرة، ومحفوظة كسطر واحد. سيرفر واحد (Durable Object) لكل الغرف: الخطة المجانية بتعطي 13,000 جيجا-ثانية باليوم،
// يعني سيرفر واحد شغّال 24 ساعة (10,800). ممنوع سيرفر لكل غرفة: بتخلص الحصة بعد 29 ساعة غرف.
import {DurableObject} from 'cloudflare:workers';
import RULES from '../database.rules.json';
import {seg,at,canRead,canWrite} from './rules.js';
const R0={rooms:RULES.rules.rooms,escpub:RULES.rules.escpub,escsec:RULES.rules.escsec,users:{$u:{xr:RULES.rules.users.$u.xr}},presence:RULES.rules.presence,solo:RULES.rules.solo,ping:RULES.rules.ping},DB0='https://gg-gathering-games-default-rtdb.europe-west1.firebasedatabase.app',PRJ='gg-gathering-games',JWK='https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const DAY=864e5,MAXB=1.8e6,IDK=/^[a-z0-9]{6}$/,RMK=/^[a-z0-9_]{1,12}$/,KEY=/^[^.#$\[\]\/\x00-\x1f\x7f]{1,200}$/;
// أشياء لحظية بالذاكرة بس (بدون حفظ): مين متصل، الجولات الفردية الجارية، و«في إشي جديد إلك بـFirebase»
const TOP=new Set(['presence','solo','ping']);
const isI=k=>/^(0|-?[1-9]\d{0,9})$/.test(k)&&Math.abs(+k)<=2147483647,ord=(a,b)=>{const x=isI(a),y=isI(b);return x&&y?a-b:x?-1:y?1:a<b?-1:a>b?1:0};
class No extends Error{constructor(s,d){super(d||s);this.s=s}}
// ---------- البيانات ----------
const put=(t,P,v,i=0)=>{if(i===P.length)return v;const o=t&&typeof t==='object'?{...t}:{},n=put(o[P[i]],P,v,i+1);if(n===undefined)delete o[P[i]];else o[P[i]]=n;return Object.keys(o).length?o:undefined};
const norm=(d,old,now,z=0)=>{if(d===null||d===undefined)return undefined;if(z>30)throw new No('invalid');if(typeof d==='number')return Number.isFinite(d)?d:undefined;if(typeof d!=='object')return d;
  if('.sv'in d){const s=d['.sv'];if(s==='timestamp')return now;if(s&&typeof s.increment==='number')return (typeof old==='number'?old:0)+s.increment;throw new No('invalid')}if('.value'in d)return norm(d['.value'],old,now,z+1);
  const o={};let n=0;for(const k in d){if(k==='.priority')continue;if(!KEY.test(k))throw new No('invalid','key');const v=norm(d[k],old&&typeof old==='object'?old[k]:undefined,now,z+1);if(v!==undefined){o[k]=v;n++}}return n?o:undefined};
const win=(v,q)=>{if(!v||typeof v!=='object')return v;let K=Object.keys(v).sort(ord);if(q.l)K=q.vf==='l'?K.slice(0,q.l):K.slice(-q.l);const o={};K.forEach(k=>o[k]=v[k]);return o};
// بصمة البيانات (للـtransaction)، نفس حساب مكتبة Firebase
function sha1(s){const m=new TextEncoder().encode(s),l=m.length,N=((l+8>>6)+1)*16,w=new Uint32Array(N),x=new Uint32Array(80);for(let i=0;i<l;i++)w[i>>2]|=m[i]<<24-(i%4)*8;w[l>>2]|=128<<24-(l%4)*8;w[N-1]=l*8;let H=[1732584193,4023233417,2562383102,271733878,3285377520];const r=(n,c)=>n<<c|n>>>32-c;
  for(let b=0;b<N;b+=16){let [A,B,C,D,E]=H;for(let i=0;i<80;i++){x[i]=i<16?w[b+i]:r(x[i-3]^x[i-8]^x[i-14]^x[i-16],1);const [f,k]=i<20?[B&C|~B&D,1518500249]:i<40?[B^C^D,1859775393]:i<60?[B&C|B&D|C&D,2400959708]:[B^C^D,3395469782];const t=(r(A,5)+f+E+k+x[i])>>>0;E=D;D=C;C=r(B,30)>>>0;B=A;A=t}H=[H[0]+A>>>0,H[1]+B>>>0,H[2]+C>>>0,H[3]+D>>>0,H[4]+E>>>0]}
  return btoa(String.fromCharCode(...H.flatMap(h=>[h>>>24,h>>>16&255,h>>>8&255,h&255])))}
const hash=v=>{if(v===undefined||v===null)return '';if(typeof v==='object'){const s=Object.keys(v).sort(ord).map(k=>':'+k+':'+hash(v[k])).join('');return s?sha1(s):''}if(typeof v==='number'){const d=new DataView(new ArrayBuffer(8));d.setFloat64(0,v);return sha1('number:'+[0,1,2,3,4,5,6,7].map(i=>d.getUint8(i).toString(16).padStart(2,'0')).join(''))}return sha1(typeof v+':'+v)};
// ---------- مين اللاعب: توقيع Google على الدخول ----------
let KS={},KT=0;const u8=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),js=s=>JSON.parse(new TextDecoder().decode(u8(s)));
async function who(env,tok){const [a,b,c]=String(tok).split('.');let h,p;try{h=js(a);p=js(b)}catch(e){throw new No('invalid_token')}const n=Date.now()/1000,uid=p.user_id||p.sub;
  if(!(env.DB_NS&&h.alg==='none')){ // DB_NS بالمحاكي بس
    if(h.alg!=='RS256'||p.aud!==PRJ||p.iss!=='https://securetoken.google.com/'+PRJ||!(p.exp>n-60)||!(p.iat<n+300))throw new No('invalid_token');
    if(!KS[h.kid]&&Date.now()-KT>1e4||Date.now()-KT>6*36e5){KT=Date.now();const j=await(await fetch(JWK)).json(),K={};for(const k of j.keys)K[k.kid]=await crypto.subtle.importKey('jwk',{kty:k.kty,n:k.n,e:k.e,alg:'RS256',ext:true},{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);KS=K}
    if(!KS[h.kid]||!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',KS[h.kid],u8(c||''),new TextEncoder().encode(a+'.'+b)))throw new No('invalid_token')}
  if(!/^[\w-]{1,128}$/.test(uid||''))throw new No('invalid_token');return {uid,token:p}}

export class Rooms extends DurableObject{
  constructor(ctx,env){super(ctx,env);this.C=new Set();this.M=new Map();this.U=new Map();this.sq=ctx.storage.sql;this.sq.exec('CREATE TABLE IF NOT EXISTS room(id TEXT PRIMARY KEY,j TEXT,t INTEGER)');
    // غرف «يلا نهرب»: نسخة من escpub/escsec بيرفعها الأدمن من لوحة التحكم، ومين بأي غرفة (users/{uid}/xr)
    this.T=new Map();this.E=new Map();this.X=new Map();this.sq.exec('CREATE TABLE IF NOT EXISTS esc(k TEXT PRIMARY KEY,j TEXT)');this.sq.exec('CREATE TABLE IF NOT EXISTS xr(u TEXT PRIMARY KEY,r TEXT,t INTEGER)');this.tm=null;this.cl=0}
  async fetch(req){
    if(req.headers.get('upgrade')!=='websocket')return new Response('ws',{status:426});
    if(this.C.size>=3000)return new Response('full',{status:503});
    const Q=new URL(req.url),ls=Q.searchParams.get('ls');if(ls)for(const o of this.C)if(o.s===ls)this.kill(o); // نفس الجهاز رجع باتصال جديد: القديم بينقفل قبل، حتى ما يشيل اللاعب بعد ما رجع
    const [a,ws]=Object.values(new WebSocketPair());ws.accept();
    const c={ws,s:crypto.randomUUID(),L:new Map(),od:[],auth:null,tok:'',k:0,fr:null,t:Date.now(),t0:Date.now(),b:400,p:Promise.resolve(),n:0,f:''};this.C.add(c);
    ws.addEventListener('message',e=>this.msg(c,e.data));const x=()=>this.end(c);ws.addEventListener('close',x);ws.addEventListener('error',x);
    this.tx(c,{t:'c',d:{t:'h',d:{ts:Date.now(),v:'5',h:Q.host,s:c.s}}});
    if(!this.tm)this.tm=setInterval(()=>this.tick(),2000);
    return new Response(null,{status:101,webSocket:a})}
  tx(c,o){try{c.ws.send(JSON.stringify(o))}catch(e){}}
  push(c,a,b){this.tx(c,{t:'d',d:{a,b}})}
  kill(c){try{c.ws.close(1008,'bye')}catch(e){}this.end(c)}
  end(c){if(c.x)return;c.x=1;this.C.delete(c);for(const l of c.L.values())l.m&&l.m.L.delete(l);c.L.clear();c.p=c.p.then(()=>{const od=c.od;c.od=[];for(const o of od)try{this.write(c,o.a,o.p,o.d)}catch(e){}})}
  // كل ثانيتين: حفظ، واللي انقطع، والغرف الساكتة، والقديمة
  tick(){const n=Date.now();for(const c of [...this.C]){c.b=Math.min(400,c.b+120);if(n-c.t>75e3||(!c.auth&&n-c.t0>3e4))this.kill(c)}
    for(const [id,m] of this.M){if(m.d&&(m.now||n-m.d>1e4))this.save(id,m);if(!m.d&&!m.L.size&&n-m.t>6e4)this.M.delete(id)}
    for(const [u,o] of this.U)if(n-o.t>6e5)this.U.delete(u);
    if(n-this.cl>36e5){this.cl=n;this.sq.exec('DELETE FROM room WHERE t<?',n-3*DAY);this.sq.exec('DELETE FROM xr WHERE t<?',n-3*DAY);this.X.clear()}
    if(!this.C.size&&![...this.M.values()].some(m=>m.d)){clearInterval(this.tm);this.tm=null}}
  save(id,m){m.d=0;m.now=0;if(m.v===undefined){this.sq.exec('DELETE FROM room WHERE id=?',id);return}const j=JSON.stringify(m.v);m.big=j.length>MAXB;if(j.length<2e6)this.sq.exec('INSERT OR REPLACE INTO room VALUES(?,?,?)',id,j,Date.now())}
  room(id){let m=this.M.get(id);if(!m){const r=[...this.sq.exec('SELECT j FROM room WHERE id=?',id)][0];m={v:r?JSON.parse(r.j):undefined,L:new Set(),d:0,t:0};this.M.set(id,m)}m.t=Date.now();return m}
  // ---------- بيانات اللاعب من Firebase (حظر، صلاحية، أغراض)، بتذكرته هو ----------
  async rd(c,p){const u=(this.env.DB_URL||DB0)+'/'+p+'.json?auth='+encodeURIComponent(c.tok)+(this.env.DB_NS?'&ns='+this.env.DB_NS:'');for(let i=0;;i++)try{const r=await fetch(u,{signal:AbortSignal.timeout(6000)});if(r.ok)return norm(await r.json(),undefined,0);throw 0}catch(e){if(i)throw new No('unavailable')}}
  async more(c){const u=c.auth.uid,[a,e,b,own,inv,w1,ct]=await Promise.all(['admins/'+u,'editors/'+u,'bans/'+u,'users/'+u+'/own','users/'+u+'/inv','users/'+u+'/st/w1','users/'+u+'/ct'].map(p=>this.rd(c,p)));
    const w={own,inv,ct,st:w1===undefined?undefined:{w1}};for(const k in w)if(w[k]===undefined)delete w[k];const o={t:Date.now(),d:{admins:{[u]:a},editors:{[u]:e},bans:{[u]:b},users:{[u]:w}}};for(const k in o.d)if(o.d[k][u]===undefined)delete o.d[k][u];this.U.set(u,o);return o}
  // cf:true بيقول للقاعدة إنها على هالسيرفر (مش على نسخة الظل بـFirebase). rm = غرف الهروب اللي القاعدة بدها بياناتها
  tree(c,id,v,rm){const o=c.auth&&this.U.get(c.auth.uid),T={...(o?o.d:{}),cf:true,rooms:v===undefined?{}:{[id]:v}},g=v&&v.meta&&v.meta.game==='escape'?v.meta.rm:null;for(const k of [g,rm])if(typeof k==='string'&&RMK.test(k))for(const t of ['escpub','escsec']){const x=this.esc(t,k);if(x!==undefined)T[t]={...T[t],[k]:x}}return T}
  esc(t,k){const q=t+'/'+k;if(!this.E.has(q)){const r=[...this.sq.exec('SELECT j FROM esc WHERE k=?',q)][0];this.E.set(q,r?JSON.parse(r.j):undefined)}return this.E.get(q)}
  xr(u){let r=this.X.get(u);if(r===undefined){const q=[...this.sq.exec('SELECT r FROM xr WHERE u=?',u)][0];r=q?q.r:'';this.X.set(u,r)}return r}
  // قراءة سر الغرفة: القاعدة بتفحص غرفة اللاعب (xr) ومقعده واللي انحل
  escG(c,P){const r=this.xr(c.auth.uid),T=this.tree(c,r,IDK.test(r)?this.room(r).v:undefined,P[1]),u=c.auth.uid;T.users={...T.users,[u]:{...(T.users||{})[u],xr:r}};if(!canRead(R0,P,T,c.auth,Date.now()))throw new No('permission_denied','Permission denied');return at(T,P)}
  escW(c,a,P,d){if(a!=='p'||P.length!==(P[0]==='users'?3:2))throw new No('permission_denied','Permission denied');const now=Date.now(),v=norm(d,undefined,now),old=this.tree(c,'',undefined,P[0]==='users'?null:P[1]),no=canWrite(R0,[P],old,put(old,P,v),c.auth,now);if(no)throw new No('permission_denied','Permission denied');
    if(P[0]==='users'){this.X.set(P[1],v||'');if(v)this.sq.exec('INSERT OR REPLACE INTO xr VALUES(?,?,?)',P[1],v,now);else this.sq.exec('DELETE FROM xr WHERE u=?',P[1]);return}
    const q=P.join('/'),j=v===undefined?'':JSON.stringify(v);if(j.length>MAXB)throw new No('too_big');if(j)this.sq.exec('INSERT OR REPLACE INTO esc VALUES(?,?)',q,j);else this.sq.exec('DELETE FROM esc WHERE k=?',q);this.E.set(q,v)}
  isE(p){const P=seg(p),k=P[0];return (k==='escpub'||k==='escsec')&&RMK.test(P[1]||'')&&P.length<12&&P.every(x=>KEY.test(x))||k==='users'&&P.length===3&&P[2]==='xr'&&/^[\w-]{1,128}$/.test(P[1])?P:null}
  box(P){if(!TOP.has(P[0]))return {m:this.room(P[1]),n:2};let m=this.T.get(P[0]);if(!m)this.T.set(P[0],m={v:undefined,L:new Set(),top:P[0]});return {m,n:1}}
  treeT(c,k,v){const o=c.auth&&this.U.get(c.auth.uid),T={...(o?o.d:{}),cf:true};if(c.fr)T.friends={[c.auth.uid]:c.fr.v};if(v!==undefined)T[k]=v;return T}
  treeB(c,P,v){return TOP.has(P[0])?this.treeT(c,P[0],v):this.tree(c,P[1],v)}
  // بيانات اللاعب بتنقرا أول ما يحتاج غرفة (مش لكل واحد فاتح الموقع)، وأصدقاؤه أول ما يسأل مين متصل
  async need(c,p){const P=seg(p||''),u=c.auth.uid;if(TOP.has(P[0])&&P.length>1){if(P[0]==='presence'&&P[1]!==u&&(!c.fr||Date.now()-c.fr.t>6e4))c.fr={t:Date.now(),v:await this.rd(c,'friends/'+u)};return true}
    if(c.k)return true;const o=this.U.get(u);if(!o||Date.now()-o.t>3e5)try{await this.more(c)}catch(e){c.auth=null;this.kill(c);return false}c.k=1;return true}
  // ---------- الرسائل ----------
  msg(c,s){c.t=Date.now();if(c.x||typeof s!=='string')return;if(s==='0')return;
    if(--c.b<0||s.length>7e5)return this.kill(c);
    if(!c.n&&s.length<=6&&/^\d+$/.test(s)){c.n=+s;c.f='';if(c.n>60)this.kill(c);return}
    if(c.n){c.f+=s;if(--c.n)return;s=c.f;c.f=''}
    let m;try{m=JSON.parse(s)}catch(e){return this.kill(c)}
    if(m.t==='c'){if(m.d&&m.d.t==='p')this.tx(c,{t:'c',d:{t:'o',d:{}}});return}
    if(m.t==='d'&&m.d)c.p=c.p.then(()=>this.act(c,m.d)).catch(e=>console.error('act',e&&e.stack))}
  async act(c,{r,a,b}){if(c.x)return;const say=(s,d)=>this.tx(c,{t:'d',d:{r,b:{s,d:d===undefined?'':d}}});
    try{b=b||{};
      if(a==='s')return say('ok');
      if(a==='auth'||a==='gauth'){const w=await who(this.env,b.cred);if(c.auth&&c.auth.uid!==w.uid)this.drop(c);c.auth=w;c.tok=b.cred;c.k=0;return say('ok',{auth:{uid:w.uid}})}
      if(a==='unauth'){this.drop(c);c.auth=null;return say('ok')}
      if(!c.auth)throw new No('permission_denied');
      if(a!=='n'&&a!=='oc'&&!await this.need(c,b.p))return;if(c.x)return;
      if(a==='q')return this.listen(c,b,say);if(a==='n'){this.un(c,b);return say('ok')}
      if(a==='g'){const Z=this.isE(b.p);if(Z&&Z[0]!=='users')return say('ok',this.escG(c,Z)??null);const P=this.path(b.p);this.may(c,P);const B=this.box(P),v=at(B.m.v,P.slice(B.n));return say('ok',(b.q&&b.q.l?win(v,this.lim(b.q)):v)??null)}
      if(a==='p'||a==='m'){try{this.write(c,a,b.p,b.d,b.h)}catch(e){const o=this.U.get(c.auth.uid);if(!(e instanceof No)||e.s!=='permission_denied'||(o&&Date.now()-o.t<4000))throw e;try{await this.more(c)}catch(x){throw e}this.write(c,a,b.p,b.d,b.h)}return say('ok')}
      if(a==='o'||a==='om'){this.path(b.p);if(c.od.length>40)throw new No('too_big');c.od.push({a:a==='o'?'p':'m',p:b.p,d:b.d});return say('ok')}
      if(a==='oc'){const p=seg(b.p).join('/');c.od=c.od.filter(o=>{const q=seg(o.p).join('/');return q!==p&&!q.startsWith(p+'/')});return say('ok')}
      throw new No('invalid')
    }catch(e){if(!(e instanceof No)){console.error(a,e&&e.stack);return say('internal','')}say(e.s,e.message)}}
  drop(c){for(const l of c.L.values())l.m.L.delete(l);c.L.clear();c.od=[];c.fr=null}
  path(p){const P=seg(p);if(TOP.has(P[0])&&P.length<4&&P.every(k=>KEY.test(k)))return P;if(P[0]!=='rooms'||!IDK.test(P[1]||'')||P.length>20||!P.every(k=>KEY.test(k)))throw new No('permission_denied','Permission denied');return P}
  lim(q){if(q.i&&q.i!=='.key'||'sp'in q||'ep'in q||!(q.l>0))throw new No('invalid','query');return q}
  may(c,P){if(!canRead(R0,P,this.treeB(c,P,this.box(P).m.v),c.auth,Date.now()))throw new No('permission_denied','Permission denied')}
  lk(b){return seg(b.p).join('/')+'|'+(b.t||'')}
  listen(c,b,say){const P=this.path(b.p);this.may(c,P);if(c.L.size>200)throw new No('too_big');const {m,n}=this.box(P),l={c,P,Q:P.slice(n),q:b.q&&b.q.l?this.lim(b.q):null,qq:b.q,t:b.t,m},k=this.lk(b);
    const o=c.L.get(k);if(o)o.m.L.delete(o);c.L.set(k,l);m.L.add(l);let v=at(m.v,l.Q);if(l.q){v=win(v,l.q);l.s=JSON.stringify(v)}this.ev(l,'d',P,v);say('ok',{})}
  un(c,b){const k=this.lk(b),l=c.L.get(k);if(l){l.m.L.delete(l);c.L.delete(k)}}
  ev(l,a,P,v){const b={p:P.join('/'),d:v===undefined?null:v};if(l.t)b.t=l.t;this.push(l.c,a,b)}
  // ---------- الكتابة: القواعد أول، بعدها الكل بيوصله التغيير بضربة وحدة ----------
  write(c,a,p,d,h){const Z=this.isE(p);if(Z)return this.escW(c,a,Z,d);const now=Date.now();let W;const B=seg(p);
    if(a==='p')W=[[this.path(p),d]];else{if(!d||typeof d!=='object')throw new No('invalid');W=Object.keys(d).map(k=>[this.path([...B,...seg(k)].join('/')),d[k]]);if(!W.length)return}
    const P0=W[0][0],tp=TOP.has(P0[0]),nn=tp?1:2,id=P0[1];if(W.some(w=>w[0][0]!==P0[0]||!tp&&w[0][1]!==id))throw new No('permission_denied','Permission denied');
    const m=this.box(P0).m,old=m.v;if(h!==undefined&&hash(at(old,P0.slice(nn)))!==h)throw new No('datastale','');
    let neu=old;const X=[];for(const [P,x] of W){const Q=P.slice(nn),v=norm(x,at(old,Q),now);neu=put(neu,Q,v);X.push(Q)}
    if(m.big&&neu!==undefined)throw new No('too_big');
    const mr=x=>x&&x.meta&&x.meta.game==='escape'?x.meta.rm:null,no=canWrite(R0,W.map(w=>w[0]),tp?this.treeT(c,P0[0],old):this.tree(c,id,old,mr(neu)),tp?this.treeT(c,P0[0],neu):this.tree(c,id,neu,mr(old)),c.auth,now);if(no){if(this.env.DB_NS)console.log('no',no);throw new No('permission_denied','Permission denied')}
    m.v=neu;if(!tp){if(!m.d)m.d=now;
    const g=o=>o&&JSON.stringify([o.meta&&[o.meta.state,o.meta.host],o.game&&[o.game.qi,o.game.phase,o.game.ph],o.xv&&Object.keys(o.xv).length,!!o.xe]);if(g(old)!==g(neu))m.now=1} // نقطة مهمة باللعبة: حفظ فوري
    for(const l of [...m.L]){const L=l.Q,n=L.length;
      const up=X.some(Q=>Q.length<=n&&Q.every((k,i)=>k===L[i])),in_=X.filter(Q=>Q.length>n&&L.every((k,i)=>k===Q[i]));if(!up&&!in_.length)continue;
      const v=at(neu,L);if(v===at(old,L))continue;
      if(!canRead(R0,l.P,this.treeB(l.c,l.P,neu),l.c.auth,now)){this.push(l.c,'c',{p:l.P.join('/'),q:l.qq});l.c.L.delete(l.P.join('/')+'|'+(l.t||''));m.L.delete(l);continue}
      if(l.q){const w=win(v,l.q),s=JSON.stringify(w);if(s!==l.s){l.s=s;this.ev(l,'d',l.P,w)}}
      else if(up)this.ev(l,'d',l.P,v);
      else if(in_.length===1)this.ev(l,'d',[...P0.slice(0,nn),...in_[0]],at(neu,in_[0]));
      else{const o={};for(const Q of in_){const z=at(neu,Q);o[Q.slice(n).join('/')]=z===undefined?null:z}this.ev(l,'m',l.P,o)}}}
}


