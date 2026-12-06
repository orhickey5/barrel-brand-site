// Interaction tests for a redesigned business site built from wr-fence-demo/.
// Run against `npx astro preview --port 4321`:
//   NODE_PATH=$(npm root -g) node site_test.cjs
// Edit CONFIG for the new site. Prints PASS/FAIL lines; ends with any browser errors.
const { chromium } = require('playwright');
const CONFIG = {
  base: 'http://localhost:4321',
  phone: '+16316127241',                 // business phone in E.164, for the sms: fallback
  email: 'wrfence84@gmail.com',          // business email, for the mailto: fallback
  service: 'aluminum',                   // a service slug in the quote form
  galleryCategory: 'glass',              // a photo category to filter by
  pages: ['/', '/quote/', '/gallery/', '/404'],
  oldUrl: ['/vinyl-pvc', '**/#fences'],  // an old-site URL and where it should end up
};
const ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m);

(async () => {
  const B = CONFIG.base; const b = await chromium.launch(); const errs = [];
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  p.on('pageerror', (e) => errs.push(e.message));

  // Quote form
  await p.goto(B + '/quote/'); await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.click('[data-step="1"] [data-next]');
  ok(await p.isVisible('[data-err="1"]'), 'step 1 blocks with nothing picked');
  await p.click(`label.pick:has(input[value="${CONFIG.service}"])`);
  await p.waitForSelector('[data-step="2"]:not([hidden])'); ok(true, 'picking a service moves to step 2');
  await p.click('[data-step="2"] [data-next]');
  await p.click('[data-step="3"] button[type=submit]');
  ok(await p.isVisible('[data-err="3"]'), 'step 3 blocks empty required fields');
  await p.fill('input[name=name]', 'Test Person'); await p.fill('input[name=phone]', '631-555-0100'); await p.fill('input[name=town]', 'Testville');
  await p.click('[data-step="3"] button[type=submit]');
  await p.waitForSelector('[data-step="4"]:not([hidden])');
  ok((await p.getAttribute('[data-sms]', 'href')).startsWith(`sms:${CONFIG.phone}?&body=`), 'text-message fallback link');
  ok((await p.getAttribute('[data-mail]', 'href')).startsWith(`mailto:${CONFIG.email}`), 'email fallback link');
  ok((await p.textContent('[data-summary]')).includes('Testville'), 'summary includes the details');
  await p.evaluate(() => localStorage.clear());
  await p.goto(B + `/quote/?type=${CONFIG.service}`);
  ok(await p.isVisible('[data-step="2"]'), '?type= preselects and opens step 2');
  await p.reload(); ok(await p.isChecked(`input[value="${CONFIG.service}"]`), 'draft restored after reload');

  // Gallery
  await p.goto(B + '/gallery/');
  await p.click(`.chip[data-filter="${CONFIG.galleryCategory}"]`);
  const cats = await p.$$eval('.grid li', (ls) => ls.filter((l) => !l.hidden).map((l) => l.dataset.cat));
  ok(cats.length > 0 && cats.every((c) => c === CONFIG.galleryCategory), `filter shows only ${CONFIG.galleryCategory} (${cats.length})`);
  await p.click('.grid li:not([hidden]) .tile >> nth=0');
  ok(await p.isVisible('dialog.lightbox'), 'enlarged view opens');
  await p.waitForFunction(() => document.querySelector('.lightbox img').naturalWidth > 0); ok(true, 'enlarged image loads');
  await p.keyboard.press('Escape'); ok(!(await p.isVisible('dialog.lightbox')), 'Esc closes');

  // Home interactions
  await p.goto(B + '/');
  const goal = await p.$$eval('.goal', (g) => g[g.length - 1]?.dataset.goal);
  if (goal) { await p.click(`.goal[data-goal="${goal}"]`); ok(await p.isVisible(`[data-result="${goal}"]`), 'fence finder switches'); }
  const w = await p.textContent('.rotator .word').catch(() => null);
  if (w) { await p.waitForTimeout(3200); ok(w !== (await p.textContent('.rotator .word')), 'hero word rotates'); }

  // Phones
  const mp = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  mp.on('pageerror', (e) => errs.push(e.message));
  for (const u of CONFIG.pages) { await mp.goto(B + u); const sw = await mp.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(sw === 0, `no sideways scroll on ${u} (${sw}px)`); }
  await mp.goto(B + '/');
  await mp.click('.menu-btn'); ok(await mp.isVisible('.nav .nav-cta'), 'mobile menu opens');
  await mp.click('.nav a[href="/#contact"]'); await mp.waitForTimeout(2200); // smooth scroll takes time
  ok(await mp.evaluate(() => Math.abs(document.getElementById('contact').getBoundingClientRect().top) < 140), 'menu link lands on #contact');
  ok(await mp.isVisible('.quote-bar .qb-quote'), 'sticky Call/Text/Quote bar on phones');

  // Reduced motion and redirects
  const rp = await (await b.newContext({ reducedMotion: 'reduce' })).newPage(); await rp.goto(B + '/');
  ok((await rp.$eval('.reveal', (e) => getComputedStyle(e).opacity)) === '1', 'reduced motion shows content immediately');
  await p.goto(B + CONFIG.oldUrl[0]); await p.waitForURL(CONFIG.oldUrl[1]).then(() => ok(true, `old ${CONFIG.oldUrl[0]} redirects`), () => ok(false, `old ${CONFIG.oldUrl[0]} did not redirect`));

  ok(errs.length === 0, 'no browser errors ' + errs.join(' | '));
  await b.close();
})();
