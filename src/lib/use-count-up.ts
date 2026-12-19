"use client";

import { useEffect, useRef, useState } from "react";

/** Animate a number from its previous value to the next with an ease-out
 *  count-up. Steps on setTimeout rather than rAF so it also runs in
 *  non-composited embeds; jumps instantly under prefers-reduced-motion. */
export function useCountUp(target: number, durationMs = 450): number {
  const [display, setDisplay] = useState(target);
  const fromRef = useRef(target);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const from = fromRef.current;
    if (from === target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setDisplay(target), 0);
      fromRef.current = target;
      return () => window.clearTimeout(id);
    }

    const start = performance.now();
    const tick = () => {
      const t = Math.min((performance.now() - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(from + (target - from) * eased));
      if (t < 1) {
        timerRef.current = window.setTimeout(tick, 16);
      } else {
        fromRef.current = target;
      }
    };
    timerRef.current = window.setTimeout(tick, 16);
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      fromRef.current = target;
    };
  }, [target, durationMs]);

  return display;
}
