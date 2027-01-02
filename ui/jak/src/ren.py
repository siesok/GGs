# رسم الطاولات: خريطة ارتفاع + مادة + إضاءة (نفس طريقة اللوح الأصلي)، لأي ترتيب مسار
import sys,json
import numpy as np,cv2
from PIL import Image
from des import *
K=sys.argv[1];Q=float(sys.argv[2]) if len(sys.argv)>2 else 1
# مادة، نص الصندوق (عرض، طول)، هامش الحافة، نص نجمة الوسط، عرض الصورة
CF={'mjl':dict(m='nat',mg=1.05,cs=0,iw=.5,sr=.62,out=1400),'wrd':dict(m='rse',mg=1.05,cs=1.45,out=1400),'qbh':dict(m='shm',mg=1.12,cs=1.0,out=1400),'qmr':dict(m='nyt',mg=1.0,cs=1.05,out=1400),
 'dwn':dict(m='nat',mg=1.0,cs=0,iw=.5,sr=.5,out=1500),'dsh':dict(m='zmr',mg=1.05,cs=1.75,out=1500),'shm':dict(m='ptr',mg=1.05,cs=1.12,out=1400,py=1.95),'njf':dict(m='nyt',mg=2.5,cs=1.0,out=1600),'dmq':dict(m='shm',mg=2.5,cs=1.0,out=1600),'zhr':dict(m='rse',mg=2.1,cs=1.75,out=1600),'thm':dict(m=sys.argv[3] if len(sys.argv)>3 else 'wal',mg=2.1,cs=1.75,iw=.46,out=1600)}[K]
n,f,a0,b0,rt,st,se,sh=DS[K];half,R0=solve(f,a0,b0,n);D=build(n,half,rot0=np.radians(rt),stash=st);P,H4,S4=D['P'],D['H'],D['S'];N=len(P);MAT=CF['m']
ex=np.abs(P).max(0);rad=np.hypot(*P.T).max();mg=CF['mg']
if sh=='sq':poly=np.array([(-1,-1),(1,-1),(1,1),(-1,1)])*(ex.max()+mg);cr=.8
elif sh=='hex':
    v=(ex[0]+mg)/np.cos(np.pi/6);v=max(v,ex[1]+mg*.9);poly=np.array([(v*np.sin(t),v*np.cos(t)) for t in np.arange(6)*np.pi/3]);cr=.9
elif sh=='oct':v=(ex[0]+mg)/np.cos(np.pi/8);poly=np.array([(v*np.cos(t),v*np.sin(t)) for t in (np.arange(8)+.5)*np.pi/4]);cr=.7
elif sh=='cir':poly=np.array([((rad+mg)*np.cos(t),(rad+mg)*np.sin(t)) for t in np.linspace(0,2*np.pi,721)[:-1]]);cr=0
else:poly=None;cr=0
if poly is not None:bw,bh=np.abs(poly).max(0)-(cr*(1/np.cos(np.pi/6)-1) if sh=='hex' else 0)*np.array([0,1])
else:bw,bh=ex+mg
BW,BH=bw+.06,bh+.06+CF.get('py',0)
U=(CF['out']/(2*BW))*(1.12 if Q==1 else Q);Wp,Hp=int(2*BW*U),int(2*BH*U);S=max(Wp,Hp);rng=np.random.default_rng(7)
Y,X=np.mgrid[0:Hp,0:Wp].astype(np.float32);x=X/U-BW;y=Y/U-BH
sm=lambda a,b,t:(lambda u:u*u*(3-2*u))(np.clip((t-a)/(b-a),0,1))
def nz(sx,sy,oc=5):# sx/sy بعدد الموجات على 15 وحدة
    o=np.zeros((Hp,Wp),np.float32);a=1
    for i in range(oc):
        w=max(2,int(2*BW/15*1639/sx*2**i));h=max(2,int(2*BH/15*1639/sy*2**i));o+=a*cv2.resize(rng.standard_normal((min(h,Hp),min(w,Wp))).astype(np.float32),(Wp,Hp),interpolation=cv2.INTER_CUBIC);a*=.5
    return o/o.std()
