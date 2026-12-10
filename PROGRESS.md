# Runemark — Project Progress

> **Last updated:** November 29, 2026

---

## About the Project

**Runemark** is a dark-themed e-commerce storefront built for selling **OTT subscriptions** (Netflix, Spotify, YouTube Premium, etc.), **money exchange** services, and **upcoming tech/electronics products**. It targets the Bangladesh & India market with pricing in BDT and INR.

The frontend follows a strict **ArtCraft Editorial Grid × Matte Dark** design system — no rounded corners, no drop shadows, only `1px` hairline borders, flat surfaces, and a Vermilion Orange (`#FF5722`) brand accent. Think editorial print design translated into a web storefront.

### Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.4.6 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4.3.3 (`@theme inline`) |
| UI Primitives | shadcn/ui (Dialog, Sheet) + Radix |
| Animation | GSAP 3.15+ (SplitText, ScrollTrigger) |
| WebGL Effects | Native WebGL2 (GradientBlinds), OGL |
| Icons | Lucide React |
| Fonts | Archivo · Inter · Geist Mono |

---

## What's Built So Far

### ✅ Foundation & Layout

| Component | File | Status |
|---|---|---|
| Root Layout (Server Component) | `src/app/layout.tsx` | ✅ Done |
| Global CSS + Theme Tokens | `src/app/globals.css` | ✅ Done |
| Design System Doc | `DESIGN.md` | ✅ Done |
| Navigation Config | `src/config/navigation.ts` | ✅ Done |
| Utility Helpers | `src/lib/utils.ts` | ✅ Done |
| Type Definitions | `src/types/catalog.ts` | ✅ Done |

### ✅ Navbar & Navigation

| Component | File | Status |
|---|---|---|
| Sticky Dark Navbar | `src/components/layout/navbar.tsx` | ✅ Done |
| Mobile Nav (Sheet) | `src/components/layout/mobile-nav.tsx` | ✅ Done |
| Language Toggle (EN/বাং) | `src/components/layout/language-toggle.tsx` | ✅ Done |
| Track Order Dialog | `src/components/layout/track-order-dialog.tsx` | ✅ Done |
| Footer | `src/components/layout/footer.tsx` | ✅ Done |

### ✅ Hero Section

| Component | File | Status |
|---|---|---|
| Hero Section (Server Component wrapper) | `src/components/sections/hero-section.tsx` | ✅ Done |
| Shuffle Text Animation (GSAP SplitText) | `src/components/effects/shuffle.tsx` | ✅ Done |
| GradientBlinds WebGL2 Background | `src/components/effects/gradient-blinds.tsx` | ✅ Done |

### ✅ Showcase Carousel

| Component | File | Status |
|---|---|---|
| Showcase Section | `src/components/sections/showcase-carousel-section.tsx` | ✅ Done |
| FlexCarousel (CSS transforms + rAF) | `src/components/effects/flex-carousel.tsx` | ✅ Done |

### ✅ OTT Catalog

| Component | File | Status |
|---|---|---|
| Catalog API Route (`GET /api/catalog`) | `src/app/api/catalog/route.ts` | ✅ Done |
| Full Product Dataset (6 categories, 22 products, 69 variants) | `src/data/demo-catalog.json` | ✅ Done |
| Brand Color Map (22 platform brand colors) | `src/data/brand-colors.ts` | ✅ Done |
| Catalog Products (typed data) | `src/data/catalog-products.ts` | ✅ Done |
| OTT Catalog Section (zero-gap hairline grid) | `src/components/sections/ott-catalog-section.tsx` | ✅ Done |
| Platform Card (brand icon, hover line, variant switcher, details dialog) | `src/components/ott/platform-card.tsx` | ✅ Done |

### ✅ Scroll Navigation

| Component | File | Status |
|---|---|---|
| LineSidebar (proximity effect) | `src/components/effects/line-sidebar.tsx` | ✅ Done |
| PageScrollSidebar (scroll-spy + progress HUD) | `src/components/layout/page-scroll-sidebar.tsx` | ✅ Done |

