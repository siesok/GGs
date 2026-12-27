# كرة زجاج: لون شفاف + دوّامة جوّا + انعكاس شباك + بؤرة ضو تحت
import numpy as np
from PIL import Image
S=480;Y,X=np.mgrid[0:S,0:S];r=.47;x=(X/S-.5)/r;y=(Y/S-.5)/r;d2=x*x+y*y;z=np.sqrt(np.clip(1-d2,0,1));sm=lambda a,b,t:(lambda u:u*u*(3-2*u))(np.clip((t-a)/(b-a),0,1))
C=[((255,178,28),(150,72,4),(255,238,170)),((38,132,255),(6,34,120),(190,232,255)),((240,40,44),(110,4,14),(255,196,170)),((26,186,96),(2,74,42),(196,255,206)),((168,84,255),(56,10,120),(236,206,255)),((236,240,246),(112,122,140),(255,255,255))]
for i,(a,b,c) in enumerate(C):
    a,b,c=[np.array(v,float) for v in (a,b,c)]
    t=np.clip(.5+.55*(x*.45+y*.62),0,1)[...,None]
    col=b*(1-t)+a*t                       # الضو داخل من فوق شمال وبيتجمّع تحت يمين
    # شريط لولبي جوّا الكرة
    u=x*.82+y*.57;v=-x*.57+y*.82;tw=np.sin(u*2.6+.5)*.30;w=.20*(1-.55*u*u);rb=np.exp(-((v-tw)/w)**2)*(z>.05)*np.clip(z*1.5,0,1);rb2=np.exp(-((v+tw*.9-.02)/(w*.55))**2)*np.clip(z*1.4,0,1)
    col=col*(1-.62*rb[...,None])+c*.62*rb[...,None];col=col*(1-.45*rb2[...,None])+b*.45*rb2[...,None]
    fres=(1-z)**2.2;col=col*(1-.62*fres)[...,None]
    ca=np.exp(-(((x-.34)/.34)**2+((y-.46)/.24)**2));col+=ca[...,None]*(c*.55+60)
    rim=np.exp(-((np.sqrt(d2)-.93)/.05)**2)*np.clip(x*.6+y*.8,0,1);col+=rim[...,None]*c*.5
    # لمعة الشباك
    hx,hy=x+.36,y+.42;hl=np.exp(-((hx*.8+hy*.6)/.20)**4-((-hx*.6+hy*.8)/.15)**4);col=col*(1-.88*hl[...,None])+255*.96*hl[...,None]
    h2=np.exp(-(((x+.02)/.07)**2+((y+.62)/.05)**2));col+=h2[...,None]*150
    A=(1-sm(.985,1.01,np.sqrt(d2)))*255
    im=Image.fromarray(np.dstack([np.clip(col,0,255),A]).astype(np.uint8),'RGBA').resize((144,144),Image.LANCZOS);im.save(f'/home/user/GGs/ui/jak/m{i}.webp',quality=88,method=6)
