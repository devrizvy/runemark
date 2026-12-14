---
tags:
  - project
  - status
  - runemark
updated: 2026-12-15
repo: https://github.com/devrizvy/runemark
---

# 📊 Project Status — Runemark

> [!summary] Snapshot
> Dark-editorial storefront (Next.js 16 App Router) selling OTT/software subscriptions in BDT with an INR→BDT exchange service. Homepage, OTT Vault, product details, checkout and money-exchange pages are live; 5 routes are still placeholders; payment and order storage are not built.
> Related notes: [[PROJECT]] · [[PROGRESS]]

---

## 1. File tree — `src/`

```
src/
├─ app/
│  ├─ layout.tsx                 # root: fonts, metadata, Navbar + shared Footer
│  ├─ globals.css                # Tailwind v4 theme tokens, OpenMono @font-face, fluid-type
│  ├─ icon.png / apple-icon.png  # tab icons (cropped logo mark)
│  ├─ page.tsx                   # /          homepage
│  ├─ ott/page.tsx               # /ott       OTT Vault (full catalog + related band)
│  ├─ product/[slug]/page.tsx    # /product/x view-details page (plan selection)
│  ├─ exchange/page.tsx          # /exchange  live INR→BDT converter + how-it-works
│  ├─ checkout/page.tsx          # /checkout  demo order form
│  ├─ combo/page.tsx             # /combo     PLACEHOLDER
│  ├─ deals/page.tsx             # /deals     PLACEHOLDER
│  ├─ tech/page.tsx              # /tech      PLACEHOLDER
│  ├─ track/page.tsx             # /track     PLACEHOLDER (header dialog works)
│  └─ api/catalog/route.ts       # GET /api/catalog (demo: serves demo-catalog.json)
├─ components/
│  ├─ layout/
│  │  ├─ navbar.tsx              # sticky header, hover-draw underlines
│  │  ├─ footer.tsx              # shared footer (in root layout)
│  │  ├─ mobile-nav.tsx          # right-side Sheet (<xl)
│  │  ├─ track-order-dialog.tsx  # order-ID dialog (no backend lookup)
│  │  └─ section-placeholder.tsx # stub shell for unbuilt routes
│  ├─ sections/
│  │  ├─ hero-section.tsx        # AcidSquares ground + logo gif + spec tags
│  │  ├─ showcase-carousel-section.tsx  # OrbitImages split + copy
│  │  ├─ ott-catalog-section.tsx # search / filters / platform grid (shared: / + /ott)
│  │  ├─ exchange-preview-section.tsx   # money-cat split + live rate band (shared: /)
│  │  ├─ tech-preview-section.tsx       # coming-soon teaser cards
│  │  └─ related-links-section.tsx      # "Beyond subscriptions." cross-links
│  ├─ ott/platform-card.tsx      # catalog card (@container responsive, links to details)
│  ├─ exchange/exchange-converter.tsx   # interactive INR→BDT calculator
│  ├─ section-wheel.tsx          # bottom-right section wheel (homepage, scroll-spy)
│  ├─ effects/scroll-fx.tsx      # GSAP ScrollTrigger reveals (data-reveal)
│  ├─ effects/gradient-blinds.tsx  # ⚠ orphaned (not imported)
│  ├─ effects/flex-carousel.tsx    # ⚠ orphaned (not imported)
│  ├─ effects/shuffle.tsx          # ⚠ orphaned (not imported)
│  ├─ effects/line-sidebar.tsx     # ⚠ orphaned chain (imports page-scroll-sidebar)
│  ├─ layout/page-scroll-sidebar.tsx # ⚠ orphaned (not imported)
│  ├─ ParticleText.tsx              # ⚠ orphaned (hero swapped to logo gif)
│  ├─ AcidSquares.tsx · OptionWheel.tsx · OrbitImages.tsx   # React Bits ports (in use)
│  └─ ui/dialog.tsx · ui/sheet.tsx  # shadcn primitives
├─ config/navigation.ts          # NAV_ITEMS (5 routes + SOON badge)
├─ data/
│  ├─ demo-catalog.json          # live catalog: 6 categories / 22 products / 69 variants
│  ├─ catalog.ts                 # getCatalog() accessor
│  ├─ catalog-products.ts        # ⚠ orphaned (old 17-platform list)
│  ├─ brand-colors.ts            # per-product brand hex fallbacks
│  └─ types/catalog.ts           # CatalogMeta / Category / Product / ProductVariant
├─ lib/utils.ts                  # cn() helper
└─ types/                        # (catalog types live in data/types/catalog.ts)
```

