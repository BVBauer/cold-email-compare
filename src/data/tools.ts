/**
 * Tool + pricing data. Every price was read from the vendor's official pricing page on CHECKED.
 * status 'verified' = figure confirmed on the official page (browser-confirmed or fetched from official page HTML).
 * status 'verify'   = figure ambiguous/inconsistent/not rendered — needs a human browser check before publishing.
 * Instantly Outreach monthly, lemlist, Smartlead, Saleshandy, and Woodpecker were browser-confirmed on 2026-12-05.
 * Instantly yearly prices are not browser-confirmed (the yearly toggle would not switch on 2026-12-05).
 */
export const CHECKED = '2026-12-05';
export type Status = 'verified' | 'verify';

export interface Plan {
  name: string;
  monthly: string;        // price when billed monthly
  yearly?: string;        // effective monthly price when billed yearly
  quarterly?: string;     // effective monthly price when billed quarterly
  includes: string[];
  status: Status;
  note?: string;
}

export interface Tool {
  id: string;
  name: string;
  url: string;
  pricingUrl: string;
  tagline: string;
  bestFor: string;
  // matrix cells
  entryMonthly: string;
  entryYearly: string;
  entryStatus: Status;
  mailboxes: string;
  leadData: string;
  multichannel: string;
  trial: string;
  schemaPrice?: number;   // numeric entry price for JSON-LD (only when verified)
  plans: Plan[];
  pricingNotes?: string[];
}

