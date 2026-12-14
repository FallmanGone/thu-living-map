"""Make blind, greyscale review proofs from screenshots.

Shuffles the images, removes colour, and fits each one into 320 x 200 on a light grey card
(uniform scaling, no per-image contrast stretch). Writes:
  <out>/P01.png ...      one proof per screenshot, anonymous names
  <out>/sheet.png        all proofs on one contact sheet, labelled P01, P02 ...
  <out>/key.json         proof -> original file. Keep it away from the critic.

Why: at thumbnail size and without colour, what is left is the map's structure. You see
whether the main building reads, whether paths can be followed, and whether the trees form
masses or noise. Pretty colour can no longer hide a weak composition.

  python proof_sheet.py shots/*.png --out review/round3 --cols 3 --seed 7
"""
import argparse
import json
import os
import random

from PIL import Image, ImageDraw, ImageOps

W, H = 320, 200


def proof(path):
    im = Image.open(path).convert("RGB")
    s = min(W / im.width, H / im.height)
    im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    im = ImageOps.grayscale(im)
    card = Image.new("L", (W, H), 238)
    card.paste(im, ((W - im.width) // 2, (H - im.height) // 2))
    return card


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("images", nargs="+")
    ap.add_argument("--out", required=True)
    ap.add_argument("--cols", type=int, default=3)
    ap.add_argument("--seed", type=int, default=None, help="shuffle seed (default: random)")
    ap.add_argument("--keep-order", action="store_true", help="do not shuffle (e.g. rows = fixed cameras)")
    a = ap.parse_args()
    files = list(a.images)
    if not a.keep_order:
        random.Random(a.seed).shuffle(files)
    os.makedirs(a.out, exist_ok=True)
    key, cards = {}, []
    for i, p in enumerate(files, 1):
        name = f"P{i:02d}"
        c = proof(p)
        c.save(os.path.join(a.out, name + ".png"))
        key[name] = os.path.abspath(p)
        cards.append((name, c))
    cols = max(1, a.cols)
    rows = (len(cards) + cols - 1) // cols
    pad, lab = 8, 16
    sheet = Image.new("L", (cols * (W + pad) + pad, rows * (H + pad + lab) + pad), 255)
    d = ImageDraw.Draw(sheet)
    for i, (name, c) in enumerate(cards):
        x = pad + (i % cols) * (W + pad)
        y = pad + (i // cols) * (H + pad + lab)
        d.text((x, y), name, fill=60)
        sheet.paste(c, (x, y + lab))
    sheet.save(os.path.join(a.out, "sheet.png"))
    with open(os.path.join(a.out, "key.json"), "w", encoding="utf-8") as fh:
        json.dump(key, fh, ensure_ascii=False, indent=1)
    print(f"{len(cards)} proofs -> {a.out}/sheet.png (key.json maps them back; do not show it to the critic)")


if __name__ == "__main__":
    main()
