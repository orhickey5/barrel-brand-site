---
name: small-business-website
description: End-to-end process for designing, building and launching a polished, modern website for a small or local business (makers, craftspeople, shops, bakeries, trades, studios), from discovery questions and the owner's own photos through an Astro site, interactive touches, testing, a Vercel demo, a custom domain and a live launch. Use this whenever someone wants a website for their business, brand, side hustle or shop, wants to showcase products or portfolio work online, says things like "I need a professional website", "make a site for my business", "I have photos of my work, can you build a site", or wants to take an existing small-business site live on its own domain, even if they don't mention Astro, Vercel or hosting.
---

# Small-Business Website: build → demo → launch

This captures a process that worked well for a real client (a Long Island woodworking business): a non-technical owner, a shared photo album, a few rounds of feedback, and a site live on its own domain the same day. The owner valued being asked the right questions up front, seeing screenshots at each step, a private demo before anything went public, and being in control of anything that cost money.

The flow has six phases. Each one ends with something the owner can see, so they can steer early.

1. Discover: ask the few questions that change the build.
2. Gather and prepare photos.
3. Build the site (Astro, content in simple data files).
4. Verify with screenshots and automated checks.
5. Deploy a private demo on Vercel.
6. Launch: production, custom domain, then the "publish it" loop.

Owners are often not technical. Explain in plain words, avoid jargon (or define it in a few words), and keep messages short with clear next steps.

---

## Phase 1 — Discover

Read `references/discovery.md` for the question set and how to ask it. In short:

- Before asking anything, look at what the owner already gave you (photos, logo, Instagram handle, the way they describe themselves). Their album name or logo may spell the business name differently from their message, so confirm which one to use rather than guessing.
- Ask with the multiple-choice question tool, at most four questions at a time, and put a recommended option first. The ones that matter most: **how customers buy** (inquiry form / shop / showcase), **which product categories get pages**, **tech and hosting** (recommend Astro on Vercel), **photos**, and **contact details**.
- If the owner answers with a message instead of picking options, that message *is* the answer. Don't re-ask unless they ask you to. ("A bit of everything" means build all the paths they listed.)
- Anything involving payments (Stripe, shops, digital downloads) is usually "set it up later". Build it so it can be switched on later by pasting a link into a data file, with no code changes.

Write a short plan (pages, design direction, assumptions, verification) and get approval before building.

## Phase 2 — Photos

The owner's real photos are what make the site feel genuine. Get them in early.

- **Shared Google Photos album:** run `scripts/fetch_google_photos_album.sh <album-url> <out-dir>`. Cloud sessions usually block Google Photos at first. If the download is refused, propose a network change for exactly `photos.app.goo.gl`, `photos.google.com` and `lh3.googleusercontent.com` (in this kind of session, the environment tools show the owner an approval card).
- **Review everything** with `scripts/contact_sheet.py` (it writes grids of thumbnails you can view) before choosing. Look for categories, the best hero candidates, logos and marketing graphics, near-duplicates and collages to skip.
- **Curate, don't dump:** about 40–60 photos for a typical portfolio. Rename them descriptively (`mailbox-hickey-718-waterfront.jpg`) and resize to a 1800px long edge (`scripts/curate.py`, driven by a small mapping you write).
- **Fix lighting when asked**, or when a hero shot has a strong color cast. Use `scripts/relight.py in.jpg out.jpg compare.jpg`: white balance from near-white paint or metal, lifted shadows, a soft spotlight on the subject, a calmer background, and light sharpening. Always show the before/after comparison it writes.
- **Flag, don't silently use:** images that look AI-generated or staged (label them "design concept"), third-party logos or trademarks (keep them out of the hero and marketing spots), and anything showing people.

## Phase 3 — Build

Read `references/build.md` for the architecture, design system, page list, code patterns and the pitfalls list. The essentials:

