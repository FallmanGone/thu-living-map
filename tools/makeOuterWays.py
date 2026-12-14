"""Compile streets and land outside the first campus sample.

Coordinates use prepare.proj, in metres. Geography © OpenStreetMap
contributors (ODbL), from the supplied astra_followup/context_data.

load_outer() is the vegetation pass's public API. It has no write effects.
Run python tools/makeOuterWays.py to rebuild the rendering data.
"""
import json
import math
import struct
import time
from bisect import bisect_right
from itertools import accumulate
from random import Random
from collections import defaultdict
from pathlib import Path
from typing import NamedTuple
from functools import lru_cache
try:
    from .prepare import ROOT, proj, poly, local, Polygon, LineString, box, Point, STRtree
except ImportError:
    from prepare import ROOT, proj, poly, local, Polygon, LineString, box, Point, STRtree
import shapely as sh
import numpy as np

SOURCE = ROOT/'astra_followup/context_data'
DATA = ROOT/'src/data'
EXTENT = box(-2046, -2365, 2216, 2276)
# The original pavement compiler uses ten 240 m grid cells on each axis.
# in_kit describes ownership, *not* whether the way fits inside that grid.
PAVED = box(-1200, -1200, 1200, 1200)
PLAN = json.loads((DATA/'railPlan.json').read_text(encoding='utf8'))
RAIL = set(map(int, PLAN['walk'])) | {128686401, 313488922}
TAKEN = json.loads((ROOT/'tools/rail-exclusions.json').read_text(encoding='utf8'))
ELEVATED = {int(k.split('/')[-1]) for k in TAKEN['roads']} - RAIL
SUNSET = {1190712290,1557759981}
# The aerial shows a turning area at the two ends of the expressway
# reserve north of Yuequan Road, not two unconnected rounded road tips.
TURN = [826.32,-891.015,.8613]
STAIR_LEGS = {
    121778746,121778749,270313335,270313337,270313338,270313339,270313340,
    270313341,270313344,1037955403,1037955404,1136486920,121511484,136597109,
    136597111,139881152,691833992,121991167,352256542}
TILE = 440
START = time.perf_counter()


def report(*values):
    print('%6.1fs'%(time.perf_counter()-START), *values, flush=True)


class Road(NamedTuple):
    path: LineString
    width: float
    kind: str
    key: int
    raised: bool
    kit: bool


class Land(NamedTuple):
    polygon: Polygon
    kind: str
    key: int
    name: str
    kit: bool


def records(name):
    source = json.loads((SOURCE/(name+'.geojson')).read_text(encoding='utf8'))
    for f in source['features']:
        p = f['properties']
        yield int(p['id'].split('/')[-1]), p, f['geometry']


def parts(g, kind='Polygon'):
    if g.is_empty:
        return
    if g.geom_type == kind:
        if g.length > .025 and (kind != 'Polygon' or g.area > .012):
            yield g
    elif hasattr(g, 'geoms'):
        for item in g.geoms:
            yield from parts(item, kind)


def surfaces(g):
    seq = g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    for unit in seq:
        rings = poly({'coordinates':unit})
        if not rings or not rings[0]:
            continue
        q = Polygon(rings[0], rings[1:])
        if not q.is_valid:
            q = sh.make_valid(q)
        yield from parts(sh.intersection(q, EXTENT, grid_size=.01))


def xy(shape):
    return [(round(x,2), round(z,2)) for x,z in shape.coords]


def smooth(path, width):
    """Same rounded corners as the original promenade. Leave ends fixed."""
    if len(path.coords) <= 2:
        return path
    a=path.coords[0]
    samples=[a]
    for b,c in zip(path.coords[1:-1], path.coords[2:]):
        l=math.dist(a,b)
        h=math.dist(b,c)
        t=min(l*.38,h*.38,4.42,width*.65)
        if t<.187 or ((b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1]))>.9973*l*h:
            samples.append(b)
        else:
            for i in range(5):
                s=i*.25
                samples.append(tuple(round(b[k]+((a[k]-b[k])*(1-s)**2/l +
                                    (c[k]-b[k])*s*s/h)*t,2) for k in (0,1)))
        a=b
    return LineString([*samples,path.coords[-1]])


def read_roads():
    for key,p,g in records('roads'):
        if key in RAIL:
            continue
        # A flight of stairs leading up to a crossing sometimes retains
        # highway=steps without the bridge tag of the connected deck.
        raised = p['bridge'] or key in STAIR_LEGS
        kind = p['highway']
        width = float(p['width'])
        if key in SUNSET:
            width = 10.16
        elif raised and kind in ('footway','cycleway','steps'):
            # OSM fallback widths do not include the parapets.
            width += .64 if kind=='footway' else .42
        q = sh.remove_repeated_points(LineString([proj(o) for o in g['coordinates']]), .001)
        if not raised:
            q = smooth(q,width)
        for line in parts(q.intersection(EXTENT),'LineString'):
            yield Road(line, width, kind, key, raised, p['in_kit'])


def additional_plazas():
    # Small public forecourts visible on the aerials but not separate land
    # records in OSM. Keep the existing planted beds, paths and kerb lines.
    for name,x,z,a,w,d in [
        ('北厅',991,1079,-.031,38,26),('南厅',993,1136,-.031,39,27),
        ('书店前庭',1058,1148.96,-.129,29.2,23.7),
        ('五道口商场西北角',1094.8,1147.2,-.024,48.6,20.7),
        ('五道口商场北廊',1137.1,1146.2,-.024,48.21,12.44),
        ('五道口商场西廊',1086.7,1181.2,-.024,14.66,68.44),
        ('五道口工人俱乐部前庭',1136.5,1062.4,-.035,35.3,21.2)]:
        c,s=math.cos(a),math.sin(a)
        q=Polygon([(x+u*w*c-v*d*s,z+u*w*s+v*d*c)
                   for u,v in [(-.5,-.5),(-.5,.5),(.5,.5),(.5,-.5)]])
        yield Land(q,'plaza',-1,name,False)


def read_lands():
    for key,p,g in records('ground'):
        # A track and the corresponding multipolygon describe the same
        # outer oval of PKU's May Fourth Stadium. Use its relation once.
        if key==783033430:
            continue
        for q in surfaces(g):
            if key==1409396369:
                # The loop is a running path in a wooded park. A solid
                # polygon would clear the whole grove of trees.
                for loop in parts(q.boundary.buffer(1.927,quad_segs=3)):
                    yield Land(loop,'track',key,p.get('name',''),p['in_kit'])
                continue
            yield Land(q,p['class'],key,p.get('name',''),p['in_kit'])
    yield from additional_plazas()


