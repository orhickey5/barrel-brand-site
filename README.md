# Shoreline Barrel Co. — Website

The website for **Shoreline Barrel Co.**: handcrafted wine & whiskey barrel furniture, mailboxes, signs and decor made on Long Island, NY.

Built with [Astro](https://astro.build) as a fast static site, ready to host free on [Vercel](https://vercel.com).

## Pages

| Page | URL | What it's for |
|---|---|---|
| Home | `/` | Brand intro, collections, featured work, finishes, process |
| Our Work | `/work/` | Full portfolio with filters + lightbox |
| Collection pages | `/work/barrel-furniture/` etc. | One page per collection |
| Shop | `/shop/`, `/shop/<item>/` | Products with personalization, photo upload & Stripe checkout |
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
| `shop.ts` | Shop items, prices, photos, sold-out status |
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

### Add / change a shop item
Edit `src/data/shop.ts`: title, `price` (whole dollars), photos (`images`, in `src/assets/shop/`),
details and the personalization hint. Each item gets its own page at `/shop/<id>/`.
Add a small checkout thumbnail at `public/shop-thumbs/<id>.jpg`. Set `soldOut: true` to pause an item.

### How online orders work
1. On a product page the customer types personalization notes, optionally attaches a photo, and taps **Buy Now**.
2. The site uploads the photo to Vercel Blob storage and opens a secure **Stripe Checkout** page
   with the price, **free U.S. shipping**, address and phone collection.
3. After paying, they land on `/order/thanks/` and Stripe emails them a receipt.
4. You see the order in the Stripe dashboard (**Payments**). The **Description** and **Metadata**
   show the personalization note and a `photo_url` link to their photo.

Until the Stripe key below is added, **Buy Now** offers to "Send as an Order Request" instead.

### Turn on online payments (Stripe)
1. In the Stripe dashboard, **activate your account** (business details, identity, bank account for payouts).
2. **Developers → API keys** → create a **restricted key** with *Checkout Sessions: Write*
   (or use the standard **Secret key**). Never share it in chat or email.
3. In Vercel: **Project → Settings → Environment Variables** → add `STRIPE_SECRET_KEY` = that key,
   for **Production**. (Optional: add a `sk_test_…` key for **Preview** to test with fake cards on the demo.)
4. Redeploy (or ask Claude to publish). **Buy Now** now opens Stripe Checkout.
5. Recommended Stripe settings: **Settings → Customer emails → Successful payments** (receipts) and
   **Settings → Team & security → Notifications → Successful payments** (an email for each order).

**Sales tax:** set up Stripe Tax (add your NY registration), then add the Vercel environment variable
`STRIPE_AUTOMATIC_TAX` = `true` and redeploy. Tax is then added at checkout from the shipping address.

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
- **Shop prices, sizes, lead time and details** (`shop.ts`)
- FAQ answers: lead times (2–4 weeks), price guide, deposit policy (`custom-orders.astro`)
- About page story and materials (`about.astro`)
- Wedding images are design concepts. Replace them with real event photos when available.
- Town list on the home page (`index.astro`)
