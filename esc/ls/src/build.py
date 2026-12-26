# بيبني esc/ls/mod.js من css.css + a.js + b.js + c.js + d.js  (تشغيل: python3 esc/ls/src/build.py)
import os
S=os.path.dirname(os.path.abspath(__file__))+'/';rd=lambda n:open(S+n,encoding='utf8').read()
css=''.join(l.strip() for l in rd('css.css').splitlines());assert '`' not in css and '${' not in css
M='/* ===== الظلمة والإضاءة ===== */';b=rd('b.js');assert b.count(M)==1
open(S+'../mod.js','w',encoding='utf8').write(rd('a.js').replace('__CSS__',css.replace('\\','\\\\'))+b.replace(M,rd('c.js')+'\n'+rd('d.js')+M,1))
