# Middle Country Automotive: website redesign demo

A modern, 3-page redesign of middlecountryautomotive.com, built from the old site's own text, photos and logo.

- **Home** (`/`): services, a "What's your car doing?" helper, how it works, real reviews, the current special, both locations, FAQ
- **Our Shop** (`/shop/`): both crews and the full photo gallery with filters
- **Get a Quote** (`/quote/`): a 3-step quote and booking form (service → car → shop and contact)

Astro static site, plain CSS, no backend. Demo settings: `noindex` and `robots.txt Disallow` are on. Remove both at launch.

## Run it
```
npm install
npm run dev        # http://localhost:4321
npm run build && npm run preview
```

## Edit content
| What | Where |
|---|---|
| Phone numbers, addresses, hours, warranty, perks, towns, current special | `src/data/site.ts` |
| Services and the symptom helper | `src/data/services.ts` |
| Reviews (copied word for word from the old site) | `src/data/reviews.ts` |
| Team roster | `src/data/team.ts` |
| FAQ | `src/data/faq.ts` |
| Photos | `src/assets/projects/<category>-NN.jpg` (categories: repairs, tires-brakes, shop, team) |

## Receive quote requests by email
Create a free form at formspree.io and paste its endpoint into `formEndpoint` in `src/data/site.ts`.
Until then, the form's last step hands the request to the customer's phone: "Send as a text" or
"Call the shop", with the request filled in, plus a copy button.

## To confirm with the owner
- **Phone numbers:** the old header used (631) 496-5502 / 710-6060 (they look like call-tracking numbers); the footer, sign and Google use 698-4455 / 737-4585. The demo uses the second pair. Can either take text messages?
- **Years:** the homepage says 60+ years, the Selden page says 50+. The demo uses "since 1963".
- **Joe Strazzeri** is "Consultant" on one page and "Owner" on another.
- **Placeholders** (marked `PLACEHOLDER` in the code): walk-in policy, diagnostic fee wording, shuttle details, and the approve-before-work steps in "How it works".
- Team roster is current as of the old site, December 2026.

Old URLs (`/fleet-services`, `/selden-location`, `/coupons`…) redirect to the new pages (`astro.config.mjs`).
