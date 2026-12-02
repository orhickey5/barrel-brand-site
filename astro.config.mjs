// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Pages are pre-built (static). Only /api/* routes run on demand on Vercel
// (they opt in with `export const prerender = false`).
export default defineConfig({
  site: 'https://shorelinebarrelco.com',
  integrations: [sitemap({ filter: (page) => !page.includes('/order/') })],
  image: { responsiveStyles: false },
  adapter: vercel(),
  redirects: { '/plans': '/shop/' }, // old Build Plans page
});
