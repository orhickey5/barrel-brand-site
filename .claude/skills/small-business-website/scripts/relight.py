"""Lighting correction for a product hero photo (warm/yellow cast, busy background).
usage: python3 -I relight.py <in.jpg> <out.jpg> <compare.jpg> [cx=0.50] [cy=0.57] [rx=0.40] [ry=0.42]
cx/cy/rx/ry: the subject's centre and radii as fractions of width/height (soft spotlight mask).
Steps: white balance from near-white low-saturation pixels, midtone lift on the subject,
highlight recovery, dehaze, subject vibrance, background desaturate + orange trim + vignette,
gentle contrast, clarity on the subject. Writes a labelled BEFORE/AFTER comparison.
Tune the strengths below if the result is too strong or too weak, and always show the comparison.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

src, dst, cmp_path = sys.argv[1:4]
CX, CY, RX, RY = (float(v) for v in (sys.argv[4:8] + ['0.50', '0.57', '0.40', '0.42'][len(sys.argv[4:8]):]))
orig = Image.open(src).convert('RGB')
a = np.asarray(orig).astype(np.float32) / 255.0
h, w, _ = a.shape

# --- 1. White balance: neutralize warm cast using the whitewashed stencil/map
#     and the galvanized hoops (should read near-neutral).
lum = a.mean(axis=2)
sat = a.max(axis=2) - a.min(axis=2)
ref = (lum > 0.78) & (sat < 0.14) & (np.mgrid[0:h, 0:w][0] > h * 0.3)  # near-white paint/metal
if ref.sum() < 500:  # fall back to the brightest low-saturation pixels
    ref = (lum > np.percentile(lum, 90)) & (sat < 0.2)
ref_mean = a[ref].mean(axis=0)
gain = ref_mean.mean() / ref_mean
gain = 1 + (gain - 1) * 0.85                      # keep a little warmth (it's oak)
a = np.clip(a * gain, 0, 1)

# --- 2. Barrel mask (soft ellipse around the barrel) for local adjustments
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
cx, cy = w * CX, h * CY
rx, ry = w * RX, h * RY
d = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)
m_barrel = np.clip(1.25 - d, 0, 1) ** 1.2          # 1 at center, fades out
m_barrel = np.asarray(Image.fromarray((m_barrel * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(40))).astype(np.float32) / 255
m3 = m_barrel[..., None]

# --- 3. Exposure: lift shadows/mids on the barrel, compress highlights everywhere
def curve(x, lift, shoulder):
    x = x + lift * x * (1 - x) * 1.6                # midtone lift
    return 1 - (1 - x) ** (1 + shoulder) if shoulder else x
barrel = curve(a, 0.22, 0)
a = a * (1 - m3) + barrel * m3
hi = np.clip((a.mean(axis=2, keepdims=True) - 0.72) / 0.28, 0, 1)   # highlight recovery
a = a - hi * (a - 0.72) * 0.35

# --- 3b. Dehaze (set black point) + barrel vibrance
a = np.clip((a - 0.07) / 0.93, 0, 1)
gray0 = a.mean(axis=2, keepdims=True)
a = a + (a - gray0) * 0.28 * m3                     # richer oak on barrel only

# --- 4. Background: desaturate + darken the edges (orange carpet / window glare)
gray = a.mean(axis=2, keepdims=True)
bg = 1 - m3
a = a * (1 - bg * 0.55) + gray * (bg * 0.55)       # desaturate background
# extra orange trim on carpet (lower third, outside barrel)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
orange = np.clip((r - b) - 0.18, 0, 1)[..., None] * (bg)
a = a - orange * (a - gray) * 0.9
vig = np.clip(d - 0.75, 0, 1)[..., None]
a = a * (1 - vig * 0.55) * (1 - bg * 0.12)                            # soft vignette

# --- 5. Gentle global contrast + slight warm-neutral grade
a = np.clip((a - 0.5) * 1.12 + 0.5, 0, 1)
out = Image.fromarray((a * 255).astype(np.uint8))

# --- 6. Clarity on the barrel (stencil, rivets, coordinates)
sharp = out.filter(ImageFilter.UnsharpMask(radius=2.2, percent=70, threshold=2))
mask_img = Image.fromarray((m_barrel * 255).astype(np.uint8))
out = Image.composite(sharp, out, mask_img)
out.save(dst, quality=90, optimize=True, progressive=True)

# --- before / after comparison
W = 520
o2 = orig.resize((W, int(h * W / w)))
n2 = out.resize((W, int(h * W / w)))
c = Image.new('RGB', (W * 2 + 30, o2.height + 50), 'white')
c.paste(o2, (0, 50)); c.paste(n2, (W + 30, 50))
dr = ImageDraw.Draw(c)
dr.text((10, 18), 'BEFORE', fill='black'); dr.text((W + 40, 18), 'AFTER (lighting corrected)', fill='black')
c.save(cmp_path, quality=88)
print('gain', np.round(gain, 3), 'ref px', int(ref.sum()))
