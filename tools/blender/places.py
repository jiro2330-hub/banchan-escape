# 장소 12곳. 벽 아래 선이 y=0이고, 위로 580, 아래로 400픽셀을 한 장에 담아요.
import sys,os,time,traceback
from foods import *
import things,kit
from things import star,hrt
WT,FL=580,400
W_=lambda c,r=.55,**q:mat(c,r,.05,.15,**q)
def cam(path,px,n):
    w,h=430,WT+FL;s=bpy.context.scene;s.render.engine='CYCLES';C=s.cycles;C.device='CPU';C.samples=n;C.use_denoising=True;C.denoiser='OPENIMAGEDENOISE';C.max_bounces=4
    s.render.resolution_x=round(w*px);s.render.resolution_y=round(h*px);s.view_settings.view_transform='Standard';s.render.image_settings.file_format='PNG'
    W=bpy.data.worlds.new('w');s.world=W;W.use_nodes=True;b=next(x for x in W.node_tree.nodes if x.type=='BACKGROUND');b.inputs[0].default_value=hexc('#FFF8F2');b.inputs[1].default_value=.62
    area((-9,-16,22),(0,0,6),9,2300,'#FFF1DC');area((9,-14,10),(0,0,5),9,700,'#FFE4EC')
    D=30;cz=9;c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);s.camera=o;o.location=(0,-D,cz);o.rotation_euler=(pi/2,0,0);H=h/U;c.sensor_fit='VERTICAL';c.sensor_height=36;c.lens=36*D/H;c.shift_y=((WT-FL)/2/U-cz)/H;c.clip_end=200
    s.render.filepath=path;bpy.ops.render.render(write_still=True)
def B(x,y,w,h,d,m,b=4,z=0,a=0):return X(x,y,w,h,d,m,b,z+d/2,a)  # 벽에 붙은 상자
def wall(c,kind='',line=''):
    X(0,-320,620,720,20,W_(c),1,z=-10.5);l=W_(c)
    if kind=='tile':
        g=W_(line)
        for y in range(-600,0,39):X(0,y,620,2.2,1.6,g,.3)
        for x in range(-234,235,39):X(x,-310,2.2,640,1.6,g,.3)
    if kind=='wood':
        for i,x in enumerate(range(-234,236,52)):B(x,-320,49.5,700,4,W_(c if i%2 else line,.6,bump=.1,bs=2),1.4)
    if kind=='metal':
        for y in range(-560,0,80):
            B(0,y,620,76,3,mat(c,.35,0,.4,metal=.25),2)
            for x in range(-200,210,50):E(x,y+30,3,3,mat(line,.3,metal=.5),z=3,rz=2,seg=12)
    if kind=='stone':
        random.seed(3)
        for r,y in enumerate(range(-585,10,36)):
            for x in range(-260,270,68):B(x+(r%2)*34,y,64+random.uniform(-4,2),32,8+random.uniform(0,5),W_(random.choice((c,line,'#E29A62')),.75,bump=.25,bs=3),9)
def skirt(c):B(0,-8,620,16,7,W_(c,.4),2)
def floor(kind,a,b):
    A,Bm=mat(a,.32,.05,.5),mat(b,.32,.05,.5);F=lambda x,z,w,d,m,bv=1.5,h=6:box(x/U,-z/U,-h/2/U,w/U,d/U,h/U,m,bv/U,3)
    F(0,400,900,900,W_(a),1,30).location.z=-.75
    if kind=='check':
        for j in range(11):
            for i in range(-6,6):F(i*52+26,j*52+26,51,51,A if(i+j)%2 else Bm)
    if kind=='brick':
        for j in range(12):
            for i in range(-4,5):F(i*96+(j%2)*48,j*48+24,93,45,A if (i*3+j)%2 else Bm,5)
    if kind=='plank':
        random.seed(2)
        for j in range(16):
            for i in range(-2,3):F(i*190+(j*67)%190,j*36+18,188,34.5,mat(a if j%2 else b,.4,.05,.4,bump=.06,bs=2),2)
    if kind=='metal':
        m,n=mat(a,.3,0,.6,metal=.3),mat(b,.3,0,.6,metal=.3)
        for j in range(8):
            for i in range(-4,5):
                F(i*84+(j%2)*42,j*72+36,81,69,m if (i+j)%2 else n,4);[E(i*84+(j%2)*42+d*33,-1,2.6,2.6,mat('#FFFFFF',.3,metal=.6),z=j*72+36+e*27,seg=10) for d in(-1,1) for e in(-1,1)]
    if kind in('grass','snow'):
        random.seed(5);g=mat(a,.7,.2,0,sheen=.4,bump=.35,bs=1.4);X(0,3,900,8,1100,g,1,z=540)
        for i in range(46):
            x,z=random.uniform(-215,215),random.uniform(6,500);r=random.uniform(5,11)
            if kind=='grass':[T([(x+k*3,0,z),(x+k*5,-6,z),(x+k*8,-11-(k==0)*3,z)],1.6,mat(b,.5,.2,.3),[1,.8,.2]) for k in(-1,0,1)];i%5==0 and E(x+14,-3,3,3,M('#FFF3A8' if i%2 else '#FFFFFF'),z=z,seg=12)
            else:E(x,1,r*2,r*.35,mat(b,.6,.3,.2),z=z,rz=r,seg=16)
