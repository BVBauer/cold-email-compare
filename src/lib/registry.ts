/** Unified lookup across cold-email tools (tools.ts) and creator platforms (sellerPlatforms.ts). */
import { TOOLS } from '../data/tools';
import { SELLER_PLATFORMS } from '../data/sellerPlatforms';

export interface NamedThing { id: string; name: string; url?: string; ctaLabel?: string; entryMonthly?: string; pricingUrl?: string; schemaPrice?: number }

export function anyToolById(id: string): NamedThing {
  const t = (TOOLS as NamedThing[]).find((x) => x.id === id) ?? (SELLER_PLATFORMS as NamedThing[]).find((x) => x.id === id);
  if (!t) throw new Error(`Unknown tool id: ${id}`);
  return t;
}
export const ALL_NAMED: NamedThing[] = [...(TOOLS as NamedThing[]), ...(SELLER_PLATFORMS as NamedThing[])];
