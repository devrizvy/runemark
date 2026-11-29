'use client';

import { useState } from 'react';

import type { Product, ProductVariant } from '@/types/catalog';
import { PRODUCT_BRAND_COLORS } from '@/data/brand-colors';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

/** WhatsApp number for order CTAs. */
const WHATSAPP_NUMBER = '8801XXXXXXXXX';

/* ─── Props ─── */

interface PlatformCardProps {
  product: Product;
  /** Display index (01, 02, ...) */
  displayIndex: string;
  /** Category display label */
  categoryLabel: string;
  /** Which currency is primary */
  currency: 'bdt' | 'inr';
}

/* ─── Helpers ─── */

function formatBdt(amount: number): string {
  return `৳${amount.toLocaleString('en-IN')}`;
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function buildOrderUrl(
  product: Product,
  variant: ProductVariant,
  currency: 'bdt' | 'inr'
): string {
  const price =
    currency === 'bdt'
      ? formatBdt(variant.priceBdt)
      : formatInr(variant.supplierCostInr);
  const text = encodeURIComponent(
    `Hi, I'd like to order:\n\n` +
      `Platform: ${product.name}\n` +
      `Plan: ${variant.label}\n` +
      `SKU: ${variant.sku}\n` +
      `Price: ${price}\n\n` +
      `Please confirm availability.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

/* ─── Component ─── */

/** Upgraded platform card with brand icon, top hover line, variant selector, and details dialog. */
export default function PlatformCard({
  product,
  displayIndex,
  categoryLabel,
  currency,
}: PlatformCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const variant = product.variants[selectedIndex];
  const brandColor = PRODUCT_BRAND_COLORS[product.id] ?? '#FF5722';

  const primaryPrice =
    currency === 'bdt'
      ? formatBdt(variant.priceBdt)
      : formatInr(variant.supplierCostInr);
  const secondaryPrice =
    currency === 'bdt'
      ? formatInr(variant.supplierCostInr)
      : formatBdt(variant.priceBdt);

  const stockLabel = variant.inStock ? 'IN STOCK' : 'OUT OF STOCK';
  const accessLabel = variant.accessType.replace(/_/g, ' ').toUpperCase();

  return (
    <div className="group relative flex min-h-[300px] flex-col justify-between bg-[#0A0A0D] p-6 transition-colors duration-150 hover:bg-[#141419]">
      {/* Top-edge brand hover line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-x-100"
        style={{ backgroundColor: brandColor }}
      />

      <div>
        {/* Top Row: Index + Category */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-[#FF5722]">
            {displayIndex}
          </span>
          <span className="border border-[#24242C] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
            {categoryLabel}
          </span>
        </div>

        {/* Title row with icon */}
        <div className="mt-4 flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.iconUrl}
            alt={product.name}
            loading="lazy"
            className="h-7 w-7 shrink-0 border border-[#24242C] object-cover"
          />
          <h3 className="font-archivo text-xl font-semibold tracking-[-0.02em] text-[#F8FAFC]">
            {product.name}
          </h3>
        </div>

        {/* Spec line */}
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
          SKU: {variant.sku} · {accessLabel} · {stockLabel}
        </p>

        {/* Variant Selector */}
        <div
          className="mt-4 flex flex-wrap gap-1.5"
          role="group"
          aria-label={`${product.name} plan options`}
        >
          {product.variants.map((v, i) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setSelectedIndex(i)}
              aria-pressed={i === selectedIndex}
              className={`px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] ${
                i === selectedIndex
                  ? 'border border-[#FF5722] bg-[#FF5722] font-bold text-[#0A0A0D]'
                  : 'border border-[#24242C] bg-[#0A0A0D] text-[#94A3B8] hover:border-[#3A3A46] hover:text-[#F8FAFC]'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price & Order Footer */}
      <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#24242C] pt-4">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
            ESTIMATED PRICE
          </p>
          <p className="font-mono text-2xl font-semibold tabular-nums text-[#F8FAFC]">
            {primaryPrice}
          </p>
          <p className="font-mono text-xs tabular-nums text-[#94A3B8]">
            {secondaryPrice} · {variant.label}
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-1.5">
          {/* View Details */}
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="h-8 border border-[#24242C] px-3 font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8] transition-colors duration-150 hover:border-[#3A3A46] hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                VIEW DETAILS
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {product.name} — {variant.label}
                </DialogTitle>
                <DialogDescription>
                  SKU: {variant.sku} · {accessLabel}
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <pre className="whitespace-pre-wrap font-inter text-sm leading-relaxed text-[#94A3B8]">
                  {variant.description}
                </pre>
                <div className="border-t border-[#24242C] pt-4">
                  <p className="font-mono text-xs tabular-nums text-[#F8FAFC]">
                    {formatBdt(variant.priceBdt)} /{' '}
                    {formatInr(variant.supplierCostInr)}
                  </p>
                </div>
                <a
                  href={buildOrderUrl(product, variant, currency)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-full items-center justify-center bg-[#FF5722] font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
                >
                  ORDER VIA WHATSAPP →
                </a>
              </div>
            </DialogContent>
          </Dialog>

          {/* Order button */}
          <a
            href={buildOrderUrl(product, variant, currency)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center border border-[#3A3A46] bg-transparent px-4 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
          >
            ORDER →
          </a>
        </div>
      </div>
    </div>
  );
}
