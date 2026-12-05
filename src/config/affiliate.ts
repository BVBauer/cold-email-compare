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
    url: 'https://instantly.ai/', // REPLACE with your PartnerStack link
    placeholder: true,
    program: 'Instantly Affiliate (PartnerStack)',
    applyUrl: 'https://instantly.ai/affiliate',
  },
  smartlead: {
    url: 'https://www.smartlead.ai/', // REPLACE with your Smartlead partner link
    placeholder: true,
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
    url: 'https://woodpecker.co/', // REPLACE with your Woodpecker partner link
    placeholder: true,
    program: 'Woodpecker Referral Partner Program',
    applyUrl: 'https://woodpecker.co/partner-program/referral/',
  },
  saleshandy: {
    url: 'https://www.saleshandy.com/', // REPLACE with your Saleshandy affiliate link
    placeholder: true,
    program: 'Saleshandy Affiliate Program',
    applyUrl: 'https://www.saleshandy.com/affiliate-program',
  },
};

export function affiliateUrl(id: string): string {
  const link = AFFILIATE_LINKS[id];
  if (!link) throw new Error(`No affiliate link configured for "${id}" in src/config/affiliate.ts`);
  return link.url;
}