### ✅ UI Primitives (shadcn/ui)

| Component | File | Status |
|---|---|---|
| Dialog (Radix, flat `0px` corners) | `src/components/ui/dialog.tsx` | ✅ Done |
| Sheet (Radix, flat `0px` corners) | `src/components/ui/sheet.tsx` | ✅ Done |

### 🔲 Placeholder / Stub Pages

| Page | File | Status |
|---|---|---|
| OTT Page | `src/app/ott/page.tsx` | 🔲 Placeholder |
| Exchange Page | `src/app/exchange/page.tsx` | 🔲 Placeholder |
| Tech Page | `src/app/tech/page.tsx` | 🔲 Placeholder |
| Deals Page | `src/app/deals/page.tsx` | 🔲 Placeholder |
| Combo Builder Page | `src/app/combo/page.tsx` | 🔲 Placeholder |
| Track Order Page | `src/app/track/page.tsx` | 🔲 Placeholder |

### 🔲 Preview Sections (Empty)

| Section | File | Status |
|---|---|---|
| Exchange Preview Section | `src/components/sections/exchange-preview-section.tsx` | 🔲 Empty (0 lines) |
| Tech Preview Section | `src/components/sections/tech-preview-section.tsx` | 🔲 Empty (0 lines) |

---

## Code Health

| Check | Status |
|---|---|
| TypeScript (`tsc --noEmit`) | ✅ Passes clean |
| ESLint | ✅ Passes clean (0 errors, 0 warnings) |
| `next build` | ✅ Passes (9 routes, incl. `/api/catalog`) |
| 390px overflow audit | ✅ 0px horizontal overflow |
| Scroll-spy accuracy | ✅ Verified Hero→Footer with edge clamps |

- **Total source files:** 35 (`.tsx`, `.ts`, `.css`, `.json` in `src/`)
- **Total lines of code:** ~5,300
- **React 19 strict rules:** All `react-hooks/refs`, `react-hooks/set-state-in-effect`, and `react-hooks/immutability` violations resolved
- **Unused files cleaned:** `grid-motion.tsx` and `hero-media.ts` removed

---

## Page Assembly Status

The main `src/app/page.tsx` (Server Component) now renders the full page:

```
✅ PageScrollSidebar          (fixed scroll rail, xl+)
✅ HeroSection                (#hero)
✅ ShowcaseCarouselSection    (#showcase)
✅ OttCatalogSection          (#catalog — server-loaded catalog data)
✅ ExchangePreviewSection     (#exchange — live rate from catalog meta)
✅ TechPreviewSection         (#tech)
✅ Footer                     (#footer)
```

---

## What's Left to Do

### High Priority
1. **Build out sub-pages** — `/ott`, `/exchange`, `/tech`, `/deals`, `/combo`, `/track` (currently placeholders)

### Medium Priority
2. **WhatsApp CTA integration** — Replace the `8801XXXXXXXXX` placeholder in `platform-card.tsx` with the real Business number
3. **`prefers-reduced-motion`** — Audit all animation components for reduced-motion compliance

### Future
4. **Cart / Combo Builder** — Interactive multi-platform subscription combo builder
5. **Order Tracking** — Real-time order status via WhatsApp Business API
6. **Admin Dashboard** — Product management, pricing, inventory
7. **Payment Integration** — bKash, Nagad, UPI, card payments
8. **i18n** — Bengali language support (toggle already built in navbar)

---

## Design Principles (from DESIGN.md)

- **Flat everything** — `rounded-none`, `shadow-none`, zero gradients on surfaces
- **Hairline grid** — `1px solid #24242C` borders are the only depth cue
- **Accent discipline** — `#FF5722` appears once per viewport region, never as a large background
- **Typography hierarchy** — Archivo (display), Inter (body), Geist Mono (interface chrome)
- **Motion restraint** — Only `color` and `background-color` transition; GSAP for hero entrance only