@lru_cache(maxsize=1)
def survey():
    return list(read_roads()), list(read_lands())


def load_outer():
    """Return (roads, lands) for exterior vegetation in projected metres.

    roads contains ([(x,z),…], total_width, highway_kind). Include bridges
    and previously unrendered tails of roads already in the first survey.
    lands contains (shapely.Polygon, kind), including separate islands
    and interior rings. The rail survey uses its own clearances.
    """
    routes, lands=survey()
    paths=[]
    for r in routes:
        if r.kit and r.key not in ELEVATED:
            if r.raised or PAVED.covers(r.path):
                continue
            lines=parts(r.path.difference(PAVED),'LineString')
        else:
            lines=[r.path]
        paths.extend((xy(line),r.width,r.kind) for line in lines)
    paths.extend([([(1044.7,1754.9),(1050.11,1791.19)],13.2,'footway'),
                  ([(1065.2,1877.87),(1070.2,1914.6)],13.2,'footway')])
    return paths, [(f.polygon,f.kind) for f in lands if not f.kit]


def merged(items, precision=.01):
    items=list(items)
    if not items:
        return Polygon([])
    return sh.union_all(items,grid_size=precision)


def cut(a,b):
    return sh.difference(a,b,grid_size=.01)


def indexed(items):
    return STRtree(list(items))


def nearby(tree,shape,d=0):
    points=tree.query(shape,predicate='dwithin',distance=d)
    return tree.geometries[points]


def around(x,z,w,d,a=0):
    c,s=math.cos(a),math.sin(a)
    return Polygon([(x+u*w*c-v*d*s,z+u*w*s+v*d*c)
                     for u,v in [(-.5,-.5),(-.5,.5),(.5,.5),(.5,-.5)]])


class Alignment:
    """A compact linear reference for cutting lane lines and ramps."""
    def __init__(self,path):
        self.path=path
        self.points=list(path.coords)
        lengths=[math.dist(a,b) for a,b in zip(self.points,self.points[1:])]
        self.ts=[0,*accumulate(lengths)]
        self.length=self.ts[-1]
        self.dir=[]
        for j,p in enumerate(self.points):
            a,b=self.points[max(j-1,0)],self.points[min(j+1,len(self.points)-1)]
            d=max(.0001,math.dist(a,b))
            self.dir.append(((b[0]-a[0])/d,(b[1]-a[1])/d))

    def sample(self,t):
        t=max(0,min(t,self.length))
        i=min(len(self.ts)-2,bisect_right(self.ts,t)-1)
        f=(t-self.ts[i])/max(self.ts[i+1]-self.ts[i],.0001)
        x,z=self.points[i]
        X,Z=self.points[i+1]
        c,s=self.dir[i]
        C,S=self.dir[i+1]
        u,v=c+f*(C-c),s+f*(S-s)
        d=max(.001,math.hypot(u,v))
        return x+(X-x)*f,z+(Z-z)*f,u/d,v/d

    def at(self,t,w=0):
        x,z,c,s=self.sample(t)
        return x-s*w,z+c*w

    def span(self,a,b,offset=0):
        samples=[a,*[v for v in self.ts if a+.1<v<b-.1],b]
        return [self.at(t,offset) for t in samples]


def omit(intervals,length,eps=.04):
    last=0
    for start,end in sorted(intervals):
        if start-last>eps:
            yield last,min(length,start)
        last=max(last,end)
        if last>=length:
            break
    if length-last>eps:
        yield last,length


