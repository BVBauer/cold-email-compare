// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Production domain. Keep in sync with src/config/site.ts, public/robots.txt, public/llms.txt, scripts/indexnow.mjs.
export default defineConfig({
  site: 'https://plainsightreviews.com',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