**Orphaned/dead files — 6** (`ParticleText`, `flex-carousel`, `gradient-blinds`, `shuffle`, `line-sidebar` + `page-scroll-sidebar`, `catalog-products.ts`): safe to delete, none imported anywhere.

---

## 2. Pages & sections — finished vs unfinished

### ✅ Finished

| Page / section | Notes |
| --- | --- |
| Homepage `/` | Hero (AcidSquares + logo gif) → showcase orbit → catalog → exchange (money-cat) → tech preview → shared footer |
| OTT Vault `/ott` | Full filterable catalog + "Beyond subscriptions" cross-links band |
| Product details `/product/[slug]` | SSG for all 22 products: features, plans, ORDER per plan, "You might also want" |
| Money exchange `/exchange` | Live INR→BDT converter, 3-step how-it-works, CTA band |
| Checkout `/checkout` | Demo order form: validates contact fields, shows order reference |
| Catalog cards | Container-query responsive (2-up on phones), FROM price (number first, BDT), taglines |
| Navbar / footer / mobile sheet | Shared via layout; hover-draw underlines; footer links on every page |
| Section wheel + scroll reveals | Homepage; scroll-spy synced; compact variant on phones |

### 🚧 Placeholder / unfinished

| Route | State |
| --- | --- |
| `/combo` | Stub — no combo builder, **no combo rules exist in the data** |
| `/deals` | Stub |
| `/tech` | Stub (homepage has teaser cards only) |
| `/track` | Stub (dialog accepts any ID — no lookup) |
| `/exchange` | Page is built, but there is **no exchange-order flow** — it informs, doesn't transact |

---

## 3. Data structure

**Source of truth:** `src/data/demo-catalog.json` → `getCatalog()` in `src/data/catalog.ts` → typed by `src/types/catalog.ts`. Also served at `GET /api/catalog`.

### Top-level shape

| Key | Contents |
| --- | --- |
| `meta` | `currency: BDT`, `baseCurrency: INR`, `exchangeRateInrToBdt: 1.3504`, `rateDate: 2026-11-28`, totals |
| `categories` | 6: Streaming & Entertainment · AI/Design & Productivity · Video Editing & Creative Tools · Autodesk & Engineering · VPN & Security · Microsoft Office & Applications (each `id/slug/name/sortOrder`) |
| `products` | 22 active products |

### Product fields

`id · categoryId · slug · name · iconUrl · isActive · tagline (one-line card description) · bestSelling (powers the ★ filter) · variants[]`

### Variant fields

`id · sku · label · billingType (subscription|one_time) · durationMonths · accessType (SHARED PROFILE / LICENSE KEY / …) · supplierCostInr (internal, never displayed) · priceBdt · inStock · description (first 2 lines = name+plan, then feature lines — parsed by shape)`

### Combo rules

**None exist.** `/combo` is a stub and `demo-catalog.json` has no combo schema — a bundle would need its own data shape (product+variant list, bundle discount) before that page can be built.

### Navigation items (`src/config/navigation.ts`)

| Label | href | Badge |
| --- | --- | --- |
| OTT Vault | `/ott` | — |
| Exchange | `/exchange` | — |
| Build Combo | `/combo` | — |
| Mega Deals | `/deals` | — |
| Tech | `/tech` | `SOON` |

(`SECTION_ROUTES` derives the placeholder list; Track Order lives in the header dialog, not the nav array.)

---

## 4. Stack, fonts & theme tokens

### Packages (`package.json`)

| Runtime | Versions |
| --- | --- |
| next `16.4.6` · react/react-dom `19.3.0` · typescript `^5` | core |
| tailwindcss `4.3.3` + `@tailwindcss/turbopack` | styling (CSS-first, no config file) |
| gsap `3.15.1` + `@gsap/react` | scroll reveals (ScrollTrigger), entrance effects |
| @radix-ui/react-dialog `1.3.1` | Dialog + Sheet primitives |
| ogl `1.0.11` | AcidSquares/GradientBlinds WebGL grounds |
| lucide-react · clsx · tailwind-merge · tw-animate-css | icons & utility helpers |
| eslint `^9` + eslint-config-next | linting |

