import type {
  Category,
  PublicProduct,
  PublicProductVariant,
} from "@/types/catalog";

/* ─── Tiered discount rules ───
   Declarative so margin protection (excluded categories / billing types)
   can be added later without touching the pricing math. */

export interface ComboTier {
  /** Distinct products required to unlock the tier. */
  minItems: number;
  discountPercent: number;
  /** Category slugs excluded from the discount (future margin protection). */
  excludedCategorySlugs?: string[];
  /** Billing types excluded from the discount (future margin protection). */
  excludedBillingTypes?: string[];
}

export const COMBO_TIERS: ComboTier[] = [
  { minItems: 2, discountPercent: 8 },
  { minItems: 3, discountPercent: 12 },
  { minItems: 4, discountPercent: 15 },
];

/* ─── Preset starter kits ───
   Resolved dynamically against the live catalog by category slug, so preset
   kits never break when SKUs change. */

export interface ComboPreset {
  id: string;
  title: string;
  blurb: string;
  /** One starter product is picked per category slug, in order. */
  categorySlugs: string[];
}

export const COMBO_PRESETS: ComboPreset[] = [
  {
    id: "stream-shield",
    title: "Stream + Shield",
    blurb: "Streaming & entertainment with VPN cover.",
    categorySlugs: ["streaming-entertainment", "vpn-security"],
  },
  {
    id: "creator-stack",
    title: "Creator Stack",
    blurb: "AI/design tools beside video editing.",
    categorySlugs: ["ai-design-productivity", "video-editing-creative-tools"],
  },
  {
    id: "workstation-pack",
    title: "Workstation Pack",
    blurb: "Autodesk, Office and productivity on one invoice.",
    categorySlugs: [
      "autodesk-engineering-software",
      "microsoft-office-applications",
    ],
  },
];

/* ─── Cross-category smart pairing ───
   Maps a category slug to 1–2 complementary category slugs, powering the
   contextual add-on suggestion in the combo tray. */

export const COMBO_PAIRINGS: Record<string, string[]> = {
  "streaming-entertainment": ["vpn-security"],
  "vpn-security": ["streaming-entertainment"],
  "ai-design-productivity": ["video-editing-creative-tools"],
  "video-editing-creative-tools": ["ai-design-productivity"],
  "autodesk-engineering-software": ["microsoft-office-applications"],
  "microsoft-office-applications": ["vpn-security"],
};

/* ─── Selections ─── */

export interface ComboSelection {
  product: PublicProduct;
  variant: PublicProductVariant;
}

function categorySlugOf(
  product: PublicProduct,
  categories: Category[],
): string {
  return categories.find((c) => c.id === product.categoryId)?.slug ?? "";
}

/** Resolve one SKU to its product + variant; out-of-stock SKUs are dropped. */
export function findVariantBySku(
  products: PublicProduct[],
  sku: string,
): ComboSelection | null {
  for (const product of products) {
    const variant = product.variants.find((v) => v.sku === sku && v.inStock);
    if (variant) return { product, variant };
  }
  return null;
}

/** Resolve a list of SKUs to selections — one active variant per product,
 *  invalid / out-of-stock / duplicate-product SKUs silently dropped. */
export function resolveComboSkus(
  products: PublicProduct[],
  skus: string[],
): ComboSelection[] {
  const seenProducts = new Set<string>();
  const selections: ComboSelection[] = [];
  for (const sku of skus) {
    const found = findVariantBySku(products, sku);
    if (found && !seenProducts.has(found.product.id)) {
      seenProducts.add(found.product.id);
      selections.push(found);
    }
  }
  return selections;
}

/** Cheapest in-stock variant of a product. */
export function cheapestVariant(
  product: PublicProduct,
): PublicProductVariant | null {
  const inStock: PublicProductVariant[] = product.variants.filter(
    (v) => v.inStock,
  );
  if (inStock.length === 0) return null;
  return inStock.reduce((a, b) => (b.priceBdt < a.priceBdt ? b : a));
}

/** Snap selected subscription variants to a target duration where an
 *  in-stock variant exists; everything else (one-time picks, missing
 *  durations) is returned untouched. */
