"use client";

import { cn } from "@/lib/utils";
import type { PublicProduct } from "@/types/catalog";
import { PRODUCT_BRAND_COLORS } from "@/data/brand-colors";

/* ─── Interactive combo product card — compact, single-line variant rows ─── */

function accessShort(value: string): string {
  return value.replace(/_/g, " ").toUpperCase();
}

/** Product card with inline variant chips. One active variant per product;
 *  clicking the active chip removes it. Selected cards highlight with the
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

  return (
    <article
      className={cn(
        "@container relative flex flex-col bg-[#0A0A0D] p-3 transition-colors duration-150 hover:bg-[#141419] @[280px]:p-4",
        isSelected ? "outline outline-1 outline-offset-[-1px]" : "",
      )}
      style={isSelected ? { outlineColor: brandColor } : undefined}
    >
      {isSelected ? (
        <p
          className="absolute right-0 top-0 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#0A0A0D]"
          style={{ backgroundColor: brandColor }}
        >
          IN COMBO
        </p>
      ) : null}

      {/* Icon + name + category micro-label */}
      <div className="flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.iconUrl}
          alt=""
          loading="lazy"
          className="h-9 w-9 shrink-0 object-contain @[280px]:h-10 @[280px]:w-10"
        />
        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-semibold text-[#F8FAFC] @[280px]:text-lg">
            {product.name}
          </h3>
          <p className="font-mono text-[9px] uppercase tracking-wide text-[#3A3A46]">
            {categoryLabel}
          </p>
        </div>
      </div>

      <p className="mt-2 line-clamp-1 text-[13px] leading-snug text-[#94A3B8] @[280px]:text-sm">
        {product.tagline}
      </p>

      {/* Variant chips — single-line rows, price right, one active per product */}
      <div
        role="group"
        aria-label={`${product.name} plans`}
        className="mt-3 flex flex-col gap-px border border-[#24242C] bg-[#24242C]"
      >
        {product.variants.map((variant) => {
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
                "flex h-9 items-center justify-between gap-2 px-2.5 text-left font-mono text-[11px] transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]",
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
                    "shrink-0 text-[9px] uppercase",
                    active
                      ? "text-[#0A0A0D]"
                      : variant.inStock
                        ? "text-[#3A3A46]"
                        : "text-[#FF5722]",
                  )}
                >
                  {accessShort(variant.accessType)} · {duration}
                  {!variant.inStock ? " · OUT OF STOCK" : ""}
                </span>
              </span>
              <span className="shrink-0 tabular-nums">
                {variant.inStock ? (
                  <>
                    {variant.priceBdt.toLocaleString("en-IN")}{" "}
                    <span className="text-[9px]">BDT</span>
                  </>
                ) : (
                  <span className="text-[9px] uppercase">N/A</span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Remove affordance for the active pick */}
      {isSelected ? (
        <button
          type="button"
          onClick={() => onSelect(selectedSku)}
          className="mt-2 inline-flex h-8 items-center justify-center border border-[#24242C] px-3 font-mono text-[10px] uppercase text-[#94A3B8] transition-colors duration-150 hover:border-[#FF5722] hover:text-[#FF5722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
        >
          REMOVE FROM COMBO
        </button>
      ) : null}
    </article>
  );
}
