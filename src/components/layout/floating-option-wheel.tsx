'use client';

import { useRouter } from 'next/navigation';

import OptionWheel from '@/components/OptionWheel';
import { NAV_ITEMS } from '@/config/navigation';

/**
 * Floating bottom-right feature wheel. Scrolling/dragging spins through the
 * nav features; clicking one navigates. onChange is deliberately unused —
 * wheel/drag selection changes must not navigate, only item clicks do.
 */
export default function FloatingOptionWheel() {
  const router = useRouter();

  return (
    <div
      className="fixed bottom-2 right-2 z-40 h-40 w-44 md:bottom-6 md:right-6 md:h-56 md:w-72"
      onClick={(e) => {
        const option = (e.target as HTMLElement).closest('[role="option"]');
        if (!option) return;
        const index = [...option.parentElement!.children].indexOf(option);
        const item = NAV_ITEMS[index];
        if (item) router.push(item.href);
      }}
    >
      <OptionWheel
        items={NAV_ITEMS.map((item) => item.label)}
        defaultSelected={0}
        textColor="#94A3B8"
        activeColor="#FF5722"
        side="right"
        fontSize={1.25}
        spacing={1.35}
        curve={1}
        tilt={6}
        blur={2}
        fade={0.25}
        smoothing={200}
        inset={40}
        loop={false}
        draggable
      />
    </div>
  );
}
