import bpy, bmesh, math, random
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
pi=math.pi
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def hexc(h,a=1):
    h=h.lstrip('#');f=lambda v:(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4);return tuple(f(int(h[i:i+2],16)/255) for i in(0,2,4))+(a,)
_m={};import os;CLAY=os.environ.get('CLAY')
def mat(col,rough=.42,sss=0,coat=0,bump=0,bs=8,emit=0,sheen=0,alpha=1,metal=0):
    if CLAY and not emit and alpha==1:rough=.88;coat=0;sss=.08;sheen=.25;bump=.55;bs=3.2
    k=(col,rough,sss,coat,bump,bs,emit,sheen,alpha,metal)
    if k in _m:
        try:
            _m[k].name;return _m[k]
        except ReferenceError:pass
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED');I=b.inputs
    I['Base Color'].default_value=hexc(col);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal
    if sss:I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=(.25,.1,.06);I['Subsurface Scale'].default_value=.35
    if coat:I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.12
    if sheen:I['Sheen Weight'].default_value=sheen
    if emit:I['Emission Color'].default_value=hexc(col);I['Emission Strength'].default_value=emit
    if alpha<1:I['Transmission Weight'].default_value=1-alpha;I['IOR'].default_value=1.1
    if bump:
        t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=bs;t.inputs['Detail'].default_value=6;p=n.nodes.new('ShaderNodeBump');p.inputs['Strength'].default_value=bump;p.inputs['Distance'].default_value=.05;co=n.nodes.new('ShaderNodeTexCoord');n.links.new(co.outputs['Object'],t.inputs['Vector']);n.links.new(t.outputs['Fac' if 'Fac' in t.outputs else 0],p.inputs['Height']);n.links.new(p.outputs['Normal'],I['Normal'])
    _m[k]=m;return m
def add(me,m,smooth=True,name='o'):
    o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o)
    if m:me.materials.append(m)
    if smooth:
        for p in me.polygons:p.use_smooth=True
    return o
def mod(o,t,**k):
    q=o.modifiers.new(t,t)
    for a,b in k.items():setattr(q,a,b)
    return o
def ball(x,y,z,r,m,s=(1,1,1),rot=(0,0,0),seg=40,f=None):
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2+4,radius=1)
    if f:
        for v in bm.verts:v.co=Vector(f(v.co))
    me=bpy.data.meshes.new('b');bm.to_mesh(me);bm.free();o=add(me,m);o.location=(x,y,z);o.scale=(r*s[0],r*s[1],r*s[2]);o.rotation_euler=rot;return o
def box(x,y,z,sx,sy,sz,m,bev=.1,seg=5,rot=(0,0,0)):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts:v.co.x*=sx;v.co.y*=sy;v.co.z*=sz
    me=bpy.data.meshes.new('b');bm.to_mesh(me);bm.free();o=add(me,m);o.location=(x,y,z);o.rotation_euler=rot;mod(o,'BEVEL',width=bev,segments=seg,limit_method='NONE');return o
def tube(pts,m,r,taper=None,res=14,cyc=False,loc=(0,0,0)):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=1;c.bevel_resolution=6;c.use_fill_caps=True;c.resolution_u=res
    s=c.splines.new('NURBS' if len(pts)>2 else 'POLY');s.points.add(len(pts)-1)
    for i,p in enumerate(pts):s.points[i].co=(*p,1);s.points[i].radius=(taper[i] if taper else 1)*r
    if len(pts)>2:s.order_u=min(4,len(pts));s.use_endpoint_u=not cyc;s.use_cyclic_u=cyc
    c.use_radius=True;o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);c.materials.append(m);o.location=loc;return o
def capped(pts,m,r,taper=None):
    t=taper or[1]*len(pts);tube(pts,m,r,taper);ball(*pts[0],r*t[0],m,seg=24);ball(*pts[-1],r*t[-1],m,seg=24)
def lathe(prof,m,sx=1,sy=1,loc=(0,0,0),seg=72,wave=None,rot=(0,0,0),sub=1):
    vs=[];fs=[];n=len(prof)
    for i,(r,z) in enumerate(prof):
        for j in range(seg):
            a=2*pi*j/seg;q=r*(1+(wave(a,i/(n-1)) if wave else 0));vs.append((q*math.cos(a)*sx,q*math.sin(a)*sy,z))
    for i in range(n-1):
        for j in range(seg):fs.append((i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j))
    fs.append(tuple(range(seg))[::-1]);fs.append(tuple((n-1)*seg+j for j in range(seg)))
    me=bpy.data.meshes.new('l');me.from_pydata(vs,[],fs);me.update();o=add(me,m);o.location=loc;o.rotation_euler=rot
    if sub:mod(o,'SUBSURF',levels=sub,render_levels=sub)
    return o
