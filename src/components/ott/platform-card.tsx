'use client';

import { useState } from 'react';
import Link from 'next/link';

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

/* ─── Props ─── */

interface PlatformCardProps {
  product: Product;
}

/* ─── Helpers ─── */

function formatBdt(amount: number): string {
  return `৳${amount.toLocaleString('en-IN')}`;
}

/* ─── Component ─── */

/** Platform card: brand, access, from-price, and one action. Plans live in the dialog. */
export default function PlatformCard({
  product,
}: PlatformCardProps) {
  const [iconFailed, setIconFailed] = useState(false);
  const brandColor = PRODUCT_BRAND_COLORS[product.id] ?? '#FF5722';

  // Cards quote the cheapest plan; the dialog lists every plan with its own price.
  const fromVariant = product.variants.reduce((a, b) =>
    b.priceBdt < a.priceBdt ? b : a,
  );
  const accessLabel = fromVariant.accessType.replace(/_/g, ' ').toUpperCase();

  // Descriptions repeat product + plan on the first two lines, then one feature per line.
  // shortcut: data-shape assumption; move features into structured JSON fields if the shape changes.
  const [featureBlock, ...prose] = fromVariant.description.split(/\n{2,}/);
  const features = featureBlock
    .split('\n')
    .slice(2)
    .filter((line) => line.trim());

  return (
    <div className="group relative flex flex-col justify-between bg-[#0A0A0D] p-6 transition-colors duration-150 hover:bg-[#141419]">
      {/* Top-edge brand hover line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-x-100"
        style={{ backgroundColor: brandColor }}
      />

      {/* Icon + name — no tile: the logo itself, large and rounded */}
      <div className="flex items-center gap-4">
        {iconFailed ? (
          // Icon missing — fall back to the brand initial on the same rounded frame.
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#24242C] font-mono text-lg font-bold"
            style={{ color: brandColor }}
          >
            {product.name.charAt(0)}
          </span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.iconUrl}
            alt=""
            loading="lazy"
            onError={() => setIconFailed(true)}
            className="h-12 w-12 shrink-0 rounded-xl object-contain"
          />
        )}
        <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
          {product.name}
        </h3>
      </div>

      {/* Access — the one spec a buyer needs before opening plans */}
      <p className="mt-3 font-mono text-[14px] uppercase text-[#94A3B8]">
        {accessLabel}
        {!fromVariant.inStock && (
          <span className="text-[#FF5722]"> · OUT OF STOCK</span>
        )}
      </p>

      {/* From-price + actions */}
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#24242C] pt-4">
        <div aria-live="polite" aria-atomic="true" className="min-w-0">
          <p className="font-mono text-[14px] uppercase text-[#94A3B8]">FROM</p>
          <p className="font-mono text-2xl font-semibold tabular-nums text-[#F8FAFC]">
            {formatBdt(fromVariant.priceBdt)}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="h-9 shrink-0 border border-[#24242C] px-3 font-mono text-[14px] uppercase text-[#94A3B8] transition-colors duration-150 hover:border-[#3A3A46] hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                DETAILS
              </button>
            </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{product.name}</DialogTitle>
              <DialogDescription>
                {accessLabel} · {product.variants.length} PLANS
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4">
              {/* Every plan, with its own price and order action */}
              <ul
                className="border border-[#24242C]"
                aria-label={`${product.name} plans`}
              >
                {product.variants.map((variant: ProductVariant) => (
                  <li
                    key={variant.id}
                    className="flex items-center justify-between gap-3 border-b border-[#24242C] px-4 py-3 last:border-b-0"
                  >
                    <p className="min-w-0 font-mono text-[14px] text-[#F8FAFC]">
                      {variant.label}
                      {!variant.inStock && (
                        <span className="ml-2 uppercase text-[#FF5722]">
                          OUT OF STOCK
                        </span>
                      )}
                    </p>
                    <div className="flex shrink-0 items-center gap-3">
                      <p className="font-mono text-[14px] tabular-nums text-[#F8FAFC]">
                        {formatBdt(variant.priceBdt)}
                      </p>
                      {variant.inStock && (
                        <Link
                          href={`/checkout?product=${product.slug}&variant=${variant.id}`}
                          className="inline-flex h-9 items-center whitespace-nowrap border border-[#3A3A46] px-3 font-mono text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
                        >
                          ORDER →
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Feature list */}
              {features.length > 0 && (
                <ul className="border border-[#24242C] font-mono text-[14px] text-[#94A3B8]">
                  {features.map((feature, i) => (
                    <li
                      key={`${feature}-${i}`}
                      className="border-b border-[#24242C] px-4 py-2.5 last:border-b-0"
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
            </div>
          </DialogContent>
          </Dialog>

          {/* Direct order — cheapest plan; other plans from the dialog */}
          <Link
            href={`/checkout?product=${product.slug}&variant=${fromVariant.id}`}
            className="inline-flex h-9 shrink-0 items-center whitespace-nowrap border border-[#3A3A46] px-3 font-mono text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
          >
            ORDER →
          </Link>
        </div>
      </div>
    </div>
  );
}
