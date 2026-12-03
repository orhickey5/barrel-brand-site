# WR Fence: website redesign (demo)

A modern, 3-page redesign of wrfence.com, built with Astro (a fast static site).
It uses WR Fence's real text, logo and project photos from the current site.

**Pages**
- `/` Home: hero, "What are you looking to fence?" picker, how it works, fence finder,
  recent work, why WR Fence, FAQ, contact/hours/map
- `/gallery/` Our Work: all 69 project photos, filterable by fence type, tap to enlarge
- `/quote/` Free Quote: 3-step quote request (fence type → project details → contact info)

Old addresses (`/vinyl-pvc`, `/wood`, `/contact`, …) redirect to the new homepage.

## Run it
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

## Common edits
- **Phone, email, hours, towns:** `src/data/site.ts`
- **Fence types and their wording:** `src/data/services.ts`
- **FAQ:** `src/data/faq.ts` (answers marked PLACEHOLDER need the owner's OK)
- **Add a project photo:** drop a JPG in `src/assets/projects/` named `<type>-<number>.jpg`
  (types: vinyl, wood, aluminum, chain-link, glass, deer, railings, pergolas). It shows up in the gallery automatically.

## Getting quote requests by email
Right now the quote form finishes by opening the customer's text or email app with the
request filled in, addressed to WR Fence. To have requests land in the inbox directly:
1. Make a free form at https://formspree.io using wrfence84@gmail.com.
2. Paste its endpoint (`https://formspree.io/f/…`) into `formEndpoint` in `src/data/site.ts`.

## Before going live
- Remove `<meta name="robots" content="noindex">` in `src/layouts/Base.astro` and the
  `Disallow: /` line in `public/robots.txt` (they keep the demo out of Google).
- Confirm with the owner: years in business (old site says both 21 and 15), the town list,
  and the FAQ answers marked PLACEHOLDER.