def cell(x,z):
    return (math.floor(x/TILE)*TILE + TILE//2, math.floor(z/TILE)*TILE + TILE//2)


def centers():
    for x in range(-5,6):
        for z in range(-6,6):
            cell=box(x*TILE,z*TILE,(x+1)*TILE,(z+1)*TILE)
            if cell.intersects(EXTENT):
                yield x*TILE+TILE//2,z*TILE+TILE//2,cell


def bank_table(land):
    return indexed(g.polygon for g in land if g.kind=='water')


def pavement(roads):
    categories=defaultdict(list)
    for r in roads:
        if r.raised:
            continue
        if r.kit and PAVED.buffer(-10).covers(r.path):
            continue
        q=r.path.buffer(r.width*.5,quad_segs=5)
        if r.kit:
            q=q.difference(PAVED.buffer(-.072))
        if not q.is_empty:
            categories[1 if r.width<4 else 2 if r.width<7 else 3].append(q)
    x,z,a=TURN
    end=Point(x-3.606*math.cos(a),z-3.606*math.sin(a))
    categories[3].append(end.buffer(16.472,quad_segs=16))
    raw=[merged(categories[k]).simplify(.064) for k in (1,2,3)]
    report('Pavement union',sum(sh.get_num_coordinates(r) for r in raw))
    # Apply the same gentle fillet as the campus to the outside edge.
    merged_roads=merged(raw)
    total=merged_roads.buffer(.62,quad_segs=3).buffer(-.62,quad_segs=3).simplify(.082)
    total=sh.intersection(total,EXTENT,grid_size=.01)
    report('Pavement edge',sh.get_num_coordinates(total))
    return [total,raw[1],raw[2]]


def rewrite_edges(surface,avoid):
    """Keep the campus triangulation/old paths. Snip only old coping that
    crosses newly opened ends. Also remove new kerbs across old streets."""
    src=memoryview((DATA/'promenade.bin').read_bytes())
    dst=bytearray()
    core=[]
    pos=0
    hidden=surface.buffer(.184,quad_segs=2).intersection(PAVED.buffer(3))
    cuts=indexed([*parts(hidden),*avoid.geometries])
    # Keep only the original low path cap. It covers the other two layers.
    batch=[]
    modified=0
    while pos < len(src):
        initial=pos
        kind,x,z,n=struct.unpack_from('<BhhH',src,pos)
        pos+=7
        coords=np.frombuffer(src,dtype='<i2',count=n*2,offset=pos).reshape(-1,2)*.01+(x,z)
        pos+=4*n
        if kind!=0:
            if batch:
                area=Polygon(batch[0],batch[1:])
                if not area.is_valid:
                    area=sh.make_valid(area)
                core.extend(parts(area))
                batch=[]
        if kind==1 or (kind==0 and batch):
            batch.append(coords)
        if kind!=4:
            dst.extend(src[initial:pos])
            continue
        q=LineString(coords)
        holes=nearby(cuts,q)
        if not len(holes):
            dst.extend(src[initial:pos])
            continue
        modified+=1
        edge=q.difference(merged(holes))
        for line in parts(edge,'LineString'):
            if line.length<.175:
                continue
            line=sh.set_precision(line,.01)
            if line.is_empty:
                continue
            offsets=np.rint((np.asarray(line.coords)-(x,z))*100).astype('<i2')
            dst.extend(struct.pack('<BhhH',kind,x,z,len(offsets)))
            dst.extend(offsets.tobytes())
    if batch:
        core.append(Polygon(batch[0],batch[1:]).buffer(0))
    (DATA/'outerWaysJoin.bin').write_bytes(dst)
    report('Core',len(core),'polygons,',modified,'openings,',len(dst),'bytes')
    return core


def clipped_edges(q,avoid,border=.2):
    # Clip a tile at a time. This keeps the giant context polygons out of
    # the more expensive line/area intersections at the campus seam.
    paths=indexed(parts(q.boundary,'LineString'))
    bounds=EXTENT.buffer(-border)
    for x,z,rect in centers():
        selected=nearby(paths,rect)
        if not len(selected):
            continue
        lines=sh.intersection(sh.multilinestrings(selected),rect.intersection(bounds),grid_size=.01)
        banned=nearby(avoid,rect)
        if len(banned):
            pieces=list(parts(lines,'LineString'))
            if not pieces:
                continue
            lines=cut(sh.multilinestrings(pieces),merged(banned))
        for line in parts(lines,'LineString'):
            if line.length>.16:
                yield x,z,line


def curb_lines(roads,outer):
    avoid=[]
    for r in roads:
        if not r.raised:
            continue
        radius=r.width*.59+.45
        for v in (r.path.coords[0],r.path.coords[-1]):
            avoid.append(Point(v).buffer(radius,quad_segs=3))
    # Inclined walks and bridge ends are modelled by the railway pass.
    for points in PLAN['walk'].values():
        for p in [points[0],points[-1]]:
            avoid.append(Point(p).buffer(2.47,quad_segs=3))
    for way in PLAN['motorway']:
        for p in (way['path'][0],way['path'][-1]):
            avoid.append(Point(p[:2]).buffer(9,quad_segs=3))
    core=rewrite_edges(outer,indexed(avoid))
    band=PAVED.boundary.buffer(2)
    for q in core:
        pad=q.buffer(.156,quad_segs=2)
        # The original road ends exactly at the paving grid, so only the
        # cap across the seam needs suppression, not the following sides.
        if pad.intersects(band):
            pad=pad.intersection(PAVED.buffer(.107))
        avoid.append(pad)
    lines=list(clipped_edges(outer,indexed(avoid)))
    report('New coping',len(lines),'runs,',sum(len(q.coords) for _,_,q in lines),'corners')
    return lines,core


def offsets(coords,x,z):
    pts=np.rint((coords-(x,z))*100)
    assert pts.max()<=32767 and pts.min()>=-32768
    return pts.astype('<i2')


def triangulate(polygons,x,z):
    """GEOS constrained triangles. Re-use every vertex across the caps,
    including vertices around ponds and interior rings of city blocks."""
    tri=sh.get_parts(sh.constrained_delaunay_triangles(polygons))
    if not len(tri):
        return np.empty((0,2),dtype='<i2'),np.empty(0,dtype='<u2')
    a=sh.get_coordinates(tri).reshape(-1,4,2)[:,:3,:].copy()
    first=a[:,1]-a[:,0]
    second=a[:,2]-a[:,0]
    area=first[:,0]*second[:,1]-first[:,1]*second[:,0]
    a[area>0]=a[area>0,::-1]
    pts=offsets(a.reshape(-1,2),x,z)
    v,i=np.unique(pts.view('<u4'),return_inverse=True)
    assert len(v)<65535
    return v.view('<i2').reshape(-1,2),i.flatten().astype('<u2')


class Pack:
    """Flat caps, coping, lane paint and premeasured wheel marks in a
    single fetch. XY data uses centimetre offsets from each tile centre."""
    def __init__(self):
        self.tiles=defaultdict(lambda:defaultdict(list))
        self.runs=defaultdict(list)
        self.marks=defaultdict(list)
        self.metrics=defaultdict(list)

    def caps(self,kind,shapes):
        tree=indexed(shapes)
        for x,z,rect in centers():
            choices=nearby(tree,rect)
            if not len(choices):
                continue
            trimmed=sh.intersection(choices,rect,grid_size=.01)
            for item in trimmed:
                self.tiles[x,z][kind].extend(parts(item))

    def stripe(self,kind,width,points):
        marks=[]
        for x,z in points:
            p=max(-2046,min(x,2216)),max(-2365,min(z,2276))
            if not marks or math.dist(marks[-1],p)>.031:
                marks.append(p)
        if len(marks)<2:
            return
        m=marks[len(marks)//2]
        tile=cell(*m)
        if any(abs(p[0]-tile[0])>=326 or abs(p[1]-tile[1])>=326 for p in marks):
            q=Alignment(LineString(marks))
            n=math.ceil(q.length/90)
            for j in range(n):
                self.stripe(kind,width,q.span(j*q.length/n,(j+1)*q.length/n))
        else:
            self.marks[tile].append((kind,width,marks))

    def routes(self,roads):
        # Campus paths are already in rut.js, including their long tails.
        for r in roads:
            if r.kit or r.raised:
                continue
            start=0
            line=r.path
            while start < line.length-.012:
                end=min(line.length,start+494)
                if end-start>=.012:
                    from shapely.ops import substring
                    path=substring(line,start,end)
                    if path.geom_type=='LineString':
                        path=sh.remove_repeated_points(sh.set_precision(path,.01),.001)
                        if not path.is_empty and path.length>.02:
                            a,b,c,d=path.bounds
                            self.metrics[round((a+c)/2),round((b+d)/2)].append((r.width,path,start))
                start=end

    def write(self):
        body=bytearray(b'OW01')
        keys=sorted(set(self.tiles)|set(self.runs)|set(self.marks))
        metrics=sum(len(a) for a in self.metrics.values())
        segs=sum(len(line.coords)-1 for items in self.metrics.values() for _,line,_ in items)
        segs+=sum(len(line.coords)-1 for rows in self.runs.values() for line in rows)
        body.extend(struct.pack('<III',len(keys),metrics,segs))
        vertices=indices=0
        for x,z in keys:
            groups=self.tiles[x,z]
            edges=self.runs[x,z]
            marks=self.marks[x,z]
            body.extend(struct.pack('<hhHHI',x,z,len(groups),len(edges),len(marks)))
            for k,polys in sorted(groups.items()):
                pts,idx=triangulate(polys,x,z)
                body.extend(struct.pack('<HHI',k,len(pts),len(idx)))
                body.extend(pts.tobytes())
                body.extend(idx.tobytes())
                vertices+=len(pts)
                indices+=len(idx)
            for line in edges:
                pts=offsets(np.array(line.coords),x,z)
                body.extend(struct.pack('<H',len(pts)))
                body.extend(pts.tobytes())
            for kind,w,pts in marks:
                body.extend(struct.pack('<BBH',kind,round(w*100),len(pts)))
                body.extend(offsets(np.asarray(pts),x,z).tobytes())
        for (x,z),routes in self.metrics.items():
            for w,q,s in routes:
                pts=np.asarray(q.coords)
                # Distance and offset at every vertex preserve dashes and
                # irregular footprints over an otherwise invisible seam.
                dist=np.linalg.norm(np.diff(pts,axis=0),axis=1)
                t=np.rint(np.cumsum(dist)*100)
                p=np.empty((len(pts),3),dtype='<i2')
                p[:,:2]=offsets(pts,x,z)
                p[0,2]=0
                p[1:,2]=t.astype('<u2').view('<i2')
                body.extend(struct.pack('<hhHHf',x,z,len(pts),round(w*100),s))
                body.extend(p.tobytes())
        (DATA/'outerWays.bin').write_bytes(body)
        report('Floor triangles',indices//3,'vertices',vertices,'tiles',len(keys),
               'rut segments',segs,'total bytes',len(body))


HIGH={'trunk','motorway'}
AVENUE={'primary','secondary','tertiary'}


def street_marks(pack,roads):
    visible=[r for r in roads if r.width>=4.45 and not r.raised and r.path.length>1]
    routes=indexed(r.path for r in visible)
    lines=[Alignment(r.path) for r in visible]
    wide=[]
    def opposite(i,road,t):
        x,z,c,s=lines[i].sample(t)
        p=Point(x,z)
        best=math.inf
        for j in routes.query(p,predicate='dwithin',distance=road.width*1.92):
            if j==i or visible[j].kind!=road.kind:
                continue
            other=lines[j]
            X,Z,C,S=other.sample(other.path.project(p))
            if C*c+S*s>-.72:
                continue
            shift=s*(X-x)-c*(Z-z)
            if shift>.26*road.width and abs(c*(X-x)+s*(Z-z))<4:
                best=min(best,shift)
        return best

    def paint_lanes(i,r,a,b):
        road=lines[i]
        mid=(a+b)*.5
        d=opposite(i,r,mid)
        dual=math.isfinite(d) or r.kind in HIGH
        # Separate carriageways often overlap at this survey's nominal
        # width. A single stripe never strays into the opposing lanes.
        right=r.width*.5-.63
        left=min(right,d*.5-.48)
        count=max(2,round((right+left)/3.45))
        if not dual and count%2:
            count+=1
        direct=17 if r.kind in HIGH else 7.86
        width=.136 if r.kind=='tertiary' else .158
        def line(t,u,offset,k=0,w=width):
            pack.stripe(k,w,road.span(t,u,offset))
        if r.kind!='tertiary':
            line(a,b,-left,1 if d<r.width+.7 else 0)
            line(a,b,right)
        for j in range(1,count):
            off=(right+left)*j/count-left
            if not dual and j*2==count:
                if r.width>=11:
                    for sign in [-1,1]:
                        line(a,b,off+.149*sign,1)
                else:
                    line(a,b,off,1)
                continue
            lo=a
            while b-lo>1.132:
                hi=min(lo+direct*.426,b)
                line(lo,hi,off)
                lo+=direct
        # White stop bars and stripes stay on the approach to a junction.
        if r.kind not in HIGH and b-a>20:
            for stop,at,sign in ((a,a-2.766,-1),(b,b+2.766,1)):
                if at-.73<0 or at+.73>road.length:
                    continue
                if not any(abs(stop-q)<.05 for q in crossing):
                    continue
                if not dual or sign==1:
                    start=-left if dual else 0
                    pack.stripe(0,.238,[road.at(stop-.17,start),road.at(stop-.17,right)])
                n=max(3,round((left+right+.264)/.931))
                for j in range(n):
                    q=-left+(right+left)*(j+.5)/n
                    line(max(0,at-1.683),min(road.length,at+1.683),q,2,.452)

    for i,r in enumerate(visible):
        if r.kind not in HIGH|AVENUE:
            continue
        main=lines[i]
        L=main.length
        if r.kind in AVENUE:
            wide.append(main.path.buffer(r.width*.5+1.717,quad_segs=4))
        block=[]
        crossing=[]
        if r.key==241919803:
            block.append((0,48))
        if r.key==241919804:
            block.append((L-48,L))
        for j in routes.query(main.path,predicate='intersects'):
            if i==j:
                continue
            alt=lines[j]
            encounter=main.path.intersection(alt.path)
            pts=sh.get_coordinates(encounter)
            for u,v in pts:
                p=Point(u,v)
                t=main.path.project(p)
                _,_,c,s=main.sample(t)
                _,_,C,S=alt.sample(alt.path.project(p))
                sine=abs(c*S-s*C)
                if sine<.36:
                    continue
                major=visible[j].kind in AVENUE
                pad=min(21.,(visible[j].width*.5+.636)/sine)+(.7 if not major else 5.077)
                block.append((t-pad,t+pad))
                if major:
                    crossing.extend((t-pad,t+pad))
        # Most traffic at Wudaokou reaches the station past the two
        # signal crossings. Keep the centre under the platforms clear.
        for a,b in omit(block,L):
            if b-a>4.5:
                paint_lanes(i,r,a,b)
    report('Street paint',sum(map(len,pack.marks.values())))
    return wide


def streetwalk(pack,roads,water):
    strips=street_marks(pack,roads)
    paving=merged(strips).simplify(.083)
    belt=Polygon(poly(json.loads((SOURCE/'campus_boundary.geojson').read_text(
             encoding='utf8'))['features'][0]['geometry'])[0]).buffer(1.91)
    # These thin pavements are a layer below the actual road and path
    # caps, so a turn into a side street never clips the old surface.
    paving=cut(paving,merged([belt,*water.geometries]))
    pack.caps(12,list(parts(paving.intersection(EXTENT))))


def blockers(roads,lands,include_water=True):
    shapes=[]
    for _,p,g in records('buildings'):
        if str(p.get('tags',{}).get('layer',''))=='-1':
            continue
        shapes.extend(surfaces(g))
    for r in roads:
        shapes.append(r.path.buffer(r.width*.5+.118,quad_segs=3))
    for f in lands:
        if f.kind in ('pitch','track') or include_water and f.kind=='water':
            shapes.append(f.polygon)
    for k in ('metro','express'):
        shapes.append(LineString([p[:2] for p in PLAN[k]]).buffer(7.272))
    for f in PLAN['walk'].values():
        shapes.append(LineString(f).buffer(2.881))
    for f in PLAN['motorway']:
        shapes.append(LineString([p[:2] for p in f['path']]).buffer(8.596))
    return indexed(shapes)


def waterfront(pack,lands,blocked):
    """Soften lake edges without filling any islands, paths or docks.

    The narrow channels have stone shoulders. Larger garden lakes have
    a shallower mineral fringe with discontinuous stones and reeds.
    """
    settled={13306351,1086001481,679485580,210646474,11949167}
    channel={492129735,1378019048,929728762,929726058}
    basins=[f for f in lands if f.kind=='water']
    water=merged(f.polygon for f in basins)
    def union(test):
        return merged(f.polygon for f in basins if not f.kit and test(f.key))
    pools=union(lambda k:k in settled)
    channels=union(lambda k:k in channel)
    soft=union(lambda k:k not in settled|channel)
    hard=merged([pools,channels])
    for kind,area,width in [(14,soft,2.361),(13,soft,.814),(15,hard,1.193)]:
        rim=area.buffer(width,quad_segs=3).simplify(.112).intersection(EXTENT)
        pack.caps(kind,list(parts(cut(rim,water))))
    walls=[]
    for kind,areas in enumerate([channels,pools]):
        boundary=areas.buffer(.213,quad_segs=2).simplify(.131)
        for _,_,q in clipped_edges(boundary,blocked,.821):
            if q.length>1.531:
                line=sh.remove_repeated_points(q,.064)
                walls.append([kind,xy(line)])
    rng=Random(73432)
    sites=[]
    allowed=EXTENT.buffer(-3.3)
    sh.prepare(allowed)
    for p in parts(sh.orient_polygons(soft)):
        # z in each site frame points inward to the water, even on islands.
        for ring in [p.exterior,*p.interiors]:
            path=Alignment(LineString(ring.coords))
            t=rng.uniform(.3,8)
            while t<path.length:
                x,z,c,s=path.sample(t)
                point=Point(x,z)
                scale=rng.uniform(.68,1.534)
                if allowed.covers(point) and not len(blocked.query(
                        point,predicate='dwithin',distance=scale*2.052)):
                    sites.append([round(x,2),round(z,2),round(math.atan2(s,c),4),round(scale,3)])
                t+=rng.uniform(2.93,6.711) if rng.random()<.416 else rng.uniform(19,63)
    report('Waterfront',len(walls),'wall runs,',len(sites),'stone groups')
    return dict(walls=walls,rocks=sites)


def lamps(roads,demarcation):
    area=Polygon(poly(json.loads((SOURCE/'campus_boundary.geojson').read_text(
        encoding='utf8'))['features'][0]['geometry'])[0]).buffer(8)
    sh.prepare(area)
    occupied=defaultdict(list)
    random=Random(1130882)
    out=[]
    def vacancy(x,z):
        a,b=math.floor(x/48),math.floor(z/48)
        for i in range(a-1,a+2):
            for j in range(b-1,b+2):
                for X,Z in occupied[i,j]:
                    if (X-x)**2+(Z-z)**2<38**2:
                        return False
        return True

    for r in sorted(roads,key=lambda v:-v.width):
        if r.raised or r.path.length<16 or r.kind=='steps':
            continue
        # Few outside lights. Roads have first choice, then the occasional
        # low lantern on a long public walk. Leave trees their own shadows.
        main=r.width>=9
        gap=67 if main else 106 if r.width>=6 else 139 if r.width>=4 else 174
        if r.width<4 and random.random()>.31:
            continue
        place=Alignment(r.path)
        length=place.length
        if length<gap*.46 and random.random()>.33:
            continue
        count=max(1,round(length/gap))
        for j in range(count):
            t=(j+.5)*length/count
            t+=random.uniform(-.1,.1)*min(gap,length/count)
            u,v,c,s=place.sample(t)
            sign=1 if main or j%2 else -1
            found=False
            for delta in (0,3.167,-3.167,7.58,-7.58):
                if t+delta<4 or t+delta>length-4:
                    continue
                for extra in ((1.22,2.93,4.05) if main else (.906,1.522)):
                    x,z=place.at(t+delta,sign*(r.width*.5+extra))
                    node=Point(x,z)
                    if not vacancy(x,z) or area.covers(node) or not EXTENT.covers(node):
                        continue
                    if len(demarcation.query(node,predicate='dwithin',distance=.438)):
                        continue
                    a=math.atan2(s,c)+(0 if sign>0 else math.pi)
                    occupied[math.floor(x/48),math.floor(z/48)].append((x,z))
                    out.append([round(x,2),round(z,2),round(a,4),2 if main else int(r.width>=4)])
                    found=True
                    break
                if found:
                    break
    report('Lamps',len(out))
    return out


def parking(pack,land,blocked):
    parked=[]
    random=Random(434141)
    bays=0
    for p in land:
        if p.kind!='parking' or p.kit or p.polygon.area<35:
            continue
        shape=p.polygon
        q=local(shape)
        w,d,a=q['w'],q['d'],q['a']
        if w<d:
            w,d=d,w
            a+=math.pi/2
        if d<4.72 or w<5.32:
            continue
        c,s=math.cos(a),math.sin(a)
        def at(u,v):
            return q['x']+u*c-v*s,q['z']+v*c+u*s
        obstacles=nearby(blocked,shape)
        space=cut(shape,merged(obstacles)) if len(obstacles) else shape
        sh.prepare(space)
        directions=[(-d*.5+.308,1)]
        if d>=12.981:
            directions.append((d*.5-.308,-1))
        middle=math.floor((d-15)/15)
        for i in range(middle):
            z=(i+.5-middle*.5)*15
            directions.extend(((z-.15,-1),(z+.15,1)))
        cols=math.floor((w-.44)/2.684)
        for z,sign in directions:
            last=-2
            for j in range(cols):
                x=(j+.5-cols/2)*2.684
                h=min(4.927,d-.594)
                cx,cz=at(x,z+h*.5*sign)
                if not space.covers(around(cx,cz,2.518,h,a)):
                    continue
                bays+=1
                l=x-1.342
                r=x+1.342
                end=z+h*sign
                if last!=j-1:
                    pack.stripe(4,.116,[at(l,z),at(l,end)])
                pack.stripe(4,.116,[at(r,z),at(r,end)])
                pack.stripe(4,.116,[at(l,z),at(r,z)])
                last=j
                if h>4.66 and random.random()<.16:
                    facing=a+(math.pi*.5 if random.random()>.25 else -math.pi*.5)
                    parked.append([round(cx,2),round(cz,2),round(facing,4),random.randrange(2)])
    report('Parking',bays,'bays,',len(parked),'cars')
    return parked


def athletics(pack,lands):
    """Set out courts inside surveyed footprints. The source has a sport
    name for some, but not all sites. For unnamed rectangles fit a likely
    arrangement by aspect ratio. Keep irregular remnants as plain turf."""
    oval={240825469,163825707,1030031324,1044618567,1474762174,1460164996,
          20442151,304932970}
    integrated={1101754966,1030031325,106622977,1046046003,1316676224}
    soccer={226702532,944686223,992619537,992619538,1006362505,1046049759,
            171762250,1379884581,327954789,1340835983}
    caps=defaultdict(list)
    props=defaultdict(list)

    def mark(points,width=.121,kind=7):
        pack.stripe(kind,width,[at(*p) for p in points])

    def curve(u,v,r,a,b,n=26,width=.119):
        mark([(u+r*math.cos(a+(b-a)*j/n), v+r*math.sin(a+(b-a)*j/n)) for j in range(n+1)],width)

    def circle(u,v,r,n=26):
        curve(u,v,r,0,math.tau,n)

    def rect(x,z,hw,hd):
        mark([(x-hw,z-hd),(x+hw,z-hd),(x+hw,z+hd),(x-hw,z+hd),(x-hw,z-hd)])

    def fixture(kind,u,v,a,s=1):
        x,z=at(u,v)
        props[kind].append([round(x,2),round(z,2),round(angle+a,4),round(s,3)])

    def football(w,d):
        W=min(34,w*.471)
        D=min(52.5,d*.475)
        ratio=min(1,D/52.5,W/32)
        rect(0,0,W,D)
        mark([(-W,0),(W,0)],.152)
        circle(0,0,9.15*ratio,36)
        for j in [-1,1]:
            for span,depth in ((20.16,16.5),(9.16,5.5)):
                x,z=span*ratio,j*(D-depth*ratio)
                mark([(-x,j*D),(-x,z),(x,z),(x,j*D)])
            r=9.15*ratio
            center=j*(D-11*ratio)
            mid=-j*math.pi*.5
            curve(0,center,r,mid-.924,mid+.924,16)
            mark([(-.179,center),(.179,center)],.294)
            fixture('goal',0,D*j,math.pi if j<0 else 0,max(.59,ratio))
        for i in range(0,12,2):
            stripe=around(*at(0,D*((i+.5)/6-1)),2*W,D/6,angle)
            caps[16].append(stripe)

    def court(x,z,w,d,tennis,volley):
        W=min(5.49 if tennis else 4.5 if volley else 7.5,w*.447)
        D=min(11.89 if tennis else 9 if volley else 14,d*.446)
        rect(x,z,W,D)
        mark([(x-W,z),(x+W,z)])
        if tennis or volley:
            h=.539 if tennis else .337
            for s in [-1,1]:
                if tennis:
                    t=x+s*W*.75
                    mark([(t,z-D),(t,z+D)])
                t=h*D*s
                v=W*(.75 if tennis else 1)
                mark([(x-v,z+t),(x+v,z+t)])
            if tennis:
                mark([(x,z-D*h),(x,z+D*h)])
            fixture('net',x,z,0,W/5.49)
            return
        size=min(W/7.5,D/14)
        circle(x,z,1.8*size,19)
        for s in [-1,1]:
            t=z+s*(D-5.8*size)
            r=size*2.45
            mark([(x-r,z+s*D),(x-r,t),(x+r,t),(x+r,z+s*D)])
            curve(x,t,1.8*size,0,math.tau,19)
            mid=-s*math.pi*.5
            start=z+s*(D-1.575*size)
            curve(x,start,6.73*size,mid-1.371,mid+1.371,22)
            for side in [-1,1]:
                u=x+side*6.73*size*math.sin(1.371)
                mark([(u,z+s*D),(u,start-s*6.73*size*math.cos(1.371))])
            caps[17].append(around(*at(x,z+s*(D-2.889*size)),2*r,5.778*size,angle))
            fixture('hoop',x,z+D*s,math.pi if s<0 else 0,size)

    for item in lands:
        if item.kit or item.kind not in ('pitch','track') or item.key in integrated:
            continue
        p,key=item.polygon,item.key
        q=local(p)
        length,width=q['d'],q['w']
        angle=q['a']
        def at(u,v):
            c,s=math.cos(angle),math.sin(angle)
            return q['x']+u*c-v*s,q['z']+u*s+v*c
        if width>length:
            length,width=width,length
            angle+=math.pi*.5
        if key in oval:
            # A running track is an offset of a straight line with round
            # ends. Real interior grass stays visible through that ring.
            R=width*.5-1.076
            z=(length-width)*.5
            base=LineString([at(0,-z),at(0,z)])
            lanes=max(3,min(8,round(width/11.4)))
            lane=min(1.218,width/(lanes*7.73))
            caps[9].append(Polygon(p.exterior))
            field=base.buffer(R-lanes*lane-.214,quad_segs=18)
            caps[18].append(field)
            for j in range(lanes+1):
                line=base.buffer(R-lane*j,quad_segs=16)
                pack.stripe(7,.107 if j%lanes else .171,list(line.exterior.coords))
            for s in [-1,1]:
                for j in range(2):
                    mark([(s*R,s*z-j*1.073),(s*(R-lane*lanes),s*z-j*1.073)],.247 if not j else .121)
                for j in range(lanes):
                    x=s*(R-j*lane)
                    mark([(x,s*(z-6.136-j*.72)),(x-s*lane,s*(z-6.136-j*.72))],.121)
            football((R-lanes*lane)*1.81,min(length-2*lanes*lane,z*2+R*.428))
            continue
        if key==1409396369:
            caps[9].append(p)
            for rim in [p.exterior,*p.interiors]:
                pack.stripe(5,.184,list(rim.coords))
            continue
        if key==1559143084:
            caps[10].append(p)
            continue
        if key==1044618571:
            caps[9].append(p)
            for j in range(9):
                x=(j-4)*1.257
                mark([(x,-length*.46),(x,length*.46)])
            for s in [-1,1]:
                mark([(-5.03,s*length*.43),(5.03,s*length*.43)],.222)
            continue
        if key==304932969:
            # A curved western boundary narrows this long tennis court
            # strip from 36 m to 24 m. Stagger rows to keep them inside it.
            caps[10].append(p)
            for row in range(5):
                z=(row-2)*32.741
                spans=[(1.95,16.566)] if row<2 else [(-6.742,14.612),(8.012,14.612)]
                for x,w in spans:
                    caps[19].append(around(*at(x,z),w*.93,30.715,angle).intersection(p))
                    court(x,z,w,32.741,True,False)
            continue
        if key in soccer:
            caps[8].append(p)
            football(width,length)
            continue
        if width<9 or length<15.5 or p.area<.75*width*length or key in (304932973,1498960703):
            caps[8].append(p)
            continue
        tennis='网球' in item.name
        volley='排球' in item.name
        model=(17.76,34.5) if tennis else (14,24) if volley else (17.28,30.96)
        def fit(w,d):
            cols,rows=max(1,round(w/model[0])),max(1,round(d/model[1]))
            loss=math.log(w/cols/model[0])**2+math.log(d/rows/model[1])**2
            return loss,cols,rows
        if fit(length,width)[0]<fit(width,length)[0]:
            width,length=length,width
            angle+=math.pi*.5
        _,cols,rows=fit(width,length)
        caps[10 if tennis else 11].append(p)
        w,d=width/cols,length/rows
        for j in range(cols):
            for k in range(rows):
                x,z=w*(j+.5-cols*.5),d*(k+.5-rows*.5)
                arena=around(*at(x,z),w*.903,d*.919,angle)
                if not p.covers(arena) and p.intersection(arena).area<.985*arena.area:
                    continue
                caps[19 if tennis else 20].append(arena)
                court(x,z,w,d,tennis,volley)
        if cols*rows>=2:
            for side in [-1,1]:
                if not p.covers(Point(at(width*.455*side,0))):
                    continue
                for j in range(rows):
                    fixture('bench',width*.465*side,d*(j+.5-rows*.5),-side*math.pi*.5)
    for k,areas in caps.items():
        pack.caps(k,list(parts(merged(areas).intersection(EXTENT))))
    report('Sports fixtures',{k:len(v) for k,v in props.items()})
    return props


def save_details(details):
    path=DATA/'outerWays.json'
    path.write_text(json.dumps(details,separators=(',',':'),ensure_ascii=False)+'\n',encoding='utf8')
    report('Scene details',path.stat().st_size,'bytes')


def grouped_bridges(roads):
    selected=[r for r in roads if r.raised and r.key not in SUNSET and
              (not r.kit or r.key in ELEVATED)]
    links=defaultdict(set)
    for i,r in enumerate(selected):
        for p in r.path.coords:
            links[p].add(i)
    seen=set()
    for first in range(len(selected)):
        if first in seen:
            continue
        pending={first}
        group=[]
        while pending:
            i=min(pending)
            pending.remove(i)
            if i in seen:
                continue
            seen.add(i)
            r=selected[i]
            group.append(r)
            for p in r.path.coords:
                pending.update(links[p]-seen)
        yield group,links


def split_landings(r,links):
    # A linked vertex can be halfway along a single OSM stroke, especially
    # at the top of a two-sided staircase. Build one flight either way.
    pts=list(r.path.coords)
    first=0
    for j,p in enumerate(pts[1:],1):
        if j+1==len(pts) or len(links[p])>1:
            yield Alignment(LineString(pts[first:j+1])),len(links[pts[first]])>1,len(links[p])>1
            first=j


def bridge_plan(roads,lands):
    ground=[r for r in roads if not r.raised]
    arteries=indexed(r.path for r in ground)
    occupied=indexed([r.path.buffer(r.width*.5,quad_segs=3) for r in ground]+[
        LineString([p[:2] for p in PLAN[k]]).buffer(6.31) for k in ('express','metro')])
    above=[r for r in roads if r.raised and (not r.kit or r.key in ELEVATED)]
    overhead=indexed(r.path for r in above)
    water=bank_table(lands)
    out=[]
    positions=[]
    def crossings(path):
        result=[]
        for j in arteries.query(path,predicate='crosses'):
            r=ground[j]
            if r.width<4.48:
                continue
            p=path.intersection(r.path)
            for q in sh.get_coordinates(p):
                u=path.project(Point(q))
                if u<1.4 or u>path.length-1.4:
                    continue
                result.append((u-r.width*.5-.736,u+r.width*.5+.736,r.width))
        return result

    def extension(v,axis,sign,depth,vehicle):
        # Follow a continuation of the centreline when a level crossing
        # was cut at the two faces of the structural deck in the survey.
        _,_,c,s=axis.sample(0 if sign<0 else axis.length)
        route=[]
        x,z=v
        while depth>.211:
            target=Point(x,z)
            best=.631
            run=[]
            for j in arteries.query(target,predicate='dwithin',distance=.34):
                r=ground[j]
                if (r.width>=4.45)!=vehicle:
                    continue
                alt=Alignment(r.path)
                t=alt.path.project(target)
                for k in [-1,1]:
                    t0=min(alt.length,max(0,t+depth*k))
                    if abs(t0-t)<.19:
                        continue
                    X,Z=alt.at(t0)
                    r0=(c*(X-x)+s*(Z-z))*sign/max(.001,math.hypot(X-x,Z-z))
                    if r0>best:
                        best=r0
                        run=alt.span(min(t,t0),max(t,t0))[::k][1:]
            if not run:
                if vehicle and EXTENT.boundary.distance(target)>depth:
                    route.append((x+depth*c*sign,z+depth*s*sign))
                break
            depth-=LineString([(x,z),*run]).length
            x,z=run[-1]
            route.extend(run)
        return route

    def deck_width(r,axis,t,high):
        half=r.width*.5
        if r.key in SUNSET:
            return 6.594
        if high and r.kind=='footway':
            half=1.727
        x,z,c,s=axis.sample(t)
        v=Point(x,z)
        for j in overhead.query(v,predicate='dwithin',distance=half+8.2):
            neighbor=above[j]
            if neighbor.key==r.key:
                continue
            p=Alignment(neighbor.path)
            u=p.path.project(v)
            X,Z,C,S=p.sample(u)
            if abs(c*C+s*S)<.877:
                continue
            d=abs((X-x)*s-(Z-z)*c)
            if d>1.54 and abs((X-x)*c+(Z-z)*s)<2.381:
                half=min(half,d*r.width/(neighbor.width+r.width)-.072)
        return max(.813,half)

    def pier(x,z,c,s,y,half):
        if y<1.686:
            return
        radius=.738 if half>2.4 else .433
        span=[-.48,.48] if half>3.9 else [0]
        if any(len(occupied.query(Point(x-s*half*u,z+c*half*u),
                   predicate='dwithin',distance=radius)) for u in span):
            return
        if any((x-X)**2+(z-Z)**2<1.68**2 for X,Z in positions):
            return
        positions.append((x,z))
        return [round(x,2),round(z,2),round(math.atan2(s,c),5),round(y,3),round(half,3)]

    def place(road,axis,L,R,high,waterway,straight=False):
        length=axis.length
        car=road.width>=4.43 and road.key not in SUNSET
        rail=road.key in SUNSET
        steps=high and not car and L!=R and (road.kind=='steps' or length<30.7)
        kind=5 if rail else 4 if steps else (3 if car else 2) if high else int(car)
        crest=6.391 if rail else 6.989 if car else 5.972
        # The original foot and cycle paths occupy one wide steel bridge.
        if rail:
            left,right=36.681,length-37.04
        elif high:
            hits=crossings(axis.path)
            if hits:
                left=min(t[0] for t in hits)
                right=max(t[1] for t in hits)
                right=min(length,max(right,length*.37))
                left=max(0,min(left,length*.63))
            else:
                left=length-.98 if R else length*.28
                right=.98 if L else length*.72
            if L:
                left=0
            if R:
                right=length
            if not hits and L!=R:
                left=0 if L else max(.1,length-1.31)
                right=min(length,1.31) if L else length
            middle=length*.5
            if left>right:
                left=right=middle
            if not L and not R and (min(left,length-right)<16 or car):
                target=67.6 if car else 17.5
                lead,tail=axis.points[0],axis.points[-1]
                a=extension(lead,axis,-1,min(68,max(0,target-left)),car) if left<target-.2 else []
                b=extension(tail,axis,1,min(68,max(0,target-length+right)),car) if length-right<target-.2 else []
                added=LineString([lead,*a]).length if a else 0
                left+=added
                right+=added
                if a or b:
                    axis=Alignment(LineString([*a[::-1],*axis.points,*b]))
                    length=axis.length
            if not L:
                left=max(left,min(7.6,length*.21))
            if not R:
                right=min(right,length-min(7.6,length*.21))
            if road.kind=='motorway':
                left=min(left,164.4)
                right=max(right,length-164.4)
        else:
            left=right=length*.5
            crest=min(1.331 if car else 1.116,.161+length*.035)
            if not waterway:
                crest*=.711

        def height(t):
            if not high:
                return .147+crest*math.sin(math.pi*t/length)
            if steps:
                slope=min(1,max(0,(t-.45)/max(.01,length-1.79))) if R else min(1,max(0,(length-t-.45)/max(.01,length-1.79)))
            elif t<left:
                slope=t/max(left,.001)
            elif t>right:
                slope=(length-t)/max(length-right,.001)
            else:
                slope=1
            k=0 if steps else .124
            if slope<k:
                slope=slope*slope/(2*k*(1-k))
            elif slope>1-k:
                slope=1-(1-slope)**2/(2*k*(1-k))
            else:
                slope=(slope-.5*k)/(1-k)
            return .14+(crest-.14)*slope

        nodes=[0,*axis.ts,length,left,right]
        if rail:
            nodes.extend((left+(right-left)*i/12) for i in range(13))
        if steps:
            nodes=[0,length]
        elif high:
            if left>8:
                nodes.extend([left*.124,left*.876])
            if length-right>8:
                nodes.extend([right+.124*(length-right),right+.876*(length-right)])
        else:
            count=max(4,min(16,math.ceil(length/4)))
            nodes.extend(length*j/count for j in range(1,count))
        path=[]
        for t in sorted(set(nodes)):
            x,z=axis.at(t)
            point=[round(x,2),round(z,2),round(height(t),3),round(deck_width(road,axis,t,high),3)]
            if path and math.dist(path[-1][:2],point[:2])<.093:
                path[-1]=point
            else:
                path.append(point)
        if len(path)<2:
            return
        stacks=[]
        if high and not steps:
            gap=25.5 if car else 18.6
            n=max(1,round(length/gap))
            for t in ([0] if L else [])+[length*j/n for j in range(1,n)]+([length] if R else []):
                for shift in (0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6):
                    u=t+shift
                    if not 0<=u<=length or height(u)<2.646:
                        continue
                    post=pier(*axis.sample(u),height(u),deck_width(road,axis,u,high))
                    if post:
                        stacks.append(post)
                        break
        elif not high and waterway and length>14:
            n=max(2,round(length/11))
            for j in range(1,n):
                t=length*j/n
                x,z,c,s=axis.sample(t)
                stacks.append([round(x,2),round(z,2),round(math.atan2(s,c),5),round(height(t),3),round(road.width*.5,3)])
        out.append([kind,path,stacks,int(L)+2*int(R)])

    for group,links in grouped_bridges(roads):
        waterway=any(len(water.query(r.path,predicate='intersects')) for r in group)
        obstacles=[hit for r in group for hit in crossings(r.path)]
        high=bool(obstacles and (max(v[2] for v in obstacles)>=7 or not waterway))
        if any(r.kind=='motorway' for r in group):
            high=True
        if any(r.kind=='steps' for r in group) and sum(r.path.length for r in group)>44:
            high=True
        for r in group:
            for axis,left,right in split_landings(r,links):
                place(r,axis,left and high,right and high,high,waterway)

    # Centre of the two visible paths on the former railway bridge.
    sunset=LineString([(1044.7,1754.9),(1050.11,1791.19),(1065.2,1877.87),(1070.2,1914.6)])
    place(Road(sunset,13.18,'footway',1190712290,True,False),Alignment(sunset),False,False,True,False)
    report('Bridge runs',len(out),'elevated piers',len(positions))
    return out


def build():
    roads,land=survey()
    report(len(roads),'routes,',len(land),'land polygons')
    pack=Pack()
    roadsurf=pavement(roads)
    edges,core=curb_lines(roads,roadsurf[0])
    for x,z,q in edges:
        pack.runs[x,z].append(q)
    for i,q in enumerate(roadsurf,1):
        pack.caps(i,list(parts(q)))
    for i,kind in enumerate(['water','grass','plaza','parking'],4):
        q=merged(f.polygon for f in land if f.kind==kind and not f.kit)
        pack.caps(i,list(parts(q)))
    streetwalk(pack,roads,bank_table(land))
    dry=blockers(roads,land,False)
    blocked=indexed([*dry.geometries,*bank_table(land).geometries])
    details=dict(turn=TURN,waterfront=waterfront(pack,land,dry),
                 lamps=lamps(roads,blocked),parking=parking(pack,land,blocked),
                 bridges=bridge_plan(roads,land),sports=athletics(pack,land))
    save_details(details)
    pack.routes(roads)
    pack.write()


if __name__=='__main__':
    build()
