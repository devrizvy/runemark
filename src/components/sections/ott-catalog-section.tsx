"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import PlatformCard from '@/components/ott/platform-card';
import type { CatalogResponse } from '@/types/catalog';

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
  const [query, setQuery] = useState("");
  const [bestOnly, setBestOnly] = useState(false);

  const filtered = useMemo(
    () =>
      products
        .filter(
          (p) =>
            p.isActive &&
            (activeCategoryId === "all" || p.categoryId === activeCategoryId) &&
            (!bestOnly || p.bestSelling) &&
            p.name.toLowerCase().includes(query.trim().toLowerCase()),
        )
        .sort((a, b) => a.name.localeCompare(b.name)),
    [activeCategoryId, products, query, bestOnly],
  );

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
      <div data-reveal className="mx-auto max-w-7xl px-4 pb-10 pt-20 md:px-6">
        <p className="font-mono text-[14px] uppercase text-[#94A3B8]">
          <span className="text-[#FF5722]">02/</span> DIGITAL CATALOG
        </p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-[#F8FAFC] md:text-5xl">
          Twenty-two platforms. Instant access.
        </h2>
        <p className="mt-4 font-mono text-[14px] uppercase text-[#94A3B8]">
          {products.filter((p) => p.isActive).length} platforms ·{" "}
          {products.reduce(
            (n, p) => n + (p.isActive ? p.variants.length : 0),
            0,
          )}{" "}
          plans · prices in BDT ৳
        </p>

        {/* Controls Row */}
        <div className="mt-8 flex flex-col gap-4">
          {/* Search + Best-selling bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH PLATFORM…"
                aria-label="Search platforms"
                className="h-11 w-full border border-[#24242C] bg-[#0A0A0D] px-4 font-mono text-[14px] uppercase text-[#F8FAFC] placeholder:text-[#94A3B8] transition-colors duration-150 focus:border-[#3A3A46] focus:outline-none"
              />
            </div>
            <button
              type="button"
              aria-pressed={bestOnly}
              onClick={() => setBestOnly((v) => !v)}
              className={`h-11 shrink-0 border px-4 font-mono text-[14px] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] ${
                bestOnly
                  ? "border-[#FF5722] bg-[#FF5722] font-bold text-[#0A0A0D]"
                  : "border-[#24242C] bg-[#0A0A0D] text-[#94A3B8] hover:border-[#3A3A46] hover:text-[#F8FAFC]"
              }`}
            >
              ★ BEST SELLING
            </button>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter by category"
          >
            {/* ALL tab */}
            <button
              type="button"
              role="tab"
              aria-selected={activeCategoryId === "all"}
              onClick={() => setActiveCategoryId("all")}
              className={`border px-3 py-2 font-mono text-[14px] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] ${
                activeCategoryId === "all"
                  ? "border-[#F8FAFC] bg-[#F8FAFC] font-bold text-[#0A0A0D]"
                  : "border-[#24242C] bg-[#0A0A0D] text-[#94A3B8] hover:border-[#3A3A46] hover:text-[#F8FAFC]"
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
                  className={`border px-3 py-2 font-mono text-[14px] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] ${
                    isActive
                      ? "border-[#F8FAFC] bg-[#F8FAFC] font-bold text-[#0A0A0D]"
                      : "border-[#24242C] bg-[#0A0A0D] text-[#94A3B8] hover:border-[#3A3A46] hover:text-[#F8FAFC]"
                  }`}
                >
                  {cat.name} ({catCounts[cat.id] ?? 0})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─── Zero-Gap Hairline Grid ─── */}
      <div className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
        <div className="grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <PlatformCard key={product.id} product={product} />
          ))}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center bg-[#0A0A0D] p-10 text-center lg:col-span-3">
              <p className="font-mono text-[14px] uppercase text-[#94A3B8]">
                No platforms match “{query}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setBestOnly(false);
                  setActiveCategoryId("all");
                }}
                className="mt-4 h-10 border border-[#3A3A46] px-5 font-mono text-[14px] uppercase text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                CLEAR FILTERS
              </button>
            </div>
          )}

          {/* One filler cell per row — spans whatever columns are left */}
          {needsFiller && (
            <div
              className={`flex flex-col items-center justify-center bg-[#0A0A0D] p-6 text-center ${
                3 - remainder === 2 ? 'lg:col-span-2' : ''
              }`}
            >
              <p className="font-mono text-[14px] uppercase text-[#94A3B8]">
                Need a custom combo
                <br />
                or bulk order?
              </p>
              <Link
                href="/combo"
                className="mt-4 inline-flex h-10 items-center border border-[#3A3A46] px-5 font-mono text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                BUILD COMBO →
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
