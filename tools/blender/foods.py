# 반찬 몸통. 좌표는 게임과 같은 픽셀(x 오른쪽, y 아래, z 앞쪽)이에요. 얼굴과 팔다리는 게임 코드가 그려요.
import kit,sys,time,json
from kit import *
U=30.
def P(x,y,z=0):return(x/U,-z/U,-y/U)
def E(x,y,rx,ry,m,z=0,rz=None,a=0,f=None,seg=36):return ball(*P(x,y,z),1/U,m,(rx,rz or min(rx,ry),ry),(0,a,0),seg,f)
def X(x,y,w,h,d,m,b=4,z=0,a=0):return box(*P(x,y,z),w/U,d/U,h/U,m,b/U,5,(0,a,0))
def T(p,r,m,t=None,z=0):return tube([P(q[0],q[1],q[2] if len(q)>2 else z) for q in p],m,r/U,t)
def C(p,r,m,t=None,z=0):
    q=[P(k[0],k[1],k[2] if len(k)>2 else z) for k in p];return capped(q,m,r/U,t)
def L(pr,m,sx=1,sy=1,x=0,y=0,rot=0,wave=None):return lathe([(r/U,-h/U) for r,h in pr],m,sx,sy,loc=P(x,y),wave=wave,rot=(0,rot,0))
def H(poly,d,m,z=0,b=2.5,smooth=1):
    """도톰한 판"""
    n=len(poly);d=d/U/2;vs=[(x/U,-z/U-d,-y/U) for x,y in poly]+[(x/U,-z/U+d,-y/U) for x,y in poly];fs=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    me=bpy.data.meshes.new('h');me.from_pydata(vs,[],fs);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();o=add(me,m);mod(o,'BEVEL',width=b/U,segments=5,limit_method='ANGLE',angle_limit=.9);o.modifiers.new('w','WEIGHTED_NORMAL');return o
def bez(*s,n=10):
    o=[];p=s[0]
    for c in s[1:]:
        for i in range(1,n+1):
            t=i/n;u=1-t
            if len(c)==4:x=u*u*p[0]+2*u*t*c[0]+t*t*c[2];y=u*u*p[1]+2*u*t*c[1]+t*t*c[3]
            elif len(c)==6:x=u**3*p[0]+3*u*u*t*c[0]+3*u*t*t*c[2]+t**3*c[4];y=u**3*p[1]+3*u*u*t*c[1]+3*u*t*t*c[3]+t**3*c[5]
            else:
                if i<n:continue
                x,y=c
            o.append((x,y))
        p=c[-2:]
    return o
M=lambda c,r=.3,s=0,k=.6,**q:mat(c,r,s,k,**q)
G=lambda c,**q:mat(c,.5,.15,.15,**q)
eggf=lambda v:(v.x*(1-.15*v.z),v.y*(1-.15*v.z),v.z)
plate=lambda y,r:L([(r*.5,y+9),(r*.75,y+8),(r,y),(r*.97,y-2),(r*.8,y+3),(r*.2,y+4)],M('#FFFFFF',.15,0,1),1,.55)
def bowl(y0,r,h,m):return L([(r*.35,y0+h),(r*.42,y0+h),(r*.72,y0+h*.72),(r*.94,y0+h*.25),(r,y0),(r*.95,y0-1),(r*.88,y0+h*.2),(r*.3,y0+h*.5)],m,1,.55)
def tub(w,h,y,lid,body,ly):X(0,y,w,h,46,body,9);X(0,ly,w+9,14,54,lid,5.5);X(0,ly-7,w*.8,5,38,lid,2.4)
def egg(c='#FFE3C6'):E(0,2,23.5,30,mat(c,.38,.3,.25),f=eggf)
def egg2():
    egg('#D99562')
    for a,b in(((-9,-19,15),(-4,-14,19)),((-4,-14,19),(1,-20,17)),((1,-20,17),(6,-13,19)),((6,-13,19),(10,-18,15))):C([a,b],.9,mat('#8A4F2C',.6))
