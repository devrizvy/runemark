'use client';

import OrbitImages from '@/components/OrbitImages';

/** Orbit ring images — grayscale stills standing in for the 6 categories. */
// shortcut: remote picsum placeholders per user config; swap for owned assets when available.
const ORBIT_IMAGES = [
  'https://picsum.photos/300/300?grayscale&random=1',
  'https://picsum.photos/300/300?grayscale&random=2',
  'https://picsum.photos/300/300?grayscale&random=3',
  'https://picsum.photos/300/300?grayscale&random=4',
  'https://picsum.photos/300/300?grayscale&random=5',
  'https://picsum.photos/300/300?grayscale&random=6',
];

/** 01/Featured Showcase section: an elliptical orbit of images around MOMENTS. */
export default function ShowcaseCarouselSection() {
  return (
    <section id="showcase" className="border-b border-[#24242C] bg-[#0A0A0D]">
      {/* Section header */}
      <div className="mx-auto max-w-7xl px-4 pb-4 pt-20 md:px-6">
        <p className="font-mono text-[14px] uppercase text-[#94A3B8]">
          <span className="text-[#FF5722]">01/</span> FEATURED SHOWCASE
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-[#F8FAFC] md:text-4xl">
          Built for creators, streamers & teams.
        </h2>
      </div>

      {/* Orbit container */}
      <div className="border-y border-[#24242C] px-4 py-14 md:px-6">
        <div className="mx-auto max-w-7xl">
          <OrbitImages
            images={ORBIT_IMAGES}
            shape="ellipse"
            radiusX={330}
            radiusY={100}
            rotation={-8}
            duration={30}
            itemSize={90}
            depth={0.6}
            showPath
            centerContent={
              <p className="font-mono text-[14px] uppercase text-[#94A3B8]">
                MOMENTS
              </p>
            }
            itemRadius={22}
            hoverScale={1.14}
            hoverSpeed={0.5}
            pathDash={4}
            direction="reverse"
            shadow={0}
          />
        </div>
      </div>
    </section>
  );
}
