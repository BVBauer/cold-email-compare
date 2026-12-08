/**
 * Single-product review data. One entry = one page at /reviews/<slug>/ (rendered by src/layouts/ReviewLayout.astro
 * through src/pages/reviews/[slug].astro). See docs/REVIEW_TEMPLATE.md for the field guide and publish checklist.
 *
 * RULES (do not break these):
 *  - Every number comes from the vendor's official pages (read on `checked`) or from src/data/tools.ts. Never invent figures.
 *  - No star rating, score, aggregateRating or review count unless a real basis exists. There is none today, so none is rendered.
 *  - `testing` must say honestly what we did and did not do (we have not run campaigns on these tools).
 *  - status 'draft' = rendered with <meta robots noindex> and excluded from the sitemap. To publish: set status 'live',
 *    add the page to LIVE_ARTICLES in src/data/articles.ts (type 'review'), add it to public/llms.txt, run npm run indexnow.
 */
export interface ReviewFeature { name: string; detail: string }
export interface ReviewSource { label: string; url: string }

export interface ReviewEntry {
  slug: string;                 // URL: /reviews/<slug>/
  toolId: string;               // id in src/data/tools.ts (or src/data/sellerPlatforms.ts)
  status: 'draft' | 'live';
  title: string;                // <h1>; format "<Product> Review: Honest Pros, Cons & Real Pricing (2026)"
  description: string;
  datePublished: string;        // ISO date
  dateModified: string;         // ISO date
  checked: string;              // ISO date the vendor pages were last read (shown next to every price)
  verdict: {
    summary: string;            // 2–3 sentences, plain words, no rating
    bestFor: string[];
    lessIdealFor: string[];
  };
  whoItsFor: { heading: string; text: string }[];
  features: ReviewFeature[];
  pros: string[];
  cons: string[];
  pricingNotes?: string[];      // extra pricing caveats beyond the plan table (add-ons, promos, unconfirmed items)
  testing: string;              // honest statement of what we did and did not do
  faqs: { q: string; a: string }[];
  sources: ReviewSource[];
}

