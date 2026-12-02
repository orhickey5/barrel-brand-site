"""Copy chosen photos into the site with descriptive names, resized for the web.
usage: python3 -I curate.py <src-dir> <dst-assets-dir> <mapping.json> [max-edge=1800]
mapping.json: { "<folder>": { "<src file stem>": "<new-descriptive-name>", ... }, ... }
e.g. { "mailboxes": { "047": "hickey-718-waterfront-mailbox" }, "brand": { "017": "logo" } }
"""
import json, os, sys
from PIL import Image, ImageOps
src, dst, mapping = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3]))
edge = int(sys.argv[4]) if len(sys.argv) > 4 else 1800
n = 0
for folder, items in mapping.items():
    os.makedirs(os.path.join(dst, folder), exist_ok=True)
    for stem, name in items.items():
        path = next((os.path.join(src, stem + e) for e in ('.jpg', '.jpeg', '.png', '.webp') if os.path.exists(os.path.join(src, stem + e))), None)
        if not path:
            print('missing:', stem); continue
        im = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
        im.thumbnail((edge, edge), Image.LANCZOS)
        im.save(os.path.join(dst, folder, name + '.jpg'), quality=84, optimize=True, progressive=True); n += 1
print(f'{n} photos written to {dst}')
