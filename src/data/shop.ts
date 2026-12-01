// ─────────────────────────────────────────────────────────────
//  SHOP — items you have in stock right now.
//  • PRICES, SIZES AND DETAILS BELOW ARE PLACEHOLDERS — update before launch.
//  • stripeLink: paste a Stripe Payment Link (https://buy.stripe.com/...)
//    and the button automatically becomes "Buy Now". Leave '' to show
//    "Ask About This Piece", which opens the inquiry form pre-filled.
//  • ships: true  = small item, ships anywhere in the U.S.
//    ships: false = large piece, local delivery / pickup on Long Island.
//  • sold: true   = shows a "Sold" ribbon and disables the button.
// ─────────────────────────────────────────────────────────────
export interface ShopItem {
  id: string;
  title: string;
  price: number;
  img: string;
  description: string;
  details: string[];
  ships: boolean;
  stripeLink: string;
  sold?: boolean;
}

export const shopItems: ShopItem[] = [
  {
    id: 'long-island-end-table',
    title: 'Long Island Barrel End Table',
    price: 425,
    img: 'furniture/long-island-natural-end-table',
    description: 'Natural oak wine barrel engraved with LONG ISLAND and a white Island silhouette.',
    details: ['Approx. 35″ tall × 23″ wide', 'Natural oak, silver rings', 'Sealed for indoor/outdoor use'],
    ships: false,
    stripeLink: '',
  },
  {
    id: 'charred-oak-side-table',
    title: 'Charred Oak Barrel Side Table',
    price: 375,
    img: 'furniture/charred-oak-barrel-ironwork',
    description: 'A deeply toasted bourbon barrel with its original char and hoops.',
    details: ['Approx. 35″ tall × 23″ wide', 'Dark natural char finish', 'Ready for the deck or den'],
    ships: false,
    stripeLink: '',
  },
  {
    id: 'stave-coat-hat-rack',
    title: 'Stave Coat & Hat Rack',
    price: 95,
    img: 'wall-decor/stave-coat-and-hat-rack',
    description: 'A curved barrel stave with four iron hooks. The entryway upgrade you’ll use every day.',
    details: ['Approx. 36″ long', '4 hooks, mounting hardware included', 'Satin clear finish'],
    ships: true,
    stripeLink: '',
  },
  {
    id: 'stave-tie-rack',
    title: 'Stave Tie & Belt Rack',
    price: 75,
    img: 'wall-decor/stave-tie-rack',
    description: 'Keeps ties, belts and scarves organized and easy to grab.',
    details: ['Approx. 24″ long', 'Brushed hooks', 'Mounting hardware included'],
    ships: true,
    stripeLink: '',
  },
  {
    id: 'stave-wall-sconce',
    title: 'Barrel Stave Wall Sconce',
    price: 140,
    img: 'wall-decor/stave-wall-sconce',
    description: 'A single stave and hoop turned into warm accent lighting.',
    details: ['Approx. 34″ tall', 'Warm-white LED', 'Wall-mount hardware included'],
    ships: true,
    stripeLink: '',
  },
  {
    id: 'wall-mount-opener',
    title: 'Wall-Mount Bottle Opener',
    price: 45,
    img: 'gifts/wall-mount-bottle-opener',
    description: 'Engraved barrel stave with a cast-iron opener. Mount it by the grill or the bar.',
    details: ['Approx. 14″ tall', 'Cast-iron opener', 'Can be personalized'],
    ships: true,
    stripeLink: '',
  },
  {
    id: 'flag-bottle-opener',
    title: 'Flag Handheld Bottle Opener',
    price: 28,
    img: 'gifts/stave-bottle-opener-flags',
    description: 'Pocket-size stave opener engraved with the American flag.',
    details: ['Approx. 7″ long', 'Stainless opener ring', 'Great groomsmen gift'],
    ships: true,
    stripeLink: '',
  },
  {
    id: 'stave-keychain',
    title: 'Barrel Stave Keychain',
    price: 15,
    img: 'gifts/stave-keychains',
    description: 'A small piece of real wine barrel oak, engraved and sealed.',
    details: ['Approx. 4″ long', 'Split-ring hardware', 'Add initials for +$5'],
    ships: true,
    stripeLink: '',
  },
];
