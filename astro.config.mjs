// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// TODO: replace with your real domain before deploying (also update public/robots.txt).
export default defineConfig({
  site: 'https://cold-email-compare.pages.dev',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
