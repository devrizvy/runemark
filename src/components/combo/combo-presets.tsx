"use client";

import { cn } from "@/lib/utils";
import type { ComboPreset, ComboSelection } from "@/data/combo-rules";

/* ─── Preset starter kits strip ─── */

export interface ResolvedPreset {
  preset: ComboPreset;
  items: ComboSelection[];
  subtotalBdt: number;
  totalBdt: number;
  discountPercent: number;
}

/** 3-card preset strip. LOAD KIT replaces the builder selection. */
export default function ComboPresets({
  presets,
  activeSkus,
  onLoad,
}: {
  presets: ResolvedPreset[];
  activeSkus: string[];
  onLoad: (skus: string[]) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-3">
      {presets.map(({ preset, items, subtotalBdt, totalBdt, discountPercent }) => {
        const isActive =
          items.length > 0 &&
          items.every((i) => activeSkus.includes(i.variant.sku));
        return (
          <div
            key={preset.id}
            className={cn(
              "relative flex flex-col bg-[#0A0A0D] p-6",
              isActive && "outline outline-1 outline-[#FF5722] outline-offset-[-1px]",
            )}
          >
            {isActive ? (
              <p className="absolute right-0 top-0 bg-[#FF5722] px-2 py-1 font-chrome text-[10px] font-bold uppercase text-[#0A0A0D]">
                IN BUILDER
              </p>
            ) : null}

            <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
              {preset.title}
            </h2>
            <p className="mt-2 font-chrome text-[13px] leading-relaxed text-[#94A3B8]">
              {preset.blurb}
            </p>
            <p className="mt-4 font-chrome text-[13px] text-[#F8FAFC]">
              {items.map((i) => i.product.name).join(" + ")}
            </p>

            <div className="mt-4 font-chrome text-[14px] tabular-nums">
              {discountPercent > 0 ? (
                <>
                  <span className="text-[#94A3B8] line-through">
                    {subtotalBdt.toLocaleString("en-IN")} BDT
                  </span>
                  <span className="ml-2 font-bold text-[#F8FAFC]">
                    {totalBdt.toLocaleString("en-IN")} BDT
                  </span>
                  <span className="ml-2 text-[#FF5722]">-{discountPercent}%</span>
                </>
              ) : (
                <span className="font-bold text-[#F8FAFC]">
                  {totalBdt.toLocaleString("en-IN")} BDT
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => onLoad(items.map((i) => i.variant.sku))}
              className={cn(
                "mt-5 inline-flex h-10 items-center justify-center border px-5 font-chrome text-[14px] font-bold uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]",
                items.length === 0
                  ? "cursor-not-allowed border-[#24242C] text-[#3A3A46]"
                  : isActive
                    ? "border-[#FF5722] text-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D]"
                    : "border-[#3A3A46] text-[#F8FAFC] hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D]",
              )}
            >
              {isActive ? "LOADED" : "LOAD KIT"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
