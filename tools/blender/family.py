import kit,mom as Q,sys,time,os
from kit import *
from mom import eye,blush,hand
SK=Q.SK;HA=Q.HA;M=lambda c,r=.3,s=0,k=.6,**q:mat(c,r,s,k,**q);DK='#3A1D14'
def sk():return mat(SK,.42,sss=.25)
def head(rz=.98,w=.98):
    def f(v):
        x,y,z=v;q=math.exp(-((abs(x)-.55)**2*6+(z+.38)**2*7)) if y<0 else 0;b=1+.07*math.exp(-(z+.55)**2*6);k=1+.05*math.exp(-(z+.3)**2*5);return(x*k*b*(1+q*.05),y*(1+q*.09),z*(.95 if z<0 else 1))
    h=ball(0,0,3.55,1.1,sk(),(w,.95,rz),seg=72,f=f);return bvh(h)
def smileeye(t,x,z,s=1,col=DK):
    d=1 if x>0 else -1;stroke(t,[(x-.2*s,z-.05*s),(x-.13*s,z+.09*s),(x,z+.15*s),(x+.13*s,z+.09*s),(x+.2*s,z-.05*s)],mat(col,.35),.036*s,[.6,1.1,1.25,1.1,.6],.02);stroke(t,[(x+d*.17*s,z+.03*s),(x+d*.27*s,z+.08*s)],mat(col,.35),.026*s,[1,.4],.02)
def shuteye(t,x,z,s=1):  # ><
    d=1 if x>0 else -1;m=mat(DK,.35);stroke(t,[(x+d*.17*s,z+.13*s),(x-d*.12*s,z)],m,.04*s,None,.02);stroke(t,[(x+d*.17*s,z-.13*s),(x-d*.12*s,z)],m,.04*s,None,.02)
def lid(t,x,z,s,cut,col=SK,a=0):
    ball(x,hit(t,x,z).y+.09*s,z,.248*s,mat(col,.42,sss=.25),(.9,.66,1.06),(0,a,0),f=lambda v:(v.x,v.y,max(v.z,cut)))
def brow(t,x,z,a=0,s=1,col=HA,w=.045):
    d=1 if x>0 else -1;p=[(-.19,-.05),(0,.035),(.2,-.045)];stroke(t,[(x+d*px*s,z+(pz+px*a)*s) for px,pz in p],mat(col,.4),w*s,[.75,1.2,.4],.02)
def mouth(t,k,z=3.03,x=0,lip=1):
    n=24;dk=mat('#7E1F2E',.4);S=lambda i:math.sin(pi*i/n);tl=mat('#FF7F8C',.35,coat=.5)
    def opened(w,h,up=.035,teeth=1,round_=.8):
        top=[(x-w+2*w*i/n,z-up*S(i)) for i in range(n+1)];bot=[(x+w-2*w*i/n,z-h*S(i)**round_) for i in range(1,n)];patch(t,top+bot,dk,.004,.008)
        if teeth:patch(t,[(x-w*.75+1.5*w*i/n,z-up*.5-up*.85*S(i)) for i in range(n+1)]+[(x+w*.75-1.5*w*i/n,z-up*.5-(up+.06)*S(i)**.5) for i in range(1,n)],mat('#FFFFFF',.2,coat=1),.016,.012)
        patch(t,oval(x,z-h*.78,w*.5,h*.19),tl,.014,.02)
        if lip:stroke(t,top,mat('#B5483F',.5),.018,None,.008);stroke(t,[top[-1]]+bot+[top[0]],mat('#E8836F',.45),.02,None,.006)
    if k=='laugh':opened(.27,.3)
    elif k=='big':opened(.33,.42)
    elif k=='shout':
        patch(t,oval(x,z-.14,.27,.25),dk,.004,.008);patch(t,[(x+a,z+b) for a,b in((-.19,.02),(-.1,.075),(0,.09),(.1,.075),(.19,.02),(.1,-.005),(0,-.01),(-.1,-.005))],mat('#FFFFFF',.2,coat=1),.014,.014);patch(t,oval(x,z-.29,.14,.07),tl,.014,.02);P=oval(x,z-.14,.275,.255);stroke(t,P+[P[0]],mat('#D8705F',.45),.022,None,.004)
    elif k=='o':patch(t,oval(x,z-.1,.09,.1),dk,.004,.01);P=oval(x,z-.1,.1,.11);stroke(t,P+[P[0]],mat('#E8836F',.45),.024)
    elif k=='flat':stroke(t,[(x-.15,z-.12),(x,z-.06),(x+.17,z-.11)],mat('#A8453C',.4),.03,[.6,1.1,.6],.01)
    elif k=='wry':stroke(t,[(x-.18,z-.06),(x-.02,z-.12),(x+.17,z-.02)],mat('#A8453C',.4),.03,[.6,1.1,.6],.01)
    elif k=='wob':stroke(t,[(x-.2+.05*i,z-.1+.035*(-1)**i) for i in range(9)],mat('#A8453C',.4),.027,None,.01)
    elif k=='grit':
        patch(t,[(x+a*.24,z-.1+b*.1) for a,b in((-1,.6),(-.8,1),(.8,1),(1,.6),(1,-.6),(.8,-1),(-.8,-1),(-1,-.6))],mat('#FFFFFF',.2,coat=1),.006,.02);P=[(x+a*.25,z-.1+b*.11) for a,b in((-1,.6),(-.8,1),(.8,1),(1,.6),(1,-.6),(.8,-1),(-.8,-1),(-1,-.6))];stroke(t,P+[P[0],P[1]],mat('#7E1F2E',.4),.022,None,.01)
        for a in(-.12,0,.12):stroke(t,[(x+a,z-.01),(x+a,z-.19)],mat('#B98B86',.4),.01,None,.025)
def starpts(x,z,r,q=.5,n=5):return[(x+(r if i%2==0 else r*q)*math.sin(i*pi/n),z+(r if i%2==0 else r*q)*math.cos(i*pi/n)) for i in range(2*n)]
def curls(ha,seed=4,n=170,lo=.25,hi=.35,keep=None):
    random.seed(seed)
    for i in range(n):
        g=pi*(3-5**.5);z=1-2*(i+.5)/n;r=math.sqrt(1-z*z);a=g*i;v=Vector((r*math.cos(a),r*math.sin(a),z))
        if v.y<-.12 and v.z<.50+.12*abs(v.x)and abs(v.x)<.93 or v.z<-.55 or(keep and not keep(v)):continue
        s=random.uniform(lo,hi);p=Vector((v.x*1.2,v.y*1.12+.12,v.z*1.16+3.66+(.1 if v.z>.55 else 0)));u=v.cross(Vector((.3,.2,1))).normalized();w=v.cross(u);h=random.choice((-1,1));ph=random.uniform(0,6);P=[]
        for k in range(15):
            q=k/14;an=ph+h*q*4.2*pi;rr=s*(1-.82*q);P.append(tuple(p+(u*math.cos(an)+w*math.sin(an))*rr+v*(q*s*.62)))
        tube(P,ha,s*.34,[.55]+[1]*12+[.9,.6],res=3)
