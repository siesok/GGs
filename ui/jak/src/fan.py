from PIL import Image,ImageDraw,ImageFilter
import os
O='/home/user/GGs/ui/jak/';R=[(0,0),(12,1),(11,2),(10,3)]
W=Image.new('RGB',(5*430,400),(40,30,26))
for i,d in enumerate(['','_arb','_flw','_neo','_nit']):
    a=Image.open(O+'deck'+d+'.webp').convert('RGB');c=Image.new('RGBA',(1040,900),(0,0,0,0))
    for j,(r,s) in enumerate(R):
        k=a.crop((r*240,s*339,r*240+240,s*339+339)).resize((400,565),Image.LANCZOS).convert('RGBA');m=Image.new('L',(1600,2260),0);ImageDraw.Draw(m).rounded_rectangle((4,4,1595,2255),112,fill=255);k.putalpha(m.resize((400,565),Image.LANCZOS))
        L=Image.new('RGBA',(1040,1500),(0,0,0,0));L.paste(k,(320,130));L=L.rotate(-(j-1.5)*13,Image.BICUBIC,center=(520,1180))
        sh=Image.new('RGBA',L.size,(0,0,0,0));sh.putalpha(L.getchannel('A').point(lambda v:v*.5).filter(ImageFilter.GaussianBlur(9)));L2=Image.new('RGBA',L.size);L2.alpha_composite(sh,(0,8));L2.alpha_composite(L);c.alpha_composite(L2.crop((0,0,1040,900)))
    b=c.getbbox();c=c.crop(b);c=c.resize((560,round(560*c.height/c.width)),Image.LANCZOS);p=O+'fan'+d+'.webp';c.save(p,quality=84,method=6);print(d,c.size,os.path.getsize(p)//1024);c.thumbnail((425,390));W.paste(c,(i*430,5),c)
W.save('fans.png')
