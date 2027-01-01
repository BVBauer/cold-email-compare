/**
 * Public price change log (/price-changes/). Built ONLY from changes recorded in src/data/tools.ts and its git history.
 * Add an entry whenever a pricing audit changes a figure in tools.ts (same commit). Never add an entry you did not record.
 */
export interface PriceChange {
  date: string;      // ISO date the change was recorded (vendor page read that day)
  toolId: string;    // id in tools.ts
  kind: 'change' | 'added' | 'clarified';
  summary: string;
  rows?: { plan: string; field: string; before: string; after: string }[];
  source: string;    // official vendor page
  commit: string;    // short git hash where it was recorded
}

export const PRICE_CHANGES: PriceChange[] = [
  {
    date: '2027-01-01', toolId: 'woodpecker', kind: 'change', commit: 'HEAD', source: 'https://woodpecker.co/pricing/',
    summary: 'Woodpecker’s 40% year-end offer on annual plans, seen 2026-12-07 to 2026-12-31, ended. Yearly prices returned to the regular annual prices; the annual toggle now shows “Save 33%”. Monthly prices, limits and the 14-day no-card trial did not change.',
    rows: [
      { plan: 'Email (5,000 emails/mo)', field: 'Yearly, per month', before: '$23.33', after: '$26' },
      { plan: 'Email (50,000 emails/mo)', field: 'Yearly, per month', before: '$47.33', after: '$52.66' },
      { plan: 'Email (100,000 emails/mo)', field: 'Yearly, per month', before: '$71.33', after: '$79.33' },
      { plan: 'Email (250,000 emails/mo)', field: 'Yearly, per month', before: '$131.33', after: '$146' },
      { plan: 'Email (500,000 emails/mo)', field: 'Yearly, per month', before: '$299.33', after: '$332.66' },
      { plan: 'Email (1,000,000 emails/mo)', field: 'Yearly, per month', before: '$599.33', after: '$666' },
      { plan: 'Multichannel (5,000 emails + 1 LinkedIn account)', field: 'Yearly, per month', before: '$52.33', after: '$55' },
    ],
  },
  {
    date: '2026-12-31', toolId: 'apollo', kind: 'clarified', commit: 'HEAD', source: 'https://www.apollo.io/pricing',
    summary: 'Browser audit: Apollo prices, credits, limits and add-ons unchanged. In the annual-billing view the “Start 14-day trial” button showed on Professional only again (on 2026-12-29 it also showed on Basic); the monthly view still shows it on both Basic and Professional.',
    rows: [
      { plan: 'Basic', field: 'Trial (annual view)', before: '14-day trial', after: 'No trial button (trial button in monthly view)' },
    ],
  },
  {
    date: '2026-12-29', toolId: 'mailshake', kind: 'clarified', commit: 'HEAD', source: 'https://mailshake.com/pricing/',
    summary: 'Mailshake prices unchanged. Its pricing page now says billing is based on the plan and any add-on mailboxes: Starter includes 1 user, and Email Outreach, Sales Engagement and Agency include unlimited users. Our earlier record (2026-12-17) described billing as per user.',
    rows: [
      { plan: 'Email Outreach and Sales Engagement', field: 'Billing basis', before: 'Per user', after: 'Based on the plan and add-on mailboxes; unlimited users' },
    ],
  },
  {
    date: '2026-12-29', toolId: 'apollo', kind: 'clarified', commit: 'HEAD', source: 'https://www.apollo.io/pricing',
    summary: 'Browser audit: Apollo prices, credits and limits unchanged. The “Start 14-day trial” button now appears on Basic as well as Professional in the annual-billing view (previously Professional only in that view; the monthly view already showed it on both).',
    rows: [
      { plan: 'Basic', field: 'Trial (annual view)', before: 'No trial button', after: '14-day trial' },
    ],
  },
  {
    date: '2026-12-21', toolId: 'snov', kind: 'change', commit: 'HEAD', source: 'https://snov.io/pricing',
    summary: 'Browser audit of Snov.io’s Pro tier buttons confirmed higher list prices on Pro M, Pro L and Pro Ultra (previously last read 2026-12-08), alongside unlimited monthly emails and Jevu AI notetaker minutes (12,000 on Pro M; 18,000 on Pro L and Pro Ultra). Starter and Pro S matched 2026-12-18.',
    rows: [
      { plan: 'Pro M', field: 'Monthly', before: '$189', after: '$219' },
      { plan: 'Pro M', field: 'Yearly, per month', before: '$141.75', after: '$164.25' },
      { plan: 'Pro L', field: 'Monthly', before: '$369', after: '$419' },
      { plan: 'Pro L', field: 'Yearly, per month', before: '$276.75', after: '$314.25' },
      { plan: 'Pro Ultra (Ultra)', field: 'Monthly', before: '$738', after: '$799' },
      { plan: 'Pro Ultra (Ultra)', field: 'Yearly, per month', before: '$553.50', after: '$599.25' },
    ],
  },
  {
    date: '2026-12-18', toolId: 'snov', kind: 'change', commit: 'HEAD', source: 'https://snov.io/pricing',
    summary: 'Starter and Pro S list prices increased while Starter limits expanded (1,500 credits, 100 enrichment tokens, unlimited warm-ups, plus Jevu AI notetaker minutes, MCP requests and AI Assistant). Pro M, Pro L and Ultra sit behind an interactive dropdown and were not re-read on 2026-12-18 (verify on snov.io/pricing).',
    rows: [
      { plan: 'Starter', field: 'Monthly', before: '$39', after: '$49' },
      { plan: 'Starter', field: 'Yearly, per month', before: '$29.25', after: '$36.75' },
      { plan: 'Starter', field: 'Credits / warm-ups', before: '1,000 credits / 3 warm-ups', after: '1,500 credits / Unlimited warm-ups' },
      { plan: 'Pro S', field: 'Monthly', before: '$99', after: '$119' },
      { plan: 'Pro S', field: 'Yearly, per month', before: '$74.25', after: '$89.25' },
    ],
  },
  {
    date: '2026-12-08', toolId: 'snov', kind: 'added', commit: 'c60f8aa', source: 'https://snov.io/pricing',
    summary: 'Started tracking Snov.io: Trial $0; Starter $39/mo ($29.25 billed yearly); Pro S $99 ($74.25); Pro M $189 ($141.75); Pro L $369 ($276.75); Ultra $738 ($553.50); Custom Ultra custom pricing.',
  },
  {
    date: '2026-12-08', toolId: 'apollo', kind: 'clarified', commit: 'c60f8aa', source: 'https://www.apollo.io/pricing',
    summary: 'Organization plan: still no published price. The monthly-billing view says “Custom Pricing, Annual Only” (the annual view says “billed annually”); no seat minimum stated. Previously marked “verify”.',
  },
  {
    date: '2026-12-08', toolId: 'apollo', kind: 'added', commit: '6960178', source: 'https://www.apollo.io/pricing',
    summary: 'Started tracking Apollo: Free $0; Basic $65/seat/mo ($49 billed yearly); Professional $99/seat/mo ($79 billed yearly); Organization custom pricing, billed annually.',
  },
  {
    date: '2026-12-07', toolId: 'woodpecker', kind: 'change', commit: 'a32dab0', source: 'https://woodpecker.co/pricing/',
    summary: 'Yearly prices dropped under a limited-time “Year-End Offer: 40% off annual plans” (end date not stated). Monthly prices did not change.',
    rows: [
      { plan: 'Email (5,000 emails/mo)', field: 'Yearly, per month', before: '$26', after: '$23.33' },
      { plan: 'Email (50,000 emails/mo)', field: 'Yearly, per month', before: '$52.66', after: '$47.33' },
      { plan: 'Email (100,000 emails/mo)', field: 'Yearly, per month', before: '$79.33', after: '$71.33' },
      { plan: 'Email (250,000 emails/mo)', field: 'Yearly, per month', before: '$146', after: '$131.33' },
      { plan: 'Email (500,000 emails/mo)', field: 'Yearly, per month', before: '$332.66', after: '$299.33' },
      { plan: 'Email (1,000,000 emails/mo)', field: 'Yearly, per month', before: '$666', after: '$599.33' },
      { plan: 'Multichannel (5,000 emails + 1 LinkedIn account)', field: 'Yearly, per month', before: '$55', after: '$52.33' },
    ],
  },
];

