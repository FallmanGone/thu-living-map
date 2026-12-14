"""Project the supplied geodata to metres. All shape IDs retain zero-based input order."""
import csv, json, math, sys
from collections import Counter
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
from shapely.geometry import Polygon, Point, LineString, box
from shapely import STRtree, make_valid
data=ROOT/'astra_kit/data'
out=ROOT/'src/data'
out.mkdir(exist_ok=True)
def load(f):
    return json.loads((data/(f+'.geojson')).read_text(encoding='utf8'))['features']
def save(f,d):
    (out/(f+'.json')).write_text(json.dumps(d,ensure_ascii=False,separators=(',',':')),encoding='utf8')
def proj(pt):
    return (round((float(pt[0])-116.32)*85274,2),round((40.0016-float(pt[1]))*110540,2))
def poly(g):
    return [[proj(p) for p in ring[:-1]] for ring in g['coordinates']]
def local(p):
    c = list(p.minimum_rotated_rectangle.exterior.coords)
    a = math.atan2(c[1][1]-c[0][1],c[1][0]-c[0][0])
    a = (a+math.pi/4)%(math.pi/2)-math.pi/4
    x,z=p.minimum_rotated_rectangle.centroid.coords[0]
    def rotate(px,pz):
        return [round((px-x)*math.cos(a)+(pz-z)*math.sin(a),2),round((pz-z)*math.cos(a)-(px-x)*math.sin(a),2)]
    w,d=map(lambda v:round(2*max(v),2),zip(*(rotate(*pt) for pt in c)))
    return dict(x=round(x,2),z=round(z,2),a=round(a,5),w=w,d=d,rings=[[rotate(*pt) for pt in r.coords[:-1]] for r in [p.exterior,*p.interiors]])
def buildings():
    raw=load('buildings')
    bs=[]
    for i,f in enumerate(raw):
        p=f['properties']; t=p['tags']
        c=poly(f['geometry'])
        shape=Polygon(c[0],c[1:])
        b=dict(i=i,id=p['id'],name=p['name'],type=t.get('building','part'),inside=p['inside_campus'],levels=t.get('building:levels'),area=round(shape.area),**local(shape))
        for k in ['height','roof:shape','building:material','building:colour','start_date','name:en','amenity','sport']:
            if k in t:b[k]=t[k]
        bs.append(b)
    save('buildings',bs)
    cols='i name type inside levels x z a w d area id'.split()
    (ROOT/'research').mkdir(exist_ok=True)
    with (ROOT/'research/index.tsv').open('w',encoding='utf8',newline='') as f:
        w=csv.DictWriter(f,cols,delimiter='\t',extrasaction='ignore')
        w.writeheader();w.writerows(bs)
    return bs
if __name__=='__main__':
    for n in ['buildings','ground','roads','points','campus_boundary']:
        a=load(n)
        print(n,Counter(f['geometry']['type'] for f in a))
    print('boundary',Polygon(poly(load('campus_boundary')[0]['geometry'])[0]).bounds)
    print('surface types',Counter(f['properties']['class'] for f in load('ground')))
    buildings()

