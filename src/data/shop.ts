// ─────────────────────────────────────────────────────────────
//  SHOP — pieces customers can request. Each product page has a request form
//  (name, email, phone, personalization, photo) that is emailed to you via Formspree;
//  you reply with the final price and how to pay.
//  • price is in whole US dollars. Change it here and the site + checkout update.
//  • images: keys of photos in src/assets/shop/ (first one is the main photo).
//  • thumb: small square-ish preview image in public/shop-thumbs/.
//  • Every piece includes FREE U.S. SHIPPING (shown on the site).
//  • soldOut: true replaces the form with a "Request one like it" button.
// ─────────────────────────────────────────────────────────────
export interface ShopItem {
  id: string;
  title: string;
  price: number;
  images: string[];
  thumb: string;
  summary: string;
  details: string[];
  personalizeHint: string;
  soldOut?: boolean;
}

export const FREE_SHIPPING_NOTE = 'Free shipping anywhere in the U.S.';
export const LEAD_TIME = 'Handmade to order. Ships in 1–2 weeks.';

export const shopItems: ShopItem[] = [
  {
    id: 'stave-entryway-coat-rack',
    title: 'Barrel Stave Coat Rack',
    price: 95,
    images: ['shop/coat-2', 'shop/coat-1'],
    thumb: '/shop-thumbs/stave-entryway-coat-rack.jpg',
    summary: 'A full-length French oak wine barrel stave with four brushed-steel J-hooks: the entryway upgrade you’ll use every day.',
    details: ['Solid oak barrel stave, approx. 36″ long', '4 brushed stainless steel hooks', 'Sanded smooth & sealed with a satin finish', 'Mounting hardware included'],
    personalizeHint: 'e.g. engrave “The Smiths · Est. 2019”, 5 hooks instead of 4, a darker stain…',
  },
  {
    id: 'stave-hat-and-tie-rack',
    title: 'Hat & Tie Rack with Steel Hoop Bands',
    price: 89,
    images: ['shop/hat-tie-1', 'shop/hat-tie-2'],
    thumb: '/shop-thumbs/stave-hat-and-tie-rack.jpg',
    summary: 'Light oak stave wrapped with two pieces of the barrel’s original steel hoop. Perfect for caps, ties, belts or leashes.',
    details: ['Natural oak stave with original hoop accents', '4 stainless steel hooks', 'Approx. 30″ long', 'Mounting hardware included'],
    personalizeHint: 'e.g. engrave a name or team, change the number of hooks…',
  },
  {
    id: 'barrel-stave-medal-rack',
    title: 'Medal & Lanyard Display Rack',
    price: 79,
    images: ['shop/medal-1', 'shop/medal-2'],
    thumb: '/shop-thumbs/barrel-stave-medal-rack.jpg',
    summary: 'A charred, character-rich stave, complete with its original bung hole, that shows off race medals, sports awards and lanyards.',
    details: ['Toasted & charred oak with its original bung hole', '6 matte black hooks', 'Approx. 36″ long', 'Mounting hardware included'],
    personalizeHint: 'e.g. engrave the athlete’s name and sport, more hooks for a big collection…',
  },
  {
    id: 'stave-key-rack',
    title: 'Barrel Stave Key Rack',
    price: 45,
    images: ['shop/key-1', 'shop/key-2'],
    thumb: '/shop-thumbs/stave-key-rack.jpg',
    summary: 'A compact oak key rack for the front door or mudroom. Keys, leashes and bracelets finally have a home.',
    details: ['Solid oak barrel stave, approx. 14″ long', '3 brushed stainless steel hooks', 'Mounting hardware included', 'Makes a great housewarming gift'],
    personalizeHint: 'e.g. engrave your family name or house number…',
  },
  {
    id: 'barrel-stave-wall-sconce',
    title: 'Barrel Stave Wall Sconce',
    price: 149,
    images: ['shop/sconce-1'],
    thumb: '/shop-thumbs/barrel-stave-wall-sconce.jpg',
    summary: 'A single wine-barrel stave turned into warm accent lighting, with an adjustable white LED spotlight.',
    details: ['Charred oak barrel stave, approx. 30″ tall', 'Adjustable warm-white LED light', 'Mounting hardware included', 'A cozy glow for hallways, bars & bedrooms'],
    personalizeHint: 'e.g. black instead of white light, an engraved name or date…',
  },
];

export const shopItem = (id: string) => shopItems.find((i) => i.id === id);
