# 음식과 가족이 아닌 나머지 그림. 좌표는 foods.py와 같은 게임 픽셀이에요.
import re,sys,os,time,traceback
from foods import *
import foods,kit,family
BK=lambda:M('#3B3546',.35,.1,.5)
WH=lambda r=.2:mat('#FFFFFF',r,0,1)
def star(x,y,r,m,d=7,z=0,q=.52,b=2.4):H([(x+(r if i%2==0 else r*q)*math.sin(i*pi/5),y-(r if i%2==0 else r*q)*math.cos(i*pi/5)) for i in range(10)],d,m,z=z,b=b)
def hrt(x,y,s,m,d=8,z=0):H([(x+a*s,y-b*s) for a,b in((p[0],p[1]) for p in heart(0,0,1))],d,m,z=z,b=min(2.6,s*.3))
# 고양이
def cat():
    f=mat('#4A4458',.5,.1,.25,sheen=.5);w=mat('#FFF6EC',.5,.2,.2,sheen=.3);h=E(0,2,38,33,f,rz=32);t=bvh(h)
    for d in(-1,1):
        H([(d*35,-10),(d*33,-44),(d*29,-46),(d*8,-30)],14,f,z=2,b=5);H([(d*30,-16),(d*29.5,-36),(d*14,-28)],3,M('#FF9DB4',.5),z=9,b=1.4)
        E(d*9,15,11,8.5,w,z=27,rz=8);p=hit(t,d*15/U,4/U);e=E(d*15,-4,10.5,11.5,M('#FFD83D',.1,0,1),z=-p.y*U-2,rz=6);et=bvh(e);patch(et,oval(d*15/U,4/U,3.4/U,8.4/U),M('#1B1420',.1,0,1),.003,.02);ball((d*15-3.4)/U,hit(et,(d*15-3.4)/U,8/U).y-.02,8/U,.1,mat('#FFFFFF',.2,emit=.9),(1,.4,1))
        for k in(0,1):T([(d*20,11+k*5,26),(d*34,8+k*6,20),(d*47,6+k*8,14)],.8,w,[1,1,.3])
    E(0,9,4.6,3.2,M('#FF8FA3'),z=34,rz=2.4);T([(-7,16,35),(-3,19,35.5),(0,15,36),(3,19,35.5),(7,16,35)],1,BK())
    for x in(-8,0,8):T([(x,-31,6),(x*.9,-24,18),(x*.8,-20,24)],2.4,M('#2F2A3A',.5),[.5,1.2,.3])
def paw():
    f=mat('#4A4458',.5,.1,.25,sheen=.5);w=mat('#FFF6EC',.5,.2,.2,sheen=.3);E(0,-4,14,13,f,rz=12);E(0,2,15,13,w,rz=13)
    for x in(-8,0,8):E(x,11,5.6,5,w,z=5,rz=5)
# 보스 몸통(눈과 입은 코드)
def mold():
    m=mat('#A6DB86',.35,.3,.4,bump=.25,bs=2);d=mat('#7DBE62',.38,.3,.4,bump=.3,bs=3);E(0,2,55,48,m,rz=44);random.seed(4)
    for i in range(13):a=i/13*2*pi;E(math.cos(a)*50,math.sin(a)*43+2,17+2*(i%2),16,d if i%2 else m,z=-6+5*(i%3),rz=16)
    for x,y,r in((-36,22,8),(33,26,9),(-14,38,6),(40,-10,7),(-42,-8,6),(18,38,5)):E(x,y,r,r*.85,M('#5D9C4A'),z=32,rz=6)
    for x,h,c in((-52,24,'#FFF4D6'),(54,20,'#FFF4D6'),(-60,10,'#FFF4D6')):C([(x,-h+20,6),(x*1.06,-h+2,8)],2.6,M(c));E(x*1.07,-h,8,5.5,M('#F0564A'),z=8,rz=8)
    H([(-26,-44),(-31,-72),(-13,-58),(0,-80),(13,-58),(31,-72),(26,-44)],26,mat('#FFC42E',.16,metal=.45),b=3.2);[E(x,y,4.2,4.2,M(c,.1,0,1),z=z) for x,y,c,z in((0,-54,'#F0303C',14),(-15,-51,'#3D8BFF',13),(15,-51,'#3D8BFF',13),(-31,-74,'#FFF3C4',0),(0,-82,'#FFF3C4',0),(31,-74,'#FFF3C4',0))]
