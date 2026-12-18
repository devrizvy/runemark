"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { PublicProduct } from "@/types/catalog";
import { PRODUCT_BRAND_COLORS } from "@/data/brand-colors";

/* ─── Interactive combo product card — plans as a clean option list,
       each row an explicit ADD / ADDED affordance ─── */

const VISIBLE_PLANS = 2;

function accessShort(value: string): string {
  return value.replace(/_/g, " ").toUpperCase();
}

/** Product card with plan option rows. Two plans shown by default with an
 *  ALL PLANS expander; one active plan per product — the ADD button becomes
 *  ADDED and clicking again removes. Selected cards highlight with the
 *  product's brand color. */
export default function ComboProductCard({
  product,
  categoryLabel,
  selectedSku,
  onSelect,
}: {
  product: PublicProduct;
  categoryLabel: string;
  selectedSku: string | null;
  /** Pass the SKU to select, or the currently selected SKU to remove. */
  onSelect: (sku: string) => void;
}) {
  const isSelected = selectedSku !== null;
  const brandColor = PRODUCT_BRAND_COLORS[product.id] ?? "#FF5722";

  const [expanded, setExpanded] = useState(false);
  const hasMore = product.variants.length > VISIBLE_PLANS;
  // Auto-expand when the picked plan sits among the hidden ones.
  const showAll = expanded || (isSelected && !product.variants.slice(0, VISIBLE_PLANS).some((v) => v.sku === selectedSku));
  const visible = showAll ? product.variants : product.variants.slice(0, VISIBLE_PLANS);

  return (
    <article
      className={cn(
        "@container relative flex flex-col border bg-[#141419] p-4",
        isSelected ? "border-transparent outline outline-1 outline-offset-[-1px]" : "border-[#24242C]",
      )}
      style={isSelected ? { outlineColor: brandColor } : undefined}
    >
      {isSelected ? (
        <p
          className="absolute right-0 top-0 px-1.5 py-0.5 font-chrome text-[10px] font-bold uppercase text-[#0A0A0D]"
          style={{ backgroundColor: brandColor }}
        >
          IN COMBO
        </p>
      ) : null}

      {/* Icon + name + category micro-label */}
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.iconUrl}
          alt=""
          loading="lazy"
          className="h-10 w-10 shrink-0 object-contain"
        />
        <div className="min-w-0">
          <h3 className="truncate font-display text-lg font-semibold text-[#F8FAFC]">
            {product.name}
          </h3>
          <p className="font-chrome text-[10px] uppercase text-[#94A3B8]">
            {categoryLabel}
          </p>
        </div>
      </div>

      <p className="mt-2 line-clamp-1 text-sm leading-snug text-[#94A3B8]">
        {product.tagline}
      </p>

      {/* Plan options — one active per product, ADD adds / ADDED removes */}
      <div
        role="group"
        aria-label={`${product.name} plans`}
        className="mt-3 flex flex-col gap-px border border-[#24242C] bg-[#24242C]"
      >
        {visible.map((variant) => {
          const active = variant.sku === selectedSku;
          const duration =
            variant.billingType === "subscription" && variant.durationMonths
              ? `${variant.durationMonths} Month${variant.durationMonths > 1 ? "s" : ""}`
              : "One-time";
          return (
            <button
              key={variant.id}
              type="button"
              disabled={!variant.inStock}
              aria-pressed={active}
              aria-label={
                active
                  ? `Remove ${variant.label} from combo`
                  : `Add ${variant.label} to combo`
              }
              onClick={() => onSelect(variant.sku)}
              className={cn(
                "group flex min-h-[52px] items-center gap-3 py-2 pl-3 pr-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]",
                active
                  ? "border-l-2 border-[#FF5722] bg-[#0A0A0D]"
                  : variant.inStock
                    ? "border-l-2 border-transparent bg-[#0A0A0D] hover:bg-[#141419]"
                    : "cursor-not-allowed border-l-2 border-transparent bg-[#0A0A0D]",
              )}
            >
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    "block truncate font-chrome text-[13px] font-medium",
                    variant.inStock ? "text-[#F8FAFC]" : "text-[#3A3A46]",
                  )}
                >
                  {variant.label}
                </span>
                <span
                  className={cn(
                    "mt-0.5 block truncate font-chrome text-[10px] uppercase",
                    variant.inStock ? "text-[#94A3B8]" : "text-[#FF5722]",
                  )}
                >
                  {accessShort(variant.accessType)} · {duration}
                  {!variant.inStock ? " · OUT OF STOCK" : ""}
                </span>
              </span>

              {variant.inStock ? (
                <span className="shrink-0 font-chrome text-[13px] font-semibold tabular-nums text-[#F8FAFC]">
                  {variant.priceBdt.toLocaleString("en-IN")}{" "}
                  <span className="text-[10px] font-normal text-[#94A3B8]">
                    BDT
                  </span>
                </span>
              ) : (
                <span className="shrink-0 font-chrome text-[11px] uppercase text-[#3A3A46]">
                  N/A
                </span>
              )}

              {/* The explicit add affordance */}
              <span
                className={cn(
                  "flex h-9 shrink-0 items-center justify-center px-3 font-chrome text-[11px] font-bold uppercase transition-colors duration-150",
                  active
                    ? "bg-[#FF5722] text-[#0A0A0D] group-hover:bg-[#F8FAFC]"
                    : "border border-[#3A3A46] text-[#F8FAFC] group-hover:border-[#FF5722] group-hover:text-[#FF5722]",
                )}
              >
                {active ? "✓ ADDED" : "+ ADD"}
              </span>
            </button>
          );
        })}

        {/* Expand / collapse the remaining plans */}
        {hasMore ? (
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setExpanded((v) => !v)}
            className="flex h-9 items-center justify-center bg-[#0A0A0D] font-chrome text-[11px] font-bold uppercase text-[#94A3B8] transition-colors duration-150 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]"
          >
            {showAll
              ? "SHOW LESS"
              : `ALL ${product.variants.length} PLANS`}
          </button>
        ) : null}
      </div>
    </article>
  );
}
