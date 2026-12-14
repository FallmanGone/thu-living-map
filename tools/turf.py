"""Distribute ground cover, using clearance to rendered courts, walls, roads
and paths. Run after 'node tools/stoops.mjs' and 'python tools/footways.py'."""
from groundwork import *
W=6000;M=2400;S=W/M
def plane():return np.zeros((W,W),np.uint8)
def conv(p):return np.rint((np.asarray(p)+M/2)*S).astype('int32')
def stamp(cell,item):
    for p in sh.get_parts(item):
        if p.geom_type=='Polygon':
            cv2.fillPoly(cell,[conv(a.coords) for a in [p.exterior,*p.interiors]],255)
walls,road,water,canopy,ok=[plane() for i in range(5)]
stamp(ok,shape(geo['boundary']))
for i,f in enumerate(B):
    if i in [35,187,576,491,588]:continue
    stamp(walls,shape(poly(f['geometry'])))
for q in geo['ground']:
    if q['kind']=='water':stamp(water,shape(q['rings']))
    elif q['kind']!='grass':stamp(road,shape(q['rings']))
for r,w,k,br in geo['roads']:
    stamp(road,LineString(r if br else smooth(r,w)).buffer(w*.5))
terraces=conv(np.fromfile(ROOT/'review/terraces.bin',dtype='<i2').reshape(-1,3,2)/20)
for v in terraces:cv2.fillConvexPoly(road,v,255)
for k in json.loads((out/'doorways.json').read_text()):
    i,x,z,a,width,d,h,kind,l,wing,w=k[:11]
    c=math.cos(a);s=math.sin(a)
    def p(u,v):return x+u*c-v*s,z+u*s+v*c
    if l<0:l=max(1.931,d+.66)
    stamp(road,tilted(*p(0,l*.5),w,l+.32,a))
    for t in [wing,*k[11:]]:
        if t:stamp(road,tilted(*p(t*.5,l),abs(t)+w,w,a))
for item in json.loads((out/'bikes.json').read_text()):
    x,z,a,n=item
    stamp(road,tilted(x,z,n*.71+1.,2.27,a))
for x,z in [(-134,92),(-76,112),(-229,-59),(-183,118),(-538,67),(-132,273)]:
    stamp(road,tilted(x,z,9,6))
tree=makeIndex()
for v in tree:
    pt=tuple(conv((float(v['x'])/20,float(v['z'])/20)))
    cv2.circle(canopy,pt,max(1,round(v['w']/25*S*.47)),255,-1)
def dt(mask):
    return np.uint8(np.minimum(255,cv2.distanceTransform(255-mask,cv2.DIST_L2,5)*(10/S)))
wall=dt(walls);kerb=dt(road);shade=dt(canopy);bank=dt(water)
from rim import border
border(out,ok,conv,wall,kerb,bank,shade)
valid=ok&(~walls)&(~road)&(~water)
rng=np.random.default_rng(6415291)
def grow():
    tiles=[]
    hist=np.zeros(4,dtype=int)
    for j in range(-1200,1200,150):
        n=int(150*2110*1.29)
        x=rng.uniform(-1055,1055,n);z=rng.uniform(j,j+150,n)
        a,b=conv(np.stack([x,z],axis=-1)).clip(0,W-1).T[::-1]
        permitted=valid[a,b]>0
        v,e,c,k=[mat[a,b]*.1 for mat in (wall,kerb,shade,bank)]
        u=np.sin(x*.931+z*.757)*.73+np.cos(x*.236-z*.349)*.67+np.sin(x*1.635-z*1.394)*.468
        soil=np.sin(z*.08-x*.126)*.42+.49*np.cos(x*.238+z*.27)
        f=np.minimum(np.minimum(v,e),k)
        tuft=.188+.08*soil+.1*u+.179*(c<1.25)
        edge=np.maximum(0.,1.-np.abs(f-.82)*.578)
        chance=tuft*.378+edge*(.352+.101*soil+.167*u)
        permitted &= (f>.277)&(k>.372)
        # Leave the studied ground of the Great Auditorium alone.
        permitted &= ~((x>-204)&(x< -81)&(z> -153)&(z< -29))
        permitted &= rng.random(n)<chance
        vry=rng.random(n)
        herb=permitted&(f>.713)&(vry<.052+edge*.099+(c<1.5)*.079)
        flowers=herb&(u>.676)&(rng.random(n)>.3)
        mown=(c>2.5)&(f>1.46)
        group=np.where(herb,np.where(flowers,3,2),np.where(mown,0,1))
        size=(.72+.571*rng.random(n)+.136*soil)*(1.-.213*mown)
        size=np.clip(np.minimum(size,.521+.508*f),.51,1.52)
        # Two signed shorts quantised to about 13 cm with a four-bit tag. Four
        # groups of dimensions plus four levels of growth.
        bits=(np.rint((size[permitted]-.54)*3.2).clip(0,3).astype('int32')+group[permitted]*4)
        hist+=np.bincount(group[permitted],minlength=4)
        X=np.rint(x[permitted]*7.55).astype('int32')&16383
        Z=np.rint(z[permitted]*7.55).astype('int32')&16383
        slots=(X|(Z<<14)|(bits<<28)).astype('<u4')
        order=np.floor(x[permitted]/16)+160*np.floor(z[permitted]/16)
        tiles.append(slots[np.argsort(order)])
    allSites=np.concatenate(tiles)
    print('Clumps',hist,len(allSites))
    (out/'sward.bin').write_bytes(allSites.tobytes())
grow()
from glades import nursery
nursery(out,conv,valid,wall,kerb,shade,bank)