def rice():
    w=mat('#F4F8FF',.35,.4,.5);L([(20,52),(44,50),(51,38),(52,10),(49,-18),(38,-42),(20,-54),(2,-56)],w,1,.8,wave=lambda a,q:.05*math.sin(a*9)*(1-q)**2)
    for i in range(7):x=-45+i*15;E(x,48+(i%2)*6,8.5,11,w,z=22-abs(i-3)*5,rz=9)
    random.seed(2);g=mat('#FFFFFF',.2,.3,1)
    for i in range(34):
        x,y=random.uniform(-44,44),random.uniform(-38,42);q=1-(x/53)**2
        if q>.1 and not(abs(x)<34 and -24<y<34):E(x,y,6.5,3.8,g,z=40*math.sqrt(q),rz=3.5,a=random.uniform(0,3),seg=14)
    for d in(-1,1):C([(d*48,8,14),(d*62,0,18),(d*66,-10,18)],8,w,[1,.9,.8])
    s=mat('#C9D5E2',.12,metal=.5);L([(28,-50),(30,-51),(27,-58),(16,-65),(4,-67)],s);L([(28,-49),(31,-50),(31,-53),(28,-54)],s);E(0,-71,6,5,M('#3A3A48',.15))
def gnat():
    p=mat('#8A5CC2',.25,.2,.7);q=mat('#6B419F',.3,.2,.6);E(0,10,47,43,p,rz=40);t=bvh(E(0,10,47,43,p,rz=40))
    for y in(28,40):stroke(t,[(x/U,-(y+4-abs(x)*.12)/U) for x in(-34,-20,0,20,34)],M('#FFD23F'),3.2/U,[.6,1,1,1,.6])
    for d in(-1,1):
        for i in range(2):C([(d*36,22+i*12,8),(d*52,26+i*14,14),(d*58,40+i*12,14)],3.6,q,[1,1,.8])
        T([(d*14,-44,0),(d*22,-64,4),(d*34,-70,6)],2,q);E(d*35,-71,4.4,4.4,M('#FFD23F'),z=6)
    h=mat('#5E8F45',.25,.1,.7);L([(33,-20),(36,-21),(34,-32),(25,-44),(10,-51),(2,-52)],h,1,.95);L([(33,-17),(38,-18),(38,-22),(34,-23)],h,1,.95)
    for x in(-14,0,14):star(x,-33,6.5,M('#FFD23F',.2),4,z=31-abs(x)*.3,b=1)
# 쓰레기통 네 가지. 뒤(ears+inside)와 앞(통)으로 나눠 그려요.
BC=dict(std=('#93A5B8','#7B8DA1'),pig=('#FF9DB8','#FF7FA2'),frog=('#79D35C','#5DBA42'),gold=('#FFCB3D','#F0A91A'))
def binb(k):
    c,d=BC[k];m=mat(c,.2,.15,.9,metal=.45 if k=='gold' else 0);L([(20,-20),(34,-28),(36,-31),(33,-32),(30,-27),(6,-16)],m,1,.5)
    L([(4,-27),(30,-28),(31,-30),(5,-31)],M('#35414F',.6,0,0),1,.45)
    for s in(-1,1):
        if k=='pig':H([(s*33,-30),(s*32,-52),(s*28,-54),(s*11,-36)],9,M('#FF7FA2'),z=-14,b=3.5)
        if k=='frog':E(s*19,-41,12,12,m,z=-10);e=bvh(E(s*19,-42,8.5,8.5,WH(),z=-3));patch(e,oval(s*19/U,42/U,4/U,5/U),M('#1B1420',.1,0,1),.003,.02)
