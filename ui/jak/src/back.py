# ظهر الورق من محمد (خانة 14 بالأطلس)، والزوايا الغامقة برّا الورقة بتصير بلون الورق
from PIL import Image,ImageDraw,ImageFilter
import numpy as np,os
O='/home/user/GGs/ui/jak/cards.webp';b=Image.open('/root/.claude/uploads/55cddb36-7354-510b-a876-626411cfa0a6/2dc06496-image.jpg').convert('RGB');w,h=b.size
pap=tuple(np.array(b)[h//2-60:h//2+60,8:40].reshape(-1,3).mean(0).astype(int));m=Image.new('L',b.size,0);r=int(w*.078);ImageDraw.Draw(m).rounded_rectangle((3,3,w-4,h-4),r,fill=255);m=m.filter(ImageFilter.GaussianBlur(2))
c=Image.new('RGB',b.size,pap);c.paste(b,(0,0),m);S='/tmp/claude-0/s/459656228467/scratchpad/jart/'
A=Image.open(S+'cards0.webp').convert('RGB');B=Image.open(O).convert('RGB').crop((1200,424,1500,848))
for n in range(9,14):A.paste(B,(n%5*300,n//5*424))
A.paste(c.resize((300,424),Image.LANCZOS),(1200,848));A.save(O,quality=87,method=6);print(b.size,pap,os.path.getsize(O))
