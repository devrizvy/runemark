# Runemark — Design System

**ArtCraft Editorial Grid × Runemark Matte Dark**

A strict, flat, hairline-driven interface system. No gradients, no shadows, no
rounded corners. Hierarchy is expressed only through 1px borders, tonal surface
steps, and typographic contrast.

---

## 1. Color

| Token | Hex | Usage |
| --- | --- | --- |
| Canvas | `#0A0A0D` | Page background, navbar base, input fields |
| Canvas (blurred) | `#0A0A0DF2` | Sticky navbar fill (with `backdrop-blur-sm`) |
| Elevated Surface | `#141419` | Sheet / Dialog panels, active toggle segment, hover fills |
| Hairline Border | `#24242C` | 1px dividers, sheet/dialog edges, input borders |
| Strong Border | `#3A3A46` | Hover states, outline buttons, focus rings |
| Primary Text | `#F8FAFC` | Headings, active nav, primary labels |
| Muted Text | `#94A3B8` | Inactive nav, secondary meta, placeholders |
| Brand Accent | `#FF5722` | Primary CTA, active nav underline, focus accents |

Rules:

- Accent appears **once per viewport region**. Never a page of orange.
- Vermilion is reserved for action (CTA, active indicator). It is not a
  background for large surfaces.
- Surfaces step only between Canvas → Elevated Surface. A third tone is not
  introduced.

---

## 2. Shape & Depth

- `--radius: 0px`. Every button, badge, input, sheet, and dialog is
  `rounded-none`.
- `shadow-none` everywhere. The only depth cue is a 1px hairline.
- Icons are 1px hairline strokes; they align optically to the hairline grid.

---

## 3. Typography

| Role | Family | Treatment |
| --- | --- | --- |
| Display / wordmark / dialog headings | Clash Display | `font-semibold` |
| Body / inputs | Inter | default |
| Interface chrome (nav, buttons, badges, meta, prices) | Inter via `font-chrome` | normal case (project decision: no uppercase), weights 400–700, `tabular-nums` for prices |

Rules:

- `font-chrome` is for **interface chrome** (nav, buttons, badges, meta, prices), never body copy.
- Chrome is Inter — the same `--font-inter` next/font instance as the body — with
  `letter-spacing: 0.03em` built into the `font-chrome` utility (labels keep
  light tracking after the mono removal).
  The mono family was removed by decision; no `ui-monospace` fallback.
- Uppercase chrome never touches headings.
- Wordmark is the only Clash Display element in the navbar; it sets the scale for
  dialog headings. Clash Display is self-hosted from `public/fonts/clash-display/`.

---

## 4. Layout

- Sticky navbar: `h-16`, hairline bottom border, blurred canvas fill.
- Container: `max-w-7xl`, `px-4 md:px-6`.
- Three-zone navbar — brand (left), links (center, `xl`+), utilities (right).
- Active nav item is marked by a 2px accent bar flush to the navbar's bottom
  edge, not by a filled pill.
- Mobile: links collapse into a right-side Sheet; the same link set, a Track
  Order trigger, and a full-width CTA.

---

## 5. Motion

- `transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]` for all
  state changes.
- Only `color` and `background-color` transition. No transforms, no layout
  animation, no entrance animation on navigation.
- Sheet and dialog use the shadcn fade/slide primitives at Radix's default
  durations.

---

## 6. Component Rules

- Buttons: `rounded` (subtle 4px — near-square), white text (`text-white` on primary), normal case —
  use the global `Button`/`ButtonLink` (`src/components/ui/button.tsx`).
  - Primary: `bg-[#FF5722] text-[#0A0A0D]`, hover `bg-[#F8FAFC]`.
  - Outline: `border border-[#24242C]`, hover `border-[#3A3A46]`.
- Badges: `text-[9px]`, 1px hairline border.
- Inputs: `bg-[#0A0A0D] border border-[#24242C]`, focus `border-[#3A3A46]`.
- Overlays (Sheet/Dialog): `bg-[#141419] border border-[#24242C] rounded-none
  shadow-none`.
- Every interactive element carries a visible focus ring in `#3A3A46` and an
  `aria-label` when it is icon-only.

---

## 7. Assets

- `public/logo-mark.jpg` — white-on-black `r✦` mark (cropped from
  `public/logo-main.jpeg`), pure black background so `mix-blend-screen`
  composites invisibly against `#0A0A0D`. Displayed at `h-8 w-auto` in the
  navbar; also the favicon source (`src/app/icon.png`).
- `public/rm2.gif` — animated hero wordmark (640×360, pure black canvas),
  `mix-blend-screen` over the AcidSquares ground in the hero.