def binf(k):
    c,d=BC[k];m=mat(c,.2,.15,.9,metal=.45 if k=='gold' else 0);L([(6,37),(25,36),(28,33),(34.5,-26),(37,-27),(37.5,-31),(35,-33),(31.5,-31),(30,-20),(6,-14)],m,1,.5);o=bvh(L([(25.6,36),(28.7,33),(35.2,-26)],m,1,.515))
    if k in('std','gold'):
        for x in(-15,-5,5,15):stroke(o,[(x*1.12/U,16/U),(x*1.05/U,10/U),(x/U,6/U)],M(d),1.9/U)
    if k=='pig':
        E(0,-4,13.5,9.5,M('#FF7FA2'),z=18,rz=6)
        for s in(-1,1):E(s*5,-4,2.6,3.8,M('#8E2F4E'),z=24,rz=1.5);E(s*20,-13,3.6,4.6,M('#1B1420',.1,0,1),z=14.5,rz=2.5)
    if k=='frog':
        stroke(o,[(x/U,(12-.03*(324-x*x)+2)/U) for x in(-17,-10,-4,4,10,17)],M('#2E6B22'),1.6/U)
        for s in(-1,1):patch(o,oval(s*23/U,6/U,4.5/U,3/U),M('#FF9DAE',.5),.004,.02)
def gold():
    m=mat('#FFC21F',.14,metal=.55);E(0,2,25,31,m,f=eggf);C([(-11,-15,20),(-13,-8,21)],1.8,mat('#FFF8D0',.2,emit=.5))
def parcel():
    c=mat('#D9A566',.6,.05,.1,bump=.15,bs=4);X(0,0,70,58,50,c,3.5);X(0,0,15,58.6,50.6,mat('#F8E6B8',.25,0,.7),1.5);X(18,14,22,15,51,mat('#FFFFFF',.5),.6);[X(18,10+i*4,15-i*4,1.6,51.8,BK(),.3) for i in range(3)];star(-20,-12,7,M('#F04452',.3),3,z=26,b=1)
# 반찬 모자
def hat_band():L([(25.5,10),(26.5,9),(26.5,1),(25.5,0),(23,0),(23,10)],mat('#F0303C',.5,.1,.2,sheen=.4),1,.45,y=0)
def hat_ribbon():
    m=mat('#FF5C8A',.35,.2,.5,sheen=.3)
    for d in(-1,1):E(d*11.5,-4.5,10.5,8,m,rz=6,a=d*.25,f=lambda v,d=d:(v.x,v.y*(.35+.65*abs(v.x+d)/2),v.z*(.3+.7*min(1,abs(v.x+d)/1.5))));T([(d*2,-2,3),(d*8,6,4),(d*12,11,3)],3,m,[.6,1.2,.7])
    E(0,-4,5,5.5,M('#FFB3C9'),z=4)
def hat_sprout():
    g=mat('#6FD154',.25,.3,.7);T([(0,3),(0,-4),(0,-12)],2.2,g)
    for d in(-1,1):E(d*11,-18,11,5.6,g,z=2,rz=4,a=d*-.32,f=lambda v:(v.x,v.y,v.z*(1-.5*abs(v.x)**2)))
def hat_party():
    L([(15,4),(14.6,3),(1.5,-30),(.5,-31)],M('#3D8BFF',.25));star(0,-31,8,M('#FFD23F',.15),5,b=1.4)
    for x,y,c in((-5,-4,'#FFD23F'),(5,-9,'#FF8FA3'),(-1,-16,'#FFFFFF'),(7,0,'#7DF0A8')):E(x,y,2.6,2.6,M(c),z=13*(1-(4-y)/36)-.5,rz=1.5)
    for i in range(9):a=i*pi/4.5;E(15*math.cos(a),3.5,3,3,M(('#FFD23F','#FF8FA3','#FFFFFF')[i%3]),z=15*math.sin(a))
def hat_santa():
    r=mat('#F0303C',.5,.1,.2,sheen=.5);w=mat('#FFFFFF',.7,.2,0,sheen=.5,bump=.5,bs=5);T([(0,0),(-1,-12),(5,-24),(20,-18)],15,r,[1.1,1,.55,.25]);E(21,-17,6,6,w,z=3);[E(18*math.cos(a),0,6,5.4,w,z=13*math.sin(a),seg=18) for a in(i*pi/7 for i in range(14))]
def hat_gat():
    b=mat('#2B2730',.3,0,.7);L([(6,2),(29,1.5),(30,0),(28,-.6),(6,-1)],b,1,.5);L([(13.5,0),(13,-3),(11.5,-19),(10,-21),(2,-21.5)],b);L([(13.6,-1),(14,-2),(13.8,-5),(13.2,-6)],M('#F0303C'))
