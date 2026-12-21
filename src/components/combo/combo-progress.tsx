"use client";

import { cn, formatPrice } from "@/lib/utils";
import type { ComboPricing } from "@/data/combo-rules";

/* ─── Segmented tiered progress bar ─── */

const SEGMENTS = [
  { id: "items", marker: "01", label: "Pick Items", min: 1 },
  { id: "tier-8", marker: "02", label: "8% Off", min: 2 },
  { id: "tier-12", marker: "03", label: "12% Off", min: 3 },
  { id: "tier-15", marker: "04+", label: "15% Off", min: 4 },
] as const;

function statusLine(itemCount: number, pricing: ComboPricing): string {
  if (itemCount === 0) return "Add 2 apps to unlock 8% off";
  if (pricing.nextTier) {
    const n = pricing.itemsToNextTier ?? 1;
    return `Add ${n} more app${n === 1 ? "" : "s"} to unlock ${pricing.nextTier.discountPercent}% off`;
  }
  return `${pricing.discountPercent}% COMBO UNLOCKED · SAVING ${formatPrice(pricing.discountBdt)} BDT`;
}

/** Segmented tiered progress: reached segments fill in vermilion. */
export default function ComboProgress({
  itemCount,
  pricing,
}: {
  itemCount: number;
  pricing: ComboPricing;
}) {
  return (
    <div aria-live="polite">
      <div className="grid grid-cols-4 gap-1">
        {SEGMENTS.map((segment) => {
          const reached = itemCount >= segment.min;
          return (
            <div
              key={segment.id}
              aria-current={reached ? "step" : undefined}
              className={cn(
                "flex flex-col gap-0.5 px-2 py-2 text-center font-chrome text-[11px]  leading-tight sm:text-xs",
                reached
                  ? "bg-[#FF5722] font-bold text-white"
                  : "border border-[#24242C] text-[#3A3A46]",
              )}
            >
              <span>{segment.marker}</span>
              <span>{segment.label}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 font-chrome text-[14px] tabular-nums text-[#94A3B8]">
        {statusLine(itemCount, pricing)}
      </p>
    </div>
  );
}
