# Pricing Audit Log (Phase 3)

Ongoing daily pricing audit rotation across all vendors in `src/data/tools.ts`, checking 3 vendor pricing pages per day in the real box browser (starting with the oldest `checked` dates).

## Vendor Rotation Status

| Vendor | ID | Pricing URL | Last Checked |
|---|---|---|---|
| Mailshake | `mailshake` | https://mailshake.com/pricing/ | 2026-12-19 |
| Instantly | `instantly` | https://instantly.ai/pricing | 2026-12-19 |
| Smartlead | `smartlead` | https://www.smartlead.ai/pricing | 2026-12-19 |
| lemlist | `lemlist` | https://www.lemlist.com/pricing | 2026-12-18 |
| Woodpecker | `woodpecker` | https://woodpecker.co/pricing/ | 2026-12-18 |
| Saleshandy | `saleshandy` | https://www.saleshandy.com/pricing | 2026-12-18 |
| Apollo | `apollo` | https://www.apollo.io/pricing | 2026-12-18 |
| Snov.io | `snov` | https://snov.io/pricing | 2026-12-18 |

**Next up in rotation:** lemlist, Woodpecker, Saleshandy (followed by Apollo, Snov.io, Mailshake).

---

## Audit History

### 2026-12-19 — Mailshake, Instantly, Smartlead
- **Mailshake** (`https://mailshake.com/pricing/`): **No changes.** Starter $29/$25 (1 email, 1,500 sends, 50 credits), Email Outreach $49/$45 (2 emails, unlimited sends, 50 credits), Sales Engagement $99/$85 (10 emails, unlimited sends, 2,500 credits, 5 phone numbers + power dialer), Agency Custom. Add-ons unchanged (Data Finder $19/$17, Ready to Use Mailboxes $12/$11). No free trial (payment up front). Note: page renders monthly and yearly prices side by side ("$29 25"); figures matched existing `tools.ts`.
- **Instantly** (`https://instantly.ai/pricing`, Outreach tab): **No changes.** Monthly and Yearly toggle both verified: Growth $47/$37.60 (5k emails, 1k contacts), Hypergrowth $107/$85.58 (125k emails, 25k contacts), Light Speed $358/$286.30 (500k emails, 100k contacts; yearly view still displays "500,000+" / "100,000+"), Enterprise Custom. Unlimited email accounts & warmup; no free trial mentioned. *Note:* Hidden text aimed at AI agents was present in a hidden nav element and ignored (also visible `/pricing.md` link).
- **Smartlead** (`https://www.smartlead.ai/pricing`): **No changes.** Yearly (default, 17% off) and Monthly toggle both verified: Base $39/$32 (2k contacts, 6k sends, 2k verified), Pro $94/$78 (30k/90k/30k), Unlimited Smart $174/$144 (unlimited/150k/50k), Unlimited Prime $379/$315 (unlimited/500k/170k, 3 SmartServers). SmartSenders mailbox add-ons and "50% off first month" / "Start Free Trial" banners unchanged. *Note:* Hidden text aimed at AI agents was present in a hidden section and ignored.
- **Action taken:** Updated `checked` dates to `2026-12-19` in `src/data/tools.ts` for `mailshake`, `instantly`, and `smartlead`; no page content or `updatedDate` changes needed.
