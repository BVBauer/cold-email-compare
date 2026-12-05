# ColdEmailCompare (placeholder name) — Astro + Tailwind affiliate comparison site

Static site (Astro 7, Tailwind CSS 4) comparing cold email platforms. Node >= 22.

## Run
    npm install
    npm run dev       # http://localhost:4321
    npm run build     # outputs to dist/ (rebuildable, not source)
    npm run preview

## Where things live
- `src/config/affiliate.ts` — ALL affiliate links (placeholders now; `placeholder: true`). CTAs render `rel="sponsored nofollow noopener"`.
- `src/config/site.ts` — brand name, URL, the one-sentence FTC disclosure.
- `src/data/tools.ts` — tool/pricing data with `status: 'verified' | 'verify'`, source URLs, check date.
- `src/layouts/ArticleLayout.astro` — reusable template (top disclosure, breadcrumbs, sticky CTA sidebar + mobile bar, JSON-LD: Article, BreadcrumbList, ItemList/SoftwareApplication+Offer, FAQPage, optional Review).
- `src/components/` — ProsCons, PricingTable, ComparisonMatrix, FAQ, StickyCTA, AffiliateLink, Disclosure, Header, Footer.
- `src/pages/instantly-vs-smartlead.astro` — sample article built from the template. Copy it for new pages and add to `src/data/articles.ts`.
- `docs/KEYWORD_PLAN.md` — the 20-page plan.

## Before launch
1. Set your domain in `astro.config.mjs` (`site`), `src/config/site.ts`, `public/robots.txt`, `public/llms.txt`.
2. Rename the brand; replace `public/og-default.png` with a real 1200x630 image.
3. Apply to each affiliate program, paste tracked links into `src/config/affiliate.ts`.
4. Resolve every `verify` price in a browser (see src/data/tools.ts) and update CHECKED date.

## Deploy
- Cloudflare Pages / Netlify: build command `npm run build`, output directory `dist`, Node 22+.
- Netlify CLI: `npx netlify deploy --prod --dir=dist`. Cloudflare: `npx wrangler pages deploy dist`.
- Then submit `https://YOURDOMAIN/sitemap-index.xml` in Google Search Console.
