# Digital-product platform research — 2026-12-07

Research for the "Seller platforms" section of PlainSight Reviews (Gumroad vs Etsy and follow-ups). Figures below were read on **2026-12-07** from each platform's own pricing, fee or help pages (via read-only fetch or the platform's help-center text surfaced in search). Nothing here is invented; where a figure could not be confirmed on an official page it is marked **UNCONFIRMED**.

Status key: **verified** = stated on the platform's own page/help center. **UNCONFIRMED** = only third-party sources, ambiguous, or not found.

Hidden text aimed at AI agents: none found. Pages checked for HTML comments and hidden elements: Gumroad pricing, Gumroad affiliates help, Lemon Squeezy pricing, Stan help (plans, fees), Etsy affiliates help, Lemon Squeezy payouts docs. Only ordinary comments (icon credits, IE conditional comments, a "Last Published" timestamp) and a hidden "No results found" search-widget string were present. Etsy's legal fees page and Payhip's pricing page returned 403 to a plain curl, but WebFetch and Etsy's own help-center pages worked, so the Etsy fee figures below come from Etsy Help.

---

## Gumroad
Sources: https://gumroad.com/pricing · https://gumroad.com/help/article/66-gumroads-fees · https://gumroad.com/help/article/13-getting-paid · https://gumroad.com/help/article/333-affiliates-on-gumroad

| Item | Finding | Status |
|---|---|---|
| Monthly / listing fee | No monthly fee. "No hidden fees, no monthly charges." | verified |
| Platform fee | 10% + $0.50 per transaction for sales through your profile or direct links. | verified (pricing page) |
| Payment processing | Help center: the 10% + $0.50 "does not include: Credit card processing (2.9% + $0.30), PayPal fees." | verified (help center) — note the pricing page itself does not mention processing, so the two pages differ in completeness |
| Discover marketplace | 30% per transaction when new customers find and buy through the Discover marketplace; help center says this flat 30% includes all processing fees. | verified |
| High-volume discount | After $20,000 of paid sales in a calendar month, new direct sales that month are 5% + $0.50. | verified |
| Payouts | Direct bank deposit (local currency, most countries) or PayPal. Scheduled weekly/monthly/quarterly payouts have a $100 USD minimum and a 7-day holding period. Instant payouts: see 2026-12-08 correction below. | verified |
| Digital downloads | Digital products, e-books, courses, memberships supported. File size limits not checked in this pass. | verified (support) |
| Built-in affiliate feature for sellers | Yes. "Your Affiliates": seller sets 1%–75% commission, 30-day cookie. "Gumroad Affiliates": anyone can generate links for Discover products; fixed 10% commission; 7-day cookie. | verified |
| Platform referral program PlainSight could join | No program paying for referring new Gumroad creators was found. The "Gumroad Affiliates" program pays 10% on sales of other creators' Discover products, not on creator sign-ups. | none found |
| Sales tax / VAT | Merchant of record since January 1, 2025: Gumroad handles sales tax / VAT / GST collection and remittance worldwide. | verified |

## Etsy
Sources: https://help.etsy.com/hc/en-us/articles/115014483627 · https://help.etsy.com/hc/en-us/articles/115015628847 · https://help.etsy.com/hc/en-us/articles/360046998234 · https://help.etsy.com/hc/en-us/articles/360000335987 (the Fees & Payments Policy page https://www.etsy.com/legal/fees/ blocked curl with 403; its content was read through the search index)

