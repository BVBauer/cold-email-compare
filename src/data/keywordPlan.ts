/**
 * Reads docs/KEYWORD_PLAN.md at build time. Hubs use `upcomingOf(format)` for the
 * "Coming next" list so it stays in plan order and never invents titles or dates.
 * A row is treated as published when its title cell contains "LIVE".
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export type PlanFormat = 'vs' | 'alt' | 'review' | 'guide' | 'calculator';
export interface PlanItem {
  n: number;
  format: PlanFormat;
  title: string;
  live: boolean;
  priority: string;
}

const FORMATS = new Set<PlanFormat>(['vs', 'alt', 'review', 'guide', 'calculator']);
const PLAN_PATH = resolve(process.cwd(), 'docs/KEYWORD_PLAN.md');

function parse(): PlanItem[] {
  const items: PlanItem[] = [];
  for (const line of readFileSync(PLAN_PATH, 'utf8').split('\n')) {
    const m = line.match(/^\|\s*(\d+)\s*\|\s*([a-z]+)\s*\|\s*(.+?)\s*\|\s*(\S+)\s*\|$/);
    if (!m) continue;
    const format = m[2] as PlanFormat;
    if (!FORMATS.has(format)) continue;
    const raw = m[3].trim();
    items.push({
      n: Number(m[1]),
      format,
      title: raw.replace(/\s+—\s+LIVE\b.*$/, '').trim(),
      live: /\bLIVE\b/.test(raw),
      priority: m[4],
    });
  }
  return items;
}

export const KEYWORD_PLAN = parse();

export const upcomingOf = (format: PlanFormat) => KEYWORD_PLAN.filter((i) => i.format === format && !i.live);
