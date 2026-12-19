"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

import PlatformCard from '@/components/ott/platform-card';
import type { PublicCatalogResponse } from '@/types/catalog';

/* ─── Props ─── */

interface OttCatalogSectionProps {
  catalogData: PublicCatalogResponse;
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

  /* Sliding tab pill — a vermilion block glides under the active tab. */
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const [pill, setPill] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
  } | null>(null);

  useLayoutEffect(() => {
    const el = tabRefs.current.get(activeCategoryId);
    if (!el) {
      setPill(null);
      return;
    }
    setPill({
      x: el.offsetLeft,
      y: el.offsetTop,
      w: el.offsetWidth,
      h: el.offsetHeight,
    });
  }, [activeCategoryId, sortedCategories]);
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
  return (
    <section id="catalog" data-reveal className="border-b border-[#24242C] bg-[#0A0A0D]">
      {/* ─── Section Header ─── */}
      <div data-reveal className="mx-auto max-w-7xl px-4 pb-10 pt-20 md:px-6">
        <h2 className="font-display text-[clamp(3rem,2rem+2.8vw,3.75rem)] font-semibold leading-[1.05] [text-wrap:balance] text-[#F8FAFC]">
          Twenty-two platforms.{" "}
          <span className="text-[#FF5722]">Instant access.</span>
        </h2>
        <p className="mt-4 font-chrome text-[14px] uppercase text-[#94A3B8]">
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
                className="h-11 w-full border border-[#24242C] bg-[#0A0A0D] px-4 font-chrome text-[14px] uppercase text-[#F8FAFC] placeholder:text-[#94A3B8] transition-colors duration-150 focus:border-[#3A3A46] focus:outline-none"
              />
            </div>
            <button
              type="button"
              aria-pressed={bestOnly}
              onClick={() => setBestOnly((v) => !v)}
              className={`h-11 shrink-0 border px-4 font-chrome text-[14px] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] ${
                bestOnly
                  ? "border-[#FF5722] bg-[#FF5722] font-bold text-[#0A0A0D]"
                  : "border-[#24242C] bg-[#0A0A0D] text-[#94A3B8] hover:border-[#3A3A46] hover:text-[#F8FAFC]"
              }`}
            >
              ★ BEST SELLING
            </button>
          </div>

          {/* Category Filter Tabs — one scrollable row on phones, wrapped from md */}
          <div
            className="relative flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible"
            role="tablist"
            aria-label="Filter by category"
          >
            {/* Sliding active pill (behind the tabs) */}
            {pill ? (
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bg-[#FF5722] transition-[transform,width,height] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]"
                style={{
                  transform: `translate(${pill.x}px, ${pill.y}px)`,
                  width: pill.w,
                  height: pill.h,
                }}
              />
            ) : null}
            {/* ALL tab */}
            <button
              type="button"
              role="tab"
              aria-selected={activeCategoryId === "all"}
              onClick={() => setActiveCategoryId("all")}
              ref={(el) => {
                if (el) tabRefs.current.set("all", el);
                else tabRefs.current.delete("all");
              }}
              className={`relative z-10 shrink-0 whitespace-nowrap border px-2.5 py-1.5 font-chrome text-xs uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] md:px-3 md:py-2 md:text-[14px] ${
                activeCategoryId === "all"
                  ? pill
                    ? "border-transparent bg-transparent font-bold text-[#0A0A0D]"
                    : "border-[#F8FAFC] bg-[#F8FAFC] font-bold text-[#0A0A0D]"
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
                  ref={(el) => {
                    if (el) tabRefs.current.set(cat.id, el);
                    else tabRefs.current.delete(cat.id);
                  }}
                  className={`relative z-10 shrink-0 whitespace-nowrap border px-2.5 py-1.5 font-chrome text-xs uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] md:px-3 md:py-2 md:text-[14px] ${
                    isActive
                      ? pill
                        ? "border-transparent bg-transparent font-bold text-[#0A0A0D]"
                        : "border-[#F8FAFC] bg-[#F8FAFC] font-bold text-[#0A0A0D]"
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
        <div className="grid grid-cols-2 gap-px border border-[#24242C] bg-[#24242C] lg:grid-cols-3">
          {filtered.map((product) => (
            <PlatformCard key={product.id} product={product} />
          ))}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center bg-[#0A0A0D] p-10 text-center lg:col-span-3">
              <p className="font-chrome text-[14px] uppercase text-[#94A3B8]">
                No platforms match “{query}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setBestOnly(false);
                  setActiveCategoryId("all");
                }}
                className="mt-4 h-10 border border-[#3A3A46] px-5 font-chrome text-[14px] uppercase text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                CLEAR FILTERS
              </button>
            </div>
          )}

          {/* Full-width closing band — clean at 1, 2 and 3 columns alike */}
          {filtered.length > 0 && (
            <div className="col-span-full flex flex-col items-center justify-center gap-1 bg-[#0A0A0D] px-6 py-12 text-center">
              <p className="font-chrome text-[14px] uppercase text-[#94A3B8]">
                Need a custom combo
                <br />
                or bulk order?
              </p>
              <Link
                href="/combo"
                className="mt-4 inline-flex h-10 items-center border border-[#3A3A46] px-5 font-chrome text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                BUILD COMBO
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