def sdf(mask):i=cv2.distanceTransform(mask,cv2.DIST_L2,5);o=cv2.distanceTransform(255-mask,cv2.DIST_L2,5);return (o-i)/U
def fill(pts):m=np.zeros((Hp,Wp),np.uint8);cv2.fillPoly(m,[np.round((np.asarray(pts)+[BW,BH])*U*16).astype(np.int32)],255,lineType=cv2.LINE_8,shift=4);return m
if poly is not None:
    c=np.array(poly);edge=sdf(fill(c))
    if cr:# زوايا مدوّرة: تصغير ثم تكبير
        e2=sdf((edge<-cr).astype(np.uint8)*255);edge=np.where(edge>-cr*1.05,e2-cr,edge)
else:
    pad=int(4.5*U);cur=np.vstack([c for c in D['cur']]);mk=np.zeros((Hp+2*pad,Wp+2*pad),np.uint8);q=lambda p:np.round((np.asarray(p)+[BW,BH])*U+pad).astype(np.int32)
    cv2.fillPoly(mk,[q(cur)],255);z=2.7 if n==4 else 3.1
    for s_ in range(n):cv2.circle(mk,tuple(int(v) for v in q(S4[s_*4:s_*4+4].mean(0))),int((1.55 if n==4 else 1.25)*U),255,-1)
    d=sdf(mk);d2=sdf((d<mg+z).astype(np.uint8)*255);e_=d2+z;e_=sdf((e_<-1.2).astype(np.uint8)*255)-1.2;edge=cv2.GaussianBlur(e_,(0,0),U*.10)[pad:-pad,pad:-pad]
# المواد
def wood(c0,c1,ang=0,f=1.):
    q=x*np.sin(ang)+y*np.cos(ang);w=nz(1200*f,260*f,3) if abs(np.sin(ang))<.5 else nz(260*f,1200*f,3);g=nz(900*f,26*f) if abs(np.sin(ang))<.5 else nz(26*f,900*f)
    v=np.clip((np.sin((q*1.7+w*.55)*6)*.5+g*.33+w*.25+1.6)/3.2,0,1)[...,None];p=np.clip((nz(260,5,2) if abs(np.sin(ang))<.5 else nz(5,260,2))-1.5,0,1)[...,None]
    return (np.array(c0)*(1-v)+np.array(c1)*v)*(1-.35*p)
def marble(c0,c1,vc,f=1.,vk=.8,b0=.2):
    b=np.clip(nz(180/f,180/f,3)*b0+.5,0,1)[...,None];v=np.zeros((Hp,Wp),np.float32)
    for sx,wd_,am in((510/f,.07,1.),(270/f,.045,.6),(150/f,.03,.35)):v=np.maximum(v,am*np.exp(-(np.abs(nz(sx,sx/1.4))/wd_)**1.1))
    v=(v*np.clip(nz(410/f,410/f,3)*.5+.6,0,1))[...,None]*vk;return (np.array(c0)*(1-b)+np.array(c1)*b)*(1-v)+np.array(vc)*v
def bands(C,fr,wv,ang=0,sh_=.12):# طبقات (حجر رملي، مالاكيت)
    q=(x*np.sin(ang)+y*np.cos(ang))*fr+nz(620,620,4)*wv+nz(2400,130,3)*.10;C=np.array(C,float);k=np.mod(q,1)*len(C);i=np.floor(k).astype(int);t=sm(.55,1.,k-i)[...,None]
    o=C[i%len(C)]*(1-t)+C[(i+1)%len(C)]*t;return o*(1+sh_*(np.sin(k*6.28*2.5)*.35+nz(900,16,3)*.35))[...,None]
