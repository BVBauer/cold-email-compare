/**
 * Tool + pricing data. Every price was read from the vendor's official pricing page on CHECKED.
 * status 'verified' = figure confirmed on the official page (browser-confirmed or fetched from official page HTML).
 * status 'verify'   = figure ambiguous/inconsistent/not rendered — needs a human browser check before publishing.
 * All five vendors (Instantly monthly + yearly, Smartlead, lemlist, Woodpecker, Saleshandy) were browser-confirmed on 2026-12-07.
 * Instantly, Smartlead, lemlist and Saleshandy matched the 2026-12-06 figures exactly. Woodpecker's yearly prices changed on
 * 2026-12-07 to a limited-time "Year-End Offer: 40% off annual plans" (monthly prices unchanged); see Woodpecker `promo`.
 * 2026-12-08: all five re-checked in the browser; every price matched 2026-12-07 (Woodpecker's year-end offer still shown).
 * Apollo added 2026-12-08 (browser-read https://www.apollo.io/pricing); Saleshandy's Compare Plans email volumes added.
 * Snov.io added 2026-12-08 (read https://snov.io/pricing: page HTML + headless-browser render of Monthly and Annual views).
 * 2026-12-09: Instantly, Smartlead, lemlist, Woodpecker and Saleshandy re-checked in the browser; every recorded price and limit
 * matched 2026-12-08 (Woodpecker's year-end offer still shown). Instantly's Yearly toggle did not switch, so its yearly figures stay
 * attributed to the 2026-12-06 confirmation; Instantly's Outreach + Credits bundles were not shown. Apollo and Snov.io were not
 * re-checked (their `checked` date stays 2026-12-08).
 * 2026-12-10: Instantly, Smartlead, lemlist, Woodpecker (all six Email tiers, monthly and annual) and Saleshandy re-checked in the
 * browser; every recorded price and limit matched 2026-12-09. Instantly's Yearly toggle again did not switch (yearly figures stay
 * attributed to 2026-12-06). Apollo and Snov.io were not re-checked.
 * 2026-12-11: no browser check was possible (box browser down). Mailshake added from the official pricing page HTML
 * (https://mailshake.com/pricing/, plain HTTP fetch, not a browser render); its own `checked` is 2026-12-11. CHECKED and the
 * other vendors' figures are unchanged (static-HTML spot checks of their pricing pages showed no clear differences).
 * 2026-12-12: Instantly (Monthly and Yearly; the Yearly switch worked this time), Smartlead (Yearly and Monthly), lemlist (Monthly,
 * Quarterly and Yearly), Woodpecker (all six Email and all six Multichannel tiers, monthly and annual) and Saleshandy re-checked in
 * the browser; every recorded price and limit matched 2026-12-10 (Woodpecker's year-end offer still shown). No price changed.
 * Clarified only: Smartlead's $59/mo Base/Pro add-on is labelled as extra verified emails; lemlist Enterprise lists 200 calling
 * minutes per user per month; Saleshandy shows an "up to 50 credits free" data banner. Apollo, Snov.io and Mailshake were not
 * re-checked (their own `checked` dates stay 2026-12-08 / 2026-12-08 / 2026-12-11).
 * 2026-12-13: Instantly (Monthly), Smartlead (Monthly and Yearly), lemlist (Email monthly/quarterly/yearly; Multichannel monthly
 * and yearly), Woodpecker (5,000-email Email and Multichannel tiers, LinkedIn) and Saleshandy re-checked in the browser; every
 * figure read matched 2026-12-12. No price changed. Not re-confirmed that day: Instantly yearly (the Yearly toggle did not switch;
 * yearly figures stay attributed to 2026-12-12), lemlist Multichannel quarterly, Woodpecker's 50k-1M tiers, lemlist's 14-day trial
 * length (only "Start free trial" buttons seen) and the "no card" wording for Saleshandy and Smartlead. Woodpecker's Year-End Offer
 * banner still shown (no end date). Apollo, Snov.io and Mailshake were not re-checked.
 * 2026-12-14: Instantly (Outreach monthly), Smartlead (Monthly and Yearly), lemlist (Email and Multichannel monthly/quarterly/yearly,
 * enrichment and intent-signal add-ons), Woodpecker (5,000-email Email and Multichannel tiers, LinkedIn) and Saleshandy (annual and
 * monthly, all three plans) re-checked in the browser; every figure read matched 2026-12-13. No price changed. lemlist's 14-day trial
 * length was re-confirmed in its pricing FAQ. Not re-confirmed that day: Instantly yearly (the Yearly toggle again did not switch;
 * yearly figures stay attributed to 2026-12-12), Instantly's Credits and VIP tabs, Woodpecker's 50k-1M tiers, and the "no card"
 * wording for Saleshandy and Smartlead. Saleshandy's email-volume text rendered partly garbled; the figures kept here (6,000 /
 * 100,000 / 200,000) are the earlier Compare Plans values and were not overwritten. Woodpecker's Year-End Offer banner still shown
 * (no end date). Apollo, Snov.io and Mailshake were not re-checked.
 * 2026-12-15: Instantly (Monthly and Yearly; the Yearly switch worked this time, so the yearly figures $37.60 / $85.58 / $286.30
 * were re-confirmed), Smartlead (Yearly and Monthly), lemlist (Email monthly/quarterly/yearly; Multichannel monthly/quarterly/yearly),
 * Woodpecker (all six Email tiers monthly and annual, 5,000-email Multichannel, LinkedIn) and Saleshandy (monthly and annual, all
 * three plans) re-checked in the browser; every price and limit matched 2026-12-14. No price changed. Smartlead's FAQ again shows a
 * free trial with no credit card but still does not state a trial length. lemlist's 14-day trial re-confirmed in its FAQ (card
 * requirement not stated). Saleshandy's 7-day free trial with no credit card was shown. Woodpecker's Year-End Offer (40% off annual
 * plans) still shown, no end date. Apollo, Snov.io and Mailshake were not re-checked (their own `checked` dates stay 2026-12-08 /
 * 2026-12-08 / 2026-12-11).
 * 2026-12-16: Instantly (Outreach Monthly and Yearly; the switch itself worked, the "Monthly"/"Yearly" labels did not, so the
 * yearly figures $37.60 / $85.58 / $286.30 were re-confirmed; Credits tab monthly and yearly), Smartlead (Yearly and Monthly),
 * lemlist (Email and Multichannel monthly/quarterly/yearly, Email volume tiers 50K-1M monthly and annual, enrichment and intent
 * add-ons), Woodpecker (5,000-email Email and Multichannel tiers, LinkedIn; the 50k-1M tier prices were not re-read) and Saleshandy
 * (monthly and annual, all three plans) re-checked in the browser; every figure read matched 2026-12-15. No price changed.
 * Smartlead still states no trial length ("Try for free and pick a plan later"; "no card" not re-read) and still shows 50% off the
 * first month. lemlist 14-day trial shown (Multichannel features except in-app calls, plus 200 credits). Woodpecker trial 14 days or
 * 500 cold emails, no card; Year-End Offer (40% off annual plans) still shown, no end date. Saleshandy 7-day free trial, no credit
 * card. Instantly still shows no free trial. Apollo, Snov.io and Mailshake were not re-checked (their own `checked` dates stay
 * 2026-12-08 / 2026-12-08 / 2026-12-11).
 * 2026-12-17: Instantly (Outreach Monthly and Yearly; the Yearly toggle worked, so the yearly figures $37.60 / $85.58 / $286.30
 * were re-confirmed; the yearly view showed Light Speed as 100,000+ / 500,000+), Smartlead (Monthly and Yearly, all four plans and
 * their contact / send / verified-email limits), lemlist (Email and Multichannel monthly/quarterly/yearly), Woodpecker (5,000-email
 * Email and Multichannel tiers, LinkedIn; the 50k-1M tiers were not re-read) and Saleshandy (monthly and annual, all three plans,
 * prospects / emails / lead finder credits / users) re-checked in the browser; every figure read matched 2026-12-16. No price or
 * limit changed. Smartlead still says "Try for free and pick a plan later" with no trial length and shows a "50% off on your first
 * month on any plan" banner. lemlist 14-day trial shown (Multichannel features except in-app calls, plus 200 credits). Woodpecker
 * trial 14 days or 500 cold emails, no card; Year-End Offer (40% off annual plans) still shown, no end date. Saleshandy 7-day free
 * trial, no card. Instantly still shows no free trial. Apollo, Snov.io and Mailshake were not re-checked (their own `checked` dates
 * stay 2026-12-08 / 2026-12-08 / 2026-12-11).
 * 2026-12-17 (later): Apollo (https://www.apollo.io/pricing, annual and monthly views) and Mailshake (https://mailshake.com/pricing/,
 * now browser-rendered, confirming the 2026-12-11 HTTP-fetch figures) re-checked in the browser; every price and limit matched.
 * No price changed. Apollo's Free plan shows 900 credits in the annual view and 75 in the monthly view; its trial is a "Start
 * 14-day trial" button on Professional (and on Basic in the monthly view), with "credits and access to most features" per the
 * FAQ (the 75-credit trial figure was seen 2026-12-08 only). 2026-12-29: Apollo's annual view now also shows the 14-day trial on
 * Basic (previously Professional only in that view); prices and limits unchanged. Mailshake's per-user billing is confirmed in its FAQ. Their own
 * `checked` dates are now 2026-12-17. Snov.io was not re-checked (its `checked` stays 2026-12-08).
 * 2026-12-18: Instantly (Outreach Monthly and Yearly; Yearly switch worked, confirming $37.60 / $85.58 / $286.30), Smartlead
 * (Monthly and Yearly, all four plans, 50% off first month banner, free trial with no card), lemlist (Email and Multichannel
 * monthly/quarterly/yearly, 14-day free trial with 200 credits), Woodpecker (all six Email and Multichannel tiers monthly and
 * annual under the 40% Year-End Offer on Email Sent, LinkedIn $29/account, 14-day or 500-email trial no card), Saleshandy (Starter,
 * Pro, Scale 200k/300k/600k monthly and annual, 7-day trial no card, up to 100 emails) and Apollo (Free, Basic, Professional,
 * Organization monthly and annual, 14-day trial on Basic/Professional) re-checked in the browser; every recorded price and limit
 * matched 2026-12-17. No price or limit changed. Apollo's `checked` date updated to 2026-12-18. Mailshake (2026-12-17) and Snov.io
 * (2026-12-08) were not re-checked.
 */