export function snapSkusToDuration(
  skus: string[],
  products: PublicProduct[],
  months: number,
): string[] {
  return skus.map((sku) => {
    const product = products.find((p) =>
      p.variants.some((v) => v.sku === sku),
    );
    const variant = product?.variants.find((v) => v.sku === sku);
    if (!product || !variant || variant.billingType !== "subscription")
      return sku;
    const target = product.variants.find(
      (v) =>
        v.inStock &&
        v.billingType === "subscription" &&
        v.durationMonths === months,
    );
    return target ? target.sku : sku;
  });
}

/* ─── Preset resolution ─── */

/** Resolve a preset kit: the cheapest in-stock variant of one product per
 *  category slug. Presets never break when SKUs change. */
export function resolvePresetSelections(
  preset: ComboPreset,
  products: PublicProduct[],
  categories: Category[],
): ComboSelection[] {
  const selections: ComboSelection[] = [];
  for (const slug of preset.categorySlugs) {
    const product = products.find(
      (p) =>
        p.isActive &&
        categorySlugOf(p, categories) === slug &&
        cheapestVariant(p) !== null,
    );
    if (!product) continue;
    const variant = cheapestVariant(product)!;
    selections.push({ product, variant });
  }
  return selections;
}

/* ─── Cross-category pairing suggestion ─── */

/** Suggest one in-stock product from a complementary category that is not
 *  already in the bundle. Returns null when nothing complements. */
export function suggestPairing(
  products: PublicProduct[],
  categories: Category[],
  selections: ComboSelection[],
): ComboSelection | null {
  const usedCategorySlugs = new Set(
    selections.map((s) => categorySlugOf(s.product, categories)),
  );
  const usedProductIds = new Set(selections.map((s) => s.product.id));
  for (const selection of selections) {
    const slug = categorySlugOf(selection.product, categories);
    for (const complementSlug of COMBO_PAIRINGS[slug] ?? []) {
      if (usedCategorySlugs.has(complementSlug)) continue;
      const product = products.find(
        (p) =>
          p.isActive &&
          p.id !== selection.product.id &&
          !usedProductIds.has(p.id) &&
          categorySlugOf(p, categories) === complementSlug &&
          cheapestVariant(p) !== null,
      );
      if (!product) continue;
      const variant = cheapestVariant(product)!;
      return { product, variant };
    }
  }
  return null;
}

/* ─── Pure pricing ─── */

export interface ComboPricing {
  itemCount: number;
  subtotalBdt: number;
  activeTier: ComboTier | null;
  nextTier: ComboTier | null;
  itemsToNextTier: number | null;
  discountPercent: number;
  discountBdt: number;
  totalBdt: number;
  subscriptionSubtotalBdt: number;
  oneTimeSubtotalBdt: number;
}

/** Tiered combo pricing over the selected variants. Pure — safe on the
 *  server and the client. */
export function calculateComboPricing(
  selections: ComboSelection[],
): ComboPricing {
  const itemCount = selections.length;
  const subtotalBdt = selections.reduce(
    (sum, s) => sum + s.variant.priceBdt,
    0,
  );
  const subscriptionSubtotalBdt = selections.reduce(
    (sum, s) =>
      s.variant.billingType === "subscription"
        ? sum + s.variant.priceBdt
        : sum,
    0,
  );
  const oneTimeSubtotalBdt = subtotalBdt - subscriptionSubtotalBdt;

  const activeTier =
    [...COMBO_TIERS].reverse().find((t) => itemCount >= t.minItems) ?? null;
  const nextTier =
    COMBO_TIERS.find((t) => itemCount < t.minItems) ?? null;

  const discountPercent = activeTier?.discountPercent ?? 0;
  const discountBdt = Math.round((subtotalBdt * discountPercent) / 100);
  const totalBdt = subtotalBdt - discountBdt;

  return {
    itemCount,
    subtotalBdt,
    activeTier,
    nextTier,
    itemsToNextTier: nextTier ? nextTier.minItems - itemCount : null,
    discountPercent,
    discountBdt,
    totalBdt,
    subscriptionSubtotalBdt,
    oneTimeSubtotalBdt,
  };
}