def tofu():
    X(0,1,58,50,34,mat('#FFF6E2',.5,.3,.1,bump=.1,bs=7),6);d=mat('#E8D9B5',.7)
    for x,y in((-21,-15),(22,17),(20,-17),(-22,18)):E(x,y,2.4,1.8,d,z=16.6,rz=1)
def saus():
    s=M('#EE4630',.22,.15,.8);E(0,-7,20.5,26,s)
    for i in range(6):a=i*pi/3+.5;x,z=math.cos(a),math.sin(a);T([(x*11,6,z*11),(x*15,18,z*14),(x*18,28,z*17),(x*25,29,z*23)],6.5,s,[1.1,1,.9,.6]);E(x*25,29,4.1,4.1,mat('#FFD9B0',.5),z=z*23)
def yogurt():
    s=M('#FFF0DC',.28,.2);L([(8,24),(13,23),(14.5,18),(13,5),(11.5,-2),(13,-10),(14,-16),(11,-20),(9,-21)],s);L([(10,-19),(11.5,-20),(11.5,-26),(10,-28),(3,-28)],M('#F0303C'));L([(14.3,19),(15,18),(14.4,10),(13.4,9)],M('#FF7FA0'))
def kimchi():
    b=M('#EB4630',.24);X(0,7,112,52,60,b,9);l=M('#CB2A20',.24);X(0,-25,122,14,68,l,6);X(0,-32,92,6,46,l,2.8);random.seed(1)
    for d in(-1,1):X(d*60,-14,5,24,22,l,2)
    for i in range(12):E(-49+i*9,-15+(i%2)*2.5,7.5,5.5,M(('#FFE9BE','#F79A3E','#FF6A35','#8CCB5E')[i%4],.25),z=29,rz=5,a=.3*(-1)**i,seg=18)
def jeon():
    plate(13,60)
    for i in range(3):L([(10,15-i*10),(42,14-i*10),(48-i,10-i*10),(43,5-i*10),(6,4-i*10)],mat('#F2B23E',.45,.15,.3,bump=.3,bs=3),1,.62,x=(-1)**i*3,wave=lambda a,q:.03*math.sin(a*7+i))
    for x,z,c in((-26,8,'#4DB84A'),(25,10,'#E8402E'),(14,-12,'#4DB84A'),(-8,-14,'#E8402E'),(2,20,'#4DB84A')):E(x,-16.5,7,2.6,M(c),z=z,rz=4,seg=18)
def pa():
    w=mat('#FFFDF2',.3,.3,.4);C([(-50,0),(-20,0),(8,0)],11,w,[1.05,1,1]);C([(6,0),(22,0)],11.1,mat('#B6DE6B',.35,.2,.4))
    for a,b in((-15,-4),(0,0),(15,4)):T([(16,a*.35),(34,a*.9-3),(50,a+b*.5-2),(66,a+b)],7.5,mat('#3FAE4C',.35,.1,.5),[1.1,1.15,.9,.1],z=abs(a)*-.3+4)
    for i in(-1,0,1):T([(-58,i*5),(-65,i*7),(-71,i*9)],1.5,w,[1,.8,.3])
def bean():
    X(0,8,112,42,54,mat('#D6EEFF',.12,0,1),9);
    for i in range(16):E(-46+(i%8)*13.2,4 if i<8 else 18,7.4,7.4,M('#3B211B',.12,0,1),z=24,seg=22)
    l=M('#2F8FEF');X(0,-20,120,14,60,l,6);X(0,-27,88,5,40,l,2.3)
def milk():
    X(0,10,47,54,40,M('#FBFCEB',.35),3.5);X(0,30,48,13,41,M('#E5392B',.4,0,.3),3);b=M('#6FB0FF',.3)
    vs=[(-23.5,-16,20),(23.5,-16,20),(23.5,-16,-20),(-23.5,-16,-20),(-23,-35,2),(23,-35,2),(23,-35,-2),(-23,-35,-2)];me=bpy.data.meshes.new('r');me.from_pydata([P(*v) for v in vs],[],[(0,1,5,4),(2,3,7,6),(1,2,6,5),(3,0,4,7),(4,5,6,7),(3,2,1,0)]);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();mod(add(me,b,False),'BEVEL',width=.07,segments=4);X(0,-38,47,9,5,b,2)
