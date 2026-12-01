// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update `site` once your domain is connected (e.g. https://shorelinebarrelco.com)
export default defineConfig({
  site: 'https://shorelinebarrelco.com',
  integrations: [sitemap()],
  image: { responsiveStyles: false },
});
