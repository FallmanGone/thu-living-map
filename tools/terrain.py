"""Bake a soft ambient field and index landscape features. No external imagery."""
from prepare import *
import numpy as np
import cv2
import struct, random
from PIL import Image
from shapely import contains_xy, union_all
from shapely.ops import nearest_points
rng=random.Random(76357)
N=4096
S=N/2560
def raster(pt):return tuple(int(round((v+1280)*S)) for v in pt)
def pts(a):return np.array([raster(p) for p in a],np.int32)
def plane():return np.zeros((N,N),np.uint8)
def rings(t,r,c=255):
    cv2.fillPoly(t,[pts(i) for i in r if len(i)>2],c)
def blur(t,r):
    n=1 if r<2 else 2 if r<5 else 4 if r<8 else 8 if r<18 else 16
    q=cv2.resize(t,(N//n,N//n),interpolation=cv2.INTER_AREA) if n>1 else t
    q=cv2.GaussianBlur(q,(0,0),r*S/n)
    return cv2.resize(q,(N,N),interpolation=cv2.INTER_LINEAR) if n>1 else q
def field(t,r,w):
    return blur(t,r).astype('float32')*w
def base_shape(t):
    return Polygon(t[0],t[1:]).buffer(0)
def surface():
    geo=dict(ground=[],roads=[],points=[],lights=[],boundary=poly(load('campus_boundary')[0]['geometry']))
    for i,f in enumerate(load('ground')):
        p=f['properties'];c=poly(f['geometry'])
        q=dict(i=i,name=p['name'],kind=p['class'],order=p['z'],rings=c)
        if p['class'] in ('pitch','track','parking','plaza'):
            a=local(Polygon(c[0],c[1:]))
            del a['rings'];q.update(a)
        geo['ground'].append(q)
    for i,f in enumerate(load('roads')):
        p=f['properties'];r=[proj(x) for x in f['geometry']['coordinates']]
        geo['roads'].append([r,p['width'],p['highway'],int(p['bridge'])])
    for i,f in enumerate(load('points')):
        p=f['properties'];t=p['tags']
        kind=next((t[k] for k in ['barrier','historic','artwork_type','amenity','natural','shop','tourism','leisure'] if k in t),'poi')
        geo['points'].append([*proj(f['geometry']['coordinates']),p['name'],kind,t.get('name:en','')])
    return geo
def bake():
    geo=surface()
    edge=plane();rings(edge,geo['boundary'])
    area=base_shape(geo['boundary'])
    water=plane();grass=plane();paved=plane()
    for g in sorted(geo['ground'],key=lambda a:a['order']):
        if g['kind']=='water':rings(water,g['rings'])
        if g['kind']=='grass':rings(grass,g['rings'])
        if g['kind'] in ['pitch','track','plaza','parking']:rings(paved,g['rings'])
    bmask=plane()
    for i,f in enumerate(load('buildings')):
        if i not in (187,35,588,491):rings(bmask,poly(f['geometry']))
    road=plane(); major=plane();lit=plane()
    def at(m,p):
        x,y=raster(p)
        if min(x,y)>=0 and max(x,y)<N:return m[y,x]
        return 0
    for r,w,k,br in geo['roads']:
        cv2.polylines(road,[pts(r)],False,255,max(1,int(w*S)-1))
        if w>=4:cv2.polylines(major,[pts(r)],False,255,int(w*S))
    # Lamps are distributed along the map's road edges, avoiding duplicate posts at joins.
    posts=plane()
    for r,w,k,br in sorted(geo['roads'],key=lambda a:-a[1]):
        if br or k in ('steps','path'):continue
        line=LineString(r)
        if line.length<12:continue
        dist=24 if w>=7 else 27 if w>3 else 33
        for j in range(max(1,round(line.length/dist))):
            l=(j+.46)*line.length/max(1,round(line.length/dist))
            p=line.interpolate(l);q=line.interpolate(l+1)
            a=math.atan2(q.y-p.y,q.x-p.x)
            for sign in ([1,-1] if w>=9 else [(1,-1)[j%2]]):
                h=7 if w>=9 else 5.3 if w>=4 else 3.35
                x=p.x+math.sin(a)*(w/2+.53)*sign; z=p.y-math.cos(a)*(w/2+.53)*sign
                if any(at(m,(x,z)) for m in (bmask,water,major,posts)) or not at(edge,(x,z)):continue
                cv2.circle(posts,raster((x,z)),round(S*(8 if h>4 else 13)),255,-1)
                geo['lights'].append([round(x,2),round(z,2),h,round(a+(math.pi if sign<0 else 0),3)])
                cv2.circle(lit,raster(((x+p.x)/2,(z+p.y)/2)),int(S*h*.62),255,-1)
    # Masks for removing canopy detections that land inside walls and open water.
    data0=load('buildings')
    interior=cv2.dilate(bmask,np.ones((3,3),np.uint8))
    forbidden=interior|cv2.erode(water,np.ones((4,4),np.uint8))|cv2.erode(road,np.ones((3,3),np.uint8))|cv2.erode(paved,np.ones((4,4),np.uint8))
    terrain=plane()
    for p in (road,paved,bmask,water):terrain|=p
    canopy=plane();treepos=plane()
    bank=cv2.dilate(water,np.ones((17,17),np.uint8))
    trees=[]
    counts=Counter()
    for j,row in enumerate(list(csv.reader((data/'trees.csv').open()))[1:]):
        x,z=proj(row)
        h,r=map(float,row[2:]);r*=.93
        if at(forbidden,(x,z)) or abs(z)>1279 or abs(x)>1279:counts['walls and roads']+=1;continue
        if at(treepos,(x,z)):counts['overlap']+=1;continue
        # Maintain a keyhole view onto the archway and two courtyard gates.
        if (-157<x<-138 and 205<z<220) or (-275<x<-253 and 54<z<64):counts['gate']+=1;continue
        if at(major,(x,z)) and h<6:continue
        shore=at(bank,(x,z))>0
        v=rng.random();c=rng.random()
        if h<4.3:kind=0
        elif shore and v<.42:kind=4
        elif v<(.22 if x<0 and -200<z<300 else .135):kind=2
        elif v<.33 and h>7:kind=3
        elif v<.5:kind=5
        else:kind=1
        if -180<x<-110 and -86<z<51 and abs(x+147)>23 and v<.52:kind=2
        if h>9 and -200<x<-76 and 260<z<450 and v<.63:kind=5
        # Preserve the treetop distribution while keeping the steep view readable.
        h*=.93 if h<10 else .88
        r=min(r,h*.54)
        shade=rng.randrange(256)
        trees.append((round(x*20),round(z*20),min(255,round(h*10)),round(r*25),kind,shade))
        cv2.circle(treepos,raster((x,z)),max(1,round(S*r*1.04)),255,-1)
        cv2.circle(canopy,raster((x,z)),max(1,int(S*r*.86)),int(min(252,76+h*14)),-1)
    (out/'trees.bin').write_bytes(b''.join(struct.pack('<hhBBBB',*t) for t in trees))
    print(len(trees),'canopies',counts,len(geo['lights']),'lamps')
    # Packed channels: occlusion / lawn quality / pool of lamp light / edge wash.
    ao=field(bmask,1.55,.74)+field(bmask,6,.46)+field(canopy,1.8,.59)+field(canopy,5.1,.23)+field(water,1.6,.28)
    ao+=field(paved|road,.64,.19)
    ao=np.uint8(np.clip(ao,0,255))
    lawn=field(grass,.85,.48)+field(canopy,3,.56)+field(edge,4,.28)-field(bmask,3,.26)-field(road,1.4,.18)
    lawn+=field(water,5,.56)
    lawn=np.uint8(np.clip(lawn,0,255))
    light=field(lit,2.7,.94)+field(lit,6.2,.57)+field(major,5,.16)+field(bmask,2.6,.22)
    # Add localized reflected light at civic landmarks and the gate
    accents=plane()
    for x,z,r in [(-147,-71,6),(-147,210,4),(-267,60,4),(-265,-29,4),(-45,68,6),(543,153,12),(789,108,11),(-576,151,3)]:
        cv2.circle(accents,raster((x,z)),round(r*S),220,-1)
    light+=field(accents,3.3,1.2)+field(accents,10,.52)
    light=np.uint8(np.clip(light,0,255))
    inside=blur(cv2.dilate(edge,np.ones((108,108),np.uint8)),26)
    fieldmap=np.stack([ao,lawn,light,inside],axis=2)
    Image.fromarray(fieldmap).save(out/'field.webp',method=4,quality=94,exact=True)
    save('geo',geo)
if __name__=='__main__':bake()

