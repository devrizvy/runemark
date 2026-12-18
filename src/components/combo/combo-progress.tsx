"use client";

import { cn } from "@/lib/utils";
import type { ComboPricing } from "@/data/combo-rules";

/* ─── Segmented tiered progress bar ─── */

const SEGMENTS = [
  { id: "items", marker: "01", label: "PICK ITEMS", min: 1 },
  { id: "tier-8", marker: "02", label: "8% OFF", min: 2 },
  { id: "tier-12", marker: "03", label: "12% OFF", min: 3 },
  { id: "tier-15", marker: "04+", label: "15% OFF", min: 4 },
] as const;

function statusLine(itemCount: number, pricing: ComboPricing): string {
  if (itemCount === 0) return "ADD 2 APPS TO UNLOCK 8% OFF";
  if (pricing.nextTier) {
    const n = pricing.itemsToNextTier ?? 1;
    return `ADD ${n} MORE APP${n === 1 ? "" : "S"} TO UNLOCK ${pricing.nextTier.discountPercent}% OFF`;
  }
  return `${pricing.discountPercent}% COMBO UNLOCKED · SAVING ${pricing.discountBdt} BDT`;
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
                "flex flex-col gap-0.5 px-2 py-2 text-center font-chrome text-[11px] uppercase leading-tight sm:text-xs",
                reached
                  ? "bg-[#FF5722] font-bold text-[#0A0A0D]"
                  : "border border-[#24242C] text-[#3A3A46]",
              )}
            >
              <span>{segment.marker}</span>
              <span>{segment.label}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 font-chrome text-[14px] uppercase text-[#94A3B8]">
        {statusLine(itemCount, pricing)}
      </p>
    </div>
  );
}