def pot(x,z=18,s=1,c='#FF8A5C',g='#4DB85C'):
    L([(14*s,0),(17*s,-1),(20*s,-26*s),(22*s,-27*s),(22*s,-33*s),(19*s,-33*s),(17*s,-26*s)],M(c),x=x).location.y=-z/U
    for i in range(9):a=i*.7;T([(x,-30*s,z),(x+math.cos(a)*16*s,-56*s-(i%3)*9*s,z+math.sin(a)*9),(x+math.cos(a)*30*s,-50*s-(i%4)*12*s,z+math.sin(a)*14)],7*s,mat(g if i%2 else '#6FD17A',.3,.2,.5),[.5,1.2,.1])
def window(x,y,w,h,sky='#BFE8FF',fr='#FFFFFF'):
    f=M(fr,.3);B(x,y,w,h,3,mat(sky,.25,0,.8,emit=.25),2);[B(x+d*w/2,y,8,h+8,10,f,2.5) for d in(-1,1)];[B(x,y+d*h/2,w+8,8,10,f,2.5) for d in(-1,1)];B(x,y,4,h,7,f,1.5);B(x,y,w,4,7,f,1.5);B(x,y+h/2+6,w+22,7,20,f,2.5)
    E(x-w*.2,y+h*.18,w*.17,h*.07,mat('#FFFFFF',.7,emit=.3),z=3,rz=3);E(x+w*.24,y-h*.22,w*.15,h*.06,mat('#FFFFFF',.7,emit=.3),z=3,rz=3)
def shelf(x,y,w,c='#B9743F'):B(x,y,w,7,34,W_(c,.4),2.5);[B(x+d*w*.34,y+9,5,12,22,W_(c,.4),2) for d in(-1,1)]
def jar(x,y,c,h=30,r=11,lid='#FFF1D6',z=18):o=L([(r*.8,0),(r,-2),(r,-h*.7),(r*.8,-h*.82)],mat(c,.15,.2,1),x=x,y=y);o.location.y=-z/U;o=L([(r*.9,-h*.8),(r*.9,-h),(r*.7,-h*1.03)],M(lid),x=x,y=y);o.location.y=-z/U
def lamp(x,y,c='#FF7A59'):C([(x,-700,60),(x,y-20,60)],1.3,things.BK());o=L([(26,6),(24,0),(14,-16),(6,-22),(3,-24)],M(c),x=x,y=y);o.location.y=-60/U;E(x,y+5,10,8,mat('#FFF3C4',.3,emit=1.2),z=60,rz=10)
def home():
    wall('#FFCB45','tile','#FFDA73');skirt('#FFF6E4');floor('check','#FFF4E2','#F79A7A');window(-172,-345,68,92);shelf(178,-330,72);jar(160,-334,'#F0564A');jar(183,-334,'#4DB88F',24);jar(203,-334,'#FFF1D6',34,9,'#3D8BFF')
    shelf(178,-215,72);E(165,-229,11,11,M('#F0303C'),z=18);E(187,-228,10,10,M('#FFA52E'),z=18);E(205,-229,10,11,M('#8FD14F'),z=18);pot(-184,24,1.05);lamp(-60,-480);lamp(70,-500,'#3FB895')
    for i,c in enumerate(('#FFFFFF','#FF9DB8','#8FD3F4')):X(-198+i*25,-205+abs(i-1)*-4,17,34,4,mat(c,.7,sheen=.3),5,z=6)
    T([(-215,-228,6),(-172,-222,8),(-130,-230,6)],1.4,M('#B9743F'));star(0,-540,1,M('#FFFFFF'))
