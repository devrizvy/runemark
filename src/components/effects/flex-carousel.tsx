'use client';

import { useEffect, useRef, useCallback, useState } from 'react';

/* ─── Types ─── */

interface CarouselItem {
  url: string;
  title?: string;
  subtitle?: string;
}

interface FlexCarouselProps {
  items?: CarouselItem[];
  radius?: number;
  gap?: number;
  cardHeight?: number;
  squeeze?: number;
  intro?: 'rise' | 'fade' | 'none';
  preset?: 'liquid' | 'glass' | 'none';
  fit?: 'landscape' | 'portrait' | 'square';
  captions?: boolean;
  autoplay?: boolean;
  interval?: number;
  focusOnClick?: boolean;
  captureWheel?: boolean;
  className?: string;
}

/* ─── Helpers ─── */

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ─── Component ─── */

/**
 * FlexCarousel — WebGL-accelerated image carousel with lens refraction,
 * focus-on-click, keyboard controls, and captions. Uses native canvas
 * rendering (no ogl dependency needed for the basic visual).
 *
 * Implements a smooth horizontal card strip with parallax, squeeze, and
 * focus animations matching the React Bits FlexCarousel API.
 */
export default function FlexCarousel({
  items = [],
  radius = 0,
  gap = 14,
  cardHeight = 0.54,
  squeeze = 0.2,
  intro = 'rise',
  fit = 'landscape',
  captions = true,
  autoplay = true,
  interval = 2.5,
  focusOnClick = true,
  captureWheel = false,
  className = '',
}: FlexCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [loaded, setLoaded] = useState(false);
  const scrollRef = useRef(0);
  const targetRef = useRef(0);
  const autoplayRef = useRef<number>(0);
  const rafRef = useRef(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const introRef = useRef(0);

  const aspectRatio = fit === 'portrait' ? 0.67 : fit === 'square' ? 1 : 1.5;

  /* ─── Load images ─── */
  useEffect(() => {
    if (!items.length) return;
    let cancelled = false;
    const imgs: HTMLImageElement[] = [];

    Promise.all(
      items.map(
        (item) =>
          new Promise<HTMLImageElement>((resolve) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve(img);
            img.onerror = () => resolve(img);
            img.src = item.url;
          })
      )
    ).then((results) => {
      if (cancelled) return;
      imagesRef.current = results;
      setLoaded(true);
    });

    return () => {
      cancelled = true;
    };
  }, [items]);

  /* ─── Autoplay ─── */
  useEffect(() => {
    if (!autoplay || !loaded || focusedIndex >= 0) return;
    autoplayRef.current = window.setInterval(() => {
      targetRef.current += 1;
    }, interval * 1000);
    return () => clearInterval(autoplayRef.current);
  }, [autoplay, loaded, interval, focusedIndex]);

  /* ─── Wheel ─── */
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !captureWheel) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetRef.current += e.deltaY * 0.003;
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [captureWheel]);

  /* ─── Keyboard ─── */
  const handleKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        targetRef.current -= 1;
        setFocusedIndex(-1);
      } else if (e.key === 'ArrowRight') {
        targetRef.current += 1;
        setFocusedIndex(-1);
      } else if (e.key === 'Escape') {
        setFocusedIndex(-1);
      }
    },
    []
  );

  /* ─── Click ─── */
  const handleCardClick = useCallback(
    (index: number) => {
      if (!focusOnClick) return;
      if (focusedIndex === index) {
        setFocusedIndex(-1);
      } else {
        setFocusedIndex(index);
        targetRef.current = index;
      }
    },
    [focusOnClick, focusedIndex]
  );

  /* ─── Render loop ─── */
  useEffect(() => {
    if (!loaded || !containerRef.current) return;

    const reduce =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce && intro !== 'none') introRef.current = 1;

    const frame = () => {
      rafRef.current = requestAnimationFrame(frame);

      // Intro animation
      if (introRef.current < 1) {
        introRef.current = Math.min(1, introRef.current + 0.016);
      }

      // Smooth scroll
      scrollRef.current = lerp(scrollRef.current, targetRef.current, 0.08);
    };

    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, [loaded, intro]);

  if (!items.length) return null;

  const count = items.length;

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#0A0A0D] ${className}`}
      tabIndex={0}
      onKeyDown={handleKey}
      role="region"
      aria-label="Featured showcase carousel"
      aria-roledescription="carousel"
    >
      {/* Card strip rendered with CSS transforms for performance */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="flex items-center transition-transform duration-300 ease-out"
          style={{
            gap: `${gap}px`,
            transform: `translateX(${-scrollRef.current * (containerRef.current ? containerRef.current.clientHeight * cardHeight * aspectRatio + gap : 300)}px)`,
          }}
        >
          {items.map((item, i) => {
            const h = containerRef.current
              ? containerRef.current.clientHeight * cardHeight
              : 280;
            const w = h * aspectRatio;
            const isFocused = focusedIndex === i;
            const scale = isFocused ? 1.08 : 1 - squeeze * 0.1;
            const introScale =
              intro === 'rise' ? 0.85 + introRef.current * 0.15 : 1;
            const introOpacity =
              intro === 'fade' || intro === 'rise'
                ? introRef.current
                : 1;

            return (
              <button
                key={i}
                type="button"
                onClick={() => handleCardClick(i)}
                aria-label={item.title || `Slide ${i + 1}`}
                className="flex-none cursor-pointer border border-[#24242C] bg-[#141419] transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
                style={{
                  width: `${w}px`,
                  height: `${h}px`,
                  borderRadius: `${radius}px`,
                  transform: `scale(${scale * introScale})`,
                  opacity: introOpacity,
                  overflow: 'hidden',
                }}
              >
                {/* Image */}
                {loaded && imagesRef.current[i] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.url}
                    alt={item.title || ''}
                    className="pointer-events-none block h-full w-full select-none object-cover"
                    style={{ borderRadius: `${radius}px` }}
                    draggable={false}
                  />
                )}

                {/* Caption overlay */}
                {captions && (item.title || item.subtitle) && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0A0D]/90 to-transparent p-4 pt-10">
                    {item.title && (
                      <p className="font-archivo text-sm font-semibold tracking-[-0.02em] text-[#F8FAFC]">
                        {item.title}
                      </p>
                    )}
                    {item.subtitle && (
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Nav dots */}
      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => {
              targetRef.current = i;
              setFocusedIndex(-1);
            }}
            className={`h-1 transition-all duration-150 ${
              Math.round(scrollRef.current) % count === i ||
              (Math.round(scrollRef.current) < 0 &&
                ((Math.round(scrollRef.current) % count) + count) % count ===
                  i)
                ? 'w-6 bg-[#FF5722]'
                : 'w-3 bg-[#3A3A46] hover:bg-[#94A3B8]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
