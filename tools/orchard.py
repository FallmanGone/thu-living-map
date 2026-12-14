"""Botanical and lithic studies for the historic landscape.
Run in Blender, e.g. blender --background --factory-startup -t 4 --python tools/orchard.py.
The branches, leaf sprays, rocks and reeds are generated as editable meshes.
"""
import sys, os, random, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tools'))
from export_mesh import export,material
import bpy, bmesh
from mathutils import Vector as V
from math import cos,sin,pi,tau
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
R=random.Random(194711);u=R.uniform;r=R.random;pick=R.choice
up=V((0,0,1))
def direction(a,d=1,h=0):return V((cos(a)*d,sin(a)*d,h))
def tone(color,k):
    v=[min(255,max(2,round(((color>>i)&255)*k))) for i in (16,8,0)]
    return (v[0]<<16)|(v[1]<<8)|v[2]
class Form:
    def __init__(self,name,kind):
        self.name=name;self.kind=kind
        self.v=[];self.f=[];self.color=[];self.palette=[]
    def verts(self,*p):
        j=len(self.v);self.v.extend(p);return range(j,j+len(p))
    def face(self,c,*i):
        self.f.append(i)
        if c not in self.palette:self.palette.append(c)
        self.color.append(self.palette.index(c))
    def needle(self,a,b,w,c,axis=None):
        v=axis if axis is not None else direction(u(0,tau),1,u(-.46,.46))
        side=v.normalized()*w
        self.face(c,*self.verts(a-side,a+side,b))
    def stem(self,pts,rr,c,n=5):
        prior=None
        for j,p in enumerate(pts):
            v=(pts[min(j+1,len(pts)-1)]-pts[max(0,j-1)]).normalized()
            e=(V((1,0,0)) if j==0 and abs(v.x)<.93 else V((0,1,0)) if j==0 else e)
            e=(e-v*e.dot(v)).normalized();f=v.cross(e)
            ids=self.verts(*[p+rr[j]*(cos(tau*i/n)*e+sin(tau*i/n)*f) for i in range(n)])
            if j:
                for i in range(n):self.face(c,prior[i-1],prior[i],ids[i],ids[i-1])
            prior=ids
        self.face(c,*ids)
    def emit(self,smooth=False):
        mesh=bpy.data.meshes.new(self.name)
        mesh.from_pydata(self.v,[],self.f)
        for c in self.palette:mesh.materials.append(material(c,self.kind))
        for p,m in zip(mesh.polygons,self.color):
            p.material_index=m;p.use_smooth=smooth
        mesh.update()
        ob=bpy.data.objects.new(self.name,mesh)
        bpy.context.scene.collection.objects.link(ob)
        return ob
wood=[0x61503d,0x4e4237,0x755b46,0x716052,0x504637]
def trunk(name,tip):
    m=Form(name,'bark')
    base=V((0,0,-.27))
    for i in range(7):
        a=tau*i/7+.14
        m.stem([direction(a,.071,.57),direction(a,.32,.127),direction(a,u(.47,.87),-.07)],[.192,.134,.032],pick(wood),5)
    steps=[base,direction(0,.013,.47),direction(.7,.118,1.51),tip]
    m.stem(steps,[.413,.274,.225,.154],wood[0],11)
    return m
def willow():
    tip=V((-.218,.036,2.65))
    m=trunk('Salix · bent trunk',tip);l=Form('Salix · curtains','leaves')
    colors=[0x647d3a,0x718e3b,0x4e702f,0x769b43,0x5a8040,0x809748,0x8f9f4a,0x496332]
    for j in range(10):
        a=j*2.399963+u(-.16,.16)
        base=tip.lerp(V((.1,.07,1.58)),u(0,.57))
        b=base+direction(a,u(.38,1.06),u(.97,1.91))
        outer=j%3!=2
        reach=u(2.12,3.03) if outer else u(.73,1.72)
        c=direction(a+u(-.14,.14),reach*.742,u(5.02,6.45)+(0 if outer else 1.07))
        d=direction(a+u(-.23,.23),reach,c.z+u(.417,1.411))
        m.stem([base,b,c,d],[.15,.109,.075,.024],pick(wood),6)
        for f in range(7):
            parent=b.lerp(d,u(.16,.65)) if f==0 else c.lerp(d,f/7)
            angle=a+u(-1.895,1.895)
            arm=direction(angle,u(.5,1.31),u(.44,1.17))
            e=parent+arm
            m.stem([parent,parent+arm*.48+up*.148,e],[.046,.029,.013],pick(wood),4)
            col=pick(colors)
            for t in range(5):
                p=e+direction(angle+t*1.633,u(.085,.493),u(-.17,.185))
                delta=(p-e)+up*.135
                l.needle(e-delta,p+delta,.201,col)
                droop=min(u(.71,5.127),max(.376,p.z-.924))
                start=p-2*delta
                off=direction(angle+t*.23,u(.127,.48))
                for s in range(6):
                    h=s/5
                    q=p+off*math.sin(h*2.01)+direction(angle+1.74,.061*math.sin(h*7+t),.26*math.sin(h*3.26)-droop*h)
                    width=(1-h*.82)*.116+.014
                    tone0=pick(colors) if r()<.42 else col
                    l.needle(start,q-up*.131,width,tone0)
                    for side in range(2):
                        root=start.lerp(q,u(.12,.95))
                        tip1=root+direction(side*pi+t*2.51+angle,u(.07,.232),-u(.131,.332))
                        l.needle(root,tip1,width*.514,pick(colors))
                    start=q
    return [m.emit(True),l.emit()]
