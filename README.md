# Shoreline Barrel Co. — Website

The website for **Shoreline Barrel Co.**: handcrafted wine & whiskey barrel furniture, mailboxes, signs and decor made on Long Island, NY.

Built with [Astro](https://astro.build) as a fast static site, ready to host free on [Vercel](https://vercel.com).

## Pages

| Page | URL | What it's for |
|---|---|---|
| Home | `/` | Brand intro, collections, featured work, finishes, process |
| Our Work | `/work/` | Full portfolio with filters + lightbox |
| Collection pages | `/work/barrel-furniture/` etc. | One page per collection |
| Shop | `/shop/` | In-stock items for sale |
| Build Plans | `/plans/` | DIY PDF plans for sale |
| Weddings & Events | `/weddings/` | Wedding / event landing page |
| About | `/about/` | Story & craftsmanship |
| Custom Orders | `/custom-orders/` | Inquiry form + FAQ |

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

## Everyday updates (no coding knowledge needed)

All the content lives in a few simple files in `src/data/`:

| File | What to edit |
|---|---|
| `site.ts` | Phone, Instagram, email, Facebook, form ID |
| `pieces.ts` | Portfolio photos (Our Work) |
| `shop.ts` | In-stock items, prices, Stripe links, sold status |
| `plans.ts` | Build plans, prices, Stripe links |
| `collections.ts` | Collection names, intros, cover photos |

### Add a new portfolio piece
1. Put the photo in the matching folder in `src/assets/` (e.g. `src/assets/mailboxes/smith-12-mailbox.jpg`).
2. Add a line to `src/data/pieces.ts`:
   ```ts
   { img: 'mailboxes/smith-12-mailbox', title: 'Smith 12 Mailbox', collection: 'mailboxes', caption: 'Walnut with white rings.' },
   ```
   Add `featured: true` to show it on the home page.

### Change the home page opening photo
Put the new photo in `src/assets/` and change `HERO_IMAGE` at the top of `src/components/HomeHero.astro`
(e.g. `'furniture/my-new-photo'`). Portrait (tall) photos look best. The rotating words in the headline
are listed on the line below it.

### Add / sell a shop item
Add an entry in `src/data/shop.ts`. Mark it `sold: true` when it sells.

### Turn on online payments (Stripe)
1. Create a free account at [stripe.com](https://stripe.com).
2. In Stripe go to **Payment Links → New**, create a product with the price.
   - For shipped items, turn on **Collect customers' addresses → Shipping**.
3. Copy the link (looks like `https://buy.stripe.com/...`) into that item's `stripeLink` in `shop.ts`.
4. The button automatically changes from **"Ask About This Piece"** to **"Buy Now"**.

**Build plans:** do the same in `plans.ts`. In the Payment Link's **After payment** settings, choose
"Don't show confirmation page → redirect to your website" and point it at a download page for that plan.
The simplest secure option is to upload the PDF to Google Drive/Dropbox and redirect to its share link.
(Stripe also emails the customer a receipt you can follow up on.)

### Turn on the contact form (email delivery)
Until this is set up, the inquiry form turns the customer's answers into a ready-to-send **text message** to your phone.
To receive form submissions by email instead:
1. Create a free account at [formspree.io](https://formspree.io) and add a new form.
2. Copy the form ID (the part after `/f/` in the endpoint URL).
3. Paste it into `formspreeId` in `src/data/site.ts`.

## Deploy to Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import this GitHub repository.
2. Vercel detects Astro automatically. Click **Deploy**.
3. Add your domain under **Project → Settings → Domains**, then update `site` in `astro.config.mjs` and the Sitemap line in `public/robots.txt`.

Every push to GitHub redeploys the site automatically.

## Placeholder content to review before launch
- **Shop prices, sizes and details** (`shop.ts`)
- **Build plan prices & contents** (`plans.ts`)
- FAQ answers: lead times (2–4 weeks), price guide, deposit policy (`custom-orders.astro`)
- About page story and materials (`about.astro`)
- Wedding images are design concepts. Replace them with real event photos when available.
- Town list on the home page (`index.astro`)