def bangs(ha):
    for d in(-1,1):
        for k,(a,b,c,r) in enumerate(((.2,.52,1.0,.13),(.16,.42,.86,.115),(.12,.31,.7,.1))):tube([(-.12+d*.03,-.62,4.66),(-.12+d*a*1.6,-.93-.03*k,4.6),(d*b*1.25,-1.03-.03*k,4.42-.03*k),(d*c*1.02,-.93-.05*k,4.16+.05*k),(d*(c+.1),-.72-.1*k,3.9+.16*k)],ha,r,[.5,1,1.05,.8,.15])
def smooth_hair(ha,part=-.12):
    ball(0,.14,3.72,1.18,ha,(1.02,.96,1.0))
    for d in(-1,1):
        for k in range(5):tube([(part+d*.03,-.6,4.72),(part+d*(.25+k*.1),-.98+.06*k,4.55+.03*k),(d*(.72+k*.05),-.9+.1*k,4.28+.07*k),(d*(1.08+.02*k),-.5+.12*k,3.95+.06*k),(d*1.14,-.1+.12*k,3.6)],ha,.14,[.5,1,1.05,1,.5])
LOOK=dict(ok=('#2FB894','#FF5A5F'),boss=('#3E5488','#2B2730'),lotto=('#FFAE1F','#F04452'),drama=('#FFA3C4','#8FC7FF'),rain=('#FFCB1F','#3182F6'),diet=('#7B5CF5','#FF5C97'),guest=('#B22E5B','#7A1E3C'),health=('#66BC55','#8A5A3B'),fruit=('#FF8557','#3FA66B'))
def dens(p,n=6):return[(p[i][0]+(p[(i+1)%len(p)][0]-p[i][0])*k/n,p[i][1]+(p[(i+1)%len(p)][1]-p[i][1])*k/n) for i in range(len(p)) for k in range(n)]
def flower(t,x,z,r,c,c2='#FFD23F',off=.01):
    for i in range(5):patch(t,oval(x+r*.62*math.cos(i*1.257),z+r*.62*math.sin(i*1.257),r*.42,r*.42,n=16),mat(c,.5),off,.02)
    patch(t,oval(x,z,r*.33,r*.33,n=16),mat(c2,.4),off+.02,.02)
