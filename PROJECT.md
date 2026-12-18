---
tags:
  - project
  - ecommerce
  - nextjs
  - digital-products
  - bangladesh
created: 2026-12-14
status: in-development
repo: https://github.com/devrizvy/runemark
---

# 🛒 Runemark

> [!info] One-liner
> A dark-editorial storefront selling **digital subscriptions, software licenses and money-exchange services** to Bangladeshi customers, priced in **BDT (৳)**.

**Repo** → [github.com/devrizvy/runemark](https://github.com/devrizvy/runemark)
**Stack** → Next.js 16.4.6 (App Router) · React 19 · Tailwind CSS 4 · GSAP 3 + ScrollTrigger · shadcn/ui · TypeScript
**Node** → 26.x
**Design system** → `DESIGN.md` (ArtCraft Editorial Grid × Matte Dark) · Status snapshot → `PROGRESS.md`

---

## 🧭 What Runemark Sells

Three product lines, all priced in BDT, ordered on-site at `/checkout` (no WhatsApp ordering, no payment gateway yet — the checkout captures contact details and issues an order reference):

| Line | What it is | Where |
| --- | --- | --- |
| 📺 **OTT Vault** | Premium streaming & software subscriptions resold at local prices | `/ott` · catalog on the homepage |
| 💱 **Money Exchange** | INR → BDT funding at the live rate, no hidden spread | `/exchange` · rate table on the homepage |
| 🔧 **Tech (soon)** | Upcoming hardware & gadgets, pre-notify list | `/tech` |

Supporting routes: `/combo` (custom bundles) · `/deals` · `/track` (order tracking dialog) · `/checkout`.

Core promises (used across the UI): **instant delivery · full-term warranty · live FX rates · tech dropping soon**.

---

## 📦 Product Catalog

**22 active products · 69 plans · 6 categories** — live data in `src/data/demo-catalog.json`, served via `src/data/catalog.ts` and `GET /api/catalog`.
*Prices shown are the cheapest plan per product (৳ BDT).*

### 📺 Streaming & Entertainment — 8 products

| Product | Plans | From |
| --- | ---: | ---: |
| YouTube | 4 | ৳53 |
| JioHotstar | 4 | ৳53 |
| SonyLIV | 4 | ৳66 |
| Hoichoi | 3 | ৳66 |
| ZEE5 | 4 | ৳66 |
| Netflix | 6 | ৳174 |
| Prime Video | 4 | ৳323 |
| Spotify | 2 | ৳795 |

### 🤖 AI, Design & Productivity — 5 products

| Product | Plans | From |
| --- | ---: | ---: |
| Canva (Edu Pro) | 2 | ৳120 |
| Adobe Creative Cloud | 4 | ৳944 |
| ChatGPT | 1 | ৳1,011 |
| Adobe Acrobat Pro DC | 2 | ৳2,024 |
| Power BI Premium | 1 | ৳2,970 |

### 🎬 Video Editing & Creative Tools — 4 products

| Product | Plans | From |
| --- | ---: | ---: |
| Filmora | 8 | ৳809 |
| CapCut | 2 | ৳809 |
| Envato Elements | 2 | ৳809 |
| InVideo Studio | 1 | ৳3,510 |

### 🏗️ Autodesk & Engineering Software — 2 products

| Product | Plans | From |
| --- | ---: | ---: |
| Autodesk (single app) | 7 | ৳809 |
| Lumion | 1 | ৳4,725 |

### 🔐 VPN & Security — 1 product

| Product | Plans | From |
| --- | ---: | ---: |
| NordVPN | 2 | ৳201 |

### 📊 Microsoft Office & Applications — 2 products

| Product | Plans | From |
| --- | ---: | ---: |
| Microsoft Office | 4 | ৳809 |
| MS Visio | 1 | ৳2,970 |

---

## 🏗️ Architecture (short version)

```
src/
├─ app/            # App Router: / , /checkout , /ott , /exchange , /tech , /combo , /deals , /track
├─ components/
│  ├─ layout/      # navbar, footer, mobile sheet, section placeholder
│  ├─ sections/    # hero (AcidSquares + logo), showcase (OrbitImages), catalog, exchange, tech
│  ├─ ott/         # platform cards (FROM price, details dialog with all plans)
│  ├─ effects/     # scroll-fx (GSAP reveals), gradient-blinds, shuffle
│  ├─ ParticleText.tsx · OrbitImages.tsx · AcidSquares.tsx · OptionWheel.tsx   # React Bits ports
│  └─ section-wheel.tsx   # bottom-right section navigator (scroll-spy synced)
├─ data/           # demo-catalog.json → catalog.ts (getCatalog) → types/catalog.ts
└─ config/         # navigation.ts
```

> [!note] Key implementation facts
> - Homepage sections: `#hero → #showcase → #catalog → #exchange → #tech → #footer`
> - Catalog cards show **FROM ৳<cheapest>**; every plan + price lives in the card's details dialog; direct `ORDER →` buys the cheapest plan
> - Catalog toolbar: search by platform name + ★ BEST SELLING tag (`bestSelling` flag in the JSON) + category tabs
> - Fonts: **Clash Display** (display, self-hosted), **Inter** (body + chrome via `font-chrome`) — mono family removed by decision
> - Palette: canvas `#0A0A0D` · surface `#141419` · hairline `#24242C` · text `#F8FAFC` / `#94A3B8` · accent `#FF5722`
> - Logos: local files in `public/prod_logos/` — never remote icon hosts

---

## ✅ Current State

- [x] Homepage: hero, showcase orbit, digital catalog, exchange preview, tech preview, footer
- [x] Catalog with search / best-selling / category filters
- [x] On-site checkout flow (contact capture + order reference, demo)
- [x] Order-track dialog
- [x] Section-wheel navigator + GSAP scroll reveals
- [ ] Real payment integration
- [ ] Real order storage (checkout is a demo)
- [ ] Placeholder routes `/ott` `/exchange` `/combo` `/deals` `/tech` still stubs

---

## 🛠️ Commands

```bash
npm run dev        # dev server (Turbopack) → localhost:3000
npm run lint       # ESLint over the repo
npx tsc --noEmit   # typecheck
npm run build      # production build (runs TypeScript)
```
