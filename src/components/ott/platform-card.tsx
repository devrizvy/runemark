'use client';

import { useState } from 'react';
import Link from 'next/link';

import type { Product } from '@/types/catalog';
import { PRODUCT_BRAND_COLORS } from '@/data/brand-colors';

/* ─── Props ─── */

interface PlatformCardProps {
  product: Product;
}

/* ─── Component ─── */

/** Platform card: square brand mark, access, BDT from-price (number first).
 *  The whole card links to the view-details page where the plan is chosen. */
export default function PlatformCard({
  product,
}: PlatformCardProps) {
  const [iconFailed, setIconFailed] = useState(false);
  const brandColor = PRODUCT_BRAND_COLORS[product.id] ?? '#FF5722';

  // Cards quote the cheapest plan; the details page lists every plan with its own price.
  const fromVariant = product.variants.reduce((a, b) =>
    b.priceBdt < a.priceBdt ? b : a,
  );
  const accessLabel = fromVariant.accessType.replace(/_/g, ' ').toUpperCase();

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group relative flex flex-col justify-between bg-[#0A0A0D] p-6 transition-colors duration-150 hover:bg-[#141419] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]"
    >
      {/* Top-edge brand hover line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-x-100"
        style={{ backgroundColor: brandColor }}
      />

      {/* Square logo + name + tagline */}
      <div className="flex items-center gap-4">
        {iconFailed ? (
          // Icon missing — fall back to the brand initial in a hairline frame.
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#24242C] font-mono text-lg font-bold"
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
            className="h-12 w-12 shrink-0 object-contain"
          />
        )}
        <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
          {product.name}
        </h3>
      </div>
      <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
        {product.tagline}
      </p>

      {/* Access — the one spec a buyer needs before opening plans */}
      <p className="mt-3 font-mono text-[14px] uppercase text-[#94A3B8]">
        {accessLabel}
        {!fromVariant.inStock && (
          <span className="text-[#FF5722]"> · OUT OF STOCK</span>
        )}
      </p>

      {/* From-price (number first, then BDT) + action */}
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#24242C] pt-4">
        <div aria-live="polite" aria-atomic="true" className="min-w-0">
          <p className="font-mono text-[10px] uppercase text-[#94A3B8]">START FROM</p>
          <p className="inline-block w-max border-b border-[#24242C] pb-2 font-mono text-2xl font-semibold tabular-nums text-[#F8FAFC]">
            {fromVariant.priceBdt.toLocaleString('en-IN')}{' '}
            <span className="text-xs font-medium text-[#94A3B8]">BDT</span>
          </p>
        </div>

        <span className="inline-flex h-10 shrink-0 items-center whitespace-nowrap border border-[#3A3A46] px-4 font-mono text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 group-hover:border-[#FF5722] group-hover:bg-[#FF5722] group-hover:text-[#0A0A0D]">
          VIEW DETAILS{' '}
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-150 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
