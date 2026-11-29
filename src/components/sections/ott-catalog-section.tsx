"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import PlatformCard from '@/components/ott/platform-card';
import type { CatalogResponse } from '@/types/catalog';

type Currency = "bdt" | "inr";

/* ─── Props ─── */

interface OttCatalogSectionProps {
  catalogData: CatalogResponse;
}

/* ─── Component ─── */

/** ArtCraft zero-gap hairline grid catalog of all 22 platforms. */
export default function OttCatalogSection({
  catalogData,
}: OttCatalogSectionProps) {
  const { categories, products } = catalogData;
  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.sortOrder - b.sortOrder),
    [categories],
  );

  const [activeCategoryId, setActiveCategoryId] = useState<string | "all">(
    "all",
  );
  const [currency, setCurrency] = useState<Currency>("bdt");

  const filtered = useMemo(
    () =>
      activeCategoryId === "all"
        ? products.filter((p) => p.isActive)
        : products.filter(
            (p) => p.isActive && p.categoryId === activeCategoryId,
          ),
    [activeCategoryId, products],
  );

  /** Category name lookup */
  const catNameMap = useMemo(() => {
    const m: Record<string, string> = {};
    for (const c of categories) m[c.id] = c.name;
    return m;
  }, [categories]);

  /** Product counts per category */
  const catCounts = useMemo(() => {
    const m: Record<string, number> = {
      all: products.filter((p) => p.isActive).length,
    };
    for (const c of categories) {
      m[c.id] = products.filter(
        (p) => p.isActive && p.categoryId === c.id,
      ).length;
    }
    return m;
  }, [categories, products]);

  /** Grid filler for flush rectangle */
  const remainder = filtered.length % 3;
  const needsFiller = remainder !== 0;

  return (
    <section id="catalog" className="border-b border-[#24242C] bg-[#0A0A0D]">
      {/* ─── Section Header ─── */}
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 md:px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#94A3B8]">
          <span className="text-[#FF5722]">02/</span> DIGITAL CATALOG
        </p>
        <h2 className="mt-4 font-archivo text-3xl font-semibold tracking-[-0.03em] text-[#F8FAFC] md:text-4xl">
          Twenty-two platforms. Instant access.
        </h2>

        {/* Controls Row */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Tabs */}
          <div
            className="flex flex-wrap border border-[#24242C] divide-x divide-[#24242C]"
            role="tablist"
            aria-label="Filter by category"
          >
            {/* ALL tab */}
            <button
              type="button"
              role="tab"
              aria-selected={activeCategoryId === "all"}
              onClick={() => setActiveCategoryId("all")}
              className={`px-3 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] ${
                activeCategoryId === "all"
                  ? "bg-[#F8FAFC] font-bold text-[#0A0A0D]"
                  : "bg-[#0A0A0D] text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              ALL ({catCounts["all"]})
            </button>

            {sortedCategories.map((cat) => {
              const isActive = activeCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`px-3 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] ${
                    isActive
                      ? "bg-[#F8FAFC] font-bold text-[#0A0A0D]"
                      : "bg-[#0A0A0D] text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  {cat.name} ({catCounts[cat.id] ?? 0})
                </button>
              );
            })}
          </div>

          {/* Currency Toggle */}
          <div
            className="flex items-center self-start border border-[#24242C]"
            role="group"
            aria-label="Currency"
          >
            {(
              [
                { code: "bdt", label: "BDT ৳" },
                { code: "inr", label: "INR ₹" },
              ] as const
            ).map(({ code, label }) => {
              const isActive = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  aria-pressed={isActive}
                  className={`px-3 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] ${
                    isActive
                      ? "bg-[#141419] font-bold text-[#F8FAFC]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─── Zero-Gap Hairline Grid ─── */}
      <div className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
        <div className="grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, i) => (
            <PlatformCard
              key={product.id}
              product={product}
              displayIndex={String(i + 1).padStart(2, "0")}
              categoryLabel={catNameMap[product.categoryId] ?? ""}
              currency={currency}
            />
          ))}

          {/* Filler cells for flush grid */}
          {needsFiller &&
            Array.from({ length: 3 - remainder }).map((_, i) => (
              <div
                key={`filler-${i}`}
                className="flex min-h-[300px] flex-col items-center justify-center bg-[#0A0A0D] p-6 text-center"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#94A3B8]">
                  Need a custom combo
                  <br />
                  or bulk order?
                </p>
                <Link
                  href="/combo"
                  className="mt-4 inline-flex h-10 items-center border border-[#3A3A46] px-5 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
                >
                  BUILD COMBO →
                </Link>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
