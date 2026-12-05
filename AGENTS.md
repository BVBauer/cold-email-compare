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
