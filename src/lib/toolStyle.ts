import { ALL_NAMED } from './registry';
/** Muted per-tool badge colors (white initial on each color is >= 4.5:1). New tools fall back to a rotating palette. */
const COLORS: Record<string, string> = {
  instantly: '#4A6FA5',
  smartlead: '#7A5C8E',
  lemlist: '#8A6D1F',
  woodpecker: '#3F7F8C',
  saleshandy: '#8A4F6A',
  apollo: '#5B5F7E',
  snov: '#6B4FA0',
  mailshake: '#2F6E8F',
  gumroad: '#5E7A4E',
  etsy: '#9A5B3A',
  payhip: '#4F6D7A',
  stan: '#6F5A3D',
};
const FALLBACK = ['#5E7A4E', '#9A5B3A', '#6B6F8F', '#7B6A58'];
export function findTool(idOrName: string) {
  const k = idOrName.trim().toLowerCase();
  return ALL_NAMED.find((t) => t.id === k || t.name.toLowerCase() === k);
}
export function toolColor(id: string): string {
  if (COLORS[id]) return COLORS[id];
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return FALLBACK[h % FALLBACK.length];
}
export const initialOf = (name: string) => name.trim().charAt(0).toUpperCase();
/** Static HTML for a tool name with its colored initial badge (used to decorate article table headers at build time). */
export function badgeHtml(name: string, id: string, size = 'size-5 text-[11px]'): string {
  return `<span class="inline-flex items-center gap-2"><span aria-hidden="true" class="inline-grid ${size} shrink-0 place-items-center rounded-full font-bold leading-none text-white" style="background:${toolColor(id)}">${initialOf(name)}</span><span>${name}</span></span>`;
}