/** Re-checks that found no price change (from the CHECKED notes in tools.ts). */
export const NO_CHANGE_CHECKS: { date: string; text: string }[] = [
  { date: '2026-12-12', text: 'Instantly, Smartlead, lemlist, Woodpecker and Saleshandy re-checked in the browser: every recorded price and limit matched 2026-12-10 (Woodpecker’s Year-End Offer of 40% off annual plans still shown). Instantly’s Yearly switch worked this time and its yearly prices matched. Apollo, Snov.io and Mailshake were not re-checked.' },
  { date: '2026-12-09', text: 'Instantly, Smartlead, lemlist, Woodpecker and Saleshandy re-checked in the browser: every recorded price and limit matched 2026-12-08 (Woodpecker’s year-end offer still shown). Instantly’s Yearly toggle did not switch, so its yearly prices were not re-confirmed (last confirmed 2026-12-06), and its Outreach + Credits bundles were not shown, only separate Outreach, Credits and VIP tabs.' },
  { date: '2026-12-08', text: 'Instantly, Smartlead, lemlist, Woodpecker and Saleshandy re-checked in the browser: every price matched 2026-12-07 (Woodpecker’s year-end offer still shown).' },
  { date: '2026-12-07', text: 'Instantly, Smartlead, lemlist and Saleshandy matched the 2026-12-06 figures exactly.' },
];