def ice():
    X(0,28,8,24,5,mat('#E9C58F',.6),2.4);X(0,-5,40,57,22,mat('#7FE6AE',.18,.3,1),10.5);X(-10,-12,5,26,4,mat('#CFFBE0',.2),2,z=10)
def mandu():
    s=mat('#F3F7FA',.4,.35,.3);E(0,5,29,21,s,rz=17,f=lambda v:(v.x,v.y,v.z if v.z>-.75 else -.75-.2*(v.z+.75)))
    for i in range(-4,5):a=i*.3;T([(math.sin(a)*25,5-math.cos(a)*22,4),(math.sin(a)*21,6-math.cos(a)*16,13)],3.6,s,[1.1,.5])
def cola():
    L([(6,37),(15,36),(17.5,31),(17,15),(16,2),(18,-9),(14,-20),(7.5,-27),(7,-35)],M('#4A1F14',.1,.1,1));L([(17.6,15),(18,14),(17.5,-5),(18.3,-9),(17.5,-10)],M('#F0303C',.35));L([(8.4,-34),(9,-35),(9,-41),(7.5,-42.5),(2,-42.5)],M('#F0303C'))
def chicken():
    random.seed(3)
    for i in range(7):
        x=-66+i*22;m=mat('#E0622A' if i%2 else '#E9A23B',.35,.1,.6,bump=.7,bs=5);E(x,-20,16,15,m,z=(i%2)*12-4,a=i)
        if i%2==0:C([(x+2,-30),(x+6,-41)],3,mat('#FFF7E6',.4));[E(x+6+d*3,-43,3.6,3.4,mat('#FFF7E6',.4),seg=18) for d in(-1,1)]
    H([(-87,-15),(87,-15),(80,32),(-80,32)],52,M('#FFFFFF',.4,0,.3),b=3)
    for i in range(6):x=-72+i*29;H([(x-5.5,-14),(x+5.5,-14),(x*.93+5,31),(x*.93-5,31)],2,M('#F0303C',.4,0,.3),z=26.4,b=.8)
    E(0,9,27,20,mat('#FFE08A',.4),z=25,rz=5)
def bread():
    X(0,0,54,54,20,mat('#C88642',.5,.1),11);X(0,0,44,44,20,mat('#FFEAC2',.6,.3),9,z=1.6)
    for x,y,r in((-15,-15,8),(16,14,7.5),(13,-18,4.5),(-18,15,4.5)):
        for k in range(4):E(x+math.cos(k*1.7)*r*.5,y+math.sin(k*1.7)*r*.5,r*.62,r*.6,mat('#78B45E' if k%2 else '#5C9A4C',.9,sheen=.6),z=11.5,rz=2.4,seg=18)
def japchae():
    random.seed(5)
    for i in range(20):
        a=random.uniform(-42,10);b=a+random.uniform(25,45);h=random.uniform(-34,-16);z=random.uniform(-14,16);T([(a,2,z),(a+5,h,z),((a+b)/2,h-6,z+4),(b-4,h+4,z),(b,3,z)],3.1,mat(('#C98D42','#B37632','#DBA95C')[i%3],.15,.2,1))
    for x,y,c in((-26,-16,'#4FA34A'),(25,-18,'#FF8A2B'),(4,-32,'#F04452'),(-8,-24,'#FF8A2B'),(36,-9,'#4FA34A')):T([(x-9,y+2,17),(x,y-3,19),(x+9,y+1,17)],2.7,M(c))
    bowl(0,60,30,M('#EAF2FF',.15,0,1))
def fish(c,t):
    b=M(c,.25,.1);E(-6,0,50,20,b,rz=15);H([(34,-4),(60,-18),(54,0),(60,18),(34,4)],7,M(t,.3),b=2.5)
    for i in range(4):
        for j in(-1,0,1):
            x=6+i*9;T([(x,j*9-4.5,14.5-i*1.6-abs(j)*3),(x+3.4,j*9,14.8-i*1.6-abs(j)*3),(x,j*9+4.5,14.5-i*1.6-abs(j)*3)],.9,mat(t,.5))
    H([(-8,-17),(4,-27),(22,-22),(18,-13)],5,M(t,.3))
