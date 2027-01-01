import json,math
D='/tmp/claude-0/s/459656228467/scratchpad/jart/tb/';f=lambda v:('%.3f'%v).rstrip('0').rstrip('.').replace('-0.','-.').replace('0.','.',1) if abs(v)<1 else ('%.3f'%v).rstrip('0').rstrip('.')
num=lambda v:f(0.0) if abs(v)<5e-4 else f(v)
pts=lambda L:'['+','.join('['+','.join('0' if abs(v)<5e-4 else f(v) for v in p)+']' for p in L)+']'
B=[(11,13),(10,13),(9,13),(9,12),(9,11),(9,10),(8,10),(7,10),(6,10),(5,10),(4,10),(4,11),(4,12),(4,13),(3,13),(2,13),(1,13),(0,13),(0,12)]
c=lambda L:[(x-6.5,y-6.5) for x,y in L]
wal=dict(n=4,W=14.9,H=14.9,P=c(B),h=c([(12.15-.75*i,)*2 for i in range(4)]),s=c([(5+i,11.08) for i in range(4)]))
def rot(p,d,n):a=2*math.pi/n*d;return (p[0]*math.cos(a)-p[1]*math.sin(a),p[0]*math.sin(a)+p[1]*math.cos(a))
out=[]
def seats(k,j):# لكل اتجاه: x,y المركز، العرض، الطول، r صف أو c عمود
    W,H=j['W']/2,j['H']/2
    if k=='wal':return [(0,6.025,4.1,1.95,'r'),(-6.03,0,2,4.1,'c'),(0,-6.025,4.1,1.95,'r'),(6.03,0,2,4.1,'c')],1.5
    if k=='wrd':return [(0,7.95,4.6,1.9,'r'),(-8.05,0,2.1,4.4,'c'),(0,-7.95,4.6,1.9,'r'),(8.05,0,2.1,4.4,'c')],1.6
    q=lambda x,y,w,h:(x*(W-w/2),y*(H-h/2),w,h,'c')
    if k=='mjl':w,h,m=3.5,3.1,.72;z=lambda x,y:(x*(W-m-w/2),y*(H-m-h/2),w,h,'c');return [z(1,1),z(-1,1),z(-1,-1),z(1,-1)],1.9
    if k in('qbh','qmr'):w,h=(2.7,2.75);return [q(-1,1,w,h),q(-1,-1,w,h),q(1,-1,w,h),q(1,1,w,h)],1.6
    if k=='dwn':w,h=4.2,4.0;s=(W-1.5,0,2.9,3.6,'c',1.75);return [q(-1,1,w,h),(-s[0],)+s[1:],q(-1,-1,w,h),q(1,-1,w,h),s,q(1,1,w,h)],2.1
    if k=='dsh':w,h=3.7,3.7;s=(W-1.35,0,2.7,4,'c');return [q(-1,1,w,h),(-s[0],)+s[1:],q(-1,-1,w,h),q(1,-1,w,h),s,q(1,1,w,h)],2
    if k=='shm':w,h=3.2,3.3;return [(0,H-.98,5.4,1.9,'r'),q(-1,1,w,h),q(-1,-1,w,h),(0,-H+.98,5.4,1.9,'r'),q(1,-1,w,h),q(1,1,w,h)],1.8
    if k in('njf','dmq'):
        x0,y0,w,h=4.65,H-1.38,3.5,2.75;X=W-w/2-.03;return [(-x0,y0,w,h,'c'),(-X,4.55,w,h,'c'),(-X,-4.55,w,h,'c'),(-x0,-y0,w,h,'c'),(x0,-y0,w,h,'c'),(X,-4.55,w,h,'c'),(X,4.55,w,h,'c'),(x0,y0,w,h,'c')],1.7
    if k=='zhr':return [rot((-4.95,12.1),i,8)+(4.1,3.9,'c') for i in range(8)],2.15
    if k=='thm':return [rot((-4.95,11.95),i,8)+(4.1,3.9,'c') for i in range(8)],2.15
L=[]
CZ=dict(thm=2.9,zhr=2.9,njf=1.95,dmq=1.95,mjl=2.9,wal=1.72,wrd=2.2,qbh=1.6,qmr=1.7,dwn=3.6,dsh=2.9,shm=1.95)
for k in ['mjl','wal','wrd','qbh','qmr','dwn','dsh','shm','thm','zhr','njf','dmq']:
    j=wal if k=='wal' else json.load(open(D+k+'.json'));se,av=seats(k,j)
    L.append(f"{k}:{{np:{j['n']},W:{j['W']},H:{j['H']},av:{av},cz:{CZ[k]},P:{pts(j['P'])},h:{pts(j['h'])},s:{pts(j['s'])},se:["+','.join('['+','.join(('0' if abs(v)<5e-4 else f(v)) if not isinstance(v,str) else "'"+v+"'" for v in q)+']' for q in se)+']}')
    N=j['n'];d=min(math.dist(rot(a,i,N),b) for a in j['P'] for b in j['s'] for i in range(N));print(k,j['W'],j['H'],'أقرب قاعدة لخانة',round(d,2))
open('/tmp/claude-0/s/459656228467/scratchpad/jart/tbl.js','w',encoding='utf8').write("""// الطاولات: مسار لاعب واحد (البيس أول خانة، و18 بعده)، وبيته ومستودعه، والباقي بيلفّوا حوالين النص (0,0). المشي مع عقارب الساعة، والبيس دايماً بعد باب البيت بخانتين.
// W وH مقاس الصورة، وse مكان صاحب كل مقعد من اللي قدّامك وبعقارب الساعة: [x، y، عرض، طول، صف r أو عمود c]، وav حجم صورته، وcz عرض الورقة بالنص (وآخر رقم بـse حجم صورة خاص بالمقعد). الأسماء والأسعار بـJTB بـindex.html
const TBS={"""+',\n'.join(L)+"""};TBS.flt=TBS.zlj=TBS.wal;
const tbF=k=>k==='wal'?'':'_'+k,tbIm=k=>`ui/jak/board${tbF(k)}.webp`,tbTh=k=>`ui/jak/th${tbF(k)}.webp`;
""")
