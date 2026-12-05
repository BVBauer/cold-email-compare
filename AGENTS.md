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
- Every new page must be added to `src/data/articles.ts` (with `type` and `tools`); indexes, nav and Related Comparisons & Reviews update automatically. Only add pages that are live.
- All CTA links go through `AffiliateLink.astro` / `affiliateUrl()` in `src/config/affiliate.ts`.
- IndexNow: after `git push origin main`, wait 60 seconds for the Cloudflare deploy, then run `npm run indexnow -- <new page URLs>` (or `-- --all` after a build). 200/202 = accepted. Details in README.md.
- Buyer-guide pages: use `<ArticleLayout type="guide" ...>` and `type: 'guide'` in `articles.ts`; they list on `/guides/` and join Related Comparisons & Reviews automatically.
- Quick Verdict: `ArticleLayout` renders `<QuickVerdict>` from a `verdict` prop (`{ overall, starter, teams }`, each `{ tool: id | null, reason }`). It is REQUIRED on comparison and alternatives pages (build fails without it). Picks are editorial and must agree with the page's "Who should pick which?" section; build reasons from `tools.ts` figures; use `tool: null` with a plain reason when no tool honestly fits a slot (e.g. no free plan). CTAs go through `AffiliateLink` automatically.
- FAQ schema: pass `faqs` to `ArticleLayout` (or `ToolLayout`); it renders the visible FAQ and exactly one matching FAQPage JSON-LD block from that same data. Never hand-write FAQPage JSON-LD. After a build run `npm run validate:schema`.
- Social recaps: every new article gets a ~250-word recap appended to `docs/SOCIAL_RECAPS.md` (verified pricing/data points, who should pick which, full page URL, no invented figures) in the same publish run.
- Brand/domain: the site is **PlainSight Reviews** at https://plainsightreviews.com (tagline: "Honest, data-backed comparisons of B2B cold email software"). Always use `SITE.name` / `SITE.url` from `src/config/site.ts`; never hard-code the domain in pages. Contact/disclosure email is celtbauer@gmail.com. Keep the google-site-verification meta tag in `BaseLayout.astro` unchanged. Recap links in `docs/SOCIAL_RECAPS.md` use the plainsightreviews.com domain.
- IndexNow config: key `90b68fd564584038ac36201c0601d4ad` (the PlainSight Reviews key; key file `public/90b68fd564584038ac36201c0601d4ad.txt` serves from plainsightreviews.com; the earlier pages.dev-era key file was removed). `scripts/indexnow.mjs` uses host `plainsightreviews.com` and keyLocation `https://plainsightreviews.com/90b68fd564584038ac36201c0601d4ad.txt`. Only ping URLs on plainsightreviews.com.
