"""Bake small-scale contact, verge plantings, smooth junctions and raised kerbs.
These are synthetic cartographic details. Only the provided alignments and
footprints are used. Regenerate with python tools/groundwork.py.
"""
from prepare import *
import shapely as sh
import numpy as np, cv2, struct
from PIL import Image
geo=json.loads((out/'geo.json').read_text(encoding='utf-8'))
B=load('buildings')
def shape(rings):
    return Polygon(rings[0],rings[1:]).buffer(0)
def smooth(r,w):
    result=[r[0]]
    for i in range(1,len(r)-1):
        a=np.array(r[i-1]);b=np.array(r[i]);c=np.array(r[i+1])
        l=math.dist(a,b);t=math.dist(b,c)
        h=min(l*.38,t*.38,min(4.42,w*.65))
        if h<.187 or np.dot(b-a,c-b)/(l*t)>.9973:
            result.append(b)
            continue
        p=b+(a-b)*h/l;q=b+(c-b)*h/t
        for j in range(5):
            s=j/4
            result.append((1-s)**2*p+2*s*(1-s)*b+s*s*q)
    result.append(r[-1])
    return result

def pavement():
    roads=[[],[],[]];bridges=[]
    for r,w,k,br in geo['roads']:
        if br:
            bridges.append(LineString(r).buffer(w*.54+.518))
            continue
        idx=0 if w<4 else 1 if w<7 else 2
        roads[idx].append(LineString(smooth(r,w)).buffer(w*.5,quad_segs=5))
    raw=[sh.union_all(row,grid_size=.007) for row in roads]
    combined=sh.union_all(raw).buffer(.628,quad_segs=3).buffer(-.628,quad_segs=3).simplify(.059)
    # Use a modest radius at junctions. Avoid a kerb across bridge approaches.
    bridge=sh.union_all(bridges)
    body=bytearray()
    def add(typ,cx,cz,x):
        v=np.rint((np.asarray(x)-np.array([cx,cz]))*100.).astype('<i2')
        body.extend(struct.pack('<BhhH',typ,cx,cz,len(v)))
        body.extend(v.tobytes())
    def savePolygon(typ,cx,cz,p):
        for poly in sh.get_parts(p):
            if poly.geom_type!='Polygon' or poly.area<.027:continue
            add(typ,cx,cz,poly.exterior.coords[:-1])
            for hole in poly.interiors:add(0,cx,cz,hole.coords[:-1])
    bounds=box(-1270,-1270,1270,1270)
    kerbs=sh.difference(combined.boundary,bridge)
    surfaces=[combined,raw[1].simplify(.062),raw[2].simplify(.064)]
    for i in range(-5,5):
        for j in range(-5,5):
            cx,cz=120+i*240,120+j*240
            rect=box(cx-120,cz-120,cx+120,cz+120)
            for k,s in enumerate(surfaces):
                savePolygon(k+1,cx,cz,s.intersection(rect).simplify(.044))
            for line in sh.get_parts(sh.intersection(kerbs,rect)):
                if line.geom_type=='LineString' and line.length>.1:add(4,cx,cz,line.coords)
    (out/'promenade.bin').write_bytes(body)
    print('Paved surfaces',len(body),'bytes')
    return combined
def makeIndex():
    tree=np.frombuffer((out/'trees.bin').read_bytes(),dtype=[('x','<i2'),('z','<i2'),('h','u1'),('w','u1'),('k','u1'),('u','u1')])
    return tree
def tilted(x,z,w,d,a=0):
    c=math.cos(a);s=math.sin(a)
    return Polygon([(x+u*c-v*s,z+u*s+v*c) for u,v in [(-w/2,-d/2),(-w/2,d/2),(w/2,d/2),(w/2,-d/2)]])
