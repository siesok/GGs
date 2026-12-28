import {createRequire} from 'module';const WC=createRequire(import.meta.url)('world-countries');
import fs from 'fs';import pc from 'polygon-clipping';import * as T from 'topojson-client';import {geoNaturalEarth1,geoGraticule10,geoPath,geoAzimuthalEqualArea,geoArea,geoCentroid} from 'd3-geo';
const L=fs.readFileSync('list.txt','utf8').trim().split('\n').map(l=>l.split('|'));
const load=r=>{const W=JSON.parse(fs.readFileSync(`node_modules/world-atlas/countries-${r}.json`)),G=W.objects.countries.geometries,by=(...k)=>G.filter(g=>k.includes(g.id)||k.includes(g.properties.name));
 const polys=f=>f.type==='Polygon'?[f.coordinates]:f.type==='MultiPolygon'?f.coordinates:[];const M=[[['275'],['376']],[['504'],['732']],[['706'],['Somaliland']],[['196'],['N. Cyprus','Cyprus U.N. Buffer Zone','Dhekelia','Akrotiri','Dhekelia Sovereign Base Area','Akrotiri Sovereign Base Area']]],F=[],used=new Set();
 for(const [a,b] of M){const g=by(a[0],...b);g.forEach(x=>used.add(x));F.push({id:a[0],c:polys(T.merge(W,g))})}
 G.forEach(g=>{if(used.has(g)||g.id==='010')return;F.push({id:g.id||g.properties.name,c:polys(T.feature(W,g).geometry)})});
 // القرم جزء من أوكرانيا حسب الأمم المتحدة
 const ru=F.find(f=>f.id==='643'),ua=F.find(f=>f.id==='804'),isC=p=>{const [x,y]=geoCentroid({type:'Polygon',coordinates:p});return x>32.3&&x<36.8&&y>44&&y<46.4};const cr=ru.c.filter(isC);ru.c=ru.c.filter(p=>!isC(p));ua.c.push(...cr);if(!cr.length)console.log(r,'ما في قرم منفصلة');
 // الجولان من سوريا
 const pl=F.find(f=>f.id==='275'),sy=F.find(f=>f.id==='760'),gz=[[[35.628,32.685],[35.65,32.76],[35.648,32.86],[35.625,32.92],[35.612,33.02],[35.62,33.1],[35.622,33.24],[35.7,33.36],[35.95,33.36],[35.95,32.685],[35.628,32.685]]];const cut=pc.intersection(pl.c,gz);pl.c=pc.difference(pl.c,gz);sy.c=pc.union(sy.c,cut);
 const fixW=p=>p.map((r,i)=>{const a=geoArea({type:'Polygon',coordinates:[r]});return i===0&&a>6.28?r.slice().reverse():r});pl.c=pl.c.map(fixW);sy.c=sy.c.map(fixW);
 F.forEach(f=>{f.c=f.c.filter(p=>geoArea({type:'Polygon',coordinates:p})<6)});return F};
const R={a:load('50m'),b:load('10m')},w=720,h=540;fs.mkdirSync('svg',{recursive:true});
const Isl=new Set(['392','036','826','450','554','144','192','352','608','360','196','598','300','372']);

