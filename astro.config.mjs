import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://smartvision.cg',
  integrations: [sitemap()],
  build: { format: 'file' }, // garde les URL actuelles : /services.html, /blog/xxx.html
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
