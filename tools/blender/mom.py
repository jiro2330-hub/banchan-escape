from kit import *
SK='#FFD6B8';HA='#6B3D2A'
def blush(t,x,z,s=1,col='#FF7F7A'):
    o=patch(t,oval(x,z,.25*s,.17*s),None,.003,.004);m=bpy.data.materials.new('bl');m.use_nodes=True;n=m.node_tree;b=next(q for q in n.nodes if q.type=='BSDF_PRINCIPLED');b.inputs['Base Color'].default_value=hexc(col);b.inputs['Roughness'].default_value=.6
    a=o.data.color_attributes.new('A','FLOAT_COLOR','POINT')
    for v in o.data.vertices:
        q=min(1,math.hypot((v.co.x-x)/(.25*s),(v.co.z-z)/(.17*s)));g=.62*(1-q*q)**1.2 if q<1 else 0;a.data[v.index].color=(g,g,g,1)
    c=n.nodes.new('ShaderNodeVertexColor');c.layer_name='A';n.links.new(c.outputs['Color'],b.inputs['Alpha']);o.data.materials.append(m)
def eye(t,x,z,s=1,look=(0,0),iris='#7A4526'):
    e=ball(x,hit(t,x,z).y+.10*s,z,.235*s,mat('#FFFFFF',.15,coat=1),(.86,.62,1.08));b=bvh(e);lx,lz=look
    patch(b,oval(x+lx,z+lz-.01*s,.155*s,.178*s),mat(iris,.2,coat=1),.004,.006);patch(b,oval(x+lx,z+lz-.055*s,.105*s,.09*s),mat('#B5713C',.25),.011,.004);patch(b,oval(x+lx,z+lz-.005*s,.088*s,.105*s),mat('#1B0F0C',.12,coat=1),.016,.006)
    patch(b,oval(x+lx-.055*s,z+lz+.075*s,.047*s,.055*s),mat('#FFFFFF',.2,emit=1.2),.026,.006);patch(b,oval(x+lx+.06*s,z+lz-.075*s,.024*s,.026*s),mat('#FFFFFF',.2,emit=1),.026,.006)
    d=1 if x>0 else -1;L=[(x-d*.19*s,z+.11*s),(x-d*.1*s,z+.235*s),(x+d*.06*s,z+.262*s),(x+d*.19*s,z+.16*s),(x+d*.255*s,z+.17*s)]
    tube([(a,hit(t,a,min(c,z+.2*s)).y-.07*s,c) for a,c in L],mat('#3A1D14',.4),.026*s,[.5,1.1,1.3,1.2,.25])