def gulbi():
    fish('#F6C843','#D99A2A');h=M('#1E1B22',.3);L([(1,-17),(24,-17),(26,-16),(24,-14.5),(1,-14)],h,1,.8,x=-26);L([(10,-15),(11,-20),(10,-31),(8,-33),(1,-33)],h,1,1,x=-26);L([(11,-17),(11.8,-18),(11.4,-21),(10.5,-21.5)],M('#F04452'),x=-26);C([(20,-19,13),(21,0,17),(20,19,13)],2.3,mat('#3FA66B',.5))
def tongtae():
    fish('#A5D2F0','#6FA4CC');w=mat('#F2FBFF',.1,.3,1)
    for x,y in((-34,-15),(-18,-20),(6,-25),(28,-13)):H([(x-7,y+3),(x,y-8),(x+7,y+3)],8,w,b=1.5)
def melon():
    E(0,2,62,60,M('#4FB857',.18,0,1),rz=58);d=M('#1F7A37',.18,0,1)
    for i in range(12):
        a=i*pi/6+.1;q=[]
        for j in range(11):b=-1.45+j*.29;w=a+.09*(-1)**j;q.append((math.cos(b)*math.sin(w)*61.6,2+math.sin(b)*59.6,math.cos(b)*math.cos(w)*57.8))
        T(q,3.6,d,[.3]+[1]*9+[.3])
    T([(0,-56),(3,-66),(12,-70),(18,-66)],3,M('#7BA83E',.5))
def cake():
    X(0,14,100,40,46,mat('#FFF4DE',.5,.3,.1),7);X(0,17,101,7,47,M('#FF8FB0'),2);p=M('#FF9DB8',.25,.2,.8);X(0,-9,103,15,49,p,7)
    for i in range(8):E(-44+i*12.6,0,6,8+(i%3)*3,p,z=23,rz=4,seg=20)
    for x in(-26,0,26):C([(x,-16),(x,-31)],2.9,M('#6FB0FF'));E(x,-37,3.4,5.6,mat('#FFC42E',.3,emit=1.1),f=lambda v:(v.x*(1-.5*v.z),v.y*(1-.5*v.z),v.z))
    for x in(-39,-13,13,39):E(x,-18,5,5,M('#F0303C',.15),z=12,seg=18)
def tuna():L([(20,18),(26.5,18),(28,16.8),(28,16),(28,10),(28,0),(28,-9),(28,-12)],M('#3E93EE',.2),1,.8);L([(27.9,13.2),(28.7,13),(28.7,12),(28.7,1),(28.7,0),(27.9,-.2)],M('#FFD23F'),1,.8);s=mat('#E2EAF0',.2,metal=.7);L([(28,-12),(29,-13),(29,-16),(27,-17),(25,-15),(2,-15)],s,1,.8);T([(-6,-18,3),(4,-19.5,3),(9,-18.5,8),(2,-17,11),(-6,-18,8)],1.6,s)
def tteok():
    random.seed(4)
    for i in range(11):x=-44+i*8.8;C([(x-4,-8+(i%3)*3,(i%2)*14-4),(x+5,-17-(i%3)*3,(i%2)*14)],6.6,mat('#FF7A50' if i%3 else '#FFE0C4',.16,.2,1))
    for x in(-30,8,34):H([(x-9,-16),(x+2,-25),(x+9,-15)],3,M('#F3B95A'),z=14,b=1)
    L([(50,-3),(52,-5),(30,-7),(2,-8)],M('#E8392B',.1,0,1),1,.55);bowl(-5,58,33,M('#35BFA0',.18,0,1))
def gochu():
    X(0,6,50,42,40,M('#E8392B'),7);X(0,18,51,13,41,M('#FFD23F',.35),3);l=M('#B3221A');X(0,-20,56,13,46,l,5);X(0,-26,38,5,30,l,2.3)
