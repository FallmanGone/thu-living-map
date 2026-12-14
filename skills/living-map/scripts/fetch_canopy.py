"""Download a tree canopy height raster (1 m, metres above ground) for a bounding box.

Source: Meta & World Resources Institute, "High Resolution Canopy Height Maps", CC BY 4.0
(global, ~1 m, mostly 2009-2020 imagery). Public GeoTIFFs on AWS, one per zoom-9 quadkey
tile in Web Mercator. Only the rows covering the bbox are read, through GDAL's HTTP reader,
so expect tens to a few hundred MB of transfer, not whole tiles.

  python fetch_canopy.py --bbox 116.296,39.981,116.346,40.023 --out raw/chm.tif

Attribution to show in the finished map: "Canopy height: Meta & WRI (CC BY 4.0)".
"""
import argparse
import math
import os
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _osm import parse_bbox  # noqa: E402

URL = "https://dataforgood-fb-data.s3.amazonaws.com/forests/v1/alsgedi_global_v6_float/chm/{}.tif"
ZOOM = 9


def tile_xy(lon, lat, z=ZOOM):
    n = 2 ** z
    x = int((lon + 180.0) / 360.0 * n)
    r = math.radians(lat)
    y = int((1.0 - math.asinh(math.tan(r)) / math.pi) / 2.0 * n)
    return min(max(x, 0), n - 1), min(max(y, 0), n - 1)


def quadkey(x, y, z=ZOOM):
    q = ""
    for i in range(z, 0, -1):
        m = 1 << (i - 1)
        q += str((1 if x & m else 0) + (2 if y & m else 0))
    return q


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--bbox", required=True, help="west,south,east,north (WGS-84 degrees)")
    ap.add_argument("--out", required=True, help="output GeoTIFF path")
    a = ap.parse_args()
    import rasterio
    from rasterio.merge import merge
    from rasterio.warp import transform_bounds
    from rasterio.windows import from_bounds

    w, s, e, n = parse_bbox(a.bbox)
    x0, y0 = tile_xy(w, n)
    x1, y1 = tile_xy(e, s)
    keys = [quadkey(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]
    print("canopy tiles:", ", ".join(keys))
    os.environ.setdefault("GDAL_DISABLE_READDIR_ON_OPEN", "EMPTY_DIR")
    os.environ.setdefault("CPL_VSIL_CURL_ALLOWED_EXTENSIONS", ".tif")
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    tmp = tempfile.mkdtemp(prefix="chm_")
    parts = []
    for k in keys:
        try:
            src = rasterio.open("/vsicurl/" + URL.format(k))
        except rasterio.errors.RasterioIOError:
            print("  no canopy tile", k, "(open water or no data), skipped")
            continue
        with src:
            b = transform_bounds("EPSG:4326", src.crs, w, s, e, n)
            b = (max(b[0], src.bounds.left), max(b[1], src.bounds.bottom),
                 min(b[2], src.bounds.right), min(b[3], src.bounds.top))
            if b[0] >= b[2] or b[1] >= b[3]:
                continue
            win = from_bounds(*b, src.transform).round_offsets().round_lengths()
            arr = src.read(1, window=win)
            prof = dict(driver="GTiff", dtype=arr.dtype, count=1, width=arr.shape[1], height=arr.shape[0],
                        crs=src.crs, transform=src.window_transform(win), compress="deflate",
                        nodata=src.nodata)
        p = os.path.join(tmp, k + ".tif")
        with rasterio.open(p, "w", **prof) as dst:
            dst.write(arr, 1)
        parts.append(p)
        print(f"  {k}: {arr.shape[1]} x {arr.shape[0]} px")
    if not parts:
        raise SystemExit("no canopy data for this bbox")
    srcs = [rasterio.open(p) for p in parts]
    mosaic, tr = merge(srcs)
    prof = srcs[0].profile
    prof.update(width=mosaic.shape[2], height=mosaic.shape[1], transform=tr)
    for s_ in srcs:
        s_.close()
    with rasterio.open(a.out, "w", **prof) as dst:
        dst.write(mosaic)
    print("wrote", a.out, f"{mosaic.shape[2]} x {mosaic.shape[1]} px")


if __name__ == "__main__":
    main()
