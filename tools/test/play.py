# 여러 단계를 자동으로 깨 보고 오류를 모아요.
# 사용: python3 tools/test/play.py --size 390x780 --lag 300 --lang ko-KR --tips 1 2 5 9 13
import argparse
from bot import *
a=argparse.ArgumentParser();a.add_argument('stages',type=int,nargs='+');a.add_argument('--size',default='390x780');a.add_argument('--lag',type=int,default=300);a.add_argument('--lang',default='ko-KR');a.add_argument('--tips',action='store_true',help='튜토리얼 설명도 켜기');a=a.parse_args()
w,h=map(int,a.size.split('x'));bad=0
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':w,'height':h},locale=a.lang);er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto(URL);pg.wait_for_timeout(700)
    if a.tips:pg.evaluate('__t.G.notip=false')
    for s in a.stages:
        try:r=run(pg,s-1,a.lag,{1,4,8})
        except Exception as x:r=('오류',repr(x)[:200])
        ok=r[0]=='end' and not er;bad+=not ok;print(s,'단계','통과' if ok else '실패',r,er[:3],flush=True)
        if not ok:print('  멈춘 곳',pg.evaluate("(()=>{const d=__t.debug();return JSON.stringify({s:__t.G.state,ev:d.ev&&[d.ev.k,d.ev.t,d.ev.hold],tip:d.tip&&d.tip.k,sw:d.sw,gold:!!d.gold,adds:d.adds,fights:d.fights.length,grid:d.grid.map(r=>r.map(x=>x?x.k:0)),f:__t.G.foods.map(f=>[f.k,f.st,f.x|0,f.y|0])})})()"),flush=True)
    print('나온 돌발',sorted(EV));print('나온 설명',TIPS);print('번역 빠짐',pg.evaluate('[...__t.missing]'));print('사진 폴더',OUT);b.close()
raise SystemExit(bad>0)
