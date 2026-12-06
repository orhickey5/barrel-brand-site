---
name: website-redesign
description: Redesign an existing, outdated website for a local business (contractors, trades, home services, shops) into a modern demo site, using the old site's own text, photos and logo as the source. Covers reading the old site, mining its content and photos, planning around what that business's customers want (usually a fast way to get a quote), building a compact Astro site with a step-by-step quote form, testing, and a private Vercel demo link. Use when someone says "redesign this company's website", "remake their site", "their site is outdated, make a new one", "use their old site as reference", or gives a business's domain and asks for a modern version or demo, even if they don't mention Astro or Vercel.
---

# Website redesign: old site → modern demo

This is the process used to remake wrfence.com (a Long Island fence contractor) into a
3-page demo in one session. The working result is in `wr-fence-demo/` in this repo, so copy
its files and patterns rather than starting from scratch.

The user is usually a designer or agency person pitching a business, not the owner. So:
- **The business is real.** Its name, logo and phone number are real. Build locally first and
  give a URL only when the user asks. Even then, use a private (login-protected) Vercel
  preview and add `noindex` so search engines don't list it.
- **Use only what the old site says.** Don't make up reviews, prices, warranties or
  "family-owned"-style claims. When you add a reasonable default (FAQ answers, town lists),
  mark it `PLACEHOLDER` in the code and list it in your summary.

For shared build details (design system, Astro patterns, screenshots, Vercel steps), also read
the sibling skill `.claude/skills/small-business-website/` (its `references/build.md`,
`verification.md` and `vercel-launch.md`). This skill covers only what's different
about a redesign.

## 1. Read the old site

- Fetch it with `curl` first. If the proxy refuses it (`CONNECT tunnel failed, response 403`,
  or a fetch tool reporting `ENOTFOUND`), it's the session's network policy, not a dead site.
  Call `get_environment`, say in one line why, then `update_environment` with
  `add_allowed_hosts: ["<domain>", "www.<domain>"]`.
- Run `scripts/scrape_site.py <url> <out-dir>`. It saves the homepage and each page linked
  from the menu, prints each page's readable text, and downloads every image into
  `<out-dir>/img/`.
- From the text, pull out: name, phone, email, address, hours, service area, years in
  business, every service and its selling points, licensing/insurance claims, response-time
  promises, and social links. Note **contradictions** (WR Fence said 21 years on one page and
  15 on another): pick one and tell the user to confirm it.
- Note the old URLs (`/vinyl-pvc`, `/contact`…). They get redirects later.

## 2. Mine and curate the photos

- Make contact sheets with `.claude/skills/small-business-website/scripts/contact_sheet.py`
  and look at every image.
- **Skip:** stock-looking photos (too-perfect shots, watermarks such as "Depositphotos"),
  photos showing children or identifiable workers, and decorative graphics.
- Old-site photos are often small (360×480) and padded with black bars from phone uploads.
  `scripts/curate_by_category.py <src> <dst> <mapping.json>` trims the bars, caps the long
  edge at 1800px and renames files `<category>-NN.jpg`. A category per service lets the
  gallery and service cards find photos by name.
- Pick the largest, cleanest photo as the hero. Use the low-res ones only in small tiles,
  never stretched large.
- Sample the brand color from the logo (read pixels with PIL) and build the color scheme from it.

## 3. Plan for the business's customers

Think about who calls this business and what they need to decide. For a home-services trade
that's homeowners aged 30–65, often on a phone, who want to know:
can you do my kind of job, what does your work look like, can I trust you, and how fast can
I get a price. So the plan always includes:
- **Getting a quote everywhere:** a hero button, a phone link in the header, a bottom
  Call / Text / Quote bar on phones, and quote buttons on every service card that open the
  form with that service already picked (`/quote/?type=<slug>`).
- **A step-by-step quote form** instead of one long contact form. See `references/quote-form.md`.
- **Trust signals the old site already claims:** licensed/insured, years in business,
  response time, hours, plus an "Open now" badge computed in the business's time zone.
- **A goal-based helper** ("Which fence is right for you?"): customers pick privacy, pets,
  pool or budget and get suggested services.
- **Real-work gallery** with category filters and an enlarged view.
- **Redirects** from every old URL to its new home.

**Keep it small.** The user asked for the WR Fence site to be cut from 15 pages to 2–3.
Default to **3 pages**: Home (everything on one scrolling page: services, how it works, finder,
recent work, why us, FAQ, contact and map), Our Work (full gallery), and Free Quote.
Only build per-service pages if the user asks.

You can usually skip the discovery questions in the sibling skill: the old site answers
most of them. State your assumptions in one line and build.

## 4. Build

Copy `wr-fence-demo/` as the starting point (Astro, plain CSS, data in `src/data/*.ts`):
- `src/data/site.ts`: business facts, hours, towns, and `formEndpoint` (Formspree).
- `src/data/services.ts`: one entry per service (copy rewritten from the old pages, with benefits,
  styles, best-for and upkeep notes).
- `src/data/photos.ts`: loads every photo in `src/assets/projects/` and groups it by the
  category in its filename.
- `src/data/faq.ts`: FAQ answers, with defaults marked PLACEHOLDER.
- `src/pages/quote.astro`: the quote form. `src/components/Gallery.astro`: filters + enlarged view.
- `astro.config.mjs` `redirects`: old URL → new section (`'/wood': '/#fences'`).
- `public/robots.txt` `Disallow: /`, plus `<meta name="robots" content="noindex">` in the layout,
  while it's a demo.

Rewrite the old copy so it's tighter, but keep its facts. Write in plain words with a
confident trade voice.

## 5. Verify

Build, run `astro preview`, then:
- Run `scripts/site_test.cjs` (edit the selectors and URLs at the top). It walks through the quote
  form (blocks empty steps, preselects via `?type=`, saves a draft, builds the summary and
  sms/mailto links), the gallery filter and enlarged view, the finder, the mobile menu, no sideways
  scroll at 390px, reduced motion, and old-URL redirects.
- Take screenshots with the sibling skill's `screenshots.js`, plus clean viewport shots at
  deviceScaleFactor 2 for the user. Send them with `SendUserFile`.
- `check_links.py dist`.
- Read `references/lessons.md` before "fixing" anything a test flags. Several failures we
  saw were caused by the test or the screenshot, not the site.

## 6. Demo link (only when the user asks)

- Commit and push the working branch first.
- If the repo already hosts another site, **create a separate Vercel project** with
  `create_project({ name, framework: "astro", rootDirectory: "<folder>", gitRepository })`.
  Don't use `create_git_project`, which reuses the repo's existing project.
- Then `create_deployment` with `gitSource.ref` = branch and
  `projectSettings.rootDirectory`. Poll `get_deployment` until it's READY, then confirm with
  `web_fetch_vercel_url`.
- The default protection (`all_except_custom_domains`) keeps `*.vercel.app` behind a Vercel
  login. Keep that for a real company's demo. Tell the user about the **Share** button for
  guest links, and offer to make it public only if they ask.

## 7. Wrap-up message

Say what was built (pages and the main feature), what the content came from, which photos
were left out and why, what to confirm with the owner (contradictions, placeholders), how
quote requests arrive (text/email handoff until Formspree is connected), and the one next
step. Keep it short and in plain words.
