"""Prepare the extended survey for a second, unpigmented cast of the city.

All geometry in metres, +z south, same origin as tools/prepare.py.
Rows keep the source feature number. Heights with no tag are illustrated
profiles. The paired wall and tree survey never displaces campus buildings.
"""
from prepare import *
import numpy as np
import shapely as sh
import cv2
from collections import defaultdict
import re

area=ROOT/'astra_followup/context_data'
outer=lambda key:json.loads((area/(key+'.geojson')).read_text(encoding='utf8'))['features']
G=json.loads((out/'geo.json').read_text(encoding='utf8'))
R=json.loads((out/'railPlan.json').read_text(encoding='utf8'))
omit=json.loads((ROOT/'tools/rail-exclusions.json').read_text(encoding='utf8'))
school=Polygon(G['boundary'][0]).buffer(0)
def polygons(f):
    c=poly(f['geometry'])
    return Polygon(c[0],c[1:]).buffer(0)
def flat(g):
    return [p for p in sh.get_parts(g) if p.geom_type=='Polygon' and p.area>.48]
def num(t,k,d=0):
    r=re.search(r'-?\d+\.?\d*',str(t.get(k,'')))
    return float(r.group()) if r else d
def records():
    items=outer('buildings')
    return [(i,f['properties'],polygons(f))for i,f in enumerate(items) if num(f['properties']['tags'],'layer')>=0]

# ------------------------- The outer trees --------------------------------
def clearances(x,z,blocks,default=30):
    # All widths and distances are in physical metres. Use the centre of
    # a tree only for a trunk. A few leaves may hang over a lane.
    pts=sh.points(x,z)
    width=np.array([w for p,w in blocks])
    bodies=np.asarray([p for p,w in blocks])
    search=STRtree(bodies)
    ids,parts=search.query(pts,predicate='dwithin',distance=default+np.max(width))
    delta=sh.distance(bodies[parts],pts[ids])-width[parts]
    out=np.full(len(x),float(default))
    np.minimum.at(out,ids,delta)
    return out