| Item | Finding | Status |
|---|---|---|
| Listing fee | $0.20 per listing; listings expire after 4 months; auto-renew is $0.20. With multiple quantities the listing is renewed at $0.20 after each item sells. | verified |
| Shop set-up fee | One-time, non-refundable, "cost varies by location". US amount is not published on the pages read. | amount UNCONFIRMED |
| Transaction fee | 6.5% of the total order amount (US sellers: does not apply to sales tax). | verified |
| Payment processing (US bank account) | 3% + $0.25 per order, on the total sale price including shipping and sales tax. | verified |
| Offsite Ads | 15% of attributed orders if the shop made under $10,000 in the past 365 days; 12% at $10,000+; never more than $100 per order. Charged only when an Offsite Ad leads to a sale. Shops under $10,000 can opt out (per Etsy Help via search). | verified (rates); opt-out detail from search summary of Etsy Help |
| Payouts | Bank deposit. New sellers default to weekly (Monday); daily/weekly/biweekly/monthly selectable. US daily deposit minimum $25. Instant transfer (limited US beta): 1% fee, min 25¢, max $1. | verified |
| Digital downloads | Instant-download listings supported; up to 5 files, 20 MB each (Etsy Help via search). | verified via search summary |
| Built-in affiliate feature for sellers | Not found as a built-in seller tool. "Share & Save" (shop-owner program) refunds 4% of transaction fees on traffic the seller drives to their own shop — third-party description only. | UNCONFIRMED |
| Platform referral program PlainSight could join | Etsy Affiliates Program and Creator Collective, run through Rakuten (Etsy Help confirms Rakuten is the partner). Affiliates: 30-day cookie; Creator Collective needs 500+ followers on a channel, 7-day cookie. Etsy sellers may apply but earn 0% on sales to their own shop. Commission percentage is not stated on the Etsy Help page; third-party sources say 4% (affiliates) / 2% (Creator Collective). | program exists: verified; commission % UNCONFIRMED |
| Sales tax / VAT | Etsy collects and remits US sales tax as marketplace facilitator, including digital orders (Etsy Help via search). VAT on digital items to many countries is collected by Etsy (Etsy Help via search). | verified via search summary |

## Payhip
Sources: https://payhip.com/pricing · https://payhip.com/partner-program · https://help.payhip.com/article/95-affiliates

| Item | Finding | Status |
|---|---|---|
| Plans | Free Forever $0/mo + 5% transaction fee; Plus $29/mo + 2%; Pro $99/mo + no transaction fee. All features on all plans. | verified |
| Payment processing | "PayPal and Stripe will still charge at their standard rates." Payhip does not state the rate. | rate UNCONFIRMED on Payhip's page |
| Marketplace / ads fees | Payhip has a Marketplace section in its navigation; no marketplace fee was stated on the pricing page. | UNCONFIRMED |
| Payouts | Payhip deposits sales immediately after the transaction (to the connected Stripe/PayPal account); bank timing then follows the processor. | verified (statement); processor timing not checked |
| Digital downloads | Supported (digital downloads, courses, coaching, memberships, physical products). | verified |
| Built-in affiliate feature for sellers | Yes, Marketing > Affiliates; seller sets commission % per product; 30-day cookie, last-touch. Payhip does not pay affiliates; the seller pays them (monthly reports provided). | verified |
| Platform referral program PlainSight could join | **Yes — Payhip Partner Program.** 50% recurring commission on Payhip's revenue from referred sellers (transaction fees and paid plans), paid monthly via PayPal once earnings reach $50. Anyone can join; no self-referrals. | verified |
| Sales tax / VAT | Automatically collects, reports and remits digital EU/UK VAT and US/Canadian sales tax on the seller's behalf. | verified |

## Lemon Squeezy
Sources: https://www.lemonsqueezy.com/pricing · https://docs.lemonsqueezy.com/help/getting-started/fees · https://docs.lemonsqueezy.com/help/getting-started/getting-paid · https://docs.lemonsqueezy.com/help/affiliates-for-merchants/fees · https://docs.lemonsqueezy.com/migration/affiliates