def cedar():
    base=V((0,0,3.32))
    m=trunk('Cedrus · bole',base);l=Form('Cedrus · sprays','evergreen')
    high=V((.083,.05,14.71))
    m.stem([base,V((-.047,.0,6.46)),V((.035,.033,10.31)),high],[.206,.15,.078,.012],0x584131,8)
    sets=[0x1b4135,0x234635,0x235342,0x325846,0x31503b,0x39604c,0x375736,0x4b653a]
    for i in range(77):
        a=2.39996*i+u(-.213,.213);v=i/77
        h=1.39+12.66*v
        L=u(2.96,4.21)*pow(1-v,.71)
        p=V((0,0,h));q=direction(a,L*.63,h+u(-.18,.35))
        t=direction(a+u(-.1,.1),L,h+u(-.49,.24))
        m.stem([p,q,t],[.055*(1-.53*v),.035*(1-.41*v),.008],wood[1],4)
        for j in range(13):
            f=(j+.4)/13
            b=p.lerp(q,f/.6) if f<.6 else q.lerp(t,(f-.6)/.4)
            d=a+(1 if j%2==0 else -1)*u(.88,1.42)
            o=direction(d,(.29+.61*(1.-f))*L*.47,u(.14,.51))
            e=b+o
            hue=pick(sets)
            l.needle(b-up*.21,e,.283,hue,direction(d+1.57))
            for k in range(6):
                h1=k/6;sg=1 if k%2 else -1
                top=b+o*h1
                branch=direction(d+sg*.87,(.481+u(-.193,.15))*(1.04-v*.56),u(-.11,.311))
                l.needle(top-up*.141,top+branch,.196*(1-v*.45),pick(sets),direction(d+sg*.87+1.572,1,u(-.51,.51)))
                if k%2==1:l.needle(top,top+branch*1.16+up*.085,.116*(1-v*.57),hue)
    for j in range(40):
        p=high-up*(j*.037+.088)
        l.needle(p,p+direction(j*2.41,.128+j*.012,.364),.157,pick(sets))
    return [m.emit(True),l.emit()]
def reed():
    tip=Form('Phragmites · margin','foliage')
    colors=[0x5a6030,0x626d30,0x848644,0x748339,0x91a148,0xa29c52]
    for j in range(50):
        a=j*2.39996
        f=u(.02,.474)
        p=direction(a,f,-.124);h=u(.57,1.51)-f*.46
        for k in range(3):
            b=a+u(-1.51,1.51);c=pick(colors);d=u(.14,.537)
            end=p+direction(b,d,h*u(.62,1.15))
            middle=p+direction(b,d*.226,h*.568)
            side=direction(b+1.57,.028)
            q=tip.verts(p-side*.38,p+side*.38,middle+side,middle-side,end)
            tip.face(c,q[0],q[1],q[2],q[3]);tip.face(c,q[3],q[2],q[4])
        if j%8==2:
            end=p+direction(a,.154,h*1.271)
            tip.stem([p,end],[.011,.009],0x91794c,3)
            tip.stem([end,end+direction(a,.047,.281)],[.035,.027],0x895934,4)
    return [tip.emit()]