def kimbap():
    for i in range(3,-1,-1):
        x=-38+i*25;n=mat('#22362D',.55,0,.2,bump=.3,bs=4);z=-i*3;o=lathe([(6/U,-8/U),(20/U,-8/U),(21.5/U,-6/U),(21.5/U,6/U),(20/U,8/U),(6/U,8/U)],n,loc=P(x,0,z),rot=(pi/2,0,.35));
        q=lambda a,b,r,m,d:lathe([(1/U,-d/U),(r/U*.8,-d/U),(r/U,(-d+2)/U),(r/U,0),(1/U,0)],m,loc=tuple(a+b for a,b in zip(P(x+a*.94,b,z),(a/U*0,a*.34/U,0))),rot=(-pi/2,0,.35)) if 0 else ball(*P(x+a*.94+3,b,z+d-a*.34),1/U,m,(r,3,r),(0,0,.35),22)
        q(0,0,17.5,mat('#FFFEF8',.5,.3,.1),6.5)
        if i:q(-5,-4,4.8,M('#FF8A2B'),8);q(5,-5,4.8,M('#5DB846'),8);q(0,6,5.2,M('#FFD23F'),8);q(8,4,3.6,M('#FF7B9A'),8)
def crab():
    s=M('#B5652F',.2,.1,.8)
    for d in(-1,1):
        for i in range(3):C([(d*26,6+i*6),(d*(40+i),8+i*7),(d*(46+i*2),16+i*6)],3.2,s,[1.1,1,.6])
        C([(d*28,-2),(d*40,-8),(d*47,-15)],4,s);E(d*50,-22,10.5,9,s,rz=8);H([(d*48,-27),(d*46,-40),(d*53,-36),(d*52,-27)],7,s);H([(d*55,-26),(d*61,-37),(d*62,-24),(d*57,-20)],7,s);C([(d*10,-16),(d*11,-25)],2,s)
    E(0,3,36,23,s,rz=18,f=lambda v:(v.x,v.y,v.z));
    for x,y in((-20,-11),(20,-11),(0,-15),(-28,-2),(28,-2)):E(x,y,2.6,2.2,M('#E39A5C'),z=13,rz=2,seg=14)
def cheong():
    m=mat('#4B3833',.35,0,.5,bump=.15,bs=4);bowl(-11,29,37,m);L([(28,-9),(30.5,-10),(30.5,-13),(28,-14),(26,-12)],m,1,.55);L([(26,-10),(20,-11),(2,-11.5)],M('#C08E48',.2,.1,.8),1,.55)
    for d in(-1,1):T([(d*28,-7),(d*34,-6),(d*33,0),(d*27,0)],2.6,m)
    random.seed(2)
    for i in range(12):a=i*2.4;r=5+i*1.5;E(math.cos(a)*r,-12.5,3.6,2.4,M('#EBC57C',.3,.2),z=math.sin(a)*r*.55,rz=2.6,seg=14)
    X(5,-13,10,6,9,mat('#FFFDF0',.4),1.5,z=6)
def pizza():
    for i in range(3):
        x=-32+i*32;H([(x-17,-22),(x,-27),(x+17,-22),(x,4)],6,mat('#FFC43F',.3,.15,.5),z=2-i);C([(x-17,-22),(x,-28),(x+17,-22)],4.2,mat('#D98F3E',.5),z=2)
        for a,b in((-6,-17),(6,-16),(0,-8)):E(x+a,b,4,3.6,M('#E5392B'),z=6,rz=2,seg=18)
    X(0,12,112,28,40,M('#FFF6EA',.4,0,.3),5)
    for d in(-1,1):X(d*45,12,12,28.8,40.8,M('#F0303C',.4,0,.3),3)
def kkak():
    o=box(*P(0,0),45/U,40/U,43/U,mat('#FF8158',.18,.35,1),7/U,6,(.3,.05,.42));t=bvh(o);random.seed(6)
    for i in range(26):
        x,y=random.uniform(-24,24),random.uniform(-25,24);h=hit(t,x/U,-y/U)
        if h:ball(*h,random.uniform(1.4,2.8)/U,M(('#D8321F','#B3221A','#F0522E')[i%3],.25),(1.2,.45,.9),seg=12)
    for q in(((-20,-16),(-11,-20),(-4,-17)),((9,19),(15,16),(19,10))):
        p=[hit(t,x/U,-y/U) for x,y in q]
        if all(p):tube([tuple(v) for v in p],M('#4DB84A'),1.9/U)