def hat_crown():
    m=mat('#FFC72E',.14,metal=.5);H([(-18,3),(-21,-18),(-10,-8),(0,-24),(10,-8),(21,-18),(18,3)],12,m,b=2);[E(x,y,2.9,2.9,M(c,.1,0,1),z=z) for x,y,c,z in((0,-5,'#F0303C',7),(-11,-2,'#3D8BFF',7),(11,-2,'#3D8BFF',7),(-21,-19,'#FFF3C4',0),(0,-25,'#FFF3C4',0),(21,-19,'#FFF3C4',0))]
def mag_star():star(0,0,19,M('#FFD23F',.15),9,b=3)
def mag_fish():
    m=mat('#E9AE57',.4,.15,.3);E(-3,0,20,13,m,rz=8);H([(12,0),(27,-12),(25,0),(27,12)],8,m,b=2.6)
    for i in range(3):T([(2+i*5,-7+i,7),(6+i*5,0,7.5),(2+i*5,7-i,7)],.9,M('#B87528'))
def mag_heart():hrt(0,-1,19,M('#F0303C',.15),10)
def mag_face():E(0,0,14,14,M('#FF8FA3',.2),rz=9)
# 가위바위보 손
def hand3(k):
    s=family.sk();F={2:[(-15,-.3),(-5,-.1),(5,.1),(15,.3)],0:[(-7,-.3),(7,.3)],1:[]}[k]
    X(0,7,42,37,24,s,11)
    for x,a in F:C([(x,-4,2),(x+math.sin(a)*30,-4-math.cos(a)*27,3)],6.1,s,[1,.92])
    if k==2:C([(-17,10,4),(-34,0,6)],6.1,s,[1,.9])
    else:
        for x in((-14,-5,5,14) if k else(5,14)):C([(x,-5,11),(x,5,13)],5.4,s)
        C([(-17,11,10),(-5,12,16),(5,10,16)],5.6,s,[1.1,1,.9])
def bowl3():b=M('#4F8DF7',.15);L([(15,34),(20,33),(36,18),(46,-6),(47,-11),(44,-12),(34,8),(6,20)],b,1,.45);L([(46.2,-2),(47.4,-3),(48,-9),(47,-10)],WH(),1,.45)
def coin():
    g=mat('#FFC21F',.14,metal=.4);o=L([(11,-.1),(14,-.1),(14.6,-1.5),(14.6,-4),(13.5,-5),(11.5,-5),(11,-4),(.5,-4)],g);o.rotation_euler=(pi/2,0,0);o.location=(0,0,0);star(0,0,7.5,mat('#FFF0A8',.2,metal=.2),3,z=5,b=1)
def slipper():E(0,2,13,24,M('#FF8AC0',.35),rz=5,f=lambda v:(v.x*(1-.18*math.cos(v.z*2.4)),v.y,v.z));X(0,-7,31,15,12,M('#F2387A',.3),6.5,z=3);E(0,-7,4,4,M('#FFD23F'),z=10)
# 메뉴 아이콘(40칸)
def ic_dex():
    for d in(-1,1):X(d*8.6,1,17.5,27,6,M('#16B374',.25),2.4,a=0);X(d*8.2,-.2,15.6,24,8,mat('#FFF9EA',.5),1.6)
    for d in(-1,1):E(8.4+d*3.3,-3,1.5,2,BK(),z=5,rz=1)
    T([(5,3,5),(8.4,6,5.2),(12,3,5)],1,BK());[C([(-12.5,-6+i*5,4.6),(-5,-6+i*5,4.6)],.9,M('#9ED9BF')) for i in range(3)];H([(12,-13),(16,-13),(16,-2),(14,-4.5),(12,-2)],2,M('#F0303C'),z=5.6,b=.5)
def ic_shop():
    X(0,4,28,25,13,M('#FF8A1F',.22),4.5);T([(-7,-6,5),(-7,-17,5),(0,-19,5),(7,-17,5),(7,-6,5)],1.9,M('#FFD9A8'));[E(d*5.5,2,1.9,2.5,BK(),z=7,rz=1.2) for d in(-1,1)];T([(-4.5,7,7.4),(0,11,7.8),(4.5,7,7.4)],1.2,BK());[E(d*9.5,6.5,2.4,1.5,M('#FF6A5A',.5),z=6.8,rz=.8) for d in(-1,1)]