def jachi():
    wall('#6C7BE8','tile','#7E8CF2');skirt('#F0EEFF');floor('check','#E6E9FB','#A3AFF0');P0=[(-215+i*43,-470+14*math.sin(i*1.3)) for i in range(11)];T([(x,y-5,10) for x,y in P0],1.5,things.BK())
    for i,(x,y) in enumerate(P0):c=('#FFE14D','#FF8FA3','#7FDCC0')[i%3];E(x,y+7,6.5,8.5,mat(c,.2,emit=.9),z=12)
    B(-176,-330,62,84,3,M('#FFF6E4',.5),2);E(-176,-340,17,17,M('#FF7A8A'),z=3,rz=4);E(-168,-312,22,9,M('#3FB895'),z=3,rz=3);star(-194,-358,7,M('#FFD23F'),3,z=5)
    for i,(c,w) in enumerate((('#E0A868',62),('#D59A58',54),('#E8B679',46))):B(183,-24-i*44,w,42,44,W_(c,.6),2.5);B(183,-24-i*44,9,42.6,44.6,W_('#F8E6B8',.3),1)
    shelf(180,-330,70,'#F0EEFF');jar(162,-334,'#FF8FA3',22,9);X(188,-352,30,36,8,M('#FFD23F'),3,z=16,a=.12);E(-186,-20,26,22,mat('#FF9DB8',.6,sheen=.4),z=26,rz=18);window(178,-215,58,70,'#39408F')
def gran():
    wall('#D88A55','wood','#E09963');skirt('#A8663A');floor('brick','#F7D98B','#F0CB74');on=mat('#7B4A2E',.18,0,1)
    for x,y,s in((-186,0,1.15),(190,0,1.0),(-150,0,.72)):o=L([(18*s,0),(24*s,-4*s),(33*s,-30*s),(31*s,-52*s),(23*s,-64*s),(24*s,-68*s)],on,x=x,y=y);o.location.y=-40/U;o=L([(27*s,-66*s),(28*s,-70*s),(18*s,-78*s),(5*s,-81*s),(4*s,-88*s),(2*s,-89*s)],on,x=x,y=y);o.location.y=-40/U
    for x in(-190,-160,165,197):
        C([(x,-480,8),(x,-300,8)],1.1,W_('#F4E3BE'))
        for i in range(5):E(x,-448+i*33,10,10.5,mat('#FF8A3A',.25,.3,.6),z=12,rz=9);E(x,-458+i*33,5,2,W_('#8A6A3A'),z=12)
    fr=W_('#8A5330',.4);B(180,-210,64,74,4,mat('#FFF8E6',.7,emit=.25),1);[B(180+d*33,-210,6,82,9,fr,1.5) for d in(-1,1)];[B(180,-210+d*38,70,6,9,fr,1.5) for d in(-1,1)];[B(180+i*13,-210,2.4,74,6,fr,.6) for i in(-1.5,-.5,.5,1.5)];[B(180,-210+i*18,64,2.4,6,fr,.6) for i in(-1,0,1)]
    E(-184,-200,26,26,mat('#F4D9A0',.7,bump=.5,bs=6),z=5,rz=6)
def sky(c,c2=None):X(0,-320,900,900,4,mat(c,.9,emit=.35),1,z=-160)
def tree(x,z,s,c='#4DB070'):
    C([(x,0,z),(x,-30*s,z)],7*s,W_('#8A5A3C'))
    for i in range(3):o=L([(34*s-i*7*s,-24*s-i*26*s),(30*s-i*7*s,-28*s-i*26*s),(8*s,-62*s-i*26*s),(1,-66*s-i*26*s)],mat(c,.45,.2,.3),x=x);o.location.y=-z/U
