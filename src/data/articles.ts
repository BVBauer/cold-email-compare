/**
 * Registry of LIVE pages. Only published pages belong here — it feeds the homepage, /comparisons/,
 * /alternatives/, /reviews/, llms-style lists and the automatic "Related Comparisons & Reviews" section.
 * The full plan lives in docs/KEYWORD_PLAN.md.
 *
 * Adding a page = add one entry here. `type` decides which index page lists it; `tools` (tool ids from
 * src/data/tools.ts) drives related-page matching. Slugs may contain a folder, e.g. 'tools/domain-warmup-calculator'.
 */
export type ArticleType = 'vs' | 'alt' | 'review' | 'guide' | 'tool' | 'platform';
export interface ArticleMeta { slug: string; title: string; description: string; date: string; type: ArticleType; tools: string[] }

export const LIVE_ARTICLES: ArticleMeta[] = [
  {
    slug: 'instantly-vs-smartlead',
    title: 'Instantly vs Smartlead: Pricing, Features & Which Is Better (2026)',
    description: 'Instantly and Smartlead plan prices, send limits and agency features compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-05',
    type: 'vs',
    tools: ['instantly', 'smartlead'],
  },
  {
    slug: 'instantly-vs-lemlist',
    title: 'Instantly vs lemlist: Pricing, Features & Which Is Better (2026)',
    description: 'Instantly and lemlist plan prices, send limits and multichannel features compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-05',
    type: 'vs',
    tools: ['instantly', 'lemlist'],
  },
  {
    slug: 'smartlead-vs-lemlist',
    title: 'Smartlead vs lemlist: Pricing, Features & Which Is Better (2026)',
    description: 'Smartlead and lemlist plan prices, send limits and multichannel features compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-05',
    type: 'vs',
    tools: ['smartlead', 'lemlist'],
  },
  {
    slug: 'instantly-vs-woodpecker',
    title: 'Instantly vs Woodpecker: Pricing, Features & Which Is Better (2026)',
    description: 'Instantly and Woodpecker plan prices, send and contact limits, LinkedIn support and trials compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-06',
    type: 'vs',
    tools: ['instantly', 'woodpecker'],
  },
  {
    slug: 'smartlead-vs-woodpecker',
    title: 'Smartlead vs Woodpecker: Pricing, Features & Which Is Better (2026)',
    description: 'Smartlead and Woodpecker plan prices, send and contact limits, agency features and trials compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-06',
    type: 'vs',
    tools: ['smartlead', 'woodpecker'],
  },
  {
    slug: 'lemlist-vs-woodpecker',
    title: 'lemlist vs Woodpecker: Pricing, Features & Which Is Better (2026)',
    description: 'lemlist and Woodpecker plan prices, send limits, lead data, LinkedIn and multichannel support and trials compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-07',
    type: 'vs',
    tools: ['lemlist', 'woodpecker'],
  },
  {
    slug: 'saleshandy-vs-instantly',
    title: 'Saleshandy vs Instantly: Pricing, Features & Which Is Better (2026)',
    description: 'Saleshandy and Instantly plan prices, prospect and send limits, lead credits, seats and trials compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-07',
    type: 'vs',
    tools: ['saleshandy', 'instantly'],
  },
  {
    slug: 'saleshandy-vs-smartlead',
    title: 'Saleshandy vs Smartlead: Pricing, Features & Which Is Better (2026)',
    description: 'Saleshandy and Smartlead plan prices, send and contact limits, lead credits, seats and trials compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-08',
    type: 'vs',
    tools: ['saleshandy', 'smartlead'],
  },
  {
    slug: 'instantly-vs-apollo',
    title: 'Instantly vs Apollo: Pricing, Features & Which Is Better (2026)',
    description: 'Instantly and Apollo plan prices, per-seat costs, credits, mailbox and daily send limits and trials compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-08',
    type: 'vs',
    tools: ['instantly', 'apollo'],
  },
  {
    slug: 'snov-io-vs-apollo',
    title: 'Snov.io vs Apollo: Pricing, Features & Which Is Better (2026)',
    description: 'Snov.io and Apollo plan prices, unlimited-seat vs per-seat pricing, credits, recipients and trials compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-08',
    type: 'vs',
    tools: ['snov', 'apollo'],
  },
  {
    slug: 'snov-io-vs-instantly',
    title: 'Snov.io vs Instantly: Pricing, Features & Which Is Better (2026)',
    description: 'Snov.io and Instantly entry prices, lead finding vs sending volume, warm-up, team seats and trials compared, using figures read from each vendor’s official pricing page.',
    date: '2026-12-09',
    type: 'vs',
    tools: ['snov', 'instantly'],
  },
  {
    slug: 'instantly-alternatives-for-agencies',
    title: 'Best Instantly Alternatives & Competitors (2026)',
    description: 'The best Instantly alternatives and competitors (Smartlead, Saleshandy, Woodpecker, Snov.io, lemlist, Apollo) compared on price and limits, plus agencies.',
    date: '2026-12-09',
    type: 'alt',
    tools: ['instantly', 'smartlead', 'saleshandy', 'woodpecker', 'snov'],
  },
  {
    slug: 'smartlead-alternatives-for-small-teams',
    title: 'Best Smartlead Alternatives for Small Teams on a Budget (2026)',
    description: 'Woodpecker, Snov.io, Saleshandy and Apollo compared for small teams: entry prices, seats, contact limits and free trials, from official pricing pages.',
    date: '2026-12-09',
    type: 'alt',
    tools: ['smartlead', 'woodpecker', 'snov', 'saleshandy', 'apollo'],
  },
  {
    slug: 'snov-io-alternatives-for-cold-email-teams',
    title: 'Best Snov.io Alternatives for Cold Email Teams (2026)',
    description: 'Woodpecker, Apollo, Saleshandy, Instantly, lemlist and Smartlead compared as Snov.io alternatives: entry prices, lead data, seats and free trials, from official pricing pages.',
    date: '2026-12-09',
    type: 'alt',
    tools: ['snov', 'woodpecker', 'apollo', 'saleshandy', 'instantly', 'lemlist', 'smartlead'],
  },
  {
    slug: 'reviews/smartlead',
    title: 'Smartlead Review: Honest Pros, Cons & Real Pricing (2026)',
    description: 'Smartlead plans, prices, send limits, add-ons, pros and cons, read from Smartlead’s official pricing page on December 8, 2026, with alternatives and our published comparisons.',
    date: '2026-12-08',
    type: 'review',
    tools: ['smartlead'],
  },
  {
    slug: 'reviews/woodpecker',
    title: 'Woodpecker Review: Honest Pros, Cons & Real Pricing (2026)',
    description: 'Woodpecker plans, prices, send tiers, LinkedIn plans, trial terms and its time-limited 40% off annual offer, read from Woodpecker’s official pricing page on December 12, 2026.',
    date: '2026-12-12',
    type: 'review',
    tools: ['woodpecker'],
  },
  {
    slug: 'reviews/saleshandy',
    title: 'Saleshandy Review: Honest Pros, Cons & Real Pricing (2026)',
    description: 'Saleshandy plans, prices, send and prospect limits, seats, lead credits, trial and add-ons, read from Saleshandy’s official pricing page on December 12, 2026.',
    date: '2026-12-12',
    type: 'review',
    tools: ['saleshandy'],
  },
  {
    slug: 'reviews/lemlist',
    title: 'lemlist Review: Honest Pros, Cons & Real Pricing (2026)',
    description: 'lemlist Email and Multichannel plan prices, billing options, lead data, LinkedIn steps, add-ons and trial, read from lemlist’s official pricing page on December 13, 2026.',
    date: '2026-12-13',
    type: 'review',
    tools: ['lemlist'],
  },
  {
    slug: 'reviews/instantly',
    title: 'Instantly Review: Honest Pros, Cons & Real Pricing (2026)',
    description: 'Instantly Outreach plan prices, send and contact limits, the separate lead Credits plan, trial and seats, read from Instantly’s official pricing page on December 13, 2026.',
    date: '2026-12-13',
    type: 'review',
    tools: ['instantly'],
  },
  {
    slug: 'gumroad-vs-etsy',
    title: 'Gumroad vs Etsy: Fees, Payouts & Which Is Better for Selling Digital Products (2026)',
    description: 'Gumroad vs Etsy for businesses selling digital products: fees per sale at $7, $17 and $27, payouts, sales-tax handling, audience and seller tools, from each platform’s official pages.',
    date: '2026-12-08',
    type: 'platform',
    tools: ['gumroad', 'etsy'],
  },
  {
    slug: 'lemlist-alternatives-for-email-only-outreach',
    title: 'Best lemlist Alternatives & Competitors (2026)',
    description: 'The best lemlist alternatives and competitors (Instantly, Smartlead, Woodpecker, Saleshandy) compared on price, send limits and trials, plus email-only.',
    date: '2026-12-10',
    type: 'alt',
    tools: ['lemlist', 'instantly', 'smartlead', 'woodpecker', 'saleshandy'],
  },
  {
    slug: 'woodpecker-alternatives-for-high-volume-sending',
    title: 'Best Woodpecker Alternatives for High-Volume Sending (2026)',
    description: 'Instantly, Smartlead and Saleshandy compared with Woodpecker at 100,000 to 500,000 emails a month: prices, per-1,000 cost and limits, from official pricing pages.',
    date: '2026-12-10',
    type: 'alt',
    tools: ['woodpecker', 'instantly', 'smartlead', 'saleshandy'],
  },
  {
    slug: 'apollo-alternatives-for-cold-email-outreach',
    title: 'Best Apollo Alternatives for Cold Email Outreach (2026)',
    description: 'Saleshandy, Snov.io, lemlist, Instantly, Smartlead and Woodpecker compared as Apollo alternatives for cold email: entry prices, sending limits, seats, lead data and trials, from official pricing pages.',
    date: '2026-12-11',
    type: 'alt',
    tools: ['apollo', 'saleshandy', 'snov', 'lemlist', 'instantly', 'smartlead', 'woodpecker'],
  },
  {
    slug: 'mailshake-alternatives-for-multichannel-outreach',
    title: 'Best Mailshake Alternatives for Multichannel Outreach (2026)',
    description: 'lemlist, Woodpecker and Snov.io compared with Mailshake for multichannel outreach (email, LinkedIn, calls): prices, channels, seats and trials, from official pricing pages.',
    date: '2026-12-11',
    type: 'alt',
    tools: ['mailshake', 'lemlist', 'woodpecker', 'snov', 'saleshandy', 'apollo'],
  },
  {
    slug: 'best-cold-email-software-for-real-estate-agents',
    title: 'Best Cold Email Software for Real Estate Agents (2026)',
    description: 'Woodpecker, Smartlead, Saleshandy, lemlist and Instantly ranked for real estate agents: local lists, small volume, follow-up and compliance, with prices from official pages.',
    date: '2026-12-14',
    type: 'guide',
    tools: ['woodpecker', 'smartlead', 'saleshandy', 'lemlist', 'instantly'],
  },
  {
    slug: 'best-cold-email-software-for-recruitment-agencies',
    title: 'Best Cold Email Software for Recruitment Agencies (2026)',
    description: 'lemlist, Woodpecker, Saleshandy, Smartlead, Instantly and Snov.io ranked for recruiters: candidate and client outreach, LinkedIn steps and team seats, from official pricing pages.',
    date: '2026-12-14',
    type: 'guide',
    tools: ['lemlist', 'woodpecker', 'saleshandy', 'smartlead', 'instantly', 'snov'],
  },
  {
    slug: 'best-cold-email-software-for-b2b-saas-startups',
    title: 'Best Cold Email Software for B2B SaaS Startups (2026)',
    description: 'lemlist, Saleshandy, Instantly, Smartlead and Woodpecker ranked for B2B SaaS startups: founder-led to SDR-led outbound, mailboxes, seats and CRM fit, from official pricing pages.',
    date: '2026-12-15',
    type: 'guide',
    tools: ['lemlist', 'saleshandy', 'instantly', 'smartlead', 'woodpecker'],
  },
  {
    slug: 'best-cold-email-software-for-solo-founders',
    title: 'Best Cold Email Software for Solo Founders (2026)',
    description: 'Woodpecker, Smartlead, Saleshandy, Instantly and lemlist ranked for solo founders: cheapest plan for a small list, free trials and minimal setup, from official pricing pages.',
    date: '2026-12-15',
    type: 'guide',
    tools: ['woodpecker', 'smartlead', 'saleshandy', 'instantly', 'lemlist'],
  },
  {
    slug: 'best-cold-email-software-for-marketing-agencies',
    title: 'Best Cold Email Software for Marketing Agencies (2026)',
    description: 'Smartlead, Saleshandy, Instantly, Woodpecker and lemlist ranked for marketing agencies: client workspaces, seats, mailboxes and per-client cost, from official pricing pages.',
    date: '2026-12-16',
    type: 'guide',
    tools: ['smartlead', 'saleshandy', 'instantly', 'woodpecker', 'lemlist'],
  },
  {
    slug: 'best-cold-email-software-for-financial-advisors',
    title: 'Best Cold Email Software for Financial Advisors (2026)',
    description: 'Woodpecker, lemlist, Saleshandy, Smartlead and Instantly ranked for financial advisors: low-volume personal outreach, CRM fit and compliance questions to ask, from official pricing pages.',
    date: '2026-12-16',
    type: 'guide',
    tools: ['woodpecker', 'lemlist', 'saleshandy', 'smartlead', 'instantly'],
  },
  {
    slug: 'best-cold-email-software-for-insurance-brokers',
    title: 'Best Cold Email Software for Insurance Brokers (2026)',
    description: 'Woodpecker, Saleshandy, lemlist, Smartlead and Instantly ranked for insurance brokers: low-volume prospecting, opt-out records and compliance questions to ask, from official pricing pages.',
    date: '2026-12-17',
    type: 'guide',
    tools: ['woodpecker', 'saleshandy', 'lemlist', 'smartlead', 'instantly'],
  },
  {
    slug: 'best-cold-email-software-for-commercial-cleaning-local-b2b-services',
    title: 'Best Cold Email Software for Commercial Cleaning & Local B2B Services (2026)',
    description: 'Woodpecker, Saleshandy, Smartlead, Mailshake and Apollo ranked for commercial cleaning and local B2B service businesses: small budgets, local prospecting, low volume and simple setup.',
    date: '2026-12-17',
    type: 'guide',
    tools: ['woodpecker', 'saleshandy', 'smartlead', 'mailshake', 'apollo'],
  },
  {
    slug: 'smartlead-pricing',
    title: 'Smartlead Pricing (2026): Every Plan, Add-on & What You’ll Actually Pay',
    description: 'Every Smartlead plan (Base, Pro, Unlimited Smart, Unlimited Prime), monthly and yearly prices, limits, add-ons and trial, from Smartlead’s official pricing page.',
    date: '2026-12-14',
    type: 'guide',
    tools: ['smartlead'],
  },
  {
    slug: 'lemlist-pricing',
    title: 'lemlist Pricing (2026): Every Plan, Add-on & What You’ll Actually Pay',
    description: 'lemlist Email, Multichannel and Enterprise plans: monthly and yearly prices, per-user pricing, add-ons and the 14-day trial, from lemlist’s official pricing page.',
    date: '2026-12-14',
    type: 'guide',
    tools: ['lemlist'],
  },
  {
    slug: 'saleshandy-pricing',
    title: 'Saleshandy Pricing (2026): Every Plan, Add-on & What You’ll Actually Pay',
    description: 'Saleshandy Starter, Pro and Scale: annual and monthly prices, seats, sending limits, lead credits, add-ons and the 7-day trial, from the official pricing page.',
    date: '2026-12-14',
    type: 'guide',
    tools: ['saleshandy'],
  },  {
    slug: 'woodpecker-pricing',
    title: 'Woodpecker Pricing Explained (2026): Every Plan, Add-on & What You’ll Actually Pay',
    description: 'Every Woodpecker Email tier (5,000 to 1,000,000 emails), Multichannel, LinkedIn and Scale: monthly and annual prices, the year-end 40% annual offer and the trial, from woodpecker.co.',
    date: '2026-12-15',
    type: 'guide',
    tools: ['woodpecker'],
  },

  {
    slug: 'tools/domain-warmup-calculator',
    title: 'Cold Email Sending Volume & Domain Warmup Calculator (Free)',
    description: 'Free calculator: enter your daily cold email volume and get the secondary domains, mailboxes and week-by-week warmup ramp you would need.',
    date: '2026-12-05',
    type: 'tool',
    tools: [],
  },
  {
    slug: 'tools/cold-email-roi-calculator',
    title: 'Cold Email Campaign ROI & Reply-Rate Calculator (Free)',
    description: 'Free calculator: turn list size, reply rate and close rate into expected replies, meetings, deals, pipeline value and ROI.',
    date: '2026-12-05',
    type: 'tool',
    tools: [],
  },
];

export const articlesOfType = (...types: ArticleType[]) =>
  LIVE_ARTICLES.filter((a) => types.includes(a.type)).sort((a, b) => b.date.localeCompare(a.date));

/**
 * 3–4 closely related LIVE pages: score = shared tools (10 each) + same type (3) + guide/review/vs/alt adjacency (1).
 * Never returns the page itself, tool pages, or anything not listed in LIVE_ARTICLES.
 */
export function relatedArticles(slug: string, type: ArticleType, tools: string[], max = 4): ArticleMeta[] {
  const scored = LIVE_ARTICLES
    .filter((a) => a.slug !== slug && a.type !== 'tool' && (a.type === 'platform') === (type === 'platform'))
    .map((a) => ({ a, score: a.tools.filter((t) => tools.includes(t)).length * 10 + (a.type === type ? 3 : 0) + 1 }))
    .sort((x, y) => y.score - x.score || y.a.date.localeCompare(x.a.date) || x.a.slug.localeCompare(y.a.slug));
  return scored.slice(0, max).map((s) => s.a);
}
