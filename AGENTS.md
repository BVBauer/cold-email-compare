## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project conventions
- Disclaimer: every page must use `BaseLayout`, whose shared `Footer` carries the general-information disclaimer and links to `/disclaimer/`. Articles (reviews, comparisons, pricing) and tools must use the shared article and tool layouts, which automatically add a brief disclaimer note. Daily publishing inherits all of this; do not duplicate, remove, or bypass it. `/disclaimer/` is a legal page, not an article, so it is not listed in `articles.ts`.
- Every new page must be added to `src/data/articles.ts` (with `type` and `tools`); indexes, nav and Related Comparisons & Reviews update automatically. Only add pages that are live.
- All CTA links go through `AffiliateLink.astro` / `affiliateUrl()` in `src/config/affiliate.ts`.
- IndexNow: after `git push origin main`, wait 60 seconds for the Cloudflare deploy, then run `npm run indexnow -- <new page URLs>` (or `-- --all` after a build). 200/202 = accepted. Details in README.md.
- Buyer-guide pages: use `<ArticleLayout type="guide" ...>` and `type: 'guide'` in `articles.ts`; they list on `/guides/` and join Related Comparisons & Reviews automatically.
- Quick Verdict: `ArticleLayout` renders `<QuickVerdict>` from a `verdict` prop (`{ overall, starter, teams }`, each `{ tool: id | null, reason }`). It is REQUIRED on comparison and alternatives pages (build fails without it). Picks are editorial and must agree with the page's "Who should pick which?" section; build reasons from `tools.ts` figures; use `tool: null` with a plain reason when no tool honestly fits a slot (e.g. no free plan). CTAs go through `AffiliateLink` automatically.
- FAQ schema: pass `faqs` to `ArticleLayout` (or `ToolLayout`); it renders the visible FAQ and exactly one matching FAQPage JSON-LD block from that same data. Never hand-write FAQPage JSON-LD. After a build run `npm run validate:schema`.
- Social recaps: every new article gets a ~250-word recap appended to `docs/SOCIAL_RECAPS.md` (verified pricing/data points, who should pick which, full page URL, no invented figures) in the same publish run.
- Brand/domain: the site is **PlainSight Reviews**, part of **PlainSight Media Network** (`SITE.network`; use it wherever an operator/publisher is named). at https://plainsightreviews.com (tagline: "Honest, data-backed comparisons of B2B cold email software"). Always use `SITE.name` / `SITE.url` from `src/config/site.ts`; never hard-code the domain in pages. Contact/disclosure email is celtbauer@gmail.com. Keep the google-site-verification meta tag in `BaseLayout.astro` unchanged. Recap links in `docs/SOCIAL_RECAPS.md` use the plainsightreviews.com domain.
- IndexNow config: key `90b68fd564584038ac36201c0601d4ad` (the PlainSight Reviews key; key file `public/90b68fd564584038ac36201c0601d4ad.txt` serves from plainsightreviews.com; the earlier pages.dev-era key file was removed). `scripts/indexnow.mjs` uses host `plainsightreviews.com` and keyLocation `https://plainsightreviews.com/90b68fd564584038ac36201c0601d4ad.txt`. Only ping URLs on plainsightreviews.com.