def mom(who,mood):
    top,shoe=LOOK[who];ha=mat(HA,.36);s=sk();tm=mat(top,.5 if who!='rain' else .2,coat=0 if who!='rain' else 1,sheen=.3 if who!='rain' else 0);pk=M('#FF6F91',.4);cr=mat('#FFF3DC',.7,sheen=.3);wh=mat('#FFFFFF',.45);an=mood=='angry'
    t=head()
    for d in(-1,1):
        ball(d*1.08,.08,3.47,.19,s,(.6,.8,1.1))
        if who in('ok','guest','lotto'):ball(d*1.12,-.04,3.23,.08,mat('#FFF6E8',.15,coat=1))
        x=d*.41
        blush(t,d*.7,3.14,1.25 if an else 1,'#F0403A' if an else '#FF7F7A')
        if an:eye(t,x,3.5,1.15,(0,0));brow(t,d*.42,3.9,.75,1.1,w=.065);lid(t,x,3.5,1.15,.5,a=d*.5)
        elif mood=='give' or(mood=='happy' and who=='guest'):smileeye(t,x,3.52,1.1);brow(t,d*.43,4.0)
        elif mood=='sus':eye(t,x,3.5,1.12,(-.085,-.03));lid(t,x,3.5,1.12,.2);brow(t,d*.43,3.93 if d<0 else 4.06,.25)
        elif mood=='look':eye(t,x,3.5,1.12 if d>0 else 1.3,(-.06,-.03));brow(t,d*.43,4.06+(.05 if d<0 else 0))
        elif who=='lotto':
            e=ball(x,hit(t,x,3.5).y+.1,3.5,.25,mat('#FFFFFF',.15,coat=1),(.95,.6,1.05));patch(bvh(e),starpts(x,3.5,.235),M('#FFC21F',.15,emit=.25),.006,.05);brow(t,d*.43,4.04)
        elif who=='drama':
            eye(t,x,3.48,1.2);brow(t,d*.43,4.0,-.5);w=mat('#8FD6FF',.05,coat=1)
            b=hit(t,x+d*.08,3.28);ball(x+d*.06,b.y-.07,3.27,.075,w,(1.3,.6,.8));b=hit(t,x+d*.16,3.0);ball(x+d*.17,b.y-.02,3.02,.075,w,(.8,.6,1.25))
        elif who=='boss':eye(t,x,3.48,1.1,(0,-.02));lid(t,x,3.48,1.1,.3);brow(t,d*.43,3.96,-.35);stroke(t,[(x-.15,3.21),(x,3.17),(x+.15,3.21)],mat('#C98F92',.6),.022,[.4,1,.4])
        elif who=='diet':eye(t,x,3.5,1.1);brow(t,d*.42,3.94,.45,1.05,w=.055)
        else:eye(t,x,3.5,1.12);brow(t,d*.43,4.02)
    ball(0,hit(t,0,3.24).y-.005,3.24,.085,mat('#FFC3A2',.42,sss=.25),(1.15,.8,.85))
    mouth(t,'shout' if an else dict(give='laugh',look='o',sus='flat').get(mood) or dict(lotto='big',drama='wob',boss='flat',diet='wry').get(who,'laugh'))
    if an:ball(0,0,0,.001,s)
    # 머리 모양
    if who=='guest':
        smooth_hair(ha,-.5);ball(0,.1,4.98,.46,ha,(1.1,1,.9));[tube([(.4*math.cos(a),.1-.38*abs(math.sin(a))-.05,4.85+.25*i/3),(0,-.4,4.95+.08*i),(-.4*math.cos(a),.1-.3,4.85+.25*i/3)],ha,.07) for i,a in enumerate((.2,.5,.8))]
        for k in range(5):a=k*2*pi/5+.3;ball(.66+.16*math.cos(a),-.72,4.62+.16*math.sin(a),.1,M('#FF9DB8'),(1,.55,1))
        ball(.66,-.79,4.62,.09,M('#FFD23F'))
    elif who=='diet':
        smooth_hair(ha);tube([(.7,.25,4.55),(1.35,.25,4.75),(1.85,.2,4.3),(1.85,.15,3.55),(1.65,.1,3.05)],ha,.32,[.6,1.05,1.1,.85,.2]);ball(.92,.2,4.62,.19,M('#FF5C97'))
    elif who=='rain':
        ball(0,.16,3.72,1.14,ha,(1.0,.94,.97))
        for d in(-1,1):tube([(-.1,-.9,4.42),(-.1+d*.3,-1.02,4.34),(d*.62,-1.02,4.16),(d*.88,-.86,3.86)],ha,.15,[.7,1.1,1,.3])
    elif who=='health':
        curls(ha);ball(0,.16,3.72,1.14,ha,(1.02,.95,.98))
        for k in range(7):x=-.72+k*.24;tube([(x*.55,-.62,4.66),(x*.85,-1.0,4.5),(x,-1.02,4.2),(x*1.06,-.98,4.06)],ha,.145,[.6,1.1,1.05,.45])
    else:curls(ha);ball(0,.16,3.72,1.14,ha,(1.02,.95,.98));bangs(ha)
    # 머리에 쓴 것
    if who=='ok':
        for k in range(5):a=k*2*pi/5+.3;ball(.74+.15*math.cos(a),-.95,4.38+.15*math.sin(a),.095,pk,(1,.55,1))
        ball(.74,-1.0,4.38,.1,M('#FFD23F'),(1,.6,1))
    if who=='lotto':
        for d in(-1,1):box(d*.42,-.98,4.55,.7,.14,.46,mat('#2B1F45',.06,coat=1),.14,6,(-.45,0,-d*.15));box(d*.42-.14,-1.08,4.6,.09,.02,.26,mat('#B7A4F0',.2,emit=.4),.01,2,(-.45,.3,0))
        capped([(-.1,-1.04,4.58),(.1,-1.04,4.58)],mat('#2B1F45',.1,coat=1),.05)
    if who=='drama':
        for x,a in((-.72,-.4),(0,0),(.72,.4)):
            z=4.72-.28*abs(x)/.72;r=mat('#FF8FB5',.45);o=tube([(x-.32*math.cos(a),-.72,z+.32*math.sin(a)),(x+.32*math.cos(a),-.72,z-.32*math.sin(a))],r,.2);
            for k in(-.2,-.07,.07,.2):lathe([(.18,-.025),(.225,-.02),(.225,.02),(.18,.025)],M('#E85F92'),loc=(x+k*math.cos(a),-.72,z-k*math.sin(a)),rot=(0,pi/2+a,0),seg=24)
    if who=='rain':
        h=ball(0,.18,3.72,1.42,tm,(1.02,.95,1.02),seg=64,f=lambda v:v);k=ball(0,-1.5,3.52,1.16,tm,(.98,1.5,1.0),seg=48);q=h.modifiers.new('b','BOOLEAN');q.object=k;q.operation='DIFFERENCE';q.solver='EXACT';k.hide_render=True;mod(h,'SOLIDIFY',thickness=.1,offset=1)
        tube([(1.0*math.cos(a),-.93+.28*abs(math.sin(a))**2*.0-.06,3.55+1.04*math.sin(a)) for a in(2*pi*i/20 for i in range(20))],tm,.1,cyc=True)
        for x,z in((-1.1,4.6),(.95,4.75),(1.45,3.9),(-1.42,3.7)):ball(x,-.75 if abs(x)<1.2 else -.35,z,.085,mat('#8FD6FF',.05,coat=1),(1,.7,1.25))
    if who=='diet':
        b=M('#FF5C97',.5);o=lathe([(1.15,-.15),(1.2,-.13),(1.22,0),(1.2,.13),(1.15,.15)],mat('#FF5C97',.6,sheen=.4),.99,.95,loc=(0,.12,4.2),rot=(.2,0,0));lathe([(1.2,-.035),(1.235,-.03),(1.235,.03),(1.2,.035)],mat('#FFFFFF',.6),.99,.95,loc=(0,.12,4.2),rot=(.2,0,0));ball(-.98,-.72,4.0,.08,mat('#8FD6FF',.05,coat=1),(.9,.7,1.3))
    if who=='health':
        r=M('#D63B3B',.2);
        for d in(-1,1):P=oval(d*.42,3.5,.34,.33,n=28);tube([(a,-1.3+.06*abs(a),b) for a,b in P],r,.042,cyc=True);capped([(d*.76,-1.25,3.55),(d*1.08,-.3,3.56)],r,.035)
        capped([(-.08,-1.31,3.54),(.08,-1.31,3.54)],r,.04)
    if who=='fruit':
        st=mat('#F4D27A',.6,0,.15,bump=.35,bs=12);lathe([(.5,.08),(1.0,.1),(1.55,.0),(1.72,-.08),(1.7,-.02),(1.5,.08),(1.0,.2),(.9,.5),(.82,.85),(.6,1.02),(.05,1.06)],st,1,.92,loc=(0,.1,4.42),rot=(-.12,0,0));lathe([(1.0,.19),(1.03,.2),(.96,.42),(.92,.43)],M('#F04452',.5),1,.92,loc=(0,.1,4.42),rot=(-.12,0,0));ball(.62,-.72,4.78,.16,M('#F0303C',.15));ball(.7,-.78,4.97,.1,M('#5CC14F'),(1.3,.5,.6))
    if who=='boss':
        for x,a in((-.3,-.5),(.25,.5)):tube([(x,-.2,4.95),(x+a*.3,-.25,5.25),(x+a*.9,-.25,5.2)],ha,.05,[1,1,.2])
    # 몸
    L=[(.25,2.72),(.36,2.66),(.5,2.5),(.56,2.25),(.6,1.95),(.72,1.55),(.88,1.1),(1.0,.78),(1.02,.72),(.94,.72),(.5,.9)];pant=who in('drama','diet')
    if pant:
        L=[(.25,2.72),(.36,2.66),(.56,2.5),(.68,2.2),(.74,1.8),(.76,1.45),(.72,1.28),(.6,1.24),(.3,1.24)];pc=mat('#FFA3C4' if who=='drama' else '#4B3AA8',.6,sheen=.3)
        ball(0,0,1.3,.66,pc,(1.02,.84,.5))
        for d in(-1,1):lathe([(.22,.28),(.34,.28),(.36,.5),(.37,.9),(.36,1.3)],pc,1,.95,loc=(d*.36,0,0));who=='diet' and tube([(d*.72,-.1,1.25),(d*.73,-.1,.8),(d*.7,-.1,.32)],wh,.045)
    lathe(L,tm,1,.82,wave=(lambda a,q:.035*q**2*math.sin(a*11)) if who not in('drama','diet','rain','boss') else None);lathe([(.2,2.85),(.24,2.72),(.27,2.6)],s,1,.9)
    bd=lathe([(r*1.03+.01,z) for r,z in L[:8]],None,1,.84);bt=bvh(bd);bpy.data.objects.remove(bd);y=lambda x,z:(hit(bt,x,z) or Vector((0,-.5,0))).y
    collar=lambda m:[tube([(d*.03,-.52,2.56),(d*.2,-.5,2.66),(d*.36,-.3,2.74),(d*.34,.1,2.78)],m,.085,[.9,1.2,1,.8]) for d in(-1,1)]
    if who in('ok','fruit'):
        collar(cr if who=='ok' else tm);ap=[(-.3,2.42),(.3,2.42),(.34,1.98),(.56,1.8),(.72,1.1),(.6,.9),(0,.84),(-.6,.9),(-.72,1.1),(-.56,1.8),(-.34,1.98)];am=cr if who=='ok' else mat('#FFE9B8',.7,sheen=.3);patch(bt,dens(ap),am,0,.05)
        for i in range(19):x=-.74+1.48*i/18;z=.9+.24*abs(i/9-1)**2.2;ball(x,y(x,max(z,.86))-.03,z,.075,am,(1,.6,1.1),seg=18)
        stroke(bt,[(-.5,1.94),(-.25,1.9),(0,1.89),(.25,1.9),(.5,1.94)],mat('#FFD9A0',.7),.06,None,.05)
        if who=='ok':patch(bt,heart(0,1.42,.27),pk,.05,.09)
        else:patch(bt,oval(0,1.4,.25,.24),M('#FF9A2E'),.05,.1);ball(.07,y(0,1.66)-.12,1.68,.1,M('#4DB84A'),(1.4,.5,.6))
        for d in(-1,1):tube([(d*.27,-.56,2.4),(d*.31,-.46,2.62),(d*.3,-.2,2.78)],am,.07)
    if who=='boss':
        patch(bt,dens([(-.24,2.62),(.24,2.62),(0,1.95)]),wh,.0,.03)
        for d in(-1,1):patch(bt,dens([(d*.2,2.66),(d*.4,2.6),(d*.34,2.2),(d*.02,1.82)]),mat('#5A72AE',.5),.02,.05)
        for z in(1.62,1.38):ball(0,y(0,z)-.03,z,.055,M('#2B2730'),(1,.5,1))
        stroke(bt,[(-.2,2.6),(-.05,2.2),(.24,1.95)],mat('#3D8BFF',.5),.035,None,.06);box(.3,y(.3,1.7)-.1,1.7,.34,.04,.42,wh,.03,rot=(0,.1,0));ball(.3,y(.3,1.7)-.13,1.78,.09,mat('#FFC7A0',.5),(1,.3,1));box(.3,y(.3,1.7)-.13,1.58,.22,.02,.05,mat('#3D8BFF',.5),.01)
    if who=='lotto':
        collar(tm)
        for x,z in((-.4,2.0),(.38,2.1),(0,1.75),(-.55,1.35),(.5,1.45),(.05,1.15),(-.25,.98),(.6,.98)):flower(bt,x,z,.17,'#FFFFFF','#F04452')
        for i in range(-4,5):x=i*.085;z=2.3+.02*i*i;ball(x,y(x,z)-.06,z,.06,mat('#FFD23F',.2,metal=.6),seg=16)
        ball(0,y(0,2.18)-.1,2.17,.12,mat('#FFD23F',.15,metal=.6),(1,.5,1))
    if who=='drama':
        collar(mat('#FFD3E1',.6));
        for x,z in((-.35,2.1),(.38,1.95),(-.3,1.6),(.3,1.5)):patch(bt,starpts(x,z,.1),wh,.01,.02)
        for z in(2.25,1.95,1.65):ball(0,y(0,z)-.03,z,.05,wh,(1,.5,1),seg=16)
    if who=='rain':
        stroke(bt,[(0,2.6),(0,1.9),(0,1.3),(0,.85)],mat('#E0A800',.4),.022)
        for z in(2.2,1.8,1.4,1.0):ball(.13,y(.13,z)-.03,z,.07,M('#FFFFFF'),(1,.5,1),seg=18)
        for d in(-1,1):stroke(bt,[(d*.35,1.3),(d*.5,1.26),(d*.65,1.3)],mat('#E0A800',.4),.04)
    if who=='diet':
        stroke(bt,[(0,2.6),(0,2.1),(0,1.6),(0,1.3)],wh,.035);ball(0,y(0,2.3)-.06,2.3,.07,M('#FFD23F'))
        for d in(-1,1):tube([(d*.05,-.5,2.5),(d*.22,-.46,2.72),(d*.3,-.1,2.85)],wh,.07)
    if who=='guest':
        for i in range(-6,7):x=i*.075;z=2.24+.0105*i*i;ball(x,y(x,z)-.06,z,.062,mat('#FFF8EA',.12,coat=1),seg=16)
        patch(bt,starpts(-.33,1.95,.12),mat('#FFD23F',.2,metal=.5),.02,.05);stroke(bt,[(-.85,.98),(-.4,.93),(0,.92),(.4,.93),(.85,.98)],mat('#E87A9C',.5),.05)
    if who=='health':
        patch(bt,dens([(-.16,2.62),(.16,2.62),(.2,1.8),(.24,.85),(-.24,.85),(-.2,1.8)]),cr,0,.03)
        for d in(-1,1):
            for z in(2.1,1.65,1.2):ball(d*.34,y(d*.34,z)-.03,z,.055,cr,(1,.5,1),seg=16)
    for d in(-1,1):
        if not pant:capped([(d*.36,-.02,.95),(d*.37,-.03,.6),(d*.37,-.05,.25)],s,.135,[1,.95,.85])
        if who=='rain':lathe([(.1,.12),(.26,.12),(.25,.4),(.27,.62),(.2,.64)],M(shoe,.2),loc=(d*.38,-.03,0));ball(d*.39,-.2,.17,.3,M(shoe,.2),(.85,1.25,.55))
        else:ball(d*.4,-.16,.14,.3,mat(shoe,.3 if who in('boss','guest') else .5,coat=.8 if who in('boss','guest') else 0,sheen=.3),(.82,1.25,.55))
        if who in('ok','drama'):ball(d*.4,-.4,.24,.1,cr,(1.2,.8,.9))
    # 팔
    def arm(p,q,bare=s):capped(p,tm,.19,[1,1,.95,.9]);capped([p[-1],tuple((a+b)/2 for a,b in zip(p[-1],q)),q],bare,.13)
    hip=lambda d:(arm([(d*.5,0,2.38),(d*.9,-.05,2.1),(d*.98,-.16,1.72),(d*.78,-.42,1.5)],(d*.66,-.55,1.48)),hand(d*.62,-.64,1.48,s,-d,.2 if d>0 else pi-.2))
    if mood=='sus':
        arm([(.5,0,2.38),(.85,-.2,2.0),(.6,-.72,1.78),(.15,-.86,1.8)],(-.1,-.88,1.84));hand(-.2,-.9,1.86,s,1,2.6);arm([(-.5,0,2.38),(-.88,-.2,1.98),(-.6,-.78,1.62),(-.1,-.98,1.62)],(.18,-1.0,1.66));hand(.28,-1.0,1.7,s,-1,.5);return
    hip(1)
    if an:
        arm([(-.5,0,2.38),(-.95,-.2,2.15),(-1.25,-.55,2.25),(-1.45,-.75,2.4)],(-1.58,-.85,2.48));ball(-1.68,-.9,2.53,.17,s,(1,.75,1));tube([(-1.72,-.95,2.58),(-1.9,-1.0,2.66),(-2.08,-1.05,2.72)],s,.07);ball(-2.08,-1.05,2.72,.07,s,seg=18)
        for k in range(3):ball(-1.68+.02*k,-1.03,2.44-.085*k+.05,.065,s,seg=16)
        return
    low=mood=='happy' and who=='boss'
    if low:arm([(-.5,0,2.38),(-.92,-.05,2.05),(-1.1,-.15,1.65),(-1.15,-.3,1.4)],(-1.16,-.35,1.28));hx,hz=-1.16,1.18
    else:arm([(-.5,0,2.38),(-.9,-.08,2.18),(-1.16,-.25,2.3),(-1.2,-.34,2.56)],(-1.22,-.38,2.76));hx,hz=-1.23,2.9
    hand(hx,-.4,hz,s,1,-pi/2 if low else pi/2)
    if mood=='give':
        r=(0,-.14,0);p=mat('#FFFDF6',.6);box(-1.62,-.52,3.12,.9,.08,.58,p,.03,rot=r);[capped([a,b],mat('#E0C79C',.7),.016) for a,b in(((-2.0,-.57,3.31),(-1.64,-.58,3.1)),((-1.64,-.58,3.1),(-1.18,-.57,3.42)))];ball(-1.63,-.59,3.1,.1,M('#F04452'),(1,.5,1))
    elif mood=='look':
        g=mat('#FFC93A',.15,metal=.5);tube([(-1.23,-.6,2.85),(-1.1,-.95,3.12)],mat('#7A4A2A',.4),.075);c=(-.82,-1.25,3.45);tube([(c[0]+.4*math.cos(a),c[1],c[2]+.4*math.sin(a)) for a in(2*pi*i/24 for i in range(24))],g,.065,cyc=True);ball(*c,.38,mat('#DFF4FF',.02,coat=1,alpha=.1),(1,.12,1))
    elif who=='boss':
        b=mat('#8A5A3B',.35,coat=.4);box(-1.2,-.42,.62,1.02,.34,.76,b,.09);tube([(-1.45,-.42,.98),(-1.42,-.42,1.2),(-1.0,-.42,1.2),(-.96,-.42,.98)],b,.05);box(-1.2,-.61,.72,.24,.04,.18,mat('#FFC93A',.2,metal=.6),.03)
    elif who=='lotto':
        r=(0,-.15,0);b=box(-1.55,-.6,3.32,1.15,.07,.78,mat('#FFFFFF',.5),.04,rot=r);q=bvh(b);c=math.cos(.15);at=lambda a,b:(-1.55+a*c-b*.15,3.32+a*.15+b*c);patch(q,dens([at(-.53,.35),at(.53,.35),at(.53,.14),at(-.53,.14)]),M('#F0303C'),.005,.015)
        for i,k in enumerate(('#FFD23F','#3182F6','#F04452','#2FB894')):ball(at(-.38+i*.25,-.1)[0],-.66,at(-.38+i*.25,-.1)[1],.1,M(k),(1,.4,1))
    elif who=='drama':
        m=mat('#FFFFFF',.8,sheen=.5);random.seed(3);[ball(-1.25+random.uniform(-.22,.22),-.6+random.uniform(-.1,.1),3.2+random.uniform(-.12,.3),random.uniform(.12,.2),m,(1,.6,1.2),(random.random(),random.random(),0),14) for i in range(9)]
    elif who=='rain':
        g=mat('#4DB85C',.25,coat=.6);tube([(-1.23,-.6,2.6),(-1.26,-.62,3.1),(-1.35,-.6,3.45)],mat('#3A8F49',.5),.055);o=ball(-1.5,-.62,3.95,.62,g,(1,.16,.95),(0,-.2,0),f=lambda v:(v.x,v.y-.25*v.x*v.x,v.z-.35*math.exp(-v.x**2*14)*(v.z<0)*-1));b=bvh(o)
        for k in(-.34,0,.34):stroke(b,[(-1.42+k*.1,3.5),(-1.5+k*.7,3.9),(-1.55+k*1.1,4.3)],mat('#9AD88F',.5),.022,None,.01)
        ball(-1.72,-.85,3.85,.08,mat('#BDE8FF',.05,coat=1))
    elif who=='diet':
        m=M('#35B6DC',.25);capped([(-1.6,-.5,2.92),(-.86,-.5,2.92)],mat('#DDE5EC',.2,metal=.6),.07)
        for d in(-1,1):lathe([(.05,-.14),(.3,-.14),(.34,-.09),(.34,.09),(.3,.14),(.05,.14)],m,loc=(-1.23+d*.46,-.5,2.92),rot=(0,pi/2,0),seg=36)
    elif who=='guest':
        lathe([(.2,-.06),(.6,-.03),(.72,.05),(.68,.06),(.55,.02),(.1,0)],mat('#FFFFFF',.12,coat=1),1,.6,loc=(-1.35,-.5,3.12))
        for x,yy,c in((-1.62,-.55,'#F0303C'),(-1.34,-.68,'#FFC42E'),(-1.06,-.52,'#7ACB5A'),(-1.42,-.35,'#FF8A2B')):ball(x,yy,3.33,.2,M(c,.2))
    elif who=='health':
        import foods;st=mat('#BFE28F',.4,coat=.3);capped([(-1.24,-.6,2.75),(-1.26,-.6,3.25)],st,.14);g=mat('#3FA84C',.55,bump=.8,bs=4);random.seed(3)
        for x,z,r in((-1.58,3.5,.3),(-.96,3.5,.3),(-1.27,3.75,.38)):
            ball(x,-.6,z,r,g)
            for k in range(14):a,b=random.uniform(0,6.3),random.uniform(-.3,1.4);ball(x+math.cos(a)*math.cos(b)*r,-.6-abs(math.sin(a))*math.cos(b)*r,z+math.sin(b)*r*.9,r*.3,g,seg=12)
    elif who=='fruit':
        ball(-1.3,-.6,3.3,.4,M('#F0303C',.15),(1.05,1,.97),f=lambda v:(v.x,v.y,v.z-.26*math.exp(-(v.x**2+v.y**2)*8)*(v.z>0)));tube([(-1.3,-.6,3.55),(-1.28,-.6,3.7),(-1.24,-.6,3.82)],mat('#7A4A2A',.6),.03);ball(-1.1,-.62,3.78,.15,M('#5CC14F'),(1.3,.45,.6),(0,-.4,0))
