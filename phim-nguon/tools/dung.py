"""Dựng lại hình của các cảnh được nêu và cập nhật bảng khung hình"""
import sys, json, os, importlib, warnings; warnings.filterwarnings('ignore'); sys.path.insert(0,'/home/claude/mui/tools')
from dong import *
FJ='/home/claude/mui/art/frames.json'; J=json.load(open(FJ)) if os.path.exists(FJ) else {'F':{},'D':{}}
NS=list(map(int,sys.argv[1:])); J['F']={k:v for k,v in J['F'].items() if v[0] not in NS}
for n in NS:
    m=importlib.import_module(f'canh{n}'); R=m.build(); A=atlas(n,R,**getattr(m,'OPT',{})); 
    dup=set(J['F'])&set(A['F']); assert not dup,('trung ten',dup)
    J['F'].update(A['F']); J['D'][str(n)]=[A['W'],A['H']]
    if hasattr(m,'tiles'): m.tiles(tile)
json.dump(J,open(FJ,'w'),ensure_ascii=False)