def bvh(o):
    bpy.context.view_layer.update();d=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(d);me=e.to_mesh();v=[o.matrix_world@x.co for x in me.vertices];t=BVHTree.FromPolygons(v,[tuple(p.vertices) for p in me.polygons]);e.to_mesh_clear();return t
def hit(t,x,z,y0=-9):
    h=t.ray_cast(Vector((x,y0,z)),Vector((0,1,0)));return h[0]
def patch(t,poly,m,off=.01,thick=.02,n=26,inset=True):
    """앞면에 붙는 얇은 조각. poly는 (x,z) 점."""
    cx=sum(p[0] for p in poly)/len(poly);cz=sum(p[1] for p in poly)/len(poly);R=8;vs=[];fs=[];N=len(poly)
    def y(x,z):
        h=hit(t,x,z);return h.y if h else None
    c=y(cx,cz);vs.append((cx,c-off-thick,cz));last=c
    for k in range(1,R+1):
        q=k/R
        for p in poly:
            x=cx+(p[0]-cx)*q;z=cz+(p[1]-cz)*q;v=y(x,z);v=last if v is None else v;vs.append((x,v-off-thick*(1-q**6),z))
    for j in range(N):fs.append((0,1+(j+1)%N,1+j))
    for k in range(R-1):
        for j in range(N):fs.append((1+k*N+j,1+k*N+(j+1)%N,1+(k+1)*N+(j+1)%N,1+(k+1)*N+j))
    me=bpy.data.meshes.new('p');me.from_pydata(vs,[],fs);me.update();bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    if sum(f.normal.y*f.calc_area() for f in bm.faces)>0:bmesh.ops.reverse_faces(bm,faces=bm.faces)
    bm.to_mesh(me);bm.free();return add(me,m)
def oval(x,z,a,b,rot=0,n=40):
    return[(x+a*math.cos(t)*math.cos(rot)-b*math.sin(t)*math.sin(rot),z+a*math.cos(t)*math.sin(rot)+b*math.sin(t)*math.cos(rot)) for t in(2*pi*i/n for i in range(n))]
def stroke(t,pts,m,r,taper=None,off=.0):
    P=[]
    for x,z in pts:
        h=hit(t,x,z);P.append((x,(h.y if h else -.5)-off,z))
    return tube(P,m,r,taper)
def heart(x,z,s,n=44):
    return[(x+s*.0625*16*math.sin(t)**3,z+s*.0625*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in(2*pi*i/n for i in range(n))]
def area(loc,to,size,e,col='#FFFFFF'):
    l=bpy.data.lights.new('a','AREA');l.size=size;l.energy=e;l.color=hexc(col)[:3];o=bpy.data.objects.new('a',l);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def render(path,w,h,cx,cz,width,samples=48,lights=True,world=.42,ortho=True,cy=-20,tilt=0):
    s=bpy.context.scene;s.render.engine='CYCLES';C=s.cycles;C.device='CPU';C.samples=samples;C.use_denoising=True;C.denoiser='OPENIMAGEDENOISE';C.max_bounces=5;s.render.threads_mode='AUTO'
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.film_transparent=True;s.view_settings.view_transform='Standard';s.view_settings.look='None';s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
    W=bpy.data.worlds.new('w');s.world=W;W.use_nodes=True;b=next(x for x in W.node_tree.nodes if x.type=='BACKGROUND');b.inputs[0].default_value=hexc('#FFF8F2');b.inputs[1].default_value=world
    if lights:
        k=width/5;area((cx-4*k,-7*k,cz+5*k),(cx,0,cz),4*k,400*k*k,'#FFF4E4');area((cx+5*k,-5*k,cz+1*k),(cx,0,cz),5*k,150*k*k,'#FFE0E8');area((cx+3*k,5*k,cz+5*k),(cx,0,cz+k),3*k,520*k*k,'#E4F0FF');area((cx-4*k,4*k,cz+2*k),(cx,0,cz),3*k,260*k*k,'#FFE9D0')
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);s.camera=o
    c.type='ORTHO' if ortho else 'PERSP';c.ortho_scale=width if w>=h else width*h/w
    o.location=(cx,cy*math.cos(tilt),cz-cy*math.sin(tilt));o.rotation_euler=(pi/2-tilt,0,0)
    if not ortho:c.lens=85;o.location.y=-width*85/36
    s.render.filepath=path;bpy.ops.render.render(write_still=True)
