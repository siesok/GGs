# تقسيم bank.json: ملف لكل مجال (bank/{بادئة}.json) وفهرس (bank/i.json) تفتح به اللعبة، وتحديث BKV بـindex.html.
# شغّله بعد أي تعديل على bank.json:  python3 .github/split-bank.py
import json,hashlib,re,os,glob
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
b=json.load(open('bank.json',encoding='utf8'));c={};keep={'i.json'}
for k,L in b['cats'].items():
    p=b['meta']['px'][k];s=J(L);keep.add(p+'.json');open('bank/%s.json'%p,'w',encoding='utf8').write(s)
    # [بصمة الملف، عدد الأسئلة، منها بالإنجليزي، «من – إلى»، منها بالإنجليزي]
    c[k]=[hashlib.md5(s.encode()).hexdigest()[:8],len(L),sum(1 for q in L if q[3]),sum(1 for q in L if len(q)>9 and q[9]),sum(1 for q in L if q[3] and len(q)>9 and q[9])]
for f in glob.glob('bank/*.json'):
    if os.path.basename(f) not in keep:os.remove(f)
s=J({'v':b['v'],'meta':b['meta'],'c':c});open('bank/i.json','w',encoding='utf8').write(s)
h=open('index.html',encoding='utf8').read();n=re.sub(r"const BKV='\w+'","const BKV='%s'"%hashlib.md5(s.encode()).hexdigest()[:8],h);assert "const BKV='" in n;open('index.html','w',encoding='utf8').write(n)
print(len(c),'مجال',sum(x[1] for x in c.values()),'سؤال')
