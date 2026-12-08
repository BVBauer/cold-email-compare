/**
 * Seller platforms: platforms businesses use to sell digital products (separate from the cold-email TOOLS in tools.ts,
 * so the homepage cold-email matrix is untouched). Fees were read from each platform's official pricing/fee/help pages
 * on SELLER_CHECKED. status 'verified' = stated on the platform's own page; 'verify' = not confirmed on an official page.
 * Raw notes: docs/PLATFORM_RESEARCH_2026-12-07.md
 */
import type { Status } from './tools';

export const SELLER_CHECKED = '2026-12-08';

export interface SellerPlatform {
  id: string;
  name: string;
  url: string;
  pricingUrl: string;
  tagline: string;
  bestFor: string;
  monthlyFee: string;
  platformFee: string;
  processing: string;
  marketplaceFee: string;
  payouts: string;
  downloads: string;
  sellerAffiliates: string;
  platformReferral: string;
  tax: string;
  ctaLabel: string;       // sticky CTA sidebar text (no "/mo" pricing implied)
  status: Status;
}

export const SELLER_PLATFORMS: SellerPlatform[] = [
  {
    id: 'gumroad',
    name: 'Gumroad',
    url: 'https://gumroad.com/',
    pricingUrl: 'https://gumroad.com/pricing',
    tagline: 'Sell digital products with no monthly fee; merchant of record for sales tax.',
    bestFor: 'Sellers who bring their own audience and want no monthly fee',
    monthlyFee: 'No monthly fee',
    platformFee: '10% + $0.50 per direct sale; 30% for sales through the Discover marketplace',
    processing: 'Card processing (2.9% + $0.30) and PayPal fees are extra on direct sales (help center); the 30% Discover fee includes processing',
    marketplaceFee: 'Discover marketplace: 30% per transaction (includes processing)',
    payouts: 'Bank deposit or PayPal; $100 minimum balance for a payout; weekly, monthly and quarterly payouts have a 7-day holding period; US instant payouts carry a 3% fee and have eligibility requirements',
    downloads: 'Digital products, e-books, courses, tutorials, memberships',
    sellerAffiliates: 'Yes — seller sets 1%–75% for their own affiliates; Gumroad Affiliates is a fixed 10%',
    platformReferral: 'No program found that pays for referring new Gumroad sellers',
    tax: 'Merchant of record since Jan 1, 2025: handles sales tax/VAT worldwide',
    ctaLabel: 'Visit Gumroad',
    status: 'verified',
  },
  {
    id: 'etsy',
    name: 'Etsy',
    url: 'https://www.etsy.com/',
    pricingUrl: 'https://www.etsy.com/legal/fees/',
    tagline: 'Marketplace with built-in buyer traffic; per-listing and per-sale fees.',
    bestFor: 'Sellers who want marketplace discovery for digital downloads they made themselves',
    monthlyFee: 'No monthly fee stated; $0.20 per listing (listings expire after 4 months); one-time shop set-up fee varies by location',
    platformFee: '6.5% transaction fee on the order amount',
    processing: 'US bank account: 3% + $0.25 per order (Etsy Payments)',
    marketplaceFee: 'Offsite Ads: 15% of attributed orders (12% once the shop passes $10,000 in 365 days), capped at $100 per order',
    payouts: 'Bank deposit; new sellers default to weekly (Mondays), with daily, biweekly or monthly selectable; USD 25 daily deposit minimum',
    downloads: 'Instant-download listings: up to 5 files of 20 MB each; digital items must be made or designed by the seller; no variations for digital items',
    sellerAffiliates: 'No built-in seller affiliate tool found (Share & Save details unconfirmed)',
    platformReferral: 'Etsy Affiliates Program via Rakuten; sellers may join but earn 0% on their own shop',
    tax: 'Etsy collects and remits US sales tax where it is registered or required (including many digital orders); seller handles taxes elsewhere',
    ctaLabel: 'Visit Etsy',
    status: 'verified',
  },
  {
    id: 'payhip',
    name: 'Payhip',
    url: 'https://payhip.com/',
    pricingUrl: 'https://payhip.com/pricing',
    tagline: 'Digital-product storefront with a free plan and a flat transaction fee.',
    bestFor: 'Sellers who want a storefront with all features on every plan',
    monthlyFee: 'Free Forever $0/mo; Plus $29/mo; Pro $99/mo',
    platformFee: '5% (Free), 2% (Plus) or 0% (Pro) transaction fee',
    processing: 'PayPal and Stripe charge their standard rates on top; Payhip does not state the rates',
    marketplaceFee: 'None stated on the pricing page',
    payouts: 'Payhip says it deposits sales immediately after a transaction completes',
    downloads: 'Digital downloads, courses, coaching, memberships, physical products',
    sellerAffiliates: 'Yes — seller sets the commission per product; the seller pays affiliates',
    platformReferral: 'Payhip Partner Program: 50% recurring commission, paid monthly via PayPal at a $50 threshold; no self-referrals',
    tax: 'Collects, reports and remits digital EU/UK VAT and US/Canadian sales tax on the seller’s behalf',
    ctaLabel: 'Visit Payhip',
    status: 'verified',
  },
  {
    id: 'stan',
    name: 'Stan Store',
    url: 'https://stan.store/',
    pricingUrl: 'https://help.stan.store/article/31-creator-vs-creator-pro',
    tagline: 'Subscription link-in-bio storefront with no transaction fee from Stan.',
    bestFor: 'Sellers with an existing social audience who prefer a flat monthly fee',
    monthlyFee: 'Creator $29/mo ($300/yr); Creator Pro $99/mo ($948/yr); Creator Max $299/mo ($3,000/yr); no free plan',
    platformFee: '0% transaction fee',
    processing: 'US Stripe: 2.9% + $0.30 per transaction (+1.5% for international customers); payout fee 0.25% + $0.25',
    marketplaceFee: 'None stated',
    payouts: 'Through your connected Stripe or PayPal account',
    downloads: 'Unlimited digital products on all plans',
    sellerAffiliates: 'Yes — Affiliate Share, Creator Pro plan only; Stan handles affiliate payouts',
    platformReferral: 'Stan Referral Program: 20% recurring commission on referred subscriptions; requires an active Stan subscription; paid ads not allowed',
    tax: 'Optional Stripe Tax calculation; the seller stays responsible for registering and remitting; Stan is not the merchant of record',
    ctaLabel: 'Visit Stan Store',
    status: 'verified',
  },
];

export const sellerPlatformById = (id: string) => SELLER_PLATFORMS.find((p) => p.id === id);
