# PlainSight Reviews — Astro + Tailwind affiliate comparison site (https://plainsightreviews.com)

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
- Visual style: see "Visual style" in AGENTS.md (tokens in `src/styles/global.css`).
- `src/pages/instantly-vs-smartlead.astro` — sample article built from the template. Copy it for new pages and add to `src/data/articles.ts`.
- `src/data/articles.ts` — registry of LIVE pages (`type`: vs | alt | review | guide | tool, `tools`: tool ids). Feeds the homepage, `/comparisons/`, `/alternatives/`, `/reviews/`, `/guides/`, the Free Tools nav and the automatic "Related Comparisons & Reviews" block (shared tools first, then same type; never unpublished pages). New page = one entry here.
- `src/layouts/ToolLayout.astro`, `src/lib/calculators.ts`, `src/pages/tools/` — the free static calculators (vanilla JS, no backend).
- `docs/KEYWORD_PLAN.md` — the page plan (Phase 1: 20 pages, Phase 2: 12, Phase 3: pricing audit).
- `scripts/indexnow.mjs` — IndexNow pinger (see below).
- `scripts/validate-schema.mjs` — `npm run validate:schema` checks built FAQPage JSON-LD against the visible FAQs.
- `docs/SOCIAL_RECAPS.md` — copy-paste recaps for LinkedIn/Medium, one per article.

## Brand and domain
- Brand: **PlainSight Reviews** — "Honest, data-backed comparisons of B2B cold email software". Live at https://plainsightreviews.com (Cloudflare Pages project `cold-email-compare`; the old `cold-email-compare.pages.dev` URL still serves but is not canonical).
- Domain and brand are set in `astro.config.mjs` (`site`), `src/config/site.ts`, `public/robots.txt`, `public/llms.txt`, `scripts/indexnow.mjs`. Contact/disclosure email: celtbauer@gmail.com (`SITE.contactEmail`).
- `public/og-default.png` is the 1200x630 social image carrying the brand name.

## Before relying on affiliate income
1. Apply to each affiliate program, paste tracked links into `src/config/affiliate.ts`.
2. Resolve every `verify` price in a browser (see src/data/tools.ts) and update CHECKED date.

## Deploy
- Cloudflare Pages / Netlify: build command `npm run build`, output directory `dist`, Node 22+.
- Netlify CLI: `npx netlify deploy --prod --dir=dist`. Cloudflare: `npx wrangler pages deploy dist`.
- Then submit `https://YOURDOMAIN/sitemap-index.xml` in Google Search Console.

## IndexNow (instant indexing)
The key file is `public/90b68fd564584038ac36201c0601d4ad.txt`. After a push has deployed (wait ~60 s for Cloudflare Pages), ping the new URLs:

    npm run indexnow -- https://plainsightreviews.com/new-page/ https://plainsightreviews.com/other-page/
    npm run build && npm run indexnow -- --all      # every URL in dist/sitemap-0.xml

It POSTs JSON to `https://api.indexnow.org/indexnow` and prints the HTTP status (200 or 202 = accepted).
Publishing routine step: `git push origin main` → wait 60 s → `npm run indexnow -- <URLs of the newly published pages>`.
