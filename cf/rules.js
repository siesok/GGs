// قواعد Firebase نفسها (database.rules.json) مشغّلة على سيرفر الغرف: نفس الشرط بالضبط بينفحص بالمكانين، بدون نسخة ثانية تتعدّل باليد.
// أي خطأ جوّا الشرط (مقارنة رقم مع شي مش موجود مثلاً) = مرفوض، زي Firebase.
class Bad extends Error{}
const bad=m=>{throw new Bad(m)};
export const seg=p=>String(p).split('/').filter(Boolean);
export const at=(t,P)=>{for(const k of P){if(t===undefined||t===null||typeof t!=='object')return undefined;t=Object.prototype.hasOwnProperty.call(t,k)?t[k]:undefined}return t};
class Snap{
  constructor(t,P){this.t=t;this.P=P}
  get v(){return this._g?this._v:(this._g=1,this._v=at(this.t,this.P))}
  val(){return this.v===undefined?null:this.v}
  exists(){return this.v!==undefined}
  child(p){if(typeof p!=='string')bad('child');return new Snap(this.t,[...this.P,...seg(p)])}
  parent(){if(!this.P.length)bad('parent');return new Snap(this.t,this.P.slice(0,-1))}
  hasChild(p){return this.child(p).exists()}
  hasChildren(L){const v=this.v;if(!L)return !!v&&typeof v==='object';return L.every(k=>this.child(k).exists())}
  isString(){return typeof this.v==='string'}isNumber(){return typeof this.v==='number'}isBoolean(){return typeof this.v==='boolean'}
}
const STR={matches:(s,r)=>r.test(s),beginsWith:(s,x)=>s.startsWith(x),endsWith:(s,x)=>s.endsWith(x),contains:(s,x)=>s.includes(x),toLowerCase:s=>s.toLowerCase(),toUpperCase:s=>s.toUpperCase(),replace:(s,a,b)=>s.split(a).join(b)};
// ---------- قراءة الشرط ----------
const TOK=/\s*(?:(===|!==|==|!=|<=|>=|&&|\|\||[-+*/%<>!?:().,\[\]])|(\d+(?:\.\d+)?)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|([A-Za-z_$][\w$]*))/y;
function lex(s){const T=[];let i=0;while(i<s.length){if(!s.slice(i).trim())break;
  const m0=/^\s*\//.exec(s.slice(i)),l=T[T.length-1];
  if(m0&&(!l||(l.o&&!')]'.includes(l.o)))){let j=i+m0[0].length,c=0,b='';for(;j<s.length;j++){const x=s[j];if(x==='\\'){b+=x+s[++j];continue}if(x==='[')c=1;if(x===']')c=0;if(x==='/'&&!c)break;b+=x}j++;let f='';while(/[a-z]/.test(s[j]||''))f+=s[j++];T.push({r:new RegExp(b,f)});i=j;continue}
  TOK.lastIndex=i;const m=TOK.exec(s);if(!m)throw new Error('rule: '+s.slice(i,i+40));i=TOK.lastIndex;
  if(m[1])T.push({o:m[1]});else if(m[2])T.push({n:Number(m[2])});else if(m[3])T.push({s:m[3].slice(1,-1).replace(/\\(.)/g,'$1')});else T.push({w:m[4]})}return T}
const num=(a,b)=>{if(typeof a!=='number'||typeof b!=='number')bad('num')},cmp=(a,b)=>{if(typeof a!==typeof b||(typeof a!=='number'&&typeof a!=='string'))bad('cmp')},bool=a=>typeof a==='boolean'?a:bad('bool');
const OP={'===':(a,b)=>a===b,'==':(a,b)=>a===b,'!==':(a,b)=>a!==b,'!=':(a,b)=>a!==b,'<':(a,b)=>(cmp(a,b),a<b),'>':(a,b)=>(cmp(a,b),a>b),'<=':(a,b)=>(cmp(a,b),a<=b),'>=':(a,b)=>(cmp(a,b),a>=b),
  '+':(a,b)=>{if(typeof a==='string'||typeof b==='string'){if(typeof a==='object'||typeof b==='object')bad('+');return String(a)+String(b)}num(a,b);return a+b},'-':(a,b)=>(num(a,b),a-b),'*':(a,b)=>(num(a,b),a*b),'/':(a,b)=>(num(a,b),a/b),'%':(a,b)=>(num(a,b),a%b)};
