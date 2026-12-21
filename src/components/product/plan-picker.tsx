"use client";

import { useState } from "react";

import { Button, ButtonLink } from "@/components/ui/button";
import {
  accessLabel,
  monthlyPrice,
  parseVariantDescription,
  termLabel,
} from "@/lib/product";
import { cn, formatPrice } from "@/lib/utils";
import type { PublicProduct, PublicProductVariant } from "@/types/catalog";

function firstInStockVariant(variants: PublicProductVariant[]): PublicProductVariant | null {
  const pool = variants.filter((v) => v.inStock);
  const candidates = pool.length > 0 ? pool : variants;
  if (candidates.length === 0) return null;
  return candidates.reduce((a, b) => (b.priceBdt < a.priceBdt ? b : a));
}

/** Plan list + selected-plan detail: one surface, keyboard-friendly
 *  buttons, and an honest out-of-stock state. */
export default function PlanPicker({ product }: { product: PublicProduct }) {
  const initial = firstInStockVariant(product.variants);
  const [selectedId, setSelectedId] = useState(initial?.id ?? "");
  const selected =
    product.variants.find((v) => v.id === selectedId) ?? initial;

  if (!selected) {
    return (
      <section id="plans" className="border-b border-[#24242C] bg-[#0A0A0D]">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
          <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.1] [text-wrap:balance] text-[#F8FAFC]">
            Choose your <span className="text-[#FF5722]">plan.</span>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#94A3B8]">
            Plans for {product.name} are being updated. Check back shortly, or
            browse the catalog for other platforms.
          </p>
          <ButtonLink href="/#catalog" variant="outline" className="mt-6">
            Browse the catalog
          </ButtonLink>
        </div>
      </section>
    );
  }

  const { features, prose } = parseVariantDescription(selected.description);
  const monthly = monthlyPrice(selected);

  const selectPlan = (id: string) => {
    setSelectedId(id);
    // On stacked layouts the detail panel sits below a long plan list;
    // bring it into view when it would otherwise stay off screen.
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(max-width: 1023px)").matches
    ) {
      return;
    }
    requestAnimationFrame(() => {
      const detail = document.getElementById("plan-detail");
      const top = detail?.getBoundingClientRect().top;
      if (detail && top !== undefined && top > window.innerHeight * 0.85) {
        detail.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "auto"
            : "smooth",
          block: "start",
        });
      }
    });
  };

  return (
    <section id="plans" className="border-b border-[#24242C] bg-[#0A0A0D]">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#24242C] pb-6">
          <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.1] [text-wrap:balance] text-[#F8FAFC]">
            Choose your <span className="text-[#FF5722]">plan.</span>
          </h2>
          <p className="font-chrome text-[13px] text-[#94A3B8]">
            {product.variants.length} plan
            {product.variants.length === 1 ? "" : "s"} · prices in BDT
          </p>
        </div>

        <div className="mt-8 grid gap-px border border-[#24242C] bg-[#24242C] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          {/* ─── Plan list ─── */}
          <div className="flex min-w-0 flex-col bg-[#0A0A0D]">
            <ul
              aria-label={`${product.name} plans`}
              className="flex flex-col"
            >
              {product.variants.map((variant) => {
                const active = variant.id === selected.id;
                return (
                  <li
                    key={variant.id}
                    className="border-b border-[#24242C] last:border-b-0"
                  >
                    <button
                      type="button"
                      aria-pressed={active}
                      aria-controls="plan-detail"
                      onClick={() => selectPlan(variant.id)}
                      className={cn(
                        "flex w-full items-start gap-3 px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46] md:gap-4 md:px-6",
                        active ? "bg-[#141419]" : "hover:bg-[#141419]/60",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-1.5 h-2.5 w-2.5 shrink-0 border",
                          active
                            ? "border-[#FF5722] bg-[#FF5722]"
                            : "border-[#3A3A46] bg-transparent",
                        )}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block [overflow-wrap:anywhere] font-chrome text-[15px] font-semibold leading-snug text-[#F8FAFC]">
                          {variant.label}
                        </span>
                        <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-chrome text-[12px] text-[#94A3B8]">
                          <span>{accessLabel(variant.accessType)}</span>
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 bg-[#3A3A46]"
                          />
                          <span>{termLabel(variant)}</span>
                          {!variant.inStock ? (
                            <span className="text-[#FF5722]">
                              Out of stock
                            </span>
                          ) : null}
                        </span>
                      </span>
                      <span className="shrink-0 whitespace-nowrap text-right font-chrome tabular-nums">
                        <span className="block text-[15px] font-semibold text-[#F8FAFC]">
                          {formatPrice(variant.priceBdt)}{" "}
                          <span className="text-[11px] font-medium text-[#94A3B8]">
                            BDT
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-auto border-t border-[#24242C] px-5 py-4 font-chrome text-[12px] leading-relaxed text-[#94A3B8] md:px-6">
              Select a plan to see what is included. Checkout stays on Runemark
              and is billed in BDT.
            </p>
          </div>

          {/* ─── Selected plan detail ─── */}
          <div
            id="plan-detail"
            aria-live="polite"
            className="flex min-w-0 scroll-mt-20 flex-col bg-[#0A0A0D] p-6 md:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-chrome text-[12px] text-[#94A3B8]">
                  {accessLabel(selected.accessType)} · {termLabel(selected)}
                </p>
                <h3 className="mt-2 [overflow-wrap:anywhere] font-display text-2xl font-semibold leading-tight text-[#F8FAFC] md:text-3xl">
                  {selected.label}
                </h3>
              </div>
              {selected.inStock ? (
                <span className="shrink-0 border border-[#24242C] px-2 py-1 font-chrome text-[11px] text-[#94A3B8]">
                  In stock
                </span>
              ) : (
                <span className="shrink-0 border border-[#FF5722] px-2 py-1 font-chrome text-[11px] font-bold text-[#FF5722]">
                  Out of stock
                </span>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-3 border-y border-[#24242C] py-5">
              <p className="font-chrome font-semibold tabular-nums text-[#F8FAFC]">
                <span className="block text-[11px] font-medium text-[#94A3B8]">
                  Plan price
                </span>
                <span className="mt-1 block text-3xl md:text-4xl">
                  {formatPrice(selected.priceBdt)}{" "}
                  <span className="text-sm font-medium text-[#94A3B8]">
                    BDT
                  </span>
                </span>
              </p>
              {monthly ? (
                <p className="font-chrome text-[13px] tabular-nums text-[#94A3B8]">
                  {formatPrice(monthly)} BDT / month
                </p>
              ) : null}
            </div>

            {features.length > 0 ? (
              <div className="mt-6">
                <p className="font-chrome text-[12px] text-[#94A3B8]">
                  Included with this plan
                </p>
                <ul className="mt-3 border border-[#24242C]">
                  {features.map((feature, i) => (
                    <li
                      key={`${feature}-${i}`}
                      className="flex gap-3 border-b border-[#24242C] px-4 py-2.5 text-[14px] leading-snug text-[#F8FAFC] last:border-b-0 [overflow-wrap:anywhere]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF5722]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {prose.length > 0 ? (
              <div className="mt-5 space-y-3">
                {prose.map((paragraph, i) => (
                  <p
                    key={i}
                    className="[text-wrap:pretty] [overflow-wrap:anywhere] text-[14px] leading-relaxed text-[#94A3B8]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : null}

            <div className="mt-auto pt-8">
              {selected.inStock ? (
                <ButtonLink
                  href={`/checkout?product=${product.slug}&variant=${selected.id}`}
                  className="h-12 w-full"
                >
                  Order this plan
                </ButtonLink>
              ) : (
                <Button
                  disabled
                  variant="outline"
                  className="h-12 w-full opacity-50 disabled:pointer-events-none"
                >
                  Out of stock
                </Button>
              )}
              <p className="mt-3 font-chrome text-[12px] leading-relaxed text-[#94A3B8]">
                Digital delivery after your order is confirmed. The full plan
                terms are listed above.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