export const TOOLS: Tool[] = [
  {
    id: 'instantly',
    name: 'Instantly',
    url: 'https://instantly.ai',
    pricingUrl: 'https://instantly.ai/pricing',
    tagline: 'Cold email sending with unlimited accounts and warmup, plus an optional lead database.',
    bestFor: 'Founders and small teams who want sending + leads in one app',
    entryMonthly: '$47',
    entryYearly: '$37.60 (fetched; yearly toggle not browser-confirmed)',
    entryStatus: 'verified',
    mailboxes: 'Unlimited email accounts & warmup',
    leadData: '450M+ lead database (separate “Credits” plan, from $47/mo)',
    multichannel: 'Email-first; built-in CRM on Hypergrowth and up',
    trial: 'No free trial mentioned on the official pricing page',
    schemaPrice: 47,
    plans: [
      {
        name: 'Growth',
        monthly: '$47',
        yearly: '$37.60',
        includes: ['5,000 emails/month', '1,000 uploaded contacts', 'Unlimited email accounts', 'Unlimited email warmup', 'Chat support'],
        status: 'verified',
        note: 'Monthly price and limits were browser-confirmed on the Outreach monthly toggle. The $37.60 yearly figure comes from earlier official-page HTML, not from the yearly toggle (it would not switch in the browser on 2026-12-05).',
      },
      {
        name: 'Hypergrowth',
        monthly: '$107',
        yearly: 'see pricing page',
        includes: ['25,000 uploaded contacts', '125,000 emails/month', 'Unlimited email accounts & warmup', 'Premium live support', 'Built-in CRM integrated with Unibox'],
        status: 'verified',
        note: 'Monthly price and limits were browser-confirmed on the Outreach monthly toggle at https://instantly.ai/pricing on 2026-12-05. Yearly billing is not shown here: the yearly toggle would not switch in the browser.',
      },
      {
        name: 'Light Speed',
        monthly: '$358',
        yearly: '$286.30',
        includes: ['Everything in Hypergrowth', '500,000 emails/month', '100,000 uploaded contacts', 'SISR (server & IP sharding and rotation)'],
        status: 'verified',
        note: 'Monthly price and limits were browser-confirmed on the Outreach monthly toggle. The $286.30 yearly figure comes from earlier official-page HTML, not from the yearly toggle (it would not switch in the browser on 2026-12-05).',
      },
      {
        name: 'Enterprise',
        monthly: 'Custom',
        includes: ['Custom limits and terms'],
        status: 'verified',
      },
    ],
    pricingNotes: [
      'Outreach monthly prices and limits were browser-confirmed again on https://instantly.ai/pricing on 2026-12-05 (Growth $47 with 1,000 contacts / 5,000 emails; Hypergrowth $107 with 25,000 / 125,000; Light Speed $358 with 100,000 / 500,000). The yearly billing toggle would not switch in the browser, so yearly Instantly prices are not browser-confirmed. Growth $37.60 and Light Speed $286.30 yearly (per month) are earlier figures from the official page HTML; Hypergrowth yearly is omitted.',
      'Lead data and AI run on a separate “Credits” subscription: Growth Credits $47/mo for 1,500 credits and a 450M+ B2B lead database.',
      'The pricing page also sells bundles (Outreach + Credits): Starter $94, Scale $194, Agency $555 per month when billed monthly.',
      'No free trial is stated on the official pricing page.',
    ],
  },
  {
    id: 'smartlead',
    name: 'Smartlead',
    url: 'https://www.smartlead.ai',
    pricingUrl: 'https://www.smartlead.ai/pricing',
    tagline: 'Cold email platform priced by send volume, popular with agencies.',
    bestFor: 'Agencies and technical teams running many client workspaces',
    entryMonthly: '$39',
    entryYearly: '$32',
    entryStatus: 'verified',
    mailboxes: 'Unlimited email accounts (all plans)',
    leadData: 'Verified prospect emails: 2,000 on Base and 30,000 on Pro; 50,000 included on Unlimited Smart and 170,000 on Unlimited Prime',
    multichannel: 'Email-focused; CRM access by plan',
    trial: 'Free trial, no card required; 50% off first month shown on page',
    schemaPrice: 39,
    plans: [
      {
        name: 'Base',
        monthly: '$39',
        yearly: '$32',
        includes: ['2,000 contacts', '6,000 email sends/month', 'Unlimited email accounts', '2,000 verified prospect emails'],
        status: 'verified',
      },
      {
        name: 'Pro',
        monthly: '$94',
        yearly: '$78',
        includes: ['30,000 contacts', '90,000 email sends/month', 'Client workspaces available ($29/client/month)', '30,000 verified prospect emails'],
        status: 'verified',
      },
      {
        name: 'Unlimited Smart',
        monthly: '$174',
        yearly: '$144',
        includes: ['Unlimited contacts', '150,000 email sends/month', '50,000 verified prospect emails listed'],
        status: 'verified',
      },
      {
        name: 'Unlimited Prime',
        monthly: '$379',
        yearly: '$315',
        includes: ['Unlimited contacts', '500,000 email sends/month', '170,000 verified prospect emails listed', '3 SmartServers and 3 client workspaces included'],
        status: 'verified',
      },
    ],
    pricingNotes: [
      'Prices, send limits, and contact limits were browser-confirmed on https://www.smartlead.ai/pricing on 2026-12-05. Annual billing saves 17%. There is no lock-in contract; cancel anytime.',
      'The official pricing page lists 2,000 verified prospect emails on Base and 30,000 on Pro, and lists 50,000 as included on Unlimited Smart and 170,000 on Unlimited Prime.',
      'A free trial (no card required) and a 50% off first month offer were shown on the pricing page.',
      'Whitelabeling: $29/month per client workspace (from Pro); Unlimited Prime includes 3.',
      'Optional marketplace mailboxes are priced separately (listed from $3.99 to $9 per mailbox per month).',
    ],
  },
  {
    id: 'lemlist',
    name: 'lemlist',
    url: 'https://www.lemlist.com',
    pricingUrl: 'https://www.lemlist.com/pricing',
    tagline: 'Multichannel outreach (email, LinkedIn, calls, SMS) with a built-in lead database.',
    bestFor: 'Sales teams that want email + LinkedIn in one sequence',
    entryMonthly: '$69',
    entryYearly: '$55',
    entryStatus: 'verified',
    mailboxes: 'Unlimited users & email senders (Email plan)',
    leadData: '650M+ leads database; data enrichment add-on $20/mo monthly, $18/mo quarterly, or $16/mo yearly for 2,000 credits',
    multichannel: 'Yes — LinkedIn, SMS, calls (Multichannel plan); WhatsApp add-on',
    trial: '14-day free trial (Multichannel features except in-app calls, plus 200 credits); card requirement not stated on the official pricing page',
    schemaPrice: 69,
    plans: [
      {
        name: 'Email',
        monthly: '$69',
        yearly: '$55',
        quarterly: '$62',
        includes: ['50,000 emails/mo', 'Unlimited users & email senders', 'Email & phone number finder', '650M+ leads database', 'Email warm-up & deliverability hub', 'CRM integrations & API'],
        status: 'verified',
        note: 'Quarterly billing is $62/month. Yearly billing is $55/month (20% off). The official pricing page lists 50,000 emails/mo on the Email plan.',
      },
      {
        name: 'Multichannel',
        monthly: '$109',
        yearly: '$87',
        quarterly: '$99',
        includes: ['Everything in Email', '5 senders per user', 'Unlimited emails & messages', 'LinkedIn and SMS automation', 'Calls & VoIP integrations'],
        status: 'verified',
        note: 'The vendor page says pricing is based on the number of users. Quarterly billing is $99/month. Yearly billing is $87/month (20% off).',
      },
      { name: 'Enterprise', monthly: 'Custom', includes: ['Everything in Multichannel', '5+ senders per user', 'SSO/SAML, custom roles', 'Dedicated account manager'], status: 'verified' },
    ],
    pricingNotes: [
      'Prices and plan limits were browser-confirmed on https://www.lemlist.com/pricing on 2026-12-05.',
      'Yearly billing shows 20% off; quarterly billing shows 10% off (per the page toggle). Email is $62/month and Multichannel is $99/month when billed quarterly.',
      'Data enrichment add-on: $20/month billed monthly, $18/month billed quarterly, or $16/month billed yearly, for 2,000 credits.',
    ],
  },
  {
    id: 'woodpecker',
    name: 'Woodpecker',
    url: 'https://woodpecker.co',
    pricingUrl: 'https://woodpecker.co/pricing/',
    tagline: 'Cold email and LinkedIn outreach with unlimited team members and email accounts.',
    bestFor: 'Small teams and agencies that want predictable, per-volume pricing',
    entryMonthly: '$39',
    entryYearly: '$26',
    entryStatus: 'verified',
    mailboxes: 'Unlimited email accounts & team members',
    leadData: 'Lead Finder (100 credits included on the Email plan)',
    multichannel: 'Yes — Multichannel plan (email + LinkedIn)',
    trial: '14-day free trial (or 500 cold emails, whichever comes first); no credit card required',
    schemaPrice: 39,
    plans: [
      {
        name: 'Email (5,000 emails/mo)',
        monthly: '$39',
        yearly: '$26',
        includes: ['5,000 emails sent/month', 'Unlimited contacts', 'Unlimited email verification', '3 warm-ups', '100 Lead Finder credits', 'Unlimited team members', 'Unlimited email accounts'],
        status: 'verified',
      },
      {
        name: 'Email (50,000 emails/mo)',
        monthly: '$79',
        yearly: '$52.66',
        includes: ['50,000 emails sent/month'],
        status: 'verified',
      },
      {
        name: 'Email (100,000 emails/mo)',
        monthly: '$119',
        yearly: '$79.33',
        includes: ['100,000 emails sent/month'],
        status: 'verified',
      },
      {
        name: 'Email (500,000 emails/mo)',
        monthly: '$499',
        yearly: '$332.66',
        includes: ['500,000 emails sent/month'],
        status: 'verified',
      },
      {
        name: 'Email (1,000,000 emails/mo)',
        monthly: '$999',
        yearly: '$666',
        includes: ['1,000,000 emails sent/month'],
        status: 'verified',
      },
      {
        name: 'Multichannel (5,000 emails + 1 LinkedIn account)',
        monthly: '$68',
        yearly: '$55',
        includes: ['Email + LinkedIn in one campaign', '5,000 emails/month', '1 LinkedIn account'],
        status: 'verified',
      },
      {
        name: 'LinkedIn',
        monthly: '$29',
        includes: ['LinkedIn outreach & automation'],
        status: 'verified',
      },
      {
        name: 'Scale',
        monthly: 'Custom',
        includes: ['Higher email or LinkedIn limits', 'Setup shaped around your team'],
        status: 'verified',
      },
    ],
    pricingNotes: [
      'Prices and limits were browser-confirmed on https://woodpecker.co/pricing/ on 2026-12-05. Yearly figures are effective monthly prices when billed annually.',
      'Optional add-ons (extra warm-ups, domains, Lead Finder credits, agency panel) are priced separately.',
    ],
  },
  {
    id: 'saleshandy',
    name: 'Saleshandy',
    url: 'https://www.saleshandy.com',
    pricingUrl: 'https://www.saleshandy.com/pricing',
    tagline: 'Cold email platform with a built-in B2B lead finder and multichannel sequences.',
    bestFor: 'Budget-conscious teams that want leads and sending in one tool',
    entryMonthly: '$41',
    entryYearly: '$34',
    entryStatus: 'verified',
    mailboxes: 'Unlimited email accounts connected; sender rotation up to 10 (Starter) / 100 (Pro) / 1,000 (Scale) accounts',
    leadData: '852M+ contacts; 1,500 (Starter) / 4,000 (Pro) / 8,000 (Scale) lead credits/month',
    multichannel: 'Email, calls, LinkedIn, WhatsApp, manual tasks',
    trial: '7-day free trial, no credit card required',
    schemaPrice: 41,
    plans: [
      { name: 'Starter', monthly: '$41', yearly: '$34', includes: ['Single seat', 'Unlimited sequences', 'Unified inbox', '2,000 active prospects', '1,500 lead credits/month'], status: 'verified' },
      { name: 'Pro', monthly: '$99', yearly: '$76', includes: ['Team of ten users', '30,000 active prospects', '4,000 lead credits/month'], status: 'verified' },
      { name: 'Scale', monthly: '$189', yearly: '$149', includes: ['No seat limit', 'Unlimited clients', 'Unlimited active prospects', '8,000 lead credits/month'], status: 'verified' },
    ],
    pricingNotes: [
      'Prices, sender-rotation limits, active-prospect caps, lead credits, and the 7-day free trial were browser-confirmed on https://www.saleshandy.com/pricing on 2026-12-05 (Compare Plans table).',
      'Annual plans are billed upfront (e.g. Starter $408/yr, Pro $912/yr, Scale $1,788/yr).',
      'A monthly email volume row on the official page was ambiguous, so email volume limits are not listed here.',
    ],
  },
];

export const toolById = (id: string) => {
  const t = TOOLS.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown tool id: ${id}`);
  return t;
};