- **Astro static site, plain CSS custom properties, no UI framework.** Astro's `<Image>` produces responsive WebP from the originals. Content lives in `src/data/*.ts`: `site.ts` (business info), `collections.ts`, `pieces.ts` (portfolio), `shop.ts`. Then "add a piece" means adding a photo and one line.
- **Design:** pick a direction that fits the business and audience (e.g. "coastal craft, refined": navy, sand and oak; a serif display font plus a clean sans; 18px body text for 30–60-year-old readers). Use the brand's own logo. Keep decorative touches subtle and tied to the brand (a wave echoing the logo, not clip-art anchors).
- **Buying paths without a backend:**
  - Inquiry form → Formspree when an email exists. Until then, it falls back to a pre-filled **text message** to the owner's phone.
  - Shop items and downloads → a `stripeLink` field. When it's empty, the button reads "Ask About This Piece" (and opens the form pre-filled). When filled, it reads "Buy Now".
- **Never invent testimonials or reviews.** Use an Instagram "follow along" block instead. Mark prices, sizes, lead times and FAQ policies as placeholders in the code comments and in your summary to the owner.
- **Interactive touches** (when the owner wants "modern" or "engaging"): read `references/interactions.md`. It covers the split hero with a rotating word, cursor tilt and parallax, a spinning seal, a town or keyword marquee, and a scroll-driven "exploded product" illustration. All of these respect reduced-motion settings.
- Write a README with plain-language how-tos: add a piece, mark sold, connect Stripe, set up the form email, swap the hero photo.

## Phase 4 — Verify (before showing anything)

Read `references/verification.md`. Build, run `astro preview`, then:

- Take screenshots of every page at 1440px and 390px wide with `scripts/screenshots.js`. Look at them yourself, then send the owner the key ones.
- Check that phones have no horizontal scroll, that there are no browser errors, and that no internal links are broken (`scripts/check_links.py dist`).
- Run the interaction tests (lightbox, filters, mobile menu, form pre-fill and text fallback, Stripe button switch, animations, reduced motion).
- If you cropped screenshots or captured mid-animation, say so rather than declaring a bug. Re-measure before "fixing" something that was only timing.

## Phase 5 — Private demo on Vercel

Read `references/vercel-launch.md`. Commit and push to the working branch, then:

- If Vercel needs team access, run `authorize_team_access` and give the owner the link to approve.
- Use `create_git_project` with `deploy: false`. It may reuse an existing project linked to the repo; that's fine.
- Make a preview deployment from the working branch (`gitSource` with `ref` = branch), then poll until it's `READY`. Give the owner the branch alias URL. Preview URLs require a Vercel login by default; tell them so, and mention the Share link.

## Phase 6 — Launch, domain, and the publish loop

- **Go live:** production deployment with `target: "production"` and the **full 40-character commit SHA** (a short or guessed SHA fails with `incorrect_git_source_info`). Set deployment protection so that only previews require login (`ssoProtection.deploymentType: "preview"`), otherwise the public site asks visitors to log in.
- **Custom domain:**
  1. Check availability and prices for 5–10 name ideas in bulk, then let the owner pick.
  2. Get a quote and relay **every** disclosure (price, renewal, card on file, taxes, non-refundable, auto-renew and how to turn it off).
  3. Collect the registrant's contact details **from the owner**. Never fill them in yourself.
  4. Buy only after their explicit yes, then check the order status. "payment-failed" usually means no card on file; send them to the billing page.
  5. Add the apex domain, plus `www` as a 308 redirect to it.
  6. Update `site` in `astro.config.mjs` and the sitemap line in `robots.txt`, then republish.
- **"Site can't be reached" right after purchase** is usually the owner's device or provider caching the old "doesn't exist" answer. Check `get_domain_config` (look for `misconfigured: false` and A records), then suggest cellular data, a private window, a browser restart, and checking the exact spelling. Be honest that a cloud session can't browse the public internet directly.
- **The ongoing loop** (agree on it with the owner): changes go to the private demo first, with screenshots sent; when the owner says **"publish it"**, deploy production from the exact SHA and confirm on the live domain. Past versions can be rolled back in Vercel.

## Working style that made this go well

- Send visuals early and often (contact sheets, before/after photos, screenshots, animation strips at several scroll points).
- Explain trade-offs in one line and recommend one option. Don't present long surveys.
- Anything outward-facing or paid (publishing, buying a domain, changing protection settings) happens only on the owner's explicit say-so, and you report exactly what happened afterwards, including failures.
- Keep the owner's personal details (address, phone, email) out of anything that doesn't need them, and don't save them to memory.
- End each step with what's done, what's pending, and the one or two most useful next steps.
