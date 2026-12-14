"""Turn raw OSM tiles + a canopy raster into a clean data kit for building a living map.

Inputs   <raw>/osm_*.osm (fetch_osm.py), <raw>/chm.tif (fetch_canopy.py, optional)
Outputs  <out>/boundary.geojson   the area you model (a boundary object + margin, or the bbox)
         <out>/buildings.geojson  footprints with holes, ALL raw OSM tags, inside flag, part flag
         <out>/ground.geojson     water / grass / pitch / track / parking / plaza, with draw order z
         <out>/roads.geojson      centre lines with an estimated full width in metres, bridge flag
         <out>/railways.geojson   rail, subway, tram lines
         <out>/points.geojson     named point features (statues, gates, shops ...) with raw tags
         <out>/trees.csv          lon,lat,h,r  one row per tree crown (height, crown radius in m)
         <out>/meta.json          frame, counts, how much appearance data OSM actually has, sources
         <out>/README.md          explains all of the above to the builder agent

Only real data goes in. No guessed heights or roof shapes: the builder must research them,
otherwise it anchors on our guesses.

  python build_kit.py --raw raw/ --out kit/ --boundary relation/7469216 --margin 80
  python build_kit.py --raw raw/ --out kit/ --boundary-name "Massachusetts Institute of Technology"
  python build_kit.py --raw raw/ --out kit/ --check "Auditorium,Gate"   # print local coords to verify
"""
import argparse
import csv
import json
import os
import sys

import numpy as np
import shapely
from shapely.geometry import Point, box, mapping
from shapely.ops import unary_union

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _osm import OSM, Frame, parse_bbox  # noqa: E402

GROUND_Z = {"grass": 2, "parking": 3, "plaza": 3, "track": 4, "pitch": 5, "water": 6}
ROAD_W = {"motorway": 16, "trunk": 16, "primary": 14, "secondary": 12, "tertiary": 9, "residential": 7,
          "unclassified": 7, "living_street": 6, "service": 4.5, "pedestrian": 5, "cycleway": 2.5,
          "footway": 2.0, "path": 1.5, "steps": 3.0, "track": 3.0, "bridleway": 2.0}
PATHS = {"footway", "path", "steps", "cycleway", "track", "bridleway"}
RAIL = {"rail", "subway", "light_rail", "narrow_gauge", "tram", "monorail"}


def ground_class(t):
    if t.get("natural") == "water" or "water" in t or t.get("landuse") in ("reservoir", "basin") \
            or t.get("waterway") == "riverbank":
        return "water"
    if t.get("leisure") == "pitch":
        return "pitch"
    if t.get("leisure") == "track":
        return "track"
    if t.get("amenity") == "parking":
        return "parking"
    if t.get("area:highway") or (t.get("highway") in ("pedestrian", "footway") and t.get("area") == "yes") \
            or t.get("place") == "square":
        return "plaza"
    if t.get("leisure") in ("park", "garden") or t.get("place") in ("island", "islet") \
            or t.get("landuse") in ("grass", "meadow", "village_green", "recreation_ground", "forest") \
            or t.get("natural") in ("wood", "scrub", "grassland", "heath"):
        return "grass"
    return None


def num(v):
    try:
        return float(str(v).split()[0].replace(",", "."))
    except (ValueError, IndexError, AttributeError):
        return None


