'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import LineSidebar from '@/components/effects/line-sidebar';

/* ─── Section config ─── */

const SECTIONS = [
  { label: 'Hero', id: 'hero' },
  { label: 'Showcase', id: 'showcase' },
  { label: 'Catalog', id: 'catalog' },
  { label: 'Exchange', id: 'exchange' },
  { label: 'Tech Soon', id: 'tech' },
  { label: 'Footer', id: 'footer' },
] as const;

const SECTION_LABELS = SECTIONS.map((section) => section.label);

/** Viewport line (from the top) a section must cross to become active. */
const ACTIVE_LINE = 0.4;

/* ─── Component ─── */

/**
 * Fixed left-edge desktop scroll rail with a live % readout and LineSidebar.
 *
 * Tracks the page from the Hero to the Footer: the active section is the
 * last one whose top edge has crossed the active line, clamped to the
 * footer once the page is scrolled to the bottom.
 */
export default function PageScrollSidebar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);
  const rafRef = useRef(0);
  const lastPercentRef = useRef(-1);
  const lastIndexRef = useRef(-1);

  /* ─── Scroll percentage + active section ─── */
  useEffect(() => {
    const measure = () => {
      rafRef.current = 0;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const percent =
        maxScroll > 0
          ? Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)))
          : 0;

      let index = 0;
      const line = window.innerHeight * ACTIVE_LINE;
      for (let i = 0; i < SECTIONS.length; i++) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.getBoundingClientRect().top <= line) index = i;
      }
      // At the very bottom the footer is on screen even if it is too short
      // to reach the active line.
      if (maxScroll > 0 && window.scrollY >= maxScroll - 2) {
        index = SECTIONS.length - 1;
      }

      if (percent !== lastPercentRef.current) {
        lastPercentRef.current = percent;
        setScrollPercent(percent);
      }
      if (index !== lastIndexRef.current) {
        lastIndexRef.current = index;
        setActiveIndex(index);
      }
    };

    const scheduleMeasure = () => {
      if (rafRef.current === 0) rafRef.current = requestAnimationFrame(measure);
    };

    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure);
    scheduleMeasure();

    return () => {
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      if (rafRef.current !== 0) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  /* ─── Click-to-scroll ─── */
  const handleItemClick = useCallback((index: number) => {
    const section = SECTIONS[index];
    if (!section) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    document
      .getElementById(section.id)
      ?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  const activeLabel = SECTIONS[activeIndex]?.label ?? '';
  const pctStr = String(scrollPercent).padStart(2, '0');

  return (
    <div className="pointer-events-auto fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
      {/* ─── Live scroll HUD ─── */}
      <div
        role="status"
        aria-live="off"
        className="border border-[#24242C] bg-[#0A0A0D]/90 px-2.5 py-1.5"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
          <span className="tabular-nums text-[#FF5722]">{pctStr}%</span>
          <span className="mx-1">·</span>
          {activeLabel}
        </p>
        {/* Tiny progress bar */}
        <div
          className="mt-1.5 h-px w-full bg-[#24242C]"
          role="progressbar"
          aria-label="Page scroll progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={scrollPercent}
        >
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