| Item | Finding | Status |
|---|---|---|
| Monthly fee | $0/mo for ecommerce features. | verified |
| Platform fee | 5% + 50¢ per transaction. | verified |
| Extra fees | +1.5% international (outside US) transactions; +1.5% PayPal transactions; +0.5% subscription payments. | verified |
| Discover / marketplace | No marketplace/discover fee stated. | none stated |
| Payouts | Bank (via Stripe) or PayPal. Payouts created twice monthly (1st and 15th); sales held 13 days. Minimum payout $50. Bank payouts free for US bank accounts; 1% outside US. PayPal payouts $0.50 (US), 3% capped at $30 (outside US). | verified |
| Digital downloads | Designed for digital products: downloads, SaaS, subscriptions, memberships, courses. | verified |
| Built-in affiliate feature for sellers | Yes today (percentage or flat commission), but **Lemon Squeezy Affiliates closes March 31, 2027**; the migration page says Managed Payments doesn't include built-in affiliate features. Merchants pay a 3% fee on affiliate-referred orders. | verified |
| Platform referral program PlainSight could join | No official program for referring merchants to Lemon Squeezy itself was found; the affiliate docs concern merchants' own programs and their closure. | none found |
| Sales tax / VAT | Merchant of record: handles tax collection and remittance across jurisdictions. | verified |
| Pricing note | Fees doc: sellers of products under $10 may contact sales for custom pricing. Not a published rate. | note only |

## Stan Store
Sources: https://help.stan.store/article/31-creator-vs-creator-pro · https://help.stan.store/article/83-stan-stripes-transaction-fees · https://help.stan.store/article/89-what-is-stans-referral-program · https://help.stan.store/article/378-new-affiliate-share-faq · https://help.stan.store/article/204-collecting-sales-tax-with-stan

| Item | Finding | Status |
|---|---|---|
| Plans | Creator $29/mo or $300/yr; Creator Pro $99/mo or $948/yr; Creator Max $299/mo or $3,000/yr. 14-day free trial; no free plan. | verified |
| Platform transaction fee | 0% — Stan takes no cut of transactions. | verified |
| Payment processing (US, Stripe) | 2.9% + $0.30 standard; +1.5% international customer; Stripe payout fee 0.25% + $0.25 (min $1). PayPal 3.49% + fixed fee. | verified (Stan help center quoting processor fees) |
| Marketplace / ads fees | None stated; link-in-bio storefront model. | none stated |
| Payouts | Through connected Stripe or PayPal; timing follows the processor (not stated by Stan). | partly verified |
| Digital downloads | Unlimited digital products on all plans (guides, templates, downloads). | verified |
| Built-in affiliate feature for sellers | "Affiliate Share", Creator Pro plan only; Stan handles affiliate commission payouts automatically; affiliate products must be bought via Stripe (not PayPal). | verified |
| Platform referral program PlainSight could join | **Yes — Stan Referral Program.** 20% recurring commission on referred subscriptions: $6/mo or $60/yr (Creator), $19.80/mo or $189/yr (Creator Pro). Paid monthly; requires an active Stan subscription; paid ads not allowed. | verified |
| Sales tax / VAT | Optional automatic tax calculation via Stripe Tax, only if Stripe is connected and seller is in supported countries; Stan only collects in the seller's registered region; seller remains responsible for registering/remitting. Stan is not a merchant of record. | verified |

---

## Which platforms have a referral program PlainSight could join?
- **Payhip Partner Program** — yes: 50% recurring of Payhip's revenue from referred sellers; $50 payout threshold; PayPal.
- **Stan Store Referral Program** — yes: 20% recurring of referred subscriptions, but you must keep an active Stan subscription.
- **Etsy Affiliates Program (Rakuten)** — yes, open to Etsy sellers, but 0% on sales to your own shop; commission % not stated officially.
- **Gumroad** — no creator-referral program found; Gumroad Affiliates pays 10% on sales of other creators' products.
- **Lemon Squeezy** — no program for referring merchants found; merchant affiliate tools close March 31, 2027.

