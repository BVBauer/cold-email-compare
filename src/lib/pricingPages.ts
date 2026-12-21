/**
 * Helpers for the dedicated vendor pricing pages (/smartlead-pricing/, /lemlist-pricing/, /saleshandy-pricing/, /woodpecker-pricing/).
 * Figures always come from src/data/tools.ts; these helpers only parse and do arithmetic on them.
 */
import type { Plan, Tool } from '../data/tools';

/** Date the official pricing pages were fetched for the dedicated pricing pages. */
export const PRICING_PAGES_CHECKED = '2026-12-14';
export const PRICING_PAGES_CHECKED_LABEL = 'Dec 14, 2026';
/** /woodpecker-pricing/ (task #40): woodpecker.co/pricing/ fetched 2026-12-15. */
export const WOODPECKER_PRICING_CHECKED = '2026-12-15';
export const WOODPECKER_PRICING_CHECKED_LABEL = 'Dec 15, 2026';
/** /snov-io-pricing/ (task #58): snov.io/pricing browser-verified 2026-12-21 (all Pro tiers). */
export const SNOV_PRICING_CHECKED = '2026-12-21';
export const SNOV_PRICING_CHECKED_LABEL = 'Dec 21, 2026';
/** /instantly-pricing/ and /apollo-pricing/ (task #67): official pricing checked 2026-12-19. */
export const INSTANTLY_APOLLO_PRICING_CHECKED = '2026-12-19';
export const INSTANTLY_APOLLO_PRICING_CHECKED_LABEL = 'Dec 19, 2026';

export function planOf(tool: Tool, name: string): Plan {
  const p = tool.plans.find((x) => x.name === name);
  if (!p) throw new Error(`Missing plan "${name}" on ${tool.id}`);
  return p;
}
/** "$39" -> 39; throws on anything that is not a plain dollar figure (so a "Custom" price never gets maths done on it). */
export function usd(s: string | undefined): number {
  const m = s?.match(/^\$([\d,]+(?:\.\d+)?)/);
  if (!m) throw new Error(`Not a dollar figure: ${s}`);
  return Number(m[1].replace(/,/g, ''));
}
export const fmt = (n: number) => `$${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
/** Yearly saving vs paying monthly for 12 months, from the per-month prices. */
export const yearlySaving = (p: Plan) => (usd(p.monthly) - usd(p.yearly)) * 12;
