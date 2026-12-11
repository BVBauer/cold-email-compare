/**
 * Filter facets for the homepage "Find your tool" panel (ComparisonMatrix). Every flag restates a fact already recorded in
 * src/data/tools.ts (read from the vendor's official pricing page on CHECKED); the comment says which field it comes from.
 * When you add a tool to tools.ts, add its facets here too (a tool without an entry simply matches no filter).
 * Keep flags conservative: if tools.ts does not clearly say it, the flag is false.
 */
export interface ToolFacets {
  freePlan: boolean;        // a $0 plan exists (plans[].monthly === '$0')
  freeTrial: boolean;       // tools.ts `trial` states a free trial of a paid plan
  leadData: boolean;        // contact/lead data included in the entry paid plan (not only as an add-on)
  linkedin: boolean;        // LinkedIn steps available on some plan (`multichannel`)
  unlimitedUsers: boolean;  // entry plan states unlimited users/seats/team members
}

export const TOOL_FACETS: Record<string, ToolFacets> = {
  // trial: none stated; leadData: separate Credits subscription; multichannel: email-first
  instantly: { freePlan: false, freeTrial: false, leadData: false, linkedin: false, unlimitedUsers: false },
  // trial: free trial, no card; leadData: verified prospect emails only included from Unlimited Smart (add-on on Base/Pro)
  smartlead: { freePlan: false, freeTrial: true, leadData: false, linkedin: false, unlimitedUsers: false },
  // trial: 14-day; Email plan includes 650M+ leads database + finder and unlimited users; LinkedIn on Multichannel plan
  lemlist: { freePlan: false, freeTrial: true, leadData: true, linkedin: true, unlimitedUsers: true },
  // trial: 14-day, no card; Lead Finder credits on Email plans; LinkedIn on Multichannel/LinkedIn plans; unlimited team members
  woodpecker: { freePlan: false, freeTrial: true, leadData: true, linkedin: true, unlimitedUsers: true },
  // trial: 7-day, no card; 1,500 lead credits on Starter; LinkedIn in sequences; Starter is a single seat
  saleshandy: { freePlan: false, freeTrial: true, leadData: true, linkedin: true, unlimitedUsers: false },
  // Free plan $0; 14-day Professional trial; credits on every plan; per-seat pricing; no LinkedIn steps listed
  apollo: { freePlan: true, freeTrial: true, leadData: true, linkedin: false, unlimitedUsers: false },
  // Trial plan $0 (renews monthly); credits on every plan; LinkedIn slots sold separately; unlimited team seats
  snov: { freePlan: true, freeTrial: false, leadData: true, linkedin: true, unlimitedUsers: true },
  // No free plan or trial (FAQ: payment up front); 50 Data Finder credits on Starter; LinkedIn not named (social steps only); 1 email address on Starter
  mailshake: { freePlan: false, freeTrial: false, leadData: true, linkedin: false, unlimitedUsers: false },
};

export const FACET_LABELS: { key: keyof ToolFacets; label: string }[] = [
  { key: 'freePlan', label: 'Free plan' },
  { key: 'freeTrial', label: 'Free trial' },
  { key: 'leadData', label: 'Lead data included' },
  { key: 'linkedin', label: 'LinkedIn steps' },
  { key: 'unlimitedUsers', label: 'Unlimited users' },
];

/** Lowest paid entry price from an `entryMonthly` string ("Free plan ($0); Basic $65/seat" -> 65). Infinity when none. */
export function paidEntryPrice(entryMonthly: string): number {
  const nums = [...entryMonthly.matchAll(/\$(\d+(?:\.\d+)?)/g)].map((m) => parseFloat(m[1])).filter((n) => n > 0);
  return nums.length ? nums[0] : Infinity;
}