## Visual style (warm editorial palette) — follow for every new page
Tokens live in `src/styles/global.css` (`@theme`). Use tokens/utilities, never raw hex in pages.
- Surfaces: page `bg-linen` #FAF8F5; hero wash `bg-gradient-to-b from-oat to-linen` (#F4EFE6 → #FAF8F5); cards/tables white `#FFFFFF` with `border-edge` #E7E2D8 and `shadow-warm` (`.card` helper = rounded-xl + border + white + shadow); alternating table rows `bg-rowtint` #F7F4EE; table header `bg-oat`.
- Primary accent: sage `#2E5A4C` (`brand-600` / `sage-600`), hover `#23473C` (`brand-700`). Used for CTAs (`AffiliateLink` primary), links, nav active/hover, emblem, focus rings. White on sage is 7.8:1.
- Secondary: terracotta `#C26D4A` (`terra-500`) with tint `#FEF6F0` (`terra-50`). Use `.pill-winner` for winner/"Best Overall"/"Best Value"/"Lowest entry price" pills and terracotta for callout left borders. Terracotta on the tint is only 3.5:1, so TEXT on tint must be `terra-700` #A8532F (5.0:1); never white text on terracotta.
- Text: headings `#1E293B` (`text-slate-900`/`text-ink`), body `#475569` (`text-slate-600`). `slate-*` is remapped to warm stone neutrals (slate-200 = border, slate-50/100 = tints, slate-500 = #566579 for AA), amber callouts render as terracotta tint. Verify/unconfirmed chips keep the amber classes.
- Shared components carry the style, so pages inherit it: `Header` (sticky translucent linen, `Emblem` SVG, active-state nav, no-JS mobile menu), `Footer`, `TrustStrip` (homepage hero; `compact` on hubs), `ToolBadge` (colored initial circle + tool name; colors in `src/lib/toolStyle.ts`, new tools get a fallback color), `QuickVerdict`, `ComparisonMatrix`, `PricingTable`, `ProsCons`, `FAQ`, `RecommendedTools`, `StickyCTA`, `ArticleCards`/`RelatedArticles`.
- Article tables: write plain `<table>` inside `overflow-x-auto rounded-lg border border-slate-200` wrappers. `.prose-article` CSS adds white card, shadow, oat header and alternating rows automatically, and `ArticleLayout` adds the tool initial badge to any column header (`<th scope="col">`) whose text is exactly a tool name. Don't add per-page colors.
- Keep `public/favicon.svg` and `public/og-default.png` in this palette. New tools: add a color to `COLORS` in `src/lib/toolStyle.ts` (white initial must stay >= 4.5:1).
- Hub pages (`/comparisons/`, `/alternatives/`, `/reviews/`, `/guides/`): list live pages of that type from `articles.ts`, then a "Coming next" section of unpublished titles from `docs/KEYWORD_PLAN.md` in plan order (plain text, no links, no promised dates). The list updates automatically when a plan row is marked LIVE and the page is added to `articles.ts`. Use the plan’s exact titles; do not invent or reverse names.
- `IndexPage` optional `moreTypes` / `moreHeading`: a secondary list shown below a hub's own pages once it has some (`/guides/` uses it for the free calculators). `relatedTypes` still only shows while a hub is empty.

## Seller platforms track (draft, branch creator-tools-draft — NOT published)
- PlainSight is strictly B2B software reviews. It must stay fully separate from any other business or brand: no other business names, pen names, shop links or product mentions anywhere on the site, docs or code.
- Seller-platform comparisons (platforms businesses use to sell digital products: Gumroad, Etsy, …) are a SEPARATE track from cold email. Data lives in `src/data/sellerPlatforms.ts` (not `tools.ts`, so the homepage matrix is untouched). `src/lib/registry.ts` (`anyToolById`) resolves ids across both for ArticleLayout, StickyCTA, QuickVerdict and ToolBadge.
- Pages use `<ArticleLayout type="platform" ...>`; breadcrumb goes to the `/seller-platforms/` hub. `articles.ts` type `platform` lists there. Related links never mix platform pages with cold-email pages.
- Plan rows use C-numbers in `docs/KEYWORD_PLAN.md` under "Separate track" so the daily cold-email routine's #-order is unchanged.
- Research notes: `docs/PLATFORM_RESEARCH_2026-12-07.md`. `src/pages/404.astro` is noindex.

## Single-product reviews (draft template)
- Data: `src/data/reviews.ts`; layout: `src/layouts/ReviewLayout.astro`; route: `src/pages/reviews/[slug].astro` -> `/reviews/<product>/`. See `docs/REVIEW_TEMPLATE.md` for the field list and the publish checklist. Entries with `status: 'draft'` render noindex and are excluded from the sitemap; publishing = set `status: 'live'` AND add the page to `LIVE_ARTICLES` in `articles.ts`.
- Review schema never includes a rating or review count unless a real basis exists (there is none today).

## Shared UI + SEO additions (2026-12-08) — use these on new pages
- `ArticleLayout` now adds automatically (nothing to do per page): an "On this page" table of contents built from the article's `<h2>`s (ids added at build time; shows when there are 3+ sections), a "Prices last verified <date>" badge (from `verdictChecked`, else `CHECKED` / `SELLER_CHECKED`), reading time, a "Want the deep dive?" link to any LIVE review of a featured tool, an "Every head-to-head we've published" chip list on comparison pages, and a free-calculators block (not on platform pages). Keep using plain `<h2>` section headings so the TOC works.
- `<title>`: an explicit `seoTitle` prop wins (Jarvis's convention). Otherwise the long comparison format "X vs Y: Pricing, Features & Which Is Better (2026)" is shortened automatically to "X vs Y: Pricing & Features Compared (2026)". The visible H1 and schema headline stay `title`.
- Meta descriptions: keep the page `description` prop <= 155 characters (titles <= 60). `BaseLayout` prints `[seo]` warnings during `npm run build` when either runs long; fix them before pushing.
- Homepage matrix filter ("Find your tool in 30 seconds"): facets live in `src/data/toolFacets.ts`. When a tool is added to `tools.ts`, add its facets there too (conservative: true only when `tools.ts` clearly states it). The filter is ~1 KB inline JS and the table works without JS.
- CSS helpers in `global.css`: `.lift` (card hover lift), `.stretched` (whole-card link; card needs `relative`), `.badge-verified`, `.chip` (`aria-pressed` = selected). Respect `prefers-reduced-motion` (already global).
- `BaseLayout` provides a skip link to `#main`, og:image width/height/alt, og:locale, twitter:image:alt and theme-color. `public/_redirects` sends `/sitemap.xml` to `/sitemap-index.xml`. Cloudflare Pages serves `dist/404.html` with a real 404 status.
- Strictly no invented figures in UI copy: homepage stats are computed counts (`TOOLS.length`, live comparisons, calculators).
- Price change log: when a pricing audit changes a figure in `tools.ts`, add an entry to `src/data/priceChanges.ts` in the same commit (before/after, date, source, commit). It renders at `/price-changes/` (linked in the footer). Never log a change that was not recorded.
