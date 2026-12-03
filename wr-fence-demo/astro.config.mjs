// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site. Change `site` if the demo moves to a different domain.
export default defineConfig({
  site: 'https://wrfence.com',
  integrations: [sitemap()],
  image: { responsiveStyles: false },
  // Old wrfence.com addresses -> new pages, so existing Google results and bookmarks keep working.
  redirects: {
    '/vinyl-pvc': '/#fences',
    '/chainlink': '/#fences',
    '/aluminum': '/#fences',
    '/deer-fence': '/#fences',
    '/wood': '/#fences',
    '/custom-railings': '/#fences',
    '/pergolas': '/#fences',
    '/glass-fences': '/#fences',
    '/contact': '/#contact',
  },
});
