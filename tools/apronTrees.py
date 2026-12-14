"""Offer measured crowns around the south canteens to the final garden.
Keep the street plan, sports fields and door approaches free. No new
point can be accepted in the browser without room in the existing grove.
"""
from prepare import out, json, math, Point, Polygon, LineString, make_valid, box, save
from shapely import STRtree
import struct
buildings=json.loads((out/'buildings.json').read_text('utf8'))
geo=json.loads((out/'geo.json').read_text('utf8'))
def shape(b):
    a=b['a']
    c,s=math.cos(a),math.sin(a)
    return make_valid(Polygon([(b['x']+x*c-z*s,b['z']+x*s+z*c) for x,z in b['rings'][0]]))
roofs=STRtree([shape(b) for b in buildings if b['rings']])
paving=[LineString(p).buffer(w*.5+.57) for p,w,*_ in geo['roads'] if len(p)>1]
paving+=[make_valid(Polygon(q['rings'][0])).buffer(.62) for q in geo['ground'] if q['kind']!='grass' and len(q['rings'][0])>2]
paving+=[Point(*q[:2]).buffer(.88) for q in geo['lights']]
paving.extend([box(-363,893,-275,926),box(69,751,118,803),box(-181,350,-94,469)])
paved=STRtree(paving)
v=[]
for x,z,h,r,k,p in struct.iter_unpack('<hhBBBB',(out/'trees.bin').read_bytes()):
    x/=20
    z/=20
    if not (-524<x<-176 and 774<z<1033 or -60<x<226 and 647<z<888):continue
    position=Point(x,z)
    if len(paved.query(position,predicate='intersects')):continue
    w=position.distance(roofs.geometries[roofs.nearest(position)])
    if w<2.26:continue
    v.append([x,z,h/10,k,p,round(w,1)])
v.sort(key=lambda a:-a[2])
# Alternate broken drifts of small flowering trees and tall, narrow poplars
# in the gaps between a pair of brick wings. No grid is visible from above.
import random
rng=random.Random(619)
for j in range(9300):
    if j%2==0: x,z=rng.uniform(-456,-215),rng.uniform(824,996)
    else: x,z=rng.uniform(-21,193),rng.uniform(679,866)
    if math.sin(.078*x-.031*z)+.69*math.cos(.086*z+.032*x)<-.04:continue
    position=Point(x,z)
    if len(paved.query(position,predicate='intersects')):continue
    w=position.distance(roofs.geometries[roofs.nearest(position)])
    if not 2.83<w<9.6:continue
    v.append([round(x,2),round(z,2),rng.uniform(5,13),rng.choice([1,1,1,1,2,5,3]),rng.randrange(254),round(w,1)])
# Existing sites have priority. Narrow trees can sit closer to walls here.
taken=[]
for x,z,h,r,k in struct.iter_unpack('<hhBBB',(out/'garden.bin').read_bytes()+(out/'fringe.bin').read_bytes()):
    if -540<x/20<253 and 632<z/20<1044:
        taken.append((x/20,z/20,h*.03))
proposed=[]
for x,z,h,k,p,w in v:
    tall=.5+.28*math.cos(x*.052+z*.076)+.22*math.sin(z*.093-x*.032)
    if (p%5==1 or tall<.18) and h<5:continue
    kind=3 if w<3.6 and h>5 or k==3 else 2 if k==2 else 5 if w<4.4 or k==5 else 1
    f=[0,.392,.326,.207,0,.287][kind]
    H=min(18.2,w*.965/f,(h*1.11+2.12)*(1.01+tall*.34))
    if any((x-u)**2+(z-v)**2<max(3.63,(H*f+r)*.735)**2 for u,v,r in taken):continue
    proposed.append([x,z,round(H,2),kind,p])
    taken.append((x,z,H*f))
save('apronTrees',proposed)
print(len(v),'positions',len(proposed),'retained')

