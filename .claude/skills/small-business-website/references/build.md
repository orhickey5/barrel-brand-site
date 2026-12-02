# Build: architecture, design system, pages, pitfalls

## Contents
1. Project setup
2. Data files (the owner edits these)
3. Image helper
4. Design system
5. Pages
6. Forms and buying paths without a backend
7. SEO basics
8. Pitfalls we hit (read this)

## 1. Project setup
```bash
npm init -y   # then set "type": "module" and scripts dev/build/preview
npm install astro@5 @astrojs/sitemap@3
```
- `astro.config.mjs`: `site` (the eventual domain, or the vercel.app URL until a domain exists), `integrations: [sitemap()]`, `image: { responsiveStyles: false }`.
- `.gitignore`: node_modules, dist, .astro, .vercel, .env*.
- Structure:
```
src/
  data/ site.ts collections.ts pieces.ts shop.ts
  lib/images.ts
  layouts/BaseLayout.astro       # head/SEO, header, footer, scroll-reveal script
  components/ Header Footer Icon Wave PageHero Gallery(+lightbox) CTABand
              Finishes InquiryForm HomeHero TownMarquee <ScrollStory>
  pages/ index work/index work/[collection] shop weddings about custom-orders 404
  assets/<category>/*.jpg  assets/brand/logo.jpg
  styles/global.css
public/ favicon.png apple-touch-icon.png robots.txt
vercel.json   # redirects for removed pages
README.md     # owner how-tos
```

## 2. Data files
- `site.ts`: name, tagline, description, area, phone + `phoneHref` (E.164), instagram, email (blank = hidden), facebook (blank = hidden), `formspreeId` (blank = text-message fallback). Export `instagramUrl` and an `smsHref(body)` helper.
- `collections.ts`: slug, name, short label, intro paragraph, cover image key, and a "what we can personalize" list.
- `pieces.ts`: `{ img, title, collection, caption, featured? }`. Captions should be specific to the photo (finish, town, detail). Never invent customer names that aren't visible in the work.
- `shop.ts`: `{ id, title, price, img, description, details[], ships, stripeLink, sold? }`. Put a header comment explaining each field in plain English, and mark the placeholders.

## 3. Image helper (`src/lib/images.ts`)
```ts
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp}', { eager: true });
export function img(key: string): ImageMetadata {
  const m = Object.entries(files).find(([p]) => p.replace(/^\/src\/assets\//, '').replace(/\.\w+$/, '') === key);
  if (!m) throw new Error(`Image not found: src/assets/${key}.jpg`);
  return m[1].default;
}
```
Use `<Image src={img('furniture/x')} widths={[400,700,1000]} sizes="…" />`. For the lightbox's full-size URL, use `getImage({ src, width: 1600, format: 'webp' })`.

## 4. Design system (global.css tokens)
- Colors as tokens. Example "coastal craft": `--navy #1e3446`, `--navy-deep #142533`, `--sand #efe8dc`, `--oak #b5793b`, `--oak-deep #8f5c28`, `--seaglass #8fb3b0`, `--ink #232323`, `--paper #faf8f4`. Choose a palette from the brand: its logo, materials and setting.
- Type: a display serif (Cormorant Garamond) plus a body sans (Jost) from Google Fonts. Base body 1.125rem / line-height 1.7. Uppercase, letter-spaced eyebrows.
- Components: buttons (primary / navy / ghost / light, 52px minimum height), collection cards (image with gradient and title, hover lift), masonry gallery (`columns: 3 300px`), lightbox (`<dialog>` with prev/next, arrow keys, swipe and Esc), split image + text layout, finish swatches, numbered process steps, product cards, form card, FAQ `<details>`, CTA band, footer.
- Header: sticky. On the home page it's transparent over the hero and turns solid on scroll. On phones, a slide-in menu with the dropdown expanded inline.
- Scroll-reveal: `.reveal` elements fade and rise with IntersectionObserver. Add a `no-js` fallback and honor reduced motion.

## 5. Pages
- **Home:** hero → keyword/town marquee → story (split layout) → collection cards → featured gallery → finishes → how it works → shop/custom cards → Instagram → (optional) scroll story → CTA band.
- **Our Work:** the full gallery with filter chips (with URL hash support). One generated `work/[collection]` page per collection: hero, gallery, "what we can personalize" with a call to action that pre-fills the form type, then the other collections.
- **Shop:** filter chips (ships nationwide / large local pieces). Product card buttons depend on `stripeLink` and `sold`.
- **Occasion page** (weddings/events) when the photos support one. Label staged images as concepts.
- **About:** story, values in three columns, materials checklist, finishes. Written as an editable draft.
- **Custom orders:** form plus a sticky "talk to us directly" sidebar (call, text a photo, Instagram DM) and an FAQ.
- **404** with a light on-brand joke.

## 6. Forms and buying paths without a backend
- **Inquiry form:** name, phone, email (optional), town, type (select), finish, budget, needed-by, details, a hidden `piece` field and a honeypot. Pre-fill from `?type=&piece=` query parameters.
  - With a Formspree ID: `fetch` POST with JSON accept, then show a thank-you.
  - Without one: build a summary text and show "Text My Request" (`sms:+1…?&body=…`) plus "Copy Message".
- **Shop and download buttons:** an empty `stripeLink` shows "Ask About This Piece" (links to the form pre-filled). Otherwise it's an external "Buy Now". Test the switch by temporarily setting a fake link, building, grepping, then restoring.

## 7. SEO basics
Title pattern `Page | Business`, meta description, canonical (from `Astro.site`), Open Graph image (a 1200×630 crop via `getImage`), LocalBusiness JSON-LD (phone, area served, social links), sitemap, robots.txt, and a favicon cut as a circle from the logo (PIL).

## 8. Pitfalls we hit
- **Astro scoped styles don't reach child components.** Classes passed to `<Icon>` or `<Image>` need global CSS, or `:global(img)` inside the scoped block. A huge Instagram icon and oversized contact icons were caused by this.
- **`backdrop-filter` on the sticky header traps a `position: fixed` mobile menu** inside the header, which also causes sideways page scroll. Remove the filter at mobile widths.
- **`overflow-x: hidden` on `body` breaks `position: sticky`** (the body becomes the scroll container). Use `overflow-x: clip` on both html and body.
- **Headlines that wrap into 5 lines** on desktop: reduce the clamp size and use `white-space: nowrap` per line above the mobile breakpoint.
- **Rotating words overlapping mid-swap:** fade the old one out first, then delay the new one (~0.3s).
- **Copy:** watch for a doubled period after "Co." in footers ("© 2026 Business Co.. All rights").
- **Placeholders:** list every invented number (prices, sizes, lead times, deposit policy) in the final summary so the owner corrects them.
