export interface Collection {
  slug: string;
  name: string;
  short: string;
  intro: string;
  cover: string; // image key (see src/lib/images.ts)
  personalize: string[];
}

export const collections: Collection[] = [
  {
    slug: 'barrel-furniture',
    name: 'Barrel Furniture',
    short: 'End tables, cabinets & bar tables',
    intro:
      'Full wine and whiskey barrels reborn as end tables, hidden-storage cabinets, bar tables and coffee tables. Each one keeps the character of its past life, with the hoops, char and stave grain intact, and is finished to last indoors or out.',
    cover: 'furniture/sea-cliff-barrel-front',
    personalize: ['Town name & Long Island map', 'Family name or monogram', 'Hinged stave door with hidden storage', 'Glass top, coasters or compass inlay', 'Choice of stain & ring color'],
  },
  {
    slug: 'mailboxes',
    name: 'Barrel Mailboxes',
    short: 'A curbside showpiece',
    intro:
      'The most-talked-about mailbox on the block. Half-barrels are engraved with your family name and house number, then mounted on a solid post with a matching address plaque.',
    cover: 'mailboxes/hickey-718-waterfront-mailbox',
    personalize: ['Family name & house number', 'Natural oak or walnut finish', 'White or black rings', 'Matching address plaque', 'Post & installation on Long Island'],
  },
  {
    slug: 'signs-and-lids',
    name: 'Signs & Engraved Lids',
    short: 'Names, places & memories',
    intro:
      'Barrel staves and barrel heads turned into custom signs: your beach town, your backyard bar, your fire pit, even a hand-drawn portrait of your home engraved into a solid oak lid.',
    cover: 'signs/hill-house-portrait-lid',
    personalize: ['Town, street or bar name', 'Coordinates & established dates', 'House portraits from a photo', 'Logos for businesses', 'Painted or natural finish'],
  },
  {
    slug: 'wall-decor',
    name: 'Wall Decor & Racks',
    short: 'Coat, hat, tie & medal racks',
    intro:
      'Curved barrel staves make beautiful, functional wall pieces, from entryway coat and hat racks to tie racks, race-medal displays and warm stave wall sconces.',
    cover: 'wall-decor/stave-coat-and-hat-rack',
    personalize: ['Number & style of hooks', 'Engraved name or quote', 'Length to fit your wall', 'Stain & hardware finish'],
  },
  {
    slug: 'gifts',
    name: 'Gifts & Bar Accessories',
    short: 'Openers, keychains & more',
    intro:
      'Small pieces with big character. Engraved bottle openers, wall-mount openers and keychains cut from barrel staves make memorable gifts for groomsmen, housewarmings and the person who has everything.',
    cover: 'gifts/stave-bottle-opener-flags',
    personalize: ['Names, initials or dates', 'Flags, logos & artwork', 'Groomsmen & bulk sets', 'Gift-ready packaging'],
  },
];

export const collectionBySlug = (slug: string) => collections.find((c) => c.slug === slug)!;
