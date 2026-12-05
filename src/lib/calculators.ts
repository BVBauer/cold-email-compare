/** Pure calculator logic shared by the build (default render) and the browser (live updates). No dependencies, no data leaves the page. */

// ---------- Domain warmup ----------
export interface WarmupInput { dailyVolume: number; perMailbox: number; mailboxesPerDomain: number; weeks: number; startPerMailbox: number }
export interface WarmupRow { week: number; perMailbox: number; totalDaily: number; totalWeekly: number }
export interface WarmupResult { mailboxes: number; domains: number; rows: WarmupRow[]; fullWeeklyVolume: number }
export const WARMUP_DEFAULTS: WarmupInput = { dailyVolume: 500, perMailbox: 30, mailboxesPerDomain: 3, weeks: 4, startPerMailbox: 5 };

export function calcWarmup(i: WarmupInput): WarmupResult {
  const mailboxes = Math.ceil(i.dailyVolume / i.perMailbox);
  const domains = Math.ceil(mailboxes / i.mailboxesPerDomain);
  const rows: WarmupRow[] = [];
  const start = Math.min(i.startPerMailbox, i.perMailbox);
  for (let w = 1; w <= i.weeks; w++) {
    // Straight-line ramp from the starting level to the target per-mailbox volume, reaching the target in the final week.
    const per = Math.round(start + ((i.perMailbox - start) * w) / i.weeks);
    const totalDaily = per * mailboxes;
    rows.push({ week: w, perMailbox: per, totalDaily, totalWeekly: totalDaily * 5 });
  }
  return { mailboxes, domains, rows, fullWeeklyVolume: i.dailyVolume * 5 };
}
export const fmt = (n: number) => n.toLocaleString('en-US');
export function warmupRowsHtml(rows: WarmupRow[]): string {
  return rows.map((r) => `<tr><th scope="row" class="px-3 py-2 text-left font-medium">Week ${r.week}</th><td class="px-3 py-2 text-right">${fmt(r.perMailbox)}</td><td class="px-3 py-2 text-right">${fmt(r.totalDaily)}</td><td class="px-3 py-2 text-right">${fmt(r.totalWeekly)}</td></tr>`).join('');
}

// ---------- ROI ----------
export interface RoiInput { listSize: number; replyRate: number; positiveRate: number; meetingRate: number; closeRate: number; dealValue: number; monthlyCost: number; months: number }
export interface RoiResult { replies: number; positive: number; meetings: number; deals: number; pipeline: number; revenue: number; cost: number; roiPct: number | null; costPerMeeting: number | null }
export const ROI_DEFAULTS: RoiInput = { listSize: 5000, replyRate: 2, positiveRate: 30, meetingRate: 25, closeRate: 20, dealValue: 3000, monthlyCost: 200, months: 1 };

export function calcRoi(i: RoiInput): RoiResult {
  const replies = i.listSize * (i.replyRate / 100);
  const positive = replies * (i.positiveRate / 100);
  const meetings = positive * (i.meetingRate / 100);
  const deals = meetings * (i.closeRate / 100);
  const pipeline = meetings * i.dealValue;
  const revenue = deals * i.dealValue;
  const cost = i.monthlyCost * i.months;
  return { replies, positive, meetings, deals, pipeline, revenue, cost, roiPct: cost > 0 ? ((revenue - cost) / cost) * 100 : null, costPerMeeting: meetings > 0 ? cost / meetings : null };
}
export const fmtCount = (n: number) => (n >= 10 ? Math.round(n).toLocaleString('en-US') : (Math.round(n * 10) / 10).toLocaleString('en-US', { maximumFractionDigits: 1 }));
export const fmtUsd = (n: number) => `${n < 0 ? '-' : ''}$${Math.round(Math.abs(n)).toLocaleString('en-US')}`;
export const fmtPct = (n: number | null) => (n === null ? 'n/a (no tool cost entered)' : `${Math.round(n).toLocaleString('en-US')}%`);
