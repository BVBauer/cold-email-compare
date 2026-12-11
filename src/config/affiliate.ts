/**
 * ALL affiliate links live here. Components never hard-code vendor URLs for CTAs.
 *
 * HOW TO USE: apply to each program (see README.md), then paste your tracked link into `url`
 * and set `placeholder: false`. Until then `url` is the vendor's plain homepage (untracked).
 *
 * Every CTA renders with rel="sponsored nofollow noopener" (see AffiliateLink.astro).
 */
export interface AffiliateLink {
  url: string;
  placeholder: boolean;
  program: string;      // where to apply
  applyUrl: string;     // signup / application page (verified to load 2026-12-05)
}

export const AFFILIATE_LINKS: Record<string, AffiliateLink> = {
  instantly: {
    url: 'https://instantly.ai/', // plain vendor homepage — PartnerStack application declined Dec 7, 2026
    placeholder: true,
    program: 'Instantly Affiliate (PartnerStack)',
    applyUrl: 'https://instantly.ai/affiliate',
  },
  smartlead: {
    url: 'https://smartlead.ai?via=bv', // live referral link
    placeholder: false,
    program: 'Smartlead Affiliate Program',
    applyUrl: 'https://www.smartlead.ai/affiliate-partners',
  },
  lemlist: {
    url: 'https://www.lemlist.com/', // REPLACE with your lemlist affiliate link
    placeholder: true,
    program: 'lemlist Affiliate Program',
    applyUrl: 'https://www.lemlist.com/affiliates',
  },
  woodpecker: {
    url: 'https://woodpecker.co/?red=coldem29e02a', // live referral link
    placeholder: false,
    program: 'Woodpecker Referral Partner Program',
    applyUrl: 'https://woodpecker.co/partner-program/referral/',
  },
  saleshandy: {
    url: 'https://www.saleshandy.com/?via=bv', // live referral link
    placeholder: false,
    program: 'Saleshandy Affiliate Program',
    applyUrl: 'https://www.saleshandy.com/affiliate-program',
  },
  apollo: {
    url: 'https://www.apollo.io/', // plain vendor homepage — not yet applied to the Apollo affiliate program
    placeholder: true,
    program: 'Apollo.io affiliate program – not yet applied',
    applyUrl: 'https://www.apollo.io/partners/affiliates', // "Affiliate Partner Program" page, HTTP 200 via plain fetch on 2026-12-08
  },
  snov: {
    url: 'https://snov.io?fp_ref=bryan-34065f', // live referral link (Snov.io affiliate program approved)
    placeholder: false,
    program: 'Snov.io Affiliate Program',
    applyUrl: 'https://snov.io/affiliate-program',
  },
  mailshake: {
    url: 'https://mailshake.com/', // plain vendor homepage — not yet applied to the Mailshake affiliate program
    placeholder: true,
    program: 'Mailshake Affiliate Program – not yet applied',
    applyUrl: 'https://mailshake.com/affiliate-program/', // linked from the Mailshake site footer; HTTP 200 via plain fetch on 2026-12-11
  },
  // Seller platforms (docs/PLATFORM_RESEARCH_2026-12-07.md). Links stay plain until an official affiliate link exists.
  gumroad: {
    url: 'https://gumroad.com/', // plain link — no Gumroad program for referring sellers found
    placeholder: true,
    program: 'None found (Gumroad Affiliates pays 10% on sales of other sellers\' Discover products, not on seller sign-ups)',
    applyUrl: 'https://gumroad.com/help/article/333-affiliates-on-gumroad',
  },
  etsy: {
    url: 'https://www.etsy.com/', // plain link — Etsy Affiliates (Rakuten) is for referring shoppers; commission % not stated on Etsy Help
    placeholder: true,
    program: 'Etsy Affiliates Program (Rakuten) — not a seller-referral program',
    applyUrl: 'https://help.etsy.com/hc/en-us/articles/360000335987',
  },
  payhip: {
    url: 'https://payhip.com/', // TODO: replace with the tracked link after approval to the Payhip Partner Program (50% recurring, $50 payout threshold, PayPal)
    placeholder: true,
    program: 'Payhip Partner Program (50% recurring)',
    applyUrl: 'https://payhip.com/partner-program',
  },
  stan: {
    url: 'https://stan.store/', // TODO: replace with referral link — Stan Referral Program (20% recurring) needs an active Stan subscription
    placeholder: true,
    program: 'Stan Referral Program (20% recurring; requires an active Stan subscription)',
    applyUrl: 'https://help.stan.store/article/89-what-is-stans-referral-program',
  },
};

export function affiliateUrl(id: string): string {
  const link = AFFILIATE_LINKS[id];
  if (!link) throw new Error(`No affiliate link configured for "${id}" in src/config/affiliate.ts`);
  return link.url;
}