SPK=1.;BR=(196,146,72);pol0=np.arctan2(y,x)
if MAT=='wal':dk=wood((40,21,12),(82,46,25));lt=wood((96,53,26),(154,91,46),f=.8);rim=wood((58,29,15),(112,62,31))
if MAT=='nat':dk=wood((74,42,24),(128,78,46),f=1.15);lt=dk;rim=wood((66,36,20),(116,68,38),f=.9)
if MAT=='rse':dk=marble((66,12,22),(104,24,34),(222,168,150),1.,.6);lt=marble((214,186,170),(236,214,200),(150,96,84),1.5,.5);rim=marble((44,8,15),(70,15,24),(190,130,110),1.3,.45);BR=(226,174,96);SPK=1.9
if MAT=='nyt':dk=marble((9,17,44),(17,33,78),(70,98,160),1.,.35);lt=marble((128,142,176),(158,172,204),(214,224,244),1.6,.4);rim=marble((6,11,30),(12,22,54),(80,104,160),1.3,.3);BR=(206,212,226);SPK=1.9
if MAT=='zmr':dk=bands([(6,52,40),(12,84,62),(8,66,50),(24,112,82),(7,58,44)],.42,.75,.5);lt=marble((206,196,168),(230,222,198),(150,132,92),1.5,.5);rim=bands([(4,36,28),(8,56,42),(5,44,34)],.5,.6,.9);BR=(222,178,92);SPK=1.8
if MAT=='ptr':dk=bands([(116,60,44),(134,72,52),(152,90,64),(126,64,48),(104,52,42),(142,82,60)],.62,.30,.12,.09)*(1+.05*nz(40,40,3)[...,None]);lt=bands([(204,164,122),(216,178,136),(196,152,112)],.6,.3,.12,.06);rim=bands([(84,42,32),(102,52,40),(118,64,48)],.7,.3,.12,.08);BR=(232,190,128);SPK=.55
if MAT=='shm':dk=wood((26,14,9),(54,30,17));lt=wood((104,62,32),(150,96,54),f=.8);rim=wood((22,11,7),(44,24,14));BR=(206,160,88)
hgt=np.zeros((Hp,Wp),np.float32);al=np.asarray(dk,np.float32).copy();IW=CF.get('iw',.52 if not CF.get('sd') else .78)
fr=edge+IW;k=sm(-.012,.012,fr)[...,None];al=al*(1-k)+rim*k
hgt+=(.10*sm(-.05,.05,fr) if MAT!='nat' else .42*sm(-.02,.07,fr))-.22*sm(-.16,0,edge)
br=np.array(BR,np.float32);brass=np.zeros((Hp,Wp),np.float32)
line=lambda d,w,s=.012:1-sm(w-s,w+s,np.abs(d))
brass=np.maximum(brass,line(fr,.028)) if MAT!='nat' else brass
def paint(mask,col,op=1.):
    global al
    k=(mask*op)[...,None];al=al*(1-k)+np.array(col)*k
if CF.get('sd'):# شريط سدو: كل ضلع لحاله، والزوايا بتلتقي بالنص
    E=len(poly);best=np.full((Hp,Wp),1e9,np.float32);T=np.zeros((Hp,Wp),np.float32)
    for i in range(E):
        a=np.array(poly[i]);b=np.array(poly[(i+1)%E]);t=(b-a)/np.linalg.norm(b-a);nn=np.array([t[1],-t[0]]);mid=(a+b)/2;nn=nn*np.sign(nn@mid);dd=(nn@a)-(x*nn[0]+y*nn[1]);k=dd<best;best=np.where(k,dd,best);T=np.where(k,(x-mid[0])*t[0]+(y-mid[1])*t[1],T)
    w0,w1=.13,.66;v=(best-w0)/(w1-w0);ins=(sm(0,.03,v)*(1-sm(.97,1,v)));px=.34;tr=lambda q:np.abs(np.mod(q,1)-.5)*2;c=np.abs(v-.5)*2
    paint(ins,(124,18,28));paint(ins*(1-sm(.80,.82,1-np.abs(c-.9)*8+.0)),(124,18,28),0)
    paint(ins*(c>.86),(18,12,12));paint(ins*((c>.70)&(c<=.86)*1),(226,214,192));paint(ins*((c>.70)&(c<=.86)&(np.mod(T/(px/2),1)<.5)),(18,12,12))
    paint(ins*((c>.62)&(c<=.70)),(214,120,34));dm=c/.62;z_=tr(T/(px*2));paint(ins*((dm<=1)&(dm<z_)),(226,214,192));paint(ins*((dm<=1)&(dm<z_-.28)),(18,12,12));paint(ins*((dm<=1)&(dm<z_-.62)),(206,40,44))
    wv=(np.sin(x*U*1.05)*np.sin(y*U*1.05));al=al*(1+ins*(.10*wv+.05*nz(20,20,2)))[...,None];hgt-=.03*ins;cloth=ins
