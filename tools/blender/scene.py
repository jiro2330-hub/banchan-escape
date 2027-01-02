from kit import *
from kit import CLAY
from mom import mom,blush
import sys,time
def grp(fn,loc,s=1,rz=0,rx=0,ry=0):
    old=set(bpy.data.objects);r=fn();e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e)
    for o in set(bpy.data.objects)-old-{e}:o.parent=e
    e.location=loc;e.scale=(s,)*3;e.rotation_euler=(rx,ry,rz);return e
def face(t,x,z,s=1,m='happy',col='#FF7F7A'):
    for d in(-1,1):
        if m=='smug':
            continue
        patch(t,oval(x+d*.19*s,z,.085*s,.11*s),mat('#21130F',.1,coat=1),.004,.03*s);patch(t,oval(x+d*.19*s-.028*s,z+.042*s,.034*s,.038*s),mat('#FFFFFF',.2,emit=1),.03*s,.01);patch(t,oval(x+d*.19*s+.03*s,z-.045*s,.016*s,.017*s),mat('#FFFFFF',.2,emit=1),.03*s,.01);blush(t,x+d*.36*s,z-.12*s,.42*s,col)
        if m=='angry':stroke(t,[(x+d*.32*s,z+.2*s),(x+d*.2*s,z+.16*s),(x+d*.09*s,z+.1*s)],mat('#21130F',.3),.026*s,None,.02)
        if m=='scared':stroke(t,[(x+d*.28*s,z+.15*s),(x+d*.19*s,z+.2*s),(x+d*.11*s,z+.22*s)],mat('#21130F',.3),.018*s,None,.02)
    if m=='scared':patch(t,oval(x,z-.2*s,.07*s,.095*s),mat('#7E1F2E',.35),.004,.01);patch(t,oval(x,z-.245*s,.045*s,.04*s),mat('#FF7F8C',.3),.014,.01)
    elif m=='angry':stroke(t,[(x-.09*s,z-.2*s),(x,z-.15*s),(x+.09*s,z-.2*s)],mat('#21130F',.3),.024*s)
    elif m=='smug':
        g=mat('#16161C',.08,coat=1)
        for d in(-1,1):patch(t,[(x+d*.2*s+a*s,z+b*s) for a,b in((-.16,.08),(.16,.08),(.14,-.06),(.06,-.1),(-.06,-.1),(-.14,-.06))],g,.02,.04);patch(t,[(x+d*.2*s+a*s,z+b*s) for a,b in((-.1,.05),(-.04,.05),(-.09,-.04),(-.12,-.02))],mat('#8FA3C7',.2,emit=.5),.065,.004)
        stroke(t,[(x-.1*s,z+.05*s),(x,z+.06*s),(x+.1*s,z+.05*s)],g,.022*s,None,.03);stroke(t,[(x-.05*s,z-.18*s),(x+.05*s,z-.21*s),(x+.14*s,z-.14*s)],mat('#21130F',.3),.022*s)
    else:
        n=14;patch(t,[(x+(-.1+.2*i/n)*s,z-.13*s) for i in range(n+1)]+[(x+(.1-.2*i/n)*s,z-.13*s-.11*s*math.sin(pi*i/n)) for i in range(1,n)],mat('#7E1F2E',.35),.004,.01);patch(t,oval(x,z-.205*s,.05*s,.026*s),mat('#FF7F8C',.3),.014,.01)
def limbs(m,w,z,run,foot=.0,arm=1,r=.05):
    for d in(-1,1):
        if run:capped([(d*w*.45,0,z*.0+.1),(d*w*.45+.05*d,-.02,-.08),(d*w*.45+(.1 if d>0 else -.14),-.08*d,-.24)],m,r);ball(d*w*.45+(.13 if d>0 else -.1),-.08*d-.06,-.26,.085,m,(1.2,1.4,.75),seg=20)
        if arm and run:capped([(d*w*.95,0,z),(d*(w+.16),-.05,z+(.05 if run else -.1)),(d*(w+.24),-.08,z+(.26 if run else -.16))],m,r*.95);ball(d*(w+.25),-.09,z+(.28 if run else -.18),.072,m,seg=20)
def egg(run=0,m='happy'):
    s=mat('#FFE6CB',.45,sss=.35);o=ball(0,0,.56,.5,s,(.88,.85,1.14),f=lambda v:(v.x*(1-.13*v.z),v.y*(1-.13*v.z),v.z));face(bvh(o),0,.56,1,m);limbs(s,.42,.5,run)
def tofu(run=0,m='happy'):
    s=mat('#FFF3DA',.5,sss=.3,bump=.12,bs=9);o=box(0,0,.5,1,.72,.9,s,.09);b=bvh(o);face(b,0,.55,1,m,'#FFA08A')
    for x,z,r in((-.36,.82,.035),(.38,.2,.045),(-.3,.16,.03),(.3,.84,.025)):patch(b,oval(x,z,r,r*.8),mat('#E6D9BB',.7),.001,.001)
    limbs(s,.48,.42,run)