def grove():
    from makeOuterWays import load_outer
    roads,lands=load_outer()
    roads=roads+[(p,w,t)for p,w,t,b in G['roads']]
    lands=lands+[(Polygon(p['rings'][0],p['rings'][1:]).buffer(0),p['kind'])for p in G['ground']]
    blocks=[(box(352,976,450,1071),.336),(Point(1120,387).buffer(11.34),1)]+[(g,3.19 if p['id']=='way/72591068' else 1.)for i,p,g in records()]
    a=np.loadtxt(area/'trees.csv',delimiter=',',skiprows=1).T
    X,Z,H,ZR,kit=a
    X=(X-116.32)*85274
    Z=(40.0016-Z)*110540
    # Include the first survey's strip just outside the campus wall too.
    outside=~sh.contains_xy(school.buffer(-2.7),X,Z)
    x,z,v,r0=[b[outside] for b in (X,Z,H,ZR)]
    rd=np.random.default_rng(71044)
    n=len(x)
    k=rd.random(n)
    group=.36*np.sin(x*.084+z*.014)+.42*np.cos(z*.072-x*.048)+.39*np.cos(z*.026+x*.019)
    zone=.3*np.cos(x*.039+z*.037)-.49*np.sin(x*.016-z*.031)+.3*np.sin(x*.011-z*.117)
    # Willow belts, taller road avenues and courtyards use the same species
    # and crown proportions as the coloured part of the model.
    lake=clearances(x,z,[(p,0.)for p,t in lands if t=='water'],14)
    housing=clearances(x,z,blocks,11)
    curb=clearances(x,z,[(LineString(p),w*.5)for p,w,t in roads if len(p)>1],9)
    noPitch=clearances(x,z,[(p,0.)for p,t in lands if t in ('pitch','track','plaza','parking','sand')],3)
    shape=np.where(group>.69,2,np.where(group<-.64,3,np.where(zone>.31,1,0)))
    shape=np.where(k<.086,5,np.where(k<.153,6,np.where(k<.223,2,shape)))
    shape=np.where((v<4.8)&(k<.71),7,np.where((k>.74)&(v>10.5),1,shape))
    shape=np.where((lake<11.4)&(v>4.9)&(rd.random(n)>.275),4,shape)
    # Suppress false tree heights on low rooftop planting and along wires.
    # Keep horizontal gesture at a distance, even for the small pupils.
    h=np.clip(v*(1.08+.384*rd.random(n))*.827+r0*.411,2.98,22.74)
    h=np.where(shape==7,np.clip(h,2.55,6.38),h)
    h=np.where(housing<4.1,np.minimum(h,6.31+housing*1.44),h)
    r=np.array([.422,.391,.289,.21,.444,.327,.231,.486])[shape]*h
    # Reserve the measured centre-lines of all visible tracks. The small
    # parallel promenade is west of the metro for the station approach.
    railway=[]
    for k in ['metro','express']:
        t=R[k]
        for aa,bb in zip(t,t[1:]):
            line=LineString([aa[:2],bb[:2]])
            railway.append((line,5.73))
            if k=='metro' and aa[1]<1376 and bb[1]>816:
                railway.append((LineString([(aa[0]-3.8,aa[1]),(bb[0]-3.8,bb[1])]),5.73))
    for m in R['motorway']:
        railway.append((LineString([f[:2]for f in m['path']]),12.69))
    railway.append((box(1011,1132,1022,1155),.72))
    rail=clearances(x,z,railway,7)
    use=(housing>r*.667)&(curb>.19+.124*r)&(rail>r*.51)&(lake>.14)&(noPitch>.11)&(v>2.48)
    # Leave a few sheltered clearings for tree shadows and ground cover.
    priority=h*(.72+.623*rd.random(n))*(.947+.21*zone)
    use&=(rd.random(n)>.108+.334*np.clip(-group-.322,0,1))
    print('Canopy candidates',n,'clear of buildings and roads',int(sum(use)),flush=True)
    cell=defaultdict(list)
    keep=[]
    for i in np.where(use)[0][np.argsort(-priority[use])]:
        a,b=x[i],z[i]
        u,w=math.floor(a/17),math.floor(b/17)
        rad=r[i];high=h[i]
        limit=.713+.052*max(0,group[i])
        if any((a-c)**2+(b-d)**2<max(3.28,(rad+R1)*(.56 if high<y*.61 else limit))**2
              for j in range(u-1,u+2)for t in range(w-1,w+2)
              for c,d,R1,y in cell.get((j,t),())):continue
        cell[(u,w)].append((a,b,rad,high))
        keep.append(i)
    keep=np.array(keep)
    data=np.zeros(len(keep),dtype=[('x','<i2'),('z','<i2'),('h','u1'),('a','u1'),('g','u1')])
    data['x']=np.rint(10*x[keep]);data['z']=np.rint(10*z[keep])
    data['h']=np.rint(10*h[keep]);data['a']=rd.integers(256,size=len(keep))
    data['g']=4*shape[keep]+rd.integers(2,size=len(keep))*np.isin(shape[keep],[0,1,4,5])
    (out/'outerGrove.bin').write_bytes(data.tobytes())
    print('Tree groups',len(keep),Counter(map(int,shape[keep])),'metres from railway clearance',round(min(rail[keep]-r[keep]*.5),2),flush=True)

