"""So bản mới với bản đang chạy: chữ, giá, đường dẫn, thẻ SEO, JSON-LD phải giống hệt"""
from html.parser import HTMLParser
import difflib, re, sys
class P(HTMLParser):
    def __init__(s): super().__init__(convert_charrefs=True); s.o=[]; s.skip=None
    def handle_starttag(s,t,a): s.o.append('<'+t+' '+' '.join(f'{k}={v!r}' for k,v in a)+'>'); s.skip=t if t in('style','script') and not any(k=='type' and 'ld+json' in (v or '') for k,v in a) else None
    def handle_endtag(s,t): s.o.append('</'+t+'>'); s.skip=None
    def handle_data(s,d):
        if s.skip: s.o.append(f'[{s.skip}]'); return
        if d.strip(): s.o.append(re.sub(r'\s+',' ',d.strip()))
def L(f): p=P(); p.feed(open(f,encoding='utf-8').read()); return p.o
a,b=L('/home/claude/mui/base/index.html'),L('/home/claude/mui/out/site/index.html'); n=0
for l in difflib.unified_diff(a,b,lineterm='',n=0):
    if l[:3] in('---','+++','@@ ') or l.startswith('@@'): continue
    print(l[:220]); n+=1
print('khac:',n,'| thanh phan:',len(a),len(b))
g=lambda f:sorted(re.findall(r'\d{2,3}(?:\.\d{3})+đ',open(f,encoding='utf-8').read())); print('gia giong het:',g('/home/claude/mui/base/index.html')==g('/home/claude/mui/out/site/index.html'),set(g('/home/claude/mui/out/site/index.html')))
