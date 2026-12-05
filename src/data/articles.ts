export interface ArticleMeta { slug: string; title: string; description: string; date: string }
// Only LIVE articles belong here (they feed /comparisons/ and the homepage). The full 20-page plan is in docs/KEYWORD_PLAN.md.
export const LIVE_ARTICLES: ArticleMeta[] = [
  {
    slug: 'instantly-vs-smartlead',
    title: 'Instantly vs Smartlead: Pricing, Features & Which Is Better (2026)',
    description: 'Instantly and Smartlead plan prices, send limits and agency features compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-05',
  },
  {
    slug: 'instantly-vs-lemlist',
    title: 'Instantly vs lemlist: Pricing, Features & Which Is Better (2026)',
    description: 'Instantly and lemlist plan prices, send limits and multichannel features compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-05',
  },
  {
    slug: 'smartlead-vs-lemlist',
    title: 'Smartlead vs lemlist: Pricing, Features & Which Is Better (2026)',
    description: 'Smartlead and lemlist plan prices, send limits and multichannel features compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-05',
  },
];