# --------------------- Architecture of the neutral cast -------------------
# See research/plaster.md. Sizes record the visible structure, rather than
# the area of the first tenant sharing the outline. Basement tags are
# excluded. Known tag values win unless this is a surveyed special piece.
profiles={
    44:(13,37,'pagoda'),2323:(1,1.07,'terrace'),547:(1,4.81,'station'),
    247:(2,8.46,'strip'),268:(14,53,'tower'),537:(13,53.2,'sohu'),
    539:(9,37.7,'curve'),543:(12,48,'tower'),548:(3,12.9,'hotel'),
    552:(25,95.68,'park'),555:(25,95.68,'park'),541:(25,95.68,'park'),553:(25,95.68,'park'),
    444:(14,43.6,'flats'),624:(10,38.52,'tower'),
    673:(7,24,'block'),674:(2,7.83,'retail'),719:(2,7.66,'retail'),
    1958:(18,70.58,'square'),1959:(18,70.58,'square'),1982:(20,76,'square'),
    2092:(5,21.61,'curve'),2259:(20,76,'square'),
    2580:(1,4.53,'glasshouse'),2742:(15,51,'graduate'),2764:(12,48.5,'labs'),2889:(13,44,'graduate'),
    **{i:(17,53.3,'towerhome') for i in range(691,695)},
    **{i:(14,55.6,'tower')for i in [2736,2737,2738,2824]},
}
scape=re.compile('轩|庙|亭|塔|斋|馆舍|廊|寺|庵|观音|台榭|宫门|殿|故居|西楼遗址|园林|拂水|岛居')
villa=re.compile('公寓|住宅|嘉园|居民|家园|小区|宿舍|家属|楼[房号]|家属院|里[0-9]+号')
tower=re.compile('大厦|酒店|商业|写字楼|中心大楼|科技园|银行大楼|国际大厦|广场[A-E]座|办公大楼')
camp=re.compile('学校|学院|教学|馆|实验|工学|科学|理科|楼群|医院|图书|体育|食堂|办公室')
def classify(i,t,title,p,b):
    if i in profiles:return profiles[i]
    x,z,w,d=[b[k]for k in ('x','z','w','d')]
    aspect=max(w,d)/max(.01,min(w,d))
    area=p.area
    width=min(w,d)
    dep=2*area/p.length
    building=t.get('building','part')
    roof=t.get('roof:shape','')
    numeric=num(t,'building:levels')
    h=num(t,'height')
    if building=='ruins':
        return 1,.83,'terrace'
    if building in ['roof','hut','pavilion'] or title=='gate':return 1,4.66,'shed'
    if building in ['greenhouse']:return 1,h or 3.92,'glasshouse'
    if building in ['grandstand','stadium']:return numeric or 1,h or 7.26,'stand'
    if building=='part':
        kind='slice'
    elif building=='bungalow' or scape.search(title) or (x<-1050 and z< -320 and area<511):
        kind='courtyard'
    elif building in ['school','hospital','university','college','kindergarten'] or camp.search(title):
        kind='campus'
    elif building in ['residential','apartments','house','dormitory']or villa.search(title)or (aspect>2.4 and 6<width<21 and area>252):
        kind='flats'
    elif building in ('commercial','office','hotel','hotel;yes','public')or tower.search(title):
        kind='tower' if area>443 and width>19 else 'block'
    elif building in ['service','retail','train_station']or area<174:
        kind='retail'
    elif dep>19 and 0<x<992 and z>800:kind='block'
    elif aspect>1.45 and 11<width<37 and area>506:kind='flats'
    else:kind='block'
    if x<-930 and 560<z<1430 and kind=='block'and area<860:kind='campus'
    if not numeric:
        if area<51 or width<4.31:numeric=1
        elif kind=='flats':
            numeric=2 if area<200 else 4 if area<342 else (6 if aspect>2.11 else 7) if area<1660 else 10
            if 690<x<925 and 1150<z<1447 and width>21:numeric=15
            if 1087<x<1380 and -1283<z< -692 and area>680:numeric=12
        elif kind=='tower':
            numeric=8 if area<822 else 12 if area<1220 else 16 if area<3400 else 10
        elif kind=='campus':numeric=1 if area<179 else 2 if area<376 else 4 if area<1672 else 5
        elif kind=='courtyard':numeric=1 if width<13.5 or area<428 else 2
        elif kind=='retail':numeric=1 if area<264 else 2
        else:numeric=1 if area<191 else 3 if area<631 else 5 if area<3759 else 6
    floor={'flats':3.13,'campus':3.98,'courtyard':3.76,'tower':3.942,'retail':3.56}.get(kind,3.55)
    if h and not t.get('building:levels'):numeric=max(1,round((h-.4)/floor))
    if kind=='tower' and numeric<6:kind='block'
    if kind=='flats'and numeric>=11 and aspect<1.73:kind='towerhome'
    return max(1,int(numeric)),h or round(numeric*floor+.49,2),kind

def plantroom(q,angle):
    # An actual interior point, even for a stepped T, U or courtyard block.
    # Polylabel gives the circle tangent to the corridor. Its nearest edge
    # rules out roof fittings over the void or on top of a parapet.
    if q.area<145:return []
    pole=sh.maximum_inscribed_circle(q,tolerance=.325)
    if pole.is_empty or pole.length<3.71:return []
    x,z=pole.coords[0]
    return [round(x,2),round(z,2),round(min(13,pole.length),2)]
