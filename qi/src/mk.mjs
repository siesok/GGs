import fs from 'fs';import pc from 'polygon-clipping';import * as T from 'topojson-client';import {geoPath,geoAzimuthalEqualArea,geoArea,geoCentroid} from 'd3-geo';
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
for(const [d,id] of L){let F=R.a,f=F.find(x=>x.id===id);const main=f=>{const A=f.c.map(p=>[geoArea({type:'Polygon',coordinates:p}),p]).sort((a,b)=>b[0]-a[0]),m=A[0],cm=geoCentroid({type:'Polygon',coordinates:m[1]}),rad=Math.sqrt(m[0]);return A.filter(([a,p])=>{if(a===m[0])return true;const c=geoCentroid({type:'Polygon',coordinates:p}),dx=(c[0]-cm[0])*Math.cos(cm[1]*Math.PI/180),dy=c[1]-cm[1];return a>m[0]*.01&&Math.hypot(dx,dy)*Math.PI/180<rad*(Isl.has(id)?3.4:id==='643'?2:1.1)}).map(x=>x[1])};
 let P={type:'MultiPolygon',coordinates:main(f)};if(id==='840')P.coordinates=P.coordinates.slice(0,1);const area=geoArea(P);if(area<.02){F=R.b;f=F.find(x=>x.id===id);P={type:'MultiPolygon',coordinates:main(f)}}
 const c=geoCentroid(P),pr=geoAzimuthalEqualArea().rotate([-c[0],-c[1]]).precision(.2),s=Math.sqrt(area)*180/Math.PI,fr=Isl.has(id)?.74:s<2?.42:s<5?.48:s<12?.54:s<25?.62:.8;
 pr.fitExtent([[w*(1-fr)/2,h*(1-fr)/2],[w*(1+fr)/2,h*(1+fr)/2]],P);pr.clipExtent([[-40,-40],[w+40,h+40]]);if(id!=='643')pr.clipAngle(70);
 const pa=geoPath(pr),mk=g=>pa({type:'MultiPolygon',coordinates:g.c})||'';let land='';for(const g of F)if(g!==f)land+=mk(g);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><radialGradient id="s" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#2f6f86"/><stop offset="1" stop-color="#1b4456"/></radialGradient><filter id="g" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#000" flood-opacity=".45"/></filter></defs><rect width="${w}" height="${h}" fill="url(#s)"/><path d="${land}" fill="#e6dcc3" stroke="#a99c7d" stroke-width="1.3" stroke-linejoin="round"/><path d="${mk(f)}" fill="#e2492f" stroke="#fff6e6" stroke-width="2.4" stroke-linejoin="round" filter="url(#g)"/></svg>`;
 fs.writeFileSync(`svg/aa-${id}.svg`,svg)}
console.log(L.length)
