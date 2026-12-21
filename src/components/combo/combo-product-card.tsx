"use client";

import { useEffect, useState } from "react";
import { cn, formatPrice } from "@/lib/utils";
import type { PublicProduct } from "@/types/catalog";

/* ─── Combo product list item — name, tag, description, then the
       available plans as a grouped vertical list ─── */

const VISIBLE_PLANS = 2;

function accessShort(value: string): string {
  const spaced = value.replace(/_/g, " ");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

/** Vertical list item for the combo builder. Two plans shown by default
 *  with an ALL PLANS expander; one active plan per product — the ADD chip
 *  becomes ADDED and clicking again removes. */
export default function ComboProductCard({
  product,
  categoryLabel,
  selectedSku,
  onSelect,
}: {
  product: PublicProduct;
  categoryLabel: string;
  selectedSku: string | null;
  /** Pass the SKU to select (plus the clicked row for the basket-fly
   *  animation), or the currently selected SKU to remove. */
  onSelect: (sku: string, source?: Element | null) => void;
}) {
  const isSelected = selectedSku !== null;

  /* Filling heart — favorites persist in localStorage. */
  const [fav, setFav] = useState(false);
  useEffect(() => {
    // One frame later: keeps the effect free of synchronous setState and
    // lets hydration paint the server-neutral heart first.
    const id = requestAnimationFrame(() => {
      try {
        const favs: string[] = JSON.parse(
          localStorage.getItem("rm:favs") ?? "[]",
        );
        setFav(favs.includes(product.id));
      } catch {
        /* private mode etc. — heart simply resets */
      }
    });
    return () => cancelAnimationFrame(id);
  }, [product.id]);
  const toggleFav = () => {
    let favs: string[] = [];
    try {
      favs = JSON.parse(localStorage.getItem("rm:favs") ?? "[]");
    } catch {
      favs = [];
    }
    const next = fav ? favs.filter((id) => id !== product.id) : [...favs, product.id];
    try {
      localStorage.setItem("rm:favs", JSON.stringify(next));
    } catch {
      /* ignore */
    }
    setFav(!fav);
  };

  const [expanded, setExpanded] = useState(false);
  const hasMore = product.variants.length > VISIBLE_PLANS;
  // Auto-expand when the picked plan sits among the hidden ones.
  const showAll = expanded || (isSelected && !product.variants.slice(0, VISIBLE_PLANS).some((v) => v.sku === selectedSku));
  const visible = showAll ? product.variants : product.variants.slice(0, VISIBLE_PLANS);

  return (
    <article className="py-8 first:pt-0">
      {/* Name + tag */}
      <div className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.iconUrl}
          alt=""
          loading="lazy"
          className="h-16 w-16 shrink-0 object-contain"
        />
        <div className="min-w-0">
          <h3 className="truncate font-display text-2xl font-semibold leading-tight text-[#F8FAFC]">
            {product.name}
          </h3>
          <p className="mt-1 flex items-center gap-2 font-chrome text-[11px] ">
            <span className="text-[#94A3B8]">{categoryLabel}</span>
            {product.bestSelling ? (
              <span className="border border-[#24242C] px-1.5 py-0.5 text-[9px] font-bold text-[#FF5722]">
                ★ Best Selling
              </span>
            ) : null}
          </p>
        </div>

        {/* Filling heart — fill + pop on save */}
        <button
          type="button"
          aria-pressed={fav}
          aria-label={fav ? `Remove ${product.name} from favorites` : `Save ${product.name} to favorites`}
          onClick={toggleFav}
          className="rounded-[4px] ml-auto flex h-10 w-10 shrink-0 items-center justify-center border border-transparent text-[#94A3B8] transition-colors duration-150 hover:border-[#24242C] hover:text-[#FF5722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
        >
          <svg
            key={String(fav)}
            viewBox="0 0 24 24"
            className={fav ? "rm-heart-pop h-5 w-5" : "h-5 w-5"}
            fill={fav ? "#FF5722" : "none"}
            stroke={fav ? "#FF5722" : "currentColor"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 21s-7.5-4.6-10-9.3C.6 8.6 2.4 4.9 6 4.5c2-.2 3.9.9 6 3.2 2.1-2.3 4-3.4 6-3.2 3.6.4 5.4 4.1 4 7.2C19.5 16.4 12 21 12 21z" />
          </svg>
        </button>
      </div>

      {/* Description */}
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed [text-wrap:pretty] text-[#94A3B8]">
        {product.tagline}
      </p>

      {/* Plans — one grouped vertical list */}
      <div
        role="group"
        aria-label={`${product.name} plans`}
        className="mt-5 flex flex-col divide-y divide-[#24242C] border border-[#24242C] bg-[#141419]"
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
              onClick={(event) => onSelect(variant.sku, event.currentTarget)}
              className={cn("rounded-[4px] ", 
                "group flex min-h-[60px] items-center gap-4 px-4 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]",
                active
                  ? "bg-[#0A0A0D]"
                  : variant.inStock
                    ? "hover:bg-[#0A0A0D]"
                    : "cursor-not-allowed",
              )}
            >
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    "block truncate font-chrome text-[14px] font-medium",
                    variant.inStock ? "text-[#F8FAFC]" : "text-[#3A3A46]",
                  )}
                >
                  {variant.label}
                </span>
                <span
                  className={cn(
                    "mt-0.5 block truncate font-chrome text-[11px] ",
                    variant.inStock ? "text-[#94A3B8]" : "text-[#FF5722]",
                  )}
                >
                  {accessShort(variant.accessType)} · {duration}
                  {!variant.inStock ? " · Out of Stock" : ""}
                </span>
              </span>

              {variant.inStock ? (
                <span
                  className={cn(
                    "shrink-0 font-chrome text-[14px] font-semibold tabular-nums",
                    active ? "text-[#FF5722]" : "text-[#F8FAFC]",
                  )}
                >
                  {formatPrice(variant.priceBdt)}{" "}
                  <span className="text-[11px] font-normal text-[#94A3B8]">
                    BDT
                  </span>
                </span>
              ) : (
                <span className="shrink-0 font-chrome text-[11px]  text-[#94A3B8]">
                  N/A
                </span>
              )}

              {/* The explicit add affordance */}
              <span
                className={cn(
                  "rounded-[4px] flex h-9 shrink-0 items-center justify-center px-3.5 font-chrome text-[11px] font-bold  transition-colors duration-150",
                  active
                    ? "bg-[#FF5722] text-white group-hover:bg-[#E4501C] group-hover:text-white"
                    : "border border-[#3A3A46] text-[#F8FAFC] group-hover:border-[#FF5722] group-hover:text-[#FF5722]",
                )}
              >
                {active ? "✓ Added" : "+ Add"}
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
            className="rounded-[4px] flex h-10 items-center justify-center font-chrome text-[11px] font-bold  text-[#94A3B8] transition-colors duration-150 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]"
          >
            {showAll
              ? "Show Less"
              : `All ${product.variants.length} Plans`}
          </button>
        ) : null}
      </div>
    </article>
  );
}