def camp():
    sky('#8FD8FA');floor('grass','#9ADB72','#6FBF52')
    for x,r,c,z in((-120,190,'#8FD9A8',-130),(130,230,'#7CCB98',-140),(0,150,'#A5E5B8',-120)):E(x,40,r,r*.95,mat(c,.7,.2,0,sheen=.3),z=z,rz=30)
    for x,y,s in((-130,-500,1),(120,-540,1.2),(20,-460,.8)):[E(x+k*22*s,y+abs(k)*5,22*s,16*s,mat('#FFFFFF',.7,.3,0,emit=.25),z=-100,rz=12) for k in(-1,0,1)]
    for x,z,s in((-196,-30,1.5),(-140,-60,1.1),(200,-30,1.7),(150,-70,1.2),(-90,-90,.9),(95,-95,1)):tree(x,z,s)
    tm=mat('#FF8A3D',.5,.1,.2);H([(-52,0),(0,-84),(52,0)],70,tm,z=0,b=4);bpy.context.collection.objects[-1].location.x+=-172/U;H([(-19,0),(0,-56),(19,0)],3,W_('#B8531B'),z=36.5,b=1);bpy.context.collection.objects[-1].location.x+=-172/U
    for a in(-.5,.5):C([(178+a*30,-3,46),(178-a*30,-9,46)],5,W_('#8A5A3C'))
    for h,r,c in((34,13,'#FF6A2E'),(24,9,'#FFC42E'),(14,5,'#FFF3C4')):o=L([(r*.7,-6),(r,-10),(r*.6,-h*.7),(1,-h)],mat(c,.3,emit=.8),x=178);o.location.y=-(50+14-r)/U
def store():
    wall('#F2F6FA');skirt('#3FB895');floor('check','#F4F6F9','#DCE5EE');B(0,-494,620,20,12,M('#3FB895',.25),3);B(0,-472,620,12,10,M('#FF8A3D',.25),3);B(0,-520,620,24,12,M('#FFFFFF',.25),3);random.seed(7);C_=('#F0564A','#FFD23F','#3D8BFF','#3FB895','#FF8FA3','#9B7BF0')
    for r in range(6):
        y=-60-r*68;B(0,y,620,6,34,M('#C4CFDB',.3),2);B(0,y+5,620,8,35,M(C_[r%6],.4),2)
        for i in range(-8,9):
            x=i*26+random.uniform(-2,2);c=random.choice(C_);k=random.random();h=random.uniform(26,40)
            if k<.45:B(x,y-3-h/2,20,h,18,M(c),3,z=8);B(x,y-3-h/2,20.4,h*.35,18.5,M('#FFFFFF',.4),2,z=8)
            elif k<.8:jar(x,y-3,c,h,9,'#FFFFFF',20)
            else:E(x,y-15,11,12,M(c),z=20)
