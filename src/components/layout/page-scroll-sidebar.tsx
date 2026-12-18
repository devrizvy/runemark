"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import LineSidebar from "@/components/effects/line-sidebar";

/* ─── Section config ─── */

const SECTIONS = [
  { id: "hero", label: "Hero" },
  { id: "showcase", label: "Showcase" },
  { id: "catalog", label: "Catalog" },
  { id: "exchange", label: "Exchange" },
  { id: "tech", label: "Tech Soon" },
  { id: "footer", label: "Footer" },
] as const;

const SECTION_LABELS = SECTIONS.map((s) => s.label);

/* ─── Component ─── */

/** Fixed left-edge desktop scroll rail with live % readout and LineSidebar. */
export default function PageScrollSidebar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);
  const rafRef = useRef(0);

  /* ─── Scroll percentage + IntersectionObserver ─── */
  useEffect(() => {
    const updateScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.round((scrollY / docHeight) * 100) : 0;
      setScrollPercent(Math.min(100, Math.max(0, pct)));
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  /* ─── IntersectionObserver for active section ─── */
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean,
    ) as HTMLElement[];
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the topmost visible section
        let topIdx = -1;
        let topY = Infinity;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const rect = entry.boundingClientRect;
            if (rect.top < topY) {
              topY = rect.top;
              const sectionId = entry.target.id;
              const idx = SECTIONS.findIndex((s) => s.id === sectionId);
              if (idx >= 0) topIdx = idx;
            }
          }
        }
        if (topIdx >= 0) setActiveIndex(topIdx);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* ─── Click-to-scroll ─── */
  const handleItemClick = useCallback((index: number) => {
    const section = SECTIONS[index];
    if (!section) return;
    const el = document.getElementById(section.id);
    el?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const activeLabel = SECTIONS[activeIndex]?.label ?? "";
  const pctStr = String(scrollPercent).padStart(2, "0");

  return (
    <div className="pointer-events-auto fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
      {/* ─── Live scroll HUD ─── */}
      <div className="border border-[#24242C] bg-[#0A0A0D]/90 px-2.5 py-1.5">
        <p className="font-chrome text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
          <span className="tabular-nums text-[#FF5722]">{pctStr}%</span>
          <span className="mx-1">·</span>
          {activeLabel}
        </p>
        {/* Tiny progress bar */}
        <div className="mt-1.5 h-px w-full bg-[#24242C]">
          <div
            className="h-full bg-[#FF5722] transition-[width] duration-150"
            style={{ width: `${scrollPercent}%` }}
          />
        </div>
      </div>

      {/* ─── LineSidebar ─── */}
      <LineSidebar
        items={SECTION_LABELS}
        activeIndex={activeIndex}
        onItemClick={handleItemClick}
        accentColor="#FF5722"
        textColor="#94A3B8"
        markerColor="#3A3A46"
        showIndex
        showMarker
        markerLength={32}
        maxShift={16}
        itemGap={16}
        fontSize={0.75}
      />
    </div>
  );
}
