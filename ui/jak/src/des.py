from lay import *
def brentq(g,a,b):
    fa=g(a);fb=g(b);assert fa*fb<0,('حدود',a,round(fa,2),b,round(fb,2))
    for _ in range(50):
        m=(a+b)/2;fm=g(m)
        if fa*fm<=0:b,fb=m,fm
        else:a,fa=m,fm
    return (a+b)/2
def solve(f,a,b,n=4):
    g=lambda R:dens(f(R))[1]-PR[n]/2;R=brentq(g,a,b);return f(R),R
def UV(n):h=np.pi/n;return np.array([np.sin(h),np.cos(h)]),np.array([np.cos(h),-np.sin(h)])# على المنصّف، والعمودي عليه (لجهة الذراع الجاي)
def bis(p,n):u,_=UV(n);return u*(np.array(p,float)@u)
def arms(n,yi,r1=.55,r2=2.2,w=2.):return lambda R:rnd_poly([(0,R),(w,R),(w,yi),bis((w,yi),n)],[r1,r2])
def fold(n,dr,cut,w=2.,lw=1.0,r=(.6,1.,1.,.95),side=None):# طيّة بين الأذرع: الذراع بينزل cut، وبعدها طيّة لبرّا
    def f(R):
        u,v=UV(n);a=np.array([w,R-cut]);t=a@u;q=u*(t+.0)-v*lw;q=u*(np.array([w,R-cut])@u*.98)-v*lw;return rnd_poly([(0,R),(w,R),a,q,u*(R-dr)-v*lw,u*(R-dr)],r)
    return f
def petal(n,w,nk,ri,z=1):# بتلة ناعمة: عرض w، خصر nk، قاع ri (نسبة)، وz عمق البتلة
    def f(R):
        u,v=UV(n);b=u*(ri*R);return spl([(0,R),(w*.62,R-.32*z),(w,R-1.75*z),(w*.97,R-3.6*z),(nk,R-5.4*z),b],n)
    return f
def castle(n,W,cut):# قلعة: سور مربّع عليه شرفات
    def f(R):
        u,v=UV(n);return rnd_poly([(0,R),(2,R),(2,R-cut),(4.6,R-cut),(4.6,R-cut-0),u*((np.array([4.6,R-cut])@u))],[.5,.5,.5,.5])
    return f
def wedge(n,go,gi,r1=1.0,r2=.62):# شرايح: قوس على الحافة، وبعدها ساق جنب المنصّف لقريب النص. go/gi نص المسافة بين الشريحتين برّا وجوّا
    def f(R,ri):
        u,v=UV(n);h=np.pi/n;al=h-np.arcsin(go/R);cut=1.35/R;C=lambda t:np.array([R*np.sin(t),R*np.cos(t)]);A=[C(t) for t in np.linspace(0,al-cut,26)];q=u*ri-v*gi
        tn=np.array([np.cos(al-cut),-np.sin(al-cut)]);p0=A[-1];d=(q-C(al));M=np.array([tn,-d]).T;k=np.linalg.solve(M,C(al)-p0);k0=p0+tn*k[0]
        return np.vstack([np.array(A[:-1]),rnd_poly([p0,tuple(k0),tuple(q),tuple(u*ri)],[r1,r2])])
    return f
wd=lambda n,go,gi,ri,**k:(lambda R:wedge(n,go,gi,**k)(R,ri))
# المفتاح: عدد اللاعبين، الشكل، حدود البحث، اللفّة، القاعدة (بمحور اللاعب)، مكان الصورة والاسم، شكل الطاولة
sq=lambda x,y,d=.98:[(x-d/2,y+d/2),(x+d/2,y+d/2),(x-d/2,y-d/2),(x+d/2,y-d/2)]
def wst(n,r,d=.98):u,v=UV(n);c=u*r*[-1,1];return [tuple(c+np.array([i*d/2,j*d/2])) for j in(1,-1) for i in(-1,1)]# بالمسافة بين الأذرع (على يسار صاحبها)
def row(r,n,d=.98,off=None):# أربع كرات بصف عمودي على خط المنصّف (بين الأذرع، يسار صاحبها)
    h=np.pi/n if off is None else off;u=np.array([-np.sin(h),np.cos(h)]);v=np.array([np.cos(h),np.sin(h)]);return [tuple(u*r+v*d*(i-1.5)) for i in range(4)]
def two(x,y0,y1):return [(-x,y0),(x,y0),(-x,y1),(x,y1)]
at=lambda r,a:(-r*np.sin(np.radians(a)),r*np.cos(np.radians(a)))
# المفتاح: عدد اللاعبين، المسار، حدود البحث، اللفّة، المستودع، مكان صاحب المقعد، شكل الطاولة
def cham(n,a,d):# مسار صور محمد: ذراع مستقيم a خطوات، وزاوية مشطوفة d خطوات
    u,v=UV(n);y=(2*v[0]+d/2)/-v[1];return lambda R:rnd_poly([(0,R),(2,R),(2,y),bis((2,y),n)],[0,0])
