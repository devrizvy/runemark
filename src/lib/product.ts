import type { PublicProductVariant } from "@/types/catalog";

/** Shared presentation helpers for product/variant data. */

export function accessLabel(accessType: string): string {
  const spaced = accessType.replace(/_/g, " ");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

export function billingLabel(billingType: string): string {
  return billingType === "subscription" ? "Subscription" : "One-time license";
}

export function termLabel(
  variant: Pick<PublicProductVariant, "billingType" | "durationMonths">,
): string {
  if (variant.billingType !== "subscription" || !variant.durationMonths) {
    return "One-time license";
  }
  const months = variant.durationMonths;
  return `${months} month${months === 1 ? "" : "s"}`;
}

export function monthlyPrice(
  variant: Pick<
    PublicProductVariant,
    "billingType" | "durationMonths" | "priceBdt"
  >,
): number | null {
  if (
    variant.billingType !== "subscription" ||
    !variant.durationMonths ||
    variant.durationMonths <= 1
  ) {
    return null;
  }
  return variant.priceBdt / variant.durationMonths;
}

export function billingSummary(
  variants: Pick<PublicProductVariant, "billingType">[],
): string {
  const labels = [...new Set(variants.map((v) => billingLabel(v.billingType)))];
  return labels.join(" · ");
}

/** Description shape: line 1 plan name, line 2 term, then feature lines;
 *  later blocks are prose paragraphs. Tolerates empty or short copy. */
export function parseVariantDescription(description: string): {
  features: string[];
  prose: string[];
} {
  const [head = "", ...rest] = description.split(/\n{2,}/);
  const lines = head
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  return {
    features: lines.slice(2),
    prose: rest
      .map((block) => block.replace(/\s+/g, " ").trim())
      .filter(Boolean),
  };
}
