# Pricing Audit Log (Phase 3)

Ongoing daily pricing audit rotation across all vendors in `src/data/tools.ts`, checking 3 vendor pricing pages per day in the real box browser (starting with the oldest `checked` dates).

## Vendor Rotation Status

| Vendor | ID | Pricing URL | Last Checked |
|---|---|---|---|
| lemlist | `lemlist` | https://www.lemlist.com/pricing | 2026-12-20 |
| Woodpecker | `woodpecker` | https://woodpecker.co/pricing/ | 2026-12-20 |
| Saleshandy | `saleshandy` | https://www.saleshandy.com/pricing | 2026-12-20 |
| Mailshake | `mailshake` | https://mailshake.com/pricing/ | 2026-12-19 |
| Instantly | `instantly` | https://instantly.ai/pricing | 2026-12-19 |
| Smartlead | `smartlead` | https://www.smartlead.ai/pricing | 2026-12-19 |
| Apollo | `apollo` | https://www.apollo.io/pricing | 2026-12-18 |
| Snov.io | `snov` | https://snov.io/pricing | 2026-12-18 |

**Next up in rotation:** Apollo, Snov.io, Mailshake (followed by Instantly, Smartlead, lemlist).

---

## Audit History

### 2026-12-20 — lemlist, Woodpecker, Saleshandy
- **lemlist** (`https://www.lemlist.com/pricing`): **No changes.** Monthly, Quarterly (10% off), and Yearly (20% off) toggles all verified: Email (50k emails/mo) $69/$62/$55 (volume dropdown 50k–1M emails/mo unchanged: $69/$55 up to $659/$527), Multichannel (1 user) $109/$99/$87 (5 senders/user, unlimited emails & messages), Enterprise Custom (200 calling mins/user/mo). 14-day free trial (Multichannel features except in-app calls + 200 credits; card requirement not stated) and add-ons (Lead data enrichment $20/$18/$16 for 2k credits/mo; Buying intent signals $29/$23/$21 for 100 signals/mo) unchanged. *Note:* Hidden text aimed at AI agents (transparent-color span) was present on the page and ignored.
- **Woodpecker** (`https://woodpecker.co/pricing/`): **No changes.** Year-End Offer (40% off annual plans on the Email Sent portion; no end date stated) is still active. All 6 Email tiers ($39/$23.33 for 5k up to $999/$599.33 for 1M emails/mo; 3–95 warm-ups; 100–1,200 Lead Finder credits), all 6 Multichannel tiers ($68/$52.33 up to $1,028/$628.33, +1 LinkedIn account), LinkedIn ($29/mo monthly and annual), and Scale (Custom) matched `tools.ts`. Unlimited email accounts, team members, contacts storage, and email verification; 14-day free trial (or 500 cold emails, no credit card) unchanged.
- **Saleshandy** (`https://www.saleshandy.com/pricing`): **No changes.** Annual and monthly prices shown side by side (no toggle): Starter $41/$34 ($408/yr; 1 seat, 2k active prospects, 6k emails/mo, 1,500 credits), Pro $99/$76 ($912/yr; 10 seats, 30k active prospects, 100k emails/mo, 4,000 credits), Scale $189/$149 ($1,788/yr; unlimited seats/prospects, 200k emails/mo default with 300k at $299/$239 and 600k at $599/$479, 8,000 credits), Enterprise Custom. Unlimited email accounts (sender rotation 10/100/1,000), 852M+ contacts, 7-day free trial (no credit card; FAQ caps at 100 emails), and Email Infrastructure add-on ($2.99/$3.49/$3.99 + $14/yr domain) all matched `tools.ts`.
- **Action taken:** Updated `checked` dates to `2026-12-20` in `src/data/tools.ts` for `lemlist`, `woodpecker`, and `saleshandy`; no page content or `updatedDate` changes needed.

### 2026-12-19 — Mailshake, Instantly, Smartlead
- **Mailshake** (`https://mailshake.com/pricing/`): **No changes.** Starter $29/$25 (1 email, 1,500 sends, 50 credits), Email Outreach $49/$45 (2 emails, unlimited sends, 50 credits), Sales Engagement $99/$85 (10 emails, unlimited sends, 2,500 credits, 5 phone numbers + power dialer), Agency Custom. Add-ons unchanged (Data Finder $19/$17, Ready to Use Mailboxes $12/$11). No free trial (payment up front). Note: page renders monthly and yearly prices side by side ("$29 25"); figures matched existing `tools.ts`.
- **Instantly** (`https://instantly.ai/pricing`, Outreach tab): **No changes.** Monthly and Yearly toggle both verified: Growth $47/$37.60 (5k emails, 1k contacts), Hypergrowth $107/$85.58 (125k emails, 25k contacts), Light Speed $358/$286.30 (500k emails, 100k contacts; yearly view still displays "500,000+" / "100,000+"), Enterprise Custom. Unlimited email accounts & warmup; no free trial mentioned. *Note:* Hidden text aimed at AI agents was present in a hidden nav element and ignored (also visible `/pricing.md` link).
- **Smartlead** (`https://www.smartlead.ai/pricing`): **No changes.** Yearly (default, 17% off) and Monthly toggle both verified: Base $39/$32 (2k contacts, 6k sends, 2k verified), Pro $94/$78 (30k/90k/30k), Unlimited Smart $174/$144 (unlimited/150k/50k), Unlimited Prime $379/$315 (unlimited/500k/170k, 3 SmartServers). SmartSenders mailbox add-ons and "50% off first month" / "Start Free Trial" banners unchanged. *Note:* Hidden text aimed at AI agents was present in a hidden section and ignored.
- **Action taken:** Updated `checked` dates to `2026-12-19` in `src/data/tools.ts` for `mailshake`, `instantly`, and `smartlead`; no page content or `updatedDate` changes needed.
