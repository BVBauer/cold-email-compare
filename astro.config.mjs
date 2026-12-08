// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { REVIEWS } from './src/data/reviews.ts';

// Draft reviews (status !== 'live') are noindex and must stay out of the sitemap.
const draftReviewUrls = new Set(REVIEWS.filter((r) => r.status !== 'live').map((r) => `https://plainsightreviews.com/reviews/${r.slug}/`));
// Draft comparison pages (not published): noindex and kept out of the sitemap.
const draftPageUrls = new Set(['https://plainsightreviews.com/snov-io-vs-apollo/']);

// Production domain. Keep in sync with src/config/site.ts, public/robots.txt, public/llms.txt, scripts/indexnow.mjs.
export default defineConfig({
  site: 'https://plainsightreviews.com',
  integrations: [sitemap({ filter: (page) => !draftReviewUrls.has(page) && !draftPageUrls.has(page) && !page.endsWith('/404/') })],
  vite: { plugins: [tailwindcss()] },
});
