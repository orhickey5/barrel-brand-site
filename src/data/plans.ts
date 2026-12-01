// ─────────────────────────────────────────────────────────────
//  BUILD PLANS — step-by-step PDF plans.
//  • PRICES ARE PLACEHOLDERS.
//  • stripeLink: paste a Stripe Payment Link to turn the button into
//    "Buy Plan". In Stripe, set the link's "After payment" option to
//    redirect to a download page (see README). Leave '' for "Coming Soon".
// ─────────────────────────────────────────────────────────────
export interface Plan {
  id: string;
  title: string;
  price: number;
  img: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  time: string;
  summary: string;
  includes: string[];
  stripeLink: string;
}

export const plans: Plan[] = [
  {
    id: 'stave-coat-rack',
    title: 'Barrel Stave Coat Rack',
    price: 9,
    img: 'wall-decor/stave-coat-rack-entry',
    level: 'Beginner',
    time: 'One afternoon',
    summary: 'Turn a single barrel stave into a sturdy entryway rack.',
    includes: ['Cut list & materials', 'Sanding & finishing schedule', 'Hook layout template', 'Wall-mounting guide'],
    stripeLink: '',
  },
  {
    id: 'wall-bottle-opener',
    title: 'Wall-Mount Bottle Opener',
    price: 7,
    img: 'gifts/wall-mount-bottle-opener-post',
    level: 'Beginner',
    time: '1–2 hours',
    summary: 'A quick, giftable project and the perfect first barrel build.',
    includes: ['Stave selection tips', 'Opener & cap-catcher options', 'Finishing guide', 'Personalization ideas'],
    stripeLink: '',
  },
  {
    id: 'stave-sconce',
    title: 'Barrel Stave Wall Sconce',
    price: 12,
    img: 'wall-decor/stave-wall-sconce-night',
    level: 'Intermediate',
    time: 'Weekend project',
    summary: 'Build a warm accent light from a stave and an original hoop.',
    includes: ['Parts list with links', 'Plug-in wiring walkthrough', 'Hoop bending & fastening', 'Safety checklist'],
    stripeLink: '',
  },
  {
    id: 'half-barrel-table',
    title: 'Half-Barrel Glass-Top Table',
    price: 14,
    img: 'furniture/half-barrel-glass-patio-table',
    level: 'Intermediate',
    time: 'Weekend project',
    summary: 'Cut a barrel in half and top it with glass for a patio or coffee table.',
    includes: ['Safe barrel-cutting method', 'Hoop securing techniques', 'Glass sizing guide', 'Outdoor sealing schedule'],
    stripeLink: '',
  },
  {
    id: 'barrel-mailbox',
    title: 'Barrel Mailbox & Post',
    price: 17,
    img: 'mailboxes/townsend-823-mailbox-side',
    level: 'Intermediate',
    time: '2 weekends',
    summary: 'Our signature curbside mailbox, with full plans for the barrel, door, flag and stand.',
    includes: ['Barrel-cutting diagrams', 'Door hinge & latch details', 'Post & stand plans', 'USPS height/placement notes'],
    stripeLink: '',
  },
  {
    id: 'barrel-cabinet',
    title: 'Barrel Side Table with Hidden Door',
    price: 19,
    img: 'furniture/sea-cliff-cabinet-door',
    level: 'Advanced',
    time: '2–3 weekends',
    summary: 'The full build: cut a stave door, add a shelf and hinges, and finish it to last outdoors.',
    includes: ['Step-by-step photos', 'Door cutting & hinging', 'Interior shelf plans', 'Staining & sealing guide'],
    stripeLink: '',
  },
];
