from playwright.sync_api import sync_playwright
import json,tempfile
from pathlib import Path
# 사람처럼 끌어서 판을 깨는 자동 테스트. run(pg, 단계번호-1, 집기 전 기다림ms, 사진 찍을 순서)
ROOT=Path(__file__).resolve().parents[2];OUT=Path(tempfile.gettempdir())/'banchan-test';OUT.mkdir(exist_ok=True)
URL=(ROOT/'바로하기.html').as_uri()+'#test'
JS="""(()=>{const g=__t.G,d=__t.debug();return{s:g.state,tm:g.tm,lim:g.lim,F:d.F,grid:d.grid.map(r=>r.map(x=>x?1:0)),cat:d.catS&&{x:d.catS.x,y:d.catS.y},adds:d.adds,sc:d.S,f:g.foods.map(f=>({k:f.k,x:f.x,y:f.y,w:f.w,h:f.h||1,st:f.st,mad:f.mad,cold:f.cold,trash:f.trash,hw:f.hw}))}})()"""
def solve(foods,fz,C=4,R=3,zone=None):
    L=sorted(foods,key=lambda f:-f['w']*f['h']);g=[[0]*C for _ in range(R)];out={}
    def go(i):
        if i==len(L):return True
        f=L[i]
        for r in range(R+1-f['h']):
            if zone and f.get('c')!=zone[r]:continue
            if fz and bool(f.get('cold'))!=(r==0):continue
            for x in range(C+1-f['w']):
                cs=[(r+a,x+j) for a in range(f['h']) for j in range(f['w'])]
                if any(g[a][b] for a,b in cs):continue
                for a,b in cs:g[a][b]=1
                out[f['i']]=(r,x)
                if go(i+1):return True
                for a,b in cs:g[a][b]=0
        return False
    return out if go(0) else None
