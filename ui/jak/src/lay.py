# ترتيبات المسار: خانات كل لاعب PR (بيس + اللي بينه وبين البيس الجاي): 19 لأربعة، 17 لستة، 15 لثمانية (قول محمد). الباب قبل البيس بخانتين. نص القطاع من الباب للمنصّف = PR/2 خطوة، والباقي مراية ولفّ
import numpy as np
PR={4:19,6:17,8:15}
def rnd_poly(P,R):# مضلّع بزوايا مدوّرة ← نقاط كثيفة
    P=[np.array(p,float) for p in P];o=[P[0]]
    for i in range(1,len(P)-1):
        a,b,c=P[i-1],P[i],P[i+1];u=(a-b)/np.linalg.norm(a-b);v=(c-b)/np.linalg.norm(c-b);r=R[i-1] if hasattr(R,'__len__') else R
        th=np.arccos(np.clip(u@v,-1,1))
        if th>3.1 or r<=0:o.append(b);continue
        d=min(r/np.tan(th/2),.96*np.linalg.norm(a-b)-(0 if i==1 else .48*np.linalg.norm(a-b)),.96*np.linalg.norm(c-b)-(0 if i==len(P)-2 else .48*np.linalg.norm(c-b)));rr=d*np.tan(th/2);ce=b+(u+v)/np.linalg.norm(u+v)*rr/np.sin(th/2)
        p,q=b+u*d,b+v*d;a0=np.arctan2(*(p-ce)[::-1]);a1=np.arctan2(*(q-ce)[::-1]);da=(a1-a0+np.pi)%(2*np.pi)-np.pi
        for t in np.linspace(0,1,24):o.append(ce+rr*np.array([np.cos(a0+da*t),np.sin(a0+da*t)]))
    o.append(P[-1]);return np.array(o)
def dens(C,m=1500):
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(C,axis=0).T))];s=np.linspace(0,d[-1],m);return np.c_[np.interp(s,d,C[:,0]),np.interp(s,d,C[:,1])],d[-1]
def build(n,half,home=1.2,hs=1.02,stash=None,rot0=0):
    h=np.pi/n;pr=PR[n];hl=pr/2;C,L=dens(half);k=hl/L if abs(hl/L-1)<.25 else None;assert k,('طول',L)
    C=C*k;C,L=dens(C)
    # المنصّف: نتأكد إن آخر نقطة عليه
    e=C[-1];assert abs(e[0]*np.cos(h)-e[1]*np.sin(h))<.03,('منصّف',e,h)
    s=np.arange(0,hl,1.);ix=lambda t:np.c_[np.interp(t,np.linspace(0,L,len(C)),C[:,0]),np.interp(t,np.linspace(0,L,len(C)),C[:,1])]
    R=lambda a:np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]])
    mir=lambda P:P*np.array([-1,1])
    # الاتجاه: من الباب لليسار (−x) زي لوحنا (مع عقارب الساعة على الشاشة لما y لتحت)
    A=mir(ix(s));B=ix(s)                                   # بعد الباب، وقبل الباب
    Rm=R(2*h);P=[A[t] if t<=pr//2 else Rm@B[pr-t] if t<=pr else Rm@A[1] for t in range(2,pr+2)]
    P=np.array(P);al=np.vstack([(R(2*h*s_)@P.T).T for s_ in range(n)])
    y0=C[0,1];H=np.array([[0,y0-home-hs*i] for i in range(4)]);S=np.array(stash if stash is not None else [[0,0]]*4,float)
    sc=lambda Q:np.vstack([(R(2*h*s_)@Q.T).T for s_ in range(n)])
    full=np.vstack([mir(C)[::-1],C]);cur=[(R(2*h*s_)@full.T).T for s_ in range(n)]
    ro=R(rot0);f=lambda Q:(ro@Q.T).T*np.array([1,-1])*-1*np.array([-1,1])# الشاشة: y لتحت واللاعب 0 تحت
    f=lambda Q:(ro@np.asarray(Q).T).T
    return dict(n=n,P=f(al),H=f(sc(H)),S=f(sc(S)),cur=[f(c) for c in cur],k=k)
def check(D):
    A=np.vstack([D['P'],D['H'],D['S']]);d=np.hypot(A[:,None,0]-A[None,:,0],A[:,None,1]-A[None,:,1])+np.eye(len(A))*9;m=len(D['P']);
    i,j=np.unravel_index(d.argmin(),d.shape);nm=lambda i:'خ%d'%i if i<m else ('هدف%d'%(i-m) if i<m+len(D['H']) else 'قاعدة%d'%(i-m-len(D['H'])))
    pp=d[:m,:m].min();return dict(holes=m,min_path=round(pp,2),min_all=round(d.min(),2),pair=(nm(i),nm(j)),ext=np.abs(A).max(0).round(2).tolist(),rad=round(np.hypot(*A.T).max(),2))
def pol(r,a):return (r*np.sin(np.radians(a)),r*np.cos(np.radians(a)))
def spl(P,n):# منحنى ناعم (Catmull-Rom مركزي)
    P=np.array(P,float);from numpy.linalg import norm
    h=np.pi/n;u=np.array([np.sin(h),np.cos(h)]);Q=np.vstack([P[1]*[-1,1],P,2*u*(P[-2]@u)-P[-2]]);o=[]
    for i in range(1,len(Q)-2):
        p0,p1,p2,p3=Q[i-1:i+3];t0=0;t1=t0+norm(p1-p0)**.5;t2=t1+norm(p2-p1)**.5;t3=t2+norm(p3-p2)**.5;t=np.linspace(t1,t2,60)[:,None]
        a1=(t1-t)/(t1-t0)*p0+(t-t0)/(t1-t0)*p1;a2=(t2-t)/(t2-t1)*p1+(t-t1)/(t2-t1)*p2;a3=(t3-t)/(t3-t2)*p2+(t-t2)/(t3-t2)*p3
        b1=(t2-t)/(t2-t0)*a1+(t-t0)/(t2-t0)*a2;b2=(t3-t)/(t3-t1)*a2+(t-t1)/(t3-t1)*a3;o.append((t2-t)/(t2-t1)*b1+(t-t1)/(t2-t1)*b2)
    return np.vstack(o)