else:cloth=np.zeros((Hp,Wp),np.float32)
if MAT=='shm':# صدف: مثلثات ومعيّنات على الحافة، وخط عاج
    RR=rad+mg;t=pol0/(2*np.pi)*96;v=(-edge-.09)/.34;tt=np.abs(np.mod(t,1)-.5)*2;ins=(v>0)&(v<1);irr=np.random.default_rng(3).random((2,200));ix=np.floor(t).astype(int)%200;ph=irr[0][ix]
    pearl=np.dstack([222+18*np.sin(ph*9),226+10*np.sin(ph*7+2),216+22*np.sin(ph*11+4)])*(1+.05*nz(60,60,3))[...,None];a_=ins&(np.abs(v-.5)*2<tt-.10)
    al=np.where(a_[...,None],pearl,al);b_=ins&(np.abs(v-.5)*2>tt+.12);al=np.where(b_[...,None],np.array((126,66,34)),al);hgt+=.004*a_
if MAT=='nyt':# نجوم صغيرة
    r2=np.random.default_rng(11)
    for _ in range(230):
        px_,py_=(r2.random(2)*2-1)*[BW,BH];s_=.012+.03*r2.random()**3;i0,j0=int((px_+BW)*U),int((py_+BH)*U);w=int(.35*U)
        if 0<i0<Wp and 0<j0<Hp and edge[j0,i0]<-.6:
            sl=(slice(max(0,j0-w),j0+w),slice(max(0,i0-w),i0+w));dd=np.hypot(x[sl]-px_,y[sl]-py_);g=np.exp(-(dd/s_)**2)+.35*np.exp(-np.abs(x[sl]-px_)/s_*1.2)*np.exp(-np.abs(y[sl]-py_)/s_*5)+.35*np.exp(-np.abs(y[sl]-py_)/s_*1.2)*np.exp(-np.abs(x[sl]-px_)/s_*5);al[sl]=al[sl]+(np.clip(g,0,1)*170*(.5+.5*r2.random()))[...,None]*np.array([.95,.97,1])
def segd(a,b,sl=slice(None)):
    ax,ay=a;bx,by=b;vx,vy=bx-ax,by-ay;t=np.clip(((x-ax)*vx+(y-ay)*vy)/(vx*vx+vy*vy),0,1);return np.hypot(x-ax-t*vx,y-ay-t*vy)
cl=np.full((Hp,Wp),255,np.uint8)
for c in D['cur']:cv2.polylines(cl,[np.round((c+[BW,BH])*U*16).astype(np.int32)],False,0,1,cv2.LINE_8,4)
road=cv2.distanceTransform(cl,cv2.DIST_L2,5)/U
hr=np.full((Hp,Wp),9.,np.float32)
for s in range(n):hr=np.minimum(hr,segd(H4[s*4],H4[s*4+3]))
k=(1-sm(.455,.475,road))[...,None];al=al*(1-k)+lt*k
if MAT!='nat':hgt-=.055*(1-sm(.44,.49,road));brass=np.maximum(brass,line(road-.475,.016))
k=(1-sm(.42,.44,hr))[...,None]*.55;al=al*(1-k)+dk*.62*k;hgt-=.04*(1-sm(.41,.45,hr));brass=np.maximum(brass,line(hr-.44,.014)*(road>.47)) if MAT!='nat' else brass;hgt-=.05*(1-sm(.41,.45,hr))*(MAT=='nat')
hgt-=.05*(1-sm(.03,.085,road))*(MAT!='nat')
# طاسة المستودع
for s in range(n):
    q=S4[s*4:s*4+4];cc=q.mean(0);sp=np.hypot(*(q-cc).T).max()
    if sp<.85:
        d=np.hypot(x-cc[0],y-cc[1])-(sp+CF.get('sr',.47));k=(1-sm(-.02,.02,d))[...,None]*.35;al=al*(1-k)+al*.6*k;hgt-=(.05 if MAT!='nat' else .13)*(1-sm(-.16 if MAT!='nat' else -.05,0,d));brass=np.maximum(brass,line(d,.013)*(road>.48)*(MAT!='nat'))