EV=set();LIE=[];SW=[];TIPS=[]
def run(pg,stage,lag=0,shots=None,S=json.loads((OUT/'stages.json').read_text('utf-8'))):
    st=lambda:pg.evaluate(JS)
    pg.evaluate("s=>__t.go(s)",stage);pg.wait_for_timeout(2000)
    meta=S[stage];F=st()['F'];k=st()['sc']
    allf=[dict(meta['info'][n],i=i,k=n) for i,n in enumerate(meta['f']+meta.get('add',[]))]
    plan=solve([f for f in allf if not f.get('trash')],meta.get('fz'),meta['C'],meta['R'],meta.get('zone'))
    for it in range(600):
        s=st()
        if s['s']!='play':break
        tp=pg.evaluate('(()=>{const t=__t.debug().tip,e=__t.debug().ev;return t&&t.hold?[t.k,t.t]:e&&e.hold&&e.t>-.75?["ev:"+e.k,9]:null})()')
        if tp:
            if tp[1]>.5:
                if tp[0] not in TIPS:TIPS.append(tp[0]);pg.screenshot(path=OUT/('tip_'+tp[0].replace(':','_')+'.png'))
                pg.mouse.click(195*k,300)
            pg.wait_for_timeout(60);continue
        e=pg.evaluate('(()=>{const e=__t.debug().ev;return e&&[e.k,e.t,e.a||0,e.beat||0,e.good||0,{side:e.side,look:e.look,since:e.since,x:e.x,y:e.y,mode:e.mode,shots:(e.shots||[]).map(q=>[q.px,q.py,q.u]),it:(e.it||[]).filter(o=>!o.s).map(o=>[o.x,o.y])}]})()')
        if e:
            EV.add(e[0])
            if e[1]<0:pg.wait_for_timeout(80);continue
            H=pg.viewport_size['height']
            z=e[5]
            if e[0]=='king':
                sh=[q for q in z['shots'] if q[2]>.15 and q[0] is not None]
                if sh:q=max(sh,key=lambda a:a[2]);pg.mouse.click(q[0]*k,q[1]*k)
                elif z['mode']=='dizzy':pg.mouse.click(z['x']*k,z['y']*k)
                pg.wait_for_timeout(40);continue
            if e[0]=='rps':pg.wait_for_timeout(250);pg.mouse.click((80+e[4]*115)*k,min(F['floor']+92,H/k-130)*k);pg.wait_for_timeout(200);continue
            if e[0]=='rope':pg.mouse.click((300 if z['side']==-1 else 90)*k,H*.75);pg.wait_for_timeout(60);continue
            if e[0]=='rain':
                if z['it']:q=max(z['it'],key=lambda a:a[1] if a[1]<H/k-150 else -1);pg.mouse.move(q[0]*k,H-150*k)
                pg.wait_for_timeout(50);continue
            if e[0]=='statue':
                if not z['look']:pg.mouse.click(195*k,H*.7)
                pg.wait_for_timeout(70);continue
            if e[0]=='strike':
                if abs(e[3]-round(e[3]))<.12:pg.mouse.click(195*k,400);
                pg.wait_for_timeout(30);continue
            if e[0]=='tilt':
                if abs(e[2])>.15:pg.mouse.click((60 if e[2]>0 else 330)*k,H*.7);pg.wait_for_timeout(120)
                else:pg.wait_for_timeout(40)
                continue
            if e[0]=='party':pg.mouse.click(200*k,H*.7);continue
            if e[0]=='dad':pg.mouse.click(40*k,F['floor']*k-60);continue
            if e[0]=='call':pg.mouse.click(195*k,H*.5+e[4]*66*k+25);pg.wait_for_timeout(200);continue
            if e[0] in('flip','float','tag'):pg.wait_for_timeout(200);continue
        if pg.evaluate('__t.debug().quake')>0:pg.mouse.click((F['x']+F['w']/2)*k,(F['y']+6)*k);continue
        fg=pg.evaluate('__t.debug().fights.map(q=>[q.a.x,q.a.y])')
        if fg:pg.mouse.click(fg[0][0]*k,fg[0][1]*k);continue
        if s['cat']:pg.mouse.click(s['cat']['x']*k,s['cat']['y']*k);continue
        km=[f for f in s['f'] if f['k']=='kimchi' and f['st']=='in' and f['mad']>4.5]
        if km:pg.mouse.click(km[0]['x']*k,km[0]['y']*k);continue
        m=[f for f in s['f'] if f['st']=='cling']
        if m:pg.mouse.click(m[0]['x']*k,m[0]['y']*k);pg.wait_for_timeout(120);continue
        if pg.evaluate('__t.debug().sw')>0:
            SW.append(stage)
            if len(SW)%2:pg.wait_for_timeout(300);shots and pg.screenshot(path=OUT/'sw.png')
            pg.mouse.click(195*k,((F['floor']+pg.viewport_size['height']/k)/2+6)*k);continue
        todo=sorted([(f['k']=='kimchi',i) for i,f in enumerate(s['f']) if f['st']=='run'])
        if not todo:pg.wait_for_timeout(100);continue
        i=todo[0][1];f=s['f'][i];pg.wait_for_timeout(lag)
        f=st()['f'][i];pg.mouse.move(f['x']*k,f['y']*k);pg.mouse.down()
        q=st()['f'];h=[j for j,a in enumerate(q) if a['st']=='held']
        if not h:pg.mouse.up();continue
        i=h[0];f=q[i]
        if f.get('trash'):x,y=F['bin']['x'],F['bin']['y']
        else:
            r,c=plan[i];x=F['x']+(c+f['w']/2)*F['cw'];y=F['y']+(r+f['h']/2)*F['rh']+22
        n=30 if f['k']=='cola' else 6
        for a in range(1,n+1):
            pg.mouse.move((f['x']+(x-f['x'])*a/n)*k,(f['y']+(y-f['y'])*a/n)*k);pg.wait_for_timeout(28 if n>6 else 12)
        pg.wait_for_timeout(700 if f['k']=='melon' else 220);pg.mouse.up()
        if shots and it in shots:pg.screenshot(path=OUT/f's{stage}_{it}.png')
    r=st();
    if shots:pg.wait_for_timeout(1000);pg.screenshot(path=OUT/f's{stage}_c.png')
    for _ in range(140):
        if st()['s']!='close':break
        pg.mouse.click(190,300);pg.wait_for_timeout(50)
    pg.wait_for_timeout(1600);shots and pg.screenshot(path=OUT/f's{stage}_m.png');
    for _ in range(80):
        if st()['s']=='end':break
        if pg.is_visible('#sheet [data-a=lie]'):
            LIE.append(stage);pg.wait_for_timeout(400);pg.screenshot(path=OUT/'lie.png');pg.click('#sheet [data-a=lie]');pg.wait_for_timeout(700);pg.screenshot(path=OUT/'lie2.png')
        pg.wait_for_timeout(200)
    e=st();return e['s'],round(r['tm'],1),round(r['lim']),pg.evaluate("document.querySelector('#sheet h2')?.textContent")
