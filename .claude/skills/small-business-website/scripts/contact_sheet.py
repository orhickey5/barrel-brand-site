"""Make contact sheets (labelled thumbnail grids) of a folder of photos so you can review them.
usage: python3 -I contact_sheet.py <photo-dir> [out-prefix] [per-sheet=30]
Writes <out-prefix>0.jpg, <out-prefix>1.jpg ... Each tile is labelled with its file name and size.
"""
import os, sys
from PIL import Image, ImageDraw, ImageOps
d = sys.argv[1]; prefix = sys.argv[2] if len(sys.argv) > 2 else os.path.join(d, 'sheet'); per = int(sys.argv[3]) if len(sys.argv) > 3 else 30
files = sorted(f for f in os.listdir(d) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')) and not os.path.basename(f).startswith('sheet'))
ok = []
for f in files:
    try:
        im = ImageOps.exif_transpose(Image.open(os.path.join(d, f))); im.load(); ok.append((f, im))
    except Exception:
        print('unreadable:', f)
S, cols = 200, 6
for p in range(0, len(ok), per):
    chunk = ok[p:p + per]; rows = (len(chunk) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * S, rows * (S + 16)), 'white'); dr = ImageDraw.Draw(sheet)
    for i, (f, im) in enumerate(chunk):
        t = im.convert('RGB'); t.thumbnail((S, S)); x = (i % cols) * S; y = (i // cols) * (S + 16)
        sheet.paste(t, (x, y)); dr.text((x + 4, y + S + 2), f'{f} {im.size[0]}x{im.size[1]}', fill='black')
    out = f'{prefix}{p // per}.jpg'; sheet.save(out, quality=85); print('wrote', out)
