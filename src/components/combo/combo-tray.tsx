"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { useCountUp } from "@/lib/use-count-up";
import type { ComboPricing, ComboSelection } from "@/data/combo-rules";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/* ─── Shared tray props ─── */

export interface ComboTrayProps {
  selections: ComboSelection[];
  pricing: ComboPricing;
  /** One contextual cross-category suggestion (null when none). */
  suggestion: ComboSelection | null;
  onRemove: (sku: string) => void;
  onClear: () => void;
  onAddSuggestion: () => void;
}

function billingBadge(value: string): string {
  return value === "subscription" ? "SUB" : "ONE-TIME";
}

/* ─── Tray content (shared by desktop rail and mobile sheet) ─── */

export function TrayContent({
  selections,
  pricing,
  suggestion,
  onRemove,
  onClear,
  onAddSuggestion,
}: ComboTrayProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyLink = () => {
    const query = selections.length
      ? `?skus=${selections.map((s) => s.variant.sku).join(",")}`
      : "";
    navigator.clipboard
      .writeText(`${window.location.origin}/combo${query}`)
      .then(() => setCopied(true))
      .catch(() => setCopied(false));
  };

  const discounted = pricing.discountPercent > 0;
  const countedTotal = useCountUp(pricing.totalBdt);

  return (
    <div className="flex flex-col">
      {/* Numbered item list */}
      {selections.length === 0 ? (
        <p className="px-6 py-8 text-center font-chrome text-[14px] uppercase text-[#3A3A46]">
          No apps in the combo yet.
        </p>
      ) : (
        <ol className="flex flex-col">
          {selections.map(({ product, variant }, i) => (
            <li
              key={variant.sku}
              className="flex items-center gap-3 border-b border-[#24242C] px-5 py-3"
            >
              <span className="font-chrome text-[13px] text-[#FF5722]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-chrome text-[14px] text-[#F8FAFC]">
                  {product.name}
                </p>
                <p className="truncate font-chrome text-[11px] uppercase text-[#94A3B8]">
                  {variant.label} ·{" "}
                  <span className="border border-[#24242C] px-1">
                    {billingBadge(variant.billingType)}
                  </span>
                </p>
              </div>
              <p className="shrink-0 font-chrome text-[14px] tabular-nums text-[#F8FAFC]">
                {variant.priceBdt.toLocaleString("en-IN")}{" "}
                <span className="text-[11px] text-[#94A3B8]">BDT</span>
              </p>
              <button
                type="button"
                onClick={() => onRemove(variant.sku)}
                aria-label={`Remove ${product.name} from combo`}
                className="flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center border border-transparent font-chrome text-[16px] text-[#94A3B8] transition-colors duration-150 hover:border-[#FF5722] hover:text-[#FF5722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                ✕
              </button>
            </li>
          ))}
        </ol>
      )}

      {/* Split billing summary */}
      {selections.length > 0 ? (
        <dl className="flex flex-col gap-1 px-5 py-4 font-chrome text-[13px]">
          {pricing.subscriptionSubtotalBdt > 0 ? (
            <div className="flex justify-between">
              <dt className="uppercase text-[#94A3B8]">Subscriptions</dt>
              <dd className="tabular-nums text-[#F8FAFC]">
                {pricing.subscriptionSubtotalBdt.toLocaleString("en-IN")} BDT
              </dd>
            </div>
          ) : null}
          {pricing.oneTimeSubtotalBdt > 0 ? (
            <div className="flex justify-between">
              <dt className="uppercase text-[#94A3B8]">One-time licenses</dt>
              <dd className="tabular-nums text-[#F8FAFC]">
                {pricing.oneTimeSubtotalBdt.toLocaleString("en-IN")} BDT
              </dd>
            </div>
          ) : null}
        </dl>
      ) : null}

      {/* Cross-category upsell — one compact suggestion */}
      {suggestion ? (
        <div className="mx-5 mb-4 flex items-center justify-between gap-3 border border-dashed border-[#3A3A46] px-4 py-3">
          <div className="min-w-0">
            <p className="font-chrome text-[10px] uppercase text-[#3A3A46]">
              PAIRS WELL
            </p>
            <p className="truncate font-chrome text-[14px] text-[#F8FAFC]">
              {suggestion.product.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onAddSuggestion}
            className="shrink-0 border border-[#3A3A46] px-3 py-2 font-chrome text-xs font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
          >
            + ADD
          </button>
        </div>
      ) : null}

      {/* Live math */}
      <dl className="flex flex-col gap-2 border-t border-[#24242C] px-5 py-4 font-chrome text-[14px]">
        <div className="flex justify-between">
          <dt className="uppercase text-[#94A3B8]">Subtotal</dt>
          <dd
            className={cn(
              "tabular-nums",
              discounted ? "text-[#94A3B8] line-through" : "text-[#F8FAFC]",
            )}
          >
            {pricing.subtotalBdt.toLocaleString("en-IN")} BDT
          </dd>
        </div>
        {discounted ? (
          <div className="flex justify-between">
            <dt className="uppercase text-[#FF5722]">
              COMBO · −{pricing.discountPercent}%
            </dt>
            <dd className="tabular-nums text-[#FF5722]">
              −{pricing.discountBdt.toLocaleString("en-IN")} BDT
            </dd>
          </div>
        ) : null}
        <div className="mt-1 flex justify-between border-t border-[#24242C] pt-3">
          <dt className="uppercase text-[#F8FAFC]">Total</dt>
          <dd
            id="combo-tray-total"
            className="text-xl font-semibold tabular-nums text-[#F8FAFC]"
          >
            {countedTotal.toLocaleString("en-IN")}{" "}
            <span className="text-xs font-medium text-[#94A3B8]">BDT</span>
          </dd>
        </div>
      </dl>

      {/* Utility row */}
      <div className="flex gap-px border-y border-[#24242C] bg-[#24242C]">
        <button
          type="button"
          onClick={copyLink}
          disabled={selections.length === 0}
          className={cn(
            "flex-1 bg-[#0A0A0D] px-3 py-3 font-chrome text-xs uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]",
            selections.length === 0
              ? "cursor-not-allowed text-[#3A3A46]"
              : "text-[#94A3B8] hover:text-[#F8FAFC]",
          )}
        >
          {copied ? "COPIED" : "COPY LINK"}
        </button>
        <button
          type="button"
          onClick={onClear}
          disabled={selections.length === 0}
          className={cn(
            "flex-1 bg-[#0A0A0D] px-3 py-3 font-chrome text-xs uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]",
            selections.length === 0
              ? "cursor-not-allowed text-[#3A3A46]"
              : "text-[#94A3B8] hover:text-[#FF5722]",
          )}
        >
          CLEAR
        </button>
      </div>

      {/* Primary CTA */}
      <div className="p-5">
        {selections.length === 0 ? (
          <>
            <button
              type="button"
              disabled
              className="flex h-11 w-full cursor-not-allowed items-center justify-center border border-[#24242C] font-chrome text-[14px] font-bold uppercase text-[#3A3A46]"
            >
              PROCEED TO CHECKOUT
            </button>
            <p className="mt-3 text-center font-chrome text-[10px] uppercase text-[#3A3A46]">
              ADD 2 APPS TO UNLOCK 8% OFF
            </p>
          </>
        ) : (
          <>
            <Link
              href={`/checkout?combo=${selections
                .map((s) => s.variant.sku)
                .join(",")}`}
              className="flex h-11 w-full items-center justify-center bg-[#FF5722] font-chrome text-[14px] font-bold uppercase text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              {selections.length === 1
                ? "CHECKOUT SINGLE ITEM"
                : "PROCEED TO CHECKOUT"}
            </Link>
            {selections.length === 1 ? (
              <p className="mt-3 text-center font-chrome text-[10px] uppercase text-[#3A3A46]">
                ADD 1 MORE APP TO UNLOCK 8% OFF
              </p>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

/* ─── Desktop sticky summary bar (under the navbar) ─── */

export function ComboSummaryBar({
  wrapperClass,
  ...props
}: ComboTrayProps & { wrapperClass?: string }) {
  const { selections, pricing } = props;
  const [open, setOpen] = useState(false);
  const discounted = pricing.discountPercent > 0;
  const countedTotal = useCountUp(pricing.totalBdt);

  return (
    <div
      className={cn(
        "sticky top-16 z-30 border-b border-[#24242C] bg-[#0A0A0DF2] backdrop-blur-sm",
        wrapperClass,
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-6">
        <p className="hidden shrink-0 font-chrome text-[13px] uppercase text-[#94A3B8] xl:block">
          Your combo
        </p>

        {/* Item pills */}
        <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {selections.length === 0 ? (
            <p className="font-chrome text-[13px] uppercase text-[#3A3A46]">
              No apps yet — pick 2+ to unlock a discount.
            </p>
          ) : (
            selections.map(({ product, variant }) => (
              <span
                key={variant.sku}
                className="flex shrink-0 items-center gap-2 border border-[#24242C] bg-[#141419] pl-3 pr-1.5 py-1.5"
              >
                <span className="max-w-40 truncate font-chrome text-[13px] text-[#F8FAFC]">
                  {product.name}
                </span>
                <span className="font-chrome text-[12px] tabular-nums text-[#94A3B8]">
                  {variant.priceBdt.toLocaleString("en-IN")}
                </span>
                <button
                  type="button"
                  onClick={() => props.onRemove(variant.sku)}
                  aria-label={`Remove ${product.name} from combo`}
                  className="flex h-8 w-8 items-center justify-center font-chrome text-[13px] text-[#94A3B8] transition-colors duration-150 hover:text-[#FF5722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
                >
                  ✕
                </button>
              </span>
            ))
          )}
        </div>

        {/* Discount badge */}
        {discounted ? (
          <span className="shrink-0 bg-[#FF5722] px-2 py-1 font-chrome text-[12px] font-bold uppercase text-[#0A0A0D]">
            −{pricing.discountPercent}%
          </span>
        ) : null}

        {/* Total */}
        <p
          id="combo-bar-total"
          className="shrink-0 font-chrome text-lg font-semibold tabular-nums text-[#F8FAFC]"
        >
          {countedTotal.toLocaleString("en-IN")}{" "}
          <span className="text-xs font-medium text-[#94A3B8]">BDT</span>
        </p>

        {/* Breakdown toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="shrink-0 border border-[#3A3A46] px-3 py-2 font-chrome text-[12px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:text-[#FF5722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
        >
          {open ? "CLOSE BREAKDOWN" : "VIEW BREAKDOWN"}
        </button>

        {/* Primary CTA */}
        {selections.length === 0 ? (
          <button
            type="button"
            disabled
            className="shrink-0 cursor-not-allowed border border-[#24242C] px-4 py-2 font-chrome text-[12px] font-bold uppercase text-[#3A3A46]"
          >
            PROCEED TO CHECKOUT
          </button>
        ) : (
          <Link
            href={`/checkout?combo=${selections
              .map((s) => s.variant.sku)
              .join(",")}`}
            className="shrink-0 bg-[#FF5722] px-4 py-2 font-chrome text-[12px] font-bold uppercase text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
          >
            {selections.length === 1
              ? "CHECKOUT SINGLE ITEM"
              : "PROCEED TO CHECKOUT"}
          </Link>
        )}
      </div>

      {/* Expandable breakdown */}
      {open ? (
        <div className="border-t border-[#24242C]">
          <div className="mx-auto max-h-[60dvh] max-w-7xl overflow-y-auto px-4 pb-4 pt-2 md:px-6">
            <TrayContent {...props} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ─── Mobile bottom bar + sheet ─── */

export function ComboMobileBar(props: ComboTrayProps) {
  const { selections, pricing } = props;
  const [open, setOpen] = useState(false);
  const countedTotal = useCountUp(pricing.totalBdt);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#24242C] bg-[#0A0A0D]/95 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="font-chrome text-[14px] text-[#F8FAFC]">
          <span className="font-bold">{selections.length}</span>
          <span className="text-[#94A3B8]"> APPS</span>
          {pricing.discountPercent > 0 ? (
            <span className="ml-2 bg-[#FF5722] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#0A0A0D]">
              −{pricing.discountPercent}%
            </span>
          ) : null}
        </div>
        <p
          id="combo-mobile-total"
          className="font-chrome text-lg font-semibold tabular-nums text-[#F8FAFC]"
        >
          {countedTotal.toLocaleString("en-IN")}{" "}
          <span className="text-xs font-medium text-[#94A3B8]">BDT</span>
        </p>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="inline-flex h-11 items-center whitespace-nowrap border border-[#3A3A46] bg-[#FF5722] px-4 font-chrome text-[14px] font-bold uppercase text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              VIEW COMBO
            </button>
          </SheetTrigger>
          <SheetContent
            side="bottom"
            showCloseButton
            className="h-[82dvh] max-h-[82dvh] p-0"
          >
            <SheetHeader className="border-b border-[#24242C] px-5 py-4">
              <SheetTitle className="font-chrome text-[14px] uppercase">
                YOUR COMBO
              </SheetTitle>
            </SheetHeader>
            <div className="flex-1 overflow-y-auto">
              <TrayContent {...props} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
