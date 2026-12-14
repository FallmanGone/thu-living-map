"""Download OpenStreetMap data for a bounding box as overlapping-safe XML tiles.

Uses the main OSM API /map call (complete ways, no extra service needed). Tiles start at
about 1.3 km and split into quarters automatically when a tile exceeds the API's node limit,
so dense city centres work too. Already-downloaded tiles are skipped, so a rerun resumes.

  python fetch_osm.py --bbox 116.296,39.981,116.346,40.023 --out raw/

Make the bbox a little larger than the area you will model: a boundary relation (campus,
park) is only complete if all of its member ways were downloaded.
Data (c) OpenStreetMap contributors, ODbL 1.0. Be polite: the API is run by volunteers.
For areas much larger than ~25 km2, use an Overpass API or a regional extract instead.
"""
import argparse
import os
import sys
import time
import urllib.error
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _osm import parse_bbox  # noqa: E402

API = "https://api.openstreetmap.org/api/0.6/map?bbox={:.6f},{:.6f},{:.6f},{:.6f}"
UA = "living-map-skill/1.0 (open-source map building workflow)"


def get(bb, path, depth=0):
    if os.path.exists(path):
        return 0
    req = urllib.request.Request(API.format(*bb), headers={"User-Agent": UA})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                data = r.read()
            with open(path + ".part", "wb") as f:
                f.write(data)
            os.replace(path + ".part", path)
            print(f"  {os.path.basename(path)}  {len(data) // 1024} KB")
            time.sleep(1.0)
            return 1
        except urllib.error.HTTPError as e:
            if e.code == 400 and depth < 4:  # too many nodes: split into quarters
                w, s, e_, n = bb
                mx, my = (w + e_) / 2, (s + n) / 2
                stem = path[:-4]
                k = 0
                for q, sub in enumerate(((w, s, mx, my), (mx, s, e_, my), (w, my, mx, n), (mx, my, e_, n))):
                    k += get(sub, f"{stem}_{q}.osm", depth + 1)
                return k
            if e.code in (429, 509, 503, 504):
                time.sleep(10 * (attempt + 1))
                continue
            raise
        except (urllib.error.URLError, TimeoutError):
            time.sleep(5 * (attempt + 1))
    raise SystemExit(f"failed to download {bb}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--bbox", required=True, help="west,south,east,north (WGS-84 degrees)")
    ap.add_argument("--out", required=True, help="output folder for osm_*.osm tiles")
    ap.add_argument("--step", type=float, default=0.012, help="tile size in degrees (default 0.012)")
    a = ap.parse_args()
    w, s, e, n = parse_bbox(a.bbox)
    os.makedirs(a.out, exist_ok=True)
    i = got = 0
    lat = s
    while lat < n - 1e-9:
        lon = w
        while lon < e - 1e-9:
            bb = (lon, lat, min(lon + a.step, e), min(lat + a.step, n))
            got += get(bb, os.path.join(a.out, f"osm_{i:03d}.osm"))
            i += 1
            lon += a.step
        lat += a.step
    print(f"done: {i} tiles ({got} new) in {a.out}")


if __name__ == "__main__":
    main()
