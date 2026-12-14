'use client';

import { useEffect, useState } from 'react';

import OptionWheel from '@/components/OptionWheel';

/** The homepage's sections, in page order — the wheel's options track them. */
const SECTIONS = [
  { id: 'hero', label: 'Top' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'catalog', label: 'Catalog' },
  { id: 'exchange', label: 'Exchange' },
  { id: 'tech', label: 'Tech' },
  { id: 'footer', label: 'Footer' },
] as const;

/**
 * Homepage section wheel, docked at the bottom-right edge. The active option
 * follows the section in view (scroll-spy); clicking one scrolls to it.
 * onChange is deliberately unused — wheel/drag selection must not scroll the
 * page, only item clicks do.
 */
export default function SectionWheel() {
  const [active, setActive] = useState(0);
  const [isPhone, setIsPhone] = useState(false);

  // Phones get a smaller wheel so the fixed widget stops covering the
  // bottom-right of a 390px screen (it sat on the catalog's VIEW DETAILS buttons).
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsPhone(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Scroll-spy: pick the last section whose top has passed the viewport middle.
  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight / 2;
      let current = 0;
      SECTIONS.forEach((section, i) => {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= mid) current = i;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToSection = (index: number) => {
    const el = document.getElementById(SECTIONS[index]?.id ?? '');
    // smooth, native; sections carry their own top padding so no offset needed
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="fixed bottom-3 right-3 z-40 w-44 md:bottom-5 md:right-5 md:w-80">
      <div
        className="h-36 md:h-60"
        onClick={(e) => {
          const option = (e.target as HTMLElement).closest('[role="option"]');
          if (!option) return;
          const index = [...option.parentElement!.children].indexOf(option);
          scrollToSection(index);
        }}
      >
          <OptionWheel
            items={SECTIONS.map((section) => section.label)}
            defaultSelected={0}
            activeIndex={active}
            textColor="#F8FAFC"
            activeColor="#FFFFFF"
            side="right"
            fontSize={isPhone ? 1 : 1.4}
            spacing={1.35}
            curve={1}
            tilt={6}
            blur={2}
            fade={0.25}
            smoothing={200}
            inset={isPhone ? 24 : 48}
            loop={false}
            draggable
            className="[&_[role=option]]:font-bold"
          />
      </div>
    </div>
  );
}
