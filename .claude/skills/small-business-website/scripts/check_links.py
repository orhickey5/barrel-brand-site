"""Check that every internal link and image in a built static site resolves.
usage: python3 -I check_links.py <dist-dir>
"""
import glob, os, re, sys
root = sys.argv[1] if len(sys.argv) > 1 else 'dist'
bad, n = set(), 0
for f in glob.glob(os.path.join(root, '**', '*.html'), recursive=True):
    s = open(f, encoding='utf-8').read()
    refs = re.findall(r'(?:href|src)="([^"#?]+)', s)
    refs += [x.strip().split(' ')[0] for v in re.findall(r'srcset="([^"]+)"', s) for x in v.split(',')]
    for u in refs:
        if not u.startswith('/') or u.startswith('//'):
            continue
        n += 1
        p = os.path.join(root, u.lstrip('/'))
        if u.endswith('/'):
            p = os.path.join(p, 'index.html')
        if not (os.path.exists(p) or os.path.exists(p + '.html') or os.path.exists(os.path.join(p, 'index.html'))):
            bad.add((os.path.relpath(f, root), u))
print(f'checked {n} internal references')
for f, u in sorted(bad):
    print(f'BROKEN  {u}  (in {f})')
print('all good' if not bad else f'{len(bad)} broken')
sys.exit(1 if bad else 0)