def gran(pose):
    s=sk();w=mat('#E9E9F2',.38,coat=.3);t=head(.96,.97);v=mat('#E8557A',.5,sheen=.4);lv=mat('#BFA0EA',.6,sheen=.3)
    for d in(-1,1):
        ball(d*1.07,.08,3.47,.19,s,(.6,.8,1.1));smileeye(t,d*.4,3.5,1);blush(t,d*.7,3.12,1.05);stroke(t,[(d*.25,3.98),(d*.42,4.03),(d*.6,3.95)],mat('#C9C9D6',.5),.045,[.7,1.1,.4],.02)
        for z,l in((3.56,.13),(3.47,.11)):stroke(t,[(d*.78,z),(d*(.78+l),z+(.05 if z>3.5 else -.04))],mat('#E8A987',.6),.014)
        stroke(t,[(d*.38,3.16),(d*.47,3.03),(d*.43,2.88)],mat('#E8A987',.6),.016,[.4,1,.4])
        g=mat('#E0A12B',.15,metal=.5);P=oval(d*.4,3.42,.33,.31,n=28);tube([(a,-1.3+.06*abs(a),b) for a,b in P],g,.036,cyc=True);capped([(d*.73,-1.25,3.48),(d*1.05,-.3,3.5)],g,.03)
    capped([(-.07,-1.31,3.46),(.07,-1.31,3.46)],g,.034);ball(0,hit(t,0,3.24).y-.005,3.22,.1,mat('#FFC3A2',.42,sss=.25),(1.15,.8,.85));mouth(t,'laugh',3.0)
    ball(0,.16,3.74,1.15,w,(1.0,.95,.98))
    for d in(-1,1):
        for k in range(6):tube([(d*.02,-.62+.04*k,4.72),(d*(.3+k*.07),-.95+.08*k,4.56+.03*k),(d*(.74+k*.04),-.85+.1*k,4.24+.07*k),(d*(1.06+.015*k),-.45+.12*k,3.9+.05*k),(d*1.08,0+.1*k,3.6)],w,.115,[.5,1,1.05,1,.5])
    ball(0,.15,4.98,.42,w,(1.1,1,.85));[tube([(-.4+.03*k,-.1-.1*k,4.84+.1*k),(0,-.3-.02*k,4.9+.12*k),(.4-.03*k,-.1-.1*k,4.84+.1*k)],w,.075) for k in range(3)]
    capped([(-.85,-.2,5.12),(.75,-.2,4.9)],M('#35B59A',.2),.055);ball(-.88,-.2,5.13,.13,M('#F0303C',.15))
    L=[(.25,2.72),(.4,2.66),(.62,2.5),(.78,2.15),(.84,1.7),(.84,1.2),(.78,.98),(.6,.92),(.3,.92)];lathe(L,v,1,.84);bd=lathe([(r*1.02+.01,z) for r,z in L[:7]],None,1,.85);bt=bvh(bd);bpy.data.objects.remove(bd);ln=mat('#C63B60',.6)
    for a in range(-7,8):
        for q in(1,-1):
            P=[(a*.25+q*(z-1.8)*.55,z) for z in(2.45,2.1,1.75,1.4,1.05)];P=[p for p in P if hit(bt,*p)]
            if len(P)>2:stroke(bt,P,ln,.014)
    patch(bt,dens([(-.09,2.6),(.09,2.6),(.1,1.0),(-.1,1.0)]),mat('#FFE9C9',.7,sheen=.4),.01,.05)
    for z in(2.3,1.85,1.4):ball(0,hit(bt,0,z).y-.09,z,.075,M('#FFC93A',.2),(1,.5,1))
    tube([(-.4,-.1,2.7),(-.3,-.42,2.66),(0,-.55,2.6),(.3,-.42,2.66),(.4,-.1,2.7)],mat('#FFE9C9',.7,sheen=.5),.11);pc=mat('#8E5BD0',.6,sheen=.3)
    for d in(-1,1):
        q=lathe([(.22,.3),(.38,.28),(.47,.45),(.46,.75),(.42,1.1)],pc,1,.95,loc=(d*.4,0,0));b=bvh(q)
        for x,z in((.28,.85),(.55,.7),(.34,.48)):flower(b,d*x,z,.1,'#FFB7D0')
        ball(d*.42,-.16,.14,.3,M('#FFFFFF',.35),(.82,1.25,.55));flower(bvh(ball(d*.42,-.36,.22,.17,M('#FFFFFF',.35))),d*.42,.24,.09,'#FF8FB0')
    def arm(p,q):capped(p,lv,.18,[1,1,.95,.9]);capped([p[-1],tuple((a+b)/2 for a,b in zip(p[-1],q)),q],s,.13)
    if pose=='wave':arm([(.55,0,2.36),(.98,-.05,2.15),(1.2,-.2,2.35),(1.25,-.3,2.6)],(1.27,-.34,2.76));hand(1.28,-.36,2.9,s,-1,pi/2)
    else:arm([(.55,0,2.38),(.95,-.05,2.1),(.95,-.3,1.72),(.55,-.7,1.58)],(.35,-.85,1.56));hand(.25,-.88,1.56,s,-1,pi-.2)
    if pose=='wave':arm([(-.55,0,2.38),(-.98,-.05,2.1),(-1.05,-.15,1.72),(-.95,-.3,1.5)],(-.9,-.35,1.38));hand(-.88,-.38,1.28,s,1,-pi/2)
    elif pose=='hold':arm([(-.55,0,2.38),(-.98,-.1,2.1),(-1.15,-.35,1.7),(-1.15,-.6,1.45)],(-1.15,-.75,1.38));hand(-1.15,-.85,1.36,s,1,pi)
    else:
        b=mat('#FF8FB0',.5,sheen=.3);o=ball(-1.25,-.55,1.2,.82,b,(1,.85,.82),f=lambda v:(v.x,v.y,v.z+.16*math.exp(-(v.x**2+v.y**2)*5)*(v.z>0)));q=bvh(o)
        for x,z in((-1.65,1.4),(-1.2,1.0),(-.9,1.45),(-1.6,.85),(-.85,.95)):patch(q,starpts(x,z,.14),mat('#FFFFFF',.5),.006,.02)
        k=M('#FF6F97',.45);ball(-1.25,-.55,1.98,.2,k)
        for d in(-1,1):tube([(-1.25,-.55,1.98),(-1.25+d*.3,-.58,2.2),(-1.25+d*.58,-.55,2.3)],k,.17,[.6,1.2,.3])
        arm([(-.55,0,2.38),(-.95,-.1,2.3),(-1.15,-.35,2.25),(-1.22,-.5,2.22)],(-1.24,-.62,2.18));hand(-1.25,-.72,2.14,s,1,-pi/2)