def ic_errand():
    X(0,1,25,32,5,M('#3D8BFF',.22),3.4);X(0,2.4,20.5,26,7,mat('#FFFDF6',.5),1.6);X(0,-14.5,12,6.5,10,M('#FFC42E',.18),2.4)
    for y in(-5,2.5,10):T([(-7.5,y,4.4),(-5.7,y+1.8,4.6),(-2.8,y-2.2,4.4)],1.1,M('#16B374'));C([(1.2,y,4.2),(7,y,4.2)],.95,M('#A9C9F5'))
def ic_cup():
    g=mat('#FFC42E',.14,metal=.4);L([(8,17),(9,16),(8.4,13),(3,11),(2.4,6),(6,4),(10.5,-3),(12,-13),(12.6,-15),(11,-15.5),(9,-8),(1,-6)],g)
    for d in(-1,1):T([(d*11,-11),(d*18.5,-12),(d*17.5,-2),(d*9,1)],1.9,g)
    star(0,-4.5,5.4,M('#FFFFFF',.2),3,z=11,b=.8);X(0,16.5,19,6,11,M('#7B5CF5',.25),2)
def ic_gift():
    b=M('#FF5C97',.22);r=M('#FFE14D',.18);X(0,7,27,21,17,b,2.6);X(0,-5.5,31,8.5,20,M('#FF7FB0',.22),2.4);X(0,6.8,6,21.8,18,r,1);X(0,-5.5,6,9,21,r,1.2)
    for d in(-1,1):T([(0,-10,3),(d*5,-19,3),(d*14,-18,3),(d*10,-10,3),(0,-10,3)],2.1,r)
    E(0,-10.5,3.2,2.9,r,z=4)
def ic_ice():
    i=mat('#9EE2FF',.06,.3,1);X(0,0,27,26,20,i,5.5);X(-5,-5,9,9,21,mat('#E6F8FF',.1,0,1),3);[E(d*5.5,1,2,2.7,BK(),z=10.5,rz=1) for d in(-1,1)];T([(-3.4,6,10.6),(0,8.4,10.8),(3.4,6,10.6)],1.1,BK());star(13,-13,6,mat('#FFFFFF',.2,emit=.4),3,z=12,q=.35,b=.8)
def ic_time():
    r=M('#F0564A',.2);o=L([(11,2),(15.5,1.8),(16.5,0),(16.5,-5),(14.5,-7),(12.5,-6),(12,-4),(.5,-4)],r);o.rotation_euler=(pi/2,0,0);o.location=P(0,2);f=L([(.5,-4.4),(12,-4.4),(12.2,-4),(12,-2)],WH(.3));f.rotation_euler=(pi/2,0,0);f.location=P(0,2)
    C([(0,2,6),(0,-5.5,6)],1.3,BK());C([(0,2,6),(5,4.5,6)],1.3,BK());E(0,2,1.9,1.9,r,z=7)
    for d in(-1,1):E(d*10.5,-13.5,5.4,4.6,M('#FFC42E',.15),a=d*.6);C([(d*9,14),(d*12,18)],2,r)
    X(0,-16,5,5,5,r,1.5)
def ic_star():star(0,1,19,M('#FFC42E',.12),11,q=.56,b=3.4)
def ic_staroff():star(0,1,19,M('#D5DAE2',.35),11,q=.56,b=3.4)
def ic_heart():hrt(0,-1,17,M('#FF4D7E',.14),12)
def ic_lock():pass
# 로고 글자. logo.js의 획을 그대로 굵은 관으로 만들어요.
SRC=open(os.environ.get('LOGO','/root/work/banchan-escape/src/logo.js')).read() if os.path.exists(os.environ.get('LOGO','/root/work/banchan-escape/src/logo.js')) else open(os.path.expanduser('~/work/banchan-escape/src/logo.js')).read()
GL={m[0].strip("'"):(int(m[1]),re.findall(r"'([^']+)'",m[2])) for m in re.findall(r"('?[가-힣A-Z!]'?): \[(\d+), ((?:'[^']+'(?:, )?)+)\]",SRC)}
def parse(d):
    tk=re.findall(r'[MLHVCZ]|-?[\d.]+',d);i=0;out=[];cur=(0,0);c=''
    while i<len(tk):
        if tk[i].isalpha():c=tk[i];i+=1
        if c=='Z':out.append(out[0]);continue
        if c=='H':cur=(float(tk[i]),cur[1]);i+=1;out.append(cur)
        elif c=='V':cur=(cur[0],float(tk[i]));i+=1;out.append(cur)
        elif c in'ML':cur=(float(tk[i]),float(tk[i+1]));i+=2;out.append(cur)
        else:
            q=[float(v) for v in tk[i:i+6]];i+=6;out+=bez(cur,tuple(q),n=14)[1:];cur=(q[4],q[5])
    return out