const DEF=`<defs><radialGradient id="s" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#2f6f86"/><stop offset="1" stop-color="#1b4456"/></radialGradient><filter id="g" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#000" flood-opacity=".45"/></filter></defs>`;
const wrap=b=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${DEF}<rect width="${w}" height="${h}" fill="url(#s)"/>${b}</svg>`;
const LS='fill="#e6dcc3" stroke="#a99c7d" stroke-width="1.1" stroke-linejoin="round"';
const pin=([x,y],k=1)=>`<g transform="translate(${x},${y}) scale(${k})" filter="url(#g)"><path d="M0 0C-7-16-27-28-27-48a27 27 0 1 1 54 0C27-28 7-16 0 0Z" fill="#e2492f" stroke="#fff6e6" stroke-width="4"/><circle cy="-48" r="10" fill="#fff6e6"/></g>`;
// البحار: [رمز، طول، عرض، اتساع الصورة بالدرجات (0 = العالم)]
const SEA=[[1,18.2,34.6,44],[2,38.4,20,34],[3,51.6,26.9,22],[4,34.5,43.2,28],[5,50.6,40.6,30],[6,34.72,28.9,9],[7,64,16,46],[8,48.5,12.2,26],[9,19.6,56.2,36],[10,3,56.4,32],[11,88,14.5,46],[12,-74.5,15,40],[13,-90,25,42],[14,-32,18,0],[15,-140,-5,0],[16,79,-16,0],[17,-5.6,35.97,9],[18,56.45,26.6,11],[19,43.33,12.6,11],[20,32.45,30.4,9],[21,-79.7,9.15,16],[22,0,86,-1]];
for(const [n,lo,la,sp] of SEA){let pr;const F=sp>0&&sp<30?R.b:R.a;
 if(sp===0)pr=geoNaturalEarth1().rotate([n===15?150:0,0]).fitExtent([[-6,60],[w+6,h-40]],{type:'Sphere'});
 else if(sp<0)pr=geoAzimuthalEqualArea().rotate([0,-90]).scale(430).translate([w/2,h/2]).clipAngle(60);
 else pr=geoAzimuthalEqualArea().rotate([-lo,-la]).scale(w/2/(sp*Math.PI/360)).translate([w/2,h/2+20]).clipAngle(70);
 if(sp)pr.clipExtent([[-40,-40],[w+40,h+40]]);
 const pa=geoPath(pr);let d='';for(const f of F)d+=pa({type:'MultiPolygon',coordinates:f.c})||'';
 fs.writeFileSync(`svg/ab-${String(n).padStart(2,'0')}.svg`,wrap(`<path d="${d}" ${LS}/>`+pin(sp<0?[w/2,h/2]:pr([lo,la]),sp===0?.85:1.05)))}
// القارات
const reg={};WC.forEach(c=>{const s=c.subregion;reg[c.ccn3]=c.region==='Americas'?(s==='South America'?'SA':'NA'):c.region==='Antarctic'?'AN':c.region==='Africa'?'AF':c.region==='Asia'?'AS':c.region==='Europe'?'EU':'OC'});
Object.assign(reg,{'792':'AS','196':'AS','643':'RU','304':'NA','Kosovo':'EU','010':'AN'});
const box=(a,b)=>[[[a,40],[b,40],[b,84],[a,84],[a,40]]];
const ru=R.a.find(f=>f.id==='643');const flat=ru.c.filter(p=>p[0].every(q=>q[0]>-170||true));
const split=(a,b)=>{try{return pc.intersection(flat.map(p=>p.map(z=>z.map(q=>[q[0]<0?q[0]+360:q[0],q[1]]))).filter(p=>{const x=p[0].map(q=>q[0]);return Math.max(...x)-Math.min(...x)<300}),box(a,b))}catch(e){console.log('ru',e.message);return[]}};
const W2=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json')),ant=T.feature(W2,W2.objects.countries.geometries.find(g=>g.id==='010')).geometry;
const V={AF:[17,2,78],EU:[20,53,58],AS:[88,32,104],OC:[140,-26,66],NA:[-95,45,92],SA:[-60,-21,80],AN:[0,-90,62]};let k=0;
for(const [c,[lo,la,sp]] of Object.entries(V)){k++;const pr=geoAzimuthalEqualArea().rotate([-lo,-la]).scale(h/2/(sp*Math.PI/360)*.92).translate([w/2,h/2]).clipExtent([[-40,-40],[w+40,h+40]]).clipAngle(100),pa=geoPath(pr);
 let a='',b='';for(const f of R.a){let p=f.c;if(f.id==='643'){const eu=split(19,60),as=split(60,200);const P=c==='EU'?eu:c==='AS'?as:null;a+=pa({type:'MultiPolygon',coordinates:p})||'';if(P)b+=pa({type:'MultiPolygon',coordinates:P.map(z=>z.map((r,i)=>{const A=geoArea({type:'Polygon',coordinates:[r]});return i===0&&A>6.28?r.slice().reverse():r}))})||'';continue}
  if(c==='OC'&&f.id==='360'){a+=pa({type:'MultiPolygon',coordinates:p})||'';continue}
  if(reg[f.id]===c){if(f.id==='250'||f.id==='528')p=p.filter(z=>{const q=geoCentroid({type:'Polygon',coordinates:z});return q[1]>35&&q[0]>-20});b+=pa({type:'MultiPolygon',coordinates:p})||''}if(c==='SA'&&f.id==='250')b+=pa({type:'MultiPolygon',coordinates:f.c.filter(z=>{const q=geoCentroid({type:'Polygon',coordinates:z});return q[0]<-50&&q[0]>-56&&q[1]<8})})||'';a+=pa({type:'MultiPolygon',coordinates:f.c})||''}
 const an=pa(ant)||'';if(c==='AN')b+=an;else a+=an;
 fs.writeFileSync(`svg/ac-0${k}.svg`,wrap(`<path d="${a}" ${LS}/><path d="${b}" fill="#e2492f" stroke="#fff6e6" stroke-width=".9" stroke-linejoin="round" filter="url(#g)"/>`))}
