"""Shared helpers: bbox parsing, a local metric frame, and a small OSM XML reader.

The frame is a local equirectangular projection around an origin: x east, y north, metres.
Over a few kilometres its error is far below 0.1 %. Every layer must use the same frame.
"""
import glob
import math
import xml.etree.ElementTree as ET

from shapely.geometry import LineString, Polygon
from shapely.ops import polygonize, unary_union
from shapely.validation import make_valid


def parse_bbox(s):
    w, s_, e, n = (float(v) for v in s.split(","))
    if not (w < e and s_ < n):
        raise SystemExit("--bbox must be west,south,east,north in degrees (WGS-84)")
    return w, s_, e, n


class Frame:
    """lon/lat (WGS-84) <-> local metres around (lon0, lat0)."""

    def __init__(self, lon0, lat0):
        self.lon0, self.lat0 = lon0, lat0
        self.mx = 111320.0 * math.cos(math.radians(lat0))
        self.my = 110540.0

    def to_m(self, lon, lat):
        return (lon - self.lon0) * self.mx, (lat - self.lat0) * self.my

    def to_lonlat(self, x, y):
        return self.lon0 + x / self.mx, self.lat0 + y / self.my

    def describe(self):
        return {
            "origin_lonlat": [self.lon0, self.lat0],
            "x_east_m": f"(lon {'-' if self.lon0 >= 0 else '+'} {abs(self.lon0)}) * {self.mx:.1f}",
            "y_north_m": f"(lat {'-' if self.lat0 >= 0 else '+'} {abs(self.lat0)}) * {self.my:.1f}",
            "note": "Local equirectangular frame. Many 3D engines use +Z south: z = -y.",
        }


AREA_KEYS = ("building", "building:part", "landuse", "natural", "leisure", "amenity",
             "water", "place", "man_made", "area:highway", "boundary")
NOT_AREA_NATURAL = {"coastline", "tree_row", "cliff", "ridge"}


class OSM:
    """Reads one or more OSM XML files (e.g. overlapping tiles from fetch_osm.py) and merges them."""

    def __init__(self, paths):
        self.nodes, self.node_tags, self.ways, self.rels = {}, {}, {}, {}
        files = sorted(paths if isinstance(paths, (list, tuple)) else glob.glob(paths))
        if not files:
            raise SystemExit(f"no OSM files found: {paths}")
        for p in files:
            for el in ET.parse(p).getroot():
                i = el.get("id")
                if el.tag == "node":
                    self.nodes[i] = (float(el.get("lon")), float(el.get("lat")))
                    t = {c.get("k"): c.get("v") for c in el if c.tag == "tag"}
                    if t:
                        self.node_tags[i] = t
                elif el.tag == "way":
                    refs = [c.get("ref") for c in el if c.tag == "nd"]
                    tags = {c.get("k"): c.get("v") for c in el if c.tag == "tag"}
                    if i not in self.ways or len(refs) > len(self.ways[i][0]):
                        self.ways[i] = (refs, tags)
                elif el.tag == "relation":
                    mem = [(c.get("type"), c.get("ref"), c.get("role")) for c in el if c.tag == "member"]
                    tags = {c.get("k"): c.get("v") for c in el if c.tag == "tag"}
                    if i not in self.rels or len(mem) > len(self.rels[i][0]):
                        self.rels[i] = (mem, tags)

    def _coords(self, refs, frame):
        return [frame.to_m(*self.nodes[r]) for r in refs if r in self.nodes]

    @staticmethod
    def _is_area(tags):
        if tags.get("area") == "no":
            return False
        if tags.get("area") == "yes":
            return True
        if "highway" in tags or "barrier" in tags:
            return False
        if tags.get("natural") in NOT_AREA_NATURAL:
            return False
        return any(k in tags for k in AREA_KEYS)

    def areas(self, frame):
        """Yield (ref, tags, Polygon|MultiPolygon in metres). Multipolygon inner rings
        (islands, courtyards) are kept as holes."""
        for wid, (refs, tags) in self.ways.items():
            if len(refs) >= 4 and refs[0] == refs[-1] and self._is_area(tags):
                pts = self._coords(refs, frame)
                if len(pts) >= 4:
                    g = make_valid(Polygon(pts))
                    if not g.is_empty and g.area > 0:
                        yield f"way/{wid}", tags, g
        for rid, (mem, tags) in self.rels.items():
            if tags.get("type") not in ("multipolygon", "boundary"):
                continue
            outer, inner = [], []
            for typ, ref, role in mem:
                if typ != "way" or ref not in self.ways:
                    continue
                pts = self._coords(self.ways[ref][0], frame)
                if len(pts) >= 2:
                    (inner if role == "inner" else outer).append(LineString(pts))
            outer_p = list(polygonize(unary_union(outer))) if outer else []
            if not outer_p:
                continue
            g = unary_union(outer_p)
            if inner:
                inner_p = list(polygonize(unary_union(inner)))
                if inner_p:
                    g = g.difference(unary_union(inner_p))
            if not g.is_empty:
                yield f"relation/{rid}", tags, make_valid(g)

    def lines(self, frame, key):
        for wid, (refs, tags) in self.ways.items():
            if key in tags and len(refs) >= 2 and not (refs[0] == refs[-1] and tags.get("area") == "yes"):
                pts = self._coords(refs, frame)
                if len(pts) >= 2:
                    yield f"way/{wid}", tags, LineString(pts)

    def points(self, frame):
        for nid, tags in self.node_tags.items():
            yield f"node/{nid}", tags, frame.to_m(*self.nodes[nid])