HOT='대탈출ESCAPE!'
def glyph(k):
    w,ss=GL[k];r=9.6 if k.isascii() else 7.9;m=M(COL[0],.2,.1,.9);seen=[]
    for s in ss:
        p=[(x-w/2,y-54) for x,y in parse(s)];q=[p[0]]
        for a in p[1:]:
            if math.dist(a,q[-1])>.05:q.append(a)
        runs=[[q[0]]]
        for i in range(1,len(q)):
            runs[-1].append(q[i])
            if i<len(q)-1:
                u=math.atan2(q[i][1]-q[i-1][1],q[i][0]-q[i-1][0]);v=math.atan2(q[i+1][1]-q[i][1],q[i+1][0]-q[i][0])
                if abs((v-u+pi)%(2*pi)-pi)>.5:runs.append([q[i]])
        for R in runs:
            tube([P(x,y,0) for x,y in R],m,r/U)
            for e in(R[0],R[-1]):
                if all(math.dist(e,b)>.6 for b in seen):seen.append(e);ball(*P(*e,0),r/U*1.004,m,seg=48)
COL=['#FFFFFF']
J={}
def job(n,f,hw,hh,px=2.6):J[n]=(f,hw,hh,px)
job('cat',cat,56,56);job('paw',paw,20,20)
job('b_mold',mold,78,92,2.2);job('b_rice',rice,82,84,2.2);job('b_gnat',gnat,70,84,2.2)
for k in BC:job('bin_'+k,lambda k=k:binf(k),44,46);job('binb_'+k,lambda k=k:binb(k),44,60)
job('goldegg',gold,30,36);job('parcel',parcel,42,36)
for k in('band','ribbon','sprout','party','santa','gat','crown'):job('hat_'+k,globals()['hat_'+k],34,42)
for k in('star','fish','heart','face'):job('mag_'+k,globals()['mag_'+k],32,24)
for i in range(3):job(f'hand{i}',lambda i=i:hand3(i),44,44)
job('bowl',bowl3,54,42);job('coin',coin,18,18);job('slipper',slipper,20,30)
for k in('dex','shop','errand','cup','gift','ice','time','star','staroff','heart'):job('ic_'+k,globals()['ic_'+k],22,22,4.2)
J['ic_ice']=(ic_ice,18.5,18.5,4.8)
def gl(k,c):COL[0]=c;glyph(k)
for k in '반찬':job('g_'+k,lambda k=k:gl(k,'#FFFFFF'),GL[k][0]/2+12,68,2.2)
for k in '대탈출':job('g_'+k,lambda k=k:gl(k,'#FFC928'),GL[k][0]/2+12,68,2.2)
for k in 'BANCH':job('g_'+k,lambda k=k:gl(k,'#FFFFFF'),GL[k][0]/2+12,68,1.8)
for k in 'ESCAP':job('h_'+k,lambda k=k:gl(k,'#FFC928'),GL[k][0]/2+12,68,1.8)
job('h_!',lambda:gl('!','#FFC928'),GL['!'][0]/2+12,68,1.8)
if __name__=='__main__':
    t=time.time();i,n=map(int,sys.argv[1:3]);os.makedirs('/tmp/th',exist_ok=True);sel=sys.argv[3] if len(sys.argv)>3 else 'all'
    for k in([q for q in J if sel=='all' or any(q==s or(s.endswith('*') and q.startswith(s[:-1])) for s in sel.split(','))][i::n]):
        try:f,a,b,px=J[k];reset();kit._m.clear();f();render(f'/tmp/th/{k}.png',round(2*a*px),round(2*b*px),0,0,2*a/U,samples=20,tilt=.16 if k[0] not in 'gh' or k[:3]=='hat' or k=='goldegg' else .05,world=.58)
        except Exception:traceback.print_exc()
    print('sec',time.time()-t)