def dong():
    b=mat('#8C5A3A',.18,0,1);L([(14,30),(17,29),(24,18),(27,4),(25,-10),(18,-20),(17,-23)],b);L([(19,-21),(21,-23),(21,-27),(18,-30),(8,-31),(2,-31)],mat('#6F4429',.18,0,1));E(0,-34,5,4,mat('#6F4429',.18,0,1));T([(-24,-6,8),(-12,-3,22),(0,-4.5,26),(12,-3,22),(24,-6,8)],1.6,mat('#C98D5C',.3))
def apple():
    E(0,3,27,25,M('#F0303C',.16,.1,1),f=lambda v:(v.x*(1+.08*v.z),v.y*(1+.08*v.z),v.z-.26*math.exp(-(v.x**2+v.y**2)*8)*(1 if v.z>0 else -.5)));T([(0,-14),(1,-21),(4,-27)],2,mat('#7A4A2A',.6));E(13,-25,10,5,M('#5CC14F'),rz=4,a=-.3)
def banana():
    y=M('#FFD936',.28,.15,.5);T([(-47,-22),(-42,-2),(-22,13),(4,15),(30,8),(46,-9),(50,-15)],12.5,y,[.35,.75,1,1.05,1,.7,.3]);b=mat('#7A5A2B',.6);C([(-46,-20),(-48,-30)],4,b);E(50,-15,4.4,4.4,b);T([(-38,2,9),(-18,15,12),(6,16,13),(30,8,11)],.8,mat('#E0AE1E',.5))
def grape():
    for x,y,z in((-16,-15,0),(0,-18,0),(16,-15,0),(-20,-1,2),(20,-1,2),(-11,13,2),(11,13,2),(0,25,0),(-9,-6,-8),(9,-6,-8)):E(x,y,10.5,10.5,M('#7C4BD6',.14,.15,1),z=z)
    E(0,0,18,16,M('#9566EA',.14,.15,1),z=8,rz=9);T([(0,-24),(1,-30),(4,-35)],2.2,mat('#7A4A2A',.6));E(14,-29,11,6,M('#5CC14F'),rz=4,a=-.2)
def carrot():
    lathe([(1/U,-60/U),(5/U,-59/U),(10/U,-40/U),(15/U,-5/U),(18/U,25/U),(18/U,36/U),(12/U,42/U),(2/U,43/U)],M('#FF8420',.3,.15,.5),rot=(0,pi/2,0))
    for x,w in((-38,6),(-16,8),(30,10)):T([(x,-w*.9,w),(x+2,-w*.3,w+3.5)],.9,mat('#DB620F',.6))
    for i,a in enumerate((-10,0,10,-5,5)):T([(40,a*.3),(50,a*.8-2),(64,a*1.5)],4.6,M('#4DB84A',.35),[.8,1.3,.3],z=(i-2)*2)
def brocc():
    s=mat('#BFE28F',.4,.3,.3);L([(13,32),(14.5,31),(12,14),(12,0)],s);random.seed(3);g=mat('#3FA84C',.55,.05,.1,bump=.8,bs=9)
    for x,y,r in((-18,-7,13),(18,-7,13),(-10,-20,13),(10,-20,13),(0,-12,16)):
        E(x,y,r,r,g)
        for k in range(16):a,b=random.uniform(0,6.3),random.uniform(-.4,1.4);E(x+math.cos(a)*math.cos(b)*r,y-math.sin(b)*r*.9+1,r*.3,r*.3,g,z=abs(math.sin(a))*math.cos(b)*r,rz=r*.3,seg=12)
