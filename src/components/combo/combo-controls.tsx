"use client";

import { cn } from "@/lib/utils";

/* ─── Filter + duration-sync controls ─── */

export type SyncDuration = "off" | "1M" | "6M" | "12M";

const SYNC_OPTIONS = [
  { value: "off", label: "OFF" },
  { value: "1M", label: "1M" },
  { value: "6M", label: "6M" },
  { value: "12M", label: "12M" },
] as const;

const chipBase =
  "shrink-0 whitespace-nowrap border px-2.5 py-1.5 font-chrome text-xs uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] md:px-3 md:py-2 md:text-[14px]";

/** Category chips + search + the duration-sync segmented control. */
export default function ComboControls({
  categories,
  activeCategory,
  onCategory,
  query,
  onQuery,
  bestOnly,
  onBestOnly,
  syncDuration,
  onSyncDuration,
}: {
  categories: { id: string; name: string }[];
  activeCategory: string;
  onCategory: (id: string) => void;
  query: string;
  onQuery: (value: string) => void;
  bestOnly: boolean;
  onBestOnly: (value: boolean) => void;
  syncDuration: SyncDuration;
  onSyncDuration: (value: SyncDuration) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      {/* Search */}
      <div>
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="SEARCH PRODUCTS…"
          aria-label="Search products"
          className="h-11 w-full border border-[#24242C] bg-[#0A0A0D] px-4 font-chrome text-[14px] uppercase text-[#F8FAFC] placeholder:text-[#94A3B8] transition-colors duration-150 focus:border-[#3A3A46] focus:outline-none"
        />
      </div>

      {/* Category chips + best selling — one scrollable row on phones */}
      <div
        role="group"
        aria-label="Filter products"
        className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible"
      >
        <button
          type="button"
          aria-pressed={activeCategory === "all"}
          onClick={() => onCategory("all")}
          className={cn(
            chipBase,
            activeCategory === "all"
              ? "border-[#F8FAFC] bg-[#F8FAFC] font-bold text-[#0A0A0D]"
              : "border-[#24242C] bg-[#0A0A0D] text-[#94A3B8] hover:border-[#3A3A46] hover:text-[#F8FAFC]",
          )}
        >
          ALL
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={activeCategory === category.id}
            onClick={() => onCategory(category.id)}
            className={cn(
              chipBase,
              activeCategory === category.id
                ? "border-[#F8FAFC] bg-[#F8FAFC] font-bold text-[#0A0A0D]"
                : "border-[#24242C] bg-[#0A0A0D] text-[#94A3B8] hover:border-[#3A3A46] hover:text-[#F8FAFC]",
            )}
          >
            {category.name}
          </button>
        ))}

        <button
          type="button"
          aria-pressed={bestOnly}
          onClick={() => onBestOnly(!bestOnly)}
          className={cn(
            chipBase,
            bestOnly
              ? "border-[#FF5722] bg-[#FF5722] font-bold text-[#0A0A0D]"
              : "border-[#24242C] bg-[#0A0A0D] text-[#94A3B8] hover:border-[#3A3A46] hover:text-[#F8FAFC]",
          )}
        >
          ★ BEST SELLING
        </button>
      </div>

      {/* Duration sync — snaps selected subscription items to one cycle */}
      <div className="flex flex-wrap items-center gap-3">
        <p className="font-chrome text-[10px] uppercase text-[#94A3B8]">
          SYNC DURATION
        </p>
        <div
          role="group"
          aria-label="Sync subscription duration"
          className="flex"
        >
          {SYNC_OPTIONS.map((option, i) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={syncDuration === option.value}
              onClick={() => onSyncDuration(option.value)}
              className={cn(
                "border px-3 py-2 font-chrome text-xs uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]",
                i > 0 && "-ml-px",
                syncDuration === option.value
                  ? "relative z-10 border-[#FF5722] bg-[#FF5722] font-bold text-[#0A0A0D]"
                  : "border-[#24242C] bg-[#0A0A0D] text-[#94A3B8] hover:border-[#3A3A46] hover:text-[#F8FAFC]",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className="font-chrome text-[11px] uppercase text-[#94A3B8]">
          SNAPS SELECTED SUBSCRIPTIONS · ONE-TIME PICKS UNTOUCHED
        </p>
      </div>
    </div>
  );
}