def dad(pose):
    s=sk();h=mat('#2E2A30',.35,coat=.4);t=head(.97,1.0);p,o=pose=='push',pose=='ouch';wh=mat('#FFFFFF',.7,sheen=.3)
    for d in(-1,1):
        ball(d*1.1,.08,3.47,.2,s,(.6,.8,1.1))
        if p or o:shuteye(t,d*.4,3.48,1.15);brow(t,d*.42,3.86,.5,1.1,'#2E2A30',.075)
        else:eye(t,d*.4,3.48,1.08,(.06,0),'#4A2E20');brow(t,d*.43,4.0,.05,1.15,'#2E2A30',.08)
        blush(t,d*.72,3.16,.95)
    st=blush(t,0,2.95,2.9,'#6E6C7C');ball(0,hit(t,0,3.22).y-.02,3.22,.15,mat('#FFB894',.42,sss=.25),(1.15,.85,.9))
    mouth(t,'grit' if p else 'shout' if o else 'laugh',2.98);random.seed(1)
    for i in range(26):
        a=random.uniform(-.62,.62);z=2.62+random.uniform(0,.4)+abs(a)*.25
        if abs(a)<.34 and z>2.72:continue
        q=hit(t,a,z);q and ball(a,q.y-.003,z,.014,mat('#4A4652',.6),seg=8)
    c=ball(0,.14,3.78,1.14,h,(1.0,.96,.96));
    for x in range(-4,5):tube([(x*.16,-.5,4.76-.02*abs(x)),(x*.2,-.9,4.56-.03*abs(x)),(x*.225,-1.0,4.28-.035*abs(x))],h,.135,[.8,1.1,.4])
    for d in(-1,1):tube([(d*.9,-.55,4.3),(d*1.03,-.45,3.95),(d*1.04,-.35,3.65)],h,.13,[1,1,.5])
    for x,a in((-.22,-.5),(0,.05),(.2,.55)):tube([(x,-.1,4.8),(x+a*.25,-.15,5.1),(x+a*.9,-.15,5.35)],h,.055,[1.1,1,.2])
    if p:lathe([(1.14,-.13),(1.2,-.11),(1.21,0),(1.19,.11),(1.13,.13)],mat('#F04452',.6,sheen=.3),1.0,.96,loc=(0,.12,4.18),rot=(.2,0,0))
    if p or o:[ball(x,-.5,z,.09,mat('#8FD6FF',.05,coat=1),(.9,.7,1.3)) for x,z in((-1.35,4.35),(-1.5,3.9))]
    lathe([(.25,2.85),(.28,2.72),(.32,2.55)],s,1,.9);B=[(.3,2.72),(.44,2.66),(.66,2.45),(.85,2.05),(.98,1.65),(.96,1.3),(.82,1.12),(.5,1.08)];lathe(B,wh,1,.9);bd=lathe([(r*1.015+.005,z) for r,z in B],None,1,.91);bt=bvh(bd);bpy.data.objects.remove(bd)
    patch(bt,dens([(-.34,2.72),(.34,2.72),(.28,2.42),(0,2.28),(-.28,2.42)]),s,.004,.02);stroke(bt,[(-.36,2.68),(-.28,2.4),(0,2.25),(.28,2.4),(.36,2.68)],mat('#E4EAF0',.6),.035)
    sh=mat('#6FB0FF',.6,sheen=.3);ball(0,0,1.12,.84,sh,(1.05,.9,.36))
    for d in(-1,1):
        q=lathe([(.3,.72),(.47,.7),(.48,.95),(.46,1.25)],sh,1,1,loc=(d*.42,0,0));b=bvh(q)
        for x in(.15,.38,.62):stroke(b,[(d*x,1.05),(d*x,.9),(d*x,.74)],mat('#FFFFFF',.6),.035)
        capped([(d*.42,-.02,.9),(d*.43,-.03,.55),(d*.44,-.05,.25)],s,.16,[1,.95,.85]);ball(d*.46,-.16,.12,.32,M('#3E8EDE',.4),(.85,1.3,.45));tube([(d*.24,-.2,.2),(d*.46,-.36,.38),(d*.68,-.2,.2)],M('#FFFFFF',.4),.07)
    A=lambda p:capped(p,s,.165,[1.1,1,.95,.85][:len(p)])
    if p:
        for d,z in((-1,2.1),(1,2.3)):A([(d*.6,-.1,2.35),(.75+d*.1,-.45,z-.1),(1.35,-.55-d*.1,z+.12),(1.72,-.55-d*.1,z+.1)]);hand(1.86,-.55-d*.12,z+.1,s,1,.3)
        return
    A([(-.62,0,2.4),(-1.1,-.05,2.05),(-1.2,-.2,1.65),(-1.1,-.45,1.4)]);hand(-1.1,-.5,1.28,s,1,-pi/2);box(-1.12,-.72,1.1,.24,.16,.8,M('#33384A',.3),.07,rot=(0,.15,0));ball(-1.14,-.82,1.38,.05,M('#F0303C'));[ball(-1.18+.09*i-.02*j,-.82,1.22-.13*j,.032,M('#FFFFFF'),seg=12) for i in range(2) for j in range(3)]
    if o:A([(.62,0,2.4),(1.1,-.1,2.3),(1.35,-.25,2.55),(1.35,-.3,2.9)]);hand(1.36,-.32,3.05,s,-1,pi/2)
    else:A([(.62,0,2.4),(1.05,-.2,2.25),(1.45,-.4,2.4),(1.8,-.5,2.5)]);hand(1.95,-.52,2.54,s,1,.2)