def trees_from_chm(path, frame, buildings_m, water_m, min_h=3.0):
    """Crowns from a canopy height raster: local maxima, greedy suppression tallest first,
    then small fillers for canopy the peaks missed (hedges, young trees).
    Statistically "where trees of what height are", not a tree survey; no species."""
    import rasterio
    from rasterio.features import rasterize
    from rasterio.warp import transform, transform_geom

    with rasterio.open(path) as src:
        chm = src.read(1).astype(np.float32)
        tr, crs, nod = src.transform, src.crs, src.nodata
    if nod is not None:
        chm[chm == nod] = 0
    chm[~np.isfinite(chm)] = 0

    def to_crs(g):
        ll = shapely.transform(g, lambda c: np.column_stack(frame.to_lonlat(c[:, 0], c[:, 1])))
        return transform_geom("EPSG:4326", crs, mapping(ll))

    bmask = np.zeros(chm.shape, bool)
    if buildings_m:
        bmask = rasterize([(to_crs(g), 1) for g in buildings_m], out_shape=chm.shape, transform=tr).astype(bool)
    px_m = abs(tr.a) * (np.cos(np.radians(frame.lat0)) if crs and crs.to_epsg() == 3857 else 1.0)

    acc = np.zeros_like(chm)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            acc += np.roll(np.roll(chm, dy, 0), dx, 1)
    sm = acc / 9.0
    mx = sm.copy()
    for dy in range(-2, 3):
        for dx in range(-2, 3):
            mx = np.maximum(mx, np.roll(np.roll(sm, dy, 0), dx, 1))
    canopy = (chm >= min_h) & ~bmask
    peaks = np.argwhere((sm >= mx - 1e-6) & (sm >= min_h) & ~bmask)
    order = np.argsort(-sm[peaks[:, 0], peaks[:, 1]])
    taken = np.zeros(chm.shape, bool)
    trees = []
    for i in order:
        r_, c_ = peaks[i]
        if taken[r_, c_]:
            continue
        h = float(chm[r_, c_])
        rad = float(np.clip(0.2 * h + 1.2, 1.5, 5.0))
        rp = int(np.ceil(0.8 * rad / px_m))
        taken[max(0, r_ - rp):r_ + rp + 1, max(0, c_ - rp):c_ + rp + 1] = True
        trees.append((r_, c_, h, rad))

    cover = np.zeros(chm.shape, bool)
    R = 8
    yy, xx = np.mgrid[-R:R + 1, -R:R + 1]
    for r_, c_, h, rad in trees:
        disk = (yy ** 2 + xx ** 2) <= (rad / px_m) ** 2
        r0, c0 = r_ - R, c_ - R
        rs, cs = max(0, -r0), max(0, -c0)
        sub = cover[max(0, r0):r0 + 2 * R + 1, max(0, c0):c0 + 2 * R + 1]
        sub |= disk[rs:rs + sub.shape[0], cs:cs + sub.shape[1]]
    step = 4
    for r_ in range(0, chm.shape[0], step):
        for c_ in range(0, chm.shape[1], step):
            if canopy[r_, c_] and not cover[r_, c_]:
                h = float(chm[r_, c_])
                trees.append((r_, c_, h, float(np.clip(0.15 * h + 1.0, 1.2, 3.0))))
    if not trees:
        return []
    rows = np.array([t[0] for t in trees]) + 0.5
    cols = np.array([t[1] for t in trees]) + 0.5
    xs, ys = rasterio.transform.xy(tr, rows, cols, offset="ul")
    lon, lat = transform(crs, "EPSG:4326", list(np.asarray(xs).ravel()), list(np.asarray(ys).ravel()))
    out = []
    for (_, _, h, rad), lo, la in zip(trees, lon, lat):
        if water_m is not None and h < 6 and water_m.contains(Point(*frame.to_m(lo, la))):
            continue  # low "canopy" over open water is usually noise
        out.append((round(lo, 7), round(la, 7), round(h, 1), round(rad, 2)))
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--raw", required=True, help="folder with osm_*.osm and optionally chm.tif")
    ap.add_argument("--out", required=True)
    ap.add_argument("--boundary", help="OSM object that outlines the area, e.g. relation/7469216 or way/123")
    ap.add_argument("--boundary-name", help="or: exact name of an area object (campus, park, district)")
    ap.add_argument("--bbox", help="west,south,east,north: the clip when there is no boundary object "
                                   "(default: the extent of the downloaded data)")
    ap.add_argument("--margin", type=float, default=80.0, help="metres kept outside the boundary (default 80)")
    ap.add_argument("--origin", help="lon,lat of the local frame origin (default: centre of the data). "
                                     "Reuse the same origin for a second, wider ring so coordinates line up.")
    ap.add_argument("--check", help="comma-separated name fragments; prints local x,y of matching buildings")
    a = ap.parse_args()

    osm = OSM(os.path.join(a.raw, "osm_*.osm"))
    # Complete ways (rivers, long roads) reach far outside the requested bbox, so the raw node
    # extent is too wide; the 2nd-98th percentile is a good stand-in when --bbox is not given.
    lons = np.array([p[0] for p in osm.nodes.values()])
    lats = np.array([p[1] for p in osm.nodes.values()])
    w0, e0 = np.percentile(lons, [2, 98])
    s0, n0 = np.percentile(lats, [2, 98])
    if a.bbox:
        w0, s0, e0, n0 = parse_bbox(a.bbox)

    def find_region(fr, areas_):
        best = (None, "", "")
        for ref, t, g in areas_:
            if (a.boundary and ref == a.boundary) or (a.boundary_name and t.get("name") == a.boundary_name):
                if best[0] is None or g.area > best[0].area:
                    best = (g, t.get("name", ""), ref)
        return best

    f = Frame(round((w0 + e0) / 2, 4), round((s0 + n0) / 2, 4))
    areas = list(osm.areas(f))
    region, region_name, region_id = find_region(f, areas)
    if (a.boundary or a.boundary_name) and region is None:
        raise SystemExit("boundary not found in the downloaded data. Is the bbox large enough to contain "
                         "the whole object? Check the id/name on openstreetmap.org.")
    if a.origin:
        lon0, lat0 = (float(v) for v in a.origin.split(","))
    elif region is not None:
        lon0, lat0 = (round(v, 4) for v in f.to_lonlat(region.centroid.x, region.centroid.y))
    else:
        lon0, lat0 = round((w0 + e0) / 2, 4), round((s0 + n0) / 2, 4)
    if (lon0, lat0) != (f.lon0, f.lat0):
        f = Frame(lon0, lat0)
        areas = list(osm.areas(f))
        region, region_name, region_id = find_region(f, areas)
    if region_id.startswith("relation/"):
        mem = osm.rels[region_id.split("/")[1]][0]
        missing = [r for typ, r, _ in mem if typ == "way" and r not in osm.ways]
        if missing:
            print(f"WARNING: {len(missing)} member ways of {region_id} were not downloaded, so the boundary "
                  "is incomplete. Enlarge --bbox in fetch_osm.py to cover the whole object.")
    if region is None:
        x0, y0 = f.to_m(w0, s0)
        x1, y1 = f.to_m(e0, n0)
        region, region_name = box(x0, y0, x1, y1), "bbox"
        keep, a.margin = region, 0.0
    else:
        keep = region.buffer(a.margin)
    os.makedirs(a.out, exist_ok=True)

    def ll(g):
        return mapping(shapely.transform(g, lambda c: np.column_stack(f.to_lonlat(c[:, 0], c[:, 1]))))

    def dump(name, feats):
        with open(os.path.join(a.out, name), "w", encoding="utf-8") as fh:
            json.dump({"type": "FeatureCollection", "features": feats}, fh, ensure_ascii=False)

    dump("boundary.geojson", [{"type": "Feature", "geometry": ll(region),
                               "properties": {"name": region_name, "id": region_id, "margin_m": a.margin}}])

    # Buildings
    named_pts = [(t.get("name"), Point(p)) for _, t, p in osm.points(f)
                 if t.get("name") and any(k in t for k in ("amenity", "tourism", "historic", "office", "shop"))]
    blds, stats = [], {"total": 0, "named": 0, "levels_or_height": 0, "roof_shape": 0, "material": 0,
                       "start_date": 0, "wikidata": 0}
    for ref, t, g in areas:
        if not ((t.get("building") not in (None, "no")) or "building:part" in t
                or t.get("man_made") == "ceremonial_gate") or g.area < 8:
            continue
        rp = g.representative_point()
        if not rp.within(keep):
            continue
        name = t.get("name", "")
        blds.append((ref, t, g))
        stats["total"] += 1
        stats["named"] += bool(name)
        stats["levels_or_height"] += bool(t.get("building:levels") or t.get("height"))
        stats["roof_shape"] += bool(t.get("roof:shape"))
        stats["material"] += bool(t.get("building:material") or t.get("roof:material"))
        stats["start_date"] += bool(t.get("start_date"))
        stats["wikidata"] += bool(t.get("wikidata") or t.get("wikipedia"))
    dump("buildings.geojson", [{"type": "Feature", "geometry": ll(g), "properties": {
        "id": ref, "name": t.get("name", ""),
        "name_hint": "" if t.get("name") else next((n for n, p in named_pts if g.contains(p)), ""),
        "inside": bool(g.representative_point().within(region)),
        "part": "building:part" in t, "area_m2": round(g.area, 1), "tags": t}} for ref, t, g in blds])

    # Ground
    gfeats, water = [], []
    for ref, t, g in areas:
        if "building" in t or "building:part" in t:
            continue
        c = ground_class(t)
        if not c or not g.intersects(keep):
            continue
        if c == "water":
            water.append(g)
        gfeats.append({"type": "Feature", "geometry": ll(g), "properties": {
            "id": ref, "class": c, "z": GROUND_Z[c], "name": t.get("name", "")}})
    dump("ground.geojson", gfeats)

    # Roads
    rfeats = []
    for ref, t, g in osm.lines(f, "highway"):
        hw = t["highway"]
        if hw not in ROAD_W or not g.intersects(keep) or t.get("tunnel") in ("yes", "building_passage") \
                or t.get("indoor") == "yes" or (num(t.get("layer")) or 0) < 0:
            continue
        rfeats.append({"type": "Feature", "geometry": ll(g), "properties": {
            "id": ref, "class": "path" if hw in PATHS else "road", "highway": hw,
            "width": num(t.get("width")) or ROAD_W[hw], "width_source": "osm" if num(t.get("width")) else "estimate",
            "bridge": t.get("bridge") not in (None, "no"), "name": t.get("name", "")}})
    dump("roads.geojson", rfeats)

    # Railways
    rails = [{"type": "Feature", "geometry": ll(g), "properties": {
        "id": ref, "railway": t["railway"], "name": t.get("name", ""),
        "bridge": t.get("bridge") not in (None, "no"), "tunnel": t.get("tunnel") not in (None, "no"),
        "layer": t.get("layer", "")}}
        for ref, t, g in osm.lines(f, "railway") if t.get("railway") in RAIL and g.intersects(keep)]
    dump("railways.geojson", rails)

    # Named points
    pts = []
    for ref, t, (px, py) in osm.points(f):
        if t.get("name") and keep.contains(Point(px, py)):
            lon, lat = f.to_lonlat(px, py)
            pts.append({"type": "Feature", "geometry": {"type": "Point", "coordinates": [round(lon, 7), round(lat, 7)]},
                        "properties": {"id": ref, "name": t["name"], "tags": t}})
    dump("points.geojson", pts)

    # Trees
    ntrees = 0
    chm = os.path.join(a.raw, "chm.tif")
    if os.path.exists(chm):
        trees = trees_from_chm(chm, f, [g for _, _, g in blds], unary_union(water) if water else None)
        trees = [t for t in trees if keep.contains(Point(*f.to_m(t[0], t[1])))]
        with open(os.path.join(a.out, "trees.csv"), "w", newline="") as fh:
            w = csv.writer(fh)
            w.writerow(["lon", "lat", "h", "r"])
            w.writerows(trees)
        ntrees = len(trees)
    else:
        print("no chm.tif: skipping trees (run fetch_canopy.py)")

    meta = {
        "crs": "WGS-84 lon/lat (EPSG:4326). Do not mix with GCJ-02 / BD-09 (Chinese web maps, ~500 m offset).",
        "frame": f.describe(),
        "region": {"name": region_name, "id": region_id, "margin_m": a.margin,
                   "area_km2": round(region.area / 1e6, 3)},
        "counts": {"buildings": len(blds), "ground": len(gfeats), "roads": len(rfeats), "railways": len(rails),
                   "points": len(pts), "trees": ntrees},
        "building_tag_coverage": {k: v for k, v in stats.items()},
        "sources": ["(c) OpenStreetMap contributors, ODbL 1.0",
                    "Canopy height: Meta & World Resources Institute, CC BY 4.0"] if ntrees else
                   ["(c) OpenStreetMap contributors, ODbL 1.0"],
    }
    with open(os.path.join(a.out, "meta.json"), "w", encoding="utf-8") as fh:
        json.dump(meta, fh, ensure_ascii=False, indent=1)
    write_readme(a.out, meta)

    cov = stats["total"] or 1
    print(json.dumps(meta["counts"]))
    print("OSM appearance data per building: levels/height {:.0%}, roof shape {:.0%}, material {:.0%}, "
          "date {:.0%}. The rest must come from research, not defaults.".format(
              stats["levels_or_height"] / cov, stats["roof_shape"] / cov, stats["material"] / cov,
              stats["start_date"] / cov))
    if a.check:
        for frag in [s.strip() for s in a.check.split(",") if s.strip()]:
            hits = [(ref, t.get("name", ""), g) for ref, t, g in blds if frag.lower() in t.get("name", "").lower()]
            for ref, name, g in hits[:5]:
                c = g.centroid
                print(f"check  {name}  {ref}  x_east={c.x:.1f} m  y_north={c.y:.1f} m")
            if not hits:
                print(f"check  '{frag}': no building with that name")


