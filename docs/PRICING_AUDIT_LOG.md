# Pricing Audit Log (Phase 3)

Ongoing daily pricing audit rotation across all vendors in `src/data/tools.ts`, checking 3 vendor pricing pages per day in the real box browser (starting with the oldest `checked` dates).

## Vendor Rotation Status

| Vendor | ID | Pricing URL | Last Checked |
|---|---|---|---|
| Apollo | `apollo` | https://www.apollo.io/pricing | 2026-12-21 |
| Snov.io | `snov` | https://snov.io/pricing | 2026-12-21 |
| Mailshake | `mailshake` | https://mailshake.com/pricing/ | 2026-12-21 |
| lemlist | `lemlist` | https://www.lemlist.com/pricing | 2026-12-20 |
| Woodpecker | `woodpecker` | https://woodpecker.co/pricing/ | 2026-12-20 |
| Saleshandy | `saleshandy` | https://www.saleshandy.com/pricing | 2026-12-20 |
| Instantly | `instantly` | https://instantly.ai/pricing | 2026-12-19 |
| Smartlead | `smartlead` | https://www.smartlead.ai/pricing | 2026-12-19 |

**Next up in rotation:** Instantly, Smartlead, lemlist (followed by Woodpecker, Saleshandy, Apollo).

---

## Audit History

### 2026-12-21 — Apollo, Snov.io, Mailshake
- **Apollo** (`https://www.apollo.io/pricing`): **No changes.** Annual (default) and Monthly toggles both verified: Free $0 (900 credits annual / 75 monthly, 2 sequences, 1 mailbox/user, 250 sends/day), Basic $65/$49 per seat (2,500 monthly / 30,000 annual credits, unlimited sequences, 1 mailbox/user, 250 sends/day, 5 workflows), Professional $99/$79 per seat (4,000 / 48,000 credits, unlimited Google/Microsoft + 5 SMTP mailboxes/user, unlimited daily sends, 50 workflows), Organization Custom (Annual Only, unlimited Google/Microsoft + 15 SMTP mailboxes/user, 500 workflows). 14-day trial on Basic and Professional (75 credits in FAQ; card requirement not stated) and add-ons (Inbound Essentials $149/$119, Inbound Max $799/$639, Advanced Dialer $149/$119) unchanged. No hidden AI instructions found.
- **Snov.io** (`https://snov.io/pricing`): **Price changes found on Pro M, Pro L, and Pro Ultra** (which sit behind the Pro tier selector buttons and were last read 2026-12-08). Starter ($49/$36.75; 3-mo $46.55; 1,500 credits, 5,000 recipients, 100 tokens) and Pro S ($119/$89.25; 3-mo $113.05; 5,000 credits, 25,000 recipients, 150 tokens) matched 2026-12-18. Changed tiers:
  - **Pro M:** $189 → **$219/mo** monthly; $141.75 → **$164.25/mo** annual (3-mo $208.05; 20k credits, 50k recipients, 300 tokens, 12,000 Jevu AI notetaker mins).
  - **Pro L:** $369 → **$419/mo** monthly; $276.75 → **$314.25/mo** annual (3-mo $398.05; 50k credits, 100k recipients, 500 tokens, 18,000 Jevu mins).
  - **Pro Ultra (`Ultra`):** $738 → **$799/mo** monthly; $553.50 → **$599.25/mo** annual (3-mo $759.05; 100k credits, 200k recipients, 750 tokens, 18,000 Jevu mins).
  - Trial ($0 renewable monthly: 50 credits, 100 recipients, 25 tokens, 1 warm-up), Custom Ultra (Custom), and LinkedIn Automation add-on (1 slot $69/$55, 7-day trial, plus volume tiers down to $25/$20 at 50+ slots) unchanged. No hidden AI instructions found.
- **Mailshake** (`https://mailshake.com/pricing/`): **No changes.** Yearly (default) and Monthly toggles both verified: Starter $29/$25 (1 email, 1,500 sends/mo, 50 credits), Email Outreach $49/$45 (2 emails, unlimited sends, 50 credits), Sales Engagement $99/$85 (10 emails, unlimited sends, 2,500 credits, 5 phone numbers + power dialer), Agency Plan Custom ("Talk to Sales"). Add-ons unchanged (Data Finder $19/$17, Ready to Use Mailboxes $12/$11). No free trial (payment up front). No hidden AI instructions found.
- **Action taken:** Updated `checked` dates to `2026-12-21` in `src/data/tools.ts` for `apollo`, `snov`, and `mailshake`; updated Snov.io Pro M, Pro L, and Ultra prices in `src/data/tools.ts`; added entry to `src/data/priceChanges.ts`; updated `src/lib/pricingPages.ts`, `src/data/reviews.ts` (`snov-io`), `src/pages/snov-io-pricing.astro`, and refreshed `dateModified`/`updatedDate` across all 8 other pages covering Snov.io.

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
