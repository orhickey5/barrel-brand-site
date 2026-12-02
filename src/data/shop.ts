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
  focus?: string; // optional crop focus for the shop card photo, e.g. 'center 55%'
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
    summary: 'A French oak wine barrel stave with four brushed-steel J-hooks: the entryway upgrade you’ll use every day.',
    details: ['Solid oak barrel stave, 24″ long', '4 brushed stainless steel hooks', 'Sanded smooth & sealed with a satin finish', 'Mounting hardware included'],
    personalizeHint: 'e.g. engrave “The Smiths · Est. 2019”, 5 hooks instead of 4, a darker stain…',
  },
  {
    id: 'stave-hat-and-tie-rack',
    title: 'Hat & Tie Rack with Steel Hoop Bands',
    price: 89,
    images: ['shop/hat-tie-1', 'shop/hat-tie-2'],
    thumb: '/shop-thumbs/stave-hat-and-tie-rack.jpg',
    summary: 'Light oak stave wrapped with two pieces of the barrel’s original steel hoop. Perfect for caps, ties, belts or leashes.',
    details: ['Natural oak stave with original hoop accents', '4 stainless steel hooks', '24″ long', 'Mounting hardware included'],
    personalizeHint: 'e.g. engrave a name or team, change the number of hooks…',
  },
  {
    id: 'barrel-stave-medal-rack',
    title: 'Medal & Lanyard Display Rack',
    price: 115,
    images: ['shop/medal-1', 'shop/medal-2'],
    thumb: '/shop-thumbs/barrel-stave-medal-rack.jpg',
    summary: 'A charred, character-rich stave, complete with its original bung hole, that shows off race medals, sports awards and lanyards.',
    details: ['Toasted & charred oak with its original bung hole', '6 matte black hooks', '36″ long', 'Mounting hardware included'],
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
    price: 79,
    images: ['shop/sconce-1'],
    thumb: '/shop-thumbs/barrel-stave-wall-sconce.jpg',
    summary: 'A single wine-barrel stave turned into warm accent lighting, with an adjustable white LED spotlight.',
    details: ['Charred oak barrel stave, 18″ tall', 'Adjustable warm-white LED light', 'Mounting hardware included', 'A cozy glow for hallways, bars & bedrooms'],
    personalizeHint: 'e.g. black instead of white light, an engraved name or date…',
  },
  {
    id: 'barrel-head-mirror',
    title: 'Barrel Head Mirror',
    price: 225,
    images: ['shop/mirror-1'],
    focus: 'center 55%',
    thumb: '/shop-thumbs/barrel-head-mirror.jpg',
    summary: 'A beveled round mirror set inside the end of a real wine barrel, framed by its oak staves and original riveted steel hoop.',
    details: ['36″ × 6″', 'Beveled glass mirror', 'Original oak staves & riveted steel hoop', 'Ready to hang, or lean on a console'],
    personalizeHint: 'e.g. stain color, black or natural steel hoop, an engraved name on the rim…',
  },
  {
    id: 'engraved-barrel-top',
    title: 'Personalized Barrel Head',
    price: 295,
    images: ['shop/barrel-top-1'],
    thumb: '/shop-thumbs/engraved-barrel-top.jpg',
    summary: 'The head of a wine barrel, engraved with your family name and an important date. A wedding, anniversary or housewarming keepsake.',
    details: ['36″ × 6″', 'Laser-engraved oak barrel head', 'Stained & sealed, with black steel hoops', 'Display on a table, bar or wall'],
    personalizeHint: 'e.g. “The Prices · 11/21/26”, a wedding date, a monogram, your font style…',
  },
  {
    id: 'custom-barrel-stave-sign',
    title: 'Custom Barrel Stave Sign',
    price: 185,
    images: ['shop/stave-sign-1', 'signs/tiki-brausch-stave-sign'],
    thumb: '/shop-thumbs/custom-barrel-stave-sign.jpg',
    summary: 'A hand-painted barrel stave sign with your town and its coordinates, your bar’s name or your family name, finished in the color of your choice.',
    details: ['36″ long', 'Painted & sealed oak stave', 'Accent bands with steel rivets', 'Ready to hang'],
    personalizeHint: 'e.g. “MATTITUCK · 40.9912° N, 72.5343° W”, your colors (navy, light blue, natural)…',
  },
  {
    id: 'wall-mount-bottle-opener',
    title: 'Wall-Mount Bottle Opener',
    price: 55,
    images: ['shop/wall-opener-1', 'gifts/wall-mount-bottle-opener-post'],
    thumb: '/shop-thumbs/wall-mount-bottle-opener.jpg',
    summary: 'An engraved barrel stave with a cast-iron opener. Mount it by the grill, the bar or the garage fridge.',
    details: ['18″ long', 'Cast-iron “Open Here” opener', 'Laser-engraved design', 'Mounting screws included'],
    personalizeHint: 'e.g. a name, a logo, “America 250”, a favorite saying…',
  },
  {
    id: 'barrel-stave-bottle-opener',
    title: 'Engraved Bottle Opener',
    price: 29,
    images: ['shop/openers-1', 'gifts/engraved-bottle-openers'],
    thumb: '/shop-thumbs/barrel-stave-bottle-opener.jpg',
    summary: 'A handheld opener cut from a barrel stave and engraved with a flag and landscape design, or with a name. A great groomsmen gift.',
    details: ['7″ long', 'Polished stainless opener', 'Laser-engraved oak', 'Order a set for groomsmen or teams'],
    personalizeHint: 'e.g. names for a set of groomsmen, mountain / lighthouse / tractor flag design…',
  },
];

export const shopItem = (id: string) => shopItems.find((i) => i.id === id);