def stone(k):
    name=f'Weathered limestone {k+1}'
    ob=bpy.data.objects.new(name,bpy.data.meshes.new(name))
    bpy.context.scene.collection.objects.link(ob)
    b=bmesh.new()
    bmesh.ops.create_icosphere(b,subdivisions=2,radius=.5)
    def corner(x,t):return (-1 if x<0 else 1)*pow(abs(x)*2,t)*.5
    angle=u(-1.2,1.2)
    for v in b.verts:
        x,y,z=v.co
        radial=u(.82,1.064);top=corner(z,.646)
        X=(corner(x,.717)+z*.141)*radial
        Y=corner(y,.76)*radial
        Z=.484+top*.899+x*u(.011,.22)-.034*math.cos(angle*7+y*4)
        v.co=(X,Y,Z)
    bmesh.ops.bevel(b,geom=list(b.edges),offset=.049,offset_type='OFFSET',segments=1,affect='EDGES',angle_limit=.57) if False else None
    # Keep a broken edge. Bevel only the ridges with a pronounced change of slope.
    b.normal_update()
    steep=[e for e in b.edges if e.calc_face_angle(0)>.798 and e.calc_length()>.16]
    if steep:bmesh.ops.bevel(b,geom=steep,offset=.034,segments=1,affect='EDGES',clamp_overlap=True)
    b.normal_update()
    colors=[0x888579,0x8e8c80,0x989789,0xa4a090,0x8e8f7a,0xb2af9d,0xa9a399,0x7a766d,0x757365,0x676d5b,0x526339]
    for color in colors:ob.data.materials.append(material(color,'rock'))
    for f in b.faces:
        h=f.calc_center_median().z
        if h<.26:f.material_index=pick([7,7,9,8])
        elif f.normal.z<.38:f.material_index=pick([0,0,7,8,2,1])
        elif h>.71 and r()<.121:f.material_index=10
        else:f.material_index=pick([3,1,2,2,4,5,6])
        f.smooth=abs(f.normal.z)>.32
    b.to_mesh(ob.data);b.free()
    ob.data.update()
    return [ob]
def plane_tree():
    tip=V((.114,.079,2.95))
    m=trunk('Sophora · old branches',tip);l=Form('Sophora · vaulted canopy','foliage')
    colors=[0x4a6a31,0x5f7738,0x607f3a,0x6f8440,0x475f30,0x749045,0x4b7137,0x496337,0x87984a]
    for i in range(10):
        a=i*2.39996
        p=tip-V((.0,.0,u(.0,.67)))
        k=direction(a,u(.62,1.32),u(3.93,4.86))
        t=i%3==1
        b=direction(a+u(-.28,.36),u(.62,1.427) if t else u(1.99,2.83),u(7.16,8.17) if t else u(5.11,6.82))
        q=b+direction(a+u(-.58,.58),u(.43,1.012),u(.48,1.52))
        m.stem([p,k,b,q],[.159,.101,.057,.028],pick(wood),6)
        for j in range(8):
            d=a+u(-1.54,1.54)
            h=j/8
            f=k.lerp(b,h*1.6) if h<.625 else b.lerp(q,(h-.625)/.375)
            e=f+direction(d,u(.547,1.315),u(.51,1.52))
            bend=f.lerp(e,.58)+direction(d+1.57,.229,u(.0,.196))
            m.stem([f,bend,e],[.047,.026,.009],pick(wood),4)
            for z in range(5):
                a1=u(-pi,pi)
                p=e+direction(a1,u(.21,.737),u(-.33,.489))
                m.needle(e,p,.022,pick(wood))
                base=pick(colors)
                for k1 in range(21):
                    aa=2.4*k1+u(.07,.39)
                    len0=u(.11,.462);dz=u(-.175,.338)
                    mid=p+direction(aa,len0*.48,dz+.053)
                    end=p+direction(aa,len0,dz-.028)
                    side=direction(aa+1.57,u(.073,.177),u(-.098,.098))
                    l.face(base if k1%3 else pick(colors),*l.verts(p-up*.074,mid-side,end,mid+side))
                    if k1%3==0:
                        l.needle(mid,end+direction(aa+.368,.169,.041),.069,pick(colors),side.normalized())
    return [m.emit(True),l.emit()]

models={'willow':willow(),'cedar':cedar(),'scholar':plane_tree(),'reeds':reed()}
for i in range(5):models['stone'+str(i)]=stone(i)
export('orchard',models,save=False)
for title,x in [('willow',-11),('cedar',0),('scholar',11),('reeds',19)]+[('stone'+str(k),20.6+1.51*k) for k in range(5)]:
    for ob in models[title]:ob.location.x+=x
# Arrange the source models in a horizontal strip so each can be selected for editing.
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        sc=area.spaces.active
        sc.region_3d.view_distance=35;sc.region_3d.view_location=(6,0,5)
        sc.shading.color_type='MATERIAL';sc.overlay.show_overlays=False
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'assets'/'orchard.blend'),check_existing=False,compress=True,copy=True)
