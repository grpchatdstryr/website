import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nathanpatrick.net',
  trailingSlash: 'always',
  // keep css in files: the security policy blocks inline styles
  build: { inlineStylesheets: 'never' },
  integrations: [sitemap({ filter: (page) => !page.includes('/resume/') })],
});