def write_readme(out, meta):
    c = meta["counts"]
    cov = meta["building_tag_coverage"]
    tot = cov["total"] or 1
    text = f"""# Data kit

Real data only, no guesses. All coordinates are **WGS-84 lon/lat** (EPSG:4326).
If you compare with a Chinese web map (GCJ-02 / BD-09), expect a ~500 m offset.

Area: {meta['region']['name'] or 'bbox'} ({meta['region']['area_km2']} km2), plus {meta['region']['margin_m']:.0f} m around it.
Local metric frame for the 3D scene (x east, y north, metres): see `meta.json` -> `frame`.

| File | Content |
|---|---|
| `boundary.geojson` | the modelled area |
| `buildings.geojson` | {c['buildings']} footprints (Polygons may have holes = courtyards). `id` is the OSM id, `tags` holds **all raw OSM tags**, `inside` = within the boundary, `part` = a `building:part` that may overlap a whole-building outline, `name_hint` = name of a point inside an unnamed footprint |
| `ground.geojson` | {c['ground']} areas: water / grass / pitch / track / parking / plaza, `z` = draw order (higher on top). Water may have holes = islands |
| `roads.geojson` | {c['roads']} centre lines. `width` is full width in metres (`width_source`: osm or estimate from road class), `bridge` flag |
| `railways.geojson` | {c['railways']} rail / subway / tram lines with bridge, tunnel, layer |
| `points.geojson` | {c['points']} named points (statues, gates, memorials, shops) with raw tags |
| `trees.csv` | {c['trees']} crowns `lon,lat,h,r`: height and crown radius in metres, extracted from a 1 m canopy height map. Statistical, not a survey; no species |

**What the data does not tell you.** Of {cov['total']} buildings, only {cov['levels_or_height'] / tot:.0%} have a height or floor count,
{cov['roof_shape'] / tot:.0%} a roof shape, {cov['material'] / tot:.0%} a material, {cov['start_date'] / tot:.0%} a construction date.
Positions are reliable. Appearance is not in here: research each building that matters
(photos from several angles, history, satellite views) before modelling it. Do not fill gaps with
a "typical building" - that is exactly what makes a map unrecognisable.

Sources and licences (credit them in the finished map):
""" + "".join(f"- {s}\n" for s in meta["sources"])
    with open(os.path.join(out, "README.md"), "w", encoding="utf-8") as fh:
        fh.write(text)


if __name__ == "__main__":
    main()
