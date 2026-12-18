"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { PublicProduct } from "@/types/catalog";
import { PRODUCT_BRAND_COLORS } from "@/data/brand-colors";

/* ─── Interactive combo product card — compact card, 2 plans visible,
       expandable to all ─── */

const VISIBLE_PLANS = 2;

function accessShort(value: string): string {
  return value.replace(/_/g, " ").toUpperCase();
}

/** Product card with inline variant chips. Two plans shown by default with an
 *  ALL PLANS expander; one active variant per product — clicking the active
 *  chip removes it. Selected cards highlight with the product's brand color. */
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
        "@container relative flex flex-col bg-[#0A0A0D] p-4 transition-colors duration-150 hover:bg-[#141419]",
        isSelected ? "outline outline-1 outline-offset-[-1px]" : "",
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

      {/* Variant chips — single-line rows, price right, one active per product */}
      <div
        role="group"
        aria-label={`${product.name} plans`}
        className="mt-3 flex flex-col gap-px border border-[#24242C] bg-[#24242C]"
      >
        {visible.map((variant) => {
          const active = variant.sku === selectedSku;
          const duration =
            variant.billingType === "subscription" && variant.durationMonths
              ? `${variant.durationMonths}M`
              : "ONE-TIME";
          return (
            <button
              key={variant.id}
              type="button"
              disabled={!variant.inStock}
              aria-pressed={active}
              onClick={() => onSelect(variant.sku)}
              className={cn(
                "flex h-10 items-center justify-between gap-2 px-3 text-left font-chrome text-[13px] transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]",
                active
                  ? "bg-[#FF5722] font-bold text-[#0A0A0D]"
                  : variant.inStock
                    ? "bg-[#0A0A0D] text-[#94A3B8] hover:text-[#F8FAFC]"
                    : "cursor-not-allowed bg-[#0A0A0D] text-[#3A3A46]",
              )}
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <span className="truncate">{variant.label}</span>
                <span
                  className={cn(
                    "shrink-0 text-[10px] uppercase",
                    active
                      ? "text-[#0A0A0D]"
                      : variant.inStock
                        ? "text-[#94A3B8]"
                        : "text-[#FF5722]",
                  )}
                >
                  {accessShort(variant.accessType)} · {duration}
                  {!variant.inStock ? " · OUT OF STOCK" : ""}
                </span>
              </span>
              <span className="shrink-0 tabular-nums text-[#F8FAFC]">
                {variant.inStock ? (
                  <>
                    {variant.priceBdt.toLocaleString("en-IN")}{" "}
                    <span className="text-[10px] text-[#94A3B8]">BDT</span>
                  </>
                ) : (
                  <span className="text-[10px] uppercase">N/A</span>
                )}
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

      {/* Remove affordance for the active pick */}
      {isSelected ? (
        <button
          type="button"
          onClick={() => onSelect(selectedSku)}
          className="mt-2.5 inline-flex h-9 items-center justify-center border border-[#24242C] px-3 font-chrome text-[11px] uppercase text-[#94A3B8] transition-colors duration-150 hover:border-[#FF5722] hover:text-[#FF5722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
        >
          REMOVE FROM COMBO
        </button>
      ) : null}
    </article>
  );
}