def saus(run=0,m='smug'):
    s=mat('#E8402E',.25,sss=.15,coat=.7);o=ball(0,0,.72,.42,s,(.95,.9,1.15));face(bvh(o),0,.78,.92,m)
    for i in range(6):a=i*pi/3+.5;tube([(.26*math.cos(a),.22*math.sin(a),.5),(.34*math.cos(a),.3*math.sin(a),.25),(.42*math.cos(a),.38*math.sin(a),.08),(.56*math.cos(a),.5*math.sin(a),.1)],s,.13,[1.1,1,.85,.5]);ball(.56*math.cos(a),.5*math.sin(a),.1,.068,mat('#FFD9B0',.5),seg=20)
    for z in(.98,1.06):pass
def milk(run=0,m='happy'):
    w=mat('#FDFEFF',.35,coat=.4);b_=mat('#3E8BFF',.35,coat=.4);o=box(0,0,.55,.78,.72,1.05,w,.06);t=bvh(o);box(0,0,.17,.80,.74,.24,b_,.05);
    me=bpy.data.meshes.new('r');me.from_pydata([(-.39,-.36,1.05),(.39,-.36,1.05),(.39,.36,1.05),(-.39,.36,1.05),(-.39,-.03,1.4),(.39,-.03,1.4),(.39,.03,1.4),(-.39,.03,1.4)],[],[(0,1,5,4),(2,3,7,6),(1,2,6,5),(3,0,4,7),(4,5,6,7),(3,2,1,0)]);r=add(me,b_,False);mod(r,'BEVEL',width=.04,segments=4);box(0,0,1.46,.8,.09,.2,b_,.03);face(t,0,.7,.9,m);limbs(w,.38,.5,run)
def carrot(run=0,m='happy'):
    s=mat('#FF8420',.42,sss=.15);o=lathe([(.03,0),(.13,.06),(.24,.3),(.34,.65),(.4,.92),(.36,1.08),(.2,1.16)],s,1,.95);t=bvh(o);face(t,0,.8,.8,m)
    for z,x in((.45,-.1),(.3,.08),(1.02,.16)):stroke(t,[(x-.08,z),(x,z-.015),(x+.08,z)],mat('#D9600E',.6),.014)
    for a in range(7):q=a*.9;tube([(0,0,1.12),(.1*math.cos(q),.1*math.sin(q),1.36),(.26*math.cos(q),.26*math.sin(q),1.62)],mat('#4DB84A',.5),.065,[.7,1.3,.5])
    limbs(s,.33,.72,run)
def apple(run=0,m='happy'):
    s=mat('#F0303C',.22,sss=.1,coat=.8);o=ball(0,0,.5,.52,s,(1.04,1,.96),f=lambda v:(v.x*(1+.07*v.z),v.y*(1+.07*v.z),v.z-.28*math.exp(-(v.x**2+v.y**2)*7)*(1 if v.z>0 else -.5)));face(bvh(o),0,.52,1,m);tube([(0,0,.82),(.02,0,1.0),(.08,0,1.14)],mat('#7A4A2A',.6),.035);ball(.22,0,1.06,.16,mat('#5CC14F',.35,coat=.4),(1.2,.5,.55),(0,-.5,0))
def yog(run=0,m='happy'):
    s=mat('#FFF1DF',.3,sss=.2,coat=.6);o=lathe([(.2,0),(.31,.04),(.33,.2),(.27,.42),(.3,.6),(.33,.78),(.24,.92),(.2,.98)],s);t=bvh(o);lathe([(.24,.95),(.25,.97),(.25,1.08),(.22,1.12)],mat('#F0303C',.3,coat=.6));face(t,0,.66,.68,m);lathe([(.335,.1),(.345,.14),(.325,.26),(.3,.32)],mat('#FF7FA0',.35,coat=.5));limbs(s,.3,.5,run)
def kimchi(run=0,m='angry'):
    b_=mat('#E8452F',.28,coat=.6);o=box(0,0,.62,2.1,1.2,1.15,b_,.16);t=bvh(o);l=mat('#C9261D',.3,coat=.6);box(0,0,1.28,2.28,1.36,.24,l,.1);box(0,0,1.42,1.7,.9,.1,l,.05)
    for d in(-1,1):box(d*1.14,0,1.1,.1,.5,.4,l,.04)
    face(t,0,.62,1.5,m,'#B81E1E');random.seed(2)
    for i in range(11):
        x=-.9+i*1.8/10;ball(x,-.6,1.14-.05*(i%2),.14,mat(('#FFE9BE','#F79A3E','#FF6A35','#8CCB5E')[i%4],.3,coat=.6),(1.15,.75,.9),(0,.4*(-1)**i,0),seg=20)
    limbs(b_,1.05,.6,run,r=.075)
