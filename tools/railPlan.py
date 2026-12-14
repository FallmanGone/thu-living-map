"""Compile the visible tracks and the roads crossing them from the survey.

Run with python tools/railPlan.py.  Only the small projected geometry is
bundled with the atlas.  Distances here are metres on the map's local grid.
Source data © OpenStreetMap contributors, ODbL.
"""
from collections import defaultdict
from math import hypot, atan2, cos, sin, ceil
from bisect import bisect_right
import json
from prepare import ROOT, proj, poly, local, LineString, Point, Polygon, box, STRtree

source = ROOT / 'astra_followup/context_data'
out = ROOT / 'src/data/railPlan.json'


def data(name):
    return json.loads((source/name).read_text(encoding='utf8'))


def features(layer):
    return {int(a['properties']['id'].split('/')[-1]): a
            for a in data(layer+'.geojson')['features']}


def path(a):
    return LineString([proj(p) for p in a['geometry']['coordinates']])


def smooth(a, b, x):
    t = max(0, min(1, (x-a)/(b-a)))
    return t*t*(3-2*t)


def grade(a, b, x):
    # Mostly a constant gradient. Round the first and last 12% to avoid
    # a visible kink in the track at the abutment.
    t = max(0, min(1, (x-a)/(b-a)))
    k = .12
    if t < k:
        return t*t/(2*k*(1-k))
    if t > 1-k:
        return 1-(1-t)**2/(2*k*(1-k))
    return (t-k*.5)/(1-k)


def xy(l, s):
    return l.interpolate(s).coords[0]


def angle(l, s):
    a, b = xy(l, max(0, s-.5)), xy(l, min(l.length, s+.5))
    return atan2(a[0]-b[0], b[1]-a[1])


lon1, lat1, lon2, lat2 = data('meta.json')['bbox_lonlat']
clip = box(*proj([lon1, lat2]), *proj([lon2, lat1]))
buildings = features('buildings')
roads = features('roads')
rail = features('railways')
landmarks = [72591068, 33457828, 1004693608, 760704762]
station, mall, cinema, book = [local(Polygon(poly(buildings[k]['geometry'])[0]))
                               for k in landmarks]
cz = station['z']
half = station['d']/2*cos(station['a'])
north, south = cz-half, cz+half
ground = 0
viaduct = 1
river = 2
canopy = 3
platform = 4


def track_height(z, metro):
    # The two waterways are shallow in the DEM-free survey. The service
    # paths underneath need headroom, with a low embankment at both ends.
    first = grade(-2162, -2024, z)*grade(-1759, -1913, z)
    second = grade(-1742, -1625, z)*grade(-1432, -1560, z)
    if metro:
        return .62 + 3.74*max(first, second) + 7.16*grade(-498, -125, z)
    return .72 + 3.75*max(first, second)


