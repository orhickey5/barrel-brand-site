// Portfolio — past projects. To add one: drop a photo into src/assets/<folder>/
// and add a line below. `featured: true` shows it on the home page.
export interface Piece {
  img: string;
  title: string;
  collection: string; // collection slug
  caption: string;
  featured?: boolean;
}

export const pieces: Piece[] = [
  // Barrel Furniture
  { img: 'furniture/long-island-anchor-barrel-hero', title: 'Long Island Anchor Barrel', collection: 'barrel-furniture', caption: 'Whitewashed oak stenciled with LONG ISLAND, the Island map and its coordinates, finished with a silver anchor and a rope-wrapped base.', featured: true },
  { img: 'furniture/sea-cliff-barrel-front', title: 'Sea Cliff Barrel Table', collection: 'barrel-furniture', caption: 'Whiskey barrel on a forged iron ring base, engraved with Sea Cliff and the Long Island map.', featured: true },
  { img: 'furniture/long-island-navy-barrel', title: 'Long Island Navy Barrel', collection: 'barrel-furniture', caption: 'Hand-distressed navy finish with a white Long Island silhouette.', featured: true },
  { img: 'furniture/long-island-cabinet-door-open', title: 'Long Island Barrel Cabinet', collection: 'barrel-furniture', caption: 'A hinged stave door opens to hidden storage, perfect for the deck or patio.' },
  { img: 'furniture/glass-top-barrel-coffee-table', title: 'Glass-Top Barrel Coffee Table', collection: 'barrel-furniture', caption: 'Engraved barrel head under a round glass top. Made for wine night.', featured: true },
  { img: 'furniture/oakdale-barrel-table', title: 'Oakdale Barrel Table', collection: 'barrel-furniture', caption: 'Natural oak with a white Long Island map and the Oakdale name.' },
  { img: 'furniture/oakdale-cabinet-open', title: 'Oakdale Barrel Cabinet', collection: 'barrel-furniture', caption: 'Natural oak cabinet with a contrasting stained interior.' },
  { img: 'furniture/sea-cliff-cabinet-open', title: 'Sea Cliff Barrel Cabinet', collection: 'barrel-furniture', caption: 'The Sea Cliff barrel, opened up. Storage for cushions, towels or bottles.' },
  { img: 'furniture/long-island-natural-living-room', title: 'Long Island End Table', collection: 'barrel-furniture', caption: 'Light natural oak with silver rings, a living-room favorite.' },
  { img: 'furniture/monogram-v-barrel', title: 'Monogram Barrel', collection: 'barrel-furniture', caption: 'A single bold initial on a navy-ringed barrel head.' },
  { img: 'furniture/uisce-beatha-bar-table', title: '“Uisce Beatha” Bar Table', collection: 'barrel-furniture', caption: 'Irish for “water of life,” engraved across a whiskey barrel head.' },
  { img: 'furniture/compass-rose-barrel-table', title: 'Compass Rose Table', collection: 'barrel-furniture', caption: 'Painted compass rose with matching leather and stone coasters.' },
  { img: 'furniture/half-barrel-glass-patio-table', title: 'Half-Barrel Patio Table', collection: 'barrel-furniture', caption: 'Half barrel with a glass top and the family name engraved on the staves.' },
  { img: 'furniture/charred-oak-barrel-deck', title: 'Charred Oak Barrel', collection: 'barrel-furniture', caption: 'Deep, toasted bourbon-barrel finish that glows in afternoon sun.' },
  { img: 'furniture/hill-house-whitewash-barrel', title: 'Hill House Barrel', collection: 'barrel-furniture', caption: 'Whitewashed oak, black rings and an engraved portrait of the home.', featured: true },
  { img: 'furniture/kowalczyk-fire-pit-barrel', title: 'Fire Pit Barrel', collection: 'barrel-furniture', caption: 'Classic whiskey barrel engraved for the family fire pit.' },
  { img: 'furniture/rustic-barrel-cabinet-open', title: 'Rustic Barrel Cabinet', collection: 'barrel-furniture', caption: 'Dark-stained cabinet with an open stave door.' },
  { img: 'furniture/patio-barrel-pair', title: 'Patio Barrel Pair', collection: 'barrel-furniture', caption: 'Matching barrels that frame an outdoor seating area.' },
  { img: 'furniture/whitewash-engraved-barrel', title: 'Whitewash Barrel', collection: 'barrel-furniture', caption: 'Bright whitewash with bold black rings, a coastal-cottage look.' },
  { img: 'furniture/barrel-swing-interior', title: 'Barrel Swing Bench', collection: 'barrel-furniture', caption: 'Inside a hanging barrel swing, finished with the Shoreline leather tag.' },
  { img: 'furniture/rangers-fan-barrel-coasters', title: 'Hockey Fan Barrel', collection: 'barrel-furniture', caption: 'A custom fan commission with matching engraved coasters.' },

  // Mailboxes
  { img: 'mailboxes/hickey-718-waterfront-mailbox', title: 'Hickey 718 Mailbox', collection: 'mailboxes', caption: 'Natural oak with black rings, red flag and a matching address plaque.', featured: true },
  { img: 'mailboxes/johnson-517-mailbox', title: 'Johnson 517 Mailbox', collection: 'mailboxes', caption: 'Mounted on a stained post with a stand-alone house number sign.' },
  { img: 'mailboxes/williams-718-mailbox', title: 'Williams 718 Mailbox', collection: 'mailboxes', caption: 'Light oak with crisp white rings, a classic coastal combination.' },
  { img: 'mailboxes/townsend-823-mailbox', title: 'Townsend 823 Mailbox', collection: 'mailboxes', caption: 'Engraved barrel head on a cedar stand, ready to install.' },
  { img: 'mailboxes/townsend-823-engraving', title: 'Engraving Detail', collection: 'mailboxes', caption: 'Deep laser engraving that holds up to Long Island weather.' },

  // Signs & lids
  { img: 'signs/hill-house-portrait-lid', title: 'House Portrait Lid', collection: 'signs-and-lids', caption: 'Your home, drawn and engraved into a barrel head from a photo.', featured: true },
  { img: 'signs/mattituck-stave-sign', title: 'Mattituck Stave Sign', collection: 'signs-and-lids', caption: 'Hand-painted barrel stave with town name and coordinates.' },
  { img: 'signs/tiki-brausch-stave-sign', title: 'Backyard Bar Sign', collection: 'signs-and-lids', caption: 'A bright custom sign for a backyard tiki bar.' },
  { img: 'signs/kowalczyk-fire-pit-lid', title: 'Fire Pit Barrel Head', collection: 'signs-and-lids', caption: 'A glossy finished barrel head engraved for the family fire pit.' },
  { img: 'signs/fire-pit-lid-engraving-detail', title: 'Engraving Close-Up', collection: 'signs-and-lids', caption: 'Fine-line detail in solid white oak.' },
  { img: 'signs/cardinal-engraved-stave', title: 'Cardinal Stave', collection: 'signs-and-lids', caption: 'A delicate cardinal engraved into a single stave, a meaningful keepsake.' },
  { img: 'signs/leather-maker-tag-detail', title: 'The Shoreline Tag', collection: 'signs-and-lids', caption: 'Every piece carries our hand-set leather maker’s tag.' },

  // Wall decor
  { img: 'wall-decor/stave-coat-and-hat-rack', title: 'Stave Coat & Hat Rack', collection: 'wall-decor', caption: 'Entryway rack on a single curved barrel stave.', featured: true },
  { img: 'wall-decor/stave-coat-rack-entry', title: 'Entryway Coat Rack', collection: 'wall-decor', caption: 'Three hooks for coats, bags and caps.' },
  { img: 'wall-decor/stave-tie-rack', title: 'Stave Tie Rack', collection: 'wall-decor', caption: 'Keeps ties and belts organized and on display.' },
  { img: 'wall-decor/stave-medal-lanyard-rack', title: 'Medal & Lanyard Rack', collection: 'wall-decor', caption: 'Show off race medals, lanyards and keepsakes.' },
  { img: 'wall-decor/stave-wall-sconce', title: 'Stave Wall Sconce', collection: 'wall-decor', caption: 'A barrel stave and hoop turned into warm accent lighting.' },
  { img: 'wall-decor/stave-wall-sconce-night', title: 'Sconce at Night', collection: 'wall-decor', caption: 'Soft light washing down the grain of the stave.' },

  // Gifts
  { img: 'gifts/stave-bottle-opener-flags', title: 'Flag Bottle Openers', collection: 'gifts', caption: 'Handheld stave openers engraved with the American flag.' },
  { img: 'gifts/wall-mount-bottle-opener', title: 'Wall-Mount Bottle Opener', collection: 'gifts', caption: 'Engraved stave with a cast opener for the bar, deck or garage.' },
  { img: 'gifts/engraved-bottle-openers', title: 'Personalized Openers', collection: 'gifts', caption: 'Names engraved for groomsmen, birthdays and Father’s Day.' },
  { img: 'gifts/stave-keychains', title: 'Stave Keychains', collection: 'gifts', caption: 'Pocket-size barrel oak with a flag engraving.' },
];
