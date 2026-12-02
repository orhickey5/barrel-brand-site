# Discovery: the questions that change the build

Look first, ask second. Before asking, check:
- the photos or album (product categories, finishes and styles, logo, any marketing graphics),
- the album title, logo or social handle (the brand name may differ from what the owner typed),
- what the owner already said about their audience, area and products.

Use the multiple-choice question tool (at most 4 questions per call, 2–4 options each, the recommended option first with "(Recommended)"). Make each question stand on its own, since the owner may see only the question dialog.

## Round 1 (always)

1. **How do customers buy?**
   - Inquiry / custom-order form *(recommended for one-of-a-kind or made-to-order work)*
   - Online shop with checkout
   - Showcase plus contact details only

   Owners often want a mix ("a page of past projects, a shop for in-stock items, an inquiry page"). Build every path they name.
2. **Which categories get their own pages?** (multi-select, built from what the photos show). "Organize them however looks best" is a common and fine answer. Group by how customers shop, not by how the maker builds.
3. **Tech and hosting:** Astro static site on Vercel *(recommended)*, plain HTML, or Next.js.
4. **Photos:** use the provided album / build with placeholders now / wait for photos.

## Round 2 (as needed)

- **Payments** for a shop or downloads: Stripe Payment Links (recommended), Shopify Buy Button, Square, or "set up later". Plan for "later": a `stripeLink` field per item that switches the button on.
- **Delivery:** local pickup, local delivery, shipping small items (multi-select). If only "ship small items" is chosen, large pieces still need a line, e.g. "local delivery or pickup — contact to arrange". State this assumption.
- **Contact details** to show: phone (tap-to-call/text), Instagram, email, Facebook. Hide any slot left blank, and don't show a placeholder.
- **Business name** when the photos or logo and the message disagree.

## Later in the project (when relevant)

- **Domain:** check availability and prices for several names (exact business name, the social handle, a .co/.shop variant). Recommend the .com that matches the logo. Offer "both" (one forwarding to the other) as an option.
- **Feature removals and additions:** owners change their minds (e.g. drop a "build plans" page). When removing a page, also remove its menu and footer links, form options and docs, and add a redirect from the old URL.

## Writing the plan

Keep it scannable: context, collections table (category → example photos), approach (stack, buying paths, design direction), page list, structure, photo handling, assumptions, verification. Call out placeholders (prices, testimonials, lead times) and anything you'll flag (AI-looking images, trademarks).
