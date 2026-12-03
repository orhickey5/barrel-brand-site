// One entry per fence type. Copy is based on the current wrfence.com pages, tightened up.
// `photo` is the prefix of the files in src/assets/projects (e.g. vinyl-01.jpg).
export type Service = {
  slug: string;
  name: string;
  short: string; // card line
  headline: string;
  intro: string[];
  benefits: string[];
  styles?: string[];
  bestFor: string;
  privacy: 1 | 2 | 3; // used in the comparison table (1 low – 3 full)
  upkeep: string;
  photo: string;
  cover: number; // which photo number to use on cards
};

export const services: Service[] = [
  {
    slug: 'vinyl', name: 'Vinyl (PVC)', photo: 'vinyl', cover: 2,
    short: 'Won’t rot, warp or fade. Our most popular privacy fence.',
    headline: 'Vinyl fences that look new for years',
    intro: [
      'Vinyl (PVC) is the go-to fence for Long Island backyards. It’s weather-resistant, it doesn’t fade in the sun, and it won’t warp, splinter or rot, so there’s nothing to paint or stain.',
      'It also holds up on waterfront and high-humidity properties where salt air wears down other materials. We install every height and style, from full privacy to picket and semi-privacy lattice tops.',
    ],
    benefits: ['Nearly maintenance-free', 'Holds up to salt air and humidity', 'Many styles, colors and heights', 'Long-lasting good looks'],
    styles: ['Full privacy', 'Privacy with lattice top', 'Semi-privacy', 'Picket', 'Pool enclosures', 'Matching gates'],
    bestFor: 'Privacy, pets, pools, waterfront', privacy: 3, upkeep: 'Hose it off',
  },
  {
    slug: 'wood', name: 'Wood', photo: 'wood', cover: 1,
    short: 'Cedar and pressure-treated fences with timeless curb appeal.',
    headline: 'Natural wood fences, built from cedar and pressure-treated lumber',
    intro: [
      'A wood fence gives your home a warm, natural look that suits almost any property, and it adds privacy, security and value.',
      'Every component we use is cedar or pressure-treated, so your fence stands up to Long Island winters for many years.',
    ],
    benefits: ['Classic, natural look', 'Cedar or pressure-treated components', 'Great value for privacy', 'Can be stained any color'],
    styles: ['Shadow board', 'Single board (stockade)', 'Horizontal board', 'Lattice', 'Acoustic / sound-blocking', 'Post & rail'],
    bestFor: 'Privacy, curb appeal, noise', privacy: 3, upkeep: 'Stain or seal every few years',
  },
  {
    slug: 'aluminum', name: 'Aluminum', photo: 'aluminum', cover: 2,
    short: 'The wrought-iron look without the rust or the price.',
    headline: 'Ornamental aluminum: the look of wrought iron, none of the upkeep',
    intro: [
      'Love wrought iron but not the price or the yearly scraping and painting? Ornamental aluminum gives you the same elegant look and it never rusts.',
      'It’s strong in every kind of weather and a popular, good-looking way to enclose a pool. Available in a wide range of styles, colors and heights. We also install ornamental steel and iron.',
    ],
    benefits: ['Maintenance-free, no rust or rot', 'Elegant wrought-iron look', 'Great for pool enclosures', 'Wide choice of styles, colors and heights'],
    styles: ['Flat top', 'Spear top', 'Puppy-picket bottoms', 'Arched gates', 'Driveway gates', 'Steel & iron'],
    bestFor: 'Pools, front yards, curb appeal', privacy: 1, upkeep: 'None',
  },
  {
    slug: 'chain-link', name: 'Chain Link', photo: 'chain-link', cover: 3,
    short: 'Affordable, tough security for homes and businesses.',
    headline: 'Chain link: the most affordable way to secure your property',
    intro: [
      'Need a safe space for kids and pets, or a secure perimeter for your business? Chain link is durable, affordable and needs almost no maintenance.',
      'We set every post in properly soaked concrete footings, so the fence stands up to the elements. Residential and commercial, including warehouse partitions and gated enclosures.',
    ],
    benefits: ['Most cost-effective option', 'Rust-resistant material', 'Posts set in concrete footings', 'Many heights and strengths'],
    styles: ['Galvanized', 'Black vinyl-coated', 'Commercial & industrial', 'Indoor cages & partitions', 'Rolling & swing gates', 'Barbed wire'],
    bestFor: 'Pets, security, commercial', privacy: 1, upkeep: 'Almost none',
  },
  {
    slug: 'glass-pool', name: 'Glass Pool Fence', photo: 'glass', cover: 3,
    short: 'Frameless tempered glass around your pool. Safe, with nothing blocking the view.',
    headline: 'Frameless glass pool fences',
    intro: [
      'Keep your pool safely enclosed without blocking the view. We install custom glass pool fences with 1/2-inch tempered, heat-strengthened glass.',
      'Tempered glass is 4–5 times stronger than regular glass and handles much higher impact and stress.',
    ],
    benefits: ['1/2" tempered, heat-strengthened glass', 'Clear view of the pool and yard', '4–5× stronger than regular glass', 'Custom-fit to your patio'],
    bestFor: 'Pools, views, modern homes', privacy: 1, upkeep: 'Wipe down glass',
  },
  {
    slug: 'deer', name: 'Deer & Wildlife', photo: 'deer', cover: 3,
    short: 'Keep deer, foxes, raccoons and rabbits out of gardens and farms.',
    headline: 'Deer and wildlife fencing',
    intro: [
      'Whether you’re protecting a garden, an orchard or livestock, we have the right wildlife fence to keep deer, foxes, raccoons and rabbits out.',
      'Tall, nearly invisible wire on wood or steel posts, built for East End farms, vineyards and wooded lots.',
    ],
    benefits: ['Keeps deer and small animals out', 'Blends into the landscape', 'Large acreage welcome', 'Wood or steel posts'],
    bestFor: 'Gardens, farms, vineyards', privacy: 1, upkeep: 'Almost none',
  },
  {
    slug: 'railings', name: 'Custom Railings', photo: 'railings', cover: 3,
    short: 'Porch, stoop and deck railings that finish the job.',
    headline: 'Custom railings for porches, stoops and decks',
    intro: [
      'We install custom railings and columns to finish your porch, front steps or deck: crisp white vinyl, colored railings and more.',
      'A new railing is one of the quickest ways to make a front entry look finished and feel safer.',
    ],
    benefits: ['White vinyl or colored finishes', 'Matched to your home', 'Safer steps and decks', 'Columns and post caps'],
    bestFor: 'Stoops, porches, decks', privacy: 1, upkeep: 'Minimal',
  },
  {
    slug: 'pergolas', name: 'Pergolas', photo: 'pergolas', cover: 1,
    short: 'Vinyl and wood pergolas that bring the inside out.',
    headline: 'Pergolas for patios made for entertaining',
    intro: [
      'We build vinyl (PVC) and wood pergolas that turn a patio into an outdoor room, perfect for summer nights with friends and family.',
      'Freestanding or attached, sized to your patio, fire pit or outdoor kitchen.',
    ],
    benefits: ['Vinyl or wood', 'Sized to your patio', 'Pairs with matching fence', 'Shade and style'],
    bestFor: 'Patios, outdoor kitchens', privacy: 1, upkeep: 'Vinyl: none · Wood: seal',
  },
];

export const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
