# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Consumers in Bangladesh and India buying personal digital subscriptions (OTT streaming, music, software/AI tools) and exchanging money between INR and BDT. On entering the site the visitor picks their country (Bangladesh or India); prices are then shown in that country's currency (BDT / INR). Individual buyers, not resellers, are the primary audience.

## Product Purpose

A storefront that sells digital subscriptions and money-exchange services, with tech products coming later. Orders are completed on-site with online payment; delivery of the purchased access is fast. Success is a visitor who lands, picks their country, and completes a purchase without leaving the site.

## Positioning

One catalog with transparent BDT pricing, a replacement guarantee on digital goods, and on-site checkout. A neighboring reseller copy could match the inventory, but not the single-catalog storefront with instant, on-site ordering.

## Operating Context

- Pre-launch; going live soon.
- `src/data/demo-catalog.json` (22 products / 69 variants) and its exchange rate (1.3504, dated 2026-11-28) are sample data standing in for real inventory and rates. They must never be presented to visitors as live facts.
- Ordering is on-site: catalog CTAs link to `/checkout`, a demo page that records contact details and shows an order reference. No payment is taken yet; WhatsApp ordering was removed by decision.

## Capabilities and Constraints

- Country selection on entry determines displayed currency and pricing. This is a product requirement; not yet implemented. For launch the store shows BDT only — INR pricing and the country selector were removed by decision (Dec 2026) and come back with real dual-country rates.
- Payment: online, on-site. bKash, Nagad, UPI, and cards are the planned providers (from the project roadmap). The current `/checkout` page captures contact details only.
- English only. The EN/বাং navbar toggle was removed; Bengali is out of scope for launch.
- Open decisions (undecided, do not invent): how purchased access is delivered after payment; payment-provider priority; when the country selector returns.

## Brand Commitments

- Name: Runemark.
- Asset: `public/logo.gif`, an animated white-on-black star mark.
- The visual world is documented and binding in `DESIGN.md`.

## Evidence on Hand

- Sample catalog with real platform names and BDT/INR prices: `src/data/demo-catalog.json`.
- Per-platform brand colors: `src/data/brand-colors.ts`.
- No testimonials, customers, press, or case studies exist. Do not fabricate any.

## Product Principles

1. One honest price list — BDT today; the country selector returns when real dual-country rates exist.
2. Honest numbers — show rates and prices as they are; sample data is never dressed up as live.
3. Buy without friction — checkout happens on the site; nothing important is delegated to another app.
4. Instant and guaranteed — digital goods deliver immediately and carry a replacement guarantee.

## Accessibility & Inclusion

- No horizontal overflow at 390px viewport width (existing audited bar).
- Visible focus rings on every interactive element; icon-only controls carry `aria-label`s.
