from PIL import Image,ImageFilter
O='/home/user/GGs/ui/jak/'
for k in ['mjl','wrd','qbh','qmr','dwn','dsh','shm']:
    a=Image.open(k+'.png').convert('RGBA');q=78 if k in('mjl','dwn') else 74
    a.save(O+f'board_{k}.webp',quality=q,method=6,alpha_quality=70)
    t=a.crop(a.getchannel('A').getbbox());s=max(t.size);z=Image.new('RGBA',(s,s));z.paste(t,((s-t.width)//2,(s-t.height)//2));z=z.resize((420,420),Image.LANCZOS);z.save(O+f'th_{k}.webp',quality=80,method=6,alpha_quality=80)
