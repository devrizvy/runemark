'use client';

import { useState } from 'react';
import Link from 'next/link';

import type { Product } from '@/types/catalog';
import { PRODUCT_BRAND_COLORS } from '@/data/brand-colors';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

/* ─── Props ─── */

interface PlatformCardProps {
  product: Product;
  /** Display index (01, 02, ...) */
  displayIndex: string;
  /** Category display label */
  categoryLabel: string;
}

/* ─── Helpers ─── */

function formatBdt(amount: number): string {
  return `৳${amount.toLocaleString('en-IN')}`;
}

/* ─── Component ─── */

/** Upgraded platform card with brand icon, top hover line, variant selector, and details dialog. */
export default function PlatformCard({
  product,
  displayIndex,
  categoryLabel,
}: PlatformCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [iconFailed, setIconFailed] = useState(false);
  const variant = product.variants[selectedIndex];
  const brandColor = PRODUCT_BRAND_COLORS[product.id] ?? '#FF5722';

  const primaryPrice = formatBdt(variant.priceBdt);

  const stockLabel = variant.inStock ? 'IN STOCK' : 'OUT OF STOCK';
  const accessLabel = variant.accessType.replace(/_/g, ' ').toUpperCase();
  const billingLabel = variant.billingType === 'subscription' ? 'SUBSCRIPTION' : 'ONE-TIME';
  const durationLabel = `${variant.durationMonths} MONTH${variant.durationMonths === 1 ? '' : 'S'}`;

  // Descriptions repeat product + plan on the first two lines, then one feature per line.
  // shortcut: data-shape assumption; move features into structured JSON fields if the shape changes.
  const [featureBlock, ...prose] = variant.description.split(/\n{2,}/);
  const features = featureBlock
    .split('\n')
    .slice(2)
    .filter((line) => line.trim());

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
          {iconFailed ? (
            // Icon host unreachable — fall back to the brand initial on a canvas tile.
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#24242C] bg-[#141419] font-mono text-[11px] font-bold"
              style={{ color: brandColor }}
            >
              {product.name.charAt(0)}
            </span>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.iconUrl}
              alt={product.name}
              loading="lazy"
              onError={() => setIconFailed(true)}
              className="h-7 w-7 shrink-0 border border-[#24242C] object-cover"
            />
          )}
          <h3 className="font-archivo text-xl font-semibold tracking-[-0.02em] text-[#F8FAFC]">
            {product.name}
          </h3>
        </div>

        {/* Spec sheet */}
        <dl className="mt-4 border-t border-[#24242C] font-mono text-[10px]">
          {[
            ['SKU', variant.sku],
            ['ACCESS', accessLabel],
            ['STOCK', stockLabel],
          ].map(([term, value]) => (
            <div
              key={term}
              className="flex items-baseline justify-between gap-3 border-b border-[#24242C] py-1.5 last:border-b-0"
            >
              <dt className="uppercase tracking-[0.12em] text-[#94A3B8]">
                {term}
              </dt>
              <dd
                className={`text-right ${
                  term === 'STOCK' && !variant.inStock
                    ? 'text-[#FF5722]'
                    : 'text-[#F8FAFC]'
                }`}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Plan selector */}
        <div
          className="mt-4 grid grid-cols-2 gap-px border border-[#24242C] bg-[#24242C]"
          role="group"
          aria-label={`${product.name} plan options`}
        >
          {product.variants.map((v, i) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setSelectedIndex(i)}
              aria-pressed={i === selectedIndex}
              className={`flex min-h-9 items-center px-2.5 py-1.5 text-left font-mono text-[10px] leading-tight tracking-[0.08em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] ${
                i === selectedIndex
                  ? 'bg-[#FF5722] font-bold text-[#0A0A0D]'
                  : 'bg-[#0A0A0D] text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {v.label}
            </button>
          ))}
          {product.variants.length % 2 === 1 && (
            <div aria-hidden="true" className="bg-[#0A0A0D]" />
          )}
        </div>
      </div>

      {/* Price & Order Footer */}
      <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#24242C] pt-4">
        <div aria-live="polite" aria-atomic="true" className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
            ESTIMATED PRICE
          </p>
          <p className="font-mono text-2xl font-semibold tabular-nums text-[#F8FAFC]">
            {primaryPrice}
          </p>
          <p className="font-mono text-xs tabular-nums text-[#94A3B8]">
            {variant.label}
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
                <DialogTitle>{product.name}</DialogTitle>
                <DialogDescription>
                  {variant.label} · {accessLabel}
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                {/* Spec sheet */}
                <dl className="grid grid-cols-2 gap-px border border-[#24242C] bg-[#24242C] font-mono text-[10px]">
                  {[
                    ['SKU', variant.sku],
                    ['DURATION', durationLabel],
                    ['BILLING', billingLabel],
                    ['STOCK', stockLabel],
                  ].map(([term, value]) => (
                    <div key={term} className="bg-[#0A0A0D] px-3 py-2">
                      <dt className="uppercase tracking-[0.12em] text-[#94A3B8]">
                        {term}
                      </dt>
                      <dd
                        className={`mt-1 ${
                          term === 'STOCK' && !variant.inStock
                            ? 'text-[#FF5722]'
                            : 'text-[#F8FAFC]'
                        }`}
                      >
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Feature list */}
                {features.length > 0 && (
                  <ul className="border border-[#24242C] font-mono text-xs text-[#94A3B8]">
                    {features.map((feature, i) => (
                      <li
                        key={`${feature}-${i}`}
                        className="border-b border-[#24242C] px-3 py-1.5 last:border-b-0"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                {prose.map((paragraph, i) => (
                  <p
                    key={i}
                    className="font-inter text-sm leading-relaxed text-[#94A3B8]"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="border-t border-[#24242C] pt-4">
                  <p className="font-mono text-xs tabular-nums text-[#F8FAFC]">
                    {formatBdt(variant.priceBdt)} · {variant.label}
                  </p>
                </div>
                <Link
                  href={`/checkout?product=${product.slug}&variant=${variant.id}`}
                  className="inline-flex h-10 w-full items-center justify-center bg-[#FF5722] font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
                >
                  PLACE ORDER →
                </Link>
              </div>
            </DialogContent>
          </Dialog>

          {/* Order button */}
          <Link
            href={`/checkout?product=${product.slug}&variant=${variant.id}`}
            className="inline-flex h-10 items-center whitespace-nowrap border border-[#3A3A46] bg-transparent px-4 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
          >
            ORDER →
          </Link>
        </div>
      </div>
    </div>
  );
}
