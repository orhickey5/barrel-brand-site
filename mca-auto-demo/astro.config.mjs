// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site. Change `site` if the demo moves to a different domain.
export default defineConfig({
  site: 'https://www.middlecountryautomotive.com',
  integrations: [sitemap()],
  image: { responsiveStyles: false },
  // Old middlecountryautomotive.com addresses -> new pages, so Google results and bookmarks keep working.
  redirects: {
    '/about-us': '/shop/',
    '/community-involvement': '/shop/',
    '/gallery': '/shop/#photos',
    '/selden-location': '/#locations',
    '/centereach-location': '/#locations',
    '/directions': '/#locations',
    '/contactus': '/#locations',
    '/dropoff': '/#locations',
    '/appointments': '/quote/',
    '/coupons': '/#special',
    '/reviews': '/#reviews',
    '/services': '/#services',
    '/preventive-maintenance': '/quote/?service=oil-maintenance',
    '/oil-lube-filters': '/quote/?service=oil-maintenance',
    '/fluids': '/quote/?service=oil-maintenance',
    '/tune-up': '/quote/?service=engine',
    '/belts-hoses': '/quote/?service=engine',
    '/tires-tire-repair': '/quote/?service=tires',
    '/batteries': '/quote/?service=electrical',
    '/mufflers-exhaust': '/quote/?service=exhaust',
    '/fleet-services': '/quote/?service=fleet',
    '/drivelines': '/quote/?service=transmission',
    '/heating-ac': '/quote/?service=ac-heat',
    '/hybrid-vehicle-repair': '/quote/?service=hybrid',
    '/vehicles': '/#services',
    '/autocaretips': '/#faq',
  },
});
