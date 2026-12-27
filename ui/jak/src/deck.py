# الورق العادي من صورة محمد: الأرقام والأشكال والوجوه مقصوصة من ورقه نفسه، ومفرودة على مقاس ورق اللعبة (1.413 بدل 1.7)
from PIL import Image,ImageDraw,ImageFilter
import numpy as np,os
A=Image.open('/root/.claude/uploads/55cddb36-7354-510b-a876-626411cfa0a6/e48b6b86-image.jpg').convert('RGB');k=2576/2000;px=np.array(A).astype(float)
S='/tmp/claude-0/s/459656228467/scratchpad/jart/';O='/home/user/GGs/ui/jak/'
RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];CX=lambda r:92+140.8*r;CY=[109,340,571.5,802.5]
INK=[(14,13,15),(158,28,34),(14,13,15),(158,28,34)];U=5
def grab(x0,y0,x1,y1,s):# قصّة من الصورة = قناع نظيف مكبّر
    c=px[round(y0*k):round(y1*k),round(x0*k):round(x1*k)];m=np.clip((236-c[...,1])/(236-(34 if s%2 else 16)),0,1)# الأخضر بس: الألوان بالصورة مضغوطة فحوافها مكسّرة
    im=Image.fromarray((m*255).astype('uint8')).resize((m.shape[1]*U,m.shape[0]*U),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.6))
    m=np.clip((np.array(im).astype(float)/255-.5)*3.2+.5,0,1);ys,xs=np.where(m>.4);m=m[max(0,ys.min()-2):ys.max()+3,max(0,xs.min()-2):xs.max()+3]
    return Image.fromarray((m*255).astype('uint8'))
PIP=[grab(CX(1)+44,CY[s]+22,CX(1)+82,CY[s]+64,s) for s in range(4)];SM=[grab(CX(1)+4,CY[s]+36,CX(1)+22,CY[s]+57,s) for s in range(4)];ACE=[grab(CX(0)+30,CY[s]+66,CX(0)+96,CY[s]+148,s) for s in range(4)]
NUM=[[grab(CX(r)+(1.5 if r==9 else 3),CY[0]+11.5,CX(r)+(22 if r<10 else 18.6),CY[0]+36.5,0) for r in range(13)]]*4 # نفس شكل الرقم للأربعة، والأسود أنقى من الأحمر
cw,ch=300,424;Z=2
base=Image.open(O+'cards.webp').convert('RGB').crop((4*cw,ch,5*cw,2*ch)).resize((cw*Z,ch*Z),Image.LANCZOS)
def put(c,m,x,y,h,s,rot=0):# x,y مركز بنظام 300×424، وh الطول
    m=m.resize((max(1,round(m.width*h*Z/m.height)),round(h*Z)),Image.LANCZOS)
    if rot:m=m.rotate(180)
    c.paste(Image.new('RGB',m.size,INK[s]),(round(x*Z-m.width/2),round(y*Z-m.height/2)),m)
L,C,R=99,150,201;y=lambda f:f*ch;T,M,D=.2,.5,.8;lr=lambda *v:[(q,w) for w in v for q in(L,R)]
P={'A':[],'2':[(C,T),(C,D)],'3':[(C,T),(C,M),(C,D)],'4':lr(T,D),'5':lr(T,D)+[(C,M)],'6':lr(T,M,D),'7':lr(T,M,D)+[(C,.35)],'8':lr(T,M,D)+[(C,.35),(C,.65)],'9':lr(T,.4,.6,D)+[(C,M)],'10':lr(T,.4,.6,D)+[(C,.3),(C,.7)]}
def face(r,s):
    x0,x1,y0,y1=1495+77/3+r*140.8,1495+336/3+r*140.8,105+83/3+s*231.1,105+585/3+s*231.1
    return A.crop((round(x0*k)+2,round(y0*k)+2,round(x1*k)-1,round(y1*k)-1)).resize((172*Z,336*Z),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.6,80,2))
def card(rk,s):
    c=base.copy();r=RK.index(rk)
    if r>9:
        f=face(r-10,s);x,yy=64*Z,44*Z;ImageDraw.Draw(c).rectangle((x-3,yy-3,x+f.width+2,yy+f.height+2),fill=(22,20,22));c.paste(f,(x,yy))
    elif rk=='A':put(c,ACE[s],C,212,136,s)
    for a,b in P.get(rk,[]):put(c,PIP[s],a,y(b),68,s,b>.5)
    n=NUM[s][r];h=60;w=n.width*h/n.height;w0=min(w,46);h=h*w0/w if rk=='10' else h;X=max(34,11+w0/2) if r<10 else 33
    put(c,n,X,46,h,s);put(c,SM[s],X,101,37,s);put(c,n,cw-X,ch-46,h,s,1);put(c,SM[s],cw-X,ch-101,37,s,1)
    return c
def sheet(L,f,w):
    q=round(w*ch/cw);W=Image.new('RGB',(w*len(L),q*4))
    for i,rk in enumerate(L):
        for s in range(4):W.paste(card(rk,s).resize((w,q),Image.LANCZOS),(i*w,s*q))
    W.save(O+f,quality=76,method=6);print(f,W.size,os.path.getsize(O+f));return W
sheet(RK,'deck.webp',240)
v=Image.new('RGB',(13*150,212*4));
for i,rk in enumerate(RK):
    for s in range(4):v.paste(card(rk,s).resize((146,206),Image.LANCZOS),(i*150,s*212))
v.save('N.png')
