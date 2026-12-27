# أطقم ورق محمد (arb العربي، flw الورود، neo النيون، nit ليالي العرب): كل ورقة بتنفك لإطار وأشكال ورقم ووجه، وبتتركّب على مقاس ورق اللعبة (1.413 بدل 1.7) بدون تمغيط
import sys,os,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFilter
U='/root/.claude/uploads/55cddb36-7354-510b-a876-626411cfa0a6/';O='/home/user/GGs/ui/jak/';k=2576/2000
F={'arb':'882a0ce1','flw':'2b7c83ea','neo':'4318018c','nit':'c762d06d'};DARK={'neo','nit'};ORN={'arb','nit'}
RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];CX=lambda r:92+140.8*r;CY=[109,340,571.5,802.5]
Z=2;N=1.981;cw,ch=300,424 # N: من وحدة الصورة لوحدة الورقة
D=sys.argv[1];A=np.array(Image.open(U+F[D]+'-image.jpg').convert('RGB')).astype(np.float32);dk=D in DARK
Q=4 # كل ورقة بتنقرا بدقة 4 نقاط للوحدة: 504×856
_yx=np.mgrid[0:214*Q,0:126*Q].astype(np.float32)/Q
_q=np.hypot(np.maximum(np.abs(_yx[1]-63)-(61.3-11),0),np.maximum(np.abs(_yx[0]-107)-(105.3-11),0));INS=np.clip((11.2-_q)*1.2,0,1)[...,None] # جوّا حدود الورقة المدوّرة
def src(r,s,fix=1):
    x,y=CX(r)*k,CY[s]*k;M=np.float32([[k/Q,0,x],[0,k/Q,y]]);c=cv2.warpAffine(A,M,(126*Q,214*Q),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
    if not fix:return c
    b=np.median(c[5*Q:7*Q,30*Q:60*Q].reshape(-1,3),0) if not dk else np.median(c[3*Q:5*Q,30*Q:60*Q].reshape(-1,3),0);return c*INS+b*(1-INS)
def cut(c,b):x0,y0,x1,y1=[round(v*Q) for v in b];return c[y0:y1,x0:x1]
def erase(c,B,only=None):# بيمسح مستطيل: لونه من شريطين نظاف على جنبيه، سطر سطر
    c=c.copy();H,W=c.shape[:2];bl=lambda v:cv2.GaussianBlur(np.ascontiguousarray(v[:,None]).astype(np.float32),(0,0),sigmaX=.1,sigmaY=4*Q)[:,0]
    for b in B:
        x0,y0,x1,y1=[round(v*Q) for v in b];e=round(2.2*Q);l=np.median(c[y0:y1,max(0,x0-e):x0],1) if x0>8*Q else None;q=np.median(c[y0:y1,x1:x1+e],1) if x1<W-8*Q else None
        if only=='l':l=None
        if only=='p':l=q=None
        if l is None and q is None:v=RW[y0:y1];l=q=v
        l=q if l is None else l;q=l if q is None else q;l,q=bl(l),bl(q);t=np.linspace(0,1,x1-x0)[None,:,None];f=l[:,None]*(1-t)+q[:,None]*t
        n=(3.4 if only=='p' and D=='neo' else 1.6)*Q;h,w=y1-y0,x1-x0;yy=np.minimum(np.arange(h),np.arange(h)[::-1])[:,None];xx=np.minimum(np.arange(w),np.arange(w)[::-1])[None].astype(float)
        if x0<8*Q:xx=np.minimum(np.arange(w)[::-1],99)[None]
        if x1>W-8*Q:xx=np.minimum(np.arange(w),99)[None]
        a=np.clip(np.minimum(yy,xx)/n,0,1)[...,None];c[y0:y1,x0:x1]=c[y0:y1,x0:x1]*(1-a)+f*a
    return c
rot=lambda b:(126-b[2],214-b[3],126-b[0],214-b[1]);two=lambda *B:[q for b in B for q in(b,rot(b))]
def rowc():# لون الورقة الفاضية سطر سطر (من عمود نظيف بورقة 2)
    r=np.median(src(1,0)[:,30*Q:46*Q],1);y=np.arange(214*Q)/Q;ok=(y>66)&(y<140);r=np.stack([np.polyval(np.polyfit(y[ok],r[ok,i],1),np.clip(y,40,174)) for i in range(3)],1);return r.astype(np.float32)
RW=rowc()
def plain(s):r=cv2.resize(RW[:,None],(cw*Z,ch*Z),interpolation=cv2.INTER_LINEAR);return r.reshape(ch*Z,cw*Z,3).copy()
def fit(c,w,h):return cv2.resize(c,(round(w*Z),round(h*Z)),interpolation=cv2.INTER_AREA if c.shape[1]>w*Z else cv2.INTER_CUBIC)
def widen(c):# الزيادة بالعرض من خط الإطار السادة بس: فوق من الشمال (زخرفة الزاوية يمين)، وتحت من اليمين
    def half(p,a,b):
        L,M,R=p[:,:a*Q],p[:,a*Q:b*Q],p[:,b*Q:];g=(cw/N-(126-(b-a)));H=p.shape[0]*N*Z/Q
        q=lambda x,w:cv2.resize(x,(round(w*N*Z),round(H)),interpolation=cv2.INTER_AREA if Q>N*Z else cv2.INTER_CUBIC)
        l,m,r=q(L,a),q(M,g),q(R,126-b);W=cw*Z-l.shape[1]-r.shape[1];return np.hstack([l,cv2.resize(m,(W,l.shape[0])),r])
    t=half(c[:107*Q],38,47);b=half(c[107*Q:],79,88);o=np.vstack([t,b]);return cv2.resize(o,(cw*Z,ch*Z),interpolation=cv2.INTER_AREA)
def ink(p,e=2):# القطعة بدون خلفيتها: نسبة للورق الفاتح، وفرق للغامق
    B=np.concatenate([p[:e*2].reshape(-1,3),p[-e*2:].reshape(-1,3),p[:,:e*2].reshape(-1,3),p[:,-e*2:].reshape(-1,3)]);b=np.median(B,0)
    if dk:v=np.clip((p-b-5)*1.04,0,255)
    else:v=np.clip((p/b-.03)/.93,0,1)
    return v
def trim(v):
    e=v.max(2)>26 if dk else v.min(2)<.86;ys,xs=np.where(e);p=Q if not dk else 3*Q;return v[max(0,ys.min()-p):ys.max()+1+p,max(0,xs.min()-p):xs.max()+1+p],(ys.max()-ys.min()+1)
def fea(v,n):# حواف ناعمة حتى ما يبين مربع
    h,w=v.shape[:2];y=np.minimum(np.arange(h),np.arange(h)[::-1]);x=np.minimum(np.arange(w),np.arange(w)[::-1]);a=np.clip(np.minimum.outer(y+1,x+1)*0+np.minimum(y[:,None],x[None])/n,0,1)[...,None];return v*a if dk else 1-(1-v)*a
def put(c,g,x,y,h,r=0):
    v,h0=g;f=h*Z/h0;v=cv2.resize(v.astype(np.float32),(max(1,round(v.shape[1]*f)),max(1,round(v.shape[0]*f))),interpolation=cv2.INTER_AREA)
    if r:v=v[::-1,::-1]
    X,Y=round(x*Z-v.shape[1]/2),round(y*Z-v.shape[0]/2);x0,y0=max(0,X),max(0,Y);x1,y1=min(cw*Z,X+v.shape[1]),min(ch*Z,Y+v.shape[0]);v=v[y0-Y:y1-Y,x0-X:x1-X];a=c[y0:y1,x0:x1]
    c[y0:y1,x0:x1]=np.clip(a+v*(1-a/255*.6),0,255) if dk else a*v
G=lambda r,s,b,n=2:trim(fea(ink(cut(src(r,s),b)),n*Q))
IDX=(3.4,8,22.6,60);IDF=(3.4,8,19.9 if D=='neo' else 18.7,60)
PIP=[G(2,s,(43,86,83,128)) for s in range(4)];SM=[G(1,s,(4,37,23.5,59),1) for s in range(4)]
NB=lambda r:(3,10,18.2,37.5) if r>9 else (2.6,10,20.4,37.5) if r!=9 else (2.4,10,20.8 if D in('flw','neo') else 22.4,37.5)
def num(r,s):
    v=ink(cut(src(r,s),NB(r)))
    if r==9 and D in ORN:v[round(15.4*Q):,round((20.2-2.4)*Q):]=0 if dk else 1
    return trim(fea(v,.8*Q))
NUM=[[num(r,s) for r in range(13)] for s in range(4)]
CB=(10,36,116,178) if D in ORN else (15,54,111,160) if D=='flw' else (20,56,106,158)
def amask():# وين رسمة الآس بالنص (بدون زخارف الزوايا والرقم)
    y,x=_yx[0],_yx[1]
    if D in ORN:m=((np.abs(x-63)/60+np.abs(y-107)/78)<1).astype(np.float32)
    else:m=((x>CB[0]+2)&(x<CB[2]-2)&(y>CB[1]+2)&(y<CB[3]-2)&~((x>99)&(y<72))&~((x<27)&(y>142))).astype(np.float32)
    return cv2.GaussianBlur(m,(0,0),1.1*Q)[...,None]
AM=amask()
def ace(s):
    v=ink(cut(src(0,s),CB));m=cut(AM,CB);return trim(v*m if dk else 1-(1-v)*m)
ACE=[ace(s) for s in range(4)]
BASE=[widen(erase(erase(src(1,s),two(IDX)),two((42.5,19,83,68) if dk else (43.5,22,82.5,66)))) for s in range(4)];PL=[plain(s) for s in range(4)]
def abase(s):c=src(0,s);p=np.repeat(RW[:,None],126*Q,1);c=c*(1-AM)+p*AM;return widen(erase(c,two(IDX)))
L,C,R=101,150,199;T,M,B=.2,.5,.8;y=lambda f:f*ch;lr=lambda *v:[(q,w) for w in v for q in(L,R)]
P={'A':[],'2':[(C,T),(C,B)],'3':[(C,T),(C,M),(C,B)],'4':lr(T,B),'5':lr(T,B)+[(C,M)],'6':lr(T,M,B),'7':lr(T,M,B)+[(C,.35)],'8':lr(T,M,B)+[(C,.35),(C,.65)],'9':lr(T,.4,.6,B)+[(C,M)],'10':lr(T,.4,.6,B)+[(C,.3),(C,.7)]}
PH={0:68,1:62,2:68,3:70}
def edge(c):# حافة الورقة: برّا الزاوية المدوّرة بلون الورقة، وخط خفيف للورق الغامق
    m=Image.new('L',(cw*Z,ch*Z),0);ImageDraw.Draw(m).rounded_rectangle((3,3,cw*Z-4,ch*Z-4),21*Z,fill=255);m=np.array(m.filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32)[...,None]/255
    col=np.float32([64,84,104] if dk else c[ch*Z//2-40:ch*Z//2+40,16:30].reshape(-1,3).mean(0));return c*m+col*(1-m)
def face(s,r):
    f=src(r,s);c=PL[s].copy()
    if D in ORN:# لوح الوجه بإطاره المزخرف: مكان الرقم المقصوص بينعبّى من الزاوية المقابلة
        x0,x1,y0,y1=8.6,117.6,8.4,205.6;p=cut(f,(x0,y0,x1,y1)).copy();h,w=p.shape[:2];a,b=round(11.6*Q),round(52.5*Q);m=p[:,::-1]
        p[:b,:a]=m[:b,:a];p[-b:,-a:]=m[-b:,-a:];H=372;W=H*w/h;p=cv2.resize(p,(round(W*Z),H*Z),interpolation=cv2.INTER_AREA);X=round((cw-W)/2*Z);Y=(ch-H)//2*Z;c[Y:Y+p.shape[0],X:X+p.shape[1]]=p;return c,(cw-W)/2
    p=cv2.resize(erase(f,two(IDF),'p'),(round(126*N*Z),ch*Z),interpolation=cv2.INTER_AREA);n=p.shape[1];a=np.clip((np.minimum(np.arange(n),np.arange(n)[::-1])-8)/22,0,1)[None,:,None].astype(np.float32);X=(cw*Z-n)//2;b=np.clip((np.minimum(np.arange(ch*Z),np.arange(ch*Z)[::-1])-6)/14,0,1)[:,None,None].astype(np.float32);a=a*b;c[:,X:X+n]=c[:,X:X+n]*(1-a)+p*a;return c,62
def card(rk,s):
    r=RK.index(rk);X0=34;hh=58
    if r>9:c,mg=face(s,r);X0,hh=(mg/2+1,50) if D in ORN else (33,56)
    elif r==0:c=abase(s);v,h0=ACE[s];put(c,ACE[s],C,212,(h0/Q)*N)
    else:c=BASE[s].copy()
    for a,b in P.get(rk,[]):put(c,PIP[s],a,y(b),PH[s],b>.5)
    n=NUM[s][r];e=(n[0].max(2)>26 if dk else n[0].min(2)<.86).any(0).nonzero()[0];w=(e.max()-e.min()+1)*hh/n[1];mx=46 if r<10 else 40;h=hh*min(1,mx/w)
    if D in ORN and r<10:h=min(h,54*n[1]/NUM[s][1][1])
    put(c,n,X0,46,h);sm=37 if r<10 or D not in ORN else 31;put(c,SM[s],X0,100 if r<10 else 94,sm);put(c,n,cw-X0,ch-46,h,1);put(c,SM[s],cw-X0,ch-(100 if r<10 else 94),sm,1);return edge(c)
im=lambda c:Image.fromarray(np.clip(c,0,255).astype(np.uint8))
if __name__=='__main__':
    w=240;q=339;W=Image.new('RGB',(w*13,q*4))
    for i,rk in enumerate(RK):
        for s in range(4):W.paste(im(card(rk,s)).resize((w,q),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.4,55,2)),(i*w,s*q))
    W.save(D+'.png');W.resize((13*150,4*212),Image.LANCZOS).save('s_'+D+'.png');W.save(O+'deck_'+D+'.webp',quality=75,method=6);print(D,os.path.getsize(O+'deck_'+D+'.webp'))