DS={
 'mjl':(4,cham(4,5,5),9,13,0,sq(6.55,6.55,1.05),(9.6,9.6),'sq'),
 'wrd':(4,petal(4,2.35,1.75,.36),6,12,-45,row(6.5,4,.92),at(8.25,45),'flw'),
 'qbh':(4,wd(4,1.2,.8,2.5,r1=1.2,r2=.79),5,9,0,two(1.32,5.35,4.4),at(9.75,45),'cir'),
 'qmr':(4,fold(4,.35,3.0,lw=1.05,r=(.55,.8,1.0,1.04)),4,10,0,wst(4,3.45,1.0),at(9.9,45),'cir'),
 'dwn':(6,cham(6,5,3),8,13,0,wst(6,8.35,.96),at(9.7,30),'hex'),
 'dsh':(6,petal(6,1.95,1.25,.36),7,12,0,wst(6,6.6,.95),at(9.75,30),'flw'),
 'shm':(6,wd(6,1.0,.72,3.1,r1=1.0,r2=.71),4.5,10,0,two(1.32,6.75,5.8),at(10.1,0),'cir'),
 'thm':(8,cham(8,5,1),8,14,0,wst(8,9.02,.86),at(12.3,22.5),'oct'),
 'njf':(8,wd(8,1.05,.74,3.5,r1=1.0,r2=.72),5,12,0,row(9.95,8,.95,off=0),at(12.3,22.5),'cir'),
 'dmq':(8,wd(8,1.15,.74,3.5,r1=2.0,r2=.72),5,12,0,row(10.05,8,.95,off=0),at(12.3,22.5),'cir'),
 'zhr':(8,petal(8,2.05,1.35,.55,.76),10.5,13,0,wst(8,8.9,.9),at(12.3,22.5),'flw'),
}
if __name__=='__main__':
    import sys
    for k,(n,f,a,b,rot,st,se,sh) in DS.items():
        try:
            h,R=solve(f,a,b,n);x=build(n,h,rot0=np.radians(rot),stash=st);c=check(x);print(k,'R',round(R,2),{q:(v if not hasattr(v,'item') else float(v)) for q,v in c.items()})
        except Exception as e:print(k,repr(e)[:200],[ (r,round(dens(f(r))[1],2)) for r in np.arange(a,b,1.)])

    # رسمة سريعة
    from PIL import Image,ImageDraw
    K=list(DS);W=Image.new('RGB',(560*4,560*((len(K)+3)//4)),(30,30,30));d=ImageDraw.Draw(W)
    for q,k in enumerate(K):
        n,f,a,b,rot,st,se,sh=DS[k]
        try:h,R=solve(f,a,b,n);x=build(n,h,rot0=np.radians(rot),stash=st)
        except Exception:continue
        e=np.abs(np.vstack([x['P'],x['H']])).max()+2.6;z=270/e;ox,oy=560*(q%4)+280,560*(q//4)+280
        for c in x['cur']:d.line([(ox+p[0]*z,oy+p[1]*z) for p in c],fill=(90,90,90),width=2)
        for i,p in enumerate(x['P']):
            r=.36*z;c=(255,190,60) if i%PR[n]==0 else (255,255,255) if i%PR[n]==PR[n]-2 else (150,110,80);d.ellipse((ox+p[0]*z-r,oy+p[1]*z-r,ox+p[0]*z+r,oy+p[1]*z+r),fill=c)
        for p in x['H']:r=.34*z;d.ellipse((ox+p[0]*z-r,oy+p[1]*z-r,ox+p[0]*z+r,oy+p[1]*z+r),outline=(80,200,120),width=3)
        for p in x['S']:r=.34*z;d.ellipse((ox+p[0]*z-r,oy+p[1]*z-r,ox+p[0]*z+r,oy+p[1]*z+r),outline=(90,150,255),width=3)
        th=np.radians(rot)
        for q2 in range(n):
            t=th+2*np.pi/n*q2;p=(se[0]*np.cos(t)-se[1]*np.sin(t),se[0]*np.sin(t)+se[1]*np.cos(t));r=.75*z;d.rectangle((ox+p[0]*z-r,oy+p[1]*z-r,ox+p[0]*z+r,oy+p[1]*z+r),outline=(255,90,90),width=2);d.text((ox+p[0]*z-3,oy+p[1]*z-5),str(q2))
            pb=x['P'][q2*PR[n]];d.text((ox+pb[0]*z-3,oy+pb[1]*z-5),str(q2),fill=(0,0,0))
        d.text((ox-270,oy-270),k,fill=(255,255,0))
    W.save('q.png')
