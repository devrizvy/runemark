"use client";

import { useLayoutEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/* ─── Filter + duration-sync controls ─── */

export type SyncDuration = "off" | "1M" | "6M" | "12M";

const SYNC_OPTIONS = [
  { value: "off", label: "Off" },
  { value: "1M", label: "1M" },
  { value: "6M", label: "6M" },
  { value: "12M", label: "12M" },
] as const;

const chipBase =
  "shrink-0 whitespace-nowrap border px-2.5 py-1.5 font-chrome text-xs  transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] md:px-3 md:py-2 md:text-[14px]";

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
  /* Sliding tab pill — a vermilion block glides under the active tab. */
  const chipRefs = useRef(new Map<string, HTMLButtonElement>());
  const [pill, setPill] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
  } | null>(null);

  useLayoutEffect(() => {
    const el = chipRefs.current.get(activeCategory);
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
  }, [activeCategory, categories]);

  return (
    <div className="flex flex-col gap-4">
      {/* Search */}
      <div>
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search products…"
          aria-label="Search products"
          className="h-11 w-full border border-[#24242C] bg-[#0A0A0D] px-4 font-chrome text-[14px]  text-[#F8FAFC] placeholder:text-[#94A3B8] transition-colors duration-150 focus:border-[#3A3A46] focus:outline-none"
        />
      </div>

      {/* Category chips + best selling — one scrollable row on phones */}
      <div
        role="group"
        aria-label="Filter products"
        className="relative flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible"
      >
        {/* Sliding active pill (behind the chips) */}
        {pill ? (
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 rounded-[4px] bg-[#FF5722] transition-[transform,width,height] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{
              transform: `translate(${pill.x}px, ${pill.y}px)`,
              width: pill.w,
              height: pill.h,
            }}
          />
        ) : null}

        <button
          type="button"
          aria-pressed={activeCategory === "all"}
          onClick={() => onCategory("all")}
          ref={(el) => {
            if (el) chipRefs.current.set("all", el);
            else chipRefs.current.delete("all");
          }}
          className={cn("rounded-[4px] ", 
            chipBase,
            "relative z-10",
            activeCategory === "all"
              ? pill
                ? "border-transparent bg-transparent font-bold text-[#0A0A0D]"
                : "border-[#F8FAFC] bg-[#F8FAFC] font-bold text-[#0A0A0D]"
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
            ref={(el) => {
              if (el) chipRefs.current.set(category.id, el);
              else chipRefs.current.delete(category.id);
            }}
            className={cn("rounded-[4px] ", 
              chipBase,
              "relative z-10",
              activeCategory === category.id
                ? pill
                  ? "border-transparent bg-transparent font-bold text-[#0A0A0D]"
                  : "border-[#F8FAFC] bg-[#F8FAFC] font-bold text-[#0A0A0D]"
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
          className={cn("rounded-[4px] ", 
            chipBase,
            bestOnly
              ? "border-[#FF5722] bg-[#FF5722] font-bold text-white"
              : "border-[#24242C] bg-[#0A0A0D] text-[#94A3B8] hover:border-[#3A3A46] hover:text-[#F8FAFC]",
          )}
        >
          ★ Best Selling
        </button>
      </div>

      {/* Duration sync — snaps selected subscription items to one cycle */}
      <div className="flex flex-wrap items-center gap-3">
        <p className="font-chrome text-[10px]  text-[#94A3B8]">
          Sync Duration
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
              className={cn("rounded-[4px] ", 
                "border px-3 py-2 font-chrome text-xs  transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]",
                i > 0 && "ml-1",
                syncDuration === option.value
                  ? "relative z-10 border-[#FF5722] bg-[#FF5722] font-bold text-white"
                  : "border-[#24242C] bg-[#0A0A0D] text-[#94A3B8] hover:border-[#3A3A46] hover:text-[#F8FAFC]",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className="font-chrome text-[11px]  text-[#94A3B8]">
          Snaps selected subscriptions · One-time picks untouched
        </p>
      </div>
    </div>
  );
}