def route(metro):
    groups = defaultdict(list)
    for k, a in rail.items():
        p = a['properties']
        if p['tunnel'] or (p['railway']=='subway') != metro:
            continue
        l = path(a).intersection(clip)
        if l.is_empty:
            continue
        if l.coords[0][1] > l.coords[-1][1]:
            l = LineString(l.coords[::-1])
        tags = p['tags']
        kind = (canopy if tags.get('covered')=='yes' else
                viaduct if tags.get('bridge')=='viaduct' else
                river if p['bridge'] else ground)
        groups[(kind, round(l.centroid.y/50))].append((k, l))
    # The up and down tracks are not sampled at the same nodes. Pair at
    # equal chainage, and remove extremely short steps between samples.
    anchors, changes, ids = [], [], []
    for (kind, _), pairs in sorted(groups.items(), key=lambda g: g[0][1]):
        assert len(pairs)==2, pairs
        ids.extend(i for i, l in pairs)
        a, b = (l for i, l in pairs)
        assert a.hausdorff_distance(b)<9
        def midpoint(t):
            p, q = xy(a, t*a.length), xy(b, t*b.length)
            return ((p[0]+q[0])/2, (p[1]+q[1])/2)
        p0 = midpoint(0)
        if anchors:
            assert hypot(anchors[-1][0]-p0[0],anchors[-1][1]-p0[1])<.04
        else:
            anchors.append(p0)
        start = p0[1]
        if metro and kind==river and -1612 < start < -1600:
            # The bridge tag starts right on the riverside cycleway.
            # Carry the girder across it before setting the abutment.
            start -= 5.6
        changes.append((start, kind))
        marks = sorted(l.project(Point(v))/l.length
                       for l in (a,b) for v in list(l.coords)[1:-1])
        last = 0
        for t in marks:
            if min(t-last, 1-t)*a.length>12:
                anchors.append(midpoint(t))
                last = t
        anchors.append(midpoint(1))
    xs, zs = zip(*anchors)
    assert all(a<b for a,b in zip(zs, zs[1:]))
    # The survey tags each direction separately, occasionally closer than
    # the cars' width. Retain their mean and use constant double track.
    slopes = [(b-a)/(d-c) for a,b,c,d in zip(xs,xs[1:],zs,zs[1:])]
    tangents = [slopes[0]]+[(u+v)*.5 for u,v in zip(slopes,slopes[1:])]+[slopes[-1]]

    def centre(z):
        i = max(0,min(len(xs)-2,bisect_right(zs,z)-1))
        d = zs[i+1]-zs[i]
        t = max(0,min(1,(z-zs[i])/d))
        x = (xs[i]*(1-t)**2*(1+2*t)+xs[i+1]*t*t*(3-2*t)+
             d*t*(1-t)*((1-t)*tangents[i]-t*tangents[i+1]))
        if metro:
            # The station roof gives a more precise local reference than
            # the 170 m long segments on the approach from either end.
            k = smooth(787, north-5, z)*smooth(1394, south+5, z)
            # Keep the eastern row of piers west of the service road
            # running along the heritage park, way/1190712293.
            x -= 2.85*smooth(1820,1532,z)*smooth(cz,south,z)
            x = (1-k)*x + k*(station['x']-(z-cz)*sin(station['a'])/cos(station['a']))
        return x

    def kind_at(z):
        if metro and north<=z<south:
            return platform
        return next(m for start,m in reversed(changes) if z>=start-.005)

    special = [-2162, -2024, -1913, -1759, -1742, -1625, -1560, -1432]
    if metro:
        special += [-498,-125,north,south]
    else:
        special += [-833,-785]
    nodes = sorted(set([*zs,*special,*(z for z,k in changes)]))
    points = []
    for a,b in zip(nodes,nodes[1:]):
        curved = -2180<a< -1400 or -951<a< -82 or 787<a<1394 or 1610<a<1920
        n = ceil((b-a)/(18 if curved else 56))
        for j in range(n):
            z = a+(b-a)*j/n
            points.append([round(centre(z),3),round(z,3),round(track_height(z,metro),3),kind_at(z)])
    points.append([round(centre(zs[-1]),3),round(zs[-1],3),round(track_height(zs[-1],metro),3),-1])
    length = LineString([p[:2] for p in points]).length
    print('Metro' if metro else 'High-speed',len(ids),'ways',round(length,1),'m',len(points),'sections')
    return points, ids


metro, a = route(True)
express, b = route(False)
claimed = set(a+b)
assert claimed=={k for k,v in rail.items() if not v['properties']['tunnel'] and path(v).intersects(clip)}

walk = [847134633,847134634,847134637,856269191,847134632,847134635,847134636,1312433518]
motorways = [128686401,313488922]
# Three more public crossings straddle the old kit boundary. Render their
# upper decks in outerWays, on the same grade as their other approaches.
footbridges = [32954934,121511480,991043604,
               32954939,83812274,83812275,128576341,128576346,
               32954942,128576333,128576342,128576344,128576347,128576353,1526557812]
# Keep columns clear of the supplied roads, paths, water and tracks. The
# map has no bridge engineering drawings. Select near-equal bays from all
# positions where both feet can stand, allowing a longer bay at junctions.
obstacles = [path(v).buffer(v['properties']['width']*.5,quad_segs=3)
             for i,v in roads.items() if i not in motorways and not v['properties']['bridge']]