export const REVIEWS: ReviewEntry[] = [
  {
    slug: 'smartlead',
    toolId: 'smartlead',
    status: 'draft',
    title: 'Smartlead Review: Honest Pros, Cons & Real Pricing (2026)',
    description: 'Smartlead plans, prices, send limits, add-ons, pros and cons, read from Smartlead’s official pricing page on December 8, 2026, with alternatives and our published comparisons.',
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    checked: '2026-12-08',
    verdict: {
      summary: 'Smartlead is a cold email platform priced by send volume rather than by mailbox: every plan lists unlimited email accounts, with the entry plan at $39 a month ($32 a month billed yearly). The headline price leaves out lead data and a few other add-ons, so the real monthly cost depends on what you bolt on. We have not run campaigns on it, so this verdict is based on its published plans and features, not on deliverability testing.',
      bestFor: [
        'Teams that bring their own prospect lists and mainly need sending volume, mailbox rotation and warmup',
        'Agencies running outreach for several clients (client workspaces from the Pro plan)',
        'Buyers who want a free trial with no card and no lock-in contract before committing',
      ],
      lessIdealFor: [
        'Teams that want a lead database included at the entry price (verified prospect emails are an add-on on Base and Pro)',
        'Teams that want LinkedIn or multichannel steps built into sequences (the pages we read describe an email-focused product; calling is a separate add-on)',
      ],
    },
    whoItsFor: [
      { heading: 'Small teams and solo operators', text: 'Base is $39 a month ($32 billed yearly) for 2,000 contacts and 6,000 email sends a month, with unlimited email accounts. That is a low entry price, but 6,000 sends a month is the ceiling, and verified prospect emails are extra.' },
      { heading: 'Agencies', text: 'Client workspaces start with the Pro plan ($94 a month, $78 billed yearly) at $29 per client workspace per month, and Unlimited Prime ($379 a month, $315 billed yearly) includes 3. Whitelabeling lets you brand the platform as your own.' },
      { heading: 'High-volume senders', text: 'Unlimited Smart ($174 a month, $144 billed yearly) lists 150,000 email sends a month and Unlimited Prime lists 500,000, both with unlimited contacts.' },
    ],
    features: [
      { name: 'Unlimited email accounts', detail: 'Smartlead says all plans include unlimited email accounts at no extra cost, so you are not billed per mailbox.' },
      { name: 'Email rotation', detail: 'Smartlead says it automatically rotates sending across all mailboxes connected to a campaign to spread volume.' },
      { name: 'Warmup and master inbox', detail: 'Smartlead describes the platform as having built-in warmup and a master inbox.' },
      { name: 'Client workspaces and whitelabeling', detail: '$29 per client workspace per month from Pro; 3 included on Unlimited Prime.' },
      { name: 'Verified prospect emails', detail: 'Monthly allowances of 2,000 (Base), 30,000 (Pro), 50,000 (Unlimited Smart) and 170,000 (Unlimited Prime). The pricing page shows an add-on price of $59 a month for Base and Pro and lists them as included on Smart and Prime.' },
      { name: 'Email verification', detail: 'A separate add-on; verification credits can be bought one time or monthly.' },
      { name: 'SmartSenders (mailbox marketplace)', detail: 'Buy Google, Outlook or SMTP mailboxes in the app. Listed from $3.99 to $9 per mailbox per month, plus domains at $13 to $19 per domain per year, depending on provider.' },
      { name: 'SmartDelivery (placement testing)', detail: 'Add-on plans at $49 (Growth), $174 (Pro) and $599 (Expert) a month; Growth lists 120 campaign sequence tests.' },
      { name: 'SmartServers', detail: 'Dedicated servers with a dedicated IP at $39 per server per month; 3 are included on Unlimited Prime.' },
      { name: 'SmartServices', detail: 'A managed outbound service (Growth 50,000 emails a month, Scale 100,000). Prices are not listed; the page says to book a strategy call.' },
    ],
    pros: [
      'Lowest monthly list price among the five cold email tools we track at the entry level ($39 a month), tied with Woodpecker.',
      'Unlimited email accounts on every plan, with no per-mailbox fee from Smartlead.',
      'Client workspaces from Pro ($29 per client per month) and 3 included on Unlimited Prime.',
      'Free trial with no card required and no lock-in contract, per Smartlead’s pricing page.',
    ],
    cons: [
      'Verified prospect emails are a paid add-on on Base and Pro, so lead data is not part of the $39 entry price.',
      'Pricing steps up sharply from Pro ($94) to Unlimited Smart ($174).',
      'Base is capped at 2,000 contacts and 6,000 email sends a month.',
      'Mailboxes bought through SmartSenders, placement testing (SmartDelivery) and dedicated servers (SmartServers) are billed separately, so total cost can exceed the plan price.',
      'The pages we read describe an email-focused product; calling is a separate add-on (SmartDialer).',
    ],
    pricingNotes: [
      'Plan prices, send limits, contact limits and verified-email allowances were read on Smartlead’s official pricing page on December 8, 2026 and matched the figures we recorded on December 6 and 7.',
      'Annual billing is listed at 17% off. Smartlead says all plans include a free trial with no card required, and the page shows 50% off the first month on any plan.',
      'We could not verify which plans include CRM access, API access or webhooks from the text of the page, so we do not list them.',
    ],
    testing: 'We have not run campaigns on Smartlead or tested its deliverability. This review reads its published plans, limits and features from its own pricing page and compares them with the other tools we track. When a figure is unclear we say so instead of guessing.',
    faqs: [
      { q: 'How much does Smartlead cost?', a: 'Smartlead lists four plans: Base at $39 a month, Pro at $94, Unlimited Smart at $174 and Unlimited Prime at $379. Billed annually they are listed at $32, $78, $144 and $315 per month. We read these on December 8, 2026; confirm on Smartlead’s pricing page before buying.' },
      { q: 'Does Smartlead charge per mailbox?', a: 'Smartlead says all plans include unlimited email accounts at no extra cost. If you buy mailboxes through its SmartSenders marketplace they are billed separately, from $3.99 to $9 per mailbox per month depending on provider.' },
      { q: 'Does Smartlead include a lead database?', a: 'Verified prospect emails are included on Unlimited Smart (50,000 a month) and Unlimited Prime (170,000 a month). On Base (2,000) and Pro (30,000) the pricing page shows them as an add-on at $59 a month.' },
      { q: 'Is there a Smartlead free trial?', a: 'Smartlead’s pricing FAQ says all plans come with a free trial and no credit card is required, and the page also shows 50% off the first month on any plan.' },
      { q: 'Is Smartlead good for agencies?', a: 'Smartlead sells client workspaces at $29 per client per month from the Pro plan, with 3 included on Unlimited Prime, and says whitelabeling lets agencies brand the platform as their own. We have not tested agency workflows ourselves.' },
      { q: 'Is there a long-term contract?', a: 'No. Smartlead says it offers monthly and annual plans with no lock-in contracts and that you can cancel anytime.' },
      { q: 'Do you earn a commission if I sign up through your link?', a: 'Yes. We use a Smartlead referral link, so we may earn a commission if you buy through it, at no extra cost to you. Commissions do not change the prices, limits or verdict we publish.' },
    ],
    sources: [
      { label: 'Smartlead pricing', url: 'https://www.smartlead.ai/pricing' },
    ],
  },
];

export const reviewBySlug = (slug: string) => REVIEWS.find((r) => r.slug === slug);
