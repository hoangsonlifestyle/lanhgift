import json,sys
d=json.load(open('/home/claude/mui/art/scenes.json'))
def show(ps,w=110):
    for i,p in enumerate(ps):
        g=' '.join(f'{v}' if k=='d' else f'{k}={v}' for k,v in p['a'].items())[:w]; s={a.replace('stroke','s').replace('fill','f'):b.replace('rgb','').replace(', ',',')[:20] for a,b in p['s'].items() if a in('fill','stroke','stroke-width','stroke-dasharray','txt','font-size') and not(a=='stroke-width' and 'stroke' not in p['s'])}
        m=[round(x,2) for x in p['m']]; print(p['pt'],p['t'][:4],'/'.join(str(c.get('id') or c.get('u') or c.get('c')) for c in p['ch'])[-22:],g,s,'' if m==[1,0,0,1,0,0] else m,'' if p['o']==1 else 'o'+str(round(p['o'],2)))
for a in sys.argv[1:]:
    k,_,pre=a.partition(':'); ps=d['layers'][k]['p'] if '.' in k else d['sym'][k]; no=pre.startswith('-'); pre=pre.lstrip('-'); 
    if pre: ps=[p for p in ps if any(p['pt']==q or p['pt'].startswith(q+'.') or p['pt'].startswith(q+'~') for q in pre.split(','))!=no]
    print('##',a); show([p for p in ps if not any(c.get('u') in('quat','lanh','de','mai') for c in p['ch'])])