def bro(glad):
    s=sk();g=mat('#55C86A',.5,sheen=.35);g2=mat('#37A050',.5,sheen=.3);o=M('#FFAE2B',.4)
    L=[(.3,.1),(.8,.12),(.98,.35),(.98,.85),(.8,1.25),(.5,1.5)];lathe(L,g,1,.85);bd=bvh(lathe([(r*1.0,z) for r,z in L],g,1,.86));patch(bd,dens(oval(0,.68,.52,.5,n=12)),mat('#DDF7B5',.6,sheen=.3),.005,.05)
    for z in(.9,.68,.46):stroke(bd,[(-.38,z),(0,z-.03),(.38,z)],mat('#B6DC88',.6),.02,None,.05)
    for d in(-1,1):ball(d*.45,-.35,.14,.34,g2,(1,1.3,.55));[ball(d*.45+k*.14,-.76,.12,.07,mat('#FFF7E0',.4),seg=14) for k in(-1,0,1)]
    tube([(-.7,.3,.45),(-1.3,.35,.35),(-1.75,.3,.6),(-1.9,.25,1.05)],g,.36,[1.1,.9,.6,.1])
    for x,z in((-1.15,.8),(-1.5,.85),(-1.78,1.1)):lathe([(.02,.2),(.1,.02),(.12,-.05)],o,1,.6,loc=(x,.3,z),rot=(0,-.5,0),seg=20)
    capped([(-.72,-.1,1.2),(-1.05,-.2,.95),(-1.05,-.45,.7)],g,.2);ball(-1.05,-.52,.6,.18,s)
    hz=2.35;h=ball(0,0,hz,1.24,g,(1.02,.95,.96),seg=56)
    def f(v):q=math.exp(-((abs(v.x)-.5)**2*6+(v.z+.35)**2*7)) if v.y<0 else 0;return(v.x*(1+.06*q),v.y*(1+.1*q),v.z)
    fc=ball(.08,-.34,hz-.12,.95,s,(1.03,.95,.92),seg=60,f=f);t=bvh(fc)
    tube([(.08+1.0*math.cos(a),-.72+.1*math.cos(a)**2,hz-.1+.9*math.sin(a)) for a in(2*pi*i/22 for i in range(22))],g,.12,cyc=True)
    for x,a in((-.62,-.55),(0,0),(.62,.55)):lathe([(.02,.42),(.12,.2),(.2,-.02),(.22,-.1)],o,1,.7,loc=(x,0,hz+1.17-.28*abs(x)),rot=(0,a,0),seg=28)
    for d in(-1,1):
        e=ball(d*.55,-.62,hz+.98,.24,M('#FFFFFF',.15));patch(bvh(e),oval(d*.55+.04,hz+.97,.1,.12),mat('#1B0F0C',.12,coat=1),.004,.02);x=.14+d*.38
        if glad:e=ball(x,hit(t,x,hz-.12).y+.1,hz-.12,.24,mat('#FFFFFF',.15,coat=1),(.95,.6,1.05));patch(bvh(e),starpts(x,hz-.12,.225),M('#FFC21F',.15,emit=.25),.006,.05)
        else:eye(t,x,hz-.13,1.12,(.03,0),'#5A3520')
        blush(t,.1+d*.64,hz-.45,1)
    ball(.14,hit(t,.14,hz-.36).y,hz-.36,.07,mat('#FFC3A2',.42,sss=.25));mouth(t,'big' if glad else 'laugh',hz-.52,.14);ha=mat('#3B2A24',.4)
    for k in range(6):x=-.55+k*.25;tube([(x*.5,-.75,hz+.72),(x*.85+.05,-1.2,hz+.52),(x+.08,-1.24,hz+.28)],ha,.15,[.8,1.1,.25])
    for x,z,r in((-.34,hz-.72,.07),(-.2,hz-.8,.045),(.56,hz-.68,.05)):q=hit(t,x,z);q and ball(x,q.y,z,r,mat('#7A4226',.4),(1.2,.3,.8))
JOBS=[('mom_%s_%s'%(w,m),lambda w=w,m=m:mom(w,m)) for w in LOOK for m in('happy','give','look','sus','angry')]+[('gran_'+p,lambda p=p:gran(p)) for p in('bag','hold','wave')]+[('dad_'+p,lambda p=p:dad(p)) for p in('snack','push','ouch')]+[('bro_0',lambda:bro(0)),('bro_1',lambda:bro(1))]
if __name__=='__main__':
    t0=time.time();os.makedirs('/tmp/fm',exist_ok=True);i,n=map(int,sys.argv[1:3]);px=float(sys.argv[4]);sel=sys.argv[3]
    J=[j for j in JOBS if sel=='all' or j[0] in sel.split(',')][i::n]
    for k,f in J:
        try:
            reset();kit._m.clear();f();W,HH,cx,cz=(4.6,5.9,-.1,2.7) if k[0]!='b' else(4.4,4.2,-.2,1.95);render(f'/tmp/fm/{k}.png',round(W*30*px),round(HH*30*px),cx,cz,W,samples=int(sys.argv[5]),tilt=.1,world=.55)
        except Exception as e:
            import traceback;traceback.print_exc()
    print('sec',time.time()-t0,len(J))
