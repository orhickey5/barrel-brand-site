// Screenshot pages of a locally previewed site (npx astro preview --port 4321).
// usage:
//   node screenshots.js <outdir> [--base http://localhost:4321] [--pages / /work/ /shop/] [--slices]
//   node screenshots.js <outdir> --scroll-story '#barrel-explode'   (captures 5 progress points, desktop + phone)
// Uses the preinstalled Playwright/Chromium. Prints horizontal overflow per page and any JS errors.
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const out = args[0];
const opt = (k, d) => { const i = args.indexOf(k); return i < 0 ? d : args[i + 1]; };
const base = opt('--base', 'http://localhost:4321');
const story = opt('--scroll-story', null);
let pages = ['/'];
const pi = args.indexOf('--pages');
if (pi >= 0) { pages = []; for (let i = pi + 1; i < args.length && !args[i].startsWith('--'); i++) pages.push(args[i]); }
const VPS = [['d', { width: 1440, height: 900 }], ['m', { width: 390, height: 844 }]];

(async () => {
  const fs = require('fs'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const errs = [];
  for (const [label, viewport] of VPS) {
    const ctx = await b.newContext({ viewport, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(`${label}: ${e.message}`));
    p.on('console', (m) => m.type() === 'error' && errs.push(`${label}: ${m.text()}`));
    if (story) {
      await p.goto(base + '/', { waitUntil: 'networkidle' });
      const top = await p.$eval(story, (e) => e.getBoundingClientRect().top + scrollY);
      const total = await p.$eval(story, (e) => e.offsetHeight - innerHeight);
      for (const f of [0.02, 0.3, 0.5, 0.75, 0.97]) {
        await p.evaluate((y) => scrollTo(0, y), top + total * f);
        await p.waitForTimeout(1400); // let eased animations settle
        await p.screenshot({ path: `${out}/${label}-story-${String(f).replace('.', '')}.png` });
      }
      continue;
    }
    for (const u of pages) {
      await p.goto(base + u, { waitUntil: 'networkidle' });
      await p.evaluate(async () => {
        document.querySelectorAll('.reveal').forEach((e) => e.classList.add('is-visible'));
        for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); }
        scrollTo(0, 0);
      });
      await p.waitForLoadState('networkidle'); await p.waitForTimeout(800);
      const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      const name = `${label}${u.replace(/\//g, '_')}.png`;
      await p.screenshot({ path: `${out}/${name}`, fullPage: true });
      console.log(name, overflow ? `HORIZONTAL OVERFLOW ${overflow}px` : 'ok');
    }
    await ctx.close();
  }
  console.log(errs.length ? 'JS errors:\n' + errs.join('\n') : 'no JS errors');
  await b.close();
  if (args.includes('--slices')) {
    const { execFileSync } = require('child_process');
    execFileSync('python3', ['-I', '-c', `
import glob,os
from PIL import Image
for f in glob.glob(os.path.join(${JSON.stringify(out)}, '*.png')):
    if '_part' in f: continue
    im = Image.open(f); W = 800 if os.path.basename(f)[0] == 'd' else 390
    im = im.resize((W, int(im.height * W / im.width))); n = 0
    for y in range(0, im.height, 1500):
        im.crop((0, y, W, min(im.height, y + 1500))).save(f[:-4] + '_part%d.png' % n); n += 1
`]);
    console.log('wrote 1500px slices (*_partN.png) for viewing');
  }
})();
