# بيبني esc/pt2/mod.js من css.css + a.js + b.js + c.js + d.js + e.js + z.js (تشغيل: python3 esc/pt2/src/build.py)
import os
S=os.path.dirname(os.path.abspath(__file__))+'/';rd=lambda n:open(S+n,encoding='utf8').read()
css=''.join(l.strip() for l in rd('css.css').splitlines());assert '`' not in css and '${' not in css
open(S+'../mod.js','w',encoding='utf8').write(rd('a.js').replace('__CSS__',css.replace('\\','\\\\'))+rd('b.js')+rd('c.js')+rd('d.js')+rd('e.js')+rd('z.js'))