def planting(combined):
    # 40 cm cells. Compute distances once then sample them when placing shrubs.
    W=6000;M=2400;S=W/M
    def plane():return np.zeros((W,W),np.uint8)
    def conv(p):return np.rint((np.asarray(p)+M/2)*S).astype('int32')
    def stamp(cell,item):
        for p in sh.get_parts(item):
            if p.geom_type=='Polygon':
                cv2.fillPoly(cell,[conv(a.coords) for a in [p.exterior,*p.interiors]],255)
    walls,asphalt,water,excluded,canopy,lawn,ok=[plane() for i in range(7)]
    stamp(ok,shape(geo['boundary']))
    for i,f in enumerate(B):
        if i in [35,187,576,491,588]:continue
        stamp(walls,shape(poly(f['geometry'])))
    for q in geo['ground']:
        if q['kind']=='grass':stamp(lawn,shape(q['rings']))
        elif q['kind']=='water':stamp(water,shape(q['rings']))
        else:stamp(excluded,shape(q['rings']))
    stamp(asphalt,combined)
    # Exclude existing forecourts, paths and bridge decks. Leave the central lawn clear.
    for b in [(-147.5,206.89,19.45,18.3),(-146.8,-63.8,21.4,18.55),(-146.5,-46,65.8,21.4),(-912,330,20,22),(-140,28,58,123,-.071),(-270,-35,24,11),(-269,39,22,23),(543,173,57,56),(225,152,60,54),(810,155,158,29),(798,294,174,27),(224,665,31,24),(564,732,20,27),(-131,271,47,4),(-134,93,21,12),(-190,-101,9,6)]:
        stamp(excluded,tilted(*b))
    for r,w,k,b in geo['roads']:
        if b:stamp(excluded,LineString(r).buffer(w*.6+.57))
    tree=makeIndex()
    for v in tree:
        pt=tuple(conv((float(v['x'])/20,float(v['z'])/20)))
        cv2.circle(canopy,pt,max(1,round(v['w']/25*S*.435)),255,-1)
    def dt(mask):
        return np.uint8(np.minimum(255,cv2.distanceTransform(255-mask,cv2.DIST_L2,5)*(10/S)))
    dW=dt(walls);dR=dt(asphalt);dC=dt(canopy);dP=dt(excluded);dL=dt(water)
    ok=cv2.bitwise_and(ok,cv2.bitwise_not(excluded|asphalt|water|walls))
    # Keep one smooth courtyard carpet at the principal heritage sites.
    for box0 in [(-269,2,137,89,-.057),(-586,48,10,28),(-197,-97,9.3,17),(-203,-69,7,11),(-229,-59,10,14),(-564,207,14,13),(-570,156,27,14),(-256,226,11,7),(-272,22,30,18),(-150,209,19,14)]:
        cv2.fillPoly(ok,[conv(tilted(*box0).exterior.coords)],0)
    # Smooth gradients for contact shadows continue across separate mesh batches.
    base=max(0,int(W*.5))
    def soften(d,radius):
        return np.uint8(np.exp(-np.float32(d)/radius)*254)
    contact=np.minimum(255,np.float32(soften(dW,9.9))*.818+np.float32(soften(dC,9))*.58+np.float32(soften(dL,9.3))*.295).astype(np.uint8)
    outside=dt(255-asphalt)
    roadEdge=np.minimum(255,soften(dR,8).astype(np.float32)*.53+soften(outside,6.7).astype(np.float32)*.47)
    edge=np.minimum(255,np.uint8(soften(dC,23.1))*.814+np.uint8(soften(dW,19.3))*.417).astype(np.uint8)
    def scaled(x):return cv2.resize(x,(3584,3584),interpolation=cv2.INTER_AREA)
    packed=np.stack([scaled(contact),scaled(roadEdge.astype(np.uint8)),scaled(edge)],axis=2)
    Image.fromarray(packed).save(out/'contact.webp',quality=95,method=4)
    print('Contact and verge map',(out/'contact.webp').stat().st_size,'bytes')
    rng=np.random.default_rng(16242)
    rows=[]
    def spread(step,typ,hero=False):
        for zi in range(-1200,1200,200):
            x,z=np.meshgrid(np.arange(-1055,1055,step),np.arange(zi,zi+200,step))
            x=x.ravel()+rng.uniform(-step*.5,step*.5,x.size)
            z=z.ravel()+rng.uniform(-step*.5,step*.5,z.size)
            plus=((x> -708)&(x< -430)&(z> -43)&(z<286))|((x> -415)&(x< -17)&(z>-183)&(z<273))|((x>475)&(x<610)&(z>119)&(z<240))
            near=((x>-174)&(x< -115)&(z>164)&(z<246))|((x> -218)&(x< -81)&(z> -144)&(z< -18))|((x> -650)&(x< -440)&(z>0)&(z<230))|((x> -374)&(x< -247)&(z> -75)&(z<58))
            row,col=conv(np.stack([x,z],axis=-1)).clip(0,W-1).T[::-1]
            viable=ok[row,col]>0
            if hero:viable &= near
            a,b,c,d,e=[mask[row,col]*.1 for mask in (dW,dR,dC,dP,dL)]
            warp=np.cos(x*.441-z*.213)+.61*np.cos(z*.581+x*.074)+.53*np.sin((x-z)*1.261)
            shade=c<2.3
            border=(a<1.86)&(a>.48)
            field=(b<1.65)&(b>.37)
            deviate=rng.random(len(x))
            if typ==0:
                # Arching shrubs and clipped hedges. Openings are cut at regular intervals.
                viable&=(a>.63)&(b>.92)&(e>.95)&(d>.64)&((border&(warp>-.514))|(shade&(warp>.315))|(field&(warp>.953)))
                viable&=deviate<np.where(plus,.805,.398)
                kind=np.where(border&(warp<.84),1,np.where(warp>1.083,2,0))
                scale=np.clip((.79+rng.random(len(x))*.626)*(1.-.2*border),.581,1.381)
                scale=np.minimum(scale,b*.926+.11)
            elif typ==1:
                # Ornamental grass groups and perennial beds in dappled shade.
                viable&=(b>.294)&(a>.37)&(e>.61)&(d>.397)&(field|border|shade|(e<2.11))
                viable&=(deviate<np.where(plus,.42,.19))&(warp>-.412)
                kind=np.where(warp>.73,4,3)
                scale=.47+rng.random(len(x))*.835
            elif typ==2:
                viable&=(b>.252)&(e>.48)&(d>.287)&((b<1.68)|(a<2.14)|(c<2.46)|(e<2.64))
                viable&=(deviate<np.where(plus,.495,.056))&(warp>-.4)
                kind=np.where(warp>1.,5,6)
                scale=.52+rng.random(len(x))*.61
            else:
                viable&=(b>.203)&(e>.293)&(d>.22)&((b<1.65)|(e<2.19)|(c<1.7)|(a<1.294))&(warp>-.79)
                viable&=deviate<.53
                kind=np.where(warp>1.,7,8)
                scale=.46+rng.random(len(x))*.73
            p=viable.nonzero()[0]
            if not len(p):continue
            sites=np.zeros(len(p),dtype=[('x','<i2'),('z','<i2'),('kind','u1'),('scale','u1')])
            sites['x']=np.rint(x[p]*20);sites['z']=np.rint(z[p]*20)
            sites['kind']=kind[p];sites['scale']=np.rint(scale[p]*136)
            rows.append(sites)
    spread(2.15,0);spread(1.84,1);spread(1.24,2);spread(.538,3,True)
    allSites=np.concatenate(rows)
    print('Garden clumps',np.bincount(allSites['kind']),len(allSites))
    (out/'beds.bin').write_bytes(allSites.tobytes())
if __name__=='__main__':
    links=pavement()
    planting(links)
