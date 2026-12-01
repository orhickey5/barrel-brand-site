// ─────────────────────────────────────────────────────────────
//  Business details — edit these and the whole site updates.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: 'Shoreline Barrel Co.',
  tagline: 'Reclaimed barrels. Coastal craftsmanship.',
  description:
    'Handcrafted wine & whiskey barrel furniture, mailboxes, signs and wall decor — one-of-a-kind, personalized pieces made on Long Island, NY.',
  area: 'Long Island, New York',

  phone: '631-804-4204',
  phoneHref: '+16318044204',
  instagram: 'shorelinebarrels',

  // Leave blank to hide. Add when ready.
  email: '',
  facebook: '', // e.g. 'https://facebook.com/yourpage'

  // Free form service: create a form at https://formspree.io, then paste the ID
  // (the part after /f/ in the endpoint, e.g. 'xyzabcd'). Until set, forms fall
  // back to a pre-written text message to the phone number above.
  formspreeId: '',
};

export const instagramUrl = `https://instagram.com/${site.instagram}`;
export const smsHref = (body = '') => `sms:${site.phoneHref}${body ? `?&body=${encodeURIComponent(body)}` : ''}`;
