"""Copy chosen photos into the site, grouped by category: trim black bars, cap the size, rename.

usage: python3 -I curate_by_category.py <src-dir> <dst-dir> <mapping.json>

mapping.json maps a category to source file names WITHOUT extension, in display order:
  {"vinyl": ["a006", "pvc1", "pvc2"], "wood": ["w1", "w3"], "glass": ["pool_9"]}
Writes <dst-dir>/<category>-01.jpg, -02.jpg ... (the site groups photos by this prefix).
Phone uploads padded with black bars top/bottom are trimmed. The long edge is capped at 1800px
(small photos are never enlarged).
"""
import json, os, sys
from PIL import Image, ImageOps

if len(sys.argv) != 4:
    sys.exit(__doc__)
src, dst, mapping = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3]))
os.makedirs(dst, exist_ok=True)
files = {os.path.splitext(f)[0]: f for f in os.listdir(src)}


def trim(im, dark=12):
    g = im.convert('L'); w, h = g.size; px = g.load(); xs = range(0, w, 4)
    is_dark = lambda y: sum(px[x, y] for x in xs) / len(xs) < dark
    top, bot = 0, h - 1
    while top < h - 1 and is_dark(top): top += 1
    while bot > top and is_dark(bot): bot -= 1
    return im.crop((0, top, w, bot + 1))


for cat, names in mapping.items():
    for i, n in enumerate(names, 1):
        if n not in files:
            print('missing:', n); continue
        im = ImageOps.exif_transpose(Image.open(os.path.join(src, files[n]))).convert('RGB')
        im = trim(im); im.thumbnail((1800, 1800))
        out = os.path.join(dst, f'{cat}-{i:02d}.jpg'); im.save(out, quality=90)
        print(out, im.size)