obstacles += [Polygon(poly(v['geometry'])[0]) for v in features('ground').values()
              if v['properties']['class']=='water']
tree = STRtree(obstacles)
rails = [LineString([p[:2] for p in r]).buffer(5.8) for r in (metro,express)]


def supports(l, gap, offset, clearance, highway=False):
    def safe(s):
        x,z = xy(l,s)
        c = angle(l,s)
        for sign in [-1,1]:
            p = Point(x+sign*offset*cos(c),z+sign*offset*sin(c))
            if len(tree.query(p,predicate='dwithin',distance=clearance)):
                return False
            if highway and any(rail.distance(p)<clearance for rail in rails):
                return False
        return True

    stations = [0]+[s for s in range(7,int(l.length)-6) if safe(s)]+[l.length]
    costs, links = [0], [-1]
    for i,s in enumerate(stations[1:],1):
        options = []
        for j in range(i-1,-1,-1):
            d = s-stations[j]
            if d > gap*2.65:
                break
            if d > gap*.45 and links[j]!=-2:
                options.append((costs[j]+(d-gap)**2+2,j))
        cost, j = min(options,default=(1e10,-2))
        costs.append(cost)
        links.append(j)
    k = len(stations)-1
    result = []
    while links[k]>0:
        k = links[k]
        result.append(stations[k])
    assert links[k]==0, (l,[(s,t)for s,t in zip(stations,stations[1:])if t-s>gap*1.9])
    return result[::-1]


def piers(pts, main):
    posts=[]
    for i,p in enumerate(pts):
        if p[3] not in (viaduct,river) or (i and pts[i-1][3]==p[3]):
            continue
        j = next(k for k in range(i+1,len(pts)) if pts[k][3]!=p[3])
        l = LineString([u[:2] for u in pts[i:j+1]])
        distances = supports(l,23 if p[3]==viaduct else 28,1.82,1.33)
        print('Deck',round(p[1]),round(pts[j][1]),'columns',len(distances),'longest span',
              round(max(v-u for u,v in zip([0,*distances],[*distances,l.length])),1))
        for d in distances:
            x,z = xy(l,d)
            posts.append([round(x,2),round(z,2),round(angle(l,d),5),round(track_height(z,main),3)])
    return posts


def elevated_road(i):
    l = path(roads[i])
    if l.coords[0][0]>l.coords[-1][0]:
        l = LineString(l.coords[::-1])
    # The fifth ring passes above *both* the power line and the metro.
    def deck(s):
        return .132+13.58*grade(0,253,s)*grade(l.length,l.length-238,s)
    stations=sorted({l.project(Point(v)) for v in l.coords} |
                    {l.length*i/36 for i in range(37)})
    return dict(path=[[round(v,2) for v in xy(l,s)]+[round(deck(s),3)] for s in stations],
                piers=[[round(v,2) for v in xy(l,s)]+[round(angle(l,s),5),round(deck(s),3)]
                       for s in supports(l,29,4,1.66,True) if deck(s)>2.5])


def location(b):
    return {k:v for k,v in b.items() if k in ('x','z','a','w','d')}


plan = dict(metro=metro,express=express,piers=piers(metro,True)+piers(express,False),
            motorway=[elevated_road(i) for i in motorways],
            walk={i:list(path(roads[i]).coords) for i in walk},
            station=location(station),mall=location(mall),cinema=location(cinema),book=book)
out.write_text(json.dumps(plan,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf8')
exclude = dict(buildings=[buildings[k]['properties']['id']
                          for k in [*landmarks,868296025,*range(1521901367,1521901390)]],
               roads=[roads[k]['properties']['id'] for k in [*walk,*motorways,*footbridges]])
(ROOT/'tools/rail-exclusions.json').write_text(json.dumps(exclude,indent=2)+'\n',encoding='utf8')
print('Wrote',out.name,out.stat().st_size,'bytes')