def jeon(run=0,m='happy'):
    lathe([(.3,0),(.62,.03),(.86,.12),(.9,.16),(.8,.15),(.4,.08)],mat('#FAFCFF',.15,coat=1))
    for i,(z,x) in enumerate(((.2,0),(.33,.04),(.46,-.03))):lathe([(.2,z-.07),(.66,z-.06),(.74,z),(.66,z+.06),(.1,z+.075)],mat('#F0B03E',.5,sss=.1,bump=.3,bs=7),loc=(x,0,0),wave=lambda a,q:.03*math.sin(a*7+i))
    for a,b,c in((.3,.2,'#E8402E'),(-.35,.1,'#4DB84A'),(.0,-.35,'#4DB84A'),(-.2,.4,'#E8402E'),(.45,-.2,'#4DB84A')):ball(a,b,.54,.1,mat(c,.4),(1.2,.6,.3),(0,0,a*5),seg=18)
def fridge():
    c=mat('#3F9DF5',.22,coat=.8);W,H=6.72,7.5;d=2.4;w=mat('#EAF5FD',.4);T=.34
    o=box(0,d/2,H/2,W,d,H,c,.01);o.modifiers.clear();k=box(0,d/2-.16,H/2,W-T*2,d,H-T*2,c,.01);k.modifiers.clear()
    q=o.modifiers.new('b','BOOLEAN');q.object=k;q.operation='DIFFERENCE';q.solver='EXACT';k.hide_render=True;k.hide_viewport=False;k.display_type='WIRE';mod(o,'BEVEL',width=.13,segments=6,limit_method='ANGLE',angle_limit=.6)
    box(0,d-.2,H/2,W-T*2,.1,H-T*2,w,.02)
    for x in(-1,1):box(x*(W/2-T-.04),d/2+.05,H/2,.1,d-.15,H-T*2+.05,w,.02)
    box(0,d/2+.05,H-T-.04,W-T*2,d-.15,.1,w,.02);box(0,d/2+.05,T+.04,W-T*2,d-.15,.1,w,.02)
    for z in(2.62,4.9):box(0,d/2+.02,z,W-T*2-.1,d-.25,.07,mat('#CDE9FF',.08,coat=1,alpha=.55),.03);box(0,.12,z,W-T*2-.05,.09,.16,mat('#8CCBFA',.15,coat=1),.045)
    box(0,.5,H-T-.16,2.6,.5,.1,mat('#FFF9E6',.3,emit=2),.045);area((0,.3,H-.6),(0,1.4,2),3,60,'#FFF6DC')
    for x in(-1,1):ball(x*2.6,.5,-.1,.24,mat('#35557E',.4),(1.5,1,.8))
def scene(stage):
    th=.3;S=math.sin(th);fl=lambda px,py:((px-195)/50,-(py-500)/50/S,0)
    box(0,2.75,9,16,.1,22,mat('#FFB59A',.9),.01);box(0,-14,-.3,16,34,.2,mat('#F0C795',.6),.01)
    for i in range(-5,6):box(i*1.3,2.68,1.1,1.22,.1,2.3,mat('#FFE3CF',.55),.06)
    box(0,2.66,2.32,16,.2,.16,mat('#FFF6EA',.5),.05)
    for i in range(-5,6):
        for j in range(0,16):box(i*1.9,2.6-.95-j*1.9,-.1,1.87,1.87,.2,mat(('#F8D3A2','#FDE6C6')[(i+j)%2],.4,coat=.2),.03)
    grp(fridge,(0,0,.2))
    for f,x,z in((egg,-2.25,5.13),(apple,-.75,5.13),(milk,.75,5.13),(tofu,-2.25,2.85),(yog,-.75,2.85),(jeon,1.5,2.85)):grp(f,(x,.95,z+.02),1.08)
    if stage:
        for f,px,py,r,m in((saus,70,565,.15,'smug'),(carrot,150,545,-.2,'scared'),(kimchi,110,650,.1,'angry'),(egg,215,700,-.1,'scared')):
            x,y,z=fl(px,py);grp(lambda:f(1,m),(x,y,.32),1.1,r,0,.06)
    x,y,z=fl(298,648);grp(lambda:mom(mood='give'),(x,y,0),.98)
    area((-6,-16,18),(0,0,3),7,3300,'#FFF0DC');area((9,-14,8),(0,0,3),9,900,'#FFE2EA')
    return th
if __name__=='__main__':
    t0=time.time();reset();a=sys.argv;q=int(a[2])
    if a[1]=='foods':
        for i,(f,m) in enumerate(((egg,'happy'),(tofu,'scared'),(saus,'smug'),(milk,'happy'),(carrot,'scared'),(apple,'happy'),(yog,'happy'),(kimchi,'angry'),(jeon,'happy'))):grp(lambda:f(1 if f!=jeon else 0,m),((i%5)*1.75-3.5+(.35 if i>6 else 0)+(.9 if i>7 else 0),0,2.6 if i<5 else .4))
        render('/tmp/foods.png',900,520,0,2.1,9,samples=q,tilt=.12)
    else:
        th=scene(1);render('/tmp/scene%s.png'%('C' if CLAY else '')+'',780,1560,0,(500-390)/50/math.cos(th),7.8,samples=q,lights=False,world=.58,tilt=th,cy=-60)
    print('sec',time.time()-t0)
