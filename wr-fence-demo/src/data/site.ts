// Business details, taken from the current wrfence.com (December 2026).
// Edit here and every page updates.
export const site = {
  name: 'WR Fence',
  legalName: 'WR Fence Company',
  tagline: 'Long Island fences, built to last.',
  phone: '631-612-7241',
  phoneHref: 'tel:+16316127241',
  smsHref: 'sms:+16316127241',
  email: 'wrfence84@gmail.com',
  address: { street: '2484 Middle Country Rd', city: 'Centereach', state: 'NY', zip: '11720' },
  mapUrl: 'https://www.google.com/maps/place/WR+Fence/@40.8548502,-73.0859971,17z',
  facebook: 'https://www.facebook.com/wrfence',
  // The old homepage says 21 years; the railings page says 15. Confirm with the owner.
  yearsInBusiness: 21,
  hoursText: 'Open 7 days · 7:00 am – 6:00 pm',
  hours: { open: 7, close: 18 }, // every day, America/New_York
  responseTime: 'within 24 hours',
  serviceArea: 'Suffolk County, Nassau County and the Hamptons',
  // Towns shown in the "we work in" strip. Centereach, Suffolk, Nassau and the Hamptons come
  // from the old site; the individual towns are examples near the shop. Owner to confirm.
  towns: [
    'Centereach', 'Selden', 'Lake Grove', 'Stony Brook', 'Port Jefferson', 'Smithtown', 'Ronkonkoma',
    'Holbrook', 'Coram', 'Medford', 'Patchogue', 'Huntington', 'Hauppauge', 'Sayville', 'Riverhead',
    'Southampton', 'East Hampton', 'Massapequa', 'Garden City',
  ],
  // Paste a Formspree endpoint (https://formspree.io/f/xxxx) to receive quote requests by email.
  // While it is empty, the quote form hands the request to the customer's text or email app.
  formEndpoint: '',
};