def mom(ox=0,mood='happy',clay=0):
    K=dict(bump=.25,bs=5) if clay else {};R=.62 if clay else .4
    sk=mat(SK,.55 if clay else .42,sss=.0 if clay else .25,**K);ha=mat(HA,.6 if clay else .36,**K);gr=mat('#2FB894',.7 if clay else .55,sheen=.3,**K);cr=mat('#FFF3DC',.75,sheen=.3,**K);pk=mat('#FF6F91',.45,coat=.3)
    # 머리
    def f(v):
        x,y,z=v;q=math.exp(-((abs(x)-.55)**2*6+(z+.38)**2*7)) if y<0 else 0;w=1+.05*math.exp(-(z+.3)**2*5);b=1+.07*math.exp(-(z+.55)**2*6);return(x*w*b*(1+q*.05),y*(1+q*.09),z*(.95 if z<0 else 1))
    hd=ball(0,0,3.55,1.1,sk,(.98,.95,.98),seg=72,f=f);t=bvh(hd)
    for d in(-1,1):
        ball(d*1.1,.08,3.47,.19,sk,(.6,.8,1.1));eye(t,d*.41,3.5,1.12,(-d*.0,0))
        stroke(t,[(d*.24,3.99),(d*.42,4.07),(d*.62,3.98)],ha,.045,[.7,1.15,.35],.02);blush(t,d*.7,3.14)
        ball(d*1.13,-.02,3.24,.075,mat('#FFF6E8',.15,coat=1))
    ball(0,hit(t,0,3.24).y-.005,3.24,.085,mat('#FFC3A2',.42,sss=.25),(1.15,.8,.85))
    M=[(.0,3.0)];n=24;top=[(-.27+.54*i/n,3.035-.035*math.sin(pi*i/n)) for i in range(n+1)];bot=[(.27-.54*i/n,3.035-.30*math.sin(pi*i/n)**.8) for i in range(1,n)]
    patch(t,top+bot,mat('#7E1F2E',.4),.004,.008);patch(t,[(-.2+.4*i/n,3.018-.03*math.sin(pi*i/n)) for i in range(n+1)]+[(.2-.4*i/n,3.018-.095*math.sin(pi*i/n)**.5) for i in range(1,n)],mat('#FFFFFF',.2,coat=1),.016,.012);patch(t,oval(0,2.81,.13,.055),mat('#FF7F8C',.35,coat=.5),.014,.02)
    stroke(t,top,mat('#B5483F',.5),.018,None,.008);stroke(t,[top[-1]]+bot+[top[0]],mat('#E8836F',.45),.02,None,.006)
    # 뽀글머리: 크고 작은 컬을 겹쳐요
    random.seed(4);C=[]
    for i in range(170):
        g=pi*(3-5**.5);z=1-2*(i+.5)/170;r=math.sqrt(1-z*z);a=g*i;v=Vector((r*math.cos(a),r*math.sin(a),z))
        if v.y<-.12 and v.z<.50+.12*abs(v.x)and abs(v.x)<.93:continue
        if v.z<-.55:continue
        C.append(v)
    for i,v in enumerate(C):
        s=random.uniform(.25,.35);p=Vector((v.x*1.2,v.y*1.12+.12,v.z*1.16+3.66));
        if v.z>.55:p.z+=.1
        # 컬 하나는 나선 두 바퀴
        n=v.normalized();u=n.cross(Vector((.3,.2,1))).normalized();w=n.cross(u);h=random.choice((-1,1));ph=random.uniform(0,6);pts=[]
        for k in range(15):
            q=k/14;ang=ph+h*q*4.2*pi;rr=s*(1-.82*q);c=p+(u*math.cos(ang)+w*math.sin(ang))*rr+n*(q*s*.62);pts.append(tuple(c))
        tube(pts,ha,s*.34,[.55]+[1]*12+[.9,.6],res=4)
    ball(0,.16,3.72,1.14,ha,(1.02,.95,.98))
    for d in(-1,1):   # 앞머리
        for k,(a,b,c,r) in enumerate(((.2,.52,1.0,.13),(.16,.42,.86,.115),(.12,.31,.7,.1))):tube([(-.12+d*.03,-.62,4.66),(-.12+d*a*1.6,-.93-.03*k,4.6),(d*b*1.25,-1.03-.03*k,4.42-.03*k),(d*c*1.02,-.93-.05*k,4.16+.05*k),(d*(c+.1),-.72-.1*k,3.9+.16*k)],ha,r,[.5,1,1.05,.8,.15])
    # 머리핀
    ball(.72,-.86,4.3,.1,mat('#FFD23F',.3,coat=1),(1,.6,1))
    for k in range(5):a=k*2*pi/5+.3;ball(.72+.15*math.cos(a),-.84,4.3+.15*math.sin(a),.095,pk,(1,.55,1))
    # 몸
    lathe([(.25,2.72),(.36,2.66),(.5,2.5),(.56,2.25),(.6,1.95),(.72,1.55),(.88,1.1),(1.0,.78),(1.02,.72),(.94,.72),(.5,.9)],gr,1,.82,wave=lambda a,q:.035*q**2*math.sin(a*11))
    lathe([(.2,2.85),(.24,2.72),(.27,2.6)],sk,1,.9)
    for d in(-1,1):tube([(d*.03,-.52,2.56),(d*.2,-.5,2.66),(d*.36,-.3,2.74),(d*.34,.1,2.78)],cr,.085,[.9,1.2,1,.8])
    bd=lathe([(.3,2.66),(.53,2.5),(.6,2.25),(.64,1.95),(.76,1.55),(.92,1.1),(1.04,.8)],None,1,.84);bt=bvh(bd);bpy.data.objects.remove(bd)
    ap=[(-.3,2.42),(.3,2.42),(.34,1.98),(.56,1.8),(.72,1.1),(.6,.9),(0,.84),(-.6,.9),(-.72,1.1),(-.56,1.8),(-.34,1.98)]
    def dens(p,n=6):return[(p[i][0]+(p[(i+1)%len(p)][0]-p[i][0])*k/n,p[i][1]+(p[(i+1)%len(p)][1]-p[i][1])*k/n) for i in range(len(p)) for k in range(n)]
    patch(bt,dens(ap),cr,.0,.05)
    hem=[(-.74+1.48*i/18,.9+.24*abs(i/9-1)**2.2) for i in range(19)]
    for x,z in hem:
        h=hit(bt,x,max(z,.86));ball(x,(h.y if h else -.5)-.03,z,.075,cr,(1,.6,1.1),seg=20)
    stroke(bt,[(-.5,1.94),(-.25,1.9),(0,1.89),(.25,1.9),(.5,1.94)],mat('#FFD9A0',.7),.06,None,.05);patch(bt,heart(0,1.42,.27),pk,.05,.09)
    for d in(-1,1):
        tube([(d*.27,-.56,2.4),(d*.31,-.46,2.62),(d*.3,-.2,2.78)],cr,.07)
        capped([(d*.36,-.02,.95),(d*.37,-.03,.6),(d*.37,-.05,.25)],sk,.135,[1,.95,.85]);ball(d*.4,-.16,.14,.3,mat('#FF5A5F',.5,sheen=.4),(.82,1.25,.55));ball(d*.4,-.4,.24,.1,cr,(1.2,.8,.9));
    # 팔
    capped([(.5,0,2.38),(.86,-.05,2.12),(.95,-.16,1.7),(.74,-.42,1.5)],gr,.19,[1,1,.95,.9]);capped([(.74,-.42,1.5),(.68,-.5,1.5),(.6,-.6,1.5)],sk,.13,[1,1,1]);hand(.58,-.66,1.5,sk,-1,.2)
    capped([(-.5,0,2.38),(-.9,-.08,2.18),(-1.16,-.25,2.3),(-1.2,-.34,2.56)],gr,.19,[1,1,.95,.9]);capped([(-1.2,-.34,2.56),(-1.21,-.36,2.66),(-1.22,-.38,2.76)],sk,.13);hand(-1.23,-.4,2.9,sk,1,pi/2)
    # 용돈 봉투
    if mood=='give':
        r=(0,-.14,0);box(-1.62,-.52,3.12,.9,.06,.58,mat('#FFFDF6',.6),.03,rot=r);e=box(-1.62,-.52,3.12,.9,.08,.58,mat('#FFFDF6',.6),.03,rot=r);b=bvh(e);[capped([p,q],mat('#E0C79C',.7),.016) for p,q in(((-2.0,-.57,3.31),(-1.64,-.58,3.1)),((-1.64,-.58,3.1),(-1.18,-.57,3.42)))];ball(-1.63,-.59,3.1,.1,mat('#F04452',.35,coat=.6),(1,.5,1))
def hand(x,y,z,m,d,a):
    ball(x,y,z,.17,m,(1,.72,1.02))
    for k in(-1,0,1):
        q=a+k*.42;tube([(x+math.cos(q)*.08,y,z+math.sin(q)*.08),(x+math.cos(q)*.2,y-.02,z+math.sin(q)*.2),(x+math.cos(q)*.28,y-.05,z+math.sin(q)*.28)],m,.062);ball(x+math.cos(q)*.28,y-.05,z+math.sin(q)*.28,.062,m,seg=20)
    q=a+d*1.35;tube([(x,y-.06,z),(x+math.cos(q)*.13,y-.1,z+math.sin(q)*.13),(x+math.cos(q)*.2,y-.12,z+math.sin(q)*.2)],m,.06);ball(x+math.cos(q)*.2,y-.12,z+math.sin(q)*.2,.06,m,seg=20)
if __name__=='__main__':
    import sys,time;t0=time.time();reset();mom(mood='give',clay=int(sys.argv[2]));render(sys.argv[1],560,720,-.25,2.55,4.3,samples=int(sys.argv[3]));print('sec',time.time()-t0)
