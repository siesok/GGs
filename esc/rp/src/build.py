# بيبني esc/rp/mod.js من css.css + a.js + b.js + c.js + d.js + e.js + f.js + g.js + h.js + i.js + z.js  (تشغيل: python3 esc/rp/src/build.py)
import os
S=os.path.dirname(os.path.abspath(__file__))+'/';rd=lambda n:open(S+n,encoding='utf8').read()
css=''.join(l.strip() for l in rd('css.css').splitlines());assert '`' not in css and '${' not in css
open(S+'../mod.js','w',encoding='utf8').write(rd('a.js').replace('__CSS__',css.replace('\\','\\\\'))+''.join(rd(n) for n in('b.js','c.js','d.js','e.js','f.js','g.js','h.js','i.js','z.js')))