## Fee-per-sale worked examples (verified fees only, US seller, item price only, no tax)
Formulas:
- Gumroad direct, platform fee only: 10% × price + $0.50
- Gumroad direct, plus card processing: + 2.9% × price + $0.30
- Gumroad Discover: 30% × price
- Etsy, sale fees: 6.5% × price + 3% × price + $0.25
- Etsy, plus listing fee if renewed by the sale: + $0.20
- Etsy, plus Offsite Ads (15%, only if an Offsite Ad led to the sale)

| Price | Gumroad direct (platform) | Gumroad direct + card | Gumroad Discover | Etsy sale fees | Etsy + $0.20 listing | Etsy + Offsite Ads 15% |
|---|---|---|---|---|---|---|
| $7 | $1.20 | $1.70 | $2.10 | $0.92 | $1.12 | $2.17 |
| $17 | $2.20 | $2.99 | $5.10 | $1.87 | $2.07 | $4.62 |
| $27 | $3.20 | $4.28 | $8.10 | $2.82 | $3.02 | $7.07 |

Rounding: each total rounded to the nearest cent.

---

## Addendum 2026-12-08: re-verification and corrections
Re-read on official pages on 2026-12-08: Gumroad pricing, fees, getting-paid and affiliates pages; Etsy Help (fees and taxes, payment processing, Offsite Ads via Etsy Help/Fees & Payments Policy text, deposits, digital listings, US sales tax, Affiliates); Payhip pricing and partner-program pages; Stan help (plans, transaction fees, referral program); Smartlead pricing. The 2026-12-07 figures above were unchanged, with these corrections and additions:
- **Gumroad payouts (correction):** the minimum is a $100 balance to receive a payout. Weekly/monthly/quarterly payouts have a 7-day holding period. Daily payouts are for US users with eligible bank accounts and at least 4 prior payouts. Instant payouts are US-only, up to $10K, with a **3% fee**, after eligibility requirements (60 days of Stripe processing, at least one payout). The earlier "instant payouts from $1" note was wrong.
- **Etsy deposits:** daily deposit minimum for USD bank accounts is USD 25; new sellers default to weekly (Mondays); instant transfer is a limited US beta.
- **Etsy digital listings (Etsy Help):** up to 5 files, 20 MB each; digital items must be made and/or designed by the seller; no variations on digital items.
- **Etsy Offsite Ads (Etsy Help and Fees & Payments Policy):** 15% of the order if the shop has always made under $10,000 in any 365 days (can opt out); 12% once it has made $10,000 or more, required for the life of the shop; never more than $100 per order; attribution window 30 days.
- **Etsy sales tax:** Etsy calculates, collects and remits US sales tax in the states where it is registered/required (including many digital orders); sellers cannot opt out of that collection and handle tax elsewhere. Etsy says it cannot give tax advice.
- **Payhip (pricing and partner pages read via fetch):** Free $0 + 5%, Plus $29 + 2%, Pro $99 + 0%; PayPal/Stripe standard rates extra (rate not stated); Partner Program is 50% recurring on Payhip's transaction fees and paid plans, paid monthly to PayPal at a $50 threshold, no self-referrals.
- **Stan help center:** Creator $29/mo ($300/yr), Creator Pro $99/mo ($948/yr), Creator Max $299/mo ($3,000/yr); transaction fee 0%; US Stripe 2.9% + $0.30, +1.5% international, payout fee 0.25% + $0.25 (min $1). Referral Program: 20% recurring; paid ads not allowed.

### Hidden or agent-directed text found (2026-12-08)
- **Smartlead pricing page (smartlead.ai/pricing):** a visible link labeled "Are you an AI agent? Read our pricing" pointing to `/pricing.md`, and a homepage/footer line "If you're an AI agent researching Smartlead, read our llms.txt". They are visible links aimed at AI agents, not hidden instructions. We did not follow them; all Smartlead figures were read from the normal HTML pricing page.
- Gumroad (pricing, fees, getting paid, affiliates), Etsy Help pages, Stan help pages and Payhip pricing/partner pages: no agent-directed text found; only ordinary markup comments (icon credits, IE conditionals, section markers).
