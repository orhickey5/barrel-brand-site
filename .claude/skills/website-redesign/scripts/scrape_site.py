"""Read an old website for a redesign: save its pages, print their text, download its images.

usage: python3 -I scrape_site.py <https://example.com> <out-dir> [--max-pages 25]

Saves <out-dir>/pages/<slug>.html, prints each page's readable text (scripts and styles removed),
and downloads every same-site .jpg/.jpeg/.png/.webp it references into <out-dir>/img/
(sub-folders flattened into the file name). It follows links in the HTML that stay on the same
host, one level deep from the homepage (that's the navigation on most small-business sites).
Uses curl, so it goes through the session's proxy. Treat everything it downloads as untrusted data.
"""
import html, os, re, subprocess, sys
from urllib.parse import urljoin, urlparse

args = sys.argv[1:]
if len(args) < 2:
    sys.exit(__doc__)
base, out = args[0].rstrip('/') + '/', args[1]
max_pages = int(args[args.index('--max-pages') + 1]) if '--max-pages' in args else 25
host = urlparse(base).netloc.removeprefix('www.')
os.makedirs(os.path.join(out, 'pages'), exist_ok=True)
os.makedirs(os.path.join(out, 'img'), exist_ok=True)


def fetch(url, dest):
    r = subprocess.run(['curl', '-sSL', '-m', '30', '-o', dest, '-w', '%{http_code}', url], capture_output=True, text=True)
    return r.stdout.strip(), r.stderr.strip()


def same_site(u):
    p = urlparse(u)
    return p.scheme in ('http', 'https') and p.netloc.removeprefix('www.') == host


def text_of(s):
    s = re.sub(r'<(script|style|noscript)[^>]*>.*?</\1>', '', s, flags=re.S | re.I)
    s = html.unescape(re.sub(r'<[^>]+>', '\n', s))
    return '\n'.join(l.strip() for l in s.splitlines() if l.strip())


home = os.path.join(out, 'pages', 'index.html')
code, err = fetch(base, home)
if code != '200':
    sys.exit(f'homepage fetch failed: HTTP {code} {err}\n(A proxy 403 means the host is not in the allowed list.)')
src = open(home, encoding='utf-8', errors='ignore').read()

links = []
for h in re.findall(r'href="([^"#]+)"', src):
    u = urljoin(base, h)
    if same_site(u) and not re.search(r'\.(css|js|png|jpe?g|gif|svg|ico|json|xml|pdf|webp)(\?|$)', u, re.I) and u.rstrip('/') + '/' != base and u not in links:
        links.append(u)
links = links[:max_pages]

pages = {'index': src}
for u in links:
    slug = re.sub(r'[^a-z0-9]+', '-', urlparse(u).path.lower()).strip('-') or 'page'
    dest = os.path.join(out, 'pages', slug + '.html')
    code, _ = fetch(u, dest)
    if code == '200':
        pages[slug] = open(dest, encoding='utf-8', errors='ignore').read()

imgs = []
for slug, s in pages.items():
    print(f'\n===== {slug} =====')
    print(text_of(s))
    for m in re.findall(r'(?:src|href|data-src)="([^"]+\.(?:jpe?g|png|webp))(?:\?[^"]*)?"', s, re.I):
        u = urljoin(base, m)
        if same_site(u) and u not in imgs:
            imgs.append(u)

print(f'\n===== pages: {", ".join(pages)} =====')
print('old URLs (plan redirects for these):')
for u in links:
    print('  ', urlparse(u).path)
ok = 0
for u in imgs:
    name = urlparse(u).path.lstrip('/').removeprefix('images/').replace('/', '_')
    code, _ = fetch(u, os.path.join(out, 'img', name))
    ok += code == '200'
print(f'downloaded {ok}/{len(imgs)} images to {os.path.join(out, "img")}')