def potato():
    E(0,1,28.5,23.5,mat('#D0A060',.5,.1,.15,bump=.25,bs=3),rz=20,f=lambda v:(v.x*(1+.1*math.sin(v.z*3)),v.y,v.z*(1+.08*v.x)))
    for x,y in((-19,-9),(18,-11),(20,12),(-16,15),(2,18)):E(x,y,2.6,1.7,mat('#96693A',.7),z=13 if abs(x)>10 else 15,rz=3,seg=14)
    T([(5,-20),(6,-27),(6,-31)],1.8,mat('#A9D86E',.4));E(11,-34,6.5,3.6,M('#8BCB5A'),rz=3,a=-.4,seg=18);E(1,-34,5,3,M('#8BCB5A'),rz=3,a=.5,seg=18)
def sikhye():
    s=mat('#EFCF96',.1,.25,1);L([(14,33),(17,32),(18,28),(18,-20),(15,-26),(13,-27)],s);L([(14,-25),(19,-26),(19.5,-32),(18,-35),(4,-35)],M('#DE5550'));L([(18.1,23),(18.7,22),(18.7,9),(18.1,8)],mat('#FFF8E6',.5))
    for i in range(6):E(-12+i*4.8,1+(i*7)%5-26+(i%2)*3+4,2.4,1.5,mat('#FFFFFF',.4),z=16.5-abs(i-2.5)*2.2,rz=1.4,a=i,seg=12)
def cutlet():
    plate(9,56);c=mat('#DE9138',.5,.1,.25,bump=1,bs=8);E(0,-5,48,20,c,rz=22,f=lambda v:(v.x*(1+.06*math.sin(v.z*4)),v.y,v.z))
    H(bez((12,-26),(26,-14,20,10),(34,9),(42,-8,31,-25)),4,M('#7A2F1A',.1,0,1),z=18,b=1.8);random.seed(8)
    for i in range(46):x,y=random.uniform(-42,42),random.uniform(-20,11);q=1-(x/48)**2-((y+5)/20)**2;q>.05 and E(x,y,2.1,1.7,mat('#F0AE55' if i%2 else '#C87B2A',.6),z=22*math.sqrt(q),rz=1.7,seg=10)
    for i in range(5):T([(-44+i*4,4,16),(-40+i*4,-2,20),(-36+i*4,5,18)],1.6,mat('#C4E59A',.4))
def odeng():
    C([(-62,0),(62,0)],2.3,mat('#E2BD84',.6));m=mat('#F0CB8E',.42,.2,.3,bump=.15,bs=3)
    T([(-44,-9,2)]+[q for i in range(6) for q in((-38+i*16,-16,4),(-32+i*16,0,8),(-38+i*16+2,15,4),(-30+i*16,0,-6))][:-1],8.6,m);E(4,2,31,13,m,z=8,rz=7)
ALL=dict(egg=(23,29),egg2=(23,29),tofu=(30,26),saus=(21,30),yogurt=(17,24),kimchi=(58,33),jeon=(60,24),pa=(62,17),bean=(58,28),milk=(25,37),ice=(20,34),mandu=(29,22),cola=(18,38),chicken=(88,32),bread=(27,27),japchae=(60,27),gulbi=(60,22),melon=(64,62),cake=(50,36),tuna=(28,20),tteok=(58,26),gochu=(27,27),kimbap=(58,22),crab=(58,28),cheong=(29,25),pizza=(56,26),kkak=(26,25),dong=(27,30),apple=(26,28),banana=(54,25),grape=(27,32),carrot=(60,19),brocc=(28,32),potato=(28,24),sikhye=(20,34),cutlet=(56,25),odeng=(60,19),tongtae=(60,22))
PAD=(14,18)
def go(k,out,px=2.6,n=24):
    reset();kit._m.clear();globals()[k]();w,h=ALL[k];w=2*(w+PAD[0]);h=2*(h+PAD[1]);render(f'{out}/{k}.png',round(w*px),round(h*px),0,0,w/U,samples=n,tilt=.16,world=.58)
if __name__=='__main__':
    t=time.time();i,n=map(int,sys.argv[1:3]);import os;os.makedirs('/tmp/fd',exist_ok=True)
    for k in(sys.argv[3].split(',') if len(sys.argv)>3 else list(ALL)[i::n]):
        try:go(k,'/tmp/fd')
        except Exception as e:print('ERR',k,repr(e)[:200],flush=True)
    print('sec',time.time()-t)
