// Business details, taken from the current middlecountryautomotive.com (December 2026).
// Edit here and every page updates.
export type Location = {
  id: 'selden' | 'centereach';
  name: string;
  short: string;
  phone: string;
  phoneHref: string;
  smsHref: string;
  street: string;
  city: string;
  zip: string;
  mapUrl: string;
  mapEmbed: string;
  since: string;
  blurb: string;
};

// PHONE NUMBERS: the old site shows two sets. The header uses (631) 496-5502 / (631) 710-6060
// (these look like call-tracking numbers from the web agency); the footer, storefront sign and
// Google listing use (631) 698-4455 / (631) 737-4585. We use the main numbers. Confirm with the owner,
// and whether either number can receive text messages (the "Text" buttons depend on it).
export const locations: Location[] = [
  {
    id: 'selden', name: 'Middle Country Automotive', short: 'Selden',
    phone: '(631) 698-4455', phoneHref: 'tel:+16316984455', smsHref: 'sms:+16316984455',
    street: '839 Middle Country Rd', city: 'Selden', zip: '11784',
    mapUrl: 'https://www.google.com/maps/place/40.8653494,-73.0428106/@40.8653494,-73.0428106,17z',
    mapEmbed: 'https://www.google.com/maps?q=839+Middle+Country+Rd,+Selden,+NY+11784&output=embed',
    since: 'Serving Selden since 1963',
    blurb: 'Our original shop and a NYS-certified inspection station. From new cars to classics, we have the equipment and the experience.',
  },
  {
    id: 'centereach', name: 'Middle Country Automotive II', short: 'Centereach',
    phone: '(631) 737-4585', phoneHref: 'tel:+16317374585', smsHref: 'sms:+16317374585',
    street: '2435 B Middle Country Rd', city: 'Centereach', zip: '11720',
    mapUrl: 'https://www.google.com/maps/place/40.8588415,-73.0980286/@40.8588415,-73.0980286,17z',
    mapEmbed: 'https://www.google.com/maps?q=2435+Middle+Country+Rd,+Centereach,+NY+11720&output=embed',
    since: 'Our second shop, same family',
    blurb: 'Same expertise, same standards, a few minutes west. A certified hybrid repair shop for hybrid service, repairs and oil changes.',
  },
];
export const locById = Object.fromEntries(locations.map((l) => [l.id, l])) as Record<Location['id'], Location>;

export const site = {
  name: 'Middle Country Automotive',
  shortName: 'MCA',
  tagline: 'Honest auto repair in Selden & Centereach since 1963.',
  founded: 1963,
  // "60+ years" on the homepage; the Selden page still says "50+". We use 60+ (1963 → today).
  years: '60+',
  rating: 4.9,
  reviewCount: 4745, // from the old site's review widget, December 2026
  warranty: '24 months / 24,000 miles',
  hoursText: 'Mon–Fri 8–6 · Sat 8–2',
  hours: { weekday: [8, 18], sat: [8, 14] }, // America/New_York, closed Sunday (both shops)
  facebook: 'https://www.facebook.com/MiddleCountryAutomotive/',
  // From the old site's homepage strip.
  perks: [
    { icon: 'shield', title: '24-month / 24k-mile warranty', text: 'Nationwide, on every repair.' },
    { icon: 'car', title: 'Shuttle service', text: 'We’ll get you where you need to be.' },
    { icon: 'key', title: 'Key drop & pick up', text: 'Drop off after hours, any day.' },
    { icon: 'card', title: 'Contactless payment', text: 'Tap to pay, quick and easy.' },
    { icon: 'flag', title: 'Military, senior & first-responder discounts', text: 'Just mention it.' },
    { icon: 'wifi', title: 'Free Wi-Fi', text: 'Wait in comfort.' },
  ],
  // Communities named on the old site.
  towns: [
    'Selden', 'Centereach', 'Coram', 'Farmingville', 'Terryville', 'Holtsville', 'Medford', 'Lake Grove', 'Holbrook',
    'Ronkonkoma', 'Lake Ronkonkoma', 'Nesconset', 'St. James', 'Stony Brook', 'Port Jefferson', 'Patchogue', 'East Patchogue',
  ],
  makes: ['Chevrolet', 'Ford', 'Toyota', 'Honda', 'Dodge', 'Jeep', 'Nissan', 'Hyundai', 'Subaru', 'BMW', 'Mercedes-Benz'],
  // The current special from the old site's coupon page (expires 12/31/2026).
  special: {
    title: '$10 off any service',
    text: 'Bring a non-perishable food donation. Everything goes to Lighthouse Mission, Branches and local church food pantries.',
    expires: 'Through Dec 31, 2026',
  },
  // Paste a Formspree endpoint (https://formspree.io/f/xxxx) to receive quote requests by email.
  // While it is empty, the quote form hands the request to the customer's phone (text or call).
  formEndpoint: '',
};