def sauna():
    wall('#D98E58','stone','#C97C48');skirt('#9C5C34');floor('plank','#F4D6A6','#ECC68F')
    for x in(-178,178):C([(x,-640,30),(x,-420,30)],1.4,things.BK());B(x,-400,62,40,8,mat('#FFF6E0',.5),5,z=26);C([(x-30,-330,20),(x+30,-330,20)],2.4,W_('#8A5330'));X(x,-300,42,58,5,mat('#FFFFFF' if x<0 else '#FF9DB8',.8,sheen=.5),3,z=24);X(x,-286,42.5,7,5.5,mat('#3FB895',.8),1,z=24)
    o=L([(22,0),(30,-4),(34,-26),(32,-28),(28,-10),(4,-6)],W_('#B9743F',.4),x=-180);o.location.y=-44/U;[E(-192+i*12,-32-(i%2)*4,9,11,mat(('#FFE3C6','#D99562')[i%2],.35,.3,.3),z=44+i*2) for i in range(3)]
    for i in range(6):E(165+(i%3)*18,-10-(i//3)*18,13,11,W_(('#6E5A55','#8A726A')[i%2],.8,bump=.3),z=34,rz=12)
    for i in range(5):E(163+i*10,-38+abs(i-2)*3,7,5,mat('#FF6A2E',.5,emit=1.2),z=36)
def office():
    wall('#BFCEDD','tile','#CDDAE7');skirt('#8C9DB0');floor('check','#8C9DB2','#7E90A6');B(-172,-350,74,58,5,M('#FFFFFF',.2),3);T([(-200,-335,7),(-186,-352,7),(-172,-342,7),(-146,-368,7)],2.2,M('#F0564A'));[B(-172,-350+d*30,80,5,8,M('#8C9DB0'),1.5) for d in(-1,1)]
    m=M('#4E5D72',.2);shelf(178,-205,72,'#FFFFFF');X(178,-243,44,66,30,m,5,z=20);X(178,-262,34,14,32,M('#7DF0A8',.2),3,z=21);X(178,-226,26,22,33,M('#2B3340',.3),3,z=20);jar(178,-218,'#FFFFFF',13,7,'#7A4A2A',36);window(178,-360,62,70);pot(-184,28,1.15,'#FFFFFF');E(180,-40,0.1,.1,m)
    X(186,-30,46,60,40,M('#DDE6EF',.3),4,z=28);[X(186,-44+i*22,38,16,41,M('#C6D2DF',.3),2,z=28.5) for i in(0,1)]
def roof():
    sky('#FFAE8C');floor('plank','#6CC08D','#5FB381');E(-120,-420,40,40,mat('#FFE66B',.5,emit=1),z=-120,rz=8);random.seed(4)
    for i in range(10):
        x=-216+i*48;h=120+(i*53)%170;X(x,-h/2,46,h,20,W_(('#9C78AE','#8A6AA2','#B088BC')[i%3]),2.5,z=-60-(i%3)*14)
        for k in range(8):
            if h-24-k//2*26>40:X(x-10+(k%2)*20,-h+20+(k//2)*26,10,13,3,mat('#FFE9A8' if(i+k)%3 else '#6B4D86',.3,emit=.6 if(i+k)%3 else 0),1,z=-49-(i%3)*14)
    B(0,-26,620,52,14,W_('#F7E6D2',.5),4);B(0,-54,620,8,20,W_('#FFFFFF',.4),2.5)
    for d in(-1,1):C([(d*205,0,30),(d*205,-200,30)],3,W_('#FFFFFF',.3))
    T([(-205,-196,30),(0,-176,30),(205,-196,30)],1.2,things.BK())
    for x,c in((-176,'#FFFFFF'),(-146,'#FF9DB8'),(150,'#8FD3F4'),(182,'#FFE14D')):X(x,-164,24,42,3,mat(c,.8,sheen=.4),4,z=32)
    pot(-186,40,.8,'#FFD23F');[E(x,y,26,12,mat('#FFE3D6',.7,emit=.3),z=-130,rz=8) for x,y in((90,-500),(120,-508),(150,-498))]
def school():
    wall('#A9E4C8','tile','#BCEDD6');skirt('#FFFFFF');floor('plank','#F6EBD4','#ECDDBE');B(-160,-390,106,66,6,W_('#B9743F',.4),3);B(-160,-390,96,56,8,mat('#2F8660',.7),1.5);B(-160,-354,60,4,14,W_('#B9743F'),1);o=L([(24,0),(26,-1),(26,-7),(23,-8),(22,-5),(.5,-5)],M('#F0564A'));o.rotation_euler=(pi/2,0,0);o.location=P(176,-395,2);o=L([(.5,-5),(22,-5),(22,-3)],M('#FFFFFF'));o.rotation_euler=(pi/2,0,0);o.location=P(176,-395,3);C([(176,-395,9),(176,-409,9)],1.6,things.BK());C([(176,-395,9),(186,-390,9)],1.6,things.BK())
    shelf(178,-260,72,'#FFFFFF')
    for i in range(4):X(178,-268-i*6,52-i*2,4.5,26,M('#DDE6EF',.15,metal=.4),2,z=18)
    shelf(-182,-240,66,'#FFFFFF');jar(-196,-244,'#FFD23F',30);jar(-172,-244,'#FF8FA3',24)
    for x,c in((-184,'#3D8BFF'),(186,'#FFA52E')):X(x,-44,44,8,34,M(c,.3),3,z=40);[C([(x+d*17,0,40+e*12),(x+d*17,-42,40+e*12)],2.4,W_('#DDE6EF',.3)) for d in(-1,1) for e in(-1,1)]
def space():
    sky('#2A2460');random.seed(9);floor('metal','#A9B2D6','#98A2CA')
    for i in range(90):E(random.uniform(-240,240),random.uniform(-600,-60),1+random.random()*1.6,1+random.random()*1.6,mat('#FFFFFF',.5,emit=2.5),z=-110,seg=8)
    g=E(160,-380,50,50,mat('#4FA3F0',.3,.1,.5),z=-60);t=bvh(g);[patch(t,oval(x/U,y/U,a/U,b/U,r),mat('#7ADB7A',.5),.005,.03) for x,y,a,b,r in((146,398,17,10,.4),(176,364,14,17,.2),(150,352,11,6,0))]
    E(-165,-300,25,25,mat('#FFB36B',.35,.1,.4),z=-60);o=L([(33,1),(45,1),(45,-1),(33,-1)],M('#FFE08A'),1,1,x=-165,y=-300);o.location.y=60/U;o.rotation_euler=(.35,-.25,0);m=mat('#DCE2F4',.25,0,.7,metal=.2)
    X(0,-38,620,76,16,m,5,z=6);[X(x,-38,58,46,18,M('#6C75A8',.3),4,z=7) for x in range(-210,211,70)];[E(x+k*12,-38,3.6,3.6,mat(('#7DF0A8','#FFD23F','#FF7A8A')[k+1],.2,emit=1),z=17) for x in range(-210,211,70) for k in(-1,0,1)]
    X(0,-560,620,60,16,m,5,z=6);[X(d*212,-320,16,560,20,m,5,z=6) for d in(-1,1)]
def sub():
    wall('#2A86A6','metal','#8FD0E0');skirt('#C99A3C');floor('metal','#DDB65E','#CDA44C');br=mat('#E2B04A',.2,metal=.6)
    for x in(-176,176):
        for y in(-390,-270,-150):
            o=L([(28,0),(38,-1),(39,-6),(36,-10),(29,-9),(27,-3)],br);o.rotation_euler=(pi/2,0,0);o.location=P(x,y,3);E(x,y,28.5,28.5,mat('#14628C',.05,0,1,emit=.25),z=10,rz=5);[E(x+33*math.cos(a),y+33*math.sin(a),2.6,2.6,M('#FFF3C4',.2),z=13,seg=10) for a in(i*pi/4 for i in range(8))]
    for y,c in((-470,'#F0564A'),(-490,'#E2B04A')):C([(-260,y,14),(260,y,14)],6,mat(c,.2,0,.8,metal=.3));[X(x,y,8,17,17,br,2,z=14) for x in(-120,0,120)]
    C([(0,-640,14),(0,-490,14)],5,br)
def polar():
    sky('#BFE9FD');floor('snow','#F4FBFF','#DDF1FC')
    for x,r,z,c in((-130,170,-130,'#E4F6FF'),(140,210,-140,'#D6F0FD'),(10,140,-125,'#F2FBFF')):E(x,50,r,r*1.05,mat(c,.6,.3,.2),z=z,rz=30)
    w=mat('#FFFFFF',.5,.3,.3);E(-168,0,58,60,w,z=0,rz=44);t=bvh(E(-168,0,58,60,w,z=0,rz=44));bl=mat('#BFE0F2',.5)
    for y in(18,36):stroke(t,[((-168+k*9)/U,(y)/U) for k in range(-5,6)],bl,1.1/U)
    L([(22,0),(22,-4),(18,-20),(8,-29),(1,-30)],w,1,1.2,x=-158).location.y=-40/U;E(-158,0,14,20,mat('#5E93B8',.7),z=66,rz=3)
    b=M('#39405A',.3);y=mat('#FF9D3D',.3);E(178,-30,21,29,b,z=40,rz=17);E(178,-26,15,22,M('#FFFFFF',.4),z=46,rz=13);E(178,-50,13,8,M('#FFFFFF',.4),z=50,rz=7)
    for d in(-1,1):E(178+d*6,-50,2.3,3,things.BK(),z=57,rz=1.5);E(178+d*9,-3,8,4,y,z=48,rz=10);E(178+d*21,-28,5,15,b,z=40,a=d*-.35);E(178+d*10,-44,2.8,1.8,M('#FF9DAE',.5),z=56,rz=1)
    E(178,-44,4.4,2.8,y,z=59,rz=6);T([(160,-60,50),(178,-63,56),(196,-60,50)],4.5,M('#F0564A',.6),[1,1.1,1]);random.seed(2)
    for i in range(7):x=-205+i*68;h=60+(i*37)%70;H([(x-16,10),(x-6,-h),(x+4,-h*.8),(x+18,10)],16,mat('#CDEBFB',.1,.3,1),z=-70,b=3)
ALL=[home,jachi,gran,camp,store,sauna,office,roof,school,space,sub,polar]
if __name__=='__main__':
    t=time.time();i,n=map(int,sys.argv[1:3]);px=float(sys.argv[3]);sm=int(sys.argv[4]);os.makedirs('/tmp/pl',exist_ok=True);sel=sys.argv[5].split(',') if len(sys.argv)>5 else None
    for f in[f for f in ALL if not sel or f.__name__ in sel][i::n]:
        try:reset();kit._m.clear();f();cam(f'/tmp/pl/{f.__name__}.png',px,sm)
        except Exception:traceback.print_exc()
    print('sec',time.time()-t)