def buildings():
    allb=records()
    railwayBuildings,railwayRoads=(set(omit[n])for n in ('buildings','roads'))
    capture=lambda k,ids:[i for i,f in enumerate(load(k))if f['properties']['id']in ids]
    reserved=dict(homes=capture('buildings',railwayBuildings),bridges=capture('roads',railwayRoads))
    # Footprint records plus parts: remove the occupied volume of the parts
    # before extruding the parent so gabled roofs and open courts survive.
    groups=[p for i,t,p in allb if 'building:part'in t['tags']and not t['in_kit']]
    parts=STRtree(groups)
    seen=[];holes=0;boxout=[]
    for i,t,p in allb:
        # 199 describes the same shaft as our thirteen-eave tower. 867
        # duplicates the dining hall in English. Neither is a second roof.
        if i in (199,867,797,702,1052):continue
        if t['in_kit']or t['id']in railwayBuildings:continue
        tags=t['tags'];title=t.get('name')or''
        roof=tags.get('roof:shape','')
        if 'building:part'not in tags and not p.is_empty:
            near=[groups[j]for j in parts.query(p,predicate='intersects') if p.intersection(groups[j]).area>.77*groups[j].area]
            if near:
                free=p.difference(sh.union_all(near))
                if free.area<.093*p.area:
                    boxout.append(i)
                    continue
                if free.area<.911*p.area:p=free.buffer(-.24).buffer(.24,join_style='mitre').simplify(.33)
        for g in flat(p):
            g=sh.orient_polygons(g.simplify(.062),exterior_cw=True)
            if g.is_empty or g.area<.92:continue
            b=local(g)
            x,z,w,d=[b[k]for k in ('x','z','w','d')]
            if min(w,d)<.31:continue
            n,h,kind=classify(i,tags,title,g,b)
            # The supplied outline incorporates the open courts in the
            # two Shuangqing residence wings. Reinstate them from the roof
            # study. Leave a slim walkway on the fourth side.
            if i in (2742,2889):
                a=-w*.5+16.6;y=d*.5-14.9;u=-d*.5+15.6;q=w*.5-4.22
                b['rings'].append([[round(a,2),round(u,2)],[round(q,2),round(u,2)],[round(q,2),round(y,2)],[round(a,2),round(y,2)]])
            if i==2764:
                b['rings'].append([[-11,-10],[11,-10],[11,8],[-11,8]])
            base=round(min(max(0,num(tags,'min_height')),h-.52),2)
            if base>=.5:n=max(1,int(n*(h-base)/h+.5))
            if kind in ('courtyard','station','shed','glasshouse')and i!=2580 and not roof:roof='hipped' if kind=='courtyard'else 'gabled'
            if t['tags'].get('building')=='house' and not roof and n<4:roof='gabled'
            if kind=='flats' and max(w,d)/min(w,d)>3 and n<=7 and z>1190 and not roof:roof='gabled'
            rise=num(tags,'roof:height')
            if not rise and roof and roof!='flat':
                rise=round(min(h*.36,min(w,d)*(.13 if n>4 else .253),3.66),2)
            roof='p' if roof=='pyramidal' else 'g' if roof=='gabled' else 's' if roof=='dome' else 'h' if roof and roof!='flat' else ''
            # Data include uneven siheyuan wings and roof sections.
            # Near-rectangles can keep a short overhang. A bent building
            # gets a roof from an inset ridge inside the real polygon.
            g1=Polygon(b['rings'][0],b['rings'][1:]).buffer(0)
            if not g1.is_valid or g1.area<1:continue
            inset=[]
            if rise and g.area/(w*d)<.887:
                for sect in flat(g1):
                    for tri in sh.get_parts(sh.constrained_delaunay_triangles(sect)):
                        # A triangle fan of independent peaks would form a
                        # sawtooth. Join interior bisectors at the same
                        # height in both neighbouring cells.
                        if tri.area<.21:continue
                        c=tri.centroid
                        pitch=lambda t:round(min(1,t.distance(sect.boundary)/max(.76,min(w,d)*.249)),2)
                        q=[[round(c.x,2),round(c.y,2),max(.061,pitch(c))]]
                        r=list(tri.exterior.coords)
                        for u,v in zip(r,r[1:]):
                            m=Point(.5*(u[0]+v[0]),.5*(u[1]+v[1]))
                            q.append([round(u[0],2),round(u[1],2),0])
                            if pitch(m)>.01:q.append([round(m.x,2),round(m.y,2),pitch(m)])
                        q[0][2]=max(q[0][2],.85*max(v[2]for v in q))
                        inset.append(q)
            room=plantroom(g1,b['a']) if not roof and n>1 else []
            holes+=len(b['rings'])-1
            # Do not ship the entire tag dictionary to draw a plaster cast.
            seen.append([i,x,z,b['a'],w,d,n,h,kind,roof,rise,base,b['rings'],room,inset])
    save('cityPlan',dict(plates=seen,**reserved))
    print('Outer buildings',len(seen),'courts',holes,'covered by sub-parts',len(boxout))
    print(reserved,Counter(v[8] for v in seen))
    print('Archive',int((out/'cityPlan.json').stat().st_size/1000),'KB')
if __name__=='__main__':
    if len(sys.argv)<2 or 'grove'in sys.argv:grove()
    if len(sys.argv)<2 or 'buildings'in sys.argv:buildings()
