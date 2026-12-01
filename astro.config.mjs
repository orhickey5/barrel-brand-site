// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update `site` once a custom domain is connected (e.g. https://shorelinebarrelco.com)
export default defineConfig({
  site: 'https://barrel-brand-site.vercel.app',
  integrations: [sitemap()],
  image: { responsiveStyles: false },
});
