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
import type { Verdict } from '../components/QuickVerdict.astro';

export interface ReviewFeature { name: string; detail: string }
export interface ReviewSource { label: string; url: string }

export interface ReviewEntry {
  slug: string;                 // URL: /reviews/<slug>/
  toolId: string;               // id in src/data/tools.ts (or src/data/sellerPlatforms.ts)
  status: 'draft' | 'live';
  title: string;
  seoTitle?: string;
  quickFacts?: { label: string; value: string }[];                // <h1>; format "<Product> Review: Honest Pros, Cons & Real Pricing (2026)"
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
  // Optional (added 2026-12-12; entries without them render exactly as before):
  quickVerdict?: Verdict;       // Quick Verdict box near the top (Best Overall / Best Free-Starter Value / Best for Teams); tool: null = no honest pick
  compareWith?: string[];       // other tool ids for the side-by-side table (all figures pulled from src/data/tools.ts)
}

export const REVIEWS: ReviewEntry[] = [
  {
    slug: 'smartlead',
    toolId: 'smartlead',
    status: 'live',
    title: 'Smartlead AI Review (2027): From $39/mo, Pros & Cons',
    seoTitle: 'Smartlead AI Review (2027): From $39/mo, Pros & Cons',
    description: 'Smartlead AI review: unlimited email accounts from $39/mo ($32 yearly), plus add-on costs and pros and cons. Pricing checked Dec 2026.',
    datePublished: '2026-12-08',
    dateModified: '2026-12-30',
    checked: '2026-12-30',
    verdict: {
      summary: 'Smartlead AI is our pick for teams that already have prospect lists and need to send from many mailboxes: it is priced by send volume rather than by mailbox, and every plan lists unlimited email accounts, with the entry plan at $39 a month ($32 a month billed yearly). The headline price leaves out lead data and a few other add-ons, so the real monthly cost depends on what you bolt on. We have not run campaigns on it, so this verdict is based on its published plans and features, not on deliverability testing.',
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
      { name: 'AI assistant', detail: 'Smartlead describes SmartAssistant as a personal cold email AI assistant to set up, run, and fix outreach. We have not tested it.' },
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
      'Entry plan costs $39 a month ($32 a month billed yearly), matching Woodpecker’s monthly entry price.',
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
      'All four plans were re-checked on Smartlead’s official pricing page on December 30, 2026: monthly and yearly prices, send limits, contact limits and verified-email allowances were unchanged.',
      'Annual billing is listed at 17% off. Smartlead says all plans include a free trial with no card required (no trial length is stated), and the page showed 50% off the first month on any plan on December 30, 2026.',
      'Budget for add-ons: whitelabel client workspaces are $29 per client per month from Pro, and SmartServers are $39 per server per month.',
      'We could not verify which plans include CRM access, API access or webhooks from the text of the page, so we do not list them.',
    ],
    testing: 'We have not run campaigns on Smartlead or tested its deliverability. This review reads its published plans, limits and features from its own pricing page and compares them with the other tools we track. When a figure is unclear we say so instead of guessing.',
    faqs: [
      { q: 'How much does Smartlead cost?', a: 'Smartlead lists four plans: Base at $39 a month, Pro at $94, Unlimited Smart at $174 and Unlimited Prime at $379. Billed annually they are listed at $32, $78, $144 and $315 per month. We read these on December 30, 2026; confirm on Smartlead’s pricing page before buying.' },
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
  {
    slug: 'woodpecker',
    toolId: 'woodpecker',
    status: 'live',
    title: 'Woodpecker Review: Honest Pros, Cons & Real Pricing (2026)',
    seoTitle: 'Woodpecker.co Review (Dec 2026): $39/mo Pricing, Pros & Cons',
    description: 'Honest Woodpecker.co review (Dec 2026): $39/mo for 5,000 emails ($23.33/mo yearly), unlimited accounts & seats, 14-day free trial, LinkedIn add-on & pros/cons.',
    datePublished: '2026-12-12',
    dateModified: '2026-12-21',
    quickFacts: [
      { label: 'Starting price', value: '$39/mo monthly ($23.33/mo yearly with 40% Year-End Offer)' },
      { label: 'Accounts & seats', value: 'Unlimited email accounts and unlimited team members on every Email plan' },
      { label: 'Send volume tiers', value: '5,000 to 1,000,000 emails/mo (6 tiers)' },
      { label: 'Multichannel / LinkedIn', value: 'From $68/mo (5,000 emails + 1 LinkedIn) or $49/mo LinkedIn-only' },
      { label: 'Free trial', value: '14 days or 500 cold emails, no credit card required' },
    ],
    checked: '2026-12-12',
    verdict: {
      summary: 'Woodpecker prices cold email by monthly send volume and includes unlimited email accounts and unlimited team members on its Email plans, starting at $39 a month for 5,000 emails. Billed annually the same tier is $23.33 a month, but that is a time-limited Year-End Offer (40% off annual plans; the regular annual price was $26). We have not run campaigns on it, so this verdict rests on its published plans and limits, not on deliverability testing.',
      bestFor: [
        'Small teams and agencies that want to add teammates and mailboxes without per-seat or per-mailbox fees',
        'Senders who want a price that scales with email volume (six tiers from 5,000 to 1,000,000 emails a month)',
        'Teams that want email and LinkedIn steps in one campaign (Multichannel, from $68 a month)',
      ],
      lessIdealFor: [
        'Teams that need a large lead database in the plan price (the 5,000-email tier includes 100 Lead Finder credits)',
        'Buyers who need the lowest monthly-billed price at 100,000 emails a month (by our arithmetic Saleshandy Pro, Smartlead Pro and Instantly Hypergrowth list lower monthly prices around that volume)',
        'Anyone running many mailboxes on the entry tier who expects unlimited warm-up (3 warm-ups are included on the 5,000-email tier)',
      ],
    },
    quickVerdict: {
      overall: { tool: 'woodpecker', reason: 'Unlimited email accounts and team members on every Email plan, volume-based pricing from $39/mo for 5,000 emails, and email + LinkedIn in one campaign from $68/mo.' },
      starter: { tool: 'woodpecker', reason: 'No free plan, but a 14-day trial with no card (or 500 cold emails, whichever comes first). $23.33/mo billed yearly is the lowest paid yearly entry price we track, while the time-limited Year-End Offer lasts.' },
      teams: { tool: 'woodpecker', reason: 'Unlimited team members on every Email plan, so adding a colleague does not change the price. Saleshandy Starter is a single seat and its Pro plan covers 10 users at $99/mo.' },
    },
    compareWith: ['smartlead', 'saleshandy', 'instantly', 'lemlist'],
    whoItsFor: [
      { heading: 'Small teams that share one account', text: 'The 5,000-email tier is $39 a month ($23.33 billed yearly under the Year-End Offer) and lists unlimited team members, unlimited email accounts and unlimited contacts storage. Per-seat tools charge more as you add people; Woodpecker does not on these plans.' },
      { heading: 'Growing senders', text: 'The Email plan steps up by volume: 50,000 emails for $79, 100,000 for $119, 250,000 for $219, 500,000 for $499 and 1,000,000 for $999 a month (billed monthly). Warm-ups and Lead Finder credits rise with each tier, from 3 warm-ups and 100 credits to 95 and 1,200.' },
      { heading: 'Teams adding LinkedIn', text: 'Multichannel puts email and LinkedIn in one campaign with 1 LinkedIn account, from $68 a month for 5,000 emails ($52.33 billed yearly under the offer). A LinkedIn-only plan is $29 a month for 1 LinkedIn account.' },
    ],
    features: [
      { name: 'Unlimited email accounts and team members', detail: 'Listed on every Email and Multichannel tier, alongside unlimited contacts storage.' },
      { name: 'Warm-ups by tier', detail: '3 warm-ups on the 5,000-email tier, 10 on 50,000, 15 on 100,000, 30 on 250,000, 65 on 500,000 and 95 on 1,000,000.' },
      { name: 'Lead Finder credits', detail: '100 on the 5,000-email tier up to 1,200 on the 1,000,000-email tier; the LinkedIn plan also lists 100.' },
      { name: 'Email verification', detail: 'Unlimited email verification is listed on the Email plan.' },
      { name: 'Multichannel (email + LinkedIn)', detail: 'Email and LinkedIn steps in one campaign with 1 LinkedIn account, on the same email-volume tiers ($68 to $1,028 a month billed monthly).' },
      { name: 'LinkedIn plan', detail: '$29 a month for 1 LinkedIn account: up to 250 direct messages a day, 50 InMails a month, 30 connection requests a day and 500 profile visits a day. No email sending is listed on this plan.' },
      { name: 'Scale', detail: 'Custom pricing (book a call) for higher email or LinkedIn limits.' },
      { name: 'Outbound workshops', detail: '$2,000 one-time for 4 two-hour sessions; each extra session is $500.' },
    ],
    pros: [
      'Unlimited team members and email accounts on every Email plan, so cost does not grow with seats or mailboxes.',
      '$39 a month entry price, tied with Smartlead for the lowest monthly price among the five cold email tools we re-checked on December 12, 2026.',
      '14-day free trial with all features and no credit card required (14 days or 500 cold emails, whichever comes first).',
      'Email and LinkedIn in one campaign from $68 a month, without a separate LinkedIn tool.',
      'Six clear email-volume tiers from 5,000 to 1,000,000 emails a month, with monthly and annual prices published.',
    ],
    cons: [
      'The low annual prices are a time-limited Year-End Offer (40% off annual plans) with no end date stated; the regular annual price for the entry tier was $26 a month.',
      'Warm-ups are capped by tier (3 on the 5,000-email tier) even though email accounts are unlimited.',
      'Lead data is light at the entry level: 100 Lead Finder credits on the 5,000-email tier, versus 1,500 lead credits on Saleshandy Starter.',
      'Multichannel includes 1 LinkedIn account; we did not see more accounts priced on the plan card.',
      'Add-on prices were not clear on the page on December 12, 2026 (they showed $0), and the LinkedIn plan’s annual price was not confirmed.',
    ],
    pricingNotes: [
      'All six Email tiers and all six Multichannel tiers (monthly and annual) and the $29 LinkedIn plan were read on Woodpecker’s official pricing page on December 12, 2026 and matched the figures we recorded on December 7 to 10.',
      'Time-limited: the page shows a “Year-End Offer: 40% off annual plans”. The annual (yearly) prices in the table are offer prices; the offer end date is not stated and it may end without notice. Monthly prices are not part of the offer.',
      'Unconfirmed: add-ons (Lead Finder, warm-up/emails/domains, integrations, Agency Panel) all showed $0 on the page, which we could not interpret, and the LinkedIn plan’s annual price was not captured. Check both on Woodpecker’s page before buying.',
    ],
    testing: 'We have not run campaigns on Woodpecker or tested its deliverability. This review reads its published plans, limits and features from its own pricing page (checked December 12, 2026) and compares them with the other tools we track. When a figure is unclear we say so instead of guessing.',
    faqs: [
      { q: 'How much does Woodpecker cost?', a: 'The Email plan is priced by monthly send volume: $39 a month for 5,000 emails, $79 for 50,000, $119 for 100,000, $219 for 250,000, $499 for 500,000 and $999 for 1,000,000, billed monthly. Multichannel (email + LinkedIn) runs from $68 to $1,028 a month, the LinkedIn plan is $29 a month and Scale is custom. We read these on December 12, 2026.' },
      { q: 'Is Woodpecker’s 40% off annual offer permanent?', a: 'No. Woodpecker labels it a Year-End Offer (40% off annual plans). Under the offer the 5,000-email tier is $23.33 a month billed annually; the regular annual price was $26 a month. No end date is stated, so confirm the price on Woodpecker’s page before you buy.' },
      { q: 'Does Woodpecker have a free trial?', a: 'Yes. Woodpecker lists a 14-day free trial with all features and no credit card required. Its pricing FAQ says the trial ends after 14 days or 500 cold emails, whichever comes first, and that the trial can be extended via chat.' },
      { q: 'Does Woodpecker charge per user or per mailbox?', a: 'Not on the Email and Multichannel plans: they list unlimited team members and unlimited email accounts. The price depends on monthly email volume instead. Warm-ups are capped per tier, starting at 3.' },
      { q: 'Can Woodpecker do LinkedIn outreach?', a: 'Yes. The Multichannel plan combines email and LinkedIn in one campaign with 1 LinkedIn account (from $68 a month), and a LinkedIn-only plan is $29 a month with up to 250 direct messages and 30 connection requests a day.' },
      { q: 'Does Woodpecker include lead data?', a: 'It includes Lead Finder credits: 100 on the 5,000-email tier, rising to 1,200 on the 1,000,000-email tier. If you need more lead data in the plan price, Saleshandy Starter lists 1,500 lead credits a month.' },
      { q: 'Do you earn a commission if I sign up through your link?', a: 'Yes. We use a Woodpecker referral link, so we may earn a commission if you buy through it, at no extra cost to you. Commissions do not change the prices, limits or verdict we publish.' },
    ],
    sources: [
      { label: 'Woodpecker pricing', url: 'https://woodpecker.co/pricing/' },
    ],
  },
  {
    slug: 'saleshandy',
    toolId: 'saleshandy',
    status: 'live',
    title: 'Saleshandy Review (2027): From $41/mo, Pros & Cons',
    seoTitle: 'Saleshandy Review (2027): From $41/mo, Pros & Cons',
    description: 'Saleshandy review: lead data and cold email from $41/mo ($34 yearly), with pros and cons for solo senders and teams. Pricing checked Dec 2026.',
    datePublished: '2026-12-12',
    dateModified: '2026-12-30',
    checked: '2026-12-30',
    verdict: {
      summary: 'Saleshandy is our pick for buyers who want a B2B lead finder bundled with cold email sending: Starter is $41 a month ($34 a month billed annually) for 6,000 emails, 2,000 active prospects and 1,500 lead credits a month, with unlimited email accounts. The catch is seats: Starter is a single user, and a team of ten needs Pro at $99 a month. We have not run campaigns on it, so this verdict rests on its published plans and limits, not on deliverability testing.',
      bestFor: [
        'Solo senders and small teams that want lead data and sending in one plan',
        'Teams that connect many mailboxes (unlimited email accounts; sender rotation up to 10, 100 or 1,000 accounts by plan)',
        'Agencies on the Scale plan, which lists unlimited clients and no seat limit',
      ],
      lessIdealFor: [
        'Teams of two or more on a tight budget (Starter is 1 user; Pro is $99 a month for 10 users)',
        'Buyers who want a long trial (7 days; the pricing FAQ says up to 100 emails can be sent during the trial)',
        'Sending-only teams that do not need lead credits (Woodpecker and Smartlead start at $39 a month)',
      ],
    },
    quickVerdict: {
      overall: { tool: 'saleshandy', reason: 'Lead data and sending in one plan: Starter is $41/mo ($34 billed yearly) with 6,000 emails, 1,500 lead credits a month and unlimited email accounts.' },
      starter: { tool: 'saleshandy', reason: 'No free plan, but a 7-day free trial. Starter costs $2 more per month than Woodpecker or Smartlead and adds 1,500 lead credits. If you only need sending, Woodpecker’s time-limited $23.33/mo yearly price is cheaper.' },
      teams: { tool: 'saleshandy', reason: 'Pro covers 10 users with 30,000 active prospects, 100,000 emails and 4,000 lead credits for $99/mo ($76 billed yearly); Scale removes the seat limit. Woodpecker lists unlimited team members if you do not need lead credits.' },
    },
    compareWith: ['woodpecker', 'smartlead', 'instantly', 'lemlist'],
    whoItsFor: [
      { heading: 'Solo senders', text: 'Starter is $41 a month ($34 billed annually, $408 a year) for 1 user, 2,000 active prospects, 6,000 emails a month, 1,500 lead credits a month and sender rotation across up to 10 email accounts.' },
      { heading: 'Small sales teams', text: 'Pro is $99 a month ($76 billed annually, $912 a year) for 10 users, 30,000 active prospects, 100,000 emails a month, 4,000 lead credits and rotation across up to 100 email accounts.' },
      { heading: 'Agencies and larger teams', text: 'Scale is $189 a month ($149 billed annually, $1,788 a year) with unlimited users, unlimited clients, unlimited active prospects, 200,000 emails a month, 8,000 lead credits and rotation across up to 1,000 accounts. Enterprise is custom and lists SSO and whitelabel.' },
    ],
    features: [
      { name: 'Lead finder', detail: 'Saleshandy lists an 852M+ contact database, with 1,500 (Starter), 4,000 (Pro) or 8,000 (Scale) lead credits a month.' },
      { name: 'Unlimited email accounts', detail: 'All plans list unlimited connected email accounts and unlimited prospect storage; sender rotation is capped at 10, 100 or 1,000 accounts by plan.' },
      { name: 'Sequences and unified inbox', detail: 'Starter lists unlimited sequences and a unified inbox.' },
      { name: 'Multichannel steps', detail: 'Saleshandy lists email, calls, LinkedIn, WhatsApp and manual tasks. We did not confirm which plan includes which channel.' },
      { name: 'Clients', detail: 'Scale lists unlimited clients for agencies.' },
      { name: 'Email Infrastructure add-on', detail: 'Mailboxes at $2.99, $3.49 or $3.99 per mailbox per month depending on the commitment, plus domains at $14 a year.' },
    ],
    pros: [
      'Lead credits included in every paid plan (1,500 a month on the $41 Starter), so lead data is not a separate subscription.',
      'Unlimited email accounts on all plans, with sender rotation up to 1,000 accounts on Scale.',
      'Annual and monthly prices are both shown on each plan card, with yearly totals ($408, $912, $1,788).',
      'Scale lists unlimited users and unlimited clients, which suits agencies.',
      'A 7-day free trial on each plan, with no credit card required.',
    ],
    cons: [
      'Starter is a single seat; a second user means moving to Pro at $99 a month.',
      'The trial is short: 7 days, and the pricing FAQ says up to 100 emails can be sent during it.',
      'Big step from Starter ($41) to Pro ($99) on monthly billing.',
      'Email volume is capped: Starter lists 6,000 emails a month, Pro 100,000 and Scale 200,000, with higher volumes also listed for Scale.',
      'Mailboxes bought through the Email Infrastructure add-on are billed on top of the plan.',
    ],
    pricingNotes: [
      'All three plans (annual and monthly-billed prices), active prospects, emails per month, users, sender rotation and lead credits were re-checked on Saleshandy’s official pricing page on December 30, 2026 and were unchanged.',
      'Annual plans are billed upfront: Starter $408 a year, Pro $912 a year and Scale $1,788 a year. The page shows annual and monthly-billed prices side by side.',
      'On December 30, 2026 the page showed a Christmas offer banner: up to 40% off annual plans with code EOY26, ending December 31. We did not apply the code, so the prices above are the listed prices; confirm any discount at checkout.',
      'Saleshandy lists a 7-day free trial with no credit card required; its pricing FAQ limits the trial to 100 emails.',
    ],
    testing: 'We have not run campaigns on Saleshandy or tested its deliverability. This review reads its published plans, limits and features from its own pricing page (checked December 30, 2026) and compares them with the other tools we track. When a figure is unclear we say so instead of guessing.',
    faqs: [
      { q: 'How much does Saleshandy cost?', a: 'Starter is $41 a month billed monthly or $34 a month billed annually ($408 a year), Pro is $99 or $76 ($912 a year), and Scale is $189 or $149 ($1,788 a year). Enterprise is custom. We read these on December 30, 2026.' },
      { q: 'Does Saleshandy have a free trial?', a: 'Yes. Saleshandy shows a 7-day free trial on each plan and says no credit card is required; its pricing FAQ says no more than 100 emails can be sent during the trial.' },
      { q: 'How many users does each Saleshandy plan include?', a: 'Starter is 1 user, Pro is 10 users and Scale has no seat limit.' },
      { q: 'Does Saleshandy include lead data?', a: 'Yes. Saleshandy lists an 852M+ contact database, with 1,500 lead credits a month on Starter, 4,000 on Pro and 8,000 on Scale.' },
      { q: 'How many emails can I send with Saleshandy?', a: 'The plan comparison lists 6,000 emails a month on Starter, 100,000 on Pro and 200,000 on Scale. Email accounts are unlimited, and sender rotation is capped at 10, 100 or 1,000 accounts by plan.' },
      { q: 'Do you earn a commission if I sign up through your link?', a: 'Yes. We use a Saleshandy referral link, so we may earn a commission if you buy through it, at no extra cost to you. Commissions do not change the prices, limits or verdict we publish.' },
    ],
    sources: [
      { label: 'Saleshandy pricing', url: 'https://www.saleshandy.com/pricing' },
    ],
  },
  {
    slug: 'lemlist',
    toolId: 'lemlist',
    status: 'live',
    title: 'lemlist Review: Honest Pros, Cons & Real Pricing (2026)',
    description: 'lemlist review: Email and Multichannel plan prices, billing options, lead data, LinkedIn steps, add-ons and trial, from lemlist’s official pricing page.',
    datePublished: '2026-12-13',
    dateModified: '2026-12-13',
    checked: '2026-12-13',
    verdict: {
      summary: 'lemlist is a multichannel outreach tool: its Email plan is $69 a month ($55 a month billed yearly) for 50,000 emails a month with unlimited users and senders and a 650M+ lead database, and its Multichannel plan ($109 a month for 1 user) adds LinkedIn, SMS and calls to the same sequence. It costs more at entry than the email-only tools we track, so it makes most sense when you will use the lead data or the extra channels. We have not run campaigns on it, so this verdict rests on its published plans and features, not on deliverability testing.',
      bestFor: [
        'Sales teams that want email, LinkedIn, SMS and calls in one sequence (Multichannel plan)',
        'Teams that want a lead database and email/phone finder in the plan price (650M+ leads listed on the Email plan)',
        'Teams that want several users on one plan (the Email plan lists unlimited users and email senders)',
      ],
      lessIdealFor: [
        'Budget email-only senders (Smartlead and Woodpecker start at $39 a month billed monthly, versus $69 for lemlist Email)',
        'Large teams on Multichannel, which is priced by the number of users ($109 a month is the 1-user price)',
        'Buyers who want calling minutes included below Enterprise (200 calling minutes per user per month are listed on Enterprise)',
      ],
    },
    quickVerdict: {
      overall: { tool: 'lemlist', reason: 'For multichannel outreach in one tool: Multichannel ($109/mo, $87 billed yearly, 1 user) puts email, LinkedIn, SMS and calls in one sequence, on top of a 650M+ lead database.' },
      starter: { tool: 'woodpecker', reason: 'lemlist has no free plan and its Email plan starts at $69/mo. If you mainly need sending, Woodpecker starts at $39/mo with a 14-day, no-card trial (or 500 cold emails, whichever comes first).' },
      teams: { tool: 'lemlist', reason: 'The Email plan ($69/mo, $55 billed yearly) lists unlimited users and email senders, so a team can share one plan without per-seat fees. Multichannel is priced per user.' },
    },
    compareWith: ['instantly', 'smartlead', 'woodpecker', 'saleshandy'],
    whoItsFor: [
      { heading: 'Teams that run email-only sequences with lead data', text: 'The Email plan is $69 a month billed monthly, $62 billed quarterly or $55 billed yearly. It lists 50,000 emails a month, unlimited users and email senders, an email and phone number finder, a 650M+ leads database, email warm-up with a deliverability hub, and CRM integrations and API.' },
      { heading: 'Sales teams adding LinkedIn, SMS and calls', text: 'Multichannel is $109 a month billed monthly, $99 quarterly or $87 yearly for 1 user. It lists everything in Email plus 5 senders per user, unlimited emails and messages, LinkedIn and SMS automation, and calls and VoIP integrations. lemlist says the price depends on the number of users.' },
      { heading: 'Larger organisations', text: 'Enterprise is custom-priced and lists 5+ senders per user, unlimited emails and messages, 200 calling minutes per user per month, SSO/SAML, custom roles and a dedicated account manager.' },
    ],
    features: [
      { name: 'Lead database and finder', detail: 'The Email plan lists a 650M+ leads database and an email and phone number finder.' },
      { name: 'Multichannel sequences', detail: 'LinkedIn and SMS automation plus calls and VoIP integrations on the Multichannel plan; WhatsApp is listed as an add-on.' },
      { name: 'Unlimited users and senders (Email plan)', detail: 'The Email plan lists unlimited users and email senders. Multichannel lists 5 senders per user and is priced by number of users.' },
      { name: 'Warm-up and deliverability hub', detail: 'Email warm-up and a deliverability hub are listed on the Email plan.' },
      { name: 'CRM integrations and API', detail: 'Listed on the Email plan.' },
      { name: 'Data enrichment add-on', detail: '$20 a month billed monthly, $18 quarterly or $16 yearly for 2,000 credits.' },
      { name: 'Buying intent signals add-on', detail: 'Seen on December 8, 2026 at $29 a month billed monthly, $23 quarterly or $21 yearly for 100 signals a month (not re-read on December 13).' },
    ],
    pros: [
      'Email, LinkedIn, SMS and calls in one sequence on the Multichannel plan, without a separate LinkedIn tool.',
      'A 650M+ lead database and email/phone finder are listed on the Email plan, not sold as a separate subscription.',
      'Unlimited users and email senders on the Email plan.',
      'Three billing options (monthly, quarterly at 10% off, yearly at 20% off), with all prices published.',
      'A free trial (shown as “Start free trial” buttons; see the trial note under pricing).',
    ],
    cons: [
      'Highest entry price among the five cold email tools we re-checked on December 13, 2026: $69 a month for Email versus $39 for Smartlead and Woodpecker.',
      'Multichannel is priced per user, so cost grows with team size ($109 a month is the 1-user price).',
      'Calling minutes (200 per user per month) are listed on Enterprise only; Multichannel lists calls and VoIP integrations.',
      'Data enrichment credits and buying intent signals are paid add-ons.',
      'Whether the free trial needs a card is not stated on the pricing page, and the 14-day length was not shown in the page text on December 13.',
    ],
    pricingNotes: [
      'Email ($69 monthly / $62 quarterly / $55 yearly) and Multichannel ($109 monthly / $87 yearly) were read on lemlist’s official pricing page on December 13, 2026 and matched the figures we recorded on December 6 to 12. The Multichannel quarterly price ($99) was last read on December 12 and was not re-read on December 13.',
      'Free trial: on December 13, 2026 the page showed “Start free trial” buttons without a trial length in the text. A 14-day trial (Multichannel features except in-app calls, plus 200 credits) was shown on earlier checks, most recently December 12. Whether a card is required is not stated (verify before signing up).',
      'Multichannel prices are for 1 user; the page sets the user count with a selector.',
      'No promo banner was seen on December 13, 2026.',
    ],
    testing: 'We have not run campaigns on lemlist or tested its deliverability or LinkedIn automation. This review reads its published plans, limits and features from its own pricing page (checked December 13, 2026) and compares them with the other tools we track. When a figure is unclear we say so instead of guessing.',
    faqs: [
      { q: 'How much does lemlist cost?', a: 'The Email plan is $69 a month billed monthly, $62 billed quarterly or $55 billed yearly. Multichannel is $109 a month billed monthly, $99 quarterly or $87 yearly for 1 user. Enterprise is custom. We read the Email prices and the Multichannel monthly and yearly prices on December 13, 2026; the Multichannel quarterly price was last read on December 12.' },
      { q: 'Does lemlist have a free trial?', a: 'Yes, the pricing page shows “Start free trial” buttons. Earlier checks (most recently December 12, 2026) showed a 14-day trial with Multichannel features except in-app calls, plus 200 credits; the trial length was not in the page text on December 13. The page does not say whether a card is required.' },
      { q: 'Is lemlist priced per user?', a: 'The Email plan lists unlimited users and email senders. Multichannel is priced by the number of users; $109 a month is the 1-user price, with 5 senders per user.' },
      { q: 'Does lemlist include lead data?', a: 'Yes. The Email plan lists a 650M+ leads database and an email and phone number finder. A data enrichment add-on adds 2,000 credits for $20 a month billed monthly, $18 quarterly or $16 yearly.' },
      { q: 'Can lemlist do LinkedIn outreach?', a: 'Yes, on the Multichannel plan, which lists LinkedIn and SMS automation plus calls and VoIP integrations. The Email plan is email-only.' },
      { q: 'Is lemlist cheaper than Instantly?', a: 'Not at entry: lemlist Email is $69 a month, Instantly Growth is $47 a month (both billed monthly). lemlist Email includes 50,000 emails a month and a lead database; Instantly Growth lists 5,000 emails a month, and its lead database is a separate Credits subscription.' },
      { q: 'Do you earn a commission if I sign up through your link?', a: 'Not currently. We do not have an affiliate relationship with lemlist, so our lemlist links are plain links. Other tools on this page may use referral links; see our affiliate disclosure.' },
    ],
    sources: [
      { label: 'lemlist pricing', url: 'https://www.lemlist.com/pricing' },
    ],
  },
  {
    slug: 'instantly',
    toolId: 'instantly',
    status: 'live',
    title: 'Instantly Review: Honest Pros, Cons & Real Pricing (2026)',
    description: 'Instantly review: Outreach plan prices, send and contact limits, the separate lead Credits plan, trial and seats, from Instantly’s official pricing page.',
    datePublished: '2026-12-13',
    dateModified: '2026-12-13',
    checked: '2026-12-13',
    verdict: {
      summary: 'Instantly is a cold email sending platform with unlimited email accounts and warmup on every Outreach plan, from $47 a month for 5,000 emails ($37.60 a month billed yearly). Its higher tiers are priced competitively for volume (Light Speed lists 500,000 emails for $358 a month), but lead data is a separate Credits subscription and no free trial is stated on the pricing page. We have not run campaigns on it, so this verdict rests on its published plans and limits, not on deliverability testing.',
      bestFor: [
        'Founders and small teams that bring their own lists and want unlimited mailboxes and warmup',
        'High-volume senders (Hypergrowth lists 125,000 emails a month for $107; Light Speed 500,000 for $358)',
        'Teams that want a built-in CRM with the inbox (listed on Hypergrowth and up)',
      ],
      lessIdealFor: [
        'Buyers who want to try before paying (no free trial is stated on the pricing page)',
        'Teams that want lead data in the sending price (the 450M+ lead database is a separate Credits plan, from $47 a month)',
        'Teams that need LinkedIn or calling steps (the pricing page describes an email-first product)',
      ],
    },
    quickVerdict: {
      overall: { tool: 'instantly', reason: 'Unlimited email accounts and warmup on every plan and strong volume pricing: 125,000 emails for $107/mo on Hypergrowth and 500,000 for $358/mo on Light Speed.' },
      starter: { tool: 'smartlead', reason: 'Instantly has no free plan and no stated trial. Smartlead Base is $39/mo ($32 billed yearly) for 6,000 sends with unlimited email accounts, versus $47/mo for 5,000 emails on Instantly Growth, and Smartlead shows a free trial.' },
      teams: { tool: null, reason: 'Instantly’s pricing page lists “Invite team members” without a seat number, so we cannot say how many users each plan covers. If seats matter, Woodpecker lists unlimited team members and lemlist Email lists unlimited users.' },
    },
    compareWith: ['smartlead', 'lemlist', 'woodpecker', 'saleshandy'],
    whoItsFor: [
      { heading: 'Solo founders and small teams with their own lists', text: 'Growth is $47 a month ($37.60 billed yearly) for 5,000 emails a month and 1,000 uploaded contacts, with unlimited email accounts, unlimited warmup and chat support.' },
      { heading: 'Growing outbound teams', text: 'Hypergrowth is $107 a month ($85.58 billed yearly) for 125,000 emails a month and 25,000 uploaded contacts, with premium live support and a built-in CRM integrated with the Unibox.' },
      { heading: 'High-volume senders', text: 'Light Speed is $358 a month ($286.30 billed yearly) for 500,000 emails a month and 100,000 uploaded contacts, and adds SISR (server and IP sharding and rotation). Enterprise is custom for 500,000+ emails and 100,000+ contacts, with a Private Deliverability Network.' },
    ],
    features: [
      { name: 'Unlimited email accounts and warmup', detail: 'Listed on every Outreach plan, so mailboxes are not billed per account by Instantly.' },
      { name: 'Unibox and built-in CRM', detail: 'A built-in CRM integrated with the Unibox is listed from Hypergrowth.' },
      { name: 'SISR', detail: 'Server and IP sharding and rotation, listed on Light Speed.' },
      { name: 'Private Deliverability Network', detail: 'Listed on Enterprise (custom pricing).' },
      { name: 'Lead database (Credits plan)', detail: 'A 450M+ B2B lead database on a separate Credits subscription: Growth Credits $47 a month for 1,500 credits; Supersonic $97 and Hyper Credits from $197 a month in the monthly view (read December 9, 2026). Credits are for lead data, not sending.' },
      { name: 'VIP', detail: 'Custom pricing (book a call) for done-for-you setup, a dedicated account manager, a shared Slack channel and a GTM engineer (read December 9, 2026).' },
    ],
    pros: [
      'Unlimited email accounts and warmup on every Outreach plan.',
      'Competitive volume pricing: 125,000 emails for $107 a month and 500,000 for $358 a month (billed monthly).',
      'Yearly billing lowers Growth to $37.60 a month (yearly figures last confirmed December 12, 2026).',
      'Built-in CRM with the Unibox from Hypergrowth.',
    ],
    cons: [
      'No free trial is stated on the official pricing page.',
      'Lead data is a separate Credits subscription, so sending plus leads costs more than the headline price.',
      'Growth caps uploaded contacts at 1,000 and emails at 5,000 a month.',
      'Per-plan seat limits are not stated (the feature table lists “Invite team members” without a number).',
      'Email-first: the pricing page does not list LinkedIn, SMS or calling steps.',
    ],
    pricingNotes: [
      'Outreach monthly prices and limits (Growth $47, Hypergrowth $107, Light Speed $358, Enterprise custom) were read on Instantly’s official pricing page on December 13, 2026 and matched the figures we recorded on December 6 to 12.',
      'Yearly prices ($37.60 / $85.58 / $286.30 a month, billed annually) were last confirmed on December 12, 2026. On December 13 the Yearly toggle did not switch the displayed prices, so they were not re-confirmed that day (verify on Instantly’s page).',
      'No free trial and no promo banner were seen on December 13, 2026. The Credits and VIP tabs were not re-read that day.',
      'Outreach + Credits bundles listed on December 7 were not shown on December 9, so they may no longer be offered.',
    ],
    testing: 'We have not run campaigns on Instantly or tested its deliverability. This review reads its published plans, limits and features from its own pricing page (checked December 13, 2026) and compares them with the other tools we track. When a figure is unclear we say so instead of guessing.',
    faqs: [
      { q: 'How much does Instantly cost?', a: 'The Outreach plans are Growth at $47 a month, Hypergrowth at $107 and Light Speed at $358, billed monthly; Enterprise is custom. Billed yearly they are $37.60, $85.58 and $286.30 a month (last confirmed December 12, 2026). We re-read the monthly prices on December 13, 2026.' },
      { q: 'Does Instantly have a free trial?', a: 'No free trial is stated on Instantly’s official pricing page as read on December 13, 2026. Check Instantly’s site before signing up.' },
      { q: 'Does Instantly charge per mailbox?', a: 'No. Every Outreach plan lists unlimited email accounts and unlimited warmup. Plans are limited by emails sent and contacts uploaded instead (5,000 emails and 1,000 contacts on Growth).' },
      { q: 'Does Instantly include a lead database?', a: 'Not in the Outreach plans. The 450M+ B2B lead database is on a separate Credits subscription, starting with Growth Credits at $47 a month for 1,500 credits.' },
      { q: 'How many users does Instantly include?', a: 'The pricing page lists “Invite team members” without a number, so per-plan seat limits are not stated. Confirm with Instantly if you need a specific number of seats.' },
      { q: 'Is Instantly cheaper than Smartlead?', a: 'Not at entry: Smartlead Base is $39 a month for 6,000 sends versus $47 for 5,000 emails on Instantly Growth (both billed monthly). At higher volume Instantly Hypergrowth lists 125,000 emails for $107, versus 90,000 sends for $94 on Smartlead Pro.' },
      { q: 'Do you earn a commission if I sign up through your link?', a: 'Not currently. We do not have an affiliate relationship with Instantly, so our Instantly links are plain links. Other tools on this page may use referral links; see our affiliate disclosure.' },
    ],
    sources: [
      { label: 'Instantly pricing', url: 'https://instantly.ai/pricing' },
    ],
  },
  {
    slug: 'snov-io',
    toolId: 'snov',
    status: 'live',
    title: 'Snov.io Review: Honest Pros, Cons & Real Pricing (2026)',
    description: 'Snov.io review: updated Dec 2026 Sales Suite prices, credits, recipients, unlimited seats, LinkedIn add-on and renewable free Trial, from snov.io/pricing.',
    datePublished: '2026-12-18',
    dateModified: '2026-12-29',
    checked: '2026-12-21',
    verdict: {
      summary: 'Snov.io bundles prospect finding, email verification, email warm-up, cold email sequences and a built-in CRM in one Sales Suite with unlimited team seats on every paid plan. Starter is $49 a month ($36.75 billed annually) for 1,500 credits and 5,000 recipients, and Pro S is $119 a month ($89.25 annually) for 5,000 credits and 25,000 recipients; LinkedIn automation is a separate $69/month ($55 annually) add-on per LinkedIn account slot. We have not run campaigns on Snov.io, so this verdict is based on its published plans and limits rather than deliverability testing.',
      bestFor: [
        'Small-to-midsize teams that want lead finding, email verification, warm-up and outreach in one subscription with unlimited team seats',
        'Buyers who want a renewable free Trial plan (50 credits, 100 recipients, 25 enrichment tokens, 1 warm-up slot) to test the workflow before paying',
        'Teams that prefer paying by credits and contacted recipients rather than per user seat',
      ],
      lessIdealFor: [
        'High-volume senders who already have prospect lists and want the lowest cost per 100,000+ emails sent (Instantly, Smartlead and Saleshandy price by send volume)',
        'Teams that want LinkedIn automation included in the base plan price (Snov.io bills LinkedIn account slots separately at $69/mo monthly or $55/mo annually per slot)',
      ],
    },
    quickVerdict: {
      overall: { tool: 'snov', reason: 'All-in-one prospecting, email verification, unlimited warm-ups and outreach with unlimited team seats: Starter is $49/mo ($36.75 annually) for 1,500 credits and 5,000 recipients, plus a renewable Free Trial.' },
      starter: { tool: 'snov', reason: 'The renewable Free Trial plan ($0/mo: 50 credits, 100 recipients, 25 enrichment tokens, 1 warm-up slot) lets you test prospecting and campaigns before paying, though exports, integrations and A/B testing require a paid plan.' },
      teams: { tool: 'snov', reason: 'Every paid Sales Suite plan includes unlimited team seats, unlimited sender accounts and shared credits, recipients and do-not-email lists—unlike per-seat tools such as Apollo.' },
    },
    compareWith: ['apollo', 'instantly', 'woodpecker', 'saleshandy'],
    whoItsFor: [
      { heading: 'Solo founders and small teams testing outbound', text: 'The renewable Trial plan ($0) gives 50 credits, 100 recipients, 25 enrichment tokens and 1 warm-up slot every 30 days, without exports, integrations or A/B testing. Moving to Starter ($49/month, $36.75 billed annually) unlocks 1,500 credits, 5,000 recipients, 100 enrichment tokens, unlimited warm-ups, unlimited sender slots, unlimited team seats and integrations.' },
      { heading: 'Multi-rep teams sharing one lead and outreach stack', text: 'Because every paid plan includes unlimited team seats, a 4- or 5-person sales team can share Starter ($49/month) or Pro S ($119/month, $89.25 billed annually for 5,000 credits and 25,000 recipients) without paying a per-user multiplier.' },
      { heading: 'Multichannel email + LinkedIn teams', text: 'Snov.io supports multichannel email and LinkedIn sequences, but each LinkedIn account slot is billed separately at $69/month ($55/month billed annually), with a 7-day free trial and volume discounts noted up to 71% (as low as $20/month per slot).' },
    ],
    features: [
      { name: 'Prospecting and email verification', detail: 'Bulk prospect search, bulk company search, Chrome Email Finder and LinkedIn Prospect Finder extensions, and 7-tier email verification with bounce risk detection. Each prospect search or email verification spends 1 credit.' },
      { name: 'Recipient-based cold email outreach', detail: 'Unlimited senders, unlimited monthly emails, unlimited follow-ups, unlimited campaigns, Unibox, A/B testing, dynamic personalization, spintax, mailbox rotation, provider matching and reply sentiment analysis. One recipient is charged on first contact; follow-ups in the same billing period are free.' },
      { name: 'Unlimited warm-ups and deliverability tools', detail: 'Starter, Pro S and Custom Ultra all list unlimited email warm-ups, premium pool warm-up, specific domain warm-up, deliverability and placement checks, spam word checker, custom tracking domain, DNS checker, sender reputation check and blacklist checker.' },
      { name: 'Unlimited team seats and shared workspace', detail: 'All paid Sales Suite plans include unlimited team seats, shared credits and recipients, team data access controls, team statistics, shared do-not-email lists and shared prospect notes.' },
      { name: 'AI Assistant, MCP and Jevu call notetaker minutes', detail: 'Paid plans list an AI Assistant, unlimited MCP requests (connecting external AI assistants like Claude and ChatGPT to Snov.io), and AI call notetaker minutes via Jevu (6,000 minutes on Starter, 12,000 on Pro S, 18,000 on Custom Ultra).' },
      { name: 'Built-in CRM and integrations', detail: 'Sales CRM with tasks, deal loss tracking and Google Calendar sync, plus unlimited export (paid plans), API & Webhooks, HubSpot and Pipedrive 2-way integrations, Zapier, Make, Calendly and n8n.' },
      { name: 'LinkedIn Automation add-on', detail: 'Sold separately at $69/month monthly or $55/month annually per LinkedIn account slot (includes a dedicated local proxy, warm-up mode, automatic request withdrawal and a 7-day free trial). Can also be purchased standalone without a Sales Suite plan.' },
    ],
    pros: [
      'Unlimited team seats, unlimited sender slots and unlimited email warm-ups on paid Sales Suite plans.',
      'Combines prospecting, 7-tier email verification, enrichment tokens, outreach sequences and a built-in CRM in one subscription.',
      'Renewable $0 Trial plan (50 credits, 100 recipients, 25 enrichment tokens, 1 warm-up slot) lets you inspect the tool before paying.',
      'Follow-ups to a contacted recipient during the same billing period do not use extra recipient quota.',
      'Annual billing cuts 25% off Starter ($36.75/mo, saving $147/year) and Pro S ($89.25/mo, saving $357/year).',
    ],
    cons: [
      'List prices increased in December 2026 across paid tiers: Starter moved from $39 to $49/month ($36.75 annually), Pro S from $99 to $119 ($89.25), Pro M from $189 to $219 ($164.25), Pro L from $369 to $419 ($314.25) and Pro Ultra from $738 to $799 ($599.25).',
      'LinkedIn automation is not included in Sales Suite pricing—each LinkedIn account slot adds $69/month ($55/month annually).',
      'Unused recipients expire after 30 days and do not roll over (unused credits can roll over on an annual plan or with auto-renewal).',
      'Trial excludes integrations, bulk search, bulk verification, teamwork, A/B testing, API/webhooks and data export.',
      'Higher-volume Pro tiers scale steeply ($219/mo for Pro M, $419/mo for Pro L, $799/mo for Pro Ultra monthly) compared with send-volume tools if you do not need Snov.io’s built-in lead credits.',
    ],
    pricingNotes: [
      'Starter ($49/mo monthly, $36.75/mo annual — Save $147/year), Pro S ($119/mo monthly, $89.25/mo annual — Save $357/year), Custom Ultra, Trial and LinkedIn Automation were read on https://snov.io/pricing on December 18, 2026.',
      'Price change noted on December 18, 2026: Starter moved up from $39/mo ($29.25 annual) to $49/mo ($36.75 annual) while adding 1,500 credits (up from 1,000), 100 enrichment tokens (up from 75), unlimited warm-ups (up from 3), 6,000 AI notetaker minutes via Jevu, unlimited MCP requests and AI Assistant. Pro S moved up from $99/mo ($74.25 annual) to $119/mo ($89.25 annual) and adds 12,000 AI notetaker minutes via Jevu.',
      'Browser-checked on December 21, 2026: Pro M is $219/mo monthly ($164.25/mo annual, Save $657/year), Pro L is $419/mo monthly ($314.25/mo annual, Save $1,257/year) and Pro Ultra is $799/mo monthly ($599.25/mo annual, Save $2,397/year)—up from $189/$141.75, $369/$276.75 and $738/$553.50 on December 8, 2026.',
      'LinkedIn Automation is billed separately at $69/month per LinkedIn slot ($55/month billed annually), with a 7-day free trial and volume discounts noted up to 71% (as low as $20/month per slot).',
    ],
    testing: 'We have not run live campaigns on Snov.io or tested its deliverability, email-finder accuracy or LinkedIn automation. This review is based on Snov.io’s published plans, limits and features read from snov.io/pricing in the browser on December 21, 2026 (including all Pro tier buttons), compared with the other cold email tools we track.',
    faqs: [
      { q: 'How much does Snov.io cost in 2026?', a: 'As checked on December 21, 2026, Snov.io offers a renewable free Trial ($0), Starter at $49/month ($36.75/month billed annually, saving $147/year), Pro S at $119/month ($89.25 annually), Pro M at $219/month ($164.25 annually), Pro L at $419/month ($314.25 annually) and Pro Ultra at $799/month ($599.25 annually), plus Custom Ultra (custom pricing).' },
      { q: 'Did Snov.io raise its prices?', a: 'Yes. Compared with our December 8, 2026 check, Starter moved from $39 to $49/month ($36.75 annually) while expanding credits, tokens and warm-ups; Pro S moved from $99 to $119/month ($89.25 annually); Pro M moved from $189 to $219/month ($164.25 annually); Pro L moved from $369 to $419/month ($314.25 annually); and Pro Ultra moved from $738 to $799/month ($599.25 annually).' },
      { q: 'Does Snov.io charge per user or per mailbox?', a: 'No. Paid Sales Suite plans include unlimited team seats, unlimited sender email accounts and unlimited email warm-ups. Plans are capped by monthly credits, contacted recipients and enrichment tokens instead.' },
      { q: 'Is LinkedIn automation included in Snov.io plans?', a: 'No. LinkedIn account slots are purchased separately at $69/month per slot billed monthly, or $55/month per slot billed annually (with volume discounts noted down to $20/month per slot). It includes a 7-day free trial and can also be used standalone without a Sales Suite plan.' },
      { q: 'Does Snov.io have a free plan or free trial?', a: 'Yes. Snov.io’s Trial plan is $0 and renews every 30 days with 50 credits, 100 recipients, 25 enrichment tokens and 1 email warm-up slot. Integrations, bulk search/verification, teamwork, A/B testing, API/webhooks and data export are not included on Trial.' },
      { q: 'What is the difference between credits and recipients in Snov.io?', a: 'Credits are used for prospecting and verification (1 credit per prospect search or email verification). Recipients are leads you contact in campaigns: 1 recipient is charged on first contact via email or LinkedIn, and all follow-ups to that lead during the same billing period are free.' },
      { q: 'Do you earn a commission if I sign up through your link?', a: 'Yes. We use a Snov.io referral link, so we may earn a commission if you purchase through it, at no extra cost to you. Commissions do not affect the prices, limits or verdict we publish.' },
    ],
    sources: [
      { label: 'Snov.io pricing', url: 'https://snov.io/pricing' },
    ],
  },
];

export const reviewBySlug = (slug: string) => REVIEWS.find((r) => r.slug === slug);
