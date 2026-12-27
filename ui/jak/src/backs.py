# ظهور الورق من محمد: 420×594، والزوايا الغامقة برّا الورقة بلون الورقة. ورسمة مروحة لكل طقم للمتجر
import sys,os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
U='/root/.claude/uploads/55cddb36-7354-510b-a876-626411cfa0a6/';O='/home/user/GGs/ui/jak/';w,h=420,594
B={'red':'2dc06496','duo':'4a085a64','olv':'5bf4cce8','sun':'7cc32977','geo':'de53fd1f','ryl':'b27001f9','sdu':'d9115c0a','arq':'20be5959','noir':'b574f1a9','cmp':'5722f0fa'}
V=[]
for n,f in B.items():
    b=Image.open(U+f+'-image.jpg').convert('RGB');W,H=b.size;pap=tuple(int(v) for v in np.array(b)[H//2-60:H//2+60,8:40].reshape(-1,3).mean(0))
    m=Image.new('L',b.size,0);ImageDraw.Draw(m).rounded_rectangle((3,3,W-4,H-4),int(W*.078),fill=255);c=Image.new('RGB',b.size,pap);c.paste(b,(0,0),m.filter(ImageFilter.GaussianBlur(2)))
    if n=='duo':# مقاسها 3:4: بنقص شوي من الهامش العاجي على الجنبين وبنزيد فوق وتحت، مع 3.5% بس مط
        cr=round(W*.0085);c=c.crop((cr,0,W-cr,H)).resize((W-2*cr,round(H*1.035)),Image.LANCZOS);t=round(c.width*h/w);d=Image.new('RGB',(c.width,t),pap);d.paste(c,(0,(t-c.height)//2));c=d
    c=c.resize((w,h),Image.LANCZOS).filter(ImageFilter.UnsharpMask(.8,40,2));p=O+'bk_'+n+'.webp';c.save(p,quality=82,method=6);V.append(c);print(n,pap,os.path.getsize(p)//1024,end=' | ')
S=Image.new('RGB',(10*215,310),(24,18,15))
for i,c in enumerate(V):S.paste(c.resize((210,297),Image.LANCZOS),(i*215,6))
S.save('backs.png')