export const CHECKED = '2026-12-31';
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
  promo?: string;         // limited-time pricing caveat shown next to affected prices
  checked?: string;       // date this tool's pricing page was last read, when it differs from CHECKED
}

export const TOOLS: Tool[] = [
  {
    id: 'instantly',
    name: 'Instantly',
    url: 'https://instantly.ai',
    pricingUrl: 'https://instantly.ai/pricing',
    checked: '2027-01-01',
    tagline: 'Cold email sending with unlimited accounts and warmup, plus an optional lead database.',
    bestFor: 'Founders and small teams who want sending + leads in one app',
    entryMonthly: '$47',
    entryYearly: '$37.60',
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
      },
      {
        name: 'Hypergrowth',
        monthly: '$107',
        yearly: '$85.58',
        includes: ['25,000 uploaded contacts', '125,000 emails/month', 'Unlimited email accounts & warmup', 'Premium live support', 'Built-in CRM integrated with Unibox'],
        status: 'verified',
      },
      {
        name: 'Light Speed',
        monthly: '$358',
        yearly: '$286.30',
        includes: ['Everything in Hypergrowth', '500,000 emails/month', '100,000 uploaded contacts', 'SISR (server & IP sharding and rotation)'],
        status: 'verified',
      },
      {
        name: 'Enterprise',
        monthly: 'Custom',
        includes: ['500,000+ emails/month', '100,000+ uploaded contacts', 'Private Deliverability Network', 'Custom limits and terms (book a call)'],
        status: 'verified',
      },
    ],
    pricingNotes: [
      'Outreach monthly prices and limits were browser-confirmed on https://instantly.ai/pricing on 2026-12-06 and re-checked unchanged on 2026-12-07, 2026-12-08, 2026-12-09, 2026-12-10, 2026-12-12, 2026-12-13, 2026-12-14, 2026-12-15, 2026-12-16 and 2026-12-17 (Growth $47/mo with 1,000 contacts / 5,000 emails; Hypergrowth $107 with 25,000 / 125,000; Light Speed $358 with 100,000 / 500,000).',
      'Yearly figures ($37.60 / $85.58 / $286.30 per month, billed annually) were browser-confirmed on the Yearly toggle on 2026-12-06. On 2026-12-09 clicking Yearly did not change the displayed prices, so the yearly figures were not re-confirmed that day. The same happened on 2026-12-10. On 2026-12-12 the Yearly switch worked and the yearly figures matched ($37.60 / $85.58 / $286.30; Light Speed’s yearly figure was read from the page text). On 2026-12-13 clicking Yearly again did not change the displayed prices, so the yearly figures were not re-confirmed that day and stay attributed to the 2026-12-12 confirmation. On 2026-12-14 the Yearly toggle again did not switch (yearly not re-confirmed; still attributed to 2026-12-12). On 2026-12-15 the Yearly switch worked (clicking the switch itself, not the label) and the yearly figures matched again ($37.60 / $85.58 / $286.30), so they are now attributed to the 2026-12-15 confirmation; with Yearly on, Light Speed’s limit lines displayed as “100 000+” / “500 000+”, which looks like a display quirk. On 2026-12-16 the Yearly switch worked again (only the switch, not the labels) and the yearly figures matched ($37.60 / $85.58 / $286.30 shown as $37.6 / $85.58 / $286.3), so they are now attributed to the 2026-12-16 confirmation; Light Speed’s annual view again said 500,000+ emails. On 2026-12-17 the Yearly toggle worked and the yearly figures matched again ($37.60 / $85.58 / $286.30), so they are now attributed to the 2026-12-17 confirmation; the yearly view showed Light Speed as 100,000+ contacts / 500,000+ emails.',
      'Lead data and AI run on a separate “Credits” subscription: Growth Credits $47/mo for 1,500 credits and a 450M+ B2B lead database.',
      'On 2026-12-08 the Credits tab was read in the yearly view only: Growth Credits $37.60/mo billed yearly (1,500–2,000 credits/mo), Supersonic $87.30/mo billed yearly (5,000–7,500 credits/mo), Hyper Credits $177.30/mo billed yearly (10K–200K credits/mo); monthly Credits prices were not re-read that day.',
      'Credits tab in the monthly view (2026-12-09): Growth Credits $47/mo (1,500–2,000 credits/mo), Supersonic $97/mo (5,000–7,500), Hyper Credits from $197/mo (10K–200K), Enterprise custom (200,000+). Credits are for lead data, not sending. Re-read 2026-12-16 unchanged: Growth $47 ($37.60 yearly), Supersonic $97 ($87.30), Hyper Credits from $197 ($177.30), Enterprise custom; VIP custom.',
      'Outreach + Credits bundles (Starter $94, Scale $194, Agency $555 per month billed monthly) were listed when checked 2026-12-07. They were not shown on 2026-12-09, when the page had only separate Outreach, Credits and VIP tabs, so they may no longer be offered.',
      'VIP tab (2026-12-09): custom pricing (book a call) for done-for-you setup, a dedicated account manager, a shared Slack channel and a GTM engineer.',
      'Team seats: the feature table lists “Invite team members” without a number (2026-12-09); per-plan seat limits are not stated.',
      'No free trial is stated on the official pricing page (re-checked 2026-12-12, 2026-12-13, 2026-12-14, 2026-12-15, 2026-12-16 and 2026-12-17; no promo banner seen).',
      'The feature comparison table on the official page (checked 2026-12-07 and 2026-12-08) only compares Growth and Hypergrowth; Light Speed limits are taken from its plan card.',
      'Re-checked 2027-01-01: Outreach prices unchanged (monthly / annual per month: Growth $47/$37.60, Hypergrowth $107/$85.58, Light Speed $358/$286.30, Enterprise custom); unlimited accounts and warmup; no free trial mentioned. The Yearly switch worked on the first try; the yearly view again showed Light Speed as “500 000+” / “100 000+” (display quirk).',
    ],
  },
  {
    id: 'smartlead',
    name: 'Smartlead',
    url: 'https://www.smartlead.ai',
    pricingUrl: 'https://www.smartlead.ai/pricing',
    checked: '2026-12-31',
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
      'Prices, send limits, and contact limits were browser-confirmed on https://www.smartlead.ai/pricing on 2026-12-06 and re-checked unchanged on 2026-12-07, 2026-12-08, 2026-12-09, 2026-12-10, 2026-12-12, 2026-12-13, 2026-12-14, 2026-12-15, 2026-12-16 and 2026-12-17 (monthly and yearly; the yearly view is the default and is tagged “17% OFF”). Annual billing saves 17%. There is no lock-in contract; cancel anytime.',
      'The official pricing page lists 2,000 verified prospect emails on Base and 30,000 on Pro, and lists 50,000 as included on Unlimited Smart and 170,000 on Unlimited Prime. Re-read 2026-12-17 with the contact and send limits (Base 2,000 / 6,000; Pro 30,000 / 90,000; Unlimited Smart unlimited / 150,000; Unlimited Prime unlimited / 500,000): all matched.',
      'A free trial (no card required) and a 50% off first month offer were shown on the pricing page. On 2026-12-09 the page showed “Start Free Trial” / “Try for free and pick a plan later” and “50% off on your first month on any plan”; no trial length is stated. On 2026-12-13 the banner “Sign up now and get 50% off on your first month on any plan” and the Start Free Trial / “Try for free and pick a plan later” links were shown again; “no card” was not seen in the page text read that day (not re-confirmed, not removed). On 2026-12-14 “Try for free and pick a plan later” and “50% off your first month on any plan” were shown again; no trial length and no “no card” wording were read (not re-confirmed, not removed). On 2026-12-15 the FAQ said there is a free trial and no credit card is required, still without a trial length, and the 50% off first month banner was shown. On 2026-12-16 the page again said “Try for free and pick a plan later” with no trial length (“no card” not re-read) and showed “Sign up now and get 50% off on your first month on any plan”. On 2026-12-17 the page again said “Try for free and pick a plan later” with no trial length (“no card” not re-read) and showed a “50% off on your first month on any plan” banner (an introductory offer; terms not read).',
      'Per-plan user/seat and mailbox limits are not shown on the pricing page as read on 2026-12-09 (the feature list names “Clients / Workspace” but the values were not read).',
      'Whitelabeling: $29/month per client workspace (from Pro); Unlimited Prime includes 3 (last confirmed 2026-12-07; the related FAQ and feature rows did not expand on 2026-12-08, and on 2026-12-09 $29 and $39 add-on rates appeared on several plans without a label).',
      'Mailbox add-ons listed 2026-12-08 and again 2026-12-09 (SmartSenders): Google/Outlook mailboxes $4.50/mo each + $13 per domain per year; SMTP $3.99/mo + $19 per domain per year; pre-warmed mailboxes $9/mo each + $18 per domain per year. Also listed 2026-12-09: InfraInbox Outlook mailboxes $5/mo each + $16 per domain per year.',
      'On 2026-12-10 the page showed an unlabelled $59/mo add-on on Base and Pro; on 2026-12-12 it was shown as extra verified emails at $59/month on Base and Pro (“Add-on $59/month” still shown on Base and Pro on 2026-12-14). Unlimited Smart and Unlimited Prime list a “FREE /month Premium (Eligible for Ultrapremium)” line whose meaning was not confirmed.',
      'Optional marketplace mailboxes are priced separately (listed from $3.99 to $9 per mailbox per month).',
    ],
  },
  {
    id: 'lemlist',
    name: 'lemlist',
    url: 'https://www.lemlist.com',
    pricingUrl: 'https://www.lemlist.com/pricing',
    checked: '2026-12-31',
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
      { name: 'Enterprise', monthly: 'Custom', includes: ['Everything in Multichannel', '5+ senders per user', 'Unlimited emails & messages', '200 calling minutes per user per month', 'SSO/SAML, custom roles', 'Dedicated account manager'], status: 'verified', note: 'Unlimited emails & messages and 200 calling minutes per user per month added from the 2026-12-12 check.' },
    ],
    pricingNotes: [
      'Prices and plan limits were browser-confirmed on https://www.lemlist.com/pricing on 2026-12-06 and re-checked unchanged on 2026-12-07, 2026-12-08, 2026-12-09, 2026-12-10, 2026-12-12, 2026-12-13 and 2026-12-14 (14-day free trial shown again on 2026-12-12). On 2026-12-09 the page showed “Start free trial” buttons without a trial length (the 14-day length was read earlier). On 2026-12-13 Email ($69 monthly / $62 quarterly / $55 yearly) and Multichannel ($109 monthly / $87 yearly) matched; the Multichannel quarterly price ($99) was not re-read that day, and the page text again showed only “Start free trial” buttons, without the 14-day length (not re-confirmed on 2026-12-13). On 2026-12-14 Email ($69 / $62 / $55) and Multichannel ($109 / $99 / $87, monthly / quarterly / yearly) all matched, and the 14-day trial length was re-confirmed in the pricing FAQ. On 2026-12-15 all six figures matched again and the FAQ again confirmed the 14-day trial (Multichannel features plus 200 credits; card requirement not stated). On 2026-12-16 Email ($69 / $62 / $55) and Multichannel ($109 / $99 / $87) matched again, as did the enrichment ($20 monthly / $16 yearly) and buying intent signals ($29 monthly / $21 yearly) add-ons; 14-day trial shown. On 2026-12-17 Email ($69 / $62 / $55) and Multichannel ($109 / $99 / $87, monthly / quarterly / yearly) matched again; 14-day trial shown (Multichannel features except in-app calls, plus 200 credits). Add-ons and Email volume tiers were not re-read that day.',
      'Email plan volume tiers (read 2026-12-16, monthly / yearly per month): 50K $69 / $55, 100K $89 / $71, 200K $159 / $127, 500K $359 / $287, 1M $659 / $527; custom volume via sales. Quarterly prices for the higher tiers were not recorded.',
      'The Multichannel plan has a user selector on the official page; the Multichannel prices shown here are for 1 user.',
      'Yearly billing shows 20% off; quarterly billing shows 10% off (per the page toggle). Email is $62/month and Multichannel is $99/month when billed quarterly.',
      'Data enrichment add-on: $20/month billed monthly, $18/month billed quarterly, or $16/month billed yearly, for 2,000 credits.',
      'The comparison table lists unlimited contacts (2026-12-09). The Multichannel user count is set with a selector and not stated as a number.',
      'Buying intent signals add-on (seen 2026-12-08): $29/month billed monthly, $23 quarterly or $21 yearly, for 100 signals/month.',
    ],
  },
  {
    id: 'woodpecker',
    name: 'Woodpecker',
    url: 'https://woodpecker.co',
    pricingUrl: 'https://woodpecker.co/pricing/',
    checked: '2027-01-01',
    tagline: 'Cold email and LinkedIn outreach with unlimited team members and email accounts.',
    bestFor: 'Small teams and agencies that want predictable, per-volume pricing',
    entryMonthly: '$39',
    entryYearly: '$26',
    entryStatus: 'verified',
    mailboxes: 'Unlimited email accounts & team members',
    leadData: 'Lead Finder credits included on Email plans (100 on the 5,000-email tier up to 1,200 on the 1,000,000 tier)',
    multichannel: 'Yes — Multichannel plan (email + LinkedIn)',
    trial: '14-day free trial with all features, no credit card required (pricing FAQ: 14 days or 500 cold emails, whichever comes first)',
    schemaPrice: 39,
    plans: [
      {
        name: 'Email (5,000 emails/mo)',
        monthly: '$39',
        yearly: '$26',
        note: 'Regular annual price. The 40% year-end offer seen 2026-12-07 to 2026-12-31 ended; annual billing is shown as “Save 33%” as of 2027-01-01.',
        includes: ['5,000 emails sent/month', 'Unlimited contacts', 'Unlimited email verification', '3 warm-ups', '100 Lead Finder credits', 'Unlimited team members', 'Unlimited email accounts'],
        status: 'verified',
      },
      {
        name: 'Email (50,000 emails/mo)',
        monthly: '$79',
        yearly: '$52.66',
        note: 'Regular annual price. The 40% year-end offer seen 2026-12-07 to 2026-12-31 ended; annual billing is shown as “Save 33%” as of 2027-01-01.',
        includes: ['50,000 emails sent/month', '10 warm-ups', '250 Lead Finder credits'],
        status: 'verified',
      },
      {
        name: 'Email (100,000 emails/mo)',
        monthly: '$119',
        yearly: '$79.33',
        note: 'Regular annual price. The 40% year-end offer seen 2026-12-07 to 2026-12-31 ended; annual billing is shown as “Save 33%” as of 2027-01-01.',
        includes: ['100,000 emails sent/month', '15 warm-ups', '300 Lead Finder credits'],
        status: 'verified',
      },
      {
        name: 'Email (250,000 emails/mo)',
        monthly: '$219',
        yearly: '$146',
        note: 'Regular annual price. The 40% year-end offer seen 2026-12-07 to 2026-12-31 ended; annual billing is shown as “Save 33%” as of 2027-01-01.',
        includes: ['250,000 emails sent/month', '30 warm-ups', '450 Lead Finder credits'],
        status: 'verified',
      },
      {
        name: 'Email (500,000 emails/mo)',
        monthly: '$499',
        yearly: '$332.66',
        note: 'Regular annual price. The 40% year-end offer seen 2026-12-07 to 2026-12-31 ended; annual billing is shown as “Save 33%” as of 2027-01-01.',
        includes: ['500,000 emails sent/month', '65 warm-ups', '800 Lead Finder credits'],
        status: 'verified',
      },
      {
        name: 'Email (1,000,000 emails/mo)',
        monthly: '$999',
        yearly: '$666',
        note: 'Regular annual price. The 40% year-end offer seen 2026-12-07 to 2026-12-31 ended; annual billing is shown as “Save 33%” as of 2027-01-01.',
        includes: ['1,000,000 emails sent/month', '95 warm-ups', '1,200 Lead Finder credits'],
        status: 'verified',
      },
      {
        name: 'Multichannel (5,000 emails + 1 LinkedIn account)',
        monthly: '$68',
        yearly: '$55',
        note: 'Regular annual price. The year-end offer seen 2026-12-07 to 2026-12-31 ended; as of 2027-01-01 this tier is $55/mo billed annually.',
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
      'Prices and limits were browser-confirmed on https://woodpecker.co/pricing/ on 2026-12-07. On 2026-12-08 the Email 5,000 ($39 / $23.33), Multichannel ($68 / $52.33) and LinkedIn ($29) prices were re-checked unchanged. On 2026-12-09 all six Email tiers (monthly and annual), the warm-ups and Lead Finder credits per tier, Multichannel and LinkedIn were re-read and matched. On 2026-12-12 all six Email and all six Multichannel tiers (monthly and annual) and the $29 LinkedIn plan were re-read and matched again. On 2026-12-13 the 5,000-email Email ($39 / $23.33), Multichannel ($68 / $52.33) and LinkedIn ($29) prices were re-read and matched; the 50,000 to 1,000,000-email tiers were not re-read that day. On 2026-12-14 the same three prices were re-read and matched again (14-day free trial, no card; higher tiers not re-read). On 2026-12-15 all six Email tiers (monthly and annual), the 5,000-email Multichannel tier ($68 / $52.33) and LinkedIn ($29) were re-read and matched; trial 14 days or 500 emails, no credit card. On 2026-12-16 the 5,000-email Email ($39 / $23.33), Multichannel ($68 / $52.33) and LinkedIn ($29) prices were re-read and matched; prices for the 50,000 to 1,000,000-email tiers were not re-read that day. On 2026-12-17 the same three prices ($39 / $23.33, $68 / $52.33, $29) were re-read and matched; trial 14 days or 500 cold emails, no card; the 50,000 to 1,000,000-email tiers were not re-read. Monthly prices were unchanged from 2026-12-06. Yearly figures are effective monthly prices when billed annually.',
      'Yearly prices are regular annual prices as of 2027-01-01: the 40% year-end offer seen 2026-12-07 to 2026-12-31 ended, and the annual toggle now shows “Save 33%”. Under the offer, the 5,000-email tier was $23.33 per month billed annually; it is now $26.',
      'Warm-ups and Lead Finder credits included per Email tier (as shown 2026-12-07): 5,000 emails 3 / 100; 50,000 10 / 250; 100,000 15 / 300; 250,000 30 / 450; 500,000 65 / 800; 1,000,000 95 / 1,200.',
      'Trial: 14-day free trial with all features and no credit card; the pricing FAQ says the trial lasts 14 days or 500 cold emails, whichever comes first (re-read 2026-12-12; the page says the trial can be extended via chat). Re-read 2026-12-13: 14 days or 500 cold emails, whichever limit is reached first, no credit card required.',
      'Optional add-ons (extra warm-ups, emails and domains, Lead Finder credits, integrations, Agency Panel) are listed separately. On 2026-12-12 they all showed $0 on the page; what that means (included or not priced on the page) was not confirmed (verify).',
      'Multichannel follows the same email-volume dropdown. On 2027-01-01 the 5,000-email tier was $68 monthly / $55 per month billed annually. Monthly prices for the higher tiers, last confirmed 2026-12-28: 50,000 $108; 100,000 $148; 250,000 $248; 500,000 $528; 1,000,000 $1,028. The earlier annual prices for those higher tiers were recorded during the year-end offer; their current annual prices were not confirmed on 2027-01-01 (verify on Woodpecker’s pricing page).',
      'LinkedIn plan (2026-12-09): $29/mo for 1 LinkedIn account with up to 250 direct messages/day, 50 InMails/mo, 30 connection requests/day, 500 profile visits/day and 100 Lead Finder credits. The same $29 was shown in the monthly and annual views; whether the annual discount applies is not confirmed (the annual LinkedIn price was not captured on 2026-12-12 either; on 2026-12-13 the annual view again showed $29/mo, but whether that is a discounted annual price is still not confirmed; verify).',
      'Workshops (2026-12-09): $2,000 one-time for 4 two-hour sessions; each extra session $500.',
      'Re-checked 2027-01-01: the year-end offer ended and annual Email prices returned to $26 / $52.66 / $79.33 / $146 / $332.66 / $666 per month; Multichannel 5,000 is $55 per month billed annually. Monthly Email prices, warm-ups, Lead Finder credits, LinkedIn ($29/mo in both views) and the 14-day no-card trial are unchanged.',
    ],
  },
  {
    id: 'saleshandy',
    name: 'Saleshandy',
    url: 'https://www.saleshandy.com',
    pricingUrl: 'https://www.saleshandy.com/pricing',
    checked: '2027-01-01',
    tagline: 'Cold email platform with a built-in B2B lead finder and multichannel sequences.',
    bestFor: 'Budget-conscious teams that want leads and sending in one tool',
    entryMonthly: '$41',
    entryYearly: '$34',
    entryStatus: 'verified',
    mailboxes: 'Unlimited email accounts connected; sender rotation up to 10 (Starter) / 100 (Pro) / 1,000 (Scale) accounts',
    leadData: '852M+ contacts; 1,500 (Starter) / 4,000 (Pro) / 8,000 (Scale) lead credits/month',
    multichannel: 'Email, calls, LinkedIn, WhatsApp, manual tasks',
    trial: '7-day free trial, no credit card required (FAQ: up to 100 emails can be sent during the trial)',
    schemaPrice: 41,
    plans: [
      { name: 'Starter', monthly: '$41', yearly: '$34', includes: ['Single seat', 'Unlimited sequences', 'Unified inbox', '2,000 active prospects', '6,000 emails sent/month', '1,500 lead credits/month'], status: 'verified' },
      { name: 'Pro', monthly: '$99', yearly: '$76', includes: ['Team of ten users', '30,000 active prospects', '100,000 emails sent/month', '4,000 lead credits/month'], status: 'verified' },
      { name: 'Scale', monthly: '$189', yearly: '$149', includes: ['No seat limit', 'Unlimited clients', 'Unlimited active prospects', '200,000 emails sent/month', '8,000 lead credits/month'], status: 'verified' },
    ],
    pricingNotes: [
      'Prices, sender-rotation limits, active-prospect caps, lead credits, and the 7-day free trial were browser-confirmed on https://www.saleshandy.com/pricing on 2026-12-06 (Compare Plans table) and re-checked unchanged on 2026-12-07, 2026-12-08, 2026-12-09, 2026-12-10, 2026-12-12, 2026-12-13, 2026-12-14, 2026-12-15, 2026-12-16 and 2026-12-17. The pricing FAQ says no more than 100 emails can be sent during the trial.',
      'Annual plans are billed upfront (Starter $408/yr, Pro $912/yr, Scale $1,788/yr). On 2026-12-08, 2026-12-09, 2026-12-10, 2026-12-12, 2026-12-13, 2026-12-14, 2026-12-15, 2026-12-16 and 2026-12-17 the page showed annual and monthly-billing prices side by side (no toggle): $41 / $99 / $189 per month if paid monthly. The annual saving is not labelled as a percentage, and on 2026-12-12 the page text did not make clear whether the annual figures are a discounted or the regular price (verify).',
      'Promo banner (2026-12-12, still shown 2026-12-13; not re-read 2026-12-14): “Get up to 50 Credits FREE” for verified email and phone data. Credit terms were not read.',
      'Trial (2026-12-13): the 7-day free trial was shown on all three plans; “no credit card” was not stated in the page text read that day, so the no-card wording rests on the earlier December checks (not re-confirmed on 2026-12-13). On 2026-12-14 the 7-day free trial and unlimited email accounts were shown again; “no credit card” was again not read (not re-confirmed). On 2026-12-15 the page showed the 7-day free trial with no credit card. On 2026-12-17 the 7-day free trial with no card was shown again.',
      'Emails sent per month (Compare Plans table, 2026-12-08): 6,000 on Starter, 100,000 on Pro, 200,000 on Scale. The top pricing table also lists higher volumes (200,000 / 300,000 / 600,000 / Contact Us) that may be higher send tiers; that mapping is not confirmed (verify on the vendor page). On 2026-12-14 the email-volume text rendered partly garbled; it was read as 6,000 / 100,000 / 200,000, consistent with the values kept here (verify). On 2026-12-15 the plans read 6,000 / 100,000 / 200,000 emails per month, with Scale’s 200,000 shown as raisable to 300,000 or 600,000. On 2026-12-17 the plans read 2,000 / 30,000 / unlimited active prospects, 6,000 / 100,000 / 200,000 emails per month and 1,500 / 4,000 / 8,000 lead finder credits, matching the values kept here; Enterprise custom.',
      'Seats (2026-12-10, unchanged 2026-12-12 and 2026-12-17): 1 user on Starter, 10 users on Pro, unlimited users on Scale.',
      'Enterprise (2026-12-09): custom pricing, lists SSO and whitelabel. Credits, Dialer and Inbox Placement add-ons are also listed; their prices were not read.',
      'Email Infrastructure add-on (2026-12-08, unchanged 2026-12-09, 2026-12-12 and 2026-12-13): mailboxes $2.99 (annual fixed), $3.49 (annual flexi, 25-mailbox minimum) or $3.99 (quarterly) per mailbox per month, plus $14 per domain per year.',
      'Re-checked 2027-01-01: prices, limits and the 7-day free trial with no card unchanged (monthly / annual per month: Starter $41/$34, Pro $99/$76, Scale $189/$149, Enterprise custom); monthly and annual prices shown together with no toggle.',
    ],
  },
  {
    id: 'apollo',
    name: 'Apollo',
    url: 'https://www.apollo.io',
    pricingUrl: 'https://www.apollo.io/pricing',
    checked: '2026-12-31',
    tagline: 'Sales intelligence platform: B2B contact data on credits, plus email sequences, priced per seat.',
    bestFor: 'Sales teams that need contact data first, with sequences built in',
    entryMonthly: 'Free plan ($0); Basic $65/seat',
    entryYearly: 'Basic $49/seat',
    entryStatus: 'verified',
    mailboxes: '1 mailbox per user on Free and Basic (250 emails/day); unlimited Google/Microsoft + 5 SMTP mailboxes per user on Professional',
    leadData: 'Built-in B2B database on credits: 900 on Free; Basic 2,500 (monthly billing) or 30,000 (annual billing); Professional 4,000 or 48,000',
    multichannel: 'Email sequences; Advanced Dialer and Inbound sold as add-ons',
    trial: '14-day trial on Basic and Professional (on 2026-12-31 the trial button showed on Basic in the monthly-billing view only and on Professional in both views) with credits and access to most features, then upgrade or stay on the free plan; 75 trial credits as seen 2026-12-08; card requirement not confirmed',
    plans: [
      {
        name: 'Free',
        monthly: '$0',
        yearly: '$0',
        includes: ['900 credits', '2 sequences per team', '1 mailbox per user (Gmail only)', '250 emails/day', '5-chat AI Assistant limit'],
        status: 'verified',
        note: '900 credits is the figure in the annual-billing view; the monthly-billing view shows 75 credits (re-checked 2026-12-17).',
      },
      {
        name: 'Basic',
        monthly: '$65',
        yearly: '$49',
        includes: ['Per seat', '2,500 credits (monthly billing) / 30,000 (annual billing)', 'Unlimited sequences', '1 mailbox per user', '250 emails/day', '5 workflows per team'],
        status: 'verified',
        note: 'Per seat per month. All seats on an account must be on the same plan.',
      },
      {
        name: 'Professional',
        monthly: '$99',
        yearly: '$79',
        includes: ['Per seat', '4,000 credits (monthly billing) / 48,000 (annual billing)', 'Unlimited sequences + A/Z testing', 'Unlimited Google/Microsoft mailboxes + 5 SMTP mailboxes per user', 'Unlimited daily sends', '50 workflows per team'],
        status: 'verified',
        note: 'Marked “Most popular”. “Start 14-day trial” button (re-confirmed 2026-12-17); the FAQ says the trial includes credits and access to most features. The 75-credit trial figure was seen on 2026-12-08 and not re-confirmed on 2026-12-17.',
      },
      {
        name: 'Organization',
        monthly: 'Custom',
        yearly: 'Custom (billed annually)',
        includes: ['Custom credits', 'Unlimited Google/Microsoft mailboxes + 15 SMTP mailboxes per user', 'Unlimited daily sends', '500 workflows per team'],
        status: 'verified',
        note: 'No published price. The annual-billing view says “Custom Pricing, billed annually”; the monthly-billing view says “Custom Pricing, Annual Only”. No seat minimum is stated on the page. Source: https://www.apollo.io/pricing, checked 2026-12-08 and re-checked 2026-12-17 (unchanged; 15 SMTP mailboxes).',
      },
    ],
    pricingNotes: [
      'Prices and limits were browser-read on https://www.apollo.io/pricing on 2026-12-08 and re-checked in the browser on 2026-12-17 (no price or limit changes; Free shows 900 credits in the annual view and 75 in the monthly view; the “Start 14-day trial” button appears on Professional, and on Basic in the monthly view). Re-checked 2026-12-29: prices and limits unchanged; the “Start 14-day trial” button now appears on both Basic and Professional in the annual view as well as the monthly view. Prices are per seat per month; annual billing shows “Save 24%”. Re-checked 2026-12-31: prices, credits, limits and add-ons unchanged; the “Start 14-day trial” button showed on Basic in the monthly view only (not in the annual view, unlike 2026-12-29) and on Professional in both views; the FAQ still says the trial includes 75 credits. Annual is a 12-month commitment; monthly is cancel anytime.',
      'Credits are pooled across the team, reset each billing cycle and do not roll over. Credit costs listed: email 1, phone number 8, enrichment 1–8, AI research 1 per run, US dialer 1 per 30 seconds.',
      'Free and Basic cap sending at 250 emails/day with 1 mailbox per user (Free connects Gmail only). The page states no monthly email cap on paid plans and no contact cap.',
      'Add-ons (per team per month): Inbound Essentials $119 annual / $149 monthly, Inbound Max $639 / $799; Advanced Dialer $119 / $149.',
      'Whether a credit card is needed for the trial or free plan was not confirmed.',
    ],
  },
  {
    id: 'snov',
    name: 'Snov.io',
    url: 'https://snov.io',
    pricingUrl: 'https://snov.io/pricing',
    checked: '2026-12-31',
    tagline: 'Email finder, email verifier and multichannel (email + LinkedIn) outreach, priced by credits and recipients, with unlimited team seats.',
    bestFor: 'Teams that want lead finding, verification and outreach in one plan with unlimited seats',
    entryMonthly: 'Free Trial plan; Starter $49',
    entryYearly: 'Starter $36.75',
    entryStatus: 'verified',
    mailboxes: 'Unlimited sender account slots and unlimited warm-ups on paid plans (1 warm-up slot on Free Trial)',
    leadData: 'Credits for prospect search, email search and verification: 1,500 on Starter; 5,000 (Pro S); 20,000 (Pro M), 50,000 (Pro L), 100,000 (Pro Ultra)',
    multichannel: 'Email + LinkedIn multichannel campaigns; LinkedIn account slots sold separately ($69/mo monthly, $55/mo annual)',
    trial: 'Free Trial plan that renews every month (50 credits, 100 recipients, 25 enrichment tokens, 1 warm-up slot); some premium features not available',
    schemaPrice: 49,
    plans: [
      {
        name: 'Trial',
        monthly: '$0',
        yearly: '$0',
        includes: ['50 credits', '100 recipients', '25 enrichment tokens', '1 email warm-up slot', 'Unlimited senders'],
        status: 'verified',
        note: 'Renews every month. Integrations, bulk search, bulk verification, teamwork, email A/B testing, API & webhooks and export are not available in Trial.',
      },
      {
        name: 'Starter',
        monthly: '$49',
        yearly: '$36.75',
        includes: ['1,500 credits', '5,000 recipients', '100 enrichment tokens', 'Unlimited warm-ups', 'Unlimited monthly emails', 'Unlimited team seats', 'Unlimited prospect storage', '6,000 AI notetaker minutes (via Jevu)', 'Unlimited MCP requests', 'AI Assistant'],
        status: 'verified',
        note: 'Updated 2026-12-18 (previously $39/mo monthly, $29.25/mo annual, 1,000 credits, 75 enrichment tokens and 3 warm-ups on 2026-12-08).',
      },
      {
        name: 'Pro S',
        monthly: '$119',
        yearly: '$89.25',
        includes: ['5,000 credits', '25,000 recipients', '150 enrichment tokens', 'Unlimited warm-ups', 'Unlimited monthly emails', 'Unlimited team seats', '12,000 AI notetaker minutes (via Jevu)'],
        status: 'verified',
        note: 'Updated 2026-12-18 (previously $99/mo monthly, $74.25/mo annual on 2026-12-08).',
      },
      {
        name: 'Pro M',
        monthly: '$219',
        yearly: '$164.25',
        includes: ['20,000 credits', '50,000 recipients', '300 enrichment tokens', 'Unlimited warm-ups', 'Unlimited monthly emails', 'Unlimited team seats', '12,000 AI notetaker minutes (via Jevu)'],
        status: 'verified',
        note: 'Updated 2026-12-21 (previously $189/mo monthly, $141.75/mo annual on 2026-12-08).',
      },
      {
        name: 'Pro L',
        monthly: '$419',
        yearly: '$314.25',
        includes: ['50,000 credits', '100,000 recipients', '500 enrichment tokens', 'Unlimited warm-ups', 'Unlimited monthly emails', 'Unlimited team seats', '18,000 AI notetaker minutes (via Jevu)'],
        status: 'verified',
        note: 'Updated 2026-12-21 (previously $369/mo monthly, $276.75/mo annual on 2026-12-08).',
      },
      {
        name: 'Ultra',
        monthly: '$799',
        yearly: '$599.25',
        includes: ['100,000 credits', '200,000 recipients', '750 enrichment tokens', 'Unlimited warm-ups', 'Unlimited monthly emails', 'Unlimited team seats', '18,000 AI notetaker minutes (via Jevu)'],
        status: 'verified',
        note: 'Labeled “Pro Ultra” on snov.io/pricing. Updated 2026-12-21 (previously $738/mo monthly, $553.50/mo annual on 2026-12-08).',
      },
      {
        name: 'Custom Ultra',
        monthly: 'Custom',
        includes: ['From 200,000 credits', 'From 400,000 recipients', '750 enrichment tokens', 'Unlimited warm-ups', '18,000 AI notetaker minutes (via Jevu)', 'Unused credits rollover'],
        status: 'verified',
      },
    ],
    pricingNotes: [
      'Starter ($49/mo monthly, $36.75/mo annual — Save $147/year), Pro S ($119/mo monthly, $89.25/mo annual — Save $357/year), Custom Ultra, Trial and LinkedIn Automation were re-read from https://snov.io/pricing on 2026-12-18. Starter moved up from $39/mo ($29.25 annual) with 1,500 credits (up from 1,000), 100 enrichment tokens (up from 75), unlimited warm-ups (up from 3), 6,000 AI notetaker minutes via Jevu, unlimited MCP requests and AI Assistant; Pro S moved up from $99/mo ($74.25 annual) and adds 12,000 AI notetaker minutes via Jevu.',
      'Pro M ($219/mo monthly, $164.25/mo annual — Save $657/year), Pro L ($419/mo monthly, $314.25/mo annual — Save $1,257/year) and Pro Ultra ($799/mo monthly, $599.25/mo annual — Save $2,397/year) were browser-checked on 2026-12-21; all three increased from their 2026-12-08 prices ($189/$141.75, $369/$276.75 and $738/$553.50) and include unlimited monthly emails plus Jevu AI notetaker minutes (12,000 on Pro M; 18,000 on Pro L and Pro Ultra).',
      'The page opens on the Annual view (“Save 25%”); the toggle offers Monthly, 3-months (-5%) and Annual. Yearly figures are effective monthly prices when billed annually.',
      'Credits are spent on prospect search, email search and email verification (1 credit each). Recipients are leads you contact: 1 recipient is charged on first contact by email or LinkedIn, and follow-ups to that recipient in the same billing period are free.',
      'Unused credits expire every 30 days but can roll over on an annual plan or with plan renewal enabled; unused recipients expire after 30 days and do not roll over. Free plan enrichment tokens renew every 30 days; purchased token packages are valid for 90 days.',
      'LinkedIn account slots are not included in the price and are purchased separately at $69/mo per slot (monthly) or $55/mo per slot (annual), with a 7-day free trial and volume discounts noted up to 71% (as low as $20/mo per slot). LinkedIn Automation can also be used standalone without a Sales Suite subscription.',
      'All Sales Suite plans list unlimited team seats, unlimited sender slots, unlimited follow-ups and unlimited campaigns.',
    ],
  },
  {
    id: 'mailshake',
    name: 'Mailshake',
    url: 'https://mailshake.com',
    pricingUrl: 'https://mailshake.com/pricing/',
    checked: '2026-12-31',
    tagline: 'Cold email and sales engagement: email sequences, a built-in phone dialer and social steps, with a Data Finder add-on.',
    bestFor: 'Teams that want cold email plus built-in phone calling in one sequence',
    entryMonthly: '$29',
    entryYearly: '$25',
    entryStatus: 'verified',
    mailboxes: '1 email address on Starter, 2 on Email Outreach, 10 on Sales Engagement; unlimited on the Agency plan (talk to sales)',
    leadData: '50 Data Finder credits on Starter and Email Outreach, 2,500 on Sales Engagement; Data Finder add-on $19/mo ($17/mo yearly)',
    multichannel: 'Phone dialer on Sales Engagement (5 phone numbers, power dialer); site mentions social steps; LinkedIn not named on the pricing page',
    trial: 'No free trial (pricing FAQ: payment is collected up front)',
    schemaPrice: 29,
    plans: [
      {
        name: 'Starter',
        monthly: '$29',
        yearly: '$25',
        includes: ['1 email address per account', '1,500 email sends/month', 'Unlimited uploaded contacts', '50 free Data Finder credits', 'Unlimited email warmup', 'Unlimited email verification', 'A/B testing'],
        status: 'verified',
        note: 'First read from the official pricing page HTML on 2026-12-11; browser-confirmed on 2026-12-17 (unchanged).',
      },
      {
        name: 'Email Outreach',
        monthly: '$49',
        yearly: '$45',
        includes: ['Unlimited users', '2 email addresses per account', 'Unlimited email sends/month', 'Unlimited uploaded contacts', '50 free Data Finder credits', 'Email rotation', 'Unified inbox', 'Salesforce / Pipedrive / HubSpot integrations'],
        status: 'verified',
        note: 'Marked “Most Popular”. First read from the pricing page HTML on 2026-12-11; browser-confirmed on 2026-12-17 (unchanged).',
      },
      {
        name: 'Sales Engagement',
        monthly: '$99',
        yearly: '$85',
        includes: ['Unlimited users', '10 email addresses per account', 'Unlimited email sends/month', '2,500 free Data Finder credits', '5 phone numbers', 'Power phone dialer', 'Unlimited free dialer minutes to North American numbers', 'Phone scripts, custom tasks, 1-on-1 onboarding call'],
        status: 'verified',
        note: 'Described on the page as “for advanced outreach programs that need a multichannel solution”. First read from the pricing page HTML on 2026-12-11; browser-confirmed on 2026-12-17 (unchanged).',
      },
      {
        name: 'Agency',
        monthly: 'Custom',
        includes: ['All of Sales Engagement', 'Unlimited email addresses', 'Talk to sales (no published price)'],
        status: 'verified',
      },
    ],
    pricingNotes: [
      'Prices and limits were first read from the official pricing page HTML (https://mailshake.com/pricing/) via a plain HTTP fetch on 2026-12-11 and then browser-confirmed on 2026-12-17 (no price or limit changes). The page has a Monthly / Yearly toggle; yearly figures are the per-month prices shown in the Yearly view ($25 / $45 / $85, next to $29 / $49 / $99). Whether yearly plans are billed upfront is not stated.',
      'Billing is based on your plan and any add-on mailboxes, according to the pricing FAQ (read 2026-12-29). Starter includes 1 user and 1 connected email address; Email Outreach, Sales Engagement and the Agency Plan include unlimited users.',
      'Free trial: none (re-confirmed 2026-12-17). The pricing FAQ says “No, we collect payment up front” and points to concierge onboarding and support resources instead. Plans can be cancelled before the renewal date.',
      'Add-ons: Data Finder $19/mo ($17/mo yearly); Ready to Use Mailboxes $12/mo ($11/mo yearly). How many mailboxes or credits each add-on price covers was not stated in the page text.',
      'Channels: the phone dialer is listed on Sales Engagement. Mailshake’s homepage describes multi-channel outreach “across phone, email, and social” and a Social Automation feature; LinkedIn is not named on the pricing, features or home pages as read on 2026-12-11 (verify which social networks are supported).',
      'Agencies: the FAQ recommends that each client creates its own team (the client is billed) and adds the agency as a user.',
    ],
  },
];

/** Date a tool's pricing was last read (per-tool `checked`, else the shared CHECKED date). */
export const checkedOf = (id: string) => TOOLS.find((x) => x.id === id)?.checked ?? CHECKED;

export const toolById = (id: string) => {
  const t = TOOLS.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown tool id: ${id}`);
  return t;
};