const PR=[['===','!==','==','!='],['<','>','<=','>='],['+','-'],['*','/','%']];
function compile(src){const T=lex(src);let i=0;const is=o=>T[i]&&T[i].o===o,eat=o=>{if(!is(o))throw new Error('rule: '+o+' في '+src.slice(0,80));i++};
  const tern=()=>{const c=or();if(!is('?'))return c;i++;const a=tern();eat(':');const b=tern();return E=>bool(c(E))?a(E):b(E)};
  const or=()=>{let a=and();while(is('||')){i++;const x=a,y=and();a=E=>bool(x(E))||bool(y(E))}return a};
  const and=()=>{let a=bin(0);while(is('&&')){i++;const x=a,y=bin(0);a=E=>bool(x(E))&&bool(y(E))}return a};
  const bin=l=>{if(l===PR.length)return un();let a=bin(l+1);while(T[i]&&T[i].o&&PR[l].includes(T[i].o)){const f=OP[T[i++].o],x=a,y=bin(l+1);a=E=>f(x(E),y(E))}return a};
  const un=()=>{if(is('!')){i++;const a=un();return E=>!bool(a(E))}if(is('-')){i++;const a=un();return E=>-a(E)}return post()};
  const args=()=>{eat('(');const L=[];while(!is(')')){L.push(tern());if(is(','))i++}i++;return L};
  const post=()=>{let a=prim();for(;;){if(is('.')){i++;const k=T[i++].w;if(is('(')){const L=args(),x=a;a=E=>{const o=x(E),A=L.map(f=>f(E));if(o instanceof Snap)return typeof Snap.prototype[k]==='function'?o[k](...A):bad(k);if(typeof o==='string'&&STR[k])return STR[k](o,...A);bad(k)}}
      else{const x=a;a=E=>{const o=x(E);if(typeof o==='string'&&k==='length')return o.length;if(!o||typeof o!=='object'||o instanceof Snap)bad(k);return o[k]===undefined?null:o[k]}}}
    else if(is('[')){i++;const n=tern();eat(']');const x=a;a=E=>{const o=x(E);if(!o||typeof o!=='object')bad('[]');const v=o[n(E)];return v===undefined?null:v}}else return a}};
  const prim=()=>{const t=T[i++];if(!t)throw new Error('rule: ناقص '+src.slice(0,80));
    if(t.o==='('){const a=tern();eat(')');return a}if(t.o==='['){const L=[];while(!is(']')){L.push(tern());if(is(','))i++}i++;return E=>L.map(f=>f(E))}
    if(t.r)return ()=>t.r;if('n'in t)return ()=>t.n;if('s'in t)return ()=>t.s;
    const w=t.w;if(w==='true')return ()=>true;if(w==='false')return ()=>false;if(w==='null')return ()=>null;if(w[0]==='$')return E=>E.vars[w];if(['root','data','newData','now','auth'].includes(w))return E=>E[w];throw new Error('rule: '+w)};
  const f=tern();if(i<T.length)throw new Error('rule: زيادة '+src.slice(0,80));return f}
const CC=new Map(),ok=(src,E)=>{if(src===true||src===false)return src;let f=CC.get(src);if(!f)CC.set(src,f=compile(src));try{return f(E)===true}catch(e){if(e instanceof Bad)return false;throw e}};
export const testAll=(n,c=0)=>{for(const k in n){const v=n[k];if(typeof v==='string'&&['.read','.write','.validate'].includes(k)){compile(v);c++}else if(v&&typeof v==='object'&&!Array.isArray(v))c=testAll(v,c)}return c};
// الانتقال لقاعدة الابن: الاسم نفسه أول، وإلا الـ$متغيّر
const down=(n,k,vars)=>{if(!n)return null;if(k[0]!=='.'&&k[0]!=='$'&&Object.prototype.hasOwnProperty.call(n,k))return [n[k],vars];for(const w in n)if(w[0]==='$')return [n[w],{...vars,[w]:k}];return null};
const walk=(R,P,f)=>{let n=R,vars={};for(let i=0;;i++){if(n&&f(n,vars,P.slice(0,i))===true)return true;if(i===P.length)return false;const d=down(n,P[i],vars);if(!d)return false;[n,vars]=d}};
export const canRead=(R,P,tree,auth,now)=>walk(R,P,(n,vars,Q)=>n['.read']!==undefined&&ok(n['.read'],{root:new Snap(tree,[]),data:new Snap(tree,Q),now,auth,vars}));
// W = مسارات الكتابة. بترجع '' إذا مسموح، وإلا سبب للفحص
export function canWrite(R,W,old,neu,auth,now){const root=new Snap(old,[]),E=(vars,Q)=>({root,data:new Snap(old,Q),newData:new Snap(neu,Q),now,auth,vars});
  for(const P of W){
    if(!walk(R,P,(n,vars,Q)=>n['.write']!==undefined&&ok(n['.write'],E(vars,Q))))return 'write '+P.join('/');
    let n=R,vars={},i=0;for(;;i++){if(!n||i===P.length)break;if(n['.validate']!==undefined&&at(neu,P.slice(0,i))!==undefined&&!ok(n['.validate'],E(vars,P.slice(0,i))))return 'validate '+P.slice(0,i).join('/');const d=down(n,P[i],vars);if(!d){n=null;break}[n,vars]=d}
    const deep=(n,vars,Q,v)=>{if(!n||v===undefined)return '';if(n['.validate']!==undefined&&!ok(n['.validate'],E(vars,Q)))return 'validate '+Q.join('/');if(v&&typeof v==='object')for(const k in v){const d=down(n,k,vars);if(d){const r=deep(d[0],d[1],[...Q,k],v[k]);if(r)return r}}return ''};
    const r=n?deep(n,vars,P,at(neu,P)):'';if(r)return r}
  return ''}