def hole(p,r,dep=.30):
    i0=max(0,int((p[0]-r-.2+BW)*U));i1=min(Wp,int((p[0]+r+.2+BW)*U));j0=max(0,int((p[1]-r-.2+BH)*U));j1=min(Hp,int((p[1]+r+.2+BH)*U));sl=(slice(j0,j1),slice(i0,i1))
    d=np.hypot(x[sl]-p[0],y[sl]-p[1]);c=np.clip(d/r,0,1);hgt[sl]=np.where(d<r,np.minimum(hgt[sl],0)*0-.055-dep*np.sqrt(1-c**2*.98),hgt[sl]-0.03*(1-sm(r,r+.045,d)))
    s_=(1-sm(r*.55,r,d))[...,None];a=al[sl]*(1-.5*(d<r)[...,None]);al[sl]=a*(1-.18*s_);brass[sl]=np.where(d<r+.012,0,brass[sl])
for p in P:hole(p,.335)
for p in H4:hole(p,.33)
for p in S4:hole(p,.30,.26)
# نجمة الوسط: 8 رؤوس للأربعة، و12 للستة
cs=CF['cs'] or 1e-3;star0=CF['cs']==0;R1=np.hypot(x,y)
def sqr(a,w):u=np.abs(x*np.cos(a)+y*np.sin(a));v=np.abs(-x*np.sin(a)+y*np.cos(a));return np.maximum(u,v)-w
AN=[0,np.pi/4] if n in(4,8) else [0,np.pi/6,np.pi/3]
def star(w):
    o=sqr(AN[0],w)
    for a in AN[1:]:o=np.minimum(o,sqr(a,w))
    return o
s1=star(cs);k=(1-sm(-.01,.01,s1))[...,None]*(not star0);al=al*(1-k*.55)+lt*k*.5
s2=star(cs*.876);k=(1-sm(-.01,.01,s2))[...,None]*(not star0);al=al*(1-k)+dk*.8*k
for d,w in() if star0 else((s1,.022),(s2,.013),(R1-cs*1.555,.016),(R1-cs*1.617,.008)):brass=np.maximum(brass,line(d,w)*(road>.5)*(hr>.46))
hgt-=.02*(1-sm(-.03,.03,s2))*(not star0);hgt+=.012*brass
g=cv2.GaussianBlur(hgt,(0,0),1.1);gx=cv2.Sobel(g,cv2.CV_32F,1,0,ksize=3)/8*U;gy=cv2.Sobel(g,cv2.CV_32F,0,1,ksize=3)/8*U
nr=np.dstack([-gx,-gy,np.ones_like(gx)]);nr/=np.linalg.norm(nr,axis=2,keepdims=True)
L=np.array([-.45,-.62,.72]);L/=np.linalg.norm(L);V=np.array([0,0,1.]);Hh=(L+V)/np.linalg.norm(L+V);df=np.clip(nr@L,0,1);sp=np.clip(nr@Hh,0,1)
ao=np.clip(1+1.5*(hgt-cv2.GaussianBlur(hgt,(0,0),U*.16)),.35,1.08);pool=1.14-.36*np.clip(np.hypot(x,y+.5)/(1.25*max(bw,bh)),0,1)**1.6
al=al*(1-brass[...,None])+br*brass[...,None]*(1+.08*nz(60,60,2)[...,None])
c=al*((.30+.86*df)*ao*pool)[...,None];c+=(sp**38*26*SPK*(1-brass)*(1-cloth)+sp**26*150*brass)[...,None]*np.array([1,.86,.62] if MAT!='nyt' else [.86,.92,1])*pool[...,None]
c=255*(1-np.exp(-np.clip(c,0,None)/255*1.55))/(1-np.exp(-1.55));a=(1-sm(-.012,.006,edge))*255
im=Image.fromarray(np.dstack([np.clip(c,0,255),a]).astype(np.uint8),'RGBA');ow=CF['out'] if Q==1 else int(CF['out']*Q);im=im.resize((ow,int(round(ow*BH/BW))),Image.LANCZOS);im.save(f'{K}.png')
json.dump(dict(n=n,W=round(2*BW,3),H=round(2*BH,3),P=D['P'][:PR[n]].round(3).tolist(),h=D['H'][:4].round(3).tolist(),s=D['S'][:4].round(3).tolist(),hx=[round(bw,3),round(bh,3)]),open(f'{K}.json','w'))
print(K,im.size,round(BW,2),round(BH,2),'U',round(U,1))