### Fonts (all self-hosted, no render-blocking Google fonts)

| Family | Files | Role |
| --- | --- | --- |
| **Clash Display** 400/500/600/700 | `public/fonts/clash-display/` | display/wordmark/headings (via `--font-display`) |
| **Inter** (next/font) | bundled | body/inputs (via `--font-inter`) |
| **OpenMono** 400/500/600/700 | `public/fonts/openmono/` (OFL) | interface chrome, prices, labels (via `--font-mono`) |
| **Fluid display sizes** | in components | headings use `clamp()` — no breakpoint jumps |

### Tailwind v4 theme tokens (`src/app/globals.css` → `@theme inline`)

| Token | Value |
| --- | --- |
| `--background` / canvas | `#0a0a0d` |
| `--card` / `--popover` / `--secondary` / `--accent` (surface) | `#141419` |
| `--primary` (brand accent) | `#ff5722` |
| `--foreground` | `#f8fafc` |
| `--muted-foreground` | `#94a3b8` |
| `--border` / `--input` | `#24242c` |
| `--ring` (strong border) | `#3a3a46` |
| `--destructive` | `#f8fafc` |
| `--radius*` | **0px** (square-corner system) |
| `--font-sans / --font-heading / --font-mono` | Inter / Clash Display / OpenMono |

Plus `tw-animate-css` import, Radix `data-open`/`data-closed` custom variants, OpenMono `@font-face` with `font-display: swap`.

---

## 5. Known bugs, TODOs & next steps

### 🐛 Known bugs / traps

1. **Checkout is a demo** — reference is a random string (`RM-…`), nothing is stored, no payment.
2. **Track-order dialog accepts any ID** — no order exists to look up.
3. **Description parsing by shape** — cards/pages assume `description` = "name\nplan\n\nfeatures"; changing the data format breaks parsing (`shortcut:` marked in `platform-card.tsx` / details page).
4. **Stale metadata claim** — `layout.tsx` description still says "Instant delivery over WhatsApp and email" (WhatsApp ordering was removed).
5. **Rate data is static** — `₹1 = ৳1.3504`, dated 28 Nov 2026, hardcoded in JSON.
6. **No custom 404** — `not-found.tsx` missing; unknown product slugs fall back to Next's default.
7. **Exchange page can't transact** — converter is informational; there is no exchange-order flow to complete a swap.
8. **Wheel has no sound** — `soundUrl` prop unused (no asset in `public/sounds/`).

### 📝 TODO / next steps (priority order)

1. **Build the 5 stub pages** — `/tech` (real product pages when hardware lands), `/combo` (needs a combo data schema first), `/deals`, `/track` (needs orders), `/exchange` checkout flow.
2. **Payments + order storage** — gateway and persistence behind `/checkout`; unblocks real tracking.
3. **Refresh rate source** — swap the hardcoded rate for a live fetch when a backend exists.
4. **Fix stale metadata** — rewrite the layout description (remove WhatsApp claim), add `metadataBase` + og:image.
5. **Add `not-found.tsx`** — custom 404 in the site's system.
6. **Delete 6 orphaned files** (§1 tree, ⚠ marks) — zero imports, dead weight.
7. **Review authored content** — 22 `tagline` one-liners + 6 `bestSelling` flags were authored without sales data.
8. **Tooling** — Impeccable hook not installed (`impeccable update`), DESIGN.md compaction/coverage findings from `doctor`; refresh `PROGRESS.md`.

---

## 6. Health at a glance

- **Build**: `lint` ✓ · `tsc` ✓ · `build` ✓ (as of 2026-12-15)
- **Responsiveness**: 1→2→3 column catalog, fluid `clamp()` headings, `100dvh` hero, no horizontal overflow at 390/768/1440, tap targets ≥ ~34px
- **Data volume**: 22 products / 69 variants / 6 categories — everything server-loaded from static JSON (no backend yet)
