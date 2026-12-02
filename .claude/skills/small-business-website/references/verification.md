# Verification checklist

Run `npm run build && npx astro preview --port 4321` (in the background, with a long timeout), then go through the following.

## Screenshots (`scripts/screenshots.js`)
- `node screenshots.js <outdir> [--pages / /work/ /shop/ …]` captures full-page shots at 1440px and 390px and prints horizontal overflow per page plus any browser errors.
- It forces `.reveal` elements visible and scrolls slowly so lazy images load. Without that, images show up blank in screenshots, which isn't a real bug.
- To view tall pages, downscale to 800px wide and split into 1500px slices (the script does this with `--slices`).
- Before sending screenshots to the owner, take fresh viewport-only shots at deviceScaleFactor 2.

## Automated checks
- **Links:** `python3 scripts/check_links.py dist` checks every internal href, src and srcset.
- **Phones:** `scrollWidth - innerWidth === 0` on every page at 390px.
- **Interactions** (write a small Playwright script for the site):
  - The lightbox opens on click, arrow keys move between photos, the image loads, and Esc closes it.
  - Gallery and shop filters show only matching items.
  - A shop "Ask" button leads to a form with the type and details pre-filled.
  - Submitting with empty required fields is blocked. A valid submission without Formspree shows a link starting `sms:+1…`.
  - The mobile menu opens, and its dropdown expands.
  - Hero: the rotating word changes after about 3s and pauses on hover. The frame's transform becomes `matrix3d` after a mouse move. The marquee x position decreases over time. With `reducedMotion: 'reduce'`, content has opacity 1 immediately.
  - Scroll story: screenshots at the five progress points, no errors.
- **Stripe switch:** temporarily set a fake `stripeLink`, build, grep for "Buy Now", then restore the data file.

## Reading results honestly
- A screenshot taken mid-transition can look like a bug. Measure (for example, log element opacity over time) before changing code.
- A test failing because a page was deliberately removed is expected. Say so instead of "fixing" the test silently.
- Lighthouse may be blocked in the session. If so, say it wasn't run.
